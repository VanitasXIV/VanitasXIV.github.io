import { validateContact, type ContactMessage } from './validate'

export type Env = {
  /** Comma-separated list of sites allowed to call this Worker */
  ALLOWED_ORIGINS: string
  TO_EMAIL: string
  FROM_EMAIL: string
  /** Secret */
  TURNSTILE_SECRET_KEY: string
  /** Secret. Empty = dry run: log the email instead of sending it */
  RESEND_API_KEY?: string
}

/** Lets the Worker be tested without calling Cloudflare or Resend for real */
export type Deps = { fetch: typeof fetch }

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const RESEND_URL = 'https://api.resend.com/emails'
const MAX_BODY_BYTES = 20_000

export default {
  // Wrapped in an arrow function: calling the global fetch as `deps.fetch(...)` would
  // throw "Illegal invocation" in Workers, because it must not be bound to another object
  fetch: (request: Request, env: Env) =>
    handleRequest(request, env, { fetch: (input, init) => fetch(input, init) }),
}

export async function handleRequest(request: Request, env: Env, deps: Deps): Promise<Response> {
  const origin = request.headers.get('Origin') ?? ''
  const allowedOrigins = env.ALLOWED_ORIGINS.split(',').map((value) => value.trim())

  // CORS: the browser only lets our own site read the response
  if (!allowedOrigins.includes(origin)) {
    return json({ error: 'Origin not allowed' }, 403)
  }
  const cors = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }

  // Preflight: the browser asks for permission before the real POST
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors)

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) return json({ error: 'Request too large' }, 413, cors)

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return json({ error: 'Invalid JSON' }, 400, cors)
  }

  const result = validateContact(body)
  if (!result.ok) return json({ error: 'Validation failed', fields: result.errors }, 400, cors)
  if (result.isBot) return json({ ok: true }, 200, cors)

  const ip = request.headers.get('CF-Connecting-IP') ?? undefined
  const human = await verifyTurnstile(result.turnstileToken, env.TURNSTILE_SECRET_KEY, ip, deps)
  if (!human) return json({ error: 'Verification failed, please try again' }, 403, cors)

  const sent = await sendEmail(result.data, env, deps)
  if (!sent) return json({ error: 'Could not send the message, please try again later' }, 502, cors)

  return json({ ok: true }, 200, cors)
}

/** Asks Cloudflare whether the Turnstile token is valid (it can only be used once) */
async function verifyTurnstile(token: string, secret: string, ip: string | undefined, deps: Deps) {
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)

  try {
    const response = await deps.fetch(TURNSTILE_VERIFY_URL, { method: 'POST', body: form })
    const outcome = (await response.json()) as { success: boolean; 'error-codes'?: string[] }
    if (!outcome.success) console.warn('Turnstile rejected the token', outcome['error-codes'])
    return outcome.success === true
  } catch (error) {
    console.error('Turnstile request failed', error)
    return false
  }
}

async function sendEmail(message: ContactMessage, env: Env, deps: Deps) {
  const email = {
    from: env.FROM_EMAIL,
    to: [env.TO_EMAIL],
    // "Reply" in your inbox answers the visitor directly
    reply_to: message.email,
    subject: `[Portfolio] ${message.subject || 'New message'}`,
    // Plain text: nothing the visitor writes is ever rendered as HTML
    text: [
      `Name: ${message.name || '(not given)'}`,
      `Email: ${message.email}`,
      '',
      message.message,
    ].join('\n'),
  }

  if (!env.RESEND_API_KEY) {
    console.log('[dry run] Email not sent:', JSON.stringify(email, null, 2))
    return true
  }

  try {
    const response = await deps.fetch(RESEND_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(email),
    })
    if (!response.ok) console.error('Resend error', response.status, await response.text())
    return response.ok
  } catch (error) {
    console.error('Resend request failed', error)
    return false
  }
}

function json(data: unknown, status: number, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  })
}

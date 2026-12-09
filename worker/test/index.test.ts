import { describe, expect, it, vi } from 'vitest'
import { handleRequest, type Env } from '../src/index'

const ORIGIN = 'https://vanitasxiv.github.io'

const env: Env = {
  ALLOWED_ORIGINS: `${ORIGIN}, http://localhost:5173`,
  TO_EMAIL: 'me@example.com',
  FROM_EMAIL: 'Portfolio <onboarding@resend.dev>',
  TURNSTILE_SECRET_KEY: 'secret',
  RESEND_API_KEY: 'resend-key',
}

const validBody = {
  name: 'Ada',
  email: 'ada@example.com',
  subject: 'Hello',
  message: 'I would like to talk about a job.',
  turnstileToken: 'token',
}

function post(body: unknown, origin = ORIGIN) {
  return new Request('https://worker.test/', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

/** Fake fetch: answers Turnstile and Resend without touching the network */
function fakeFetch({ human = true, resendOk = true } = {}) {
  return vi.fn(async (url: string | URL | Request) => {
    if (String(url).includes('turnstile')) return Response.json({ success: human })
    return new Response(resendOk ? '{"id":"1"}' : 'error', { status: resendOk ? 200 : 500 })
  }) as unknown as typeof fetch & ReturnType<typeof vi.fn>
}

describe('handleRequest', () => {
  it('sends the email and answers with CORS headers', async () => {
    const fetch = fakeFetch()
    const response = await handleRequest(post(validBody), env, { fetch })

    expect(response.status).toBe(200)
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(ORIGIN)
    expect(fetch).toHaveBeenCalledTimes(2)

    const [, init] = fetch.mock.calls[1] as [string, RequestInit]
    const email = JSON.parse(init.body as string)
    expect(email).toMatchObject({ to: ['me@example.com'], reply_to: 'ada@example.com' })
    expect(email.subject).toBe('[Portfolio] Hello')
  })

  it('answers the CORS preflight', async () => {
    const request = new Request('https://worker.test/', { method: 'OPTIONS', headers: { Origin: ORIGIN } })
    const response = await handleRequest(request, env, { fetch: fakeFetch() })
    expect(response.status).toBe(204)
    expect(response.headers.get('Access-Control-Allow-Methods')).toContain('POST')
  })

  it('rejects other origins', async () => {
    const response = await handleRequest(post(validBody, 'https://evil.example'), env, { fetch: fakeFetch() })
    expect(response.status).toBe(403)
  })

  it('rejects methods other than POST', async () => {
    const request = new Request('https://worker.test/', { headers: { Origin: ORIGIN } })
    const response = await handleRequest(request, env, { fetch: fakeFetch() })
    expect(response.status).toBe(405)
  })

  it('rejects invalid JSON and huge bodies', async () => {
    const fetch = fakeFetch()
    expect((await handleRequest(post('{oops'), env, { fetch })).status).toBe(400)
    expect((await handleRequest(post('x'.repeat(30_000)), env, { fetch })).status).toBe(413)
  })

  it('returns field errors without calling any service', async () => {
    const fetch = fakeFetch()
    const response = await handleRequest(post({ ...validBody, email: 'nope' }), env, { fetch })
    expect(response.status).toBe(400)
    expect(await response.json()).toMatchObject({ fields: { email: expect.any(String) } })
    expect(fetch).not.toHaveBeenCalled()
  })

  it('pretends success for bots without sending anything', async () => {
    const fetch = fakeFetch()
    const response = await handleRequest(post({ ...validBody, website: 'x' }), env, { fetch })
    expect(response.status).toBe(200)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('does not send when Turnstile fails', async () => {
    const fetch = fakeFetch({ human: false })
    const response = await handleRequest(post(validBody), env, { fetch })
    expect(response.status).toBe(403)
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('reports a Resend failure as 502', async () => {
    const response = await handleRequest(post(validBody), env, { fetch: fakeFetch({ resendOk: false }) })
    expect(response.status).toBe(502)
  })

  it('logs instead of sending in dry-run mode', async () => {
    const fetch = fakeFetch()
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    const response = await handleRequest(post(validBody), { ...env, RESEND_API_KEY: '' }, { fetch })
    expect(response.status).toBe(200)
    expect(fetch).toHaveBeenCalledTimes(1)
    expect(log).toHaveBeenCalled()
    log.mockRestore()
  })
})

/** What the contact form sends, once validated */
export type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
}

export type ValidationResult =
  | { ok: true; data: ContactMessage; turnstileToken: string; isBot: false }
  /** The honeypot field was filled: pretend it worked, send nothing */
  | { ok: true; isBot: true }
  | { ok: false; errors: Partial<Record<keyof ContactMessage | 'turnstileToken', string>> }

export const LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 5000,
  messageMin: 10,
} as const

// Deliberately simple: a full RFC 5322 regex rejects almost nothing extra in practice
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Reads a field as a trimmed string; anything that isn't a string counts as empty */
function readString(body: Record<string, unknown>, key: string): string {
  const value = body[key]
  return typeof value === 'string' ? value.trim() : ''
}

/**
 * Validates the request body on the server.
 * The form validates too, but anyone can skip the form and call the Worker directly.
 */
export function validateContact(body: unknown): ValidationResult {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, errors: { message: 'Invalid request body' } }
  }
  const fields = body as Record<string, unknown>

  // Honeypot: a field hidden from people. Only bots fill it in.
  if (readString(fields, 'website') !== '') {
    return { ok: true, isBot: true }
  }

  const data: ContactMessage = {
    name: readString(fields, 'name'),
    email: readString(fields, 'email'),
    subject: readString(fields, 'subject'),
    message: readString(fields, 'message'),
  }
  const turnstileToken = readString(fields, 'turnstileToken')

  const errors: Extract<ValidationResult, { ok: false }>['errors'] = {}

  if (data.name.length > LIMITS.name) errors.name = `Name must be at most ${LIMITS.name} characters`

  if (!data.email) errors.email = 'Email is required'
  else if (data.email.length > LIMITS.email || !EMAIL_PATTERN.test(data.email))
    errors.email = 'Email is not valid'

  if (data.subject.length > LIMITS.subject)
    errors.subject = `Subject must be at most ${LIMITS.subject} characters`

  if (data.message.length < LIMITS.messageMin)
    errors.message = `Message must be at least ${LIMITS.messageMin} characters`
  else if (data.message.length > LIMITS.message)
    errors.message = `Message must be at most ${LIMITS.message} characters`

  if (!turnstileToken) errors.turnstileToken = 'Please complete the verification'

  if (Object.keys(errors).length > 0) return { ok: false, errors }
  return { ok: true, data, turnstileToken, isBot: false }
}

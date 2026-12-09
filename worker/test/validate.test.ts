import { describe, expect, it } from 'vitest'
import { LIMITS, validateContact } from '../src/validate'

const valid = {
  name: 'Ada',
  email: 'ada@example.com',
  subject: 'Hello',
  message: 'I would like to talk about a job.',
  turnstileToken: 'token',
}

describe('validateContact', () => {
  it('accepts a complete message and trims the fields', () => {
    const result = validateContact({ ...valid, name: '  Ada  ' })
    expect(result).toMatchObject({ ok: true, isBot: false, data: { name: 'Ada' } })
  })

  it('accepts a message without name and subject', () => {
    const result = validateContact({ ...valid, name: '', subject: '' })
    expect(result.ok).toBe(true)
  })

  it('flags a bot when the honeypot field is filled', () => {
    expect(validateContact({ ...valid, website: 'spam.com' })).toEqual({ ok: true, isBot: true })
  })

  it.each([null, 'text', 42])('rejects a body that is not an object: %s', (body) => {
    expect(validateContact(body).ok).toBe(false)
  })

  it.each(['', 'not-an-email', 'a@b', 'a b@c.com'])('rejects the email "%s"', (email) => {
    const result = validateContact({ ...valid, email })
    expect(result).toMatchObject({ ok: false, errors: { email: expect.any(String) } })
  })

  it('rejects a message that is too short or too long', () => {
    const short = validateContact({ ...valid, message: 'Hi' })
    const long = validateContact({ ...valid, message: 'a'.repeat(LIMITS.message + 1) })
    expect(short).toMatchObject({ ok: false, errors: { message: expect.any(String) } })
    expect(long).toMatchObject({ ok: false, errors: { message: expect.any(String) } })
  })

  it('treats fields with the wrong type as empty', () => {
    const result = validateContact({ ...valid, email: ['ada@example.com'] })
    expect(result).toMatchObject({ ok: false, errors: { email: 'Email is required' } })
  })

  it('requires the Turnstile token', () => {
    const result = validateContact({ ...valid, turnstileToken: '' })
    expect(result).toMatchObject({ ok: false, errors: { turnstileToken: expect.any(String) } })
  })
})

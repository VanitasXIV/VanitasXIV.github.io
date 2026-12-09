import { useState, type FormEvent } from 'react'
import { PROFILE } from '../../../data/profile'
import { SOCIAL_LINKS } from '../../../data/navigation'
import { cx } from '../../../utils/cx'
import { Section } from '../../layout/Section/Section'
import { Button } from '../../ui/Button/Button'
import { Panel } from '../../ui/Panel/Panel'
import { SectionTitle } from '../../ui/SectionTitle/SectionTitle'
import { Turnstile } from './Turnstile'
import styles from './Contact.module.css'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY

// Same limits the Worker checks. The browser checks first so people get instant feedback.
const MESSAGE_MIN = 10
const MESSAGE_MAX = 5000

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<FieldName | 'turnstileToken', string>>

/** Each state of the form. Only one can be true at a time. */
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string; fields?: FieldErrors }

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [token, setToken] = useState<string | null>(null)
  // Changing this key remounts Turnstile, which gives a fresh token
  const [turnstileKey, setTurnstileKey] = useState(0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    if (!token) {
      setStatus({ kind: 'error', message: 'Please wait for the verification to finish.' })
      return
    }

    setStatus({ kind: 'sending' })
    const fields = Object.fromEntries(new FormData(form))

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, turnstileToken: token }),
      })
      const data = (await response.json().catch(() => ({}))) as { error?: string; fields?: FieldErrors }

      if (response.ok) {
        form.reset()
        setStatus({ kind: 'success' })
      } else {
        setStatus({ kind: 'error', message: data.error ?? 'Something went wrong.', fields: data.fields })
      }
    } catch {
      setStatus({ kind: 'error', message: 'Could not reach the server. Check your connection and try again.' })
    } finally {
      // The token was used up either way
      setToken(null)
      setTurnstileKey((key) => key + 1)
    }
  }

  const fieldErrors = status.kind === 'error' ? (status.fields ?? {}) : {}
  const isSending = status.kind === 'sending'

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionTitle index="05" eyebrow="Contact" title="Open a channel" id="contact-title" />

      <div className={styles.layout}>
        <div className={styles.intro}>
          <p>
            Looking for a QA Analyst or a developer for your team, or just want to talk about a
            project? Send me a message and I'll get back to you.
          </p>
          <a className={styles.email} href={`mailto:${PROFILE.email}`}>
            {PROFILE.email}
          </a>
          <ul className={styles.socials}>
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noreferrer" className={styles.social}>
                  <Icon className={styles.socialIcon} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <Panel label="Uplink" accent="yellow">
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <Field label="Name" name="name" autoComplete="name" maxLength={100} error={fieldErrors.name} />
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                error={fieldErrors.email}
              />
            </div>
            <Field label="Subject" name="subject" maxLength={150} error={fieldErrors.subject} />
            <Field
              label="Message"
              name="message"
              multiline
              required
              minLength={MESSAGE_MIN}
              maxLength={MESSAGE_MAX}
              error={fieldErrors.message}
            />

            {/* Honeypot: hidden from people and screen readers, bots fill it in */}
            <div className={styles.honeypot} aria-hidden="true">
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className={styles.footer}>
              <Turnstile key={turnstileKey} siteKey={SITE_KEY} onToken={setToken} />
              <Button type="submit" disabled={isSending}>
                {isSending ? 'Sending…' : 'Send message'}
              </Button>
            </div>

            {/* aria-live: screen readers announce the result without moving focus */}
            <p
              className={cx(
                styles.status,
                status.kind === 'success' && styles.success,
                status.kind === 'error' && styles.error,
              )}
              role="status"
              aria-live="polite"
            >
              {status.kind === 'success' && "Message sent. I'll get back to you soon."}
              {status.kind === 'error' && status.message}
            </p>
          </form>
        </Panel>
      </div>
    </Section>
  )
}

type FieldProps = {
  label: string
  name: FieldName
  type?: string
  multiline?: boolean
  required?: boolean
  minLength?: number
  maxLength?: number
  autoComplete?: string
  /** Error returned by the server for this field */
  error?: string
}

function Field({ label, name, type = 'text', multiline, error, ...inputProps }: FieldProps) {
  const id = `contact-${name}`
  const errorId = `${id}-error`
  const shared = {
    id,
    name,
    className: styles.input,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {inputProps.required && <span aria-hidden="true"> *</span>}
      </label>
      {multiline ? (
        <textarea rows={6} {...shared} {...inputProps} />
      ) : (
        <input type={type} {...shared} {...inputProps} />
      )}
      {error && (
        <p id={errorId} className={styles.fieldError}>
          {error}
        </p>
      )}
    </div>
  )
}

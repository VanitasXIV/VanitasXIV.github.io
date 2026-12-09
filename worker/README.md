# Contact Worker

Cloudflare Worker behind the portfolio's contact form.

For each message it:

1. Accepts requests only from the origins in `ALLOWED_ORIGINS` (CORS).
2. Validates the fields on the server (the form validates too, but anyone can call the Worker directly).
3. Drops bots that fill in the hidden honeypot field, answering "ok" so they don't retry.
4. Verifies the Cloudflare Turnstile token, so only people can send messages.
5. Sends the email with [Resend](https://resend.com), as plain text, with `reply_to` set to the visitor.

## Local development

```bash
npm install
cp .dev.vars.example .dev.vars
npm run dev      # http://localhost:8787
npm test         # unit tests, no network
```

With `RESEND_API_KEY` empty the Worker runs in dry-run mode: it logs the email instead of sending it.
The Turnstile keys in `.dev.vars.example` and `../.env.example` are Cloudflare's test keys, which always pass.

## Deploy

1. **Resend:** create an account and an API key. Until you verify your own domain, Resend only delivers to the email you signed up with, from `onboarding@resend.dev`.
2. **Turnstile:** in the Cloudflare dashboard, create a widget for `vanitasxiv.github.io` (and `localhost` if you want to test the real widget locally). You get a site key (public) and a secret key.
3. **Secrets:**

   ```bash
   npx wrangler login
   npx wrangler secret put TURNSTILE_SECRET_KEY
   npx wrangler secret put RESEND_API_KEY
   ```

4. **Deploy:** `npm run deploy`. Wrangler prints the Worker URL, e.g. `https://portfolio-contact.<account>.workers.dev`.
5. **Site:** set `VITE_CONTACT_ENDPOINT` to that URL and `VITE_TURNSTILE_SITE_KEY` to the real site key where the site is built (GitHub Actions variables).

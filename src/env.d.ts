/// <reference types="vite/client" />

// Types for the variables in .env.local, so import.meta.env is autocompleted and checked
interface ImportMetaEnv {
  readonly VITE_CONTACT_ENDPOINT: string
  readonly VITE_TURNSTILE_SITE_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

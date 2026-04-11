/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ONCHAINOS_API_KEY?: string
  readonly VITE_ONCHAINOS_API_SECRET?: string
  readonly VITE_DEFAULT_CHAIN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

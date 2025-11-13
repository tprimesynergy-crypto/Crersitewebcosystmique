/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BUILDER_PUBLIC_API_KEY: string
  // Add other env variables here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}


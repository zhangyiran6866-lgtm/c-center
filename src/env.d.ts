/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_OMS_URL: string
  readonly VITE_PERFORMANCE_URL: string
  readonly VITE_PROJECT_URL: string
  readonly VITE_STANDARD_URL: string
  readonly VITE_SYSTEM_URL: string
  readonly VITE_CRM_URL: string
  readonly VITE_DAJIAN_URL: string
  readonly VITE_BI_URL: string
  readonly VITE_TB_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

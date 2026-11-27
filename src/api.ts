export const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? 'https://api.ai-labs.technology' : '')
).replace(/\/+$/, '')

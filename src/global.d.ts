import type { D1Database } from '@cloudflare/workers-types'

declare global {
  var cloudflare: { env: { wns: D1Database } } | undefined
}

// This ensures the file is treated as a module, not a global script
export {}

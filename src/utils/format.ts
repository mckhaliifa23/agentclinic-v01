import type { Ailment } from '../db/types.js'

export function getSeverityClass(severity: Ailment['severity']): string {
  return `badge-${severity}`
}

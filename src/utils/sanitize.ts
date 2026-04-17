/**
 * Sanitize text to prevent XSS attacks.
 * Escapes HTML special characters to prevent script injection.
 */
export function sanitizeText(text: string | null | undefined): string {
  if (text == null) return ''
  const str = String(text)
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

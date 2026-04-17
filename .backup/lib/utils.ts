import type { ErrorResponse } from '@/types';
import { ErrorCodes } from '@/types';

/**
 * Create a standardized error response
 */
export function createErrorResponse(
  message: string,
  code: keyof typeof ErrorCodes,
  details?: unknown,
): ErrorResponse {
  return {
    error: message,
    code: ErrorCodes[code],
    details,
  };
}

/**
 * Get HTTP status code for error code
 */
export function getStatusCodeForError(code: keyof typeof ErrorCodes): number {
  const statusCodeMap: Record<string, number> = {
    INTERNAL_ERROR: 500,
    NOT_FOUND: 404,
    UNAUTHORIZED: 401,
    VALIDATION_ERROR: 400,
    CONFLICT: 409,
  };
  return statusCodeMap[code] || 500;
}

// Re-export ErrorCodes for convenience
export { ErrorCodes };

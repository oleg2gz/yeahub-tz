type ErrorWithMessage = {
  message: string
}

// A safe type guard to check if an unknown object has a string 'message' property
function isErrorWithMessage(error: unknown): error is ErrorWithMessage {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as Record<string, unknown>).message === 'string'
  )
}

/**
 * Formats an unknown error into a readable string.
 * - Handles React Router `Response` objects (e.g., thrown from loaders).
 * - Handles standard JS `Error` objects (includes stack trace for dev tools).
 * - Safely extracts `.message` from weird objects.
 * - Falls back to stringification.
 */
export function formatError(error: unknown): string {
  // 1. Handle React Router Responses
  if (error instanceof Response) {
    return `HTTP ${error.status} ${error.statusText}`
  }

  // 2. Handle standard Errors (with stack trace)
  if (error instanceof Error) {
    return `${error.name}: ${error.message}${
      error.stack ? `\n\n${error.stack}` : ''
    }`
  }

  // 3. Handle objects with a message property
  if (isErrorWithMessage(error)) {
    return error.message
  }

  // 4. Handle plain strings
  if (typeof error === 'string') {
    return error
  }

  // 5. Fallback for anything else (arrays, numbers, circular objects)
  try {
    return JSON.stringify(error, null, 2)
  } catch {
    return String(error)
  }
}

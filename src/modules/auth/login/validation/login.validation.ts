/**
 * VALIDATION — Login
 *
 * Pure validation functions for the login form.
 * - No Vue reactivity, no side effects — plain functions only
 * - Returns error message string or null if valid
 *
 * [AI AGENT] When generating a new module:
 * - Create a validation file per module if form validation is needed
 * - Each function validates a single field and returns string | null
 * - Controller imports and calls these, then combines results
 */

export const validateEmail = (value: string): string | null => {
  if (!value) return 'Email is required.'
  return null
}

export const validatePassword = (value: string): string | null => {
  if (!value) return 'Password is required.'
  return null
}

/**
 * Runs all field validations and returns a combined message, or null if all valid.
 */
export const validateLoginForm = (email: string, password: string): string | null => {
  const errors = [validateEmail(email), validatePassword(password)].filter(Boolean)
  return errors.length > 0 ? errors.join(' ') : null
}
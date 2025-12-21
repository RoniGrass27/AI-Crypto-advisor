/**
 * Validation utilities for input sanitization and validation
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
function isValidEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Sanitizes string input (trims whitespace)
 * @param {string} input - Input string
 * @returns {string} Sanitized string
 */
function sanitizeString(input) {
  if (typeof input !== 'string') {
    return '';
  }
  return input.trim();
}

/**
 * Validates that a value is not empty after trimming
 * @param {string} value - Value to validate
 * @returns {boolean} True if not empty
 */
function isNotEmpty(value) {
  return value && typeof value === 'string' && sanitizeString(value).length > 0;
}

/**
 * Validates password strength
 * @param {string} password - Password to validate
 * @param {number} minLength - Minimum length (default: 6)
 * @returns {object} { valid: boolean, error?: string }
 */
function validatePassword(password, minLength = 6) {
  if (!password || typeof password !== 'string') {
    return { valid: false, error: 'Password is required' };
  }
  
  if (password.length < minLength) {
    return { valid: false, error: `Password must be at least ${minLength} characters` };
  }
  
  return { valid: true };
}

module.exports = {
  isValidEmail,
  sanitizeString,
  isNotEmpty,
  validatePassword,
  EMAIL_REGEX,
};


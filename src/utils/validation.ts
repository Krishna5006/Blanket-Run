// Input validation and sanitization utilities

import validator from 'validator';

/**
 * Validate email address format
 */
export function validateEmail(email: string): { valid: boolean; error?: string } {
  if (!email || !email.trim()) {
    return { valid: false, error: 'Email is required' };
  }

  const trimmedEmail = email.trim();
  
  if (!validator.isEmail(trimmedEmail)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }

  return { valid: true };
}

/**
 * Validate phone number format
 * Accepts: (555) 555-5555, 555-555-5555, 5555555555, +1 555 555 5555
 */
export function validatePhone(phone: string): { valid: boolean; error?: string } {
  if (!phone || !phone.trim()) {
    return { valid: false, error: 'Phone number is required' };
  }

  const trimmedPhone = phone.trim();

  // Remove common formatting characters
  const digitsOnly = trimmedPhone.replace(/[\s\(\)\-\+]/g, '');
  
  // Check if it's all digits and reasonable length (10-15 digits)
  if (!/^\d{10,15}$/.test(digitsOnly)) {
    return { valid: false, error: 'Please enter a valid phone number (10-15 digits)' };
  }

  return { valid: true };
}

/**
 * Sanitize text input to prevent XSS
 * Strips HTML tags and dangerous characters
 */
export function sanitizeText(input: string): string {
  if (!input) return '';

  // Trim whitespace
  let sanitized = input.trim();

  // Escape HTML tags and entities
  sanitized = validator.escape(sanitized);

  // Limit length to prevent DoS
  const MAX_LENGTH = 500;
  if (sanitized.length > MAX_LENGTH) {
    sanitized = sanitized.substring(0, MAX_LENGTH);
  }

  return sanitized;
}

/**
 * Sanitize name (allows letters, spaces, hyphens, apostrophes)
 */
export function sanitizeName(name: string): string {
  if (!name) return '';

  let sanitized = name.trim();

  // Allow only letters, spaces, hyphens, apostrophes
  // Remove anything else
  sanitized = sanitized.replace(/[^a-zA-Z\s\-']/g, '');

  // Limit length
  const MAX_LENGTH = 100;
  if (sanitized.length > MAX_LENGTH) {
    sanitized = sanitized.substring(0, MAX_LENGTH);
  }

  return sanitized;
}

/**
 * Sanitize address (more permissive than name)
 */
export function sanitizeAddress(address: string): string {
  if (!address) return '';

  let sanitized = address.trim();

  // Escape HTML to prevent XSS
  sanitized = validator.escape(sanitized);

  // Allow alphanumeric, spaces, commas, periods, hyphens, #
  sanitized = sanitized.replace(/[^a-zA-Z0-9\s,.\-#]/g, '');

  const MAX_LENGTH = 200;
  if (sanitized.length > MAX_LENGTH) {
    sanitized = sanitized.substring(0, MAX_LENGTH);
  }

  return sanitized;
}

/**
 * Validate that at least one of phone or email is provided
 */
export function validateContactInfo(email: string, phone: string): { valid: boolean; error?: string } {
  const hasEmail = email && email.trim();
  const hasPhone = phone && phone.trim();

  if (!hasEmail && !hasPhone) {
    return { valid: false, error: 'Please provide either an email or phone number' };
  }

  if (hasEmail) {
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
      return emailValidation;
    }
  }

  if (hasPhone) {
    const phoneValidation = validatePhone(phone);
    if (!phoneValidation.valid) {
      return phoneValidation;
    }
  }

  return { valid: true };
}

/**
 * Validate quantity is a positive integer
 */
export function validateQuantity(quantity: number | string): { valid: boolean; error?: string } {
  const num = typeof quantity === 'string' ? parseInt(quantity, 10) : quantity;

  if (isNaN(num)) {
    return { valid: false, error: 'Quantity must be a number' };
  }

  if (!Number.isInteger(num)) {
    return { valid: false, error: 'Quantity must be a whole number' };
  }

  if (num <= 0) {
    return { valid: false, error: 'Quantity must be greater than 0' };
  }

  if (num > 10000) {
    return { valid: false, error: 'Quantity seems too large. Please verify.' };
  }

  return { valid: true };
}

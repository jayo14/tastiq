export function validateEmail(email: string) {
  if (!email.trim()) return 'Enter your email address.';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : 'Enter a valid email address.';
}

export function validatePassword(password: string) {
  if (!password) return 'Enter your password.';
  return password.length >= 8 ? undefined : 'Use at least 8 characters.';
}

export function validateCode(code: string) {
  return /^\d{6}$/.test(code) ? undefined : 'Enter the 6-digit code we sent you.';
}

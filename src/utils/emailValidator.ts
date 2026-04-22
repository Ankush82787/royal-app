/**
 * Normalize + validate email
 * @param email string
 * @param gmailOnly boolean (optional)
 */
export function validateEmail(
  email: string,
  gmailOnly = false
): { valid: boolean; error?: string; normalizedEmail?: string } {
  if (!email) {
    return { valid: false, error: "Email is required" };
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Basic email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(normalizedEmail)) {
    return { valid: false, error: "Invalid email address" };
  }

  return {
    valid: true,
    normalizedEmail,
  };
}

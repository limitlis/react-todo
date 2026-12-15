export const TITLE_MAX_LENGTH = 120;
export const SEARCH_MAX_LENGTH = 100;
export const EMAIL_MAX_LENGTH = 254;
export const PASSWORD_MAX_LENGTH = 128;

// React escapes text when it renders it, so characters like < and > are kept
// \p{Cc} is Unicode's "control character" category:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape
export function sanitizeText(value) {
    return String(value ?? '')
        .replace(/\s+/g, ' ')
        .replace(/\p{Cc}/gu, '')
        .trim();
}

// Each validator returns the cleaned value and an error message ('' when valid).
export function validateTodoTitle(rawTitle) {
    const value = sanitizeText(rawTitle);
    if (value === '') return { value, error: 'Enter a title for your todo.' };
    if (value.length > TITLE_MAX_LENGTH) {
        return { value, error: `Keep the title to ${TITLE_MAX_LENGTH} characters or fewer.` };
    }
    return { value, error: '' };
}

export function validateEmail(rawEmail) {
    const value = String(rawEmail ?? '').trim();
    if (value === '') return { value, error: 'Enter your email address.' };
    if (value.length > EMAIL_MAX_LENGTH) return { value, error: 'That email address is too long.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return { value, error: 'Enter a valid email address, like name@example.com.' };
    }
    return { value, error: '' };
}

// Passwords are never trimmed or changed, only checked.
export function validatePassword(password) {
    const value = String(password ?? '');
    if (value === '') return { value, error: 'Enter your password.' };
    if (value.length > PASSWORD_MAX_LENGTH) return { value, error: 'That password is too long.' };
    return { value, error: '' };
}

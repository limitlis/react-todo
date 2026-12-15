// Turns failed requests into short messages for people. The server's own
// error text and status codes are never shown.
const NETWORK_MESSAGE = "We couldn't reach the server. Check your connection and try again.";

const STATUS_MESSAGES = {
    400: "That wasn't accepted. Check what you entered and try again.",
    401: 'Your session has expired. Please log in again.',
    403: "You don't have permission to do that.",
    404: "We couldn't find that.",
    422: "That wasn't accepted. Check what you entered and try again.",
    429: 'Too many requests. Wait a moment and try again.',
};

export function messageForStatus(status) {
    if (STATUS_MESSAGES[status]) return STATUS_MESSAGES[status];
    if (status >= 500) return 'Something went wrong on our end. Please try again.';
    return 'Something went wrong. Please try again.';
}

// Throw this for a failed response; friendlyMessage() reads it back.
export function apiError(response) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.userMessage = messageForStatus(response.status);
    return error;
}

// Anything that isn't an apiError (a dropped connection, a bug) gets the
// network message instead of its technical text.
export function friendlyMessage(error) {
    return error?.userMessage ?? NETWORK_MESSAGE;
}

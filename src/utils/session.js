const SESSION_KEY = 'todos_session';

export function setSession(data) {
    try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
    } catch {
        // Issue while setting session.
    }
}

export function getSession() {
    try {
        return JSON.parse(sessionStorage.getItem(SESSION_KEY));
    } catch {
        // no existing session to restore
        return null;
    }
}

export function clearSession() {
    try {
        sessionStorage.removeItem(SESSION_KEY);
    } catch {
        // no existing session to clear
    }
}

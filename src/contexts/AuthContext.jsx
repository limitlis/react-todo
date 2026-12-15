import { createContext, useContext, useState } from 'react';
import { getSession, setSession, clearSession } from '@/utils/session';
import { messageForStatus } from '@/utils/apiErrors';

// Create the context
const AuthContext = createContext();

// Custom hook with error checking
// oxlint-disable-next-line react/only-export-components
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export function AuthProvider({ children }) {
    // State for authentication
    const [email, setEmail] = useState(() => getSession()?.email ?? '');
    const [token, setToken] = useState(() => getSession()?.token ?? '');

    // Functions will go here...
    const login = async (userEmail, password) => {
        try {
            const options = {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: userEmail, password }),
                credentials: 'include',
            };

            const res = await fetch('/api/users/logon', options);
            const data = await res.json().catch(() => ({}));

            if (res.status === 200 && data.email && data.csrfToken) {
                // Success: Update state
                setEmail(data.email);
                setToken(data.csrfToken);
                setSession({ email: data.email, token: data.csrfToken });
                return { success: true };
            } else {
                // Failure: Return error
                // Same wording whether the email or the password was wrong.
                const wrongDetails = res.status === 400 || res.status === 401;
                return {
                    success: false,
                    error: wrongDetails
                        ? 'The email or password is incorrect.'
                        : messageForStatus(res.status),
                };
            }
        } catch {
            return {
                success: false,
                error: "We couldn't reach the server. Check your connection and try again.",
            };
        }
    };
    const logout = async () => {
        try {
            if (token) {
                const res = await fetch('/api/users/logoff', {
                    method: 'POST',
                    headers: { 'X-CSRF-TOKEN': token },
                    credentials: 'include',
                });
                if (!res.ok) return { success: false, error: 'Logout failed' };
            }
            return { success: true };
        } catch {
            return { success: false, error: 'Network error during logout' };
        } finally {
            setEmail('');
            setToken('');
            clearSession();
        }
    };
    // Context value object
    const value = {
        email,
        token,
        isAuthenticated: !!token,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
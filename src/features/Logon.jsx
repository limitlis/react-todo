import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function Logon() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [authError, setAuthError] = useState('');
    const [isLoggingOn, setIsLoggingOn] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setIsLoggingOn(true);
        const result = await login(email, password);
        if (!result.success) {
            setAuthError(result.error);
            setIsLoggingOn(false);
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            { authError != '' ? <div className="alert alert-error"><p>{authError}</p></div> : '' }
            <label htmlFor='email'>Email</label>
            <input
                type="email"
                name="email"
                id='email'
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor='password'>Password</label>
            <input
                type="password"
                name='password'
                id='password'
                value={password}
                required
                onChange={(e) => setPassword(e.target.value)}
            />
            <button
                type="submit"
                aria-busy={isLoggingOn}
                disabled={isLoggingOn}
            >
                { isLoggingOn ? 'Logging in...' : 'Log On' }
            </button>
        </form>
    )
}
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingOn, setIsLoggingOn] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get intended destination from location state, default to /todos
  const from = location.state?.from?.pathname || '/todos';

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Handle login form submission
  async function handleSubmit(e) {
    e.preventDefault();
    setAuthError('');
    setIsLoggingOn(true);
    const result = await login(email, password);
    if (!result.success) {
      setAuthError(result.error);
    }
    setIsLoggingOn(false);
    // useEffect will handle redirect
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
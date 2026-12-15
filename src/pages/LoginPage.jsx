import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import FieldError from '@/shared/FieldError.jsx';
import { EMAIL_MAX_LENGTH, PASSWORD_MAX_LENGTH, validateEmail, validatePassword } from '@/utils/validation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });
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
    const emailCheck = validateEmail(email);
    const passwordCheck = validatePassword(password);
    setErrors({ email: emailCheck.error, password: passwordCheck.error });
    if (emailCheck.error || passwordCheck.error) {
      document.getElementById(emailCheck.error ? 'email' : 'password').focus();
      return;
    }
    setIsLoggingOn(true);
    const result = await login(emailCheck.value, passwordCheck.value);
    if (!result.success) {
      setAuthError(result.error);
    }
    setIsLoggingOn(false);
    // useEffect will handle redirect
  }
  
    return (
        <main className='shell page'>
            <div className='card auth-card'>
                <h1 className='text-2xl mb-3'>Welcome back</h1>

                <form onSubmit={handleSubmit} className='space-y-4' noValidate>
                    {authError !== '' && (
                        <div className='alert alert-error mb-0' role='alert'><p className='alert-body'>{authError}</p></div>
                    )}
                    <div>
                        <label htmlFor='email' className='label'>Email</label>
                        <input
                            type='email'
                            name='email'
                            id='email'
                            className='input'
                            autoComplete='email'
                            value={email}
                            required
                            maxLength={EMAIL_MAX_LENGTH}
                            aria-invalid={errors.email ? true : undefined}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setErrors((current) => ({ ...current, email: '' }));
                            }}
                        />
                        <FieldError id='email-error' error={errors.email} />
                    </div>
                    <div>
                        <label htmlFor='password' className='label'>Password</label>
                        <input
                            type='password'
                            name='password'
                            id='password'
                            className='input'
                            autoComplete='current-password'
                            value={password}
                            required
                            maxLength={PASSWORD_MAX_LENGTH}
                            aria-invalid={errors.password ? true : undefined}
                            aria-describedby={errors.password ? 'password-error' : undefined}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setErrors((current) => ({ ...current, password: '' }));
                            }}
                        />
                        <FieldError id='password-error' error={errors.password} />
                    </div>
                    <button
                        type='submit'
                        className='btn btn-primary w-full'
                        aria-busy={isLoggingOn}
                        disabled={isLoggingOn}
                    >
                        {isLoggingOn && <span className='spinner' />}
                        {isLoggingOn ? 'Logging in...' : 'Log on'}
                    </button>
                </form>
            </div>
        </main>
    )
}

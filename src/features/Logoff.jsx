import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { LogOutIcon } from '@/shared/Icons.jsx';

export default function Logoff({ className = '' }) {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [isLoggingOff, setIsLoggingOff] = useState(false);

    async function handleClick() {
        setIsLoggingOff(true);
        const result = await logout();
        if (!result.success) {
            setIsLoggingOff(false);
        } else {
            navigate('/login');
        }
    }

    return (
        <button
            type='button'
            className={`btn btn-secondary btn-sm ${className}`}
            onClick={handleClick}
            disabled={isLoggingOff}
            aria-busy={isLoggingOff}
        >
            {isLoggingOff ? <span className='spinner size-3.5' /> : <LogOutIcon className='size-3.5' />}
            Log off
        </button>
    );
}


import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function Logoff() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const [isLoggingOff, setIsLoggingOff] = useState(false);

    async function handleClick() {
        setIsLoggingOff(true);
        const result = await logout();
        if (!result.success) {
            console.error(result.error);
            setError(result.error);
            setIsLoggingOff(false);
        } else {
            navigate('/login');
        }
    }

    return (
        <button type="button" className='btn-sm' style={{margin: 0}} onClick={handleClick} disabled={isLoggingOff} aria-busy={isLoggingOff}>
            Log Off
        </button>
    );
}
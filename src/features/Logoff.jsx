
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function Logoff() {
    const { logout } = useAuth();
    const [isLoggingOff, setIsLoggingOff] = useState(false);

    async function handleClick() {
        setIsLoggingOff(true);
        const result = await logout();
        if (!result.success) console.error(result.error);
    }

    return (
        <button type="button" className='btn-sm' onClick={handleClick} disabled={isLoggingOff} aria-busy={isLoggingOff}>
            Log Off
        </button>
    );
}
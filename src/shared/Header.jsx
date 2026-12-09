import Logoff from '@/features/Logoff.jsx';
import Navigation from '@/shared/Navigation.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { NavLink } from 'react-router';

export default function Header() {
    const { isAuthenticated } = useAuth();

    return (
        <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <NavLink to='/'><h1>Todo List</h1></NavLink>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Navigation />
                {isAuthenticated && <Logoff />}
            </div>
        </header>
    );
}

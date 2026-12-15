import { NavLink } from 'react-router';
import { useAuth } from '@/contexts/AuthContext';

export default function Navigation({ className = '', onNavigate }) {
    const { isAuthenticated } = useAuth();

    const links = isAuthenticated
        ? [['/todos', 'Todos'], ['/do', 'Do It'], ['/profile', 'Profile'], ['/about', 'About']]
        : [['/about', 'About'], ['/login', 'Login']];

    return (
        <nav aria-label='Main'>
            <ul className={`nav-list ${className}`}>
                {links.map(([to, label]) => (
                    <li key={to}>
                        <NavLink to={to} className='nav-link block' onClick={onNavigate}>
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

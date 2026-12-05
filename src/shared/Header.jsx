import Logoff from '@/features/Logoff.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function Header() {
    const { isAuthenticated } = useAuth();

    return (
        <header>
            <nav>
                <h1>Todo List</h1>
                <input type="checkbox" id="nav-full" className="navbar-toggle" hidden/>
                <label htmlFor="nav-full" className="navbar-burger">&#9776;</label>
                <ul className="navbar-menu">
                    {isAuthenticated && <li><Logoff /></li>}
                </ul>
            </nav>
        </header>
    );
}
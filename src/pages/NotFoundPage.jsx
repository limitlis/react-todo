import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
export default function NotFoundPage() {
    const { isAuthenticated, } = useAuth();
    return (
        <>
            <hr />
            <main className="container">
                <hgroup>
                    <h2><code>404</code> Page Not Found</h2>
                    <p className="hero-tagline">The page you're looking for couldn't be found.</p>
                </hgroup>
                <section>
                    <h3>Helpful links</h3>
                    <ul>
                        <li>
                            <Link to='/'>Home</Link>
                        </li>
                        <li>
                            <Link to='/todos'>Todo</Link>
                        </li>
                        { isAuthenticated && (
                            <li>
                                <Link to='/profile'>Profile</Link>
                            </li>
                        )}
                        <li>
                            <Link to='/about'>About</Link>
                        </li>
                    </ul>
                </section>
            </main>
        </>
    )
}
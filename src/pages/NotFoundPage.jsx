import { Link } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
export default function NotFoundPage() {
    const { isAuthenticated, } = useAuth();
    return (
        <>
            <main className="shell page">
                <div className="page-header block">
                    <h1 className="page-title"><code>404</code> Page Not Found</h1>
                    <p className="page-subtitle">The page you're looking for couldn't be found.</p>
                </div>
                <section className="card prose-section p-5 sm:p-6">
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
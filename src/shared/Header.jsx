import { useState } from 'react';
import { Link } from 'react-router';
import Logoff from '@/features/Logoff.jsx';
import Navigation from '@/shared/Navigation.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { CalendarIcon, CheckIcon, MenuIcon, XIcon } from '@/shared/Icons.jsx';

const todayLabel = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
});

export default function Header() {
    const { isAuthenticated } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [today] = useState(() => todayLabel.format(new Date()));
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className='site-header'>
            <div className='shell site-header-inner'>
                <Link to='/' className='brand' onClick={closeMenu}>
                    <span className='brand-mark'><CheckIcon className='size-5' /></span>
                    <div className='brand-name'>
                        <span>Todo List</span>
                        <span className='header-date'>
                            <CalendarIcon />
                            {today}
                        </span>
                    </div>
                </Link>

                <div className='flex items-center gap-2'>
                    
                    <div className='hidden items-center gap-2 md:flex'>
                        <Navigation />
                        {isAuthenticated && <Logoff />}
                    </div>
                    <button
                        type='button'
                        className='icon-btn md:hidden'
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isMenuOpen}
                        aria-controls='mobile-nav'
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        {isMenuOpen ? <XIcon className='size-5' /> : <MenuIcon className='size-5' />}
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div id='mobile-nav' className='nav-mobile'>
                    <Navigation className='shell' onNavigate={closeMenu} />
                    {isAuthenticated && (
                        <div className='shell pb-3'>
                            <Logoff className='w-full' />
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}

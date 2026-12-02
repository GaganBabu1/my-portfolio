import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faMoon, faSun} from '@fortawesome/free-solid-svg-icons';
import styles from './Navbar.module.css';

function Navbar({ isDark, setIsDark }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    const links = [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: 'Skills', to: '/skills' },
        { label: 'Projects', to: '/projects' },
        { label: 'Contact', to: '/contact' },
    ];

    return (
        <header className={styles.header}>
            <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Main navigation">
                <Link className={styles.logo} to="/" onClick={closeMenu}>Gagan Babu</Link>

                <ul className={styles.links}>
                    {links.map(({ label, to }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                end={to === '/'}
                                onClick={closeMenu}
                                className={({ isActive }) => isActive ? styles.activeLink : undefined}
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div className={styles.buttonGroup}>
                    <button
                        className={styles.themeToggle}
                        type="button"
                        role="switch"
                        aria-checked={isDark}
                        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
                        onClick={() => setIsDark(!isDark)}
                    >
                        <span className={`${styles.toggleTrack} dark:bg-[#f59e0b]`}>
                            <span className={styles.toggleThumb}>
                                <FontAwesomeIcon icon={isDark ? faMoon : faSun} />
                            </span>
                        </span>
                    </button>

                    <button
                        className={styles.menuToggle}
                        type="button"
                        aria-expanded={menuOpen}
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;



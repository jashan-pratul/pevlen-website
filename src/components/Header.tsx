import { useEffect, useRef, useState } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  IconArrowRight,
  IconClose,
  IconMenu,
  PevlenLockupSvg,
} from './Icons';
import { AppLink } from './Primitives';

const PRIMARY_NAV = [
  { label: 'Products', to: '/products' },
  { label: 'Technology', to: '/#technology' },
  { label: 'Company', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Header() {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    firstMobileLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const isNavActive = (to: string): boolean => {
    if (to.includes('#')) {
      return false;
    }
    if (to === '/products') {
      return pathname === '/products' || pathname.startsWith('/products/');
    }
    return pathname === to;
  };

  const isCosmicHeader = pathname === '/';

  return (
    <header className={`site-header${isCosmicHeader ? ' site-header--cosmic' : ''}`}>
      <div className="container site-header__inner">
        <AppLink
          to="/"
          className="brand-lockup"
          aria-label="PEVLEN"
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          <PevlenLockupSvg height={20} className="brand-lockup__svg" />
          <span className="sr-only">PEVLEN</span>
        </AppLink>

        <nav className="site-nav" aria-label="Primary">
          {PRIMARY_NAV.map((item) => {
            const active = isNavActive(item.to);
            return (
              <AppLink
                key={item.to}
                to={item.to}
                className={`site-nav__link${active ? ' site-nav__link--active' : ''}`}
                aria-current={pathname === item.to ? 'page' : undefined}
              >
                {item.label}
              </AppLink>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <AppLink
            to="/products"
            className="btn btn--secondary site-header__cta-desktop"
          >
            <span>Explore Products</span>
          </AppLink>

          <button
            ref={toggleBtnRef}
            type="button"
            className="btn btn--icon-only mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          aria-label="Mobile navigation"
        >
          <ul className="mobile-drawer__list">
            <li>
              <AppLink
                ref={firstMobileLinkRef}
                to="/"
                className={`mobile-drawer__link${pathname === '/' ? ' mobile-drawer__link--active' : ''}`}
                aria-current={pathname === '/' ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span>Home</span>
              </AppLink>
            </li>
            {PRIMARY_NAV.map((item) => {
              const active = isNavActive(item.to);
              return (
                <li key={item.to}>
                  <AppLink
                    to={item.to}
                    className={`mobile-drawer__link${active ? ' mobile-drawer__link--active' : ''}`}
                    aria-current={pathname === item.to ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                  </AppLink>
                </li>
              );
            })}
          </ul>
          <div className="mobile-drawer__footer">
            <AppLink
              to="/products"
              className="btn btn--primary btn--icon-end"
              style={{ width: '100%' }}
              onClick={() => setMenuOpen(false)}
            >
              <span>Explore Products</span>
              <IconArrowRight size={15} />
            </AppLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

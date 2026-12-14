import { COMPANY } from '../config/company';
import { useRouter } from '../context/RouterContext';
import { IconMail, PevlenLockupSvg } from './Icons';
import { AppLink } from './Primitives';

export function Footer() {
  const { pathname } = useRouter();

  const currentFor = (to: string) => (pathname === to ? ('page' as const) : undefined);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            <AppLink
              to="/"
              className="brand-lockup"
              style={{ alignSelf: 'flex-start' }}
              aria-label="PEVLEN"
              aria-current={currentFor('/')}
            >
              <PevlenLockupSvg height={19} className="brand-lockup__svg" />
              <span className="sr-only">PEVLEN</span>
            </AppLink>
            <p style={{ fontSize: 'var(--text-sm)', maxInlineSize: '34ch' }}>
              {COMPANY.positioning}
            </p>
            {COMPANY.contact.email ? (
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="site-footer__link mono"
                style={{ fontSize: 'var(--text-xs)', alignSelf: 'flex-start' }}
              >
                <IconMail size={14} />
                <span>{COMPANY.contact.email}</span>
              </a>
            ) : null}
          </div>

          <div>
            <h2 className="site-footer__heading">Products</h2>
            <ul className="site-footer__links">
              <li>
                <AppLink
                  to="/products"
                  className="site-footer__link"
                  aria-current={currentFor('/products')}
                >
                  Product portfolio
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/products/kestlo"
                  className="site-footer__link"
                  aria-current={currentFor('/products/kestlo')}
                >
                  Kestlo
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/products/repropack"
                  className="site-footer__link"
                  aria-current={currentFor('/products/repropack')}
                >
                  ReproPack
                </AppLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">Company</h2>
            <ul className="site-footer__links">
              <li>
                <AppLink
                  to="/about"
                  className="site-footer__link"
                  aria-current={currentFor('/about')}
                >
                  Company
                </AppLink>
              </li>
              <li>
                <AppLink to="/#technology" className="site-footer__link">
                  Technology
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/contact"
                  className="site-footer__link"
                  aria-current={currentFor('/contact')}
                >
                  Contact
                </AppLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">Legal</h2>
            <ul className="site-footer__links">
              <li>
                <AppLink
                  to="/privacy"
                  className="site-footer__link"
                  aria-current={currentFor('/privacy')}
                >
                  Privacy policy
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/privacy/kestlo"
                  className="site-footer__link"
                  aria-current={currentFor('/privacy/kestlo')}
                >
                  Kestlo privacy policy
                </AppLink>
              </li>
              <li>
                <AppLink
                  to="/terms"
                  className="site-footer__link"
                  aria-current={currentFor('/terms')}
                >
                  Terms of service
                </AppLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span className="tabular">{`© 2026 ${COMPANY.wordmark}. All rights reserved.`}</span>
          <span className="mono" style={{ fontSize: '0.72rem' }}>
            Independent software company
          </span>
        </div>
      </div>
    </footer>
  );
}

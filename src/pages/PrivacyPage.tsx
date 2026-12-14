import { COMPANY } from '../config/company';
import { IconArrowRight, KestloMark, ReproPackMark } from '../components/Icons';
import { AppLink, SectionEyebrow } from '../components/Primitives';

const TOC_ITEMS = [
  { id: 'scope', label: '1. Scope & controller' },
  { id: 'website-data', label: '2. Website implementation' },
  { id: 'product-policies', label: '3. Product privacy policies' },
  { id: 'communications', label: '4. Direct communications' },
  { id: 'hosting', label: '5. Static hosting & logs' },
  { id: 'updates-contact', label: '6. Changes & contact' },
] as const;

export function PrivacyPage() {
  const verifiedEmail = COMPANY.contact.email;

  return (
    <>
      <section className="arch-band arch-section arch-section--compact">
        <div className="container">
          <SectionEyebrow label="LEGAL · PRIVACY POLICY" />
          <h1>Privacy policy</h1>
          <p className="hero-lead">
            How {COMPANY.wordmark} handles information on this website and across our software
            products.
          </p>
          <p
            className="mono tabular"
            style={{
              marginBlockStart: 'var(--space-4)',
              fontSize: 'var(--text-xs)',
              color: 'var(--text-muted)',
            }}
          >
            Effective date: {COMPANY.legal.effectiveDate}
          </p>
        </div>
      </section>

      <section className="arch-band arch-section">
        <div className="container">
          <div className="legal-layout">
            <nav className="legal-toc" aria-label="On this page">
              <div className="legal-toc__title">Contents</div>
              <ul className="legal-toc__list">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="legal-toc__link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="legal-prose">
              <section id="scope" className="legal-clause">
                <h2>1. Scope &amp; controller</h2>
                <p>
                  This Privacy Policy describes how <strong>{COMPANY.wordmark}</strong> (“PEVLEN”,
                  “we”, “us”, or “our”) handles information when you visit the official PEVLEN
                  website or contact us. Because each software product we publish operates under
                  specific technical boundaries, we also provide implementation-verified privacy
                  documentation for our applications below.
                </p>
              </section>

              <section id="website-data" className="legal-clause">
                <h2>2. Website implementation &amp; browser storage</h2>
                <p>
                  The PEVLEN website is built as a static informational site that requires no
                  account registration:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>No bundled analytics or advertising scripts:</strong> The PEVLEN website
                    codebase does not include third-party analytics SDKs, advertising pixels,
                    session-replay scripts, or marketing cookies.
                  </li>
                  <li>
                    <strong>Self-hosted typography &amp; assets:</strong> All typefaces (
                    <em>Instrument Sans</em> and <em>IBM Plex Mono</em>), vector marks, and images
                    are bundled directly with the static build rather than fetched from external
                    font CDNs.
                  </li>
                  <li>
                    <strong>Local theme preference:</strong> When you toggle between the dark and
                    light appearances, your browser stores a single preference key (
                    <code className="mono">pevlen:theme</code>) in local browser storage (
                    <code className="mono">localStorage</code>). That preference remains locally in
                    your browser.
                  </li>
                  <li>
                    <strong>Client-side inquiry composer:</strong> Drafting an inquiry on our
                    Contact page formats text locally inside your browser without posting form
                    fields to a PEVLEN application database.
                  </li>
                </ul>
              </section>

              <section id="product-policies" className="legal-clause">
                <h2>3. Product-specific privacy disclosures</h2>
                <p>
                  Each PEVLEN software product maintains explicit technical boundaries matched to its
                  actual source implementation:
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-4)',
                    marginBlockStart: 'var(--space-2)',
                  }}
                >
                  <div
                    className="arch-frame"
                    style={{
                      padding: '1.25rem 1.375rem',
                      borderColor: 'var(--product-kestlo-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.625rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <KestloMark size={34} />
                      <div>
                        <h3 style={{ fontSize: 'var(--text-base)' }}>
                          Kestlo (Android · com.pevlen.kestlo)
                        </h3>
                        <span
                          className="mono"
                          style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}
                        >
                          Offline-first document preparation application
                        </span>
                      </div>
                    </div>
                    <p style={{ fontSize: 'var(--text-sm)' }}>
                      Built without <code className="mono">android.permission.INTERNET</code> or
                      broad storage permissions. Processes PDFs and images strictly on-device via
                      Android Storage Access Framework URI grants, with automatic 2-hour temporary
                      cache cleanup and <code className="mono">android:allowBackup=&quot;false&quot;</code>.
                    </p>
                    <div>
                      <AppLink to="/privacy/kestlo" className="inline-link">
                        <span>Read the complete Kestlo Privacy Policy</span>
                        <IconArrowRight size={14} />
                      </AppLink>
                    </div>
                  </div>

                  <div
                    className="arch-frame"
                    style={{
                      padding: '1.25rem 1.375rem',
                      borderColor: 'var(--product-repropack-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.625rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <ReproPackMark size={34} />
                      <div>
                        <h3 style={{ fontSize: 'var(--text-base)' }}>
                          ReproPack (Chromium Manifest V3 Extension)
                        </h3>
                        <span
                          className="mono"
                          style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}
                        >
                          Local-first developer diagnostics utility
                        </span>
                      </div>
                    </div>
                    <p style={{ fontSize: 'var(--text-sm)' }}>
                      Captures diagnostic events from explicit instrumentation or supported
                      integrations into a local bounded ring buffer and{' '}
                      <code className="mono">chrome.storage.session</code>, applying best-effort
                      heuristic scrubbing prior to storage with no external cloud telemetry servers.
                    </p>
                    <div>
                      <AppLink to="/products/repropack" className="inline-link">
                        <span>Inspect ReproPack technical boundaries</span>
                        <IconArrowRight size={14} />
                      </AppLink>
                    </div>
                  </div>
                </div>
              </section>

              <section id="communications" className="legal-clause">
                <h2>4. Direct communications</h2>
                <p>
                  If you send an inquiry to PEVLEN
                  {verifiedEmail ? (
                    <>
                      {' '}
                      at{' '}
                      <a href={`mailto:${verifiedEmail}`} className="inline-link mono">
                        {verifiedEmail}
                      </a>
                    </>
                  ) : null}
                  , we receive only the contact details and context you voluntarily choose to share.
                  Correspondence is used strictly to respond to your inquiry, troubleshoot reported
                  product issues, or address security disclosures, and is never sold or traded to
                  third parties.
                </p>
              </section>

              <section id="hosting" className="legal-clause">
                <h2>5. Static hosting &amp; network logs</h2>
                <p>
                  This website is served as static files over HTTPS. Standard internet
                  infrastructure providers—such as the static hosting platform and DNS operator—may
                  process transient network request metadata (including IP addresses, request
                  timestamps, requested paths, and user-agent headers) for content delivery, TLS
                  termination, abuse prevention, and operational reliability under their respective
                  infrastructure policies. PEVLEN does not build visitor profiles from hosting logs.
                </p>
              </section>

              <section id="updates-contact" className="legal-clause">
                <h2>6. Policy updates &amp; contact</h2>
                <p>
                  When we introduce new software products or update infrastructure practices, we
                  revise this page and update the effective date above. For privacy questions
                  regarding PEVLEN or our products, reach out via{' '}
                  {verifiedEmail ? (
                    <a href={`mailto:${verifiedEmail}`} className="inline-link mono">
                      {verifiedEmail}
                    </a>
                  ) : (
                    <AppLink to="/contact" className="inline-link">
                      the PEVLEN Contact page
                    </AppLink>
                  )}
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

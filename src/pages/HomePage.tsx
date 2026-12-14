import { COMPANY, PORTFOLIO_DOMAINS, PRODUCTS } from '../config/company';
import { IconArrowRight, KestloMark, ReproPackMark } from '../components/Icons';
import { AppLink, SectionEyebrow, SpecBar } from '../components/Primitives';
import {
  KestloDeviceShowcase,
  ReproPackBrowserShowcase,
  publicAssetUrl,
} from '../components/ProductShowcases';

const TECHNOLOGY_PRINCIPLES = [
  {
    index: '01',
    title: 'Useful software over unnecessary complexity',
    detail:
      'Every product begins with a concrete workflow and removes operational clutter until only clear, dependable controls remain.',
  },
  {
    index: '02',
    title: 'Local-first engineering where appropriate',
    detail:
      'When document processing or runtime diagnostics can run directly on the user’s device or browser session, we keep execution local rather than routing files through external servers.',
  },
  {
    index: '03',
    title: 'Privacy-conscious architecture',
    detail:
      'Permissions, temporary caches, and storage lifecycles are constrained at the system boundary—from zero-network Android manifests to pre-storage diagnostic redaction.',
  },
  {
    index: '04',
    title: 'Technical honesty',
    detail:
      'We document how our software works and state its operating limits plainly—never promising impossible compression ratios or absolute heuristic redaction.',
  },
  {
    index: '05',
    title: 'Reliable software',
    detail:
      'Core pipelines use bounded memory, isolated batch error handling, and deterministic tests so edge cases degrade gracefully without data loss.',
  },
  {
    index: '06',
    title: 'Maintainable engineering',
    detail:
      'Lean dependency trees, strict static typing, and clear architectural seams ensure every product stays fast, auditable, and durable across OS generations.',
  },
  {
    index: '07',
    title: 'Thoughtful user experiences',
    detail:
      'High-contrast typography, tabular numeric alignment, full keyboard navigation, and reduced-motion respect are built into the foundation of every interface.',
  },
] as const;

export function HomePage() {
  return (
    <>
      {/* SECTION 02 — CINEMATIC HOMEPAGE HERO */}
      <section className="cosmic-hero" aria-label="PEVLEN company introduction">
        <div className="container cosmic-hero__copy">
          <p className="cosmic-hero__eyebrow mono">PEVLEN · INDEPENDENT SOFTWARE COMPANY</p>
          <h1 className="cosmic-hero__title">
            Independent software.
            <br />
            Built for permanence.
          </h1>
          <p className="cosmic-hero__lead">{COMPANY.positioning}</p>

          <div className="cosmic-hero__actions">
            <AppLink to="/products" className="btn cosmic-btn--primary btn--icon-end">
              <span>Explore Products</span>
              <IconArrowRight size={15} />
            </AppLink>
            <AppLink to="/#technology" className="btn cosmic-btn--secondary">
              <span>Our Approach</span>
            </AppLink>
          </div>
        </div>

        <div className="cosmic-hero__stage">
          <img
            src={publicAssetUrl('/PEVLEN Over Earth’s Glowing Horizon.png')}
            alt="PEVLEN silver emblem and wide-spaced uppercase wordmark illuminated above Earth’s glowing blue horizon"
            width={1993}
            height={789}
            fetchPriority="high"
            decoding="async"
            className="cosmic-hero__img"
          />
          <div className="cosmic-hero__vignette" aria-hidden="true" />
        </div>
      </section>

      {/* SECTION 03 — PRODUCT PORTFOLIO */}
      <section className="arch-band arch-section" aria-labelledby="portfolio-heading">
        <div className="container">
          <SectionEyebrow index="01" label="Product Portfolio" />
          <div className="portfolio-intro">
            <div>
              <h2 id="portfolio-heading">Independent products. Shared engineering discipline.</h2>
              <p style={{ marginBlockStart: 'var(--space-3)' }}>
                PEVLEN builds focused software instruments across mobile utilities and developer
                tooling—each designed specifically for its platform while upholding one standard of
                clarity and reliability.
              </p>
            </div>
            <AppLink to="/products" className="inline-link">
              <span>View product directory</span>
              <IconArrowRight size={14} />
            </AppLink>
          </div>

          <div className="editorial-stack">
            {/* KESTLO EDITORIAL PRESENTATION */}
            <article className="editorial-showcase editorial-showcase--kestlo">
              <div className="editorial-showcase__copy">
                <div className="editorial-showcase__brand">
                  <KestloMark size={46} />
                  <div>
                    <div className="editorial-showcase__title-row">
                      <h3>{PRODUCTS.kestlo.name}</h3>
                      <span className="tech-pill tech-pill--kestlo">{PRODUCTS.kestlo.category}</span>
                    </div>
                    <span className="mono editorial-showcase__meta">
                      {PRODUCTS.kestlo.platform} · {PRODUCTS.kestlo.identifier}
                    </span>
                  </div>
                </div>

                <p className="editorial-showcase__positioning">
                  An offline-first document utility application.
                </p>
                <p>{PRODUCTS.kestlo.summary}</p>

                <SpecBar items={PRODUCTS.kestlo.keyFacts} />

                <ul className="editorial-feature-list">
                  <li>Two-stage target-size PDF compression prioritizing sharp vector text</li>
                  <li>Sequential 2–10 file batch compression with individual or ZIP export</li>
                  <li>300-DPI photo &amp; signature compliance (px, mm, cm) and PDF page organization</li>
                </ul>

                <div className="editorial-showcase__actions">
                  <AppLink to="/products/kestlo" className="btn btn--primary btn--icon-end">
                    <span>Explore Kestlo</span>
                    <IconArrowRight size={15} />
                  </AppLink>
                  <AppLink to="/privacy/kestlo" className="btn btn--secondary">
                    <span>Kestlo privacy policy</span>
                  </AppLink>
                </div>
              </div>

              <div className="editorial-showcase__media">
                <KestloDeviceShowcase idPrefix="home-kestlo" />
              </div>
            </article>

            {/* REPROPACK EDITORIAL PRESENTATION */}
            <article className="editorial-showcase editorial-showcase--repropack">
              <div className="editorial-showcase__copy">
                <div className="editorial-showcase__brand">
                  <ReproPackMark size={46} />
                  <div>
                    <div className="editorial-showcase__title-row">
                      <h3>{PRODUCTS.repropack.name}</h3>
                      <span className="tech-pill tech-pill--repropack">
                        {PRODUCTS.repropack.category}
                      </span>
                    </div>
                    <span className="mono editorial-showcase__meta">
                      {PRODUCTS.repropack.platform}
                    </span>
                  </div>
                </div>

                <p className="editorial-showcase__positioning">
                  A developer-focused browser diagnostics and debugging utility.
                </p>
                <p>{PRODUCTS.repropack.summary}</p>

                <SpecBar items={PRODUCTS.repropack.keyFacts} />

                <ul className="editorial-feature-list">
                  <li>Explicit diagnostic event capture across network, console, DOM, and lifecycle</li>
                  <li>Constant-time O(1) bounded FIFO circular buffer with session checkpointing</li>
                  <li>Pre-storage heuristic scrubbing for tokens, keys, emails, and secret parameters</li>
                </ul>

                <div className="editorial-showcase__actions">
                  <AppLink to="/products/repropack" className="btn btn--primary btn--icon-end">
                    <span>Explore ReproPack</span>
                    <IconArrowRight size={15} />
                  </AppLink>
                  <AppLink to="/contact" className="btn btn--secondary">
                    <span>Product inquiry</span>
                  </AppLink>
                </div>
              </div>

              <div className="editorial-showcase__media">
                <ReproPackBrowserShowcase />
              </div>
            </article>
          </div>

          {/* FUTURE PRODUCTS HORIZON */}
          <div className="portfolio-horizon">
            <div className="portfolio-horizon__head">
              <div>
                <span className="mono portfolio-horizon__kicker">PORTFOLIO ARCHITECTURE</span>
                <h3>Structured for a multi-product future.</h3>
              </div>
              <p>
                Beyond Kestlo and ReproPack, PEVLEN’s architecture supports new independent software
                products across consumer applications, developer infrastructure, applied AI, and
                cloud business software—introduced only as each product ships.
              </p>
            </div>

            <div className="horizon-domains">
              {PORTFOLIO_DOMAINS.map((domain) => (
                <div key={domain.index} className="horizon-domain-row">
                  <span className="mono tabular horizon-domain-row__index">{domain.index}</span>
                  <span className="horizon-domain-row__title">{domain.title}</span>
                  <span className="mono horizon-domain-row__state">
                    {domain.activeProducts.length > 0
                      ? domain.activeProducts.join(' · ')
                      : 'Architectural scope'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — TECHNOLOGY */}
      <section
        id="technology"
        className="arch-band arch-band--subtle arch-section"
        aria-labelledby="technology-heading"
      >
        <div className="container">
          <SectionEyebrow index="02" label="Technology" />
          <div className="split-grid" style={{ marginBlockEnd: 'var(--space-10)' }}>
            <h2 id="technology-heading">Engineering governed by restraint.</h2>
            <p style={{ fontSize: 'var(--text-md)' }}>
              Durable software comes from disciplined boundaries rather than surface novelty. Every
              PEVLEN system is engineered around clear execution models, verifiable data handling,
              and long-term maintainability.
            </p>
          </div>

          <ol className="tech-ledger">
            {TECHNOLOGY_PRINCIPLES.map((principle) => (
              <li key={principle.index} className="tech-ledger__row">
                <span className="mono tabular tech-ledger__index">{principle.index}</span>
                <h3 className="tech-ledger__title">{principle.title}</h3>
                <p className="tech-ledger__detail">{principle.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 05 — COMPANY PHILOSOPHY */}
      <section className="arch-band arch-section" aria-labelledby="company-philosophy-heading">
        <div className="container">
          <SectionEyebrow index="03" label="Company" />
          <div className="philosophy-showcase">
            <div className="philosophy-showcase__copy">
              <h2 id="company-philosophy-heading" className="philosophy-showcase__heading">
                Built around what matters.
              </h2>
              <p className="philosophy-showcase__statement">
                PEVLEN exists to build useful software that solves real problems, respects users and
                remains reliable over time.
              </p>
              <p>
                Independence allows PEVLEN to focus strictly on product quality, clear privacy
                boundaries, and enduring craftsmanship—free from artificial noise or short-term
                compromise.
              </p>
              <div className="editorial-showcase__actions">
                <AppLink to="/about" className="btn btn--primary btn--icon-end">
                  <span>About PEVLEN</span>
                  <IconArrowRight size={15} />
                </AppLink>
                <AppLink to="/contact" className="btn btn--secondary">
                  <span>Contact</span>
                </AppLink>
              </div>
            </div>

            <div className="philosophy-plinth">
              <img
                src={publicAssetUrl('/Glossy Silver Abstract P Logo.png')}
                alt="PEVLEN standalone two-part silver P emblem"
                width={1254}
                height={1254}
                loading="lazy"
                decoding="async"
                className="philosophy-plinth__emblem"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

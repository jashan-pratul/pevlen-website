import { COMPANY } from '../config/company';
import { IconArrowRight } from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow } from '../components/Primitives';
import { PevlenHorizontalPlate } from '../components/ProductShowcases';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Craftsmanship',
    body: 'Details compound. From optical spacing, tabular numerals, and concentric geometry to edge-case error recovery and keyboard traversal, we treat software engineering and interface design as one discipline.',
  },
  {
    index: '02',
    title: 'Independence',
    body: 'Operating independently lets PEVLEN choose problems worth solving and build durable products aligned with the people using them—without pressure to compromise user trust or bloat clean tools.',
  },
  {
    index: '03',
    title: 'Simplicity',
    body: 'Complexity belongs beneath the surface, never in the user’s way. Every screen has a clear thesis, plain language, and controls that communicate their outcome before you commit.',
  },
  {
    index: '04',
    title: 'Reliability',
    body: 'Software people depend on must behave predictably under constrained memory, offline conditions, large system font scales, and malformed inputs. Failure boundaries are verified rigorously before shipping.',
  },
  {
    index: '05',
    title: 'Long-term thinking',
    body: 'We avoid trend-driven aesthetics, fragile dependency chains, and disposable product experiments. Every system PEVLEN builds is architected to remain maintainable, fast, and coherent years after release.',
  },
] as const;

export function AboutPage() {
  return (
    <>
      <section className="arch-band arch-section">
        <div className="container">
          <SectionEyebrow label="COMPANY · PEVLEN" />
          <h1 style={{ maxInlineSize: '20ch' }}>
            An independent software company focused on enduring utility.
          </h1>
          <p className="hero-lead">
            PEVLEN exists to design, engineer, and steward digital products that solve practical
            problems cleanly—built with calm precision, honest boundaries, and respect for the
            people who use them every day.
          </p>

          <div style={{ marginBlockStart: 'var(--space-10)' }}>
            <PevlenHorizontalPlate />
          </div>
        </div>
      </section>

      <section className="arch-band arch-band--subtle arch-section" aria-labelledby="story-heading">
        <div className="container">
          <SectionEyebrow index="01" label="Why PEVLEN Exists" />
          <div className="split-grid">
            <h2 id="story-heading">Built around what matters.</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <p style={{ fontSize: 'var(--text-md)', color: 'var(--text-primary)' }}>
                Too much modern software demands too much from its users: unnecessary accounts,
                broad device permissions, opaque cloud processing for tasks that fit in local
                memory, and interfaces crowded with distractions instead of dependable tools.
              </p>
              <p>
                PEVLEN takes a quieter, more durable approach. As an independent parent software
                company, PEVLEN builds distinct products under one roof—applying a shared standard
                of engineering rigor, accessibility, and visual restraint across mobile utilities,
                developer tools, and future software platforms.
              </p>
              <p>
                When a product carries the PEVLEN identity, visitors and users know what to expect:
                focused scope, transparent documentation, careful privacy boundaries, and interfaces
                engineered to stay reliable over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="arch-band arch-section" aria-labelledby="principles-heading">
        <div className="container">
          <SectionEyebrow index="02" label="Operating Principles" />
          <h2 id="principles-heading" style={{ marginBlockEnd: 'var(--space-8)' }}>
            Five commitments that guide every product
          </h2>

          <div className="matrix-grid">
            {PRINCIPLES.map((item) => (
              <article key={item.index} className="matrix-cell">
                <span
                  className="mono tabular"
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--accent-signal)', fontWeight: 600 }}
                >
                  {item.index}
                </span>
                <h3>{item.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)' }}>{item.body}</p>
              </article>
            ))}
            <article
              className="matrix-cell"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <span
                  className="mono"
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}
                >
                  PORTFOLIO IN PRACTICE
                </span>
                <h3>See how these principles ship</h3>
                <p style={{ fontSize: 'var(--text-sm)' }}>
                  Inspect Kestlo and ReproPack to see how local-first execution, bounded memory, and
                  honest UX writing translate into production software.
                </p>
              </div>
              <div style={{ paddingBlockStart: 'var(--space-2)' }}>
                <AppLink to="/products" className="btn btn--primary btn--icon-end">
                  <span>Explore Products</span>
                  <IconArrowRight size={15} />
                </AppLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="arch-band arch-band--subtle arch-section" aria-labelledby="facts-heading">
        <div className="container">
          <SectionEyebrow index="03" label="Company Profile" />
          <div className="split-grid">
            <div>
              <h2 id="facts-heading">Structured for clarity and accountability.</h2>
              <p style={{ marginBlockStart: 'var(--space-3)' }}>
                PEVLEN keeps its operating structure focused so engineering effort goes directly
                into designing, testing, documenting, and maintaining the software we publish.
              </p>
            </div>

            <div className="arch-frame" style={{ padding: '1.5rem' }}>
              <KeyValueLedger
                rows={[
                  { key: 'Company', value: COMPANY.wordmark },
                  { key: 'Structure', value: 'Independent software company & multi-product portfolio' },
                  { key: 'Current products', value: 'Kestlo (Android) · ReproPack (Chromium MV3)' },
                  {
                    key: 'Long-term scope',
                    value:
                      'Consumer & mobile apps, document utilities, developer tooling, AI-assisted platforms, SaaS, and business software',
                  },
                  {
                    key: 'Company inquiries',
                    value: COMPANY.contact.email ? (
                      <a href={`mailto:${COMPANY.contact.email}`} className="inline-link mono">
                        {COMPANY.contact.email}
                      </a>
                    ) : (
                      <AppLink to="/contact" className="inline-link">
                        <span>Contact page</span>
                        <IconArrowRight size={13} />
                      </AppLink>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

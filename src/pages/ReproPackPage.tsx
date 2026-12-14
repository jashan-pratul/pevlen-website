import { PRODUCTS } from '../config/company';
import {
  IconArrowLeft,
  IconArrowRight,
  IconArrowUpRight,
  ReproPackMark,
} from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow, SpecBar } from '../components/Primitives';
import { ReproPackBrowserShowcase } from '../components/ProductShowcases';
import { ReproPackInspector } from '../components/ReproPackInspector';

export function ReproPackPage() {
  const product = PRODUCTS.repropack;

  return (
    <>
      <section className="arch-band arch-section">
        <div className="container">
          <div style={{ marginBlockEnd: 'var(--space-6)' }}>
            <AppLink to="/products" className="inline-link">
              <IconArrowLeft size={14} />
              <span>Back to all products</span>
            </AppLink>
          </div>

          <div className="hero-grid" style={{ alignItems: 'center' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBlockEnd: 'var(--space-5)',
                  flexWrap: 'wrap',
                }}
              >
                <ReproPackMark size={48} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexWrap: 'wrap' }}>
                  <span className="tech-pill tech-pill--repropack">{product.category}</span>
                  <span className="tech-pill">{product.platform}</span>
                </div>
              </div>

              <h1 style={{ maxInlineSize: '20ch' }}>ReproPack</h1>
              <p className="hero-lead">{product.summary}</p>

              <div className="hero-actions">
                <a href="#repropack-redaction" className="btn btn--primary btn--icon-end">
                  <span>Inspect redaction preview</span>
                  <IconArrowRight size={15} />
                </a>
                <AppLink to="/contact" className="btn btn--secondary">
                  <span>Product inquiry &amp; feedback</span>
                </AppLink>
                {product.externalLinks.map((ext) => (
                  <a
                    key={ext.href}
                    href={ext.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--icon-end"
                  >
                    <span>{ext.label}</span>
                    <IconArrowUpRight size={15} />
                  </a>
                ))}
              </div>

              <div style={{ marginBlockStart: 'var(--space-8)' }}>
                <SpecBar items={product.keyFacts} />
              </div>
            </div>

            <ReproPackBrowserShowcase />
          </div>
        </div>
      </section>

      <section
        id="repropack-redaction"
        className="arch-band arch-band--subtle arch-section"
        aria-labelledby="repropack-redaction-heading"
      >
        <div className="container">
          <SectionEyebrow index="01" label="Interactive Diagnostic Preview" />
          <div className="split-grid" style={{ marginBlockEnd: 'var(--space-8)' }}>
            <h2 id="repropack-redaction-heading">
              Structured diagnostic capture, scrubbed before storage.
            </h2>
            <p>
              ReproPack helps engineers organize reproducible bug context locally inside a bounded
              browser session buffer—scrubbing common credential and PII patterns during ingestion
              before exporting clean, structured JSON.
            </p>
          </div>

          <ReproPackInspector />
        </div>
      </section>

      <section className="arch-band arch-section" aria-labelledby="repropack-capabilities-heading">
        <div className="container">
          <SectionEyebrow index="02" label="Verified Capabilities" />
          <h2 id="repropack-capabilities-heading" style={{ marginBlockEnd: 'var(--space-8)' }}>
            Technical architecture
          </h2>

          <div className="matrix-grid">
            {product.capabilities.map((cap, idx) => (
              <article key={cap.title} className="matrix-cell">
                <span
                  className="mono tabular"
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--product-repropack)', fontWeight: 600 }}
                >
                  0{idx + 1}
                </span>
                <h3>{cap.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)' }}>{cap.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="arch-band arch-band--subtle arch-section"
        aria-labelledby="repropack-scope-heading"
      >
        <div className="container">
          <SectionEyebrow index="03" label="Scope, Stated Plainly" />
          <div className="split-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <h2 id="repropack-scope-heading">Clear boundaries by design.</h2>
              <p>
                Developer tools earn trust by stating what they do not do just as clearly as what
                they do. ReproPack operates strictly on explicit ingestion within local extension
                boundaries, with zero cloud telemetry servers or account requirements.
              </p>
            </div>

            <div className="arch-frame" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBlockEnd: 'var(--space-3)' }}>Known boundaries &amp; disclosures</h3>
              <KeyValueLedger
                rows={[
                  {
                    key: 'Explicit capture',
                    value: product.boundaries[0],
                  },
                  {
                    key: 'Heuristic limits',
                    value: product.boundaries[1],
                  },
                  {
                    key: 'Sender validation',
                    value:
                      'Runtime message handlers verify extension sender identity and reject unauthorized foreign origins.',
                  },
                  {
                    key: 'Privacy disclosures',
                    value: (
                      <AppLink to="/privacy#product-policies" className="inline-link">
                        <span>Review PEVLEN product privacy disclosures</span>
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

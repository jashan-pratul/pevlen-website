import { PRODUCTS } from '../config/company';
import { IconArrowLeft, IconArrowRight, IconShield, KestloMark } from '../components/Icons';
import { KestloExplorer } from '../components/KestloExplorer';
import { AppLink, KeyValueLedger, SectionEyebrow, SpecBar } from '../components/Primitives';
import { KestloDeviceShowcase } from '../components/ProductShowcases';

export function KestloPage() {
  const product = PRODUCTS.kestlo;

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
                <KestloMark size={48} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', flexWrap: 'wrap' }}>
                  <span className="tech-pill tech-pill--kestlo">{product.category}</span>
                  <span className="tech-pill">{product.platform}</span>
                  <span className="tech-pill">{product.identifier}</span>
                </div>
              </div>

              <h1 style={{ maxInlineSize: '20ch' }}>Kestlo</h1>
              <p className="hero-lead">{product.summary}</p>

              <div className="hero-actions">
                <AppLink to="/privacy/kestlo" className="btn btn--primary btn--icon-end">
                  <span>Read Kestlo privacy policy</span>
                  <IconArrowRight size={15} />
                </AppLink>
                <AppLink to="/contact" className="btn btn--secondary">
                  <span>Product inquiry &amp; feedback</span>
                </AppLink>
              </div>

              <div style={{ marginBlockStart: 'var(--space-8)' }}>
                <SpecBar items={product.keyFacts} />
              </div>
            </div>

            <KestloDeviceShowcase idPrefix="kestlo-detail" />
          </div>
        </div>
      </section>

      <section
        className="arch-band arch-band--subtle arch-section"
        aria-labelledby="kestlo-workflows-heading"
      >
        <div className="container">
          <SectionEyebrow index="01" label="Interactive Pipeline Specification" />
          <div className="split-grid" style={{ marginBlockEnd: 'var(--space-8)' }}>
            <h2 id="kestlo-workflows-heading">Everyday document tools, engineered offline.</h2>
            <p>
              Kestlo brings together target-size PDF compression, multi-file batch compression,
              300-DPI photo and signature compliance, PDF merging, page-level organization, and
              local specification presets—running locally on Android without uploading a single
              byte.
            </p>
          </div>

          <KestloExplorer />
        </div>
      </section>

      <section className="arch-band arch-section" aria-labelledby="kestlo-capabilities-heading">
        <div className="container">
          <SectionEyebrow index="02" label="Verified Capabilities" />
          <h2 id="kestlo-capabilities-heading" style={{ marginBlockEnd: 'var(--space-8)' }}>
            What Kestlo includes
          </h2>

          <div className="matrix-grid">
            {product.capabilities.map((cap, idx) => (
              <article key={cap.title} className="matrix-cell">
                <span
                  className="mono tabular"
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--product-kestlo)', fontWeight: 600 }}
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
        aria-labelledby="kestlo-privacy-heading"
      >
        <div className="container">
          <SectionEyebrow index="03" label="Privacy & Technical Boundaries" />
          <div className="split-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <h2 id="kestlo-privacy-heading">Zero network permissions, verifiable on device.</h2>
              <p>
                Kestlo’s merged Android manifest declares zero <code className="mono">INTERNET</code>,
                zero <code className="mono">ACCESS_NETWORK_STATE</code>, and zero broad media or
                external storage permissions—and sets{' '}
                <code className="mono">android:allowBackup=&quot;false&quot;</code>. Inside the
                app’s Settings screen, Kestlo inspects its own runtime package permissions so users
                can verify local-only execution firsthand.
              </p>
              <div style={{ paddingBlockStart: 'var(--space-2)' }}>
                <AppLink to="/privacy/kestlo" className="inline-link">
                  <IconShield size={15} />
                  <span>Inspect full Kestlo privacy &amp; storage disclosure</span>
                  <IconArrowRight size={14} />
                </AppLink>
              </div>
            </div>

            <div className="arch-frame" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBlockEnd: 'var(--space-3)' }}>Documented operating boundaries</h3>
              <KeyValueLedger
                rows={[
                  {
                    key: 'Compression honesty',
                    value: product.boundaries[0],
                  },
                  {
                    key: 'Encrypted files',
                    value: product.boundaries[1],
                  },
                  {
                    key: 'Starter presets',
                    value: product.boundaries[2],
                  },
                  {
                    key: 'Scratch cleanup',
                    value:
                      'Per-job working folders delete immediately upon job completion or cancellation; staged share exports sweep automatically after 2 hours.',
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

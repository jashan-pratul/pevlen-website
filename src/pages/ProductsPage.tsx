import { useState } from 'react';
import { PORTFOLIO_DOMAINS, PRODUCTS, type ProductProfile } from '../config/company';
import {
  IconArrowRight,
  IconArrowUpRight,
  KestloMark,
  ReproPackMark,
} from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow, SpecBar } from '../components/Primitives';
import {
  KestloDeviceShowcase,
  ReproPackBrowserShowcase,
} from '../components/ProductShowcases';

type CategoryFilter = 'all' | 'Document Utility' | 'Developer Tooling';

const FILTERS: readonly { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'Document Utility', label: 'Document utilities' },
  { id: 'Developer Tooling', label: 'Developer tooling' },
] as const;

export function ProductsPage() {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const allProducts: readonly ProductProfile[] = [PRODUCTS.kestlo, PRODUCTS.repropack];
  const visibleProducts =
    filter === 'all' ? allProducts : allProducts.filter((p) => p.category === filter);

  return (
    <>
      <section className="arch-band arch-section">
        <div className="container">
          <SectionEyebrow label="PEVLEN · PRODUCT DIRECTORY" />
          <h1 style={{ maxInlineSize: '20ch' }}>Products built with clear purpose.</h1>
          <p className="hero-lead">
            Every product under PEVLEN is designed as a focused, self-contained instrument—with
            explicit scope, disciplined permissions, and transparent technical documentation.
          </p>

          <div
            style={{
              marginBlockStart: 'var(--space-8)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-4)',
            }}
          >
            <div className="segmented-tabs" role="group" aria-label="Filter products by category">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={filter === item.id}
                  className="segmented-tabs__btn"
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span
              className="mono tabular"
              style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}
              role="status"
              aria-live="polite"
            >
              Showing {visibleProducts.length} of {allProducts.length} products
            </span>
          </div>
        </div>
      </section>

      <section className="arch-band arch-band--subtle arch-section" aria-label="Product catalog">
        <div className="container editorial-stack">
          {visibleProducts.map((product) => {
            const isKestlo = product.id === 'kestlo';
            return (
              <article
                key={product.id}
                className={`editorial-showcase ${
                  isKestlo ? 'editorial-showcase--kestlo' : 'editorial-showcase--repropack'
                }`}
              >
                <div className="editorial-showcase__copy">
                  <div className="editorial-showcase__brand">
                    {isKestlo ? <KestloMark size={46} /> : <ReproPackMark size={46} />}
                    <div>
                      <div className="editorial-showcase__title-row">
                        <h2>{product.name}</h2>
                        <span
                          className={`tech-pill ${
                            isKestlo ? 'tech-pill--kestlo' : 'tech-pill--repropack'
                          }`}
                        >
                          {product.category}
                        </span>
                      </div>
                      <span className="mono editorial-showcase__meta">
                        {product.platform} · {product.identifier}
                      </span>
                    </div>
                  </div>

                  <p className="editorial-showcase__positioning">{product.headline}</p>
                  <p>{product.summary}</p>

                  <SpecBar items={product.keyFacts} />

                  <KeyValueLedger
                    rows={[
                      { key: 'Execution model', value: product.executionModel },
                      { key: 'Data boundary', value: product.dataBoundary },
                      { key: 'Operating note', value: product.boundaries[0] },
                    ]}
                  />

                  <div className="editorial-showcase__actions">
                    <AppLink to={product.route} className="btn btn--primary btn--icon-end">
                      <span>Inspect {product.name}</span>
                      <IconArrowRight size={15} />
                    </AppLink>
                    {product.privacyRoute ? (
                      <AppLink to={product.privacyRoute} className="btn btn--secondary">
                        <span>Privacy policy</span>
                      </AppLink>
                    ) : null}
                    {product.externalLinks.map((ext) => (
                      <a
                        key={ext.href}
                        href={ext.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--secondary btn--icon-end"
                      >
                        <span>{ext.label}</span>
                        <IconArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="editorial-showcase__media">
                  {isKestlo ? (
                    <KestloDeviceShowcase idPrefix="directory-kestlo" />
                  ) : (
                    <ReproPackBrowserShowcase />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="arch-band arch-section" aria-labelledby="future-domains-heading">
        <div className="container">
          <SectionEyebrow index="PORTFOLIO HORIZON" label="Long-Term Software Categories" />
          <div className="split-grid" style={{ marginBlockEnd: 'var(--space-8)' }}>
            <h2 id="future-domains-heading">Built to grow across disciplines.</h2>
            <p>
              Alongside Kestlo and ReproPack, PEVLEN’s company architecture is designed to support
              new independent software products across consumer utilities, developer tools,
              AI-assisted workflows, SaaS applications, and business infrastructure.
            </p>
          </div>

          <div className="matrix-grid matrix-grid--three">
            {PORTFOLIO_DOMAINS.map((domain) => (
              <div key={domain.index} className="matrix-cell">
                <span
                  className="mono tabular"
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}
                >
                  {domain.index}
                </span>
                <h3>{domain.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)' }}>{domain.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

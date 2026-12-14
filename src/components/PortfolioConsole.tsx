import { useRef, useState, type KeyboardEvent } from 'react';
import { PRODUCTS } from '../config/company';
import { IconArrowRight, KestloMark, PevlenMark, ReproPackMark } from './Icons';
import { AppLink, KeyValueLedger } from './Primitives';

type ConsoleTabId = 'studio' | 'kestlo' | 'repropack';

const CONSOLE_TABS: readonly { id: ConsoleTabId; label: string }[] = [
  { id: 'studio', label: 'Pevlen Studio' },
  { id: 'kestlo', label: 'Kestlo' },
  { id: 'repropack', label: 'ReproPack' },
] as const;

export function PortfolioConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTabId>('studio');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % CONSOLE_TABS.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + CONSOLE_TABS.length) % CONSOLE_TABS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = CONSOLE_TABS.length - 1;

    const targetTab = CONSOLE_TABS[nextIndex];
    if (targetTab) {
      setActiveTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="console-outer" aria-label="Pevlen portfolio architecture inspector">
      <div className="console-inner">
        <div className="console-header">
          <span className="console-title">PORTFOLIO ARCHITECTURE</span>
          <div className="segmented-tabs" role="tablist" aria-label="Select company or product layer">
            {CONSOLE_TABS.map((tab, idx) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`console-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`console-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  className="segmented-tabs__btn"
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`console-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`console-tab-${activeTab}`}
          className="console-body"
        >
          {activeTab === 'studio' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                <PevlenMark size={36} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>
                    Pevlen Parent Architecture
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    Multi-product software house · Shared design & reliability standards
                  </div>
                </div>
              </div>

              <KeyValueLedger
                rows={[
                  {
                    key: 'Structure',
                    value: 'Independent parent company housing distinct software products',
                  },
                  {
                    key: 'Active portfolio',
                    value: 'Kestlo (Android utility) · ReproPack (Chromium MV3 developer tool)',
                  },
                  {
                    key: 'Data posture',
                    value: 'Local-first execution wherever technically achievable',
                  },
                  {
                    key: 'Documentation',
                    value: 'Explicit capability and limitation disclosures per product',
                  },
                ]}
              />

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  paddingBlockStart: '0.25rem',
                }}
              >
                <span className="tech-pill">2 products in portfolio</span>
                <AppLink to="/products" className="inline-link">
                  <span>Inspect product directory</span>
                  <IconArrowRight size={14} />
                </AppLink>
              </div>
            </div>
          ) : null}

          {activeTab === 'kestlo' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                <KestloMark size={36} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>
                      {PRODUCTS.kestlo.name}
                    </span>
                    <span className="tech-pill tech-pill--kestlo">{PRODUCTS.kestlo.category}</span>
                  </div>
                  <div className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    {PRODUCTS.kestlo.identifier} · {PRODUCTS.kestlo.platform}
                  </div>
                </div>
              </div>

              <KeyValueLedger
                rows={[
                  {
                    key: 'Execution',
                    value: 'Two-stage on-device PDF compression, 300-DPI photo/signature resizing, PDF merge & organize',
                  },
                  {
                    key: 'Permissions',
                    value: 'Zero INTERNET and zero broad storage permissions declared in AndroidManifest.xml',
                  },
                  {
                    key: 'File boundary',
                    value: 'Android Storage Access Framework (OpenDocument / CreateDocument) & system Photo Picker',
                  },
                ]}
              />

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span className="tech-pill tech-pill--kestlo">
                  <span className="status-dot" aria-hidden="true" />
                  100% On-Device
                </span>
                <AppLink to="/products/kestlo" className="inline-link">
                  <span>Explore Kestlo architecture</span>
                  <IconArrowRight size={14} />
                </AppLink>
              </div>
            </div>
          ) : null}

          {activeTab === 'repropack' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                <ReproPackMark size={36} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>
                      {PRODUCTS.repropack.name}
                    </span>
                    <span className="tech-pill tech-pill--repropack">
                      {PRODUCTS.repropack.category}
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    {PRODUCTS.repropack.platform}
                  </div>
                </div>
              </div>

              <KeyValueLedger
                rows={[
                  {
                    key: 'Ingestion',
                    value: 'Supported integrations & explicit instrumentation (no passive all-tab monitoring)',
                  },
                  {
                    key: 'Buffer model',
                    value: 'Bounded circular ring buffer with O(1) insertion + chrome.storage.session hydration',
                  },
                  {
                    key: 'Sanitization',
                    value: 'Best-effort pre-storage heuristic redaction before JSON export',
                  },
                ]}
              />

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span className="tech-pill tech-pill--repropack">
                  <span className="status-dot" aria-hidden="true" />
                  Local Browser Buffer
                </span>
                <AppLink to="/products/repropack" className="inline-link">
                  <span>Explore ReproPack architecture</span>
                  <IconArrowRight size={14} />
                </AppLink>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

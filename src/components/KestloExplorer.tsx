import { useRef, useState, type KeyboardEvent } from 'react';
import { KESTLO_WORKFLOWS } from '../config/company';
import { IconShield } from './Icons';

export function KestloExplorer() {
  const [selectedId, setSelectedId] = useState<string>(KESTLO_WORKFLOWS[0]?.id ?? 'compress');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = KESTLO_WORKFLOWS.find((w) => w.id === selectedId) ?? KESTLO_WORKFLOWS[0]!;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % KESTLO_WORKFLOWS.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + KESTLO_WORKFLOWS.length) % KESTLO_WORKFLOWS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = KESTLO_WORKFLOWS.length - 1;

    const target = KESTLO_WORKFLOWS[nextIndex];
    if (target) {
      setSelectedId(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="console-outer">
      <div className="console-inner">
        <div className="console-header">
          <span className="console-title">KESTLO WORKFLOW ENGINE INSPECTOR</span>
          <div className="segmented-tabs" role="tablist" aria-label="Kestlo processing workflows">
            {KESTLO_WORKFLOWS.map((workflow, idx) => {
              const selected = workflow.id === current.id;
              return (
                <button
                  key={workflow.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`kestlo-wf-tab-${workflow.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`kestlo-wf-panel-${workflow.id}`}
                  tabIndex={selected ? 0 : -1}
                  className="segmented-tabs__btn"
                  onClick={() => setSelectedId(workflow.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  {workflow.name}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`kestlo-wf-panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`kestlo-wf-tab-${current.id}`}
          className="console-body"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.125rem' }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: '0.75rem',
            }}
          >
            <div>
              <h3 style={{ fontSize: 'var(--text-lg)' }}>{current.name}</h3>
              <p style={{ fontSize: 'var(--text-sm)', marginBlockStart: '0.25rem' }}>
                {current.summary}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
              <span className="tech-pill">In: {current.inputFormats.join(' / ')}</span>
              <span className="tech-pill tech-pill--kestlo">
                Out: {current.outputFormats.join(' / ')}
              </span>
            </div>
          </div>

          <div
            style={{
              padding: '1rem 1.125rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-inset)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              On-device pipeline
            </span>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', maxInlineSize: '72ch' }}>
              {current.technicalDetail}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.625rem',
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
            }}
          >
            <IconShield
              size={16}
              style={{ color: 'var(--product-kestlo)', flexShrink: 0, marginBlockStart: '0.125rem' }}
            />
            <span>
              <strong style={{ color: 'var(--text-primary)' }}>Verified boundary: </strong>
              {current.boundaryNote}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

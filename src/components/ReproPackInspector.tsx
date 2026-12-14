import { useState } from 'react';
import { IconAlert, IconShield } from './Icons';

interface SampleDiagnosticEvent {
  readonly id: string;
  readonly label: string;
  readonly category: 'network' | 'auth' | 'custom';
  readonly severity: 'error' | 'warn' | 'info';
  readonly name: string;
  readonly fields: readonly {
    readonly key: string;
    readonly rawValue: string;
    readonly redactedValue: string;
    readonly ruleNote?: string;
  }[];
}

const SAMPLE_EVENTS: readonly SampleDiagnosticEvent[] = [
  {
    id: 'evt-network',
    label: 'Network failure',
    category: 'network',
    severity: 'error',
    name: 'checkout.session.request_failed',
    fields: [
      {
        key: 'method',
        rawValue: '"POST"',
        redactedValue: '"POST"',
      },
      {
        key: 'url',
        rawValue: '"https://api.example.test/v1/charge?session_token=st_99f18a0c"',
        redactedValue: '"https://api.example.test/v1/charge?session_token=[REDACTED]"',
        ruleNote: 'URL secret query parameter',
      },
      {
        key: 'status',
        rawValue: '502',
        redactedValue: '502',
      },
      {
        key: 'authorization',
        rawValue: '"Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1XzQyIn0.sig"',
        redactedValue: '"[REDACTED]"',
        ruleNote: 'Sensitive key + Bearer JWT',
      },
    ],
  },
  {
    id: 'evt-auth',
    label: 'Auth refresh',
    category: 'auth',
    severity: 'warn',
    name: 'auth.token_refresh_retry',
    fields: [
      {
        key: 'attempt',
        rawValue: '2',
        redactedValue: '2',
      },
      {
        key: 'accountEmail',
        rawValue: '"developer@example.org"',
        redactedValue: '"[REDACTED]"',
        ruleNote: 'Email pattern',
      },
      {
        key: 'clientApiKey',
        rawValue: '"sk_test_51PevlenDemoKey0921"',
        redactedValue: '"[REDACTED]"',
        ruleNote: 'Sensitive key + API key prefix',
      },
    ],
  },
];

export function ReproPackInspector() {
  const [selectedEventId, setSelectedEventId] = useState<string>(SAMPLE_EVENTS[0]!.id);
  const [redactionEnabled, setRedactionEnabled] = useState<boolean>(true);

  const activeEvent =
    SAMPLE_EVENTS.find((item) => item.id === selectedEventId) ?? SAMPLE_EVENTS[0]!;
  const redactedCount = activeEvent.fields.filter((f) => f.rawValue !== f.redactedValue).length;

  return (
    <div className="console-outer">
      <div className="console-inner">
        <div className="console-header">
          <span className="console-title">PRE-STORAGE REDACTION PREVIEW (DEMO)</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
            <div className="segmented-tabs" role="group" aria-label="Sample diagnostic events">
              {SAMPLE_EVENTS.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  aria-pressed={ev.id === activeEvent.id}
                  className="segmented-tabs__btn"
                  onClick={() => setSelectedEventId(ev.id)}
                >
                  {ev.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn--secondary"
              style={{ minHeight: '2.375rem', paddingBlock: '0.35rem', paddingInline: '0.75rem', fontSize: 'var(--text-xs)' }}
              aria-pressed={redactionEnabled}
              onClick={() => setRedactionEnabled((prev) => !prev)}
            >
              <span>Heuristic scrubbing: {redactionEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>

        <div className="console-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <div className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>{activeEvent.name}</strong> · category:{' '}
              {activeEvent.category} · severity: {activeEvent.severity}
            </div>
            <span className="tech-pill tech-pill--repropack" role="status" aria-live="polite">
              {redactionEnabled
                ? `${redactedCount} sensitive ${redactedCount === 1 ? 'field' : 'fields'} scrubbed`
                : 'Showing synthetic raw values'}
            </span>
          </div>

          <pre className="code-well" style={{ margin: 0 }}>
            <code>
              {'{\n'}
              {'  "category": '}
              {`"${activeEvent.category}",\n`}
              {'  "severity": '}
              {`"${activeEvent.severity}",\n`}
              {'  "name": '}
              {`"${activeEvent.name}",\n`}
              {'  "payload": {\n'}
              {activeEvent.fields.map((field, index) => {
                const isSensitive = field.rawValue !== field.redactedValue;
                const trailingComma = index < activeEvent.fields.length - 1 ? ',' : '';
                return (
                  <span key={field.key}>
                    {'    '}
                    {`"${field.key}": `}
                    {isSensitive ? (
                      redactionEnabled ? (
                        <span className="redacted-chip">{field.redactedValue}</span>
                      ) : (
                        <span className="raw-warning-chip">{field.rawValue}</span>
                      )
                    ) : (
                      field.rawValue
                    )}
                    {trailingComma}
                    {'\n'}
                  </span>
                );
              })}
              {'  }\n'}
              {'}'}
            </code>
          </pre>

          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.625rem',
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
            }}
          >
            {redactionEnabled ? (
              <IconShield
                size={16}
                style={{ color: 'var(--product-repropack)', flexShrink: 0, marginBlockStart: '0.125rem' }}
              />
            ) : (
              <IconAlert
                size={16}
                style={{ color: 'var(--status-warning)', flexShrink: 0, marginBlockStart: '0.125rem' }}
              />
            )}
            <span>
              <strong style={{ color: 'var(--text-primary)' }}>Technical honesty note: </strong>
              In ReproPack, heuristic scrubbing runs during ingestion before events reach memory or{' '}
              <code className="mono">chrome.storage.session</code>. Because pattern matching is
              best-effort and cannot catch every unstructured secret, always inspect exported JSON
              before sharing externally.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useRef, useState, type KeyboardEvent } from 'react';
import { resolveHref } from '../config/routes';

export function publicAssetUrl(publicPath: string): string {
  return encodeURI(resolveHref(publicPath));
}

interface KestloScreenSpec {
  readonly id: string;
  readonly tabLabel: string;
  readonly caption: string;
  readonly src: string;
  readonly alt: string;
}

const KESTLO_SCREENS: readonly KestloScreenSpec[] = [
  {
    id: 'tools',
    tabLabel: 'PDF & Image Tools',
    caption: 'On-device Compress PDF, Batch Compress, 300-DPI ID Photo & Signature, Merge & Organize.',
    src: '/products/kestlo-tools-dark.png',
    alt: 'Kestlo Android application home screen showing On this device badge, target-size PDF compression presets (100 KB, 200 KB, 500 KB, 1 MB), Batch Compress, ID Photo, Signature, Merge PDF, and Organize PDF tools.',
  },
  {
    id: 'presets',
    tabLabel: 'Form Presets',
    caption: 'Starter portal dimension & KB templates paired with user-created local custom presets.',
    src: '/products/kestlo-presets-dark.png',
    alt: 'Kestlo Android Presets screen showing searchable photo, signature, and PDF dimension templates labeled as starter references alongside custom preset creation.',
  },
  {
    id: 'privacy',
    tabLabel: 'Verified Offline',
    caption: 'Zero network permissions, system picker URI grants only, and automatic 2-hour scratch cleanup.',
    src: '/products/kestlo-privacy-dark.png',
    alt: 'Kestlo Android Settings screen displaying appearance controls, clean temporary workspace indicator, and Verified offline privacy guarantee.',
  },
] as const;

export function KestloDeviceShowcase({ idPrefix = 'kestlo-screen' }: { idPrefix?: string }) {
  const [activeId, setActiveId] = useState<string>(KESTLO_SCREENS[0]!.id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeScreen = KESTLO_SCREENS.find((s) => s.id === activeId) ?? KESTLO_SCREENS[0]!;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowLeft' &&
      event.key !== 'Home' &&
      event.key !== 'End'
    ) {
      return;
    }
    event.preventDefault();
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % KESTLO_SCREENS.length;
    if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + KESTLO_SCREENS.length) % KESTLO_SCREENS.length;
    }
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = KESTLO_SCREENS.length - 1;

    const next = KESTLO_SCREENS[nextIndex];
    if (next) {
      setActiveId(next.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="phone-stage">
      <div className="phone-stage__controls">
        <div
          className="segmented-tabs"
          role="tablist"
          aria-label="Kestlo Android application screens"
        >
          {KESTLO_SCREENS.map((screen, idx) => {
            const selected = screen.id === activeScreen.id;
            return (
              <button
                key={screen.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`${idPrefix}-tab-${screen.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${idPrefix}-panel-${screen.id}`}
                tabIndex={selected ? 0 : -1}
                className="segmented-tabs__btn"
                onClick={() => setActiveId(screen.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                {screen.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${idPrefix}-panel-${activeScreen.id}`}
        role="tabpanel"
        aria-labelledby={`${idPrefix}-tab-${activeScreen.id}`}
        className="phone-stage__viewport"
      >
        <div className="phone-bezel">
          <div className="phone-bezel__camera" aria-hidden="true" />
          <img
            src={publicAssetUrl(activeScreen.src)}
            alt={activeScreen.alt}
            width={1078}
            height={2375}
            loading="lazy"
            decoding="async"
            className="phone-bezel__screen"
          />
        </div>
        <p className="phone-stage__caption">{activeScreen.caption}</p>
      </div>
    </div>
  );
}

interface ReproPackEventItem {
  readonly id: string;
  readonly severity: 'error' | 'warn' | 'info';
  readonly category: string;
  readonly name: string;
  readonly timestamp: string;
  readonly sanitizedPayload: string;
}

const REPROPACK_DEMO_EVENTS: readonly ReproPackEventItem[] = [
  {
    id: 'rp-1',
    severity: 'error',
    category: 'network',
    name: 'checkout.session.request_failed',
    timestamp: '14:22:08.412',
    sanitizedPayload: `{
  "method": "POST",
  "url": "https://api.example.test/v1/charge?token=[REDACTED]",
  "status": 502,
  "authorization": "[REDACTED]"
}`,
  },
  {
    id: 'rp-2',
    severity: 'warn',
    category: 'lifecycle',
    name: 'auth.token_refresh_retry',
    timestamp: '14:22:06.109',
    sanitizedPayload: `{
  "attempt": 2,
  "accountEmail": "[REDACTED]",
  "clientApiKey": "[REDACTED]"
}`,
  },
  {
    id: 'rp-3',
    severity: 'info',
    category: 'storage',
    name: 'session.ring_buffer.checkpoint',
    timestamp: '14:22:01.004',
    sanitizedPayload: `{
  "storageArea": "chrome.storage.session",
  "bufferedEvents": 3,
  "capacity": 1000
}`,
  },
] as const;

type SeverityFilter = 'all' | 'error' | 'warn' | 'info';

export function ReproPackBrowserShowcase() {
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('all');
  const [selectedEventId, setSelectedEventId] = useState<string>(REPROPACK_DEMO_EVENTS[0]!.id);

  const visibleEvents =
    severityFilter === 'all'
      ? REPROPACK_DEMO_EVENTS
      : REPROPACK_DEMO_EVENTS.filter((item) => item.severity === severityFilter);

  const activeEvent =
    visibleEvents.find((item) => item.id === selectedEventId) ??
    visibleEvents[0] ??
    REPROPACK_DEMO_EVENTS[0]!;

  return (
    <div className="browser-stage" aria-label="ReproPack Chromium extension interface preview">
      {/* Chromium Browser Top Bar */}
      <div className="browser-stage__chrome">
        <div className="browser-stage__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-stage__address mono">
          <span>localhost:5173/checkout</span>
        </div>
        <div className="browser-stage__ext-pin" title="Pinned ReproPack MV3 extension">
          <img
            src={publicAssetUrl('/products/repropack-icon-128.png')}
            alt="ReproPack extension toolbar icon"
            width={18}
            height={18}
            loading="lazy"
            decoding="async"
          />
          <span className="mono">MV3</span>
        </div>
      </div>

      {/* Authentic ReproPack v0.3.0 Extension Popup Surface */}
      <div className="rp-popup">
        <div className="rp-popup__header">
          <div className="rp-popup__brand">
            <img
              src={publicAssetUrl('/products/repropack-logo.png')}
              alt="ReproPack icon"
              width={32}
              height={32}
              loading="lazy"
              decoding="async"
              className="rp-popup__logo"
            />
            <div>
              <div className="rp-popup__title-row">
                <span className="rp-popup__title">ReproPack</span>
                <span className="rp-popup__version mono">v0.3.0</span>
              </div>
              <div className="rp-popup__status">
                <span className="rp-popup__live-dot" aria-hidden="true" />
                <span>Active (Local Session)</span>
              </div>
            </div>
          </div>

          <span className="rp-popup__export-badge mono">Export JSON</span>
        </div>

        <div className="rp-popup__notice">
          <strong>100% Local-First &amp; Zero-Cloud:</strong> Passive third-party network
          interception is disabled. Only extension-initiated requests and explicitly instrumented
          APIs are recorded.
        </div>

        <div className="rp-popup__toolbar">
          <div className="rp-popup__pills" role="group" aria-label="Filter sample diagnostic severity">
            {(['all', 'error', 'warn', 'info'] as const).map((sev) => {
              const count =
                sev === 'all'
                  ? REPROPACK_DEMO_EVENTS.length
                  : REPROPACK_DEMO_EVENTS.filter((e) => e.severity === sev).length;
              return (
                <button
                  key={sev}
                  type="button"
                  aria-pressed={severityFilter === sev}
                  className={`rp-pill rp-pill--${sev}`}
                  onClick={() => setSeverityFilter(sev)}
                >
                  <span>{sev === 'all' ? 'All' : sev.charAt(0).toUpperCase() + sev.slice(1)}</span>
                  <span className="rp-pill__count mono">{count}</span>
                </button>
              );
            })}
          </div>
          <span className="rp-popup__capacity mono tabular">Capacity: 1,000</span>
        </div>

        <div className="rp-popup__events" role="list" aria-label="Captured diagnostic events">
          {visibleEvents.map((ev) => {
            const isSelected = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                role="listitem"
                aria-pressed={isSelected}
                className={`rp-event-row${isSelected ? ' rp-event-row--active' : ''}`}
                onClick={() => setSelectedEventId(ev.id)}
              >
                <span className={`rp-sev-tag rp-sev-tag--${ev.severity} mono`}>
                  {ev.severity.toUpperCase()}
                </span>
                <span className="rp-event-row__name mono">{ev.name}</span>
                <span className="rp-event-row__time mono tabular">{ev.timestamp}</span>
              </button>
            );
          })}
        </div>

        <div className="rp-popup__drawer">
          <div className="rp-popup__drawer-head">
            <span className="mono">Payload (Sanitized &amp; Redacted)</span>
            <span className="mono">{activeEvent.category}</span>
          </div>
          <pre className="rp-popup__json mono">
            <code>{activeEvent.sanitizedPayload}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

/**
 * Supplied Full Horizontal PEVLEN Brandplate:
 * Glossy PEVLEN Silver Emblem.png (2172 x 724)
 */
export function PevlenHorizontalPlate() {
  return (
    <figure className="brandplate-frame">
      <img
        src={publicAssetUrl('/Glossy PEVLEN Silver Emblem.png')}
        alt="PEVLEN two-part silver emblem and wide-spaced uppercase wordmark on deep black"
        width={2172}
        height={724}
        loading="lazy"
        decoding="async"
        className="brandplate-img"
      />
    </figure>
  );
}

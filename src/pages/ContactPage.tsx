import { useState } from 'react';
import { PRODUCTS } from '../config/company';
import {
  IconArrowRight,
  IconCheck,
  IconCopy,
  IconMail,
  KestloMark,
} from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow } from '../components/Primitives';

const SUPPORT_EMAIL = 'pevlen.support@gmail.com';

async function copyEmailToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function ContactPage() {
  const [copyFeedback, setCopyFeedback] = useState<string>('');

  const handleCopy = async () => {
    const ok = await copyEmailToClipboard(SUPPORT_EMAIL);
    setCopyFeedback(
      ok
        ? `Copied ${SUPPORT_EMAIL} to clipboard.`
        : `Select and copy ${SUPPORT_EMAIL} directly.`,
    );
  };

  return (
    <>
      <section className="arch-band arch-section">
        <div className="container">
          <SectionEyebrow label="CONTACT · PEVLEN" />
          <h1 style={{ maxInlineSize: '18ch' }}>Product support &amp; enquiries.</h1>
          <p className="hero-lead">
            Contact PEVLEN for product questions, technical issues, bug reports, and general
            assistance.
          </p>

          <div role="status" aria-live="polite" className="sr-only">
            {copyFeedback}
          </div>

          <div style={{ marginBlockStart: 'var(--space-8)', maxInlineSize: '44rem' }}>
            <div className="support-spotlight">
              <div>
                <span
                  className="mono"
                  style={{
                    display: 'block',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-signal)',
                    marginBlockEnd: 'var(--space-2)',
                  }}
                >
                  Official support email
                </span>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="support-spotlight__address"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>

              <p style={{ fontSize: 'var(--text-sm)' }}>
                For product support and enquiries across PEVLEN software, email us directly at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-link mono">
                  {SUPPORT_EMAIL}
                </a>
                . Please avoid sending confidential personal documents or unredacted credentials.
              </p>

              <div className="support-spotlight__actions">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="btn btn--primary btn--icon-start"
                >
                  <IconMail size={16} />
                  <span>Email Support</span>
                </a>
                <button
                  type="button"
                  className="btn btn--secondary btn--icon-start"
                  onClick={handleCopy}
                >
                  <IconCopy size={15} />
                  <span>Copy email address</span>
                </button>
              </div>

              {copyFeedback ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--accent-signal)',
                    fontWeight: 500,
                  }}
                >
                  <IconCheck size={15} />
                  <span>{copyFeedback}</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="arch-band arch-band--subtle arch-section" aria-labelledby="kestlo-support-heading">
        <div className="container">
          <div className="split-grid">
            <div
              className="arch-frame"
              style={{
                padding: 'clamp(1.375rem, 3vw, 2rem)',
                borderColor: 'var(--product-kestlo-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                <KestloMark size={42} />
                <div>
                  <h2 id="kestlo-support-heading" style={{ fontSize: 'var(--text-lg)' }}>
                    Kestlo Android support
                  </h2>
                  <span className="mono" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                    {PRODUCTS.kestlo.platform} · {PRODUCTS.kestlo.identifier}
                  </span>
                </div>
              </div>

              <p style={{ fontSize: 'var(--text-sm)' }}>
                Need help with Kestlo PDF compression, photo and signature resizing, page
                organization, or form presets? Email{' '}
                <a href={`mailto:${SUPPORT_EMAIL}?subject=Kestlo%20Support`} className="inline-link mono">
                  {SUPPORT_EMAIL}
                </a>{' '}
                with your Android OS version and a brief description of the issue. Because Kestlo
                processes files offline on your device, PEVLEN never has access to your documents
                unless you choose to describe an issue to us.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
                <AppLink to="/products/kestlo" className="inline-link">
                  <span>Kestlo overview</span>
                  <IconArrowRight size={14} />
                </AppLink>
                <AppLink to="/privacy/kestlo" className="inline-link">
                  <span>Kestlo Privacy Policy</span>
                  <IconArrowRight size={14} />
                </AppLink>
                <AppLink to="/terms/kestlo" className="inline-link">
                  <span>Kestlo Terms of Service</span>
                  <IconArrowRight size={14} />
                </AppLink>
              </div>
            </div>

            <div className="arch-frame" style={{ padding: 'clamp(1.375rem, 3vw, 2rem)' }}>
              <h2 style={{ fontSize: 'var(--text-lg)', marginBlockEnd: 'var(--space-3)' }}>
                What you can contact us about
              </h2>
              <KeyValueLedger
                rows={[
                  {
                    key: 'Product questions',
                    value:
                      'Capabilities, platform compatibility, and technical boundaries for Kestlo and ReproPack.',
                  },
                  {
                    key: 'Bug reports',
                    value:
                      'Steps to reproduce unexpected behavior alongside your Android or Chromium browser version.',
                  },
                  {
                    key: 'Privacy & legal',
                    value: (
                      <span>
                        Questions regarding our{' '}
                        <AppLink to="/privacy" className="inline-link">
                          Privacy Policy
                        </AppLink>{' '}
                        or{' '}
                        <AppLink to="/terms" className="inline-link">
                          Terms of Service
                        </AppLink>
                        .
                      </span>
                    ),
                  },
                  {
                    key: 'General enquiries',
                    value: 'Company, partnership, or responsible security disclosure enquiries.',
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

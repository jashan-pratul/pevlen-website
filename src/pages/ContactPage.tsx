import { useRef, useState, type FormEvent } from 'react';
import { COMPANY } from '../config/company';
import {
  IconAlert,
  IconCheck,
  IconCopy,
  IconDownload,
  IconMail,
} from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow } from '../components/Primitives';

const INQUIRY_TOPICS = [
  'General company inquiry',
  'Kestlo product feedback or support',
  'ReproPack developer feedback or support',
  'Responsible security or privacy report',
  'Business inquiry',
] as const;

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to legacy textarea copy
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
  const verifiedEmail = COMPANY.contact.email;

  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ subject?: string; message?: string }>({});
  const [preparedDraft, setPreparedDraft] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string>('');

  const subjectRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleCopyEmail = async () => {
    if (!verifiedEmail) return;
    const ok = await writeClipboard(verifiedEmail);
    setStatusNotice(
      ok
        ? `Copied ${verifiedEmail} to clipboard.`
        : `Select and copy ${verifiedEmail} manually.`,
    );
  };

  const buildFormattedBody = (): { resolvedSubject: string; fullBody: string } => {
    const cleanSubject = subject.trim();
    const resolvedSubject = `[PEVLEN · ${topic}] ${cleanSubject}`;
    const lines = [
      `Organization: ${COMPANY.wordmark}`,
      `Topic: ${topic}`,
      senderName.trim() ? `From: ${senderName.trim()}` : null,
      '',
      message.trim(),
    ].filter((line): line is string => line !== null);
    return {
      resolvedSubject,
      fullBody: lines.join('\n'),
    };
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { subject?: string; message?: string } = {};

    if (subject.trim().length < 3) {
      nextErrors.subject =
        'Enter a short subject (at least 3 characters) describing your inquiry.';
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'Include a brief message (at least 10 characters) so your inquiry has clear context.';
    }

    setErrors(nextErrors);

    if (nextErrors.subject) {
      subjectRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const { resolvedSubject, fullBody } = buildFormattedBody();
    const headerLine = verifiedEmail ? `To: ${verifiedEmail}\n` : '';
    const formattedForCopy = `${headerLine}Subject: ${resolvedSubject}\n\n${fullBody}`;
    setPreparedDraft(formattedForCopy);

    if (verifiedEmail) {
      const mailtoHref = `mailto:${verifiedEmail}?subject=${encodeURIComponent(
        resolvedSubject,
      )}&body=${encodeURIComponent(fullBody)}`;
      setStatusNotice('Opening your default email application with your inquiry draft.');
      window.location.href = mailtoHref;
    } else {
      setStatusNotice(
        'Prepared your structured inquiry brief below. Copy or download it for your records.',
      );
    }
  };

  const handleCopyPreparedDraft = async () => {
    if (!preparedDraft) return;
    const ok = await writeClipboard(preparedDraft);
    setStatusNotice(
      ok
        ? 'Copied formatted inquiry brief to clipboard.'
        : 'Unable to access clipboard automatically; select the text box below to copy.',
    );
  };

  const handleDownloadDraft = () => {
    if (!preparedDraft || typeof document === 'undefined') return;
    const blob = new Blob([preparedDraft], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pevlen-inquiry-brief.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatusNotice('Downloaded pevlen-inquiry-brief.txt.');
  };

  return (
    <>
      <section className="arch-band arch-section">
        <div className="container">
          <SectionEyebrow label="CONTACT · PEVLEN" />
          <h1 style={{ maxInlineSize: '18ch' }}>Company inquiries &amp; product feedback.</h1>
          <p className="hero-lead">
            Reach PEVLEN regarding company inquiries, product feedback on Kestlo or ReproPack,
            technical questions, or responsible security and privacy disclosures.
          </p>
        </div>
      </section>

      <section className="arch-band arch-band--subtle arch-section">
        <div className="container">
          {/* Persistent polite live region mounted upfront per WCAG 4.1.3 */}
          <div role="status" aria-live="polite" className="sr-only">
            {statusNotice}
          </div>

          <div className="split-grid">
            {/* Left Column: Verified Business Contact Status & Routing */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              {verifiedEmail ? (
                <div
                  className="arch-frame"
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-4)',
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Official company email
                  </span>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                    <a
                      href={`mailto:${verifiedEmail}`}
                      className="mono"
                      style={{
                        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        textDecoration: 'underline',
                        textDecorationColor: 'var(--accent-signal)',
                        textUnderlineOffset: '0.25em',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {verifiedEmail}
                    </a>
                    <p style={{ fontSize: 'var(--text-sm)' }}>
                      Inquiries route directly to PEVLEN without third-party form processors.
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    <a
                      href={`mailto:${verifiedEmail}`}
                      className="btn btn--secondary btn--icon-start"
                    >
                      <IconMail size={16} />
                      <span>Open in mail client</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn--quiet btn--icon-start"
                      onClick={handleCopyEmail}
                    >
                      <IconCopy size={15} />
                      <span>Copy email address</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className="arch-frame"
                  style={{
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-signal)',
                    }}
                  >
                    Direct communication
                  </span>
                  <h2 style={{ fontSize: 'var(--text-lg)' }}>
                    Company inbox routing
                  </h2>
                  <p style={{ fontSize: 'var(--text-sm)' }}>
                    Dedicated public company email routing on{' '}
                    <span className="mono">{COMPANY.domain}</span> is published here only once the
                    domain mailbox is live and verified. You can prepare a structured inquiry brief
                    using the client-side composer on this page—processed locally in your browser
                    without external form trackers.
                  </p>
                </div>
              )}

              <div className="arch-frame" style={{ padding: '1.5rem' }}>
                <h2 style={{ fontSize: 'var(--text-lg)', marginBlockEnd: 'var(--space-3)' }}>
                  Inquiry guidelines
                </h2>
                <KeyValueLedger
                  rows={[
                    {
                      key: 'Kestlo (Android)',
                      value:
                        'Include your Android OS version and document format (PDF, JPEG, PNG, or WEBP) if reporting an issue.',
                    },
                    {
                      key: 'ReproPack (MV3)',
                      value:
                        'Include your Chromium browser version and sanitized diagnostic context when describing extension behavior.',
                    },
                    {
                      key: 'Security & privacy',
                      value:
                        'Do not transmit confidential personal documents or unredacted credentials in initial inquiries.',
                    },
                    {
                      key: 'Legal policies',
                      value: (
                        <span>
                          <AppLink to="/privacy" className="inline-link">
                            PEVLEN privacy
                          </AppLink>{' '}
                          ·{' '}
                          <AppLink to="/privacy/kestlo" className="inline-link">
                            Kestlo privacy
                          </AppLink>{' '}
                          ·{' '}
                          <AppLink to="/terms" className="inline-link">
                            Terms
                          </AppLink>
                        </span>
                      ),
                    },
                  ]}
                />
              </div>
            </div>

            {/* Right Column: Client-Side Structured Inquiry Composer */}
            <div className="arch-frame" style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBlockEnd: '0.375rem' }}>
                Compose an inquiry
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', marginBlockEnd: 'var(--space-6)' }}>
                {verifiedEmail ? (
                  <>
                    Draft your message below to open your email application pre-addressed to{' '}
                    <span className="mono">{verifiedEmail}</span>, or copy the formatted message
                    for webmail.
                  </>
                ) : (
                  <>
                    Prepare a structured inquiry brief locally in your browser to copy or export as
                    plain text.
                  </>
                )}
              </p>

              <form className="form-stack" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="contact-topic" className="form-label">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    className="form-control"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    {INQUIRY_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name or organization{' '}
                    <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="form-control"
                    placeholder="Alex Rivera"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    className="form-control"
                    placeholder="Question regarding Kestlo batch PDF export"
                    value={subject}
                    aria-invalid={errors.subject ? 'true' : undefined}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                  />
                  {errors.subject ? (
                    <span id="contact-subject-error" className="form-error">
                      <IconAlert size={14} />
                      <span>{errors.subject}</span>
                    </span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <span id="contact-message-hint" className="form-hint">
                    Do not include confidential documents or unredacted credentials.
                  </span>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    required
                    className="form-control"
                    placeholder="Share context, questions, or steps to reproduce..."
                    value={message}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={
                      errors.message
                        ? 'contact-message-hint contact-message-error'
                        : 'contact-message-hint'
                    }
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                  />
                  {errors.message ? (
                    <span id="contact-message-error" className="form-error">
                      <IconAlert size={14} />
                      <span>{errors.message}</span>
                    </span>
                  ) : null}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <button type="submit" className="btn btn--primary btn--icon-start">
                    <IconMail size={16} />
                    <span>{verifiedEmail ? 'Compose in email client' : 'Prepare inquiry brief'}</span>
                  </button>
                </div>
              </form>

              {statusNotice ? (
                <div
                  style={{
                    marginBlockStart: 'var(--space-4)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--accent-signal)',
                    fontWeight: 500,
                  }}
                >
                  <IconCheck size={15} />
                  <span>{statusNotice}</span>
                </div>
              ) : null}

              {preparedDraft ? (
                <div
                  style={{
                    marginBlockStart: 'var(--space-6)',
                    paddingBlockStart: 'var(--space-5)',
                    borderBlockStart: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-secondary)',
                        fontWeight: 600,
                      }}
                    >
                      Formatted inquiry brief:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn btn--secondary btn--icon-start"
                        style={{
                          minHeight: '2.25rem',
                          paddingBlock: '0.35rem',
                          paddingInline: '0.75rem',
                          fontSize: 'var(--text-xs)',
                        }}
                        onClick={handleCopyPreparedDraft}
                      >
                        <IconCopy size={14} />
                        <span>Copy brief</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--quiet btn--icon-start"
                        style={{
                          minHeight: '2.25rem',
                          paddingBlock: '0.35rem',
                          paddingInline: '0.75rem',
                          fontSize: 'var(--text-xs)',
                        }}
                        onClick={handleDownloadDraft}
                      >
                        <IconDownload size={14} />
                        <span>Download .txt</span>
                      </button>
                    </div>
                  </div>
                  <pre className="code-well" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>
                    {preparedDraft}
                  </pre>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

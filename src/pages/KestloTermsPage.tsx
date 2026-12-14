import { COMPANY, PRODUCTS } from '../config/company';
import { IconArrowLeft, IconArrowRight, IconMail, KestloMark } from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow, SpecBar } from '../components/Primitives';

const SUPPORT_EMAIL = 'pevlen.support@gmail.com';
const KESTLO_PRIVACY_CANONICAL = 'https://www.pevlen.com/privacy/kestlo';

const KESTLO_TERMS_TOC = [
  { id: 'agreement', label: '1. Scope & publisher' },
  { id: 'functionality', label: '2. Intended utility & local processing' },
  { id: 'user-responsibility', label: '3. User responsibilities & documents' },
  { id: 'acceptable-use', label: '4. Acceptable use & restrictions' },
  { id: 'availability', label: '5. Compatibility & technical limits' },
  { id: 'intellectual-property', label: '6. Intellectual property & open source' },
  { id: 'disclaimers-liability', label: '7. Disclaimers & liability limits' },
  { id: 'updates-termination', label: '8. Changes & discontinuation' },
  { id: 'privacy-support', label: '9. Privacy policy & support contact' },
] as const;

export function KestloTermsPage() {
  return (
    <>
      <section className="arch-band arch-section arch-section--compact">
        <div className="container">
          <div style={{ marginBlockEnd: 'var(--space-5)' }}>
            <AppLink to="/terms" className="inline-link">
              <IconArrowLeft size={14} />
              <span>Back to PEVLEN Terms of Service</span>
            </AppLink>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.875rem',
              marginBlockEnd: 'var(--space-4)',
            }}
          >
            <KestloMark size={42} />
            <div>
              <span className="tech-pill tech-pill--kestlo">{PRODUCTS.kestlo.identifier}</span>
            </div>
          </div>

          <SectionEyebrow label="LEGAL · KESTLO APPLICATION TERMS OF SERVICE" />
          <h1>Kestlo Terms of Service</h1>
          <p className="hero-lead">
            Terms governing installation and use of the Kestlo Android document utility application,
            published by {COMPANY.wordmark}.
          </p>
          <p
            className="mono tabular"
            style={{
              marginBlockStart: 'var(--space-4)',
              fontSize: 'var(--text-xs)',
              color: 'var(--text-muted)',
            }}
          >
            Effective date: {COMPANY.legal.effectiveDate} · Application ID:{' '}
            {PRODUCTS.kestlo.identifier}
          </p>

          <div style={{ marginBlockStart: 'var(--space-8)' }}>
            <SpecBar
              items={[
                { label: 'Publisher', value: 'PEVLEN' },
                { label: 'Application', value: 'Kestlo (Android 8.0+)' },
                { label: 'Processing model', value: 'Local on-device execution' },
                { label: 'Support contact', value: SUPPORT_EMAIL },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="arch-band arch-section">
        <div className="container">
          <div className="legal-layout">
            <nav className="legal-toc" aria-label="On this page">
              <div className="legal-toc__title">Contents</div>
              <ul className="legal-toc__list">
                {KESTLO_TERMS_TOC.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="legal-toc__link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="legal-prose">
              <section id="agreement" className="legal-clause">
                <h2>1. Scope, publisher &amp; acceptance</h2>
                <p>
                  These Kestlo Terms of Service (“Terms”) govern your download, installation, and
                  use of the <strong>Kestlo</strong> Android mobile application (package identifier{' '}
                  <code className="mono">com.pevlen.kestlo</code>, “the App”), developed and
                  published under the <strong>{COMPANY.wordmark}</strong> software brand (“PEVLEN”,
                  “we”, “us”, or “our”).
                </p>
                <p>
                  By installing or using Kestlo, you agree to these Terms. If you do not agree to
                  these Terms, do not install or use the App and uninstall any copy from your
                  device. Where you obtain Kestlo through an app distribution platform such as
                  Google Play, your download and use are also subject to that platform’s applicable
                  terms of service.
                </p>
              </section>

              <section id="functionality" className="legal-clause">
                <h2>2. Intended document utility functionality &amp; local processing</h2>
                <p>
                  Kestlo is a general-purpose mobile document preparation utility designed to assist
                  with everyday file formatting tasks on Android devices, including:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>PDF compression &amp; batch PDF compression:</strong> Target-size PDF
                    optimization (prioritizing vector text preservation before bounded page
                    rasterization) and sequential multi-file compression (2 to 10 PDFs) with
                    individual file or ZIP archive export.
                  </li>
                  <li>
                    <strong>Photo &amp; signature resizing:</strong> Image resizing and cropping by
                    pixel dimensions or 300-DPI physical dimensions (mm/cm) with EXIF orientation
                    normalization and JPEG or PNG output.
                  </li>
                  <li>
                    <strong>PDF merge &amp; page organization:</strong> Combining multiple PDFs,
                    extracting page subsets, reordering or deleting pages, and applying 90°/180°/270°
                    page rotations.
                  </li>
                  <li>
                    <strong>Specification presets:</strong> Starter reference templates (clearly
                    marked <em>Suggested · Unverified</em>) and user-created custom presets stored
                    locally on the device.
                  </li>
                </ul>
                <p>
                  Consistent with Kestlo’s technical implementation, document and image processing is
                  designed to occur locally on your Android device. Kestlo does not declare{' '}
                  <code className="mono">android.permission.INTERNET</code> or broad external
                  storage permissions, requires no user account, and opens or writes files strictly
                  through the Android system file picker, Photo Picker, and system save/share
                  dialogs.
                </p>
              </section>

              <section id="user-responsibility" className="legal-clause">
                <h2>3. User responsibility for selected documents &amp; outputs</h2>
                <p>
                  Because Kestlo operates locally on files that you choose on your device, you
                  retain full control over—and responsibility for—the files you process and the
                  outputs you export:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>Authority to process files:</strong> You are solely responsible for
                    ensuring that you own or have lawful authorization to open, resize, compress,
                    merge, modify, save, and share every document, photograph, or signature image
                    you select in Kestlo.
                  </li>
                  <li>
                    <strong>Verification against official submission rules:</strong> Built-in form
                    presets in Kestlo are provided strictly as unverified starter conveniences (
                    <em>Suggested · Unverified</em>). Government portals, examination boards, travel
                    authorities, and institutions change file-size, DPI, background, and dimension
                    rules without notice. You are responsible for inspecting every exported file for
                    legibility, accuracy, and compliance with the receiving authority’s current
                    official instructions before submitting it.
                  </li>
                  <li>
                    <strong>Backups &amp; source files:</strong> While Kestlo writes exported files
                    to new user-selected destinations rather than overwriting your original source
                    files, you remain responsible for maintaining independent backups of important
                    documents on your device or storage media.
                  </li>
                  <li>
                    <strong>Encrypted or password-protected PDFs:</strong> Kestlo detects encrypted
                    PDFs locally and does not bypass document password protection; you must only
                    unlock documents you are authorized to access.
                  </li>
                </ul>
              </section>

              <section id="acceptable-use" className="legal-clause">
                <h2>4. Acceptable use &amp; prohibited misuse</h2>
                <p>You agree to use Kestlo lawfully and responsibly. You must not:</p>
                <ul className="legal-list">
                  <li>
                    Use Kestlo to forge, falsify, unlawfully alter, or misrepresent official
                    identities, signatures, academic records, financial statements, or legal
                    instruments in violation of applicable law.
                  </li>
                  <li>
                    Process confidential or third-party personal documents without appropriate legal
                    authority or consent.
                  </li>
                  <li>
                    Repackage, redistribute, sell, or publish modified or unmodified copies of the
                    Kestlo APK/AAB under the PEVLEN or Kestlo name, or misrepresent unofficial builds
                    as official PEVLEN software.
                  </li>
                  <li>
                    Attempt to tamper with application signing integrity or reverse engineer
                    proprietary components of the App, except to the extent such restrictions are
                    prohibited by applicable law or permitted by the licenses of bundled open-source
                    libraries.
                  </li>
                </ul>
              </section>

              <section id="availability" className="legal-clause">
                <h2>5. Compatibility, availability &amp; technical limitations</h2>
                <div className="arch-frame" style={{ padding: '1.25rem', marginBlockStart: 'var(--space-2)' }}>
                  <KeyValueLedger
                    rows={[
                      {
                        key: 'Device compatibility',
                        value:
                          'Kestlo targets Android 8.0 (API level 26) and newer. Processing speed and maximum practical page counts depend on your device’s available RAM, CPU, and local free storage.',
                      },
                      {
                        key: 'Best-effort compression',
                        value:
                          'Target-size PDF and image compression operates on a best-effort basis above a readability floor (110 DPI / Q45 for rasterized PDF pages) and cannot guarantee achieving an arbitrary KB target on every high-density scan. If compressed output would exceed the input size, Kestlo retains the smaller original bytes.',
                      },
                      {
                        key: 'Updates & availability',
                        value:
                          'Because Kestlo runs locally offline without a cloud backend, installed versions continue operating locally on compatible devices, but PEVLEN does not guarantee indefinite future feature updates or compatibility with unreleased Android versions.',
                      },
                    ]}
                  />
                </div>
              </section>

              <section id="intellectual-property" className="legal-clause">
                <h2>6. Intellectual property &amp; open-source components</h2>
                <p>
                  <strong>Your files belong to you:</strong> PEVLEN claims zero ownership or license
                  rights over the documents, photographs, signatures, or exported files you create
                  or process using Kestlo.
                </p>
                <p>
                  <strong>Application ownership:</strong> The <strong>Kestlo</strong> and{' '}
                  <strong>PEVLEN</strong> names, logos, visual interface design, and original
                  application source code are owned by PEVLEN and protected by applicable
                  intellectual property laws. Subject to these Terms, PEVLEN grants you a personal,
                  non-exclusive, non-transferable, revocable license to install and use Kestlo on
                  Android devices that you own or control.
                </p>
                <p>
                  <strong>Open-source software:</strong> Kestlo incorporates permissive open-source
                  libraries—including AndroidX Jetpack libraries, Kotlin Coroutines and
                  Serialization, Apache PDFBox-Android (and transitive Bouncy Castle components),{' '}
                  <em>Instrument Sans</em>, and <em>IBM Plex Mono</em>. Those components remain
                  governed by their respective open-source licenses (such as Apache License 2.0,
                  MIT-style licenses, and SIL Open Font License 1.1).
                </p>
              </section>

              <section id="disclaimers-liability" className="legal-clause">
                <h2>7. Disclaimers &amp; limitation of liability</h2>
                <p>
                  To the maximum extent permitted by applicable law, Kestlo is provided on an “as
                  is” and “as available” basis without express or implied warranties of any kind,
                  including implied warranties of merchantability, fitness for a particular
                  purpose, or non-infringement. PEVLEN does not warrant that outputs produced with
                  Kestlo will be accepted by any third-party portal or authority, that compression
                  will reach every requested file-size target, or that the App will operate without
                  interruption or error on every device configuration.
                </p>
                <p>
                  To the maximum extent permitted by applicable law, PEVLEN shall not be liable for
                  any indirect, incidental, consequential, special, or punitive damages—including
                  rejected applications, missed filing deadlines, loss of data, or lost
                  opportunities—arising out of or related to your use of or inability to use Kestlo.
                </p>
                <p>
                  <strong>Preservation of mandatory consumer rights:</strong> Nothing in these Terms
                  excludes, restricts, or modifies any consumer guarantee, statutory right, or
                  liability that cannot lawfully be excluded or limited under the mandatory consumer
                  protection laws of your jurisdiction.
                </p>
              </section>

              <section id="updates-termination" className="legal-clause">
                <h2>8. Term, termination &amp; changes to these Terms</h2>
                <p>
                  You may stop using Kestlo at any time by uninstalling the App from your device,
                  which removes its private app-sandboxed settings, custom presets, and cached
                  temporary files (any files you previously saved to user-selected device folders
                  remain in your device storage under your control).
                </p>
                <p>
                  Your license under these Terms terminates automatically if you materially breach
                  Section 4 (Acceptable use &amp; prohibited misuse). PEVLEN reserves the right to
                  modify, suspend, or discontinue future distribution of Kestlo or update these
                  Terms when new features or legal requirements arise, publishing the updated Terms
                  at <span className="mono">https://pevlen.com/terms/kestlo</span> with a revised
                  effective date.
                </p>
              </section>

              <section id="privacy-support" className="legal-clause">
                <h2>9. Privacy policy &amp; support contact</h2>
                <p>
                  For full technical details on Kestlo’s zero-network permission model, Android
                  Storage Access Framework file access, local storage retention, and bundled SDK
                  audit, review the dedicated Kestlo Privacy Policy:
                </p>
                <p>
                  <AppLink to="/privacy/kestlo" className="inline-link">
                    <span>Kestlo Privacy Policy ({KESTLO_PRIVACY_CANONICAL})</span>
                    <IconArrowRight size={14} />
                  </AppLink>
                </p>
                <p>
                  For Kestlo product support, bug reports, technical assistance, or questions about
                  these Terms, contact PEVLEN at:
                </p>
                <p>
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-link mono">
                    <IconMail size={15} />
                    <span>{SUPPORT_EMAIL}</span>
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

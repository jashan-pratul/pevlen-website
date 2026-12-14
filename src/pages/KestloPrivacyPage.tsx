import { COMPANY, PRODUCTS } from '../config/company';
import { IconArrowLeft, KestloMark } from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow, SpecBar } from '../components/Primitives';

const KESTLO_TOC = [
  { id: 'summary', label: '1. Technical summary' },
  { id: 'permissions', label: '2. Android permissions & backup' },
  { id: 'file-access', label: '3. How files are accessed & shared' },
  { id: 'local-storage', label: '4. Local on-device data & retention' },
  { id: 'libraries', label: '5. Bundled libraries & SDK audit' },
  { id: 'distribution', label: '6. App store distribution' },
  { id: 'controls-contact', label: '7. User controls & contact' },
] as const;

export function KestloPrivacyPage() {
  return (
    <>
      <section className="arch-band arch-section arch-section--compact">
        <div className="container">
          <div style={{ marginBlockEnd: 'var(--space-5)' }}>
            <AppLink to="/privacy" className="inline-link">
              <IconArrowLeft size={14} />
              <span>Back to PEVLEN Privacy Policy</span>
            </AppLink>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', marginBlockEnd: 'var(--space-4)' }}>
            <KestloMark size={42} />
            <div>
              <span className="tech-pill tech-pill--kestlo">com.pevlen.kestlo</span>
            </div>
          </div>

          <SectionEyebrow label="LEGAL · KESTLO APPLICATION PRIVACY POLICY" />
          <h1>Kestlo privacy policy</h1>
          <p className="hero-lead">
            Implementation-verified privacy disclosure for the Kestlo Android application, published
            by {COMPANY.name}.
          </p>
          <p
            className="mono tabular"
            style={{ marginBlockStart: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}
          >
            Effective date: {COMPANY.legal.effectiveDate} · Applies to package ID:{' '}
            {PRODUCTS.kestlo.identifier}
          </p>

          <div style={{ marginBlockStart: 'var(--space-8)' }}>
            <SpecBar
              items={[
                { label: 'Network permissions', value: 'None (0 INTERNET)' },
                { label: 'Storage permissions', value: 'None (System SAF grants)' },
                { label: 'Analytics / Ads SDKs', value: 'None bundled' },
                { label: 'Cloud Auto Backup', value: 'Disabled (allowBackup=false)' },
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
                {KESTLO_TOC.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="legal-toc__link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="legal-prose">
              <section id="summary" className="legal-clause">
                <h2>1. Technical summary</h2>
                <p>
                  <strong>Kestlo</strong> (<code className="mono">com.pevlen.kestlo</code>) is an
                  offline-first Android utility for PDF compression, batch PDF compression, photo and
                  signature resizing, PDF merging, page organization, and document specification
                  presets.
                </p>
                <p>
                  Kestlo does <strong>not</strong> collect, transmit, upload, or sell your documents,
                  photos, signatures, personal identity data, usage analytics, or crash telemetry.
                  All document and image processing executes locally on your Android device. Kestlo
                  has no user accounts and connects to no Pevlen or third-party servers.
                </p>
              </section>

              <section id="permissions" className="legal-clause">
                <h2>2. Android permissions & cloud backup posture</h2>
                <p>
                  Kestlo’s source and merged <code className="mono">AndroidManifest.xml</code> are
                  architected under a strict zero-runtime-permission model:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>No network permissions:</strong> Kestlo does not declare{' '}
                    <code className="mono">android.permission.INTERNET</code> or{' '}
                    <code className="mono">android.permission.ACCESS_NETWORK_STATE</code>. The
                    Android operating system prevents applications without{' '}
                    <code className="mono">INTERNET</code> permission from opening network sockets.
                  </li>
                  <li>
                    <strong>No broad storage or gallery permissions:</strong> Kestlo does not
                    request <code className="mono">READ_EXTERNAL_STORAGE</code>,{' '}
                    <code className="mono">WRITE_EXTERNAL_STORAGE</code>,{' '}
                    <code className="mono">READ_MEDIA_IMAGES</code>,{' '}
                    <code className="mono">READ_MEDIA_VIDEO</code>,{' '}
                    <code className="mono">READ_MEDIA_AUDIO</code>, or{' '}
                    <code className="mono">MANAGE_EXTERNAL_STORAGE</code>. It cannot scan your
                    device folders or photo library in the background.
                  </li>
                  <li>
                    <strong>No camera, location, contacts, or advertising permissions:</strong>{' '}
                    Kestlo requests no hardware sensor, contact list, location, or advertising
                    identifier permissions.
                  </li>
                  <li>
                    <strong>Cloud Auto Backup disabled:</strong> Kestlo explicitly sets{' '}
                    <code className="mono">android:allowBackup="false"</code> in{' '}
                    <code className="mono">AndroidManifest.xml</code> so that temporary document
                    copies, recent export metadata, and local preferences are not automatically
                    uploaded to cloud device-backup services.
                  </li>
                </ul>
                <p style={{ fontSize: 'var(--text-xs)' }}>
                  Note: The merged Android build includes only AndroidX Core’s standard internal
                  signature-level broadcast protection permission (
                  <code className="mono">DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION</code>), which
                  grants zero access to user data or networks. Inside Kestlo’s Settings screen, the
                  app inspects its own installed package permissions via Android’s{' '}
                  <code className="mono">PackageManager</code> so you can verify local-only status on
                  your device.
                </p>
              </section>

              <section id="file-access" className="legal-clause">
                <h2>3. How files are accessed, saved, and shared</h2>
                <ul className="legal-list">
                  <li>
                    <strong>Importing files:</strong> Kestlo opens files exclusively when you select
                    them through Android’s system Storage Access Framework picker (
                    <code className="mono">ActivityResultContracts.OpenDocument</code> /{' '}
                    <code className="mono">GetMultipleContents</code>) or the Android system Photo
                    Picker. Android grants Kestlo temporary read access strictly to the specific URI
                    you picked.
                  </li>
                  <li>
                    <strong>Saving files:</strong> Exported PDFs, images, and ZIP archives are
                    written only to the destination URI you choose via Android’s system save dialog (
                    <code className="mono">CreateDocument</code>). Kestlo never overwrites or mutates
                    your original source files.
                  </li>
                  <li>
                    <strong>Sharing files:</strong> When you explicitly invoke the Share action,
                    Kestlo exposes only the specific staged export file inside{' '}
                    <code className="mono">cacheDir/kestlo_exports/</code> via{' '}
                    <code className="mono">androidx.core.content.FileProvider</code> (
                    <code className="mono">android:exported="false"</code>) with a one-time{' '}
                    <code className="mono">FLAG_GRANT_READ_URI_PERMISSION</code> to the target app
                    you choose in the Android Share sheet. Once shared to another app, that third-party
                    app handles the file under its own privacy policy.
                  </li>
                </ul>
              </section>

              <section id="local-storage" className="legal-clause">
                <h2>4. Local on-device data & retention</h2>
                <p>
                  Kestlo stores a minimal set of operational data inside its private, OS-sandboxed
                  application directories on your device:
                </p>

                <div className="arch-frame" style={{ padding: '1.25rem', marginBlockStart: 'var(--space-2)' }}>
                  <KeyValueLedger
                    rows={[
                      {
                        key: 'Appearance setting',
                        value: (
                          <span>
                            Jetpack Preferences DataStore (<code className="mono">kestlo_settings</code>)
                            stores only your selected appearance mode (<code className="mono">SYSTEM</code>,{' '}
                            <code className="mono">LIGHT</code>, or <code className="mono">DARK</code>).
                          </span>
                        ),
                      },
                      {
                        key: 'Custom presets',
                        value: (
                          <span>
                            If you create custom form presets, their specifications (name, region
                            label, dimensions, KB limits, allowed formats, and notes) are saved
                            locally in <code className="mono">filesDir/custom_presets.json</code>.
                          </span>
                        ),
                      },
                      {
                        key: 'Recent exports list',
                        value: (
                          <span>
                            Metadata for up to <strong>30</strong> recent exports (file name, tool
                            used, MIME type, original/output byte sizes, timestamp, summary note, and
                            optional cached share path) is stored locally in{' '}
                            <code className="mono">filesDir/recent_exports.json</code> for quick
                            access in Settings.
                          </span>
                        ),
                      },
                      {
                        key: 'Temporary job cache',
                        value: (
                          <span>
                            Per-job scratch directories (<code className="mono">cacheDir/kestlo_work/</code>)
                            are deleted immediately in a non-cancellable cleanup block as soon as a
                            compression, resize, merge, or organize job finishes or is cancelled.
                          </span>
                        ),
                      },
                      {
                        key: 'Staged share cache',
                        value: (
                          <span>
                            Staged export copies (<code className="mono">cacheDir/kestlo_exports/</code>)
                            and any orphaned scratch files older than <strong>2 hours</strong> are
                            automatically swept and deleted during storage refresh and app lifecycle
                            cleanup.
                          </span>
                        ),
                      },
                    ]}
                  />
                </div>
              </section>

              <section id="libraries" className="legal-clause">
                <h2>5. Bundled libraries & SDK audit</h2>
                <p>
                  Kestlo embeds <strong>zero</strong> advertising SDKs, analytics SDKs (such as
                  Firebase Analytics or Mixpanel), crash-reporting services (such as Crashlytics or
                  Sentry), remote configuration clients, or network HTTP libraries.
                </p>
                <p>
                  All bundled open-source libraries run strictly locally within the app’s process:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>AndroidX Jetpack & Material 3 Compose</strong> (Core, Lifecycle,
                    Activity, Compose UI, Navigation, DataStore Preferences, ExifInterface — Apache
                    License 2.0) for local user interface, EXIF orientation reading, and local
                    preferences.
                  </li>
                  <li>
                    <strong>Kotlin Coroutines & Kotlinx Serialization JSON</strong> (Apache License
                    2.0) for local concurrency and local preset/history JSON serialization.
                  </li>
                  <li>
                    <strong>Apache PDFBox-Android</strong> (
                    <code className="mono">com.tom-roush:pdfbox-android</code> — Apache License 2.0,
                    including transitive Bouncy Castle cryptographic APIs under MIT-style license)
                    for local PDF structure parsing, image stream re-encoding, merging, page
                    manipulation, and local password-protection detection.
                  </li>
                  <li>
                    <strong>Bundled static fonts</strong> (<em>Instrument Sans</em> and{' '}
                    <em>IBM Plex Mono</em> — SIL Open Font License 1.1) packaged directly inside{' '}
                    <code className="mono">res/font/</code> with zero network font provider calls.
                  </li>
                </ul>
              </section>

              <section id="distribution" className="legal-clause">
                <h2>6. App store distribution</h2>
                <p>
                  If you download, purchase, or update Kestlo through an app distribution marketplace
                  (such as Google Play), the platform operator independently collects and processes
                  account, transaction, installation, and device diagnostics data as governed by that
                  marketplace’s own privacy policy and terms. Pevlen does not receive raw personal
                  documents or in-app usage telemetry from any distribution store.
                </p>
              </section>

              <section id="controls-contact" className="legal-clause">
                <h2>7. User controls, deletion, and contact</h2>
                <p>You retain direct control over all local data inside Kestlo at all times:</p>
                <ul className="legal-list">
                  <li>
                    Use <strong>Clear temporary cache</strong> in Kestlo’s Settings screen to
                    immediately delete any staged share copies inside{' '}
                    <code className="mono">cacheDir</code>.
                  </li>
                  <li>
                    Use <strong>Clear list</strong> under Recent exports in Settings to remove local
                    export history records (<code className="mono">recent_exports.json</code>).
                  </li>
                  <li>
                    Edit or delete any user-created custom template directly from the Presets screen.
                  </li>
                  <li>
                    Clear storage in Android system settings or uninstall Kestlo to permanently
                    remove all app-private preferences, custom presets, and cached files (files you
                    explicitly exported to your chosen device folders via the system save dialog
                    remain under your control in your device’s Files app).
                  </li>
                </ul>
                <p>
                  Questions regarding Kestlo’s privacy architecture can be directed through{' '}
                  {COMPANY.contact.email ? (
                    <a href={`mailto:${COMPANY.contact.email}`} className="inline-link mono">
                      {COMPANY.contact.email}
                    </a>
                  ) : (
                    <AppLink to="/contact" className="inline-link">
                      the PEVLEN Contact page
                    </AppLink>
                  )}
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

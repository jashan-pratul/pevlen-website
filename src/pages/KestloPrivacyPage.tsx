import { COMPANY, PRODUCTS } from '../config/company';
import { IconArrowLeft, IconMail, KestloMark } from '../components/Icons';
import { AppLink, KeyValueLedger, SectionEyebrow, SpecBar } from '../components/Primitives';

const KESTLO_PRIVACY_EFFECTIVE_DATE = 'December 28, 2026';
const KESTLO_EFFECTIVE_VERSION = 'Kestlo 1.0.1 (com.pevlen.kestlo)';
const KESTLO_CANONICAL_PRIVACY_URL = 'https://www.pevlen.com/privacy/kestlo';
const SUPPORT_EMAIL = 'pevlen.support@gmail.com';

const KESTLO_TOC = [
  { id: 'summary', label: '1. On-device processing & network isolation' },
  { id: 'permissions', label: '2. Permissions & backup exclusions' },
  { id: 'file-access', label: '3. System picker access & external exports' },
  { id: 'temporary-cache', label: '4. Temporary workspace & 2-hour cache' },
  { id: 'persistent-storage', label: '5. Persistent storage & retained copies' },
  { id: 'controls', label: '6. Deleting local data & retained copies' },
  { id: 'libraries-families', label: '7. Bundled libraries, Families & stores' },
  { id: 'contact', label: '8. Contact & canonical policy URL' },
] as const;

export function KestloPrivacyPage() {
  const contactEmail = COMPANY.contact.email ?? SUPPORT_EMAIL;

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

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.875rem',
              marginBlockEnd: 'var(--space-4)',
            }}
          >
            <KestloMark size={42} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tech-pill tech-pill--kestlo">{PRODUCTS.kestlo.identifier}</span>
              <span className="tech-pill">Version 1.0.1</span>
            </div>
          </div>

          <SectionEyebrow label="LEGAL · KESTLO APPLICATION PRIVACY POLICY" />
          <h1>Kestlo privacy policy</h1>
          <p className="hero-lead">
            Implementation-verified privacy disclosure for the Kestlo Android application, published
            by {COMPANY.wordmark}.
          </p>
          <p
            className="mono tabular"
            style={{
              marginBlockStart: 'var(--space-4)',
              fontSize: 'var(--text-xs)',
              color: 'var(--text-muted)',
            }}
          >
            Effective date: {KESTLO_PRIVACY_EFFECTIVE_DATE} · Effective version:{' '}
            {KESTLO_EFFECTIVE_VERSION} · Developer: {COMPANY.wordmark}
          </p>

          <div style={{ marginBlockStart: 'var(--space-8)' }}>
            <SpecBar
              items={[
                { label: 'Network permissions', value: 'None (0 INTERNET)' },
                { label: 'Storage permissions', value: 'None (System SAF grants)' },
                { label: 'Analytics / Ads SDKs', value: 'None bundled' },
                { label: 'Backup & transfer', value: 'Disabled (cloud & device)' },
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
                <h2>1. On-device processing &amp; network isolation</h2>
                <p>
                  <strong>Kestlo</strong> (<code className="mono">com.pevlen.kestlo</code>),
                  published by <strong>{COMPANY.wordmark}</strong>, processes PDFs and images
                  locally on your Android device—covering target-size PDF compression, batch PDF
                  compression, photo and signature resizing, PDF merging, page editing and
                  organization, and form specification presets.
                </p>
                <p>
                  Kestlo’s Android manifest requests no <code className="mono">INTERNET</code> or
                  broad storage permissions, and the application includes no advertising, analytics,
                  crash-reporting, or cloud-upload SDKs. Kestlo has no user accounts and does{' '}
                  <strong>not</strong> collect, transmit, upload, or sell your documents, photos,
                  signatures, personal details, location, or device identifiers to{' '}
                  {COMPANY.wordmark} or third-party servers.
                </p>
              </section>

              <section id="permissions" className="legal-clause">
                <h2>2. Android permissions &amp; cloud/transfer exclusions</h2>
                <p>
                  Kestlo’s source and merged <code className="mono">AndroidManifest.xml</code> are
                  architected under a zero-runtime-permission model:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>No network permissions:</strong> Kestlo does not declare{' '}
                    <code className="mono">android.permission.INTERNET</code> or{' '}
                    <code className="mono">android.permission.ACCESS_NETWORK_STATE</code>. Android
                    prevents applications without <code className="mono">INTERNET</code> permission
                    from opening network sockets.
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
                    <strong>Cloud auto-backup &amp; device-transfer extraction disabled:</strong>{' '}
                    Kestlo sets <code className="mono">android:allowBackup=&quot;false&quot;</code>{' '}
                    and excludes all private app storage domains in both{' '}
                    <code className="mono">data_extraction_rules.xml</code> (cloud backup and
                    device-to-device transfer) and <code className="mono">full_backup_rules.xml</code>{' '}
                    so temporary files, retained export copies, recent export history, custom
                    presets, and local settings are not automatically uploaded or extracted off
                    device.
                  </li>
                </ul>
                <p style={{ fontSize: 'var(--text-xs)' }}>
                  Note: The merged Android build includes only AndroidX Core’s standard internal
                  signature-level broadcast protection permission (
                  <code className="mono">DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION</code>), which
                  grants zero access to user files or networks. Inside Kestlo’s Settings screen, the
                  app inspects its own installed package permissions via Android’s{' '}
                  <code className="mono">PackageManager</code> so you can verify local-only status on
                  your device.
                </p>
              </section>

              <section id="file-access" className="legal-clause">
                <h2>3. System picker access &amp; external exports</h2>
                <ul className="legal-list">
                  <li>
                    <strong>Importing files:</strong> Kestlo opens only the individual PDFs or
                    images you select through the Android system document picker (
                    <code className="mono">ActivityResultContracts.OpenDocument</code> /{' '}
                    <code className="mono">GetMultipleContents</code>) or the Android system Photo
                    Picker, enforcing a <code className="mono">250 MB</code> per-file streaming
                    import limit and never modifying or deleting your original source files.
                  </li>
                  <li>
                    <strong>EXIF metadata stripping on resized images:</strong> Resized JPEG and PNG
                    exports re-encode pixel data locally without copying embedded camera or GPS EXIF
                    metadata.
                  </li>
                  <li>
                    <strong>Saving &amp; sharing files:</strong> Processed files leave Kestlo’s
                    private app storage only when you save them to a chosen folder via Android’s
                    system save dialog (<code className="mono">CreateDocument</code>) or explicitly
                    share/open them with another app through Android’s system chooser. When sharing
                    or opening an export, Kestlo exposes only that specific exported file from{' '}
                    <code className="mono">cacheDir/kestlo_exports/</code> or{' '}
                    <code className="mono">filesDir/kestlo_saved_exports/</code> via{' '}
                    <code className="mono">androidx.core.content.FileProvider</code> (
                    <code className="mono">android:exported=&quot;false&quot;</code>) with a
                    one-time <code className="mono">FLAG_GRANT_READ_URI_PERMISSION</code> to the
                    target app you select. Once shared to another app, that third-party app handles
                    the file under its own privacy policy.
                  </li>
                </ul>
              </section>

              <section id="temporary-cache" className="legal-clause">
                <h2>4. Temporary workspace &amp; 2-hour cache cleanup</h2>
                <p>
                  Kestlo isolates short-lived processing files inside private subdirectories of its
                  OS-sandboxed <code className="mono">cacheDir</code>:
                </p>

                <div className="arch-frame" style={{ padding: '1.25rem', marginBlockStart: 'var(--space-2)' }}>
                  <KeyValueLedger
                    rows={[
                      {
                        key: 'Active job folders',
                        value: (
                          <span>
                            Active working folders created inside{' '}
                            <code className="mono">cacheDir/kestlo_work/</code> during compression,
                            batch compression, merging, page editing, or resizing are deleted
                            immediately in a non-cancellable cleanup block when each job finishes,
                            fails, or is cancelled.
                          </span>
                        ),
                      },
                      {
                        key: 'Scratch input copies',
                        value: (
                          <span>
                            Imported scratch copies of selected input documents are written to{' '}
                            <code className="mono">cacheDir/kestlo_inputs/</code> (which is excluded
                            from <code className="mono">FileProvider</code> sharing paths). If an
                            import fails or exceeds the <code className="mono">250 MB</code>{' '}
                            streaming ceiling, any partial scratch file is deleted immediately.
                          </span>
                        ),
                      },
                      {
                        key: 'Temporary staged outputs',
                        value: (
                          <span>
                            Active output files staged for immediate preview, saving, or sharing are
                            written to <code className="mono">cacheDir/kestlo_exports/</code>.
                          </span>
                        ),
                      },
                      {
                        key: '2-hour automatic sweep',
                        value: (
                          <span>
                            Imported scratch inputs (<code className="mono">cacheDir/kestlo_inputs/</code>),
                            temporary staged outputs (<code className="mono">cacheDir/kestlo_exports/</code>),
                            and any orphaned job folders older than <strong>2 hours</strong> expire
                            and are deleted automatically whenever Kestlo starts or returns to the
                            foreground, and can be cleared immediately at any time via{' '}
                            <strong>Settings → Local workspace → Clear temporary cache</strong>.
                          </span>
                        ),
                      },
                    ]}
                  />
                </div>
              </section>

              <section id="persistent-storage" className="legal-clause">
                <h2>5. Persistent local storage &amp; retained export copies</h2>
                <p>
                  Android cloud auto-backup and device-transfer extraction are disabled for Kestlo.
                  Unlike the 2-hour temporary <code className="mono">cacheDir</code> workspace, the
                  following records remain stored privately inside Kestlo’s on-device application
                  storage (<code className="mono">filesDir</code> and Jetpack DataStore) until you
                  delete them:
                </p>

                <div className="arch-frame" style={{ padding: '1.25rem', marginBlockStart: 'var(--space-2)' }}>
                  <KeyValueLedger
                    rows={[
                      {
                        key: 'Recent export history',
                        value: (
                          <span>
                            Up to <strong>30</strong> recent export summaries are stored locally in{' '}
                            <code className="mono">filesDir/recent_exports.json</code>, recording the
                            entry ID, file name, tool and operation type, file format and MIME type,
                            original and output byte sizes, PDF page count or image pixel dimensions,
                            creation timestamp, summary note, and file reference (external saved URI
                            or internal retained file path).
                          </span>
                        ),
                      },
                      {
                        key: 'Internal retained export copies',
                        value: (
                          <span>
                            When you save a file to an external folder that grants persistent Android
                            read access, Kestlo stores only a URI link to your chosen file. When you
                            export via <strong>Share</strong>—or save through a document provider
                            that does not grant persistent read access—Kestlo retains a private
                            internal copy in{' '}
                            <code className="mono">filesDir/kestlo_saved_exports</code> so the
                            document stays previewable and re-shareable in Recent exports across app
                            restarts.{' '}
                            <strong>
                              These internal copies do not expire automatically after 2 hours.
                            </strong>
                          </span>
                        ),
                      },
                      {
                        key: 'Custom presets',
                        value: (
                          <span>
                            Custom form presets you create (name, category/region label, target
                            dimensions, KB limits, allowed formats, and notes) are saved locally in{' '}
                            <code className="mono">filesDir/custom_presets.json</code>.
                          </span>
                        ),
                      },
                      {
                        key: 'Default filename prefix & appearance',
                        value: (
                          <span>
                            Jetpack Preferences DataStore (<code className="mono">kestlo_settings</code>)
                            stores only your optional <strong>default filename prefix</strong> (
                            <code className="mono">default_export_prefix</code>, defaulting to{' '}
                            <code className="mono">Kestlo</code>). Kestlo uses its permanent{' '}
                            <strong>Obsidian Dark</strong> appearance and stores no theme-selection
                            preference.
                          </span>
                        ),
                      },
                    ]}
                  />
                </div>
              </section>

              <section id="controls" className="legal-clause">
                <h2>6. Deleting your local data &amp; retained copies</h2>
                <p>All local records stay under your direct control on your device:</p>
                <ul className="legal-list">
                  <li>
                    Tap <strong>Clear temporary cache</strong> in{' '}
                    <strong>Settings → Local workspace</strong> to immediately remove temporary
                    scratch inputs and staged cache files in <code className="mono">cacheDir</code>.
                  </li>
                  <li>
                    Tap <strong>Delete internal copies</strong> in{' '}
                    <strong>Settings → Local workspace</strong> (shown whenever internal shared
                    copies exist) to permanently delete private retained copies in{' '}
                    <code className="mono">filesDir/kestlo_saved_exports</code> without affecting
                    your original source documents or files saved to external folders (such as{' '}
                    <code className="mono">Downloads</code>).
                  </li>
                  <li>
                    Tap <strong>Remove from list</strong> on an individual entry or{' '}
                    <strong>Clear list</strong> under <strong>Recent exports</strong> in Settings to
                    erase export history metadata (<code className="mono">recent_exports.json</code>)
                    without deleting your externally saved files.
                  </li>
                  <li>
                    Edit or delete custom presets directly in the <strong>Presets</strong> screen, or
                    clear app storage / uninstall Kestlo in Android system settings to erase all
                    local app data, preferences, custom presets, and retained internal copies.
                  </li>
                </ul>
              </section>

              <section id="libraries-families" className="legal-clause">
                <h2>7. Bundled libraries, Young users &amp; app store distribution</h2>
                <p>
                  <strong>Bundled open-source libraries (zero tracking SDKs):</strong> Kestlo embeds{' '}
                  <strong>zero</strong> advertising, analytics, crash-reporting, remote
                  configuration, or network client SDKs. All bundled libraries execute locally
                  inside the app process: AndroidX Jetpack &amp; Material 3 Compose (including
                  DataStore Preferences and ExifInterface, Apache 2.0), Kotlin Coroutines &amp;
                  Kotlinx Serialization JSON (Apache 2.0), Apache PDFBox-Android (
                  <code className="mono">com.tom-roush:pdfbox-android</code>, Apache 2.0, with
                  transitive Bouncy Castle APIs under MIT-style license), and bundled static{' '}
                  <em>Instrument Sans</em> and <em>IBM Plex Mono</em> fonts (SIL Open Font License
                  1.1) in <code className="mono">res/font/</code>.
                </p>
                <p>
                  <strong>Young users &amp; Families privacy:</strong> Kestlo is a general document
                  utility suitable for adults and teenage students (ages 16–17 and 18+). Kestlo
                  operates identically for all users and does not collect or transmit personal
                  information or persistent identifiers off-device.
                </p>
                <p>
                  <strong>App store distribution:</strong> If you download or update Kestlo through
                  an app marketplace such as Google Play, the marketplace operator independently
                  processes account, installation, and platform diagnostic data under its own
                  privacy policy and terms. {COMPANY.wordmark} does not receive your documents or
                  in-app usage telemetry from any distribution store.
                </p>
              </section>

              <section id="contact" className="legal-clause">
                <h2>8. Contact &amp; canonical policy URL</h2>
                <div className="arch-frame" style={{ padding: '1.25rem' }}>
                  <KeyValueLedger
                    rows={[
                      { key: 'Developer', value: COMPANY.wordmark },
                      { key: 'Application', value: KESTLO_EFFECTIVE_VERSION },
                      { key: 'Effective date', value: KESTLO_PRIVACY_EFFECTIVE_DATE },
                      {
                        key: 'Contact email',
                        value: (
                          <a href={`mailto:${contactEmail}`} className="inline-link mono">
                            <IconMail size={14} />
                            <span>{contactEmail}</span>
                          </a>
                        ),
                      },
                      {
                        key: 'Canonical URL',
                        value: (
                          <span className="mono" style={{ fontSize: 'var(--text-xs)' }}>
                            {KESTLO_CANONICAL_PRIVACY_URL}
                          </span>
                        ),
                      },
                    ]}
                  />
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

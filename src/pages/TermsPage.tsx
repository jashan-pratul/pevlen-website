import { COMPANY } from '../config/company';
import { AppLink, SectionEyebrow } from '../components/Primitives';

const TERMS_TOC = [
  { id: 'acceptance', label: '1. Acceptance of terms' },
  { id: 'products-scope', label: '2. Products & technical boundaries' },
  { id: 'acceptable-use', label: '3. Acceptable use' },
  { id: 'intellectual-property', label: '4. Intellectual property & open source' },
  { id: 'disclaimers', label: '5. Warranty disclaimers' },
  { id: 'liability', label: '6. Limitation of liability' },
  { id: 'changes-contact', label: '7. Changes & contact' },
] as const;

export function TermsPage() {
  return (
    <>
      <section className="arch-band arch-section arch-section--compact">
        <div className="container">
          <SectionEyebrow label="LEGAL · TERMS OF SERVICE" />
          <h1>Terms of service</h1>
          <p className="hero-lead">
            Terms governing access to <span className="mono">{COMPANY.domain}</span> and use of
            software products published by {COMPANY.name}.
          </p>
          <p
            className="mono tabular"
            style={{ marginBlockStart: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}
          >
            Effective date: {COMPANY.legal.effectiveDate}
          </p>
        </div>
      </section>

      <section className="arch-band arch-section">
        <div className="container">
          <div className="legal-layout">
            <nav className="legal-toc" aria-label="On this page">
              <div className="legal-toc__title">Contents</div>
              <ul className="legal-toc__list">
                {TERMS_TOC.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="legal-toc__link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="legal-prose">
              <section id="acceptance" className="legal-clause">
                <h2>1. Acceptance of terms</h2>
                <p>
                  By accessing the official {COMPANY.wordmark} website or installing and
                  using software applications and browser extensions published by{' '}
                  <strong>{COMPANY.wordmark}</strong> (“PEVLEN”), you agree to these Terms of Service. If
                  you do not agree with these terms, please discontinue use of the website and
                  applicable software.
                </p>
                <p>
                  Where a Pevlen product or open-source repository is distributed with a specific
                  software license (for example, an open-source license in a GitHub repository or
                  marketplace distribution terms on Google Play or the Chrome Web Store), those
                  product-specific license or store terms govern to the extent of any direct
                  conflict.
                </p>
              </section>

              <section id="products-scope" className="legal-clause">
                <h2>2. Products, outputs & technical boundaries</h2>
                <p>
                  Pevlen designs software utilities to assist with everyday document preparation,
                  developer diagnostics, and productivity workflows. You remain responsible for
                  verifying that outputs generated using our tools meet your specific legal,
                  institutional, or operational requirements:
                </p>
                <ul className="legal-list">
                  <li>
                    <strong>Document specifications & starter presets (Kestlo):</strong> Built-in
                    presets in Kestlo are provided strictly as unverified starter references (labeled{' '}
                    <em>Suggested · Unverified</em>). Official portal requirements, pixel dimensions,
                    and file-size limits change frequently; always verify your final exported file
                    against the issuing authority’s current official instructions before submission,
                    and retain backups of original documents.
                  </li>
                  <li>
                    <strong>Heuristic diagnostic redaction (ReproPack):</strong> ReproPack’s
                    pattern- and key-based redaction is a best-effort defense-in-depth aid, not a
                    guarantee of complete secret or PII removal. Always review exported JSON batches
                    before sharing them in public issue trackers or external channels.
                  </li>
                </ul>
              </section>

              <section id="acceptable-use" className="legal-clause">
                <h2>3. Acceptable use</h2>
                <p>
                  You agree to use <span className="mono">{COMPANY.domain}</span> and Pevlen software
                  in compliance with applicable laws and only on files, systems, and applications you
                  are authorized to access or process. You must not attempt to disrupt website
                  infrastructure, misrepresent affiliation with Pevlen, or redistribute proprietary
                  Pevlen applications in violation of applicable software licenses.
                </p>
              </section>

              <section id="intellectual-property" className="legal-clause">
                <h2>4. Intellectual property & open-source attribution</h2>
                <p>
                  The <strong>PEVLEN</strong> name, monogram mark, product names (including{' '}
                  <strong>Kestlo</strong> and <strong>ReproPack</strong>), visual design system, and
                  original website copy and code are owned by {COMPANY.name} and protected under
                  applicable intellectual property laws.
                </p>
                <p>
                  Our software incorporates and acknowledges permissive open-source components
                  (including AndroidX, Kotlin libraries, Apache PDFBox-Android, Bouncy Castle,{' '}
                  <em>Instrument Sans</em>, and <em>IBM Plex Mono</em>), each governed by its
                  respective open-source license. Full license attributions are included directly
                  within each application or source repository.
                </p>
              </section>

              <section id="disclaimers" className="legal-clause">
                <h2>5. Warranty disclaimers</h2>
                <p>
                  To the maximum extent permitted by applicable law, this website and Pevlen software
                  products are provided on an “as is” and “as available” basis without warranties of
                  any kind, whether express, implied, or statutory, including implied warranties of
                  merchantability, fitness for a particular purpose, non-infringement, or error-free
                  operation. We do not warrant that any specific document compression target will be
                  achievable on every input scan or that heuristic diagnostic filters will detect
                  every sensitive string.
                </p>
              </section>

              <section id="liability" className="legal-clause">
                <h2>6. Limitation of liability</h2>
                <p>
                  To the maximum extent permitted by applicable law, {COMPANY.name} shall not be
                  liable for any indirect, incidental, consequential, special, exemplary, or punitive
                  damages—or any loss of data, rejected form submissions, lost profits, or business
                  interruption—arising out of or relating to your use of or inability to use this
                  website or Pevlen software products, even if advised of the possibility of such
                  damages. Where liability cannot be excluded by law, Pevlen’s aggregate liability
                  for a specific product claim shall not exceed the amount you paid directly to
                  Pevlen for that product in the twelve (12) months preceding the claim.
                </p>
              </section>

              <section id="changes-contact" className="legal-clause">
                <h2>7. Changes to these terms & contact</h2>
                <p>
                  We may update these Terms of Service periodically to reflect new products, legal
                  requirements, or operational updates, posting the revised effective date at the top
                  of this page. Please also review our{' '}
                  <AppLink to="/privacy" className="inline-link">
                    Privacy Policy
                  </AppLink>
                  . For legal or contractual inquiries, reach out via{' '}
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

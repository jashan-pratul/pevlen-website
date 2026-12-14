import { IconArrowLeft, IconArrowRight } from '../components/Icons';
import { AppLink, SectionEyebrow } from '../components/Primitives';

export function NotFoundPage() {
  return (
    <section className="arch-band arch-section">
      <div className="container">
        <SectionEyebrow index="404" label="Route Not Found" />
        <h1 style={{ maxInlineSize: '18ch' }}>This page does not exist.</h1>
        <p className="hero-lead">
          The address you followed may have moved or been mistyped. Return to the PEVLEN homepage or
          browse our product directory below.
        </p>

        <div className="hero-actions">
          <AppLink to="/" className="btn btn--primary btn--icon-start">
            <IconArrowLeft size={15} />
            <span>Return to homepage</span>
          </AppLink>
          <AppLink to="/products" className="btn btn--secondary btn--icon-end">
            <span>Browse products</span>
            <IconArrowRight size={15} />
          </AppLink>
        </div>
      </div>
    </section>
  );
}

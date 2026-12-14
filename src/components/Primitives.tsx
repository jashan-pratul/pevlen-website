import type { ComponentPropsWithRef, ReactNode } from 'react';
import { resolveHref } from '../config/routes';
import { shouldInterceptLinkClick, useRouter } from '../context/RouterContext';

export interface AppLinkProps extends ComponentPropsWithRef<'a'> {
  to: string;
  children: ReactNode;
}

/**
 * Native <a href> link that preserves Cmd/Ctrl/middle-click browser behavior while
 * providing instant client-side transitions for normal primary clicks.
 */
export function AppLink({ to, onClick, target, rel, children, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();
  const resolved = resolveHref(to);
  const isExternal = /^https?:/.test(to);
  const computedTarget = target ?? (isExternal ? '_blank' : undefined);
  const computedRel = rel ?? (computedTarget === '_blank' ? 'noopener noreferrer' : undefined);

  return (
    <a
      href={resolved}
      target={computedTarget}
      rel={computedRel}
      onClick={(event) => {
        onClick?.(event);
        if (shouldInterceptLinkClick(event, to, computedTarget)) {
          event.preventDefault();
          navigate(to);
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

export function SectionEyebrow({
  index,
  label,
}: {
  index?: string;
  label: string;
}) {
  return (
    <div className="section-eyebrow">
      {index ? <span className="section-eyebrow__index">{index}</span> : null}
      <span>{label}</span>
      <span className="section-eyebrow__rule" aria-hidden="true" />
    </div>
  );
}

export function SpecBar({
  items,
}: {
  items: readonly { readonly label: string; readonly value: string }[];
}) {
  return (
    <div className="spec-bar">
      {items.map((item) => (
        <div key={item.label} className="spec-bar__cell">
          <span className="spec-bar__label">{item.label}</span>
          <span className="spec-bar__value">{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export function KeyValueLedger({
  rows,
}: {
  rows: readonly { readonly key: string; readonly value: ReactNode }[];
}) {
  return (
    <dl className="kv-ledger" style={{ margin: 0 }}>
      {rows.map((row) => (
        <div key={row.key} className="kv-ledger__row">
          <dt className="kv-ledger__key">{row.key}</dt>
          <dd className="kv-ledger__val" style={{ margin: 0 }}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

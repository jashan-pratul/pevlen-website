import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  getCanonicalUrl,
  getRouteMeta,
  normalizePathname,
  resolveHref,
} from '../config/routes';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
  mainRef: React.RefObject<HTMLElement | null>;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function syncDocumentHead(pathname: string): void {
  if (typeof document === 'undefined') return;
  const meta = getRouteMeta(pathname);
  const title = meta ? meta.title : 'Page Not Found — PEVLEN';
  const description = meta
    ? meta.description
    : 'The requested page could not be found on the PEVLEN website.';
  const canonical = getCanonicalUrl(pathname);

  document.title = title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);

  if (canonical) {
    setMeta('meta[property="og:url"]', 'content', canonical);
    setMeta('link[rel="canonical"]', 'href', canonical);
  }
}

export function RouterProvider({
  initialPath,
  children,
}: {
  initialPath?: string;
  children: ReactNode;
}) {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const mainRef = useRef<HTMLElement | null>(null);
  const isInitialMount = useRef(true);

  const [pathname, setPathname] = useState<string>(() => {
    if (initialPath !== undefined) {
      return normalizePathname(initialPath, baseUrl);
    }
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname, baseUrl);
    }
    return '/';
  });

  const navigate = useCallback(
    (to: string) => {
      if (typeof window === 'undefined') return;
      const [rawPath = '/', hash = ''] = to.split('#');
      const targetNormalized = normalizePathname(rawPath || pathname, baseUrl);
      const browserHref = `${resolveHref(targetNormalized, baseUrl)}${hash ? `#${hash}` : ''}`;

      const pathChanged = targetNormalized !== pathname;
      if (pathChanged) {
        window.history.pushState(null, '', browserHref);
        setPathname(targetNormalized);
      } else if (hash) {
        window.history.pushState(null, '', browserHref);
      }

      if (hash) {
        requestAnimationFrame(() => {
          const targetEl = document.getElementById(hash);
          if (targetEl) {
            targetEl.scrollIntoView({ block: 'start' });
          }
        });
      } else if (pathChanged) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    },
    [baseUrl, pathname],
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname, baseUrl));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [baseUrl]);

  useEffect(() => {
    syncDocumentHead(pathname);
    if (isInitialMount.current) {
      isInitialMount.current = false;
      if (typeof window !== 'undefined' && window.location.hash) {
        const id = window.location.hash.slice(1);
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ block: 'start' });
      }
      return;
    }
    // Move keyboard/assistive focus to <main> on client-side route transitions (WCAG 2.4.3)
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  const value = useMemo(
    () => ({ pathname, navigate, mainRef }),
    [pathname, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}

export function shouldInterceptLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  href: string,
  target?: string,
): boolean {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  ) {
    return false;
  }
  if (target && target !== '_self') return false;
  if (/^(https?:|mailto:|tel:)/.test(href)) return false;
  return true;
}

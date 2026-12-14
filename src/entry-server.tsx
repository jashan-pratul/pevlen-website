import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { COMPANY, PRODUCTS } from './config/company';
import { ROUTES, getCanonicalUrl, getRouteMeta, type RouteMeta } from './config/routes';

export { COMPANY, PRODUCTS, ROUTES, getCanonicalUrl, getRouteMeta };
export type { RouteMeta };

export function renderRoute(pathname: string): string {
  return renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>,
  );
}

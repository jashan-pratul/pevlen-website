import { Layout } from './components/Layout';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { KestloPage } from './pages/KestloPage';
import { KestloPrivacyPage } from './pages/KestloPrivacyPage';
import { KestloTermsPage } from './pages/KestloTermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProductsPage } from './pages/ProductsPage';
import { ReproPackPage } from './pages/ReproPackPage';
import { TermsPage } from './pages/TermsPage';

function RouteSwitch() {
  const { pathname } = useRouter();

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/products':
      return <ProductsPage />;
    case '/products/kestlo':
      return <KestloPage />;
    case '/products/repropack':
      return <ReproPackPage />;
    case '/about':
      return <AboutPage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy':
      return <PrivacyPage />;
    case '/privacy/kestlo':
      return <KestloPrivacyPage />;
    case '/terms':
      return <TermsPage />;
    case '/terms/kestlo':
      return <KestloTermsPage />;
    default:
      return <NotFoundPage />;
  }
}

export function App({ initialPath }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Layout>
        <RouteSwitch />
      </Layout>
    </RouterProvider>
  );
}

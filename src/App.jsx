import { useHashRoute } from './lib/router.js';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ItemPage from './pages/ItemPage.jsx';
import DocsPage from './pages/DocsPage.jsx';
import { href } from './lib/router.js';

export default function App() {
  const route = useHashRoute();
  const { parts } = route;

  let page;
  if (parts.length === 0) {
    page = <Home route={route} />;
  } else if (parts[0] === 'catalog' && parts[1]) {
    page = <CatalogPage catalogueId={parts[1]} route={route} />;
  } else if (parts[0] === 'item' && parts[1]) {
    page = <ItemPage id={parts[1]} />;
  } else if (parts[0] === 'docs') {
    page = <DocsPage />;
  } else {
    page = (
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h1 className="text-3xl font-light">Page not found</h1>
        <a href={href('/')} className="mt-4 inline-block underline underline-offset-4">← Back to overview</a>
      </div>
    );
  }

  return <Layout route={route}>{page}</Layout>;
}

import { useEffect, useState } from 'react';

/**
 * Minimal hash router — no dependency, works on any static host
 * (Vercel / Netlify / GitHub Pages) with zero rewrite config.
 * Routes:  #/  #/catalog/:id  #/item/:id  #/docs
 */
export function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, queryString] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  const query = Object.fromEntries(new URLSearchParams(queryString || ''));
  return { path, parts, query };
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function href(path) {
  return `#${path}`;
}

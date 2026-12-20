import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE, SHARE_IMAGE } from '../data/pageMeta';

function setTag(selector, create, value) {
  let el = document.head.querySelector(selector);
  if (value == null) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement(create.tag);
    el.setAttribute(create.key, create.name);
    document.head.appendChild(el);
  }
  el.setAttribute(create.value, value);
}

const meta = (key, name, value) => setTag(`meta[${key}="${name}"]`, { tag: 'meta', key, name, value: 'content' }, value);

/**
 * Keeps the document's title, description and address in step with the page on screen.
 * The address matters beyond search: phones share the canonical link, so a stale one would
 * send people to whichever page the visitor landed on first. A page without a description
 * (404) is marked noindex and claims no address.
 */
export default function usePageMeta({ title, description, image = SHARE_IMAGE }) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    if (!description) {
      meta('name', 'robots', 'noindex');
      setTag('link[rel="canonical"]', { tag: 'link', key: 'rel', name: 'canonical', value: 'href' }, null);
      return;
    }
    const url = SITE + (pathname === '/' ? '/' : pathname.replace(/\/+$/, ''));
    meta('name', 'robots', null);
    meta('name', 'description', description);
    meta('property', 'og:title', title);
    meta('property', 'og:description', description);
    meta('property', 'og:url', url);
    meta('property', 'og:image', SITE + image);
    meta('name', 'twitter:image', SITE + image);
    setTag('link[rel="canonical"]', { tag: 'link', key: 'rel', name: 'canonical', value: 'href' }, url);
  }, [title, description, image, pathname]);
}

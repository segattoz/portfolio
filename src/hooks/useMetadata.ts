import { useEffect } from 'react';
import { site } from '@/config/site';
export function useMetadata(title: string, description: string, path = '/', noIndex = false) {
  useEffect(() => {
    document.title = title;
    const update = (key: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.append(element);
      }
      element.content = content;
    };
    update('description', description);
    update('robots', noIndex ? 'noindex' : 'index, follow');
    update('og:title', title, true);
    update('og:description', description, true);
    update('og:url', `${site.url}${path}`, true);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = `${site.url}${path}`;
  }, [title, description, path, noIndex]);
}

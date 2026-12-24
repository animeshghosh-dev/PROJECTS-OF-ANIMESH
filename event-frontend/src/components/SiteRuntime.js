"use client";
import { useEffect } from 'react';

// Loads the ported stylesheet + the two plain-script engines (decor artwork,
// scroll engine) once the markup is mounted. Both are framework-free by design:
// they read the DOM that page.js renders and only write transforms.
export default function SiteRuntime() {
  useEffect(() => {
    document.body.classList.add('sr-3d');
    const added = [];
    if (!document.querySelector('link[data-sr-site]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = '/site/site.css';
      link.setAttribute('data-sr-site', '');
      document.head.appendChild(link);
      added.push(link);
    }
    const load = (src, mod) => new Promise((res) => {
      if (document.querySelector(`script[data-sr="${src}"]`)) return res();
      const s = document.createElement('script');
      s.src = src;
      if (mod) s.type = 'module';
      else s.defer = true;
      s.setAttribute('data-sr', src);
      s.onload = res;
      document.body.appendChild(s);
      added.push(s);
    });
    load('/site/decor.js').then(() => load('/site/site.js'));
    return () => {
      document.body.classList.remove('sr-3d');
      added.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
    };
  }, []);
  return null;
}

"use client";
import { useEffect } from 'react';

// Mounts the /book page's stylesheet and its two plain scripts: the decor
// artwork engine (which draws the gold royal frame) and the page runtime
// (topbar state, menu, reveal, form). Same files the static build uses, so
// there is one implementation of the page, not two.
export default function BookRuntime() {
  useEffect(() => {
    document.body.classList.add('sr-3d', 'page-book');
    const added = [];
    const add = (node) => { document.head.appendChild(node); added.push(node); return node; };

    const addLink = (href, attr) => {
      if (document.querySelector(`link[${attr}]`)) return;
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = href;
      l.setAttribute(attr, '');
      add(l);
    };
    addLink('/site/site.css', 'data-sr-site');
    addLink('/site/book.css', 'data-sr-book');

    const load = (src, mod) => new Promise((res) => {
      if (document.querySelector(`script[data-sr="${src}"]`)) return res();
      const s = document.createElement('script');
      s.src = src;
      if (mod) s.type = 'module';
      else s.defer = true;
      s.setAttribute('data-sr', src);
      s.onload = res;
      s.onerror = res;
      document.body.appendChild(s);
      added.push(s);
    });
    load('/site/decor.js').then(() => load('/site/book.js'));

    return () => {
      document.body.classList.remove('sr-3d', 'page-book');
      added.forEach((n) => n.parentNode && n.parentNode.removeChild(n));
    };
  }, []);
  return null;
}

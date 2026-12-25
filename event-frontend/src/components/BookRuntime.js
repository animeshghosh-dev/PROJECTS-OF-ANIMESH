"use client";
import { useEffect } from 'react';

// Mounts the /book page's two plain scripts: the decor artwork engine (which
// draws the gold royal frame) and the page runtime (topbar state, menu, reveal,
// form). Same files the static build uses, so there is one implementation of the
// page, not two.
//
// Both stylesheets are <link> tags in book/page.js, so they are in the server
// HTML: the topbar cannot paint at its intrinsic size while CSS loads, and a
// client-side navigation into /book cannot arrive before the CSS does.
export default function BookRuntime() {
  useEffect(() => {
    document.body.classList.add('sr-3d', 'page-book');
    const load = (src) => {
      if (document.querySelector(`script[data-sr="${src}"]`)) return;
      const s = document.createElement('script');
      s.src = src;
      s.defer = true;
      s.setAttribute('data-sr', src);
      document.body.appendChild(s);
    };
    load('/site/decor.js');
    load('/site/book.js');
  }, []);
  return null;
}

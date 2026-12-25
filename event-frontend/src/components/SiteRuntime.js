"use client";
import { useEffect } from 'react';

// Loads the two plain-script engines for the landing page (decor artwork, scroll
// engine). Both are framework-free by design: they read the DOM that page.js
// renders and only write transforms.
//
// The stylesheet is NOT injected here. It is a <link> in page.js so it arrives in
// the server HTML. Injecting it after hydration meant the page painted unstyled
// first, and on a client-side navigation away the cleanup removed the link while
// the next page assumed it was still there, which is how /book ended up with no
// site.css at all. Nothing added here is removed on unmount, for the same reason:
// these are page-wide assets and a second mount must not re-run them.
export default function SiteRuntime() {
  useEffect(() => {
    document.body.classList.add('sr-3d');
    const load = (src) => {
      if (document.querySelector(`script[data-sr="${src}"]`)) return;
      const s = document.createElement('script');
      s.src = src;
      s.defer = true;
      s.setAttribute('data-sr', src);
      document.body.appendChild(s);
    };
    load('/site/decor.js');
    load('/site/site.js');
  }, []);
  return null;
}

import '../globals.css';

// Root layout for the public site.
//
// There is deliberately no legacy Navbar and no legacy footer here. The 3D pages
// draw their own topbar and footer, so the old Tailwind shell has nothing to do on
// any route. It used to live in the shared root layout and was hidden with a CSS
// rule keyed on a class added by JavaScript, which is why it could show up above
// the new topbar. Removing it from the tree is the fix: nothing to hide, nothing
// to get wrong on the first paint.
export const metadata = {
  metadataBase: new URL('https://shreerameventsbpd.vercel.app'),
  title: 'Shreeram Events & Wedding Planners | Wedding Planning in Baripada, Mayurbhanj',
  description:
    'Wedding and event planning in Baripada and Mayurbhanj, Odisha. Mandap and stage decor, haldi and mehndi setups, floral design, lighting, guest and vendor coordination. Call +91 77351 93240.',
  alternates: { canonical: '/' },
  applicationName: 'Shreeram Events',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    siteName: 'Shreeram Events & Wedding Planners',
    title: 'Shreeram Events & Wedding Planners | Baripada, Mayurbhanj',
    description:
      'Wedding and event planning in Baripada and Mayurbhanj, Odisha. Mandap and stage decor, haldi and mehndi setups, floral design, lighting and coordination.',
    url: '/',
    locale: 'en_IN',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Shreeram Events & Wedding Planners' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shreeram Events & Wedding Planners | Baripada, Mayurbhanj',
    description:
      'Wedding and event planning in Baripada and Mayurbhanj, Odisha. Mandap and stage decor, floral design, lighting and coordination.',
    images: ['/og-image.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function SiteLayout({ children }) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body className="bg-[#0a0807] text-slate-900 font-sans antialiased min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

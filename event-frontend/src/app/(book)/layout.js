import '../globals.css';

// Root layout for the booking page. Its own layout, separate from the site's, so
// the booking page can never inherit site chrome it does not want. The page
// brings its own topbar, hero and footer.
export const metadata = {
  metadataBase: new URL('https://shreerameventsbpd.vercel.app'),
  title: 'Book Your Event | Shreeram Events, Baripada & Mayurbhanj',
  description:
    'Tell us your date, venue and the decor you have in mind. Shreeram Events replies with a decor plan and a quote for weddings and events in Baripada and Mayurbhanj. Or call +91 77351 93240.',
  alternates: { canonical: '/book' },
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
    title: 'Book Your Event | Shreeram Events',
    description:
      'Send your date, venue and decor idea. You get a decor plan and a quote for your day in Baripada and Mayurbhanj.',
    url: '/book',
    locale: 'en_IN',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Shreeram Events & Wedding Planners' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book Your Event | Shreeram Events',
    description:
      'Send your date, venue and decor idea. You get a decor plan and a quote for your day in Baripada and Mayurbhanj.',
    images: ['/og-image.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function BookingLayout({ children }) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body className="bg-[#0a0807] text-slate-900 font-sans antialiased min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

import '../globals.css';

// Root layout for the booking page. Its own layout, separate from the site's, so
// the booking page can never inherit site chrome it does not want. The page
// brings its own topbar, hero and footer.
export const metadata = {
  title: 'Book a Consultation \u00b7 Shreeram Events & Wedding Planners',
  description:
    'Tell Shreeram Events your date, venue and the decor you have in mind. Baripada, Mayurbhanj.',
};

export default function BookingLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0a0807] text-slate-900 font-sans antialiased min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

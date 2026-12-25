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
  title: 'Shreeram Events & Wedding Planners',
  description:
    'Bespoke planning for weddings, birthdays, and cultural milestones in Mayurbhanj.',
};

export default function SiteLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#0a0807] text-slate-900 font-sans antialiased min-h-screen relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

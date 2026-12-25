import SiteRuntime from '../../components/SiteRuntime';
import IntroVideo from '../../components/IntroVideo';

// Home page. The markup below is the 3D scroll system built for Shreeram Events:
// the hero, the services stage, the philosophy block, the portfolio corridor and
// the closing enquiry. The scroll engine and the decor artwork live in
// /public/site and are mounted by SiteRuntime. The booking form and /book are
// his own and are untouched by this page.

export default function HomePage() {
  return (
    <div className="sr-3d">
      {/* Structured data for Google and for the site name it shows above the
          search result. Only facts that are on the page: no street address, no
          opening hours, no founding date. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"WebSite\", \"name\": \"Shreeram Events & Wedding Planners\", \"alternateName\": \"Shreeram Events\", \"url\": \"https://shreerameventsbpd.vercel.app/\", \"inLanguage\": \"en-IN\", \"publisher\": {\"@id\": \"https://shreerameventsbpd.vercel.app/#business\"}}" }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"LocalBusiness\", \"@id\": \"https://shreerameventsbpd.vercel.app/#business\", \"name\": \"Shreeram Events & Wedding Planners\", \"description\": \"Wedding and event planning in Baripada and Mayurbhanj, Odisha. Mandap and stage decor, haldi and mehndi setups, floral design, lighting, tent house and full event coordination.\", \"url\": \"https://shreerameventsbpd.vercel.app/\", \"image\": \"https://shreerameventsbpd.vercel.app/og-image.jpg\", \"logo\": \"https://shreerameventsbpd.vercel.app/icon-512.png\", \"telephone\": \"+917735193240\", \"address\": {\"@type\": \"PostalAddress\", \"addressLocality\": \"Baripada\", \"addressRegion\": \"Odisha\", \"addressCountry\": \"IN\"}, \"areaServed\": [{\"@type\": \"City\", \"name\": \"Baripada\"}, {\"@type\": \"AdministrativeArea\", \"name\": \"Mayurbhanj\"}], \"knowsLanguage\": [\"en\", \"or\", \"hi\"], \"hasOfferCatalog\": {\"@type\": \"OfferCatalog\", \"name\": \"Event planning services\", \"itemListElement\": [{\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Wedding planning and decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Mandap and stage decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Haldi, mehndi and cultural ritual decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Theme, traditional and luxury decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Tent house, light and sound\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Full event management\"}}]}}" }}
      />
      {/* In the HTML the server sends, not injected after hydration: no flash of
          an unstyled page while the stylesheet loads. */}
      <link rel="stylesheet" href="/site/site.css" precedence="sr-site" />
      <IntroVideo />
      <header className="topbar" id="topbar">
      <div className="topbar__in">
      <a className="brand" href="#hero" aria-label="Shreeram Events, home">
      <img src="/img/logo-192.png" width="84" height="56" alt="Shreeram Events" />
      </a>
      <nav className="nav" aria-label="Main">
      <a href="#hero">Events</a>
      <a href="#services">Services</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
      </nav>
      <a className="btn btn--small" href="/book">Book Now</a>
      <button className="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuOverlay" aria-label="Open menu">
      <span></span><span></span>
      </button>
      </div>
      </header>

      <div className="menu" id="menuOverlay" hidden>
      <nav className="menu__nav" aria-label="Mobile">
      <a href="#hero">Events</a>
      <a href="#services">Services</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
      <a className="menu__book" href="/book">Book Now</a>
      </nav>
      </div>

      <main>

      <section className="hero" id="hero">
      <div className="hero__media" id="heroMedia">
      <div className="slide is-on" data-i="0"><img src="/img/hero-1.webp" width="900" height="1350" alt="" aria-hidden="true" fetchPriority="high" decoding="async" /></div>
      <div className="slide" data-i="1"><img src="/img/hero-2.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
      <div className="slide" data-i="2"><img src="/img/hero-3.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
      <div className="slide" data-i="3"><img src="/img/hero-4.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
      <div className="slide" data-i="4"><img src="/img/hero-5.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
      <div className="slide" data-i="5"><img src="/img/hero-6.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
      </div>
      <div className="hero__scrim"></div>
      <div className="hero__grain"></div>
      <div className="decor" data-decor="gold-dust" data-parallax="0.05"></div>
      <div className="decor" data-decor="royal-frame"></div>

      <div className="hero__inner" id="heroInner">
      <p className="kicker reveal"><span className="kicker__a">Welcome to the No.1 Event</span>{' '}<span className="kicker__b">Planner of Mayurbhanj</span></p>
      <h1 className="display hero__title">
      <span className="w"><span>Crafting</span></span>{' '}
      <span className="w"><span>Moments</span></span>{' '}
      <span className="w"><span>That</span></span>{' '}
      <span className="w"><span>Last a</span></span>{' '}
      <span className="w"><span><em>Lifetime</em></span></span>
      </h1>
      <p className="lede reveal">From intimate traditional rituals in Baripada to grand milestone
      celebrations across the district, we handle every logistical detail so you can
      stay in the moment.</p>
      <div className="hero__cta reveal">
      <a className="btn" href="#gallery">Begin Planning <span aria-hidden="true">→</span></a>
      <a className="btn btn--ghost" href="#services">What we do</a>
      </div>
      </div>

      <div className="scrollcue" aria-hidden="true">
      <span className="scrollcue__line"></span>
      <span className="scrollcue__txt">Scroll</span>
      </div>
      </section>


      <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
      <span>Weddings</span><i></i><span>Haldi</span><i></i><span>Mehendi</span><i></i><span>Sangeet</span><i></i><span>Reception</span><i></i><span>Mandap</span><i></i><span>Gruha Pravesh</span><i></i><span>Annaprashan</span><i></i>
      <span>Weddings</span><i></i><span>Haldi</span><i></i><span>Mehendi</span><i></i><span>Sangeet</span><i></i><span>Reception</span><i></i><span>Mandap</span><i></i><span>Gruha Pravesh</span><i></i><span>Annaprashan</span><i></i>
      </div>
      </div>


      <section className="services" id="services">
      <div className="decor" data-decor="marigold-garland" data-parallax="0.04"></div>
      <div className="sec-head">
      <p className="kicker reveal">Our Services</p>
      <h2 className="display h2 reveal">Three ways we take the<br /><em>whole day</em> off your hands</h2>
      </div>

      <div className="stage services__stage">
      <article className="scard" data-dir="-1">
      <div className="scard__media">
      <picture><source type="image/avif" srcSet="/img/2.avif" /><source type="image/webp" srcSet="/img/2.webp" /><img src="/slideshow/2.jpg" width="480" height="313" alt="A stage in red and gold drapes with carved gold pillars, hanging flower strings and a gold sofa" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="scard__body">
      <span className="scard__num">01</span>
      <p className="eyebrow">Weddings</p>
      <h3 className="display h3">Your Dream Wedding, Flawlessly Executed</h3>
      <p>We transform your vision into reality, orchestrating magnificent celebrations
      with stunning decor that you and your guests will remember forever.</p>
      </div>
      </article>

      <article className="scard" data-dir="1">
      <div className="scard__media">
      <picture><source type="image/avif" srcSet="/img/8.avif" /><source type="image/webp" srcSet="/img/8.webp" /><img src="/slideshow/8.jpeg" width="480" height="480" alt="A haldi pandal in yellow and pink drapes with mirror-work diamond panels, embroidered umbrellas overhead and a low seat below" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="scard__body">
      <span className="scard__num">02</span>
      <p className="eyebrow">Cultural Rituals</p>
      <h3 className="display h3">Beautifully Curated Cultural Rituals</h3>
      <p>From vibrant Haldi ceremonies to sacred Tilak rituals, we bring absolute care,
      respect, and aesthetic perfection to your most important days.</p>
      </div>
      </article>

      <article className="scard" data-dir="-1">
      <div className="scard__media">
      <picture><source type="image/avif" srcSet="/img/6.avif" /><source type="image/webp" srcSet="/img/6.webp" /><img src="/slideshow/6.jpeg" width="480" height="265" alt="An indoor stage framed by white lotus-petal panels and hanging pastel flowers, with a sofa under a floral canopy" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="scard__body">
      <span className="scard__num">03</span>
      <p className="eyebrow">The Whole Event</p>
      <h3 className="display h3">Full Event Management</h3>
      <p>Theme decor, traditional decor, luxury decor, tent house, light and sound:
      take the full event, or just the part you need.</p>
      </div>
      </article>
      </div>
      </section>


      <section className="philosophy" id="philosophy">
      <div className="decor" data-decor="mandap-arch" data-parallax="0.12"></div>
      <div className="philosophy__in">
      <p className="kicker reveal">Our Philosophy</p>
      <h2 className="display philosophy__title">
      <span className="line"><span>Curating Elegance,</span></span>
      <span className="line"><span><em>Celebrating Traditions.</em></span></span>
      </h2>
      <span className="rule reveal"></span>
      <p className="philosophy__body reveal">At Shreeram Events, we believe that every milestone
      deserves to be framed in perfection. With a deep respect for cultural heritage and
      an eye for modern luxury, we transform empty spaces into breathtaking realities.</p>
      </div>
      <div className="philosophy__stats">
      <div className="stat reveal"><b>Baripada</b><span>Home ground</span></div>
      <div className="stat reveal"><b>Mayurbhanj</b><span>Every block, every venue</span></div>
      <div className="stat reveal"><b>One team</b><span>Decor to light and sound</span></div>
      </div>
      </section>


      <section className="portfolio" id="gallery">
      <div className="portfolio__head">
      <p className="kicker reveal">Curated Portfolio</p>
      <h2 className="display h2 reveal">Eight evenings we<br />still <em>think about</em></h2>
      </div>

      <div className="corridor" id="corridor">
      <div className="corridor__stage">
      <div className="decor" data-decor="string-lights"></div>
      <div className="corridor__rail" aria-hidden="true">
      <span className="corridor__count"><b id="pcount">01</b><i>/ 08</i></span>
      <span className="corridor__bar"><span id="pbar"></span></span>
      </div>
      <div className="cards" id="cards">

      <article className="pcard" data-i="0">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/1-800.avif 800w, /img/1-1280.avif 1280w, /img/1.avif 1920w" sizes="(max-width:700px) 92vw, min(46vw,620px)" /><source type="image/webp" srcSet="/img/1-800.webp 800w, /img/1-1280.webp 1280w, /img/1.webp 1920w" sizes="(max-width:700px) 92vw, min(46vw,620px)" /><img src="/slideshow/1.jpg" width="1600" height="1020" alt="A floral mandap stage with a rose-covered swing seat, a painted lotus backdrop and a marigold border along the front" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Signature Weddings</p>
      <h3 className="display h3">The Royal Mandap</h3>
      <p>Bespoke floral arrangements and regal architectural elements designed for a
      picture-perfect ceremony.</p>
      </div>
      </article>

      <article className="pcard" data-i="1">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/8.avif" /><source type="image/webp" srcSet="/img/8.webp" /><img src="/slideshow/8.jpeg" width="480" height="480" alt="A haldi pandal in yellow and pink drapes with mirror-work diamond panels, embroidered umbrellas overhead and a low seat below" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Pre-Wedding Rituals</p>
      <h3 className="display h3">Haldi Vibrance</h3>
      <p>A burst of marigolds and joyous energy for intimate family traditions.</p>
      </div>
      </article>

      <article className="pcard" data-i="2">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/3.avif" /><source type="image/webp" srcSet="/img/3.webp" /><img src="/slideshow/3.jpg" width="1600" height="931" alt="An indoor set with two maroon arches marked by silver footprints and a green velvet sofa between white urns of red flowers" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Finer Details</p>
      <h3 className="display h3">Tablescape Elegance</h3>
      <p>Crystal centerpieces and gold-rimmed detailing for the evening reception.</p>
      </div>
      </article>

      <article className="pcard" data-i="3">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/4.avif" /><source type="image/webp" srcSet="/img/4.webp" /><img src="/slideshow/4.jpeg" width="1600" height="777" alt="A red carpet aisle running between white flower arches to a gold-framed stage with a white seat" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Grand Entrances</p>
      <h3 className="display h3">The Bride's Arrival</h3>
      <p>A breathtaking pathway lit by vintage chandeliers and exotic orchids.</p>
      </div>
      </article>

      <article className="pcard" data-i="4">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/6.avif" /><source type="image/webp" srcSet="/img/6.webp" /><img src="/slideshow/6.jpeg" width="1600" height="883" alt="An indoor stage framed by white lotus-petal panels and hanging pastel flowers, with a sofa under a floral canopy" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Venue Styling</p>
      <h3 className="display h3">Palace Illumination</h3>
      <p>Transforming heritage venues with spectacular lighting and sheer drapery.</p>
      </div>
      </article>

      <article className="pcard" data-i="5">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/7.avif" /><source type="image/webp" srcSet="/img/7.webp" /><img src="/slideshow/7.jpeg" width="1600" height="1200" alt="A white palace facade built as a stage set, lit at night, with greenery along its base" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Catering &amp; Dining</p>
      <h3 className="display h3">A Feast to Remember</h3>
      <p>Exquisite table settings and premium catering setups curated for your guests.</p>
      </div>
      </article>

      <article className="pcard" data-i="6">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/2.avif" /><source type="image/webp" srcSet="/img/2.webp" /><img src="/slideshow/2.jpg" width="1600" height="1043" alt="A stage in red and gold drapes with carved gold pillars, hanging flower strings and a gold sofa" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Candid Moments</p>
      <h3 className="display h3">The First Dance</h3>
      <p>Capturing the magic under cinematic lighting and elegant decor.</p>
      </div>
      </article>

      <article className="pcard" data-i="7">
      <div className="pcard__frame">
      <picture><source type="image/avif" srcSet="/img/5.avif" /><source type="image/webp" srcSet="/img/5.webp" /><img src="/slideshow/5.jpeg" width="1600" height="1004" alt="A dark stage with large illuminated white petal panels behind a sofa, with roses along the front edge" loading="lazy" decoding="async"  /></picture>
      </div>
      <div className="pcard__plate">
      <p className="eyebrow">Reception Decor</p>
      <h3 className="display h3">A Night to Remember</h3>
      <p>Elegant stage designs and premium seating arrangements to conclude the perfect day.</p>
      </div>
      </article>

      </div>
      </div>
      </div>
      </section>


      <section className="cta" id="contact">
      <div className="cta__bg" aria-hidden="true"></div>
      <div className="cta__curtain cta__curtain--l"></div>
      <div className="cta__curtain cta__curtain--r"></div>
      <div className="decor" data-decor="chandelier" data-parallax="0.08"></div>
      <div className="decor" data-decor="petals"></div>
      <div className="cta__in">
      <p className="kicker reveal">Baripada · Mayurbhanj</p>
      <h2 className="display cta__title reveal">Ready to create<br />something <em>beautiful?</em></h2>
      <p className="cta__body reveal">Tell us the date and the venue. We will come back with a
      decor plan and a quote built for your day.</p>
      <div className="cta__actions reveal">
      <a className="btn btn--gold" href="/book">Request a Consultation</a>
      </div>
      <p className="cta__contact reveal">
      <span className="cta__contact-k">Prefer to talk?</span>
      <a className="cta__num" href="tel:+917735193240">+91 77351 93240</a>
      <a className="cta__wa" href="https://wa.me/917735193240" target="_blank" rel="noopener">WhatsApp</a>
      </p>
      </div>
      </section>
      </main>


      <footer className="foot">
      <div className="foot__in">
      <img className="foot__logo" src="/img/logo-192.png" width="84" height="56" alt="Shreeram Events &amp; Wedding Planners" />
      <nav className="foot__nav" aria-label="Footer">
      <a href="#services">Services</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
      <a href="/book">Book Now</a>
      <a href="https://shreerameventsbpd.vercel.app/privacy">Privacy Policy</a>
      <a href="https://shreerameventsbpd.vercel.app/terms">Terms of Service</a>
      </nav>
      <p className="foot__copy">© 2026 Shreeram Events &amp; Wedding Planners. All rights reserved.</p>
      </div>
      </footer>
      <SiteRuntime />
    </div>
  );
}

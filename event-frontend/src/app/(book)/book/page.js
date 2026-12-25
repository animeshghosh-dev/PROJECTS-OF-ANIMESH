import BookRuntime from '../../../components/BookRuntime';

// /book. Same design language as the landing page: the site's own topbar and
// footer, the gold royal frame, and the booking form styled to match.
// The form keeps his Web3Forms endpoint, access key, field names and subject
// line, so submissions land in the same inbox. The runtime for the page is
// /public/site/book.js, the same plain script the static build uses; React
// does not own the form's state, so it cannot fight it.

export default function BookingPage() {
  return (
    <div className="page-book">
      {/* Structured data: the same business as the landing page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"LocalBusiness\", \"@id\": \"https://shreerameventsbpd.vercel.app/#business\", \"name\": \"Shreeram Events & Wedding Planners\", \"description\": \"Wedding and event planning in Baripada and Mayurbhanj, Odisha. Mandap and stage decor, haldi and mehndi setups, floral design, lighting, tent house and full event coordination.\", \"url\": \"https://shreerameventsbpd.vercel.app/\", \"image\": \"https://shreerameventsbpd.vercel.app/og-image.jpg\", \"logo\": \"https://shreerameventsbpd.vercel.app/icon-512.png\", \"telephone\": \"+917735193240\", \"address\": {\"@type\": \"PostalAddress\", \"addressLocality\": \"Baripada\", \"addressRegion\": \"Odisha\", \"addressCountry\": \"IN\"}, \"areaServed\": [{\"@type\": \"City\", \"name\": \"Baripada\"}, {\"@type\": \"AdministrativeArea\", \"name\": \"Mayurbhanj\"}], \"knowsLanguage\": [\"en\", \"or\", \"hi\"], \"hasOfferCatalog\": {\"@type\": \"OfferCatalog\", \"name\": \"Event planning services\", \"itemListElement\": [{\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Wedding planning and decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Mandap and stage decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Haldi, mehndi and cultural ritual decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Theme, traditional and luxury decor\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Tent house, light and sound\"}}, {\"@type\": \"Offer\", \"itemOffered\": {\"@type\": \"Service\", \"name\": \"Full event management\"}}]}}" }}
      />
      {/* Both stylesheets ship in the server HTML so the topbar can never paint
          at its intrinsic size while CSS loads. */}
      <link rel="stylesheet" href="/site/site.css" precedence="sr-site" />
      <link rel="stylesheet" href="/site/book.css" precedence="sr-book" />
      <BookRuntime />
      <header className="topbar" id="topbar">
        <div className="topbar__in">
          <a className="brand" href="/" aria-label="Shreeram Events, home">
            <img src="/img/logo-192.png" width="84" height="56" alt="Shreeram Events" />
          </a>
          <nav className="nav" aria-label="Main">
            <a href="/#hero">Events</a>
            <a href="/#services">Services</a>
            <a href="/#gallery">Gallery</a>
            <a href="/#contact">Contact</a>
          </nav>
          <a className="btn btn--small btn--ghost" href="/">Back to site</a>
          <button className="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuOverlay" aria-label="Open menu">
            <span></span><span></span>
          </button>
        </div>
      </header>

      <div className="menu" id="menuOverlay" hidden>
        <nav className="menu__nav" aria-label="Mobile">
          <a href="/#hero">Events</a>
          <a href="/#services">Services</a>
          <a href="/#gallery">Gallery</a>
          <a href="/#contact">Contact</a>
          <a className="menu__book" href="/">Back to site</a>
        </nav>
      </div>

      <div className="bmain">
      {/* ============ hero ============ */}
      <section className="bhero">
        <div className="bhero__media" id="heroMedia">
        <div className="slide is-on" data-i="2"><img src="/img/hero-3.webp" width="900" height="1350" alt="" aria-hidden="true" fetchPriority="high" decoding="async" /></div>
        <div className="slide" data-i="4"><img src="/img/hero-5.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
        <div className="slide" data-i="0"><img src="/img/hero-1.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
        <div className="slide" data-i="5"><img src="/img/hero-6.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
        <div className="slide" data-i="1"><img src="/img/hero-2.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
        <div className="slide" data-i="3"><img src="/img/hero-4.webp" width="900" height="1350" alt="" aria-hidden="true" loading="lazy" decoding="async" /></div>
        </div>
        <div className="bhero__grain"></div>
        <div className="decor" data-decor="royal-frame"></div>
        <div className="bhero__in">
          <p className="kicker">Booking · Baripada, Mayurbhanj</p>
          <h1 className="display bhero__title">Plan Your <em>Perfect Event</em></h1>
          <p className="bhero__sub">Provide us with your details, and our team will get back to you with a bespoke proposal.</p>
          <a className="btn btn--gold bhero__cta" href="#bookForm">Book your date</a>
          <div className="bhero__rule"></div>
        </div>
      </section>

      {/* ============ contact ============ */}
      

      {/* ============ form ============ */}
      <section className="book">
        <div className="book__in">

          <form className="bform rv" id="bookForm" noValidate>
            <div className="bform__head">
              <h2 className="bform__title">Tell us about your day</h2>
              <p className="bform__note">Fields marked <b>*</b> are needed so we can quote accurately.</p>
            </div>

            <div className="fgrid">
              <div className="f">
                <label htmlFor="name">Full name <b>*</b></label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name" required />
              </div>
              <div className="f">
                <label htmlFor="mobile">Mobile number <b>*</b></label>
                <input id="mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" required />
              </div>
              <div className="f">
                <label htmlFor="whatsapp">WhatsApp number <b>*</b></label>
                <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" placeholder="WhatsApp number" required />
                <label className="f__same" htmlFor="sameMobile"><input id="sameMobile" type="checkbox" /> Same as mobile</label>
              </div>
              <div className="f">
                <label htmlFor="eventType">Event type <b>*</b></label>
                <select id="eventType" name="eventType" required>
                  <option value="" disabled>Select event type...</option>
                  <option>Wedding</option>
                  <option>Reception</option>
                  <option>Engagement</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>Bratapanyana</option>
                  <option>Annaprashan</option>
                  <option>Pila Chawal</option>
                  <option>Kuan Pujan</option>
                  <option>Showroom Decoration</option>
                  <option>Pandal Decoration</option>
                  <option>Gruha Pravesh</option>
                  <option>Baby Welcome</option>
                  <option>Haldi</option>
                  <option>Mehendi</option>
                  <option>Sangeet</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="date">Event date <b>*</b></label>
                <input id="date" name="date" type="date" required />
              </div>
              <div className="f">
                <label htmlFor="time">Event time <b>*</b></label>
                <input id="time" name="time" type="time" required />
              </div>
              <div className="f f--wide">
                <label htmlFor="venue">Venue / location <b>*</b></label>
                <input id="venue" name="venue" type="text" placeholder="City or venue name" required />
              </div>
            </div>

            <fieldset className="req">
              <legend>Requirements <b>*</b> <span className="f__hint">select all that apply</span></legend>
              <div className="req__grid">
                <label className="chip"><input type="checkbox" name="requirements" value="Theme decor" /><span>Theme decor</span></label>
                <label className="chip"><input type="checkbox" name="requirements" value="Traditional decor" /><span>Traditional decor</span></label>
                <label className="chip"><input type="checkbox" name="requirements" value="Luxury decor" /><span>Luxury decor</span></label>
                <label className="chip"><input type="checkbox" name="requirements" value="Decoration" /><span>Decoration</span></label>
                <label className="chip"><input type="checkbox" name="requirements" value="Tent house" /><span>Tent house</span></label>
                <label className="chip"><input type="checkbox" name="requirements" value="Light and sound" /><span>Light and sound</span></label>
                <label className="chip"><input type="checkbox" name="requirements" value="Full event" /><span>Full event</span></label>
              </div>
            </fieldset>

            <div className="submit">
              <div className="submit__row">
                <button className="btn btn--gold" id="submitBtn" type="submit" disabled>Submit booking request</button>
                <p className="submit__hint" id="submitHint">Select at least one requirement to continue.</p>
              </div>
              <div className="berr" id="formError" role="alert" hidden>Something went wrong. Please check your internet connection and try again.</div>
            </div>
          </form>

          <aside className="bnote rv">
            <h2 className="bnote__title">What happens next</h2>
            <ol className="steps">
              <li>
                <b>01</b>
                <div><h3>Your brief</h3><p>Date, venue and the decor you have in mind, sent in this form.</p></div>
              </li>
              <li>
                <b>02</b>
                <div><h3>Our call</h3><p>We confirm the details on the number you give us.</p></div>
              </li>
              <li>
                <b>03</b>
                <div><h3>The proposal</h3><p>A decor plan and a quote built for your day.</p></div>
              </li>
            </ol>
            <p className="bnote__foot">Planning something outside Baripada and Mayurbhanj? Say so in the venue field, we travel for the right day.</p>
          </aside>

          <div className="bstate" id="bookDone" hidden>
            <div className="bstate__mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5.2 5.2L20 6.8"/></svg></div>
            <h2 className="bstate__title">Request Sent Successfully!</h2>
            <p className="bstate__body">Thank you for choosing Shreeram Events. We will contact you shortly.</p>
            <button className="btn btn--ghost" type="button" id="againBtn">Submit Another Request</button>
          </div>

        </div>
      </section>

      <section className="bcontact">
        <div className="bcontact__in">
          <p className="bcontact__k">Prefer to talk?</p>
          <a className="bcontact__tel" href="tel:+917735193240">+91 77351 93240</a>
          <a className="btn btn--small btn--ghost" href="https://wa.me/917735193240" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </section>
      </div>

      <footer className="foot">
        <div className="foot__in">
          <img className="foot__logo" src="/img/logo-192.png" width="84" height="56" alt="Shreeram Events &amp; Wedding Planners" />
          <nav className="foot__nav" aria-label="Footer">
            <a href="/#services">Services</a>
            <a href="/#gallery">Gallery</a>
            <a href="/#contact">Contact</a>
            <a href="/book">Book Now</a>
            <a href="https://shreerameventsbpd.vercel.app/privacy">Privacy Policy</a>
            <a href="https://shreerameventsbpd.vercel.app/terms">Terms of Service</a>
          </nav>
          <p className="foot__copy">© 2026 Shreeram Events &amp; Wedding Planners. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

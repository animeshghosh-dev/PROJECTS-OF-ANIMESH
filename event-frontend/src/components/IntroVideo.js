"use client";
import { useEffect, useRef, useState } from 'react';

// The opening is a video slot, not a rendered scene.
// Swap the clip by replacing /public/site/intro.mp4 and /public/site/intro-poster.jpg.
// Nothing else needs to change: the wordmark and the line are DOM text on top,
// so wording can change without re-rendering the clip.
//
// Behaviour: autoplay muted inline once, then hand over to the page. Any wheel,
// touch or key skips it. It plays once per session. Reduced motion shows the
// poster and hands over without playing. If the clip is missing, the slot is
// skipped and the page's own hero is the fallback.

const KEY = 'sr_intro_seen';

// One square master for every width. 1080x1080 crops safely both ways:
// a 9:16 phone keeps full height and crops the sides, a 16:9 desktop keeps full
// width and crops top and bottom. The curtain opening is baked into the clip.
const CLIP = '/site/intro.mp4';
const STILL = '/site/intro-poster.jpg';

export default function IntroVideo({ src = CLIP, poster = STILL }) {
  const [state, setState] = useState('idle'); // idle | play | out | gone
  const ref = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
    if (reduced || seen) { setState('gone'); document.body.classList.add('sr-reveal'); return; }

    const v = ref.current;
    if (!v) return;
    setState('play');
    document.body.classList.add('is-locked');
    // tells the page to hold the hero back until the clip hands over
    document.body.classList.add('sr-intro');

    // The page reveal is keyed to the clip, not to page load: the hero starts
    // animating in just before the last second, so the curtains hand over into
    // a page that is already moving.
    // The clip carries its own SR monogram and two lines from about 3s in. He
    // wants the curtain animation and no monogram, so the clip plays the
    // opening and is held at the moment the hall is open and the monogram has
    // not yet faded in. The handover is driven by wall clock from the same
    // duration, so the timing, skip and once-per-session behaviour are
    // unchanged.
    const FREEZE_AT = 2.35;
    let held = false;
    const hold = () => {
      if (held || !v) return;
      if (v.currentTime >= FREEZE_AT) { held = true; try { v.pause(); } catch (e) {} }
    };

    let handedOver = false;
    const handover = () => {
      if (handedOver) return;
      handedOver = true;
      document.body.classList.add('sr-reveal');
    };
    // The clip image leaves first, the scrim last. The hero only starts once
    // the scrim is down to roughly 15%, so the intro lockup and the hero
    // headline are never legible at the same time.
    let exiting = false;
    const startExit = () => {
      if (exiting) return;
      exiting = true;
      setState('out');
    };
    const onTime = () => {
      const d = v.duration;
      if (!d) return;
      if (d - v.currentTime <= 1.2) startExit();
      if (d - v.currentTime <= 0.35) handover();
    };

    const done = () => {
      startExit();
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      document.body.classList.remove('is-locked');
      window.setTimeout(() => setState('gone'), 1200);
    };
    const skip = () => { if (state !== 'gone') done(); };

    let exitTimer = 0, doneTimer = 0;
    const schedule = () => {
      const d = v.duration;
      if (!d) return;
      window.clearTimeout(exitTimer); window.clearTimeout(doneTimer);
      exitTimer = window.setTimeout(startExit, Math.max(0, (d - 1.2) * 1000));
      doneTimer = window.setTimeout(() => { handover(); done(); }, d * 1000);
    };
    v.addEventListener('loadedmetadata', schedule);
    v.addEventListener('timeupdate', hold);

    v.addEventListener('ended', () => { handover(); done(); });
    v.addEventListener('error', () => { handover(); done(); });
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('loadedmetadata', onTime);
    v.play().catch(done);
    window.addEventListener('wheel', skip, { passive: true, once: true });
    window.addEventListener('touchstart', skip, { passive: true, once: true });
    window.addEventListener('keydown', skip, { once: true });
    const guard = window.setTimeout(done, 12000); // never hold the page hostage
    return () => {
      window.clearTimeout(guard);
      document.body.classList.remove('is-locked');
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchstart', skip);
      window.removeEventListener('keydown', skip);
      window.clearTimeout(exitTimer); window.clearTimeout(doneTimer);
      v.removeEventListener('timeupdate', hold);
      v.removeEventListener('loadedmetadata', schedule);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('loadedmetadata', onTime);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (state === 'gone') return null;
  return (
    <div className={`introvid introvid--${state}`} aria-hidden="true">
      <video
        ref={ref}
        className="introvid__clip"
        src={src}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
      />
      <div className="introvid__scrim" />
      <div className="introvid__mark">
        <span className="introvid__word">Shreeram</span>
        <span className="introvid__sub">Events &amp; Wedding Planners</span>
        <span className="introvid__welcome">Welcome to the No.1 Event Planner of North Odisha</span>
        <span className="introvid__line" />
      </div>
    </div>
  );
}

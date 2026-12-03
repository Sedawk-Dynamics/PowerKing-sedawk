/**
 * First-visit brand curtain. Pure CSS so it can never get stuck if JavaScript is
 * slow; `pk-intro` (set by an inline script in the root layout) hides it on
 * repeat visits within a session and for reduced-motion users.
 */
export function IntroLoader() {
  const word = 'PowderKing';
  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="intro-inner">
        <div className="intro-word">
          {word.split('').map((letter, i) => (
            <span key={i} style={{ animationDelay: `${.12 + i * .045}s` }}>{letter}</span>
          ))}
        </div>
        <span className="intro-line" />
        <span className="intro-tagline">PURE HARVEST. PREMIUM POWDERS.</span>
      </div>
    </div>
  );
}

/** Runs before hydration: decides whether the curtain plays and tells the hero to wait for it. */
export const introScript = `try{var d=document.documentElement,m=window.matchMedia('(prefers-reduced-motion: reduce)').matches,s=sessionStorage.getItem('pk-intro');d.dataset.intro=(s||m)?'seen':'play';sessionStorage.setItem('pk-intro','1')}catch(e){document.documentElement.dataset.intro='seen'}`;

/** Seconds the hero should hold its entrance while the curtain lifts. */
export function introDelay() {
  return typeof document !== 'undefined' && document.documentElement.dataset.intro === 'play' ? 1.15 : 0;
}

/**
 * First-visit loader: a counter runs while pictures flash inside the droplet,
 * then the droplet opens up and becomes the window onto the page.
 *
 * It is CSS only and sits on top of the finished page, so it never holds up
 * loading. `introScript` turns it on before the first paint, once per browser
 * session, and never for visitors who prefer reduced motion.
 */
export const introScript = `(function(){try{if(sessionStorage.getItem("tv-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("tv-intro","1");var r=document.documentElement;r.setAttribute("data-intro","");setTimeout(function(){r.removeAttribute("data-intro")},4600)}catch(e){}})()`;

export function IntroLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-pictures">
        {[1, 2, 3, 4, 5].map((picture) => (
          <i key={picture} style={{ backgroundImage: `url(/images/intro/${picture}.webp)` }} />
        ))}
      </div>
      <svg className="intro-sheet" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice">
        {/* A sheet with the logo cut out. Kept near screen size: larger ones are drawn blurry. */}
        <path
          fillRule="evenodd"
          d="M-62-62H62V62H-62ZM0-12C0-12-8.8-3-8.8 3A8.8 8.8 0 0 0 8.8 3C8.8-3 0-12 0-12Z"
        />
        {/* The V of the logo stays uncut until the droplet opens. */}
        <path
          className="intro-v"
          transform="translate(0 3) scale(0.4) translate(-32 -40.5)"
          d="M18 31C22.5 31 25 34.5 28.5 40.5C30.2 43.5 31.2 46 32 48.5C32.8 46 33.8 43.5 35.5 40.5C39 34.5 41.5 31 46 31"
        />
      </svg>
      <p className="intro-count" />
    </div>
  );
}

// Runs inline before first paint, on every load (no session flag). Sets the loading page's CSS states
// (app/globals.css, "Loading page"); Preloader takes over after hydration.
//   html[data-intro]: "play" | "still" (reduced motion) -> "burst" -> "reveal" -> "done"; unset = no JS
//   html[data-lotus]: "wait" (pulsing ring while the 3D lotus loads) -> "3d", or "svg" (the fallback)
// Scroll restoration is manual and the page starts at the top, so a reload never lands behind the overlay.
export const INTRO_SCRIPT = `try{history.scrollRestoration="manual";scrollTo({top:0,behavior:"instant"});var d=document.documentElement,r=matchMedia("(prefers-reduced-motion: reduce)").matches,n=navigator,c=n.connection;d.dataset.intro=r?"still":"play";d.dataset.lotus=!r&&"transferControlToOffscreen"in HTMLCanvasElement.prototype&&(n.hardwareConcurrency||4)>=4&&!(c&&c.saveData)?"wait":"svg"}catch(e){}`;

// The loading page is driven by CSS (app/globals.css, "Loading page") keyed on html[data-intro]:
//   unset  -> no JS, or already played this session (reloads too): no overlay, hero visible
//   "play" -> set by INTRO_SCRIPT before first paint: bloom, fill, prompt; page scroll locked
//   "still"-> same, under prefers-reduced-motion: coloured lotus and prompt at once, no animation
//   "burst"-> (from play) the visitor scrolled or pressed the prompt: petals burst, hero intro plays
//   "fade" -> (from still) the same, as a plain fade
//   "skip" -> Skip pressed: overlay fades fast, hero reveals with short delays
//   "done" -> set by Preloader once the overlay and hero intro have finished
export const INTRO_SCRIPT = `try{if(!sessionStorage.getItem("intro-played")){document.documentElement.dataset.intro=matchMedia("(prefers-reduced-motion: reduce)").matches?"still":"play";sessionStorage.setItem("intro-played","1")}}catch(e){}`;

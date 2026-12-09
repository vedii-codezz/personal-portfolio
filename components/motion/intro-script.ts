// The intro is driven by CSS (app/globals.css, "Intro") keyed on html[data-intro]:
//   unset  -> no JS, reduced motion, or already played this session: preloader hidden, hero visible
//   "play" -> set by INTRO_SCRIPT before first paint: lotus draws, fades, hero reveals in sequence
//   "skip" -> Skip pressed: preloader fades fast, hero reveals with short delays
//   "done" -> set by Preloader once the portrait has appeared, so client-side navigation never replays it
export const INTRO_SCRIPT = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("intro-played")){document.documentElement.dataset.intro="play";sessionStorage.setItem("intro-played","1")}}catch(e){}`;

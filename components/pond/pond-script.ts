// Runs inline before first paint: html[data-pond]="wait" gives the page its tall, pinned layout before anything is drawn,
// so the 3D never shifts it. Unset (no JS, or a browser that can't) keeps the plain page. See host.ts.
// data-js: JS is running (.needs-js controls).
// window.pondOff(seen) goes to the plain page and keeps the reader where they were; seen: the 3D has been on screen. It
// is here, not in host.ts, because it also runs when the page's scripts haven't arrived 12s on (Pond.tsx clears that).
declare global {
  interface Window {
    pondLate?: number;
    pondOff(seen?: boolean): void;
  }
}
const OFF = `window.pondOff=function(seen){
var d=document.documentElement,top=function(e){return e.getBoundingClientRect().top};
var target=!seen&&document.getElementById(location.hash.slice(1));
if(target){var land=function(){target.scrollIntoView({behavior:"instant"})};d.dataset.pond="off";land();requestAnimationFrame(land);return}
var here=[].filter.call(document.querySelectorAll("[data-stop]:not(.pond-open),[data-cover],.gw-from"),function(e){return top(e)<=innerHeight/2}).pop();
var before=here?top(here):0;d.dataset.pond="off";
if(here)scrollBy({top:top(here)-("cover" in here.dataset?before:Math.max(before,0)),behavior:"instant"})}`;
export const POND_SCRIPT = `try{var d=document.documentElement,c=navigator.connection;d.dataset.js="";if("transferControlToOffscreen"in HTMLCanvasElement.prototype&&self.WebGL2RenderingContext&&!(c&&c.saveData)){d.dataset.pond="wait";${OFF};window.pondLate=setTimeout(function(){document.documentElement.dataset.pondError="page scripts not started";window.pondOff()},12000)}}catch(e){}`;

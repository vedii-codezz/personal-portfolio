// Runs inline before first paint: html[data-pond]="wait" gives the page its tall, pinned layout before anything is drawn,
// so the 3D never shifts it. Unset (no JS, or a browser that can't) keeps the plain page. See host.ts.
// data-js: JS is running (.needs-js controls).
export const POND_SCRIPT = `try{var d=document.documentElement,c=navigator.connection;d.dataset.js="";if("transferControlToOffscreen"in HTMLCanvasElement.prototype&&self.WebGL2RenderingContext&&!(c&&c.saveData))d.dataset.pond="wait"}catch(e){}`;

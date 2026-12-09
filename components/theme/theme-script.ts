// Runs inline before first paint: the stored choice ("theme" in localStorage) or the system setting sets
// html[data-theme], and <meta name="theme-color"> follows the page background. No flash of the wrong theme.
export const THEME_SCRIPT = `try{var d=document.documentElement,s=null;try{s=localStorage.getItem("theme")}catch(e){}d.dataset.theme=s==="light"||s==="dark"?s:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var c=getComputedStyle(d).backgroundColor;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=c})}catch(e){}`;

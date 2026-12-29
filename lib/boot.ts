/**
 * Runs in <head>, before the first paint, and marks <html> with:
 *   data-js      JavaScript works, so show what needs it
 *   data-motion  the visitor has not asked for reduced motion
 *   data-smooth  added after loading, so links on the page scroll smoothly
 *   data-intro   the intro plays: "draw", or "lift" when it is skipped
 *
 * The intro plays on every load, except for a link to a section and on the 404
 * page. A reload always starts over, so it first takes the section out of the
 * address. If the rest of the JavaScript never arrives, it ends here.
 */
export const bootScript = `(function(){
var d=document.documentElement;
d.dataset.js="";
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
d.dataset.motion="";
addEventListener("load",function(){setTimeout(function(){d.dataset.smooth=""},100)});
if(location.pathname!=="/")return;
var n=performance.getEntriesByType("navigation")[0];
if(n&&n.type==="reload"&&(location.hash||location.search))history.replaceState(null,"","/");
if(location.hash.length>1&&location.hash!=="#top")return;
d.dataset.intro="draw";
setTimeout(function(){delete d.dataset.intro},8000);
})()`;

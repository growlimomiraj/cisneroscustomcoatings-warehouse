import { site } from "@/site.config";

/**
 * The page's ONLY own JavaScript: one small inline script (no React, no bundle).
 * - Saves gclid / UTM params from the URL into sessionStorage and fills the form's hidden fields.
 * - Pushes `phone_click` to dataLayer for every tel: link (with a `location` from data-location).
 * - Shows the form error box after a failed submit (?error=1).
 * - Loads GTM (async) straight away, so its tel: link trigger is listening before the first tap on "Call".
 * `lead_form_submit` is pushed on the thank-you page, so it only fires for real, successful leads.
 */
const KEYS = ["gclid", "utm_source", "utm_medium", "utm_campaign"];

const script = `(function(){var w=window,d=document;w.dataLayer=w.dataLayer||[];
var K=${JSON.stringify(KEYS)},p=new URLSearchParams(location.search);
K.forEach(function(k){var v=p.get(k);try{if(v)sessionStorage.setItem(k,v);v=v||sessionStorage.getItem(k)||"";}catch(e){v=v||"";}
d.querySelectorAll('input[name="'+k+'"]').forEach(function(i){i.value=v;});});
if(p.get("error")){var b=d.getElementById("form-error");if(b)b.hidden=false;}
d.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="tel:"]');
if(a)w.dataLayer.push({event:"phone_click",location:a.getAttribute("data-location")||""});},true);
${site.gtmId ? `function g(){w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});var s=d.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=${site.gtmId}";d.head.appendChild(s);}
g();` : ""}
})();`;

/**
 * Google's automatic form tracking sends "gtm.formSubmit" on every submit ATTEMPT (even "Continue" on a two-step form),
 * which the Form conversion tag in GTM-P6T893SF would count as a lead. Rename those to "form_attempt" so only our own
 * push on the thank-you page (marked lead:true) counts.
 */
const guardScript = `(function(){var w=window,n=0,t=setInterval(function(){var g=w.google_tag_manager,dl=w.dataLayer;if(g&&g["GTM-P6T893SF"]&&dl){clearInterval(t);var p=dl.push;dl.push=function(){var a=[].slice.call(arguments).map(function(x){return x&&x.event==="gtm.formSubmit"&&!x.lead?Object.assign({},x,{event:"form_attempt"}):x});return p.apply(dl,a)}}else if(++n>300)clearInterval(t)},100)})();`.replace("GTM-P6T893SF", site.gtmId);

export default function Tracking() {
  return <script dangerouslySetInnerHTML={{ __html: script + (site.gtmId ? guardScript : "") }} />;
}

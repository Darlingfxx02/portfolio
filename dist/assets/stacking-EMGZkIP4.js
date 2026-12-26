var e=new WeakMap;function t(e,t){e.setTransform(t.width/t.cssWidth,0,0,t.height/t.cssHeight,0,0),e.clearRect(0,0,t.cssWidth,t.cssHeight),e.fillStyle=`#fff`;for(let[n,r,i,a]of t.dots)e.globalAlpha=a,e.beginPath(),e.arc(n,r,i,0,Math.PI*2),e.fill();e.globalAlpha=1}var n=[0,0,0,0],r=new Map,i=4096,a=/^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i,o=/^#([\da-f]{3,8})$/i,s=/^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i,c=/^hsla?\(\s*([-+\d.e]+(?:deg|rad|grad|turn)?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i,l=/^oklab\(\s*([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i,u=/^oklch\(\s*([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+(?:deg|rad|grad|turn)?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i,d=/^(.*\S)\s+([-+\d.e]+)%$/,f=/^([-+\d.e]+)%\s+(\S.*)$/,p=new Map([[`transparent`,n],[`black`,[0,0,0,1]],[`white`,[1,1,1,1]],[`red`,[1,0,0,1]],[`green`,[0,128/255,0,1]],[`blue`,[0,0,1,1]],[`gray`,[128/255,128/255,128/255,1]],[`grey`,[128/255,128/255,128/255,1]],[`silver`,[192/255,192/255,192/255,1]],[`navy`,[0,0,128/255,1]],[`maroon`,[128/255,0,0,1]],[`purple`,[128/255,0,128/255,1]],[`fuchsia`,[1,0,1,1]],[`magenta`,[1,0,1,1]],[`lime`,[0,1,0,1]],[`olive`,[128/255,128/255,0,1]],[`yellow`,[1,1,0,1]],[`teal`,[0,128/255,128/255,1]],[`aqua`,[0,1,1,1]],[`cyan`,[0,1,1,1]],[`orange`,[1,165/255,0,1]],[`rebeccapurple`,[102/255,51/255,153/255,1]]]),m=e=>e<=0?0:e>=1?1:e,h=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,g=e=>e<=.0031308?e*12.92:1.055*Math.max(0,e)**(1/2.4)-.055;function _(e){let t=e.toLowerCase(),n=Number.parseFloat(t);return t.endsWith(`turn`)?n*360:t.endsWith(`grad`)?n*.9:t.endsWith(`rad`)?n*180/Math.PI:n}function v(e,t,n,r){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)||!Number.isFinite(r))return;let i=m(e),a=i+.3963377774*t+.2158037573*n,o=i-.1055613458*t-.0638541728*n,s=i-.0894841775*t-1.291485548*n,c=a*a*a,l=o*o*o,u=s*s*s,d=4.0767416621*c-3.3077115913*l+.2309699292*u,f=-1.2684380046*c+2.6097574011*l-.3413193965*u,p=-.0041960863*c-.7034186147*l+1.707614701*u;if(!(d<-1e-5||d>1.00001||f<-1e-5||f>1.00001||p<-1e-5||p>1.00001))return[m(g(d)),m(g(f)),m(g(p)),m(r)]}function y(e){let t=h(e[0]),n=h(e[1]),r=h(e[2]),i=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r);return[.2104542553*i+.793617785*a-.0040720468*o,1.9779984951*i-2.428592205*a+.4505937099*o,.0259040371*i+.7827717662*a-.808675766*o]}function b(e){if(!e.endsWith(`)`))return;let t=e.indexOf(`(`);if(t<0)return;let r=e.slice(t+1,-1),i=0,a=-1,o=-1;for(let e=0;e<r.length;e+=1){let t=r.charCodeAt(e);if(t===40)i+=1;else if(t===41)--i;else if(t===44&&i===0)if(a<0)a=e;else if(o<0)o=e;else return}if(a<0||o<0)return;let s=r.slice(0,a).trim().toLowerCase().replace(/\s+/g,` `);if(s!==`in srgb`&&s!==`in oklab`)return;let c=e=>{let t=e.trim(),n=d.exec(t);if(n){let e=E(n[1].trim()),t=Number.parseFloat(n[2])/100;return!e||!Number.isFinite(t)||t<0||t>1?void 0:{color:e,pct:t}}let r=f.exec(t);if(r){let e=Number.parseFloat(r[1])/100,t=E(r[2].trim());return!t||!Number.isFinite(e)||e<0||e>1?void 0:{color:t,pct:e}}let i=E(t);return i?{color:i,pct:null}:void 0},l=c(r.slice(a+1,o)),u=c(r.slice(o+1));if(!l||!u)return;let p=l.pct,h=u.pct;p===null&&h===null?(p=.5,h=.5):p===null?p=1-h:h===null&&(h=1-p);let g=p+h;if(g<=0)return;let _=g<1?g:1,b=p/g,x=h/g,S=l.color,C=u.color,w=S[3],T=C[3],D=w*b+T*x;if(D<=0)return n;let O=m(D*_);if(s===`in srgb`)return[m((S[0]*w*b+C[0]*T*x)/D),m((S[1]*w*b+C[1]*T*x)/D),m((S[2]*w*b+C[2]*T*x)/D),O];let k=y(S),A=y(C);return v((k[0]*w*b+A[0]*T*x)/D,(k[1]*w*b+A[1]*T*x)/D,(k[2]*w*b+A[2]*T*x)/D,O)}var x=e=>e.endsWith(`%`)?Number.parseFloat(e)/100:Number.parseFloat(e)/255,S=e=>e===void 0?1:e.endsWith(`%`)?Number.parseFloat(e)/100:Number.parseFloat(e);function C(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e-87}function w(e){let t=e.length;if(t===3||t===4){let n=C(e.charCodeAt(0)),r=C(e.charCodeAt(1)),i=C(e.charCodeAt(2)),a=t===4?C(e.charCodeAt(3))*17/255:1;return[n*17/255,r*17/255,i*17/255,a]}if(t===6||t===8){let n=C(e.charCodeAt(0))<<4|C(e.charCodeAt(1)),r=C(e.charCodeAt(2))<<4|C(e.charCodeAt(3)),i=C(e.charCodeAt(4))<<4|C(e.charCodeAt(5)),a=t===8?(C(e.charCodeAt(6))<<4|C(e.charCodeAt(7)))/255:1;return[n/255,r/255,i/255,a]}return null}function T(e,t,n,r){return Number.isFinite(e)&&Number.isFinite(t)&&Number.isFinite(n)&&Number.isFinite(r)?[m(e),m(t),m(n),m(r)]:null}function E(e){if(e===`transparent`||e===`rgba(0, 0, 0, 0)`)return n;let t=e.charCodeAt(0);if(t===35){let t=o.exec(e);return t?w(t[1]??``):void 0}let r=e.indexOf(`(`);if(r<0)return p.get(e.toLowerCase());let i=a.exec(e);if(i)return T(x(i[1]??``),x(i[2]??``),x(i[3]??``),S(i[4]));let d=s.exec(e);if(d)return T(S(d[1]),S(d[2]),S(d[3]),S(d[4]));if(t===104||t===72){let t=c.exec(e);if(t){let e=_(t[1]??``),n=Number.parseFloat(t[2]??``)/100,r=Number.parseFloat(t[3]??``)/100,i=S(t[4]);if(!Number.isFinite(e)||!Number.isFinite(n)||!Number.isFinite(r)||!Number.isFinite(i))return null;let a=m(n),o=m(r),s=(e%360+360)%360,c=(1-Math.abs(2*o-1))*a,l=s/60,u=c*(1-Math.abs(l%2-1)),d=o-c/2,f=0,p=0,h=0;return l<1?(f=c,p=u):l<2?(f=u,p=c):l<3?(p=c,h=u):l<4?(p=u,h=c):l<5?(f=u,h=c):(f=c,h=u),[m(f+d),m(p+d),m(h+d),m(i)]}}else if(t===111||t===79){let t=l.exec(e);if(t){let e=S(t[1]),n=t[2]??``,r=t[3]??``;return v(e,n.endsWith(`%`)?Number.parseFloat(n)/100*.4:Number.parseFloat(n),r.endsWith(`%`)?Number.parseFloat(r)/100*.4:Number.parseFloat(r),S(t[4]))}let n=u.exec(e);if(n){let e=S(n[1]),t=n[2]??``,r=Math.max(0,t.endsWith(`%`)?Number.parseFloat(t)/100*.4:Number.parseFloat(t)),i=_(n[3]??``)*Math.PI/180;return v(e,r*Math.cos(i),r*Math.sin(i),S(n[4]))}}else if((t===99||t===67)&&e.slice(0,r).toLowerCase()===`color-mix`)return b(e)}var D;function O(){if(D!==void 0)return D;if(typeof OffscreenCanvas<`u`)D=new OffscreenCanvas(1,1).getContext(`2d`,{willReadFrequently:!0});else if(typeof document<`u`){let e=document.createElement(`canvas`);e.width=1,e.height=1,D=e.getContext(`2d`,{willReadFrequently:!0})}else D=null;return D}function k(e){let t=O();if(!t)return null;t.fillStyle=`#000`,t.fillStyle=e;let r=t.fillStyle;if(t.fillStyle=`#fff`,t.fillStyle=e,t.fillStyle!==r)return null;let i=typeof r==`string`?E(r):void 0;if(i!==void 0)return i;t.clearRect(0,0,1,1),t.fillRect(0,0,1,1);let[a=0,o=0,s=0,c=0]=t.getImageData(0,0,1,1).data;return c===0?n:[a/255,o/255,s/255,c/255]}function A(e){let t=e.trim(),n=r.get(t);if(n!==void 0)return n;let a=E(t),o=a===void 0?k(t):a;return r.size>=i&&r.clear(),r.set(t,o),o}function ee(e){let t=e=>Math.round(m(e)*255);return`rgba(${t(e[0])}, ${t(e[1])}, ${t(e[2])}, ${m(e[3])})`}function te(e,t,n){if(!e.includes(`var(`))return e;let r=n??getComputedStyle(t),i=``,a=0;for(;a<e.length;){let n=e.indexOf(`var(`,a);if(n<0){i+=e.slice(a);break}i+=e.slice(a,n);let o=0,s=n+3;for(;s<e.length;s+=1)if(e[s]===`(`)o+=1;else if(e[s]===`)`&&--o===0)break;let c=e.slice(n+4,s),l=c.indexOf(`,`),u=(l<0?c:c.slice(0,l)).trim(),d=r.getPropertyValue(u).trim();i+=d||(l<0?``:te(c.slice(l+1).trim(),t,r)),a=s+1}return i}function ne(e,t,n){return A(te(e,t,n))}var j=.5,re=e=>({x:e.x,y:e.y,width:e.width,height:e.height}),ie=e=>[e,e,e,e],ae=e=>ie(Math.max(0,Math.min(e.width,e.height)/2));function oe(e,t){let n=Math.max(0,e[0]),r=Math.max(0,e[1]),i=Math.max(0,e[2]),a=Math.max(0,e[3]),o=t.width,s=t.height,c=1,l=n+r;l>o&&(c=Math.min(c,l>0?o/l:0));let u=r+i;u>s&&(c=Math.min(c,u>0?s/u:0));let d=i+a;d>o&&(c=Math.min(c,d>0?o/d:0));let f=a+n;return f>s&&(c=Math.min(c,f>0?s/f:0)),c<1?[n*c,r*c,i*c,a*c]:[n,r,i,a]}function se(e,t){if(e===`capsule`)return ae(t);if(typeof e==`number`){let n=Math.max(0,e),r=n+n,i=1;r>t.width&&(i=Math.min(i,r>0?t.width/r:0)),r>t.height&&(i=Math.min(i,r>0?t.height/r:0));let a=i<1?n*i:n;return[a,a,a,a]}return oe(e,t)}var M={frame:`page.frame`,measure:`page.measure`,capture:`page.capture`,captureItems:`page.capture.items`,gap:`page.gap`,inFlight:`page.inflight`,inputSample:`input.sample`,inputUnique:`input.unique`,workerPresent:`worker.present`,workerUnderlay:`worker.underlay`,workerFrost:`worker.frost`,workerGlass:`worker.glass`,workerCopy:`worker.copy`},ce=`liquid-glass`,le=`worker.`,ue=new Set;function de(e){let t=e.reportEveryMs??1e3,n=new Set,r=new Set,i=new Set,a=new Set,o=new Map,s=e.enabled,c,l=0,u=()=>s||i.size>0,d=e=>{let t=u();e();let n=u();if(n!==t)for(let e of a)e(n)},f=(e,t,n)=>{let r=o.get(e);r?(r.count+=t,r.ms+=n):o.set(e,{count:t,ms:n})},p=()=>{let e=performance.now(),t={};for(let[e,n]of o)t[e]=n;o=new Map;let r={at:e,intervalMs:e-l,counters:t};l=e;for(let e of n)e(r)},m=()=>{let e=s&&n.size>0;e&&c===void 0?(o=new Map,l=performance.now(),c=setInterval(p,t)):!e&&c!==void 0&&(clearInterval(c),c=void 0)};return{get enabled(){return s},tick(e,t=0){s&&f(e,1,t)},time(e,t){if(!s)return t();let n=performance.now();try{return t()}finally{f(e,1,performance.now()-n)}},mark(e){if(!ue.has(e)){ue.add(e);try{performance.mark(e,{detail:{source:ce}})}catch{performance.mark(e)}}},merge(e){for(let t of i)t(e);if(s)for(let t in e){let n=e[t];n&&f(t.startsWith(le)?t:le+t,n.count,n.ms)}},subscribeWorker(e){return d(()=>i.add(e)),()=>d(()=>i.delete(e))},get workerWanted(){return u()},watchWorkerWanted(e){return a.add(e),()=>a.delete(e)},subscribeFrames(e){return r.add(e),()=>{r.delete(e)}},get tracing(){return r.size>0},frame(e,t){for(let n of r)n(e,t)},subscribe(e){return n.add(e),m(),()=>{n.delete(e),m()}},setEnabled(e){e!==s&&(d(()=>s=e),o=new Map,m())}}}var fe=`lg-rate`,pe=`lg-rate-mark`,me=`lg-pad`,N=`lg-pad-scroller`;function he(e){let t=e.target;return t instanceof Element&&t.classList.contains(`lg-pad-scroller`)}var P=`lg-tripwire`,F=`lg-fresh`,I=`
[data-lg-canvas]{position:absolute;display:block;z-index:-1;pointer-events:none;margin:0;padding:0;border:0;max-width:none;max-height:none;background:none}
@supports (-webkit-touch-callout:none){[data-lg-canvas]{will-change:transform}}
[data-lg-surface]{isolation:isolate}
.${fe}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none}
.${pe}{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;background:color-mix(in srgb,currentColor 1%,transparent);animation:lg-rate 1s linear infinite}
@keyframes lg-rate{to{transform:translateX(1px)}}
.${F}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none;animation:lg-scroll-fresh linear both;animation-timeline:scroll(root)}
@keyframes lg-scroll-fresh{from,to{outline-color:transparent}}
.${P}{position:absolute;left:0;width:1px;pointer-events:none;opacity:0;contain:strict}
.${me}{position:absolute;inset:0;z-index:1;overflow:hidden;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.${N}{position:absolute;top:0;left:0;transform-origin:0 0;overflow:scroll;overscroll-behavior:contain;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.${N}::-webkit-scrollbar{display:none}
.${N}>*{visibility:hidden}
`,L=`
[data-lg-button]{position:relative;-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-button-gap,4px);box-sizing:border-box;min-height:var(--lg-button-height,28px);padding:0 var(--lg-button-padding,10px);margin:0;border:0;border-radius:var(--lg-button-radius,999px);background:none;color:inherit;font:inherit;line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
[data-lg-button-face]{display:inline-flex;align-items:inherit;justify-content:inherit;gap:inherit;min-width:0}
[data-lg-button]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
@keyframes lg-enter{from{opacity:0;transform:translateY(-12px) scale(.93)}}
@media (prefers-reduced-motion:no-preference){
 :where([data-lg-scene]) [data-lg-enter]:where(:not([data-lg-entered],[data-lg-fallback])){opacity:.001}
 [data-lg-enter]:where([data-lg-entered],[data-lg-fallback]){animation:lg-enter 360ms cubic-bezier(.2,.8,.2,1)}
}
[data-lg-field],[data-lg-notice]{display:flex;align-items:center;gap:8px;box-sizing:border-box;min-width:0;min-height:46px;padding:5px 6px 5px 16px;border-radius:999px}
[data-lg-field]>:where(svg){opacity:.7;flex:none}
[data-lg-expand]{padding-left:5px}
[data-lg-expand=false]{pointer-events:none}
[data-lg-expand=false]>:where(button){pointer-events:auto}
[data-lg-expand=false]>:where(input){opacity:0}
[data-lg-expand=false]:where([data-lg-fallback]){clip-path:circle(23px at 23px 50%)}
[data-lg-field=search]{position:relative}
[data-lg-search-ring]{
  position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;
  stroke:#007aff;opacity:0
}
[data-lg-search-ring]>:where(path:first-child){filter:blur(1.25px)}
[data-lg-search-ring]>:where(path:nth-child(2)){filter:blur(.65px)}
:where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]{opacity:1}
/* Without the renderer the field is a circular CSS capsule. */
:where([data-lg-fallback])>[data-lg-search-ring]{
  border-radius:inherit;outline:2px solid #007aff;box-shadow:0 0 3px 3px rgb(0 122 255 / .4)
}
:where([data-lg-fallback])>[data-lg-search-ring]>:where(path){display:none}
/* Keep native outlines for custom focus styles and high contrast. */
[data-lg-field]:where(:has(>[data-lg-search-ring]):has(>input:focus-visible)){outline:var(--lg-focus-ring,none)}
@container style(--lg-focus-ring){
  [data-lg-search-ring]{display:none}
}
@media (forced-colors:active){
  [data-lg-search-ring]{display:none}
  [data-lg-field=search]:where(:has(>input:focus-visible)){outline:2px solid Highlight}
}
@media (prefers-reduced-motion:no-preference){
 [data-lg-expand=true]>:where(input){transition:opacity 140ms ease-out 90ms}
 [data-lg-search-ring]{transition:opacity 140ms ease-out}
 [data-lg-search-ring]>:where(path:first-child){opacity:0;transition:opacity 140ms ease-out}
 :where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]{transition:opacity 180ms ease-out}
 :where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]>:where(path:first-child){opacity:.32;transition:opacity 200ms ease-out 40ms}
}
[data-lg-field]>:where(input){-webkit-appearance:none;appearance:none;min-width:0;flex:1;background:transparent;border:0;padding:0;outline:none;color:inherit;font:inherit;font-size:16px;line-height:1.4}
[data-lg-field]>:where(input)::placeholder{color:currentColor;opacity:.65}
[data-lg-field]>:where(input)::-webkit-search-cancel-button{appearance:none}
[data-lg-field=composer]:where(:has(input:focus-visible)),[data-lg-field]>:where(button:focus-visible),[data-lg-notice]>:where(button:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
[data-lg-field]>:where(button),[data-lg-notice]>:where(button){-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:36px;min-height:36px;border:none;border-radius:999px;padding:0 6px;color:inherit;font:inherit;font-weight:600;background:none;cursor:pointer;touch-action:manipulation}
:where([data-lg-field])>[data-lg-send]{background:var(--lg-send,#007aff);color:white}
[data-lg-field]>:where(button:disabled),[data-lg-notice]>:where(button:disabled){opacity:.45;cursor:default}
[data-lg-field]>:where(button:active:not(:disabled)),[data-lg-notice]>:where(button:active:not(:disabled)){opacity:.7}
[data-lg-notice]{border-radius:22px;font-size:14px}
[data-lg-notice]>:where(output){flex:1;overflow-wrap:anywhere}
[data-lg-button-ring]{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
[data-lg-button]:where(:focus-visible){outline:none}
:where([data-lg-button]:focus-visible)>[data-lg-button-ring]{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
[data-lg-segmented]{--_lg-selection:var(--lg-segment-selected-color,#0091ff);display:inline-flex;align-items:stretch;box-sizing:border-box;padding:var(--lg-segmented-padding,2px);border-radius:var(--lg-segmented-radius,999px);-webkit-tap-highlight-color:transparent;touch-action:pan-y}
[data-lg-segment]{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-segment-gap,6px);flex:1 1 0;min-width:0;min-height:var(--lg-segment-height,28px);box-sizing:border-box;padding:0 var(--lg-segment-padding,9px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline-offset:-3px}
[data-lg-segment]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-segmented]:active) [data-lg-segment]:where(:focus),[data-lg-segment]:where(:focus:not(:focus-visible)){outline:none}
@media(hover:hover) and (pointer:fine){
  :where([data-lg-fallback]) [data-lg-segment]{transition:background-color 160ms ease-out}
  :where([data-lg-fallback]) [data-lg-segment]:where(:hover:not(:disabled,[data-selected])){background-color:rgb(0 0 0 / .05)}
  :where([data-lg-fallback][data-lg-appearance=dark]) [data-lg-segment]:where(:hover:not(:disabled,[data-selected])){background-color:rgb(255 255 255 / .08)}
}
[data-lg-switch]{
  -webkit-appearance:none;appearance:none;position:relative;display:inline-block;flex:none;box-sizing:border-box;
  width:var(--lg-switch-width,63px);height:var(--lg-switch-height,28px);padding:0;margin:0;border:0;border-radius:999px;
  background:none;cursor:pointer;vertical-align:middle;
  -webkit-tap-highlight-color:transparent
}
[data-lg-switch]:where(:has(>[data-lg-appearance=dark])){color-scheme:dark}
[data-lg-switch]:where(:has(>[data-lg-appearance=light])){color-scheme:light}
[data-lg-switch-track]{
  position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:var(--lg-switch-off,light-dark(#e9e9ea,#59595e));
  --_lg-r:min(31.25%,calc(var(--lg-switch-height,28px) / 2))
}
[data-lg-switch-track=on]{background:var(--lg-switch-on,light-dark(#34c759,#30d158))}
:where([data-lg-switch]:not([data-lg-on]))>[data-lg-switch-track=on]{opacity:0}
[data-lg-switch]:where(:disabled){opacity:var(--lg-disabled-opacity,.5);cursor:default}
[data-lg-switch]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
/* The iOS canvas stays put. The accessible knob moves independently above it. */
[data-lg-thumb-stage]{position:absolute;inset:0;pointer-events:none}
:where([data-lg-switch])>[data-lg-thumb-stage]{inset:var(--lg-switch-inset,2px)}
[data-lg-switch-thumb]{
  position:absolute;top:50%;transform:translateY(-50%);inset-inline-start:var(--lg-switch-inset,2px);
  width:var(--lg-switch-thumb-width,37px);height:calc(100% - 2 * var(--lg-switch-inset,2px));
  border-radius:999px;pointer-events:none
}
[data-lg-thumb-face]{position:absolute;inset:0;border-radius:inherit;background:#fff;box-shadow:var(--lg-thumb-shadow,0 1px 2px rgb(0 0 0 / .1),0 3px 12px rgb(0 0 0 / .1));pointer-events:none}
:where([data-lg-thumb-stage])+[data-lg-switch-thumb]{top:var(--lg-switch-inset,2px);transform:none}
:where([data-lg-switch-thumb])>[data-lg-thumb-face]{background:none;box-shadow:var(--lg-thumb-shadow,0 1px 4px rgb(0 0 0 / .1))}
:where([data-lg-switch-thumb])>[data-lg-thumb-face]::before{
  content:"";position:absolute;inset:0;border-radius:inherit;background:var(--lg-switch-thumb,#fff);
  --_lg-r:31.25%
}
@supports (clip-path:shape(from 0 0,hline to 100%,vline to 100%,close)){
  :where([data-lg-switch-thumb])>[data-lg-thumb-face]::before{border-radius:0}
}
/* A circular end eases into a longer, continuous shoulder over 1.6 radii.
   Clip the paint only, leaving the raised lens, shadow and hit area intact. */
[data-lg-switch-track],:where([data-lg-switch-thumb])>[data-lg-thumb-face]::before{
  --_lg-a:calc(.105 * var(--_lg-r));--_lg-b:calc(.293 * var(--_lg-r));
  --_lg-c:calc(.544 * var(--_lg-r));--_lg-d:calc(.75 * var(--_lg-r));--_lg-e:calc(1.6 * var(--_lg-r));
  clip-path:shape(from 0 50%,
    curve to var(--_lg-b) 14.65% with 0 36.74% / var(--_lg-a) 24%,
    curve to var(--_lg-e) 0 with var(--_lg-c) 2.1% / var(--_lg-d) 0,
    hline to calc(100% - var(--_lg-e)),
    curve to calc(100% - var(--_lg-b)) 14.65% with calc(100% - var(--_lg-d)) 0 / calc(100% - var(--_lg-c)) 2.1%,
    curve to 100% 50% with calc(100% - var(--_lg-a)) 24% / 100% 36.74%,
    curve to calc(100% - var(--_lg-b)) 85.35% with 100% 63.26% / calc(100% - var(--_lg-a)) 76%,
    curve to calc(100% - var(--_lg-e)) 100% with calc(100% - var(--_lg-c)) 97.9% / calc(100% - var(--_lg-d)) 100%,
    hline to var(--_lg-e),
    curve to var(--_lg-b) 85.35% with var(--_lg-d) 100% / var(--_lg-c) 97.9%,
    curve to 0 50% with var(--_lg-a) 76% / 0 63.26%, close)
}
[data-lg-slider]{
  --_lg-half:calc(var(--lg-slider-thumb-width,37px) / 2);
  --_lg-progress:var(--_lg-position,var(--lg-slider-fraction));
  --_lg-pull:0px;
  position:relative;display:block;box-sizing:border-box;min-width:80px;height:var(--lg-slider-height,44px);
  -webkit-tap-highlight-color:transparent;touch-action:pan-y;-webkit-user-select:none;user-select:none
}
[data-lg-slider]:where(:has([data-lg-slider-rail]>[data-lg-appearance=dark])){color-scheme:dark}
[data-lg-slider]:where(:has([data-lg-slider-rail]>[data-lg-appearance=light])){color-scheme:light}
[data-lg-slider]:where([data-disabled]){opacity:var(--lg-disabled-opacity,.5)}
[data-lg-slider-track]{
  position:absolute;inset-inline:calc(.77 * var(--_lg-pull) - .365 * max(var(--_lg-pull),-1 * var(--_lg-pull))) calc(-.77 * var(--_lg-pull) - .365 * max(var(--_lg-pull),-1 * var(--_lg-pull)));top:0;bottom:0;
  height:calc(var(--lg-slider-track-height,6px) * var(--_lg-thickness,1));margin-block:auto;border-radius:999px;
  background:var(--lg-slider-track,light-dark(#00000019,#ffffff19));overflow:hidden;pointer-events:none
}
[data-lg-slider-fill]{
  /* Follow the centre of the thumb, easing into a completely empty or full track at the ends. */
  --_lg-end:calc(var(--_lg-half) * min(1,var(--_lg-progress) * 50,(1 - var(--_lg-progress)) * 50));
  width:calc(var(--_lg-end) + (100% - 2 * var(--_lg-end)) * var(--_lg-progress));
  height:100%;background:var(--lg-slider-fill,light-dark(#0088ff,#0091ff));border-radius:inherit
}
[data-lg-slider-rail]{position:absolute;top:0;bottom:0;inset-inline:var(--_lg-half);pointer-events:none}
[data-lg-slider-thumb]{
  position:absolute;top:0;bottom:0;inset-inline-start:calc(100% * var(--_lg-progress) + 1.135 * var(--_lg-pull));
  width:var(--lg-slider-thumb-width,37px);height:var(--lg-slider-thumb-height,24px);margin-block:auto;
  margin-inline-start:calc(-1 * var(--_lg-half));border-radius:999px;pointer-events:auto
}
:where([data-lg-slider-rail])>[data-lg-thumb-stage]{inset-inline:calc(-1 * var(--_lg-half));height:var(--lg-slider-thumb-height,24px);margin-block:auto}
:where([data-lg-thumb-stage])+[data-lg-slider-thumb]{inset-inline-start:0}
:where([data-lg-slider]:has([data-lg-thumb-stage])) [data-lg-slider-fill]{width:100%;transform-origin:left}
[data-lg-slider-fill]:where(:dir(rtl)){transform-origin:right}
:where([data-lg-slider-thumb])>[data-lg-thumb-face]{
  background:var(--lg-slider-thumb,#fff);
  box-shadow:var(--lg-thumb-shadow,0 1px 10px rgb(0 0 0 / .15))
}
[data-lg-slider-ticks]{position:absolute;inset-inline:calc(var(--_lg-half) - 1px);top:calc(50% + 7px);display:flex;justify-content:space-between;pointer-events:none}
[data-lg-slider-ticks]>:where(span){width:2px;height:2px;border-radius:50%;background:currentColor;opacity:.5}
[data-lg-slider-thumb]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
[data-lg-toolbar]{display:inline-flex;align-items:center;gap:var(--lg-toolbar-gap,4px);box-sizing:border-box;padding:var(--lg-toolbar-padding,3px);border-radius:999px;--icon-size:14px}
[data-lg-toolbar]:where([data-orientation=vertical]){flex-direction:column}
[data-lg-toolbar-item]{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;min-width:var(--lg-toolbar-item-size,22px);height:var(--lg-toolbar-item-size,22px);padding:0 var(--lg-toolbar-item-padding,0px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;outline-offset:-2px}
[data-lg-toolbar-item]:where([aria-pressed=true]){background:color-mix(in srgb,currentColor 12%,transparent)}
[data-lg-toolbar-item]>:where(svg){width:14px;height:14px}
[data-lg-toolbar-item]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
[data-lg-toolbar-spacer]{flex:1 0 var(--lg-toolbar-space,8px);align-self:stretch;pointer-events:none}
[data-lg-toolbar-spacer]:where([data-sizing=fixed]){flex-grow:0}
[data-lg-toolbar-separator]{flex:none;align-self:stretch;width:1px;margin:5px 2px;background:currentColor;opacity:.14}
[data-lg-morph]{position:relative;display:inline-flex;align-items:center;justify-content:center;isolation:isolate}
[data-lg-piece]{display:flex;flex:none;position:relative}
[data-lg-piece]:where(:first-of-type){z-index:1}
[data-lg-button]:where([data-lg-press]),[data-lg-piece]:where(:has([data-lg-press])){z-index:2}
[data-lg-button]:where([data-lg-press=held]),[data-lg-piece]:where(:has([data-lg-press=held])){z-index:3}
[data-lg-pages]{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:8px 14px;box-sizing:border-box;border-radius:999px;cursor:pointer;touch-action:pan-y;user-select:none;-webkit-tap-highlight-color:transparent}
[data-lg-pages]:where([aria-disabled=true]){opacity:var(--lg-disabled-opacity,.45);cursor:default}
[data-lg-pages]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:3px}
[data-lg-dots]{display:flex;align-items:center;pointer-events:none}
[data-lg-dot]{display:grid;place-items:center;width:var(--lg-page-pitch,15.5px);height:16px}
[data-lg-dot]::after{content:"";width:7.5px;height:7.5px;background:currentColor;border-radius:50%;opacity:.32}
[data-lg-dot]:where([data-edge])::after{transform:scale(.62)}
[data-lg-dot]:where([data-selected])::after{opacity:1;transform:scale(1.12);background:var(--lg-page-active,currentColor)}
@media(prefers-reduced-motion:no-preference){
 [data-lg-dot]::after{transition:transform 180ms ease-out,opacity 150ms ease-out}
 [data-lg-dot]:where([data-selected])::after{transition-duration:150ms,15.625ms}
 :where([data-lg-pages][data-lg-scrubbing]) [data-lg-dots]{transform:scale(1.05)}
 [data-lg-dots]{transition:transform 250ms linear(0,0.0401,0.1313,0.2431,0.3577,0.4656,0.562,0.6452,0.7154,0.7736,0.821,0.8594,0.89,0.9144,0.9336,0.9487,0.9605,0.9696,0.9767,0.9822,1)}
 /* Only the CSS fallback resizes during motion. The renderer folds the glass and icons together. */
 [data-lg-tabbar]:where([data-lg-fallback][data-minimizable]){transition:width 320ms cubic-bezier(.2,.82,.22,1)}
 @keyframes lg-tab-reveal{0%,10%{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}
 :where([data-lg-tabbar][data-expanding]) [data-lg-tab-label],:where([data-lg-tabbar][data-expanding] [data-lg-tab]:not([data-selected]))>[data-lg-tab-icon]{animation:lg-tab-reveal 160ms ease-out}
 :where([data-lg-tabbar][data-lg-fallback][data-minimizable] [data-selected])>[data-lg-tab-icon]{transition:transform 180ms cubic-bezier(.2,.82,.22,1)}
 :where([data-lg-tabbar][data-lg-fallback][data-minimized]) [data-lg-tab-label]{transition:opacity 90ms ease-out}
}
:where([data-lg-tabbar][data-minimized]) [data-lg-tab-label]{opacity:0}
:where([data-lg-tabbar][data-minimized]) [data-lg-tab-icon]{transform:translateY(calc((12px + var(--lg-tab-gap,1px))/2))}
:where([data-lg-tabbar][data-lg-ink]) [data-lg-tab-icon]{transform:translateX(var(--_lg-tab-start,0px));will-change:transform}
[data-lg-tabbar]{--_lg-selection:var(--lg-tab-selected-color,#0091ff);--lg-segmented-padding:4px;padding-inline:8px;--lg-segment-height:54px;--lg-segment-padding:2px;--lg-segment-gap:0px;width:calc(var(--lg-tab-count,5) * var(--lg-tab-width,86px) + 16px);max-width:100%;font-size:10px;font-weight:600;letter-spacing:.01em}
[data-lg-tab]{flex:1 1 0;min-width:0;flex-direction:column;gap:var(--lg-tab-gap,1px);padding-top:1px}
:where([data-lg-segmented][data-lg-fallback]) [data-lg-segment]:where([data-selected]){background:rgb(0 0 0 / .075)}
:where([data-lg-segmented][data-lg-fallback][data-lg-appearance=dark]) [data-lg-segment]:where([data-selected]){background:rgb(0 0 0 / .34)}
[data-lg-tab-icon]{display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--lg-tab-icon-size,28px);height:var(--lg-tab-icon-size,28px);--icon-size:var(--lg-tab-icon-size,28px)}
[data-lg-tab-icon]>:where(img){border-radius:50%;object-fit:cover}
[data-lg-tab-label]{max-width:100%;overflow:hidden;text-overflow:ellipsis;line-height:12px;white-space:nowrap}
/* Reserve the compact icon's column as the other tabs grow out beside it. */
:where([data-lg-tabbar][data-expanding]) [data-lg-tab]{padding-inline:0}
:where([data-lg-tabbar][data-expanding]) [data-lg-tab]:where([data-selected]){min-width:min(40px,100%)}
:where([data-lg-tabbar][data-expanding]) [data-lg-tab-label]{transform-origin:center top;max-width:max(100%,40px);text-overflow:clip}
:where([data-lg-tabbar][data-expanding]) [data-lg-tab-icon]{transform-origin:center bottom}
[data-lg-menu-popup]{
  display:flex;flex-direction:column;box-sizing:border-box;width:var(--lg-menu-width,256px);max-width:calc(100vw - 16px);
  outline:none;font:var(--lg-menu-font,400 17px/22px -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif);
  letter-spacing:-.025em;-webkit-font-smoothing:antialiased;transform-origin:top center;
  -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none
}
[data-lg-menu-clip]{position:relative;z-index:1;display:flex;flex-direction:column;min-height:0;border-radius:inherit;opacity:var(--lg-menu-content,1)}
/* Keep the drop visible even if the worker is still producing its first frame. */
:where([data-lg-menu-popup]:not([data-lg-entered],[data-lg-fallback]))>[data-lg-menu-clip]{
  background:light-dark(rgb(250 250 252 / .9),rgb(43 43 45 / .9))
}
[data-lg-menu-content]{
  position:relative;box-sizing:border-box;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;
  padding:var(--lg-menu-padding,6px);border-radius:inherit;
  /* Rows at the panel's top and bottom edge round concentric with it: its radius less its inset. */
  --_lg-edge:max(var(--lg-menu-row-radius,13px),calc(var(--lg-menu-radius,32px) - var(--lg-menu-padding,6px)))
}
[data-lg-menu-content]::-webkit-scrollbar{display:none}
[data-lg-menu-content]:where(:has(>[data-lg-menu-heading]:first-child)){padding-block-start:14px}
[data-lg-menu-active]{background:var(--lg-row-tint,color-mix(in srgb,currentColor 8%,transparent))}
[data-lg-menu-item]:where([data-lg-menu-current]){background:color-mix(in srgb,currentColor 8%,transparent)}
[data-lg-menu-popup]:where([data-lg-menu-covered]){scale:.96875}
:where([data-lg-menu-covered])>[data-lg-menu-clip]{opacity:.5}
[data-lg-stack-source]{opacity:0}
[data-lg-menu-face]{display:inline-flex;align-items:center;justify-content:center;gap:inherit;opacity:var(--lg-menu-icon,1);transform:var(--lg-menu-icon-transform,none)}
[data-lg-button]:where([data-lg-hidden][data-lg-face-proxied]){opacity:0}
:where([data-lg-face-proxied])>[data-lg-button-face]{visibility:hidden}
[data-lg-menu-face-proxy]{position:absolute;z-index:0;box-sizing:border-box;display:inline-flex;align-items:center;white-space:nowrap;pointer-events:none;transform-origin:center}
:where([data-lg-menu-face-proxy])>[data-lg-menu-face]{opacity:1;transform:none}
[data-lg-menu-item]{
  display:flex;position:relative;align-items:center;gap:14px;min-height:var(--lg-menu-row,44px);
  box-sizing:border-box;padding:5px 16px;padding-inline-start:38px;border-radius:var(--lg-menu-row-radius,13px);
  color:inherit;text-decoration:none;cursor:default;outline:none;touch-action:manipulation
}
:where([data-lg-menu-content])>[data-lg-menu-item]:where(:first-child),:where([data-lg-menu-content]>[data-lg-menu-submenu]:first-child)>[data-lg-menu-item]{border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content])>[data-lg-menu-item]:where(:last-child),:where([data-lg-menu-content]>[data-lg-menu-submenu]:last-child)>[data-lg-menu-item]{border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child)>[data-lg-menu-item]:where(:first-child){border-start-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child)>[data-lg-menu-item]:where(:last-child){border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child)>[data-lg-menu-item]:where(:first-child){border-end-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child)>[data-lg-menu-item]:where(:last-child){border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:first-child)>[data-lg-menu-item]:where(:first-child){border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:last-child)>[data-lg-menu-item]:where(:last-child){border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
[data-lg-menu-item]:where([aria-disabled=true]){opacity:var(--lg-disabled-opacity,.32)}
:where([data-lg-menu-popup]:not([data-lg-pointer])>[data-lg-menu-clip]>[data-lg-menu-content]) [data-lg-menu-item]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:-3px}
:where([data-lg-menu-popup][data-lg-pointer]) [data-lg-menu-item]:where(:focus){outline:none}
[data-lg-menu-item]:where(:active:not([aria-disabled=true])){background:color-mix(in srgb,currentColor 10%,transparent)}
[data-lg-menu-destructive]{color:var(--lg-menu-destructive,light-dark(#bd1525,#ff9098))}
[data-lg-menu-icon]{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;flex:none}
[data-lg-menu-icon]>:where(svg){width:100%;height:100%}
[data-lg-menu-label]{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-lg-menu-subtitle]{display:block;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:18px;opacity:.76}
[data-lg-menu-item]:where(:has([data-lg-menu-subtitle])){min-height:61px}
[data-lg-menu-detail]{flex:none;text-align:end;font-size:14px;opacity:.72}
[data-lg-menu-check],[data-lg-menu-chevron]{flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
[data-lg-menu-check]{position:absolute;inset-inline-start:12px}
[data-lg-menu-chevron]{width:16px;height:16px}
:where([data-lg-menu-subtrigger]:dir(rtl)) [data-lg-menu-chevron]{transform:scaleX(-1)}
[data-lg-menu-heading]{padding:9px 38px 11px;font-size:13px;line-height:18px;font-weight:500;opacity:.73}
[data-lg-menu-separator]{height:1px;margin:10px 18px;background:currentColor;opacity:.12;transform:scaleY(.75)}
[data-lg-menu-actions]{display:flex;align-items:stretch}
:where([data-lg-menu-actions])>[data-lg-menu-item]{flex:1;min-width:0;flex-direction:column;justify-content:center;gap:5px;min-height:58px;padding:4px 1px;font-size:12px;font-weight:550;line-height:16px}
/* A choice in the strip is marked by the tile it sits on: there is no room beside it for a check. */
:where([data-lg-menu-actions])>[data-lg-menu-item]:where([aria-checked=true]){background:color-mix(in srgb,currentColor 7%,transparent)}
:where([data-lg-menu-actions]) [data-lg-menu-check]{display:none}
:where([data-lg-menu-actions]) [data-lg-menu-label]{flex:none;max-width:100%}
:where([data-lg-menu-actions]) [data-lg-menu-icon]{width:24px;height:24px}
[data-lg-menu-back]{padding-inline-start:24px;font-weight:550;min-height:50px}
:where([data-lg-menu-stacked]) [data-lg-menu-chevron]{animation:lg-turn .28s cubic-bezier(.2,.8,.2,1)}
@keyframes lg-turn{from{transform:rotate(-90deg)}}
@media (prefers-reduced-motion:no-preference){
  [data-lg-menu-item]{transition:background-color .1s ease-out}
  [data-lg-menu-active]{transition-duration:45ms}
}
@media (prefers-reduced-motion:reduce){:where([data-lg-menu-stacked]) [data-lg-menu-chevron]{animation:none}}
[data-lg-select-trigger]{justify-content:flex-start;min-width:var(--lg-select-width,180px);min-height:var(--lg-select-height,36px);padding-inline:14px 10px;text-align:start}
[data-lg-select-trigger]:where(:not([data-lg-menu-face-proxy])){position:relative}
[data-lg-select-ring]{transition:box-shadow 140ms ease}
[data-lg-select-trigger]:where([data-size=sm]){min-height:var(--lg-select-height-sm,30px);padding-inline:11px 8px;font-size:13px}
:where([data-lg-select-trigger][data-invalid])>[data-lg-select-ring],[data-lg-menu-face-proxy]:where([data-lg-select-trigger][data-invalid]){box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*100%),transparent),0 0 0 3px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*18%),transparent)}
:where([data-lg-select-trigger][data-invalid]:focus-visible)>[data-lg-button-ring]{outline-color:var(--lg-invalid,light-dark(#ff3b30,#ff453a))}
:where([data-lg-select-trigger][data-invalid]) [data-lg-select-chevron]{color:var(--lg-invalid,light-dark(#ff3b30,#ff453a));opacity:.92}
:where([data-lg-select-trigger])>[data-lg-button-face]{flex:1}
:where([data-lg-select-trigger]) [data-lg-menu-face]{flex:1;min-width:0;justify-content:space-between;gap:10px}
[data-lg-select-value]{display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1}
[data-lg-select-text]{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-lg-select-icon]{display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;opacity:.88}
:where([data-lg-select-trigger][data-size=sm]) [data-lg-select-icon]{width:14px;height:14px}
[data-lg-select-icon]>:where(svg),[data-lg-select-value]>:where(svg){width:100%;height:100%;flex:none}
[data-lg-select-value]>:where(svg){width:16px;height:16px}
:where([data-lg-select-trigger][data-placeholder]) [data-lg-select-value]{opacity:var(--lg-select-placeholder-opacity,.62)}
[data-lg-select-chevron],[data-lg-select-check]{flex:none;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}
[data-lg-select-chevron]{width:14px;height:14px;stroke-width:2.4;opacity:.72}
:where([data-lg-select-trigger][data-size=sm]) [data-lg-select-chevron]{width:13px;height:13px}
[data-lg-select-popup]{width:max-content;min-width:var(--lg-anchor-width,0px);font-size:15px;line-height:20px}
:where([data-lg-select-popup]) [data-lg-menu-content]:where(:has(>[data-lg-select-group]:first-child>[data-lg-select-label]:first-child)){padding-block-start:8px}
[data-lg-select-label]{padding:6px 14px 4px;font-size:12px;line-height:16px}
[data-lg-select-option]{gap:10px;min-height:var(--lg-select-row,36px);padding-block:4px;padding-inline:14px 12px}
:where([data-lg-select-option])>[data-lg-menu-icon]{width:16px;height:16px;opacity:.88}
:where([data-lg-select-option])>[data-lg-menu-label]{display:flex;flex-direction:column;gap:1px}
[data-lg-select-option-title]{display:inline-flex;align-items:center;gap:8px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-lg-select-option-title]>:where(svg){width:16px;height:16px;flex:none}
[data-lg-select-option]:where(:has([data-lg-menu-subtitle])){min-height:54px;padding-block:7px}
[data-lg-select-check]{width:16px;height:16px;stroke-width:2.4}
:where([data-lg-select-popup]) [data-lg-menu-separator]{margin:6px 14px}
[data-lg-menu-content]:where([data-scroll-top]:not([data-scroll-bottom])){mask-image:linear-gradient(to bottom,transparent,black 24px);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px)}
[data-lg-menu-content]:where([data-scroll-bottom]:not([data-scroll-top])){mask-image:linear-gradient(to top,transparent,black 24px);-webkit-mask-image:linear-gradient(to top,transparent,black 24px)}
[data-lg-menu-content]:where([data-scroll-top][data-scroll-bottom]){mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent)}
[data-lg-scroll-cue]{position:absolute;inset-inline:0;z-index:2;height:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.62;transition:opacity 120ms ease}
[data-lg-scroll-cue=up]{top:2px}
[data-lg-scroll-cue=down]{bottom:2px}
[data-lg-scroll-cue]:where(:hover){opacity:1}
[data-lg-scroll-cue]>:where(svg){width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
[data-lg-dialog-overlay]{position:fixed;inset:0;z-index:45;display:grid;place-items:center;padding:16px;box-sizing:border-box}
[data-lg-popover]{max-width:calc(100vw - 16px);outline:none;box-sizing:border-box;font:var(--lg-popover-font,400 16px/1.35 -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif)}
[data-lg-popover-clip]{border-radius:inherit}
[data-lg-popover-scroll]{overflow:auto;overscroll-behavior:contain;border-radius:inherit}
[data-lg-popover-content]{overflow:clip;padding:var(--lg-popover-padding,18px);display:flex;flex-direction:column;gap:12px}
:where([data-lg-popover]:not([data-lg-entered],[data-lg-fallback]))>[data-lg-popover-clip]{background:light-dark(rgb(250 250 252 / .9),rgb(36 36 40 / .9))}
[data-lg-popover-source]{pointer-events:none;opacity:var(--_lg-source-opacity,0)}
[data-lg-popover]{--_lg-dialog-sec:rgb(128 128 128 / .18);--_lg-dialog-sec-hover:rgb(128 128 128 / .25);--_lg-dialog-sec-active:rgb(128 128 128 / .32)}
[data-lg-dialog-overlay]:where([data-placement=bottom]){align-items:end;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);padding-bottom:max(16px,env(safe-area-inset-bottom));overflow:hidden}
[data-lg-dialog-overlay]:where([data-contained]){position:absolute}
[data-lg-dialog-backdrop]{position:absolute;inset:0;z-index:0}
[data-lg-dialog-backdrop]:where([data-dim]){background:var(--lg-dialog-backdrop,light-dark(rgb(0 0 0 / .2),rgb(0 0 0 / .48)))}
[data-lg-dialog-popup]{
  position:relative;z-index:1;box-sizing:border-box;
  width:min(var(--lg-dialog-width,300px),calc(100% - 8px));max-width:100%;
  outline:none;text-align:start;
  font:var(--lg-dialog-font,400 14.5px/20px -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter Variable",system-ui,sans-serif);
  letter-spacing:-.014em;-webkit-font-smoothing:antialiased;
  --_lg-dialog-sec:rgb(0 0 0 / .09);--_lg-dialog-sec-hover:rgb(0 0 0 / .135);--_lg-dialog-sec-active:rgb(0 0 0 / .17)
}
[data-lg-dialog-popup]:where([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone])){
  --_lg-dialog-sec:rgb(255 255 255 / .14);--_lg-dialog-sec-hover:rgb(255 255 255 / .2);--_lg-dialog-sec-active:rgb(255 255 255 / .24)
}
[data-lg-dialog-content]{
  position:relative;z-index:1;box-sizing:border-box;display:flex;flex-direction:column;
  padding:var(--lg-dialog-padding,20px 14px 14px);border-radius:inherit
}
:where([data-lg-dialog-popup]:not([data-lg-entered],[data-lg-fallback]))>[data-lg-dialog-content]{
  background:light-dark(rgb(250 250 252 / .9),rgb(36 36 40 / .9))
}
[data-lg-dialog-title]{
  margin:0;padding-inline:8px;font-size:17px;line-height:22px;font-weight:680;letter-spacing:-.022em;text-wrap:balance
}
[data-lg-dialog-description]{
  margin:8px 0 0;padding-inline:8px;font-size:14.5px;line-height:20px;font-weight:400;opacity:.84;text-wrap:pretty
}
[data-lg-dialog-actions]{
  display:flex;align-items:stretch;gap:10px;margin-top:20px
}
[data-lg-dialog-actions]:where([data-direction=vertical]){flex-direction:column;gap:8px}
[data-lg-dialog-action]{
  -webkit-appearance:none;appearance:none;flex:1 1 0;min-width:0;min-height:var(--lg-dialog-action-height,42px);
  padding:0 16px;margin:0;border:0;border-radius:999px;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  font-family:inherit;font-size:16px;line-height:20px;font-weight:550;letter-spacing:-.018em;white-space:nowrap;cursor:pointer;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;
  background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec));color:inherit;
  transition:background-color 140ms ease,filter 140ms ease
}
[data-lg-dialog-action=primary]{
  background:var(--lg-dialog-action-bg,var(--lg-dialog-primary,#0088ff));color:#fff;font-weight:580
}
[data-lg-dialog-action=destructive]{
  background:var(--lg-dialog-action-bg,var(--lg-dialog-destructive,light-dark(#ff3b30,#ff453a)));color:#fff;font-weight:580
}
[data-lg-action-sheet]{max-height:100%;display:flex;flex-direction:column;--lg-dialog-padding:10px;--lg-dialog-action-height:48px}
:where([data-lg-action-sheet])>[data-lg-dialog-content]{overflow:auto;overscroll-behavior:contain;gap:7px;text-align:center}
:where([data-lg-action-sheet]) [data-lg-dialog-title]{margin:8px 0 4px;font-size:15px}
:where([data-lg-action-sheet]) [data-lg-dialog-description]{margin:0 0 8px}
[data-lg-sheet-action]{flex:none;white-space:normal;padding-block:10px}
[data-lg-sheet-action=destructive]{color:var(--lg-dialog-destructive,light-dark(#d82321,#ff6961));background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec))}
[data-lg-sheet-action=cancel]{margin-top:7px;font-weight:680}
@media (hover:hover) and (pointer:fine){
  [data-lg-dialog-action=secondary]:where(:hover:not(:disabled)){background:var(--_lg-dialog-sec-hover)}
  [data-lg-dialog-action=primary]:where(:hover:not(:disabled)),[data-lg-dialog-action=destructive]:where(:hover:not(:disabled)){filter:brightness(1.06)}
}
[data-lg-flex],[data-lg-menu-item],[data-lg-dialog-action],[data-lg-toolbar-item],[data-lg-field]>:where(button),[data-lg-notice]>:where(button){--_lg-action-transform:none;transform:var(--_lg-action-transform,none)}
[data-lg-dialog-action]:where(:active:not(:disabled)){transition-duration:80ms}
[data-lg-dialog-action=secondary]:where(:active:not(:disabled)){background:var(--_lg-dialog-sec-active)}
[data-lg-dialog-action]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
[data-lg-dialog-action]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
@media (prefers-reduced-motion:reduce){[data-lg-dialog-action]{transition:none}}
[data-lg-color-picker]{position:relative;display:inline-block;width:var(--lg-color-wheel-size,240px);height:var(--lg-color-wheel-size,240px);-webkit-tap-highlight-color:transparent}
[data-lg-color-picker]:where([data-disabled]){opacity:var(--lg-disabled-opacity,.45);pointer-events:none}
[data-lg-color-wheel-colors],[data-lg-color-wheel]{position:absolute;inset:0;border-radius:50%}
[data-lg-color-wheel-colors]{background:radial-gradient(closest-side,#fff,rgb(255 255 255 / 0)),conic-gradient(from 90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);box-shadow:0 10px 34px rgb(0 0 0 / .1)}
[data-lg-color-wheel]{cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;outline:none}
[data-lg-color-wheel]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:4px}
[data-lg-color-knob],[data-lg-color-point]{position:absolute;translate:-50% -50%;border-radius:50%;pointer-events:none}
[data-lg-color-knob]{width:14px;height:14px;background:var(--lg-color);box-shadow:0 0 0 2px #fff,0 1px 4px rgb(0 0 0 / .3)}
[data-lg-color-point]{width:6px;height:6px;background:var(--lg-color);box-shadow:0 0 0 1.5px rgb(255 255 255 / .95),0 0 0 2.5px rgb(0 0 0 / .16)}
/* After control resets so background:none on buttons cannot erase the fallback. */
[data-lg-fallback],:where([data-lg-group]:not([data-lg-entered])) [data-lg-button]{
  background-color:var(--lg-fallback-light,rgb(250 250 252 / .82));
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4),0 1px 5px rgb(0 0 0 / .14);
  -webkit-backdrop-filter:blur(8px) saturate(1.3);backdrop-filter:blur(8px) saturate(1.3)
}
[data-lg-fallback]:where([inert]:is([data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup])){
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4)
}
[data-lg-fallback]:where([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone])),:where([data-lg-group][data-lg-appearance=dark]:not([data-lg-entered])) [data-lg-button]{
  background-color:var(--lg-fallback-dark,rgb(44 44 46 / .82))
}
/* Accessibility modes last, after the fallback, so their backgrounds win. */
@media (prefers-contrast:more),(prefers-reduced-transparency:reduce){
  [data-lg-menu-clip],[data-lg-dialog-content]{background:light-dark(white,#171719);color:light-dark(black,white)}
  [data-lg-menu-heading],[data-lg-menu-subtitle],[data-lg-menu-detail],[data-lg-select-value],[data-lg-select-chevron],[data-lg-dialog-description]{opacity:1}
  [data-lg-menu-active]{outline:2px solid currentColor;outline-offset:-2px}
}
@media (forced-colors:active){
  :where([data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup])>[data-lg-canvas]{visibility:hidden}
  [data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup],[data-lg-dialog-action]{background:Canvas;color:CanvasText;border:1px solid CanvasText}
  [data-lg-dialog-action=primary]{background:Highlight;color:HighlightText}
  [data-lg-button]:where([data-lg-hidden]){opacity:0}
  [data-lg-menu-item]:where(:focus){forced-color-adjust:none;background:Highlight;color:HighlightText;outline:none}
  [data-lg-menu-item]:where([aria-disabled=true]){color:GrayText;opacity:1}
  [data-lg-select-value],[data-lg-select-chevron]{opacity:1}
}
`,R=`
[data-lg-labels],[data-lg-labels] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}
[data-lg-labels] svg,[data-lg-labels] svg *{fill:transparent!important;stroke:transparent!important}
[data-lg-labels] :is(img,picture,video){opacity:0!important}
/* Keep the DOM thumb visible while there is no lens to replace it. */
:where(:not([data-lg-entered],[data-lg-thumb-stage][data-lg-entered]+*)>[data-lg-thumb-face]){opacity:1!important}
/* Over a page's own rule for every button: without it the browser takes a sideways drag. */
[data-lg-switch]{touch-action:pan-y!important}
[data-lg-absorbed]{opacity:0!important}
[data-lg-segmented]:is([data-lg-native-labels],[data-lg-fallback],[data-lg-ink]) [data-lg-segment][data-selected]{color:var(--_lg-selection)!important}
[data-lg-tab-icon]>:is(svg,img){width:100%!important;height:100%!important;max-width:none!important}
[data-lg-surface][data-lg-appearance=dark][data-lg-tone=light]:not([data-lg-labels]){color:var(--lg-label-light,#000)!important}
[data-lg-surface][data-lg-appearance=light][data-lg-tone=dark]:not([data-lg-labels]){color:var(--lg-label-dark,#fff)!important}
[data-lg-surface][data-lg-fading]:not([data-lg-labels],[data-lg-lifted]){transition:color ${j}s cubic-bezier(.45,0,.55,1)!important}
`,z=`liquid-glass`,ge=`@layer ${z}{\n${L}\n${R}\n}`,_e={"explicit-layer":`${I}\n${ge}`,layered:`${I}\n@layer reset,theme,base,${z};\n${ge}`,unlayered:`${I}\n${L}\n@layer ${z}{\n${R}\n}`},ve=new WeakSet;function ye(e=typeof document>`u`?void 0:document){if(!e||ve.has(e))return;let t=e.head??e.documentElement;if(!t)return;ve.add(e);let n=e.createElement(`style`);n.setAttribute(`data-lg-styles`,``);let r,i=()=>{let i=xe(e,n.sheet);i!==r&&(n.textContent=_e[i]),i===`explicit-layer`?r!==i&&t.append(n):t.firstChild!==n&&t.prepend(n),r=i},a=e=>{be(e)&&!e.sheet&&e.addEventListener(`load`,i,{once:!0})};i();for(let e of t.children)a(e);let o=e.defaultView?.MutationObserver;if(!o)return;let s=e=>e!==n&&(e.nodeName.toLowerCase()===`style`||be(e));new o(e=>{let t=!1;for(let n of e){for(let e of n.addedNodes)s(e)&&(t=!0,a(e));for(let e of n.removedNodes)s(e)&&(t=!0)}t&&i()}).observe(t,{childList:!0})}function be(e){return e.nodeName.toLowerCase()===`link`&&`rel`in e&&typeof e.rel==`string`&&e.rel.toLowerCase().split(/\s+/).includes(`stylesheet`)}function xe(e,t){let n=e.defaultView??globalThis,r=(e,t)=>typeof t==`function`&&e instanceof t,i=e=>e===z||e.startsWith(`${z}.`),a=new Set,o=!1,s=e=>{if(!e||e===t||a.has(e))return!1;a.add(e);let n;try{n=e.cssRules}catch{return!1}return c(n)},c=e=>{for(let t of e){let e=[];if(r(t,n.CSSLayerStatementRule))e=Array.from(t.nameList);else if(r(t,n.CSSLayerBlockRule))e=[t.name];else if(r(t,n.CSSImportRule)){if(t.layerName!==null&&(e=[t.layerName]),s(t.styleSheet))return!0}else if(r(t,n.CSSConditionRule)&&c(t.cssRules))return!0;if(e.length>0&&(o=!0),e.some(i))return!0}return!1};for(let t of e.styleSheets)if(s(t))return`explicit-layer`;return o?`layered`:`unlayered`}var Se=4,B=[.05,.95];function Ce(e){if(typeof IntersectionObserver>`u`||document.scrollingElement!==document.documentElement)return null;let t=document.createElement(`div`);t.className=P,t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`data-lg-ignore`,``),document.body.append(t);let n=!1,r=0,i=-1,a=new IntersectionObserver(t=>{if(n)for(let r=0;r<t.length;r+=1){let i=t[r].intersectionRatio;if(i<=(B[0]??0)||i>=(B[1]??1)){n=!1,e();return}}},{threshold:B});return a.observe(t),{arm(){let e=Se/(window.devicePixelRatio||1),a=t.getBoundingClientRect().top,o=r-a-e,s=e*2;o!==r&&(r=o,t.style.top=`${o}px`),s!==i&&(i=s,t.style.height=`${s}px`),n=!0},destroy(){a.disconnect(),t.remove()}}}var V={maxHz:120,iosHz:60,parkAfterMs:400,framesInFlight:2,stepCapMs:100},we=1e3/V.maxHz*.75,H=1e3/V.iosHz;function Te(e){let{gesture:t,telemetry:n}=e,r=0,i=()=>t?H*.75-r:we,a=!1,o=!1,s=0,c=0,l=-1/0,u=performance.now(),d=-1/0,f=!1,p=!1,m=()=>{s&&cancelAnimationFrame(s),s=0,o=!1,e.park(),_?.arm()},h=(t,h=!1)=>{if(s=0,a||!o)return;let _=t??performance.now();if(e.sample(_),!h){let e=i();if(f&&_-l<e&&_-u<e){g();return}if(!f&&!p&&_-d<e&&_-c<=V.parkAfterMs){u=Math.max(u,_),g();return}}p=!1,d=_;let{draw:v,awake:y}=e.wants(_),b=Math.min(Math.max(0,_-u),V.stepCapMs)/1e3;if(v&&(h||_-l>=i())&&e.inFlight()<V.framesInFlight){u=Math.max(u,_);let t=l;l=_;let i=_-t-H+r;r=i>H?0:Math.min(Math.max(i,0),H/2),e.draw(_,b)&&(n.tick(M.frame),f&&_-t>=20&&Number.isFinite(t)&&n.tick(M.gap,_-t)),c=_}else v&&_-u>=i()?(u=_,e.step(_,b),c=_):!v&&!y&&(u=Math.max(u,_));f=v,!v&&!y&&_-c>V.parkAfterMs?m():g()},g=()=>{a||(s=requestAnimationFrame(h))},_=Ce(()=>y.wake()),v=()=>{document.visibilityState===`visible`?y.wake():o&&(s&&cancelAnimationFrame(s),s=0,o=!1,e.park())};document.addEventListener(`visibilitychange`,v);let y={get running(){return o},drawNow(){a||document.visibilityState===`hidden`||(s&&cancelAnimationFrame(s),s=0,c=performance.now(),p=!0,o=!0,h(void 0,!0))},wake(){a||document.visibilityState===`hidden`||(c=performance.now(),p=!0,!o&&(u=performance.now(),f=!1,o=!0,g()))},destroy(){a=!0,o=!1,s&&cancelAnimationFrame(s),s=0,_?.destroy(),document.removeEventListener(`visibilitychange`,v)}};return y}var U={latencyMs:32+1e3/V.iosHz,restMs:1500/V.iosHz,tickMs:1e3/120,fastFrameMs:11},Ee=`lg-glide`,De=[`transform`,`opacity`,`translate`,`scale`],Oe=(e,t)=>{let n=e.style;t.transform!==void 0&&n.transform!==t.transform&&(n.transform=t.transform),t.opacity!==void 0&&n.opacity!==t.opacity&&(n.opacity=t.opacity),t.translate!==void 0&&n.translate!==t.translate&&(n.translate=t.translate),t.scale!==void 0&&n.scale!==t.scale&&(n.scale=t.scale)},ke={set(e,t){t&&Oe(e,t)},destroy(){}},Ae=5,je=e=>[...e].sort((e,t)=>e-t)[e.length>>1]??1/0,Me={px:.04,number:3e-4},W=/(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)([a-z%]*)/gi;function Ne(e,t){let n=[],r=[],i=``;for(let a=0;a<t.length;a+=1){let o=G(e,t[a]);W.lastIndex=0;let s=0,c=W.exec(o);for(;c!==null;)i+=`${o.slice(s,c.index)}#`,n.push(Number(c[1])),r.push(c[2]===`px`?Me.px:Me.number),s=W.lastIndex,c=W.exec(o);i+=`${o.slice(s)};`}return{values:n,slacks:r,shape:i}}function Pe(e,t){let n=e.length,r=[];for(let i=0;i<n;i+=1)r.push(Ne(e[i].style,t));let i=[e[0]];for(let t=0;t<n-1;){let a=r[t],o=e[t].at,s=a.values,c=a.slacks,l=s.length,u=t+1;for(;u+1<n;){let n=u+1,i=r[n];if(i.shape!==a.shape||r[u].shape!==a.shape)break;let d=e[n].at-o,f=i.values,p=!0;for(let i=t+1;i<n;i+=1){let t=r[i].values,n=(e[i].at-o)/d;for(let e=0;e<l;e+=1){let r=s[e]+(f[e]-s[e])*n;if(Math.abs(t[e]-r)>c[e]){p=!1;break}}if(!p)break}if(!p)break;u=n}i.push(e[u]),t=u}return i}var G=(e,t)=>e[t]||(t===`opacity`?`1`:`none`);function Fe(e){let t=e.length;if(t<2)return null;let n=e[0],r=e[t-1];if(!(r.at>n.at))return null;let i=[];for(let r=0;r<De.length;r+=1){let a=De[r];if(n.style[a]===void 0)continue;let o=G(n.style,a);for(let n=1;n<t;n+=1)if(G(e[n].style,a)!==o){i.push(a);break}}if(!i.length)return null;let a=r.at-n.at,o=Pe(e,i),s=[];for(let e=0;e<o.length;e+=1){let t=o[e],r={offset:(t.at-n.at)/a};for(let e=0;e<i.length;e+=1){let n=i[e];r[n]=G(t.style,n)}s.push(r)}return s}function Ie(e,t){let n=e.document;if(typeof e.requestAnimationFrame!=`function`||!n.timeline)return ke;let r=new Map,i=0,a=!1,o=!1,s=-1/0,c=[],l=0,u=(e,t)=>{t.animation?.cancel(),r.delete(e)},d=(e,t)=>{t.stale=!1;let n=[...t.past],{at:r,style:i}=n.at(-1);for(let e of t.plan.frames())r+=U.tickMs,i={...i,...e},n.push({at:r,style:i});t.until=r,t.course=n;let a=Fe(n);if(!a||typeof e.animate!=`function`){u(e,t);return}let o=n[0],s=r-o.at;try{let{animation:n}=t,r=n?.effect;n&&r?(r.setKeyframes(a),r.updateTiming({duration:s})):t.animation=e.animate(a,{duration:s,fill:`backwards`,id:Ee}),t.animation.startTime=o.at+U.latencyMs}catch{u(e,t)}},f=()=>{!i&&!a&&(i=e.requestAnimationFrame(p))},p=e=>{i=0;let a=e-s;if(s=e,a>0&&a<50&&(c.push(a),c.length>Ae&&c.shift(),c.length>=3&&(o=je(c)<U.fastFrameMs)),++l<4&&f(),o){for(let[e,t]of r)u(e,t);return}let p=n.timeline.currentTime,m=(typeof p==`number`?p:e)-U.latencyMs;for(let[e,n]of r)if(!e.isConnected)u(e,n);else if(n.stale)d(e,n);else if(m>=n.until){let r=n.animation!==null;u(e,n),r&&t?.(e)}r.size>0&&f()};return f(),{set(e,t,n,i){let s=r.get(e);if(t===null){s&&u(e,s);return}let c=null;if(!s&&!a&&!o&&i){c={...t};let n=e.style;c.transform!==void 0&&(c.transform=n.transform),c.opacity!==void 0&&(c.opacity=n.opacity),c.translate!==void 0&&(c.translate=n.translate),c.scale!==void 0&&(c.scale=n.scale)}if(Oe(e,t),a||(f(),o))return;if(!i){s&&n<s.until-U.latencyMs&&u(e,s);return}if(!s){let a=c?[{at:n-1e3/V.iosHz,style:c}]:[];s={past:a,plan:i,animation:null,course:[],until:-1/0,stale:!0},r.set(e,s),a.push({at:n,style:{...c,...t}}),d(e,s);return}let{past:l}=s,p=l.at(-1),m=p?{...p.style,...t}:{...t};if(p&&n<=p.at)p.style=m,s.stale=!0;else{if(p&&n-p.at>U.restMs){let e=l.length;for(let e of s.course)e.at>p.at&&e.at<n&&l.push(e);l.length===e&&l.push({...p,at:n-U.tickMs})}l.push({at:n,style:m})}for(;l.length>2&&l[1].at<n-U.latencyMs-U.tickMs;)l.shift();(s.plan.key!==i.key||n>s.until)&&(s.stale=!0),s.plan=i},destroy(){a=!0,i&&e.cancelAnimationFrame(i),i=0;for(let[e,t]of r)u(e,t)}}}var Le=new WeakMap;function Re({attributeName:e,target:t}){return e===`style`&&t instanceof HTMLElement&&(t.hasAttribute(`data-lg-receding`)||(t.hasAttribute(`data-lg-popover-clip`)||t.hasAttribute(`data-lg-dialog-content`))&&t.parentElement?.hasAttribute(`data-lg-revealing`)===!0)}var K=e=>Math.round(e*64)/64;function ze(e,t,n){if(!t.width||!t.height)return re(e);let r=n.width/t.width,i=n.height/t.height;return{x:K(n.x+(e.left-t.left)*r),y:K(n.y+(e.top-t.top)*i),width:K(e.width*r),height:K(e.height*i)}}var Be=e=>!(`animationName`in e||`transitionProperty`in e)&&e.id!==`lg-glide`&&e.id!==`lg-panel`;function Ve(e,t){let n=new Map,r=new Map,i=[],a=new WeakMap,o=new AbortController,s={capture:!0,passive:!0,signal:o.signal},c=-1/0,l=-1/0,u=!1,d=0,f=e=>!e.closest(`[data-lg-ignore]`)&&(e.hasAttribute(`data-lg-surface`)||e.childElementCount!==0&&e.querySelector(`[data-lg-surface]`)!==null),p=(e,r,i)=>{if(!(e instanceof Element)||!f(e))return;let a=n.get(e);a||(a=new Set,n.set(e,a)),a.add(r+i),t()},m=(e,r,i)=>{if(n.size===0||!(e instanceof Element))return;let a=n.get(e);a&&(a.delete(r+i),a.size===0&&n.delete(e),t())},h=e=>{r.delete(e)&&t()},g=()=>{if(n.size>0)for(let e of n.keys())e.isConnected||n.delete(e);if(r.size>0)for(let[e,t]of r)(!t.isConnected||e.playState!==`running`)&&r.delete(e);return n.size>0||r.size>0},_=(t=!0)=>{if(c=performance.now(),u=!1,i=[],typeof e.getAnimations!=`function`)return r.clear(),!1;let n=!1;for(let t of e.getAnimations()){if(t.playState!==`running`||t.id===`lg-panel`||(Be(t)&&i.push(t),r.has(t)))continue;let e=typeof KeyframeEffect<`u`&&t.effect instanceof KeyframeEffect?t.effect.target:null,s=a.get(t);if(s===void 0&&(s=e!==null&&f(e),a.set(t,s),s)){let e=()=>h(t);t.addEventListener(`finish`,e,{signal:o.signal}),t.addEventListener(`cancel`,e,{signal:o.signal}),t.addEventListener(`remove`,e,{signal:o.signal})}!s||!e||(r.set(t,e),n=!0)}if(t&&r.size>0)for(let[e,t]of r)(!t.isConnected||e.playState!==`running`)&&r.delete(e);return n},v=e=>{let t=e&&!u?250:16;return(u||performance.now()-c>=t)&&_(!1),g()};e.addEventListener(`transitionrun`,e=>p(e.target,`t:`,e.propertyName),s),e.addEventListener(`transitionend`,e=>m(e.target,`t:`,e.propertyName),s),e.addEventListener(`transitioncancel`,e=>m(e.target,`t:`,e.propertyName),s),e.addEventListener(`animationstart`,e=>p(e.target,`a:`,e.animationName),s),e.addEventListener(`animationend`,e=>m(e.target,`a:`,e.animationName),s),e.addEventListener(`animationcancel`,e=>m(e.target,`a:`,e.animationName),s);let y=()=>{u=!0,l=performance.now(),!d&&(d=requestAnimationFrame(()=>{d=0,(u||c<=l)&&_()&&t()}))};for(let t of[`pointerdown`,`pointerup`,`click`,`keydown`])e.addEventListener(t,y,s);return{get active(){return v(!1)},peek(){return g()},check:v,hint(){u=!0},scriptedAnimations(){if(u||performance.now()-c>=16)_();else if(i.length>0){let e=0;for(let t=0;t<i.length;t+=1){let n=i[t];n.playState===`running`&&(e!==t&&(i[e]=n),e+=1)}i.length=e}return i},destroy(){o.abort(),cancelAnimationFrame(d),d=0,n.clear(),r.clear(),i=[]}}}function He(e){let t=e.rect,n=Math.max(e.magnify,.05),r=n<1?(1/n-1)*Math.max(t.width,t.height)*.5:0,i=e.role,a=0;if(i===`body`){let e=Math.min(t.width,t.height);a=Math.max(60,.25*e)}else if(i===`thumb`){let t=e.expansion??e.lift;a=Math.abs(50-41*t)*e.lift}else if(i===`lens`){let n=Math.min(t.width,t.height),r=e.expansion??e.lift;a=e.selectionLens?(9*Math.abs(r)+n/19)*e.lift:.101*n*e.lift}return 4+r+a}function Ue(e){let t=Math.min(1.5,Math.max(.25,Math.min(e.rect.width,e.rect.height)/84));return(e.role===`slider`||e.role===`thumb`?46:33)*t}function We(e,t){let n=0,r=0,i=t.width,a=t.height;for(let t=0;t<e.length;t+=1){let o=e[t],s=o.role;if(s===`pill`)continue;let c=o.rect,l=3+(s!==`body`&&o.lift>0?Ue(o):0);n=Math.max(n,l-c.x,c.x+c.width+l-i),r=Math.max(r,l-c.y,c.y+c.height+l-a)}return{x:n,y:r}}var Ge=(e,t)=>{if(e.position!==`static`)return!0;if(t===null)return!1;let n=t.display;return n===`flex`||n===`inline-flex`||n===`grid`||n===`inline-grid`};function Ke(e,t,n){return!!(e===e.ownerDocument.documentElement||t.position===`fixed`||t.position===`sticky`||t.zIndex!==`auto`&&Ge(t,n)||t.opacity!==`1`&&parseFloat(t.opacity)<1||t.transform!==`none`||t.translate!==`none`||t.rotate!==`none`||t.scale!==`none`||t.filter!==`none`||(t.backdropFilter??`none`)!==`none`||t.clipPath!==`none`||(t.maskImage??`none`)!==`none`||t.mixBlendMode!==`normal`||t.isolation===`isolate`||t.willChange!==`auto`&&/\b(transform|opacity|filter|translate|rotate|scale)\b/.test(t.willChange)||t.contain!==`none`&&/\b(layout|paint|strict|content)\b/.test(t.contain)||t.containerType===`size`||t.containerType===`inline-size`)}function qe(e){if(e.length===0)return new Map;if(e.length===1)return new Map([[e[0],1]]);let t=new Map,n=new Map,r=e=>{let t=n.get(e);return t||(t=getComputedStyle(e),n.set(e,t)),t},i=e=>{let n=t.get(e);if(!n){let i=r(e),a=e.parentElement?r(e.parentElement):null,o=i.zIndex!==`auto`&&Ge(i,a)&&parseInt(i.zIndex,10)||0;n={context:Ke(e,i,a),z:o},t.set(e,n)}return n},a=new Map;for(let t of e){let e=[t];for(let n=t.parentElement;n;n=n.parentElement)i(n).context&&e.push(n);a.set(t,e)}let o=(e,t)=>{if(e===t)return 0;if(e.contains(t))return-1;if(t.contains(e))return 1;let n=a.get(e)??[e],r=a.get(t)??[t],o=n.length-1,s=r.length-1;for(;o>0&&s>0&&n[o]===r[s];)--o,--s;let c=n[o]??e,l=r[s]??t,u=i(c).z,d=i(l).z;return u===d?c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1:u-d},s=[...e].sort(o);return new Map(s.map((e,t)=>[e,t+1]))}var q=[`transform`,`translate`,`rotate`,`scale`],Je=e=>q.includes(e);function J(e,t){let n=0,r=0;for(let i=t;i<e.length;i+=1){let t=e.charCodeAt(i);if(t===92)i+=1;else if(r)t===r&&(r=0);else if(t===34||t===39)r=t;else if(t===40)n+=1;else if(t===41)n=Math.max(0,n-1);else if(t===59&&n===0)return i}return e.length}function Y(e){let t={rest:[],transforms:{}};for(let n=0;;){let r=J(e,n),i=e.slice(n,r),a=i.indexOf(`:`),o=(a<0?``:i.slice(0,a)).trim().toLowerCase();if(Je(o)?t.transforms[o]=i.slice(a+1).trim():i.trim()&&t.rest.push(i.trim()),r>=e.length)return t;n=r+1}}var X=e=>e>=9&&e<=13||e===32||e===160||e===5760||e>=8192&&e<=8202||e===8232||e===8233||e===8239||e===8287||e===12288||e===65279;function Z(e,t,n,r){if(n-t!==r.length)return!1;for(let n=0;n<r.length;n+=1){let i=e.charCodeAt(t+n);if((i>=65&&i<=90?i+32:i)!==r.charCodeAt(n))return!1}return!0}function Ye(e,t,n){let r=e.indexOf(`/*`,t);if(r>=0&&r+2<=n)return!0;for(let r=e.indexOf(`(`,t+3);r>=0&&r<n;){if(Z(e,r-3,r,`var`))return!0;r=e.indexOf(`(`,r+1)}return!1}var Xe=[`none`,`initial`,`inherit`,`unset`,`revert`,`revert-layer`];function Q(e,t,n){for(;t<n&&X(e.charCodeAt(t));)t+=1;for(;n>t&&X(e.charCodeAt(n-1));)--n;if(n-t>=9&&Z(e,n-9,n,`important`)){let r=n-9;for(;r>t&&X(e.charCodeAt(r-1));)--r;if(r>t&&e.charCodeAt(r-1)===33)for(n=r-1;n>t&&X(e.charCodeAt(n-1));)--n}if(t===n)return!1;for(let r of Xe)if(Z(e,t,n,r))return!1;return!Ye(e,t,n)}function Ze(e,t,n){let r=e.indexOf(`:`,t);if(r<0||r>=n)return-1;for(;t<r&&X(e.charCodeAt(t));)t+=1;for(;r>t&&X(e.charCodeAt(r-1));)--r;for(let n=0;n<q.length;n+=1)if(Z(e,t,r,q[n]))return n;return-1}function $(e,t,n,r,i,a){for(;t<n&&X(e.charCodeAt(t));)t+=1;for(;n>t&&X(e.charCodeAt(n-1));)--n;for(;i<a&&X(r.charCodeAt(i));)i+=1;for(;a>i&&X(r.charCodeAt(a-1));)--a;if(n-t!==a-i)return!1;for(let a=0;t+a<n;a+=1)if(e.charCodeAt(t+a)!==r.charCodeAt(i+a))return!1;return!0}function Qe(e,t){let n=Math.min(e.length,t.length),r=0;for(;r<n&&e.charCodeAt(r)===t.charCodeAt(r);)r+=1;let i=0;for(;i<n-r&&e.charCodeAt(e.length-1-i)===t.charCodeAt(t.length-1-i);)i+=1;let a=-1,o=-1,s=0,c=0,l=-1;for(let t=0;;){let n=J(e,t),i=Ze(e,t,n);if(i>=0&&(s&1<<i&&(c|=1<<i),s|=1<<i),a<0&&n>=r&&(a=t,o=n,l=i),n>=e.length)break;t=n+1}let u=e.length-i;if(o<u)return;let d=J(t,a);if(d-(t.length-i)!==o-u)return;let f=Ze(t,a,d);if(l<0&&f<0)return $(e,a,o,t,a,d);if(l!==f||c&1<<l)return;let p=e.indexOf(`:`,a)+1,m=t.indexOf(`:`,a)+1;return $(e,p,o,t,m,d)||Q(e,p,o)&&Q(t,m,d)}function $e(e,t){if(e===t)return!0;if(e!==null&&t!==null){let n=Qe(e,t);if(n!==void 0)return n}let n=Y(e??``),r=Y(t??``);if(n.rest.length!==r.rest.length)return!1;for(let e=0;e<n.rest.length;e+=1)if(n.rest[e]!==r.rest[e])return!1;for(let e of q){let t=n.transforms[e],i=r.transforms[e];if(t!==i&&!(t!==void 0&&i!==void 0&&Q(t,0,t.length)&&Q(i,0,i.length)))return!1}return!0}export{A,ae as C,j as D,se as E,e as M,t as N,n as O,de as S,re as T,me as _,We as a,pe as b,Re as c,Ie as d,ke as f,he as g,ye as h,Ue as i,ne as j,ee as k,Le as l,F as m,$e as n,Ve as o,Te as p,He as r,Be as s,qe as t,ze as u,N as v,oe as w,M as x,fe as y};
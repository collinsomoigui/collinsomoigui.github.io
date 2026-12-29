/* Phone mockups: no scroll bar, and hold and drag with a mouse, as a finger would. Touch screens keep their own scrolling. */
{const calm=matchMedia("(prefers-reduced-motion:reduce)");
const wire=d=>{if(d.__drag)return;d.__drag=1;const w=d.defaultView,root=d.scrollingElement||d.documentElement;
const st=d.createElement("style");st.textContent=`*{scrollbar-width:none!important;-ms-overflow-style:none}*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}@media(hover:hover){html,body{cursor:grab}body{-webkit-user-select:none;user-select:none}input,textarea,select{-webkit-user-select:text;user-select:text}html.holding,html.holding *{cursor:grabbing!important}html.holding *{scroll-behavior:auto!important}html.holding{scroll-behavior:auto!important}}`;d.head.append(st);
let s=null,raf=0,mute=false;const now=()=>performance.now();
const find=(e,v)=>{for(;e&&e!==root&&e!==d.body&&e!==d.documentElement;e=e.parentElement){const c=w.getComputedStyle(e),o=v?c.overflowY:c.overflowX;if((o=="auto"||o=="scroll")&&(v?e.scrollHeight-e.clientHeight:e.scrollWidth-e.clientWidth)>1)return e}return(v?root.scrollHeight-root.clientHeight:root.scrollWidth-root.clientWidth)>1?root:null};
const end=()=>{d.documentElement.classList.remove("holding")};
d.addEventListener("pointerdown",e=>{mute=false;cancelAnimationFrame(raf);if(e.pointerType!="mouse"||e.button||e.target.closest("input,textarea,select,[draggable=true]"))return;s={t:e.target,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,v:0,el:null};d.documentElement.classList.add("holding")},true);
d.addEventListener("pointermove",e=>{if(!s||e.pointerId!=s.id)return;if(!(e.buttons&1)){s=null;end();return}
const dx=e.clientX-s.x,dy=e.clientY-s.y;
if(!s.on){if(Math.hypot(dx,dy)<6)return;s.up=Math.abs(dy)>=Math.abs(dx);s.el=find(s.t,s.up);s.on=true;mute=true;s.p=s.up?e.clientY:e.clientX;s.at=now();try{d.documentElement.setPointerCapture(s.id)}catch(_){}return}
if(!s.el)return;const p=s.up?e.clientY:e.clientX,m=s.p-p,t=now(),g=Math.max(t-s.at,1);if(!m)return;s.el[s.up?"scrollTop":"scrollLeft"]+=m;s.v=s.v*.6+m/g*.4;s.p=p;s.at=t},true);
const up=e=>{if(!s||e.pointerId!=s.id)return;const k=s;s=null;if(!k.on||!k.el||calm.matches||now()-k.at>90||Math.abs(k.v)<.05){end();return}
let v=k.v,t=now(),q=k.up?"scrollTop":"scrollLeft",pos=k.el[q];d.documentElement.classList.remove("holding");const old=k.el.style.scrollBehavior;k.el.style.scrollBehavior="auto";
const go=()=>{const n=now(),g=Math.min(n-t,40);t=n;pos+=v*g;k.el[q]=pos;v*=Math.pow(.996,g);if(Math.abs(v)>.02&&Math.abs(k.el[q]-pos)<2)raf=requestAnimationFrame(go);else k.el.style.scrollBehavior=old};raf=requestAnimationFrame(go)};
d.addEventListener("pointerup",up,true);d.addEventListener("pointercancel",up,true);
d.addEventListener("click",e=>{if(mute){mute=false;e.preventDefault();e.stopImmediatePropagation()}},true);
d.addEventListener("dragstart",e=>{if(!e.target.closest||!e.target.closest("[draggable=true]"))e.preventDefault()},true);
d.addEventListener("wheel",()=>cancelAnimationFrame(raf),{capture:true,passive:true})};
const look=()=>document.querySelectorAll(".sam iframe").forEach(f=>{try{const d=f.contentDocument;if(d&&d.readyState!="loading"&&d.head&&d.body&&d.URL!="about:blank")wire(d)}catch(_){}});
if(document.currentScript&&"self" in document.currentScript.dataset)wire(document);
look();setInterval(look,250)}

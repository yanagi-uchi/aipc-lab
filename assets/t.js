(function(){"use strict";
var C=window.AFD_CONFIG||{};var ep=C.endpoint;
function src(){try{var u=new URLSearchParams(location.search),q=u.get("src")||u.get("utm_source");if(q){sessionStorage.setItem("afd_src",q);return q}return sessionStorage.getItem("afd_src")||""}catch(e){return""}}
function send(d){if(!ep)return;d.page=location.pathname;d.src=src();d.ref=document.referrer?new URL(document.referrer).hostname:"";
var b=JSON.stringify(d);try{if(navigator.sendBeacon&&navigator.sendBeacon(ep,new Blob([b],{type:"text/plain"})))return}catch(e){}
try{fetch(ep,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain"}})}catch(e){}}
send({type:"view"});
document.addEventListener("click",function(ev){var j=ev.target.closest&&ev.target.closest("a.afd-jump");
if(j){try{if(typeof window.gtag==="function")window.gtag("event","buy_jump",{link_url:location.origin+location.pathname+j.getAttribute("href")})}catch(e){}return}
var a=ev.target.closest&&ev.target.closest("a[data-offer]");if(!a)return;
var o=a.getAttribute("data-offer"),k=a.getAttribute("data-kind");
var pe=a.closest("[data-place]"),pl=pe?pe.getAttribute("data-place"):"body",te=a.closest("[data-target]"),tg=te?te.getAttribute("data-target"):"";
var lu=a.href+(a.href.indexOf("#")<0?"#":"&")+"afd_place="+pl+(tg?"&afd_target="+tg:"");
try{if(typeof window.gtag==="function")window.gtag("event","offer_click",{offer_id:o,link_kind:k,link_url:lu,outbound:true,transport_type:"beacon"})}catch(e){}
send({type:"click",offer:o,kind:k})},true);
try{var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
document.querySelectorAll(".price[data-until]").forEach(function(el){if(t>el.getAttribute("data-until")){var m=el.getAttribute("data-hidden");
if(el.tagName==="TR"){var c=el.cells;for(var i=c.length-1;i>1;i--)el.deleteCell(i);c[1].colSpan=6;c[1].textContent=m}else{el.textContent=m}}})}catch(e){}
function g1(n,k,p){try{var key="afd_e:"+n+":"+location.pathname+":"+k;if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,"1");
if(typeof window.gtag==="function")window.gtag("event",n,p)}catch(e){}}
document.addEventListener("click",function(ev){if(!ev.isTrusted||!/\/a\//.test(location.pathname))return;
var a=ev.target.closest&&ev.target.closest("a[href]");if(!a||a.hasAttribute("data-offer"))return;
try{var u=new URL(a.href,location.href);if(u.origin!==location.origin)return;var m=u.pathname.match(/\/tools\/([a-z0-9-]+)\/?$/);
if(m)g1("tool_nav",m[1],{tool_id:m[1],transport_type:"beacon"})}catch(e){}},true);
var T=document.querySelector(".tool");if(T){var O=T.querySelector("[aria-live]")||T.querySelector("#out,#psim-out"),b0=null,tm=0,
tid=(location.pathname.match(/\/tools\/([a-z0-9-]+)\/?$/)||[])[1]||"embedded";
var f=function(ev){if(!ev.isTrusted||!O)return;if(b0===null)b0=O.textContent;clearTimeout(tm);tm=setTimeout(function(){
var now=O.textContent;if(now&&now!==b0)g1("calc_use",tid,{tool_id:tid});b0=null},700)};
["input","change","click"].forEach(function(t){T.addEventListener(t,f,true)})}
if("IntersectionObserver" in window){var tv={};var io=new IntersectionObserver(function(es){es.forEach(function(e){var a=e.target,o=a.getAttribute("data-offer");
if(e.intersectionRatio>=0.5&&document.visibilityState==="visible"){if(!tv[o])tv[o]=setTimeout(function(){var pe=a.closest("[data-place]");
g1("offer_view",o,{offer_id:o,place:pe?pe.getAttribute("data-place"):"body"})},1000)}else{clearTimeout(tv[o]);tv[o]=0}})},{threshold:[0,0.5,1]});
document.querySelectorAll('a[data-offer][data-kind="affiliate"]').forEach(function(a){io.observe(a)});
document.addEventListener("visibilitychange",function(){if(document.visibilityState!=="visible"){for(var k in tv){clearTimeout(tv[k]);tv[k]=0}}})}
})();

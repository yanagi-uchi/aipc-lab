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
})();

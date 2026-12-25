(function(){"use strict";
var C=window.AFD_CONFIG||{};var ep=C.endpoint;
function src(){try{var u=new URLSearchParams(location.search),q=u.get("src")||u.get("utm_source");if(q){sessionStorage.setItem("afd_src",q);return q}return sessionStorage.getItem("afd_src")||""}catch(e){return""}}
function send(d){if(!ep)return;d.page=location.pathname;d.src=src();d.ref=document.referrer?new URL(document.referrer).hostname:"";
var b=JSON.stringify(d);try{if(navigator.sendBeacon&&navigator.sendBeacon(ep,new Blob([b],{type:"text/plain"})))return}catch(e){}
try{fetch(ep,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain"}})}catch(e){}}
send({type:"view"});
document.addEventListener("click",function(ev){var j=ev.target.closest&&ev.target.closest("a.afd-jump");
if(j){try{if(typeof window.gtag==="function")window.gtag("event","buy_jump",{link_url:location.origin+location.pathname+j.getAttribute("href")})}catch(e){}return}
var a=ev.target.closest&&ev.target.closest("a[href]");if(!a)return;var w=a.closest("[data-offer]");if(!w)return;
var o=w.getAttribute("data-offer"),k=w.getAttribute("data-kind");
var pe=a.closest("[data-place]"),pl=pe?pe.getAttribute("data-place"):"body",te=a.closest("[data-target]"),tg=te?te.getAttribute("data-target"):"";
var dh="";try{dh=decodeURIComponent(decodeURIComponent(a.href))}catch(e){dh=a.href}
var rk=/rakuten/.test(dh)&&(/rakuten=y/.test(a.href)||/rakuten\.co\.jp/.test(dh));if(rk&&!tg)tg=/item\.rakuten\.co\.jp/.test(dh)?"product":/search\.rakuten\.co\.jp/.test(dh)?"search":"store";
var lu=a.protocol+"//"+a.hostname+"/#afd_place="+encodeURIComponent(pl)+(tg?"&afd_target="+encodeURIComponent(tg):"")+(rk?"&afd_m=rakuten":"");
try{if(typeof window.gtag==="function")window.gtag("event","offer_click",{offer_id:o,link_kind:k,link_url:lu,place:pl,target_id:tg,outbound:true,transport_type:"beacon"})}catch(e){}
send({type:"click",offer:o,kind:k})},true);
try{var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);
document.querySelectorAll(".price[data-until]").forEach(function(el){if(t>el.getAttribute("data-until")){var m=el.getAttribute("data-hidden");
if(el.tagName==="TR"){var c=el.cells;for(var i=c.length-1;i>1;i--)el.deleteCell(i);c[1].colSpan=6;c[1].textContent=m}else{el.textContent=m}}})}catch(e){}
function g1(n,k,p){try{var key="afd_e:"+n+":"+location.pathname+":"+k;if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,"1");
if(typeof window.gtag==="function")window.gtag("event",n,p)}catch(e){}}
document.addEventListener("click",function(ev){if(!ev.isTrusted||!/\/a\//.test(location.pathname))return;
var a=ev.target.closest&&ev.target.closest("a[href]");if(!a||a.closest("[data-offer]"))return;
try{var u=new URL(a.href,location.href);if(u.origin!==location.origin)return;var m=u.pathname.match(/\/tools\/([a-z0-9-]+)\/?$/);
if(m)g1("tool_nav",m[1],{tool_id:m[1],transport_type:"beacon"})}catch(e){}},true);
var T=document.querySelector(".tool");if(T){var O=T.querySelector("#out,#psim-out"),s0=null,tm=0,
tid=(location.pathname.match(/\/tools\/([a-z0-9-]+)\/?$/)||[])[1]||"embedded";
var st=function(){return[O.getAttribute("data-valid")==="1",O.textContent]};
var f=function(ev){if(!ev.isTrusted||!O)return;if(s0===null)s0=st();clearTimeout(tm);tm=setTimeout(function(){
var s=st();if(s[0]&&(!s0[0]||s[1]!==s0[1]))g1("calc_use",tid,{tool_id:tid});s0=null},700)};
["input","change","click"].forEach(function(t){T.addEventListener(t,f,true)})}
if("IntersectionObserver" in window){var els=[].slice.call(document.querySelectorAll('[data-offer][data-kind="affiliate"]')),tv=[];
var vis=function(a){var r=a.getBoundingClientRect(),w=window.innerWidth||document.documentElement.clientWidth,h=window.innerHeight||document.documentElement.clientHeight;
if(r.width<=0||r.height<=0)return false;var iw=Math.min(r.right,w)-Math.max(r.left,0),ih=Math.min(r.bottom,h)-Math.max(r.top,0);
if(iw<=0||ih<=0||iw*ih<0.5*r.width*r.height)return false;var t=document.elementFromPoint(Math.max(0,r.left)+iw/2,Math.max(0,r.top)+ih/2);
return !!t&&(t===a||a.contains(t))};
var disarm=function(i){clearTimeout(tv[i]);tv[i]=0};
var arm=function(i){if(tv[i])return;var a=els[i];tv[i]=setTimeout(function(){tv[i]=0;if(document.visibilityState!=="visible"||!vis(a))return;
var o=a.getAttribute("data-offer"),pe=a.closest("[data-place]");g1("offer_view",o,{offer_id:o,place:pe?pe.getAttribute("data-place"):"body"});
g1("offer_view_page","page",{})},1000)};
var io=new IntersectionObserver(function(es){es.forEach(function(e){var i=els.indexOf(e.target);if(i<0)return;
if(e.intersectionRatio>=0.5&&document.visibilityState==="visible")arm(i);else disarm(i)})},{threshold:[0,0.5,1]});
els.forEach(function(a){io.observe(a)});
document.addEventListener("visibilitychange",function(){els.forEach(function(a,i){if(document.visibilityState!=="visible")disarm(i);else if(vis(a))arm(i)})})}
})();

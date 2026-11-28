(function(){"use strict";
var C=window.AFD_CONFIG||{};var ep=C.endpoint;
function src(){try{var q=new URLSearchParams(location.search).get("src");if(q){sessionStorage.setItem("afd_src",q);return q}return sessionStorage.getItem("afd_src")||""}catch(e){return""}}
function send(d){if(!ep)return;d.page=location.pathname;d.src=src();d.ref=document.referrer?new URL(document.referrer).hostname:"";
var b=JSON.stringify(d);try{if(navigator.sendBeacon&&navigator.sendBeacon(ep,new Blob([b],{type:"text/plain"})))return}catch(e){}
try{fetch(ep,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain"}})}catch(e){}}
send({type:"view"});
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest("a[data-offer]");if(!a)return;
send({type:"click",offer:a.getAttribute("data-offer"),kind:a.getAttribute("data-kind")})},true);
})();

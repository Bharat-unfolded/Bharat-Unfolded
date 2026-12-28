/* Bharat Unfolded header mascot — lightweight SVG koala, no library, defer-loaded. */
(function(){
"use strict";
if(window.__buHeaderMascot)return;window.__buHeaderMascot=1;
var css=[
".bu-mascot{position:absolute;left:0;bottom:-6px;width:46px;height:46px;z-index:60;cursor:pointer;-webkit-tap-highlight-color:transparent;will-change:transform;filter:drop-shadow(0 3px 4px rgba(0,0,0,.25))}",
".bu-mascot svg{width:100%;height:100%;display:block;overflow:visible}",
".bu-mascot .bob{animation:buBob .55s ease-in-out infinite alternate;transform-origin:50% 90%}",
".bu-mascot .arm-r{animation:buWave 1.6s ease-in-out infinite;transform-origin:78% 58%}",
".bu-mascot .arm-l{animation:buSwing .55s ease-in-out infinite alternate;transform-origin:22% 58%}",
".bu-mascot .eyes{animation:buBlink 3.4s infinite;transform-origin:50% 42%}",
".bu-mascot .ear{animation:buEar 2.2s ease-in-out infinite alternate;transform-origin:50% 30%}",
".bu-mascot.jump .bob{animation:buJump .6s ease}",
".bu-mascot .heart{position:absolute;left:50%;top:-6px;font-size:15px;opacity:0;pointer-events:none;transform:translateX(-50%)}",
".bu-mascot.jump .heart{animation:buHeart .8s ease forwards}",
"@keyframes buBob{from{transform:translateY(0) rotate(-2deg)}to{transform:translateY(-3px) rotate(2deg)}}",
"@keyframes buWave{0%,100%{transform:rotate(0)}25%{transform:rotate(-38deg)}55%{transform:rotate(8deg)}75%{transform:rotate(-30deg)}}",
"@keyframes buSwing{from{transform:rotate(10deg)}to{transform:rotate(-12deg)}}",
"@keyframes buBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}",
"@keyframes buEar{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}",
"@keyframes buJump{0%{transform:translateY(0)}40%{transform:translateY(-16px) rotate(-6deg)}70%{transform:translateY(0) scaleY(.92)}100%{transform:translateY(0)}}",
"@keyframes buHeart{0%{opacity:0;transform:translate(-50%,4px) scale(.6)}35%{opacity:1}100%{opacity:0;transform:translate(-50%,-20px) scale(1.25)}}",
"@media (prefers-reduced-motion:reduce){.bu-mascot .bob,.bu-mascot .arm-r,.bu-mascot .arm-l,.bu-mascot .eyes,.bu-mascot .ear{animation:none}}"
].join("");
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var svg='<svg viewBox="0 0 100 100" aria-hidden="true"><g class="bob">'
+'<g class="ear"><circle cx="20" cy="30" r="15" fill="#9aa7b4"/><circle cx="20" cy="30" r="8.5" fill="#e8eef3"/></g>'
+'<g class="ear"><circle cx="80" cy="30" r="15" fill="#9aa7b4"/><circle cx="80" cy="30" r="8.5" fill="#e8eef3"/></g>'
+'<ellipse cx="50" cy="74" rx="24" ry="21" fill="#aeb9c4"/><ellipse cx="50" cy="78" rx="14" ry="13" fill="#eef3f7"/>'
+'<g class="arm-l"><ellipse cx="27" cy="70" rx="7" ry="13" fill="#9aa7b4" transform="rotate(18 27 70)"/></g>'
+'<g class="arm-r"><ellipse cx="75" cy="60" rx="7" ry="14" fill="#9aa7b4" transform="rotate(-32 75 60)"/></g>'
+'<ellipse cx="38" cy="94" rx="9" ry="5" fill="#8b98a5"/><ellipse cx="62" cy="94" rx="9" ry="5" fill="#8b98a5"/>'
+'<circle cx="50" cy="42" r="27" fill="#bcc7d1"/>'
+'<g class="eyes"><circle cx="40" cy="40" r="4.4" fill="#26303a"/><circle cx="60" cy="40" r="4.4" fill="#26303a"/>'
+'<circle cx="41.6" cy="38.4" r="1.5" fill="#fff"/><circle cx="61.6" cy="38.4" r="1.5" fill="#fff"/></g>'
+'<ellipse cx="50" cy="49" rx="6.5" ry="8.5" fill="#5b6a77"/>'
+'<path d="M43 61 Q50 66 57 61" stroke="#5b6a77" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
+'<circle cx="33" cy="53" r="4.6" fill="#f4a9b8" opacity=".75"/><circle cx="67" cy="53" r="4.6" fill="#f4a9b8" opacity=".75"/>'
+'<path d="M38 17 Q50 8 62 17 L58 22 Q50 16 42 22 Z" fill="#f59e0b"/>'
+'</g></svg><span class="heart">💛</span>';
function init(){
 var header=document.querySelector("header");if(!header)return;
 if(getComputedStyle(header).position==="static")header.style.position="relative";
 var m=document.createElement("div");m.className="bu-mascot";m.innerHTML=svg;
 m.title="Hi! Main Bharat ka mascot hoon 🐨";m.setAttribute("role","img");m.setAttribute("aria-label","Cute koala mascot");
 header.appendChild(m);
 var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var x=8,dir=1,last=performance.now(),pauseUntil=0;
 function maxX(){return Math.max(8,header.clientWidth-58);}
 function frame(now){
   var dt=Math.min(50,now-last);last=now;
   if(!reduced&&now>pauseUntil&&!document.hidden){
     x+=dir*dt*0.045;
     if(x>=maxX()){x=maxX();dir=-1;pauseUntil=now+1400;}
     if(x<=8){x=8;dir=1;pauseUntil=now+1400;}
   }
   m.style.transform="translateX("+x+"px) scaleX("+dir+")";
   requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
 m.addEventListener("click",function(){
   m.classList.remove("jump");void m.offsetWidth;m.classList.add("jump");
   pauseUntil=performance.now()+900;
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

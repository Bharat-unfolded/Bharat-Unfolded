/* Bharat Unfolded inline AI assistant — Cloudflare Workers AI, no redirect or login. */
(()=>{'use strict';if(document.getElementById('buAiOrb'))return;
const API='https://bharat-unfolded-ai.bharatunfolded.workers.dev/chat';
const orb=document.createElement('button');
orb.id='buAiOrb';orb.className='bu-ai-orb';orb.type='button';
orb.setAttribute('aria-label','Open Bharat Unfolded AI chat');
orb.setAttribute('aria-controls','buAiPanel');orb.setAttribute('aria-expanded','false');
orb.innerHTML='<span>AI ✦</span>';
const panel=document.createElement('section');
panel.id='buAiPanel';panel.className='bu-ai-panel bu-ai-chat-panel';panel.hidden=true;
panel.setAttribute('aria-label','Bharat Unfolded AI chat');
panel.innerHTML='<header><div><strong>✦ Bharat Unfolded AI</strong><small>यहीं सवाल पूछें · No login needed</small></div><button class="bu-ai-close" type="button" aria-label="Close AI chat">×</button></header><div class="bu-ai-content"><div class="bu-ai-chat" id="buAiChat" role="log" aria-live="polite" aria-label="AI conversation"><div class="bu-ai-message bu-ai-bot">नमस्ते! भारत की जगहों, मंदिरों, यात्रा या किसी विषय पर सवाल पूछिए। मैं यहीं जवाब दूँगा।</div></div><div class="bu-ai-suggestions"><button type="button" data-prompt="Rajasthan me ghumne ki best jagah kaun si hai?">Rajasthan</button><button type="button" data-prompt="Bihar ke popular tourist places batao">Bihar</button><button type="button" data-prompt="Kam budget me India trip kaise plan karen?">Budget trip</button></div><form id="buAiForm"><label for="buAiQuestion">Your question / आपका सवाल</label><textarea id="buAiQuestion" class="bu-ai-question" maxlength="1200" rows="2" placeholder="अपना सवाल लिखें..." required></textarea><button class="bu-ai-submit" type="submit">Send ✦</button><p class="bu-ai-status" id="buAiStatus" role="status" aria-live="polite"></p></form><p class="bu-ai-hint">AI जवाब में गलती हो सकती है; जरूरी यात्रा जानकारी आधिकारिक स्रोत से जाँचें।</p></div>';
document.body.append(orb,panel);
const field=panel.querySelector('#buAiQuestion'),status=panel.querySelector('#buAiStatus'),log=panel.querySelector('#buAiChat'),submit=panel.querySelector('.bu-ai-submit');
const history=[];let busy=false;

const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
const synth=window.speechSynthesis;
const controls=document.createElement('div');
controls.style.cssText='display:flex;gap:5px;align-items:center;margin-top:6px';
controls.innerHTML='<button type="button" id="buMic">🎙 बोलें</button><select aria-label="Voice language"><option value="hi-IN">हिंदी</option><option value="en-IN">EN</option></select><button type="button" id="buListen">🔊 सुनें</button>';
const [mic,lang,listen]=controls.children;
for(const item of controls.children)item.style.cssText='background:#edf7f1;color:#154b38;border:1px solid #afc7b8;border-radius:10px;font:600 13px system-ui;min-height:40px;padding:5px;cursor:pointer;width:auto;min-width:0';
submit.before(controls);
controls.append(submit);
submit.style.cssText='flex:1;width:auto;margin:0;padding:6px;min-height:40px;font-size:13px';
mic.hidden=lang.hidden=!Recognition;
listen.hidden=!synth||!window.SpeechSynthesisUtterance;
listen.disabled=true;
panel.querySelector('header small').textContent=Recognition?'बोलें · सवाल अपने आप भेजा जाएगा':'सवाल लिखें या कीबोर्ड का माइक इस्तेमाल करें';
let active=null, utterance=null, lastAnswer='', voiceRequest=false, generation=0;
function stopSpeech(){
 if(utterance){utterance=null;synth.cancel()}
 listen.textContent='🔊 सुनें';
}
function speak(){
 if(listen.hidden||!lastAnswer||panel.hidden)return;
 stopSpeech();
 const parts=lastAnswer.match(/.{1,155}(?:\s|$)|.{1,155}/gu)||[];
 const locale=/[\u0900-\u097f]/.test(lastAnswer)?'hi-IN':'en-IN';
 function next(){
  if(!parts.length){utterance=null;listen.textContent='🔊 सुनें';return}
  const u=utterance=new SpeechSynthesisUtterance(parts.shift());
  u.lang=locale;
  u.onend=()=>{if(utterance===u)next()};
  u.onerror=()=>{if(utterance===u){stopSpeech();status.textContent='आवाज़ नहीं चली। सुनें दबाकर फिर कोशिश करें।'}};
  listen.textContent='■ रोकें';
  try{synth.speak(u)}catch{u.onerror()}
 }
 next();
}
listen.onclick=()=>utterance?stopSpeech():speak();
function finishMic(note){
 const r=active;active=null;
 if(r)try{r.abort()}catch{}
 mic.textContent='🎙 बोलें';
 lang.disabled=field.readOnly=false;
 submit.disabled=busy;
 listen.disabled=!lastAnswer;
 status.textContent=note;
}
function quiet(){
 generation++;
 if(active)finishMic('');
 stopSpeech();
}
window.addEventListener('pagehide',quiet);
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
mic.onclick=()=>{
 if(active){finishMic('');return}
 if(busy)return;
 if(field.value.trim()){status.textContent='पहले लिखा सवाल भेजें या साफ़ करें।';return}
 stopSpeech();
 try{
  const r=active=new Recognition();
  r.lang=lang.value;r.continuous=false;r.interimResults=false;
  field.readOnly=lang.disabled=submit.disabled=listen.disabled=true;
  mic.textContent='■ रद्द';
  status.textContent='सुन रहा हूँ…';
  r.onerror=e=>{
   if(active!==r)return;
   finishMic(['not-allowed','service-not-allowed'].includes(e.error)?'माइक की अनुमति दें या सवाल लिखें।':'आवाज़ नहीं मिली। फिर बोलें या सवाल लिखें।');
  };
  r.onend=()=>{if(active===r)finishMic('फिर बोलें या सवाल लिखें।')};
  r.onresult=e=>{
   if(active!==r)return;
   const q=e.results[0][0].transcript.trim();
   finishMic('');
   if(!q||q.length>field.maxLength){status.textContent='छोटा सवाल फिर से बोलें।';return}
   field.value=q;voiceRequest=true;
   try{field.form.requestSubmit()}finally{voiceRequest=false}
  };
  r.start();
 }catch{finishMic('माइक उपलब्ध नहीं है। सवाल लिखें।')}
};

let layoutFrame=0;
function layoutChat(){
 if(panel.hidden)return;
 if(window.matchMedia('(min-width: 601px)').matches){
  panel.style.removeProperty('--bu-ai-visible-top');
  panel.style.removeProperty('--bu-ai-visible-height');
  panel.classList.remove('bu-ai-keyboard-open');
  return;
 }
 const vv=window.visualViewport;
 const visibleHeight=vv?vv.height:window.innerHeight;
 const offsetTop=vv?vv.offsetTop:0;
 const keyboardOpen=!!vv && (window.innerHeight-(vv.height+vv.offsetTop)>110);
 const margin=keyboardOpen?6:12;
 const top=Math.max(0,offsetTop+margin);
 const available=Math.max(160,visibleHeight-margin*2);
 panel.style.setProperty('--bu-ai-visible-top',top+'px');
 panel.style.setProperty('--bu-ai-visible-height',available+'px');
 panel.classList.toggle('bu-ai-keyboard-open',keyboardOpen);
}
function scheduleLayout(){
 if(layoutFrame)cancelAnimationFrame(layoutFrame);
 layoutFrame=requestAnimationFrame(()=>{layoutFrame=0;layoutChat()});
}
function toggle(open){
 panel.hidden=!open;
 orb.setAttribute('aria-expanded',String(open));
 if(open){scheduleLayout();}else{quiet();field.blur();orb.focus();}
}
if(window.visualViewport){
 window.visualViewport.addEventListener('resize',scheduleLayout);
 window.visualViewport.addEventListener('scroll',scheduleLayout);
}
window.addEventListener('resize',scheduleLayout);
window.addEventListener('orientationchange',scheduleLayout);
field.addEventListener('focus',scheduleLayout);
field.addEventListener('blur',scheduleLayout);
orb.addEventListener('click',()=>toggle(panel.hidden));
panel.querySelector('.bu-ai-close').addEventListener('click',()=>toggle(false));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden)toggle(false)});
function bubble(text,kind){const el=document.createElement('div');el.className='bu-ai-message bu-ai-'+kind;el.textContent=text;log.append(el);while(log.children.length>22)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;return el}
panel.querySelectorAll('[data-prompt]').forEach(button=>button.addEventListener('click',()=>{if(active)finishMic("");field.value=button.dataset.prompt;field.focus();scheduleLayout()}));
field.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();panel.querySelector('form').requestSubmit()}});
panel.querySelector('form').addEventListener('submit',async event=>{
 event.preventDefault();const message=field.value.trim();if(!message||busy||active)return;
 const voice=voiceRequest,turn=generation;
 stopSpeech();
 busy=true;submit.disabled=true;mic.disabled=true;submit.textContent='…';status.textContent='AI जवाब लिख रहा है…';
 bubble(message,'user');field.value='';
 const previous=history.slice(-4);const pending=bubble('जवाब तैयार हो रहा है…','bot');pending.classList.add('bu-ai-pending');
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),45000);
 try{
  const response=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message,history:previous,voice}),signal:controller.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
  const body=await response.json().catch(()=>({}));
  if(!response.ok||typeof body.answer!=='string')throw new Error(body.error||'AI unavailable right now.');
  pending.textContent=body.answer;pending.classList.remove('bu-ai-pending');
  history.push({role:'user',content:message},{role:'assistant',content:body.answer.slice(0,1000)});
  if(history.length>12)history.splice(0,history.length-12);
  status.textContent='';lastAnswer=body.answer;listen.disabled=false;
  if(voice&&turn===generation)speak();
  log.scrollTop=log.scrollHeight;
 }catch(error){
  pending.textContent=error.name==='AbortError'?'जवाब आने में देर हो रही है। कृपया फिर से कोशिश करें।':(error.message==='Failed to fetch'?'AI से संपर्क नहीं हो पाया। कुछ देर बाद फिर कोशिश करें।':error.message);
  pending.classList.remove('bu-ai-pending');pending.classList.add('bu-ai-error');status.textContent='आप दूसरा सवाल भी पूछ सकते हैं।';
 }finally{clearTimeout(timer);busy=false;mic.disabled=false;submit.disabled=false;submit.textContent='Send ✦';scheduleLayout()}
});
})();
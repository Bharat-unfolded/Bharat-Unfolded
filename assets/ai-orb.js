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
let active=null, utterance=null, lastAnswer='', voiceRequest=false, generation=0, callMode=false, nextTimer=0, speechTimer=0, requestController=null, sessionContext=null;
const callButton=document.createElement('button');callButton.type='button';callButton.textContent='🎧 Voice call / वॉइस कॉल';callButton.style.cssText='display:block;width:100%;margin:8px 0 4px;padding:11px;border:0;border-radius:12px;background:#14583e;color:white;font:700 15px system-ui;cursor:pointer';
const callHint=document.createElement('small');callHint.textContent='कॉल में आवाज़ AI को भेजी जाएगी। जवाब सिर्फ सुनाई देगा; AI बोलते समय माइक बंद रहेगा।';controls.before(callButton,callHint);
function setCallView(on){
 for(const el of [log,field,submit,panel.querySelector('.bu-ai-suggestions'),panel.querySelector('label[for="buAiQuestion"]')]){
  el.hidden=on;el.style.display=on?'none':'';
 }
 listen.style.display=on?'none':'';
 hint.textContent=on?'Voice call · आवाज़ में बातचीत':(Recognition?'बोलें, फिर सवाल जाँचकर Send दबाएँ':canRecord?'रिकॉर्ड करें और सवाल जाँचें':'कीबोर्ड से बोलें या लिखें');
}
function endCall(note=''){
 const wasCall=callMode;callMode=false;generation++;clearTimeout(nextTimer);
 if(wasCall&&requestController)requestController.abort();
 callButton.textContent='🎧 Voice call / वॉइस कॉल';callButton.style.background='#14583e';
 if(active)finishMic('');stopSpeech();
 if(sessionContext&&sessionContext.state!=='closed')sessionContext.close().catch(()=>{});
 sessionContext=null;setCallView(false);
 if(wasCall){field.value='';voiceRequest=false;draft=''}
 if(note)status.textContent=note;
}
function nextListen(){
 if(!callMode)return;
 clearTimeout(nextTimer);const turn=generation;
 nextTimer=setTimeout(()=>{
  if(!callMode||turn!==generation||panel.hidden||document.hidden)return;
  if(busy||active||utterance){nextListen();return}
  draft='';field.value='';
  if(canRecord)record();else if(Recognition)startNative();else endCall('माइक उपलब्ध नहीं है।');
 },850);
}
function autoSend(){
 if(callMode&&field.value.trim()){voiceRequest=true;panel.querySelector('form').requestSubmit();}
 else if(callMode)endCall('आवाज़ नहीं मिली। Voice call दबाकर फिर शुरू करें।');
}
function stopSpeech(){
 clearTimeout(speechTimer);
 if(utterance){utterance=null;try{synth.cancel()}catch{}}
 listen.textContent='🔊 सुनें';
}
function speak(answer=lastAnswer,greeting=false){
 if(listen.hidden||!answer||panel.hidden)return;
 if(active)finishMic('');
 stopSpeech();clearTimeout(nextTimer);
 const clean=String(answer).replace(/https?:\/\/[^\s]+/g,'').replace(/[*#_]/g,'').trim();
 const parts=clean.match(/.{1,140}(?:\s|$)|.{1,140}/gu)||[];
 if(!parts.length){if(callMode)endCall('बोलने के लिए जवाब नहीं मिला।');return}
 const locale=/[\u0900-\u097f]/.test(clean)?'hi-IN':lang.value;
 const chosen=synth.getVoices().find(v=>v.lang.toLowerCase()===locale.toLowerCase())||synth.getVoices().find(v=>v.lang.toLowerCase().startsWith(locale.slice(0,2)));
 const turn=generation;
 function fail(){
  stopSpeech();
  if(callMode)endCall('आवाज़ नहीं चली। Voice call फिर शुरू करें और फोन का मीडिया वॉल्यूम जाँचें।');
  else status.textContent='आवाज़ नहीं चली। सुनें दबाकर फिर कोशिश करें।';
 }
 function next(){
  if(turn!==generation||panel.hidden)return;
  if(!parts.length){utterance=null;listen.textContent='🔊 सुनें';status.textContent=callMode?'माइक फिर खुल रहा है…':'';if(callMode)nextListen();return}
  const u=utterance=new SpeechSynthesisUtterance(parts.shift());
  u.lang=locale;if(chosen)u.voice=chosen;u.rate=1;
  u.onend=()=>{if(utterance===u){clearTimeout(speechTimer);next()}};
  u.onerror=()=>{if(utterance===u)fail()};
  listen.textContent='■ रोकें';status.textContent=greeting?'Voice call शुरू हो रही है…':'AI बोल रहा है…';
  speechTimer=setTimeout(()=>{if(utterance===u)fail()},45000);
  try{synth.resume();synth.speak(u)}catch{fail()}
 }
 next();
}
listen.onclick=()=>utterance?(callMode?endCall('Voice call बंद हो गई।'):stopSpeech()):speak();
const AudioCtx=window.AudioContext||window.webkitAudioContext;
const canRecord=!!(AudioCtx&&navigator.mediaDevices?.getUserMedia);
const alternate=document.createElement('button');
alternate.type='button';
alternate.style.cssText='border:0;background:transparent;color:#14583e;text-decoration:underline;padding:4px;font:600 13px system-ui;cursor:pointer';
alternate.textContent='माइक नहीं चला? रिकॉर्ड करें';
alternate.hidden=!canRecord||!Recognition;
controls.after(alternate);
mic.hidden=lang.hidden=!Recognition&&!canRecord;
callButton.hidden=callHint.hidden=(!Recognition&&!canRecord)||listen.hidden;
callButton.onclick=()=>{
 if(callMode){endCall('Voice call बंद हो गई।');return}
 if(busy)return;
 if(active)finishMic('');
 if(field.value.trim()){status.textContent='पहले लिखा सवाल Send करें या खाली करें, फिर Voice call शुरू करें।';return}
 stopSpeech();generation++;callMode=true;setCallView(true);
 callButton.textContent='■ End voice call';callButton.style.background='#a52d35';draft='';field.value='';
 if(canRecord){try{sessionContext=new AudioCtx();sessionContext.resume().catch(()=>{})}catch{}}
 speak(lang.value==='hi-IN'?'नमस्ते, बोलिए।':'Hello, go ahead.',true);
};
const hint=panel.querySelector('header small');
hint.textContent=Recognition?'बोलें, फिर सवाल जाँचकर Send दबाएँ':canRecord?'रिकॉर्ड करें और सवाल जाँचें':'कीबोर्ड से बोलें या लिखें';
if(!Recognition)mic.textContent='🎙 रिकॉर्ड';
let timeout, draft='';
function lockMic(label,note){
 field.readOnly=lang.disabled=submit.disabled=listen.disabled=true;
 alternate.hidden=true;
 mic.textContent=label;
 mic.style.background='#ffe3da';
 status.textContent=note;
}
function finishMic(note){
 const r=active;active=null;clearTimeout(timeout);
 if(r)try{r.abort()}catch{}
 mic.textContent=Recognition?'🎙 बोलें':'🎙 रिकॉर्ड';
 mic.style.background='#edf7f1';
 lang.disabled=field.readOnly=false;
 submit.disabled=busy;
 listen.disabled=!lastAnswer;
 alternate.hidden=!Recognition||!canRecord;
 status.textContent=note;
}
function quiet(){
 endCall();
}
window.addEventListener('pagehide',quiet);
document.addEventListener('visibilitychange',()=>{if(document.hidden)quiet()});
function insertSpeech(text){
 const q=[draft,text.trim()].filter(Boolean).join(' ');
 field.value=q.slice(0,field.maxLength);
 field.scrollTop=field.scrollHeight;
 voiceRequest=!!text.trim()||!!draft&&voiceRequest;
}
field.addEventListener('input',()=>{if(!field.value.trim())voiceRequest=false});
const check='सवाल जाँचें और Send दबाएँ।';
const denied='Safari में इस साइट को माइक्रोफ़ोन की अनुमति दें या कीबोर्ड का माइक इस्तेमाल करें।';
function startNative(){
 let r;
 try{
  r=active=new Recognition();
  r.lang=lang.value;r.continuous=false;r.interimResults=true;
  lockMic('■ रोकें','माइक खुल रहा है… अनुमति माँगे तो Allow दबाएँ।');
  const end=()=>{if(active!==r)return;const got=field.value!==draft;finishMic(got?check:'शब्द नहीं मिले। कीबोर्ड का माइक आज़माएँ।');if(callMode){if(got)autoSend();else endCall('शब्द नहीं मिले। Voice call फिर शुरू करें।')}};
  timeout=setTimeout(end,12000);
  r.onstart=()=>{
   if(active!==r)return;
   status.textContent='अब बोलें…';
   clearTimeout(timeout);timeout=setTimeout(end,20000);
  };
  r.onerror=e=>{
   if(active!==r)return;
   const errors={'not-allowed':denied,'service-not-allowed':'स्पीच पहचान की अनुमति नहीं मिली। रिकॉर्ड करें या कीबोर्ड का माइक आज़माएँ।',network:'आवाज़ पहचानने का नेटवर्क उपलब्ध नहीं है।','audio-capture':'माइक नहीं मिला। दूसरी कॉल या रिकॉर्डिंग बंद करें।','language-not-supported':'इस भाषा की पहचान उपलब्ध नहीं है।'};
   const note=errors[e.error]||'आवाज़ नहीं मिली। फिर कोशिश करें।';finishMic(note);if(callMode)endCall(note);
  };
  r.onend=end;
  r.onresult=e=>{
   if(active!==r)return;
   const results=Array.from(e.results);
   insertSpeech(results.map(row=>row[0]?.transcript||'').join(' '));
   status.textContent='सुन रहा हूँ… पूरा होने पर रोकें दबाएँ।';
   if(results.length&&results.every(row=>row.isFinal))end();
  };
  r.start();
 }catch{finishMic('माइक शुरू नहीं हुआ। कीबोर्ड का माइक आज़माएँ।');if(callMode)endCall('माइक शुरू नहीं हुआ। माइक्रोफ़ोन अनुमति जाँचें।')}
}
// Record locally until the visitor explicitly chooses to transcribe the clip.
async function record(){
 if(active||busy)return;
 stopSpeech();draft=field.value.trim();
 let ctx,stream,processor,source,tick,silent;
 const samples=new Int16Array(320000);
 let count=0,peak=0,lastVoice=0,voicedSamples=0;
 function release(){
  clearInterval(tick);
  stream?.getTracks().forEach(t=>t.stop());
  if(processor){processor.onaudioprocess=null;processor.disconnect()}
  source?.disconnect();silent?.disconnect();
  if(ctx&&ctx!==sessionContext&&ctx.state!=='closed')ctx.close().catch(()=>{});
 }
 const session=active={abort:release};
 lockMic('रद्द','माइक के लिए Allow दबाएँ। रिकॉर्डिंग 20 सेकंड तक होगी।');
 timeout=setTimeout(()=>{if(active===session){finishMic(denied);if(callMode)endCall(denied)}},25000);
 try{
  ctx=callMode&&sessionContext?sessionContext:new AudioCtx();
  const ready=ctx.resume().catch(()=>{});
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
  if(active!==session){release();return}
  await ready;
  if(active!==session){release();return}
  if(ctx.state!=='running')throw new Error('Audio unavailable');
  source=ctx.createMediaStreamSource(stream);
  processor=ctx.createScriptProcessor(4096,1,1);
  const step=ctx.sampleRate/16000;
  let offset=0;
  processor.onaudioprocess=e=>{
   if(active!==session)return;
   const input=e.inputBuffer.getChannelData(0);
   if(callMode){let energy=0;for(const v of input)energy+=v*v;if(Math.sqrt(energy/input.length)>0.012){lastVoice=count;voicedSamples+=Math.round(input.length/step)}}
   while(offset<input.length&&count<samples.length){
    const v=Math.min(1,Math.max(-1,input[Math.floor(offset)]));
    samples[count++]=Math.round(v*32767);
    peak=Math.max(peak,Math.abs(v));offset+=step;
   }
   offset-=input.length;
   if(count>=samples.length||(callMode&&((voicedSamples>4000&&count-lastVoice>20000)||(voicedSamples<=4000&&count>128000))))session.stop();
  };
  session.stop=()=>{
   if(active!==session)return;
   finishMic('');
   if(count<4000||peak<0.003){status.textContent='आवाज़ नहीं मिली। माइक के पास बोलकर फिर कोशिश करें।';if(callMode)endCall(status.textContent);return}
   if(callMode&&voicedSamples<=4000){endCall('आवाज़ नहीं मिली। Voice call दबाकर फिर शुरू करें।');return}
   offerClip(samples.slice(0,count));
  };
  silent=ctx.createGain();silent.gain.value=0;source.connect(processor);processor.connect(silent);silent.connect(ctx.destination);
  mic.textContent='■ रोकें';
  clearTimeout(timeout);timeout=setTimeout(session.stop,20000);
  const display=()=>{status.textContent=callMode?'● सुन रहा हूँ…':'● रिकॉर्डिंग '+Math.floor(count/16000)+' / 20 सेकंड · बोलकर रोकें दबाएँ।'};
  display();tick=setInterval(display,500);
 }catch(e){if(active===session){const note=e.name==='NotAllowedError'?denied:'रिकॉर्डिंग शुरू नहीं हुई। कीबोर्ड का माइक इस्तेमाल करें।';finishMic(note);if(callMode)endCall(note)}}
}
function offerClip(samples){
 const controller=new AbortController();
 const session=active={abort:()=>{controller.abort();alternate.textContent='माइक नहीं चला? रिकॉर्ड करें';alternate.onclick=record}};
 lockMic('रद्द','आवाज़ को टेक्स्ट में बदलने के लिए Cloudflare AI को भेजें?');
 timeout=setTimeout(()=>{if(active===session){finishMic('रिकॉर्डिंग हटा दी गई।');if(callMode)endCall('रिकॉर्डिंग हटा दी गई।')}},60000);
 alternate.textContent='हाँ, ऑडियो भेजें';
 alternate.hidden=false;
 alternate.onclick=async()=>{
  if(active!==session)return;
  clearTimeout(timeout);alternate.hidden=true;
  status.textContent='आवाज़ को टेक्स्ट में बदल रहा हूँ…';
  timeout=setTimeout(()=>controller.abort(),30000);
  try{
   const bytes=new Uint8Array(samples.buffer);
   let raw='';
   for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
   const res=await fetch(API.replace('/chat','/speech'),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({pcm:btoa(raw),lang:lang.value.slice(0,2)}),signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   const body=await res.json();
   if(active!==session)return;
   if(!res.ok||!body.text){const note=res.status===429?'एक मिनट बाद फिर कोशिश करें।':'शब्द नहीं मिले। दोबारा बोलें या लिखें।';finishMic(note);if(callMode)endCall(note);return}
   insertSpeech(body.text);finishMic(check);if(callMode)autoSend();
  }catch{if(active===session){const note='कनेक्शन नहीं मिला। कीबोर्ड का माइक आज़माएँ।';finishMic(note);if(callMode)endCall(note)}}
 };
 if(callMode)alternate.onclick();
}
alternate.onclick=record;
mic.onclick=()=>{
 if(callMode){endCall('Voice call बंद हो गई।');return}
 if(active){
  if(active.stop){active.stop();return}
  finishMic(field.value.trim()!==draft?check:'');
  return;
 }
 if(busy)return;
 if(!Recognition)return record();
 stopSpeech();draft=field.value.trim();startNative();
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
panel.querySelectorAll('[data-prompt]').forEach(button=>button.addEventListener('click',()=>{if(callMode)endCall();if(active)finishMic("");voiceRequest=false;field.value=button.dataset.prompt;field.focus();scheduleLayout()}));
field.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();panel.querySelector('form').requestSubmit()}});
panel.querySelector('form').addEventListener('submit',async event=>{
 event.preventDefault();const message=field.value.trim();if(!message||busy||active)return;
 const wasCall=callMode,voice=voiceRequest||wasCall,turn=generation;voiceRequest=false;alternate.disabled=true;
 stopSpeech();
 busy=true;submit.disabled=true;mic.disabled=true;submit.textContent='…';status.textContent='AI जवाब तैयार कर रहा है…';
 if(!voice)bubble(message,'user');field.value='';
 const previous=history.slice(-4);const pending=voice?null:bubble('जवाब तैयार हो रहा है…','bot');pending?.classList.add('bu-ai-pending');
 const controller=requestController=new AbortController();const timer=setTimeout(()=>controller.abort(),45000);
 try{
  const response=await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({message,history:previous,voice}),signal:controller.signal,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
  const body=await response.json().catch(()=>({}));
  if(!response.ok||typeof body.answer!=='string')throw new Error(body.error||'AI unavailable right now.');
  if(voice&&turn!==generation)return;
  if(pending){pending.textContent=body.answer;pending.classList.remove('bu-ai-pending')}
  history.push({role:'user',content:message},{role:'assistant',content:body.answer.slice(0,1000)});
  if(history.length>12)history.splice(0,history.length-12);
  status.textContent='';lastAnswer=body.answer;listen.disabled=false;
  if(voice&&turn===generation)speak();
  log.scrollTop=log.scrollHeight;
 }catch(error){
  if(wasCall&&turn!==generation)return;
  const note=error.name==='AbortError'?'जवाब आने में देर हो रही है। कृपया फिर से कोशिश करें।':(error.message==='Failed to fetch'?'AI से संपर्क नहीं हो पाया। कुछ देर बाद फिर कोशिश करें।':error.message);
  if(pending){pending.textContent=note;pending.classList.remove('bu-ai-pending');pending.classList.add('bu-ai-error')}status.textContent=note;if(callMode)endCall('AI से जवाब नहीं मिला। Voice call फिर शुरू करें या लिखकर पूछें।');
 }finally{clearTimeout(timer);if(requestController===controller)requestController=null;busy=false;alternate.disabled=false;mic.disabled=false;submit.disabled=false;submit.textContent='Send ✦';scheduleLayout()}
});
})();
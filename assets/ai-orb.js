/* Bharat Unfolded AI assistant — redesigned, works fully on the website (no login, no server needed). */
(() => {
'use strict';
if (document.getElementById('buAiOrb')) return;
const base = document.currentScript ? new URL('.', document.currentScript.src).href.replace(/assets\/$/, '') : '/';
const orb = document.createElement('button');
orb.id = 'buAiOrb'; orb.className = 'bu-ai-orb'; orb.type = 'button';
orb.setAttribute('aria-label', 'Bharat Unfolded AI se sawal poochho');
orb.setAttribute('aria-controls', 'buAiPanel'); orb.setAttribute('aria-expanded', 'false');
orb.innerHTML = '<span class="bu-ai-orb-core"><span class="bu-ai-mini-mic" aria-hidden="true"></span><span>AI</span></span><span class="bu-ai-orb-dot"></span>';
const panel = document.createElement('section');
panel.id = 'buAiPanel'; panel.className = 'bu-ai-panel'; panel.hidden = true;
panel.setAttribute('aria-label', 'Bharat Unfolded AI chat');
panel.innerHTML = `
<header>
  <img src="${base}assets/bharat-logo-v8.svg" alt="">
  <div><strong>Bharat Unfolded AI</strong><small>YOUR INDIA TRAVEL GUIDE</small></div>
  <button class="bu-ai-close" type="button" aria-label="Band karo">×</button>
</header>
<div class="bu-ai-voice">
  <div class="bu-ai-voice-top"><span class="bu-ai-voice-label"><i></i> Voice assistant</span><select id="buAiLanguage" aria-label="Voice language"><option value="hi-IN">हिन्दी / Hinglish</option><option value="en-IN">English</option></select></div>
  <div class="bu-ai-voice-stage">
    <div class="bu-ai-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <button type="button" id="buAiMic" aria-label="Bol kar poochho" aria-pressed="false"><span class="bu-ai-mic-symbol" aria-hidden="true"></span></button>
    <div class="bu-ai-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  </div>
  <strong id="buAiVoiceStatus" role="status">Tap to speak</strong>
  <span id="buAiVoiceDetail">Ask about any place in India</span>
  <button type="button" id="buAiSpeak" aria-label="Jawab suno">🔊 Listen to answer</button>
</div>
<div class="bu-ai-chat" id="buAiChat" role="log" aria-live="polite"></div>
<div class="bu-ai-chips">
  <button type="button" data-q="Bihar ke best tourist places batao">🛕 Bihar places</button>
  <button type="button" data-q="Rajasthan me ghumne ki best jagah">🏰 Rajasthan</button>
  <button type="button" data-q="Future places kya hai">🚀 Future Places</button>
  <button type="button" data-q="Aaj ki latest news">📰 Latest News</button>
  <button type="button" data-q="Mere gaon ka page free me kaise banega">📲 Free Page</button>
  <button type="button" data-q="Kam budget me trip plan karo">💰 Budget Trip</button>
</div>
<form id="buAiForm">
  <input id="buAiQuestion" maxlength="300" placeholder="Or type your question…" autocomplete="off" required>
  <button class="bu-ai-send" type="submit" aria-label="Bhejo">➤</button>
</form>
<p class="bu-ai-hint">Jawab website ki jaankari se banta hai · Yatra se pehle official jaankari zaroor jaanchein</p>`;
document.body.append(orb, panel);
const chat = panel.querySelector('#buAiChat');
const form = panel.querySelector('#buAiForm');
const input = panel.querySelector('#buAiQuestion');
let indexData = null;
fetch(base + 'assets/destination-index.json').then(r => r.json()).then(d => { indexData = d; }).catch(() => {});
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function addMsg(html, who){
  const d = document.createElement('div');
  d.className = 'bu-ai-msg ' + who; d.innerHTML = html;
  chat.appendChild(d); chat.scrollTop = chat.scrollHeight; return d;
}
function link(href, text){ return `<a href="${base}${href}">${esc(text)}</a>`; }
function placeLinks(list){
  return '<span class="bu-ai-links">' + list.map(p => link(p.h, '📍 ' + p.n + (p.s ? ' · ' + p.s : ''))).join('') + '</span>';
}
const STOP = new Set(['ke','ki','ka','me','mein','hai','hain','batao','best','places','place','jagah','ghumne','tourist','kya','kab','kaise','aur','the','and','for','india','bharat']);
function answer(raw){
  const q = ' ' + raw.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,' ') + ' ';
  const has = (...ws) => ws.some(w => q.includes(w));
  if (has('namaste','hello','hii','hey','नमस्ते')) return 'Namaste! 🙏 Main Bharat Unfolded AI hoon. Kisi state, mandir, sheher ya yatra ke baare mein poochho — jaise <b>“Bihar ke best places”</b> ya <b>“Varanasi”</b>.';
  if (has('free','muft','मुफ्त','gaon ka page','apna page','whatsapp')) return 'Apne gaon/shahar ke mandir ya paryatan sthal ka page <b>bilkul FREE</b> banega! 📲 WhatsApp par jaankari bhejo: <b>+91 94604 11301</b>. Aapka naam bhi website par publish hoga.';
  if (has('future','virat ramayan','ban raha','banne wala')) return 'India ke bade banne wale sthan — <b>Virat Ramayan Mandir (Bihar)</b>, Bullet Train, Zojila Tunnel, Jewar Airport aur bhi — sab yahan hain: ' + placeLinks([{n:'Future Places of India',h:'future-places.html'}]);
  if (has('news','khabar','samachar','latest')) return 'Bihar aur India ki taaza khabrein yahan padho: ' + placeLinks([{n:'Latest News & Updates',h:'news-stories.html'}]);
  if (has('budget','sasta','kam paise','trip plan','yatra plan')) return 'Kam budget trip ke liye: <b>1)</b> Train sleeper/3AC pehle book karo, <b>2)</b> Dharmshala/budget hotel lo, <b>3)</b> Local khana khao, <b>4)</b> Ek sheher mein 2-3 din rakho. Ye tools bhi try karo: ' + placeLinks([{n:'Trip Budget Planner',h:'trip-budget.html'},{n:'Trip Planner & Tools',h:'travel-tools.html'}]);
  if (has('thank','dhanyavaad','shukriya','धन्यवाद')) return 'Dhanyavaad! 😊 Aur kuch poochna hai to bas likh do.';
  if (indexData){
    const words = q.trim().split(/\s+/).filter(w => w.length > 2 && !STOP.has(w));
    const region = indexData.regions.find(r => q.includes(r.n.toLowerCase()));
    if (region){
      const places = indexData.places.filter(p => p.s === region.n).slice(0, 6);
      return `<b>${esc(region.n)}</b> ke kuch mashhoor sthan:${placeLinks(places)}Poori guide: ${link(region.h, region.n + ' Travel Guide ↗')}`;
    }
    const scored = indexData.places.map(p => {
      const name = p.n.toLowerCase(); let score = 0;
      words.forEach(w => { if (name.includes(w)) score += w.length; if ((p.c||'').toLowerCase().includes(w)) score += 3; });
      return {p, score};
    }).filter(x => x.score > 3).sort((a,b) => b.score - a.score).slice(0, 6).map(x => x.p);
    if (scored.length) return 'Ye sthan mile:' + placeLinks(scored) + 'Kisi par click karke poori jaankari dekho.';
  }
  return 'Samajh nahi aaya, lekin main madad kar sakta hoon! 😊 Kisi <b>state</b> ka naam likho (Bihar, Rajasthan, Kerala…), kisi <b>jagah</b> ka naam (Varanasi, Taj Mahal…), ya upar wale button dabao. Saari jagah yahan bhi hain: ' + placeLinks([{n:'All Destinations',h:'destinations.html'}]);
}
let lastAnswer = '';
let ask = function(text){
  addMsg(esc(text), 'user');
  const typing = addMsg('<span class="bu-ai-typing"><i></i><i></i><i></i></span>', 'bot');
  setTimeout(() => { typing.innerHTML = answer(text); lastAnswer = typing.textContent; chat.scrollTop = chat.scrollHeight; }, 650);
}
let greeted = false;
function toggle(open){
  panel.hidden = !open;
  orb.setAttribute('aria-expanded', String(open));
  orb.classList.toggle('open', open);
  if (open && !greeted){ greeted = true; addMsg('Namaste! 🙏 Main <b>Bharat Unfolded AI</b> hoon. Bharat ki kisi bhi jagah, mandir, state ya yatra ke baare mein poochho.', 'bot'); }
  if (!open) { stopVoice(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
}
orb.addEventListener('click', () => toggle(panel.hidden));
panel.querySelector('.bu-ai-close').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
form.addEventListener('submit', e => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; ask(v); });
panel.querySelectorAll('.bu-ai-chips button').forEach(b => b.addEventListener('click', () => ask(b.dataset.q)));
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
const mic = panel.querySelector('#buAiMic');
const voice = panel.querySelector('.bu-ai-voice');
const status = panel.querySelector('#buAiVoiceStatus');
const detail = panel.querySelector('#buAiVoiceDetail');
const language = panel.querySelector('#buAiLanguage');
const speakBtn = panel.querySelector('#buAiSpeak');
let recognition = null;
let speechActive = false;
function voiceState(mode, title, subtitle){
  voice.dataset.state = mode;
  status.textContent = title;
  detail.textContent = subtitle;
  mic.setAttribute('aria-pressed', String(mode === 'listening'));
}
function idle(){ voiceState('idle', 'Tap to speak', 'Ask about any place in India'); }
function stopVoice(){
  if (recognition){ const r = recognition; recognition = null; try { r.abort(); } catch(e){} }
  idle();
}
speakBtn.addEventListener('click', () => {
  if (!('speechSynthesis' in window)){ voiceState('error','Audio unavailable','You can still read answers below.'); return; }
  if (speechActive){ speechSynthesis.cancel(); speechActive = false; speakBtn.textContent = '🔊 Listen to answer'; idle(); return; }
  stopVoice();
  speechSynthesis.cancel();
  const text = lastAnswer || 'Namaste! Main Bharat Unfolded AI hoon. Sawal poochho, main jawab dunga.';
  const u = new SpeechSynthesisUtterance(text);
  u.lang = /[\u0900-\u097f]/u.test(text) ? 'hi-IN' : language.value; u.rate = 0.95;
  const voices = speechSynthesis.getVoices();
  const v = voices.find(v => v.lang.toLowerCase() === u.lang.toLowerCase()) || voices.find(v => v.lang.startsWith(u.lang.slice(0,2)));
  if (v) u.voice = v;
  const finish = () => { speechActive = false; speakBtn.textContent = '🔊 Listen to answer'; if (!recognition) idle(); };
  u.onstart = () => { speechActive = true; speakBtn.textContent = '■ Stop audio'; voiceState('speaking','Speaking…','Listen to your answer'); };
  u.onend = finish; u.onerror = finish;
  speechActive = true; speakBtn.textContent = '■ Stop audio';
  try { speechSynthesis.speak(u); } catch(e){ finish(); voiceState('error','Audio unavailable','Please read the answer below.'); }
});
mic.addEventListener('click', () => {
  if (recognition){ const r = recognition; try { r.stop(); } catch(e){ stopVoice(); } return; }
  if (speechActive && 'speechSynthesis' in window){ speechSynthesis.cancel(); speechActive = false; speakBtn.textContent = '🔊 Listen to answer'; }
  if (!Rec){ voiceState('error','Voice not supported','Type your question below or use your keyboard mic.'); return; }
  try {
    const r = new Rec(); recognition = r;
    r.lang = language.value; r.interimResults = true; r.continuous = false;
    let submitted = false;
    let failed = false;
    voiceState('listening','Listening…','Speak naturally · tap again to stop');
    r.onresult = e => {
      if (recognition !== r) return;
      let finalText = '', preview = '';
      for (let i = e.resultIndex; i < e.results.length; i++){
        const transcript = e.results[i][0].transcript;
        if(e.results[i].isFinal) finalText += transcript; else preview += transcript;
      }
      if (finalText.trim() && !submitted) { submitted = true; input.value = ''; ask(finalText.trim()); voiceState('idle','Question received','Your answer will appear below'); }
      else if (preview && !submitted) detail.textContent = preview;
    };
    r.onerror = e => {
      if (recognition !== r) return;
      failed = true; recognition = null;
      const message = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Allow microphone access in browser settings, or type below.' : e.error === 'no-speech' ? 'No speech heard. Tap and try again.' : 'Voice is unavailable here. You can type or use keyboard dictation.';
      voiceState('error','Could not listen',message);
    };
    r.onend = () => { if (recognition === r){ recognition = null; if (!failed && !submitted) idle(); } };
    r.start();
  } catch(e){ recognition = null; voiceState('error','Could not start voice','Check microphone permissions or type below.'); }
});
})();

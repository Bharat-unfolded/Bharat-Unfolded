/* Bharat Unfolded text chat — website-first, with the existing rate-limited online AI & external search. */
(() => {
'use strict';
if (document.getElementById('buAiOrb')) return;
const base = document.currentScript ? new URL('.', document.currentScript.src).href.replace(/assets\/$/, '') : new URL('/', location.href).href;
const orb = document.createElement('button');
orb.id = 'buAiOrb'; orb.className = 'bu-ai-orb'; orb.type = 'button';
orb.setAttribute('aria-label', 'Bharat Unfolded AI se sawal poochho');
orb.title = 'Tap to chat · Drag to move';
orb.setAttribute('aria-description', 'Drag to move. Use arrow keys when focused.');
orb.setAttribute('aria-controls', 'buAiPanel'); orb.setAttribute('aria-expanded', 'false');
orb.innerHTML = '<span class="bu-ai-orb-surface"><span class="bu-ai-liquid-flow" aria-hidden="true"></span><span class="bu-ai-liquid-current" aria-hidden="true"></span><span class="bu-ai-caustic" aria-hidden="true"></span><span class="bu-ai-prism" aria-hidden="true"></span><span class="bu-ai-liquid-rim" aria-hidden="true"></span><span class="bu-ai-orb-core"><svg class="bu-ai-chat-icon" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.5 6.5a2.5 2.5 0 0 1 2.5-2.5h9M20 10v5.5a2.5 2.5 0 0 1-2.5 2.5H11l-5.5 3.5V18A2.5 2.5 0 0 1 3 15.5v-9Z"/><path stroke-linecap="round" d="M7 10h6M7 14h8"/><path fill="currentColor" stroke="none" d="m19 1.5 1.1 3.2 3.2 1.1-3.2 1.1L19 10l-1.1-3.1-3.2-1.1 3.2-1.1L19 1.5Z"/></svg><span>AI</span></span><span class="bu-ai-orb-dot"></span></span>';
const panel = document.createElement('section');
panel.id = 'buAiPanel'; panel.className = 'bu-ai-panel'; panel.hidden = true;
panel.setAttribute('aria-label', 'Bharat Unfolded AI chat');
panel.innerHTML = `
<div class="bu-ai-grip" role="slider" tabindex="0" aria-label="Chat panel height" aria-orientation="vertical" aria-valuemin="42" aria-valuemax="100" aria-valuenow="58" title="Drag up or down to resize"><span></span></div>
<div class="bu-ai-header">
  <img src="${base}assets/bharat-logo-v9.svg" alt="">
  <div><strong>Bharat Unfolded AI</strong><small>Website guide · Online AI</small></div>
  <button class="bu-ai-adjust" type="button" aria-label="Adjust AI ball" aria-expanded="false" aria-controls="buAiSettings" title="Adjust AI ball"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="#f1f3ed"/><circle cx="15" cy="17" r="2.5" fill="#f1f3ed"/></svg></button>
  <button class="bu-ai-expand" type="button" aria-label="Expand chat" aria-pressed="false" title="Expand chat"><svg class="bu-ai-expand-icon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/><path d="m3 3 6 6m12-6-6 6M3 21l6-6m12 6-6-6"/></svg></button>
  <button class="bu-ai-close" type="button" aria-label="Band karo" title="Close chat">×</button>
</div>
<div class="bu-ai-settings" id="buAiSettings" hidden>
  <div class="bu-ai-settings-row">
    <label for="buAiSize">Ball size</label>
    <input id="buAiSize" type="range" min="52" max="108" step="4" value="88">
    <output id="buAiSizeValue" for="buAiSize">88 px</output>
    <button class="bu-ai-reset" type="button">Reset</button>
  </div>
  <p>Drag the ball to move it anywhere on the screen.</p>
</div>
<div class="bu-ai-chat" id="buAiChat" role="log" aria-live="polite"></div>
<div class="bu-ai-chips">
  <button type="button" data-q="Nearby places">📍 Nearby places</button>
  <button type="button" data-q="Bihar ke best tourist places batao">🛕 Bihar places</button>
  <button type="button" data-q="Rajasthan me ghumne ki best jagah">🏰 Rajasthan</button>
  <button type="button" data-q="Future places kya hai">🚀 Future Places</button>
  <button type="button" data-q="Aaj ki latest news">📰 Latest News</button>
  <button type="button" data-q="Mere gaon ka page free me kaise banega">📲 Free Page</button>
  <button type="button" data-q="Kam budget me trip plan karo">💰 Budget Trip</button>
</div>
<form id="buAiForm">
  <input id="buAiQuestion" maxlength="300" placeholder="Type your question…" aria-label="Type your question" autocomplete="off" required>
  <button class="bu-ai-send" type="submit" aria-label="Bhejo">➤</button>
</form>
<p class="bu-ai-hint">Website first · Other questions may go to online AI. Avoid sharing private information.</p>`;
document.body.append(orb, panel);
const chat = panel.querySelector('#buAiChat');
const form = panel.querySelector('#buAiForm');
const input = panel.querySelector('#buAiQuestion');

let indexData = null;
let indexFailed = false;
let indexPending = null;
function loadIndex(){ if(indexPending) return indexPending;
  indexPending = fetch(base + 'assets/destination-index.json', {cache:'force-cache'})
  .then(r => { if (!r.ok) throw Error('Index unavailable'); return r.json(); })
  .then(d => { if (!Array.isArray(d.regions) || !Array.isArray(d.places)) throw Error('Invalid index'); indexData = d; })
  .catch(() => { indexFailed = true; });
  return indexPending; }
orb.addEventListener('click', loadIndex, {once:true});
input.addEventListener('focus', loadIndex, {once:true});
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function addMsg(html, who){
  const d = document.createElement('div');
  d.className = 'bu-ai-msg ' + who; d.innerHTML = html;
  chat.appendChild(d); chat.scrollTop = chat.scrollHeight; return d;
}
function link(href, text){ return '<a href="' + esc(base + href) + '">' + esc(text) + '</a>'; }
function placeLinks(list){
  return '<span class="bu-ai-links">' + list.slice(0,8).map(p => link(p.h, '📍 ' + p.n + (p.s ? ' · ' + p.s : ''))).join('') + '</span>';
}
const norm = s => String(s || '').toLowerCase().normalize('NFC').replace(/&amp;/g,'&').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
const phrase = (s,p) => Boolean(p) && (' '+s+' ').includes(' '+p+' ');
const any = (s,arr) => arr.some(p=>phrase(s,p));
const aliases = {
  'आंध्र प्रदेश':'andhra pradesh','अरुणाचल प्रदेश':'arunachal pradesh','असम':'assam','बिहार':'bihar','छत्तीसगढ़':'chhattisgarh','गोवा':'goa','गुजरात':'gujarat','हरियाणा':'haryana','हिमाचल प्रदेश':'himachal pradesh','झारखंड':'jharkhand','कर्नाटक':'karnataka','केरल':'kerala','मध्य प्रदेश':'madhya pradesh','महाराष्ट्र':'maharashtra','मणिपुर':'manipur','मेघालय':'meghalaya','मिजोरम':'mizoram','नागालैंड':'nagaland','ओडिशा':'odisha','उड़ीसा':'odisha','पंजाब':'punjab','राजस्थान':'rajasthan','सिक्किम':'sikkim','तमिलनाडु':'tamil nadu','तेलंगाना':'telangana','त्रिपुरा':'tripura','उत्तर प्रदेश':'uttar pradesh','उत्तराखंड':'uttarakhand','पश्चिम बंगाल':'west bengal','दिल्ली':'delhi','जम्मू और कश्मीर':'jammu and kashmir','लद्दाख':'ladakh','चंडीगढ़':'chandigarh','पुडुचेरी':'puducherry','लक्षद्वीप':'lakshadweep','अंडमान और निकोबार':'andaman and nicobar islands',
  'जयपुर':'jaipur','कोटा':'kota','पटना':'patna','गया':'gaya','बोध गया':'bodh gaya','दरभंगा':'darbhanga','नालंदा':'nalanda','राजगीर':'rajgir','निर्मली':'nirmali','वाराणसी':'varanasi','बनारस':'varanasi','काशी':'varanasi','आगरा':'agra','उदयपुर':'udaipur','जोधपुर':'jodhpur','मनाली':'manali','शिमला':'shimla','अयोध्या':'ayodhya','मुंबई':'mumbai','मथुरा':'mathura','अमृतसर':'amritsar','हरिद्वार':'haridwar','ऋषिकेश':'rishikesh','ताज महल':'taj mahal','ताजमहल':'taj mahal','हवा महल':'hawa mahal','आमेर किला':'amer fort','जल महल':'jal mahal','कुतुब मीनार':'qutub minar','महाबोधि मंदिर':'mahabodhi temple','जगन्नाथ मंदिर':'jagannath temple','काशी विश्वनाथ मंदिर':'kashi vishwanath temple','सोमेश्वरनाथ महादेव मंदिर':'someshwarnath mahadev temple',
  'banaras':'varanasi','benares':'varanasi','kashi':'varanasi','biharh':'bihar','rajsthan':'rajasthan','tajmahal':'taj mahal','taj mahall':'taj mahal','taj mehal':'taj mahal','orissa':'odisha','pondicherry':'puducherry','amber fort':'amer fort'
};
const aliasKeys = Object.keys(aliases).sort((a,b)=>b.length-a.length);
function translate(q){
  let padded=' '+q+' ';
  for(const from of aliasKeys){
    const to=aliases[from];
    if(from!==to) padded=padded.split(' '+from+' ').join(' '+to+' ');
  }
  return padded.trim();
}
const STOP = new Set(('a an the and or of to in on at by with from for about please can could would should tell show give find want know me my i you your we us our how what which where when who why are is was were do does did has have had it this that they them there here also more some any good nice best top famous popular nearby near around tourist tourists travel trip tour visit visiting sightseeing list places place destination destinations area city state region country india bharat unfold unfolded location information info details detail guide guides ke ki ka ko se sa ma me mein mai main hain hai hi ha he ho hu hun tum aap ap app mera meri mere apna apni apne hume mujhe hum ham hamko jara zara bata batao bataye batana btao bta batayein ghumna ghumne ghoomne ghumana ghoomna ghum sakte jana jaane ja sakta sakte jagah jagha jaga kaha kahan kidhar kay kya kyun kyon kab kaise kashya kashye kaisa kaisi kitna kitne kitni konsa kaun kaunsi par pe wala wali wale ke liye liya kar karo karna krna kara hai kya kya hai aur ya sab aur bhi thoda jankari jaankari मंदिर स्थान जगह पर्यटन यात्रा घूमने घूमना घूम घूमने का के की को में से पर और या क्या क्यों कहाँ कहां कैसे कब कौन कितने कितना कितनी बताओ बताइए दिखाओ जानकारी बारे मुझे मैं है हैं हो आप तुम अच्छा सबसे प्रसिद्ध लोकप्रिय अच्छे जानना चाहता चाहती जाना जाना चाहता चाहती हैं मेरी मेरा लिए भारत राज्य शहर देश').split(/\s+/));
const GENERIC = new Set('temple mandir temples mandirs fort forts palace palaces museum museums beach beaches waterfall waterfalls lake lakes park parks hill hills mountain mountains cave caves shrine shrines monuments monument garden gardens river rivers church churches mosque mosques gurudwara gurdwara monastery monasteries old new main city national district nagar devi mahadev shiva hanuman lord sri shri shree sri ganesh baba mata ram krishna road station railway zoo wildlife'.split(' '));
const categoryRules=[
  {words:['temple','temples','mandir','mandirs','shrine','मंदिर','मन्दिर','धाम'],re:/\b(temple|mandir|shrine|jyotirlinga|math|devasthanam)\b/i},
  {words:['fort','forts','palace','palaces','किला','किले','महल'],re:/\b(fort|palace|garh)\b/i},
  {words:['waterfall','waterfalls','झरना','झरने'],re:/\b(waterfall|waterfalls|falls)\b/i},
  {words:['beach','beaches','समुद्र तट'],re:/\b(beach|beaches)\b/i},
  {words:['museum','museums','संग्रहालय'],re:/\b(museum|gallery)\b/i},
  {words:['lake','lakes','झील'],re:/\b(lake|tal|sagar)\b/i},
  {words:['park','parks','wildlife','पार्क','वन्यजीव'],re:/\b(park|sanctuary|reserve|zoo)\b/i}
];
let lastLocation=null;
let lastLang='hinglish';
let visitorName='';
let sourceRequest=null;
let needsOnline=false;
function language(raw,q){
  if(/[\u0900-\u097f]/.test(raw))return 'hindi';
  if(any(q,['kaise','kese','kaisa','kaisi','kashe','kashai','kaese','kaisha','kaiseh','kaishe','kashya','kashye','kaisy','kaise ho','tum','aap','batao','btao','kya','kay','kahan','kaha','mera','mere','meri','hum','ham','mujhe','mein','me ghumne','ke best','ke liye','ki','ka','hai','hain','ho','hu','hn','namaste','shukriya','dhanyavaad','jagah','jagha','mandir','kab','kitna','kitni','kitne','ma','sa']))return 'hinglish';
  if(any(q,['how','are','you','what','who','where','when','why','tell','show','can','could','please','thanks','thank','hello','hi','hey','good morning','good evening','good night','visit','travel','tourist','places','help','fine','okay','yes','no','bye','sorry','open','cost','price','ticket','fee','entry','opening','closing','hours','timings','history','season','distance','reach','my','i','news','budget','today','time','weather']))return 'english';
  return lastLang;
}
function answer(raw){
  sourceRequest=null; needsOnline=false;
  const original=norm(raw);
  const lang=language(raw,original); lastLang=lang;
  const tr=(en,hi,de)=>lang==='english'?en:lang==='hindi'?de:hi;
  // Languages outside the local rule engine go to online AI rather than a mistaken destination.
  const otherScript = /[^\p{Script=Latin}\p{Script=Devanagari}\p{Script=Common}\p{Script=Inherited}]/u.test(raw);
  const otherLanguage = any(original,['bonjour','salut','comment','où','quel','quelle','hola','cómo','como estas','dónde','que es','buenos','hallo','guten','wie geht','was ist','wo ist','ciao','come stai','dove','olá','como vai','onde','merhaba','nasılsın','apa kabar','xin chào','cześć','dzień','hej','hur mår']);
  if(otherScript||otherLanguage){needsOnline=true;return '';}
  const has=(...ws)=>any(original,ws);
  let q=translate(original);
  const simple = q.replace(/^(?:hello|hey|hi|hii|hiii|helo|namaste|नमस्ते|नमस्कार)\s+(?=.+)/,'').trim();
  // Resolve conversational intent before any destination lookup.
  if(/^(?:(?:and|aur) )?(?:(?:how (?:are|r) (?:you|u)(?: doing)?)|(?:how s it going)|(?:how do you do)|(?:(?:tum |aap |ap )?(?:kaise|kaisa|kaiseh|kaisi|kese|kase|kaisy|kaiseh|kashye|kashya|kashe|kashai|kaese|kaisha|kaishe|kasye|kashie|kaisey|kaisy|kese|kashi) (?:ho|hai|hain)(?: tum| aap| ap)? )|(?:kya haal(?: hai| hain)?(?: tumhara| aapka)?)|(?:कैसे हो(?: तुम)?|तुम कैसे हो|आप कैसे हैं|आप कैसे हो|क्या हाल है|कैसी हो|कैसे हैं))$/.test(simple) ||
    /^(?:(?:tum|aap|ap) )?(?:kaise|kaisa|kaisi|kese|kase|kaisy|kashye|kashya|kashe|kashai|kaese|kaisha|kaishe|kasye|kaisey|kashie|kaisae) (?:ho|hai|hain)(?: (?:tum|aap|ap))?$/.test(simple) ||
    /^(?:how (?:are|r) (?:you|u)(?: doing)?|how s it going|how are you today|how is your day|how s your day|how is it going|what s up)(?: (?:bro|buddy|friend|dear|sir|ai))?$/.test(simple)){
    return tr('I’m doing well, thanks for asking! 😊 How are you?','Main bilkul theek hoon, thank you! 😊 Aap kaise ho?','मैं बिल्कुल ठीक हूँ, धन्यवाद! 😊 आप कैसे हैं?');
  }
  if(/^(?:hi+|he+y+|he+l+o+|hello there|namaste|namaskar|नमस्ते|नमस्कार|good morning|good afternoon|good evening|suprabhat|सुप्रभात)(?: (?:ai|sir|friend|bro|buddy|dear))?$/.test(original)){
    return tr('Hello! 😊 I’m Bharat Unfolded AI. How can I help you today?','Namaste! 😊 Main Bharat Unfolded AI hoon. Bataiye, aaj main aapki kya madad karoon?','नमस्ते! 😊 मैं भारत अनफोल्डेड का यात्रा सहायक हूँ। बताइए, आज मैं आपकी क्या मदद करूँ?');
  }
  if(/^(?:i (?:am|m) (?:fine|good|great|well|okay|ok|doing well)|fine|good|great|(?:main|mai|mein|hum|ham) (?:bhi )?(?:theek|thik|tik|accha|acha|achha|badhiya|badiya|mast)(?: (?:hoon|hu|hun|hai|hain))?|(?:theek|thik|tik|badhiya|badiya|mast)(?: (?:hu|hoon|hun|hai))?|मैं ठीक हूँ|मैं अच्छा हूँ|ठीक हूँ|बढ़िया)(?: thanks| thank you)?$/.test(simple)){
    return tr('Glad to hear that! 😊 What would you like to explore?','Ye sunkar achha laga! 😊 Bataiye, aaj kya explore karein?','यह सुनकर अच्छा लगा! 😊 बताइए, आज क्या जानना चाहेंगे?');
  }
  if(/^(?:thank you(?: so much)?|thanks(?: a lot)?|thx|thank u|shukriya|dhanyavaad|dhanyavad|धन्यवाद|शुक्रिया|बहुत धन्यवाद)$/.test(simple)){
    return tr('You’re welcome! 😊','Aapka swagat hai! 😊','आपका स्वागत है! 😊');
  }
  if(/^(?:bye|goodbye|good night|see you|alvida|bye bye|अलविदा|शुभ रात्रि)$/.test(simple)){
    return tr('Take care! See you again. 👋','Apna khayal rakhiye! Phir milenge. 👋','अपना ख्याल रखिए! फिर मिलेंगे। 👋');
  }
  if(/^(?:ok|okay|okk|alright|yes|no|haan|han|ha|nahi|nahin|theek hai|thik hai|acha|accha|achha|ji|hmm|hmmm|ठीक है|हाँ|नहीं|अच्छा)$/.test(simple)){
    return tr('Okay! I’m here if you have another question.','Theek hai! Aur koi sawal ho to poochhiye.','ठीक है! कोई और सवाल हो तो पूछिए।');
  }
  if(/^(?:sorry|maaf karo|maaf kijiye|माफ़ कीजिए|माफ कीजिए)$/.test(simple)){
    return tr('No worries! How can I help?','Koi baat nahi! Bataiye, kaise madad karoon?','कोई बात नहीं! बताइए, कैसे मदद करूँ?');
  }
  if(has('who is your founder','who made you','who created you','who owns bharat unfolded','who founded bharat unfolded','founder of bharat unfolded','tumhe kisne banaya','tumko kisne banaya','aapko kisne banaya','founder kaun','founder kon','मालिक कौन','किसने बनाया','संस्थापक कौन','फाउंडर कौन') || /^(?:founder|owner)$/.test(q)){
    return tr('Vikash Kumar is listed as the founder of Bharat Unfolded on our About page.','Bharat Unfolded ke founder Vikash Kumar hain.','भारत अनफोल्डेड के संस्थापक विकास कुमार हैं।')+placeLinks([{n:'About Bharat Unfolded',h:'about.html'}]);
  }
  if(has('what is your name','are you a robot','are you human','are you real','are you from india','whats your name','what s your name','who are you','are you ai','are you a bot','your name','tumhara naam','tumhara name','tumra nam','tumhara nam','aapka naam','aapka name','tum kaun ho','tum kon ho','tum koun ho','aap kaun','aap kon','तुम कौन हो','आप कौन हैं','तुम्हारा नाम','आपका नाम','क्या तुम एआई हो') || /^(?:name|intro|introduce yourself)$/.test(simple)){
    return tr('I’m Bharat Unfolded AI, your website travel assistant. I can help you discover Indian destinations, plan trips and find information published on Bharat Unfolded.','Mera naam Bharat Unfolded AI hai. Main is website ka travel assistant hoon. India ki jagahon, mandiron, trip planning aur website ki jaankari mein madad karta hoon.','मैं भारत अनफोल्डेड का यात्रा सहायक हूँ। भारत की जगहों, मंदिरों, यात्रा योजना और वेबसाइट की जानकारी खोजने में मदद करता हूँ।');
  }
  if(has('what can you do','how can you help','can you help me','help me','tum kya kar sakte','tum kya karte','tum kya kar rahe','kya kar rahe ho','aur batao','aap kya karte','क्या कर सकते हो','क्या कर रहे हो','क्या कर सकते हैं','मदद कर सकते','और बताओ') || /^(?:help|madad|मदद|support)$/.test(simple)){
    return tr('I can help you find tourist places, temples, state guides, travel tools and website news. Try “Where is Taj Mahal?” or tell me which city you want to visit.','Main tourist places, mandir, state guides, trip planning aur website ki news mein madad kar sakta hoon. Jaise “Taj Mahal kahan hai?” ya apna shehar bataiye.','मैं पर्यटन स्थल, मंदिर, राज्य की यात्रा गाइड, यात्रा योजना और वेबसाइट की खबरें खोज सकता हूँ। जैसे “ताज महल कहाँ है?” या अपना शहर बताइए।');
  }
  if(has('what is my name','do you know my name','mera naam kya','mera nam kya','मेरा नाम क्या')){
    return visitorName?tr('You told me your name is '+esc(visitorName)+'.','Aapne bataya tha ki aapka naam '+esc(visitorName)+' hai.','आपने बताया था कि आपका नाम '+esc(visitorName)+' है।'):tr('You haven’t told me your name yet. What should I call you?','Aapne abhi apna naam nahi bataya. Main aapko kya bulaoon?','आपने अभी अपना नाम नहीं बताया। मैं आपको क्या कहकर बुलाऊँ?');
  }
  const introduced=raw.trim().match(/^(?:my name is|i am called|mera naam|mera nam|mera name|मेरा नाम)\s+(.+?)(?:\s+(?:hai|है))?[.!?]*$/i);
  if(introduced){
    visitorName=introduced[1].trim().slice(0,60);
    return tr('Nice to meet you, '+esc(visitorName)+'! 😊 How can I help?','Aapse milkar achha laga, '+esc(visitorName)+'! 😊 Bataiye, kya jaanna hai?','आपसे मिलकर अच्छा लगा, '+esc(visitorName)+'! 😊 बताइए, क्या जानना है?');
  }
  if(/^(?:i like you|love you|i love you|you are good|you are great|you are nice|bahut achhe ho|tum achhe ho|आप अच्छे हैं|तुम अच्छे हो)$/.test(simple)){
    return tr('Thank you! That’s kind of you. 😊','Thank you! Aapne bahut achhi baat kahi. 😊','धन्यवाद! आपने बहुत अच्छी बात कही। 😊');
  }
  if(has('capital of india','india capital','india ki rajdhani','bharat ki rajdhani','भारत की राजधानी','इंडिया की राजधानी')){
    return tr('The capital of India is New Delhi.','India ki rajdhani New Delhi hai.','भारत की राजधानी नई दिल्ली है।')+placeLinks([{n:'Delhi Travel Guide',h:'union-territories/delhi.html'}]);
  }
  if(has('gaon ka page','gaon ka','apna page','village page','free page','submit a place','submit destination','add my village','add my temple','mera gaon','mere gaon ka page','गाँव का पेज','गांव का पेज','अपना पेज','जगह जोड़ना','मंदिर जोड़ना') || (has('free','muft','मुफ्त','निःशुल्क')&&has('page','website','listing','publish','पेज','वेबसाइट'))){
    return tr('You can submit a temple or tourist destination from your village or city for a free listing on Bharat Unfolded. Send the place name and details on WhatsApp: <b>+91 94604 11301</b>.','Apne gaon ya shahar ke mandir ya tourist place ki jaankari Bharat Unfolded par FREE publish karwa sakte hain. WhatsApp par place ka naam aur details bhejiye: <b>+91 94604 11301</b>.','अपने गाँव या शहर के मंदिर या पर्यटन स्थल की जानकारी निःशुल्क प्रकाशित करवाने के लिए उसका नाम और विवरण WhatsApp पर भेजें: <b>+91 94604 11301</b>।');
  }
  if(has('contact','whatsapp','phone number','mobile number','email','sampark','संपर्क','फोन नंबर','व्हाट्सऐप') && (has('bharat unfolded','your','website','tumhara','aapka','आपका','वेबसाइट') || /^(?:contact|whatsapp|email|phone number|mobile number|sampark|संपर्क|फोन नंबर|व्हाट्सऐप)$/.test(q)) && !has('temple','mandir','मंदिर','hotel')){
    return tr('To contact Bharat Unfolded, use our official contact page or WhatsApp <b>+91 94604 11301</b>.','Bharat Unfolded se sampark ke liye official contact page ya WhatsApp <b>+91 94604 11301</b> use karein.','भारत अनफोल्डेड से संपर्क के लिए आधिकारिक संपर्क पेज या WhatsApp <b>+91 94604 11301</b> का उपयोग करें।')+placeLinks([{n:'Contact Us',h:'contact.html'}]);
  }
  if(has('what is bharat unfolded','bharat unfolded kya','bharat unfolded ke bare','भारत अनफोल्डेड क्या') || q==='bharat unfolded'){
    return tr('Bharat Unfolded is a project to discover India’s 28 states and 8 union territories, their destinations, heritage, food and culture.','Bharat Unfolded India ke 28 states aur 8 union territories ki jagahon, heritage, culture aur food ko discover karne ka project hai.','भारत अनफोल्डेड भारत के 28 राज्यों और 8 केंद्रशासित प्रदेशों, उनकी संस्कृति, भोजन और पर्यटन स्थलों को खोजने का प्रोजेक्ट है।')+placeLinks([{n:'About Us',h:'about.html'},{n:'All Destinations',h:'destinations.html'}]);
  }
  if(has('future places','upcoming projects','future projects','banne wale sthan','future place','भविष्य के पर्यटन स्थल','आगामी परियोजनाएं') || q==='future'){
    return tr('Explore upcoming destinations and projects in India on our Future Places page.','India mein banne wale destinations aur projects ki details Future Places page par dekhiye.','भारत में बनने वाले पर्यटन स्थलों और परियोजनाओं की जानकारी Future Places पेज पर देखें।')+placeLinks([{n:'Future Places of India',h:'future-places.html'}]);
  }
  if(has('news','khabar','khabrein','samachar','खबर','खबरें','समाचार','न्यूज़','न्यूज') && (has('bharat unfolded','website','india','bharat','bihar','भारत','बिहार') || /^(?:aaj ki |today s |today |latest |taaza |ताज़ा |आज की )?(?:latest )?(?:news|khabar|khabrein|samachar|खबर|खबरें|समाचार|न्यूज़|न्यूज)(?: today)?$/.test(q))){
    return tr('You can read the latest news published on Bharat Unfolded here:','Bharat Unfolded par publish hui taaza khabrein yahan padhiye:','भारत अनफोल्डेड पर प्रकाशित ताज़ा खबरें यहाँ पढ़ें:')+placeLinks([{n:'Latest News & Updates',h:'news-stories.html'}]);
  }
  const detail = any(q,['weather','temperature','mausam','मौसम','तापमान'])?'weather':
    any(q,['best time','best season','season','kab jana','kab jaye','visit time','घूमने का समय','कब जाना','कब जाएं'])?'season':
    any(q,['timing','timings','opening','closing','open time','close time','open today','khulne','khulta','khulti','band','samay','समय','कब खुलता','कब खुलती'])?'hours':
    any(q,['ticket','tickets','entry','entry fee','entry fees','fee','cost','price','charges','kitna','kitne','kitni','टिकट','किराया','शुल्क'])?'fees':
    any(q,['how to reach','how to get','how do i get','kaise jaye','kaise jaaye','kaise pahuche','kashya jaye','route','distance','दूरी','कैसे जाएं','कैसे जाएँ','कैसे पहुंचे'])?'route':
    any(q,['history','historical','itihas','itihaas','इतिहास','किसने बनवाया','kab bana','kab banaya','built','famous for','kyu famous','क्यों प्रसिद्ध'])?'history':
    any(q,['where','location','located','kahan','kaha','kidhar','कहाँ','कहां'])?'location':
    any(q,['population','capital','rajdhani','area','language','languages','chief minister','governor','जनसंख्या','राजधानी','क्षेत्रफल','भाषा','मुख्यमंत्री','राज्यपाल'])?'general':null;
  const budget=any(q,['budget','sasta','kam paise','kam paise me','trip plan','yatra plan','कम बजट','बजट','सस्ता','यात्रा योजना']);
  const category=categoryRules.find(c=>any(q,c.words));
  const listRequest=any(q,['tourist','places','place','destinations','ghumne','ghoomne','jagah','jagha','jaga','visit','sightseeing','पर्यटन','स्थल','घूमने','जगह','दर्शनीय','list','best','top']);
  const travelIntent=Boolean(listRequest||category||detail||budget||any(q,['travel','trip','tour','yatra','यात्रा','guide','गाइड']));
  const allIndia=any(q,['india','bharat','भारत','hindustan'])&&listRequest;
  if(any(q,['near me','nearby','mere paas','mere aas paas','aaspas','aas paas','आसपास','नजदीक','नज़दीक','मेरे पास'])){
    return tr('To find places near you, use the nearby destination tool, or tell me your city.','Aas-paas ki jagah dhoondhne ke liye Nearby Places tool use karein, ya apna shehar bataiye.','आसपास की जगहों के लिए Nearby Places टूल खोलें या अपना शहर बताइए।')+placeLinks([{n:'Nearby Tourist Places',h:'nearby-tourist-places.html'}]);
  }

  if(indexData){
    // A place is matched only on full words/phrases. Never match question words to
    // arbitrary substrings (for example "are" inside Areraj).
    const regions=indexData.regions;
    const places=indexData.places;
    const region=regions.filter(r=>phrase(q,norm(r.n))).sort((a,b)=>b.n.length-a.n.length)[0] || null;
    const cities=new Map();
    const knownCities='patna|jaipur|kota|gaya|bodh gaya|darbhanga|rajgir|nalanda|nirmali|varanasi|agra|udaipur|jodhpur|jaisalmer|manali|shimla|ayodhya|mumbai|mathura|amritsar|haridwar|rishikesh|lucknow|kolkata|chennai|bengaluru|hyderabad|pune|bhopal|indore|ahmedabad|surat|ranchi|dehradun|guwahati|kochi|thiruvananthapuram|bhubaneswar|puri|chandigarh|srinagar|leh|panaji|ajmer|pushkar|bikaner'.split('|');
    for(const name of knownCities) if(places.some(p=>phrase(norm(p.c),name)||phrase(norm(p.n),name)))cities.set(name,name);
    for(const p of places){
      const city=norm(String(p.c||'').split(',')[0]).replace(/\s+district$/,'').trim();
      if(city.length>=3&&!GENERIC.has(city)&&!STOP.has(city)&&!regions.some(r=>norm(r.n)===city))cities.set(city,city);
    }
    const city=[...cities.keys()].filter(c=>phrase(q,c)).sort((a,b)=>b.length-a.length)[0]||null;
    const words=q.split(' ').filter(w=>w.length>=2&&!STOP.has(w));
    const specific=words.filter(w=>!GENERIC.has(w)&&!categoryRules.some(c=>c.words.includes(w)));
    const ranked=places.filter(p=>!region||p.s===region.n).map(p=>{
      const name=norm(p.n); const nameWords=name.split(' ');
      let score=0;
      if(name.length>=4 && !GENERIC.has(name) && !STOP.has(name) && phrase(q,name))score=120+name.length;
      else if(specific.length && words.length && specific.some(w=>w.length>=4) && words.every(w=>nameWords.includes(w)) && specific.every(w=>nameWords.includes(w))){
        // Exact token coverage, not loose similarity. A one-word match must be a distinctive name.
        score=words.length>1?70+words.length:(specific[0].length>=5&&nameWords[0]===specific[0]?45:0);
      }
      return {p,score};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.p.n.localeCompare(b.p.n));
    let matched=ranked.length>0 && (ranked[0].score>=70||(!region&&!city&&ranked[0].score>=45))?ranked.map(x=>x.p):[];
    if(matched.length&&(city||region)&&(listRequest||category)&&!detail&&ranked[0].score<120)matched=[];
    let scope=matched.length===1?{kind:'place',item:matched[0]}:city?{kind:'city',name:city,region:region?.n}:region?{kind:'region',item:region}:null;
    // Follow-ups may reuse a known place, but only for clear travel questions without a new subject.
    if(!scope && !matched.length && lastLocation && (detail||category||listRequest||budget) &&
      (any(q,['there','it','wahan','waha','uska','uski','uske','iski','iska','is jagah','yaha','yahan','वहाँ','वहां','उसका','उसकी','उसके','इसका','यहाँ','यहां']) ||
       specific.filter(w=>!['timing','timings','opening','closing','ticket','tickets','entry','fees','fee','cost','price','charges','season','best','time','weather','temperature','route','distance','history','built','budget','reach','pahuche','jaye','jaaye','famous','samay','mausam','इतिहास','समय','शुल्क','टिकट','मौसम','दूरी','सस्ती','सस्ता','बजट'].includes(w)).length===0)){
      scope=lastLocation;
    }
    if(scope)lastLocation=scope;
    if(matched.length>1&&!scope){
      const list=matched.slice(0,6);
      return tr('I found several matching destinations. Which one do you mean?','Is naam se kai jagah mili hain. Aap kis jagah ki baat kar rahe hain?','इस नाम से कई स्थान मिले हैं। आप किस स्थान की बात कर रहे हैं?')+placeLinks(list);
    }
    if(scope){
      const p=scope.kind==='place'?scope.item:null;
      const area=scope.kind==='region'?scope.item.n:scope.kind==='city'?scope.name:p.n;
      const title=esc(area.replace(/\b\w/g,c=>c.toUpperCase()));
      let state=scope.kind==='region'?scope.item.n:scope.kind==='city'?scope.region:p.s;
      let list=p?[p]:places.filter(x=>scope.kind==='region'?x.s===scope.item.n:
        (phrase(norm(x.c),scope.name)||phrase(norm(x.n),scope.name))&&(!scope.region||x.s===scope.region));
      if(scope.kind==='city'&&!state&&list.length&&list.every(x=>x.s===list[0].s))state=list[0].s;
      const href=p?p.h:scope.kind==='region'?scope.item.h:null;
      const guide=()=>href?placeLinks([{n:area+' Travel Guide',h:href}]):placeLinks(list);
      if(detail==='location'&&p){
        const loc=[p.c,phrase(norm(p.c),norm(p.s))?'':p.s].filter(Boolean).join(', ');
        return tr('<b>'+esc(p.n)+'</b> is in '+esc(loc)+'. See its destination guide:','<b>'+esc(p.n)+'</b> '+esc(loc)+' mein hai. Poori jaankari yahan dekhiye:','<b>'+esc(p.n)+'</b> '+esc(loc)+' में स्थित है। अधिक जानकारी यहाँ देखें:')+guide();
      }
      if(detail && (!category&&!listRequest || p)){
        if(p&&!['weather','location','general'].includes(detail))sourceRequest={p,detail,lang};
        const topics={location:tr('location','location','स्थान'),hours:tr('opening hours','opening timings','खुलने का समय'),fees:tr('ticket or entry fees','ticket ya entry fees','प्रवेश शुल्क'),season:tr('best time to visit','ghumne ka best time','घूमने का सबसे अच्छा समय'),route:tr('route or distance','rasta ya distance','रास्ता या दूरी'),history:tr('history','itihaas','इतिहास'),weather:tr('current weather','aaj ka mausam','वर्तमान मौसम'),general:tr('the fact you asked about','poochhi hui jaankari','पूछी गई जानकारी')};
        if(detail==='location'&&scope.kind==='city'&&state){
          return tr('<b>'+title+'</b> is in '+esc(state)+'. Here are the relevant destinations:','<b>'+title+'</b> '+esc(state)+' mein hai. Yahan ki jagah dekhiye:','<b>'+title+'</b> '+esc(state)+' में है। यहाँ के पर्यटन स्थल देखें:')+guide();
        }
        needsOnline=true;
        return tr('You’re asking about '+topics[detail]+' for <b>'+title+'</b>. I don’t have a confirmed answer in my destination index, so I won’t guess. Check the relevant guide and official information:','Aap <b>'+title+'</b> ke '+topics[detail]+' ke baare mein poochh rahe hain. Mere index mein iski pakki jaankari nahi hai, isliye main galat jawab nahi dunga. Relevant guide aur official jaankari check karein:','आप <b>'+title+'</b> के '+topics[detail]+' के बारे में पूछ रहे हैं। मेरे पास इसकी पुष्टि की हुई जानकारी नहीं है, इसलिए अनुमान नहीं लगाऊँगा। संबंधित गाइड और आधिकारिक जानकारी देखें:')+guide();
      }
      if(p){
        sourceRequest={p,detail:'about',lang};
        const loc=[p.c,phrase(norm(p.c),norm(p.s))?'':p.s].filter(Boolean).join(', ');
        return tr('<b>'+esc(p.n)+'</b> is an indexed destination'+(loc?' in '+esc(loc):'')+'. Open its guide for more information.','<b>'+esc(p.n)+'</b> '+(loc?esc(loc)+' mein ':'')+'Bharat Unfolded par listed hai. Poori jaankari ke liye guide kholiye.','<b>'+esc(p.n)+'</b> '+(loc?esc(loc)+' में ':'')+'सूचीबद्ध पर्यटन स्थल है। अधिक जानकारी के लिए गाइड खोलें।')+guide();
      }
      if(category)list=list.filter(p=>category.re.test(p.n));
      if(budget)return tr('For a budget trip to <b>'+title+'</b>, tell me your starting city, number of travellers, days and budget. You can also use our planner.','<b>'+title+'</b> ka budget trip plan karne ke liye starting city, kitne log, kitne din aur budget batayein. Planner bhi use kar sakte hain.','<b>'+title+'</b> की बजट यात्रा के लिए शुरुआती शहर, यात्रियों की संख्या, दिन और बजट बताइए।')+placeLinks([{n:'Trip Budget Planner',h:'trip-budget.html'}]);
      if(!list.length) { needsOnline=true; return tr('I don’t have a matching destination in <b>'+title+'</b> in this category yet.','Mere index mein <b>'+title+'</b> ki is category ki jagah abhi nahi mili.','मेरे इंडेक्स में <b>'+title+'</b> की इस श्रेणी का स्थान अभी नहीं मिला।')+(href?placeLinks([{n:area+' Travel Guide',h:href}]):''); }
      return tr('Here are '+(category?'matching':'some listed')+' destinations in <b>'+title+'</b>:','<b>'+title+'</b> ki kuch '+(category?'matching':'listed')+' jagah:','<b>'+title+'</b> के कुछ '+(category?'संबंधित':'सूचीबद्ध')+' पर्यटन स्थल:')+placeLinks(list)+(href?tr('Full guide: ','Poori guide: ','पूरी गाइड: ')+link(href,area+' Travel Guide'):'');
    }
    if(allIndia||any(q,['all destinations','all places','all states','सभी स्थान','सभी राज्य'])||/^(?:all destinations|all places|tourist places|india|bharat|भारत|sabhi jagah|सभी जगह)$/.test(q)){
      return tr('India has 28 states and 8 union territories. Which state, city or type of place would you like to explore?','India mein 28 states aur 8 union territories hain. Aap kis state, city ya type ki jagah explore karna chahte hain?','भारत में 28 राज्य और 8 केंद्रशासित प्रदेश हैं। आप किस राज्य, शहर या प्रकार के स्थान के बारे में जानना चाहते हैं?')+placeLinks([{n:'All Destinations',h:'destinations.html'}]);
    }
  }
  if(budget)return tr('Sure! What is your starting city, destination, number of travellers, trip duration and approximate budget?','Zaroor! Kahan se jaana hai, destination, kitne log, kitne din aur budget kitna hai?','ज़रूर! शुरुआती शहर, गंतव्य, यात्रियों की संख्या, यात्रा की अवधि और अनुमानित बजट बताइए।')+placeLinks([{n:'Trip Budget Planner',h:'trip-budget.html'},{n:'Trip Planner & Tools',h:'travel-tools.html'}]);
  if(travelIntent){
    needsOnline=true;
    if(indexFailed)return tr('The destination index is temporarily unavailable. Please try again later or browse the travel guides.','Destination index abhi load nahi ho raha. Thodi der baad try karein ya guides dekhein.','गंतव्य इंडेक्स अभी उपलब्ध नहीं है। बाद में कोशिश करें या यात्रा गाइड देखें।')+placeLinks([{n:'All Destinations',h:'destinations.html'}]);
    return '';
  }
  needsOnline=true;
  return '';
}

const pageCache = new Map();
async function findPublishedAnswer(req){
  if(!req || typeof DOMParser==='undefined')return null;
  const {p,detail,lang}=req;
  const tr=(en,hi,de)=>lang==='english'?en:lang==='hindi'?de:hi;
  const target=new URL(p.h,base);
  if(target.origin!==new URL(base,location.href).origin||!/^\/(?:states|union-territories|places)\//.test(target.pathname))return null;
  const page=target.origin+target.pathname;
  let html=pageCache.get(page);
  if(!html){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),4500);
    try{
      const response=await fetch(page,{signal:controller.signal,cache:'no-cache'});
      if(!response.ok)return null;
      html=await response.text();
      pageCache.set(page,html);
    }catch{return null;}
    finally{clearTimeout(timer);}
  }
  const doc=new DOMParser().parseFromString(html,'text/html');
  const name=norm(p.n);
  const cards=[...doc.querySelectorAll('.place-card, article, .destination-card, .place')];
  const card=cards.find(el=>[...el.querySelectorAll('h2,h3')].some(h=>norm(h.textContent)===name));
  // Only use the actual named destination card, never a neighbouring attraction.
  if(!card)return null;
  const copy=card.querySelector('.place-copy')||card;
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const rows=[...copy.querySelectorAll('tr')].map(row=>({
    label:norm(row.querySelector('th,td')?.textContent),
    value:clean(row.querySelectorAll('td')[row.querySelector('th')?0:1]?.textContent)
  })).filter(r=>r.value);
  const pick=patterns=>rows.find(r=>patterns.some(w=>phrase(r.label,w)))?.value||'';
  const headingText=patterns=>{
    const h=[...copy.querySelectorAll('h3,h4')].find(el=>patterns.some(w=>phrase(norm(el.textContent),w)));
    if(!h)return '';
    const sibling=h.nextElementSibling;
    return sibling&&sibling.matches('p,ul,ol')?clean(sibling.textContent):'';
  };
  let value='';
  if(detail==='hours')value=pick(['opening hours','timings','time','opening time','hours','visiting hours'])||headingText(['opening hours','timings','visiting hours']);
  if(detail==='fees')value=pick(['entry','ticket','fee','fees','price','cost','entry fee'])||headingText(['entry fee','ticket price','entry fees','ticket']);
  if(detail==='season')value=headingText(['best time','best season','when to visit']);
  if(detail==='route')value=headingText(['how to reach','getting there','transport']);
  if(detail==='history')value=headingText(['history','historical significance','about'])||clean(copy.querySelector('h2 + p')?.textContent);
  if(detail==='about')value=clean(copy.querySelector('h2 + p')?.textContent);
  if(!value||value.length<5)return null;
  const safeValue=esc(value.length>700?value.slice(0,697).trim()+'…':value);
  const title='<b>'+esc(p.n)+'</b>';
  const lead=tr('According to the Bharat Unfolded guide for '+title+':','Bharat Unfolded ki '+title+' guide ke mutabik:','भारत अनफोल्डेड की '+title+' गाइड के अनुसार:');
  const note=(detail==='hours'||detail==='fees'||detail==='route'||detail==='season')?'<p>'+tr('This is published visitor guidance, not live confirmation. Please verify current information with the official authority before travelling.','Yeh website par publish ki hui jaankari hai, live confirmation nahi. Jaane se pehle official source se current details check karein.','यह वेबसाइट पर प्रकाशित जानकारी है, लाइव पुष्टि नहीं। यात्रा से पहले आधिकारिक स्रोत से वर्तमान जानकारी जाँच लें।')+'</p>':'';
  return lead+'<p>'+safeValue+'</p>'+note+placeLinks([{n:p.n+' Travel Guide',h:p.h}]);
}

// The live backend has server-side rate limits. It is not a web-search provider.
const chatEndpoint='https://bharat-unfolded-ai.bharatunfolded.workers.dev/chat';
const conversation=[];
function sourceTag(label){return '<span class="bu-ai-source">'+esc(label)+'</span>';}
function googleLink(question){
  const url=new URL('https://www.google.com/search');
  url.searchParams.set('q',question);
  return '<a class="bu-ai-google" href="'+esc(url.href)+'" target="_blank" rel="noopener noreferrer" aria-label="Search Google in a new tab"><span class="bu-ai-google-g" aria-hidden="true">G</span> Search on Google <span aria-hidden="true">↗</span></a>';
}
function savedTurn(role,content){conversation.push({role,content:String(content).slice(0,1000)});if(conversation.length>6)conversation.splice(0,conversation.length-6);}
function plain(html){const tmp=document.createElement('div');tmp.innerHTML=html;return tmp.textContent||'';}
async function onlineAnswer(question){
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),14000);
  const q=norm(question);
  // Explicitly request the current question's language, not the previous turn's language.
  const nonLocal=/[^\p{Script=Latin}\p{Script=Devanagari}\p{Script=Common}\p{Script=Inherited}]/u.test(question)||any(q,['bonjour','comment','où','quel','hola','cómo','dónde','hallo','wie','was ist','ciao','dove','olá','onde','merhaba','xin chào','cześć']);
  const lang=language(question,q);
  const named=nonLocal?'the exact language and script of the question':lang==='english'?'English':lang==='hindi'?'Hindi in Devanagari':'Roman Hindi (Hinglish)';
  const prompt='Answer this question in '+named+' only, unless the question explicitly asks for another language. Give a direct accurate answer. Do not invent live search results.\nQuestion: '+question;
  // Recent context is only needed for explicit follow-ups; independent questions use no prior conversation.
  const followUp= /^(?:and |aur |और |there |wahan |waha |वहाँ |uska |uski |उसका |उसकी |what about |then |also )/.test(q);
  try{
    const res=await fetch(chatEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',cache:'no-store',signal:ctrl.signal,
      body:JSON.stringify({message:prompt,history:followUp?conversation.slice(-4):[]})});
    if(!res.ok)throw Error('Online AI unavailable');
    const data=await res.json();
    if(typeof data.answer!=='string'||!data.answer.trim())throw Error('Empty response');
    return data.answer.trim().slice(0,4000);
  }finally{clearTimeout(timer);}
}
function noOnlineMessage(question){
  const q=norm(question),lang=language(question,q);
  if(/[^\p{Script=Latin}\p{Script=Devanagari}\p{Script=Common}\p{Script=Inherited}]/u.test(question))return 'Online AI is temporarily unavailable.';
  return lang==='hindi'?'ऑनलाइन AI अभी उपलब्ध नहीं है।':lang==='hinglish'?'Online AI abhi available nahi hai.':'Online AI is temporarily unavailable.';
}
let requestQueue=Promise.resolve();
function ask(text){
  addMsg(esc(text), 'user');
  const typing = addMsg('<span class="bu-ai-typing"><i></i><i></i><i></i></span>', 'bot');
  requestQueue=requestQueue.catch(()=>{}).then(async()=>{
    if(!indexData&&!indexFailed)await Promise.race([loadIndex(),new Promise(resolve=>setTimeout(resolve,3000))]);
    await new Promise(resolve=>setTimeout(resolve,180));
    let result='',remember='';
    try{
      const fallback=answer(text);const req=sourceRequest;
      let sourced=null;
      if(req){try{sourced=await findPublishedAnswer(req);}catch(err){console.warn('[Bharat Unfolded chat] Source unavailable',err);}}
      if(sourced){result=sourceTag('Bharat Unfolded')+sourced;remember=plain(sourced);}
      else if(!needsOnline&&fallback){result=fallback;remember=plain(fallback);}
      else{
        typing.innerHTML='<span class="bu-ai-typing"><i></i><i></i><i></i></span><span class="bu-ai-searching">Online AI…</span>';
        try{
          const ai=await onlineAnswer(text);remember=ai;
          result=sourceTag('Online AI · not live web search')+'<div class="bu-ai-online-text">'+esc(ai)+'</div>'+googleLink(text);
          // Preserve an official site guide link alongside the AI answer when one exists.
          if(req?.p)result+=placeLinks([{n:req.p.n+' · Bharat Unfolded',h:req.p.h}]);
        }catch{
          result=(fallback&&needsOnline?fallback+'<p>'+esc(noOnlineMessage(text))+'</p>':esc(noOnlineMessage(text)))+googleLink(text);
          remember=plain(result);
        }
      }
    }catch{
      result=esc(noOnlineMessage(text))+googleLink(text);
    }
    savedTurn('user',text);
    if(remember)savedTurn('assistant',remember);
    typing.innerHTML=result;
    chat.scrollTop=chat.scrollHeight;
  });
}

/* Movable launcher. Store only its anonymous layout preferences on this device. */
const layoutKey='bu-ai-ball-layout-v1';
let layout={position:null,size:null,chatHeight:.58};
let expanded=false;
try{
  const saved=JSON.parse(localStorage.getItem(layoutKey)||'null');
  if(saved&&saved.position&&Number.isFinite(saved.position.x)&&Number.isFinite(saved.position.y)){
    layout.position={x:Math.max(0,Math.min(1,saved.position.x)),y:Math.max(0,Math.min(1,saved.position.y))};
  }
  if(saved&&Number.isFinite(saved.size)&&saved.size>=52&&saved.size<=108)layout.size=saved.size;
  if(saved&&Number.isFinite(saved.chatHeight))layout.chatHeight=Math.max(.42,Math.min(.96,saved.chatHeight));
}catch{}
const settings=panel.querySelector('#buAiSettings');
const adjust=panel.querySelector('.bu-ai-adjust');
const sizeInput=panel.querySelector('#buAiSize');
const sizeValue=panel.querySelector('#buAiSizeValue');
const grip=panel.querySelector('.bu-ai-grip');
const expandButton=panel.querySelector('.bu-ai-expand');
const clamp=(v,min,max)=>Math.max(min,Math.min(Math.max(min,max),v));
function saveLayout(){try{localStorage.setItem(layoutKey,JSON.stringify(layout));}catch{}}
function viewport(){
  return {w:document.documentElement.clientWidth||window.innerWidth,h:window.innerHeight||document.documentElement.clientHeight};
}
// Safari's layout viewport can exceed the actually visible screen while its
// toolbar is open. The small-viewport probe provides a conservative mobile cap.
const viewportProbe=document.createElement('span');
viewportProbe.className='bu-ai-viewport-probe';viewportProbe.setAttribute('aria-hidden','true');
document.body.append(viewportProbe);
function ballBounds(){
  const {w,h}=viewport(),s=orb.offsetWidth||84,cs=getComputedStyle(orb);
  const safe=k=>parseFloat(cs.getPropertyValue('--bu-ai-safe-'+k))||0;
  const vv=window.visualViewport;
  const mobile=w<=768;
  const x0=vv?Math.max(0,vv.offsetLeft||0):0;
  const y0=vv?Math.max(0,vv.offsetTop||0):0;
  const vw=vv&&vv.width>0?Math.min(w,vv.width):w;
  const vh=vv&&vv.height>0?Math.min(h,vv.height):h;
  const svh=viewportProbe.offsetHeight;
  // Keep enough room for the home indicator, browser chrome and bouncing lens.
  // Using svh on mobile also protects older WebKit views with stale viewport data.
  const visibleH=mobile&&svh>0?Math.min(vh,svh):vh;
  const left=x0+Math.max(14,safe('left')+10);
  const top=y0+Math.max(26,safe('top')+14);
  const right=Math.max(left,x0+vw-s-Math.max(16,safe('right')+10));
  const bottom=Math.max(top,y0+visibleH-s-Math.max(mobile?34:22,safe('bottom')+22));
  return {left,top,right,bottom};
}
function putBall(x,y,remember=true){
  const b=ballBounds();
  x=clamp(x,b.left,b.right);y=clamp(y,b.top,b.bottom);
  orb.style.left=Math.round(x)+'px';orb.style.top=Math.round(y)+'px';orb.style.right='auto';orb.style.bottom='auto';
  if(remember)layout.position={x:(x-b.left)/Math.max(1,b.right-b.left),y:(y-b.top)/Math.max(1,b.bottom-b.top)};
  if(!panel.hidden)positionPanel();
}
function applyPosition(){
  const b=ballBounds();
  const p=layout.position||{x:1,y:1};
  // Use an explicit safe viewport position even before any drag preference exists.
  putBall(b.left+p.x*(b.right-b.left),b.top+p.y*(b.bottom-b.top),false);
}
function applySize(){
  if(layout.size)orb.style.setProperty('--bu-ai-size',layout.size+'px');
  else orb.style.removeProperty('--bu-ai-size');
  const n=orb.offsetWidth||84;
  sizeInput.value=String(clamp(n,52,108));sizeValue.textContent=n+' px';
  applyPosition();
}

function visibleSheetBounds(){
  const {w,h}=viewport(),vv=window.visualViewport;
  const visualTop=vv&&vv.scale===1?Math.max(0,vv.offsetTop):0;
  const visualBottom=vv&&vv.scale===1?Math.min(h,vv.offsetTop+vv.height):h;
  const visibleH=Math.max(1,visualBottom-visualTop);
  const mobile=w<=600;
  const keyboard=Boolean(vv&&vv.scale===1&&vv.height<h-120);
  const cs=getComputedStyle(orb),safe=k=>parseFloat(cs.getPropertyValue('--bu-ai-safe-'+k))||0;
  const topMargin=Math.max(8,safe('top')+4),bottomMargin=keyboard?6:Math.max(mobile?8:16,safe('bottom')+5);
  const leftMargin=Math.max(mobile?8:14,safe('left')+5),rightMargin=Math.max(mobile?8:14,safe('right')+5);
  return {w,h,visualTop,visualBottom,visibleH,mobile,keyboard,topMargin,bottomMargin,leftMargin,rightMargin,available:Math.max(64,visibleH-topMargin-bottomMargin)};
}
function updateExpand(){
  expandButton.setAttribute('aria-pressed',String(expanded));
  expandButton.setAttribute('aria-label',expanded?'Restore compact chat':'Expand chat');
  expandButton.title=expanded?'Restore compact chat':'Expand chat';
  const paths=expandButton.querySelector('svg');
  if(paths)paths.innerHTML=expanded?'<path d="M3 8h5V3M21 8h-5V3M3 16h5v5m13-5h-5v5"/>':'<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/><path d="m3 3 6 6m12-6-6 6M3 21l6-6m12 6-6-6"/>';
}
function positionPanel(){
  if(panel.hidden)return;
  const b=visibleSheetBounds(),r=orb.getBoundingClientRect();
  const stick=chat.scrollHeight-chat.scrollTop-chat.clientHeight<70;
  // On mobile the chat is a bottom sheet, not a tiny bubble anchored to the launcher.
  // Keyboard uses visible viewport height; desktop compact chat remains a floating panel.
  let pw=b.mobile?b.w-b.leftMargin-b.rightMargin:expanded?Math.min(900,b.w-b.leftMargin-b.rightMargin):Math.min(450,b.w-b.leftMargin-b.rightMargin);
  let ph=expanded||b.keyboard?b.available:Math.min(b.available,Math.max(b.mobile?300:380,Math.round(b.visibleH*layout.chatHeight)));
  let left=b.mobile?b.leftMargin:expanded?(b.w-pw)/2:clamp(r.right-pw,b.leftMargin,b.w-pw-b.rightMargin);
  // Leave enough visual room for the closed launcher only on desktop. Mobile hides
  // the launcher while the sheet is open so it cannot block the composer.
  let bottom=b.visualBottom-b.bottomMargin;
  if(!b.mobile&&!expanded&&!b.keyboard&&r.top>ph+b.topMargin+12)bottom=Math.min(bottom,r.top-12);
  let top=clamp(bottom-ph,b.visualTop+b.topMargin,b.visualBottom-b.bottomMargin-ph);
  panel.style.width=pw+'px';panel.style.height=ph+'px';panel.style.maxHeight=ph+'px';
  panel.style.left=left+'px';panel.style.right='auto';panel.style.top=top+'px';panel.style.bottom='auto';
  panel.classList.toggle('is-expanded',expanded);
  panel.classList.toggle('is-short',ph<340||b.keyboard&&ph<420);
  const overlaps=left<r.right&&left+pw>r.left&&top<r.bottom&&top+ph>r.top;
  orb.classList.toggle('is-covered',b.mobile||expanded||overlaps);
  grip.setAttribute('aria-valuenow',String(expanded?100:Math.round(layout.chatHeight*100)));
  grip.setAttribute('aria-valuetext',expanded?'Full screen':Math.round(layout.chatHeight*100)+' percent');
  if(stick)chat.scrollTop=chat.scrollHeight;
}
function setChatHeight(value){
  expanded=false;layout.chatHeight=clamp(value,.42,.96);updateExpand();positionPanel();
}
let sheetDrag=null;
grip.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  const b=visibleSheetBounds();
  sheetDrag={id:e.pointerId,y:e.clientY,height:panel.getBoundingClientRect().height,visibleH:b.visibleH,moved:false};
  try{grip.setPointerCapture(e.pointerId);}catch{}
});
grip.addEventListener('pointermove',e=>{
  if(!sheetDrag||sheetDrag.id!==e.pointerId)return;
  const delta=sheetDrag.y-e.clientY;
  if(!sheetDrag.moved&&Math.abs(delta)<5)return;
  sheetDrag.moved=true;panel.classList.add('is-resizing');
  if(e.cancelable)e.preventDefault();
  setChatHeight((sheetDrag.height+delta)/sheetDrag.visibleH);
});
function finishSheet(e){
  if(!sheetDrag||sheetDrag.id!==e.pointerId)return;
  if(sheetDrag.moved)saveLayout();
  sheetDrag=null;panel.classList.remove('is-resizing');
  try{if(grip.hasPointerCapture(e.pointerId))grip.releasePointerCapture(e.pointerId);}catch{}
}
grip.addEventListener('pointerup',finishSheet);grip.addEventListener('pointercancel',finishSheet);grip.addEventListener('lostpointercapture',finishSheet);
grip.addEventListener('keydown',e=>{
  const amount=e.key==='ArrowUp'?.07:e.key==='ArrowDown'?-.07:0;
  if(amount){e.preventDefault();setChatHeight((expanded?.96:layout.chatHeight)+amount);saveLayout();}
  else if(e.key==='Home'||e.key==='End'){e.preventDefault();setChatHeight(e.key==='Home'?.42:.96);saveLayout();}
});
expandButton.addEventListener('click',()=>{
  expanded=!expanded;updateExpand();positionPanel();
});
let drag=null,suppressClickUntil=0;
orb.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  const r=orb.getBoundingClientRect();
  drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,x:r.left,y:r.top,moved:false};
  try{orb.setPointerCapture(e.pointerId);}catch{}
});
orb.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.moved&&Math.hypot(dx,dy)<7)return;
  drag.moved=true;orb.classList.add('is-dragging');
  if(e.cancelable)e.preventDefault();
  putBall(drag.x+dx,drag.y+dy);
});
function finishDrag(e){
  if(!drag||drag.id!==e.pointerId)return;
  if(drag.moved){suppressClickUntil=Date.now()+400;saveLayout();}
  drag=null;orb.classList.remove('is-dragging');
  try{if(orb.hasPointerCapture(e.pointerId))orb.releasePointerCapture(e.pointerId);}catch{}
}
orb.addEventListener('pointerup',finishDrag);
orb.addEventListener('pointercancel',finishDrag);
orb.addEventListener('lostpointercapture',finishDrag);
orb.addEventListener('keydown',e=>{
  const directions={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]};
  if(!directions[e.key])return;
  e.preventDefault();const r=orb.getBoundingClientRect(),[dx,dy]=directions[e.key];
  putBall(r.left+dx,r.top+dy);saveLayout();
});
adjust.addEventListener('click',()=>{
  settings.hidden=!settings.hidden;adjust.setAttribute('aria-expanded',String(!settings.hidden));
  positionPanel();
});
sizeInput.addEventListener('input',()=>{
  layout.size=clamp(Number(sizeInput.value),52,108);applySize();saveLayout();
});
panel.querySelector('.bu-ai-reset').addEventListener('click',()=>{
  layout={position:null,size:null,chatHeight:layout.chatHeight};applySize();saveLayout();
});
let resizeFrame=0;
function queueLayout(){
  if(resizeFrame)return;
  resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;applyPosition();if(!layout.size){const n=orb.offsetWidth||84;sizeInput.value=String(clamp(n,52,108));sizeValue.textContent=n+' px';}});
}
window.addEventListener('resize',queueLayout,{passive:true});
window.addEventListener('orientationchange',queueLayout,{passive:true});
window.addEventListener('pageshow',queueLayout,{passive:true});
window.addEventListener('scroll',()=>{if(viewport().w<=768)queueLayout();},{passive:true});
// A late toolbar/standalone viewport measurement may arrive after initial paint.
window.addEventListener('load',queueLayout,{once:true});
if(window.visualViewport){
  const onVisual=queueLayout;
  window.visualViewport.addEventListener('resize',onVisual,{passive:true});
  window.visualViewport.addEventListener('scroll',onVisual,{passive:true});
}
applySize();

let greeted = false;
function toggle(open){
  panel.hidden = !open;
  orb.setAttribute('aria-expanded', String(open));
  orb.classList.toggle('open', open);
  if(open){positionPanel();if(!greeted){greeted=true;addMsg('Namaste! 🙏 Main Bharat Unfolded AI hoon. Aaj aap kahan explore karna chahenge?', 'bot');}chat.scrollTop=chat.scrollHeight;}
  else{orb.classList.remove('is-covered');queueLayout();expanded=false;updateExpand();if(!settings.hidden){settings.hidden=true;adjust.setAttribute('aria-expanded','false');}}
}
orb.addEventListener('click', e => {if(e.detail!==0&&Date.now()<suppressClickUntil){e.preventDefault();return;}toggle(panel.hidden);});
panel.querySelector('.bu-ai-close').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) toggle(false); });
form.addEventListener('submit', e => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; ask(v); });
panel.querySelectorAll('.bu-ai-chips button').forEach(b => b.addEventListener('click', () => ask(b.dataset.q)));
})();

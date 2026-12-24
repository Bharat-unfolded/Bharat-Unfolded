(()=>{'use strict';
 const panel=document.getElementById('buAppInstall'),btn=document.getElementById('buInstallButton'),help=document.getElementById('buInstallHelp');
 if(!panel||!btn||!help)return;
 const media=window.matchMedia('(display-mode: standalone)');
 const standalone=()=>media.matches||navigator.standalone===true;
 const isIOS=/iPad|iPhone|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const iosGuide=document.getElementById('buIOSInstall');
 let prompt=null;
 const show=()=>{panel.hidden=standalone();if(!panel.hidden){btn.textContent=isIOS?'＋ Add to Home Screen':'↓ Install App';}};
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;show();});
 window.addEventListener('appinstalled',()=>{prompt=null;panel.hidden=true;});
 if(media.addEventListener)media.addEventListener('change',show);
 btn.addEventListener('click',async()=>{
  if(prompt){const current=prompt;prompt=null;try{await current.prompt();const choice=await current.userChoice;if(choice.outcome==='accepted'){panel.hidden=true;return;}}catch{}show();}
  if(isIOS&&iosGuide&&typeof iosGuide.showModal==='function'){iosGuide.showModal();return;}
  help.hidden=false;
  help.textContent=isIOS?'In Safari, tap Share (or the More menu), then Add to Home Screen. Enable Open as Web App if offered, then tap Add.':'In Chrome or Edge, open the browser menu and choose Install app or Add to Home screen if available.';
  btn.setAttribute('aria-expanded','true');
 });
 if('serviceWorker'in navigator&&window.isSecureContext)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(()=>{}),{once:true});
 show();
})();

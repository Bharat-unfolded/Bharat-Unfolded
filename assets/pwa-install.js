(()=>{'use strict';
 const panel=document.getElementById('buAppInstall'),btn=document.getElementById('buInstallButton'),help=document.getElementById('buInstallHelp');
 if(!panel||!btn||!help)return;
 const media=window.matchMedia('(display-mode: standalone)');
 const standalone=()=>media.matches||navigator.standalone===true;
 const android=/Android/i.test(navigator.userAgent);
 const isIOS=!android&&(/iPad|iPhone|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
 const iosGuide=document.getElementById('buIOSInstall');
 let busy=false, installed=false;
 const setHelp=message=>{help.hidden=!message;help.textContent=message||'';btn.setAttribute('aria-expanded',String(!!message));};
 const show=()=>{panel.hidden=installed||standalone();btn.textContent=isIOS?'＋ Add to Home Screen':'↓ Install App';};
 window.addEventListener('bu-install-ready',()=>{show();setHelp('');});
 // Also retain any event arriving after the initial page script (including pages that omit it).
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();window.__buInstallPrompt=event;show();setHelp('');});
 window.addEventListener('appinstalled',()=>{window.__buInstallPrompt=null;installed=true;show();});
 if(media.addEventListener)media.addEventListener('change',show);
 btn.addEventListener('click',async()=>{
  if(busy||installed||standalone())return;
  // Native Chrome/Edge install prompts require this exact user click.
  const nativePrompt=window.__buInstallPrompt;
  if(nativePrompt){
   busy=true;window.__buInstallPrompt=null;setHelp('');
   try{await nativePrompt.prompt();const choice=await nativePrompt.userChoice;if(choice.outcome==='accepted'){installed=true;show();}else{setHelp('Install was cancelled. Reopen the site to try again.');}}
   catch{setHelp('Your browser did not open the install prompt. Open in Chrome and try again.');}
   finally{busy=false;}return;
  }
  // The iOS visual guide is intentionally never opened on Android.
  if(isIOS&&iosGuide&&typeof iosGuide.showModal==='function'){iosGuide.showModal();return;}
  if(isIOS){setHelp('In Safari, tap Share → Add to Home Screen → Add.');return;}
  setHelp(android?'The native install prompt is not available yet. Open this page in Chrome and try again; if already installed, open Bharat Unfolded from your home screen.':'Your browser has not made native installation available. Open this page in Chrome or Edge.');
 });
 show();
})();
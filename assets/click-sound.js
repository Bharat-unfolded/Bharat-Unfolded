/* Bharat Unfolded — one short edited click for all genuine page taps. Source: previous site sample. */
(()=>{'use strict';
 if(window.__buClickSound)return;
 window.__buClickSound=true;
 const CLICK_WAV='UklGRvYEAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YdIEAAAAAAMAcACDAJQBBwKV/7r/Z/kY91DtCOOR5db0Ke9x7ub6jw0qEuEQTh6REjccUhYgDaAFLwQiDckCEgGa/9X2M/OS5rneIt8M7MTxePS5/WkDeQXiET4ZixTwFl0XtBxhGyYPOxEwAWH55vmL7vnrIOME6WLwi/LR+XL21/sUABwEIQbdDhYXThRmFHQKGg2+DZERKw+IAr/5sPc57KfqR+ZC4+jhEO0m7a/vcvXMAUEAxgTACtsT3hitG4kUYBB+DOEPzRF0Bir9QvcV8x7zI/RV8HbqV+xk7v/ylvvp/mX/ygFFBYsBdQmpDtwSQxTxD2MMkAbqB14Cl/1u+wT5g/if9OXw8+8f73PxL/AE+IP7W/mL+fz7Ev/0/y4IyQ+1Dz8PZAv4CLQJYglYDT0JxwM8ByoF3/70/AT3pfYc+hL7sfkj9WXz2vG89m/5yf0f/kD+1APACccMKQ7nDoIOKArzCO4G2QK6/yv/S/7u//UBtv6a/kL+B/3U91jzIPF/8D3xefUB++D+lf+UAYcEyAJ0BXAJaws6DN0K5wcrCT8H0QeGCNEEVgFnAa3/uvq79k/02PYq+Gb1C/d1+aT5ffhW+cj4uvhl/pIBVQO/BvoGKgmNCnQICQdZBpYFWwYHBS4E1wEFA+QACP/O/dr9Z/tV+3r5MPh991j1FfZc9n/2c/p3+7L9yQCmAk4DyARCBjkIFwfVB0gHzAYDCIoHwwZWBu0FVQNzAWL/lf2h/O76zvnS+KP5e/nr+ZL6G/lh+WH77Pw5/Db87/23/j4AVAEkBJoGdQhgB/AHDwhhBuUGLAfCBHsEdgLIAJgAqf/Q/EX7bPpf+U74B/gP+UP4NfkB+tz57Prc/FL+mf4/Af0CqgT2A/IDwgNzBZoFQAWQBa0G5gZhBa4D1APlAgICxf/Z/ab92Pxa++L7n/uU+yf6s/rc+fD6RfuE+238GP5e/pT+2P+dADMB/gGfAoADaQQIBR4G6AXSBQMFdQRRA6ECjQGkAR4Byf/9/uj+Wf0Y/Uf8s/vN+0X7H/t2+038KPzu/Jn9Nf6X/hb/Yv8IAL8AYgINA20DqQPSBJsFqQX3BDsEogM+A2MC4gEXARcB0gDG/2n+IP4U/Ub8U/sn+0L7cvta+8P7uvsz/KL8iP0O/qb+oP97AJwBeQJcA+wDWwTIBIsEOwSUBO4D1AOLA5QCbQIwAoEB2AA6AP/+Tv67/YL9O/32/IT8d/xP/Eb8APzV+w/8rfwo/Uv+Ff/U/4IALAGgAbIBeQIXA1cDhgO4A2ADiQM8A8ACawJeAs0BjAFVAaUA4/9H/9/+hv4X/rv9IP3F/Kr88vz8/Dr9Of1i/cf9a/4C/4P/yv8zAJcA9wAoAbMB1gFBAogCTAJEAlwCaAIiAsQBaAFVAewApAA0AO//zv9d/zD/7f7N/qL+XP5d/kn+JP4Z/kr+f/6s/tb+Fv9X/7f/2v8rAHgAkQDUAAABKQEnASgBKgFDATkBHAEAAdsArgCGAHsAUQA8AAkA2v+5/5L/d/9z/2v/X/9R/1H/Vv9T/1z/W/9z/4j/pf++/9D/3/8BABAAJAA0AEAAUABdAFsAXQBXAFMATABCADcALgApACAAFAAOAAgAAAD5//X/8//0//X/+P/8/wAA';
 let ctx=null,buffer=null,decoding=null,lastPlayed=-Infinity,voice=null;
 function muted(){try{return localStorage.getItem('bu-ui-sound')==='off'}catch(_){return false}}
 function prepare(){
  if(muted())return;
  try{
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
   ctx=ctx||new AC();if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   if(!buffer&&!decoding){
    const bin=atob(CLICK_WAV),bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    decoding=ctx.decodeAudioData(bytes.buffer.slice(0)).then(b=>{buffer=b;return b}).catch(()=>null).finally(()=>{decoding=null});
   }
  }catch(_){}
 }
 function play(){
  if(!ctx||!buffer||muted()||ctx.state!=='running')return;
  try{
   if(voice){try{voice.stop()}catch(_){}}
   const source=ctx.createBufferSource();source.buffer=buffer;
   const gain=ctx.createGain();gain.gain.value=.7;
   source.connect(gain);gain.connect(ctx.destination);voice=source;
   source.onended=()=>{if(voice===source)voice=null;try{source.disconnect();gain.disconnect()}catch(_){}};
   source.start();
  }catch(_){}
 }
 // Decode on the user's first press, but don't play until the actual click.
 document.addEventListener('pointerdown',e=>{if(e.isTrusted!==false)prepare()},{capture:true,passive:true});
 document.addEventListener('keydown',e=>{if(e.isTrusted!==false&&(e.key==='Enter'||e.key===' '))prepare()},{capture:true,passive:true});
 document.addEventListener('click',event=>{
  if(event.isTrusted===false||muted())return;
  const now=performance.now();if(now-lastPlayed<45)return;
  lastPlayed=now;prepare();
  if(buffer){play();return;}
  if(decoding)decoding.then(()=>{if(lastPlayed===now&&performance.now()-now<160)play()});
 },true);
})();
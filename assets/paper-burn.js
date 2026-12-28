/* Original lightweight paper-burn opening transition. Decorative only; no input blocking. */
(() => {
  'use strict';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function start() {
    if (motion.matches || document.hidden || scrollY > 8 || document.querySelector('.bu-paper-burn')) return;
    const header = document.querySelector('body > header, .bu-site-header');
    const hero = document.querySelector('main .hero, body[data-bu-glass="home"] .hero');
    if (!header && !hero) return;
    const bounds = (hero || header).getBoundingClientRect();
    const width = innerWidth, height = Math.min(innerHeight, Math.ceil(bounds.bottom));
    if (width < 1 || height < 48) return;
    const canvas = document.createElement('canvas');
    const c = canvas.getContext('2d', {alpha:true});
    if (!c) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.5, 1500 / width);
    canvas.width = Math.ceil(width * ratio); canvas.height = Math.ceil(height * ratio);
    canvas.className = 'bu-paper-burn';
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText = 'position:fixed;inset:0 auto auto 0;width:'+width+'px;height:'+height+'px;z-index:3000;pointer-events:none;display:block;contain:strict;';
    c.setTransform(ratio,0,0,ratio,0,0);
    // Stable hand-made paper fibers, generated once rather than per frame.
    let seed = 7283;
    const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const fibers = Array.from({length:Math.min(420,Math.floor(width*height/1400))}, () =>
      [rand()*width,rand()*height,1+rand()*6,rand()*2-1,rand()*.12]);
    const sparks = Array.from({length:20}, () => [rand(),rand(),rand(),rand()]);
    const paper = c.createLinearGradient(0,0,width,height);
    paper.addColorStop(0,'#e4cba0');paper.addColorStop(.35,'#fff3d7');
    paper.addColorStop(.72,'#f6e5c2');paper.addColorStop(1,'#d9bb8c');
    let frame = 0, timer = 0, ended = false, begin = performance.now();
    const events = ['pointerdown','keydown','wheel','touchstart','resize','scroll','pagehide'];
    const cleanup = () => {
      if (ended) return; ended = true;
      cancelAnimationFrame(frame); clearTimeout(timer);canvas.remove();
      events.forEach(e=>window.removeEventListener(e,cleanup,true));
      document.removeEventListener('visibilitychange',visibility);
      motion.removeEventListener?.('change',cleanup);
    };
    const visibility = () => { if(document.hidden) cleanup(); };
    function paint(timestamp) {
      if(ended) return;
      const t = Math.min(1,Math.max(0,(timestamp-begin)/1700));
      if(t>=1){cleanup();return;}
      // A ragged, ember-lit burn sweeps diagonally across the opening.
      const p = t*t*(3-2*t);
      const edge = y => -110 + (width+220)*p + (y/height-.5)*Math.min(100,width*.19)
         + 13*Math.sin(y*.067+t*7) + 6*Math.sin(y*.19-t*9) + 3*Math.cos(y*.43+t*17);
      const steps = Math.max(20,Math.ceil(height/8));
      c.clearRect(0,0,width,height);
      c.save(); c.beginPath(); c.moveTo(edge(0),0);
      for(let i=1;i<=steps;i++){const y=height*i/steps;c.lineTo(edge(y),y);}
      c.lineTo(width+20,height);c.lineTo(width+20,0);c.closePath();c.clip();
      c.fillStyle=paper;c.fillRect(0,0,width,height);
      for(const [x,y,len,slope,alpha] of fibers){c.strokeStyle='rgba(100,68,31,'+alpha+')';c.lineWidth=.65;c.beginPath();c.moveTo(x,y);c.lineTo(x+len,y+slope);c.stroke();}
      c.textAlign='center';c.textBaseline='middle';c.fillStyle='#725136';
      c.font='600 '+Math.min(26,Math.max(15,width*.045))+'px Georgia, serif';
      c.fillText('BHARAT UNFOLDED',width*.5,height*.43);
      c.font='italic '+Math.min(14,Math.max(11,width*.028))+'px Georgia, serif';
      c.fillText('Discover the incredible',width*.5,height*.43+30);
      // A wide dark char line, a warm glowing outline, and a tiny hot edge.
      for(const [line,color,offset] of [[30,'#9b5429',10],[16,'#48261a',4],[7,'#e97a28',1],[2.5,'#ffe0a2',0]]){
        c.beginPath();c.moveTo(edge(0)+offset,0);
        for(let i=1;i<=steps;i++){const y=height*i/steps;c.lineTo(edge(y)+offset,y);}
        c.strokeStyle=color;c.lineWidth=line;c.lineJoin='round';c.stroke();
      }
      c.restore();
      if(t>.08 && t<.95){
        c.save();
        for(const [a,b,d,f] of sparks){
          const y=(a*height+Math.sin(t*9+b*10)*14+height)%height;
          const age=(t*3+f)%1;
          const x=edge(y)-5-age*(22+60*b);
          c.globalAlpha=(1-age)*.8;
          c.fillStyle=d>.6?'#ffdf87':'#ee8640';
          c.beginPath();c.arc(x,y-age*(12+15*d),.9+d*1.7,0,Math.PI*2);c.fill();
        }
        c.restore();
      }
      frame=requestAnimationFrame(paint);
    }
    document.body.append(canvas);
    events.forEach(e=>window.addEventListener(e,cleanup,{capture:true,passive:true}));
    document.addEventListener('visibilitychange',visibility);
    motion.addEventListener?.('change',cleanup,{once:true});
    timer=setTimeout(cleanup,1850);
    paint(begin);
  }
  // Runs at the first available paint, skips background/reduced-motion visits and never delays the document.
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

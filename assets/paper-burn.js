/* Hero-only 2-second cinematic paper burn. No external media, blocking, or layout changes. */
(() => {
  'use strict';
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  function start(){
    if(motion.matches||document.hidden||scrollY>8||document.querySelector('.bu-paper-burn'))return;
    const hero=document.querySelector('body[data-bu-glass="home"] .hero');
    if(!hero)return;
    const width=hero.clientWidth,height=hero.clientHeight;
    if(width<50||height<50)return;
    const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{alpha:true});
    if(!c)return;
    const ratio=Math.min(devicePixelRatio||1,1.5,1400/width,1000/height);
    canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(height*ratio);
    canvas.className='bu-paper-burn';canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:90;pointer-events:none;display:block;border-radius:inherit;contain:strict;';
    c.setTransform(ratio,0,0,ratio,0,0);
    let seed=7283;
    const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
    // Realistic fine paper grain: prepare once, not every animation frame.
    const surface=document.createElement('canvas'),s=surface.getContext('2d');
    if(!s)return;
    surface.width=Math.ceil(width*ratio);surface.height=Math.ceil(height*ratio);
    s.setTransform(ratio,0,0,ratio,0,0);
    const base=s.createLinearGradient(0,0,width,height);
    base.addColorStop(0,'#b69a70');base.addColorStop(.22,'#e1cba5');base.addColorStop(.55,'#f2dfb8');base.addColorStop(1,'#c4a778');
    s.fillStyle=base;s.fillRect(0,0,width,height);
    for(let i=0;i<Math.min(13000,width*height/20);i++){
      const x=rand()*width,y=rand()*height,l=.4+rand()*3;
      s.fillStyle=rand()<.5?'rgba(94,62,28,.075)':'rgba(255,249,219,.15)';
      s.fillRect(x,y,l,.5+rand()*.6);
    }
    const vignette=s.createRadialGradient(width*.5,height*.46,Math.min(width,height)*.17,width*.5,height*.46,Math.hypot(width,height)*.56);
    vignette.addColorStop(0,'rgba(255,240,207,0)');vignette.addColorStop(1,'rgba(68,39,19,.25)');
    s.fillStyle=vignette;s.fillRect(0,0,width,height);
    s.textAlign='center';s.textBaseline='middle';s.fillStyle='#765137';
    s.font='600 '+Math.min(24,Math.max(15,width*.044))+'px Georgia, serif';s.fillText('BHARAT UNFOLDED',width*.5,height*.45);
    s.font='italic '+Math.min(14,Math.max(10,width*.028))+'px Georgia, serif';s.fillText('Discover the incredible',width*.5,height*.45+26);
    // The irregular edge has stable high-frequency fiber texture and slow changing waves.
    const noise=Array.from({length:Math.ceil(height/3)+4},()=>rand()*2-1);
    const flames=Array.from({length:Math.min(44,Math.ceil(height/15))},(_,i)=>[i,rand(),rand(),rand(),rand()]);
    const embers=Array.from({length:32},()=>[rand(),rand(),rand(),rand()]);
    let ended=false,frame=0,timer=0,begin=performance.now();
    const events=['pointerdown','keydown','wheel','touchstart','resize','scroll','pagehide'];
    const cleanup=()=>{
      if(ended)return;ended=true;cancelAnimationFrame(frame);clearTimeout(timer);canvas.remove();
      events.forEach(e=>window.removeEventListener(e,cleanup,true));
      document.removeEventListener('visibilitychange',visibility);motion.removeEventListener?.('change',cleanup);
    };
    const visibility=()=>{if(document.hidden)cleanup();};
    function paint(timestamp){
      if(ended)return;
      const t=Math.max(0,Math.min(1,(timestamp-begin)/2000));
      if(t>=1){cleanup();return;}
      const p=t<.08?t*.65: .052+(t-.08)/.92*.948;
      const travel=-70+(width+140)*p;
      const edge=y=>{
        const yy=Math.max(0,Math.min(height,y))/3,k=Math.floor(yy),f=yy-k;
        return travel+(y/height-.51)*Math.min(width*.20,105)+17*Math.sin(y*.036+t*5)
         +8*Math.sin(y*.093-t*9)+3*Math.sin(y*.21+t*13)+4*(noise[k]*(1-f)+noise[k+1]*f);
      };
      const trace=(offset=0)=>{
        c.beginPath();c.moveTo(edge(0)+offset,0);
        for(let y=3;y<height;y+=3)c.lineTo(edge(y)+offset,y);
        c.lineTo(edge(height)+offset,height);
      };
      c.clearRect(0,0,width,height);
      // Paper remains on the right of a torn, carbonised edge; transparent left reveals ONLY the hero.
      c.save();trace();c.lineTo(width+80,height);c.lineTo(width+80,0);c.closePath();c.clip();
      c.drawImage(surface,0,0,width,height);
      // Feathered scorched edge, burnt brown into black, built from continuous gradient strips.
      for(let y=0;y<height;y+=3){
        const x=edge(y+1.5),spread=17+6*Math.sin(y*.071+t*3)+4*Math.sin(y*.23);
        const g=c.createLinearGradient(x,y,x+spread,y);
        g.addColorStop(0,'#210e08');g.addColorStop(.12,'#331406');g.addColorStop(.36,'#53250d');g.addColorStop(.62,'rgba(120,61,18,.8)');g.addColorStop(1,'rgba(140,74,18,0)');
        c.fillStyle=g;c.fillRect(x-3,y,spread+3,3.2);
      }
      c.restore();
      // Warm glow follows the exact jagged edge; dark charcoal fibers remain visible.
      c.save();
      trace(0);c.strokeStyle='rgba(255,99,16,.65)';c.lineWidth=2.8;c.lineJoin='round';c.shadowColor='#ff641c';c.shadowBlur=11;c.stroke();
      trace(0);c.shadowBlur=0;c.strokeStyle='#ffce79';c.lineWidth=.9;c.stroke();
      c.restore();
      if(t>.04&&t<.98){
        // A few irregular flames curl upward from the glowing edge. Gradients fade like fire, not solid ribbons.
        const step=height/flames.length;
        for(const [i,a,b,d,f] of flames){
          const y=(i+.5+(a-.5)*.65)*step;
          const mod=.4+.6*Math.abs(Math.sin(t*19+f*17));
          const x=edge(y),h=(12+24*b)*mod,lean=4+13*d;
          if(x<-45||x>width+30)continue;
          c.save();
          const g=c.createLinearGradient(x,y+2,x-lean,y-h);
          g.addColorStop(0,'rgba(255,235,169,.98)');g.addColorStop(.23,'rgba(255,175,51,.97)');g.addColorStop(.55,'rgba(248,80,12,.82)');g.addColorStop(1,'rgba(181,32,5,0)');
          c.fillStyle=g;c.beginPath();c.moveTo(x+3,y+6);
          c.bezierCurveTo(x-11*mod,y-1,x-4-lean,y-h*.64,x-lean+Math.sin(t*14+i)*5,y-h);
          c.bezierCurveTo(x-1,y-h*.68,x+10*mod,y-h*.32,x+3,y+6);c.fill();
          c.restore();
        }
        // Soft wisps above the fire, then glowing floating embers.
        for(const [a,b,d,f] of embers){
          const age=(t*2.8+f)%1,y=a*height-age*(35+60*b),x=edge(Math.max(0,Math.min(height,y+age*(35+60*b))))-age*(25+75*d);
          if(x<0||x>width||y<0||y>height)continue;
          if(a<.25){const r=8+age*18,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(78,63,55,'+(.13*(1-age))+')');g.addColorStop(1,'rgba(78,63,55,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
          c.save();c.globalAlpha=(1-age)*.88;c.fillStyle=b>.6?'#fff3b0':'#ff853c';c.shadowColor='#ff922c';c.shadowBlur=5;
          c.beginPath();c.ellipse(x,y,.6+b*1.1,.8+d*1.3,-.3,0,Math.PI*2);c.fill();c.restore();
        }
      }
      frame=requestAnimationFrame(paint);
    }
    hero.append(canvas);
    events.forEach(e=>window.addEventListener(e,cleanup,{capture:true,passive:true}));
    document.addEventListener('visibilitychange',visibility);
    motion.addEventListener?.('change',cleanup,{once:true});timer=setTimeout(cleanup,2200);
    paint(begin);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();

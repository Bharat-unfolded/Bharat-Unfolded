/* Lightweight, scroll-aware 3D egg preview for the homepage creative tool. */
(()=>{
 const canvas=document.querySelector('.bu-drone-preview');if(!canvas)return;
 const area=canvas.parentElement,card=area.closest('.bu-drone-card'),ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let width=0,height=0,dpr=1,seen=false,scrolling=false,frame=0,scrollTimer=0,last=0,elapsed=0,previous=0;
 let goalX=0,goalY=0,px=0,py=0;
 const golden=Math.PI*(3-Math.sqrt(5)),points=[];
 for(let i=0;i<232;i++){
  const y=1-2*(i+.5)/232,ring=Math.sqrt(1-y*y),a=i*golden,egg=1-.17*y;
  points.push({x:Math.cos(a)*ring*egg,y:y*1.13,z:Math.sin(a)*ring*egg,gold:i%5!==0&&i%7!==0});
 }
 const rgb=(gold,alpha)=>gold?'rgba(255,221,155,'+alpha+')':'rgba(124,242,225,'+alpha+')';
 function resize(){
  const r=area.getBoundingClientRect(),nextW=Math.max(1,Math.round(r.width)),nextH=Math.max(1,Math.round(r.height));
  const ndpr=Math.min(devicePixelRatio||1,innerWidth<=700?1:1.5);
  if(nextW===width&&nextH===height&&ndpr===dpr)return;
  width=nextW;height=nextH;dpr=ndpr;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  draw(elapsed);
 }
 function draw(t){
  if(!width||!height)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  px+=(goalX-px)*.1;py+=(goalY-py)*.1;
  const radius=Math.min(width*.25,height*.345),travel=Math.max(0,width*.5-radius*1.35-8),cx=width*.5+Math.sin(t*.61)*travel+px*Math.min(10,width*.02),cy=height*.50+Math.cos(t*.81)*height*.06+py*height*.045;
  const yaw=t*.76+px*.55,roll=.36*Math.sin(t*.54)+px*.12,tilt=.14*Math.sin(t*.7)+py*.24;
  const cyaw=Math.cos(yaw),syaw=Math.sin(yaw),cr=Math.cos(roll),sr=Math.sin(roll),ct=Math.cos(tilt),st=Math.sin(tilt);
  ctx.save();
  const halo=ctx.createRadialGradient(cx,cy,radius*.1,cx,cy,radius*1.7);halo.addColorStop(0,'rgba(110,240,212,.15)');halo.addColorStop(.55,'rgba(232,188,114,.12)');halo.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
  for(let i=0;i<2;i++){
   ctx.beginPath();ctx.ellipse(cx,cy,radius*(1.55+i*.21),radius*(.55+i*.12),i===0?-.43+Math.sin(t*.23)*.18:.68+Math.sin(t*.19)*.12,0,Math.PI*2);ctx.strokeStyle=i?'rgba(255,211,146,.30)':'rgba(146,247,226,.28)';ctx.lineWidth=.8;ctx.stroke();
  }
  const projected=[];
  for(const p of points){
   const x=p.x*cyaw-p.z*syaw,z=p.x*syaw+p.z*cyaw,y=p.y*ct-z*st,depth=p.y*st+z*ct;
   const X=x*cr-y*sr,Y=x*sr+y*cr,perspective=1/(1-depth*.20),front=(depth+1.4)/2.8;
   projected.push({x:cx+X*radius*perspective,y:cy+Y*radius*perspective,z:depth,front,scale:perspective,gold:p.gold});
  }
  projected.sort((a,b)=>a.z-b.z);
  for(const p of projected){
   const bright=Math.max(.26,Math.min(1,.36+p.front*.79)),size=Math.max(1.02,Math.min(3.1,(radius/68)*(.87+p.front*.72)*p.scale));
   ctx.fillStyle=rgb(p.gold,bright);ctx.beginPath();ctx.arc(p.x,p.y,size,0,Math.PI*2);ctx.fill();
  }
  for(let i=0;i<7;i++){const a=t*.75+i*Math.PI*2/7,rx=radius*1.57,ry=radius*.55,ox=Math.cos(a)*rx,oy=Math.sin(a)*ry,ang=-.43,s=Math.sin(ang),c=Math.cos(ang);ctx.beginPath();ctx.arc(cx+ox*c-oy*s,cy+ox*s+oy*c,1.5+(i%2)*.4,0,Math.PI*2);ctx.fillStyle=rgb(i%2===0,.88);ctx.fill();}
  ctx.restore();
 }
 function active(){return seen&&!document.hidden&&!scrolling&&!reduced.matches}
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;previous=0}
 function animate(ts){frame=0;if(!active())return;const ms=innerWidth<=700?55:42;if(!previous)previous=ts;if(ts-last>=ms){elapsed+=Math.min(.10,(ts-previous)/1000);draw(elapsed);last=ts;previous=ts;}frame=requestAnimationFrame(animate)}
 function update(){if(active()){if(!frame)frame=requestAnimationFrame(animate)}else stop()}
 if('IntersectionObserver'in window)new IntersectionObserver(e=>{seen=e.some(r=>r.isIntersecting);update()},{threshold:.15}).observe(area);else{seen=true;update()}
 if('ResizeObserver'in window)new ResizeObserver(resize).observe(area);else addEventListener('resize',resize,{passive:true});
 card?.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();goalX=Math.max(-1,Math.min(1,(e.clientX-r.left-r.width*.5)/(r.width*.5)));goalY=Math.max(-1,Math.min(1,(e.clientY-r.top-r.height*.5)/(r.height*.5)))},{passive:true});
 card?.addEventListener('pointerleave',()=>{goalX=goalY=0},{passive:true});
 addEventListener('scroll',()=>{if(!seen)return;scrolling=true;stop();clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{scrolling=false;update()},160)},{passive:true});
 document.addEventListener('visibilitychange',update);reduced.addEventListener?.('change',()=>{draw(elapsed);update()});
 area.classList.add('bu-preview-ready');resize();draw(0);
})();
// ASMET Sunrise. The original mark provides the silhouettes and the moonstone engraving.
(() => {
  const root = document.documentElement;
  const opening = document.getElementById('opening');
  const skip = document.getElementById('skip-opening');
  const replay = document.querySelector('.replay');
  const canvas = opening.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const logo = new Image();
  logo.src = 'assets/asmet-static.png';
  const PI = Math.PI, tau = PI*2;
  const clamp = x => Math.min(1,Math.max(0,x));
  const phase = (t,a,b) => clamp((t-a)/(b-a));
  const smooth = x => x*x*(3-2*x);
  const ease = (t,a,b) => smooth(phase(t,a,b));
  const out = (t,a,b) => 1-(1-phase(t,a,b))**3;
  const mix = (a,b,k) => a+(b-a)*k;
  const ready = img => img.complete && img.naturalWidth>0;
  const layers = [...document.querySelectorAll('header,main,footer,.skip')];
  const entrance = [...document.querySelectorAll('.top,.voice-layout>*')];
  let w,h,dpr,unit,cx,cy,photo,frame,deadline,playing=false,started=null,manual=false;
  let gold,ornaments;
  const letters = [[43,45],[88,38],[126,62],[188,37],[225,39]];
  const rays = [
    [104,103,20,103,28,84],[112,89,53,55,67,43],[129,77,96,27,113,21],
    [154,73,145,15,163,15],[180,77,196,21,213,27],[197,89,242,43,255,55],[205,103,281,84,289,103]
  ];
  const sparks = Array.from({length:96},(_,i)=>({
    u:((i*97.346)%101)/101,v:((i*43.228)%79)/79,phase:i*5.21,r:.45+(i%5)*.16
  }));
  function surface(width,height) {
    const layer=document.createElement('canvas');
    layer.width=width;layer.height=height;
    return layer.getContext('2d');
  }
  // Keep the negative spaces in the logo. Change the material only in the intro.
  function gild() {
    const g=surface(310,325);
    g.drawImage(logo,0,0);
    g.globalCompositeOperation='source-in';
    const metal=g.createLinearGradient(0,0,80,310);
    [[0,'#f3ad3b'],[.23,'#ffd47e'],[.38,'#fff8ce'],[.49,'#f5ce84'],
      [.53,'#cb8c39'],[.68,'#ffe0a1'],[.83,'#ba792c'],[1,'#ffdc87']].forEach(([stop,color])=>metal.addColorStop(stop,color));
    g.fillStyle=metal;g.fillRect(0,0,310,325);
    return g.canvas;
  }
  // Etched lotus petals on concentric bands, cached once rather than redrawn every frame.
  function engrave() {
    const g=surface(1600,1600);
    g.translate(800,800);g.scale(2,2);
    g.strokeStyle='#edbc68';g.lineWidth=.6;
    for(const r of [189,193,206,256,259,269,289,300,304,381,388]) {
      g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
    }
    for(let i=0;i<144;i++){
      g.rotate(tau/144);
      g.beginPath();g.moveTo(0,195);g.lineTo(0,i%3===0?204:199);g.stroke();
      if(i%4===0){
        g.beginPath();
        g.moveTo(0,206);g.bezierCurveTo(-36,224,-10,240,0,256);g.bezierCurveTo(10,240,36,224,0,206);
        g.moveTo(0,214);g.quadraticCurveTo(19,222,0,246);g.quadraticCurveTo(-19,222,0,214);g.stroke();
        g.beginPath();g.moveTo(0,304);g.quadraticCurveTo(-52,328,0,381);g.quadraticCurveTo(52,328,0,304);g.stroke();
        g.beginPath();g.moveTo(0,313);g.quadraticCurveTo(-32,334,0,370);g.quadraticCurveTo(32,334,0,313);g.stroke();
      }
      g.beginPath();g.moveTo(0,270);g.lineTo(6,279);g.lineTo(0,288);g.lineTo(-6,279);g.closePath();g.stroke();
    }
    return g.canvas;
  }
  function resize(){
    w=canvas.clientWidth;h=canvas.clientHeight;
    dpr=Math.min(devicePixelRatio||1,2,2300/Math.max(1,w,h));
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    unit=Math.min(w/508,h/625,1.16);
    cx=w/2;cy=h*.468;
    // The light opens from the emblem's own sun, so the page is revealed from the centre.
    photo={x:cx,y:cy-70*unit,scale:unit};
  }
  function glow(x,y,r,colour,opacity=1){
    if(r<=0||opacity<=0)return;
    ctx.save();ctx.globalAlpha*=opacity;
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,colour);g.addColorStop(1,'rgba(255,158,31,0)');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.restore();
  }
  function star(x,y,r,strength) {
    if(strength<=0)return;
    ctx.save();ctx.translate(x,y);ctx.globalAlpha*=strength;
    glow(0,0,r*3,'#ffb446',.63);
    ctx.fillStyle='#fff1ac';
    ctx.beginPath();ctx.moveTo(-r*2.8,0);
    ctx.quadraticCurveTo(0,-.75,0,-r*1.2);ctx.quadraticCurveTo(0,-.75,r*2.8,0);
    ctx.quadraticCurveTo(0,.75,0,r*1.2);ctx.quadraticCurveTo(0,.75,-r*2.8,0);ctx.fill();
    ctx.restore();
  }
  function atmosphere(t,zoom) {
    ctx.save();ctx.translate(cx,cy);
    ctx.rotate(.022*t-.045);
    const side=Math.min(w*1.55,h*1.34,1240)*(1+.045*t+zoom*.6);
    ctx.globalAlpha=(.038+.076*ease(t,.05,1.5))*(1-zoom);
    ctx.drawImage(ornaments,-side/2,-side/2,side,side);
    ctx.restore();
    ctx.save();ctx.fillStyle='#ffda8b';
    for(const s of sparks){
      const r=s.r*(.7+.3*Math.sin(t*2+s.phase));
      ctx.globalAlpha=(.25+.23*Math.sin(s.phase+t*2))*(1-zoom);
      ctx.beginPath();ctx.arc(s.u*w+6*Math.sin(t+s.phase),s.v*h-10*t*s.r,r,0,tau);ctx.fill();
    }
    ctx.restore();
  }
  function stone(t) {
    const p=out(t,0,.52);
    ctx.save();
    ctx.strokeStyle='#ffe1a0';ctx.lineWidth=.95;
    ctx.beginPath();ctx.moveTo(154-149*p,167);ctx.lineTo(154+149*p,167);ctx.stroke();
    star(154,167,18,1-ease(t,.04,.56));
    for(const sign of [-1,1])star(154+sign*149*p,167,5,1-ease(t,.29,.62));
    ctx.translate(154,167);
    const sweep=ease(t,.18,1.15);
    if(sweep>0 && gold){
      ctx.save();
      ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,156,0,sweep*PI/2);
      ctx.lineTo(0,0);ctx.arc(0,0,156,PI-sweep*PI/2,PI);ctx.closePath();ctx.clip();
      ctx.drawImage(gold,0,167,310,152,-154,0,310,152);
      ctx.restore();
    }
    for(const [i,r] of [150,137,106,77].entries()){
      const angle=PI*.5*ease(t,.1+i*.064,1.04+i*.065);
      if(!angle)continue;
      ctx.strokeStyle=i===0?'#ffd988':'#ffecac';
      ctx.lineWidth=i===0?1.2:.8;
      ctx.beginPath();ctx.arc(0,0,r,0,angle);ctx.stroke();
      ctx.beginPath();ctx.arc(0,0,r,PI-angle,PI);ctx.stroke();
      for(const sign of [-1,1])star(sign*r*Math.cos(angle),r*Math.sin(angle),7-i,1-ease(t,1,1.32));
    }
    // The inner ring of the moonstone holds the deep green of the page.
    ctx.save();
    ctx.beginPath();ctx.arc(0,0,74.5,0,PI);ctx.closePath();ctx.clip();
    ctx.globalAlpha*=ease(t,.5,1.14);
    ctx.fillStyle='#0c3529';ctx.fillRect(-76,0,152,76);
    ctx.restore();ctx.restore();
  }
  function emblem(t) {
    stone(t);
    if(gold)for(const [i,[x,width]] of letters.entries()){
      const p=out(t,.51+.09*i,1.07+.09*i);
      if(!p)continue;
      ctx.save();ctx.beginPath();ctx.rect(x,107,width,59);ctx.clip();ctx.globalAlpha*=p;
      ctx.drawImage(gold,x,107,width,59,x,107+59*(1-p),width,59);ctx.restore();
    }
    const sun=out(t,1,1.74);
    if(sun>0){
      ctx.save();ctx.beginPath();ctx.rect(97,72,115,33);ctx.clip();
      const center=154-sun*28;
      const g=ctx.createLinearGradient(0,77,0,105);
      g.addColorStop(0,'#fff5b9');g.addColorStop(.5,'#ffbc4c');g.addColorStop(1,'#ff8f1e');
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(154,center,48,0,tau);ctx.fill();ctx.restore();
      glow(154,98,134,'#ffb23b',sun*.27);
    }
    for(const [i,[x,y,x1,y1,x2,y2]] of rays.entries()){
      const a=1.22+Math.abs(i-3)*.08;
      const p=out(t,a,a+.52);if(!p)continue;
      ctx.save();ctx.translate(x,y);ctx.scale(p,p);ctx.beginPath();ctx.moveTo(0,0);
      ctx.lineTo(x1-x,y1-y);ctx.lineTo(x2-x,y2-y);ctx.closePath();
      const g=ctx.createLinearGradient(0,0,x1-x,y1-y);
      g.addColorStop(0,'#ff9d25');g.addColorStop(1,'#ffde86');
      ctx.fillStyle=g;ctx.fill();ctx.restore();
    }
    star(154,103,12,ease(t,1,1.22)*(1-ease(t,1.22,1.86)));
    const label=ease(t,1.39,2.02);
    ctx.save();ctx.globalAlpha*=label;
    ctx.translate(154,358+(1-label)*9);ctx.fillStyle='#ffe6af';ctx.textAlign='center';
    ctx.font='500 14px Outfit, Arial, sans-serif';
    [...'SRI LANKA'].forEach((c,i)=>ctx.fillText(c,(i-4)*(17+6*(1-label)),0));
    for(const sign of [-1,1]){
      ctx.fillRect(sign*91,-5,sign*38*label,.8);
      star(sign*91,-5,2,.88);
    }
    ctx.restore();
  }
  // The sun opens into the page's own cream background.
  function portal(t,x,y,scale) {
    const p=ease(t,2.48,3.39);
    const start=ease(t,2.19,2.62);
    const radius=16*scale*start+Math.hypot(w,h)*1.05*p**2.45;
    if(radius<.01)return;
    ctx.save();
    ctx.beginPath();ctx.arc(x,y,radius,0,tau);ctx.clip();
    ctx.fillStyle='#fff5c2';ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=ease(t,2.42,2.91);
    ctx.fillStyle='#fffdf7';ctx.fillRect(0,0,w,h);
    ctx.restore();
    const light=start*(1-ease(t,2.74,3.31));
    glow(x,y,(160+650*p)*scale,'#ffb338',.76*light);
    glow(x,y,(45+220*p)*scale,'#fff6bb',light);
    star(x,y,26*scale,light);
    if(radius>10){
      ctx.save();ctx.globalAlpha=light*.65;ctx.lineWidth=2;
      ctx.strokeStyle='#ffe5a0';ctx.beginPath();ctx.arc(x,y,radius,0,tau);ctx.stroke();ctx.restore();
    }
  }
  function draw(t){
    if(!gold && ready(logo)) gold=gild();
    const zoom=ease(t,2.31,3.09);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    atmosphere(t,zoom);
    const scale=unit*(.92+.08*out(t,0,2.3));
    const travel=ease(t,2.54,3.20);
    const x=mix(cx,photo.x,travel),y=mix(cy-70*scale,photo.y,travel);
    if(zoom<1){
      ctx.save();ctx.translate(x,y);
      ctx.scale(scale*(1+zoom**2*2),scale*(1+zoom**2*2));ctx.translate(-154,-97);
      ctx.globalAlpha=1-ease(t,2.54,2.93);
      emblem(t);ctx.restore();
    }
    portal(t,x,y,scale);
    opening.style.opacity=1-ease(t,3.2,3.56);
    skip.style.opacity=1-ease(t,2.55,3.06);
    opening.style.pointerEvents=t>3.5?'none':'';
    for(const [i,el] of entrance.entries()){
      const p=out(t,3.14+i*.075,3.64+i*.075);
      el.style.opacity=p;
      el.style.transform='translateY('+((i===0?-14:21)*(1-p))+'px)';
    }
  }
  function finish(){
    clearTimeout(window.openingTimeout);clearTimeout(deadline);cancelAnimationFrame(frame);
    playing=false;
    root.classList.remove('sunrise','playing');
    layers.forEach(el=>el.inert=false);
    entrance.forEach(el=>{el.style.removeProperty('opacity');el.style.removeProperty('transform')});
    window.removeEventListener('resize',resize);
    document.removeEventListener('keydown',keys);
    canvas.width=canvas.height=0;
    ornaments=null;
    if(manual||document.activeElement===skip) document.querySelector('.brand').focus({preventScroll:true});
  }
  function tick(now){
    if(!playing)return;
    if(started===null)started=now;
    const t=(now-started)/1000;
    try {
      draw(t);
      if(t>=4.04)finish();
      else frame=requestAnimationFrame(tick);
    }catch(err){finish();console.error(err)}
  }
  function keys(e){
    if(e.key==='Escape')finish();
    if(e.key==='Tab'){e.preventDefault();skip.focus({preventScroll:true})}
  }
  function play(requested=false){
    if(playing||reduced.matches||!ctx)return;
    manual=requested;playing=true;started=null;
    clearTimeout(window.openingTimeout);
    deadline=setTimeout(finish,5200);
    root.classList.add('sunrise','playing');
    if(requested){
      window.scrollTo({top:0,behavior:'instant'});
    }
    opening.style.opacity=skip.style.opacity=1;
    layers.forEach(el=>el.inert=true);
    ornaments=engrave();
    resize();
    window.addEventListener('resize',resize);
    document.addEventListener('keydown',keys);
    if(requested)skip.focus({preventScroll:true});
    if(requested){
      try{localStorage.setItem('asmet-sunrise','1')}catch{
        try{sessionStorage.setItem('asmet-sunrise','1')}catch{}
      }
    }
    frame=requestAnimationFrame(tick);
  }
  skip.onclick=finish;
  replay.onclick=()=>play(true);
  replay.hidden=!ctx;
  reduced.addEventListener('change',()=>{if(playing)finish()});
  window.addEventListener('pagehide',()=>{if(playing)finish()});
  if(root.classList.contains('sunrise')){
    if(reduced.matches||!ctx||window.scrollY>0)finish();
    else play();
  }
})();

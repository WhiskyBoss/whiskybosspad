(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});

  // GamesB shared engine: math, seeded RNG, audio synth, particles, canvas loop, DOM UI, persistence.
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function lerp(a,b,t){ return a+(b-a)*t; }
  function invLerp(a,b,v){ return a===b?0:(v-a)/(b-a); }
  function remap(v,a,b,c,d){ return c+(d-c)*clamp(invLerp(a,b,v),0,1); }
  function dist(x1,y1,x2,y2){ var dx=x2-x1,dy=y2-y1; return Math.sqrt(dx*dx+dy*dy); }
  function dist2(x1,y1,x2,y2){ var dx=x2-x1,dy=y2-y1; return dx*dx+dy*dy; }
  function angleTo(x1,y1,x2,y2){ return Math.atan2(y2-y1,x2-x1); }
  function angleDiff(a,b){ var d=(a-b)%(Math.PI*2); if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2; return d; }
  function deg(r){ return r*180/Math.PI; }
  function rad(d){ return d*Math.PI/180; }
  function sign(v){ return v>0?1:(v<0?-1:0); }
  function roundTo(v,n){ var p=Math.pow(10,n||0); return Math.round(v*p)/p; }
  function fmtTime(sec){ sec=Math.max(0,Math.floor(sec)); var m=Math.floor(sec/60),s=sec%60; return m+':'+(s<10?'0':'')+s; }
  function fmtNum(n){ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,','); }
  function pad(n,w){ var s=String(n); while(s.length<(w||2))s='0'+s; return s; }
  function hashStr(s){ var h=2166136261; s=String(s); for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; }
  function seededRng(seed){
    var a=(typeof seed==='string'?hashStr(seed):(seed>>>0))||1;
    return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
  }
  function rngRange(rng,a,b){ return a+rng()*(b-a); }
  function rngInt(rng,a,b){ return Math.floor(rngRange(rng,a,b+1)); }
  function rngPick(rng,arr){ return arr[Math.floor(rng()*arr.length)]; }
  function shuffle(rng,arr){ var a=arr.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(rng()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } return a; }
  function weightedPick(rng,items,weightFn){
    var total=0,i; for(i=0;i<items.length;i++)total+=Math.max(0,weightFn(items[i],i));
    if(total<=0)return items[0]; var r=rng()*total;
    for(i=0;i<items.length;i++){ r-=Math.max(0,weightFn(items[i],i)); if(r<=0)return items[i]; }
    return items[items.length-1];
  }
  function easeLinear(t){ return t; }
  function easeInQuad(t){ return t*t; }
  function easeOutQuad(t){ return 1-(1-t)*(1-t); }
  function easeInOutQuad(t){ return t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2; }
  function easeInCubic(t){ return t*t*t; }
  function easeOutCubic(t){ return 1-Math.pow(1-t,3); }
  function easeInOutCubic(t){ return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; }
  function easeOutBack(t){ var c=1.70158; return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2); }
  function easeOutElastic(t){ if(t===0||t===1)return t; return Math.pow(2,-10*t)*Math.sin((t*10-0.75)*(2*Math.PI/3))+1; }
  function easeOutBounce(t){ var n=7.5625,d=2.75; if(t<1/d)return n*t*t; if(t<2/d)return n*(t-=1.5/d)*t+0.75; if(t<2.5/d)return n*(t-=2.25/d)*t+0.9375; return n*(t-=2.625/d)*t+0.984375; }
  var EASINGS={linear:easeLinear,inQuad:easeInQuad,outQuad:easeOutQuad,inOutQuad:easeInOutQuad,inCubic:easeInCubic,outCubic:easeOutCubic,inOutCubic:easeInOutCubic,outBack:easeOutBack,outElastic:easeOutElastic,outBounce:easeOutBounce};
  function Vec(x,y){ this.x=x||0; this.y=y||0; }
  Vec.prototype.add=function(v){ return new Vec(this.x+v.x,this.y+v.y); };
  Vec.prototype.sub=function(v){ return new Vec(this.x-v.x,this.y-v.y); };
  Vec.prototype.scale=function(s){ return new Vec(this.x*s,this.y*s); };
  Vec.prototype.len=function(){ return Math.sqrt(this.x*this.x+this.y*this.y); };
  Vec.prototype.norm=function(){ var l=this.len()||1; return new Vec(this.x/l,this.y/l); };
  Vec.prototype.dot=function(v){ return this.x*v.x+this.y*v.y; };
  Vec.prototype.rotate=function(a){ var c=Math.cos(a),s=Math.sin(a); return new Vec(this.x*c-this.y*s,this.x*s+this.y*c); };
  Vec.prototype.clone=function(){ return new Vec(this.x,this.y); };
  function ParticlePool(cap){
    this.cap=cap||600; this.items=[];
  }
  ParticlePool.prototype.spawn=function(o){
    if(this.items.length>=this.cap)this.items.shift();
    this.items.push({x:o.x||0,y:o.y||0,vx:o.vx||0,vy:o.vy||0,life:o.life||1,maxLife:o.life||1,size:o.size||3,color:o.color||'#fff',grav:o.grav||0,drag:o.drag==null?0.98:o.drag,shape:o.shape||'circle',rot:o.rot||0,vr:o.vr||0});
  };
  ParticlePool.prototype.burst=function(x,y,n,opts){
    opts=opts||{}; var rng=opts.rng||Math.random;
    for(var i=0;i<n;i++){ var a=rng()*Math.PI*2,sp=(opts.speed||90)*(0.3+rng()*0.9);
      this.spawn({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(opts.up||0),life:(opts.life||0.8)*(0.5+rng()),size:(opts.size||3)*(0.5+rng()),color:Array.isArray(opts.color)?opts.color[Math.floor(rng()*opts.color.length)]:(opts.color||'#fff'),grav:opts.grav||0,shape:opts.shape||'circle',rot:rng()*6.28,vr:(rng()-0.5)*8}); }
  };
  ParticlePool.prototype.update=function(dt){
    for(var i=this.items.length-1;i>=0;i--){ var p=this.items[i]; p.life-=dt; if(p.life<=0){ this.items.splice(i,1); continue; }
      p.vy+=p.grav*dt; var dr=Math.pow(p.drag,dt*60); p.vx*=dr; p.vy*=dr; p.x+=p.vx*dt; p.y+=p.vy*dt; p.rot+=p.vr*dt; }
  };
  ParticlePool.prototype.draw=function(ctx){
    for(var i=0;i<this.items.length;i++){ var p=this.items[i]; ctx.save(); ctx.globalAlpha=clamp(p.life/p.maxLife,0,1); ctx.fillStyle=p.color; ctx.translate(p.x,p.y); ctx.rotate(p.rot);
      if(p.shape==='rect')ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.6);
      else if(p.shape==='line'){ ctx.strokeStyle=p.color; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-p.size,0); ctx.lineTo(p.size,0); ctx.stroke(); }
      else if(p.shape==='spark'){ ctx.beginPath(); ctx.moveTo(0,-p.size*1.6); ctx.lineTo(p.size*0.5,0); ctx.lineTo(0,p.size*1.6); ctx.lineTo(-p.size*0.5,0); ctx.closePath(); ctx.fill(); }
      else { ctx.beginPath(); ctx.arc(0,0,p.size,0,Math.PI*2); ctx.fill(); }
      ctx.restore(); }
  };
  ParticlePool.prototype.clear=function(){ this.items.length=0; };
  function FloatTexts(){ this.items=[]; }
  FloatTexts.prototype.add=function(x,y,text,color,size){ this.items.push({x:x,y:y,text:String(text),color:color||'#fff',size:size||16,life:1.4,max:1.4}); };
  FloatTexts.prototype.update=function(dt){ for(var i=this.items.length-1;i>=0;i--){ var t=this.items[i]; t.life-=dt; t.y-=34*dt; if(t.life<=0)this.items.splice(i,1); } };
  FloatTexts.prototype.draw=function(ctx){ ctx.save(); ctx.textAlign='center'; for(var i=0;i<this.items.length;i++){ var t=this.items[i]; ctx.globalAlpha=clamp(t.life/t.max,0,1); ctx.font='700 '+t.size+'px system-ui,sans-serif'; ctx.fillStyle=t.color; ctx.fillText(t.text,t.x,t.y); } ctx.restore(); };
  function TweenManager(){ this.items=[]; }
  TweenManager.prototype.to=function(obj,key,to,dur,ease,onDone){ this.items.push({obj:obj,key:key,from:obj[key],to:to,dur:dur||0.5,t:0,ease:EASINGS[ease]||easeOutCubic,onDone:onDone}); };
  TweenManager.prototype.update=function(dt){ for(var i=this.items.length-1;i>=0;i--){ var tw=this.items[i]; tw.t+=dt; var k=clamp(tw.t/tw.dur,0,1); tw.obj[tw.key]=lerp(tw.from,tw.to,tw.ease(k)); if(k>=1){ this.items.splice(i,1); if(tw.onDone)tw.onDone(); } } };
  // ---- Audio synth (guarded; created lazily on first user gesture) ----
  function AudioEngine(){
    this.ctx=null; this.master=null; this.muted=false; this.volume=0.7;
  }
  AudioEngine.prototype.ensure=function(){
    if(this.ctx){ if(this.ctx.state==='suspended'&&this.ctx.resume)this.ctx.resume(); return true; }
    try{
      var AC=(typeof window!=='undefined')&&(window.AudioContext||window.webkitAudioContext);
      if(!AC)return false;
      this.ctx=new AC(); this.master=this.ctx.createGain(); this.master.gain.value=this.muted?0:this.volume;
      var comp=this.ctx.createDynamicsCompressor(); this.master.connect(comp); comp.connect(this.ctx.destination);
      return true;
    }catch(e){ return false; }
  };
  AudioEngine.prototype.setMuted=function(m){ this.muted=!!m; if(this.master)this.master.gain.value=m?0:this.volume; };
  AudioEngine.prototype.tone=function(freq,dur,type,vol,when,slideTo){
    if(!this.ensure())return; var t=this.ctx.currentTime+(when||0);
    var o=this.ctx.createOscillator(),g=this.ctx.createGain();
    o.type=type||'sine'; o.frequency.setValueAtTime(Math.max(20,freq),t);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(20,slideTo),t+dur);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||0.18,t+0.012);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t+dur+0.05);
  };
  AudioEngine.prototype.noise=function(dur,vol,filterFreq,when,type){
    if(!this.ensure())return; var t=this.ctx.currentTime+(when||0);
    var len=Math.max(1,Math.floor(this.ctx.sampleRate*dur));
    var buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    var src=this.ctx.createBufferSource(); src.buffer=buf;
    var f=this.ctx.createBiquadFilter(); f.type=type||'bandpass'; f.frequency.value=filterFreq||1200; f.Q.value=0.9;
    var g=this.ctx.createGain(); g.gain.setValueAtTime(vol||0.15,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t);
  };
  AudioEngine.prototype.chord=function(freqs,dur,type,vol){ for(var i=0;i<freqs.length;i++)this.tone(freqs[i],dur,type||'triangle',(vol||0.12)/Math.sqrt(freqs.length),i*0.012); };
  AudioEngine.prototype.arp=function(freqs,step,type,vol){ for(var i=0;i<freqs.length;i++)this.tone(freqs[i],step*1.8,type||'triangle',vol||0.14,i*step); };
  AudioEngine.prototype.click=function(){ this.tone(880,0.06,'square',0.05); };
  AudioEngine.prototype.success=function(){ this.arp([523.25,659.25,783.99,1046.5],0.09,'triangle',0.14); };
  AudioEngine.prototype.fail=function(){ this.tone(220,0.28,'sawtooth',0.08,0,110); };
  AudioEngine.prototype.slash=function(perfect){ this.noise(0.14,perfect?0.22:0.14,perfect?3400:2200); this.tone(perfect?1560:980,0.12,'triangle',0.08,0,perfect?620:420); };
  AudioEngine.prototype.dispose=function(){ if(this.ctx&&this.ctx.close){ try{ this.ctx.close(); }catch(e){} } this.ctx=null; this.master=null; };
  function noteFreq(midi){ return 440*Math.pow(2,(midi-69)/12); }
  // ---- Persistence helpers over ctx.storage / WBP.storage ----
  function makeStore(ctx,prefix){
    var mem={};
    function backend(){
      if(ctx&&ctx.storage)return ctx.storage;
      if(WBP.storage)return WBP.storage;
      return null;
    }
    return {
      get:function(key,def){
        try{ var b=backend(); if(b&&b.get){ var v=b.get(prefix+key,def); return v==null?def:v; } }catch(e){}
        return Object.prototype.hasOwnProperty.call(mem,key)?mem[key]:def;
      },
      set:function(key,val){
        mem[key]=val;
        try{ var b=backend(); if(b&&b.set)b.set(prefix+key,val); }catch(e){}
      }
    };
  }
  // ---- DOM helpers (only called from open(), never at load) ----
  function el(tag,cls,text){
    var n=document.createElement(tag); if(cls)n.className=cls;
    if(text!=null)n.textContent=text; return n;
  }
  function btn(label,cls,fn){
    var b=el('button','gb-btn '+(cls||''),label); b.type='button';
    b.addEventListener('click',function(ev){ ev.preventDefault(); fn&&fn(ev); });
    return b;
  }
  function slider(label,min,max,step,val,fmt,onInput){
    var wrap=el('label','gb-slider');
    var lab=el('span','gb-slider-label',label);
    var input=document.createElement('input'); input.type='range'; input.min=min; input.max=max; input.step=step; input.value=val;
    var out=el('span','gb-slider-val',fmt?fmt(val):String(val));
    input.addEventListener('input',function(){ var v=parseFloat(input.value); out.textContent=fmt?fmt(v):String(v); onInput&&onInput(v); });
    wrap.appendChild(lab); wrap.appendChild(input); wrap.appendChild(out);
    wrap._input=input; wrap._out=out;
    wrap.set=function(v){ input.value=v; out.textContent=fmt?fmt(v):String(v); };
    return wrap;
  }
  function selectBox(label,options,val,onChange){
    var wrap=el('label','gb-select'); wrap.appendChild(el('span','gb-slider-label',label));
    var s=document.createElement('select');
    options.forEach(function(o){ var op=document.createElement('option'); op.value=o.value; op.textContent=o.label; if(String(o.value)===String(val))op.selected=true; s.appendChild(op); });
    s.addEventListener('change',function(){ onChange&&onChange(s.value); });
    wrap.appendChild(s); wrap._select=s; return wrap;
  }
  function statChip(label,value){
    var c=el('div','gb-chip'); c.appendChild(el('span','gb-chip-label',label));
    var v=el('span','gb-chip-val',String(value)); c.appendChild(v); c._val=v;
    c.set=function(x){ v.textContent=String(x); }; return c;
  }
  function panel(title,cls){
    var p=el('section','gb-panel '+(cls||''));
    if(title)p.appendChild(el('h3','gb-panel-title',title));
    return p;
  }
  function overlay(root,title,bodyHtml,buttons){
    var ov=el('div','gb-overlay'); var card=el('div','gb-overlay-card');
    card.appendChild(el('h2','gb-overlay-title',title));
    var body=el('div','gb-overlay-body'); body.innerHTML=bodyHtml||''; card.appendChild(body);
    var row=el('div','gb-btn-row');
    (buttons||[{label:'OK'}]).forEach(function(b){
      row.appendChild(btn(b.label,b.cls||'gb-btn-primary',function(){ ov.remove(); if(b.fn)b.fn(); }));
    });
    card.appendChild(row); ov.appendChild(card); root.appendChild(ov);
    return ov;
  }
  function toast(root,text){
    var t=el('div','gb-toast',text); root.appendChild(t);
    setTimeout(function(){ t.classList.add('gb-toast-out'); setTimeout(function(){ t.remove(); },350); },2200);
    return t;
  }
  // Canvas setup with DPR scaling + resize observer; returns handle with destroy().
  function makeCanvas(parent,cls){
    var canvas=document.createElement('canvas'); canvas.className='gb-canvas '+(cls||'');
    canvas.setAttribute('tabindex','0'); parent.appendChild(canvas);
    var handle={canvas:canvas,ctx:canvas.getContext('2d'),w:800,h:500,dpr:1,ro:null};
    function resize(){
      var r=parent.getBoundingClientRect();
      handle.w=Math.max(280,Math.floor(r.width||800));
      handle.h=Math.max(240,Math.floor(r.height||500));
      handle.dpr=Math.min(2,(typeof window!=='undefined'&&window.devicePixelRatio)||1);
      canvas.width=Math.floor(handle.w*handle.dpr); canvas.height=Math.floor(handle.h*handle.dpr);
      canvas.style.width=handle.w+'px'; canvas.style.height=handle.h+'px';
      handle.ctx.setTransform(handle.dpr,0,0,handle.dpr,0,0);
    }
    handle.resize=resize; resize();
    if(typeof ResizeObserver!=='undefined'){ handle.ro=new ResizeObserver(resize); handle.ro.observe(parent); }
    handle.destroy=function(){ if(handle.ro)handle.ro.disconnect(); };
    handle.pos=function(ev){
      var r=canvas.getBoundingClientRect();
      var cx=(ev.touches&&ev.touches[0])?ev.touches[0].clientX:ev.clientX;
      var cy=(ev.touches&&ev.touches[0])?ev.touches[0].clientY:ev.clientY;
      return {x:(cx-r.left)*(handle.w/r.width),y:(cy-r.top)*(handle.h/r.height)};
    };
    return handle;
  }
  // RAF loop with dt clamp + cleanup.
  function makeLoop(fn){
    var raf=0,last=0,running=false;
    function frame(ts){
      if(!running)return;
      if(!last)last=ts;
      var dt=Math.min(0.05,(ts-last)/1000); last=ts;
      fn(dt,ts/1000);
      raf=requestAnimationFrame(frame);
    }
    return {
      start:function(){ if(running)return; running=true; last=0; raf=requestAnimationFrame(frame); },
      stop:function(){ running=false; if(raf)cancelAnimationFrame(raf); raf=0; },
      get running(){ return running; }
    };
  }
  function bindKeys(target,map){
    function handler(ev){
      var k=ev.key;
      if(map[k]){ ev.preventDefault(); map[k](ev); }
      else if(map[k&&k.toLowerCase()]){ ev.preventDefault(); map[k.toLowerCase()](ev); }
    }
    target.addEventListener('keydown',handler);
    return function(){ target.removeEventListener('keydown',handler); };
  }
  function roundRect(ctx,x,y,w,h,r){
    r=Math.min(r,w/2,h/2); ctx.beginPath();
    ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r);
    ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath();
  }
  function drawText(ctx,text,x,y,opts){
    opts=opts||{}; ctx.save();
    ctx.font=(opts.weight||700)+' '+(opts.size||16)+'px system-ui,sans-serif';
    ctx.textAlign=opts.align||'left'; ctx.textBaseline=opts.baseline||'middle';
    if(opts.shadow){ ctx.shadowColor=opts.shadow; ctx.shadowBlur=opts.blur||10; }
    ctx.fillStyle=opts.color||'#fff'; ctx.fillText(text,x,y); ctx.restore();
  }
  function gradient(ctx,x0,y0,x1,y1,stops){
    var g=ctx.createLinearGradient(x0,y0,x1,y1);
    stops.forEach(function(s){ g.addColorStop(s[0],s[1]); }); return g;
  }

  var SCALES={"major": [0, 2, 4, 5, 7, 9, 11], "naturalMinor": [0, 2, 3, 5, 7, 8, 10], "harmonicMinor": [0, 2, 3, 5, 7, 8, 11], "dorian": [0, 2, 3, 5, 7, 9, 10], "phrygian": [0, 1, 3, 5, 7, 8, 10], "lydian": [0, 2, 4, 6, 7, 9, 11], "mixolydian": [0, 2, 4, 5, 7, 9, 10], "pentatonicMajor": [0, 2, 4, 7, 9], "pentatonicMinor": [0, 3, 5, 7, 10], "blues": [0, 3, 5, 6, 7, 10], "wholeTone": [0, 2, 4, 6, 8, 10], "hirajoshi": [0, 2, 3, 7, 8], "inSen": [0, 1, 5, 7, 10], "hungarianMinor": [0, 2, 3, 6, 7, 8, 11], "neapolitan": [0, 1, 3, 5, 7, 9, 11]};
  var CHORDS={"maj": [0, 4, 7], "min": [0, 3, 7], "dim": [0, 3, 6], "aug": [0, 4, 8], "maj7": [0, 4, 7, 11], "min7": [0, 3, 7, 10], "dom7": [0, 4, 7, 10], "sus2": [0, 2, 7], "sus4": [0, 5, 7], "add9": [0, 4, 7, 14], "min9": [0, 3, 7, 10, 14], "maj9": [0, 4, 7, 11, 14], "six": [0, 4, 7, 9], "min6": [0, 3, 7, 9], "quartal": [0, 5, 10, 15]};
  var PALETTES=[{"name": "signal", "colors": ["hsl(182 62% 28%)", "hsl(219 86% 39%)", "hsl(256 72% 50%)", "hsl(293 87% 61%)", "hsl(330 88% 72%)", "hsl(7 76% 83%)"], "bg": "hsl(182 45% 8%)", "accent": "hsl(293 87% 61%)"},
    {"name": "paper", "colors": ["hsl(272 63% 28%)", "hsl(309 69% 39%)", "hsl(346 59% 50%)", "hsl(23 90% 61%)", "hsl(60 71% 72%)", "hsl(97 60% 83%)"], "bg": "hsl(272 45% 8%)", "accent": "hsl(23 90% 61%)"},
    {"name": "fungus", "colors": ["hsl(274 73% 28%)", "hsl(311 57% 39%)", "hsl(348 70% 50%)", "hsl(25 90% 61%)", "hsl(62 61% 72%)", "hsl(99 88% 83%)"], "bg": "hsl(274 45% 8%)", "accent": "hsl(25 90% 61%)"},
    {"name": "neon", "colors": ["hsl(298 81% 28%)", "hsl(335 85% 39%)", "hsl(12 64% 50%)", "hsl(49 83% 61%)", "hsl(86 76% 72%)", "hsl(123 73% 83%)"], "bg": "hsl(298 45% 8%)", "accent": "hsl(49 83% 61%)"},
    {"name": "dusk", "colors": ["hsl(32 88% 28%)", "hsl(69 58% 39%)", "hsl(106 67% 50%)", "hsl(143 71% 61%)", "hsl(180 84% 72%)", "hsl(217 79% 83%)"], "bg": "hsl(32 45% 8%)", "accent": "hsl(143 71% 61%)"},
    {"name": "reef", "colors": ["hsl(348 64% 28%)", "hsl(25 83% 39%)", "hsl(62 78% 50%)", "hsl(99 60% 61%)", "hsl(136 81% 72%)", "hsl(173 90% 83%)"], "bg": "hsl(348 45% 8%)", "accent": "hsl(99 60% 61%)"},
    {"name": "ember", "colors": ["hsl(120 89% 28%)", "hsl(157 69% 39%)", "hsl(194 70% 50%)", "hsl(231 66% 61%)", "hsl(268 75% 72%)", "hsl(305 60% 83%)"], "bg": "hsl(120 45% 8%)", "accent": "hsl(231 66% 61%)"},
    {"name": "frost", "colors": ["hsl(222 86% 28%)", "hsl(259 86% 39%)", "hsl(296 62% 50%)", "hsl(333 85% 61%)", "hsl(10 59% 72%)", "hsl(47 64% 83%)"], "bg": "hsl(222 45% 8%)", "accent": "hsl(333 85% 61%)"},
    {"name": "orchid", "colors": ["hsl(343 77% 28%)", "hsl(20 72% 39%)", "hsl(57 58% 50%)", "hsl(94 71% 61%)", "hsl(131 60% 72%)", "hsl(168 86% 83%)"], "bg": "hsl(343 45% 8%)", "accent": "hsl(94 71% 61%)"},
    {"name": "brass", "colors": ["hsl(152 84% 28%)", "hsl(189 57% 39%)", "hsl(226 81% 50%)", "hsl(263 63% 61%)", "hsl(300 58% 72%)", "hsl(337 81% 83%)"], "bg": "hsl(152 45% 8%)", "accent": "hsl(263 63% 61%)"},
    {"name": "moss", "colors": ["hsl(305 88% 28%)", "hsl(342 75% 39%)", "hsl(19 72% 50%)", "hsl(56 66% 61%)", "hsl(93 83% 72%)", "hsl(130 73% 83%)"], "bg": "hsl(305 45% 8%)", "accent": "hsl(56 66% 61%)"},
    {"name": "void", "colors": ["hsl(183 68% 28%)", "hsl(220 74% 39%)", "hsl(257 60% 50%)", "hsl(294 84% 61%)", "hsl(331 57% 72%)", "hsl(8 73% 83%)"], "bg": "hsl(183 45% 8%)", "accent": "hsl(294 84% 61%)"},
    {"name": "sakura", "colors": ["hsl(71 88% 28%)", "hsl(108 83% 39%)", "hsl(145 82% 50%)", "hsl(182 78% 61%)", "hsl(219 89% 72%)", "hsl(256 61% 83%)"], "bg": "hsl(71 45% 8%)", "accent": "hsl(182 78% 61%)"},
    {"name": "storm", "colors": ["hsl(89 80% 28%)", "hsl(126 55% 39%)", "hsl(163 82% 50%)", "hsl(200 58% 61%)", "hsl(237 68% 72%)", "hsl(274 68% 83%)"], "bg": "hsl(89 45% 8%)", "accent": "hsl(200 58% 61%)"},
    {"name": "honey", "colors": ["hsl(337 70% 28%)", "hsl(14 85% 39%)", "hsl(51 65% 50%)", "hsl(88 79% 61%)", "hsl(125 76% 72%)", "hsl(162 84% 83%)"], "bg": "hsl(337 45% 8%)", "accent": "hsl(88 79% 61%)"},
    {"name": "glacier", "colors": ["hsl(356 61% 28%)", "hsl(33 60% 39%)", "hsl(70 79% 50%)", "hsl(107 64% 61%)", "hsl(144 77% 72%)", "hsl(181 56% 83%)"], "bg": "hsl(356 45% 8%)", "accent": "hsl(107 64% 61%)"},
    {"name": "velvet", "colors": ["hsl(128 71% 28%)", "hsl(165 64% 39%)", "hsl(202 79% 50%)", "hsl(239 90% 61%)", "hsl(276 81% 72%)", "hsl(313 85% 83%)"], "bg": "hsl(128 45% 8%)", "accent": "hsl(239 90% 61%)"},
    {"name": "copper", "colors": ["hsl(266 77% 28%)", "hsl(303 67% 39%)", "hsl(340 77% 50%)", "hsl(17 83% 61%)", "hsl(54 55% 72%)", "hsl(91 60% 83%)"], "bg": "hsl(266 45% 8%)", "accent": "hsl(17 83% 61%)"},
    {"name": "lagoon", "colors": ["hsl(268 66% 28%)", "hsl(305 61% 39%)", "hsl(342 56% 50%)", "hsl(19 57% 61%)", "hsl(56 72% 72%)", "hsl(93 84% 83%)"], "bg": "hsl(268 45% 8%)", "accent": "hsl(19 57% 61%)"},
    {"name": "ash", "colors": ["hsl(245 63% 28%)", "hsl(282 80% 39%)", "hsl(319 55% 50%)", "hsl(356 83% 61%)", "hsl(33 89% 72%)", "hsl(70 77% 83%)"], "bg": "hsl(245 45% 8%)", "accent": "hsl(356 83% 61%)"}];
  var PARTICLE_PRESETS=[{"name": "burst-1", "count": 8, "speed": 40, "life": 0.4, "size": 1.5, "grav": -120, "shape": "line", "up": 0, "drag": 0.9},
    {"name": "burst-2", "count": 10, "speed": 46, "life": 0.43, "size": 2.2, "grav": -60, "shape": "circle", "up": 18, "drag": 0.91},
    {"name": "burst-3", "count": 12, "speed": 52, "life": 0.46, "size": 2.9, "grav": 0, "shape": "spark", "up": 36, "drag": 0.92},
    {"name": "burst-4", "count": 14, "speed": 58, "life": 0.49, "size": 3.6, "grav": 60, "shape": "rect", "up": 54, "drag": 0.93},
    {"name": "burst-5", "count": 16, "speed": 64, "life": 0.52, "size": 4.3, "grav": 120, "shape": "spark", "up": 72, "drag": 0.94},
    {"name": "burst-6", "count": 18, "speed": 70, "life": 0.55, "size": 5.0, "grav": -120, "shape": "circle", "up": 90, "drag": 0.95},
    {"name": "burst-7", "count": 20, "speed": 76, "life": 0.58, "size": 5.7, "grav": -60, "shape": "circle", "up": 0, "drag": 0.96},
    {"name": "burst-8", "count": 22, "speed": 82, "life": 0.61, "size": 1.5, "grav": 0, "shape": "rect", "up": 18, "drag": 0.97},
    {"name": "burst-9", "count": 24, "speed": 88, "life": 0.64, "size": 2.2, "grav": 60, "shape": "spark", "up": 36, "drag": 0.98},
    {"name": "burst-10", "count": 26, "speed": 94, "life": 0.67, "size": 2.9, "grav": 120, "shape": "circle", "up": 54, "drag": 0.9},
    {"name": "burst-11", "count": 28, "speed": 100, "life": 0.7, "size": 3.6, "grav": -120, "shape": "spark", "up": 72, "drag": 0.91},
    {"name": "burst-12", "count": 30, "speed": 106, "life": 0.73, "size": 4.3, "grav": -60, "shape": "circle", "up": 90, "drag": 0.92},
    {"name": "burst-13", "count": 32, "speed": 112, "life": 0.76, "size": 5.0, "grav": 0, "shape": "spark", "up": 0, "drag": 0.93},
    {"name": "burst-14", "count": 34, "speed": 118, "life": 0.79, "size": 5.7, "grav": 60, "shape": "spark", "up": 18, "drag": 0.94},
    {"name": "burst-15", "count": 36, "speed": 124, "life": 0.82, "size": 1.5, "grav": 120, "shape": "line", "up": 36, "drag": 0.95},
    {"name": "burst-16", "count": 38, "speed": 130, "life": 0.85, "size": 2.2, "grav": -120, "shape": "spark", "up": 54, "drag": 0.96},
    {"name": "burst-17", "count": 40, "speed": 136, "life": 0.88, "size": 2.9, "grav": -60, "shape": "spark", "up": 72, "drag": 0.97},
    {"name": "burst-18", "count": 42, "speed": 142, "life": 0.91, "size": 3.6, "grav": 0, "shape": "line", "up": 90, "drag": 0.98},
    {"name": "burst-19", "count": 44, "speed": 148, "life": 0.94, "size": 4.3, "grav": 60, "shape": "circle", "up": 0, "drag": 0.9},
    {"name": "burst-20", "count": 46, "speed": 154, "life": 0.97, "size": 5.0, "grav": 120, "shape": "line", "up": 18, "drag": 0.91},
    {"name": "burst-21", "count": 48, "speed": 160, "life": 1.0, "size": 5.7, "grav": -120, "shape": "rect", "up": 36, "drag": 0.92},
    {"name": "burst-22", "count": 50, "speed": 166, "life": 1.03, "size": 1.5, "grav": -60, "shape": "rect", "up": 54, "drag": 0.93},
    {"name": "burst-23", "count": 52, "speed": 172, "life": 1.06, "size": 2.2, "grav": 0, "shape": "circle", "up": 72, "drag": 0.94},
    {"name": "burst-24", "count": 54, "speed": 178, "life": 1.09, "size": 2.9, "grav": 60, "shape": "spark", "up": 90, "drag": 0.95},
    {"name": "burst-25", "count": 56, "speed": 184, "life": 1.12, "size": 3.6, "grav": 120, "shape": "rect", "up": 0, "drag": 0.96},
    {"name": "burst-26", "count": 58, "speed": 190, "life": 1.15, "size": 4.3, "grav": -120, "shape": "circle", "up": 18, "drag": 0.97},
    {"name": "burst-27", "count": 60, "speed": 196, "life": 1.18, "size": 5.0, "grav": -60, "shape": "circle", "up": 36, "drag": 0.98},
    {"name": "burst-28", "count": 62, "speed": 202, "life": 1.21, "size": 5.7, "grav": 0, "shape": "rect", "up": 54, "drag": 0.9},
    {"name": "burst-29", "count": 64, "speed": 208, "life": 1.24, "size": 1.5, "grav": 60, "shape": "rect", "up": 72, "drag": 0.91},
    {"name": "burst-30", "count": 66, "speed": 214, "life": 1.27, "size": 2.2, "grav": 120, "shape": "circle", "up": 90, "drag": 0.92},
    {"name": "burst-31", "count": 68, "speed": 220, "life": 1.3, "size": 2.9, "grav": -120, "shape": "circle", "up": 0, "drag": 0.93},
    {"name": "burst-32", "count": 70, "speed": 226, "life": 1.33, "size": 3.6, "grav": -60, "shape": "rect", "up": 18, "drag": 0.94},
    {"name": "burst-33", "count": 72, "speed": 232, "life": 1.36, "size": 4.3, "grav": 0, "shape": "spark", "up": 36, "drag": 0.95},
    {"name": "burst-34", "count": 74, "speed": 238, "life": 1.39, "size": 5.0, "grav": 60, "shape": "line", "up": 54, "drag": 0.96},
    {"name": "burst-35", "count": 76, "speed": 244, "life": 1.42, "size": 5.7, "grav": 120, "shape": "spark", "up": 72, "drag": 0.97},
    {"name": "burst-36", "count": 78, "speed": 250, "life": 1.45, "size": 1.5, "grav": -120, "shape": "rect", "up": 90, "drag": 0.98},
    {"name": "burst-37", "count": 80, "speed": 256, "life": 1.48, "size": 2.2, "grav": -60, "shape": "spark", "up": 0, "drag": 0.9},
    {"name": "burst-38", "count": 82, "speed": 262, "life": 1.51, "size": 2.9, "grav": 0, "shape": "line", "up": 18, "drag": 0.91},
    {"name": "burst-39", "count": 84, "speed": 268, "life": 1.54, "size": 3.6, "grav": 60, "shape": "spark", "up": 36, "drag": 0.92},
    {"name": "burst-40", "count": 86, "speed": 274, "life": 1.57, "size": 4.3, "grav": 120, "shape": "circle", "up": 54, "drag": 0.93},
    {"name": "burst-41", "count": 88, "speed": 280, "life": 1.6, "size": 5.0, "grav": -120, "shape": "circle", "up": 72, "drag": 0.94},
    {"name": "burst-42", "count": 90, "speed": 286, "life": 1.63, "size": 5.7, "grav": -60, "shape": "rect", "up": 90, "drag": 0.95},
    {"name": "burst-43", "count": 92, "speed": 292, "life": 1.66, "size": 1.5, "grav": 0, "shape": "spark", "up": 0, "drag": 0.96},
    {"name": "burst-44", "count": 94, "speed": 298, "life": 1.69, "size": 2.2, "grav": 60, "shape": "rect", "up": 18, "drag": 0.97},
    {"name": "burst-45", "count": 96, "speed": 304, "life": 1.72, "size": 2.9, "grav": 120, "shape": "spark", "up": 36, "drag": 0.98},
    {"name": "burst-46", "count": 98, "speed": 310, "life": 1.75, "size": 3.6, "grav": -120, "shape": "circle", "up": 54, "drag": 0.9},
    {"name": "burst-47", "count": 100, "speed": 316, "life": 1.78, "size": 4.3, "grav": -60, "shape": "line", "up": 72, "drag": 0.91},
    {"name": "burst-48", "count": 102, "speed": 322, "life": 1.81, "size": 5.0, "grav": 0, "shape": "line", "up": 90, "drag": 0.92}];
  var ACHIEVEMENTS=[{"id": "gb-ach-1", "title": "Lucky 1", "desc": "Reach milestone tier 1 in any GamesB title (track 1).", "points": 10, "tier": 1},
    {"id": "gb-ach-2", "title": "Sharpshooter 1", "desc": "Reach milestone tier 2 in any GamesB title (track 1).", "points": 25, "tier": 2},
    {"id": "gb-ach-3", "title": "First Steps 1", "desc": "Reach milestone tier 3 in any GamesB title (track 1).", "points": 40, "tier": 3},
    {"id": "gb-ach-4", "title": "Perfectionist 1", "desc": "Reach milestone tier 4 in any GamesB title (track 1).", "points": 55, "tier": 4},
    {"id": "gb-ach-5", "title": "Master 1", "desc": "Reach milestone tier 5 in any GamesB title (track 1).", "points": 70, "tier": 5},
    {"id": "gb-ach-6", "title": "Explorer 1", "desc": "Reach milestone tier 6 in any GamesB title (track 1).", "points": 85, "tier": 6},
    {"id": "gb-ach-7", "title": "Perfectionist 1", "desc": "Reach milestone tier 7 in any GamesB title (track 1).", "points": 100, "tier": 7},
    {"id": "gb-ach-8", "title": "Lucky 1", "desc": "Reach milestone tier 8 in any GamesB title (track 1).", "points": 115, "tier": 8},
    {"id": "gb-ach-9", "title": "Perfectionist 1", "desc": "Reach milestone tier 9 in any GamesB title (track 1).", "points": 130, "tier": 9},
    {"id": "gb-ach-10", "title": "Night Owl 1", "desc": "Reach milestone tier 10 in any GamesB title (track 1).", "points": 145, "tier": 10},
    {"id": "gb-ach-11", "title": "Night Owl 2", "desc": "Reach milestone tier 1 in any GamesB title (track 2).", "points": 10, "tier": 1},
    {"id": "gb-ach-12", "title": "First Steps 2", "desc": "Reach milestone tier 2 in any GamesB title (track 2).", "points": 25, "tier": 2},
    {"id": "gb-ach-13", "title": "Marathon 2", "desc": "Reach milestone tier 3 in any GamesB title (track 2).", "points": 40, "tier": 3},
    {"id": "gb-ach-14", "title": "Steady Hand 2", "desc": "Reach milestone tier 4 in any GamesB title (track 2).", "points": 55, "tier": 4},
    {"id": "gb-ach-15", "title": "Night Owl 2", "desc": "Reach milestone tier 5 in any GamesB title (track 2).", "points": 70, "tier": 5},
    {"id": "gb-ach-16", "title": "Explorer 2", "desc": "Reach milestone tier 6 in any GamesB title (track 2).", "points": 85, "tier": 6},
    {"id": "gb-ach-17", "title": "Explorer 2", "desc": "Reach milestone tier 7 in any GamesB title (track 2).", "points": 100, "tier": 7},
    {"id": "gb-ach-18", "title": "Perfectionist 2", "desc": "Reach milestone tier 8 in any GamesB title (track 2).", "points": 115, "tier": 8},
    {"id": "gb-ach-19", "title": "Sharpshooter 2", "desc": "Reach milestone tier 9 in any GamesB title (track 2).", "points": 130, "tier": 9},
    {"id": "gb-ach-20", "title": "Sharpshooter 2", "desc": "Reach milestone tier 10 in any GamesB title (track 2).", "points": 145, "tier": 10},
    {"id": "gb-ach-21", "title": "Steady Hand 3", "desc": "Reach milestone tier 1 in any GamesB title (track 3).", "points": 10, "tier": 1},
    {"id": "gb-ach-22", "title": "Perfectionist 3", "desc": "Reach milestone tier 2 in any GamesB title (track 3).", "points": 25, "tier": 2},
    {"id": "gb-ach-23", "title": "Marathon 3", "desc": "Reach milestone tier 3 in any GamesB title (track 3).", "points": 40, "tier": 3},
    {"id": "gb-ach-24", "title": "Collector 3", "desc": "Reach milestone tier 4 in any GamesB title (track 3).", "points": 55, "tier": 4},
    {"id": "gb-ach-25", "title": "Perfectionist 3", "desc": "Reach milestone tier 5 in any GamesB title (track 3).", "points": 70, "tier": 5},
    {"id": "gb-ach-26", "title": "Night Owl 3", "desc": "Reach milestone tier 6 in any GamesB title (track 3).", "points": 85, "tier": 6},
    {"id": "gb-ach-27", "title": "Steady Hand 3", "desc": "Reach milestone tier 7 in any GamesB title (track 3).", "points": 100, "tier": 7},
    {"id": "gb-ach-28", "title": "Collector 3", "desc": "Reach milestone tier 8 in any GamesB title (track 3).", "points": 115, "tier": 8},
    {"id": "gb-ach-29", "title": "Master 3", "desc": "Reach milestone tier 9 in any GamesB title (track 3).", "points": 130, "tier": 9},
    {"id": "gb-ach-30", "title": "Master 3", "desc": "Reach milestone tier 10 in any GamesB title (track 3).", "points": 145, "tier": 10},
    {"id": "gb-ach-31", "title": "Master 4", "desc": "Reach milestone tier 1 in any GamesB title (track 4).", "points": 10, "tier": 1},
    {"id": "gb-ach-32", "title": "Master 4", "desc": "Reach milestone tier 2 in any GamesB title (track 4).", "points": 25, "tier": 2},
    {"id": "gb-ach-33", "title": "Steady Hand 4", "desc": "Reach milestone tier 3 in any GamesB title (track 4).", "points": 40, "tier": 3},
    {"id": "gb-ach-34", "title": "Lucky 4", "desc": "Reach milestone tier 4 in any GamesB title (track 4).", "points": 55, "tier": 4},
    {"id": "gb-ach-35", "title": "Perfectionist 4", "desc": "Reach milestone tier 5 in any GamesB title (track 4).", "points": 70, "tier": 5},
    {"id": "gb-ach-36", "title": "Night Owl 4", "desc": "Reach milestone tier 6 in any GamesB title (track 4).", "points": 85, "tier": 6},
    {"id": "gb-ach-37", "title": "Night Owl 4", "desc": "Reach milestone tier 7 in any GamesB title (track 4).", "points": 100, "tier": 7},
    {"id": "gb-ach-38", "title": "Explorer 4", "desc": "Reach milestone tier 8 in any GamesB title (track 4).", "points": 115, "tier": 8},
    {"id": "gb-ach-39", "title": "Steady Hand 4", "desc": "Reach milestone tier 9 in any GamesB title (track 4).", "points": 130, "tier": 9},
    {"id": "gb-ach-40", "title": "Master 4", "desc": "Reach milestone tier 10 in any GamesB title (track 4).", "points": 145, "tier": 10},
    {"id": "gb-ach-41", "title": "Lucky 5", "desc": "Reach milestone tier 1 in any GamesB title (track 5).", "points": 10, "tier": 1},
    {"id": "gb-ach-42", "title": "Steady Hand 5", "desc": "Reach milestone tier 2 in any GamesB title (track 5).", "points": 25, "tier": 2},
    {"id": "gb-ach-43", "title": "Lucky 5", "desc": "Reach milestone tier 3 in any GamesB title (track 5).", "points": 40, "tier": 3},
    {"id": "gb-ach-44", "title": "Lucky 5", "desc": "Reach milestone tier 4 in any GamesB title (track 5).", "points": 55, "tier": 4},
    {"id": "gb-ach-45", "title": "Lucky 5", "desc": "Reach milestone tier 5 in any GamesB title (track 5).", "points": 70, "tier": 5},
    {"id": "gb-ach-46", "title": "Perfectionist 5", "desc": "Reach milestone tier 6 in any GamesB title (track 5).", "points": 85, "tier": 6},
    {"id": "gb-ach-47", "title": "First Steps 5", "desc": "Reach milestone tier 7 in any GamesB title (track 5).", "points": 100, "tier": 7},
    {"id": "gb-ach-48", "title": "Night Owl 5", "desc": "Reach milestone tier 8 in any GamesB title (track 5).", "points": 115, "tier": 8},
    {"id": "gb-ach-49", "title": "Sharpshooter 5", "desc": "Reach milestone tier 9 in any GamesB title (track 5).", "points": 130, "tier": 9},
    {"id": "gb-ach-50", "title": "Sharpshooter 5", "desc": "Reach milestone tier 10 in any GamesB title (track 5).", "points": 145, "tier": 10},
    {"id": "gb-ach-51", "title": "Steady Hand 6", "desc": "Reach milestone tier 1 in any GamesB title (track 6).", "points": 10, "tier": 1},
    {"id": "gb-ach-52", "title": "Marathon 6", "desc": "Reach milestone tier 2 in any GamesB title (track 6).", "points": 25, "tier": 2},
    {"id": "gb-ach-53", "title": "Marathon 6", "desc": "Reach milestone tier 3 in any GamesB title (track 6).", "points": 40, "tier": 3},
    {"id": "gb-ach-54", "title": "Steady Hand 6", "desc": "Reach milestone tier 4 in any GamesB title (track 6).", "points": 55, "tier": 4},
    {"id": "gb-ach-55", "title": "Steady Hand 6", "desc": "Reach milestone tier 5 in any GamesB title (track 6).", "points": 70, "tier": 5},
    {"id": "gb-ach-56", "title": "Explorer 6", "desc": "Reach milestone tier 6 in any GamesB title (track 6).", "points": 85, "tier": 6},
    {"id": "gb-ach-57", "title": "Night Owl 6", "desc": "Reach milestone tier 7 in any GamesB title (track 6).", "points": 100, "tier": 7},
    {"id": "gb-ach-58", "title": "Master 6", "desc": "Reach milestone tier 8 in any GamesB title (track 6).", "points": 115, "tier": 8},
    {"id": "gb-ach-59", "title": "Night Owl 6", "desc": "Reach milestone tier 9 in any GamesB title (track 6).", "points": 130, "tier": 9},
    {"id": "gb-ach-60", "title": "Sharpshooter 6", "desc": "Reach milestone tier 10 in any GamesB title (track 6).", "points": 145, "tier": 10}];

  WBP.GamesBCommon={
    clamp:clamp,lerp:lerp,invLerp:invLerp,remap:remap,dist:dist,dist2:dist2,angleTo:angleTo,angleDiff:angleDiff,
    deg:deg,rad:rad,sign:sign,roundTo:roundTo,fmtTime:fmtTime,fmtNum:fmtNum,pad:pad,hashStr:hashStr,
    seededRng:seededRng,rngRange:rngRange,rngInt:rngInt,rngPick:rngPick,shuffle:shuffle,weightedPick:weightedPick,
    EASINGS:EASINGS,Vec:Vec,ParticlePool:ParticlePool,FloatTexts:FloatTexts,TweenManager:TweenManager,
    AudioEngine:AudioEngine,noteFreq:noteFreq,makeStore:makeStore,el:el,btn:btn,slider:slider,selectBox:selectBox,
    statChip:statChip,panel:panel,overlay:overlay,toast:toast,makeCanvas:makeCanvas,makeLoop:makeLoop,
    bindKeys:bindKeys,roundRect:roundRect,drawText:drawText,gradient:gradient,
    SCALES:SCALES,CHORDS:CHORDS,PALETTES:PALETTES,PARTICLE_PRESETS:PARTICLE_PRESETS,ACHIEVEMENTS:ACHIEVEMENTS,
    palette:function(name){ for(var i=0;i<PALETTES.length;i++)if(PALETTES[i].name===name)return PALETTES[i]; return PALETTES[0]; },
    scaleNotes:function(rootMidi,scaleName,octaves){
      var scale=SCALES[scaleName]||SCALES.major,out=[];
      for(var o=0;o<(octaves||2);o++)for(var i=0;i<scale.length;i++)out.push(rootMidi+o*12+scale[i]);
      return out;
    },
    chordNotes:function(rootMidi,chordName){ return (CHORDS[chordName]||CHORDS.maj).map(function(n){ return rootMidi+n; }); }
  };


})(typeof window !== 'undefined' ? window : globalThis);

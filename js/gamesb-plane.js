(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  var D=function(){ return WBP.PaperPlaneData||{FOLDS:[],LEVELS:[],LETTERS:[],UPGRADES:[],WEATHER:[]}; };
  var GRAVITY=9.81;
  function foldStats(fold,upgradesOwned){
    var s={lift:fold.lift,drag:fold.drag,stability:fold.stability,stallSpeed:fold.stallSpeed,
      turnRate:fold.turnRate,mass:fold.mass,wingArea:fold.wingArea,glideRatio:fold.glideRatio,
      loopTendency:fold.loopTendency,windResistance:fold.windResistance,throwPower:1,thermalSense:0,aimGuide:0,gustShield:0};
    (upgradesOwned||[]).forEach(function(id){
      var up=D().UPGRADES.filter(function(u){ return u.id===id; })[0];
      if(!up)return;
      if(up.kind==='throwPower')s.throwPower+=up.amount;
      else if(up.kind==='lift')s.lift*=1+up.amount;
      else if(up.kind==='dragCut')s.drag*=1-up.amount;
      else if(up.kind==='stability')s.stability=clamp(s.stability+up.amount,0,1.4);
      else if(up.kind==='thermalSense')s.thermalSense+=up.amount;
      else if(up.kind==='aimGuide')s.aimGuide+=up.amount;
      else if(up.kind==='gustShield')s.gustShield+=up.amount;
      else if(up.kind==='letterWeight')s.mass*=1-up.amount*0.5;
    });
    return s;
  }
  function makeThermals(level,seed){
    var rng=GB.seededRng?GB.seededRng(seed||level.number*7919):Math.random,out=[];
    for(var i=0;i<(level.thermals||3);i++){
      out.push({x:level.distance*(0.18+0.72*(i+0.5)/Math.max(1,level.thermals))+(rng()-0.5)*30,
        radius:16+rng()*22,strength:1.6+rng()*2.6,phase:rng()*6.28});
    }
    return out;
  }
  function makeObstacles(level,seed){
    var rng=GB.seededRng?GB.seededRng((seed||level.number*104729)+13):Math.random,out=[];
    for(var i=0;i<(level.obstacles||0);i++){
      out.push({x:level.distance*(0.15+0.75*rng()),height:10+rng()*34,width:5+rng()*9,
        kind:['building','tree','tower','bridge','rock'][Math.floor(rng()*5)]});
    }
    return out.sort(function(a,b){ return a.x-b.x; });
  }
  function windAt(env,x,y,t){
    var gust=Math.sin(t*(env.gustFreq||0.35)*6.28+x*0.012)*(env.gust||0);
    var wx=(env.windX||0)+gust;
    var wy=(env.windY||0)+Math.cos(t*0.9+x*0.02)*(env.gust||0)*0.25;
    var thermalLift=0;
    (env.thermals||[]).forEach(function(th){
      var d=Math.abs(x-th.x);
      if(d<th.radius){
        var core=1-d/th.radius;
        thermalLift+=th.strength*core*core*(0.75+0.25*Math.sin(t*1.4+th.phase));
      }
    });
    return {x:wx,y:wy+thermalLift,thermal:thermalLift,gust:gust};
  }
  function launchState(angleDeg,power,stats,letter){
    var speed=(6+clamp(power,0,1)*17)*(stats.throwPower||1);
    var a=angleDeg*Math.PI/180;
    return {x:0,y:26,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,
      angle:a,speed:speed,t:0,looping:0,stall:0,maxAlt:26,distance:0,alive:true,landed:false};
  }
  // Aerodynamic step: lift perpendicular-ish to velocity, quadratic drag, stall, pitch stability, loop tendency.
  function stepPlane(p,stats,env,dt,control){
    if(!p.alive)return p;
    control=control||0; // -1 dive .. +1 climb (player trim)
    var wind=windAt(env,p.x,p.y,p.t);
    var shield=clamp(1-(stats.gustShield||0),0.3,1);
    var relVx=p.vx-wind.x*shield,relVy=p.vy-wind.y;
    var airspeed=Math.sqrt(relVx*relVx+relVy*relVy);
    var flightAngle=Math.atan2(relVy,relVx);
    var aoa=clamp((p.angle-flightAngle),-0.9,0.9);
    var stallFactor=airspeed<stats.stallSpeed?clamp(airspeed/stats.stallSpeed,0.15,1):1;
    var liftCoeff=stats.lift*Math.sin(2*aoa+0.35)*stallFactor;
    var lift=0.5*1.225*airspeed*airspeed*stats.wingArea*0.012*liftCoeff/stats.mass;
    var dragCoeff=stats.drag*(0.6+Math.abs(Math.sin(aoa))*1.8+(airspeed<stats.stallSpeed?0.5:0));
    var drag=0.5*1.225*airspeed*airspeed*0.012*dragCoeff/stats.mass;
    var ax=0,ay=-GRAVITY;
    if(airspeed>0.01){
      ax+=(-relVy/airspeed)*lift+(-relVx/airspeed)*drag;
      ay+=(relVx/airspeed)*lift+(-relVy/airspeed)*drag;
    }
    ay+=wind.thermal*0.55; // rising air carries the plane
    ax+=wind.gust*0.12*(1-stats.windResistance*0.6);
    p.vx+=ax*dt; p.vy+=ay*dt;
    p.x+=p.vx*dt; p.y+=p.vy*dt; p.t+=dt;
    p.speed=Math.sqrt(p.vx*p.vx+p.vy*p.vy);
    p.maxAlt=Math.max(p.maxAlt,p.y);
    p.distance=Math.max(p.distance,p.x);
    // pitch dynamics: stability pulls nose toward flight path; loop tendency + trim add rotation
    var target=flightAngle+0.10+control*0.45;
    var pitchRate=(target-p.angle)*stats.stability*2.6+stats.loopTendency*clamp(p.speed-11,0,10)*0.05+control*0.7;
    p.angle+=pitchRate*dt;
    if(airspeed<stats.stallSpeed)p.stall+=dt; else p.stall=Math.max(0,p.stall-dt*2);
    if(p.y<=0){ p.y=0; p.alive=false; p.landed=true; }
    (env.obstacles||[]).forEach(function(ob){
      if(Math.abs(p.x-ob.x)<ob.width/2&&p.y<ob.height){ p.alive=false; p.crashed=true; p.crashKind=ob.kind; }
    });
    return p;
  }
  function simulateThrow(angleDeg,power,stats,env,dt,maxT){
    var p=launchState(angleDeg,power,stats);
    var path=[{x:p.x,y:p.y}];
    dt=dt||1/60; maxT=maxT||60;
    while(p.alive&&p.t<maxT){
      stepPlane(p,stats,env,dt,0);
      if(path.length===0||Math.abs(p.x-path[path.length-1].x)>2)path.push({x:p.x,y:p.y});
      if(p.x>(env.distance||400)*1.6)break;
    }
    return {plane:p,path:path};
  }
  function deliveryScore(level,plane,throwsUsed){
    var dx=plane.x-level.targetX,dy=plane.y-level.targetY;
    var d=Math.sqrt(dx*dx+dy*dy);
    var inside=d<=level.targetRadius;
    var accuracy=clamp(1-d/(level.targetRadius*4),0,1);
    var base=Math.round(600*accuracy*accuracy);
    var bullseye=d<=level.targetRadius*0.3?250:0;
    var altitudeBonus=Math.round(clamp(plane.maxAlt-26,0,60)*2);
    var throwPenalty=Math.max(0,(throwsUsed-1))*60;
    var crashPenalty=plane.crashed?150:0;
    var total=Math.max(0,base+bullseye+altitudeBonus-throwPenalty-crashPenalty);
    var stars=inside?(d<=level.targetRadius*0.35?3:(d<=level.targetRadius*0.7?2:1)):(accuracy>0.55?1:0);
    return {distance:d,inside:inside,accuracy:accuracy,base:base,bullseye:bullseye,
      altitudeBonus:altitudeBonus,total:total,stars:stars,delivered:inside};
  }
  function levelEnv(level,seed){
    return {windX:level.windX,windY:level.windY,gust:level.gust,gustFreq:0.32,
      thermals:makeThermals(level,seed),obstacles:makeObstacles(level,seed),distance:level.distance};
  }
  function bestAimHint(level,stats){
    var env=levelEnv(level,level.number*7919),best=null;
    for(var angle=-5;angle<=45;angle+=2.5){
      for(var power=0.3;power<=1.001;power+=0.1){
        var sim=simulateThrow(angle,power,stats,env,1/30,45);
        var sc=deliveryScore(level,sim.plane,1);
        if(!best||sc.total>best.score)best={angle:angle,power:power,score:sc.total,landX:sim.plane.x};
      }
    }
    return best;
  }
  WBP.PaperPlane={
    GRAVITY:GRAVITY,foldStats:foldStats,makeThermals:makeThermals,makeObstacles:makeObstacles,
    windAt:windAt,launchState:launchState,stepPlane:stepPlane,simulateThrow:simulateThrow,
    deliveryScore:deliveryScore,levelEnv:levelEnv,bestAimHint:bestAimHint
  };
  if(WBP.PaperPlaneSystems)Object.assign(WBP.PaperPlane,WBP.PaperPlaneSystems);

  function openPlane(el,ctx){
    var store=GB.makeStore(ctx,'gamesb-plane-');
    var audio=new GB.AudioEngine(); audio.muted=store.get('muted',false);
    var state={
      levelIdx:clamp(store.get('level',0),0,D().LEVELS.length-1),
      foldIdx:clamp(store.get('fold',0),0,D().FOLDS.length-1),
      score:store.get('score',0),stars:store.get('stars',{}),
      delivered:store.get('delivered',[]),upgrades:store.get('upgrades',[]),
      angle:18,power:0.65,throws:0,phase:'aim',control:0
    };
    el.innerHTML=''; el.classList.add('gb-game','gb-plane');
    var header=GB.el('div','gb-header');
    header.appendChild(GB.el('div','gb-title','✈️ Paper Plane Post'));
    var scoreChip=GB.statChip('Score',state.score);
    var starChip=GB.statChip('Stars',Object.values(state.stars).reduce(function(a,b){return a+b;},0));
    var levelChip=GB.statChip('Level','');
    header.appendChild(scoreChip); header.appendChild(starChip); header.appendChild(levelChip);
    var muteBtn=GB.btn(audio.muted?'🔇':'🔊','gb-btn-ghost',function(){ audio.muted=!audio.muted; audio.setMuted(audio.muted); muteBtn.textContent=audio.muted?'🔇':'🔊'; store.set('muted',audio.muted); });
    header.appendChild(muteBtn);
    header.appendChild(GB.btn('? Help','gb-btn-ghost',showTutorial));
    header.appendChild(GB.btn('✕','gb-btn-ghost',function(){ if(ctx&&ctx.close)ctx.close(); }));
    el.appendChild(header);
    var main=GB.el('div','gb-main'); el.appendChild(main);
    var stage=GB.el('div','gb-stage gb-plane-stage'); main.appendChild(stage);
    var cv=GB.makeCanvas(stage,'gb-plane-canvas');
    var side=GB.el('div','gb-side'); main.appendChild(side);
    var letterPanel=GB.panel('Letter to deliver','gb-letter'); side.appendChild(letterPanel);
    var letterOut=GB.el('div','gb-letter-text',''); letterPanel.appendChild(letterOut);
    var setup=GB.panel('Fold & throw','gb-controls'); side.appendChild(setup);
    var foldSel=GB.selectBox('Fold design',D().FOLDS.slice(0,36).map(function(f,i){ return {value:i,label:f.name+' (glide '+f.glideRatio+':1)'}; }),state.foldIdx,function(v){ state.foldIdx=parseInt(v,10); refresh(); save(); });
    setup.appendChild(foldSel);
    var foldOut=GB.el('div','gb-hint',''); setup.appendChild(foldOut);
    var angleSlider=GB.slider('Throw angle',-10,50,1,state.angle,function(v){ return v+'°'; },function(v){ state.angle=v; });
    var powerSlider=GB.slider('Throw power',10,100,1,65,function(v){ return v+'%'; },function(v){ state.power=v/100; });
    setup.appendChild(angleSlider); setup.appendChild(powerSlider);
    var btnRow=GB.el('div','gb-btn-row');
    var throwBtn=GB.btn('🛫 Throw!','gb-btn-primary',doThrow);
    btnRow.appendChild(throwBtn);
    btnRow.appendChild(GB.btn('↺ Reset','',resetFlight));
    btnRow.appendChild(GB.btn('💡 Aim hint','',function(){
      var hint=bestAimHint(level(),stats());
      state.angle=Math.round(hint.angle); state.power=hint.power;
      angleSlider.set(state.angle); powerSlider.set(Math.round(state.power*100));
      GB.toast(el,'Hint: '+state.angle+'° at '+Math.round(state.power*100)+'% (simulated best)');
      audio.click();
    }));
    setup.appendChild(btnRow);
    var trimRow=GB.el('div','gb-btn-row');
    trimRow.appendChild(GB.el('span','gb-hint','In flight trim:'));
    trimRow.appendChild(GB.btn('⬆ Climb','gb-btn-small',function(){ state.control=1; setTimeout(function(){state.control=0;},450); }));
    trimRow.appendChild(GB.btn('⬇ Dive','gb-btn-small',function(){ state.control=-1; setTimeout(function(){state.control=0;},450); }));
    setup.appendChild(trimRow);
    var navRow=GB.el('div','gb-btn-row');
    navRow.appendChild(GB.btn('◀ Level','',function(){ gotoLevel(state.levelIdx-1); }));
    navRow.appendChild(GB.btn('Level ▶','',function(){ gotoLevel(state.levelIdx+1); }));
    navRow.appendChild(GB.btn('🗺 Levels','',showLevels));
    navRow.appendChild(GB.btn('🛠 Upgrades','',showUpgrades));
    setup.appendChild(navRow);
    var statusPanel=GB.panel('Flight','gb-status'); side.appendChild(statusPanel);
    var statusOut=GB.el('div','gb-status-text','Aim, then throw. Drag on the sky to aim; release to throw.'); statusPanel.appendChild(statusOut);
    function level(){ return D().LEVELS[state.levelIdx]; }
    function fold(){ return D().FOLDS[state.foldIdx]; }
    function stats(){ return foldStats(fold(),state.upgrades); }
    function letter(){ var l=level(); return D().LETTERS.filter(function(x){ return x.id===l.letterId; })[0]||D().LETTERS[0]; }
    var env=levelEnv(level()),plane=null,trail=[],particles=new GB.ParticlePool(400),texts=new GB.FloatTexts();
    function refresh(){
      var l=level(),f=fold(),lt=letter();
      levelChip.set(l.number+' · '+l.name);
      letterOut.innerHTML='';
      letterOut.appendChild(GB.el('div','gb-letter-to',lt.stamp+' To: '+lt.to));
      letterOut.appendChild(GB.el('div','gb-letter-subject',lt.subject));
      letterOut.appendChild(GB.el('p','',lt.body));
      letterOut.appendChild(GB.el('div','gb-hint','From '+lt.from+' · reward '+lt.reward+(lt.fragile?' · FRAGILE — land gently':'')+' · '+l.weather+', '+l.timeOfDay));
      letterOut.appendChild(GB.el('p','gb-hint',l.desc));
      foldOut.textContent=f.desc+' Steps: '+f.foldSteps.join(' → ');
      statusOut.textContent='Target '+l.distance+' m away · wind '+(l.windX>=0?'→':'←')+' '+Math.abs(l.windX).toFixed(1)+' m/s · gusts '+l.gust.toFixed(1)+' · '+l.thermals+' thermals · par '+l.parThrows+' throws.';
    }
    function save(){
      store.set('level',state.levelIdx); store.set('fold',state.foldIdx);
      store.set('score',state.score); store.set('stars',state.stars);
      store.set('delivered',state.delivered); store.set('upgrades',state.upgrades);
      scoreChip.set(state.score);
      starChip.set(Object.values(state.stars).reduce(function(a,b){return a+b;},0));
    }
    function gotoLevel(i){
      state.levelIdx=clamp(i,0,D().LEVELS.length-1);
      env=levelEnv(level()); resetFlight(); refresh(); save();
    }
    function resetFlight(){ plane=null; trail=[]; state.phase='aim'; state.throws=0; throwBtn.disabled=false; }
    function doThrow(){
      if(state.phase==='flying')return;
      plane=launchState(state.angle,state.power,stats(),letter());
      trail=[{x:plane.x,y:plane.y}]; state.phase='flying'; state.throws++;
      throwBtn.disabled=true;
      audio.noise(0.35,0.12,1800); audio.tone(520,0.25,'triangle',0.07,0,880);
      statusOut.textContent='Away! Trim with ↑/↓ or the Climb/Dive buttons. Ride the pale thermal columns.';
    }
    function finishFlight(){
      state.phase='landed'; throwBtn.disabled=false;
      var sc=deliveryScore(level(),plane,state.throws);
      var lt=letter();
      var fragilePenalty=(lt.fragile&&plane.speed>9)?Math.round(lt.reward*0.5):0;
      var gained=sc.total+(sc.delivered?lt.reward-fragilePenalty:0);
      state.score+=gained;
      if(sc.stars>(state.stars[level().id]||0))state.stars[level().id]=sc.stars;
      if(sc.delivered&&state.delivered.indexOf(lt.id)<0)state.delivered.push(lt.id);
      particles.burst(worldToScreen(plane.x,plane.y).x,worldToScreen(plane.x,plane.y).y,sc.delivered?60:18,
        {color:sc.delivered?['#ffe27a','#8affc1','#fff']:['#bbb','#888'],speed:150});
      if(sc.delivered){ audio.success(); if(ctx&&ctx.notify)ctx.notify('Paper Plane Post','Delivered to '+lt.to+' (+'+gained+')'); }
      else audio.fail();
      statusOut.textContent=(plane.crashed?'Crashed into a '+plane.crashKind+'! ':'Landed ')+
        sc.distance.toFixed(1)+' m from the target · '+'★'.repeat(sc.stars)+'☆'.repeat(3-sc.stars)+
        ' · +'+gained+' pts'+(fragilePenalty?' (fragile letter damaged −'+fragilePenalty+')':'')+
        (sc.delivered?' · Delivered to '+lt.to+'!':' · Adjust angle/power/fold and throw again.');
      save();
      if(sc.delivered){
        GB.overlay(el,'💌 Delivered to '+lt.to,
          '<p>'+lt.body+'</p><p>'+'★'.repeat(sc.stars)+'☆'.repeat(3-sc.stars)+' · +'+gained+' points · max altitude '+plane.maxAlt.toFixed(0)+' m · flight '+plane.t.toFixed(1)+' s</p>',
          [{label:'Next level ▶',fn:function(){ gotoLevel(state.levelIdx+1); }},{label:'Stay & improve'}]);
      }
    }
    function showLevels(){
      var html=D().LEVELS.slice(0,48).map(function(l,i){
        var st=state.stars[l.id]||0;
        return '<div class="gb-log-entry">'+(i===state.levelIdx?'▶ ':'')+'<b>'+l.number+'. '+l.name+'</b> '+('★'.repeat(st))+' · '+l.distance+' m · '+l.weather+'</div>';
      }).join('');
      GB.overlay(el,'🗺 Levels (first 48 of '+D().LEVELS.length+')',html,[{label:'Close'}]);
    }
    function showUpgrades(){
      var next=D().UPGRADES.filter(function(u){ return state.upgrades.indexOf(u.id)<0; }).slice(0,6);
      var html='<p>Score: <b>'+state.score+'</b> · owned upgrades: '+state.upgrades.length+'</p>'+
        next.map(function(u){ return '<div class="gb-log-entry"><b>'+u.name+'</b> — '+u.desc+' · '+u.cost+' pts</div>'; }).join('');
      var buttons=[{label:'Close'}];
      if(next.length&&state.score>=next[0].cost){
        buttons.unshift({label:'Buy '+next[0].name+' ('+next[0].cost+')',fn:function(){
          state.score-=next[0].cost; state.upgrades.push(next[0].id); save(); GB.toast(el,'Fitted '+next[0].name);
        }});
      }
      GB.overlay(el,'🛠 Upgrades',html,buttons);
    }
    function showTutorial(){
      GB.overlay(el,'✈️ Paper Plane Post — how to play',
        '<p>1. Choose a <b>fold</b>: darts are fast, gliders float, stunt folds loop. Each fold has real lift/drag/stall numbers.</p>'+
        '<p>2. Set <b>angle</b> and <b>power</b> (sliders, ←/→/↑/↓, or drag on the sky and release).</p>'+
        '<p>3. <b>Thermals</b> (pale rising columns) lift you; wind and gusts push you; buildings crash you.</p>'+
        '<p>4. In flight, trim with <b>↑ climb / ↓ dive</b>. Land inside the target ring to deliver the letter — bullseyes and gentle fragile landings pay more.</p>'+
        '<p>5. Earn stars across '+D().LEVELS.length+' levels and spend score on upgrades. Progress saves automatically.</p>',
        [{label:'Start folding'}]);
    }
    // Drag-to-aim on canvas
    var dragStart=null;
    function onDown(ev){ if(state.phase==='flying')return; dragStart=cv.pos(ev); cv.canvas.focus(); }
    function onMove(ev){
      if(!dragStart)return; var p=cv.pos(ev);
      var dx=p.x-dragStart.x,dy=dragStart.y-p.y;
      state.angle=clamp(Math.round(Math.atan2(dy,Math.max(10,dx))*180/Math.PI),-10,50);
      state.power=clamp(Math.sqrt(dx*dx+dy*dy)/260,0.1,1);
      angleSlider.set(state.angle); powerSlider.set(Math.round(state.power*100));
    }
    function onUp(){ if(dragStart){ dragStart=null; doThrow(); } }
    cv.canvas.addEventListener('pointerdown',onDown);
    cv.canvas.addEventListener('pointermove',onMove);
    cv.canvas.addEventListener('pointerup',onUp);
    cv.canvas.addEventListener('pointercancel',function(){ dragStart=null; });
    var keys={};
    function onKeyDown(ev){ keys[ev.key]=true;
      if(ev.key===' '){ ev.preventDefault(); if(state.phase!=='flying')doThrow(); }
      if(ev.key==='r'||ev.key==='R')resetFlight();
      if(ev.key==='h'||ev.key==='H')showTutorial();
    }
    function onKeyUp(ev){ keys[ev.key]=false; }
    el.addEventListener('keydown',onKeyDown); el.addEventListener('keyup',onKeyUp);
    function worldToScreen(x,y){
      var l=level();
      var camX=plane?clamp(plane.x-cv.w*0.28,0,Math.max(0,l.distance+80-cv.w*0.9)):0;
      var scale=cv.w/Math.max(220,Math.min(l.distance+120,520));
      var groundY=cv.h-54;
      return {x:(x-camX)*scale,y:groundY-y*scale*0.92,scale:scale,camX:camX,groundY:groundY};
    }
    function drawScene(ctx2,t){
      var l=level();
      var sky=GB.gradient(ctx2,0,0,0,cv.h,l.timeOfDay==='night'?[[0,'#0b1026'],[1,'#23304d']]:
        l.timeOfDay==='dusk'||l.timeOfDay==='golden hour'?[[0,'#3a4a7a'],[0.6,'#e88a5a'],[1,'#ffd9a0']]:
        [[0,'#7ec8f7'],[0.7,'#cfeeff'],[1,'#fff6dd']]);
      ctx2.fillStyle=sky; ctx2.fillRect(0,0,cv.w,cv.h);
      // sun / moon + clouds
      ctx2.fillStyle=l.timeOfDay==='night'?'#f4f1de':'#fff3b0';
      ctx2.beginPath(); ctx2.arc(cv.w-80,64,l.timeOfDay==='night'?20:28,0,Math.PI*2); ctx2.fill();
      ctx2.fillStyle='rgba(255,255,255,0.85)';
      for(var ci=0;ci<7;ci++){
        var cx=((ci*173+t*(6+l.windX*3))%(cv.w+180))-90,cy=36+ci*22;
        ctx2.beginPath(); ctx2.ellipse(cx,cy,42,14,0,0,Math.PI*2); ctx2.ellipse(cx+30,cy+4,30,11,0,0,Math.PI*2); ctx2.fill();
      }
      var origin=worldToScreen(0,0);
      // thermals
      env.thermals.forEach(function(th){
        var a=worldToScreen(th.x-th.radius,0),b=worldToScreen(th.x+th.radius,95);
        var g=GB.gradient(ctx2,0,b.y,0,a.y,[[0,'rgba(255,240,180,0)'],[1,'rgba(255,240,180,0.35)']]);
        ctx2.fillStyle=g; ctx2.fillRect(a.x,b.y,b.x-a.x,a.y-b.y);
        ctx2.strokeStyle='rgba(255,220,130,0.5)';
        for(var s=0;s<3;s++){
          var yy=a.y-((t*36+s*46)%Math.max(40,a.y-b.y));
          ctx2.beginPath(); ctx2.arc((a.x+b.x)/2+Math.sin(t*2+s)*8,yy,7+s*3,Math.PI*0.15,Math.PI*0.85,true); ctx2.stroke();
        }
        if(stats().thermalSense>0)GB.drawText(ctx2,'thermal +'+th.strength.toFixed(1),(a.x+b.x)/2,b.y+12,{size:11,color:'#8a6d1f',align:'center'});
      });
      // ground
      ctx2.fillStyle=l.timeOfDay==='night'?'#1d2b1f':'#7fbf5a';
      ctx2.fillRect(0,origin.groundY,cv.w,cv.h-origin.groundY);
      ctx2.fillStyle='rgba(0,0,0,0.12)';
      for(var gx=0;gx<cv.w;gx+=46)ctx2.fillRect(gx-((origin.camX*origin.scale)%46),origin.groundY,22,5);
      // distance markers
      ctx2.fillStyle='rgba(40,60,40,0.8)';
      for(var mx=0;mx<=l.distance;mx+=50){
        var mp=worldToScreen(mx,0);
        if(mp.x>-30&&mp.x<cv.w+30)GB.drawText(ctx2,mx+'m',mp.x,origin.groundY+18,{size:11,color:'#2c4a2c',align:'center'});
      }
      // obstacles
      env.obstacles.forEach(function(ob){
        var p1=worldToScreen(ob.x-ob.width/2,ob.height),p2=worldToScreen(ob.x+ob.width/2,0);
        if(p2.x<0||p1.x>cv.w)return;
        ctx2.fillStyle=ob.kind==='tree'?'#3e7d3a':(ob.kind==='rock'?'#8a8d91':'#b08968');
        if(ob.kind==='tree'){ ctx2.fillRect((p1.x+p2.x)/2-3,p1.y+16,6,p2.y-p1.y-16);
          ctx2.beginPath(); ctx2.arc((p1.x+p2.x)/2,p1.y+14,(p2.x-p1.x)*0.75,0,Math.PI*2); ctx2.fill(); }
        else ctx2.fillRect(p1.x,p1.y,p2.x-p1.x,p2.y-p1.y);
        ctx2.fillStyle='rgba(255,255,255,0.35)';
        for(var wy=p1.y+10;wy<p2.y-8;wy+=16)for(var wx=p1.x+5;wx<p2.x-6;wx+=12)ctx2.fillRect(wx,wy,6,8);
      });
      // target
      var tp=worldToScreen(l.targetX,l.targetY);
      var tr=l.targetRadius*tp.scale;
      [1,0.66,0.33].forEach(function(k,i){
        ctx2.fillStyle=['rgba(231,76,60,0.75)','rgba(255,255,255,0.85)','rgba(231,76,60,0.9)'][i];
        ctx2.beginPath(); ctx2.arc(tp.x,tp.y,Math.max(4,tr*k),0,Math.PI*2); ctx2.fill();
      });
      GB.drawText(ctx2,'💌 '+letter().to,tp.x,tp.y-tr-14,{size:13,color:'#7a2d20',align:'center'});
      // launch hill + postbox
      var lp=worldToScreen(0,26);
      ctx2.fillStyle='#5d9c46'; ctx2.beginPath();
      ctx2.moveTo(lp.x-46,origin.groundY); ctx2.lineTo(lp.x,lp.y); ctx2.lineTo(lp.x+46,origin.groundY); ctx2.closePath(); ctx2.fill();
      GB.drawText(ctx2,'📮',lp.x,lp.y-16,{size:20,align:'center'});
      // aim preview (simulated with current fold)
      if(state.phase==='aim'){
        var sim=simulateThrow(state.angle,state.power,stats(),env,1/30,45);
        ctx2.strokeStyle='rgba(30,80,160,0.55)'; ctx2.setLineDash([5,6]); ctx2.lineWidth=2; ctx2.beginPath();
        sim.path.forEach(function(pt,i){ var sp=worldToScreen(pt.x,pt.y); if(i===0)ctx2.moveTo(sp.x,sp.y); else ctx2.lineTo(sp.x,sp.y); });
        ctx2.stroke(); ctx2.setLineDash([]);
        var land=worldToScreen(sim.plane.x,sim.plane.y);
        GB.drawText(ctx2,'✕',land.x,land.y-10,{size:16,color:'#1e50a0',align:'center'});
      }
      // trail + plane
      if(trail.length>1){
        ctx2.strokeStyle='rgba(255,255,255,0.8)'; ctx2.lineWidth=2; ctx2.beginPath();
        trail.forEach(function(pt,i){ var sp=worldToScreen(pt.x,pt.y); if(i===0)ctx2.moveTo(sp.x,sp.y); else ctx2.lineTo(sp.x,sp.y); });
        ctx2.stroke();
      }
      var pp=plane?worldToScreen(plane.x,plane.y):lp;
      var ang=plane?-plane.angle:-state.angle*Math.PI/180;
      ctx2.save(); ctx2.translate(pp.x,pp.y); ctx2.rotate(ang);
      ctx2.fillStyle='#ffffff'; ctx2.strokeStyle='#9db8d2'; ctx2.lineWidth=1;
      ctx2.beginPath(); ctx2.moveTo(17,0); ctx2.lineTo(-13,-8); ctx2.lineTo(-7,0); ctx2.lineTo(-13,8); ctx2.closePath(); ctx2.fill(); ctx2.stroke();
      ctx2.beginPath(); ctx2.moveTo(17,0); ctx2.lineTo(-7,0); ctx2.stroke();
      ctx2.restore();
      if(plane&&state.phase==='flying'){
        GB.drawText(ctx2,plane.speed.toFixed(1)+' m/s · alt '+plane.y.toFixed(0)+' m · '+plane.x.toFixed(0)+' m',
          14,22,{size:14,color:'#173a5e'});
        var wind=windAt(env,plane.x,plane.y,plane.t);
        GB.drawText(ctx2,'wind '+(wind.x>=0?'→':'←')+' '+Math.abs(wind.x).toFixed(1)+(wind.thermal>0.4?' · THERMAL +'+wind.thermal.toFixed(1):''),
          14,44,{size:13,color:wind.thermal>0.4?'#b26a00':'#173a5e'});
        if(plane.stall>0.25)GB.drawText(ctx2,'⚠ STALL — dive to regain speed',cv.w/2,30,{size:16,color:'#c0392b',align:'center'});
      }
    }
    var loop=GB.makeLoop(function(dt,t){
      state.control=(keys.ArrowUp?1:0)+(keys.ArrowDown?-1:0)||state.control;
      if(state.phase==='aim'){
        if(keys.ArrowLeft){ state.angle=clamp(state.angle-30*dt,-10,50); angleSlider.set(Math.round(state.angle)); }
        if(keys.ArrowRight){ state.angle=clamp(state.angle+30*dt,-10,50); angleSlider.set(Math.round(state.angle)); }
      }
      if(state.phase==='flying'&&plane){
        var steps=3;
        for(var i=0;i<steps&&plane.alive;i++)stepPlane(plane,stats(),env,dt/steps,state.control);
        trail.push({x:plane.x,y:plane.y});
        if(trail.length>900)trail.shift();
        if(Math.random()<0.5)particles.spawn({x:worldToScreen(plane.x,plane.y).x,y:worldToScreen(plane.x,plane.y).y,
          vx:-plane.vx*2,vy:8,life:0.5,size:2,color:'rgba(255,255,255,0.9)'});
        if(!plane.alive||plane.x>level().distance+160)finishFlight();
      }
      drawScene(cv.ctx,t);
      particles.update(dt); particles.draw(cv.ctx);
      texts.update(dt); texts.draw(cv.ctx);
    });
    refresh(); save(); loop.start();
    if(store.get('seenTutorial',false)===false){ store.set('seenTutorial',true); showTutorial(); }
    return {destroy:function(){
      loop.stop(); cv.destroy(); audio.dispose(); save();
      el.removeEventListener('keydown',onKeyDown); el.removeEventListener('keyup',onKeyUp);
      cv.canvas.removeEventListener('pointerdown',onDown);
      cv.canvas.removeEventListener('pointermove',onMove);
      cv.canvas.removeEventListener('pointerup',onUp);
    }};
  }


  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({id:'paper-plane',name:'Paper Plane Post',icon:'✈️',category:'games',open:openPlane});
  }

})(typeof window !== 'undefined' ? window : globalThis);

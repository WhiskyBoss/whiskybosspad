(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  var D=function(){ return WBP.NeonSamuraiData||{SONGS:[],PATTERNS:[],ENEMIES:[],STAGES:[],RANKS:[]}; };
  var DIRECTIONS=['up','down','left','right'];
  var DIFFICULTIES={
    easy:{densityMul:0.55,windowMul:1.45,scoreMul:0.8,approach:2.6,label:'Easy'},
    normal:{densityMul:1,windowMul:1,scoreMul:1,approach:2.1,label:'Normal'},
    hard:{densityMul:1.45,windowMul:0.8,scoreMul:1.35,approach:1.7,label:'Hard'},
    master:{densityMul:1.9,windowMul:0.62,scoreMul:1.8,approach:1.35,label:'Master'}
  };
  var WINDOWS={perfect:0.055,great:0.11,good:0.18};
  function beatInterval(song){ return 60/song.bpm; }
  function songDuration(song){ return song.bars*4*beatInterval(song)+2; }
  // Deterministic chart generation from song seed + difficulty.
  function generateChart(song,difficulty,seedOverride){
    var diff=DIFFICULTIES[difficulty]||DIFFICULTIES.normal;
    var rng=GB.seededRng?GB.seededRng((seedOverride==null?song.seed:seedOverride)+song.bpm*31):Math.random;
    var beat=beatInterval(song),notes=[],id=0;
    var totalBeats=song.bars*4;
    var density=clamp(song.density*diff.densityMul,0.08,1.6);
    var lastDir=null,repeat=0;
    for(var b=4;b<totalBeats-2;b+=0.5){
      var barPos=(b%4);
      var accent=(barPos===0)?1.35:(barPos===2?1.15:0.85);
      var phrase=(Math.floor(b/16)%4===3)?0.55:1; // breathing phrase every 4 bars
      var p=density*accent*phrase*0.62;
      if(b%1!==0)p*=0.72; // off-beats rarer
      if(rng()<p){
        var dir;
        do{ dir=DIRECTIONS[Math.floor(rng()*4)]; }while(dir===lastDir&&repeat>=2&&rng()<0.8);
        repeat=(dir===lastDir)?repeat+1:0; lastDir=dir;
        var swing=(b%1===0.5)?(song.swing||0)*beat:0;
        notes.push({id:id++,time:b*beat+swing,beat:b,dir:dir,
          hold:rng()<0.08&&difficulty!=='easy'?beat*(1+Math.floor(rng()*2)):0,
          accent:barPos===0,hit:false,judged:false,result:null});
      }
    }
    return notes;
  }
  function judge(deltaSec,difficulty,windowMul){
    var diff=DIFFICULTIES[difficulty]||DIFFICULTIES.normal;
    var mul=diff.windowMul*(windowMul||1);
    var a=Math.abs(deltaSec);
    if(a<=WINDOWS.perfect*mul)return 'perfect';
    if(a<=WINDOWS.great*mul)return 'great';
    if(a<=WINDOWS.good*mul)return 'good';
    return 'miss';
  }
  var RESULT_SCORE={perfect:300,great:200,good:100,miss:0};
  var RESULT_ACC={perfect:1,great:0.8,good:0.5,miss:0};
  function comboMultiplier(combo){
    if(combo>=100)return 4;
    if(combo>=50)return 3;
    if(combo>=25)return 2;
    if(combo>=10)return 1.5;
    return 1;
  }
  function createRun(song,difficulty){
    return {song:song,difficulty:difficulty||'normal',
      chart:generateChart(song,difficulty),score:0,combo:0,maxCombo:0,
      counts:{perfect:0,great:0,good:0,miss:0},hp:100,enemyHp:100,
      started:false,finished:false,time:0};
  }
  // Player slashes a direction at time t. Finds nearest unjudged note of that dir in window.
  function slash(run,dir,t,windowMul){
    var diff=DIFFICULTIES[run.difficulty]||DIFFICULTIES.normal;
    var win=WINDOWS.good*diff.windowMul*(windowMul||1);
    var best=null,bestDelta=1e9;
    run.chart.forEach(function(n){
      if(n.judged||n.dir!==dir)return;
      var d=t-n.time;
      if(Math.abs(d)<=win&&Math.abs(d)<Math.abs(bestDelta)){ best=n; bestDelta=d; }
    });
    if(!best){
      run.combo=0; run.hp=clamp(run.hp-2,0,100);
      return {result:'whiff',note:null,delta:null,scoreGain:0,combo:0};
    }
    var result=judge(bestDelta,run.difficulty,windowMul);
    best.judged=true; best.hit=result!=='miss'; best.result=result;
    run.counts[result]++;
    if(result==='miss'){ run.combo=0; run.hp=clamp(run.hp-6,0,100); }
    else{
      run.combo++; run.maxCombo=Math.max(run.maxCombo,run.combo);
      run.hp=clamp(run.hp+(result==='perfect'?1.2:0.4),0,100);
      run.enemyHp=clamp(run.enemyHp-(result==='perfect'?2.2:result==='great'?1.5:0.9),0,100);
    }
    var gain=Math.round(RESULT_SCORE[result]*comboMultiplier(run.combo)*diff.scoreMul*(best.accent?1.25:1));
    run.score+=gain;
    return {result:result,note:best,delta:bestDelta,scoreGain:gain,combo:run.combo};
  }
  // Advance time: auto-miss notes that pass the window.
  function advance(run,t,windowMul){
    var diff=DIFFICULTIES[run.difficulty]||DIFFICULTIES.normal;
    var win=WINDOWS.good*diff.windowMul*(windowMul||1);
    var missed=[];
    run.chart.forEach(function(n){
      if(!n.judged&&t-n.time>win){
        n.judged=true; n.result='miss'; run.counts.miss++;
        run.combo=0; run.hp=clamp(run.hp-6,0,100); missed.push(n);
      }
    });
    run.time=t;
    if(t>=songDuration(run.song)||run.hp<=0)run.finished=true;
    return missed;
  }
  function accuracy(run){
    var judged=run.counts.perfect+run.counts.great+run.counts.good+run.counts.miss;
    if(!judged)return 100;
    var weighted=run.counts.perfect*RESULT_ACC.perfect+run.counts.great*RESULT_ACC.great+
      run.counts.good*RESULT_ACC.good;
    return weighted/judged*100;
  }
  function grade(run){
    var acc=accuracy(run);
    var total=run.chart.length;
    var judged=run.counts.perfect+run.counts.great+run.counts.good+run.counts.miss;
    var fullCombo=judged===total&&run.counts.miss===0&&total>0;
    var rank='F';
    var ranks=D().RANKS.length?D().RANKS:[{rank:'S',minAccuracy:97},{rank:'A',minAccuracy:90},{rank:'B',minAccuracy:80},{rank:'C',minAccuracy:68},{rank:'D',minAccuracy:52},{rank:'F',minAccuracy:0}];
    for(var i=0;i<ranks.length;i++){ if(acc>=ranks[i].minAccuracy){ rank=ranks[i].rank; break; } }
    if(run.hp<=0)rank='F';
    return {rank:rank,accuracy:acc,fullCombo:fullCombo,score:run.score,
      maxCombo:run.maxCombo,counts:Object.assign({},run.counts),
      cleared:run.hp>0&&acc>=52};
  }
  // Procedural music plan: deterministic note events for a song (used by WebAudio scheduler).
  function musicPlan(song){
    var rng=GB.seededRng?GB.seededRng(song.seed*7+song.bpm):Math.random;
    var beat=beatInterval(song),events=[];
    var scale=(GB.SCALES&&GB.SCALES[song.scale])||[0,2,3,7,8];
    var progression=[0,-4,5,-2]; // i - VI - iv-ish roots in semitones
    for(var bar=0;bar<song.bars;bar++){
      var root=song.rootMidi+progression[bar%progression.length];
      for(var b=0;b<4;b++){
        var t=(bar*4+b)*beat;
        events.push({time:t,type:'kick',midi:36,vel:0.9});
        if(b===1||b===3)events.push({time:t,type:'snare',midi:0,vel:0.7});
        events.push({time:t+beat/2,type:'hat',midi:0,vel:0.35});
        if(b===0)events.push({time:t,type:'bass',midi:root,vel:0.8,dur:beat*1.8});
        if(b===2)events.push({time:t,type:'bass',midi:root+7,vel:0.6,dur:beat*1.4});
        if(bar%2===0&&b===0){
          [0,3,7].forEach(function(iv){
            events.push({time:t,type:'pad',midi:root+12+iv,vel:0.22,dur:beat*7});
          });
        }
      }
      // koto-ish melody plucks
      var steps=8;
      for(var s=0;s<steps;s++){
        if(rng()<0.42+song.energy*0.3){
          var deg=scale[Math.floor(rng()*scale.length)]+12*(rng()<0.3?1:0);
          events.push({time:(bar*4+s*0.5)*beat,type:'pluck',midi:root+24+deg,vel:0.3+rng()*0.3,dur:beat*0.9});
        }
      }
      if(bar%8===7)events.push({time:(bar*4+3.5)*beat,type:'taiko',midi:30,vel:1});
    }
    return events.sort(function(a,b){ return a.time-b.time; });
  }
  WBP.NeonSamurai={
    DIRECTIONS:DIRECTIONS,DIFFICULTIES:DIFFICULTIES,WINDOWS:WINDOWS,
    beatInterval:beatInterval,songDuration:songDuration,generateChart:generateChart,
    judge:judge,comboMultiplier:comboMultiplier,createRun:createRun,slash:slash,
    advance:advance,accuracy:accuracy,grade:grade,musicPlan:musicPlan,
    RESULT_SCORE:RESULT_SCORE
  };
  if(WBP.NeonSamuraiSystems)Object.assign(WBP.NeonSamurai,WBP.NeonSamuraiSystems);

  function openSamurai(el,ctx){
    var store=GB.makeStore(ctx,'gamesb-samurai-');
    var audio=new GB.AudioEngine(); audio.muted=store.get('muted',false);
    var state={
      songIdx:clamp(store.get('song',0),0,D().SONGS.length-1),
      difficulty:store.get('difficulty','normal'),
      stanceIdx:clamp(store.get('stance',0),0,(D().STANCES||[{}]).length-1),
      best:store.get('best',{}),totalScore:store.get('totalScore',0),
      techniques:store.get('techniques',[]),
      run:null,playing:false,startAt:0,plan:[],planIdx:0,
      lastJudge:'',lastJudgeAt:0,slashFx:[],enemyFlash:0,playerFlash:0
    };
    el.innerHTML=''; el.classList.add('gb-game','gb-samurai');
    var header=GB.el('div','gb-header');
    header.appendChild(GB.el('div','gb-title','⚔️ Neon Samurai'));
    var scoreChip=GB.statChip('Score',0),comboChip=GB.statChip('Combo','0'),
        accChip=GB.statChip('Accuracy','—'),bestChip=GB.statChip('Best','—');
    header.appendChild(scoreChip); header.appendChild(comboChip);
    header.appendChild(accChip); header.appendChild(bestChip);
    var muteBtn=GB.btn(audio.muted?'🔇':'🔊','gb-btn-ghost',function(){ audio.muted=!audio.muted; audio.setMuted(audio.muted); muteBtn.textContent=audio.muted?'🔇':'🔊'; store.set('muted',audio.muted); });
    header.appendChild(muteBtn);
    header.appendChild(GB.btn('? Help','gb-btn-ghost',showTutorial));
    header.appendChild(GB.btn('✕','gb-btn-ghost',function(){ if(ctx&&ctx.close)ctx.close(); }));
    el.appendChild(header);
    var main=GB.el('div','gb-main'); el.appendChild(main);
    var stage=GB.el('div','gb-stage gb-samurai-stage'); main.appendChild(stage);
    var cv=GB.makeCanvas(stage,'gb-samurai-canvas');
    var side=GB.el('div','gb-side'); main.appendChild(side);
    var setup=GB.panel('Duel setup','gb-controls'); side.appendChild(setup);
    var songSel=GB.selectBox('Song',D().SONGS.slice(0,40).map(function(s,i){
      return {value:i,label:s.title+' — '+s.artist+' ('+s.bpm+' BPM)'}; }),
      state.songIdx,function(v){ state.songIdx=parseInt(v,10); refreshSong(); save(); });
    setup.appendChild(songSel);
    var diffSel=GB.selectBox('Difficulty',Object.keys(DIFFICULTIES).map(function(k){
      return {value:k,label:DIFFICULTIES[k].label}; }),state.difficulty,
      function(v){ state.difficulty=v; refreshSong(); save(); });
    setup.appendChild(diffSel);
    var stanceSel=GB.selectBox('Stance',(D().STANCES||[]).slice(0,24).map(function(s,i){
      return {value:i,label:s.name}; }),state.stanceIdx,
      function(v){ state.stanceIdx=parseInt(v,10); save(); });
    setup.appendChild(stanceSel);
    var songOut=GB.el('div','gb-hint',''); setup.appendChild(songOut);
    var btnRow=GB.el('div','gb-btn-row');
    var startBtn=GB.btn('⚔️ Start duel','gb-btn-primary',startRun);
    btnRow.appendChild(startBtn);
    btnRow.appendChild(GB.btn('⏹ Stop','',stopRun));
    btnRow.appendChild(GB.btn('🎵 Songs','',showSongs));
    btnRow.appendChild(GB.btn('🏆 Records','',showRecords));
    setup.appendChild(btnRow);
    var padPanel=GB.panel('Slash pad (or arrow keys / WASD / swipe)','gb-controls'); side.appendChild(padPanel);
    var pad=GB.el('div','gb-slash-pad');
    var padBtns={};
    [['up','⬆'],['left','⬅'],['right','➡'],['down','⬇']].forEach(function(pair){
      var b=GB.btn(pair[1],'gb-pad-btn gb-pad-'+pair[0],function(){ doSlash(pair[0]); });
      padBtns[pair[0]]=b; pad.appendChild(b);
    });
    padPanel.appendChild(pad);
    var judgePanel=GB.panel('Judgement','gb-status'); side.appendChild(judgePanel);
    var judgeOut=GB.el('div','gb-judge-text','Pick a song and start the duel. Notes fly toward the ring — slash their direction as they cross it.');
    judgePanel.appendChild(judgeOut);
    function song(){ return D().SONGS[state.songIdx]; }
    function stance(){ return (D().STANCES||[])[state.stanceIdx]||{windowMul:1}; }
    function bestKey(){ return song().id+'|'+state.difficulty; }
    function refreshSong(){
      var s=song();
      var chart=generateChart(s,state.difficulty);
      songOut.textContent=s.title+' by '+s.artist+' · '+s.genre+' · '+s.bpm+' BPM · '+
        Math.round(songDuration(s))+' s · '+chart.length+' notes on '+state.difficulty+'. '+s.desc;
      var b=state.best[bestKey()];
      bestChip.set(b?b.score+' ('+b.rank+')':'—');
    }
    function save(){
      store.set('song',state.songIdx); store.set('difficulty',state.difficulty);
      store.set('stance',state.stanceIdx); store.set('best',state.best);
      store.set('totalScore',state.totalScore); store.set('techniques',state.techniques);
    }
    function playEvent(ev){
      if(audio.muted)return;
      var f=GB.noteFreq(ev.midi||60);
      if(ev.type==='kick')audio.tone(120,0.16,'sine',0.5*ev.vel,0,42);
      else if(ev.type==='snare')audio.noise(0.12,0.22*ev.vel,1900);
      else if(ev.type==='hat')audio.noise(0.04,0.08*ev.vel,7000);
      else if(ev.type==='taiko')audio.tone(82,0.5,'sine',0.55,0,38);
      else if(ev.type==='bass')audio.tone(f,ev.dur||0.4,'triangle',0.24*ev.vel);
      else if(ev.type==='pad')audio.tone(f,ev.dur||1.5,'sine',0.07*ev.vel);
      else if(ev.type==='pluck')audio.tone(f,ev.dur||0.3,'triangle',0.16*ev.vel);
    }
    function startRun(){
      audio.ensure();
      state.run=createRun(song(),state.difficulty);
      state.plan=musicPlan(song()); state.planIdx=0;
      state.playing=true;
      state.startAt=performance.now()/1000+0.6;
      startBtn.disabled=true;
      judgeOut.textContent='Duel started — '+song().title+' ('+state.difficulty+'). Slash on the beat!';
      audio.arp([440,660,880],0.09,'triangle',0.1);
    }
    function stopRun(){
      state.playing=false; state.run=null; startBtn.disabled=false;
      judgeOut.textContent='Duel stopped.';
    }
    function finishRun(){
      var g=grade(state.run);
      state.playing=false; startBtn.disabled=false;
      state.totalScore+=g.score;
      var key=bestKey(),prev=state.best[key];
      var isBest=!prev||g.score>prev.score;
      if(isBest)state.best[key]={score:g.score,rank:g.rank,accuracy:Math.round(g.accuracy),maxCombo:g.maxCombo};
      save(); refreshSong();
      if(g.cleared)audio.success(); else audio.fail();
      if(ctx&&ctx.notify)ctx.notify('Neon Samurai',song().title+': rank '+g.rank+' ('+g.score+')');
      GB.overlay(el,(g.cleared?'🏆 Duel won':'💀 Duel lost')+' — rank '+g.rank,
        '<p><b>'+song().title+'</b> · '+state.difficulty+'</p>'+
        '<p>Score <b>'+g.score+'</b>'+(isBest?' · NEW BEST!':'')+' · accuracy '+g.accuracy.toFixed(1)+
        '% · max combo '+g.maxCombo+(g.fullCombo?' · FULL COMBO!':'')+'</p>'+
        '<p>Perfect '+g.counts.perfect+' · Great '+g.counts.great+' · Good '+g.counts.good+' · Miss '+g.counts.miss+'</p>',
        [{label:'Rematch',fn:startRun},{label:'Change song'}]);
      state.run=null;
    }
    function doSlash(dir){
      if(padBtns[dir]){ padBtns[dir].classList.add('gb-pad-hit'); setTimeout(function(){ padBtns[dir].classList.remove('gb-pad-hit'); },130); }
      if(!state.playing||!state.run){ audio.slash(false); return; }
      var t=performance.now()/1000-state.startAt;
      var res=slash(state.run,dir,t,stance().windowMul);
      state.lastJudge=res.result; state.lastJudgeAt=t;
      state.slashFx.push({dir:dir,result:res.result,at:t});
      if(res.result==='perfect'||res.result==='great'){
        audio.slash(res.result==='perfect'); state.enemyFlash=1;
        particles.burst(cv.w*0.72,cv.h*0.42,res.result==='perfect'?34:18,
          {color:['#ff5da2','#7df9ff','#ffe27a'],speed:210,shape:'spark'});
      }else if(res.result==='good'){ audio.slash(false); state.enemyFlash=0.5; }
      else{ audio.fail(); state.playerFlash=1; }
      judgeOut.textContent=res.result.toUpperCase()+
        (res.delta!=null?' ('+(res.delta>0?'+':'')+Math.round(res.delta*1000)+' ms)':'')+
        (res.scoreGain?' +'+res.scoreGain:'')+' · combo '+state.run.combo;
    }
    function showSongs(){
      var html=D().SONGS.slice(0,30).map(function(s){
        var b=state.best[s.id+'|'+state.difficulty];
        return '<div class="gb-log-entry">🎵 <b>'+s.title+'</b> — '+s.artist+' · '+s.bpm+' BPM · '+s.genre+(b?' · best '+b.score+' ('+b.rank+')':'')+'</div>';
      }).join('');
      GB.overlay(el,'🎵 Song list ('+D().SONGS.length+' songs, music generated live)',html,[{label:'Close'}]);
    }
    function showRecords(){
      var keys=Object.keys(state.best);
      var html='<p>Total score across duels: <b>'+state.totalScore+'</b></p>'+
        (keys.length?keys.slice(0,24).map(function(k){
          var b=state.best[k];
          return '<div class="gb-log-entry">🏆 '+k+' — '+b.score+' · rank '+b.rank+' · '+b.accuracy+'% · combo '+b.maxCombo+'</div>';
        }).join(''):'<p>No records yet. Win a duel!</p>');
      GB.overlay(el,'🏆 Records',html,[{label:'Close'}]);
    }
    function showTutorial(){
      GB.overlay(el,'⚔️ Neon Samurai — how to play',
        '<p>1. Pick a <b>song</b> (music is generated live with WebAudio), <b>difficulty</b> and <b>stance</b>.</p>'+
        '<p>2. Arrow notes fly toward the glowing ring. <b>Slash their direction</b> exactly as they cross it: arrow keys, WASD, the slash pad, tap, or swipe.</p>'+
        '<p>3. Timing is graded <b>Perfect / Great / Good / Miss</b>. Combos multiply score; misses hurt you, perfects hurt the enemy.</p>'+
        '<p>4. Survive to the end with high accuracy for an <b>S rank</b>. Best scores per song+difficulty are saved.</p>',
        [{label:'Draw your blade'}]);
    }
    var unbind=GB.bindKeys(el,{
      ArrowUp:function(){ doSlash('up'); },ArrowDown:function(){ doSlash('down'); },
      ArrowLeft:function(){ doSlash('left'); },ArrowRight:function(){ doSlash('right'); },
      w:function(){ doSlash('up'); },s:function(){ doSlash('down'); },
      a:function(){ doSlash('left'); },d:function(){ doSlash('right'); },
      ' ':function(){ if(!state.playing)startRun(); },h:showTutorial
    });
    // Swipe / tap on canvas
    var touchStart=null;
    function onDown(ev){ touchStart=cv.pos(ev); cv.canvas.focus(); }
    function onUp(ev){
      if(!touchStart)return;
      var p=cv.pos(ev),dx=p.x-touchStart.x,dy=p.y-touchStart.y;
      touchStart=null;
      if(Math.abs(dx)<14&&Math.abs(dy)<14){
        // tap quadrant = direction
        var cx=p.x-cv.w/2,cy=p.y-cv.h/2;
        doSlash(Math.abs(cx)>Math.abs(cy)?(cx>0?'right':'left'):(cy>0?'down':'up'));
      }else{
        doSlash(Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up'));
      }
    }
    cv.canvas.addEventListener('pointerdown',onDown);
    cv.canvas.addEventListener('pointerup',onUp);
    var particles=new GB.ParticlePool(600),texts=new GB.FloatTexts();
    var DIR_VEC={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
    var DIR_COLOR={up:'#7df9ff',down:'#ff5da2',left:'#ffe27a',right:'#8affc1'};
    var DIR_GLYPH={up:'⬆',down:'⬇',left:'⬅',right:'➡'};
    function drawFighter(ctx2,x,y,scale,color,flash,facing,t){
      var bob=Math.sin(t*4+x)*3;
      ctx2.save(); ctx2.translate(x,y+bob); ctx2.scale(facing*scale,scale);
      if(flash>0){ ctx2.shadowColor='#fff'; ctx2.shadowBlur=26*flash; }
      ctx2.strokeStyle=color; ctx2.lineWidth=5; ctx2.lineCap='round';
      // legs
      ctx2.beginPath(); ctx2.moveTo(0,0); ctx2.lineTo(-16,44); ctx2.moveTo(0,0); ctx2.lineTo(20,42); ctx2.stroke();
      // torso (kimono)
      ctx2.fillStyle=color; ctx2.globalAlpha=0.85;
      ctx2.beginPath(); ctx2.moveTo(-14,-52); ctx2.lineTo(14,-52); ctx2.lineTo(9,4); ctx2.lineTo(-9,4); ctx2.closePath(); ctx2.fill();
      ctx2.globalAlpha=1;
      // head + topknot
      ctx2.fillStyle='#f2d5b8'; ctx2.beginPath(); ctx2.arc(0,-66,13,0,Math.PI*2); ctx2.fill();
      ctx2.strokeStyle='#222'; ctx2.lineWidth=4;
      ctx2.beginPath(); ctx2.moveTo(0,-78); ctx2.lineTo(3,-90); ctx2.stroke();
      // arm + katana
      var swing=flash>0?Math.sin(flash*Math.PI)*1.5:0.25+Math.sin(t*2)*0.08;
      ctx2.strokeStyle='#f2d5b8'; ctx2.lineWidth=6;
      ctx2.beginPath(); ctx2.moveTo(8,-44); ctx2.lineTo(30,-30+swing*14); ctx2.stroke();
      ctx2.strokeStyle='#e8f6ff'; ctx2.lineWidth=4;
      ctx2.shadowColor=color; ctx2.shadowBlur=12;
      ctx2.beginPath(); ctx2.moveTo(30,-30+swing*14);
      ctx2.lineTo(30+Math.cos(-0.5+swing)*66,-30+swing*14+Math.sin(-0.5+swing)*66); ctx2.stroke();
      ctx2.restore();
    }
    function draw(ctx2,t,runT){
      var g=GB.gradient(ctx2,0,0,0,cv.h,[[0,'#0d0221'],[0.55,'#2a0a4a'],[1,'#12042e']]);
      ctx2.fillStyle=g; ctx2.fillRect(0,0,cv.w,cv.h);
      // neon skyline + moon
      ctx2.fillStyle='#ff5da2'; ctx2.shadowColor='#ff5da2'; ctx2.shadowBlur=34;
      ctx2.beginPath(); ctx2.arc(cv.w*0.82,cv.h*0.2,42,0,Math.PI*2); ctx2.fill();
      ctx2.shadowBlur=0;
      ctx2.fillStyle='rgba(10,4,32,0.9)';
      for(var i=0;i<14;i++){
        var bw=cv.w/14,bh=50+((i*53)%90);
        ctx2.fillRect(i*bw,cv.h*0.78-bh,bw-4,bh);
        ctx2.fillStyle='rgba(125,249,255,0.75)';
        for(var wy=0;wy<4;wy++)if((i+wy)%3===0)ctx2.fillRect(i*bw+6,cv.h*0.78-bh+10+wy*16,5,7);
        ctx2.fillStyle='rgba(10,4,32,0.9)';
      }
      // ground grid
      ctx2.strokeStyle='rgba(255,93,162,0.35)'; ctx2.lineWidth=1;
      for(var gx=0;gx<cv.w;gx+=44){ ctx2.beginPath(); ctx2.moveTo(gx,cv.h*0.78); ctx2.lineTo(gx-30,cv.h); ctx2.stroke(); }
      for(var gy=0;gy<5;gy++){ var yy=cv.h*0.78+gy*gy*3.2; ctx2.beginPath(); ctx2.moveTo(0,yy); ctx2.lineTo(cv.w,yy); ctx2.stroke(); }
      var enemy=(D().ENEMIES||[])[state.songIdx%(D().ENEMIES||[{}]).length]||{color:'#ff5da2',name:'Rival'};
      drawFighter(ctx2,cv.w*0.26,cv.h*0.62,1.05,'#2ee6a8',state.playerFlash,1,t);
      drawFighter(ctx2,cv.w*0.74,cv.h*0.62,1.05,enemy.color,state.enemyFlash,-1,t+2);
      GB.drawText(ctx2,'YOU',cv.w*0.26,cv.h*0.62-118,{size:13,color:'#8affc1',align:'center'});
      GB.drawText(ctx2,enemy.name||'RIVAL',cv.w*0.74,cv.h*0.62-118,{size:13,color:'#ffb3d1',align:'center'});
      if(state.run){
        // HP bars
        function hpBar(x,y,w,frac,color,label){
          ctx2.fillStyle='rgba(0,0,0,0.55)'; GB.roundRect(ctx2,x,y,w,14,7); ctx2.fill();
          ctx2.fillStyle=color; GB.roundRect(ctx2,x,y,Math.max(0,w*frac),14,7); ctx2.fill();
          GB.drawText(ctx2,label,x+8,y+7,{size:11,color:'#fff'});
        }
        hpBar(16,16,cv.w*0.36,state.run.hp/100,'#2ee6a8','HP '+Math.ceil(state.run.hp));
        hpBar(cv.w*0.62,16,cv.w*0.36,state.run.enemyHp/100,'#ff5da2','ENEMY '+Math.ceil(state.run.enemyHp));
        // progress
        var prog=clamp(runT/songDuration(song()),0,1);
        ctx2.fillStyle='rgba(255,255,255,0.18)'; ctx2.fillRect(16,40,cv.w-32,5);
        ctx2.fillStyle='#7df9ff'; ctx2.fillRect(16,40,(cv.w-32)*prog,5);
        // judgement ring centre
        var cx=cv.w/2,cy=cv.h*0.44;
        var beatPhase=runT>0?(runT/beatInterval(song()))%1:0;
        ctx2.strokeStyle='rgba(125,249,255,'+(0.55+0.45*(1-beatPhase))+')';
        ctx2.lineWidth=3+(1-beatPhase)*3;
        ctx2.beginPath(); ctx2.arc(cx,cy,44,0,Math.PI*2); ctx2.stroke();
        ctx2.strokeStyle='rgba(255,93,162,0.8)'; ctx2.lineWidth=2;
        ctx2.beginPath(); ctx2.arc(cx,cy,54,0,Math.PI*2); ctx2.stroke();
        // incoming notes fly from their direction toward the ring
        var approach=DIFFICULTIES[state.difficulty].approach;
        state.run.chart.forEach(function(n){
          if(n.judged)return;
          var until=n.time-runT;
          if(until>approach||until<-0.2)return;
          var k=1-clamp(until/approach,0,1); // 0 far .. 1 at ring
          var vec=DIR_VEC[n.dir];
          var distN=(1-k)*Math.min(cv.w,cv.h)*0.46;
          var nx=cx+vec[0]*distN,ny=cy+vec[1]*distN;
          var r=15+k*13+(n.accent?4:0);
          ctx2.save();
          ctx2.shadowColor=DIR_COLOR[n.dir]; ctx2.shadowBlur=16;
          ctx2.fillStyle='rgba(10,6,30,0.88)';
          ctx2.strokeStyle=DIR_COLOR[n.dir]; ctx2.lineWidth=3;
          ctx2.beginPath(); ctx2.arc(nx,ny,r,0,Math.PI*2); ctx2.fill(); ctx2.stroke();
          ctx2.restore();
          GB.drawText(ctx2,DIR_GLYPH[n.dir],nx,ny+1,{size:r*1.05,color:DIR_COLOR[n.dir],align:'center'});
        });
        // slash fx arcs
        state.slashFx=state.slashFx.filter(function(fx){ return runT-fx.at<0.32; });
        state.slashFx.forEach(function(fx){
          var age=(runT-fx.at)/0.32,vec=DIR_VEC[fx.dir];
          ctx2.save(); ctx2.globalAlpha=1-age;
          ctx2.strokeStyle=fx.result==='perfect'?'#ffe27a':DIR_COLOR[fx.dir];
          ctx2.lineWidth=6-age*4; ctx2.shadowColor=ctx2.strokeStyle; ctx2.shadowBlur=18;
          ctx2.beginPath();
          ctx2.moveTo(cx-vec[1]*70-vec[0]*30,cy+vec[0]*70-vec[1]*30);
          ctx2.lineTo(cx+vec[1]*70+vec[0]*30,cy-vec[0]*70+vec[1]*30);
          ctx2.stroke(); ctx2.restore();
        });
        if(state.lastJudge&&runT-state.lastJudgeAt<0.7){
          var jc={perfect:'#ffe27a',great:'#7df9ff',good:'#8affc1',miss:'#ff6b6b',whiff:'#aaa'}[state.lastJudge];
          GB.drawText(ctx2,state.lastJudge.toUpperCase(),cx,cy-86,
            {size:30,color:jc,align:'center',shadow:'#000',blur:12});
        }
        if(state.run.combo>=5){
          GB.drawText(ctx2,state.run.combo+' COMBO ×'+comboMultiplier(state.run.combo),cx,cy+92,
            {size:22,color:'#ffb3d1',align:'center',shadow:'#000'});
        }
      }else{
        GB.drawText(ctx2,'⚔️ '+song().title,cv.w/2,cv.h*0.3,{size:30,color:'#fff',align:'center',shadow:'#ff5da2',blur:18});
        GB.drawText(ctx2,song().artist+' · '+song().bpm+' BPM · '+state.difficulty,cv.w/2,cv.h*0.3+36,{size:16,color:'#cfe8ff',align:'center'});
        GB.drawText(ctx2,'Press Start duel — slash arrows as they cross the ring',cv.w/2,cv.h*0.3+66,{size:14,color:'#9fb6d8',align:'center'});
      }
    }
    var loop=GB.makeLoop(function(dt,t){
      var runT=0;
      if(state.playing&&state.run){
        runT=performance.now()/1000-state.startAt;
        // schedule music events up to now+0.12
        while(state.planIdx<state.plan.length&&state.plan[state.planIdx].time<=runT+0.12){
          var ev=state.plan[state.planIdx++];
          if(ev.time>=runT-0.05)playEvent(ev);
        }
        var missed=advance(state.run,runT,stance().windowMul);
        if(missed.length){ state.lastJudge='miss'; state.lastJudgeAt=runT; state.playerFlash=1; audio.fail(); }
        scoreChip.set(state.run.score);
        comboChip.set(state.run.combo);
        accChip.set(accuracy(state.run).toFixed(1)+'%');
        if(state.run.finished)finishRun();
      }
      state.enemyFlash=Math.max(0,state.enemyFlash-dt*3.2);
      state.playerFlash=Math.max(0,state.playerFlash-dt*3.2);
      draw(cv.ctx,t,runT);
      particles.update(dt); particles.draw(cv.ctx);
      texts.update(dt); texts.draw(cv.ctx);
    });
    refreshSong(); loop.start();
    if(store.get('seenTutorial',false)===false){ store.set('seenTutorial',true); showTutorial(); }
    return {destroy:function(){
      loop.stop(); unbind(); cv.destroy(); audio.dispose(); save();
      cv.canvas.removeEventListener('pointerdown',onDown);
      cv.canvas.removeEventListener('pointerup',onUp);
    }};
  }


  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({id:'neon-samurai',name:'Neon Samurai',icon:'⚔️',category:'games',open:openSamurai});
  }

})(typeof window !== 'undefined' ? window : globalThis);

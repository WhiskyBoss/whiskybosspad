(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  var D=function(){ return WBP.SignalLostData||{MORSE:{},STATIONS:[],CHAPTERS:[],BANDS:[],ANTENNAS:[],DECODERS:[]}; };
  // Morse codec
  function morseEncode(text){
    var table=D().MORSE,out=[];
    String(text||'').toUpperCase().split('').forEach(function(ch){
      if(ch===' ')out.push('/');
      else if(table[ch])out.push(table[ch]);
    });
    return out.join(' ');
  }
  function morseDecode(code){
    var table=D().MORSE,rev={};
    Object.keys(table).forEach(function(k){ rev[table[k]]=k; });
    return String(code||'').trim().split(/\s+/).map(function(tok){
      if(tok==='/')return ' ';
      return rev[tok]||'�';
    }).join('').replace(/\s+/g,' ').trim();
  }
  function morseTiming(text,wpm){
    var unit=1200/(wpm||20),events=[],t=0;
    morseEncode(text).split('').forEach(function(ch){
      if(ch==='.'){ events.push({on:true,start:t,dur:unit}); t+=unit*2; }
      else if(ch==='-'){ events.push({on:true,start:t,dur:unit*3}); t+=unit*4; }
      else if(ch===' '){ t+=unit*2; }
      else if(ch==='/'){ t+=unit*4; }
    });
    return {events:events,totalMs:t,unitMs:unit};
  }
  function morseDurationMs(text,wpm){ return morseTiming(text,wpm).totalMs; }
  // RF model: Gaussian carrier falloff in log-frequency, gain staging, noise floor.
  function carrierStrength(freqMHz,gainDb,station,antennaDb){
    if(!station||freqMHz<=0)return 0;
    var ratio=Math.log(freqMHz/station.freqMHz);
    var bw=Math.max(0.0004,(station.bandwidthKHz||6)/1000/station.freqMHz);
    var shape=Math.exp(-(ratio*ratio)/(2*bw*bw*9));
    var power=(station.powerDbm+110)/75; // normalise -110..-35 dBm
    var gainFactor=clamp(0.35+gainDb/28,0.1,1.6);
    var ant=1+((antennaDb||0)/40);
    return clamp(shape*power*gainFactor*ant,0,1.25);
  }
  function noiseLevel(freqMHz,gainDb,profile){
    var base=0.16+0.1*Math.sin(Math.log(Math.max(freqMHz,0.01))*7.3);
    var prof=profile?profile.level*0.35:0;
    var gainNoise=clamp((gainDb-18)/60,0,0.35); // too much gain = hiss
    return clamp(base+prof+gainNoise,0.02,0.95);
  }
  function snr(freqMHz,gainDb,station,opts){
    opts=opts||{};
    var s=carrierStrength(freqMHz,gainDb,station,opts.antennaDb);
    var n=noiseLevel(freqMHz,gainDb,opts.noiseProfile);
    return {signal:s,noise:n,ratio:s/Math.max(0.02,n),clarity:clamp((s-n*0.55)*(1+(opts.clarityBonus||0)),0,1)};
  }
  function bestStation(freqMHz,gainDb,stations,opts){
    var best=null,bestVal=0;
    (stations||D().STATIONS).forEach(function(st){
      var v=snr(freqMHz,gainDb,st,opts).clarity;
      if(v>bestVal){ bestVal=v; best=st; }
    });
    return {station:best,clarity:bestVal};
  }
  function stationsNear(freqMHz,ratio,stations){
    ratio=ratio||0.08;
    return (stations||D().STATIONS).filter(function(st){
      return Math.abs(Math.log(st.freqMHz/freqMHz))<ratio;
    }).sort(function(a,b){ return Math.abs(a.freqMHz-freqMHz)-Math.abs(b.freqMHz-freqMHz); });
  }
  function decodeProgress(clarity,dt,rate){
    if(clarity<0.32)return 0;
    return clamp((clarity-0.3)*1.6,0,1)*(rate||0.14)*dt;
  }
  function revealedText(full,progress){
    var n=Math.floor(clamp(progress,0,1)*full.length);
    return full.slice(0,n)+full.slice(n).replace(/[A-Za-z0-9]/g,'·');
  }
  function scoreDecode(station,clarity,seconds){
    var base=station?station.reward:50;
    var speedBonus=Math.max(0,120-(seconds||60));
    return Math.round(base*(0.6+clarity)+speedBonus);
  }
  function chapterProgress(chapter,foundIds){
    var linked=D().STATIONS.filter(function(s){ return s.chapter===chapter.number; });
    var found=linked.filter(function(s){ return foundIds.indexOf(s.id)>=0; }).length;
    return {found:found,total:linked.length,required:chapter.requiredStations,
      complete:found>=chapter.requiredStations,
      fraction:linked.length?found/linked.length:0};
  }
  function unlockedChapters(foundIds){
    var out=[];
    D().CHAPTERS.forEach(function(ch,i){
      if(i===0){ out.push(ch); return; }
      var prev=D().CHAPTERS[i-1];
      if(chapterProgress(prev,foundIds).complete)out.push(ch);
    });
    return out;
  }
  // Spectrum + waterfall model (pure arrays; UI paints them)
  function spectrumRow(centerMHz,spanRatio,gainDb,stations,opts){
    opts=opts||{}; var bins=opts.bins||96,row=[],rng=GB.seededRng?GB.seededRng((opts.seed||1)+Math.floor((opts.time||0)*8)):Math.random;
    for(var i=0;i<bins;i++){
      var f=centerMHz*Math.exp((i/(bins-1)-0.5)*spanRatio);
      var v=noiseLevel(f,gainDb,opts.noiseProfile)*(0.55+rng()*0.7);
      (stations||D().STATIONS).forEach(function(st){
        v+=carrierStrength(f,gainDb,st,opts.antennaDb)*0.9;
      });
      row.push(clamp(v,0,1.4));
    }
    return row;
  }
  function Waterfall(rows,bins){ this.rows=[]; this.maxRows=rows||90; this.bins=bins||96; }
  Waterfall.prototype.push=function(row){ this.rows.unshift(row.slice(0,this.bins)); if(this.rows.length>this.maxRows)this.rows.pop(); };
  Waterfall.prototype.peak=function(){
    var best=0,bi=-1;
    if(!this.rows.length)return {value:0,bin:-1};
    this.rows[0].forEach(function(v,i){ if(v>best){ best=v; bi=i; } });
    return {value:best,bin:bi};
  };
  function gradeSignal(clarity){
    if(clarity>=0.9)return 'S9+ crystal clear';
    if(clarity>=0.72)return 'S9 strong';
    if(clarity>=0.55)return 'S7 readable';
    if(clarity>=0.4)return 'S5 weak but copyable';
    if(clarity>=0.28)return 'S3 barely there';
    return 'in the noise';
  }
  function searchHint(station,freqMHz){
    if(!station)return 'No carrier locked.';
    var ratio=station.freqMHz/freqMHz;
    if(Math.abs(Math.log(ratio))<0.002)return 'You are on frequency.';
    return ratio>1?'Tune higher — the carrier is above you.':'Tune lower — the carrier is below you.';
  }
  WBP.SignalLost={
    morseEncode:morseEncode,morseDecode:morseDecode,morseTiming:morseTiming,morseDurationMs:morseDurationMs,
    carrierStrength:carrierStrength,noiseLevel:noiseLevel,snr:snr,bestStation:bestStation,
    stationsNear:stationsNear,decodeProgress:decodeProgress,revealedText:revealedText,
    scoreDecode:scoreDecode,chapterProgress:chapterProgress,unlockedChapters:unlockedChapters,
    spectrumRow:spectrumRow,Waterfall:Waterfall,gradeSignal:gradeSignal,searchHint:searchHint
  };
  if(WBP.SignalLostSystems)Object.assign(WBP.SignalLost,WBP.SignalLostSystems);

  function openSignal(el,ctx){
    var store=GB.makeStore(ctx,'gamesb-signal-');
    var audio=new GB.AudioEngine(); audio.muted=store.get('muted',false);
    var state={
      freq:store.get('freq',7.1),gain:store.get('gain',16),
      found:store.get('found',[]),score:store.get('score',0),
      log:store.get('log',[]),chapter:store.get('chapter',1),
      antenna:store.get('antenna',0),decoder:store.get('decoder',0),
      progress:{},lockedId:null,lockTime:0,mode:'tune',time:0
    };
    el.innerHTML=''; el.classList.add('gb-game','gb-signal');
    var header=GB.el('div','gb-header');
    header.appendChild(GB.el('div','gb-title','📻 Signal Lost'));
    var scoreChip=GB.statChip('Score',state.score),foundChip=GB.statChip('Stations',state.found.length+'/'+D().STATIONS.length),
        chapChip=GB.statChip('Chapter',state.chapter);
    header.appendChild(scoreChip); header.appendChild(foundChip); header.appendChild(chapChip);
    var muteBtn=GB.btn(audio.muted?'🔇':'🔊','gb-btn-ghost',function(){ audio.muted=!audio.muted; audio.setMuted(audio.muted); muteBtn.textContent=audio.muted?'🔇':'🔊'; store.set('muted',audio.muted); });
    header.appendChild(muteBtn);
    header.appendChild(GB.btn('? Help','gb-btn-ghost',showTutorial));
    header.appendChild(GB.btn('✕','gb-btn-ghost',function(){ if(ctx&&ctx.close)ctx.close(); }));
    el.appendChild(header);
    var main=GB.el('div','gb-main'); el.appendChild(main);
    var stage=GB.el('div','gb-stage gb-signal-stage'); main.appendChild(stage);
    var cv=GB.makeCanvas(stage,'gb-signal-canvas');
    var side=GB.el('div','gb-side'); main.appendChild(side);
    var readout=GB.panel('Receiver','gb-readout'); side.appendChild(readout);
    var freqOut=GB.el('div','gb-freq-readout',''); readout.appendChild(freqOut);
    var gradeOut=GB.el('div','gb-grade',''); readout.appendChild(gradeOut);
    var hintOut=GB.el('div','gb-hint','Sweep the dial. Watch the waterfall for bright carriers.'); readout.appendChild(hintOut);
    var msgPanel=GB.panel('Decoded message','gb-message'); side.appendChild(msgPanel);
    var msgOut=GB.el('div','gb-message-text','— static —'); msgPanel.appendChild(msgOut);
    var morseOut=GB.el('div','gb-morse-text',''); msgPanel.appendChild(morseOut);
    var decodeBar=GB.el('div','gb-progress'); var decodeFill=GB.el('div','gb-progress-fill'); decodeBar.appendChild(decodeFill); msgPanel.appendChild(decodeBar);
    var controls=GB.panel('Tuning','gb-controls'); side.appendChild(controls);
    var bandSel=GB.selectBox('Band',D().BANDS.map(function(b){ return {value:b.id,label:b.name+' ('+b.minMHz+'–'+b.maxMHz+' MHz)'}; }),D().BANDS[3].id,function(id){
      var b=D().BANDS.filter(function(x){ return x.id===id; })[0];
      if(b){ state.freq=Math.sqrt(b.minMHz*b.maxMHz); freqSlider.set(logToSlider(state.freq)); save(); }
    });
    controls.appendChild(bandSel);
    function sliderToLog(v){ return Math.exp(GB.lerp(Math.log(0.15),Math.log(470),v/1000)); }
    function logToSlider(f){ return Math.round(GB.invLerp(Math.log(0.15),Math.log(470),Math.log(f))*1000); }
    var freqSlider=GB.slider('Frequency',0,1000,1,logToSlider(state.freq),function(v){ return sliderToLog(v).toFixed(3)+' MHz'; },function(v){ state.freq=sliderToLog(v); });
    controls.appendChild(freqSlider);
    var gainSlider=GB.slider('Gain',0,40,0.5,state.gain,function(v){ return v.toFixed(0)+' dB'; },function(v){ state.gain=v; });
    controls.appendChild(gainSlider);
    var fineRow=GB.el('div','gb-btn-row');
    [['◀◀',0.97],['◀',0.997],['▶',1.003],['▶▶',1.03]].forEach(function(pair){
      fineRow.appendChild(GB.btn(pair[0],'gb-btn-small',function(){ state.freq=clamp(state.freq*pair[1],0.15,470); freqSlider.set(logToSlider(state.freq)); audio.click(); }));
    });
    controls.appendChild(fineRow);
    var actRow=GB.el('div','gb-btn-row');
    var listenBtn=GB.btn('🔊 Listen','gb-btn-primary',listen);
    actRow.appendChild(listenBtn);
    actRow.appendChild(GB.btn('📖 Log book','',showLog));
    actRow.appendChild(GB.btn('📚 Chapters','',showChapters));
    actRow.appendChild(GB.btn('🛠 Upgrades','',showUpgrades));
    controls.appendChild(actRow);
    var chapterPanel=GB.panel('Story','gb-chapter'); side.appendChild(chapterPanel);
    var chapterOut=GB.el('div','gb-chapter-text',''); chapterPanel.appendChild(chapterOut);
    function currentChapter(){ return D().CHAPTERS[clamp(state.chapter-1,0,D().CHAPTERS.length-1)]; }
    function refreshChapter(){
      var ch=currentChapter(); if(!ch)return;
      var p=chapterProgress(ch,state.found);
      chapterOut.innerHTML='';
      chapterOut.appendChild(GB.el('div','gb-chapter-title','Ch.'+ch.number+' — '+ch.title));
      chapterOut.appendChild(GB.el('p','',ch.intro));
      chapterOut.appendChild(GB.el('p','gb-hint',ch.objective+' ('+p.found+'/'+p.required+')'));
      chapterOut.appendChild(GB.el('p','gb-hint',ch.clue));
      chapChip.set(state.chapter);
    }
    function save(){
      store.set('freq',state.freq); store.set('gain',state.gain);
      store.set('found',state.found); store.set('score',state.score);
      store.set('log',state.log); store.set('chapter',state.chapter);
      store.set('antenna',state.antenna); store.set('decoder',state.decoder);
      scoreChip.set(state.score); foundChip.set(state.found.length+'/'+D().STATIONS.length);
    }
    function opts(){
      var ant=D().ANTENNAS[state.antenna],dec=D().DECODERS[state.decoder];
      return {antennaDb:ant?ant.gainDb:0,clarityBonus:dec?dec.clarity:0};
    }
    function listen(){
      var best=bestStation(state.freq,state.gain,null,opts());
      if(!best.station||best.clarity<0.25){ audio.noise(0.7,0.12,900); GB.toast(el,'Only static… raise clarity above S5.'); return; }
      var st=best.station;
      if(st.type==='morse'||st.type==='numbers'){
        var timing=morseTiming(st.morse.slice(0,60),18);
        timing.events.forEach(function(ev){ audio.tone(720,ev.dur/1000,'sine',0.12,ev.start/1000); });
        GB.toast(el,'Morse from '+st.callsign+' — watch the decode fill.');
      }else if(st.type==='music'){
        var notes=GB.scaleNotes(57,'hirajoshi',2);
        for(var i=0;i<12;i++)audio.tone(GB.noteFreq(notes[(i*2+st.chapter)%notes.length]),0.34,'triangle',0.1,i*0.24);
        GB.toast(el,'A melody drifts in from '+st.location+'.');
      }else{
        // voice-ish synth: formant-ish warbling tones under the words
        for(var j=0;j<16;j++)audio.tone(140+Math.sin(j*1.7)*45+((j*37)%60),0.13,'sawtooth',0.035,j*0.14);
        audio.noise(2.2,0.02,2400);
        GB.toast(el,st.operator+' is speaking from '+st.location+'…');
      }
    }
    function fileStation(st,clarity){
      if(state.found.indexOf(st.id)>=0)return;
      state.found.push(st.id);
      var pts=scoreDecode(st,clarity,state.lockTime);
      state.score+=pts;
      state.log.unshift({id:st.id,name:st.name,callsign:st.callsign,freq:st.freqMHz,
        message:st.morse,voice:st.voice,location:st.location,operator:st.operator,
        chapter:st.chapter,points:pts,when:new Date().toLocaleString()});
      audio.success();
      if(ctx&&ctx.notify)ctx.notify('Signal Lost','Decoded '+st.name+' (+'+pts+')');
      var ch=currentChapter();
      if(ch&&chapterProgress(ch,state.found).complete&&state.chapter<D().CHAPTERS.length){
        GB.overlay(el,'Chapter complete: '+ch.title,'<p>'+ch.outro+'</p><p>+'+ch.reward+' points.</p>',
          [{label:'Next chapter',fn:function(){ state.chapter++; state.score+=ch.reward; refreshChapter(); save(); }}]);
      }else{
        GB.overlay(el,'📻 '+st.name+' ('+st.callsign+')',
          '<p><b>'+st.freqMHz+' MHz</b> · '+st.location+' · '+st.operator+'</p><p>'+st.voice+'</p><p class="gb-morse-text">'+morseEncode(st.morse.slice(0,80))+'</p><p>+'+pts+' points · '+gradeSignal(clarity)+'</p>',
          [{label:'File in log book'}]);
      }
      save(); refreshChapter();
    }
    function showLog(){
      var html=state.log.length?state.log.slice(0,30).map(function(e){
        return '<div class="gb-log-entry"><b>'+e.name+'</b> '+e.callsign+' · '+e.freq+' MHz<br><span>'+e.message+'</span><br><small>'+e.location+' · '+e.operator+' · +'+e.points+' · '+e.when+'</small></div>';
      }).join(''):'<p>No stations decoded yet. Sweep the dial and hold a carrier until the decode bar fills.</p>';
      GB.overlay(el,'📖 Log book ('+state.found.length+'/'+D().STATIONS.length+')',html,[{label:'Close'}]);
    }
    function showChapters(){
      var unlocked=unlockedChapters(state.found);
      var html=D().CHAPTERS.map(function(ch){
        var p=chapterProgress(ch,state.found);
        var open=unlocked.indexOf(ch)>=0;
        return '<div class="gb-log-entry">'+(open?'🔓':'🔒')+' <b>Ch.'+ch.number+' '+ch.title+'</b> — '+p.found+'/'+p.required+' stations'+(p.complete?' ✓':'')+'</div>';
      }).join('');
      GB.overlay(el,'📚 Story chapters',html,[{label:'Close'}]);
    }
    function showUpgrades(){
      var ant=D().ANTENNAS[state.antenna+1],dec=D().DECODERS[state.decoder+1];
      var html='<p>Score is your currency: <b>'+state.score+'</b></p>'+
        '<p>Antenna: <b>'+(D().ANTENNAS[state.antenna]?D().ANTENNAS[state.antenna].name:'none')+'</b>'+(ant?'<br>Next: '+ant.name+' (+'+ant.gainDb+' dB) — '+ant.cost+' pts':' (max)')+'</p>'+
        '<p>Decoder: <b>'+(D().DECODERS[state.decoder]?D().DECODERS[state.decoder].name:'none')+'</b>'+(dec?'<br>Next: '+dec.name+' — '+dec.cost+' pts':' (max)')+'</p>';
      var buttons=[{label:'Close'}];
      if(ant&&state.score>=ant.cost)buttons.unshift({label:'Buy antenna ('+ant.cost+')',fn:function(){ state.score-=ant.cost; state.antenna++; save(); GB.toast(el,'Installed '+ant.name); }});
      if(dec&&state.score>=dec.cost)buttons.unshift({label:'Buy decoder ('+dec.cost+')',fn:function(){ state.score-=dec.cost; state.decoder++; save(); GB.toast(el,'Installed '+dec.name); }});
      GB.overlay(el,'🛠 Upgrades',html,buttons);
    }
    function showTutorial(){
      GB.overlay(el,'📻 Signal Lost — how to play',
        '<p>1. Pick a <b>band</b>, then sweep <b>Frequency</b> (slider, ◀ ▶, ←/→ keys, or drag on the waterfall).</p>'+
        '<p>2. Bright vertical streaks in the <b>waterfall</b> are hidden stations. Centre one under the needle.</p>'+
        '<p>3. Raise <b>Gain</b> (↑/↓) until the signal is readable — too much gain adds hiss.</p>'+
        '<p>4. Hold clarity above S5 and the <b>decode bar</b> fills. Morse, numbers, music and voice stations each sound different — press <b>Listen</b>.</p>'+
        '<p>5. Decode stations to complete <b>story chapters</b>, earn points, and buy antennas/decoders. Progress is saved automatically. 模擬資料 — fictional stations.</p>',
        [{label:'Start listening'}]);
    }
    // Pointer tuning on canvas: drag horizontally = frequency, vertical = gain.
    var dragging=null;
    function onDown(ev){ dragging={x:cv.pos(ev).x,y:cv.pos(ev).y,freq:state.freq,gain:state.gain}; cv.canvas.focus(); }
    function onMove(ev){
      if(!dragging)return; var p=cv.pos(ev);
      state.freq=clamp(dragging.freq*Math.exp((p.x-dragging.x)/220),0.15,470);
      state.gain=clamp(dragging.gain+(dragging.y-p.y)/6,0,40);
      freqSlider.set(logToSlider(state.freq)); gainSlider.set(state.gain);
    }
    function onUp(){ dragging=null; save(); }
    cv.canvas.addEventListener('pointerdown',onDown);
    cv.canvas.addEventListener('pointermove',onMove);
    cv.canvas.addEventListener('pointerup',onUp);
    cv.canvas.addEventListener('pointercancel',onUp);
    var unbind=GB.bindKeys(el,{
      ArrowLeft:function(){ state.freq=clamp(state.freq*0.996,0.15,470); freqSlider.set(logToSlider(state.freq)); },
      ArrowRight:function(){ state.freq=clamp(state.freq*1.004,0.15,470); freqSlider.set(logToSlider(state.freq)); },
      ArrowUp:function(){ state.gain=clamp(state.gain+1,0,40); gainSlider.set(state.gain); },
      ArrowDown:function(){ state.gain=clamp(state.gain-1,0,40); gainSlider.set(state.gain); },
      ' ':listen,l:showLog,c:showChapters,h:showTutorial
    });
    var waterfall=new Waterfall(110,110),particles=new GB.ParticlePool(300),texts=new GB.FloatTexts();
    var rowTimer=0;
    function drawWaterfall(ctx,w,h){
      var rows=waterfall.rows,rh=h/Math.max(1,waterfall.maxRows);
      for(var y=0;y<rows.length;y++){
        var row=rows[y],bw=w/row.length;
        for(var x=0;x<row.length;x++){
          var v=clamp(row[x],0,1);
          var hue=265-v*215,light=4+v*58;
          ctx.fillStyle='hsl('+hue+' 85% '+light+'%)';
          ctx.fillRect(x*bw,y*rh,bw+1,rh+1);
        }
      }
      // centre needle + frequency scale
      ctx.strokeStyle='rgba(255,220,120,0.95)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(w/2,0); ctx.lineTo(w/2,h); ctx.stroke();
      ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.fillRect(0,h-24,w,24);
      for(var i=0;i<=8;i++){
        var f=state.freq*Math.exp((i/8-0.5)*0.22);
        GB.drawText(ctx,f<10?f.toFixed(2):f.toFixed(1),w*i/8,h-12,{size:11,color:'#cfe8ff',align:i===0?'left':(i===8?'right':'center')});
      }
      // spectrum trace on top
      if(rows.length){
        ctx.strokeStyle='#7df9ff'; ctx.lineWidth=2; ctx.beginPath();
        rows[0].forEach(function(v,x){ var px=x/(rows[0].length-1)*w,py=64-clamp(v,0,1.2)*52; if(x===0)ctx.moveTo(px,py); else ctx.lineTo(px,py); });
        ctx.stroke();
      }
    }
    var loop=GB.makeLoop(function(dt,t){
      state.time+=dt; rowTimer+=dt;
      var best=bestStation(state.freq,state.gain,null,opts());
      if(rowTimer>0.07){
        rowTimer=0;
        waterfall.push(spectrumRow(state.freq,0.22,state.gain,null,
          {bins:110,seed:7,time:t,antennaDb:opts().antennaDb}));
      }
      // decode progression
      if(best.station&&best.clarity>0.32){
        if(state.lockedId!==best.station.id){ state.lockedId=best.station.id; state.lockTime=0; }
        state.lockTime+=dt;
        var id=best.station.id;
        state.progress[id]=clamp((state.progress[id]||0)+decodeProgress(best.clarity,dt),0,1);
        if(state.progress[id]>=1&&state.found.indexOf(id)<0){
          particles.burst(cv.w/2,90,42,{color:['#ffe27a','#7df9ff','#ff9de2'],speed:150});
          texts.add(cv.w/2,70,'DECODED +'+scoreDecode(best.station,best.clarity,state.lockTime),'#ffe27a',20);
          fileStation(best.station,best.clarity);
        }
      }else{ state.lockedId=null; }
      freqOut.textContent=state.freq.toFixed(4)+' MHz · gain '+state.gain.toFixed(0)+' dB';
      gradeOut.textContent=best.station?gradeSignal(best.clarity)+' · clarity '+Math.round(best.clarity*100)+'%':'in the noise';
      hintOut.textContent=best.station&&best.clarity>0.18?searchHint(best.station,state.freq):'Sweep slowly — bright streaks are stations. '+ (currentChapter()?currentChapter().clue:'');
      if(best.station&&best.clarity>0.3){
        var prog=state.progress[best.station.id]||(state.found.indexOf(best.station.id)>=0?1:0);
        msgOut.textContent=revealedText(best.station.voice,prog);
        morseOut.textContent=morseEncode(best.station.morse.slice(0,70));
        decodeFill.style.width=Math.round(prog*100)+'%';
      }else{
        msgOut.textContent='— static —'; morseOut.textContent='';
        decodeFill.style.width='0%';
      }
      var ctx2=cv.ctx;
      ctx2.fillStyle='#070312'; ctx2.fillRect(0,0,cv.w,cv.h);
      drawWaterfall(ctx2,cv.w,cv.h);
      particles.update(dt); particles.draw(ctx2);
      texts.update(dt); texts.draw(ctx2);
      if(best.station&&best.clarity>0.3){
        GB.drawText(ctx2,best.station.callsign+' · '+best.station.type.toUpperCase(),cv.w/2,26,{size:15,color:'#ffe27a',align:'center',shadow:'#000'});
      }
    });
    refreshChapter(); save(); loop.start();
    if(store.get('seenTutorial',false)===false){ store.set('seenTutorial',true); showTutorial(); }
    return {destroy:function(){
      loop.stop(); unbind(); cv.destroy(); audio.dispose(); save();
      cv.canvas.removeEventListener('pointerdown',onDown);
      cv.canvas.removeEventListener('pointermove',onMove);
      cv.canvas.removeEventListener('pointerup',onUp);
      cv.canvas.removeEventListener('pointercancel',onUp);
    }};
  }


  if (typeof WBP !== 'undefined' && WBP.registerApp) {
    WBP.registerApp({id:'signal-lost',name:'Signal Lost',icon:'📻',category:'games',open:openSignal});
  }

})(typeof window !== 'undefined' ? window : globalThis);

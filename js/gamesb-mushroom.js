(function (global) {
  'use strict';
  var WBP = global.WBP || (global.WBP = {});

  var GB=WBP.GamesBCommon||{};
  var clamp=GB.clamp||function(v,a,b){return v<a?a:(v>b?b:v);};
  var D=function(){ return WBP.MushroomData||{SPECIES:[],SEASONS:[],TERRAIN:[],BLIGHTS:[],GOALS:[],EVENTS:[]}; };
  // Cell: {terrain, nutrients, moisture, hypha:0..1, speciesIdx, fruit:0..1, blight:0..1, age}
  function createGrid(w,h,seed){
    var rng=GB.seededRng?GB.seededRng(seed||42):Math.random;
    var cells=[];
    for(var y=0;y<h;y++)for(var x=0;x<w;x++){
      var t=D().TERRAIN.length?D().TERRAIN[Math.floor(rng()*Math.min(10,D().TERRAIN.length))]:{nutrients:0.8,moisture:0.6,growthMul:1};
      cells.push({x:x,y:y,terrain:t,nutrients:t.nutrients*(0.6+rng()*0.9),
        moisture:clamp(t.moisture*(0.7+rng()*0.6),0,1),hypha:0,speciesIdx:-1,
        fruit:0,blight:0,age:0,sporeBank:rng()*0.2});
    }
    return {w:w,h:h,cells:cells,day:0,seasonIdx:0,nutrientPool:60,spores:30,fruitHarvested:0,totalSpores:0};
  }
  function cellAt(grid,x,y){
    if(x<0||y<0||x>=grid.w||y>=grid.h)return null;
    return grid.cells[y*grid.w+x];
  }
  function neighbours(grid,x,y){
    var out=[];
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
      var c=cellAt(grid,x+d[0],y+d[1]); if(c)out.push(c);
    });
    return out;
  }
  function inoculate(grid,x,y,speciesIdx,amount){
    var c=cellAt(grid,x,y); if(!c)return false;
    c.speciesIdx=speciesIdx; c.hypha=clamp(Math.max(c.hypha,amount||0.6),0,1);
    c.blight=Math.max(0,c.blight-0.3);
    return true;
  }
  function speciesOf(cell){ return cell.speciesIdx>=0?D().SPECIES[cell.speciesIdx]:null; }
  function seasonOf(grid){ return D().SEASONS[grid.seasonIdx%D().SEASONS.length]||{moisture:0.6,light:0.6,growthMul:1,sporeMul:1,blightMul:1,name:'spring'}; }
  // One simulation tick (a "day" fraction). rng injectable for tests.
  function tick(grid,dt,rng,mutationsOwned){
    rng=rng||Math.random; dt=dt||1;
    var season=seasonOf(grid);
    var mut={growth:1,resistance:0,spore:1,yield:1,moisture:0,fruit:1};
    (mutationsOwned||[]).forEach(function(id){
      var m=(D().MUTATIONS||[]).filter(function(x){ return x.id===id; })[0];
      if(!m)return;
      if(m.kind==='growth')mut.growth+=m.amount;
      else if(m.kind==='resistance')mut.resistance+=m.amount;
      else if(m.kind==='spore')mut.spore+=m.amount;
      else if(m.kind==='yield')mut.yield+=m.amount;
      else if(m.kind==='moisture')mut.moisture+=m.amount;
      else if(m.kind==='fruit')mut.fruit+=m.amount;
    });
    var growthEvents=[],newBlight=[];
    // snapshot hypha so growth is synchronous
    var snapshot=grid.cells.map(function(c){ return {hypha:c.hypha,speciesIdx:c.speciesIdx,blight:c.blight}; });
    grid.cells.forEach(function(c,idx){
      var sp=speciesOf(c);
      // moisture drifts toward season + terrain
      c.moisture=clamp(c.moisture+((season.moisture+c.terrain.moisture)/2-c.moisture)*0.08*dt+mut.moisture*0.01,0,1);
      if(c.hypha>0&&sp){
        c.age+=dt;
        var moistureFit=1-Math.abs(c.moisture-sp.moistureNeed);
        var seasonFit=(sp.season==='all'||sp.season===season.name)?1.25:0.65;
        var food=clamp(c.nutrients,0,1.4);
        var rate=sp.growth*season.growthMul*seasonFit*moistureFit*c.terrain.growthMul*mut.growth;
        var grow=rate*0.16*dt*clamp(food,0.15,1)*(1-c.blight*0.8);
        c.hypha=clamp(c.hypha+grow*(1-c.hypha),0,1);
        // consume local nutrients, yield some to the shared pool (transport cords)
        var eaten=Math.min(c.nutrients,sp.nutrientUse*0.05*dt*c.hypha);
        c.nutrients-=eaten;
        grid.nutrientPool+=eaten*sp.nutrientYield*mut.yield*2.2;
        // fruiting when mature, fed and moist
        if(c.hypha>0.72&&c.moisture>sp.moistureNeed-0.25&&grid.nutrientPool>1){
          var fruitRate=0.05*dt*mut.fruit*seasonFit*(grid.nutrientPool>20?1.4:0.7);
          c.fruit=clamp(c.fruit+fruitRate,0,1);
          grid.nutrientPool=Math.max(0,grid.nutrientPool-fruitRate*sp.fruitValue*0.12);
        }
        // spore production from fruit
        if(c.fruit>0.55){
          var sporeGain=sp.sporeRate*season.sporeMul*mut.spore*dt*c.fruit*0.6;
          grid.spores+=sporeGain; grid.totalSpores+=sporeGain;
          c.sporeBank=clamp(c.sporeBank+sporeGain*0.05,0,1);
        }
        // blight damage
        if(c.blight>0){
          var resist=clamp(sp.blightResistance+mut.resistance,0,0.98);
          c.hypha=clamp(c.hypha-c.blight*(1-resist)*0.14*dt,0,1);
          c.fruit=clamp(c.fruit-c.blight*0.1*dt,0,1);
          if(c.hypha<=0.02){ c.speciesIdx=-1; c.fruit=0; }
        }
        // hyphal tip growth into neighbours
        if(snapshot[idx].hypha>0.35){
          neighbours(grid,c.x,c.y).forEach(function(n){
            var ns=snapshot[n.y*grid.w+n.x];
            if(ns.hypha<0.25&&rng()<rate*0.34*dt*(1-n.blight)){
              growthEvents.push({x:n.x,y:n.y,speciesIdx:c.speciesIdx,amount:0.3+rng()*0.3});
            }
          });
          // long-distance spore jumps
          if(c.fruit>0.8&&rng()<sp.sporeRate*0.05*dt){
            var tx=clamp(c.x+Math.floor((rng()-0.5)*10),0,grid.w-1);
            var ty=clamp(c.y+Math.floor((rng()-0.5)*10),0,grid.h-1);
            growthEvents.push({x:tx,y:ty,speciesIdx:c.speciesIdx,amount:0.25});
          }
        }
      }
      // blight spread (even through empty soil, faster through hyphae)
      if(snapshot[idx].blight>0.3){
        neighbours(grid,c.x,c.y).forEach(function(n){
          var nsp=speciesOf(n);
          var resist=nsp?clamp(nsp.blightResistance+mut.resistance,0,0.98):0.15;
          if(rng()<0.16*season.blightMul*dt*(1-resist)*(n.hypha>0?1.5:0.6)){
            newBlight.push({x:n.x,y:n.y,amount:0.25+rng()*0.35});
          }
        });
        c.blight=clamp(c.blight+0.03*dt,0,1);
      }
      // nutrient regeneration from leaf fall
      c.nutrients=clamp(c.nutrients+0.012*dt*(season.name==='autumn'?2.2:1),0,2);
    });
    growthEvents.forEach(function(ev){
      var c=cellAt(grid,ev.x,ev.y);
      if(c&&c.hypha<0.3){ c.speciesIdx=ev.speciesIdx; c.hypha=Math.max(c.hypha,ev.amount); }
    });
    newBlight.forEach(function(ev){
      var c=cellAt(grid,ev.x,ev.y);
      if(c)c.blight=clamp(c.blight+ev.amount,0,1);
    });
    grid.day+=dt;
    return grid;
  }
  function advanceSeason(grid){
    grid.seasonIdx=(grid.seasonIdx+1)%D().SEASONS.length;
    return seasonOf(grid);
  }
  function applyEvent(grid,event){
    grid.cells.forEach(function(c){
      c.moisture=clamp(c.moisture+event.moistureDelta,0,1);
    });
    grid.nutrientPool=Math.max(0,grid.nutrientPool+event.nutrientDelta);
    return grid;
  }
  function seedBlight(grid,x,y,radius,amount){
    var n=0;
    grid.cells.forEach(function(c){
      if(Math.abs(c.x-x)+Math.abs(c.y-y)<=(radius||1)){ c.blight=clamp(c.blight+(amount||0.6),0,1); n++; }
    });
    return n;
  }
  function cleanse(grid,x,y,radius){
    var n=0;
    grid.cells.forEach(function(c){
      if(Math.abs(c.x-x)+Math.abs(c.y-y)<=(radius||2)&&c.blight>0){ c.blight=0; n++; }
    });
    return n;
  }
  function water(grid,x,y,radius,amount){
    grid.cells.forEach(function(c){
      var d=Math.abs(c.x-x)+Math.abs(c.y-y);
      if(d<=(radius||2))c.moisture=clamp(c.moisture+(amount||0.35)*(1-d/((radius||2)+1)),0,1);
    });
  }
  function feed(grid,x,y,radius,amount){
    grid.cells.forEach(function(c){
      if(Math.abs(c.x-x)+Math.abs(c.y-y)<=(radius||2))c.nutrients=clamp(c.nutrients+(amount||0.7),0,2.5);
    });
  }
  function harvest(grid){
    var caps=0,value=0;
    grid.cells.forEach(function(c){
      if(c.fruit>=0.85){
        var sp=speciesOf(c);
        caps++; value+=sp?sp.fruitValue:10; c.fruit=0.15;
      }
    });
    grid.fruitHarvested+=caps;
    grid.spores+=value*0.25; grid.totalSpores+=value*0.25;
    return {caps:caps,value:value};
  }
  function stats(grid){
    var covered=0,blighted=0,fruiting=0,speciesSet={},hyphaSum=0;
    grid.cells.forEach(function(c){
      if(c.hypha>0.25){ covered++; hyphaSum+=c.hypha; if(c.speciesIdx>=0)speciesSet[c.speciesIdx]=true; }
      if(c.blight>0.3)blighted++;
      if(c.fruit>=0.85)fruiting++;
    });
    var total=grid.cells.length;
    return {coverage:covered/total*100,coveredCells:covered,blightPct:blighted/total*100,
      blightedCells:blighted,fruitReady:fruiting,speciesCount:Object.keys(speciesSet).length,
      networkStrength:hyphaSum,nutrientPool:grid.nutrientPool,spores:grid.spores,
      fruitHarvested:grid.fruitHarvested,day:grid.day,season:seasonOf(grid).name};
  }
  function goalProgress(goal,grid){
    var s=stats(grid),value=0;
    if(goal.kind==='coverage')value=s.coverage;
    else if(goal.kind==='nutrients')value=s.nutrientPool;
    else if(goal.kind==='fruit')value=s.fruitHarvested;
    else if(goal.kind==='spores')value=grid.totalSpores;
    else if(goal.kind==='blightFree')value=100-s.blightPct;
    else if(goal.kind==='species')value=s.speciesCount;
    else if(goal.kind==='network')value=s.networkStrength;
    return {value:value,target:goal.target,fraction:clamp(value/goal.target,0,1),complete:value>=goal.target};
  }
  function serialize(grid){
    return {w:grid.w,h:grid.h,day:grid.day,seasonIdx:grid.seasonIdx,
      nutrientPool:grid.nutrientPool,spores:grid.spores,fruitHarvested:grid.fruitHarvested,
      totalSpores:grid.totalSpores,
      cells:grid.cells.map(function(c){ return [Math.round(c.hypha*100),c.speciesIdx,
        Math.round(c.fruit*100),Math.round(c.blight*100),Math.round(c.nutrients*100),Math.round(c.moisture*100)]; })};
  }
  function deserialize(data,seed){
    var grid=createGrid(data.w,data.h,seed||42);
    grid.day=data.day; grid.seasonIdx=data.seasonIdx; grid.nutrientPool=data.nutrientPool;
    grid.spores=data.spores; grid.fruitHarvested=data.fruitHarvested; grid.totalSpores=data.totalSpores||0;
    data.cells.forEach(function(a,i){
      var c=grid.cells[i]; if(!c)return;
      c.hypha=a[0]/100; c.speciesIdx=a[1]; c.fruit=a[2]/100; c.blight=a[3]/100;
      c.nutrients=a[4]/100; c.moisture=a[5]/100;
    });
    return grid;
  }
  WBP.MushroomKingdom={
    createGrid:createGrid,cellAt:cellAt,neighbours:neighbours,inoculate:inoculate,
    speciesOf:speciesOf,seasonOf:seasonOf,tick:tick,advanceSeason:advanceSeason,
    applyEvent:applyEvent,seedBlight:seedBlight,cleanse:cleanse,water:water,feed:feed,
    harvest:harvest,stats:stats,goalProgress:goalProgress,serialize:serialize,deserialize:deserialize
  };
  if(WBP.MushroomSystems)Object.assign(WBP.MushroomKingdom,WBP.MushroomSystems);

  function openMushroom(el,ctx){
    var store=GB.makeStore(ctx,'gamesb-mushroom-');
    var audio=new GB.AudioEngine(); audio.muted=store.get('muted',false);
    var GW=26,GH=18;
    var saved=store.get('grid',null);
    var grid=saved?deserialize(saved):createGrid(GW,GH,1234);
    if(!saved){
      inoculate(grid,5,9,0,0.8); inoculate(grid,6,9,0,0.6);
      inoculate(grid,19,8,4,0.8); inoculate(grid,20,9,4,0.6);
      inoculate(grid,13,13,9,0.7);
    }
    var state={
      speciesIdx:clamp(store.get('species',0),0,D().SPECIES.length-1),
      tool:'plant',speed:1,paused:false,
      mutations:store.get('mutations',[]),goalsDone:store.get('goalsDone',[]),
      score:store.get('score',0),tickCount:0,hover:null
    };
    el.innerHTML=''; el.classList.add('gb-game','gb-mushroom');
    var header=GB.el('div','gb-header');
    header.appendChild(GB.el('div','gb-title','🍄 Mushroom Kingdom'));
    var sporeChip=GB.statChip('Spores',0),coverChip=GB.statChip('Coverage','0%'),
        seasonChip=GB.statChip('Season','spring'),dayChip=GB.statChip('Day',0);
    header.appendChild(sporeChip); header.appendChild(coverChip);
    header.appendChild(seasonChip); header.appendChild(dayChip);
    var muteBtn=GB.btn(audio.muted?'🔇':'🔊','gb-btn-ghost',function(){ audio.muted=!audio.muted; audio.setMuted(audio.muted); muteBtn.textContent=audio.muted?'🔇':'🔊'; store.set('muted',audio.muted); });
    header.appendChild(muteBtn);
    header.appendChild(GB.btn('? Help','gb-btn-ghost',showTutorial));
    header.appendChild(GB.btn('✕','gb-btn-ghost',function(){ if(ctx&&ctx.close)ctx.close(); }));
    el.appendChild(header);
    var main=GB.el('div','gb-main'); el.appendChild(main);
    var stage=GB.el('div','gb-stage gb-mushroom-stage'); main.appendChild(stage);
    var cv=GB.makeCanvas(stage,'gb-mushroom-canvas');
    var side=GB.el('div','gb-side'); main.appendChild(side);
    var toolPanel=GB.panel('Tools (click / drag on the glade)','gb-controls'); side.appendChild(toolPanel);
    var toolRow=GB.el('div','gb-btn-row gb-tool-row');
    var toolBtns={};
    [['plant','🌱 Plant'],['water','💧 Water'],['feed','🍂 Feed'],['cleanse','✨ Cleanse'],['inspect','🔍 Inspect']].forEach(function(pair){
      var b=GB.btn(pair[1],'gb-btn-small'+(pair[0]===state.tool?' gb-btn-primary':''),function(){ setTool(pair[0]); });
      toolBtns[pair[0]]=b; toolRow.appendChild(b);
    });
    toolPanel.appendChild(toolRow);
    function setTool(t){
      state.tool=t;
      Object.keys(toolBtns).forEach(function(k){ toolBtns[k].classList.toggle('gb-btn-primary',k===t); });
    }
    var speciesSel=GB.selectBox('Species',D().SPECIES.slice(0,40).map(function(s,i){
      return {value:i,label:s.name+' · '+s.season+' · resist '+Math.round(s.blightResistance*100)+'%'}; }),
      state.speciesIdx,function(v){ state.speciesIdx=parseInt(v,10); refreshSpecies(); save(); });
    toolPanel.appendChild(speciesSel);
    var speciesOut=GB.el('div','gb-hint',''); toolPanel.appendChild(speciesOut);
    var actRow=GB.el('div','gb-btn-row');
    actRow.appendChild(GB.btn('🧺 Harvest caps','gb-btn-primary',doHarvest));
    actRow.appendChild(GB.btn('🍃 Next season','',function(){
      var s=advanceSeason(grid); audio.arp([392,523,659],0.12,'triangle',0.1);
      GB.toast(el,'Season: '+s.name+' — '+s.desc); maybeEvent(); save();
    }));
    var pauseBtn=GB.btn('⏸ Pause','',function(){ state.paused=!state.paused; pauseBtn.textContent=state.paused?'▶ Resume':'⏸ Pause'; });
    actRow.appendChild(pauseBtn);
    actRow.appendChild(GB.btn('⏩ Speed','',function(){ state.speed=state.speed>=4?1:state.speed*2; GB.toast(el,'Speed ×'+state.speed); }));
    toolPanel.appendChild(actRow);
    var actRow2=GB.el('div','gb-btn-row');
    actRow2.appendChild(GB.btn('🎯 Goals','',showGoals));
    actRow2.appendChild(GB.btn('🧬 Mutations','',showMutations));
    actRow2.appendChild(GB.btn('📖 Species guide','',showGuide));
    actRow2.appendChild(GB.btn('↺ New glade','',function(){
      grid=createGrid(GW,GH,Math.floor(Math.random()*99999));
      inoculate(grid,5,9,state.speciesIdx,0.8); inoculate(grid,19,8,4,0.8);
      state.goalsDone=[]; save(); GB.toast(el,'A fresh glade, full of promise.');
    }));
    toolPanel.appendChild(actRow2);
    var infoPanel=GB.panel('Kingdom','gb-status'); side.appendChild(infoPanel);
    var infoOut=GB.el('div','gb-status-text',''); infoPanel.appendChild(infoOut);
    var eventOut=GB.el('div','gb-event-text',''); infoPanel.appendChild(eventOut);
    function refreshSpecies(){
      var s=D().SPECIES[state.speciesIdx];
      speciesOut.textContent=s.name+' ('+s.latin+') — '+s.desc+' Fruit value '+s.fruitValue+', moisture need '+Math.round(s.moistureNeed*100)+'%.';
    }
    function save(){
      store.set('grid',serialize(grid)); store.set('species',state.speciesIdx);
      store.set('mutations',state.mutations); store.set('goalsDone',state.goalsDone);
      store.set('score',state.score);
    }
    function doHarvest(){
      var r=harvest(grid);
      if(r.caps>0){
        audio.success(); state.score+=r.value;
        GB.toast(el,'Harvested '+r.caps+' caps worth '+r.value+'!');
        if(ctx&&ctx.notify)ctx.notify('Mushroom Kingdom','Harvested '+r.caps+' caps');
      }else GB.toast(el,'No ripe caps yet — mature, moist, well-fed hyphae fruit first.');
      save();
    }
    function maybeEvent(){
      if(Math.random()<0.55){
        var ev=D().EVENTS[Math.floor(Math.random()*D().EVENTS.length)];
        applyEvent(grid,ev);
        eventOut.textContent='🌿 '+ev.title+': '+ev.desc;
        if(Math.random()<ev.blightChance){
          var bx=Math.floor(Math.random()*GW),by=Math.floor(Math.random()*GH);
          seedBlight(grid,bx,by,1,0.65);
          eventOut.textContent+=' ⚠ Blight spores landed in the glade — cleanse them!';
          audio.fail();
        }
      }
    }
    function checkGoals(){
      D().GOALS.slice(0,28).forEach(function(g){
        if(state.goalsDone.indexOf(g.id)>=0)return;
        if(goalProgress(g,grid).complete){
          state.goalsDone.push(g.id); grid.spores+=g.reward; state.score+=g.reward;
          GB.toast(el,'🎯 Goal complete: '+g.title+' (+'+g.reward+' spores)');
          audio.success();
          if(ctx&&ctx.notify)ctx.notify('Mushroom Kingdom','Goal: '+g.title);
        }
      });
    }
    function showGoals(){
      var html=D().GOALS.slice(0,21).map(function(g){
        var p=goalProgress(g,grid),done=state.goalsDone.indexOf(g.id)>=0;
        return '<div class="gb-log-entry">'+(done?'✅':'🎯')+' <b>'+g.title+'</b> — '+Math.round(p.value)+'/'+g.target+' ('+Math.round(p.fraction*100)+'%) · reward '+g.reward+'</div>';
      }).join('');
      GB.overlay(el,'🎯 Kingdom goals',html,[{label:'Close'}]);
    }
    function showMutations(){
      var next=D().MUTATIONS.filter(function(m){ return state.mutations.indexOf(m.id)<0; }).slice(0,6);
      var html='<p>Spores: <b>'+Math.floor(grid.spores)+'</b> · owned: '+state.mutations.length+'</p>'+
        next.map(function(m){ return '<div class="gb-log-entry"><b>'+m.name+'</b> — '+m.desc+' · '+m.cost+' spores</div>'; }).join('');
      var buttons=[{label:'Close'}];
      if(next.length&&grid.spores>=next[0].cost){
        buttons.unshift({label:'Evolve '+next[0].name+' ('+next[0].cost+')',fn:function(){
          grid.spores-=next[0].cost; state.mutations.push(next[0].id); save(); audio.success();
          GB.toast(el,'The network evolves: '+next[0].name);
        }});
      }
      GB.overlay(el,'🧬 Mutations',html,buttons);
    }
    function showGuide(){
      var html=D().SPECIES.slice(0,24).map(function(s){
        return '<div class="gb-log-entry"><span class="gb-swatch" style="background:'+s.color+'"></span> <b>'+s.name+'</b> <i>'+s.latin+'</i> — '+s.desc+'</div>';
      }).join('');
      GB.overlay(el,'📖 Species guide ('+D().SPECIES.length+' species)',html,[{label:'Close'}]);
    }
    function showTutorial(){
      GB.overlay(el,'🍄 Mushroom Kingdom — how to play',
        '<p>1. <b>Plant</b> species into the glade. Hyphae spread cell to cell, eating nutrients and sharing them through the network pool.</p>'+
        '<p>2. <b>Water</b> dry cells and <b>Feed</b> hungry ones. Each species loves a season and moisture level.</p>'+
        '<p>3. Mature, well-fed patches <b>fruit</b> — harvest ripe caps for score and spores.</p>'+
        '<p>4. <b>Blight</b> (dark rot) spreads through your network. <b>Cleanse</b> it fast; resistant species hold the line.</p>'+
        '<p>5. Seasons change growth, spore and blight rates. Complete goals, evolve mutations, and cover the glade. Progress saves automatically.</p>',
        [{label:'Grow the kingdom'}]);
    }
    function cellFromEvent(ev){
      var p=cv.pos(ev);
      var cw=cv.w/GW,ch=cv.h/GH;
      return {x:clamp(Math.floor(p.x/cw),0,GW-1),y:clamp(Math.floor(p.y/ch),0,GH-1),px:p.x,py:p.y};
    }
    var painting=false;
    function applyTool(ev){
      var pos=cellFromEvent(ev); state.hover=pos;
      var c=cellAt(grid,pos.x,pos.y);
      if(state.tool==='plant'){
        var cost=4;
        if(grid.spores<cost&&c.hypha<0.25){ GB.toast(el,'Not enough spores to plant (need '+cost+'). Harvest caps!'); return; }
        if(c.hypha<0.25)grid.spores-=cost;
        inoculate(grid,pos.x,pos.y,state.speciesIdx,0.65);
        audio.tone(330+Math.random()*220,0.12,'sine',0.06);
      }else if(state.tool==='water'){ water(grid,pos.x,pos.y,2,0.4); audio.noise(0.15,0.05,900); }
      else if(state.tool==='feed'){
        if(grid.nutrientPool<3){ GB.toast(el,'Nutrient pool is low — let hyphae digest first.'); return; }
        grid.nutrientPool-=3; feed(grid,pos.x,pos.y,2,0.8); audio.tone(220,0.12,'triangle',0.06);
      }else if(state.tool==='cleanse'){
        var n=cleanse(grid,pos.x,pos.y,2);
        if(n>0){ audio.arp([660,880,1100],0.07,'sine',0.08); GB.toast(el,'Cleansed '+n+' blighted cells.'); }
      }else if(state.tool==='inspect'){
        var sp=speciesOf(c);
        infoOut.textContent='Cell ('+pos.x+','+pos.y+'): '+(sp?sp.name:'bare soil')+
          ' · hypha '+Math.round(c.hypha*100)+'% · fruit '+Math.round(c.fruit*100)+
          '% · blight '+Math.round(c.blight*100)+'% · nutrients '+c.nutrients.toFixed(2)+
          ' · moisture '+Math.round(c.moisture*100)+'% · '+c.terrain.name;
      }
    }
    function onDown(ev){ painting=true; cv.canvas.focus(); applyTool(ev); }
    function onMove(ev){ state.hover=cellFromEvent(ev); if(painting&&state.tool!=='inspect')applyTool(ev); }
    function onUp(){ painting=false; save(); }
    cv.canvas.addEventListener('pointerdown',onDown);
    cv.canvas.addEventListener('pointermove',onMove);
    cv.canvas.addEventListener('pointerup',onUp);
    cv.canvas.addEventListener('pointercancel',onUp);
    var unbind=GB.bindKeys(el,{
      '1':function(){ setTool('plant'); },'2':function(){ setTool('water'); },
      '3':function(){ setTool('feed'); },'4':function(){ setTool('cleanse'); },
      '5':function(){ setTool('inspect'); },
      ' ':function(){ state.paused=!state.paused; pauseBtn.textContent=state.paused?'▶ Resume':'⏸ Pause'; },
      h:showTutorial,g:showGoals
    });
    var particles=new GB.ParticlePool(500);
    var simTimer=0,saveTimer=0;
    function draw(ctx2,t){
      var cw=cv.w/GW,ch=cv.h/GH,season=seasonOf(grid);
      ctx2.fillStyle=season.name==='winter'?'#dfe8ee':(season.name==='autumn'?'#3a2c1c':'#22331e');
      ctx2.fillRect(0,0,cv.w,cv.h);
      grid.cells.forEach(function(c){
        var x=c.x*cw,y=c.y*ch;
        ctx2.fillStyle=c.terrain.color;
        ctx2.globalAlpha=0.55+c.moisture*0.45;
        ctx2.fillRect(x,y,cw+1,ch+1);
        ctx2.globalAlpha=1;
        if(c.blight>0.05){
          ctx2.fillStyle='rgba(38,26,44,'+(0.35+c.blight*0.6)+')';
          ctx2.fillRect(x,y,cw+1,ch+1);
          ctx2.fillStyle='rgba(150,120,180,0.8)';
          ctx2.beginPath(); ctx2.arc(x+cw/2,y+ch/2,2+c.blight*4,0,Math.PI*2); ctx2.fill();
        }
        if(c.hypha>0.04){
          var sp=speciesOf(c);
          ctx2.strokeStyle=sp?sp.color:'rgba(240,235,210,0.8)';
          ctx2.globalAlpha=0.25+c.hypha*0.75;
          ctx2.lineWidth=1+c.hypha*2.4;
          ctx2.beginPath();
          ctx2.moveTo(x+cw/2,y+ch/2);
          neighbours(grid,c.x,c.y).forEach(function(n){
            if(n.hypha>0.04&&n.speciesIdx===c.speciesIdx){
              ctx2.moveTo(x+cw/2,y+ch/2);
              ctx2.lineTo(n.x*cw+cw/2,n.y*ch+ch/2);
            }
          });
          ctx2.stroke();
          ctx2.globalAlpha=1;
          ctx2.fillStyle='rgba(245,240,220,'+(0.3+c.hypha*0.6)+')';
          ctx2.beginPath(); ctx2.arc(x+cw/2,y+ch/2,1.5+c.hypha*3,0,Math.PI*2); ctx2.fill();
        }
        if(c.fruit>0.12){
          var sp2=speciesOf(c),fx=x+cw/2,fy=y+ch/2,r=(3+c.fruit*Math.min(cw,ch)*0.42);
          ctx2.fillStyle='#f2e8d5';
          ctx2.fillRect(fx-r*0.22,fy,r*0.44,r*0.9);
          ctx2.fillStyle=sp2?sp2.color:'#d94f30';
          ctx2.beginPath(); ctx2.arc(fx,fy,r,Math.PI,0); ctx2.closePath(); ctx2.fill();
          ctx2.fillStyle='rgba(255,255,255,0.75)';
          ctx2.beginPath(); ctx2.arc(fx-r*0.35,fy-r*0.45,r*0.16,0,Math.PI*2);
          ctx2.arc(fx+r*0.3,fy-r*0.3,r*0.12,0,Math.PI*2); ctx2.fill();
          if(c.fruit>=0.85){
            ctx2.strokeStyle='rgba(255,226,122,'+(0.5+0.5*Math.sin(t*5+c.x))+')';
            ctx2.lineWidth=2; ctx2.beginPath(); ctx2.arc(fx,fy-r*0.2,r+3,0,Math.PI*2); ctx2.stroke();
          }
        }
      });
      if(state.hover){
        ctx2.strokeStyle='rgba(255,255,255,0.85)'; ctx2.lineWidth=2;
        ctx2.strokeRect(state.hover.x*cw+1,state.hover.y*ch+1,cw-2,ch-2);
      }
      // drifting spores
      ctx2.fillStyle='rgba(255,244,200,0.5)';
      for(var i=0;i<26;i++){
        var sx=(i*97+t*(9+i%5*3))%cv.w,sy=(i*61+Math.sin(t+i)*18+cv.h)%cv.h;
        ctx2.beginPath(); ctx2.arc(sx,sy,1.4,0,Math.PI*2); ctx2.fill();
      }
    }
    var loop=GB.makeLoop(function(dt,t){
      if(!state.paused){
        simTimer+=dt*state.speed;
        while(simTimer>0.55){
          simTimer-=0.55; state.tickCount++;
          tick(grid,0.5,Math.random,state.mutations);
          if(state.tickCount%24===0){ advanceSeason(grid); maybeEvent(); }
          if(state.tickCount%6===0)checkGoals();
          var s=stats(grid);
          if(s.fruitReady>0&&Math.random()<0.3){
            particles.burst(Math.random()*cv.w,Math.random()*cv.h*0.7,8,{color:'#ffe9a8',speed:36,life:1.2,size:2});
          }
        }
      }
      saveTimer+=dt;
      if(saveTimer>6){ saveTimer=0; save(); }
      var st=stats(grid);
      sporeChip.set(Math.floor(grid.spores));
      coverChip.set(st.coverage.toFixed(0)+'%');
      seasonChip.set(st.season);
      dayChip.set(Math.floor(grid.day));
      if(state.tool!=='inspect'){
        infoOut.textContent='Coverage '+st.coverage.toFixed(1)+'% · blight '+st.blightPct.toFixed(1)+
          '% · ripe caps '+st.fruitReady+' · species '+st.speciesCount+
          ' · nutrient pool '+grid.nutrientPool.toFixed(0)+' · harvested '+st.fruitHarvested+
          ' · score '+state.score+(state.paused?' · ⏸ paused':'');
      }
      draw(cv.ctx,t);
      particles.update(dt); particles.draw(cv.ctx);
    });
    refreshSpecies(); loop.start();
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
    WBP.registerApp({id:'mushroom-kingdom',name:'Mushroom Kingdom',icon:'🍄',category:'games',open:openMushroom});
  }

})(typeof window !== 'undefined' ? window : globalThis);

/* BossCatch — WebAudio chiptune sequencer + SFX synth (zero deps).
   Copyright (c) WhiskyBoss, All Rights Reserved.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};

  var audioCtx = null;
  var master = null;
  var currentTrack = null;
  var timer = null;
  var stepIndex = 0;
  var nextStepTime = 0;
  BC.audioEnabled = { music: true, sfx: true };

  function ensureCtx() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended' && audioCtx.resume) audioCtx.resume();
      return audioCtx;
    }
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
    master = audioCtx.createGain();
    master.gain.value = 0.7;
    master.connect(audioCtx.destination);
    return audioCtx;
  }
  BC.noteFreq = function (semitoneFromC4) {
    return 261.63 * Math.pow(2, semitoneFromC4 / 12);
  };
  function tone(freq, start, dur, wave, volume, slideTo) {
    if (!audioCtx) return;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = wave || 'square';
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), start + dur);
    gain.gain.setValueAtTime(volume || 0.15, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain); gain.connect(master);
    osc.start(start); osc.stop(start + dur + 0.02);
  }
  function noise(start, dur, volume, filterFreq) {
    if (!audioCtx) return;
    var len = Math.max(1, Math.floor(audioCtx.sampleRate * dur));
    var buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = audioCtx.createBufferSource();
    src.buffer = buffer;
    var filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq || 1200;
    var gain = audioCtx.createGain();
    gain.gain.value = volume || 0.12;
    src.connect(filter); filter.connect(gain); gain.connect(master);
    src.start(start);
  }
  function scheduleStep(track, step, when) {
    var bar = Math.floor(step / 8) % track.bars;
    var beat = step % 8;
    var stepDur = 60 / track.bpm / 2;
    ['lead', 'bass', 'arp'].forEach(function (chName) {
      var ch = track.channels[chName];
      var note = ch.notes[bar] && ch.notes[bar][beat];
      if (note === null || note === undefined) return;
      tone(BC.noteFreq(note), when, stepDur * 0.92, ch.wave, ch.volume);
    });
    var drum = track.channels.drums.notes[bar] && track.channels.drums.notes[bar][beat];
    if (drum === 'kick') tone(90, when, 0.12, 'sine', 0.3, 45);
    else if (drum === 'snare') noise(when, 0.09, 0.16, 1800);
    else if (drum === 'hat') noise(when, 0.04, 0.07, 7000);
  }
  BC.playMusic = function (trackId) {
    if (!BC.audioEnabled.music) { BC.stopMusic(); return false; }
    var track = BC.musicById ? BC.musicById[trackId] : null;
    if (!track) return false;
    if (currentTrack && currentTrack.id === trackId && timer) return true;
    if (!ensureCtx()) return false;
    BC.stopMusic();
    currentTrack = track;
    stepIndex = 0;
    nextStepTime = audioCtx.currentTime + 0.06;
    var stepDur = 60 / track.bpm / 2;
    timer = setInterval(function () {
      if (!audioCtx || !currentTrack) return;
      while (nextStepTime < audioCtx.currentTime + 0.18) {
        scheduleStep(currentTrack, stepIndex, nextStepTime);
        stepIndex += 1;
        nextStepTime += stepDur;
      }
    }, 40);
    return true;
  };
  BC.stopMusic = function () {
    if (timer) { clearInterval(timer); timer = null; }
    currentTrack = null;
  };
  BC.currentMusic = function () { return currentTrack ? currentTrack.id : null; };
  BC.playSfx = function (sfxId) {
    if (!BC.audioEnabled.sfx) return false;
    var def = BC.sfxById ? BC.sfxById[sfxId] : null;
    if (!ensureCtx()) return false;
    var now = audioCtx.currentTime;
    if (!def) {
      tone(660, now, 0.08, 'square', 0.12);
      return true;
    }
    def.notes.forEach(function (note, i) {
      var start = now + i * def.noteMs / 1000;
      var freq = BC.noteFreq(note + 12);
      var slide = def.slide ? BC.noteFreq(note + 12 + def.slide) : null;
      tone(freq, start, def.noteMs / 1000 * 1.4, def.wave, def.volume, slide);
    });
    return true;
  };
  BC.playCry = function (speciesId) {
    if (!BC.audioEnabled.sfx) return false;
    var sp = BC.monsterById ? BC.monsterById[speciesId] : null;
    if (!sp || !ensureCtx()) return false;
    var now = audioCtx.currentTime;
    var wave = ['square', 'sawtooth', 'triangle'][sp.types[0].length % 3];
    sp.cry.forEach(function (note, i) {
      tone(BC.noteFreq(note + (sp.stage * 2)), now + i * 0.09, 0.14, wave, 0.14,
        BC.noteFreq(note + (sp.stage * 2) - 2));
    });
    return true;
  };
  BC.playMoveSound = function (move) {
    if (!move || !BC.audioEnabled.sfx || !ensureCtx()) return false;
    var now = audioCtx.currentTime;
    var snd = move.sound || { wave: 'square', notes: [0, 7], tempo: 10 };
    snd.notes.forEach(function (note, i) {
      tone(BC.noteFreq(note + 12), now + i * (140 - snd.tempo * 6) / 1000, 0.12, snd.wave, 0.13);
    });
    if (move.power >= 90) noise(now, 0.25, 0.14, 500);
    return true;
  };
  BC.setAudioEnabled = function (music, sfx) {
    BC.audioEnabled.music = !!music;
    BC.audioEnabled.sfx = !!sfx;
    if (!music) BC.stopMusic();
  };
})();

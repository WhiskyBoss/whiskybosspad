/* WhiskyBossPad — core-media.js
   Easing, charts, music theory, image filters, physics.
   Copyright © 2026 WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSSPAD-1003-152369230D615122 */
'use strict';

(function (global) {
  var WBP = global.WBP || (global.WBP = {});
  var U = WBP.Utils;

  /* ---------- easing library ---------- */
  var Easing = WBP.Easing = {};
  Easing.linear = function (t) { return t; };
  Easing.easeInQuad = function (t) { return t * t; };
  Easing.easeOutQuad = function (t) { return t * (2 - t); };
  Easing.easeInOutQuad = function (t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  };
  Easing.easeInCubic = function (t) { return t * t * t; };
  Easing.easeOutCubic = function (t) { return (--t) * t * t + 1; };
  Easing.easeInOutCubic = function (t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  };
  Easing.easeInQuart = function (t) { return t * t * t * t; };
  Easing.easeOutQuart = function (t) { return 1 - (--t) * t * t * t; };
  Easing.easeInOutQuart = function (t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t;
  };
  Easing.easeInSine = function (t) { return 1 - Math.cos(t * Math.PI / 2); };
  Easing.easeOutSine = function (t) { return Math.sin(t * Math.PI / 2); };
  Easing.easeInOutSine = function (t) { return -(Math.cos(Math.PI * t) - 1) / 2; };
  Easing.easeInExpo = function (t) { return t === 0 ? 0 : Math.pow(2, 10 * t - 10); };
  Easing.easeOutExpo = function (t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); };
  Easing.easeInCirc = function (t) { return 1 - Math.sqrt(1 - t * t); };
  Easing.easeOutCirc = function (t) { return Math.sqrt(1 - Math.pow(t - 1, 2)); };
  Easing.easeOutBack = function (t) {
    var c1 = 1.70158, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  Easing.easeInBack = function (t) {
    var c1 = 1.70158, c3 = c1 + 1;
    return c3 * t * t * t - c1 * t * t;
  };
  Easing.easeOutElastic = function (t) {
    if (t === 0 || t === 1) return t;
    return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI / 3)) + 1;
  };
  Easing.easeOutBounce = function (t) {
    var n1 = 7.5625, d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
    return n1 * (t -= 2.625 / d1) * t + 0.984375;
  };
  Easing.spring = function (t, stiffness, damping) {
    stiffness = stiffness || 170;
    damping = damping || 14;
    var omega = Math.sqrt(stiffness);
    var zeta = damping / (2 * omega);
    if (zeta >= 1) return 1 - Math.exp(-omega * t) * (1 + omega * t);
    var wd = omega * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * omega * t) *
      (Math.cos(wd * t) + (zeta * omega / wd) * Math.sin(wd * t));
  };
  Easing.names = Object.keys(Easing).filter(function (k) {
    return typeof Easing[k] === 'function' && k !== 'names';
  });

  /* ---------- chart geometry (SVG path helpers) ---------- */
  var Chart = WBP.Chart = {};
  Chart.scaleLinear = function (domain, range) {
    return function (v) {
      return range[0] + (v - domain[0]) / (domain[1] - domain[0]) * (range[1] - range[0]);
    };
  };
  Chart.sparklinePath = function (values, width, height, padding) {
    padding = padding || 2;
    if (!values.length) return '';
    var min = U.min(values), max = U.max(values);
    if (min === max) { min -= 1; max += 1; }
    var x = Chart.scaleLinear([0, Math.max(1, values.length - 1)],
      [padding, width - padding]);
    var y = Chart.scaleLinear([min, max], [height - padding, padding]);
    return values.map(function (v, i) {
      return (i === 0 ? 'M' : 'L') + U.roundTo(x(i), 2) + ',' + U.roundTo(y(v), 2);
    }).join(' ');
  };
  Chart.areaPath = function (values, width, height, padding) {
    var line = Chart.sparklinePath(values, width, height, padding);
    if (!line) return '';
    return line + ' L' + (width - (padding || 2)) + ',' + height +
      ' L' + (padding || 2) + ',' + height + ' Z';
  };
  Chart.barLayout = function (values, width, height, gapRatio) {
    var max = Math.max.apply(null, values.concat([1]));
    var slot = width / values.length;
    var barWidth = slot * (1 - (gapRatio || 0.3));
    return values.map(function (v, i) {
      var h = v / max * height;
      return {
        x: U.roundTo(i * slot + (slot - barWidth) / 2, 2),
        y: U.roundTo(height - h, 2),
        width: U.roundTo(barWidth, 2), height: U.roundTo(h, 2), value: v
      };
    });
  };
  Chart.pieSlices = function (values) {
    var total = U.sum(values) || 1;
    var angle = -90;
    return values.map(function (v) {
      var sweep = v / total * 360;
      var slice = { value: v, ratio: v / total, startAngle: angle, endAngle: angle + sweep };
      angle += sweep;
      return slice;
    });
  };
  Chart.arcPath = function (cx, cy, radius, startAngle, endAngle) {
    function point(angle) {
      var rad = U.degToRad(angle);
      return [U.roundTo(cx + radius * Math.cos(rad), 2),
        U.roundTo(cy + radius * Math.sin(rad), 2)];
    }
    var start = point(startAngle), end = point(endAngle);
    var large = endAngle - startAngle > 180 ? 1 : 0;
    return 'M' + start.join(',') + ' A' + radius + ',' + radius +
      ' 0 ' + large + ' 1 ' + end.join(',');
  };
  Chart.ticks = function (min, max, count) {
    count = count || 5;
    var step = (max - min) / count;
    var magnitude = Math.pow(10, Math.floor(Math.log10(step || 1)));
    var niceStep = Math.ceil(step / magnitude) * magnitude;
    var out = [];
    for (var v = Math.ceil(min / niceStep) * niceStep; v <= max; v += niceStep) {
      out.push(U.roundTo(v, 6));
    }
    return out;
  };

  /* ---------- music theory helpers ---------- */
  var Music = WBP.MusicTheory = {};
  Music.NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  Music.midiToFreq = function (midi) { return 440 * Math.pow(2, (midi - 69) / 12); };
  Music.freqToMidi = function (freq) { return Math.round(69 + 12 * Math.log2(freq / 440)); };
  Music.midiToName = function (midi) {
    return Music.NOTE_NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);
  };
  Music.SCALES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    naturalMinor: [0, 2, 3, 5, 7, 8, 10],
    harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
    pentatonicMajor: [0, 2, 4, 7, 9],
    pentatonicMinor: [0, 3, 5, 7, 10],
    blues: [0, 3, 5, 6, 7, 10],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    mixolydian: [0, 2, 4, 5, 7, 9, 10],
    wholeTone: [0, 2, 4, 6, 8, 10],
    chromatic: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
  };
  Music.scaleNotes = function (rootMidi, scaleName, octaves) {
    var intervals = Music.SCALES[scaleName] || Music.SCALES.major;
    var out = [], o, i;
    for (o = 0; o < (octaves || 1); o++) {
      for (i = 0; i < intervals.length; i++) out.push(rootMidi + o * 12 + intervals[i]);
    }
    out.push(rootMidi + (octaves || 1) * 12);
    return out;
  };
  Music.CHORDS = {
    major: [0, 4, 7], minor: [0, 3, 7], diminished: [0, 3, 6],
    augmented: [0, 4, 8], major7: [0, 4, 7, 11], minor7: [0, 3, 7, 10],
    dominant7: [0, 4, 7, 10], sus4: [0, 5, 7], sus2: [0, 2, 7],
    add9: [0, 4, 7, 14]
  };
  Music.chordNotes = function (rootMidi, chordName) {
    return (Music.CHORDS[chordName] || Music.CHORDS.major)
      .map(function (i) { return rootMidi + i; });
  };
  Music.PROGRESSIONS = {
    pop: [[0, 'major'], [7, 'major'], [9, 'minor'], [5, 'major']],
    jazz: [[2, 'minor7'], [7, 'dominant7'], [0, 'major7'], [9, 'minor7']],
    sad: [[9, 'minor'], [5, 'major'], [0, 'major'], [7, 'major']],
    epic: [[0, 'minor'], [8, 'major'], [3, 'major'], [10, 'major']],
    blues: [[0, 'dominant7'], [5, 'dominant7'], [0, 'dominant7'], [7, 'dominant7']]
  };
  Music.progressionNotes = function (rootMidi, name) {
    return (Music.PROGRESSIONS[name] || Music.PROGRESSIONS.pop).map(function (step) {
      return Music.chordNotes(rootMidi + step[0], step[1]);
    });
  };
  Music.bpmToMs = function (bpm, beats) { return 60000 / bpm * (beats || 1); };
  Music.metronomePattern = function (bpm, beatsPerBar, bars) {
    var out = [], bar, beat;
    for (bar = 0; bar < (bars || 1); bar++) {
      for (beat = 0; beat < beatsPerBar; beat++) {
        out.push({
          timeMs: Math.round((bar * beatsPerBar + beat) * Music.bpmToMs(bpm)),
          accent: beat === 0, beat: beat, bar: bar
        });
      }
    }
    return out;
  };

  /* ---------- image pixel helpers (RGBA arrays) ---------- */
  var ImageFx = WBP.ImageFx = {};
  function mapPixels(pixels, fn) {
    var out = new Array(pixels.length);
    for (var i = 0; i < pixels.length; i += 4) {
      var result = fn(pixels[i], pixels[i + 1], pixels[i + 2], pixels[i + 3], i / 4);
      out[i] = U.clamp(Math.round(result[0]), 0, 255);
      out[i + 1] = U.clamp(Math.round(result[1]), 0, 255);
      out[i + 2] = U.clamp(Math.round(result[2]), 0, 255);
      out[i + 3] = result[3] === undefined ? pixels[i + 3] : result[3];
    }
    return out;
  }
  ImageFx.grayscale = function (pixels) {
    return mapPixels(pixels, function (r, g, b) {
      var v = 0.299 * r + 0.587 * g + 0.114 * b;
      return [v, v, v];
    });
  };
  ImageFx.invert = function (pixels) {
    return mapPixels(pixels, function (r, g, b) { return [255 - r, 255 - g, 255 - b]; });
  };
  ImageFx.brightness = function (pixels, amount) {
    return mapPixels(pixels, function (r, g, b) {
      return [r + amount, g + amount, b + amount];
    });
  };
  ImageFx.contrast = function (pixels, factor) {
    return mapPixels(pixels, function (r, g, b) {
      return [(r - 128) * factor + 128, (g - 128) * factor + 128,
        (b - 128) * factor + 128];
    });
  };
  ImageFx.sepia = function (pixels) {
    return mapPixels(pixels, function (r, g, b) {
      return [
        r * 0.393 + g * 0.769 + b * 0.189,
        r * 0.349 + g * 0.686 + b * 0.168,
        r * 0.272 + g * 0.534 + b * 0.131
      ];
    });
  };
  ImageFx.threshold = function (pixels, level) {
    return mapPixels(pixels, function (r, g, b) {
      var v = (0.299 * r + 0.587 * g + 0.114 * b) >= (level || 128) ? 255 : 0;
      return [v, v, v];
    });
  };
  ImageFx.saturate = function (pixels, factor) {
    return mapPixels(pixels, function (r, g, b) {
      var gray = 0.299 * r + 0.587 * g + 0.114 * b;
      return [gray + (r - gray) * factor, gray + (g - gray) * factor,
        gray + (b - gray) * factor];
    });
  };
  ImageFx.histogram = function (pixels) {
    var bins = new Array(256).fill(0);
    for (var i = 0; i < pixels.length; i += 4) {
      var v = Math.round(0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]);
      bins[U.clamp(v, 0, 255)]++;
    }
    return bins;
  };
  ImageFx.averageColor = function (pixels) {
    var r = 0, g = 0, b = 0, n = 0, i;
    for (i = 0; i < pixels.length; i += 4) {
      r += pixels[i]; g += pixels[i + 1]; b += pixels[i + 2]; n++;
    }
    if (!n) return { r: 0, g: 0, b: 0 };
    return { r: Math.round(r / n), g: Math.round(g / n), b: Math.round(b / n) };
  };

  /* ---------- simple physics ---------- */
  var Physics = WBP.Physics = {};
  Physics.projectile = function (speed, angleDeg, gravity) {
    gravity = gravity || 9.81;
    var rad = U.degToRad(angleDeg);
    var vx = speed * Math.cos(rad), vy = speed * Math.sin(rad);
    var flightTime = 2 * vy / gravity;
    return {
      vx: vx, vy: vy, flightTime: flightTime,
      range: vx * flightTime,
      maxHeight: vy * vy / (2 * gravity)
    };
  };
  Physics.positionAt = function (speed, angleDeg, t, gravity) {
    gravity = gravity || 9.81;
    var rad = U.degToRad(angleDeg);
    return {
      x: speed * Math.cos(rad) * t,
      y: speed * Math.sin(rad) * t - 0.5 * gravity * t * t
    };
  };
  Physics.kineticEnergy = function (mass, velocity) {
    return 0.5 * mass * velocity * velocity;
  };
  Physics.potentialEnergy = function (mass, height, gravity) {
    return mass * (gravity || 9.81) * height;
  };
  Physics.terminalVelocity = function (mass, dragCoefficient, area, density) {
    density = density || 1.225;
    return Math.sqrt(2 * mass * 9.81 / (density * area * dragCoefficient));
  };
  Physics.springForce = function (stiffness, displacement) {
    return -stiffness * displacement;
  };
  Physics.orbitalVelocity = function (altitudeKm) {
    var mu = 3.986e14, earthRadius = 6371000;
    return Math.sqrt(mu / (earthRadius + altitudeKm * 1000));
  };
  Physics.escapeVelocity = function () { return 11186; };
})(typeof window !== 'undefined' ? window : globalThis);

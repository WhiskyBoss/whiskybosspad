/* BossCatch — procedural canvas monster sprites (100% original art from parameters).
   Copyright (c) WhiskyBoss, All Rights Reserved.
   Fingerprint: BOSSCATCH-WBP-1003-7A41C9E2 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window : globalThis;
  root.WBP = root.WBP || {};
  var BC = root.WBP.BossCatch = root.WBP.BossCatch || {};

  BC.spritePalette = function (species, shiny) {
    var s = species.sprite;
    return shiny
      ? { primary: s.shinyPrimary, secondary: s.shinySecondary, accent: s.shinyAccent }
      : { primary: s.primary, secondary: s.secondary, accent: s.accent };
  };

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function circle(ctx, x, y, r, color) { ellipse(ctx, x, y, r, r, color); }
  function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
    ctx.closePath(); ctx.fill();
  }
  function limb(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x - w / 2, y, w, h, w / 2);
    else ctx.rect(x - w / 2, y, w, h);
    ctx.fill();
  }
  function drawEyes(ctx, x, y, size, style, facing) {
    var dx = size * 0.16, r = Math.max(2, size * 0.055);
    [-dx, dx].forEach(function (off) {
      var ex = x + off + (facing === 'left' ? -r : facing === 'right' ? r : 0);
      if (style === 'sleepy') {
        ctx.strokeStyle = '#222'; ctx.lineWidth = Math.max(1.5, r * 0.5);
        ctx.beginPath(); ctx.arc(ex, y, r, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      } else if (style === 'sharp' || style === 'angry') {
        tri(ctx, ex - r, y - r * 0.4, ex + r, y - r * 0.4, ex, y + r, '#222');
        circle(ctx, ex, y, r * 0.35, '#fff');
      } else if (style === 'star') {
        circle(ctx, ex, y, r, '#222');
        ctx.fillStyle = '#ffd23f';
        ctx.font = 'bold ' + Math.round(r * 1.8) + 'px sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('★', ex, y);
      } else if (style === 'spiral') {
        ctx.strokeStyle = '#222'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ex, y, r, 0, Math.PI * 3.5); ctx.stroke();
      } else if (style === 'dot') {
        circle(ctx, ex, y, r * 0.55, '#222');
      } else {
        circle(ctx, ex, y, r, '#fff');
        circle(ctx, ex, y, r * 0.62, '#222');
        circle(ctx, ex - r * 0.25, y - r * 0.25, r * 0.22, '#fff');
      }
    });
  }
  function drawMouth(ctx, x, y, size, mood) {
    ctx.strokeStyle = '#333';
    ctx.lineWidth = Math.max(1.5, size * 0.02);
    ctx.beginPath();
    if (mood === 'fainted') {
      ctx.arc(x, y + size * 0.06, size * 0.07, Math.PI * 1.15, Math.PI * 1.85);
    } else if (mood === 'attack') {
      ctx.ellipse(x, y, size * 0.09, size * 0.07, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#7a2d3a'; ctx.fill();
    } else {
      ctx.arc(x, y - size * 0.03, size * 0.09, Math.PI * 0.15, Math.PI * 0.85);
    }
    ctx.stroke();
  }
  function drawEars(ctx, x, y, size, kind, pal) {
    var dx = size * 0.24;
    if (kind === 'pointed' || kind === 'tufts') {
      tri(ctx, x - dx, y, x - dx - size * 0.06, y - size * 0.3, x - dx + size * 0.12, y - size * 0.08, pal.primary);
      tri(ctx, x + dx, y, x + dx + size * 0.06, y - size * 0.3, x + dx - size * 0.12, y - size * 0.08, pal.primary);
      tri(ctx, x - dx, y - size * 0.04, x - dx - size * 0.02, y - size * 0.2, x - dx + size * 0.07, y - size * 0.07, pal.secondary);
      tri(ctx, x + dx, y - size * 0.04, x + dx + size * 0.02, y - size * 0.2, x + dx - size * 0.07, y - size * 0.07, pal.secondary);
    } else if (kind === 'round') {
      circle(ctx, x - dx, y - size * 0.08, size * 0.13, pal.primary);
      circle(ctx, x + dx, y - size * 0.08, size * 0.13, pal.primary);
      circle(ctx, x - dx, y - size * 0.08, size * 0.07, pal.secondary);
      circle(ctx, x + dx, y - size * 0.08, size * 0.07, pal.secondary);
    } else if (kind === 'horns' || kind === 'crystal') {
      var col = kind === 'crystal' ? pal.secondary : pal.accent;
      tri(ctx, x - dx, y, x - dx - size * 0.1, y - size * 0.34, x - dx + size * 0.1, y - size * 0.05, col);
      tri(ctx, x + dx, y, x + dx + size * 0.1, y - size * 0.34, x + dx - size * 0.1, y - size * 0.05, col);
    } else if (kind === 'antlers') {
      ctx.strokeStyle = pal.accent; ctx.lineWidth = Math.max(2, size * 0.035);
      [-1, 1].forEach(function (s) {
        ctx.beginPath();
        ctx.moveTo(x + s * dx, y);
        ctx.quadraticCurveTo(x + s * dx * 1.5, y - size * 0.25, x + s * dx * 1.25, y - size * 0.42);
        ctx.moveTo(x + s * dx * 1.35, y - size * 0.2);
        ctx.lineTo(x + s * dx * 1.8, y - size * 0.3);
        ctx.stroke();
        circle(ctx, x + s * dx * 1.25, y - size * 0.42, size * 0.045, pal.secondary);
      });
    } else if (kind === 'fins') {
      tri(ctx, x - dx, y, x - dx - size * 0.24, y - size * 0.16, x - dx - size * 0.05, y + size * 0.14, pal.secondary);
      tri(ctx, x + dx, y, x + dx + size * 0.24, y - size * 0.16, x + dx + size * 0.05, y + size * 0.14, pal.secondary);
    }
  }
  function drawTail(ctx, x, y, size, kind, pal, t) {
    var sway = Math.sin(t * 3) * size * 0.05;
    if (kind === 'none') return;
    if (kind === 'flame') {
      ellipse(ctx, x + sway, y, size * 0.14, size * 0.24, '#e8641e');
      ellipse(ctx, x + sway, y + size * 0.05, size * 0.08, size * 0.15, '#ffd23f');
    } else if (kind === 'leaf') {
      ellipse(ctx, x + sway, y, size * 0.16, size * 0.09, '#3fae4a');
      ctx.strokeStyle = '#14532d'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x - size * 0.14, y); ctx.lineTo(x + size * 0.16 + sway, y); ctx.stroke();
    } else if (kind === 'fin' || kind === 'fork') {
      tri(ctx, x, y, x + size * 0.3, y - size * 0.22 + sway, x + size * 0.26, y + size * 0.05, pal.secondary);
      tri(ctx, x, y, x + size * 0.3, y + size * 0.22 + sway, x + size * 0.26, y - size * 0.02, pal.secondary);
    } else if (kind === 'curl') {
      ctx.strokeStyle = pal.primary; ctx.lineWidth = Math.max(3, size * 0.07);
      ctx.beginPath(); ctx.arc(x + size * 0.08, y - size * 0.05, size * 0.14, 0, Math.PI * 1.7); ctx.stroke();
    } else if (kind === 'spike' || kind === 'club') {
      tri(ctx, x, y - size * 0.08, x + size * 0.34, y + sway, x, y + size * 0.12, pal.accent);
      if (kind === 'club') circle(ctx, x + size * 0.34, y + sway, size * 0.1, pal.accent);
    } else if (kind === 'ribbon') {
      ctx.strokeStyle = pal.secondary; ctx.lineWidth = Math.max(3, size * 0.06);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + size * 0.25, y - size * 0.2 + sway, x + size * 0.4, y + sway);
      ctx.stroke();
    } else if (kind === 'orb') {
      circle(ctx, x + size * 0.18, y + sway, size * 0.11, pal.secondary);
      circle(ctx, x + size * 0.14, y - size * 0.04 + sway, size * 0.04, '#fff');
    }
  }
  function drawMarkings(ctx, x, y, size, markings, pal, seed) {
    markings.forEach(function (mark, mi) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      if (mark === 'spots' || mark === 'freckles') {
        for (var i = 0; i < 7; i++) {
          var a = (seed * (i + 3) * 37 + mi * 91) % 360 * Math.PI / 180;
          var d = size * (0.12 + ((seed + i * 13) % 20) / 100);
          circle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8,
            size * (mark === 'spots' ? 0.06 : 0.03), pal.secondary);
        }
      } else if (mark === 'stripes' || mark === 'ring-bands') {
        ctx.strokeStyle = pal.secondary; ctx.lineWidth = size * 0.05;
        for (var j = -1; j <= 1; j++) {
          ctx.beginPath();
          ctx.arc(x, y + j * size * 0.16, size * 0.3, Math.PI * 0.15, Math.PI * 0.85);
          ctx.stroke();
        }
      } else if (mark === 'belly-patch') {
        ellipse(ctx, x, y + size * 0.16, size * 0.2, size * 0.16, pal.secondary);
      } else if (mark === 'face-mask') {
        ellipse(ctx, x, y - size * 0.12, size * 0.26, size * 0.13, pal.accent);
      } else if (mark === 'back-saddle') {
        ellipse(ctx, x, y - size * 0.2, size * 0.28, size * 0.12, pal.accent);
      } else if (mark === 'star-mark') {
        ctx.fillStyle = pal.secondary;
        ctx.font = 'bold ' + Math.round(size * 0.3) + 'px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★', x, y - size * 0.18);
      } else if (mark === 'chevron') {
        ctx.strokeStyle = pal.secondary; ctx.lineWidth = size * 0.05;
        ctx.beginPath();
        ctx.moveTo(x - size * 0.2, y); ctx.lineTo(x, y + size * 0.14); ctx.lineTo(x + size * 0.2, y);
        ctx.stroke();
      } else if (mark === 'mottled') {
        for (var k = 0; k < 10; k++) {
          circle(ctx, x + ((seed * (k + 1) * 53) % 60 - 30) / 100 * size,
            y + ((seed * (k + 2) * 29) % 50 - 25) / 100 * size, size * 0.05, pal.accent);
        }
      }
      ctx.restore();
    });
  }
  function drawWings(ctx, x, y, size, pal, t, feathered) {
    var flap = Math.sin(t * 6) * size * 0.12;
    [-1, 1].forEach(function (s) {
      if (feathered) {
        for (var i = 0; i < 3; i++) {
          ellipse(ctx, x + s * size * (0.34 + i * 0.1), y - flap - i * size * 0.05,
            size * 0.2, size * 0.07, i % 2 ? pal.secondary : pal.primary);
        }
      } else {
        tri(ctx, x + s * size * 0.18, y, x + s * size * 0.72, y - size * 0.4 - flap,
          x + s * size * 0.5, y + size * 0.18, pal.secondary);
        tri(ctx, x + s * size * 0.18, y, x + s * size * 0.55, y - size * 0.22 - flap,
          x + s * size * 0.42, y + size * 0.1, pal.primary);
      }
    });
  }

  // Main entry: drawMonster(ctx, speciesOrId, x, y, size, opts{shiny,t,mood,facing,back})
  BC.drawMonster = function (ctx, speciesOrId, x, y, size, opts) {
    if (!ctx) return;
    opts = opts || {};
    var sp = typeof speciesOrId === 'object' ? speciesOrId : BC.monsterById[speciesOrId];
    if (!sp) return;
    var s = sp.sprite;
    var pal = BC.spritePalette(sp, opts.shiny);
    var t = opts.t || 0;
    var bob = Math.sin(t * 2.4 + sp.id) * size * 0.03;
    var scale = size * (s.scale || 1);
    ctx.save();
    ctx.translate(x, y + bob);
    if (opts.facing === 'left') ctx.scale(-1, 1);
    // shadow
    ellipse(ctx, 0, scale * 0.52 - bob, scale * 0.36, scale * 0.09, 'rgba(0,0,0,0.22)');
    var plan = s.plan;
    if (plan === 'quadruped') {
      drawTail(ctx, scale * 0.42, -scale * 0.05, scale, s.tail, pal, t);
      limb(ctx, -scale * 0.26, scale * 0.18, scale * 0.13, scale * 0.32, pal.accent);
      limb(ctx, scale * 0.26, scale * 0.18, scale * 0.13, scale * 0.32, pal.accent);
      ellipse(ctx, 0, 0, scale * 0.46, scale * 0.34, pal.primary);
      drawMarkings(ctx, 0, 0, scale, s.markings, pal, sp.id);
      limb(ctx, -scale * 0.34, scale * 0.2, scale * 0.13, scale * 0.3, pal.primary);
      limb(ctx, scale * 0.34, scale * 0.2, scale * 0.13, scale * 0.3, pal.primary);
      drawEars(ctx, -scale * 0.3, -scale * 0.34, scale * 0.9, s.ears, pal);
      circle(ctx, -scale * 0.3, -scale * 0.22, scale * 0.27, pal.primary);
      ellipse(ctx, -scale * 0.48, -scale * 0.12, scale * 0.13, scale * 0.1, pal.secondary);
      circle(ctx, -scale * 0.58, -scale * 0.15, scale * 0.035, '#333');
      drawEyes(ctx, -scale * 0.3, -scale * 0.28, scale * 0.8, s.eyes, opts.facing);
    } else if (plan === 'biped') {
      drawTail(ctx, scale * 0.3, scale * 0.2, scale, s.tail, pal, t);
      limb(ctx, -scale * 0.16, scale * 0.3, scale * 0.16, scale * 0.24, pal.accent);
      limb(ctx, scale * 0.16, scale * 0.3, scale * 0.16, scale * 0.24, pal.accent);
      ellipse(ctx, 0, scale * 0.05, scale * 0.34, scale * 0.38, pal.primary);
      drawMarkings(ctx, 0, scale * 0.05, scale, s.markings, pal, sp.id);
      limb(ctx, -scale * 0.4, -scale * 0.05, scale * 0.13, scale * 0.34, pal.primary);
      limb(ctx, scale * 0.4, -scale * 0.05, scale * 0.13, scale * 0.34, pal.primary);
      circle(ctx, -scale * 0.4, scale * 0.32, scale * 0.08, pal.secondary);
      circle(ctx, scale * 0.4, scale * 0.32, scale * 0.08, pal.secondary);
      drawEars(ctx, 0, -scale * 0.52, scale, s.ears, pal);
      circle(ctx, 0, -scale * 0.36, scale * 0.3, pal.primary);
      drawEyes(ctx, 0, -scale * 0.4, scale, s.eyes, opts.facing);
      drawMouth(ctx, 0, -scale * 0.22, scale, opts.mood);
    } else if (plan === 'serpent') {
      for (var i = 4; i >= 0; i--) {
        var sx = scale * (0.42 - i * 0.17);
        var sy = scale * 0.34 - Math.sin(t * 3 + i) * scale * 0.04 - (i === 0 ? scale * 0.5 : i * scale * 0.05);
        circle(ctx, sx, sy, scale * (0.13 + (4 - i) * 0.012), i % 2 ? pal.secondary : pal.primary);
      }
      drawTail(ctx, scale * 0.55, scale * 0.36, scale * 0.8, s.tail, pal, t);
      drawEars(ctx, -scale * 0.42, -scale * 0.42, scale * 0.85, s.ears, pal);
      circle(ctx, -scale * 0.42, -scale * 0.28, scale * 0.24, pal.primary);
      drawEyes(ctx, -scale * 0.42, -scale * 0.32, scale * 0.85, s.eyes, opts.facing);
      drawMouth(ctx, -scale * 0.42, -scale * 0.16, scale * 0.85, opts.mood);
      ctx.strokeStyle = '#d94f70'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-scale * 0.6, -scale * 0.18);
      ctx.lineTo(-scale * 0.72, -scale * 0.14);
      ctx.stroke();
    } else if (plan === 'bird' || plan === 'winged') {
      drawWings(ctx, 0, -scale * 0.05, scale, pal, t, plan === 'bird');
      drawTail(ctx, scale * 0.3, scale * 0.28, scale, s.tail, pal, t);
      ellipse(ctx, 0, scale * 0.02, scale * 0.32, scale * 0.38, pal.primary);
      drawMarkings(ctx, 0, scale * 0.05, scale, s.markings, pal, sp.id);
      limb(ctx, -scale * 0.12, scale * 0.36, scale * 0.07, scale * 0.16, '#e8a51c');
      limb(ctx, scale * 0.12, scale * 0.36, scale * 0.07, scale * 0.16, '#e8a51c');
      drawEars(ctx, 0, -scale * 0.5, scale * 0.9, s.ears, pal);
      circle(ctx, 0, -scale * 0.36, scale * 0.27, pal.primary);
      tri(ctx, -scale * 0.08, -scale * 0.3, scale * 0.08, -scale * 0.3, 0, -scale * 0.16, '#e8a51c');
      drawEyes(ctx, 0, -scale * 0.42, scale * 0.9, s.eyes, opts.facing);
    } else if (plan === 'fish') {
      drawTail(ctx, scale * 0.42, 0, scale, 'fin', pal, t);
      ellipse(ctx, 0, 0, scale * 0.5, scale * 0.3, pal.primary);
      drawMarkings(ctx, scale * 0.05, 0, scale, s.markings, pal, sp.id);
      tri(ctx, -scale * 0.05, -scale * 0.26, scale * 0.18, -scale * 0.48, scale * 0.24, -scale * 0.2, pal.secondary);
      ellipse(ctx, -scale * 0.05, scale * 0.12, scale * 0.16, scale * 0.08, pal.secondary);
      drawEyes(ctx, -scale * 0.3, -scale * 0.08, scale * 0.8, s.eyes, opts.facing);
      drawMouth(ctx, -scale * 0.42, scale * 0.08, scale * 0.7, opts.mood);
      circle(ctx, -scale * 0.55, -scale * 0.3 + Math.sin(t * 4) * 4, scale * 0.05, 'rgba(180,230,255,0.8)');
      circle(ctx, -scale * 0.62, -scale * 0.45 + Math.cos(t * 3) * 4, scale * 0.035, 'rgba(180,230,255,0.7)');
    } else if (plan === 'blob') {
      var squash = 1 + Math.sin(t * 4 + sp.id) * 0.06;
      ctx.save(); ctx.scale(2 - squash > 0 ? 1 / squash : 1, squash);
      ellipse(ctx, 0, scale * 0.05, scale * 0.42, scale * 0.4, pal.primary);
      drawMarkings(ctx, 0, scale * 0.05, scale, s.markings, pal, sp.id);
      ellipse(ctx, -scale * 0.14, -scale * 0.18, scale * 0.14, scale * 0.09, 'rgba(255,255,255,0.55)');
      ctx.restore();
      drawEars(ctx, 0, -scale * 0.34, scale * 0.85, s.ears, pal);
      drawEyes(ctx, 0, -scale * 0.05, scale, s.eyes, opts.facing);
      drawMouth(ctx, 0, scale * 0.12, scale, opts.mood);
      circle(ctx, -scale * 0.24, scale * 0.08, scale * 0.06, 'rgba(255,150,170,0.7)');
      circle(ctx, scale * 0.24, scale * 0.08, scale * 0.06, 'rgba(255,150,170,0.7)');
    } else if (plan === 'insect') {
      drawWings(ctx, 0, -scale * 0.15, scale * 0.85, pal, t, true);
      [-0.28, 0, 0.28].forEach(function (off, i) {
        ctx.strokeStyle = pal.accent; ctx.lineWidth = Math.max(2, scale * 0.04);
        ctx.beginPath();
        ctx.moveTo(off * scale, scale * 0.2);
        ctx.lineTo(off * scale - scale * 0.18, scale * 0.48);
        ctx.moveTo(off * scale, scale * 0.2);
        ctx.lineTo(off * scale + scale * 0.18, scale * 0.48);
        ctx.stroke();
      });
      ellipse(ctx, scale * 0.18, scale * 0.05, scale * 0.34, scale * 0.3, pal.primary);
      ellipse(ctx, -scale * 0.16, 0, scale * 0.24, scale * 0.26, pal.secondary);
      drawMarkings(ctx, scale * 0.18, scale * 0.05, scale * 0.9, s.markings, pal, sp.id);
      ctx.strokeStyle = pal.accent; ctx.lineWidth = 2;
      [-1, 1].forEach(function (sgn) {
        ctx.beginPath();
        ctx.moveTo(-scale * 0.3, -scale * 0.2);
        ctx.quadraticCurveTo(-scale * 0.45, -scale * 0.45, -scale * 0.3 + sgn * scale * 0.12, -scale * 0.52);
        ctx.stroke();
        circle(ctx, -scale * 0.3 + sgn * scale * 0.12, -scale * 0.52, scale * 0.04, pal.secondary);
      });
      circle(ctx, -scale * 0.36, -scale * 0.08, scale * 0.2, pal.primary);
      drawEyes(ctx, -scale * 0.36, -scale * 0.12, scale * 0.75, s.eyes, opts.facing);
    } else if (plan === 'plant') {
      limb(ctx, -scale * 0.14, scale * 0.28, scale * 0.12, scale * 0.22, '#14532d');
      limb(ctx, scale * 0.14, scale * 0.28, scale * 0.12, scale * 0.22, '#14532d');
      ellipse(ctx, 0, scale * 0.02, scale * 0.34, scale * 0.36, pal.primary);
      drawMarkings(ctx, 0, scale * 0.05, scale, s.markings, pal, sp.id);
      for (var p = 0; p < 6; p++) {
        var ang = p / 6 * Math.PI * 2 + t * 0.2;
        ellipse(ctx, Math.cos(ang) * scale * 0.3, -scale * 0.42 + Math.sin(ang) * scale * 0.16,
          scale * 0.15, scale * 0.09, p % 2 ? pal.secondary : '#ff9ec4');
      }
      circle(ctx, 0, -scale * 0.42, scale * 0.2, '#ffd23f');
      drawEyes(ctx, 0, -scale * 0.45, scale * 0.8, s.eyes, opts.facing);
      drawMouth(ctx, 0, -scale * 0.32, scale * 0.8, opts.mood);
      ellipse(ctx, -scale * 0.42, scale * 0.02, scale * 0.16, scale * 0.07, '#3fae4a');
      ellipse(ctx, scale * 0.42, scale * 0.02, scale * 0.16, scale * 0.07, '#3fae4a');
    } else if (plan === 'golem') {
      limb(ctx, -scale * 0.2, scale * 0.32, scale * 0.2, scale * 0.2, pal.accent);
      limb(ctx, scale * 0.2, scale * 0.32, scale * 0.2, scale * 0.2, pal.accent);
      ctx.fillStyle = pal.primary;
      ctx.beginPath();
      ctx.moveTo(-scale * 0.42, scale * 0.36);
      ctx.lineTo(-scale * 0.46, -scale * 0.1);
      ctx.lineTo(-scale * 0.25, -scale * 0.34);
      ctx.lineTo(scale * 0.25, -scale * 0.34);
      ctx.lineTo(scale * 0.46, -scale * 0.1);
      ctx.lineTo(scale * 0.42, scale * 0.36);
      ctx.closePath(); ctx.fill();
      drawMarkings(ctx, 0, scale * 0.05, scale, s.markings, pal, sp.id);
      limb(ctx, -scale * 0.55, -scale * 0.12, scale * 0.18, scale * 0.42, pal.primary);
      limb(ctx, scale * 0.55, -scale * 0.12, scale * 0.18, scale * 0.42, pal.primary);
      circle(ctx, -scale * 0.55, scale * 0.34, scale * 0.12, pal.accent);
      circle(ctx, scale * 0.55, scale * 0.34, scale * 0.12, pal.accent);
      tri(ctx, -scale * 0.18, -scale * 0.34, 0, -scale * 0.58, scale * 0.18, -scale * 0.34, pal.secondary);
      drawEyes(ctx, 0, -scale * 0.14, scale, s.eyes, opts.facing);
      drawMouth(ctx, 0, scale * 0.04, scale, opts.mood);
      circle(ctx, 0, scale * 0.22, scale * 0.09, pal.secondary);
    } else if (plan === 'wisp') {
      ctx.save();
      ctx.globalAlpha = 0.88;
      ctx.fillStyle = pal.primary;
      ctx.beginPath();
      ctx.arc(0, -scale * 0.12, scale * 0.36, Math.PI, 0);
      for (var w = 0; w < 4; w++) {
        var wx = scale * 0.36 - w * scale * 0.24;
        ctx.quadraticCurveTo(wx - scale * 0.06, scale * 0.34 + Math.sin(t * 5 + w) * scale * 0.06,
          wx - scale * 0.12, scale * 0.14);
      }
      ctx.closePath(); ctx.fill();
      ctx.restore();
      circle(ctx, 0, -scale * 0.05, scale * 0.16, pal.secondary);
      drawEyes(ctx, 0, -scale * 0.2, scale, s.eyes, opts.facing);
      drawMouth(ctx, 0, -scale * 0.04, scale, opts.mood);
      circle(ctx, -scale * 0.42, scale * 0.05 + Math.sin(t * 3) * 4, scale * 0.07, pal.secondary);
      circle(ctx, scale * 0.42, scale * 0.05 + Math.cos(t * 3) * 4, scale * 0.07, pal.secondary);
    } else if (plan === 'crab') {
      [-1, 1].forEach(function (sgn) {
        for (var l = 0; l < 3; l++) {
          ctx.strokeStyle = pal.accent; ctx.lineWidth = Math.max(2, scale * 0.045);
          ctx.beginPath();
          ctx.moveTo(sgn * scale * 0.3, scale * 0.15);
          ctx.lineTo(sgn * scale * (0.55 + l * 0.05), scale * (0.3 + l * 0.09));
          ctx.stroke();
        }
        circle(ctx, sgn * scale * 0.52, -scale * 0.18, scale * 0.2, pal.primary);
        tri(ctx, sgn * scale * 0.52, -scale * 0.36, sgn * scale * 0.72, -scale * 0.44,
          sgn * scale * 0.6, -scale * 0.2, pal.secondary);
      });
      ellipse(ctx, 0, scale * 0.02, scale * 0.44, scale * 0.3, pal.primary);
      drawMarkings(ctx, 0, 0, scale, s.markings, pal, sp.id);
      limb(ctx, -scale * 0.13, -scale * 0.42, scale * 0.05, scale * 0.18, pal.accent);
      limb(ctx, scale * 0.13, -scale * 0.42, scale * 0.05, scale * 0.18, pal.accent);
      drawEyes(ctx, 0, -scale * 0.46, scale * 0.85, s.eyes, opts.facing);
      drawMouth(ctx, 0, scale * 0.1, scale, opts.mood);
    } else {
      circle(ctx, 0, 0, scale * 0.4, pal.primary);
      drawEyes(ctx, 0, -scale * 0.08, scale, s.eyes, opts.facing);
      drawMouth(ctx, 0, scale * 0.1, scale, opts.mood);
    }
    if (opts.shiny) {
      ctx.fillStyle = '#ffd23f';
      ctx.font = 'bold ' + Math.round(scale * 0.32) + 'px sans-serif';
      ctx.textAlign = 'center';
      var tw = 0.6 + Math.abs(Math.sin(t * 4)) * 0.4;
      ctx.save(); ctx.globalAlpha = tw;
      ctx.fillText('✦', -scale * 0.45, -scale * 0.45);
      ctx.fillText('✦', scale * 0.48, -scale * 0.2);
      ctx.restore();
    }
    if (opts.mood === 'fainted') {
      ctx.fillStyle = 'rgba(60,60,80,0.35)';
      ctx.beginPath(); ctx.arc(0, 0, scale * 0.55, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  BC.drawBall = function (ctx, x, y, r, ballId, t) {
    var colors = {
      'bossball': '#d93a3a', 'great-bossball': '#2e5fd9', 'ultra-bossball': '#222',
      'master-bossball': '#7a3fd1', 'quick-bossball': '#e8c51c', 'dusk-bossball': '#2a4a3a',
      'net-bossball': '#1e9e8a', 'heal-bossball': '#ff9ec4', 'luxury-bossball': '#111',
      'timer-bossball': '#e8e8e8', 'repeat-bossball': '#e8641e', 'nest-bossball': '#3fae4a'
    };
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.sin((t || 0) * 2) * 0.15);
    circle(ctx, 0, 0, r, '#f5f5f5');
    ctx.fillStyle = colors[ballId] || '#d93a3a';
    ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#222';
    ctx.fillRect(-r, -r * 0.09, r * 2, r * 0.18);
    circle(ctx, 0, 0, r * 0.3, '#222');
    circle(ctx, 0, 0, r * 0.2, '#fff');
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  };

  BC.drawTrainer = function (ctx, x, y, size, opts) {
    opts = opts || {};
    var palettes = [
      ['#2e5fd9', '#f2c99a', '#333'], ['#d94f70', '#8a5a3a', '#222'],
      ['#3fae4a', '#f2c99a', '#5a3520'], ['#7a3fd1', '#c98a5a', '#111']
    ];
    var p = palettes[(opts.variant || 0) % palettes.length];
    var step = opts.walking ? Math.sin((opts.t || 0) * 10) * size * 0.06 : 0;
    ctx.save(); ctx.translate(x, y);
    ellipse(ctx, 0, size * 0.52, size * 0.3, size * 0.08, 'rgba(0,0,0,0.25)');
    limb(ctx, -size * 0.13, size * 0.18, size * 0.16, size * 0.32 + step, '#3a3a5a');
    limb(ctx, size * 0.13, size * 0.18, size * 0.16, size * 0.32 - step, '#3a3a5a');
    ellipse(ctx, 0, -size * 0.02, size * 0.3, size * 0.34, p[0]);
    limb(ctx, -size * 0.36, -size * 0.2, size * 0.13, size * 0.34 - step, p[0]);
    limb(ctx, size * 0.36, -size * 0.2, size * 0.13, size * 0.34 + step, p[0]);
    circle(ctx, 0, -size * 0.48, size * 0.26, p[1]);
    ctx.fillStyle = p[2];
    ctx.beginPath(); ctx.arc(0, -size * 0.54, size * 0.27, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillRect(-size * 0.27, -size * 0.56, size * 0.54, size * 0.07);
    if (opts.facing !== 'up') drawEyes(ctx, 0, -size * 0.46, size * 0.8, 'round', opts.facing);
    ctx.restore();
  };
})();

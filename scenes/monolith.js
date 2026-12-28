// 2001: A Space Odyssey (1968). Colour. Eight shots; all but one are cut with dips to black:
//   1 The dawn of man  a dry plain at sunrise, a band of apes, and a black slab standing among them; then the slab
//                      from below, with the sun and a crescent moon lined up over its top edge
//   2 The cut          an ape throws a bone into the air. It turns, and without a dip it is a satellite in orbit:
//                      the same place in the frame, the same angle. Then the Earth, a wheel-shaped station turning,
//                      and a small white craft lining up with its hub
//   3 The pit          the Moon: an excavation under floodlights, the slab in it, six people in suits walking down
//   4 The ship         a long ship, a sphere at one end and engines at the other, crossing towards Jupiter
//   5 The eye          the ship's computer: one red lens
//   6 The gate         corridors of light rushing past on both sides
//   7 The room         a pale room with a lit floor, old furniture, a bed, and the slab at the foot of it
//   8 The child        a child in a sphere of light, beside the Earth
// The slab's sides are always 1 : 4 : 9.
{
  const hsl = (hh, s, l, a = 1) => `hsla(${hh},${s}%,${l}%,${a})`;
  let TILE;
  function build() {
    TILE = document.createElement('canvas'); TILE.width = 256; TILE.height = 128;
    const g = TILE.getContext('2d'); g.fillStyle = '#f4f7f2'; g.fillRect(0, 0, 256, 128);
    g.fillStyle = '#a9b3ae'; for (let i = 0; i <= 4; i++) g.fillRect(i * 64 - 2, 0, 4, 128); for (let j = 0; j <= 2; j++) g.fillRect(0, j * 64 - 2, 256, 4);
  }
  const stars = (ctx, w, h, a = .9, seed = 5) => flecks(ctx, w, h, { n: 170, seed, color: '#fff', size: 1.4, alpha: a });
  function ape(ctx, x, y, s, col, dir = 1, up = 0) {
    ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1); ctx.fillStyle = ctx.strokeStyle = col; ctx.lineCap = 'round';
    ctx.rotate(-up * .5);
    ctx.beginPath(); ctx.ellipse(0, -s * .42, s * .3, s * .22, -.5, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(s * .26, -s * .68, s * .13, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(s * .36, -s * .64, s * .08, s * .06, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = s * .1; ctx.beginPath(); ctx.moveTo(-s * .18, -s * .3); ctx.lineTo(-s * .2, 0); ctx.moveTo(-s * .04, -s * .3); ctx.lineTo(s * .02, 0); ctx.moveTo(s * .16, -s * .5); ctx.lineTo(s * (.3 + up * .1), -s * (.08 + up * .9)); ctx.stroke();
    ctx.restore();
  }
  const slab = (ctx, x, y, hh, col = '#000') => { ctx.fillStyle = col; ctx.fillRect(x - hh * 2 / 9, y - hh, hh * 4 / 9, hh); };
  function earth(ctx, x, y, r) {
    const g = ctx.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#6fb2ea'); g.addColorStop(.7, '#2a62b8'); g.addColorStop(1, '#0a1c4a');
    glow(ctx, x, y, r * 1.25, [90, 160, 255], .35); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.ellipse(x + (hash(i) - .5) * r * 1.8, y + (hash(i + 5) - .5) * r * 1.8, r * (.14 + hash(i + 9) * .3), r * .04, hash(i) * 1.2 - .6, 0, TAU); ctx.fill(); } ctx.fillStyle = 'rgba(60,110,60,.5)'; ctx.beginPath(); ctx.ellipse(x - r * .2, y + r * .1, r * .3, r * .2, .5, 0, TAU); ctx.fill(); ctx.restore();
  }
  // A long-bone-shaped thing, used twice: as the bone and, in white, as the satellite.
  function boneShape(ctx, x, y, s, ang, col, craft) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col;
    ctx.fillRect(-s, -s * .07, s * 2, s * .14);
    if (!craft) { [[-1, -.1], [-1, .1], [1, -.1], [1, .1]].forEach(([ax, ay]) => { ctx.beginPath(); ctx.arc(ax * s, ay * s, s * .13, 0, TAU); ctx.fill(); }); }
    else { ctx.fillRect(-s * 1.06, -s * .12, s * .3, s * .24); ctx.fillRect(s * .7, -s * .1, s * .36, s * .2); ctx.fillStyle = '#9aa3ad'; ctx.fillRect(-s * .3, -s * .3, s * .08, s * .6); ctx.fillRect(s * .2, -s * .22, s * .05, s * .44); ctx.fillStyle = '#20242a'; for (let i = 0; i < 6; i++) ctx.fillRect(-s * .6 + i * s * .2, -s * .03, s * .08, s * .06); }
    ctx.restore();
  }

  // ---- 1. The dawn of man ----
  function dawn(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    if (k < .56) {
      const hy = h * .64, u = k / .56;
      sky(ctx, w, h, [[0, '#2a1d3a'], [.5, '#b5563a'], [.85, '#f0a04e'], [1, '#f7d08a']], 0, hy);
      glow(ctx, w / 2, hy, m * .6, [255, 220, 150], .5);
      ctx.fillStyle = '#6a3a2a'; poly(ctx, [[0, hy], [w * .1, hy - h * .08], [w * .26, hy - h * .09], [w * .32, hy]]); ctx.fill(); poly(ctx, [[w * .66, hy], [w * .74, hy - h * .12], [w * .92, hy - h * .11], [w, hy - h * .02], [w, hy]]); ctx.fill();
      const g = ctx.createLinearGradient(0, hy, 0, h); g.addColorStop(0, '#8a4e2c'); g.addColorStop(1, '#3a1e12'); ctx.fillStyle = g; ctx.fillRect(0, hy, w, h);
      for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(40,18,10,${.3 + hash(i) * .4})`; const r = m * (.02 + hash(i + 3) * .06); ctx.beginPath(); ctx.ellipse(hash(i + 6) * w, hy + m * .03 + hash(i + 9) * (h - hy), r, r * .4, 0, 0, TAU); ctx.fill(); }
      // the slab, its long shadow towards us, and the band closing in on it; one reaches out and touches
      const sh = m * .36, sy = hy + m * .1;
      ctx.fillStyle = 'rgba(0,0,0,.4)'; poly(ctx, [[w / 2 - sh * 2 / 9, sy], [w / 2 + sh * 2 / 9, sy], [w / 2 + sh * .5, h], [w / 2 - sh * .5, h]]); ctx.fill();
      slab(ctx, w / 2, sy, sh);
      for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, d = mix(.44, .1 + (i >> 1) * .035, smooth(c01(u * 1.3 - i * .04))); ape(ctx, w / 2 + side * w * d, sy + m * (.03 + (i % 3) * .04), m * (.14 + (i % 3) * .02), '#120a08', -side, i === 0 ? smooth(seg(u, .7, 1)) * .5 : 0); }
    } else {
      // from the foot of it, looking up: the sun exactly on its top edge, a crescent moon exactly above the sun
      sky(ctx, w, h, [[0, '#120e2a'], [.35, '#5a3050'], [.7, '#d9763a'], [1, '#f3c070']]);
      const top = h * .34, rise = seg(k, .56, 1);
      glow(ctx, w / 2, top, m * .7, [255, 236, 190], .9); ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(w / 2, top + m * .02 * (1 - rise), m * .05, 0, TAU); ctx.fill();
      ctx.fillStyle = '#f6efd8'; ctx.beginPath(); ctx.arc(w / 2, h * .13, m * .035, 0, TAU); ctx.fill(); ctx.fillStyle = '#2a1c3c'; ctx.beginPath(); ctx.arc(w / 2, h * .13 - m * .014, m * .037, 0, TAU); ctx.fill();
      ctx.fillStyle = '#000'; poly(ctx, [[w / 2 - m * .13, top], [w / 2 + m * .13, top], [w / 2 + m * .34, h], [w / 2 - m * .34, h]]); ctx.fill();
      for (let i = 0; i < 6; i++) { ctx.strokeStyle = `rgba(255,240,200,${.1 + .06 * Math.sin(t + i)})`; ctx.lineWidth = m * .01; ctx.beginPath(); ctx.moveTo(w / 2, top); ctx.lineTo(w / 2 + Math.cos(-Math.PI * (.12 + i * .15)) * m, top + Math.sin(-Math.PI * (.12 + i * .15)) * m); ctx.stroke(); }
    }
  }

  // ---- 2. The cut ----
  function cut(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    if (k < .24) {
      // the bone goes up against the morning sky, turning; an arm below it, still raised
      const u = k / .24, x = w * .5, y = h * mix(.7, .4, Math.sin(u * Math.PI * .5)), ang = mix(-2.6, -.42, u);
      sky(ctx, w, h, [[0, '#3f6fb0'], [1, '#c5d8e8']]);
      boneShape(ctx, x, y, m * .16, ang, '#efe6d0');
      if (u < .5) ape(ctx, w * .36, h * 1.16, m * .6, '#120a08', 1, 1);
    } else {
      // …and it is the age of spaceflight. The craft sits where the bone was, at the bone's angle, and drifts on.
      const u = seg(k, .24, 1);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); stars(ctx, w, h);
      earth(ctx, w * mix(.2, .06, u), h * mix(1.5, 1.25, u), m * .9);
      boneShape(ctx, w * mix(.5, .9, u * 1.6), h * mix(.4, .22, u * 1.6), m * .16, -.42 - u * .3, '#f2f4f6', true);
      // the station: two wheels on one hub, the second still a skeleton, turning once in the shot
      const sx = w * mix(1.2, .6, smooth(c01(u * 1.5))), sy = h * .42, r = m * .22, rot = k * 5 + t * .05;
      for (let wheel = 0; wheel < 2; wheel++) { const ox = wheel * r * .46; ctx.strokeStyle = wheel ? '#c9655a' : '#f2f4f6'; ctx.lineWidth = wheel ? 2 : r * .09; if (wheel) ctx.setLineDash([r * .08, r * .05]); ctx.beginPath(); ctx.ellipse(sx + ox, sy, r * .42, r, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = wheel ? 1.5 : r * .03; ctx.beginPath(); for (let i = 0; i < 4; i++) { const a = rot + i * Math.PI / 2; ctx.moveTo(sx + ox, sy); ctx.lineTo(sx + ox + Math.cos(a) * r * .42, sy + Math.sin(a) * r); } ctx.stroke(); }
      ctx.fillStyle = '#f2f4f6'; ctx.fillRect(sx - r * .12, sy - r * .07, r * .7, r * .14);
      // the shuttle, a white dart, coming in along the axis
      const px = mix(-w * .1, sx - r * 1.2, smooth(c01(u * 1.15))), ps = m * .07;
      ctx.fillStyle = '#f2f4f6'; poly(ctx, [[px + ps, sy], [px - ps * .7, sy - ps * .32], [px - ps, sy - ps * .3], [px - ps * .8, sy], [px - ps, sy + ps * .3], [px - ps * .7, sy + ps * .32]]); ctx.fill(); ctx.fillStyle = '#20242a'; ctx.fillRect(px + ps * .3, sy - ps * .05, ps * .3, ps * .06);
    }
  }

  // ---- 3. The pit ----
  function pit(ctx, w, h, k, t) {
    const m = Math.min(w, h), hy = h * .4;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); stars(ctx, w, h, .8, 9);
    earth(ctx, w * .78, h * .14, m * .05);
    ridge(ctx, w, h, hy, h * .05, 4, 2, '#4f5258');
    const g = ctx.createLinearGradient(0, hy, 0, h); g.addColorStop(0, '#8d9096'); g.addColorStop(1, '#55585e'); ctx.fillStyle = g; ctx.fillRect(0, hy, w, h);
    // the excavation: a square cut with stepped sides, a ramp down the near side, four lamp masts
    const cx = w / 2, pw = Math.min(w * .7, m * 1.1), top = h * .5, bot = h * .92;
    ctx.fillStyle = '#2c2e33'; poly(ctx, [[cx - pw * .34, top], [cx + pw * .34, top], [cx + pw * .5, bot], [cx - pw * .5, bot]]); ctx.fill();
    ctx.fillStyle = '#3d4046'; poly(ctx, [[cx - pw * .26, top + h * .05], [cx + pw * .26, top + h * .05], [cx + pw * .4, bot], [cx - pw * .4, bot]]); ctx.fill();
    ctx.fillStyle = '#5a5e66'; poly(ctx, [[cx - pw * .08, h * .72], [cx + pw * .08, h * .72], [cx + pw * .14, h], [cx - pw * .14, h]]); ctx.fill();
    const hit = smooth(seg(k, .78, .9));
    [[-.34, top], [.34, top], [-.5, bot - h * .14], [.5, bot - h * .14]].forEach(([ox, y], i) => { ctx.fillStyle = '#b9bec6'; ctx.fillRect(cx + ox * pw - 2, y - m * .16, 4, m * .16); glow(ctx, cx + ox * pw, y - m * .16, m * .2, [220, 235, 255], .55); ctx.fillStyle = '#fff'; ctx.fillRect(cx + ox * pw - m * .014, y - m * .17, m * .028, m * .012); });
    const sh = m * .3, sy = h * .72;
    ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.beginPath(); ctx.ellipse(cx, sy, sh * .5, sh * .05, 0, 0, TAU); ctx.fill();
    slab(ctx, cx, sy, sh);
    // six in suits come down the ramp and spread out in front of it; when the sun clears the rim they flinch
    for (let i = 0; i < 6; i++) { const u = smooth(c01(k * 1.5 - i * .05)), x = cx + mix((i - 2.5) * m * .02, (i - 2.5) * m * .09, u), y = mix(h * 1.1, sy + m * .09 + Math.abs(i - 2.5) * m * .012, u), s = m * .12; human(ctx, x + Math.sin(t * 30 + i) * hit * 2, y, s, { color: '#d9dde2', walk: u < 1 ? u * 6 + i * .3 : null }); ctx.fillStyle = '#d9dde2'; ctx.beginPath(); ctx.arc(x, y - s * .92, s * .11, 0, TAU); ctx.fill(); ctx.fillStyle = '#20242a'; ctx.fillRect(x - s * .07, y - s * .95, s * .14, s * .06); }
    if (hit > 0) { glow(ctx, cx, sy - sh, m * .5 * hit, [255, 255, 240], hit); ctx.fillStyle = `rgba(255,255,255,${hit})`; ctx.beginPath(); ctx.arc(cx, sy - sh, m * .02 * hit, 0, TAU); ctx.fill(); }
  }

  // ---- 4. The ship ----
  function ship(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); stars(ctx, w, h, .9, 14);
    // Jupiter far off, banded, with three of its moons in a line
    const jx = w * .84, jy = h * .24, jr = m * .07; ctx.save(); ctx.beginPath(); ctx.arc(jx, jy, jr, 0, TAU); ctx.clip(); ['#d9b38c', '#b98a5e', '#e6c9a6', '#a8744e', '#dcc09a', '#b58a62', '#e0c4a0'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(jx - jr, jy - jr + i * jr * 2 / 7, jr * 2, jr * 2 / 7 + 1); }); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.arc(jx + jr * .5, jy, jr * 1.1, 0, TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#e8e2d6'; [-2.2, -1.5, 1.8].forEach((o) => { ctx.beginPath(); ctx.arc(jx + o * jr, jy + o * jr * .08, 2.2, 0, TAU); ctx.fill(); });
    // the ship, nose to the right, sliding across: sphere, spine of modules, dish, engines
    const L = Math.max(w * .9, m * 1.4), x0 = mix(-L * 1.02, w * .98 - L, smooth(k)), y = h * .56, r = L * .075;
    ctx.fillStyle = '#c9ced4'; ctx.fillRect(x0 + L * .12, y - r * .08, L * .78, r * .16);
    for (let i = 0; i < 22; i++) { ctx.fillStyle = i % 2 ? '#aab1b9' : '#dfe3e8'; const bx = x0 + L * (.15 + i * .032); ctx.fillRect(bx, y - r * (.18 + hash(i) * .1), L * .024, r * (.36 + hash(i) * .2)); }
    const dx = x0 + L * .52; ctx.strokeStyle = '#dfe3e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx, y - r * .2); ctx.lineTo(dx, y - r * .8); ctx.stroke(); ctx.fillStyle = '#eef1f4'; ctx.beginPath(); ctx.ellipse(dx, y - r * .95, r * .34, r * .14, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(dx - r * .5, y - r * .8, r * .12, r * .05, 0, 0, TAU); ctx.ellipse(dx + r * .5, y - r * .8, r * .12, r * .05, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#b4bbc3'; ctx.fillRect(x0, y - r * .7, L * .13, r * 1.4); ctx.fillStyle = '#8d949c'; [-.45, 0, .45].forEach((o) => poly(ctx, [[x0, y + o * r - r * .12], [x0 - r * .5, y + o * r - r * .28], [x0 - r * .5, y + o * r + r * .28], [x0, y + o * r + r * .12]]) || ctx.fill());
    const g = ctx.createRadialGradient(x0 + L - r * 1.3, y - r * .4, r * .1, x0 + L - r, y, r); g.addColorStop(0, '#fff'); g.addColorStop(1, '#8f979f'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x0 + L - r, y, r, 0, TAU); ctx.fill();
    ctx.fillStyle = '#16191d'; ctx.fillRect(x0 + L - r * .9, y - r * .36, r * 1.3, r * .07); [-.3, 0, .3].forEach((o) => { ctx.beginPath(); ctx.arc(x0 + L - r * .5 + o * r, y + r * .36, r * .1, 0, TAU); ctx.fill(); });
  }

  // ---- 5. The eye ----
  function eye(ctx, w, h, k, t) {
    const m = Math.min(w, h), r = m * mix(.2, .3, k);
    ctx.fillStyle = '#060606'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#111316'; ctx.fillRect(w / 2 - r * 1.5, h / 2 - r * 2.1, r * 3, r * 4.2); ctx.fillStyle = '#1b1e22'; ctx.fillRect(w / 2 - r * 1.3, h / 2 + r * 1.35, r * 2.6, r * .55); for (let i = 0; i < 26; i++) { ctx.fillStyle = '#060606'; ctx.fillRect(w / 2 - r * 1.25 + i * r * .1, h / 2 + r * 1.4, r * .04, r * .45); }
    let g = ctx.createLinearGradient(w / 2 - r, h / 2 - r, w / 2 + r, h / 2 + r); g.addColorStop(0, '#d9dde2'); g.addColorStop(.5, '#6f757c'); g.addColorStop(1, '#c2c7cd'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w / 2, h / 2, r * 1.12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, TAU); ctx.fill();
    g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r * .8); g.addColorStop(0, '#fff2b0'); g.addColorStop(.06, '#ffd24a'); g.addColorStop(.16, '#ff3a1a'); g.addColorStop(.5, '#8a0a06'); g.addColorStop(1, 'rgba(40,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w / 2, h / 2, r * .8, 0, TAU); ctx.fill();
    // what it is looking at, small and curved in the glass: a man in a doorway
    ctx.save(); ctx.globalAlpha = .5; ctx.fillStyle = '#ffd9c0'; ctx.fillRect(w / 2 - r * .5, h / 2 - r * .62, r * .2, r * .34); human(ctx, w / 2 - r * .4, h / 2 - r * .3, r * .26, { color: '#200' }); ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.ellipse(w / 2 + r * .3, h / 2 - r * .5, r * .3, r * .12, -.6, 0, TAU); ctx.fill();
  }

  // ---- 6. The gate ----
  function gate(ctx, w, h, k, t) {
    const cx = w / 2, cy = h / 2;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    const turn = k > .55; // first two walls left and right, then a floor and a ceiling
    for (let i = 0; i < 150; i++) {
      const side = i % 2 ? 1 : -1, lane = (hash(i) - .5) * 2, u = ((hash(i + 40) + k * 5 + t * .25) % 1), u0 = Math.max(0, u - .16 - hash(i + 9) * .1);
      const d0 = u0 ** 2.4, d1 = u ** 2.4, hue = (hash(i + 70) * 130 + k * 900 + (turn ? 180 : 0)) % 360, a = .2 + u * .7;
      ctx.fillStyle = hsl(hue, 100, 56 + hash(i) * 20, a);
      if (!turn) { const x0 = cx + side * (w * .012 + w * .56 * d0), x1 = cx + side * (w * .012 + w * .56 * d1); poly(ctx, [[x0, cy + lane * h * (.04 + d0 * .7)], [x1, cy + lane * h * (.04 + d1 * .7)], [x1, cy + lane * h * (.04 + d1 * .7) + h * .012 * (1 + d1 * 5)], [x0, cy + lane * h * (.04 + d0 * .7) + h * .008]]); }
      else { const y0 = cy + side * (h * .012 + h * .56 * d0), y1 = cy + side * (h * .012 + h * .56 * d1); poly(ctx, [[cx + lane * w * (.04 + d0 * .8), y0], [cx + lane * w * (.04 + d1 * .8), y1], [cx + lane * w * (.04 + d1 * .8) + w * .01 * (1 + d1 * 6), y1], [cx + lane * w * (.04 + d0 * .8) + w * .006, y0]]); }
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
    glow(ctx, cx, cy, Math.min(w, h) * .16, [255, 255, 255], .35);
  }

  // ---- 7. The room ----
  function room(ctx, w, h, k, t) {
    const cx = w / 2, hz = h * .46, f = Math.max(w, h * .9) * .72, P = persp(cx, hz, f), EYE = 1.5, W = 10, H = 4.2, far = 13 - k * 1.5;
    ctx.fillStyle = '#dfe6dc'; ctx.fillRect(0, 0, w, h);
    const [x0, y0] = P(-W / 2, -(H - EYE), far), [x1, y1] = P(W / 2, EYE, far);
    for (let side = -1; side <= 1; side += 2) { ctx.fillStyle = side < 0 ? '#c5d0c4' : '#d3dccf'; poly(ctx, [P(side * W / 2, -(H - EYE), .4), [side < 0 ? x0 : x1, y0], [side < 0 ? x0 : x1, y1], P(side * W / 2, EYE, .4)]); ctx.fill(); for (let i = 0; i < 3; i++) { const z0 = far - 1 - i * 3.6, z1 = z0 - 2.4; if (z1 < .7) continue; ctx.strokeStyle = '#a9b6a8'; ctx.lineWidth = 2; ctx.beginPath(); [P(side * W / 2, -(H - EYE) + .5, z0), P(side * W / 2, -(H - EYE) + .5, z1), P(side * W / 2, EYE - .5, z1), P(side * W / 2, EYE - .5, z0)].forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); ctx.fillStyle = '#5a6a5c'; const c = P(side * W / 2, -.4, (z0 + z1) / 2), s = f / ((z0 + z1) / 2); ctx.beginPath(); ctx.ellipse(c[0], c[1], .22 * s, .5 * s, 0, 0, TAU); ctx.fill(); } }
    ctx.fillStyle = '#e6ece2'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.strokeStyle = '#a9b6a8'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) ctx.strokeRect(x0 + (x1 - x0) * (.06 + i * .31), y0 + (y1 - y0) * .1, (x1 - x0) * .26, (y1 - y0) * .76);
    floor7(ctx, TILE, { cx, hz, f, camH: EYE, wid: W, rep: W / 4 * 2, off: 13 - far, y0: Math.max(hz + 1, y1), y1: h, far });
    glow(ctx, cx, h * .9, w * .6, [255, 255, 255], .35);
    const box = (x, y, z, ww, hh, col) => { const [a, b] = P(x - ww / 2, y - hh, z), [c, d] = P(x + ww / 2, y, z); ctx.fillStyle = col; ctx.fillRect(a, b, c - a, d - b); };
    // the bed, with the man in it raising one hand; the slab at its foot
    const bz = far - 4;
    box(-1.6, EYE, bz + 2, 2.4, 1.9, '#3f5a48'); box(-1.6, EYE, bz, 2.3, .75, '#6f8f78'); box(-1.6, EYE - .7, bz + 1.6, 1.4, .3, '#f4f7f2');
    const [hx, hy] = P(-1.6, EYE - 1, bz + 1.6), hs = f / (bz + 1.6); ctx.fillStyle = '#d8c4b0'; ctx.beginPath(); ctx.arc(hx, hy, .13 * hs, 0, TAU); ctx.fill(); ctx.strokeStyle = '#d8c4b0'; ctx.lineWidth = .06 * hs; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + .2 * hs, hy + .2 * hs); ctx.lineTo(hx + mix(.3, .7, smooth(k)) * hs, hy + mix(.2, -.25, smooth(k)) * hs); ctx.stroke();
    const mz = bz - 1.2, [sx, sy] = P(.7, EYE, mz); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(sx, sy, .7 * f / mz, .1 * f / mz, 0, 0, TAU); ctx.fill(); slab(ctx, sx, sy, 2.7 * f / mz);
    // two chairs and a small table on the right
    const chair = (x, z) => { box(x, EYE - .45, z, .5, .08, '#c9b27a'); box(x - .21, EYE, z, .06, .45, '#c9b27a'); box(x + .21, EYE, z, .06, .45, '#c9b27a'); box(x + .2, EYE - .5, z, .08, .6, '#8a6a4a'); };
    chair(3.2, far - 2.5); chair(2.2, far - 5); box(3.4, EYE - .7, far - 5.4, 1.2, .06, '#f4f7f2'); box(3.4, EYE, far - 5.4, .1, .7, '#c9b27a');
  }

  // ---- 8. The child ----
  function child(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); stars(ctx, w, h, .9, 21);
    earth(ctx, w * .76, h * .56, m * .26);
    const x = w * mix(.14, .32, smooth(k)), y = h * .46, r = m * .2;
    glow(ctx, x, y, r * 2, [190, 225, 255], .5);
    const g = ctx.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, 'rgba(225,240,255,.9)'); g.addColorStop(1, 'rgba(120,170,230,.25)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    // curled, head towards the Earth, one eye open
    ctx.fillStyle = '#f4dcc8'; ctx.beginPath(); ctx.arc(x + r * .2, y - r * .14, r * .34, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x - r * .18, y + r * .26, r * .36, r * .26, -.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + r * .08, y + r * .4, r * .2, r * .09, .5, 0, TAU); ctx.fill();
    ctx.fillStyle = '#1a2a3a'; ctx.beginPath(); ctx.ellipse(x + r * .36, y - r * .14, r * .06, r * .045, 0, 0, TAU); ctx.fill();
  }

  // The opening of Richard Strauss's "Also sprach Zarathustra" (1896): three rising notes, a chord that turns from
  // major to minor, and the drums.
  function fanfare() {
    if (!Sound.live()) return;
    const S = Sound, o = { beat: .62, type: 'sawtooth', lp: 900, g: .1 };
    S.tune(S.master, [[48, 3], [55, 3], [60, 3.4], [0, .2], [64, .5], [63, 3.4]], o);
    S.tune(S.master, [[0, 9.6], [60, .5], [60, 3.4]], o); S.tune(S.master, [[0, 9.6], [67, .5], [67, 3.4]], o);
    const t0 = S.ctx.currentTime + .05 + 10.2 * .62;
    for (let i = 0; i < 8; i++) S.blip(S.master, i % 2 ? 49 : 65.4, i % 2 ? 45 : 60, .3, .32, 'sine', t0 + i * .31);
  }
  // The first sixteen bars of the tune of Johann Strauss's "The Blue Danube" (1866).
  const DANUBE = [[62, 1], [62, 1], [66, 1], [69, 1], [69, 2], [81, 1], [81, 1], [0, 1], [78, 1], [78, 1], [0, 1], [62, 1], [62, 1], [66, 1], [69, 1], [69, 2], [81, 1], [81, 1], [0, 1], [79, 1], [79, 1], [0, 1], [61, 1], [61, 1], [64, 1], [71, 1], [71, 2], [83, 1], [83, 1], [0, 1], [79, 1], [79, 1], [0, 1], [61, 1], [61, 1], [64, 1], [71, 1], [71, 2], [83, 1], [83, 1], [0, 1], [78, 1], [78, 1], [0, 1]];
  const CARDS = [[.2, 'The Dawn of Man'], [.5, 'none'], [.72, 'Jupiter Mission · 18 months later'], [2, 'Jupiter and Beyond the Infinite']];

  SCENES.monolith = {
    len: 1400,
    rest: .09,
    init(el, st) {
      build();
      st.k = kit(el, {
        label: 'Apes on a plain at sunrise around a tall black slab; the sun and moon lined up over the slab; a thrown bone that becomes a satellite above the Earth, and a wheel-shaped space station; people in space suits in a pit on the Moon with the slab; a long spacecraft passing Jupiter; a red lens; corridors of coloured light; a pale room with a bed and the slab; a child in a sphere of light beside the Earth.',
        kicker: 'One part by four by nine',
        readout: ['Title card'],
        beats: [
          [.01, .1, 'The Dawn of Man: a dry plain and a band of apes. One morning a black slab is standing among them.'],
          [.105, .19, 'Seen from its foot, the sun and the moon line up over it. Soon afterwards an ape picks up a bone and finds it is a weapon.'],
          [.2, .235, 'He throws it into the air.'],
          [.245, .36, 'One cut, and it is a spacecraft. A station turns above the Earth.'],
          [.38, .5, 'On the Moon a second slab has been dug up, buried on purpose four million years ago. When the sun touches it, it sends one signal, towards Jupiter.'],
          [.52, .62, 'Eighteen months later a ship is on its way there. Two men are awake.'],
          [.64, .71, 'The third is the ship’s computer, HAL 9000, which has never made a mistake.'],
          [.73, .85, 'At Jupiter a third slab is waiting. The last astronaut falls into it.'],
          [.87, .945, 'He finds himself in a room, and watches himself grow old in it. At the end the slab stands at the foot of his bed.'],
          [.955, 1.01, 'The film’s last image.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .2, dawn], [.2, .37, cut], [.37, .51, pit], [.51, .63, ship], [.63, .72, eye], [.72, .86, gate], [.86, .95, room], [.95, 1, child]]);
      st.k.read(0, CARDS.find(([to]) => p < to)[1]);
      if (cross(st, 'zara', p, .115) || cross(st, 'zara2', p, .953)) fanfare();
      if (cross(st, 'waltz', p, .245) && Sound.live()) Sound.tune(Sound.master, DANUBE, { beat: .3, type: 'triangle', g: .1, lp: 2400 });
      if (cross(st, 'signal', p, .482) && Sound.live()) Sound.blip(Sound.master, 2400, 2400, 1.6, .05);
      st.k.beat(p);
    },
  };

  // Nothing: the hum of a ship, very low.
  Sound.beds.monolith = function () {
    return this.bed(0.7, (k) => {
      k.osc('sine', 55, .08); k.osc('sine', 110, .02);
      const [, f] = k.noise('lowpass', 200, .4, .07); k.lfo(f.frequency, .05, 60);
    });
  };
}

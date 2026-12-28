// Fear and Desire (1953). Black and white. Five shots, cut with dips to black:
//   1 The wreck   a clearing in a pine forest, a small aircraft nose-down and smoking, four soldiers beside it
//   2 The forest  the camera tracks beside them as they walk in file between the trunks; the river shines beyond
//   3 The river   night: a raft with one man drifts past a house with lit windows on the far bank; sentries come down
//   4 The window  the house from outside: an officer at a table under a lamp, two rifles aimed from the dark
//   5 The fog     dawn: the raft comes out of the fog towards two men waiting on the bank
// Sizes come from m, the shorter side of the picture; gy is the ground line.
{
  const SMOKE = sprite([[0, 'rgba(40,40,40,.55)'], [.5, 'rgba(60,60,60,.2)'], [1, 'rgba(70,70,70,0)']]);
  const MIST = sprite([[0, 'rgba(226,226,222,.75)'], [.5, 'rgba(226,226,222,.28)'], [1, 'rgba(226,226,222,0)']]);
  const g8 = (v, a = 1) => `rgba(${v},${v},${v},${a})`;

  // A pine: a trunk and four tiers, base at (x, y).
  function pine(ctx, x, y, s, col) {
    ctx.fillStyle = col; ctx.fillRect(x - s * .02, y - s * .3, s * .04, s * .3);
    for (let i = 0; i < 4; i++) { const yy = y - s * (.2 + i * .2), ww = s * (.2 - i * .04); ctx.beginPath(); ctx.moveTo(x - ww, yy); ctx.lineTo(x, yy - s * .3); ctx.lineTo(x + ww, yy); ctx.fill(); }
  }
  // The raft: five logs lashed together, seen from the side, centre at (x, y).
  function raftAt(ctx, x, y, s, col) {
    ctx.fillStyle = col;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(x - s + i * s * .5, y, s * .27, s * .09, 0, 0, TAU); ctx.fill(); }
    ctx.fillRect(x - s * 1.15, y - s * .12, s * 2.3, s * .05);
  }
  const soldier = (ctx, x, y, s, col, o = {}) => human(ctx, x, y, s, { color: col, hat: 'helmet', rifle: 'low', ...o });

  // ---- 1. The wreck ----
  function wreck(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .74;
    zoomTo(ctx, w, h, .5, .62, 1 + k * .07);
    sky(ctx, w, h, [[0, '#8d8d89'], [.6, '#c9c9c4'], [1, '#dcdcd6']], 0, gy);
    for (let i = 0; i < 24; i++) pine(ctx, hash(i) * w * 1.1 - w * .05, gy - m * .02, m * (.3 + hash(i + 40) * .2), g8(118 + hash(i + 9) * 30 | 0));
    fog(ctx, w, gy - m * .08, m * .12, [214, 214, 208], .75);
    for (let i = 0; i < 14; i++) pine(ctx, hash(i + 70) * w * 1.2 - w * .1, gy + m * .01, m * (.5 + hash(i + 90) * .3), g8(52 + hash(i) * 24 | 0));
    ctx.fillStyle = '#2c2c2a'; ctx.fillRect(0, gy, w, h - gy);
    // the aircraft: nose in the ground, tail in the air, one wing torn off beside it
    const ax = w * .6, s = m * .2;
    for (let i = 0; i < 7; i++) { const u = (t * .11 + i / 7) % 1, d = s * (.25 + u * 1.3); ctx.globalAlpha = (1 - u) * .8; ctx.drawImage(SMOKE, ax + s * .1 + u * s * 1.4 - d, gy - s * .5 - u * s * 2.6 - d, d * 2, d * 2); }
    ctx.globalAlpha = 1;
    ctx.save(); ctx.translate(ax, gy); ctx.rotate(-.5); ctx.fillStyle = '#161616';
    ctx.beginPath(); ctx.ellipse(s * .5, 0, s * .7, s * .11, 0, 0, TAU); ctx.fill();
    poly(ctx, [[s * .95, -s * .06], [s * 1.25, -s * .42], [s * 1.33, -s * .4], [s * 1.2, 0]]); ctx.fill();
    ctx.fillRect(s * .1, -s * .1, s * .34, s * .56); ctx.restore();
    ctx.fillStyle = '#161616'; poly(ctx, [[ax - s * 1.5, gy + m * .03], [ax - s * .5, gy + m * .012], [ax - s * .46, gy + m * .034], [ax - s * 1.46, gy + m * .06]]); ctx.fill();
    // the four
    const hs = m * .13;
    [.2, .26, .31, .37].forEach((fx, i) => soldier(ctx, w * fx, gy + m * (.03 + (i % 2) * .02), hs, '#0a0a0a', { dir: i === 1 ? -1 : 1, rifle: i === 2 ? 'slope' : 'low' }));
    ctx.fillStyle = '#060606';
    for (let i = 0; i < 36; i++) { const x = hash(i + 200) * w, hh = m * (.03 + hash(i + 230) * .06); ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + hh * .2, h - hh, x + hh * (.5 + Math.sin(t + i) * .08), h - hh * 1.3); ctx.quadraticCurveTo(x + hh * .5, h - hh * .6, x + hh * .5, h); ctx.fill(); }
  }

  // ---- 2. The forest ----
  function forest(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78, pan = k * w * 1.1;
    sky(ctx, w, h, [[0, '#b9b9b4'], [1, '#e2e2dc']]);
    // far bank, and the river as one bright band between the trunks
    ridge(ctx, w, h, h * .5, h * .06, 3, 2, '#9a9a95', pan / w * .1);
    ctx.fillStyle = '#eeeee8'; ctx.fillRect(0, h * .56, w, h * .07);
    ctx.fillStyle = 'rgba(120,120,116,.5)'; for (let i = 0; i < 30; i++) ctx.fillRect(((hash(i) * w * 2 - pan * .2 + Math.sin(t + i) * 6) % w + w) % w, h * (.565 + hash(i + 5) * .06), m * .05, 1.5);
    ctx.fillStyle = '#6f6f6b'; ctx.fillRect(0, h * .63, w, h);
    const trunks = (n, seed, par, col, wd, top) => { ctx.fillStyle = col; for (let i = 0; i < n; i++) { const x = ((hash(i + seed) * w * 2.2 - pan * par) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .15, ww = m * wd * (.6 + hash(i + seed + 3) * .8); ctx.fillRect(x, 0, ww, h * top); poly(ctx, [[x - ww * .5, h * top], [x + ww * 1.5, h * top], [x + ww, h * (top - .04)], [x, h * (top - .04)]]); ctx.fill(); } };
    trunks(26, 10, .35, '#8a8a85', .014, .66);
    trunks(16, 50, .6, '#4c4c49', .026, .72);
    // light falling between the trees
    ctx.fillStyle = 'rgba(255,255,250,.1)'; for (let i = 0; i < 6; i++) { const x = ((i * w * .3 - pan * .5) % (w * 1.6) + w * 1.6) % (w * 1.6) - w * .3; poly(ctx, [[x, 0], [x + m * .1, 0], [x - m * .18, h], [x - m * .4, h]]); ctx.fill(); }
    ctx.fillStyle = '#1d1d1c'; ctx.fillRect(0, gy, w, h - gy);
    const hs = m * .2;
    for (let i = 0; i < 4; i++) soldier(ctx, w * (.62 - i * .12) + Math.sin(k * 9 + i) * 4, gy + m * .02, hs, '#070707', { walk: k * 11 + i * .27, rifle: i % 2 ? 'slope' : 'low' });
    trunks(6, 90, 1.25, '#020202', .07, 1.02);
  }

  // ---- 3. The river at night ----
  function river(ctx, w, h, k, t) {
    const m = Math.min(w, h), by = h * .5, hx = w * .64;
    sky(ctx, w, h, [[0, '#0a0a0a'], [.7, '#2b2b2b'], [1, '#4a4a48']], 0, by);
    ctx.fillStyle = '#d8d8d2'; ctx.beginPath(); ctx.arc(w * .2, h * .16, m * .035, 0, TAU); ctx.fill(); glow(ctx, w * .2, h * .16, m * .3, [220, 220, 214], .25);
    flecks(ctx, w, h, { n: 70, seed: 4, color: '#cfcfcf', bottom: .4, alpha: .6, size: 1.2 });
    for (let i = 0; i < 30; i++) pine(ctx, hash(i + 11) * w, by + 2, m * (.14 + hash(i) * .12), '#000');
    ctx.fillStyle = '#000'; ctx.fillRect(0, by - m * .012, w, m * .02);
    // the house, its three lit windows, and what they lay on the water
    const s = m * .16;
    ctx.fillStyle = '#0b0b0b'; ctx.fillRect(hx - s, by - s * .7, s * 2, s * .7); poly(ctx, [[hx - s * 1.1, by - s * .7], [hx, by - s * 1.2], [hx + s * 1.1, by - s * .7]]); ctx.fill();
    [-.6, 0, .6].forEach((o, i) => { const fl = .85 + .15 * Math.sin(t * 7 + i * 2); ctx.fillStyle = g8(238, fl); ctx.fillRect(hx + o * s - s * .11, by - s * .5, s * .22, s * .26); glow(ctx, hx + o * s, by - s * .38, s * .5, [240, 240, 230], .28 * fl); });
    const g = ctx.createLinearGradient(0, by, 0, h); g.addColorStop(0, '#3a3a39'); g.addColorStop(.3, '#1c1c1c'); g.addColorStop(1, '#080808'); ctx.fillStyle = g; ctx.fillRect(0, by + m * .008, w, h);
    [-.6, 0, .6].forEach((o, i) => { for (let j = 0; j < 14; j++) { ctx.fillStyle = g8(230, .5 * (1 - j / 14)); ctx.fillRect(hx + o * s - s * .1 + Math.sin(t * 2 + j * 1.3 + i) * s * .06, by + m * .02 + j * m * .016, s * .2, m * .005); } });
    ctx.fillStyle = 'rgba(220,220,220,.2)'; for (let i = 0; i < 70; i++) ctx.fillRect(((hash(i + 300) * w + t * 14 * (.4 + hash(i))) % w), by + m * .03 + hash(i + 320) * (h - by), m * (.02 + hash(i + 340) * .06), 1.2);
    // two sentries leave the door and come down to the bank
    const come = smooth(seg(k, .3, .8));
    for (let i = 0; i < 2; i++) soldier(ctx, hx - s * (1.3 + i * .5) - come * s * (1 + i * .4), by + m * .012, m * .075, '#000', { dir: -1, walk: come < 1 ? come * 6 + i * .4 : null });
    // the raft and the man on it, carried left to right; he fires towards the house
    const rx = w * mix(.04, .7, k), ry = h * .78 + Math.sin(t * 1.3) * 3, rs = m * .15;
    ctx.fillStyle = 'rgba(230,230,224,.16)'; ctx.beginPath(); ctx.ellipse(rx, ry + rs * .1, rs * 1.7, rs * .13, 0, 0, TAU); ctx.fill();
    raftAt(ctx, rx, ry, rs, '#000');
    ctx.save(); ctx.translate(rx, ry - rs * .12); ctx.fillStyle = '#000'; ctx.fillRect(-rs * .7, -rs * .16, rs * 1.1, rs * .16); ctx.beginPath(); ctx.arc(rs * .5, -rs * .2, rs * .11, 0, TAU); ctx.fill(); ctx.fillRect(rs * .5, -rs * .2, rs * .8, rs * .03); ctx.restore();
    const shot = seg(k, .46, .47) * (1 - seg(k, .49, .52)) + seg(k, .62, .63) * (1 - seg(k, .65, .68));
    if (shot > 0) glow(ctx, rx + rs * 1.35, ry - rs * .3, rs * 1.6 * shot, [255, 255, 255], .9 * shot);
  }

  // ---- 4. The window ----
  function windowShot(ctx, w, h, k, t) {
    const m = Math.min(w, h), ww = m * .6, wh = m * .5, x0 = w / 2 - ww / 2, y0 = h * .46 - wh / 2;
    zoomTo(ctx, w, h, .5, .46, 1 + k * .16);
    ctx.fillStyle = '#242424'; ctx.fillRect(-w, -h, w * 3, h * 3);
    // boards of the wall
    ctx.fillStyle = '#161616'; for (let y = 0; y < h; y += m * .06) ctx.fillRect(0, y, w, 1.5);
    const g = ctx.createRadialGradient(w / 2, y0 + wh * .2, 0, w / 2, y0 + wh * .2, ww * .8); g.addColorStop(0, '#f0f0e8'); g.addColorStop(1, '#7c7c76'); ctx.fillStyle = g; ctx.fillRect(x0, y0, ww, wh);
    // the room: a hanging lamp, a table, a seated officer with a glass, his aide standing, a dog asleep
    const fy = y0 + wh, c = '#0c0c0c';
    ctx.fillStyle = c; ctx.fillRect(w / 2 - 1, y0, 2, wh * .16); poly(ctx, [[w / 2 - ww * .06, y0 + wh * .2], [w / 2 + ww * .06, y0 + wh * .2], [w / 2 + ww * .03, y0 + wh * .14], [w / 2 - ww * .03, y0 + wh * .14]]); ctx.fill();
    ctx.fillRect(w / 2 - ww * .2, fy - wh * .3, ww * .4, wh * .03); ctx.fillRect(w / 2 - ww * .18, fy - wh * .28, ww * .02, wh * .28); ctx.fillRect(w / 2 + ww * .16, fy - wh * .28, ww * .02, wh * .28);
    ctx.fillRect(w / 2 - ww * .02, fy - wh * .42, ww * .025, wh * .12); ctx.fillRect(w / 2 + ww * .06, fy - wh * .36, ww * .02, wh * .06);
    human(ctx, w / 2 - ww * .27, fy + wh * .12, wh * .62, { color: c, hat: 'kepi' });
    human(ctx, w / 2 + ww * .32, fy + wh * .02, wh * .74, { color: c, hat: 'kepi', dir: -1 });
    ctx.beginPath(); ctx.ellipse(w / 2 + ww * .12, fy - wh * .03, ww * .08, wh * .04, 0, 0, TAU); ctx.fill();
    // the frame and its cross
    ctx.strokeStyle = '#000'; ctx.lineWidth = m * .022; ctx.strokeRect(x0, y0, ww, wh); ctx.lineWidth = m * .01;
    ctx.beginPath(); ctx.moveTo(w / 2, y0); ctx.lineTo(w / 2, fy); ctx.moveTo(x0, y0 + wh * .5); ctx.lineTo(x0 + ww, y0 + wh * .5); ctx.stroke();
    const flash = seg(k, .7, .71) * (1 - seg(k, .72, .8));
    if (flash > 0) { ctx.fillStyle = g8(255, flash * .9); ctx.fillRect(x0, y0, ww, wh); }
    // two of the four, close to us, rifles on the window
    ctx.setTransform(ctx.getTransform().a / (1 + k * .16), 0, 0, ctx.getTransform().d / (1 + k * .16), 0, 0);
    soldier(ctx, w * .1, h * 1.12, h * .62, '#000', { rifle: 'aim' });
    soldier(ctx, w * .9, h * 1.16, h * .66, '#000', { rifle: 'aim', dir: -1 });
  }

  // ---- 5. The fog ----
  function fogShot(ctx, w, h, k, t) {
    const m = Math.min(w, h), by = h * .56;
    sky(ctx, w, h, [[0, '#c4c4bf'], [.6, '#e4e4de'], [1, '#bdbdb8']]);
    ctx.globalAlpha = .35; for (let i = 0; i < 16; i++) pine(ctx, hash(i + 5) * w, by, m * (.2 + hash(i) * .16), '#8f8f8a'); ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(120,120,116,.35)'; for (let i = 0; i < 60; i++) ctx.fillRect(((hash(i + 400) * w + t * 9 * (.4 + hash(i))) % w), by + hash(i + 420) * (h - by), m * (.03 + hash(i + 440) * .08), 1.2);
    // the raft comes out of the white: one man lying on it, one sitting up
    const rx = w * mix(.06, .44, smooth(k)), ry = h * .72 + Math.sin(t * 1.1) * 3, rs = m * .2, a = c01(.25 + k * 1.6);
    ctx.globalAlpha = a; raftAt(ctx, rx, ry, rs, '#161616');
    ctx.fillStyle = '#161616'; ctx.fillRect(rx - rs * .9, ry - rs * .27, rs * 1.1, rs * .15); ctx.beginPath(); ctx.arc(rx + rs * .28, ry - rs * .22, rs * .1, 0, TAU); ctx.fill();
    human(ctx, rx + rs * .75, ry - rs * .1, rs * .9, { color: '#161616', hat: 'helmet' }); ctx.globalAlpha = 1;
    for (let i = 0; i < 7; i++) { const s = m * (.5 + hash(i + 7) * .5), x = ((hash(i + 3) + t * .006 * (.5 + hash(i))) % 1.2 - .1) * w; ctx.globalAlpha = .75; ctx.drawImage(MIST, x - s, by - s * .3 + hash(i + 9) * h * .3, s * 2, s * .7); }
    ctx.globalAlpha = 1;
    // the bank, and the two who waited
    ctx.fillStyle = '#0d0d0d'; ctx.beginPath(); ctx.moveTo(w, h * .7); ctx.quadraticCurveTo(w * .72, h * .74, w * .56, h); ctx.lineTo(w, h); ctx.fill();
    soldier(ctx, w * .82, h * .8, m * .2, '#050505', { dir: -1 }); soldier(ctx, w * .9, h * .84, m * .22, '#050505', { dir: -1, rifle: 'slope' });
  }

  SCENES.raft = {
    len: 760,
    rest: .3,
    init(el, st) {
      st.k = kit(el, {
        label: 'Black and white. A crashed aircraft in a pine forest with four soldiers; the four walking between the trees; a raft drifting past a lit house at night; an officer seen through a window with two rifles aimed at him; the raft coming out of fog at dawn.',
        kicker: 'Six miles behind the lines',
        beats: [
          [.02, .17, 'A war that is never named. Four soldiers come down in a forest, six miles behind the enemy’s lines.'],
          [.2, .39, 'They decide to build a raft and float down the river to their own side.'],
          [.42, .61, 'At night one of them takes the raft past a house the enemy holds, firing, to draw the guards down to the water.'],
          [.64, .79, 'The other two go to the window. Inside sits an enemy general.'],
          [.82, 1.01, 'At dawn the raft comes out of the fog.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .19, wreck], [.19, .41, forest], [.41, .63, river], [.63, .81, windowShot], [.81, 1, fogShot]]);
      vig(ctx, w, h, .55);
      if (cross(st, 'shot', p, .756)) Sound.thump(90, .5);
      st.k.beat(p);
    },
  };

  // Wind in the pines, and the river under it.
  Sound.beds.raft = function () {
    return this.bed(2.2, (k) => {
      const [, f] = k.noise('bandpass', 520, .5, .1); k.lfo(f.frequency, .09, 220);
      k.noise('lowpass', 180, .4, .12);
    });
  };
}

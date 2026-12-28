// Paths of Glory (1957). Black and white. Five shots, cut with dips to black:
//   1 The trench    one vanishing point: the camera backs away down the trench in front of the colonel, men along
//                   both walls, shells bursting above the rim
//   2 The attack    no man's land, side on: craters, wire, stumps; the line goes forward left to right and thins out
//   3 The trial     the great room of a château: a chequered marble floor, tall windows, three accused, five judges
//   4 The posts     the next morning: three posts on the axis, the firing party with its back to us, the regiment drawn up
//   5 The tavern    a girl made to sing to a room of soldiers; they stop jeering
// Shots 1, 3 and 4 are built in metres with persp() and floor7(); the eye is about 1.6 m up.
{
  const g8 = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  const EARTH = sprite([[0, 'rgba(20,20,20,.9)'], [.5, 'rgba(30,30,30,.45)'], [1, 'rgba(40,40,40,0)']]);
  const SMOKE = sprite([[0, 'rgba(235,235,230,.7)'], [.5, 'rgba(235,235,230,.25)'], [1, 'rgba(235,235,230,0)']]);
  let BOARDS, CHECK;
  function build() {
    BOARDS = document.createElement('canvas'); BOARDS.width = 128; BOARDS.height = 96;
    let g = BOARDS.getContext('2d');
    for (let j = 0; j < 4; j++) { g.fillStyle = g8(74 + (j % 2) * 14 + hash(j) * 10 | 0); g.fillRect(0, j * 24, 128, 24); g.fillStyle = '#1c1c1b'; g.fillRect(0, j * 24, 128, 3); }
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 10, 96); g.fillRect(118, 0, 10, 96);
    CHECK = document.createElement('canvas'); CHECK.width = 512; CHECK.height = 128;
    g = CHECK.getContext('2d');
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#ecece6' : '#1a1a1a'; g.fillRect(i * 64, j * 64, 64, 64); }
  }
  const poilu = (ctx, x, y, s, col, o = {}) => human(ctx, x, y, s, { color: col, hat: 'helmet', coat: .7, ...o });
  // A shell landing: a fountain of earth that rises, hangs and falls. u is its age 0…1.
  function burst(ctx, x, y, s, u) {
    if (u <= 0 || u >= 1) return;
    if (u < .12) glow(ctx, x, y, s * 1.2, [255, 255, 255], .9 * (1 - u / .12));
    const up = Math.sin(Math.min(1, u * 1.7) * Math.PI * .5), a = 1 - u * u;
    ctx.globalAlpha = a;
    for (let i = 0; i < 7; i++) { const d = s * (.35 + hash(i) * .5) * (.4 + up), ox = (hash(i + 3) - .5) * s * 1.3 * up; ctx.drawImage(EARTH, x + ox - d, y - up * s * (.8 + hash(i + 5) * 1.3) - d + u * u * s * .9, d * 2, d * 2); }
    ctx.globalAlpha = 1;
  }

  // ---- 1. The trench ----
  function trenchShot(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, hz = h * .47, f = Math.max(w, h * .9) * .6, P = persp(cx, hz, f);
    const W = 2, TOP = -1.55, FL = 1.6, BAY = 2.6, far = 46, cam = k * 30, base = cam % BAY, LEAN = (z) => mix(1.5, 1.12, c01(z / 20));
    sky(ctx, w, h, [[0, '#7c7c78'], [.5, '#bdbdb8'], [1, '#d6d6d0']]);
    for (let i = 0; i < 5; i++) { const s = m * (.3 + hash(i) * .3); ctx.globalAlpha = .5; ctx.drawImage(SMOKE, ((hash(i + 4) + t * .01) % 1.2 - .1) * w - s, h * .02 + hash(i + 8) * h * .2, s * 2, s); } ctx.globalAlpha = 1;
    // shells over the rim, on both sides
    for (let j = 0; j < 5; j++) burst(ctx, w * (j % 2 ? .78 - hash(j) * .2 : .22 + hash(j) * .2), hz - m * .2, m * .16, seg(k, .06 + j * .19, .2 + j * .19));
    floor7(ctx, BOARDS, { cx, hz, f, camH: FL, wid: W, rep: 1.6, off: -cam, y0: hz + 1, y1: h, far });
    for (let side = -1; side <= 1; side += 2) {
      const x = side * W / 2, a = P(x * LEAN(.45), TOP, .45), b = P(x * LEAN(far), TOP, far), c = P(x, FL, far), d = P(x, FL, .45);
      const g = ctx.createLinearGradient(a[0], 0, cx, 0); g.addColorStop(0, '#050505'); g.addColorStop(.75, '#161615'); g.addColorStop(.94, '#363634'); g.addColorStop(1, '#5c5c58');
      ctx.fillStyle = g; poly(ctx, [[side < 0 ? 0 : w, a[1] - m * .1], a, b, c, d, [side < 0 ? 0 : w, h]]); ctx.fill();
    }
    // bays, far to near: a timber prop, sandbags on the rim, a man standing with his back to the wall
    for (let i = 17; i >= 0; i--) {
      const z = base + i * BAY; if (z < 1.5) continue;
      const tone = mix(10, 120, c01(z / far) ** .7) | 0;
      for (let side = -1; side <= 1; side += 2) {
        const lean = LEAN(z), x = side * W / 2, p0 = P(x * lean, TOP, z), p1 = P(x, FL, z), p2 = P(x, FL, z + .22), p3 = P(x * lean, TOP, z + .22);
        ctx.fillStyle = g8(tone * .7 | 0); poly(ctx, [p0, p1, p2, p3]); ctx.fill();
        for (let q = 0; q < 4; q++) { const zz = z + q * BAY / 4, s0 = P(x * LEAN(zz), TOP, zz), r = (f / zz) * .42; ctx.fillStyle = g8(tone * .8 + 8 + (q % 2) * 10 | 0); ctx.beginPath(); ctx.ellipse(s0[0] + side * r * .3, s0[1], r, r * .42, 0, 0, TAU); ctx.fill(); }
        const zs = z + BAY * .5, [sx, sy] = P(side * (W / 2 - .3), FL, zs);
        poilu(ctx, sx, sy, 1.74 * f / zs, g8(tone * .5 | 0), { dir: -side, rifle: (i + (side > 0 ? 1 : 0)) % 2 ? 'slope' : '' });
      }
    }
    // the colonel: always the same distance in front of the camera
    const [dx, dy] = P(0, FL, 4.4);
    human(ctx, dx, dy, 1.84 * f / 4.4, { color: '#050505', hat: 'kepi', coat: .9, walk: k * 26 });
  }

  // ---- 2. The attack ----
  function attack(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .66, pan = k * w * 1.3;
    sky(ctx, w, h, [[0, '#6a6a66'], [.7, '#b4b4ae'], [1, '#c9c9c3']], 0, gy);
    // the strongpoint they are sent against: a low hill at the end of the plain
    ctx.fillStyle = '#8b8b86'; ctx.beginPath(); ctx.moveTo(w * .55 - pan * .05, gy); ctx.quadraticCurveTo(w * .86 - pan * .05, gy - h * .16, w * 1.2 - pan * .05, gy); ctx.fill();
    fog(ctx, w, gy - m * .02, m * .09, [205, 205, 198], .8);
    ctx.fillStyle = '#3b3b39'; ctx.fillRect(0, gy, w, h - gy);
    for (let i = 0; i < 26; i++) { const x = ((hash(i) * w * 2.4 - pan) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * .2, y = gy + m * (.03 + hash(i + 7) * .3), r = m * (.03 + hash(i + 3) * .08); ctx.fillStyle = '#232322'; ctx.beginPath(); ctx.ellipse(x, y, r, r * .28, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(190,190,184,.3)'; ctx.beginPath(); ctx.ellipse(x, y + r * .05, r * .6, r * .1, 0, 0, TAU); ctx.fill(); }
    // stumps, and the wire on its posts
    for (let i = 0; i < 12; i++) { const x = ((hash(i + 40) * w * 2.2 - pan * .8) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .15, hh = m * (.08 + hash(i + 44) * .12); ctx.fillStyle = '#161616'; poly(ctx, [[x - m * .008, gy + m * .02], [x - m * .004, gy + m * .02 - hh], [x + m * .003, gy + m * .02 - hh * .8], [x + m * .009, gy + m * .02]]); ctx.fill(); }
    ctx.strokeStyle = '#0c0c0c'; ctx.lineWidth = 1.3; ctx.beginPath();
    for (let i = 0; i < 16; i++) { const x = ((i * w * .11 - pan * 1.15) % (w * 1.5) + w * 1.5) % (w * 1.5) - w * .25, y = h * .86, s = m * .07; ctx.moveTo(x, y); ctx.lineTo(x + s * .2, y - s); ctx.moveTo(x + s * .5, y); ctx.lineTo(x + s * .3, y - s); ctx.moveTo(x - s * .4, y - s * .5); ctx.quadraticCurveTo(x + s * .5, y - s * (.2 + hash(i) * .5), x + w * .11, y - s * .5); ctx.moveTo(x - s * .4, y - s * .85); ctx.quadraticCurveTo(x + s * .5, y - s * 1.1, x + w * .11, y - s * .85); }
    ctx.stroke();
    for (let j = 0; j < 7; j++) burst(ctx, w * (.1 + hash(j + 11) * .8), gy + m * (.04 + hash(j + 14) * .16), m * .15, seg(k, j * .135, j * .135 + .2) + 0);
    // the line: every man has the point where he goes down; the officer in front with a whistle and a pistol
    const hs = m * .15;
    for (let i = 0; i < 15; i++) {
      const end = .18 + hash(i + 70) * 1.1, u = Math.min(k, end), x = w * (.06 + hash(i + 60) * .5 + u * .34) , y = gy + m * (.06 + hash(i + 64) * .2), dn = smooth(seg(k, end, end + .05));
      ctx.save(); ctx.translate(x, y); ctx.rotate(dn * 1.5); poilu(ctx, 0, 0, hs * (.8 + hash(i + 64) * .5), '#060606', { walk: dn ? null : k * 14 + i * .37, rifle: 'low' }); ctx.restore();
    }
    human(ctx, w * (.5 + k * .3), gy + m * .2, hs * 1.3, { color: '#000', hat: 'kepi', coat: .9, walk: k * 14 });
  }

  // ---- 3. The trial ----
  function trial(ctx, w, h, k, t) {
    const cx = w / 2, hz = h * .5, f = Math.max(w, h * .9) * .66, P = persp(cx, hz, f), EYE = 1.5, W = 20, H = 9.5, far = 30 - k * 6;
    ctx.fillStyle = '#b9b9b3'; ctx.fillRect(0, 0, w, h);
    const [x0, y0] = P(-W / 2, -(H - EYE), far), [x1, y1] = P(W / 2, EYE, far);
    // the side walls, each with tall windows; the end wall with three more and a great dark picture between them
    for (let side = -1; side <= 1; side += 2) {
      const a = P(side * W / 2, -(H - EYE), .5), d = P(side * W / 2, EYE, .5);
      ctx.fillStyle = side < 0 ? '#8f8f8a' : '#a5a5a0'; poly(ctx, [a, [side < 0 ? x0 : x1, y0], [side < 0 ? x0 : x1, y1], d]); ctx.fill();
      for (let i = 0; i < 5; i++) { const z0 = far - 4 - i * 6, z1 = z0 - 2.6; if (z1 < .8) continue; ctx.fillStyle = side < 0 ? '#f6f6f0' : '#e4e4de'; poly(ctx, [P(side * W / 2, -(H - EYE) + 1.4, z0), P(side * W / 2, -(H - EYE) + 1.4, z1), P(side * W / 2, EYE - .9, z1), P(side * W / 2, EYE - .9, z0)]); ctx.fill(); }
    }
    ctx.fillStyle = '#c9c9c3'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    const ew = x1 - x0, eh = y1 - y0;
    [-.34, .34].forEach((o) => { ctx.fillStyle = '#f8f8f2'; ctx.fillRect(cx + o * ew - ew * .06, y0 + eh * .14, ew * .12, eh * .7); });
    ctx.fillStyle = '#3a3a38'; ctx.fillRect(cx - ew * .17, y0 + eh * .12, ew * .34, eh * .52); ctx.strokeStyle = '#8d8d86'; ctx.lineWidth = Math.max(1, ew * .008); ctx.strokeRect(cx - ew * .17, y0 + eh * .12, ew * .34, eh * .52);
    floor7(ctx, CHECK, { cx, hz, f, camH: EYE, wid: W, rep: W / 4, off: 30 - far, y0: Math.max(hz + 1, y1), y1: h, far });
    // light from the left-hand windows, laid across the squares
    ctx.fillStyle = 'rgba(255,255,250,.16)'; for (let i = 0; i < 5; i++) { const z0 = far - 4 - i * 6, z1 = z0 - 2.6; if (z1 < .8) continue; poly(ctx, [P(-W / 2, EYE, z0), P(-W / 2, EYE, z1), P(-W / 2 + 7, EYE, z1 - 1.5), P(-W / 2 + 7, EYE, z0 - 1.5)]); ctx.fill(); }
    const man = (x, z, o = {}, hgt = 1.75) => { const [sx, sy] = P(x, EYE, z); human(ctx, sx, sy, hgt * f / z, { color: '#080808', ...o }); };
    // five judges behind a long table under the picture
    const tz = far - 2.6, [tx0, ty0] = P(-4.4, EYE - .78, tz), [tx1, ty1] = P(4.4, EYE, tz);
    for (let i = -2; i <= 2; i++) man(i * 1.7, tz + .7, { hat: 'kepi' });
    ctx.fillStyle = '#141414'; ctx.fillRect(tx0, ty0, tx1 - tx0, ty1 - ty0);
    // the three accused on chairs, a guard with a fixed bayonet behind each; the defence standing to one side
    const az = far - 17;
    if (az > 2) { for (let i = -1; i <= 1; i++) { man(i * 2.4, az + 1.1, { hat: 'helmet', rifle: 'slope' }); man(i * 2.4, az, {}, 1.32); const [c0, c1] = P(i * 2.4 - .3, EYE - .5, az), s = f / az; ctx.fillStyle = '#080808'; ctx.fillRect(c0, c1, .6 * s, .08 * s); ctx.fillRect(c0, c1, .06 * s, .5 * s); ctx.fillRect(c0 + .54 * s, c1, .06 * s, .5 * s); } man(6.2 - k * 2, az - .5, { hat: '', coat: .8, dir: -1, walk: k * 5 }, 1.86); }
    for (let side = -1; side <= 1; side += 2) man(side * 7.4, 4.2 - k, { hat: 'helmet', rifle: 'slope', coat: .7 });
  }

  // ---- 4. The posts ----
  function posts(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, hz = h * .5, f = Math.max(w, h * .9) * .7, P = persp(cx, hz, f), EYE = 3.1, pz = 30 - k * 4;
    sky(ctx, w, h, [[0, '#8e8e8a'], [1, '#dadad4']], 0, hz);
    // the château across the end of the garden, the same on both sides of the axis
    const [fx0, fy0] = P(-34, EYE - 15, 70), [fx1, fy1] = P(34, EYE, 70), fw = fx1 - fx0, fh = fy1 - fy0;
    ctx.fillStyle = '#a7a7a2'; ctx.fillRect(fx0, fy0, fw, fh); ctx.fillRect(cx - fw * .12, fy0 - fh * .2, fw * .24, fh * .2); poly(ctx, [[cx - fw * .14, fy0 - fh * .2], [cx, fy0 - fh * .42], [cx + fw * .14, fy0 - fh * .2]]); ctx.fill();
    ctx.fillStyle = '#4f4f4c'; for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) ctx.fillRect(fx0 + fw * (.03 + i * .057), fy0 + fh * (.12 + r * .3), fw * .022, fh * .2);
    for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 7; i++) { const z = 62 - i * 8, [tx, ty] = P(side * 20, EYE, z), s = 9 * f / z; ctx.fillStyle = g8(70 - i * 6); ctx.beginPath(); ctx.ellipse(tx, ty - s * .6, s * .28, s * .5, 0, 0, TAU); ctx.fill(); ctx.fillRect(tx - s * .02, ty - s * .2, s * .04, s * .2); }
    const g = ctx.createLinearGradient(0, hz, 0, h); g.addColorStop(0, '#b9b9b3'); g.addColorStop(1, '#75756f'); ctx.fillStyle = g; ctx.fillRect(0, hz, w, h - hz);
    ctx.fillStyle = 'rgba(255,255,250,.2)'; poly(ctx, [P(-3, EYE, 70), P(3, EYE, 70), P(3, EYE, 1), P(-3, EYE, 1)]); ctx.fill();
    // the regiment along both sides of the gravel, three deep
    for (let i = 26; i >= 0; i--) for (let r = 0; r < 3; r++) for (let side = -1; side <= 1; side += 2) { const z = 8 + i * 1.5; const [sx, sy] = P(side * (9 + r * 1.2), EYE, z); poilu(ctx, sx, sy, 1.75 * f / z, g8(18 + i * 3 + r * 8), { rifle: 'slope' }); }
    // three posts, three men, a sandbag wall behind them
    const [wx0, wy0] = P(-5, EYE - 2.6, pz + 1.5), [wx1, wy1] = P(5, EYE, pz + 1.5); ctx.fillStyle = '#5c5c58'; ctx.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
    for (let i = -1; i <= 1; i++) { const [px, py] = P(i * 2.6, EYE, pz), s = f / pz; ctx.fillStyle = '#0e0e0e'; ctx.fillRect(px - .09 * s, py - 2.3 * s, .18 * s, 2.3 * s); human(ctx, px, py, 1.72 * s, { color: '#161616' }); }
    // the firing party, backs to us, and the officer with his sword up
    const aim = smooth(seg(k, .25, .5)), zq = 11;
    for (let r = 1; r >= 0; r--) for (let i = -3; i <= 3; i++) { if (r && i === 0) continue; const z = zq + r * 1.3, [sx, sy] = P(i * 1.25 + (r ? .6 : 0), EYE, z), s = 1.75 * f / z; poilu(ctx, sx, sy, s, '#030303'); ctx.strokeStyle = '#030303'; ctx.lineWidth = Math.max(1, s * .035); ctx.beginPath(); ctx.moveTo(sx + s * .08, sy - s * mix(.5, .8, aim)); ctx.lineTo(sx + s * .08 + (cx - sx) * .06 * aim, sy - s * mix(1.15, .92, aim)); ctx.stroke(); }
    const [ox, oy] = P(6.2, EYE, zq - .5), os = 1.8 * f / (zq - .5);
    human(ctx, ox, oy, os, { color: '#030303', hat: 'kepi', coat: .8 }); ctx.strokeStyle = '#030303'; ctx.lineWidth = Math.max(1, os * .03); ctx.beginPath(); ctx.moveTo(ox - os * .08, oy - os * .78); ctx.lineTo(ox - os * .2, oy - os * mix(.5, 1.3, aim)); ctx.stroke();
    const fire = seg(k, .86, .9);
    if (fire > 0) for (let i = -3; i <= 3; i++) { const [sx, sy] = P(i * 1.25, EYE - 1.5, zq + 1.5), s = m * .2 * fire; ctx.globalAlpha = .85; ctx.drawImage(SMOKE, sx - s, sy - s, s * 2, s * 2); ctx.globalAlpha = 1; }
  }

  // ---- 5. The tavern ----
  function tavern(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .7;
    ctx.fillStyle = '#0b0b0b'; ctx.fillRect(0, 0, w, h);
    glow(ctx, w / 2, h * .42, m * .7, [240, 240, 230], .32);
    ctx.fillStyle = '#1a1a19'; ctx.fillRect(0, fy, w, h); ctx.fillStyle = '#2c2c2a'; ctx.fillRect(w / 2 - m * .34, fy - m * .04, m * .68, m * .04);
    // beams, a lamp, an upright piano, and the girl in the middle of the light
    ctx.fillStyle = '#050505'; for (let i = 0; i < 4; i++) ctx.fillRect(0, h * (.04 + i * .05), w, h * .014);
    ctx.fillRect(w / 2 + m * .2, fy - m * .3, m * .2, m * .26); ctx.fillStyle = '#d8d8d2'; ctx.fillRect(w / 2 + m * .2, fy - m * .18, m * .2, m * .012);
    human(ctx, w / 2, fy - m * .04, m * .3, { color: '#f0f0ea', coat: 1 });
    ctx.fillStyle = '#f0f0ea'; ctx.beginPath(); ctx.ellipse(w / 2, fy - m * .04 - m * .3 * .9, m * .03, m * .034, 0, Math.PI, TAU); ctx.fill();
    // the soldiers, rows of heads and shoulders; they sway more slowly as the scroll goes on, and stop
    const calm = smooth(k);
    for (let r = 0; r < 3; r++) { const s = m * (.2 + r * .12), y = fy + m * (.1 + r * .15), n = Math.ceil(w / (s * .46)) + 1; for (let i = 0; i < n; i++) { const x = (i + (r % 2) * .5) * s * .46 + Math.sin(t * mix(3, .7, calm) + i * 1.7 + r) * s * mix(.06, .015, calm); ctx.fillStyle = g8(4 + (2 - r) * 9); ctx.beginPath(); ctx.arc(x, y - s * .5, s * .1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y - s * .16, s * .2, s * .26, 0, Math.PI, TAU); ctx.fill(); if ((i + r) % 4 === 0 && calm < .5) { ctx.fillRect(x + s * .2, y - s * (.6 + Math.abs(Math.sin(t * 3 + i)) * .1), s * .08, s * .12); } } }
  }

  SCENES.trench = {
    len: 980,
    rest: .1,
    init(el, st) {
      build();
      st.k = kit(el, {
        label: 'Black and white. An officer walking down a trench between two lines of soldiers while shells burst overhead; an attack across no man’s land; a court martial on a chequered marble floor; three execution posts in the garden of a château; a girl singing to a room of soldiers.',
        kicker: 'France, 1916',
        beats: [
          [.02, .2, 'Before the attack the colonel walks the length of the trench. The camera backs away in front of him.'],
          [.24, .42, 'The objective is a hill the army calls the Anthill. Almost no one gets as far as the enemy’s wire.'],
          [.46, .64, 'To explain the failure, a general has three men picked to be tried for cowardice. The trial is held in a château.'],
          [.68, .84, 'They are shot the next morning, in front of the regiment.'],
          [.88, 1.01, 'In a tavern a captured German girl is made to sing to the troops. The jeering stops. The men hum with her.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .22, trenchShot], [.22, .44, attack], [.44, .66, trial], [.66, .86, posts], [.86, 1, tavern]]);
      vig(ctx, w, h, .55);
      [.03, .072, .114, .156, .198, .25, .31, .37].forEach((at, i) => { if (cross(st, `s${i}`, p, at)) Sound.thump(48 + (i % 3) * 8, .55); });
      if (cross(st, 'drum', p, .7) && Sound.live()) for (let i = 0; i < 28; i++) Sound.burst(Sound.master, 'bandpass', 1900, 1.2, .05, .12, Sound.ctx.currentTime + i * .055);
      st.k.beat(p);
    },
  };

  // Wind over open ground, guns a long way off, and a side drum that never quite stops.
  Sound.beds.trench = function () {
    return this.bed(2.6, (k) => {
      const [, f] = k.noise('bandpass', 420, .5, .09); k.lfo(f.frequency, .08, 160);
      k.every(2300, () => { this.blip(k.out, 60, 30, .7, .3); });
      let i = 0;
      k.every(260, () => { if ([0, 3, 4, 6].includes(i++ % 8)) this.burst(k.out, 'bandpass', 1700, 1, .05, .05); });
    });
  };
}

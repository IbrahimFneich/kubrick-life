// Full Metal Jacket (1987). Colour. A film in two halves; five shots, cut with dips to black:
//   1 The squad bay  one vanishing point: two rows of recruits at attention at the foot of their bunks, the drill
//                    instructor walking down the middle towards us, the camera backing away in front of him
//   2 The run        dawn: the platoon running in step behind its flag
//   3 The city       Vietnam: a ruined city of grey concrete, fires in the windows, palm trees; a squad crossing it
//   4 The square     the squad pinned behind rubble by one rifle in one window
//   5 The fire       night, everything burning, the company walking through it in silhouette
// Shot 1 is built in metres, like the trench in Paths of Glory: it is the same camera move, thirty years on.
{
  const FIRE = sprite([[0, 'rgba(255,236,170,.95)'], [.35, 'rgba(255,140,40,.55)'], [1, 'rgba(200,40,0,0)']]);
  const SMOKE = sprite([[0, 'rgba(20,18,16,.7)'], [.5, 'rgba(30,26,22,.3)'], [1, 'rgba(40,34,28,0)']]);
  let LINO;
  function build() {
    LINO = document.createElement('canvas'); LINO.width = 256; LINO.height = 64;
    const g = LINO.getContext('2d'); g.fillStyle = '#3d4a38'; g.fillRect(0, 0, 256, 64);
    g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(96, 0, 64, 64); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, 0, 256, 2);
  }
  const marine = (ctx, x, y, s, col, o = {}) => human(ctx, x, y, s, { color: col, hat: 'helmet', rifle: 'low', ...o });
  const flames = (ctx, x, y, s, t, n = 5) => { for (let j = 0; j < n; j++) { const a = (t * 1.3 + j / n + hash(x + j)) % 1, d = s * (.5 + a * .9); ctx.globalAlpha = (1 - a) * .9; ctx.drawImage(FIRE, x - d + (hash(j + x) - .5) * s, y - d - a * s * 1.6, d * 2, d * 2); } ctx.globalAlpha = 1; };
  const palm = (ctx, x, y, s, col, t) => { ctx.strokeStyle = col; ctx.lineWidth = s * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + s * .12, y - s * .5, x + s * .04, y - s); ctx.stroke(); ctx.lineWidth = s * .03; ctx.beginPath(); for (let i = 0; i < 7; i++) { const a = -Math.PI * (.05 + i * .15) + Math.sin(t * .8 + i) * .04; ctx.moveTo(x + s * .04, y - s); ctx.quadraticCurveTo(x + s * .04 + Math.cos(a) * s * .3, y - s + Math.sin(a) * s * .3 - s * .08, x + s * .04 + Math.cos(a) * s * .5, y - s + Math.sin(a) * s * .3 + s * .12); } ctx.stroke(); };
  // A ruin: a concrete block with a broken top, black openings, and fire in some of them.
  function ruin(ctx, x, y, bw, bh, seed, col, t, burn = true) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - bh * (.7 + hash(seed) * .3)); for (let i = 1; i <= 8; i++) ctx.lineTo(x + bw * i / 8, y - bh * (.55 + hash(seed + i) * .45)); ctx.lineTo(x + bw, y); ctx.fill();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { if (hash(seed + r * 7 + c * 3) < .25) continue; const wx = x + bw * (.1 + c * .22), wy = y - bh * (.2 + r * .2); ctx.fillStyle = '#0c0c0b'; ctx.fillRect(wx, wy - bh * .1, bw * .12, bh * .12); if (burn && hash(seed + r * 5 + c) > .72) flames(ctx, wx + bw * .06, wy - bh * .02, bw * .09, t, 3); }
  }

  // ---- 1. The squad bay ----
  function bay(ctx, w, h, k, t) {
    const cx = w / 2, hz = h * .46, f = Math.max(w, h * .9) * .62, P = persp(cx, hz, f), EYE = 1.6, W = 9, H = 3.8, BAY = 2.5, far = 44, cam = k * 24, base = cam % BAY;
    ctx.fillStyle = '#e6eadf'; ctx.fillRect(0, 0, w, h);
    const [x0, y0] = P(-W / 2, -(H - EYE), far), [x1, y1] = P(W / 2, EYE, far);
    for (let side = -1; side <= 1; side += 2) { const X = side * W / 2, ex = side < 0 ? x0 : x1; ctx.fillStyle = side < 0 ? '#b9c4ac' : '#c5cfb8'; poly(ctx, [P(X, -(H - EYE), .3), [ex, y0], [ex, y1], P(X, EYE, .3)]); ctx.fill(); }
    ctx.fillStyle = '#d6ddcc'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.fillStyle = '#5a6a52'; ctx.fillRect(cx - (x1 - x0) * .12, y1 - (y1 - y0) * .56, (x1 - x0) * .24, (y1 - y0) * .56);
    floor7(ctx, LINO, { cx, hz, f, camH: EYE, wid: W, rep: 2, off: -cam, y0: Math.max(hz + 1, y1), y1: h, far });
    // strip lights down the ceiling
    for (let i = 0; i < 14; i++) { const z = base + i * BAY + 1; ctx.fillStyle = '#fff'; poly(ctx, [P(-.9, -(H - EYE), z), P(.9, -(H - EYE), z), P(.9, -(H - EYE), z + .3), P(-.9, -(H - EYE), z + .3)]); ctx.fill(); }
    // bays, far to near: a window, a two-tier bunk end-on, and a recruit at the foot of it, each side
    for (let i = 16; i >= 0; i--) {
      const z = base + i * BAY; if (z < 1.4) continue;
      for (let side = -1; side <= 1; side += 2) {
        const X = side * W / 2; ctx.fillStyle = '#f6f8f0'; poly(ctx, [P(X, -(H - EYE) + .7, z + .5), P(X, -(H - EYE) + .7, z + 1.9), P(X, EYE - 1.3, z + 1.9), P(X, EYE - 1.3, z + .5)]); ctx.fill();
        const [bx0, by0] = P(side * 2.6, EYE - 1.9, z + .8), [bx1, by1] = P(side * 4.3, EYE, z + .8), s = f / (z + .8);
        ctx.strokeStyle = '#2c3328'; ctx.lineWidth = Math.max(1, .05 * s); ctx.strokeRect(Math.min(bx0, bx1), by0, Math.abs(bx1 - bx0), by1 - by0); ctx.fillStyle = '#5c6b4e'; ctx.fillRect(Math.min(bx0, bx1), by0 + .5 * s, Math.abs(bx1 - bx0), .22 * s); ctx.fillRect(Math.min(bx0, bx1), by0 + 1.35 * s, Math.abs(bx1 - bx0), .22 * s);
        const [sx, sy] = P(side * 2.1, EYE, z), hs = 1.78 * f / z;
        human(ctx, sx, sy, hs, { color: '#4a5a3c' }); ctx.fillStyle = '#f2f2ea'; poly(ctx, [[sx - hs * .1, sy - hs * .82], [sx + hs * .1, sy - hs * .82], [sx + hs * .085, sy - hs * .47], [sx - hs * .085, sy - hs * .47]]); ctx.fill(); ctx.fillStyle = '#d9b99a'; ctx.beginPath(); ctx.arc(sx, sy - hs * .92, hs * .075, 0, TAU); ctx.fill();
      }
    }
    // the instructor: always the same distance in front of the camera
    const [dx, dy] = P(Math.sin(k * 9) * .5, EYE, 4.6), ds = 1.86 * f / 4.6;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(dx, dy, ds * .22, ds * .03, 0, 0, TAU); ctx.fill();
    human(ctx, dx, dy, ds, { color: '#3a4a2e', hat: 'campaign', walk: k * 22 }); ctx.fillStyle = '#c9a44a'; ctx.fillRect(dx - ds * .085, dy - ds * .5, ds * .17, ds * .025);
  }

  // ---- 2. The run ----
  function run(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .74;
    sky(ctx, w, h, [[0, '#26304a'], [.55, '#b0604a'], [.85, '#f0a85a'], [1, '#f8dc9a']], 0, gy);
    ctx.fillStyle = '#fff2c8'; ctx.beginPath(); ctx.arc(w * .7, gy + m * .01, m * .06, Math.PI, 0); ctx.fill(); glow(ctx, w * .7, gy, m * .5, [255, 220, 150], .5);
    // the line of the base: huts, a water tower, a flagpole
    ctx.fillStyle = '#1a1614'; for (let i = 0; i < 9; i++) { const x = ((i * w * .16 - k * w * .2) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * .2; ctx.fillRect(x, gy - m * .05, w * .1, m * .05); poly(ctx, [[x - 4, gy - m * .05], [x + w * .05, gy - m * .08], [x + w * .1 + 4, gy - m * .05]]); ctx.fill(); }
    ctx.fillRect(w * .16, gy - m * .3, m * .01, m * .3); ctx.fillRect(w * .13, gy - m * .34, m * .07, m * .05);
    ctx.fillStyle = '#0c0a09'; ctx.fillRect(0, gy, w, h);
    // four files of ten, in step; the guide with the flag in front, the instructor alongside
    const hs = m * .13, ph = k * 30;
    for (let r = 3; r >= 0; r--) for (let i = 0; i < 10; i++) human(ctx, w * .14 + i * hs * .5 + r * hs * .1, gy + m * (.03 + r * .022) - Math.abs(Math.sin(ph * TAU)) * hs * .03, hs, { color: '#060505', walk: ph + (r % 2) * .5 });
    const gx = w * .14 + 10.4 * hs * .5; human(ctx, gx, gy + m * .05, hs, { color: '#060505', walk: ph }); ctx.fillStyle = '#060505'; ctx.fillRect(gx + hs * .1, gy + m * .05 - hs * 1.7, 2.5, hs * 1.2); ctx.fillStyle = '#b3261e'; poly(ctx, [[gx + hs * .1, gy + m * .05 - hs * 1.7], [gx - hs * .4, gy + m * .05 - hs * 1.6 + Math.sin(t * 6) * 2], [gx + hs * .1, gy + m * .05 - hs * 1.45]]); ctx.fill();
    human(ctx, w * .14 + 4 * hs * .5, gy + m * .14, hs * 1.12, { color: '#060505', hat: 'campaign', walk: ph });
  }

  // ---- 3. The city ----
  function city(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .74, pan = k * w * 1.2;
    sky(ctx, w, h, [[0, '#6f7a78'], [1, '#c2c4b6']]);
    for (let i = 0; i < 5; i++) { const x = ((hash(i + 2) * w * 2 - pan * .2) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * .2; for (let j = 0; j < 6; j++) { const a = (t * .05 + j / 6) % 1, d = m * (.08 + a * .3); ctx.globalAlpha = .8 * (1 - a * .6); ctx.drawImage(SMOKE, x + a * m * .3 - d, gy - m * .3 - a * h * .6 - d, d * 2, d * 2); } } ctx.globalAlpha = 1;
    for (let i = 0; i < 7; i++) { const bw = w * .3, x = ((i * bw * 1.05 - pan * .4) % (bw * 7.35) + bw * 7.35) % (bw * 7.35) - bw; ruin(ctx, x, gy, bw, m * (.3 + hash(i) * .2), i * 11, '#8d928a', t, false); }
    for (let i = 0; i < 6; i++) { const x = ((hash(i + 30) * w * 2.4 - pan * .6) % (w * 1.5) + w * 1.5) % (w * 1.5) - w * .25; palm(ctx, x, gy, m * (.3 + hash(i + 33) * .16), '#2a3324', t + i); }
    for (let i = 0; i < 6; i++) { const bw = w * .36, x = ((i * bw * 1.15 - pan * .8) % (bw * 6.9) + bw * 6.9) % (bw * 6.9) - bw; ruin(ctx, x, gy + m * .03, bw, m * (.22 + hash(i + 5) * .2), i * 17 + 3, '#5f645c', t); }
    ctx.fillStyle = '#3c3e36'; ctx.fillRect(0, gy + m * .02, w, h);
    for (let i = 0; i < 30; i++) { ctx.fillStyle = hash(i) > .5 ? '#55584e' : '#2a2c26'; const x = ((hash(i + 60) * w * 2.2 - pan) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .15; ctx.fillRect(x, gy + m * (.04 + hash(i + 63) * .2), m * (.02 + hash(i + 66) * .06), m * .012); }
    // a tank grinds along with them
    const tx = w * .22 + Math.sin(k * 4) * w * .02, ty = gy + m * .1, ts = m * .2;
    ctx.fillStyle = '#2c3324'; ctx.fillRect(tx - ts, ty - ts * .34, ts * 2, ts * .22); ctx.fillRect(tx - ts * .4, ty - ts * .54, ts * .8, ts * .22); ctx.fillRect(tx + ts * .3, ty - ts * .47, ts * 1, ts * .06); ctx.beginPath(); ctx.ellipse(tx, ty - ts * .08, ts * 1.02, ts * .13, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#14180f'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(tx - ts * .8 + i * ts * .32, ty - ts * .07, ts * .085, 0, TAU); ctx.fill(); }
    // the squad, spread out, bent low, moving right
    const hs = m * .17;
    for (let i = 0; i < 7; i++) { const x = w * (.34 + i * .09) + Math.sin(k * 7 + i * 2) * w * .012; marine(ctx, x, gy + m * (.12 + (i % 3) * .035), hs * (.92 + (i % 3) * .05), '#1a2014', { walk: k * 12 + i * .4 }); }
  }

  // ---- 4. The square ----
  function square(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .76;
    sky(ctx, w, h, [[0, '#5a6260'], [1, '#aeb0a0']]);
    for (let j = 0; j < 7; j++) { const a = (t * .04 + j / 7) % 1, d = m * (.1 + a * .34); ctx.globalAlpha = .8 * (1 - a * .6); ctx.drawImage(SMOKE, w * .2 + a * m * .2 - d, gy - m * .4 - a * h * .5 - d, d * 2, d * 2); } ctx.globalAlpha = 1;
    // the building across the square: three storeys of holes. The shots come from one of them.
    const bx = w * .56, bw = w * .4, bh = m * .62; ruin(ctx, bx, gy, bw, bh, 41, '#6d7168', t);
    const wx = bx + bw * .56, wy = gy - bh * .52; ctx.fillStyle = '#050505'; ctx.fillRect(wx - bw * .06, wy - bh * .07, bw * .12, bh * .12);
    const shotAt = [.14, .3, .46, .62], fl = Math.max(...shotAt.map((a) => seg(k, a, a + .008) * (1 - seg(k, a + .012, a + .05))));
    if (fl > 0) { glow(ctx, wx, wy, m * .12 * fl, [255, 240, 200], fl); ctx.strokeStyle = `rgba(255,240,200,${fl * .8})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(w * .36, gy + m * .1); ctx.stroke(); }
    palm(ctx, w * .5, gy, m * .4, '#22281c', t); ctx.fillStyle = '#34362e'; ctx.fillRect(0, gy, w, h);
    // one man down in the open; the rest behind a broken wall, heads low; near the end three of them go
    ctx.save(); ctx.translate(w * .38, gy + m * .13); ctx.rotate(-1.45); marine(ctx, 0, 0, m * .17, '#1a2014', { rifle: '' }); ctx.restore();
    const go = smooth(seg(k, .7, 1)), hs = m * .2;
    for (let i = 0; i < 6; i++) { const runs = i < 3, x = w * (.04 + i * .045) + (runs ? go * w * (.5 + i * .04) : 0), y = gy + m * (.15 + (i % 2) * .03); marine(ctx, x, y + (runs && go > 0 ? 0 : hs * .22), hs, '#10140c', { walk: runs && go > 0 ? go * 9 + i : null, rifle: runs && go > 0 ? 'low' : 'aim' }); }
    ctx.fillStyle = '#4a4c42'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, gy - m * .04); for (let i = 1; i <= 10; i++) ctx.lineTo(w * .3 * i / 10, gy + m * (.02 + hash(i + 80) * .1)); ctx.lineTo(w * .32, h); ctx.fill();
  }

  // ---- 5. The fire ----
  function fire(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78, pan = k * w * .5;
    sky(ctx, w, h, [[0, '#0a0606'], [.5, '#3a1208'], [.8, '#b9420f'], [1, '#f08a2a']], 0, gy);
    for (let i = 0; i < 9; i++) { const x = ((i * w * .17 - pan * .3) % (w * 1.5) + w * 1.5) % (w * 1.5) - w * .2; flames(ctx, x, gy, m * .16, t + i, 6); }
    for (let i = 0; i < 7; i++) { const bw = w * .26, x = ((i * bw * 1.2 - pan * .5) % (bw * 8.4) + bw * 8.4) % (bw * 8.4) - bw; ruin(ctx, x, gy, bw, m * (.2 + hash(i + 9) * .26), i * 13 + 1, '#0c0605', t, false); }
    ctx.fillStyle = '#050303'; ctx.fillRect(0, gy, w, h); glow(ctx, w / 2, gy, w * .7, [255, 130, 40], .25);
    // the company, strung out across the whole width, walking left to right
    const hs = m * .15;
    for (let i = 0; i < 16; i++) { const x = ((hash(i + 4) * w * 1.3 + k * w * .5 + t * 3) % (w * 1.2)) - w * .1; marine(ctx, x, gy + m * (.05 + hash(i + 8) * .14), hs * (.8 + hash(i + 12) * .5), '#000', { walk: k * 10 + t * .5 + i * .3, rifle: i % 3 ? 'low' : 'slope' }); }
  }

  SCENES.corps = {
    len: 960,
    rest: .12,
    init(el, st) {
      build();
      st.k = kit(el, {
        label: 'A drill instructor walking between two rows of recruits standing at attention by their bunks; a platoon running at dawn behind a flag; soldiers and a tank crossing a ruined city with palm trees and fires; soldiers pinned behind rubble by shots from a window; silhouettes of soldiers walking past a burning city at night.',
        kicker: 'Parris Island, then Hue',
        readout: ['On his helmet', 'On his jacket'],
        beats: [
          [.02, .22, 'Parris Island, South Carolina. The drill instructor walks the line of new recruits, and the camera backs away in front of him.'],
          [.26, .38, 'Eight weeks, to make them into Marines. One of them does not survive it, and nor does the instructor.'],
          [.42, .6, 'Vietnam, 1968. The same recruits, in the ruined city of Hue. Every street of it was built in a disused gasworks in east London.'],
          [.64, .78, 'One sniper in one window holds the whole squad in a square. When they reach the sniper, it is a girl.'],
          [.82, 1.01, 'They walk out through the burning city at night, singing the Mickey Mouse Club song.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .24, bay], [.24, .4, run], [.4, .62, city], [.62, .8, square], [.8, 1, fire]]);
      vig(ctx, w, h, .5);
      st.k.read(0, p < .4 ? '—' : '“Born to Kill”'); st.k.read(1, p < .4 ? '—' : 'a peace badge');
      [.645, .674, .703, .732].forEach((at, i) => { if (cross(st, `sn${i}`, p, at)) Sound.thump(140, .45); });
      st.k.beat(p);
    },
  };

  // Boots in step on a hard floor, and the drum that goes with them.
  Sound.beds.corps = function () {
    return this.bed(1.5, (k) => {
      k.noise('lowpass', 260, .5, .06);
      let i = 0;
      k.every(430, () => { this.burst(k.out, 'bandpass', 520, 1.2, .09, .22); if (i++ % 2 === 0) this.blip(k.out, 92, 52, .28, .26); });
    });
  };
}

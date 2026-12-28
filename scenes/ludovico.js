// A Clockwork Orange (1971). Colour: white, black and orange. Six shots, cut with dips to black:
//   1 The milk bar   the film's first shot: it starts on one staring eye and pulls back, slowly, until the whole black
//                    room is in view, four young men in white with bowler hats sitting at the end of it
//   2 The underpass  four long shadows with canes thrown down a tunnel by the light behind them
//   3 Ludwig van     his bedroom: big loudspeakers, and a window blind with the composer's head on it
//   4 The cure       a small cinema: he is strapped in the front row in a straitjacket, eyes clamped open, a doctor
//                    beside him with a dropper; the projector's beam over his head
//   5 The proof      on a stage, under a spot, in front of an audience of officials: he cannot fight back
//   6 The bed        a hospital bed, a leg in plaster, flashbulbs, and two loudspeakers wheeled in
{
  const WHITE = '#f4f1ea', ORANGE = '#f26a1b';
  // One of the four: white shirt and trousers, black boots, black bowler. face adds the stare for the first shot.
  function droog(ctx, x, y, s, { face = false, cane = false, walk = null, col = WHITE } = {}) {
    human(ctx, x, y, s, { color: col, walk });
    const hy = y - s * .92, r = s * .075;
    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(x - s * .13, y - s * .07, s * .1, s * .07); ctx.fillRect(x + s * .03, y - s * .07, s * .1, s * .07);
    if (face) {
      ctx.fillStyle = '#e9c9a6'; ctx.beginPath(); ctx.arc(x, hy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(x - r * .36, hy + r * .05, r * .1, 0, TAU); ctx.arc(x + r * .36, hy + r * .05, r * .1, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = r * .05; ctx.beginPath();
      ctx.moveTo(x - r * .56, hy - r * .12); ctx.lineTo(x - r * .14, hy - r * .02); ctx.moveTo(x + r * .56, hy - r * .12); ctx.lineTo(x + r * .14, hy - r * .02); // the brows, drawn down
      for (let i = -2; i <= 2; i++) { ctx.moveTo(x + r * (.36 + i * .07), hy - r * .06); ctx.lineTo(x + r * (.36 + i * .12), hy - r * .26); ctx.moveTo(x + r * (.36 + i * .07), hy + r * .16); ctx.lineTo(x + r * (.36 + i * .12), hy + r * .36); } // the lashes round one eye
      ctx.moveTo(x - r * .26, hy + r * .56); ctx.quadraticCurveTo(x, hy + r * .66, x + r * .3, hy + r * .5); ctx.stroke();
    }
    ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.arc(x, hy - r * .5, r * 1.1, Math.PI, TAU); ctx.fill(); ctx.fillRect(x - r * 1.7, hy - r * .58, r * 3.4, r * .26);
    if (cane) { ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = Math.max(1, s * .02); ctx.beginPath(); ctx.moveTo(x + s * .14, y - s * .46); ctx.lineTo(x + s * .26, y); ctx.stroke(); }
  }

  // ---- 1. The milk bar ----
  function bar(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, fy = h * .7, s = m * .34, eyeY = (fy - s * .92 + s * .004) / h;
    zoomTo(ctx, w, h, .5 + (s * .027) / w, eyeY, Math.pow(11, 1 - smooth(k)));
    ctx.fillStyle = '#050505'; ctx.fillRect(-w, -h, w * 3, h * 3);
    // the end wall, its lettering, the floor running out towards us with a white table down each side
    ctx.fillStyle = '#0e0e0e'; ctx.fillRect(cx - w * .26, h * .22, w * .52, fy - h * .22);
    ctx.font = `800 ${m * .034}px 'Jost', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = WHITE;
    ['MOLOKO PLUS', 'MOLOKO VELLOCET', 'MOLOKO SYNTHEMESC', 'MOLOKO DRENCROM'].forEach((tx, i) => ctx.fillText(tx, cx + (i % 2 ? 1 : -1) * w * .14, h * (.27 + (i >> 1) * .07)));
    ctx.fillStyle = '#141414'; poly(ctx, [[cx - w * .26, fy], [cx + w * .26, fy], [w * 1.1, h * 1.1], [-w * .1, h * 1.1]]); ctx.fill();
    for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 4; i++) { const u = i / 4, x = cx + side * w * mix(.2, .56, u * u), y = mix(fy + m * .02, h * 1.02, u * u), ts = m * mix(.08, .34, u * u); ctx.fillStyle = WHITE; ctx.fillRect(x - ts * .5, y - ts * .42, ts, ts * .08); ctx.fillRect(x - ts * .06, y - ts * .36, ts * .12, ts * .36); ctx.fillStyle = 'rgba(244,241,234,.12)'; ctx.fillRect(x - ts * .5, y, ts, ts * .2); }
    // the four on their bench; he is the second from the left, glass of milk in his hand
    ctx.fillStyle = '#1c1c1c'; ctx.fillRect(cx - s * 1.3, fy - s * .34, s * 2.6, s * .1);
    [[-.9, 0], [.33, 0], [.95, 0], [-.3, 1]].forEach(([o, me]) => { droog(ctx, cx + o * s + (me ? s * .327 : 0), fy + s * .1, s, { face: !!me }); ctx.fillStyle = WHITE; ctx.fillRect(cx + o * s + (me ? s * .327 : 0) + s * .15, fy - s * .5, s * .05, s * .1); });
    ctx.fillStyle = '#050505'; ctx.fillRect(cx - s * 1.4, fy - s * .26, s * 2.8, s * .4); ctx.fillStyle = WHITE; ctx.fillRect(cx - s * 1.3, fy - s * .28, s * 2.6, s * .035);
  }

  // ---- 2. The underpass ----
  function underpass(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, hz = h * .5, f = Math.max(w, h * .9) * .7, P = persp(cx, hz, f), EYE = 1.2, W = 7, H = 3.4, far = 26;
    ctx.fillStyle = '#04050a'; ctx.fillRect(0, 0, w, h);
    const [x0, y0] = P(-W / 2, -(H - EYE), far), [x1, y1] = P(W / 2, EYE, far);
    // the mouth of the tunnel, blue-white with the night's lamps, and its light along the floor and walls
    const g0 = ctx.createLinearGradient(0, y0, 0, y1); g0.addColorStop(0, '#dfeaff'); g0.addColorStop(1, '#8fb0e8'); ctx.fillStyle = g0; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    glow(ctx, cx, hz, (x1 - x0) * 2.6, [170, 200, 255], .5);
    const g = ctx.createLinearGradient(0, hz, 0, h); g.addColorStop(0, '#9ab4e0'); g.addColorStop(1, '#151a2a'); ctx.fillStyle = g; poly(ctx, [[x0, y1], [x1, y1], P(W / 2, EYE, .5), P(-W / 2, EYE, .5)]); ctx.fill();
    for (let side = -1; side <= 1; side += 2) { const gw = ctx.createLinearGradient(cx, 0, side < 0 ? 0 : w, 0); gw.addColorStop(0, '#5a72a8'); gw.addColorStop(1, '#070a14'); ctx.fillStyle = gw; poly(ctx, [[side < 0 ? x0 : x1, y0], [side < 0 ? x0 : x1, y1], P(side * W / 2, EYE, .5), P(side * W / 2, -(H - EYE), .5)]); ctx.fill(); }
    // the four come towards us; each throws a shadow far longer than himself
    const z = 20 - smooth(k) * 9;
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 1.15, [sx, sy] = P(x, EYE, z), [ex, ey] = P(x * 1.7, EYE, 2.2), s = 1.8 * f / z; ctx.fillStyle = 'rgba(0,0,0,.78)'; poly(ctx, [[sx - s * .12, sy], [sx + s * .12, sy], [ex + s * 1.1, ey], [ex - s * 1.1, ey]]); ctx.fill(); }
    for (let i = 0; i < 4; i++) { const [sx, sy] = P((i - 1.5) * 1.15, EYE, z); droog(ctx, sx, sy, 1.8 * f / z, { col: '#000', cane: i !== 1, walk: k * 9 + i * .25 }); }
  }

  // ---- 3. Ludwig van ----
  function ludwig(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8;
    ctx.fillStyle = '#c9541a'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#b0440f' : '#d9661f'; ctx.fillRect(w * i / 9, 0, w / 9, fy); }
    ctx.fillStyle = '#3a1c10'; ctx.fillRect(0, fy, w, h);
    // the window, its blind pulled down, and on the blind a head: heavy brow, wild hair
    const bx = w / 2, bw = Math.min(w * .34, m * .5), by = h * .1, bh = h * .56;
    ctx.fillStyle = '#1a0d06'; ctx.fillRect(bx - bw / 2 - m * .02, by - m * .02, bw + m * .04, bh + m * .04); ctx.fillStyle = '#f2e6cf'; ctx.fillRect(bx - bw / 2, by, bw, bh);
    ctx.fillStyle = '#20130c'; const r = bw * .2, cy = by + bh * .42;
    for (let i = 0; i < 12; i++) { const a = Math.PI * (.95 + i / 11 * 1.1); ctx.beginPath(); ctx.arc(bx + Math.cos(a) * r * 1.15, cy + Math.sin(a) * r * 1.1, r * (.42 + hash(i) * .2), 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#f2e6cf'; ctx.beginPath(); ctx.ellipse(bx, cy + r * .1, r * .84, r * 1.05, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#20130c'; ctx.lineWidth = r * .1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - r * .6, cy - r * .2); ctx.lineTo(bx - r * .12, cy - r * .06); ctx.moveTo(bx + r * .6, cy - r * .2); ctx.lineTo(bx + r * .12, cy - r * .06); ctx.moveTo(bx - r * .34, cy + r * .62); ctx.quadraticCurveTo(bx, cy + r * .46, bx + r * .34, cy + r * .62); ctx.stroke();
    ctx.fillStyle = '#20130c'; ctx.beginPath(); ctx.arc(bx - r * .34, cy + r * .1, r * .07, 0, TAU); ctx.arc(bx + r * .34, cy + r * .1, r * .07, 0, TAU); ctx.fill(); poly(ctx, [[bx - r * .9, cy + r * 1.1], [bx + r * .9, cy + r * 1.1], [bx + r * 1.5, by + bh], [bx - r * 1.5, by + bh]]); ctx.fill();
    // a loudspeaker each side, cones pumping; the bed across the front; him flat on it, hands behind his head
    for (let side = -1; side <= 1; side += 2) { const sx = bx + side * (bw * .5 + m * .2); ctx.fillStyle = '#1a0d06'; ctx.fillRect(sx - m * .09, fy - m * .5, m * .18, m * .5); [[.38, .07], [.18, .05]].forEach(([oy, rr], j) => { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.arc(sx, fy - m * oy, m * rr * (1 + .05 * Math.sin(t * 9 + j)), 0, TAU); ctx.fill(); ctx.fillStyle = '#1a0d06'; ctx.beginPath(); ctx.arc(sx, fy - m * oy, m * rr * .4, 0, TAU); ctx.fill(); }); }
    ctx.fillStyle = WHITE; ctx.fillRect(w * .16, fy - m * .08, w * .68, m * .1); ctx.fillStyle = '#7a2a8a'; ctx.fillRect(w * .16, fy - m * .02, w * .68, m * .1);
    ctx.save(); ctx.translate(w * .34, fy - m * .09); ctx.rotate(-Math.PI / 2); droog(ctx, 0, 0, m * .3, {}); ctx.restore();
  }

  // ---- 4. The cure ----
  function cure(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .84, fl = .6 + .4 * hash(Math.floor(t * 12));
    ctx.fillStyle = '#07080c'; ctx.fillRect(0, 0, w, h);
    // the screen on the right, flickering; the beam from the back wall on the left
    ctx.fillStyle = `rgba(226,232,244,${fl})`; poly(ctx, [[w * .8, h * .14], [w, h * .08], [w, h * .7], [w * .8, h * .62]]); ctx.fill();
    for (let i = 0; i < 5; i++) { ctx.fillStyle = `rgba(20,24,34,${.3 + hash(i + Math.floor(t * 12)) * .5})`; ctx.fillRect(w * (.84 + hash(i + Math.floor(t * 6) * 7) * .12), h * (.2 + hash(i * 3 + Math.floor(t * 6)) * .3), w * .05, h * .12); }
    const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, `rgba(226,232,244,${.5 * fl})`); g.addColorStop(1, `rgba(226,232,244,${.08 * fl})`); ctx.fillStyle = g; poly(ctx, [[0, h * .2], [0, h * .23], [w * .8, h * .62], [w * .8, h * .14]]); ctx.fill();
    // rows of empty seats, and three doctors watching from the back
    for (let r = 0; r < 4; r++) { const y = fy - m * (.3 - r * .09), s = m * (.09 + r * .02); ctx.fillStyle = `rgb(${30 + r * 10},${32 + r * 10},${44 + r * 12})`; for (let x = -s * .2; x < w * .72; x += s * 1.15) { ctx.fillRect(x, y - s, s, s * 1.2); ctx.fillRect(x - s * .06, y - s * .3, s * 1.12, s * .5); } }
    for (let i = 0; i < 3; i++) human(ctx, w * (.06 + i * .07), fy - m * .32, m * .16, { color: '#c9d2dc', coat: 1 });
    // him: strapped upright, sleeves tied, a cage of wires on his head, the lids held back
    const x = w * .56, s = m * .5, hy = fy - s * .92, r = s * .075;
    ctx.fillStyle = '#242838'; ctx.fillRect(x - s * .2, fy - s * .9, s * .4, s * .95);
    human(ctx, x, fy + s * .04, s, { color: WHITE }); ctx.fillStyle = WHITE; ctx.fillRect(x - s * .16, fy - s * .62, s * .32, s * .12); ctx.strokeStyle = '#8a8f9c'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < 3; i++) { ctx.moveTo(x - s * .16, fy - s * (.6 - i * .05)); ctx.lineTo(x + s * .16, fy - s * (.6 - i * .05)); } ctx.stroke();
    ctx.fillStyle = `rgb(${200 + fl * 40 | 0},${190 + fl * 40 | 0},${180 + fl * 50 | 0})`; ctx.beginPath(); ctx.arc(x, hy, r, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - r * .1, hy, r * .26, 0, TAU); ctx.arc(x + r * .52, hy, r * .26, 0, TAU); ctx.fill(); ctx.fillStyle = '#101010'; ctx.beginPath(); ctx.arc(x - r * .02, hy, r * .1, 0, TAU); ctx.arc(x + r * .6, hy, r * .1, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#c9ced8'; ctx.lineWidth = Math.max(1, r * .07); ctx.beginPath(); [-.1, .52].forEach((o) => { ctx.moveTo(x + r * o - r * .2, hy - r * .34); ctx.lineTo(x + r * o, hy - r * .7); ctx.lineTo(x + r * o + r * .2, hy - r * .34); ctx.moveTo(x + r * o - r * .2, hy + r * .34); ctx.lineTo(x + r * o, hy + r * .64); ctx.lineTo(x + r * o + r * .2, hy + r * .34); }); ctx.arc(x, hy - r * .2, r * 1.1, Math.PI, 0); for (let i = 0; i < 5; i++) { ctx.moveTo(x + (i - 2) * r * .4, hy - r * 1.25); ctx.quadraticCurveTo(x + (i - 2) * r * .9, hy - r * 3, x - s * .5, hy - r * (4 + i * .3)); } ctx.stroke();
    // the doctor with the dropper, leaning in
    human(ctx, x - s * .34, fy + s * .04, s * .98, { color: '#dfe6ee', coat: 1 }); ctx.strokeStyle = '#dfe6ee'; ctx.lineWidth = s * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s * .28, fy - s * .74); ctx.lineTo(x - s * .1, fy - s * 1.02); ctx.stroke(); ctx.fillStyle = '#9fd0ff'; ctx.fillRect(x - s * .1, fy - s * 1.03, s * .02, s * .06);
    const d = (t * .8) % 1; ctx.beginPath(); ctx.arc(x - s * .09, fy - s * (.97 - d * .04), s * .008, 0, TAU); ctx.fill();
  }

  // ---- 5. The proof ----
  function proof(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .62;
    ctx.fillStyle = '#0a0708'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5a1010'; ctx.fillRect(0, 0, w * .12, fy); ctx.fillRect(w * .88, 0, w * .12, fy); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(0, fy, w, m * .05);
    const g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, 'rgba(255,250,235,.5)'); g.addColorStop(1, 'rgba(255,250,235,.1)'); ctx.fillStyle = g; poly(ctx, [[w * .5, -h * .1], [w * .54, -h * .1], [w * .68, fy], [w * .34, fy]]); ctx.fill();
    ctx.fillStyle = 'rgba(255,250,235,.25)'; ctx.beginPath(); ctx.ellipse(w * .51, fy, w * .17, m * .025, 0, 0, TAU); ctx.fill();
    // an actor stands over him; he is on his knees and cannot lift a hand
    const s = m * .3, down = smooth(seg(k, .1, .5));
    human(ctx, w * .56, fy, s, { color: '#161016', dir: -1 });
    ctx.save(); ctx.translate(w * .46, fy); ctx.rotate(down * 1.1); human(ctx, 0, 0, s * mix(1, .8, down), { color: '#2a3550' }); ctx.restore();
    // the audience: rows of heads, and the minister standing at the side to take the applause
    for (let r = 0; r < 3; r++) { const hs = m * (.16 + r * .08), y = h * (.82 + r * .1), n = Math.ceil(w / (hs * .5)) + 1; for (let i = 0; i < n; i++) { const x = (i + (r % 2) * .5) * hs * .5; ctx.fillStyle = ['#241c1c', '#171112', '#0c0809'][r]; ctx.beginPath(); ctx.arc(x, y - hs * .5, hs * .1, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y - hs * .16, hs * .2, hs * .26, 0, Math.PI, TAU); ctx.fill(); } }
    human(ctx, w * .8, fy, s * 1.05, { color: '#0d0d14', coat: .4, dir: -1 });
  }

  // ---- 6. The bed ----
  function bed(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .82;
    ctx.fillStyle = '#dfe9ea'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#c3d2d4'; ctx.fillRect(0, fy, w, h);
    ctx.fillStyle = '#eef4f4'; ctx.fillRect(w * .06, h * .1, w * .2, h * .36); ctx.strokeStyle = '#a8b8ba'; ctx.lineWidth = 3; ctx.strokeRect(w * .06, h * .1, w * .2, h * .36);
    // the bed, him propped up in it, one leg in plaster hung from a frame
    const bx = w * .5, bw = Math.min(w * .5, m * .8);
    ctx.fillStyle = '#8fa2a6'; ctx.fillRect(bx - bw / 2, fy - m * .34, m * .02, m * .34); ctx.fillRect(bx + bw / 2, fy - m * .5, m * .02, m * .5); ctx.fillRect(bx - bw / 2, fy - m * .5, m * .02, m * .2); ctx.fillRect(bx - bw / 2, fy - m * .5, bw, m * .014);
    ctx.fillStyle = WHITE; ctx.fillRect(bx - bw / 2, fy - m * .2, bw, m * .1); ctx.fillStyle = '#b9c9cc'; ctx.fillRect(bx - bw / 2, fy - m * .1, bw, m * .05);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(bx - bw * .4, fy - m * .28, m * .08, m * .1, .3, 0, TAU); ctx.fill();
    ctx.fillStyle = '#e9c9a6'; ctx.beginPath(); ctx.arc(bx - bw * .36, fy - m * .34, m * .045, 0, TAU); ctx.fill(); ctx.fillStyle = '#5a3a20'; ctx.beginPath(); ctx.arc(bx - bw * .36, fy - m * .36, m * .046, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#9fc0d8'; poly(ctx, [[bx - bw * .4, fy - m * .3], [bx - bw * .1, fy - m * .26], [bx - bw * .1, fy - m * .2], [bx - bw * .42, fy - m * .2]]); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = m * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - bw * .08, fy - m * .22); ctx.lineTo(bx + bw * .3, fy - m * .34); ctx.stroke(); ctx.strokeStyle = '#6a7a7e'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx + bw * .28, fy - m * .36); ctx.lineTo(bx + bw * .28, fy - m * .5); ctx.stroke();
    // the minister with a spoon on one side; the press on the other, flashing; and the loudspeakers come in
    human(ctx, bx - bw * .62, fy + m * .02, m * .42, { color: '#14161c', coat: .4 }); ctx.strokeStyle = '#14161c'; ctx.lineWidth = m * .024; ctx.beginPath(); ctx.moveTo(bx - bw * .58, fy - m * .3); ctx.lineTo(bx - bw * .44, fy - m * .33); ctx.stroke();
    for (let i = 0; i < 5; i++) { const x = w * (.78 + i * .045), ph = (t * 1.3 + hash(i) * 5) % 1.4; human(ctx, x, fy + m * (.04 + (i % 2) * .04), m * .38, { color: '#1c1e24', dir: -1, hat: i % 2 ? 'brim' : '' }); ctx.fillStyle = '#1c1e24'; ctx.fillRect(x - m * .08, fy - m * .29, m * .06, m * .04); if (ph < .1) glow(ctx, x - m * .08, fy - m * .29, m * .22, [255, 255, 255], 1 - ph / .1); }
    const roll = smooth(seg(k, .2, .7));
    for (let side = -1; side <= 1; side += 2) { const sx = bx + side * mix(w * .8, bw * .34, roll), sy = h * 1.02, ss = m * .42; ctx.fillStyle = '#16181c'; ctx.fillRect(sx - ss * .3, sy - ss, ss * .6, ss); [[.72, .2], [.3, .14]].forEach(([oy, rr], j) => { ctx.fillStyle = ORANGE; ctx.beginPath(); ctx.arc(sx, sy - ss * oy, ss * rr * (1 + roll * .06 * Math.sin(t * 10 + j)), 0, TAU); ctx.fill(); ctx.fillStyle = '#16181c'; ctx.beginPath(); ctx.arc(sx, sy - ss * oy, ss * rr * .35, 0, TAU); ctx.fill(); }); }
  }

  // The tune from the last movement of Beethoven's Ninth Symphony (1824).
  const ODE = [[64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1], [64, 1.5], [62, .5], [62, 2], [64, 1], [64, 1], [65, 1], [67, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 1], [60, 1], [62, 1], [64, 1], [62, 1.5], [60, .5], [60, 2]];
  const NADSAT = [[.2, 'moloko', 'milk'], [.36, 'droog', 'friend'], [.5, 'slooshy', 'to listen'], [.74, 'viddy', 'to see'], [.86, 'gulliver', 'head'], [2, 'horrorshow', 'good']];

  SCENES.ludovico = {
    len: 980,
    rest: .19,
    init(el, st) {
      st.k = kit(el, {
        label: 'A slow pull back from one staring eye to four young men in white and bowler hats in a black room; their four long shadows in a tunnel; a bedroom with loudspeakers and a blind with Beethoven’s head on it; a man in a straitjacket with his eyes clamped open in a cinema; a man kneeling on a stage; a hospital bed surrounded by photographers and loudspeakers.',
        kicker: 'Being the adventures of a young man',
        readout: ['Nadsat', 'English'],
        beats: [
          [.02, .18, 'The first shot starts on Alex’s eye and pulls back. He and his three droogs are drinking drugged milk and deciding what to do with the evening.'],
          [.21, .34, 'What they do with it he calls “a bit of the old ultra-violence”.'],
          [.37, .48, 'At home he listens to Beethoven: “lovely, lovely Ludwig van”.'],
          [.51, .72, 'In prison he volunteers for a new cure. Strapped in a cinema with his eyes clamped open, he is drugged to feel sick at what he sees. The music on the films is Beethoven’s Ninth.'],
          [.75, .85, 'It works. On a stage, in front of the minister, he cannot raise a hand to defend himself.'],
          [.88, 1.01, 'After a scandal the government undoes the cure, and has the Ninth wheeled to his bedside. His last line: “I was cured, all right.”'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .2, bar], [.2, .36, underpass], [.36, .5, ludwig], [.5, .74, cure], [.74, .87, proof], [.87, 1, bed]]);
      const n = NADSAT.find(([to]) => p < to); st.k.read(0, n[1]); st.k.read(1, n[2]);
      if ((cross(st, 'ode', p, .375) || cross(st, 'ode2', p, .93)) && Sound.live()) Sound.tune(Sound.master, ODE, { beat: .34, type: 'square', g: .05, lp: 1500 });
      st.k.beat(p);
    },
  };

  // A synthesiser holding one low fifth, with a slow pulse in it.
  Sound.beds.ludovico = function () {
    return this.bed(1.2, (k) => {
      const f = k.filter('lowpass', 420, 2);
      k.osc('sawtooth', 55, .05, f); k.osc('sawtooth', 82.4, .03, f);
      k.lfo(f.frequency, .25, 160);
    });
  };
}

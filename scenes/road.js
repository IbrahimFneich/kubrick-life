// Lolita (1962). Black and white. The film opens with its ending, so the scene does too.
//   1 The mansion  fog; a station wagon drives up to a big house full of turrets
//   2 The hall     inside: furniture under dust sheets, bottles, a harp, a ping-pong table; a man with a pistol,
//                  and a man in a sheet who will not take him seriously
//   3 The portrait a painting of a lady in a wide hat, propped on the landing; bullet holes open in it one by one
//   4 A card       "Four years earlier"
//   5 The house    summer: a clapboard house with a porch and a garden; a man with a suitcase at the gate
//   6 The highway  the station wagon on a long road, day into night, motel signs going by, and always the same two
//                  headlights behind it
//   7 The portrait again
{
  const g8 = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  const MIST = sprite([[0, 'rgba(210,210,206,.7)'], [.5, 'rgba(210,210,206,.25)'], [1, 'rgba(210,210,206,0)']]);

  // A station wagon of the 1950s in profile, nose to the right; lamps lights the headlamp and its beam.
  function wagon(ctx, x, y, s, col, lamps = 0, long = true) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(x - s, y - s * .14); ctx.lineTo(x - s * .98, y - s * .34); ctx.lineTo(x - s * (long ? .9 : .5), y - s * .58); ctx.lineTo(x + s * .12, y - s * .58); ctx.lineTo(x + s * .36, y - s * .36); ctx.lineTo(x + s * .96, y - s * .3); ctx.lineTo(x + s, y - s * .14); ctx.fill();
    ctx.fillStyle = g8(150, .8); poly(ctx, [[x - s * (long ? .84 : .44), y - s * .53], [x + s * .08, y - s * .53], [x + s * .26, y - s * .37], [x - s * (long ? .9 : .5), y - s * .37]]); ctx.fill();
    ctx.fillStyle = col; ctx.fillRect(x - s * .5, y - s * .56, s * .03, s * .2); ctx.fillRect(x - s * .16, y - s * .56, s * .03, s * .2);
    ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.arc(x - s * .6, y - s * .12, s * .15, 0, TAU); ctx.arc(x + s * .62, y - s * .12, s * .15, 0, TAU); ctx.fill();
    ctx.fillStyle = g8(120); ctx.beginPath(); ctx.arc(x - s * .6, y - s * .12, s * .06, 0, TAU); ctx.arc(x + s * .62, y - s * .12, s * .06, 0, TAU); ctx.fill();
    if (lamps) { ctx.fillStyle = g8(255, lamps); ctx.beginPath(); ctx.arc(x + s * .97, y - s * .25, s * .035, 0, TAU); ctx.fill(); const g = ctx.createLinearGradient(x + s, 0, x + s * 3.4, 0); g.addColorStop(0, g8(255, .3 * lamps)); g.addColorStop(1, g8(255, 0)); ctx.fillStyle = g; poly(ctx, [[x + s, y - s * .27], [x + s * 3.4, y - s * .5], [x + s * 3.4, y + s * .05], [x + s, y - s * .22]]); ctx.fill(); }
  }
  // The portrait: a lady of two hundred years ago in a great feathered hat, in a heavy frame. holes 0…1.
  const HOLES = [[.42, .46], [.58, .38], [.5, .62], [.36, .7], [.64, .58], [.47, .28]];
  function portrait(ctx, x, y, s, holes) {
    ctx.fillStyle = '#8f8f8a'; ctx.fillRect(x - s * .5, y - s * .62, s, s * 1.24); ctx.fillStyle = '#c9c9c3'; ctx.fillRect(x - s * .46, y - s * .58, s * .92, s * 1.16);
    const g = ctx.createLinearGradient(0, y - s * .52, 0, y + s * .52); g.addColorStop(0, '#5a5a57'); g.addColorStop(1, '#1f1f1e'); ctx.fillStyle = g; ctx.fillRect(x - s * .4, y - s * .52, s * .8, s * 1.04);
    ctx.fillStyle = '#3d3d3b'; ctx.beginPath(); ctx.ellipse(x - s * .2, y - s * .1, s * .2, s * .3, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#d6d6d0'; ctx.beginPath(); ctx.moveTo(x - s * .34, y + s * .52); ctx.quadraticCurveTo(x - s * .3, y + s * .14, x - s * .06, y + s * .1); ctx.lineTo(x + s * .12, y + s * .1); ctx.quadraticCurveTo(x + s * .32, y + s * .16, x + s * .36, y + s * .52); ctx.fill();
    ctx.fillStyle = '#ecece6'; ctx.fillRect(x - s * .04, y - s * .04, s * .1, s * .18); ctx.beginPath(); ctx.ellipse(x + s * .02, y - s * .14, s * .1, s * .13, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#7a7a76'; ctx.beginPath(); ctx.ellipse(x + s * .02, y - s * .1, s * .15, s * .2, 0, Math.PI * .9, Math.PI * 2.1); ctx.fill(); ctx.fillStyle = '#ecece6'; ctx.beginPath(); ctx.ellipse(x + s * .02, y - s * .12, s * .09, s * .12, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#0e0e0e'; ctx.beginPath(); ctx.ellipse(x + s * .03, y - s * .29, s * .3, s * .07, -.2, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + s * .04, y - s * .34, s * .12, s * .07, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#e0e0da'; ctx.beginPath(); ctx.ellipse(x + s * .2, y - s * .4, s * .16, s * .05, -.7, 0, TAU); ctx.fill();
    HOLES.forEach(([hx, hy], i) => { const a = c01(holes * HOLES.length - i); if (a <= 0) return; const px = x - s * .5 + hx * s, py = y - s * .62 + hy * s * 1.24, r = s * .016; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(px, py, r * (1 + a), 0, TAU); ctx.fill(); ctx.strokeStyle = g8(240, .7); ctx.lineWidth = 1; ctx.beginPath(); for (let j = 0; j < 6; j++) { ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(j * 1.1 + i) * r * 4, py + Math.sin(j * 1.1 + i) * r * 4); } ctx.stroke(); });
  }

  // ---- 1. The mansion ----
  function mansion(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78;
    sky(ctx, w, h, [[0, '#6c6c69'], [1, '#c2c2bd']]);
    // the house: a block, two towers, gables, chimneys, a few windows lit
    const x = w * .56, s = m * .3; ctx.fillStyle = '#3a3a38';
    ctx.fillRect(x - s, gy - s * 1.1, s * 2, s * 1.1); ctx.fillRect(x - s * 1.2, gy - s * 1.7, s * .4, s * 1.7); ctx.fillRect(x + s * .7, gy - s * 1.5, s * .46, s * 1.5);
    poly(ctx, [[x - s * 1.26, gy - s * 1.7], [x - s, gy - s * 2.2], [x - s * .74, gy - s * 1.7]]); ctx.fill(); poly(ctx, [[x + s * .64, gy - s * 1.5], [x + s * .93, gy - s * 1.95], [x + s * 1.22, gy - s * 1.5]]); ctx.fill();
    poly(ctx, [[x - s * .8, gy - s * 1.1], [x - s * .3, gy - s * 1.6], [x + s * .2, gy - s * 1.1]]); ctx.fill(); ctx.fillRect(x + s * .3, gy - s * 1.4, s * .1, s * .3); ctx.fillRect(x - s * .6, gy - s * 1.56, s * .08, s * .3);
    ctx.fillStyle = g8(235, .85); [[-.9, .8], [-.5, .8], [.1, .5], [.86, 1.1], [-1.06, 1.3]].forEach(([ox, oy]) => ctx.fillRect(x + ox * s, gy - oy * s, s * .09, s * .16));
    for (let i = 0; i < 8; i++) { const tx = w * (.04 + hash(i) * .92), th = m * (.3 + hash(i + 3) * .3); ctx.strokeStyle = g8(40 + hash(i) * 40 | 0); ctx.lineWidth = m * .008; ctx.beginPath(); ctx.moveTo(tx, gy); ctx.lineTo(tx, gy - th); for (let j = 0; j < 5; j++) { ctx.moveTo(tx, gy - th * (.4 + j * .13)); ctx.lineTo(tx + (j % 2 ? 1 : -1) * th * .26, gy - th * (.6 + j * .12)); } ctx.stroke(); }
    ctx.fillStyle = '#242423'; ctx.fillRect(0, gy, w, h);
    for (let i = 0; i < 8; i++) { const d = m * (.5 + hash(i + 7) * .6); ctx.globalAlpha = .8; ctx.drawImage(MIST, ((hash(i + 3) + t * .008 * (.5 + hash(i))) % 1.3 - .15) * w - d, gy - d * .5 + hash(i + 9) * m * .1, d * 2, d * .7); } ctx.globalAlpha = 1;
    wagon(ctx, w * mix(-.2, .34, smooth(k)), gy + m * .09, m * .17, '#0a0a0a', 1);
  }

  // ---- 2. The hall ----
  function hall(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8;
    sky(ctx, w, h, [[0, '#2e2e2d'], [1, '#5c5c59']]);
    // tall windows, a staircase climbing to the right, a chandelier
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#b9b9b3'; ctx.fillRect(w * (.06 + i * .13), h * .12, w * .07, h * .44); ctx.fillStyle = '#2e2e2d'; ctx.fillRect(w * (.094 + i * .13), h * .12, 2, h * .44); ctx.fillRect(w * (.06 + i * .13), h * .34, w * .07, 2); }
    ctx.fillStyle = '#1c1c1b'; for (let i = 0; i < 11; i++) ctx.fillRect(w * (.62 + i * .035), fy - (i + 1) * h * .045, w * .4, h * .045);
    ctx.strokeStyle = '#111'; ctx.lineWidth = m * .012; ctx.beginPath(); ctx.moveTo(w * .62, fy - h * .16); ctx.lineTo(w, fy - h * .66); ctx.stroke();
    ctx.fillStyle = '#d0d0ca'; ctx.fillRect(w / 2 - 1, 0, 2, h * .12); for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.arc(w / 2 + i * m * .03, h * (.13 + Math.abs(i) * .008), m * .009, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#3a3a38'; ctx.fillRect(0, fy, w, h);
    // furniture under sheets, a harp, bottles all over the floor
    const sheet = (x, ww, hh) => { ctx.fillStyle = '#d8d8d2'; ctx.beginPath(); ctx.moveTo(x - ww / 2, fy + m * .02); ctx.quadraticCurveTo(x - ww * .46, fy - hh, x - ww * .1, fy - hh * 1.02); ctx.quadraticCurveTo(x + ww * .44, fy - hh * .9, x + ww / 2, fy + m * .02); ctx.fill(); ctx.strokeStyle = g8(150, .7); ctx.lineWidth = 1.5; ctx.beginPath(); for (let j = 1; j < 4; j++) { ctx.moveTo(x - ww * .3 + j * ww * .16, fy - hh * .8); ctx.lineTo(x - ww * .4 + j * ww * .2, fy); } ctx.stroke(); };
    sheet(w * .14, m * .3, m * .22); sheet(w * .8, m * .26, m * .3);
    ctx.strokeStyle = '#c9c9c3'; ctx.lineWidth = m * .01; ctx.beginPath(); ctx.moveTo(w * .3, fy); ctx.lineTo(w * .3, fy - m * .36); ctx.quadraticCurveTo(w * .36, fy - m * .46, w * .4, fy - m * .2); ctx.lineTo(w * .3, fy); ctx.stroke(); ctx.lineWidth = 1; ctx.beginPath(); for (let j = 1; j < 9; j++) { ctx.moveTo(w * .3 + j * m * .011, fy - m * (.36 + Math.sin(j * .4) * .05)); ctx.lineTo(w * .3 + j * m * .011, fy - j * m * .022); } ctx.stroke();
    for (let i = 0; i < 16; i++) { const bx = w * (.05 + hash(i + 4) * .9), by = fy + m * (.03 + hash(i + 8) * .14); ctx.fillStyle = g8(170 + hash(i) * 60 | 0); if (i % 3) { ctx.fillRect(bx, by - m * .05, m * .016, m * .05); ctx.fillRect(bx + m * .005, by - m * .07, m * .006, m * .02); } else { ctx.fillRect(bx, by - m * .012, m * .06, m * .014); } }
    // the ping-pong table between them; the host in his sheet, the visitor in his overcoat with the gun out
    ctx.fillStyle = '#111'; ctx.fillRect(w * .38, fy - m * .12, w * .24, m * .016); ctx.fillRect(w * .4, fy - m * .11, m * .012, m * .13); ctx.fillRect(w * .6 - m * .012, fy - m * .11, m * .012, m * .13); ctx.fillStyle = '#e8e8e2'; ctx.fillRect(w * .5 - 1, fy - m * .15, 2, m * .03);
    const hs = m * .36;
    human(ctx, w * .64, fy + m * .06, hs, { color: '#e8e8e2', coat: 1, dir: -1 });
    human(ctx, w * mix(.2, .34, smooth(k)), fy + m * .06, hs, { color: '#050505', coat: .9, hat: 'brim', walk: k < .9 ? k * 5 : null });
    ctx.fillStyle = '#050505'; ctx.fillRect(w * mix(.2, .34, smooth(k)) + hs * .12, fy + m * .06 - hs * .6, hs * .18, hs * .035);
    const u = (k * 3) % 1; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(w * mix(.4, .6, u < .5 ? u * 2 : 2 - u * 2), fy - m * (.15 + Math.abs(Math.sin(u * TAU)) * .08), m * .007, 0, TAU); ctx.fill();
  }

  // ---- 3 and 7. The portrait ----
  const portraitShot = (from, to) => (ctx, w, h, k, t) => {
    const m = Math.min(w, h);
    zoomTo(ctx, w, h, .5, .5, 1 + k * .1);
    sky(ctx, w, h, [[0, '#3a3a38'], [1, '#232322']]);
    ctx.fillStyle = '#161615'; for (let i = 0; i < 7; i++) ctx.fillRect(0, h * (.7 + i * .05), w, 2);
    ctx.save(); ctx.translate(w / 2, h * .5); ctx.rotate(-.06); portrait(ctx, 0, 0, Math.min(m * .68, h * .62), mix(from, to, k)); ctx.restore();
  };

  // ---- 5. The house ----
  function house(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .76;
    sky(ctx, w, h, [[0, '#b0b0ab'], [1, '#e9e9e3']], 0, gy);
    // big summer trees, the clapboard house with its porch, a picket fence, the path to the door
    for (let i = 0; i < 5; i++) { const x = w * (.02 + i * .25), s = m * (.36 + hash(i) * .16); ctx.fillStyle = g8(92 + hash(i + 2) * 40 | 0); ctx.fillRect(x - s * .03, gy - s * .5, s * .06, s * .5); for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.arc(x + Math.cos(j * 1.1) * s * .22, gy - s * (.62 + Math.sin(j * 1.7) * .16), s * .22, 0, TAU); ctx.fill(); } }
    const x = w * .5, s = m * .34;
    ctx.fillStyle = '#f0f0ea'; ctx.fillRect(x - s * .8, gy - s * .86, s * 1.6, s * .86); ctx.strokeStyle = g8(170); ctx.lineWidth = 1; ctx.beginPath(); for (let y = gy - s * .86; y < gy; y += s * .045) { ctx.moveTo(x - s * .8, y); ctx.lineTo(x + s * .8, y); } ctx.stroke();
    ctx.fillStyle = '#2b2b2a'; poly(ctx, [[x - s * .9, gy - s * .86], [x, gy - s * 1.36], [x + s * .9, gy - s * .86]]); ctx.fill(); ctx.fillRect(x + s * .4, gy - s * 1.3, s * .1, s * .3);
    ctx.fillStyle = '#3a3a38'; [[-.6, .7], [.38, .7], [-.6, .34], [.38, .34]].forEach(([ox, oy]) => { ctx.fillRect(x + ox * s, gy - oy * s, s * .22, s * .24); }); ctx.fillStyle = '#f0f0ea'; [[-.6, .7], [.38, .7], [-.6, .34], [.38, .34]].forEach(([ox, oy]) => { ctx.fillRect(x + ox * s + s * .105, gy - oy * s, s * .012, s * .24); });
    ctx.fillStyle = '#d6d6d0'; ctx.fillRect(x - s * .9, gy - s * .44, s * 1.8, s * .04); for (let i = 0; i < 5; i++) ctx.fillRect(x - s * .88 + i * s * .435, gy - s * .44, s * .03, s * .44);
    ctx.fillStyle = '#1c1c1b'; ctx.fillRect(x - s * .1, gy - s * .38, s * .2, s * .38);
    ctx.fillStyle = '#8f8f8a'; ctx.fillRect(0, gy, w, h); ctx.fillStyle = '#c9c9c3'; poly(ctx, [[x - s * .1, gy], [x + s * .1, gy], [x + s * .3, h], [x - s * .3, h]]); ctx.fill();
    ctx.fillStyle = '#f4f4ee'; for (let fx = 0; fx < w; fx += m * .028) { if (Math.abs(fx - x) < s * .26) continue; ctx.fillRect(fx, h * .86 - m * .08, m * .012, m * .08); } ctx.fillRect(0, h * .86 - m * .055, x - s * .26, m * .008); ctx.fillRect(x + s * .26, h * .86 - m * .055, w, m * .008);
    // the landlady in the doorway; the lodger comes up the path with his suitcase
    human(ctx, x, gy, s * .36, { color: '#4a4a48', coat: 1 });
    const u = smooth(k), hs = m * mix(.3, .16, u), px = x + m * mix(.1, .0, u), py = mix(h * 1.02, gy + m * .04, u);
    human(ctx, px, py, hs, { color: '#060606', coat: .8, hat: 'brim', walk: k * 8 }); ctx.fillStyle = '#060606'; ctx.fillRect(px + hs * .14, py - hs * .3, hs * .22, hs * .2);
  }

  // ---- 6. The highway ----
  function highway(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6, pan = k * w * 6;
    // three days and nights go by in the one shot
    const day = .5 + .5 * Math.cos(k * TAU * 2.5), top = mix(8, 150, day) | 0, low = mix(40, 232, day) | 0;
    sky(ctx, w, h, [[0, g8(top)], [1, g8(low)]], 0, gy);
    if (day < .4) flecks(ctx, w, h, { n: 80, seed: 6, color: '#fff', bottom: .55, alpha: (1 - day / .4) * .8, size: 1.3 });
    ridge(ctx, w, h, gy, h * .16, 1.6, 4, g8(mix(18, 150, day) | 0), pan / w * .02);
    ridge(ctx, w, h, gy, h * .06, 3, 9, g8(mix(12, 110, day) | 0), pan / w * .06);
    ctx.fillStyle = g8(mix(14, 70, day) | 0); ctx.fillRect(0, gy, w, h);
    ctx.fillStyle = g8(mix(28, 46, day) | 0); ctx.fillRect(0, gy + m * .07, w, m * .12);
    ctx.fillStyle = g8(230, .75); for (let x = -(pan % (m * .2)); x < w; x += m * .2) ctx.fillRect(x, gy + m * .128, m * .09, m * .006);
    // telephone poles, and now and then a motel: a low row of doors under a sign
    ctx.fillStyle = g8(mix(4, 40, day) | 0); for (let i = 0; i < 8; i++) { const x = ((i * w * .3 - pan * .5) % (w * 2.4) + w * 2.4) % (w * 2.4) - w * .2; ctx.fillRect(x, gy - m * .34, m * .008, m * .4); ctx.fillRect(x - m * .04, gy - m * .32, m * .09, m * .006); }
    const SIGN = ['MOTEL', 'VACANCY', 'CABINS', 'MOTOR COURT'];
    for (let i = 0; i < 4; i++) { const x = ((i * w * 1.5 - pan * .5) % (w * 6) + w * 6) % (w * 6) - w * .6; if (x > w * 1.1) continue; ctx.fillStyle = g8(mix(30, 190, day) | 0); ctx.fillRect(x, gy - m * .1, m * .7, m * .12); ctx.fillStyle = g8(mix(10, 60, day) | 0); for (let j = 0; j < 6; j++) ctx.fillRect(x + m * (.04 + j * .11), gy - m * .07, m * .04, m * .09); ctx.fillRect(x - m * .02, gy - m * .12, m * .74, m * .025); ctx.fillRect(x + m * .78, gy - m * .4, m * .012, m * .42); const fs = m * .045, tw = SIGN[i].length * fs * .7; ctx.fillStyle = '#050505'; ctx.fillRect(x + m * .78 - tw * .3, gy - m * .46, tw + fs, fs * 1.6); ctx.font = `800 ${fs}px 'Jost', sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = g8(255, day < .5 ? (hash(i + Math.floor(t * 4)) > .08 ? 1 : .4) : .75); ctx.fillText(SIGN[i], x + m * .78 - tw * .3 + fs * .5, gy - m * .46 + fs * .82); if (day < .5) glow(ctx, x + m * .9, gy - m * .42, m * .3, [255, 255, 255], .12); }
    const night = c01(1 - day * 2.2), s = m * .15, bob = Math.sin(t * 9) * 1.2;
    // the car that follows: the same distance behind, the whole way
    wagon(ctx, w * .18, gy + m * .17 + bob, s * .9, g8(mix(0, 20, day) | 0), night, false);
    wagon(ctx, w * .62, gy + m * .17 - bob, s, g8(mix(2, 30, day) | 0), night, true);
  }

  SCENES.road = {
    len: 900,
    rest: .8,
    init(el, st) {
      st.k = kit(el, {
        label: 'Black and white. A station wagon arriving at a mansion in fog; two men in a cluttered hall with a ping-pong table; a portrait of a lady with bullet holes appearing in it; a clapboard house in summer; a station wagon on a highway past motel signs, followed by another car.',
        kicker: 'It begins at the end',
        beats: [
          [.02, .14, 'The film opens with its last scene. A man drives through the fog to a mansion, to kill the man who lives there.'],
          [.17, .31, 'Clare Quilty, a playwright, comes out from under a dust sheet and offers him a game of ping-pong.'],
          [.34, .44, 'Quilty dies behind a painting.'],
          [.53, .66, 'A professor from Europe takes a room in a New Hampshire town. He stays for his landlady’s young daughter, and marries the mother to be near her.'],
          [.69, .9, 'When the mother dies he takes the girl from motel to motel across the country. One car stays behind them all the way. Quilty is driving it.'],
          [.93, 1.01, 'It ends on the painting. A last title says he died in prison, awaiting trial for murder.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .16, mansion], [.16, .33, hall], [.33, .46, portraitShot(0, 1)], [.46, .52, (c, ww, hh) => card(c, ww, hh, ['FOUR YEARS', 'EARLIER'], { size: .075 })], [.52, .68, house], [.68, .92, highway], [.92, 1, portraitShot(1, 1)]]);
      vig(ctx, w, h, .55);
      [.35, .37, .39, .41, .43, .448].forEach((at, i) => { if (cross(st, `g${i}`, p, at)) Sound.thump(120, .4); });
      st.k.beat(p);
    },
  };

  // Tyres on a long road, and the engine.
  Sound.beds.road = function () {
    return this.bed(1.6, (k) => {
      const [, f] = k.noise('bandpass', 700, .4, .08); k.lfo(f.frequency, .2, 120);
      k.osc('triangle', 62, .05); k.noise('lowpass', 150, .5, .1);
    });
  };
}

// Eyes Wide Shut (1999). Colour: blue night, gold light, one red. Six shots, cut with dips to black:
//   1 The party    a ballroom with a whole wall of small lights, couples waltzing, a Christmas tree
//   2 The street   a New York street at night, strung with lights; a man in a dark overcoat walks it alone
//   3 The gate     a taxi at the iron gates of a house in the country
//   4 The hall     one vanishing point: a ring of cloaked, masked figures round a man in red with a staff and a
//                  censer; more masks watching from a gallery. Then every mask turns to the camera
//   5 The pillow   a bedroom before dawn: a woman asleep, and on the pillow beside her a mask
//   6 The shop     a toy shop at Christmas; a couple talking, a child running ahead
// The masks are the old Venetian kinds, drawn my own way: a plain white face, a long nose, a gilded half-mask.
{
  const GOLD = sprite([[0, 'rgba(255,236,170,1)'], [.3, 'rgba(255,190,90,.6)'], [1, 'rgba(255,150,40,0)']]);
  const BULBS = ['#ff5a4a', '#ffd24a', '#5ad27a', '#5aa8ff', '#ff8ad2'];
  function mask(ctx, x, y, s, kind) {
    if (kind === 2) { ctx.fillStyle = '#d9a83a'; ctx.beginPath(); ctx.ellipse(x, y - s * .1, s * .5, s * .34, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#d9a83a'; ctx.lineWidth = s * .06; ctx.beginPath(); for (let i = -3; i <= 3; i++) { ctx.moveTo(x + i * s * .12, y - s * .36); ctx.lineTo(x + i * s * .2, y - s * (.95 - Math.abs(i) * .08)); } ctx.stroke(); }
    else { ctx.fillStyle = '#f2efe6'; ctx.beginPath(); ctx.ellipse(x, y, s * .46, s * .62, 0, 0, TAU); ctx.fill(); if (kind === 1) { poly(ctx, [[x - s * .12, y - s * .05], [x + s * .12, y - s * .05], [x + s * .04, y + s * .95], [x - s * .04, y + s * .95]]); ctx.fill(); } else { ctx.strokeStyle = '#b9a890'; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.moveTo(x - s * .12, y + s * .34); ctx.quadraticCurveTo(x, y + s * .4, x + s * .12, y + s * .34); ctx.stroke(); } }
    ctx.fillStyle = '#0a0606'; ctx.beginPath(); ctx.ellipse(x - s * .2, y - s * .12, s * .11, s * .06, .15, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + s * .2, y - s * .12, s * .11, s * .06, -.15, 0, TAU); ctx.fill();
  }
  // A figure in a hooded cloak, with a mask where the face would be.
  function cloaked(ctx, x, y, s, col, kind, kneel = 0) {
    const hh = s * (1 - kneel * .32);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - hh * 1.04); ctx.quadraticCurveTo(x + hh * .17, y - hh * .96, x + hh * .13, y - hh * .78); ctx.lineTo(x + hh * .26, y); ctx.lineTo(x - hh * .26, y); ctx.lineTo(x - hh * .13, y - hh * .78); ctx.quadraticCurveTo(x - hh * .17, y - hh * .96, x, y - hh * 1.04); ctx.fill();
    if (kind >= 0) mask(ctx, x, y - hh * .88, hh * .12, kind);
  }
  const lightsRow = (ctx, x0, x1, y, sag, n, r, t, seed = 0) => { for (let i = 0; i <= n; i++) { const u = i / n, x = mix(x0, x1, u), yy = y + Math.sin(u * Math.PI) * sag; ctx.fillStyle = BULBS[(i + seed) % 5]; ctx.globalAlpha = .7 + .3 * Math.sin(t * 2 + i * 1.7 + seed); ctx.beginPath(); ctx.arc(x, yy, r, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; };

  // ---- 1. The party ----
  function party(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .78, pan = k * w * .3;
    ctx.fillStyle = '#2a1a0c'; ctx.fillRect(0, 0, w, h);
    // the wall of lights: a curtain of small warm bulbs from ceiling to floor
    const g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, '#6a4416'); g.addColorStop(1, '#c98a2e'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, fy);
    for (let c = 0; c < 34; c++) for (let r = 0; r < 11; r++) { const x = ((c * w / 30 - pan * .5) % (w * 1.133) + w * 1.133) % (w * 1.133) - w * .05, y = (r + .5) * fy / 11 + (c % 2) * fy / 22, a = .55 + .45 * Math.sin(t * 1.5 + c * 2.1 + r * 1.3); ctx.globalAlpha = a; ctx.drawImage(GOLD, x - m * .014, y - m * .014, m * .028, m * .028); } ctx.globalAlpha = 1;
    // a tree at one side, columns, the floor
    const tx = w * .86 - pan * .7; ctx.fillStyle = '#12301c'; for (let i = 0; i < 6; i++) poly(ctx, [[tx - m * (.06 + i * .03), fy - m * (.5 - i * .09)], [tx, fy - m * (.66 - i * .09)], [tx + m * (.06 + i * .03), fy - m * (.5 - i * .09)]]) || ctx.fill(); for (let i = 0; i < 30; i++) { ctx.fillStyle = BULBS[i % 5]; ctx.beginPath(); ctx.arc(tx + (hash(i) - .5) * m * .3 * (hash(i + 3) + .1), fy - m * (.06 + hash(i + 3) * .5) * 1, m * .006, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 4; i++) { const x = ((i * w * .36 - pan) % (w * 1.44) + w * 1.44) % (w * 1.44) - w * .1; ctx.fillStyle = '#e6dcc4'; ctx.fillRect(x, 0, m * .05, fy); ctx.fillStyle = '#b9a880'; ctx.fillRect(x - m * .012, fy - m * .04, m * .074, m * .04); }
    const gf = ctx.createLinearGradient(0, fy, 0, h); gf.addColorStop(0, '#7a5220'); gf.addColorStop(1, '#2a1a0c'); ctx.fillStyle = gf; ctx.fillRect(0, fy, w, h);
    // the dancers: pairs turning, he in black, she in something pale
    for (let i = 0; i < 9; i++) { const x = ((hash(i + 2) * w * 1.4 + Math.sin(t * .3 + i) * w * .03 - pan * (.6 + hash(i) * .5)) % (w * 1.2) + w * 1.2) % (w * 1.2) - w * .1, y = fy + m * (.03 + hash(i + 6) * .16), s = m * (.2 + hash(i + 6) * .12), turn = Math.sin(t * .9 + i * 2); human(ctx, x - turn * s * .09, y, s, { color: '#0a0806' }); human(ctx, x + turn * s * .09, y, s * .93, { color: ['#e6dcc4', '#c9a0a8', '#a8b8d0'][i % 3], coat: 1 }); }
  }

  // ---- 2. The street ----
  function street(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78, pan = k * w * 1.5;
    sky(ctx, w, h, [[0, '#060a1c'], [1, '#1a2444']]);
    // brownstone fronts: dark blue walls, gold windows, shop fronts at street level with awnings
    for (let i = 0; i < 9; i++) {
      const bw = w * .28, x = ((i * bw - pan * .8) % (bw * 9) + bw * 9) % (bw * 9) - bw; if (x > w) continue;
      ctx.fillStyle = ['#141c36', '#1a2240', '#10182e'][i % 3]; ctx.fillRect(x, h * (.04 + hash(i) * .08), bw - 3, gy);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const lit = hash(i * 13 + r * 5 + c) > .5; ctx.fillStyle = lit ? '#f0c060' : '#0a0e1e'; ctx.fillRect(x + bw * (.12 + c * .3), h * (.16 + r * .11), bw * .16, h * .07); }
      ctx.fillStyle = '#f6d890'; ctx.fillRect(x + bw * .06, gy - h * .17, bw * .86, h * .17); ctx.fillStyle = '#141c36'; ctx.fillRect(x + bw * .42, gy - h * .15, bw * .14, h * .15);
      ctx.fillStyle = ['#8a1f17', '#1f4a34', '#22346a'][i % 3]; poly(ctx, [[x + bw * .02, gy - h * .19], [x + bw * .96, gy - h * .19], [x + bw * .9, gy - h * .24], [x + bw * .08, gy - h * .24]]); ctx.fill();
      glow(ctx, x + bw * .5, gy - h * .08, bw * .6, [255, 200, 110], .2);
      lightsRow(ctx, x + bw * .04, x + bw * .94, gy - h * .26, m * .02, 12, m * .006, t, i);
    }
    // strings of lights across the street, a lamp post, wet road
    for (let i = 0; i < 3; i++) lightsRow(ctx, ((i * w * .5 - pan * 1.1) % (w * 1.5) + w * 1.5) % (w * 1.5) - w * .5, ((i * w * .5 - pan * 1.1) % (w * 1.5) + w * 1.5) % (w * 1.5), h * .12, m * .06, 16, m * .007, t, i * 3);
    ctx.fillStyle = '#0a0e1c'; ctx.fillRect(0, gy, w, h); for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(246,216,144,.1)'; const x = ((i * w * .14 - pan * .8) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .1; ctx.fillRect(x, gy + m * .06, w * .07, h * .2); }
    // a yellow cab goes by the other way
    const cx = ((w * 1.3 - k * w * 2.6) % (w * 1.6) + w * 1.6) % (w * 1.6) - w * .3, cy = gy + m * .15, cs = m * .16;
    ctx.fillStyle = '#e8b420'; ctx.fillRect(cx - cs, cy - cs * .34, cs * 2, cs * .24); poly(ctx, [[cx - cs * .5, cy - cs * .34], [cx - cs * .34, cy - cs * .58], [cx + cs * .4, cy - cs * .58], [cx + cs * .6, cy - cs * .34]]); ctx.fill(); ctx.fillStyle = '#1a2240'; ctx.fillRect(cx - cs * .3, cy - cs * .54, cs * .66, cs * .18); ctx.fillStyle = '#fff'; ctx.fillRect(cx - cs * .1, cy - cs * .66, cs * .2, cs * .07); ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.arc(cx - cs * .6, cy - cs * .1, cs * .14, 0, TAU); ctx.arc(cx + cs * .6, cy - cs * .1, cs * .14, 0, TAU); ctx.fill(); glow(ctx, cx - cs, cy - cs * .2, cs * .7, [255, 240, 200], .5);
    // him: collar up, hands in his pockets, in the middle of the frame while the street slides by
    human(ctx, w * .5, gy + m * .07, m * .3, { color: '#05060c', coat: .9, walk: k * 16 });
    // steam from a grating
    for (let j = 0; j < 5; j++) { const a = (t * .2 + j / 5) % 1, x = ((w * .9 - pan) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * .2, d = m * (.04 + a * .12); ctx.fillStyle = `rgba(200,210,230,${.18 * (1 - a)})`; ctx.beginPath(); ctx.arc(x + a * m * .04, gy + m * .1 - a * m * .3, d, 0, TAU); ctx.fill(); }
  }

  // ---- 3. The gate ----
  function gate(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8;
    sky(ctx, w, h, [[0, '#04060f'], [1, '#141c36']]); flecks(ctx, w, h, { n: 80, seed: 8, color: '#cfd8ff', bottom: .5, alpha: .6 });
    // the house at the end of the drive: a long front, every window lit
    const hx = w / 2, hw = Math.min(w * .5, m * .8), hy = gy - m * .14; ctx.fillStyle = '#0c1226'; ctx.fillRect(hx - hw / 2, hy - m * .16, hw, m * .16); [-.42, 0, .42].forEach((o) => { ctx.fillRect(hx + o * hw - hw * .07, hy - m * .26, hw * .14, m * .26); poly(ctx, [[hx + o * hw - hw * .08, hy - m * .26], [hx + o * hw, hy - m * .34], [hx + o * hw + hw * .08, hy - m * .26]]); ctx.fill(); });
    ctx.fillStyle = '#f0c060'; for (let r = 0; r < 2; r++) for (let i = 0; i < 15; i++) ctx.fillRect(hx - hw * .46 + i * hw * .063, hy - m * (.13 - r * .07), hw * .028, m * .04); glow(ctx, hx, hy - m * .06, hw * .8, [255, 200, 110], .25);
    for (let i = 0; i < 14; i++) { const x = hash(i) * w; ctx.fillStyle = '#060a16'; ctx.beginPath(); ctx.ellipse(x, hy - m * .06 * hash(i + 2), m * .1, m * .2, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#080c18'; ctx.fillRect(0, hy, w, h); ctx.fillStyle = '#1a2240'; poly(ctx, [[hx - m * .02, hy], [hx + m * .02, hy], [hx + m * .3, h], [hx - m * .3, h]]); ctx.fill();
    // the gates, their piers and lamps; two men waiting behind them
    const gw = Math.min(w * .5, m * .8), open = smooth(seg(k, .6, 1));
    for (let side = -1; side <= 1; side += 2) { const px = hx + side * gw / 2; ctx.fillStyle = '#20263a'; ctx.fillRect(px - m * .04, gy - m * .5, m * .08, m * .5 + h); ctx.fillStyle = '#f6d890'; ctx.beginPath(); ctx.arc(px, gy - m * .54, m * .03, 0, TAU); ctx.fill(); glow(ctx, px, gy - m * .54, m * .24, [255, 216, 144], .4);
      ctx.save(); ctx.translate(px - side * m * .04, 0); ctx.transform(1 - open * .7, 0, 0, 1, 0, 0); ctx.strokeStyle = '#04060c'; ctx.lineWidth = m * .008; ctx.beginPath(); for (let i = 0; i <= 9; i++) { const x = -side * i * (gw / 2 - m * .04) / 9; ctx.moveTo(x, gy + m * .08); ctx.lineTo(x, gy - m * (.4 + Math.sin(i / 9 * Math.PI * .5) * .1)); } ctx.moveTo(0, gy - m * .1); ctx.lineTo(-side * (gw / 2 - m * .04), gy - m * .1); ctx.moveTo(0, gy - m * .36); ctx.lineTo(-side * (gw / 2 - m * .04), gy - m * .36); ctx.stroke(); ctx.restore(); }
    human(ctx, hx - m * .1, gy + m * .02, m * .2, { color: '#04060c', coat: .6 }); human(ctx, hx + m * .12, gy + m * .02, m * .21, { color: '#04060c', coat: .6 });
    // the taxi, lights on, nose to the gates
    const cs = m * .22, cx = hx, cy = h * 1.0; ctx.fillStyle = '#e8b420'; ctx.fillRect(cx - cs * .7, cy - cs * .7, cs * 1.4, cs * .7); ctx.fillStyle = '#b98a10'; ctx.fillRect(cx - cs * .56, cy - cs * 1.05, cs * 1.12, cs * .38); ctx.fillStyle = '#141c36'; ctx.fillRect(cx - cs * .48, cy - cs * .98, cs * .96, cs * .26); ctx.fillStyle = '#ff4a3a'; ctx.fillRect(cx - cs * .66, cy - cs * .56, cs * .16, cs * .08); ctx.fillRect(cx + cs * .5, cy - cs * .56, cs * .16, cs * .08); ctx.fillStyle = '#fff'; ctx.fillRect(cx - cs * .14, cy - cs * 1.14, cs * .28, cs * .09);
  }

  // ---- 4. The hall ----
  function hall(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, fy = h * .66;
    zoomTo(ctx, w, h, .5, .56, 1 + k * .16);
    ctx.fillStyle = '#0c0604'; ctx.fillRect(-w, -h, w * 3, h * 3);
    glow(ctx, cx, h * .5, m * .9, [255, 150, 60], .22);
    // three horseshoe arches at the back, a gallery over them, and the watchers along its rail
    const aw = Math.min(w * .24, m * .36);
    for (let i = -1; i <= 1; i++) { const x = cx + i * aw * 1.1; ctx.fillStyle = '#3a1c0c'; ctx.fillRect(x - aw * .5, h * .3, aw, fy - h * .3); ctx.fillStyle = '#c9843a'; ctx.beginPath(); ctx.moveTo(x - aw * .34, fy); ctx.lineTo(x - aw * .34, h * .46); ctx.arc(x, h * .46, aw * .38, Math.PI * .85, Math.PI * .15); ctx.lineTo(x + aw * .34, fy); ctx.fill(); ctx.fillStyle = '#e8b060'; ctx.beginPath(); ctx.arc(x, h * .46, aw * .2, 0, TAU); ctx.fill(); glow(ctx, x, h * .46, aw * .7, [255, 190, 100], .3); }
    ctx.fillStyle = '#1c0e06'; ctx.fillRect(0, h * .26, w, h * .05); ctx.fillStyle = '#2a160a'; for (let x = 0; x < w; x += m * .03) ctx.fillRect(x, h * .2, m * .01, h * .06); ctx.fillRect(0, h * .19, w, h * .012);
    for (let i = 0; i < 13; i++) { const x = w * (.04 + i * .077); cloaked(ctx, x, h * .27, m * .15, '#050303', i % 3); }
    // the floor, and the red carpet laid in a circle on it
    const gf = ctx.createLinearGradient(0, fy, 0, h); gf.addColorStop(0, '#4a2a14'); gf.addColorStop(1, '#140a06'); ctx.fillStyle = gf; ctx.fillRect(0, fy, w, h);
    const rx = Math.min(w * .36, m * .58), ry = rx * .26, cy = fy + m * .12;
    ctx.fillStyle = '#8a1410'; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#b01c14'; ctx.beginPath(); ctx.ellipse(cx, cy, rx * .86, ry * .86, 0, 0, TAU); ctx.fill();
    // the ring: black cloaks, kneeling at first, then standing. Far side first, then the man in red, then the near side.
    const rise = smooth(seg(k, .2, .45)), found = smooth(seg(k, .68, .9)), N = 14;
    const ring = (i) => { const a = i / N * TAU + .22, far = Math.sin(a) < 0, x = cx + Math.cos(a) * rx * mix(.92, 1.18, found), y = cy + Math.sin(a) * ry * mix(.92, 1.18, found), s = m * (.2 + (Math.sin(a) + 1) * .05); return { x, y, s, far }; };
    for (let i = 0; i < N; i++) { const r = ring(i); if (r.far) cloaked(ctx, r.x, r.y, r.s, '#060404', i % 3, 1 - rise); }
    const rs = m * .27; cloaked(ctx, cx, cy, rs, '#a0140e', 0);
    ctx.strokeStyle = '#d9a83a'; ctx.lineWidth = rs * .02; ctx.beginPath(); const tap = Math.abs(Math.sin(k * 40)) * rs * .03; ctx.moveTo(cx + rs * .3, cy - tap); ctx.lineTo(cx + rs * mix(.3, .1, found), cy - rs * 1.1 - tap); ctx.stroke();
    const sw = Math.sin(t * 1.6) * .5, cxs = cx - rs * .3 + Math.sin(sw) * rs * .4, cys = cy - rs * .3 + Math.cos(sw) * rs * .1; ctx.strokeStyle = '#d9a83a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cx - rs * .14, cy - rs * .6); ctx.lineTo(cxs, cys); ctx.stroke(); ctx.fillStyle = '#d9a83a'; ctx.beginPath(); ctx.arc(cxs, cys, rs * .035, 0, TAU); ctx.fill();
    for (let j = 0; j < 6; j++) { const a = (t * .16 + j / 6) % 1; ctx.fillStyle = `rgba(230,220,210,${.16 * (1 - a)})`; ctx.beginPath(); ctx.arc(cxs + Math.sin(a * 6 + j) * rs * .1, cys - a * rs * 1.2, rs * (.04 + a * .14), 0, TAU); ctx.fill(); }
    for (let i = 0; i < N; i++) { const r = ring(i); if (!r.far) cloaked(ctx, r.x, r.y, r.s, '#020101', found > .5 ? i % 3 : -1, 1 - rise); }
    // he stands outside the ring, nearest to us; at the end he is alone in the open
    cloaked(ctx, cx + rx * .1, h * 1.08, m * .42, '#000', -1);
  }

  // ---- 5. The pillow ----
  function pillow(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    zoomTo(ctx, w, h, .64, .52, 1 + smooth(k) * 1.1);
    sky(ctx, w, h, [[0, '#0a1230'], [1, '#1a2a5a']]);
    // a window with its blind half down, blue light through it; the headboard; the bed
    ctx.fillStyle = '#3a5aa8'; ctx.fillRect(w * .08, h * .08, w * .2, h * .34); ctx.fillStyle = '#16224a'; ctx.fillRect(w * .08, h * .08, w * .2, h * .12); ctx.fillStyle = '#0a1230'; ctx.fillRect(w * .178, h * .08, 3, h * .34);
    ctx.fillStyle = 'rgba(90,130,220,.14)'; poly(ctx, [[w * .08, h * .2], [w * .28, h * .2], [w * .8, h], [w * .2, h]]); ctx.fill();
    ctx.fillStyle = '#101a3a'; ctx.fillRect(w * .26, h * .3, w * .62, h * .2);
    ctx.fillStyle = '#5a78c0'; ctx.fillRect(w * .22, h * .56, w * .7, h * .5); ctx.fillStyle = '#42609e'; ctx.fillRect(w * .22, h * .66, w * .7, h * .4);
    // two pillows. On hers, her head and her hair. On his, the mask, looking at the ceiling.
    const pw = w * .26, py = h * .5;
    ctx.fillStyle = '#b9c8ee'; ctx.beginPath(); ctx.ellipse(w * .4, py, pw * .5, m * .07, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(w * .72, py, pw * .5, m * .07, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#c98a4a'; ctx.beginPath(); ctx.ellipse(w * .4, py - m * .01, m * .09, m * .055, .2, 0, TAU); ctx.fill(); ctx.fillStyle = '#e8cdb8'; ctx.beginPath(); ctx.ellipse(w * .415, py + m * .005, m * .045, m * .05, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#5a78c0'; ctx.beginPath(); ctx.ellipse(w * .42, h * .63, w * .15, m * .06 + Math.sin(t * .9) * m * .004, 0, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(w * .72, py - m * .01); ctx.rotate(.3); mask(ctx, 0, 0, m * .075, 0); ctx.restore();
  }

  // ---- 6. The shop ----
  function shop(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8, pan = k * w * .4;
    ctx.fillStyle = '#f2e2c0'; ctx.fillRect(0, 0, w, h);
    // shelves to the ceiling: bears, boxes, balls; garlands with lights over the aisle
    for (let r = 0; r < 4; r++) { const y = h * (.2 + r * .15); ctx.fillStyle = '#b9824a'; ctx.fillRect(0, y, w, m * .012); for (let i = 0; i < 26; i++) { const x = ((i * w * .05 - pan * (.5 + r * .1)) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .15, kind = (i + r) % 4, s = m * .05; if (kind === 0) { ctx.fillStyle = '#a8703a'; ctx.beginPath(); ctx.arc(x, y - s * .5, s * .5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x, y - s * 1.15, s * .34, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x - s * .26, y - s * 1.42, s * .13, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + s * .26, y - s * 1.42, s * .13, 0, TAU); ctx.fill(); } else if (kind === 1) { ctx.fillStyle = BULBS[i % 5]; ctx.fillRect(x - s * .5, y - s * 1.1, s, s * 1.1); ctx.fillStyle = '#fff'; ctx.fillRect(x - s * .08, y - s * 1.1, s * .16, s * 1.1); } else if (kind === 2) { ctx.fillStyle = BULBS[(i + 2) % 5]; ctx.beginPath(); ctx.arc(x, y - s * .5, s * .5, 0, TAU); ctx.fill(); } else { ctx.fillStyle = '#d0384a'; ctx.fillRect(x - s * .6, y - s * .5, s * 1.2, s * .5); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.arc(x - s * .34, y, s * .16, 0, TAU); ctx.arc(x + s * .34, y, s * .16, 0, TAU); ctx.fill(); } } }
    ctx.fillStyle = '#1f5a34'; for (let x = -m * .1; x < w + m * .1; x += m * .05) { ctx.beginPath(); ctx.arc(x, h * .06 + Math.sin(x / w * Math.PI * 4) * m * .02, m * .04, 0, TAU); ctx.fill(); } lightsRow(ctx, 0, w, h * .09, 0, 30, m * .007, t);
    ctx.fillStyle = '#d6b98a'; ctx.fillRect(0, fy, w, h);
    // other shoppers, then the two of them, face to face, and the child a few steps ahead
    for (let i = 0; i < 6; i++) human(ctx, ((hash(i + 3) * w * 1.3 - pan * .9 + t * 6 * (i % 2 ? 1 : -1)) % (w * 1.2) + w * 1.2) % (w * 1.2) - w * .1, fy + m * .02, m * .24, { color: ['#7a6a5a', '#5a6a7a', '#8a5a5a'][i % 3], coat: .6, walk: t * .7 + i, dir: i % 2 ? 1 : -1 });
    const s = m * .36; human(ctx, w * .44, fy + m * .1, s, { color: '#14161c', coat: .9 }); human(ctx, w * .56, fy + m * .1, s * .96, { color: '#3a2a1c', coat: 1, dir: -1 }); ctx.fillStyle = '#c98a4a'; ctx.beginPath(); ctx.arc(w * .56, fy + m * .1 - s * .96 * .93, s * .09, Math.PI, TAU); ctx.fill();
    human(ctx, w * mix(.66, .86, smooth(k)), fy + m * .08, s * .55, { color: '#b03a4a', coat: 1, walk: k * 8 });
  }

  SCENES.fidelio = {
    len: 960,
    rest: .6,
    init(el, st) {
      st.k = kit(el, {
        label: 'Couples waltzing in front of a wall of small golden lights; a man in a dark overcoat walking a New York street at night past lit shop windows; a taxi at the gates of a country house; a ring of cloaked and masked figures round a man in red, watched by more masks from a gallery; a mask lying on a pillow beside a sleeping woman; a toy shop at Christmas.',
        kicker: 'A dream story',
        readout: ['Password'],
        beats: [
          [.02, .18, 'New York, just before Christmas. A doctor and his wife go to a party. The next night she tells him about a man she once wanted, and he goes out and walks.'],
          [.22, .38, 'The streets he walks were built at Pinewood Studios, outside London. There are Christmas lights in almost every scene.'],
          [.41, .49, 'A pianist gives him an address in the country, and the word that opens the gate.'],
          [.52, .66, 'Inside, everyone is masked and cloaked. A man in red walks a circle with a staff and a censer.'],
          [.67, .75, 'He is not supposed to be there. They know.'],
          [.78, .89, 'He comes home before dawn. The mask he wore is lying on the pillow beside his sleeping wife.'],
          [.92, 1.01, 'The last scene is in a toy shop. She tells him what they must do as soon as possible, in one word, and the film ends.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .2, party], [.2, .4, street], [.4, .5, gate], [.5, .76, hall], [.76, .91, pillow], [.91, 1, shop]]);
      vig(ctx, w, h, .5);
      st.k.read(0, p < .41 ? 'not yet given' : 'Fidelio');
      if (cross(st, 'chant', p, .53) && Sound.live()) [0, 1.6, 3.2].forEach((d, i) => Sound.vowel(Sound.master, [82.4, 73.4, 82.4][i], 1.5, .07, Sound.ctx.currentTime + d));
      st.k.beat(p);
    },
  };

  // One low piano string, struck slowly and left to ring, in a quiet room.
  Sound.beds.fidelio = function () {
    return this.bed(1.5, (k) => {
      k.noise('lowpass', 180, .4, .05);
      let i = 0;
      k.every(2200, () => { this.pluck(k.out, i++ % 4 === 3 ? 103.8 : 110, .32); });
    });
  };
}

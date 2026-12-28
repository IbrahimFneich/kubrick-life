// Barry Lyndon (1975). Colour, like paintings of its century. The film's habit is the scene's: every shot starts
// close on a detail and pulls back, slowly, until the people are small in a large, still picture.
//   1 The first duel   two men with pistols in a wide green country, under a big sky; one falls
//   2 The redcoats     a red line walks across a field into the fire of a blue one, and closes up as men drop
//   3 The card table   night: five people at cards, lit by nothing but the candles on the table
//   4 The house        a great house, its lawn and its lake; a couple on the grass, a carriage on the drive
//   5 The barn         the last duel: shafts of light, pigeons, a man who fires into the ground and one who does not
//   6 The epilogue     the film's closing card
{
  const FLAME = sprite([[0, 'rgba(255,250,220,1)'], [.3, 'rgba(255,196,90,.7)'], [1, 'rgba(255,120,20,0)']]);
  const PUFF = sprite([[0, 'rgba(240,238,228,.85)'], [.5, 'rgba(240,238,228,.3)'], [1, 'rgba(240,238,228,0)']]);
  const cloud = (ctx, x, y, s, a = 1) => { for (let i = 0; i < 7; i++) { ctx.fillStyle = `rgba(${250 - i * 4},${246 - i * 5},${232 - i * 6},${a})`; ctx.beginPath(); ctx.ellipse(x + (i - 3) * s * .36, y - Math.sin(i * 1.4 + 1) * s * .2, s * .46, s * .28, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = `rgba(170,176,186,${a * .5})`; ctx.beginPath(); ctx.ellipse(x, y + s * .2, s * 1.3, s * .1, 0, 0, TAU); ctx.fill(); };
  const tree = (ctx, x, y, s, cols) => { ctx.fillStyle = '#3a2c1a'; ctx.fillRect(x - s * .03, y - s * .4, s * .06, s * .4); for (let j = 0; j < 7; j++) { ctx.fillStyle = cols[j % cols.length]; ctx.beginPath(); ctx.arc(x + Math.cos(j * 1.3) * s * .2, y - s * (.6 + Math.sin(j * 1.9) * .18), s * .22, 0, TAU); ctx.fill(); } };
  const GREENS = ['#3f5a2e', '#4d6a36', '#35502a'], OLIVE = ['#5a6a3a', '#6a7a44', '#4a5a30'];
  const paintedSky = (ctx, w, h, hy) => { sky(ctx, w, h, [[0, '#7f9ab8'], [.6, '#c5d3d8'], [1, '#ece4cc']], 0, hy); };
  // A gentleman of the period: coat, tricorn, and optionally a pistol arm held out straight.
  function gent(ctx, x, y, s, col, { dir = 1, aim = 0, hat = 'tricorn', walk = null } = {}) {
    human(ctx, x, y, s, { color: col, coat: .8, hat, dir, walk });
    if (aim) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * .05); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + dir * s * .06, y - s * .78); ctx.lineTo(x + dir * s * .36, y - s * mix(.5, .8, aim)); ctx.stroke(); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(x + dir * s * .36 - (dir < 0 ? s * .12 : 0), y - s * mix(.5, .8, aim) - s * .02, s * .12, s * .035); }
  }

  // ---- 1. The first duel ----
  function duel(ctx, w, h, k, t) {
    const m = Math.min(w, h), hy = h * .56;
    zoomTo(ctx, w, h, .5, .7, mix(4.6, 1, smooth(k)));
    paintedSky(ctx, w, h, hy); cloud(ctx, w * .24, h * .2, m * .2); cloud(ctx, w * .72, h * .3, m * .26); cloud(ctx, w * .5, h * .1, m * .12, .8);
    ridge(ctx, w, h, hy, h * .1, 2, 3, '#8fa4a0'); ridge(ctx, w, h, hy + h * .03, h * .07, 3, 8, '#7a9470');
    const g = ctx.createLinearGradient(0, hy, 0, h); g.addColorStop(0, '#7f9a5c'); g.addColorStop(1, '#4f6a34'); ctx.fillStyle = g; ctx.fillRect(0, hy + h * .05, w, h);
    // hedges, a river, a dry-stone wall across the foreground
    for (let i = 0; i < 6; i++) { ctx.fillStyle = '#56703c'; ctx.fillRect(0, hy + h * (.07 + i * .035), w, 2); }
    ctx.fillStyle = '#c9d6d2'; ctx.beginPath(); ctx.moveTo(0, h * .66); ctx.quadraticCurveTo(w * .3, h * .62, w * .44, h * .66); ctx.quadraticCurveTo(w * .7, h * .72, w, h * .64); ctx.lineTo(w, h * .655); ctx.quadraticCurveTo(w * .7, h * .735, w * .44, h * .675); ctx.quadraticCurveTo(w * .3, h * .635, 0, h * .675); ctx.fill();
    [.08, .2, .86, .94].forEach((fx, i) => tree(ctx, w * fx, h * (.72 + (i % 2) * .04), m * (.34 + (i % 3) * .06), GREENS));
    ctx.fillStyle = '#8a8676'; for (let x = 0; x < w; x += m * .022) ctx.fillRect(x, h * .88 + Math.sin(x * .05) * 3 - hash(x) * m * .012, m * .02, m * .04);
    // the two principals, a second behind each; the shot, the smoke, the fall
    const s = m * .075, y = h * .74, fire = seg(k, .58, .62), fall = smooth(seg(k, .64, .76));
    gent(ctx, w / 2 - m * .13, y, s, '#2a3550', { aim: c01(k * 2.2) }); gent(ctx, w / 2 - m * .2, y - m * .01, s * .95, '#3a3026');
    ctx.save(); ctx.translate(w / 2 + m * .13, y); ctx.rotate(fall * 1.45); gent(ctx, 0, 0, s, '#6a2a22', { dir: -1, aim: c01(k * 2.2) * (1 - fall) }); ctx.restore();
    gent(ctx, w / 2 + m * .2, y - m * .01, s * .95, '#3a3026', { dir: -1 });
    if (fire > 0) { const d = s * (.5 + fire * 1.5); ctx.globalAlpha = 1 - seg(k, .62, .8); ctx.drawImage(PUFF, w / 2 - m * .1 - d * .3, y - s * .9 - d, d * 2, d * 2); ctx.globalAlpha = 1; }
  }

  // ---- 2. The redcoats ----
  function redcoats(ctx, w, h, k, t) {
    const m = Math.min(w, h), hy = h * .5, gy = h * .78;
    zoomTo(ctx, w, h, .34, .74, mix(2.6, 1, smooth(c01(k * 1.6))));
    paintedSky(ctx, w, h, hy); cloud(ctx, w * .7, h * .16, m * .24); cloud(ctx, w * .2, h * .28, m * .18, .9);
    ridge(ctx, w, h, hy, h * .08, 2.4, 5, '#8a9c8a'); [.04, .14, .93].forEach((fx, i) => tree(ctx, w * fx, hy + h * .06, m * (.2 + i * .04), OLIVE));
    const g = ctx.createLinearGradient(0, hy, 0, h); g.addColorStop(0, '#8f9a5a'); g.addColorStop(1, '#5c6436'); ctx.fillStyle = g; ctx.fillRect(0, hy + h * .04, w, h);
    // the other side: a blue-and-white line at the far edge of the field, firing by ranks
    for (let i = 0; i < 22; i++) { const x = w * (.72 + (i % 11) * .024), y = h * (.62 + Math.floor(i / 11) * .012); human(ctx, x, y, m * .05, { color: i % 2 ? '#dfe3e8' : '#3a4a7a', hat: 'tricorn', dir: -1, rifle: 'aim' }); }
    for (let i = 0; i < 6; i++) { const u = (k * 5 + i / 6) % 1, d = m * (.03 + u * .1); ctx.globalAlpha = (1 - u) * .9; ctx.drawImage(PUFF, w * (.7 - u * .05) + (i % 3) * w * .07 - d, h * .6 - d - u * m * .04, d * 2, d * 2); } ctx.globalAlpha = 1;
    // the red line: two ranks, a drummer, the colours; it walks into the fire and closes on the centre
    const adv = k * w * .3, hs = m * .12;
    for (let i = 0; i < 26; i++) {
      const end = .25 + hash(i + 9) * 1.4, alive = k < end, rank = i % 2, col = Math.floor(i / 2), shut = alive ? 0 : 0;
      const x = w * .1 + col * hs * .42 + (alive ? adv : end * w * .3) - rank * hs * .12, y = gy + rank * m * .03, dn = smooth(seg(k, end, end + .04));
      ctx.save(); ctx.translate(x, y + shut); ctx.rotate(-dn * 1.5); human(ctx, 0, 0, hs, { color: dn > .5 ? '#7a1a14' : '#b3261e', hat: 'tricorn', rifle: 'slope', walk: alive ? k * 16 + i * .5 : null }); if (dn < .5) { ctx.fillStyle = '#efe6d0'; ctx.fillRect(-hs * .09, -hs * .8, hs * .18, hs * .03); ctx.fillRect(-hs * .02, -hs * .8, hs * .035, hs * .3); } ctx.restore();
    }
    const fx = w * .1 + adv + hs * 2.6; ctx.fillStyle = '#3a2c1a'; ctx.fillRect(fx, gy - hs * 2.1, 2.5, hs * 2.1); ctx.fillStyle = '#b3261e'; poly(ctx, [[fx, gy - hs * 2.1], [fx + hs * .9, gy - hs * (2 + Math.sin(t * 3) * .04)], [fx + hs * .86, gy - hs * 1.5], [fx, gy - hs * 1.56]]); ctx.fill(); ctx.fillStyle = '#2a3a7a'; ctx.fillRect(fx, gy - hs * 2.1, hs * .34, hs * .24);
    human(ctx, w * .1 + adv - hs * .6, gy + m * .02, hs * .8, { color: '#d9b04a', hat: 'tricorn', walk: k * 16 }); ctx.fillStyle = '#efe6d0'; ctx.fillRect(w * .1 + adv - hs * .5, gy + m * .02 - hs * .46, hs * .18, hs * .16);
  }

  // ---- 3. The card table ----
  function cards(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, ty = h * .64, rx = Math.min(w * .34, m * .52);
    zoomTo(ctx, w, h, .5, (ty - m * .2) / h, mix(6, 1, smooth(k)));
    ctx.fillStyle = '#070503'; ctx.fillRect(-w, -h, w * 3, h * 3);
    glow(ctx, cx, ty - m * .12, rx * 2.2, [255, 170, 70], .3);
    // a tall gilt mirror and a tapestry, half lost in the dark
    ctx.fillStyle = '#1c130a'; ctx.fillRect(cx - rx * 1.5, h * .1, rx * .7, h * .5); ctx.fillRect(cx + rx * .9, h * .14, rx * .5, h * .4); ctx.strokeStyle = '#5a4018'; ctx.lineWidth = 3; ctx.strokeRect(cx + rx * .9, h * .14, rx * .5, h * .4);
    // far side of the table: three players, powdered, wigged, lit from below
    const face = (x, y, s, coat, wig) => { ctx.fillStyle = coat; ctx.beginPath(); ctx.ellipse(x, y, s * .5, s * .7, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = '#efe6d2'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .3); ctx.fillStyle = wig; ctx.beginPath(); ctx.ellipse(x, y - s * .98, s * .3, s * .3, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#f6e6cc'; ctx.beginPath(); ctx.ellipse(x, y - s * .9, s * .2, s * .25, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#3a2418'; [[-.07, .93, .02], [.07, .93, .02], [.1, .82, .013]].forEach(([ox, oy, rr]) => { ctx.beginPath(); ctx.arc(x + ox * s, y - s * oy, s * rr, 0, TAU); ctx.fill(); }); ctx.fillStyle = '#b0503a'; ctx.fillRect(x - s * .04, y - s * .78, s * .08, s * .016); };
    face(cx - rx * .62, ty - m * .04, m * .22, '#5a1f1a', '#d8d4c8'); face(cx, ty - m * .06, m * .22, '#1f2f4a', '#c9c2b0'); face(cx + rx * .62, ty - m * .04, m * .22, '#6a5220', '#e2ddd0');
    ctx.fillStyle = '#1c4a34'; ctx.beginPath(); ctx.ellipse(cx, ty, rx, rx * .22, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#0e2a1e'; ctx.beginPath(); ctx.ellipse(cx, ty + m * .03, rx, rx * .22, 0, 0, Math.PI); ctx.fill();
    // cards, coins, and three candlesticks: the only light there is
    for (let i = 0; i < 22; i++) { const a = hash(i) * TAU, d = Math.sqrt(hash(i + 3)) * .8, x = cx + Math.cos(a) * rx * d, y = ty + Math.sin(a) * rx * .2 * d; if (i % 3) { ctx.fillStyle = '#e8c860'; ctx.beginPath(); ctx.ellipse(x, y, m * .008, m * .004, 0, 0, TAU); ctx.fill(); } else { ctx.save(); ctx.translate(x, y); ctx.rotate(hash(i + 7) * 3); ctx.fillStyle = '#f2ead6'; ctx.fillRect(-m * .016, -m * .006, m * .032, m * .012); ctx.restore(); } }
    [-.42, 0, .42].forEach((o, j) => { const x = cx + o * rx, y = ty - m * .01 + Math.abs(o) * m * .02; ctx.fillStyle = '#c9a44a'; ctx.fillRect(x - m * .006, y - m * .16, m * .012, m * .16); ctx.fillRect(x - m * .06, y - m * .16, m * .12, m * .008); ctx.beginPath(); ctx.ellipse(x, y, m * .03, m * .008, 0, 0, TAU); ctx.fill(); [-.054, 0, .054].forEach((c, q) => { const fx = x + c * m, fy = y - m * (c ? .2 : .23), fl = 1 + .12 * Math.sin(t * 11 + j * 2 + q); ctx.fillStyle = '#efe6d0'; ctx.fillRect(fx - m * .005, fy, m * .01, m * (c ? .04 : .07)); ctx.drawImage(FLAME, fx - m * .016 * fl, fy - m * .05 * fl, m * .032 * fl, m * .056 * fl); }); glow(ctx, x, y - m * .24, m * .2, [255, 190, 90], .3); });
    // near side: two backs, black against the table
    [-.3, .34].forEach((o) => { const x = cx + o * rx, s = m * .34; ctx.fillStyle = '#040302'; ctx.beginPath(); ctx.ellipse(x, h * 1.02, s * .46, s * .8, 0, Math.PI, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, h * 1.02 - s * .98, s * .2, s * .22, 0, 0, TAU); ctx.fill(); ctx.fillRect(x - s * .03, h * 1.02 - s * .8, s * .06, s * .2); });
  }

  // ---- 4. The house ----
  function house(ctx, w, h, k, t) {
    const m = Math.min(w, h), hy = h * .5;
    zoomTo(ctx, w, h, .34, .78, mix(5, 1, smooth(k)));
    paintedSky(ctx, w, h, hy); cloud(ctx, w * .2, h * .16, m * .26); cloud(ctx, w * .64, h * .1, m * .2); cloud(ctx, w * .86, h * .3, m * .22, .9);
    ridge(ctx, w, h, hy, h * .05, 2, 4, '#8fa79a');
    [.03, .1, .17, .83, .9, .97].forEach((fx, i) => tree(ctx, w * fx, hy + h * .1, m * (.3 + (i % 3) * .05), GREENS));
    // the house: a centre block with a portico and a wing either side, in pale stone
    const cx = w / 2, bw = Math.min(w * .56, m * .96), by = hy + h * .09, bh = m * .15;
    ctx.fillStyle = '#d9ccaa'; ctx.fillRect(cx - bw / 2, by - bh, bw, bh); ctx.fillStyle = '#e6dab8'; ctx.fillRect(cx - bw * .17, by - bh * 1.24, bw * .34, bh * 1.24);
    ctx.fillStyle = '#b8aa88'; poly(ctx, [[cx - bw * .19, by - bh * 1.24], [cx, by - bh * 1.62], [cx + bw * .19, by - bh * 1.24]]); ctx.fill(); ctx.fillRect(cx - bw / 2, by - bh * 1.04, bw, bh * .05);
    ctx.fillStyle = '#f2ead0'; for (let i = 0; i < 6; i++) ctx.fillRect(cx - bw * .15 + i * bw * .056, by - bh * 1.2, bw * .014, bh * 1.2);
    ctx.fillStyle = '#5a5648'; for (let r = 0; r < 2; r++) for (let i = 0; i < 20; i++) { const x = cx - bw * .47 + i * bw * .049; if (Math.abs(x + bw * .008 - cx) < bw * .17) continue; ctx.fillRect(x, by - bh * (.86 - r * .44), bw * .016, bh * .3); }
    const g = ctx.createLinearGradient(0, by, 0, h); g.addColorStop(0, '#86a060'); g.addColorStop(1, '#55703a'); ctx.fillStyle = g; ctx.fillRect(0, by, w, h);
    // the lake, with the house upside down in it, and the drive round it
    ctx.fillStyle = '#b9c9c6'; ctx.beginPath(); ctx.ellipse(cx + w * .16, h * .82, w * .3, h * .07, 0, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(217,204,170,.5)'; ctx.fillRect(cx + w * .02, h * .77, bw * .3, h * .07);
    ctx.strokeStyle = '#d6c8a0'; ctx.lineWidth = m * .01; ctx.beginPath(); ctx.moveTo(-w * .05, h * .98); ctx.quadraticCurveTo(w * .3, h * .66, cx, by + h * .02); ctx.stroke();
    // a carriage and four on the drive
    const u = smooth(k), qx = w * mix(-.04, .3, u), qy = h * mix(.97, .77, u), cs = m * mix(.07, .035, u);
    ctx.fillStyle = '#1c1612'; ctx.fillRect(qx, qy - cs, cs * 1.1, cs * .7); ctx.beginPath(); ctx.arc(qx + cs * .2, qy - cs * .2, cs * .24, 0, TAU); ctx.arc(qx + cs * .9, qy - cs * .2, cs * .24, 0, TAU); ctx.fill(); for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.ellipse(qx + cs * (1.6 + i * .8), qy - cs * .5, cs * .34, cs * .16, 0, 0, TAU); ctx.fill(); ctx.fillRect(qx + cs * (1.4 + i * .8), qy - cs * .5, cs * .05, cs * .5); ctx.fillRect(qx + cs * (1.8 + i * .8), qy - cs * .5, cs * .05, cs * .5); }
    // the couple on the lawn: she in pale silk and a wide hat, he a step behind
    const px = w * .34, py = h * .8, s = m * .05;
    human(ctx, px, py, s, { color: '#e9dfe6', coat: 1 }); ctx.fillStyle = '#e9dfe6'; poly(ctx, [[px - s * .1, py - s * .5], [px + s * .1, py - s * .5], [px + s * .34, py], [px - s * .34, py]]); ctx.fill(); ctx.beginPath(); ctx.ellipse(px, py - s * 1.02, s * .26, s * .06, 0, 0, TAU); ctx.fill();
    gent(ctx, px + s * .7, py + s * .05, s * 1.06, '#3a2a4a', { dir: -1 });
  }

  // ---- 5. The barn ----
  function barn(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8;
    zoomTo(ctx, w, h, .5, .68, mix(3.4, 1, smooth(c01(k * 1.5))));
    ctx.fillStyle = '#1a120a'; ctx.fillRect(-w, -h, w * 3, h * 3);
    // the end wall: stone, with two cross-shaped slits and a tall door ajar; the roof timbers
    ctx.fillStyle = '#2c2014'; ctx.fillRect(0, h * .1, w, fy - h * .1); ctx.fillStyle = '#231a10'; for (let i = 0; i < 9; i++) ctx.fillRect(0, h * (.1 + i * .08), w, 2);
    const slit = (x, y, s) => { ctx.fillStyle = '#f6ecd0'; ctx.fillRect(x - s * .08, y - s * .5, s * .16, s); ctx.fillRect(x - s * .3, y - s * .1, s * .6, s * .16); ctx.fillStyle = 'rgba(246,232,190,.13)'; poly(ctx, [[x - s * .3, y - s * .5], [x + s * .3, y - s * .5], [x + s * 2.4 + w * .1, h], [x - s * 1.2 + w * .1, h]]); ctx.fill(); };
    slit(w * .24, h * .32, m * .12); slit(w * .76, h * .32, m * .12);
    ctx.fillStyle = '#f6ecd0'; ctx.fillRect(w * .5 - m * .02, h * .22, m * .04, fy - h * .22); ctx.fillStyle = 'rgba(246,232,190,.16)'; poly(ctx, [[w * .5 - m * .02, h * .22], [w * .5 + m * .02, h * .22], [w * .5 + m * .3, h], [w * .5 - m * .1, h]]); ctx.fill();
    ctx.strokeStyle = '#0e0905'; ctx.lineWidth = m * .02; ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.moveTo(w * (.1 + i * .27), h * .1); ctx.lineTo(w * (.02 + i * .27), -h * .1); ctx.moveTo(w * (.1 + i * .27), h * .1); ctx.lineTo(w * (.18 + i * .27), -h * .1); } ctx.moveTo(0, h * .1); ctx.lineTo(w, h * .1); ctx.stroke();
    ctx.fillStyle = '#4a3a1e'; ctx.fillRect(0, fy, w, h); ctx.fillStyle = '#6a5428'; for (let i = 0; i < 70; i++) ctx.fillRect(hash(i) * w, fy + hash(i + 4) * (h - fy), m * .03, 1.5);
    // pigeons crossing the light
    ctx.strokeStyle = '#d8ceb8'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 7; i++) { const x = ((hash(i) + t * .05 * (.6 + hash(i + 2))) % 1) * w, y = h * (.14 + hash(i + 5) * .26), f = Math.sin(t * 12 + i) * m * .008; ctx.moveTo(x - m * .012, y - f); ctx.lineTo(x, y); ctx.lineTo(x + m * .012, y - f); } ctx.stroke();
    // the two of them, and a second at each side. He fires into the ground; the other takes his time.
    const s = m * .2, f1 = seg(k, .44, .47) * (1 - seg(k, .5, .6)), f2 = seg(k, .74, .77) * (1 - seg(k, .8, .9)), hit = smooth(seg(k, .78, .9));
    ctx.save(); ctx.translate(w * .36, fy + m * .03); ctx.rotate(-hit * .5); gent(ctx, 0, 0, s * mix(1, .8, hit), '#4a6aa0', { aim: k < .44 ? c01(k * 3) : .1 }); ctx.restore();
    gent(ctx, w * .64, fy + m * .03, s, '#d9d0b6', { dir: -1, aim: c01((k - .5) * 5) });
    gent(ctx, w * .14, fy + m * .02, s * .94, '#6a5238'); gent(ctx, w * .86, fy + m * .02, s * .94, '#6a5238', { dir: -1 });
    if (f1 > 0) { const d = s * (.3 + f1); ctx.drawImage(PUFF, w * .36 + s * .2 - d, fy - d * .6, d * 2, d * 2); }
    if (f2 > 0) { const d = s * (.3 + f2); ctx.drawImage(PUFF, w * .64 - s * .5 - d, fy - s * .8 - d, d * 2, d * 2); }
  }

  const EPILOGUE = ['EPILOGUE', '', 'It was in the reign of George III', 'that the aforesaid personages lived and quarrelled;', 'good or bad, handsome or ugly, rich or poor', 'they are all equal now'];

  SCENES.candle = {
    len: 1050,
    rest: .5,
    init(el, st) {
      st.k = kit(el, {
        label: 'Painted-looking pictures, each one pulling back from a detail: a duel in a green landscape; a line of redcoats advancing into musket fire; five people at a card table lit only by candles; a great house with a lake and a carriage; a duel in a barn crossed by shafts of light; a closing title card.',
        kicker: 'By what means he acquired the style and title',
        readout: ['Light'],
        beats: [
          [.02, .14, 'Ireland, the 1750s. The film’s first shot is a duel seen from far away. The man who falls is Redmond Barry’s father.'],
          [.17, .34, 'Barry runs from a duel of his own into the British army, and the Seven Years’ War.'],
          [.37, .54, 'He deserts, and becomes a gambler at the courts of Europe. These rooms were filmed by candlelight alone, through f/0.7 lenses Zeiss had made for NASA.'],
          [.57, .72, 'He marries the Countess of Lyndon, and takes her name and her fortune.'],
          [.75, .89, 'It ends in a barn, in a duel with his stepson. Barry fires into the ground. The stepson does not.'],
          [.92, 1.01, 'The film’s last card.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .16, duel], [.16, .36, redcoats], [.36, .56, cards], [.56, .74, house], [.74, .91, barn], [.91, 1, (c, ww, hh) => card(c, ww, hh, EPILOGUE, { size: .03, font: "400 {s}px 'Newsreader', Georgia, serif", gap: 1.7, track: .02, bg: '#060504', color: '#efe5cd' })]]);
      vig(ctx, w, h, .45);
      st.k.read(0, p > .36 && p < .56 ? 'candles · f/0.7' : p > .74 && p < .91 ? 'windows' : p >= .91 ? 'none' : 'daylight');
      [.1, .82, .87].forEach((at, i) => { if (cross(st, `d${i}`, p, at)) Sound.thump(100, .5); });
      st.k.beat(p);
    },
  };

  // A drum struck slowly, as at a funeral, over a low held fifth. (No melody: only the pace of a sarabande.)
  Sound.beds.candle = function () {
    return this.bed(0.6, (k) => {
      k.osc('sine', 73.4, .05); k.osc('sine', 110, .025);
      let i = 0;
      k.every(900, () => { const b = i++ % 3; this.blip(k.out, b ? 82 : 98, b ? 50 : 55, .5, b ? .2 : .42); });
    });
  };
}

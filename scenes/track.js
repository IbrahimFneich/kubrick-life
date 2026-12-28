// The Killing (1956). Black and white. The film tells one afternoon several times over; so does the scene.
//   1 The start     the seventh race leaves the gate; the camera runs along the rail with the horses
//   2 The car park  the same race again, seen from beyond the far turn: a rifle rests on a car door; the favourite falls
//   3 The bar       the same minutes again, inside the stand: a huge man starts a fight and every guard comes running
//   4 The money room  a door, a man in a rubber clown mask with a shotgun, clerks filling a duffel bag
//   5 The airport   dusk: a baggage cart, a small dog, a suitcase that falls and bursts, and the money in the propwash
{
  const g8 = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  const DUST = sprite([[0, 'rgba(200,200,196,.5)'], [.5, 'rgba(200,200,196,.18)'], [1, 'rgba(200,200,196,0)']]);

  // A racehorse at the gallop with its jockey, nose to the right. ph is the stride in turns.
  function horse(ctx, x, y, s, ph, col, fall = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(fall * 1.2); ctx.translate(0, -fall * s * .1);
    const a = ph * TAU, up = Math.sin(a) * s * .04;
    ctx.fillStyle = ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = s * .05;
    ctx.beginPath(); // legs: the fore pair and the hind pair swing against each other
    [[.34, 0], [.28, .5], [-.3, .25], [-.36, .75]].forEach(([lx, o]) => { const q = Math.sin(a + o * TAU), kx = lx * s + q * s * .16, ky = -s * .28 + Math.abs(q) * s * .04; ctx.moveTo(lx * s, -s * .46 + up); ctx.lineTo(kx, ky); ctx.lineTo(kx + q * s * .12 - s * .04, -Math.max(0, -Math.cos(a + o * TAU)) * s * .1); });
    ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -s * .55 + up, s * .44, s * .17, 0, 0, TAU); ctx.fill();
    poly(ctx, [[s * .3, -s * .66 + up], [s * .62, -s * .98 + up], [s * .84, -s * .9 + up], [s * .8, -s * .8 + up], [s * .64, -s * .82 + up], [s * .42, -s * .48 + up]]); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * .42, -s * .6 + up); ctx.quadraticCurveTo(-s * .7, -s * .66, -s * .74, -s * .4 + up); ctx.stroke();
    if (!fall) { ctx.beginPath(); ctx.ellipse(s * .08, -s * .8 + up, s * .17, s * .09, -.5, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(s * .24, -s * .93 + up, s * .06, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function stand(ctx, w, h, m, top, bot, pan) {
    // a grandstand: a roof, its posts, and a crowd as rows of dots
    ctx.fillStyle = '#3f3f3d'; ctx.fillRect(0, top, w, bot - top); ctx.fillStyle = '#161616'; ctx.fillRect(0, top - m * .03, w, m * .035);
    for (let r = 0; r < 7; r++) for (let i = 0; i < 90; i++) { ctx.fillStyle = g8(120 + hash(i * 7 + r * 31) * 110 | 0); ctx.fillRect((((i / 90 + r * .003) * w * 1.6 - pan) % (w * 1.6) + w * 1.6) % (w * 1.6) - w * .3, top + m * .02 + r * (bot - top - m * .03) / 7, m * .009, m * .011); }
    ctx.fillStyle = '#161616'; for (let i = 0; i < 9; i++) ctx.fillRect(((i * w * .2 - pan) % (w * 1.8) + w * 1.8) % (w * 1.8) - w * .1, top, m * .012, bot - top);
  }

  // ---- 1. The start ----
  function start(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .72, pan = smooth(k) * w * 2.2;
    sky(ctx, w, h, [[0, '#a9a9a5'], [1, '#e6e6e0']], 0, h * .3);
    stand(ctx, w, h, m, h * .16, h * .46, pan * .5);
    ctx.fillStyle = '#8c8c88'; ctx.fillRect(0, h * .46, w, gy - h * .46); ctx.fillStyle = '#b9b9b3'; ctx.fillRect(0, gy - m * .03, w, h);
    // the gate: a row of stalls, left behind as the camera goes with the horses
    const gx = w * .16 - pan; ctx.fillStyle = '#101010';
    if (gx > -w * .3) { for (let i = 0; i < 7; i++) ctx.fillRect(gx + i * m * .012, gy - m * .2 - i * m * .012, m * .014, m * .2 + i * m * .012); ctx.fillRect(gx - m * .02, gy - m * .23, m * .12, m * .03); }
    const s = m * .17, go = c01(k * 5);
    // seven of them, side on: bunched at the break, strung out along the rail by the end of the shot
    for (let i = 0; i < 7; i++) { const x = w * (.2 + go * .2) + (hash(i + 2) - .35) * w * .62 * (.25 + .75 * smooth(k)), y = gy + i * m * .013, hs = s * (.9 + i * .02); for (let j = 0; j < 2; j++) { const u = (t * 1.3 + j / 2 + i * .2) % 1; ctx.globalAlpha = (1 - u) * .6 * go; ctx.drawImage(DUST, x - hs * (.9 + u), y - hs * (.3 + u * .3), hs * (.6 + u), hs * (.4 + u * .4)); } ctx.globalAlpha = 1; horse(ctx, x, y, hs, k * 26 + t * .3 + hash(i) * 3, g8(6 + i * 5)); }
    // the inside rail, between us and them
    ctx.fillStyle = '#f4f4ee'; ctx.fillRect(0, h * .86, w, m * .012); for (let i = 0; i < 12; i++) ctx.fillRect(((i * w * .12 - pan * 1.5) % (w * 1.2) + w * 1.2) % (w * 1.2) - w * .05, h * .86, m * .01, h * .14);
  }

  // ---- 2. The car park ----
  function carPark(ctx, w, h, k, t) {
    const m = Math.min(w, h), ty = h * .46;
    sky(ctx, w, h, [[0, '#9d9d99'], [1, '#e2e2dc']], 0, ty);
    stand(ctx, w, h, m, h * .2, h * .34, 0);
    ctx.fillStyle = '#9a9a95'; ctx.fillRect(0, h * .34, w, h); ctx.fillStyle = '#c6c6c0'; ctx.fillRect(0, ty - m * .03, w, m * .09);
    ctx.fillStyle = '#f2f2ec'; ctx.fillRect(0, ty - m * .04, w, 3); ctx.fillRect(0, ty + m * .06, w, 3);
    // the field comes round the turn right to left; the leader goes down as the rifle fires
    const hit = seg(k, .52, .6), s = m * .07;
    ctx.save(); ctx.translate(w, 0); ctx.scale(-1, 1);
    for (let i = 0; i < 6; i++) { const x = w * (mix(-.2, 1.05, k) - i * .055), lead = i === 0; horse(ctx, lead ? Math.min(x, w * mix(-.2, 1.05, .56) + hit * s) : x, ty + m * .02 + (i % 3) * m * .012, s, k * 22 + i * .3, '#0c0c0c', lead ? smooth(hit) : 0); }
    ctx.restore();
    ctx.fillStyle = '#3a3a38'; ctx.fillRect(0, h * .6, w, h * .4); ctx.fillStyle = '#4a4a47'; for (let i = 0; i < 9; i++) ctx.fillRect(w * (.04 + i * .12), h * .6, 3, h * .4);
    // the sports car, hood down, and the man lying across its door with the rifle
    const cx = w * .42, cy = h * .94, cs = m * .36;
    ctx.fillStyle = '#060606'; ctx.beginPath(); ctx.moveTo(cx - cs, cy); ctx.lineTo(cx - cs * .96, cy - cs * .26); ctx.quadraticCurveTo(cx - cs * .5, cy - cs * .36, cx - cs * .2, cy - cs * .3); ctx.lineTo(cx + cs * .5, cy - cs * .3); ctx.quadraticCurveTo(cx + cs * .95, cy - cs * .26, cx + cs, cy); ctx.fill();
    ctx.fillStyle = '#060606'; poly(ctx, [[cx + cs * .16, cy - cs * .3], [cx + cs * .24, cy - cs * .5], [cx + cs * .28, cy - cs * .5], [cx + cs * .26, cy - cs * .3]]); ctx.fill();
    ctx.beginPath(); ctx.arc(cx - cs * .2, cy - cs * .4, cs * .075, 0, TAU); ctx.fill(); ctx.fillRect(cx - cs * .34, cy - cs * .36, cs * .34, cs * .12); ctx.fillRect(cx - cs * .32, cy - cs * .49, cs * .22, cs * .035);
    ctx.save(); ctx.translate(cx - cs * .08, cy - cs * .37); ctx.rotate(-.33); ctx.fillRect(0, -cs * .012, cs * .62, cs * .024); ctx.fillRect(cs * .14, -cs * .05, cs * .16, cs * .03);
    const fl = seg(k, .5, .52) * (1 - seg(k, .53, .58)); if (fl > 0) glow(ctx, cs * .66, 0, cs * .3 * fl, [255, 255, 255], .95 * fl); ctx.restore();
  }

  // ---- 3. The bar ----
  function bar(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .82;
    ctx.fillStyle = '#d2d2cc'; ctx.fillRect(0, 0, w, h);
    // betting windows along the back wall, queues in front of them
    for (let i = 0; i < 7; i++) { const x = w * (.02 + i * .142), ww = w * .11; ctx.fillStyle = '#1a1a1a'; ctx.fillRect(x, h * .2, ww, h * .3); ctx.fillStyle = '#f0f0ea'; ctx.fillRect(x + ww * .12, h * .25, ww * .76, h * .14); ctx.fillStyle = '#1a1a1a'; for (let j = 1; j < 6; j++) ctx.fillRect(x + ww * .12 + j * ww * .127, h * .25, 2, h * .14); ctx.font = `800 ${m * .026}px 'Jost', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f0f0ea'; ctx.fillText(i % 2 ? 'CASHIER' : '$2 WIN', x + ww / 2, h * .225); for (let q = 0; q < 3; q++) human(ctx, x + ww * .5 + (q % 2 ? 1 : -1) * m * .01, h * .54 + q * m * .03, m * (.13 + q * .012), { color: g8(60 - q * 18), hat: (i + q) % 2 ? 'brim' : '', coat: .5 }); }
    ctx.fillStyle = '#8f8f8a'; ctx.fillRect(0, fy, w, h - fy);
    // the big man in the middle, shirt torn off, and the guards who run at him from both sides and are thrown back
    const hs = m * .36, bx = w * .5;
    human(ctx, bx, fy + m * .05, hs * 1.12, { color: '#000' }); ctx.strokeStyle = '#000'; ctx.lineWidth = hs * .12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx - hs * .1, fy + m * .05 - hs * .9); ctx.lineTo(bx - hs * .42, fy + m * .05 - hs * (1 + Math.sin(k * 20) * .12)); ctx.moveTo(bx + hs * .1, fy + m * .05 - hs * .9); ctx.lineTo(bx + hs * .42, fy + m * .05 - hs * (1 - Math.sin(k * 20) * .12)); ctx.stroke();
    for (let i = 0; i < 6; i++) { const dir = i % 2 ? 1 : -1, u = (k * 3.2 + i / 6) % 1, x = bx - dir * hs * (u < .6 ? mix(2.2, .34, u / .6) : mix(.34, 1.1, (u - .6) / .4)), thrown = u > .6 ? (u - .6) / .4 : 0; ctx.save(); ctx.translate(x, fy + m * (.04 + (i % 3) * .02) - Math.sin(thrown * Math.PI) * hs * .3); ctx.rotate(-dir * thrown * 1.4); human(ctx, 0, 0, hs * .9, { color: '#111', walk: thrown ? null : u * 9, dir, hat: 'kepi' }); ctx.restore(); }
  }

  // ---- 4. The money room ----
  function moneyRoom(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .84, dw = m * .34, dx = w / 2 - dw / 2, dy = h * .16;
    zoomTo(ctx, w, h, .5, .42, 1 + k * .12);
    ctx.fillStyle = '#bdbdb7'; ctx.fillRect(-w, -h, w * 3, h * 3);
    // lockers down both sides, a table of banded notes, two clerks with their hands up
    for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 5; i++) { const x = w / 2 + side * (dw * .8 + i * m * .13) - (side < 0 ? m * .12 : 0); ctx.fillStyle = '#7d7d79'; ctx.fillRect(x, h * .12, m * .12, fy - h * .12); ctx.fillStyle = '#5a5a57'; ctx.fillRect(x + m * .01, h * .14, m * .1, (fy - h * .12) * .46); ctx.fillRect(x + m * .01, h * .14 + (fy - h * .12) * .5, m * .1, (fy - h * .12) * .44); }
    ctx.fillStyle = '#050505'; ctx.fillRect(dx, dy, dw, fy - dy); ctx.fillStyle = '#6a6a66'; ctx.fillRect(dx - m * .02, dy - m * .02, dw + m * .04, m * .02); ctx.fillRect(dx - m * .02, dy, m * .02, fy - dy); ctx.fillRect(dx + dw, dy, m * .02, fy - dy);
    ctx.fillStyle = '#44443f'; ctx.fillRect(0, fy, w, h);
    const hs = m * .5, px = w / 2, py = fy + m * .02;
    // the man in the doorway: hat, coat, shotgun level, and the mask
    human(ctx, px, py, hs, { color: '#111', coat: .9, hat: 'brim' });
    ctx.fillStyle = '#111'; ctx.save(); ctx.translate(px - hs * .1, py - hs * .56); ctx.rotate(-.06); ctx.fillRect(0, -hs * .018, hs * .56, hs * .036); ctx.fillRect(-hs * .12, -hs * .02, hs * .16, hs * .07); ctx.restore();
    const fx = px, fY = py - hs * .915, r = hs * .078;
    ctx.fillStyle = '#f2f2ec'; ctx.beginPath(); ctx.ellipse(fx, fY, r, r * 1.16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(fx, fY + r * .12, r * .26, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(1, r * .12); ctx.beginPath(); ctx.arc(fx - r * .42, fY - r * .3, r * .2, Math.PI, 0); ctx.moveTo(fx + r * .62, fY - r * .3); ctx.arc(fx + r * .42, fY - r * .3, r * .2, 0, Math.PI, true); ctx.moveTo(fx + r * .62, fY + r * .4); ctx.arc(fx, fY + r * .34, r * .62, 0, Math.PI); ctx.stroke();
    // the table and the bag: it fills as the scroll goes on
    const fill = c01(k * 1.3);
    ctx.fillStyle = '#2a2a28'; ctx.fillRect(w / 2 - m * .62, fy - m * .02, m * .42, m * .03); ctx.fillStyle = '#e8e8e2'; for (let i = 0; i < 18; i++) if (i / 18 > fill) ctx.fillRect(w / 2 - m * .6 + (i % 6) * m * .066, fy - m * .04 - Math.floor(i / 6) * m * .022, m * .056, m * .018);
    ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.ellipse(w / 2 + m * .42, fy + m * .02, m * (.1 + fill * .05), m * (.05 + fill * .09), 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 2; i++) { const x = w / 2 + (i ? m * .62 : -m * .78); human(ctx, x, fy + m * .03, hs * .86, { color: '#333' }); ctx.strokeStyle = '#333'; ctx.lineWidth = hs * .06; ctx.beginPath(); ctx.moveTo(x - hs * .08, fy - hs * .66); ctx.lineTo(x - hs * .16, fy - hs * .98); ctx.moveTo(x + hs * .08, fy - hs * .66); ctx.lineTo(x + hs * .16, fy - hs * .98); ctx.stroke(); }
  }

  // ---- 5. The airport ----
  const NOTES = (() => { const r = rng(21); return Array.from({ length: 150 }, () => ({ a: r(), b: r(), c: r(), d: r() })); })();
  function airport(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .76;
    sky(ctx, w, h, [[0, '#2b2b2a'], [.6, '#8b8b87'], [1, '#d9d9d3']], 0, gy);
    ctx.fillStyle = '#1d1d1c'; ctx.fillRect(0, gy, w, h - gy); ctx.fillStyle = '#2d2d2b'; ctx.fillRect(0, gy, w, 3);
    // the airliner, nose to the left, engines turning
    const ax = w * .74, ay = gy - m * .2, s = m * .5;
    ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.ellipse(ax, ay, s * .7, s * .1, 0, 0, TAU); ctx.fill();
    poly(ctx, [[ax + s * .5, ay - s * .04], [ax + s * .74, ay - s * .34], [ax + s * .82, ay - s * .34], [ax + s * .7, ay + s * .02]]); ctx.fill();
    poly(ctx, [[ax - s * .2, ay + s * .02], [ax + s * .2, ay + s * .02], [ax + s * .36, ay + s * .12], [ax - s * .3, ay + s * .1]]); ctx.fill();
    ctx.fillRect(ax - s * .34, ay + s * .08, s * .02, s * .32); ctx.fillRect(ax + s * .06, ay + s * .1, s * .02, s * .3); ctx.beginPath(); ctx.arc(ax - s * .33, ay + s * .4, s * .04, 0, TAU); ctx.arc(ax + s * .07, ay + s * .4, s * .04, 0, TAU); ctx.fill();
    ctx.fillStyle = '#d0d0ca'; for (let i = 0; i < 9; i++) ctx.fillRect(ax - s * .44 + i * s * .09, ay - s * .035, s * .035, s * .03);
    [-.2, .08].forEach((o) => { ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.ellipse(ax + o * s - s * .04, ay + s * .08, s * .1, s * .035, 0, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(200,200,196,${.22 + .1 * Math.sin(t * 40)})`; ctx.beginPath(); ctx.ellipse(ax + o * s - s * .14, ay + s * .08, s * .012, s * .16, 0, 0, TAU); ctx.fill(); });
    // the fence and the people watching from behind it
    ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let x = 0; x < w * .3; x += m * .03) { ctx.moveTo(x, gy - m * .12); ctx.lineTo(x, gy); } ctx.moveTo(0, gy - m * .12); ctx.lineTo(w * .3, gy - m * .12); ctx.stroke();
    human(ctx, w * .08, gy + m * .03, m * .2, { color: '#000', coat: .7, hat: 'brim' }); human(ctx, w * .14, gy + m * .03, m * .185, { color: '#000', coat: 1 });
    // the cart: tractor, two trailers, the big case on top. The dog runs out, the driver swerves, the case comes off.
    const drive = seg(k, 0, .42), swerve = smooth(seg(k, .3, .42)), cxp = w * mix(.02, .5, drive), cy = gy + m * .12 - swerve * m * .05, cs = m * .08;
    ctx.fillStyle = '#000'; ctx.fillRect(cxp, cy - cs * .7, cs * .9, cs * .5); human(ctx, cxp + cs * .4, cy - cs * .6, cs * 1.1, { color: '#000', hat: 'kepi' });
    for (let i = 1; i <= 2; i++) { const x = cxp - i * cs * 1.9; ctx.fillRect(x, cy - cs * .4, cs * 1.6, cs * .14); ctx.fillRect(x + cs * .1, cy - cs * .95, cs * .5, cs * .55); ctx.fillRect(x + cs * .7, cy - cs * .8, cs * .6, cs * .4); ctx.beginPath(); ctx.arc(x + cs * .3, cy - cs * .14, cs * .14, 0, TAU); ctx.arc(x + cs * 1.3, cy - cs * .14, cs * .14, 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.arc(cxp + cs * .2, cy - cs * .14, cs * .16, 0, TAU); ctx.arc(cxp + cs * .75, cy - cs * .14, cs * .16, 0, TAU); ctx.fill();
    const dog = seg(k, .22, .46), dx = w * mix(.24, .62, dog), dyy = gy + m * mix(.02, .2, dog);
    if (dog > 0 && dog < 1) { ctx.beginPath(); ctx.ellipse(dx, dyy - cs * .16, cs * .2, cs * .09, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(dx + cs * .2, dyy - cs * .24, cs * .08, 0, TAU); ctx.fill(); ctx.fillRect(dx - cs * .14, dyy - cs * .12, cs * .03, cs * .12 + Math.sin(t * 20) * 2); ctx.fillRect(dx + cs * .1, dyy - cs * .12, cs * .03, cs * .12 - Math.sin(t * 20) * 2); }
    const fall = seg(k, .38, .5), open = seg(k, .5, .56), sx = cxp - cs * 1.5 - fall * cs * 1.2, sy = cy - cs * 1.25 + fall * fall * cs * 1.25;
    ctx.save(); ctx.translate(Math.min(sx, w * .5), sy); ctx.rotate(-fall * 1.3); ctx.fillStyle = '#000'; ctx.fillRect(-cs * .55, -cs * .3, cs * 1.1, cs * .6 * (1 - open * .5)); if (open > 0) { ctx.rotate(-open * 1.1); ctx.fillRect(-cs * .55, -cs * .34, cs * 1.1, cs * .1); } ctx.restore();
    // two million dollars, in the wash of the propellers
    const out = seg(k, .5, 1);
    if (out > 0) { ctx.fillStyle = '#f0f0ea'; NOTES.forEach((n, i) => { if (n.a > out * 1.5) return; const age = (out * 1.5 - n.a) * 2.2 + t * .1 * (.5 + n.d), x = sx - age * w * (.25 + n.b * .5) + Math.sin(age * 9 + i) * m * .05, y = sy - Math.sin(Math.min(age, 1.2) * 2.2) * h * (.2 + n.c * .5) + age * m * .05, rz = m * (.012 + n.d * .012); ctx.save(); ctx.translate(((x % (w * 1.2)) + w * 1.2) % (w * 1.2) - w * .1, Math.min(y, h * .97)); ctx.rotate(age * 6 + i); ctx.fillRect(-rz, -rz * .45 * Math.abs(Math.cos(age * 7 + i)), rz * 2, rz * .9 * Math.abs(Math.cos(age * 7 + i)) + 1); ctx.restore(); }); }
  }

  SCENES.track = {
    len: 900,
    rest: .9,
    init(el, st) {
      st.k = kit(el, {
        label: 'Black and white. Racehorses leaving the starting gate; a man with a rifle in a car park as a horse falls; a brawl in the betting hall; a man in a clown mask with a shotgun in a money room; a suitcase bursting on an airfield and banknotes blowing away.',
        kicker: 'One afternoon, told again and again',
        readout: ['Race', 'Told'],
        beats: [
          [.02, .16, 'The seventh race. Five men have planned to rob the racetrack while it is run.'],
          [.2, .34, 'The same race again, from the car park: a marksman shoots the favourite, Red Lightning, on the far turn.'],
          [.38, .5, 'And again, from the bar: a wrestler starts a fight so that every guard in the stand comes running.'],
          [.54, .68, 'With the guards gone, a man in a rubber clown mask walks into the money room. The bag holds two million dollars.'],
          [.72, .86, 'The airport that evening. The money is in a second-hand suitcase too big to carry on board.'],
          [.89, 1.01, 'A dog runs out, the cart swerves, the case falls open. The film’s last line: “Eh, what’s the difference?”'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .18, start], [.18, .36, carPark], [.36, .52, bar], [.52, .7, moneyRoom], [.7, 1, airport]]);
      vig(ctx, w, h, .5);
      st.k.read(0, p < .7 ? 'Seventh' : 'Over'); st.k.read(1, p < .18 ? 'once' : p < .36 ? 'twice' : p < .52 ? 'three times' : p < .7 ? 'four times' : 'to the end');
      if (cross(st, 'rifle', p, .272)) Sound.thump(110, .5);
      st.k.beat(p);
    },
  };

  // A crowd far off, and hooves.
  Sound.beds.track = function () {
    return this.bed(1.5, (k) => {
      const [, f] = k.noise('bandpass', 900, .4, .06); k.lfo(f.frequency, .13, 300);
      k.noise('lowpass', 200, .5, .08);
      let i = 0;
      k.every(170, () => { if (i++ % 4 !== 3) this.blip(k.out, 150, 70, .07, .16); });
    });
  };
}

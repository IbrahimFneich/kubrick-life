// Dr. Strangelove (1964). Black and white. Six shots, cut with dips to black:
//   1 The wing      a bomber above the cloud, on its way; more of them as dots behind
//   2 The War Room  one vanishing point: a ring of light over a round table of men in a black bunker, and the Big
//                   Board above them, where the tracks of the bombers creep towards their targets
//   3 The call      a telephone box in a corridor, an officer with no change, and a soldier ordered to shoot the
//                   lock off a drinks machine
//   4 Low           the one bomber that never hears the recall, flying under the radar over snow, losing fuel
//   5 The bomb      the bomb bay, two bombs with greetings chalked on them, a man in a cowboy hat astride one;
//                   the doors open and he rides it down
//   6 The end       the flash, and mushroom clouds along the whole horizon
{
  const g8 = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  const CLOUD = sprite([[0, 'rgba(236,236,230,.9)'], [.55, 'rgba(236,236,230,.4)'], [1, 'rgba(236,236,230,0)']]);

  // A big swept-wing bomber in profile, nose to the right: my own drawing of the type, not any one aircraft.
  function bomber(ctx, x, y, s, col) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(x + s, y); ctx.quadraticCurveTo(x + s * .9, y - s * .08, x + s * .6, y - s * .085); ctx.lineTo(x - s * .8, y - s * .06); ctx.lineTo(x - s, y - s * .02); ctx.lineTo(x - s * .8, y + s * .04); ctx.lineTo(x + s * .8, y + s * .06); ctx.fill();
    poly(ctx, [[x - s * .72, y - s * .05], [x - s * .96, y - s * .42], [x - s * .84, y - s * .42], [x - s * .5, y - s * .06]]); ctx.fill();
    poly(ctx, [[x + s * .22, y - s * .02], [x - s * .5, y + s * .14], [x - s * .6, y + s * .13], [x - s * .1, y - s * .04]]); ctx.fill();
    [[.02, .1], [-.28, .16]].forEach(([ox, oy]) => { ctx.beginPath(); ctx.ellipse(x + ox * s, y + oy * s, s * .1, s * .03, 0, 0, TAU); ctx.fill(); ctx.fillRect(x + ox * s - s * .02, y + oy * s - s * .06, s * .03, s * .06); });
  }

  // ---- 1. The wing ----
  function wing(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    sky(ctx, w, h, [[0, '#1c1c1c'], [.6, '#6d6d6a'], [1, '#c4c4bf']]);
    for (let i = 0; i < 9; i++) bomber(ctx, w * (.1 + hash(i) * .8) + k * w * .04, h * (.14 + hash(i + 4) * .3), m * (.02 + hash(i + 8) * .03), g8(60 + hash(i) * 50 | 0));
    const bx = w * mix(.3, .56, k), by = h * .5 + Math.sin(t * .7) * 4, s = m * .42;
    ctx.strokeStyle = g8(245, .5); ctx.lineWidth = m * .012; ctx.beginPath(); ctx.moveTo(bx - s * .3, by + s * .12); ctx.lineTo(-w * .1, by + s * .16); ctx.moveTo(bx, by + s * .08); ctx.lineTo(-w * .1, by + s * .1); ctx.stroke();
    bomber(ctx, bx, by, s, '#0a0a0a');
    ctx.fillStyle = g8(200, .8); ctx.fillRect(bx + s * .78, by - s * .045, s * .08, s * .025);
    for (let i = 0; i < 16; i++) { const d = m * (.3 + hash(i + 2) * .4); ctx.drawImage(CLOUD, ((hash(i) * 1.6 - k * .5 - t * .01) % 1.6 + 1.6) % 1.6 * w - w * .3 - d, h * (.72 + hash(i + 6) * .2) - d * .3, d * 2, d * .8); }
  }

  // ---- 2. The War Room ----
  const LAND = (() => { const r = rng(31); return Array.from({ length: 40 }, (_, i) => { const a = i / 40 * TAU, rad = .62 + r() * .3 + Math.sin(a * 3) * .12; return [Math.cos(a) * rad * 1.5, Math.sin(a) * rad * .62]; }); })();
  const TARGETS = (() => { const r = rng(12); return Array.from({ length: 16 }, () => ({ x: (r() - .5) * 1.5, y: (r() - .5) * .5, a: r() * TAU, d: .25 + r() * .5 })); })();
  function room(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2;
    zoomTo(ctx, w, h, .5, .52, 1 + k * .14);
    ctx.fillStyle = '#020202'; ctx.fillRect(-w, -h, w * 3, h * 3);
    // the bunker is a triangle in section: two concrete slopes leaning in over everything
    ctx.fillStyle = '#0d0d0d'; poly(ctx, [[cx - w * .08, -h * .1], [cx - w * .9, h * .9], [cx - w * .7, h * .9], [cx - w * .02, -h * .1]]); ctx.fill(); poly(ctx, [[cx + w * .08, -h * .1], [cx + w * .9, h * .9], [cx + w * .7, h * .9], [cx + w * .02, -h * .1]]); ctx.fill();
    // the Big Board: three leaning maps. A coastline, targets, and a track for every bomber, growing with the scroll.
    for (let b = -1; b <= 1; b++) {
      const bw = Math.min(w * .3, m * .56), bx = cx + b * bw * 1.06, by = h * .2, bh = h * .2;
      ctx.save(); ctx.translate(bx, by); ctx.transform(1, 0, -b * .16, 1, 0, 0);
      ctx.fillStyle = '#101010'; ctx.fillRect(-bw / 2, -bh / 2, bw, bh); ctx.strokeStyle = g8(150, .6); ctx.lineWidth = 1; ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
      ctx.strokeStyle = g8(210, .8); ctx.beginPath(); LAND.forEach(([x, y], i) => { const px = x * bw * .28 + (b ? 0 : bw * .02), py = y * bh * .7 * (b ? .8 : 1); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); ctx.stroke();
      TARGETS.forEach((T, i) => { if ((i % 3) - 1 !== b) return; const tx = T.x * bw * .26, ty = T.y * bh * .6, sx = tx + Math.cos(T.a) * bw * T.d, sy = ty + Math.sin(T.a) * bh * T.d * .9, u = c01(k * 1.25 - (i % 5) * .04), ex = mix(sx, tx, u), ey = mix(sy, ty, u);
        ctx.fillStyle = g8(255, .5 + .5 * Math.sin(t * 5 + i)); ctx.beginPath(); ctx.arc(tx, ty, m * .004, 0, TAU); ctx.fill(); ctx.strokeStyle = g8(255, .9); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - Math.cos(T.a + .4) * m * .012, ey - Math.sin(T.a + .4) * m * .012); ctx.lineTo(ex - Math.cos(T.a - .4) * m * .012, ey - Math.sin(T.a - .4) * m * .012); ctx.fill(); });
      ctx.restore();
    }
    // the ring of light, the pool it throws, the table
    const ry0 = h * .43, ty = h * .72, rx = Math.min(w * .43, m * .74);
    const g = ctx.createLinearGradient(0, ry0, 0, ty); g.addColorStop(0, 'rgba(255,255,250,.2)'); g.addColorStop(1, 'rgba(255,255,250,.03)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, ry0, rx * .8, rx * .13, 0, Math.PI, 0, true); ctx.lineTo(cx + rx * 1.05, ty); ctx.ellipse(cx, ty, rx * 1.05, rx * .2, 0, 0, Math.PI, true); ctx.fill();
    ctx.fillStyle = '#c9c9c3'; ctx.beginPath(); ctx.ellipse(cx, ty, rx, rx * .19, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.ellipse(cx, ty, rx * .62, rx * .105, 0, 0, TAU); ctx.fill();
    // the men: the far side first, then the table edge, then the near side with their backs to us
    const seat = (a, near) => { const x = cx + Math.cos(a) * rx * 1.06, y = ty + Math.sin(a) * rx * .21, s = m * (near ? .15 : .1); ctx.fillStyle = near ? '#000' : '#1a1a1a'; ctx.beginPath(); ctx.arc(x, y - s * .62, s * .13, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y - s * .2, s * .26, s * .34, 0, Math.PI, TAU); ctx.fill(); if (!near) { ctx.fillStyle = '#f4f4ee'; ctx.fillRect(x - Math.cos(a) * rx * .1 - s * .12, y - Math.sin(a) * rx * .03 - s * .04, s * .24, s * .06); } };
    for (let i = 0; i < 15; i++) seat(Math.PI + (i + .5) / 15 * Math.PI, false);
    ctx.fillStyle = '#3a3a38'; ctx.beginPath(); ctx.ellipse(cx, ty, rx, rx * .19, 0, 0, Math.PI); ctx.lineTo(cx - rx, ty + m * .02); ctx.ellipse(cx, ty + m * .02, rx, rx * .19, 0, Math.PI, 0, true); ctx.fill();
    for (let i = 0; i < 13; i++) seat((i + .5) / 13 * Math.PI, true);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = m * .012; ctx.beginPath(); ctx.ellipse(cx, ry0, rx * .8, rx * .13, 0, 0, TAU); ctx.stroke();
    ctx.strokeStyle = g8(255, .25); ctx.lineWidth = m * .04; ctx.beginPath(); ctx.ellipse(cx, ry0, rx * .8, rx * .13, 0, 0, TAU); ctx.stroke();
  }

  // ---- 3. The call ----
  function call(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .82;
    sky(ctx, w, h, [[0, '#4a4a48'], [1, '#8d8d88']]);
    ctx.fillStyle = '#2a2a29'; ctx.fillRect(0, fy, w, h); ctx.fillStyle = '#5c5c59'; for (let i = 0; i < 6; i++) ctx.fillRect(w * (.04 + i * .19), h * .08, w * .1, h * .02);
    // the telephone box, door open, the officer inside holding the receiver
    const bx = w * .3, bw = m * .26, bh = m * .62;
    ctx.fillStyle = '#111'; ctx.fillRect(bx - bw / 2, fy - bh, bw, bh); ctx.fillStyle = '#d6d6d0'; ctx.fillRect(bx - bw * .42, fy - bh * .94, bw * .84, bh * .86);
    ctx.fillStyle = '#111'; ctx.fillRect(bx - bw / 2, fy - bh * 1.08, bw, bh * .1); ctx.font = `800 ${bw * .13}px 'Jost', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f0f0ea'; ctx.fillText('TELEPHONE', bx, fy - bh * 1.03);
    ctx.fillStyle = '#222'; ctx.fillRect(bx + bw * .12, fy - bh * .72, bw * .24, bh * .26);
    human(ctx, bx - bw * .08, fy, bh * .78, { color: '#080808', hat: 'kepi' }); ctx.strokeStyle = '#080808'; ctx.lineWidth = bh * .03; ctx.beginPath(); ctx.moveTo(bx - bw * .02, fy - bh * .6); ctx.lineTo(bx + bw * .1, fy - bh * .66); ctx.lineTo(bx - bw * .02, fy - bh * .7); ctx.stroke();
    // the drinks machine, and the soldier who has been told to shoot it open for the coins
    const vx = w * .62, vw = m * .22, vh = m * .5;
    ctx.fillStyle = '#e4e4de'; ctx.fillRect(vx - vw / 2, fy - vh, vw, vh); ctx.fillStyle = '#1a1a1a'; ctx.fillRect(vx - vw * .4, fy - vh * .92, vw * .8, vh * .3); ctx.fillStyle = '#f0f0ea'; ctx.font = `800 ${vw * .16}px 'Jost', sans-serif`; ctx.fillText('DRINKS', vx, fy - vh * .77);
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(vx + vw * .2, fy - vh * .5, vw * .12, vh * .1); ctx.fillRect(vx - vw * .3, fy - vh * .2, vw * .6, vh * .1);
    const hs = m * .5, sx = w * .82;
    human(ctx, sx, fy + m * .04, hs, { color: '#050505', hat: 'helmet', dir: -1, rifle: 'aim' });
    const fire = seg(k, .55, .57) * (1 - seg(k, .6, .68));
    if (fire > 0) glow(ctx, sx - hs * .56, fy + m * .04 - hs * .76, hs * .34 * fire, [255, 255, 255], fire);
    // the coins come out
    const out = seg(k, .58, 1);
    if (out > 0) for (let i = 0; i < 14; i++) { const u = c01(out * 1.6 - i * .04), x = vx - vw * .1 + (hash(i) - .3) * vw * 1.2 * u, y = Math.min(fy + m * .02 + hash(i + 3) * m * .04, fy - vh * .15 + u * u * vh * .6); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, y, m * .008, m * .008 * Math.abs(Math.cos(u * 9 + i)) + 1, 0, 0, TAU); ctx.fill(); }
  }

  // ---- 4. Low ----
  function low(ctx, w, h, k, t) {
    const m = Math.min(w, h), pan = k * w * 5;
    sky(ctx, w, h, [[0, '#8a8a86'], [1, '#e2e2dc']]);
    ridge(ctx, w, h, h * .46, h * .2, 1.8, 3, '#b0b0aa', pan / w * .03);
    ridge(ctx, w, h, h * .62, h * .22, 2.6, 8, '#eeeee8', pan / w * .08);
    ridge(ctx, w, h, h * .78, h * .16, 3.4, 5, '#d0d0ca', pan / w * .2);
    // the bomber, close to the ground; behind it a white trail of fuel; under it its shadow, running over the snow
    const bx = w * .56, by = h * .46 + Math.sin(t * 1.4) * 5, s = m * .36;
    ctx.strokeStyle = g8(255, .75); ctx.lineWidth = m * .008; ctx.beginPath(); ctx.moveTo(bx - s * .3, by + s * .13); for (let i = 1; i < 24; i++) ctx.lineTo(bx - s * .3 - i * w * .03, by + s * .13 + Math.sin(i * .9 + t * 3) * m * .008 + i * m * .003); ctx.stroke();
    bomber(ctx, bx, by, s, '#0a0a0a');
    ctx.fillStyle = 'rgba(20,20,20,.35)'; ctx.beginPath(); ctx.ellipse(bx - s * .1, h * .8 + Math.sin(pan * .01) * m * .03, s * .8, s * .05, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 14; i++) { const x = ((hash(i) * w * 2 - pan * 1.4) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * .2, s2 = m * (.1 + hash(i + 3) * .1); ctx.fillStyle = '#3a3a38'; ctx.fillRect(x - s2 * .02, h * .92 - s2 * .3, s2 * .04, s2 * .3); poly(ctx, [[x - s2 * .16, h * .92 - s2 * .2], [x, h * .92 - s2], [x + s2 * .16, h * .92 - s2 * .2]]); ctx.fill(); }
  }

  // ---- 5. The bomb ----
  function bomb(ctx, x, y, s, ang, word) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = '#d8d8d2'; ctx.beginPath(); ctx.moveTo(-s, -s * .2); ctx.lineTo(s * .6, -s * .2); ctx.quadraticCurveTo(s * 1.08, 0, s * .6, s * .2); ctx.lineTo(-s, s * .2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6a6a66'; poly(ctx, [[-s, -s * .2], [-s * 1.3, -s * .36], [-s * 1.3, s * .36], [-s, s * .2]]); ctx.fill(); ctx.fillRect(-s * .2, -s * .2, s * .05, s * .4);
    ctx.fillStyle = '#111'; ctx.font = `800 ${s * .17}px 'Jost', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(word, s * .22, 0);
    ctx.restore();
  }
  function rider(ctx, x, y, s, wave) {
    // astride, legs down either side, one arm up with the hat
    ctx.fillStyle = ctx.strokeStyle = '#050505'; ctx.lineCap = 'round';
    ctx.fillRect(x - s * .1, y - s * .5, s * .2, s * .42); ctx.beginPath(); ctx.arc(x, y - s * .6, s * .09, 0, TAU); ctx.fill();
    ctx.lineWidth = s * .09; ctx.beginPath(); ctx.moveTo(x, y - s * .1); ctx.lineTo(x + s * .16, y + s * .22); ctx.stroke();
    ctx.lineWidth = s * .07; ctx.beginPath(); ctx.moveTo(x, y - s * .42); ctx.lineTo(x - s * .2, y - s * .1); ctx.moveTo(x, y - s * .42); const hx = x + Math.cos(-1.2 + wave) * s * .44, hy = y - s * .42 + Math.sin(-1.2 + wave) * s * .44; ctx.lineTo(hx, hy); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(hx, hy - s * .05, s * .2, s * .05, wave * .5, 0, TAU); ctx.fill(); ctx.fillRect(hx - s * .07, hy - s * .16, s * .14, s * .12);
  }
  function bombShot(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    if (k < .52) {
      // inside the bay: ribs overhead, two bombs on their racks, the pilot on the nearer one with a sparking cable
      const open = smooth(seg(k, .34, .5));
      ctx.fillStyle = '#131313'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#262625'; for (let i = 0; i < 12; i++) ctx.fillRect(w * (i / 11) - m * .012, 0, m * .024, h * .8); ctx.fillStyle = '#0b0b0b'; ctx.fillRect(0, 0, w, h * .12);
      const g = ctx.createLinearGradient(0, h * .7, 0, h); g.addColorStop(0, g8(240, 0)); g.addColorStop(1, g8(240, open)); ctx.fillStyle = g8(225, open); ctx.fillRect(w * (.5 - .5 * open), h * .84, w * open, h * .16); ctx.fillStyle = g; ctx.fillRect(0, h * .5, w, h * .5);
      ctx.fillStyle = '#0b0b0b'; ctx.fillRect(0, h * .84, w * (.5 - .5 * open), h * .16); ctx.fillRect(w * (.5 + .5 * open), h * .84, w, h * .16);
      const s = Math.min(w * .26, m * .34);
      bomb(ctx, w * .3, h * .36, s * .8, 0, 'DEAR JOHN'); ctx.fillStyle = '#0b0b0b'; ctx.fillRect(w * .3 - s * .3, h * .12, s * .04, h * .24 - s * .16); ctx.fillRect(w * .3 + s * .2, h * .12, s * .04, h * .24 - s * .16);
      const y2 = h * .58 + Math.sin(t * 2) * 2;
      ctx.fillRect(w * .58 - s * .4, h * .12, s * .05, y2 - h * .12 - s * .2); ctx.fillRect(w * .58 + s * .3, h * .12, s * .05, y2 - h * .12 - s * .2);
      bomb(ctx, w * .58, y2, s, 0, 'HI THERE!'); rider(ctx, w * .58 - s * .5, y2 - s * .2, s * .8, k < .34 ? -1.4 : Math.sin(t * 7) * .5);
      if (k < .34 && Math.sin(t * 23) > .2) { glow(ctx, w * .58 - s * .76, y2 - s * .34, s * .26, [255, 255, 255], .9); }
    } else {
      // outside: the bomb and its rider fall away from the aircraft towards the ground
      const u = seg(k, .52, 1), gy = h * .82;
      sky(ctx, w, h, [[0, '#9a9a96'], [1, '#e6e6e0']], 0, gy);
      ridge(ctx, w, h, gy, h * .08, 3, 6, '#bdbdb7'); ctx.fillStyle = '#d8d8d2'; ctx.fillRect(0, gy, w, h);
      for (let i = 0; i < 14; i++) { ctx.fillStyle = '#5a5a57'; ctx.fillRect(w * hash(i + 2), gy + hash(i + 5) * (h - gy), m * .04, m * .012); }
      bomber(ctx, w * mix(.5, 1.1, u), h * mix(.16, .1, u), m * .3 * (1 - u * .3), '#0a0a0a');
      const s = m * mix(.24, .07, u), bx = w * mix(.44, .52, u), by = h * mix(.3, .74, u * u), ang = mix(.1, 1.2, u);
      bomb(ctx, bx, by, s, ang, 'HI THERE!'); ctx.save(); ctx.translate(bx, by); ctx.rotate(ang); rider(ctx, -s * .5, -s * .2, s * .8, Math.sin(k * 60) * .7); ctx.restore();
    }
  }

  // ---- 6. The end ----
  function end(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8;
    sky(ctx, w, h, [[0, '#2a2a2a'], [1, '#b9b9b3']], 0, gy);
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(0, gy, w, h);
    [[.5, 0, 1.3], [.2, .22, .8], [.8, .36, .9], [.34, .5, .55], [.66, .62, .6], [.08, .7, .45], [.93, .78, .5]].forEach(([fx, at, sz]) => {
      const u = c01((k - at) / .5); if (u <= 0) return;
      const x = w * fx, s = m * .26 * sz * (.3 + smooth(u) * .7), top = gy - s * (.6 + smooth(u) * 1.5);
      glow(ctx, x, gy, s * 2.4, [255, 255, 255], .5 * (1 - u * .7));
      ctx.fillStyle = '#c9c9c3'; ctx.beginPath(); ctx.moveTo(x - s * .34, gy); ctx.quadraticCurveTo(x - s * .1, (gy + top) / 2, x - s * .16, top); ctx.lineTo(x + s * .16, top); ctx.quadraticCurveTo(x + s * .1, (gy + top) / 2, x + s * .34, gy); ctx.fill();
      for (let i = 0; i < 7; i++) { ctx.fillStyle = g8(214 + (i % 3) * 14); ctx.beginPath(); ctx.ellipse(x + (i - 3) * s * .24, top - Math.sin(i * 1.1 + 1) * s * .12, s * .34, s * .26, 0, 0, TAU); ctx.fill(); }
      ctx.fillStyle = g8(120, .5); ctx.beginPath(); ctx.ellipse(x, top + s * .16, s * .8, s * .1, 0, 0, TAU); ctx.fill();
    });
    const flash = 1 - seg(k, 0, .14); if (flash > 0) { ctx.fillStyle = g8(255, flash); ctx.fillRect(0, 0, w, h); }
  }

  SCENES.warroom = {
    len: 1000,
    rest: .3,
    init(el, st) {
      st.k = kit(el, {
        label: 'Black and white. A bomber above the clouds; a ring of light over a round table of men under huge wall maps; a telephone box and a soldier shooting a drinks machine; the bomber flying low over snow; a man in a cowboy hat riding a falling bomb; mushroom clouds along the horizon.',
        kicker: 'Two hours to doom',
        readout: ['Recall code'],
        beats: [
          [.02, .11, 'A general has gone mad and sent his bombers to attack Russia. Only he knows the three letters that call them back.'],
          [.14, .4, 'The War Room. The President, his generals and the Russian ambassador watch the bombers crawl across the Big Board.'],
          [.43, .55, 'The code is found in the general’s doodles. The officer who has it must ring the President from a pay phone, and has no change.'],
          [.58, .72, 'One bomber never hears the recall. A missile has destroyed its radio, and it comes in low, under the radar.'],
          [.75, .89, 'Its bomb doors jam. The pilot climbs down to free them and rides the bomb out, waving his hat.'],
          [.92, 1.01, 'It sets off the Russians’ Doomsday Machine. The film ends on these clouds, and a song from 1939: “We’ll Meet Again”.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .12, wing], [.12, .42, room], [.42, .57, call], [.57, .74, low], [.74, .91, bombShot], [.91, 1, end]]);
      vig(ctx, w, h, .55);
      st.k.read(0, p < .43 ? '? ? ?' : 'O P E');
      if (cross(st, 'coin', p, .504)) Sound.thump(120, .4);
      if (cross(st, 'end', p, .912)) Sound.thump(34, .9);
      st.k.beat(p);
    },
  };

  // Eight engines heard from inside, and a side drum keeping march time.
  Sound.beds.warroom = function () {
    return this.bed(2.2, (k) => {
      k.osc('sawtooth', 55, .03, k.filter('lowpass', 220)); k.noise('lowpass', 300, .5, .09);
      let i = 0;
      k.every(210, () => { if ([0, 2, 3, 4, 6].includes(i++ % 8)) this.burst(k.out, 'bandpass', 1800, 1, .045, .07); });
    });
  };
}

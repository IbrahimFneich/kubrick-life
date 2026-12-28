// Spartacus (1960). Colour, wide. Six shots, cut with dips to black:
//   1 The school   the arena of a gladiator school: a swordsman and a man with net and trident fight for four guests
//                  in a box; the winner spares the loser and throws his trident at the box instead
//   2 The march    the slave army on the road to the sea at sunset, the mountain behind it
//   3 The legions  seen from the slaves' hill: across the valley Rome's army comes on in blocks, in step, like a
//                  chessboard, and then closes its gaps into solid lines
//   4 The fire     the slaves roll burning logs down the slope into the front rank
//   5 The hill     the prisoners, sitting; one stands up, then another, then all of them
//   6 The road     one vanishing point: the road to Rome lined with crosses; a cart drives away down it
// Shots 3 and 6 are built in metres.
{
  const FIRE = sprite([[0, 'rgba(255,240,180,.95)'], [.35, 'rgba(255,150,40,.55)'], [1, 'rgba(200,40,0,0)']]);
  const DUST = sprite([[0, 'rgba(214,180,130,.5)'], [.5, 'rgba(214,180,130,.18)'], [1, 'rgba(214,180,130,0)']]);
  let PAVE;
  function build() {
    PAVE = document.createElement('canvas'); PAVE.width = 192; PAVE.height = 96;
    const g = PAVE.getContext('2d'); g.fillStyle = '#6d6558'; g.fillRect(0, 0, 192, 96);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { g.fillStyle = `rgb(${130 + hash(i * 7 + j) * 40 | 0},${120 + hash(i * 7 + j) * 36 | 0},${104 + hash(i * 7 + j) * 30 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 - 16 + 2, j * 32 + 2, 28, 28); }
  }
  const cloud = (ctx, x, y, s, a) => { ctx.fillStyle = `rgba(255,250,240,${a})`; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(x + (i - 2) * s * .5, y - Math.sin(i * 1.3) * s * .16, s * .5, s * .26, 0, 0, TAU); ctx.fill(); } };

  // ---- 1. The school ----
  function school(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .78;
    sky(ctx, w, h, [[0, '#3f79b8'], [1, '#a9cfe6']], 0, h * .4);
    // the palisade round the arena, and the box above it with its red awning
    ctx.fillStyle = '#6b4a2c'; ctx.fillRect(0, h * .3, w, h * .4); ctx.fillStyle = '#573a20'; for (let x = 0; x < w; x += m * .035) ctx.fillRect(x, h * .3, 2, h * .4);
    const bx = w / 2, bw = Math.min(w * .5, m * .8), by = h * .16;
    ctx.fillStyle = '#8a1f17'; poly(ctx, [[bx - bw * .56, by], [bx + bw * .56, by], [bx + bw * .5, by + h * .07], [bx - bw * .5, by + h * .07]]); ctx.fill();
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(bx - bw / 2, by + h * .07, bw, h * .2);
    [-.3, -.1, .1, .3].forEach((o, i) => human(ctx, bx + o * bw, by + h * .33, m * .2, { color: ['#efe6d0', '#b9d2e8', '#efe6d0', '#e8c9d0'][i], coat: 1 }));
    ctx.fillStyle = '#c9a35a'; ctx.fillRect(bx - bw / 2, by + h * .2, bw, h * .14); ctx.fillStyle = '#8a1f17'; ctx.fillRect(bx - bw * .3, by + h * .2, bw * .6, h * .14);
    const g = ctx.createLinearGradient(0, h * .66, 0, h); g.addColorStop(0, '#d9b578'); g.addColorStop(1, '#b98a4c'); ctx.fillStyle = g; ctx.fillRect(0, h * .66, w, h);
    // the swordsman is down; the trident is at his throat; then it flies at the box
    const hs = m * .34, turn = smooth(seg(k, .55, .7)), fly = seg(k, .7, .95);
    ctx.save(); ctx.translate(w * .4, fy + m * .04); ctx.rotate(-1.25); human(ctx, 0, 0, hs, { color: '#3a2415' }); ctx.restore();
    ctx.fillStyle = '#9a9aa0'; ctx.beginPath(); ctx.ellipse(w * .36, fy + m * .02, hs * .16, hs * .05, 0, 0, TAU); ctx.fill();
    human(ctx, w * .55, fy + m * .04, hs * 1.08, { color: '#1c110a', dir: turn > .5 ? 1 : -1 });
    const tx0 = w * .55 - hs * .1, ty0 = fy - hs * .6, ang = mix(2.6, -1.35, turn), tx = mix(tx0, bx - bw * .05, smooth(fly)), ty = mix(ty0, by + h * .22, smooth(fly));
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang); ctx.strokeStyle = '#2a2a2e'; ctx.lineWidth = hs * .025; ctx.beginPath(); ctx.moveTo(-hs * .5, 0); ctx.lineTo(hs * .5, 0); ctx.moveTo(hs * .5, -hs * .07); ctx.lineTo(hs * .5, hs * .07); [-.07, 0, .07].forEach((o) => { ctx.moveTo(hs * .5, hs * o); ctx.lineTo(hs * .64, hs * o); }); ctx.stroke(); ctx.restore();
  }

  // ---- 2. The march ----
  function march(ctx, w, h, k, t) {
    const m = Math.min(w, h), hy = h * .56;
    sky(ctx, w, h, [[0, '#33416e'], [.5, '#c7705a'], [.8, '#f0a04e'], [1, '#f7cf7a']], 0, hy);
    ctx.fillStyle = '#fff1c0'; ctx.beginPath(); ctx.arc(w * .76, hy - m * .03, m * .05, 0, TAU); ctx.fill(); glow(ctx, w * .76, hy - m * .03, m * .5, [255, 214, 140], .5);
    // the mountain, the sea under the sun, and the road winding down
    ctx.fillStyle = '#5a3f55'; poly(ctx, [[w * .02, hy], [w * .26, hy - h * .3], [w * .32, hy - h * .28], [w * .36, hy - h * .3], [w * .62, hy]]); ctx.fill();
    ctx.fillStyle = '#d98a52'; ctx.fillRect(w * .5, hy - 2, w * .5, m * .03);
    ctx.fillStyle = '#4a3a2a'; ctx.fillRect(0, hy + m * .02, w, h); ridge(ctx, w, h, hy + m * .06, m * .05, 3, 4, '#3c2f22');
    // thousands on the road: a river of heads from the mountain to the bottom of the picture
    const road = (u) => [w * (.3 + Math.sin(u * 5) * .12 * (1 - u) + u * .16), mix(hy + m * .02, h * 1.05, u * u)];
    const r = rng(9);
    for (let i = 0; i < 300; i++) {
      const u = ((r() + k * .25) % 1), [x, y] = road(u), s = m * mix(.008, .2, u * u), ox = (r() - .5) * s * 7;
      if (s < m * .05) { ctx.fillStyle = r() > .5 ? '#2a1c12' : '#6b4a30'; ctx.fillRect(x + ox, y - s, s * .5, s); r(); }
      else human(ctx, x + ox, y, s, { color: ['#1d130c', '#3a2616', '#2a1a10'][i % 3], walk: t * .9 + i, coat: r() > .6 ? 1 : 0 });
    }
    for (let i = 0; i < 6; i++) { const u = (i / 6 + k * .25) % 1, [x, y] = road(u), s = m * (.1 + u * .5); ctx.globalAlpha = .35; ctx.drawImage(DUST, x - s, y - s * .6, s * 2, s); } ctx.globalAlpha = 1;
  }

  // ---- 3. The legions ----
  function legions(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, hz = h * .34, f = Math.max(w, h * .8) * .9, CAM = 70;
    sky(ctx, w, h, [[0, '#2f6db3'], [1, '#b9d8ea']], 0, hz);
    cloud(ctx, w * .2, h * .12, m * .14, .9); cloud(ctx, w * .7, h * .2, m * .2, .8); cloud(ctx, w * .9, h * .08, m * .1, .7);
    ridge(ctx, w, h, hz, h * .08, 2.5, 7, '#7c9a8a'); ridge(ctx, w, h, hz + h * .02, h * .05, 4, 3, '#6f8a5c');
    const g = ctx.createLinearGradient(0, hz, 0, h); g.addColorStop(0, '#8a9a5c'); g.addColorStop(.5, '#9a8c50'); g.addColorStop(1, '#6b5a30'); ctx.fillStyle = g; ctx.fillRect(0, hz + h * .03, w, h);
    // three lines of eight blocks, each block ten men by six; the second line stands behind the gaps of the first.
    // They come on in step; near the end the second line walks up into the gaps and the front becomes one wall.
    const adv = smooth(seg(k, 0, .85)) * 350, close = smooth(seg(k, .6, .92)), step = Math.sin(k * 90);
    for (let line = 2; line >= 0; line--) for (let b = 0; b < 8; b++) {
      const zb = 580 - adv + line * 54 - (line === 1 ? close * 54 : 0), xb = (b - 3.5) * 44 + (line === 1 ? 22 : 0);
      for (let r = 5; r >= 0; r--) {
        const z = zb + r * 3.4, s = 1.9 * f / z, y = hz + CAM * f / z;
        if (y > h + s) continue;
        for (let c = 0; c < 10; c++) { const x = cx + (xb + (c - 4.5) * 2) * f / z; ctx.fillStyle = '#a3241b'; ctx.fillRect(x - s * .22, y - s * .8 + ((c + r) % 2 ? step : -step) * s * .04, s * .44, s * .8); ctx.fillStyle = '#e0b04c'; ctx.fillRect(x - s * .16, y - s, s * .32, s * .24); }
      }
      // the standard at the head of each block, and the dust behind it
      const zs = zb - 2, sx = cx + xb * f / zs, sy = hz + CAM * f / zs, ss = 4 * f / zs;
      ctx.fillStyle = '#e0b04c'; ctx.fillRect(sx - 1, sy - ss, Math.max(1.5, ss * .05), ss); ctx.fillStyle = '#c22a1e'; ctx.fillRect(sx - ss * .12, sy - ss, ss * .24, ss * .24);
      const ds = 26 * f / zb; ctx.globalAlpha = .28; ctx.drawImage(DUST, sx - ds, hz + CAM * f / (zb + 24) - ds * .5, ds * 2, ds); ctx.globalAlpha = 1;
    }
    // our side of the valley: the slave army waiting on the slope, backs to us
    ctx.fillStyle = '#3d3018'; ctx.beginPath(); ctx.moveTo(0, h * .84); ctx.quadraticCurveTo(w * .5, h * .76, w, h * .86); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
    for (let r = 0; r < 3; r++) { const s = m * (.13 + r * .05), n = Math.ceil(w / (s * .42)) + 1; for (let i = 0; i < n; i++) { const x = (i + (r % 2) * .5) * s * .42, y = h * (.9 + r * .07) + Math.sin(i * 2.1) * s * .05; human(ctx, x, y, s, { color: ['#3a2616', '#24170d', '#120b06'][r] }); if (i % 3 === 0) { ctx.fillStyle = ['#3a2616', '#24170d', '#120b06'][r]; ctx.fillRect(x + s * .13, y - s * 1.5, Math.max(1.5, s * .025), s * 1.1); } } }
  }

  // ---- 4. The fire ----
  function fire(ctx, w, h, k, t) {
    const m = Math.min(w, h), slope = (x) => h * .5 + (x / w) * h * .36;
    sky(ctx, w, h, [[0, '#1b2444'], [.6, '#7a4a52'], [1, '#d98a4a']], 0, h * .9);
    ctx.fillStyle = '#2c2414'; ctx.beginPath(); ctx.moveTo(0, slope(0)); ctx.lineTo(w, slope(w)); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
    // the shield wall at the foot of the slope
    for (let i = 0; i < 16; i++) { const x = w * (.72 + i * .02), y = slope(x), s = m * .12; human(ctx, x, y, s, { color: '#5a0f0a', dir: -1, hat: 'helmet' }); ctx.fillStyle = '#b3261e'; ctx.fillRect(x - s * .26, y - s * .78, s * .22, s * .6); ctx.fillStyle = '#e0b04c'; ctx.beginPath(); ctx.arc(x - s * .15, y - s * .48, s * .05, 0, TAU); ctx.fill(); }
    // men at the top heaving, and four rollers on their way down, one after another
    for (let i = 0; i < 9; i++) human(ctx, w * (.02 + i * .03), slope(w * (.02 + i * .03)), m * .13, { color: '#140c06', walk: t + i });
    for (let i = 0; i < 4; i++) {
      const u = c01(k * 1.9 - i * .28); if (u <= 0) continue;
      const x = w * mix(.12, .74, u * u * .6 + u * .4), y = slope(x), r = m * .03;
      for (let j = 0; j < 7; j++) { const a = (t * 1.6 + j / 7) % 1, d = r * (1.4 + a * 2.4); ctx.globalAlpha = (1 - a) * .9; ctx.drawImage(FIRE, x - d - a * r * 3 + (hash(j) - .5) * r * 2, y - r - d - a * r * 3.4, d * 2, d * 2); }
      ctx.globalAlpha = 1; ctx.fillStyle = '#1a0d04'; ctx.beginPath(); ctx.arc(x, y - r, r, 0, TAU); ctx.fill(); ctx.strokeStyle = '#ffb040'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - r, r * .7, t * 9 + i, t * 9 + i + 3); ctx.stroke();
      glow(ctx, x, y - r, r * 7, [255, 150, 50], .35);
    }
  }

  // ---- 5. The hill ----
  function hill(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    sky(ctx, w, h, [[0, '#2a2f55'], [.5, '#9a5a5a'], [1, '#e8a45a']], 0, h * .5);
    const top = (x) => h * (.36 + .1 * Math.sin(x / w * 3 + 1) + .04 * Math.sin(x / w * 9));
    ctx.fillStyle = '#3a2c1c'; ctx.beginPath(); ctx.moveTo(0, h); for (let x = 0; x <= w; x += 10) ctx.lineTo(x, top(x)); ctx.lineTo(w, h); ctx.fill();
    // guards along the skyline with their spears
    for (let i = 0; i < 9; i++) { const x = w * (.05 + i * .115); human(ctx, x, top(x) + 2, m * .07, { color: '#12090a', hat: 'helmet' }); ctx.fillStyle = '#12090a'; ctx.fillRect(x + m * .012, top(x) - m * .1, 1.5, m * .1); }
    // the prisoners: rows of sitting men. The first to stand is a little left of the middle; it spreads from him.
    const ox = w * .42, oy = h * .66;
    for (let r = 0; r < 9; r++) { const s = m * (.07 + r * .017), y = h * (.5 + r * .058), n = Math.ceil(w / (s * .62)) + 1; for (let i = 0; i < n; i++) { const x = (i + (r % 2) * .5) * s * .62, d = Math.hypot((x - ox) / w, (y - oy) / h * 1.6), up = smooth(seg(k, .12 + d * 1.1, .2 + d * 1.1)); const col = ['#5a4028', '#4a3420', '#3a2818'][(i + r) % 3]; if (up < .02) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * .5, s * .085, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y - s * .2, s * .16, s * .22, 0, Math.PI, TAU); ctx.fill(); } else human(ctx, x, y, s * mix(.55, 1, up), { color: up > .5 ? '#20140a' : col }); } }
    // the officer who asks the question, on a horse at the right
    const hx = w * .88, hy2 = h * .86, s = m * .2; ctx.fillStyle = '#12090a'; ctx.beginPath(); ctx.ellipse(hx, hy2 - s * .7, s * .5, s * .2, 0, 0, TAU); ctx.fill(); ctx.fillRect(hx - s * .4, hy2 - s * .7, s * .07, s * .7); ctx.fillRect(hx + s * .32, hy2 - s * .7, s * .07, s * .7); poly(ctx, [[hx - s * .4, hy2 - s * .8], [hx - s * .7, hy2 - s * 1.2], [hx - s * .86, hy2 - s * 1.1], [hx - s * .5, hy2 - s * .6]]); ctx.fill();
    human(ctx, hx, hy2 - s * .78, s * .8, { color: '#12090a', hat: 'helmet', dir: -1 }); ctx.fillStyle = '#8a1f17'; poly(ctx, [[hx + s * .04, hy2 - s * 1.4], [hx + s * .3, hy2 - s * .9], [hx + s * .06, hy2 - s * .9]]); ctx.fill();
  }

  // ---- 6. The road ----
  function road(ctx, w, h, k, t) {
    const cx = w / 2, hz = h * .52, f = Math.max(w, h * .9) * .7, P = persp(cx, hz, f), EYE = 1.7, cam = k * 14;
    sky(ctx, w, h, [[0, '#28345e'], [.55, '#a8607a'], [.85, '#f0a868'], [1, '#f8d890']], 0, hz);
    ridge(ctx, w, h, hz, h * .05, 3, 5, '#4a3d50');
    ctx.fillStyle = '#4a4630'; ctx.fillRect(0, hz, w, h - hz);
    floor7(ctx, PAVE, { cx, hz, f, camH: EYE, wid: 5, rep: 2.5, off: cam, y0: hz + 1, y1: h, far: 140 });
    fog(ctx, w, hz, h * .03, [248, 200, 140], .7);
    // the crosses, far to near, on both sides: a post, a beam, and a dark shape on it
    for (let i = 22; i >= 0; i--) { const z = i * 7 + 5 - (cam % 7); if (z < 2.2) continue; const tone = mix(10, 120, c01(z / 150)); for (let side = -1; side <= 1; side += 2) { const [x, y] = P(side * 4.4, EYE, z), s = f / z; ctx.fillStyle = `rgb(${tone | 0},${tone * .7 | 0},${tone * .75 | 0})`; ctx.fillRect(x - .09 * s, y - 3.6 * s, .18 * s, 3.6 * s); ctx.fillRect(x - 1.05 * s, y - 3.3 * s, 2.1 * s, .16 * s); ctx.fillRect(x - .16 * s, y - 3.25 * s, .32 * s, 1.7 * s); ctx.beginPath(); ctx.arc(x, y - 3.4 * s, .13 * s, 0, TAU); ctx.fill(); } }
    // the cart: a driver, a woman holding a child, going away from us
    const cz = 9 + k * 26, [x, y] = P(0, EYE, cz), s = f / cz;
    ctx.fillStyle = '#1a1010'; ctx.fillRect(x - 1 * s, y - 1.5 * s, 2 * s, 1 * s); ctx.beginPath(); ctx.arc(x - 1.05 * s, y - .6 * s, .6 * s, 0, TAU); ctx.arc(x + 1.05 * s, y - .6 * s, .6 * s, 0, TAU); ctx.fill();
    human(ctx, x - .5 * s, y - 1.4 * s, 1.3 * s, { color: '#1a1010', hat: 'brim' }); human(ctx, x + .45 * s, y - 1.4 * s, 1.2 * s, { color: '#5a2030', coat: 1 });
  }

  SCENES.legion = {
    len: 1000,
    rest: .5,
    init(el, st) {
      build();
      st.k = kit(el, {
        label: 'A gladiator sparing his opponent in an arena and throwing his trident at the spectators’ box; a slave army walking to the sea at sunset; Roman legions advancing across a valley in blocks like a chessboard; burning logs rolled down a slope; prisoners standing up one after another on a hillside; a road lined with crosses.',
        kicker: 'Italy, the first century before Christ',
        beats: [
          [.02, .13, 'A school where slaves are trained to kill each other for guests from Rome. The winner will not finish it. He throws his trident at the guests.'],
          [.16, .29, 'The gladiators break out, and the slaves of every estate walk off to join them.'],
          [.32, .56, 'Rome answers with its legions. They cross the valley in blocks, in step, and close into lines without a word.'],
          [.59, .7, 'The slaves send burning logs down the slope.'],
          [.73, .87, 'The survivors are offered their lives if they point out their leader. One stands and says he is Spartacus. Then another. Then all of them.'],
          [.9, 1.01, 'They are crucified along the road to Rome. His wife is driven past with their son, who is free.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .15, school], [.15, .31, march], [.31, .58, legions], [.58, .72, fire], [.72, .89, hill], [.89, 1, road]]);
      vig(ctx, w, h, .4);
      if (cross(st, 'horn', p, .33)) Sound.horn(98, 3.5, .16);
      st.k.beat(p);
    },
  };

  // An army in step, a long way off: the tramp, and a drum on every fourth pace.
  Sound.beds.legion = function () {
    return this.bed(4, (k) => {
      k.noise('lowpass', 240, .5, .07);
      let i = 0;
      k.every(520, () => { this.burst(k.out, 'lowpass', 300, .8, .16, .2); if (i++ % 4 === 0) this.blip(k.out, 80, 46, .4, .4); });
    });
  };
}

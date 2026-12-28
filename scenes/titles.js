// Kubrick Life: the thirteen film titles.
// Every chapter opens on its title, and each title is drawn for its own film:
//   raft      Fear and Desire        words on a river in fog, with their reflection broken by the current
//   roof      Killer's Kiss          a neon sign on a brick wall, coming on tube by tube, one tube faulty
//   track     The Killing            the letters run in from the left like horses and arrive out of order
//   trench    Paths of Glory         the camera backs away from the words down a trench, under shellfire
//   legion    Spartacus              soldiers march up and stand in the shape of the letters
//   road      Lolita                 the word painted long on a night road, and two headlights in the mirror
//   warroom   Dr. Strangelove        letters on a board of lamps, each one spinning until it is decoded
//   monolith  2001: A Space Odyssey  streaks of coloured light that draw in to the words, under a sun and a crescent
//   ludovico  A Clockwork Orange     flat colour cards that cut, and every O is an eye
//   candle    Barry Lyndon           engraved capitals in a gilt frame, lit by one candle, in a slow pull back
//   overlook  The Shining            written backwards on a door in red; a mirror slides in and reads it
//   corps     Full Metal Jacket      stencilled on an olive crate, letter by letter
//   fidelio   Eyes Wide Shut         spelt in fairy lights, which close at the end like an eye
// A title is a scene like any other (SCENES['t-name']), set on the opener of its chapter. The real heading stays
// in the page for screen readers and for visitors who asked for reduced motion; with motion on it is hidden and the
// canvas draws the words. `p` is the scroll through the opener, 0 to 1; `t` only moves what flickers or drifts.
{
  const FX = document.documentElement.classList.contains('fx-on');
  const JOST = "800 {s}px 'Jost', 'Futura', 'Century Gothic', sans-serif";
  const MIST = sprite([[0, 'rgba(150,156,150,.55)'], [.5, 'rgba(150,156,150,.2)'], [1, 'rgba(150,156,150,0)']]);
  const FLAME = sprite([[0, 'rgba(255,250,220,1)'], [.3, 'rgba(255,196,90,.7)'], [1, 'rgba(255,120,20,0)']]);
  const BULB = ['255,214,130', '255,90,74', '90,210,122', '90,168,255'].map((c) => sprite([[0, `rgba(${c},1)`], [.25, `rgba(${c},.55)`], [1, `rgba(${c},0)`]]));
  const ORD = (n) => `${n}${['th', 'st', 'nd', 'rd'][n % 10 < 4 && (n % 100 < 11 || n % 100 > 13) ? n % 10 : 0]}`;

  // tkit(el, opts) gives an opener its canvas and lays its title out to fit.
  //   wide, narrow  the title as lines of capitals, for a wide picture and for an upright phone
  //   font, track   the face and the letter spacing (as a share of the size)
  //   fill, tall    how much of the picture's width and height the title may take
  function tkit(el, { wide, narrow, font = JOST, track = .03, fill = .86, tall = .42 }) {
    const stage = el.querySelector('.stage'), cv = document.createElement('canvas');
    cv.className = 'cv tcv'; cv.setAttribute('aria-hidden', 'true'); stage.prepend(cv);
    el.classList.add('special');
    stage.querySelectorAll('.op-title, .op-hz').forEach((n) => n.removeAttribute('data-fx'));
    const ctx = cv.getContext('2d');
    let L = null, key = '', dpr = 1;
    const setFont = (c, s) => { c.font = font.replace('{s}', s.toFixed(2)); if ('letterSpacing' in c) c.letterSpacing = `${(s * track).toFixed(2)}px`; c.textAlign = 'left'; c.textBaseline = 'middle'; };
    const glyphs = (c, col) => { c.fillStyle = col; L.glyphs.forEach((g) => c.fillText(g.ch, g.x, g.y)); };
    return {
      cv, ctx,
      // Call first: fits and clears the canvas, fades it in and out with the opener, returns its size in CSS pixels.
      size(p) {
        fit(cv); dpr = cv.width / Math.max(1, cv.clientWidth); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const w = cv.clientWidth, h = cv.clientHeight;
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, w, h);
        cv.style.opacity = Math.min(seg(p, -.04, .05), 1 - seg(p, .86, .97)).toFixed(3);
        return { w, h };
      },
      // The layout for this size of picture: the size of the type, the box of the title, and where every letter goes.
      // A letter's y is where fillText wants it; the middle of its capital is at y + L.mid.
      lay(w, h) {
        const id = `${w}x${h}:${document.fonts.status}`;
        if (id === key) return L;
        key = id;
        const lines = w < h * .9 ? narrow : wide;
        setFont(ctx, 100);
        const widths = lines.map((l) => [...l].reduce((a, ch) => a + ctx.measureText(ch).width, 0) - 100 * track);
        const s = Math.min(w * (w < 700 ? Math.min(fill, .76) : fill) / Math.max(...widths) * 100, h * tall / lines.length); // a phone keeps a margin for the label down its edge
        setFont(ctx, s);
        const o = ctx.measureText('O'), mid = (o.actualBoundingBoxDescent - o.actualBoundingBoxAscent) / 2, cap = o.actualBoundingBoxAscent + o.actualBoundingBoxDescent;
        const lh = s * 1.04, bh = lh * (lines.length - 1) + cap, list = [];
        let bw = 0;
        lines.forEach((l, li) => {
          const lw = widths[li] * s / 100; bw = Math.max(bw, lw);
          let x = w / 2 - lw / 2;
          [...l].forEach((ch) => { const cw = ctx.measureText(ch).width; if (ch !== ' ') list.push({ ch, x, y: h / 2 - bh / 2 + cap / 2 + li * lh - mid, w: cw - s * track, line: li }); x += cw; });
        });
        return (L = { lines, s, lh, cap, mid, bw, bh, glyphs: list, x0: w / 2 - bw / 2, y0: h / 2 - bh / 2, masks: {}, pts: {} });
      },
      font(s = L.s) { setFont(ctx, s); },
      fill(col) { setFont(ctx, L.s); glyphs(ctx, col); },
      // The whole title as one picture in one colour, cropped to its box plus a margin: { c, x, y, w, h }.
      mask(col = '#fff') {
        if (!L.masks[col]) {
          const pad = L.s * .25, d = Math.min(2, dpr), c = document.createElement('canvas');
          c.width = Math.ceil((L.bw + pad * 2) * d); c.height = Math.ceil((L.bh + pad * 2) * d);
          const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, -(L.x0 - pad) * d, -(L.y0 - pad) * d);
          setFont(g, L.s); glyphs(g, col);
          L.masks[col] = { c, x: L.x0 - pad, y: L.y0 - pad, w: L.bw + pad * 2, h: L.bh + pad * 2 };
        }
        return L.masks[col];
      },
      // Where a grid of dots must stand to spell the title: [[x, y], …], one for every `step` pixels of letter.
      points(step) {
        const id = step.toFixed(1);
        if (!L.pts[id]) {
          const pad = 2, c = document.createElement('canvas');
          c.width = Math.ceil(L.bw + pad * 2); c.height = Math.ceil(L.bh + pad * 2);
          const g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(1, 0, 0, 1, -(L.x0 - pad), -(L.y0 - pad));
          setFont(g, L.s); glyphs(g, '#fff');
          const d = g.getImageData(0, 0, c.width, c.height).data, out = [];
          for (let y = step / 2; y < c.height; y += step) for (let x = step / 2; x < c.width; x += step) if (d[((y | 0) * c.width + (x | 0)) * 4 + 3] > 110) out.push([L.x0 - pad + x, L.y0 - pad + y]);
          L.pts[id] = out;
        }
        return L.pts[id];
      },
    };
  }
  const title = (name, opts, draw) => {
    SCENES[`t-${name}`] = {
      len: 260,
      rest: .6,
      init(el, st) { st.k = tkit(el, opts); },
      frame(p, t, el, st) {
        if (!FX) return; // without motion the page shows the plain heading
        const k = st.k, { w, h } = k.size(p), L = k.lay(w, h);
        draw(k.ctx, w, h, c01(p), t, L, k, st);
      },
    };
  };

  // ---- 01 Fear and Desire: on the river, in fog ----
  title('raft', { wide: ['FEAR AND DESIRE'], narrow: ['FEAR AND', 'DESIRE'] }, (ctx, w, h, p, t, L, k) => {
    const m = Math.min(w, h), show = smooth(seg(p, .04, .44)), bob = Math.sin(t * .9) * m * .004, wy = L.y0 + L.bh + L.s * .14, M = k.mask('#e3e4df'), sc = M.c.height / M.h, deep = L.bh + L.s * .1;
    ctx.globalAlpha = show; ctx.drawImage(M.c, M.x, M.y + bob, M.w, M.h);
    // the same words in the water under them, cut into strips and pushed about by the current
    for (let d = 0; d < deep; d += 3) {
      const src = (wy - d - 3 - bob - M.y) * sc;
      if (src < 0 || src > M.c.height - 3 * sc) continue;
      ctx.globalAlpha = show * .42 * (1 - d / deep);
      ctx.drawImage(M.c, 0, src, M.c.width, 3 * sc, M.x + Math.sin(t * 1.7 + d * .11) * m * .005 * (1 + d / deep * 2.5), wy + d, M.w, 3.4);
    }
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(227,228,223,.16)'; ctx.fillRect(0, wy, w, 1);
    ctx.fillStyle = 'rgba(227,228,223,.07)'; for (let i = 0; i < 26; i++) ctx.fillRect((hash(i) * w + t * 12 * (.4 + hash(i + 3))) % w, wy + 6 + hash(i + 6) * (h - wy), m * (.04 + hash(i + 9) * .1), 1.2);
    // fog on the water: thick at first, thinning as the words come clear
    ctx.globalAlpha = mix(.95, .28, show);
    for (let i = 0; i < 9; i++) { const s = m * (.5 + hash(i + 2) * .6), x = ((hash(i) + t * .012 * (.5 + hash(i + 4))) % 1.3 - .15) * w; ctx.drawImage(MIST, x - s, wy - s * .42 + (hash(i + 7) - .5) * L.bh, s * 2, s * .8); }
    ctx.globalAlpha = 1;
  });

  // ---- 02 Killer's Kiss: a neon sign ----
  title('roof', { wide: ['KILLER’S KISS'], narrow: ['KILLER’S', 'KISS'] }, (ctx, w, h, p, t, L, k) => {
    const m = Math.min(w, h), s = L.s, n = L.glyphs.length;
    ctx.fillStyle = '#08080a'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.035)';
    for (let y = 0, r = 0; y < h; y += m * .04, r++) { ctx.fillRect(0, y, w, 1); for (let x = (r % 2) * m * .06; x < w; x += m * .12) ctx.fillRect(x, y, 1, m * .04); }
    let lit = 0;
    const state = L.glyphs.map((g, i) => { const at = .08 + i * (.44 / n), age = p - at; if (age < 0) return 0; lit++; const shaky = age < .03 || i === 3; return shaky && hash(Math.floor(t * 18) + i * 7) < (i === 3 ? .22 : .5) ? .25 : 1; });
    glow(ctx, w / 2, h / 2, L.bw * .8, [150, 200, 255], .16 * lit / n);
    k.font(); ctx.lineJoin = 'round';
    L.glyphs.forEach((g, i) => {
      ctx.strokeStyle = '#27272c'; ctx.lineWidth = s * .03; ctx.strokeText(g.ch, g.x, g.y); // the tube, unlit
      const f = state[i]; if (!f) return;
      [[.17, .05], [.1, .11], [.055, .28]].forEach(([lw, a]) => { ctx.strokeStyle = `rgba(170,215,255,${a * f})`; ctx.lineWidth = s * lw; ctx.strokeText(g.ch, g.x, g.y); });
      ctx.strokeStyle = `rgba(255,255,255,${f})`; ctx.lineWidth = s * .024; ctx.strokeText(g.ch, g.x, g.y);
    });
  });

  // ---- 03 The Killing: a race, and an order that is not the order of the word ----
  title('track', { wide: ['THE KILLING'], narrow: ['THE', 'KILLING'] }, (ctx, w, h, p, t, L, k, st) => {
    const n = L.glyphs.length, s = L.s;
    if (!st.rank || st.rank.length !== n) { const r = rng(56), order = L.glyphs.map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } st.rank = []; order.forEach((g, place) => { st.rank[g] = place; }); }
    // the rail they run along
    ctx.fillStyle = 'rgba(18,18,18,.55)'; ctx.fillRect(0, L.y0 + L.bh + s * .12, w, 2);
    for (let x = ((-p * w * 2) % (s * .6)) - s * .6; x < w; x += s * .6) ctx.fillRect(x, L.y0 + L.bh + s * .12, 2, s * .1);
    L.glyphs.forEach((g, i) => {
      const at = .1 + st.rank[i] / n * .44, u = seg(p, at - .17, at), e = 1 - (1 - u) ** 3, x = g.x - (1 - e) * w * 1.1;
      if (u <= 0) return;
      k.font(); ctx.fillStyle = '#121212';
      if (u < 1) for (let j = 1; j <= 6; j++) { ctx.globalAlpha = .13 * (1 - j / 7); ctx.fillText(g.ch, x - j * (1 - e) * s * .55 - j * 3, g.y); }
      ctx.globalAlpha = 1; ctx.fillText(g.ch, x, g.y);
      // the place it came in, shown until the last one is home
      const tag = seg(p, at, at + .025) * (1 - seg(p, .6, .68));
      if (tag > 0) { ctx.globalAlpha = tag * .8; ctx.font = `500 ${Math.max(9, s * .11).toFixed(1)}px 'IBM Plex Mono', monospace`; if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'; ctx.textAlign = 'center'; ctx.fillText(ORD(st.rank[i] + 1), g.x + g.w / 2, g.line ? g.y + L.mid + L.cap * .5 + s * .34 : g.y + L.mid - L.cap * .5 - s * .16); ctx.globalAlpha = 1; }
    });
  });

  // ---- 04 Paths of Glory: the camera backs away, down the trench ----
  title('trench', { wide: ['PATHS OF GLORY'], narrow: ['PATHS OF', 'GLORY'] }, (ctx, w, h, p, t, L, k, st) => {
    if (!st.tex) { const c = st.tex = document.createElement('canvas'); c.width = 128; c.height = 96; const g = c.getContext('2d'); for (let j = 0; j < 4; j++) { g.fillStyle = `rgb(${70 + (j % 2) * 16},${70 + (j % 2) * 16},${68 + (j % 2) * 14})`; g.fillRect(0, j * 24, 128, 24); g.fillStyle = '#1a1a19'; g.fillRect(0, j * 24, 128, 3); } }
    const m = Math.min(w, h), cx = w / 2, hz = h * .5, f = Math.max(w, h * .9) * .6, P = persp(cx, hz, f), W = 2, TOP = -1.5, FL = 1.6, far = 46, cam = p * 30;
    const fl = Math.max(...[.14, .33, .5].map((a) => seg(p, a, a + .005) * (1 - seg(p, a + .007, a + .032))));
    const sk = ctx.createLinearGradient(0, 0, 0, hz); sk.addColorStop(0, '#76766f'); sk.addColorStop(1, '#cfcfc8'); ctx.fillStyle = sk; ctx.fillRect(0, 0, w, hz + 2);
    if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${fl * .7})`; ctx.fillRect(0, 0, w, hz + 2); }
    floor7(ctx, st.tex, { cx, hz, f, camH: FL, wid: W, rep: 1.6, off: -cam, y0: hz + 1, y1: h, far });
    for (let side = -1; side <= 1; side += 2) {
      const x = side * W / 2, a = P(x * 1.5, TOP, .45), b = P(x * 1.12, TOP, far), c = P(x, FL, far), d = P(x, FL, .45), g = ctx.createLinearGradient(a[0], 0, cx, 0);
      g.addColorStop(0, '#050505'); g.addColorStop(.75, '#161615'); g.addColorStop(.94, '#363634'); g.addColorStop(1, '#5c5c58');
      ctx.fillStyle = g; poly(ctx, [[side < 0 ? 0 : w, a[1] - m * .1], a, b, c, d, [side < 0 ? 0 : w, h]]); ctx.fill();
      for (let i = 16; i >= 0; i--) { const z = (cam % 2.6) + i * 2.6; if (z < 1.2) continue; const lean = mix(1.5, 1.12, c01(z / 20)), tone = mix(8, 110, c01(z / far) ** .7) | 0; ctx.fillStyle = `rgb(${tone},${tone},${tone})`; poly(ctx, [P(x * lean, TOP, z), P(x, FL, z), P(x, FL, z + .22), P(x * lean, TOP, z + .22)]); ctx.fill(); }
    }
    // the words stand across the trench; they start nine times too big to read and shrink as the camera goes
    const sc = Math.pow(9, 1 - smooth(seg(p, 0, .62)));
    ctx.save(); ctx.translate(cx, h / 2); ctx.scale(sc, sc); ctx.translate(-cx, -h / 2); k.fill(fl > .6 ? '#0a0a0a' : '#eeeeea'); ctx.restore();
  });

  // ---- 05 Spartacus: an army stands in the shape of the name ----
  title('legion', { wide: ['SPARTACUS'], narrow: ['SPARTACUS'], fill: .9 }, (ctx, w, h, p, t, L, k) => {
    const g = Math.max(3, L.s / 24), pts = k.points(g), step = Math.sin(p * 170), glint = seg(p, .6, .8), gx = mix(L.x0 - L.s, L.x0 + L.bw + L.s, glint);
    for (let i = 0; i < pts.length; i++) {
      const [tx, ty] = pts[i], at = .03 + (tx / w) * .3 + hash(i) * .07, u = smooth(seg(p, at, at + .27));
      // each man comes up from the bottom of the picture, in step, to his place
      const x = mix(tx + (hash(i + 5) - .5) * w * .24, tx, u), y = mix(h + g * 4 + hash(i + 9) * h * .5, ty, u) + (u < 1 ? (i & 1 ? step : -step) * g * .14 : 0);
      ctx.fillStyle = '#a3241b'; ctx.fillRect(x - g * .38, y - g * .26, g * .76, g * .74);
      ctx.fillStyle = glint > 0 && glint < 1 && Math.abs(tx - gx) < L.s * .22 ? '#fff3c8' : '#e0b04c'; ctx.fillRect(x - g * .3, y - g * .46, g * .6, g * .26);
    }
  });

  // ---- 06 Lolita: painted on the road, with a car behind ----
  title('road', { wide: ['LOLITA'], narrow: ['LOLITA'] }, (ctx, w, h, p, t, L, k, st) => {
    if (st.key !== document.fonts.status) {
      st.key = document.fonts.status;
      const c = st.tex = document.createElement('canvas'); c.width = 768; c.height = 512;
      const g = c.getContext('2d'); g.font = JOST.replace('{s}', 100); g.textAlign = 'center'; g.textBaseline = 'middle';
      const o = g.measureText('O'), cap = o.actualBoundingBoxAscent + o.actualBoundingBoxDescent;
      g.translate(384, 256); g.scale(768 * .95 / g.measureText('LOLITA').width, 512 * .92 / cap);
      g.fillStyle = '#ecebe2'; g.fillText('LOLITA', 0, (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2);
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; const r = rng(62);
      for (let i = 0; i < 900; i++) { g.globalAlpha = .25 + r() * .5; g.fillRect(r() * 768, r() * 512, 1 + r() * 5, 1 + r() * 2); } // worn paint
    }
    const m = Math.min(w, h), cx = w / 2, hz = h * .4, f = Math.max(w, h * .9) * .75, P = persp(cx, hz, f), EYE = 3.2, RW = 7, LEN = 30;
    const cam = keyv([[0, 0], [.42, 35], [.64, 39], [.86, 88]], p)[0], near = 46 - cam;
    sky(ctx, w, h, [[0, '#08080a'], [1, '#2c2c30']], 0, hz);
    flecks(ctx, w, h, { n: 70, seed: 6, color: '#fff', bottom: .36, alpha: .6, size: 1.2 });
    ridge(ctx, w, h, hz + 1, h * .05, 3, 4, '#121214');
    ctx.fillStyle = '#0e0e10'; ctx.fillRect(0, hz, w, h - hz);
    ctx.fillStyle = '#1c1c1f'; poly(ctx, [P(-RW / 2, EYE, .5), P(RW / 2, EYE, .5), P(RW / 2, EYE, 400), P(-RW / 2, EYE, 400)]); ctx.fill();
    // what our own headlamps show of it
    const hl = ctx.createLinearGradient(0, hz, 0, h); hl.addColorStop(0, 'rgba(255,250,230,0)'); hl.addColorStop(.3, 'rgba(255,250,230,.1)'); hl.addColorStop(1, 'rgba(255,250,230,.02)'); ctx.fillStyle = hl; poly(ctx, [P(-RW / 2, EYE, .5), P(RW / 2, EYE, .5), P(RW / 2, EYE, 400), P(-RW / 2, EYE, 400)]); ctx.fill();
    ctx.fillStyle = '#9a9a92'; for (let side = -1; side <= 1; side += 2) { poly(ctx, [P(side * (RW / 2 - .25), EYE, .5), P(side * (RW / 2 - .1), EYE, .5), P(side * (RW / 2 - .1), EYE, 400), P(side * (RW / 2 - .25), EYE, 400)]); ctx.fill(); }
    // the name, thirty metres long, as words are painted on a road; the camera rides high above the bonnet
    for (let y = hz + 2; y < h; y += 2) {
      const z = f * EYE / (y + 1 - hz), v = (z - near) / LEN;
      if (v < 0 || v > 1) continue;
      const half = RW * .42 * f / z;
      ctx.globalAlpha = c01(1.25 - z / 64);
      ctx.drawImage(st.tex, 0, (1 - v) * 511, 768, 1, cx - half, y, half * 2, 2.6);
    }
    ctx.globalAlpha = 1;
    // the mirror: the same two headlights, the same distance behind, all the way
    const mw = Math.min(w * .34, m * .46), mh = mw * .26, mx = cx - mw / 2, my = h * .13, sway = Math.sin(t * 1.3) * mw * .01;
    ctx.fillStyle = '#2a2a2e'; ctx.fillRect(cx - 2, 0, 4, my); ctx.fillStyle = '#3a3a40'; ctx.beginPath(); ctx.roundRect(mx - 4, my - 4, mw + 8, mh + 8, mh * .3); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, mh * .26); ctx.clip();
    ctx.fillStyle = '#060608'; ctx.fillRect(mx, my, mw, mh); ctx.fillStyle = '#111114'; ctx.fillRect(mx, my + mh * .62, mw, mh);
    [-1, 1].forEach((d) => { glow(ctx, cx + d * mw * .07 + sway, my + mh * .56, mh * .7, [255, 244, 210], .9); ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(cx + d * mw * .07 + sway, my + mh * .56, mh * .07, 0, TAU); ctx.fill(); });
    ctx.restore();
  });

  // ---- 07 Dr. Strangelove: decoded on the Big Board ----
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const TRACKS = (() => { const r = rng(64); return Array.from({ length: 11 }, () => ({ a: r() * TAU, d: .7 + r() * .5, e: .08 + r() * .2 })); })();
  title('warroom', { wide: ['DR. STRANGELOVE'], narrow: ['DR.', 'STRANGELOVE'] }, (ctx, w, h, p, t, L, k) => {
    const s = L.s, n = L.glyphs.length, cx = w / 2, cy = h / 2, fx = L.x0 - s * .5, fy = L.y0 - s * .45, fw = L.bw + s, fh = L.bh + s * .9, cell = Math.max(3, s / 11);
    ctx.fillStyle = '#030303'; ctx.fillRect(0, 0, w, h);
    // the board: a frame, a graticule, and the tracks closing on the middle
    ctx.strokeStyle = 'rgba(210,210,196,.4)'; ctx.lineWidth = 1.5; ctx.strokeRect(fx, fy, fw, fh);
    ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1; ctx.beginPath(); for (let x = fx; x < fx + fw; x += s * .5) { ctx.moveTo(x, fy); ctx.lineTo(x, fy + fh); } for (let y = fy; y < fy + fh; y += s * .5) { ctx.moveTo(fx, y); ctx.lineTo(fx + fw, y); } ctx.stroke();
    const run = seg(p, .04, .7);
    TRACKS.forEach((T) => { const R = Math.hypot(w, h) * .5 * T.d, x0 = cx + Math.cos(T.a) * R, y0 = cy + Math.sin(T.a) * R * .6, u = mix(0, 1 - T.e, run), x1 = mix(x0, cx, u), y1 = mix(y0, cy, u); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x1, y1, 2.6, 0, TAU); ctx.fill(); });
    ctx.fillStyle = '#030303'; ctx.fillRect(fx + 1, fy + 1, fw - 2, fh - 2);
    // every letter spins through the alphabet until its turn comes to lock
    k.font(); ctx.textAlign = 'center';
    L.glyphs.forEach((g, i) => { const locked = p >= .1 + i / n * .42; ctx.fillStyle = locked ? '#f4f4ee' : 'rgba(214,218,190,.4)'; ctx.fillText(locked || g.ch === '.' ? g.ch : ABC[Math.floor(hash(i * 3 + Math.floor(t * 14)) * 26)], g.x + g.w / 2, g.y); });
    // lamps: dark lines over the letters cut them into rows of bulbs
    ctx.fillStyle = '#030303';
    for (let x = fx; x < fx + fw; x += cell) ctx.fillRect(x, fy + 2, cell * .3, fh - 4);
    for (let y = fy; y < fy + fh; y += cell) ctx.fillRect(fx + 2, y, fw - 4, cell * .3);
  });

  // ---- 08 2001: A Space Odyssey: light drawing in to the words ----
  const TINTS = ['#ff3b30', '#ff9500', '#ffe14a', '#4cd964', '#5ac8fa', '#af52de'];
  title('monolith', { wide: ['2001: A SPACE ODYSSEY'], narrow: ['2001:', 'A SPACE', 'ODYSSEY'] }, (ctx, w, h, p, t, L, k) => {
    const m = Math.min(w, h), cx = w / 2, cy = h / 2, len = 1 - smooth(seg(p, .03, .6)), rise = smooth(seg(p, .34, .74)), sy = L.y0 - L.s * .16;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
    flecks(ctx, w, h, { n: 150, seed: 5, color: '#fff', size: 1.3, alpha: .8 });
    // above the words, in one line: a sun coming up, and a crescent over the sun
    if (rise > 0) {
      glow(ctx, cx, sy, m * .46 * rise, [255, 236, 190], .75 * rise);
      ctx.fillStyle = `rgba(255,250,232,${rise})`; ctx.beginPath(); ctx.arc(cx, sy + m * .03 * (1 - rise), m * .028, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.arc(cx, sy - m * .15, m * .024, 0, TAU); ctx.fill(); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(cx, sy - m * .15 - m * .011, m * .026, 0, TAU); ctx.fill();
    }
    ctx.globalCompositeOperation = 'lighter';
    if (len > .01) for (let j = 12; j >= 1; j--) {
      const M = k.mask(TINTS[(j + Math.floor(p * 70)) % 6]), sc = 1 + j * len * .12, sv = 1 + j * len * .55; // drawn out more upwards than sideways
      ctx.globalAlpha = .4 * (1 - j / 13) * c01(len * 3);
      ctx.drawImage(M.c, cx + (M.x - cx) * sc, cy + (M.y - cy) * sv, M.w * sc, M.h * sv);
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = smooth(seg(p, .06, .5));
    const M = k.mask('#ffffff'); ctx.drawImage(M.c, M.x, M.y, M.w, M.h);
    ctx.globalAlpha = 1;
  });

  // ---- 09 A Clockwork Orange: colour cards, and eyes ----
  title('ludovico', { wide: ['A CLOCKWORK ORANGE'], narrow: ['A CLOCKWORK', 'ORANGE'] }, (ctx, w, h, p, t, L, k) => {
    const s = L.s, bg = p < .3 ? '#d81e1e' : p < .56 ? '#1c35d1' : '#f26a1b', clamp = p > .58, r = s * .24;
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h); // the cards cut; they never fade
    if (p < .025) return;
    k.fill('#fff');
    let first = true;
    L.glyphs.forEach((g, i) => {
      if (g.ch !== 'O') return;
      const ex = g.x + g.w / 2, ey = g.y + L.mid, lx = Math.cos(t * .7 + i) * r * .3, ly = Math.sin(t * .9 + i * 2) * r * .22, ph = (t * .3 + i * .37) % 1, lid = !clamp && ph < .07 ? 1 - Math.abs(ph - .035) / .035 : 0;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, r, r * 1.04, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#101010'; ctx.beginPath(); ctx.arc(ex + lx, ey + ly, r * .46, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + lx - r * .15, ey + ly - r * .15, r * .1, 0, TAU); ctx.fill();
      if (lid > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, r * 1.02, r * 1.06, 0, 0, TAU); ctx.clip(); ctx.fillRect(ex - r * 1.1, ey - r * 1.1, r * 2.2, r * 2.2 * lid); ctx.restore(); }
      ctx.strokeStyle = '#101010'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.4, s * .018); ctx.beginPath();
      // one eye wears lashes drawn under it
      if (first) for (let j = -2; j <= 2; j++) { const a = Math.PI / 2 + j * .32; ctx.moveTo(ex + Math.cos(a) * r * 1.04, ey + Math.sin(a) * r * 1.08); ctx.lineTo(ex + Math.cos(a) * r * 1.5, ey + Math.sin(a) * r * 1.56); }
      // and in the last card the lids are held open
      if (clamp) [-1, 1].forEach((v) => [-.42, .42].forEach((o) => { const a = v * Math.PI / 2 + o; ctx.moveTo(ex + Math.cos(a) * r * 1.5, ey + Math.sin(a) * r * 1.55); ctx.lineTo(ex + Math.cos(a) * r * .74, ey + Math.sin(a) * r * .78); ctx.lineTo(ex + Math.cos(a) * r * .74 - o * r * .5, ey + Math.sin(a) * r * .78); }));
      ctx.stroke(); first = false;
    });
  });

  // ---- 10 Barry Lyndon: by one candle ----
  title('candle', { wide: ['BARRY LYNDON'], narrow: ['BARRY', 'LYNDON'], font: "500 {s}px 'Newsreader', Georgia, 'Times New Roman', serif", track: .12, fill: .74, tall: .3 }, (ctx, w, h, p, t, L, k) => {
    const s = L.s, cx = w / 2, fx = cx, fy = L.y0 + L.bh + s * .5, fl = 1 + .06 * Math.sin(t * 9) + .04 * Math.sin(t * 23);
    ctx.fillStyle = '#0a0704'; ctx.fillRect(0, 0, w, h);
    ctx.save(); zoomTo(ctx, w, h, .5, (fy - s * .2) / h, mix(2.4, 1, smooth(seg(p, 0, .7)))); // the film's own move: close on a detail, then slowly back
    const R = L.bw * mix(.18, .85, smooth(seg(p, .04, .62))) * fl, g = ctx.createRadialGradient(fx, fy - s * .2, 0, fx, fy - s * .2, R);
    g.addColorStop(0, '#fff2c8'); g.addColorStop(.3, '#e6b85a'); g.addColorStop(1, '#241808');
    const fm = Math.min(s * .9, (w - L.bw) / 2 - s * .12), fi = fm * .82; // the frame, never wider than the picture
    ctx.strokeStyle = g; ctx.lineWidth = s * .05; ctx.strokeRect(L.x0 - fm, L.y0 - s * .75, L.bw + fm * 2, L.bh + s * 2.2);
    ctx.lineWidth = 1.5; ctx.strokeRect(L.x0 - fi, L.y0 - s * .6, L.bw + fi * 2, L.bh + s * 1.9);
    k.fill(g); // every letter as bright as the candle makes it
    ctx.fillStyle = '#e9dcc0'; ctx.fillRect(fx - s * .035, fy, s * .07, s * .52); ctx.fillStyle = '#c9a44a'; ctx.fillRect(fx - s * .13, fy + s * .52, s * .26, s * .05);
    ctx.drawImage(FLAME, fx - s * .1 * fl, fy - s * .4 * fl, s * .2 * fl, s * .44 * fl);
    glow(ctx, fx, fy - s * .16, R * .8, [255, 180, 80], .2);
    ctx.restore();
  });

  // ---- 11 The Shining: written backwards, read in a mirror ----
  title('overlook', { wide: ['THE SHINING'], narrow: ['THE', 'SHINING'], font: "600 {s}px 'Jost', 'Futura', 'Century Gothic', sans-serif", track: .02, fill: .78 }, (ctx, w, h, p, t, L, k) => {
    const m = Math.min(w, h), s = L.s, cx = w / 2, n = L.glyphs.length;
    const scrawl = (mirrored, upTo) => {
      k.font(); ctx.textAlign = 'center'; ctx.fillStyle = '#a3141a';
      L.glyphs.forEach((g, i) => {
        if (i >= upTo) return;
        const gx = g.x + g.w / 2;
        ctx.save(); ctx.translate(mirrored ? w - gx : gx, g.y + (hash(i + 2) - .5) * s * .09); ctx.rotate((hash(i) - .5) * .17 * (mirrored ? -1 : 1)); if (mirrored) ctx.scale(-1, 1);
        for (let q = 0; q < 3; q++) { ctx.globalAlpha = .72; ctx.fillText(g.ch, (hash(i * 3 + q) - .5) * s * .03, (hash(i * 5 + q) - .5) * s * .03); }
        ctx.restore();
      });
      ctx.globalAlpha = 1;
    };
    // the door: pale paint, four panels
    ctx.fillStyle = '#e6dfcc'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#cdc4ac'; ctx.lineWidth = 3; [[.06, .08, .4, .38], [.54, .08, .4, .38], [.06, .54, .4, .42], [.54, .54, .4, .42]].forEach(([a, b, c, d]) => ctx.strokeRect(w * a, h * b, w * c, h * d));
    scrawl(true, Math.ceil(seg(p, .03, .3) * n)); // written a letter at a time, the wrong way round
    // the mirror comes in from the right and stops over the words
    const mw = Math.min(L.bw + s * 1.3, w * .94), mh = L.bh + s * 1.5, mx = mix(w + mw * .6, cx, 1 - (1 - seg(p, .3, .64)) ** 3) - mw / 2, my = h / 2 - mh / 2, fr = Math.max(8, s * .09);
    if (mx < w) {
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(mx + fr, my + fr * 1.6, mw, mh);
      ctx.fillStyle = '#3a2416'; ctx.fillRect(mx - fr, my - fr, mw + fr * 2, mh + fr * 2);
      const g = ctx.createLinearGradient(mx, my, mx + mw, my + mh); g.addColorStop(0, '#e3eaec'); g.addColorStop(1, '#a9b8be'); ctx.fillStyle = g; ctx.fillRect(mx, my, mw, mh);
      ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip();
      scrawl(false, n); // in the glass it reads the right way
      ctx.fillStyle = 'rgba(255,255,255,.16)'; poly(ctx, [[mx + mw * .12, my], [mx + mw * .26, my], [mx + mw * .06, my + mh], [mx - mw * .08, my + mh]]); ctx.fill(); poly(ctx, [[mx + mw * .32, my], [mx + mw * .36, my], [mx + mw * .16, my + mh], [mx + mw * .12, my + mh]]); ctx.fill();
      ctx.restore();
    }
  });

  // ---- 12 Full Metal Jacket: stencilled on a crate ----
  title('corps', { wide: ['FULL METAL JACKET'], narrow: ['FULL', 'METAL', 'JACKET'] }, (ctx, w, h, p, t, L, k) => {
    const s = L.s, n = L.glyphs.length, OD = '#3b4a2a', b = s * .055;
    ctx.fillStyle = OD; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 1; i < 7; i++) ctx.fillRect(0, h * i / 7, w, 2); // the boards of the crate
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i < 60; i++) { const x = hash(i) * w, y = hash(i + 4) * h; ctx.moveTo(x, y); ctx.lineTo(x + (hash(i + 8) - .3) * s * .7, y + (hash(i + 12) - .5) * s * .08); } ctx.stroke();
    k.font(); ctx.textAlign = 'center';
    L.glyphs.forEach((g, i) => {
      const at = .07 + i / n * .44, u = seg(p, at, at + .035);
      if (u <= 0) return;
      const gx = g.x + g.w / 2, sc = mix(1.5, 1, 1 - (1 - u) ** 3);
      if (u < 1) glow(ctx, gx, g.y + L.mid, s * .9, [233, 226, 184], .3 * (1 - u)); // the spray round the plate
      ctx.save(); ctx.translate(gx, g.y); ctx.scale(sc, sc); ctx.globalAlpha = c01(u * 2);
      ctx.fillStyle = '#e9e2b8'; ctx.fillText(g.ch, 0, 0);
      // the bridges that hold a stencil in one piece
      ctx.fillStyle = OD;
      if ('OCUQGD'.includes(g.ch)) ctx.fillRect(-b / 2, L.mid - L.cap * .6, b, L.cap * 1.2);
      else if (g.ch === 'A') ctx.fillRect(-b / 2, L.mid - L.cap * .6, b, L.cap * .5);
      else ctx.fillRect(-g.w * .6, L.mid - L.cap * .08, g.w * 1.2, b);
      ctx.restore();
    });
    ctx.globalAlpha = 1; ctx.fillStyle = OD; const r = rng(87); // worn paint
    for (let i = 0; i < 260; i++) ctx.fillRect(L.x0 + r() * L.bw, L.y0 + r() * L.bh, 1 + r() * 2.6, 1 + r() * 2.6);
    const lot = seg(p, .56, .62);
    if (lot > 0) { ctx.globalAlpha = lot * .85; ctx.fillStyle = '#e9e2b8'; ctx.font = `500 ${Math.max(10, s * .15).toFixed(1)}px 'IBM Plex Mono', monospace`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${(s * .03).toFixed(1)}px`; ctx.textAlign = 'center'; ctx.fillText('7.62 MM', w / 2, L.y0 + L.bh + s * .38); ctx.globalAlpha = 1; }
  });

  // ---- 13 Eyes Wide Shut: fairy lights that close like an eye ----
  title('fidelio', { wide: ['EYES WIDE SHUT'], narrow: ['EYES', 'WIDE', 'SHUT'] }, (ctx, w, h, p, t, L, k) => {
    const g = Math.max(4, L.s / 12), pts = k.points(g), cy = h / 2, shut = smooth(seg(p, .66, .85));
    ctx.fillStyle = '#05060f'; ctx.fillRect(0, 0, w, h);
    // the wire they hang on
    ctx.strokeStyle = 'rgba(120,130,170,.25)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 0; i <= L.lines.length; i++) { const y = L.y0 - g + i * L.lh; ctx.moveTo(L.x0 - L.s, y); ctx.quadraticCurveTo(w / 2, y + g * 1.6, L.x0 + L.bw + L.s, y); } ctx.stroke();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i], at = .04 + (x / w) * .4 + hash(i) * .04, on = seg(p, at, at + .02);
      if (on <= 0 || Math.abs(y - cy) / (L.bh / 2 + g) > 1 - shut) continue; // the lids come down from the top and up from the bottom
      ctx.globalAlpha = on * (.62 + .38 * Math.sin(t * (1.4 + hash(i + 3) * 2.2) + i));
      const c = hash(i + 7); ctx.drawImage(BULB[c < .76 ? 0 : c < .84 ? 1 : c < .92 ? 2 : 3], x - g * 1.25, y - g * 1.25, g * 2.5, g * 2.5);
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  });
}

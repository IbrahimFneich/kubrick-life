// The cover: the axis. A long black gallery with one vanishing point, lit by bars of white light in its walls, and at
// the far end a black slab standing in front of a white wall, with one person in front of it for scale.
// Scroll is a dolly straight down the middle: the slab grows from a mark on the axis until it is all there is,
// and the page goes dark. Time moves nothing here. The world is in metres; the camera's eye is 1.6 m up.
{
  const W = 9, H = 6.4, EYE = 1.6, FAR = 66, BAY = 4;
  let FLOOR, CEIL;
  function build() {
    FLOOR = document.createElement('canvas'); FLOOR.width = 432; FLOOR.height = 144;
    let g = FLOOR.getContext('2d');
    // dark marble in squares, six across and two along, with a paler runner down the middle
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#1b1b1b' : '#070707'; g.fillRect(i * 72, j * 72, 72, 72); }
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(144, 0, 144, 144);
    CEIL = document.createElement('canvas'); CEIL.width = 432; CEIL.height = 144;
    g = CEIL.getContext('2d');
    g.fillStyle = '#060606'; g.fillRect(0, 0, 432, 144);
    g.fillStyle = '#f4f4f0'; g.fillRect(156, 22, 120, 100); // one light panel per bay, on the axis
    g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, 432, 3);
  }

  SCENES.axis = {
    len: 420,
    rest: .2,
    init(el, st) { st.cv = el.querySelector('.cv'); st.ctx = st.cv.getContext('2d'); build(); },
    frame(p, t, el, st) {
      const { cv, ctx } = st;
      fit(cv);
      const dpr = cv.width / Math.max(1, cv.clientWidth), w = cv.clientWidth, h = cv.clientHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const k = c01(p), cx = w / 2, hz = h * .5, f = Math.max(w, h * .8) * .82;
      // how far the slab still is: every step of the scroll brings it the same fraction closer
      const dist = 60 * Math.pow(1.15 / 60, smooth(seg(k, .02, .98)));
      const off = FAR - dist, P = persp(cx, hz, f), endZ = dist + 7;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);

      floor7(ctx, CEIL, { cx, hz, f, camH: -(H - EYE), wid: W, rep: BAY, off, y0: 0, y1: hz - 1, far: endZ });
      floor7(ctx, FLOOR, { cx, hz, f, camH: EYE, wid: W, rep: W / 3, off, y0: hz + 1, y1: h, far: endZ });

      // the walls: black, with a bar of white light in every bay; far bars are drawn first
      for (let side = -1; side <= 1; side += 2) {
        const x = side * W / 2, [nx, ny0] = P(x, -(H - EYE), .3), [, ny1] = P(x, EYE, .3), [fx, fy0] = P(x, -(H - EYE), endZ), [, fy1] = P(x, EYE, endZ);
        ctx.fillStyle = '#040404'; poly(ctx, [[nx, ny0], [fx, fy0], [fx, fy1], [nx, ny1]]); ctx.fill();
        const first = Math.ceil((off + .4) / BAY);
        for (let i = first + Math.ceil(endZ / BAY); i >= first; i--) {
          const z0 = i * BAY - off, z1 = z0 + .9;
          if (z0 < .35 || z1 > endZ) continue;
          const a = P(x, -(H - EYE) + .7, z0), b = P(x, -(H - EYE) + .7, z1), c = P(x, EYE - .25, z1), d = P(x, EYE - .25, z0);
          ctx.fillStyle = rgba([244, 244, 238], mix(1, .5, c01(z0 / 60))); poly(ctx, [a, b, c, d]); ctx.fill();
          // what the bar throws on the polished floor
          const e = P(x - side * 1.5, EYE, z0), g = P(x - side * 1.5, EYE, z1);
          ctx.fillStyle = rgba([255, 255, 255], .09); poly(ctx, [d, c, g, e]); ctx.fill();
        }
      }

      // the end of the gallery: a white wall, and the slab in front of it
      const [ex0, ey0] = P(-W / 2, -(H - EYE), endZ), [ex1, ey1] = P(W / 2, EYE, endZ);
      ctx.fillStyle = '#f6f6f1'; ctx.fillRect(ex0, ey0, ex1 - ex0, ey1 - ey0);
      glow(ctx, cx, hz, Math.max(40, (ex1 - ex0) * 1.5), [255, 255, 250], .32);
      // one part deep, four wide, nine tall
      const [sx0, sy0] = P(-1, EYE - 4.5, dist), [sx1, sy1] = P(1, EYE, dist);
      ctx.fillStyle = '#000'; ctx.fillRect(sx0, sy0, sx1 - sx0, sy1 - sy0);
      ctx.fillStyle = 'rgba(0,0,0,.55)'; poly(ctx, [[sx0, sy1], [sx1, sy1], P(1.6, EYE, dist - 2.2), P(-1.6, EYE, dist - 2.2)]); ctx.fill();

      // the person: 1.75 m, three metres short of it
      const pz = dist - 3;
      if (pz > .9) { const [px, py] = P(0, EYE, pz); human(ctx, px, py, 1.75 * f / pz, { color: '#000', coat: .5 }); }

      vig(ctx, w, h, .7, .5);
      const dark = seg(k, .93, .99);
      if (dark > 0) { ctx.fillStyle = `rgba(0,0,0,${dark.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
    },
  };
}

// The Shining (1980). Colour. Six shots, cut with dips to black:
//   1 The road      from the air: a lake, mountains, a road through the forest, and one small yellow car on it
//   2 The corridor  one vanishing point, from a child's height: the camera follows a boy on a tricycle down the
//                   hotel's corridors; he turns a corner, and two girls in blue are standing at the far end
//   3 The page      a typewriter, a stack of typed pages, one sentence over and over
//   4 The door      a bathroom door, and an axe coming through it
//   5 The maze      night, snow, from straight above: the boy runs into the hedge maze, the man follows the prints;
//                   the boy walks back in his own footprints, steps aside, and lets him pass
//   6 The photograph a wall of framed pictures in the lobby; the camera goes slowly into one of them
// The carpet is my own pattern of six-sided shapes in the hotel's colours, not the one in the film.
{
  let CARPET, WOOD;
  function build() {
    CARPET = document.createElement('canvas'); CARPET.width = 240; CARPET.height = 138;
    let g = CARPET.getContext('2d'); g.fillStyle = '#d9692a'; g.fillRect(0, 0, 240, 138);
    const hex = (x, y, r, col, lw) => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r * 1.15); } g.closePath(); if (lw) { g.strokeStyle = col; g.lineWidth = lw; g.stroke(); } else { g.fillStyle = col; g.fill(); } };
    for (let j = -1; j < 3; j++) for (let i = -1; i < 5; i++) { const x = i * 60 + (j % 2 ? 30 : 0) + 30, y = j * 69 + 34; hex(x, y, 34, '#7a1f14', 9); hex(x, y, 15, '#3a1c10'); }
    WOOD = document.createElement('canvas'); WOOD.width = 240; WOOD.height = 64;
    g = WOOD.getContext('2d'); for (let i = 0; i < 12; i++) { g.fillStyle = `rgb(${120 + hash(i) * 30 | 0},${78 + hash(i) * 20 | 0},${40 + hash(i) * 14 | 0})`; g.fillRect(i * 20, 0, 20, 64); g.fillStyle = 'rgba(40,20,8,.5)'; g.fillRect(i * 20, 0, 1.5, 64); }
  }
  const pineTop = (ctx, x, y, s, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s * .5, y); ctx.lineTo(x, y - s * 1.6); ctx.lineTo(x + s * .5, y); ctx.fill(); };

  // ---- 1. The road ----
  function drive(ctx, w, h, k, t) {
    const m = Math.min(w, h), pan = k * w * .5;
    sky(ctx, w, h, [[0, '#8fa9c4'], [1, '#d8e2e6']], 0, h * .3);
    ridge(ctx, w, h, h * .3, h * .2, 1.8, 3, '#8a9bb0', pan / w * .05); ridge(ctx, w, h, h * .36, h * .16, 2.6, 7, '#6d8396', pan / w * .1);
    ctx.fillStyle = '#f2f5f7'; for (let i = 0; i < 6; i++) { const x = ((hash(i) * w * 1.4 - pan * .1) % (w * 1.2) + w * 1.2) % (w * 1.2) - w * .1; poly(ctx, [[x, h * .2], [x + m * .05, h * .13 + hash(i + 2) * h * .04], [x + m * .1, h * .21]]); ctx.fill(); }
    // the lake below, flat as glass, with one small island; then the slope the road runs along
    const g = ctx.createLinearGradient(0, h * .36, 0, h * .62); g.addColorStop(0, '#7f9cb4'); g.addColorStop(1, '#3f5f7a'); ctx.fillStyle = g; ctx.fillRect(0, h * .36, w, h * .3);
    ctx.fillStyle = '#243a2a'; ctx.beginPath(); ctx.ellipse(w * .3 - pan * .2, h * .46, m * .09, m * .016, 0, 0, TAU); ctx.fill(); for (let i = 0; i < 7; i++) pineTop(ctx, w * .3 - pan * .2 + (i - 3) * m * .02, h * .455, m * .025, '#1c2e22');
    const road = (x) => h * (.72 + .05 * Math.sin((x + pan) / w * 5) + .03 * Math.sin((x + pan) / w * 13));
    ctx.fillStyle = '#2c4632'; ctx.beginPath(); ctx.moveTo(0, h); for (let x = 0; x <= w; x += 12) ctx.lineTo(x, road(x) - h * .1); ctx.lineTo(w, h); ctx.fill();
    for (let i = 0; i < 120; i++) { const x = ((hash(i) * w * 1.5 - pan) % (w * 1.2) + w * 1.2) % (w * 1.2) - w * .1, up = hash(i + 7) > .5, y = road(x) + (up ? -h * .03 - hash(i + 3) * h * .06 : h * .05 + hash(i + 3) * h * .2); pineTop(ctx, x, y, m * (.03 + hash(i + 5) * .03), up ? '#1f3526' : '#16271b'); }
    ctx.strokeStyle = '#8f9498'; ctx.lineWidth = m * .014; ctx.beginPath(); for (let x = 0; x <= w; x += 12) ctx[x ? 'lineTo' : 'moveTo'](x, road(x)); ctx.stroke();
    // the car, and its shadow
    const cx = w * mix(.3, .58, k), cy = road(cx), a = Math.atan2(road(cx + 8) - road(cx - 8), 16);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-m * .012, m * .002, m * .03, m * .008); ctx.fillStyle = '#f2c230'; ctx.fillRect(-m * .014, -m * .01, m * .028, m * .01); ctx.fillRect(-m * .008, -m * .016, m * .014, m * .007); ctx.restore();
  }

  // ---- 2. The corridor ----
  function corridor(ctx, w, h, cx, cam, girls, k, t, runner) {
    const hz = h * .46, f = Math.max(w, h * .9) * .62, P = persp(cx, hz, f), EYE = .85, W = 2.8, H = 2.7, far = 34;
    ctx.fillStyle = '#e9dfc4'; ctx.fillRect(0, 0, w, h);
    const [x0, y0] = P(-W / 2, -(H - EYE), far), [x1, y1] = P(W / 2, EYE, far);
    for (let side = -1; side <= 1; side += 2) {
      const X = side * W / 2, ex = side < 0 ? x0 : x1;
      ctx.fillStyle = side < 0 ? '#d6c9a6' : '#ddd1b0'; poly(ctx, [P(X, -(H - EYE), .3), [ex, y0], [ex, y1], P(X, EYE, .3)]); ctx.fill();
      ctx.fillStyle = '#8a5a34'; poly(ctx, [P(X, EYE - .9, .3), P(X, EYE - .9, far), [ex, y1], P(X, EYE, .3)]); ctx.fill();
      // doors, every four metres, and a lamp between them
      for (let i = 9; i >= 0; i--) { const z = i * 4 + 4 - (cam % 4) + (side > 0 ? 2 : 0); if (z < .6 || z + 1 > far) continue; ctx.fillStyle = '#5a2a1c'; poly(ctx, [P(X, EYE - 2.1, z), P(X, EYE - 2.1, z + 1), P(X, EYE, z + 1), P(X, EYE, z)]); ctx.fill(); const [lx, ly] = P(X, -.95, z + 2); ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(lx, ly, Math.max(1.5, .09 * f / (z + 2)), 0, TAU); ctx.fill(); }
    }
    ctx.fillStyle = '#c9bb96'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.fillStyle = '#8a5a34'; ctx.fillRect(x0, y1 - (y1 - y0) * .33, x1 - x0, (y1 - y0) * .33);
    floor7(ctx, runner ? CARPET : WOOD, { cx, hz, f, camH: EYE, wid: W, rep: runner ? 1.6 : 2, off: cam, y0: Math.max(hz + 1, y1), y1: h, far });
    // the two girls at the end of it: the same height, the same dress, hand in hand
    if (girls > 0) { const z = Math.max(4, far - 2 - girls * 22); for (let i = -1; i <= 1; i += 2) { const [gx, gy] = P(i * .3, EYE, z), s = 1.15 * f / z; ctx.fillStyle = '#f4f4f0'; ctx.fillRect(gx - s * .09, gy - s * .22, s * .06, s * .22); ctx.fillRect(gx + s * .03, gy - s * .22, s * .06, s * .22); ctx.fillStyle = '#9cc3dc'; poly(ctx, [[gx - s * .12, gy - s * .78], [gx + s * .12, gy - s * .78], [gx + s * .22, gy - s * .2], [gx - s * .22, gy - s * .2]]); ctx.fill(); ctx.fillStyle = '#ecd2b8'; ctx.beginPath(); ctx.arc(gx, gy - s * .88, s * .09, 0, TAU); ctx.fill(); ctx.fillStyle = '#4a2c18'; ctx.beginPath(); ctx.arc(gx, gy - s * .9, s * .1, Math.PI, 0); ctx.fill(); ctx.fillRect(gx - s * .1, gy - s * .9, s * .03, s * .14); ctx.fillRect(gx + s * .07, gy - s * .9, s * .03, s * .14); if (i < 0) { ctx.strokeStyle = '#ecd2b8'; ctx.lineWidth = s * .04; ctx.beginPath(); ctx.moveTo(gx + s * .14, gy - s * .7); ctx.lineTo(gx + s * .46, gy - s * .7); ctx.stroke(); } } }
    // the boy, from behind: fair hair, a red jumper, the big back wheels of the tricycle
    const z = 3.1, [bx, by] = P(-.8 * smooth(c01(girls * 4)), EYE, z), s = f / z, wob = Math.sin(k * 300) * s * .01;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(bx, by, s * .34, s * .05, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#14161a'; ctx.fillRect(bx - s * .33, by - s * .2, s * .1, s * .2); ctx.fillRect(bx + s * .23, by - s * .2, s * .1, s * .2);
    ctx.fillStyle = '#c9a23c'; ctx.fillRect(bx - s * .24, by - s * .14, s * .48, s * .05); ctx.fillStyle = '#2f5aa8'; ctx.fillRect(bx - s * .18, by - s * .3, s * .36, s * .18);
    ctx.fillStyle = '#b3261e'; ctx.fillRect(bx - s * .15 + wob, by - s * .56, s * .3, s * .28); ctx.fillStyle = '#e2c488'; ctx.beginPath(); ctx.arc(bx + wob, by - s * .66, s * .1, 0, TAU); ctx.fill();
  }
  function corridors(ctx, w, h, k, t) {
    const turn = smooth(seg(k, .52, .6)), cam = k * 70, girls = seg(k, .6, 1);
    if (turn <= 0 || turn >= 1) corridor(ctx, w, h, w / 2, cam, turn >= 1 ? girls : 0, k, t, k < .26 || k > .4);
    else { // he swings left round the corner: the old corridor slides off to the right, the new one comes in
      ctx.save(); ctx.beginPath(); ctx.rect(turn * w, 0, w, h); ctx.clip(); corridor(ctx, w, h, w / 2 + turn * w, cam, 0, k, t, true); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, turn * w, h); ctx.clip(); corridor(ctx, w, h, -w / 2 + turn * w, cam, .001, k, t, true); ctx.restore();
    }
  }

  // ---- 3. The page ----
  const LINE = 'All work and no play makes Jack a dull boy.';
  function page(ctx, w, h, k, t) {
    const m = Math.min(w, h), pw = Math.min(w * .62, m * .9), ph = pw * 1.2, px = w / 2 - pw / 2, py = h * mix(.16, .04, k);
    ctx.fillStyle = '#3a2416'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#2c1a0f'; for (let i = 0; i < 9; i++) ctx.fillRect(0, h * i / 9, w, 2);
    // the stack beside the machine, each sheet a little askew
    for (let i = 0; i < 9; i++) { ctx.save(); ctx.translate(px - pw * .5, h * .5 - i * 3); ctx.rotate(-.2 + hash(i) * .06); ctx.fillStyle = i % 2 ? '#efe8d6' : '#e6dec9'; ctx.fillRect(0, 0, pw * .8, pw); ctx.restore(); }
    ctx.fillStyle = '#f4eedd'; ctx.fillRect(px, py, pw, ph);
    const fs = pw * .03, typed = Math.floor(c01(k * 1.15) * 34 * LINE.length);
    ctx.font = `400 ${fs}px 'IBM Plex Mono', ui-monospace, monospace`; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#1a1a1a';
    ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw - pw * .03, ph); ctx.clip();
    for (let r = 0; r < 34; r++) { const n = Math.min(LINE.length, typed - r * LINE.length); if (n <= 0) break; const ind = r > 22 ? ((r - 22) % 4) * fs * .9 : r > 12 ? (r % 3) * fs * 1.4 : 0; ctx.fillText(LINE.slice(0, n), px + pw * .07 + ind, py + ph * .05 + r * fs * 1.62); }
    ctx.restore();
    // the typewriter across the bottom: roller, paper guide, a grey body
    const ty = h * .78; ctx.fillStyle = '#1c1c1e'; ctx.fillRect(px - pw * .12, ty, pw * 1.24, m * .05); ctx.fillStyle = '#7d858c'; ctx.fillRect(px - pw * .2, ty + m * .05, pw * 1.4, h); ctx.fillStyle = '#5a6268'; ctx.fillRect(px - pw * .2, ty + m * .05, pw * 1.4, m * .02);
    ctx.fillStyle = '#c9ced2'; ctx.fillRect(px + pw * .1, ty - m * .012, pw * .8, m * .012); ctx.fillStyle = '#1c1c1e'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.arc(px + pw * (.02 + i * .087), ty + m * .13, m * .016, 0, TAU); ctx.fill(); }
  }

  // ---- 4. The door ----
  function door(ctx, w, h, k, t) {
    const m = Math.min(w, h), dw = Math.min(w * .5, m * .62), dx = w / 2 - dw / 2;
    ctx.fillStyle = '#b9c9b4'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#a3b59e'; for (let y = 0; y < h; y += m * .09) ctx.fillRect(0, y, w, 2); for (let x = 0; x < w; x += m * .09) ctx.fillRect(x, 0, 2, h);
    ctx.fillStyle = '#f2efe6'; ctx.fillRect(dx, h * .04, dw, h); ctx.strokeStyle = '#c9c4b4'; ctx.lineWidth = 3; [[.1, .1, .36, .4], [.54, .1, .36, .4], [.1, .56, .36, .5], [.54, .56, .36, .5]].forEach(([a, b, c, d]) => ctx.strokeRect(dx + dw * a, h * b, dw * c, h * d));
    ctx.fillStyle = '#c9a44a'; ctx.beginPath(); ctx.arc(dx + dw * .08, h * .56, m * .018, 0, TAU); ctx.fill();
    // three blows. Each opens the hole in the upper panel further; the blade stays in it between them.
    const blows = [.16, .42, .68], n = blows.filter((b) => k > b).length, hx = dx + dw * .72, hy = h * .3;
    if (n) { ctx.fillStyle = '#0a0806'; ctx.beginPath(); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = m * (.03 + n * .028) * (.6 + hash(i + n * 20) * .7); ctx[i ? 'lineTo' : 'moveTo'](hx + Math.cos(a) * r * .8, hy + Math.sin(a) * r * 1.5); } ctx.fill(); ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = hash(i + n) * TAU, r = m * (.04 + n * .03); ctx.moveTo(hx + Math.cos(a) * r * .7, hy + Math.sin(a) * r * 1.3); ctx.lineTo(hx + Math.cos(a) * r * 1.2, hy + Math.sin(a) * r * 1.9); } ctx.stroke(); }
    const last = blows[Math.max(0, n - 1)], u = n ? c01((k - last) / .08) : 0, swing = n ? Math.sin(Math.min(1, u) * Math.PI) : 0;
    if (n) { ctx.save(); ctx.translate(hx - m * .02, hy); ctx.rotate(-.5 + swing * .3); ctx.fillStyle = '#6a4a2a'; ctx.fillRect(-m * .26, -m * .012, m * .26, m * .024); ctx.fillStyle = '#c9ced2'; poly(ctx, [[-m * .01, -m * .06], [m * .07, -m * .08], [m * .1, 0], [m * .07, m * .08], [-m * .01, m * .06]]); ctx.fill(); ctx.fillStyle = '#eef1f3'; poly(ctx, [[m * .07, -m * .08], [m * .1, 0], [m * .07, m * .08], [m * .085, 0]]); ctx.fill(); ctx.restore(); }
    for (let i = 0; i < 12 * n; i++) { const a = hash(i) * TAU, d = m * (.05 + hash(i + 4) * .3) * c01(u + .2), yy = hy + Math.sin(a) * d + u * u * m * .2; ctx.fillStyle = '#e6e0cc'; ctx.save(); ctx.translate(hx + Math.cos(a) * d, yy); ctx.rotate(a * 3); ctx.fillRect(0, 0, m * .02, m * .004); ctx.restore(); }
  }

  // ---- 5. The maze ----
  const MAZE = (() => {
    const C = 17, R = 9, r = rng(1980), open = new Set(), seen = new Set(), key = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`), nb = (i) => { const x = i % C, y = Math.floor(i / C), o = []; if (x) o.push(i - 1); if (x < C - 1) o.push(i + 1); if (y) o.push(i - C); if (y < R - 1) o.push(i + C); return o; };
    const start = (R - 1) * C + Math.floor(C / 2), stack = [start]; seen.add(start);
    while (stack.length) { const cur = stack[stack.length - 1], opts = nb(cur).filter((n) => !seen.has(n)); if (!opts.length) { stack.pop(); continue; } const n = opts[Math.floor(r() * opts.length)]; open.add(key(cur, n)); seen.add(n); stack.push(n); }
    // the longest way in from the entrance
    const prev = new Map([[start, -1]]), q = [start]; let lastCell = start;
    while (q.length) { const cur = q.shift(); lastCell = cur; nb(cur).filter((n) => open.has(key(cur, n)) && !prev.has(n)).forEach((n) => { prev.set(n, cur); q.push(n); }); }
    const path = []; for (let c = lastCell; c !== -1; c = prev.get(c)) path.unshift(c);
    // somewhere about two thirds of the way along, a side passage to step into
    let hideAt = Math.floor(path.length * .62), side = null;
    for (let d = 0; d < path.length && side === null; d++) for (const j of [hideAt - d, hideAt + d]) { if (j < 3 || j >= path.length - 2) continue; const s = nb(path[j]).find((n) => open.has(key(path[j], n)) && !path.includes(n)); if (s !== undefined) { hideAt = j; side = s; break; } }
    return { C, R, open, key, path, hideAt, side, turn: Math.min(path.length - 1, hideAt + 5) };
  })();
  function maze(ctx, w, h, k, t) {
    // On an upright phone the maze is turned on its side, so that it still fills the picture.
    const m = Math.min(w, h), { C, R, open, key, path, hideAt, side, turn } = MAZE, T = h > w * 1.1, cs = T ? Math.min(w * .92 / R, h * .68 / C) : Math.min(w * .94 / C, h * .74 / R), ox = (w - cs * (T ? R : C)) / 2, oy = T ? h * .13 : h * .1;
    const M = (gx, gy) => (T ? [ox + gy * cs, oy + gx * cs] : [ox + gx * cs, oy + gy * cs]);
    const at = (i) => M(i % C + .5, Math.floor(i / C) + .5);
    const along = (f) => { const q = Math.max(0, Math.min(path.length - 1.001, f)), i = Math.floor(q), a = at(path[i]), b = at(path[i + 1]); return [mix(a[0], b[0], q - i), mix(a[1], b[1], q - i)]; };
    ctx.fillStyle = '#0c1524'; ctx.fillRect(0, 0, w, h);
    const [gx0, gy0] = M(0, 0), [gx1, gy1] = M(C, R);
    ctx.fillStyle = '#c9d6e6'; ctx.fillRect(gx0 - cs * .2, gy0 - cs * .2, gx1 - gx0 + cs * .4, gy1 - gy0 + cs * .4);
    for (let i = 0; i < 12; i++) glow(ctx, mix(gx0, gx1, hash(i + 2)), mix(gy0, gy1, hash(i + 6)), cs * 2.6, [255, 236, 190], .28);
    // the hedges: a wall wherever two cells are not joined, and all round the outside except at the way in
    const wall = (ax, ay, bx2, by2) => { const [x0, y0] = M(ax, ay), [x1, y1] = M(bx2, by2); ctx.strokeStyle = '#122a1c'; ctx.lineWidth = cs * .3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = '#eef3fa'; ctx.lineWidth = cs * .11; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
    ctx.lineCap = 'square';
    for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const i = y * C + x; if (x < C - 1 && !open.has(key(i, i + 1))) wall(x + 1, y, x + 1, y + 1); if (y < R - 1 && !open.has(key(i, i + C))) wall(x, y + 1, x + 1, y + 1); }
    wall(0, 0, C, 0); wall(0, 0, 0, R); wall(C, 0, C, R); wall(0, R, Math.floor(C / 2), R); wall(Math.floor(C / 2) + 1, R, C, R);
    // where everyone is. The boy runs in to `turn`, walks back to `hideAt` in his own prints and steps into the side
    // passage; the man follows the prints to where they stop; then the boy runs out the way he came.
    const boyF = k < .44 ? mix(0, turn, k / .44) : k < .56 ? mix(turn, hideAt, (k - .44) / .12) : k < .8 ? hideAt : mix(hideAt, 0, smooth((k - .8) / .2));
    const hid = side === null ? 0 : k < .56 ? 0 : k < .62 ? (k - .56) / .06 : k < .76 ? 1 : k < .8 ? 1 - (k - .76) / .04 : 0;
    const manF = mix(-6, turn, c01((k - .1) / .62)), prints = Math.min(turn, k < .44 ? boyF : turn);
    ctx.fillStyle = '#5a6a80'; for (let f = 0; f < prints; f += .22) { const [x, y] = along(f); ctx.fillRect(x - cs * .04 + (Math.round(f / .22) % 2 ? cs * .05 : -cs * .05), y - cs * .03, cs * .06, cs * .06); }
    let [bx, by] = along(boyF); if (hid > 0) { const s = at(side); bx = mix(bx, s[0], hid); by = mix(by, s[1], hid); }
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(bx + cs * .06, by + cs * .06, cs * .15, cs * .1, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#c22a20'; ctx.beginPath(); ctx.arc(bx, by, cs * .13, 0, TAU); ctx.fill(); ctx.fillStyle = '#e2c488'; ctx.beginPath(); ctx.arc(bx, by, cs * .07, 0, TAU); ctx.fill();
    if (manF > 0) { const [mx, my] = along(manF), limp = Math.sin(k * 140) * cs * .04 * (manF < turn ? 1 : 0); ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(mx + cs * .08, my + cs * .08, cs * .24, cs * .16, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5a1f1a'; ctx.beginPath(); ctx.arc(mx + limp, my, cs * .2, 0, TAU); ctx.fill(); ctx.fillStyle = '#2a1c14'; ctx.beginPath(); ctx.arc(mx + limp, my, cs * .1, 0, TAU); ctx.fill(); ctx.strokeStyle = '#c9ced2'; ctx.lineWidth = cs * .05; ctx.beginPath(); ctx.moveTo(mx + limp + cs * .16, my); ctx.lineTo(mx + limp + cs * .42, my - cs * .12); ctx.stroke(); }
    flecks(ctx, w, h, { n: 240, seed: 3, color: '#fff', size: 2, fall: .09, drift: .02, t, alpha: .8 });
  }

  // ---- 6. The photograph ----
  function photo(ctx, w, h, k, t) {
    const m = Math.min(w, h), pw = Math.min(w * .3, m * .44), ph = pw * .72, px = w / 2 - pw / 2, py = h * .42 - ph / 2;
    zoomTo(ctx, w, h, .5, (py + ph * .56) / h, mix(1, 3.3, smooth(k)));
    ctx.fillStyle = '#4a2c1a'; ctx.fillRect(-w, -h, w * 3, h * 3); ctx.fillStyle = '#3d2314'; for (let x = 0; x < w; x += m * .14) ctx.fillRect(x, 0, 3, h);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const x = w / 2 + (c - 3) * pw * 1.16 - pw / 2, y = h * .42 + (r - 1) * ph * 1.3 - ph / 2; ctx.fillStyle = '#16100a'; ctx.fillRect(x - 5, y - 5, pw + 10, ph + 10); ctx.fillStyle = '#8f8f88'; ctx.fillRect(x, y, pw, ph); if (r === 1 && c === 3) continue; for (let i = 0; i < 9; i++) { ctx.fillStyle = `rgba(30,30,28,${.3 + hash(i + c * 9 + r) * .5})`; ctx.fillRect(x + hash(i * 3 + c + r * 5) * pw * .8, y + ph * (.3 + hash(i + c) * .4), pw * .1, ph * .5); } }
    // the one in the middle: a ballroom full of people in evening dress, all looking at us
    ctx.fillStyle = '#b9b9b2'; ctx.fillRect(px, py, pw, ph); ctx.fillStyle = '#d8d8d2'; ctx.fillRect(px, py, pw, ph * .3); ctx.fillStyle = '#6a6a66'; for (let i = 0; i < 6; i++) ctx.fillRect(px + pw * (.06 + i * .17), py + ph * .04, pw * .06, ph * .3);
    for (let r = 0; r < 4; r++) { const s = ph * (.3 + r * .1), y = py + ph * (.56 + r * .15), n = Math.ceil(pw / (s * .34)); for (let i = 0; i < n; i++) { const x = px + (i + (r % 2) * .5) * s * .34 + s * .1; if (r === 3 && Math.abs(x - (px + pw / 2)) < s * .34) continue; const dress = (i + r) % 3 === 0; ctx.fillStyle = dress ? '#e6e6e0' : '#1a1a19'; ctx.beginPath(); ctx.ellipse(x, y, s * .15, s * .4, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = '#d9d9d2'; ctx.beginPath(); ctx.arc(x, y - s * .5, s * .08, 0, TAU); ctx.fill(); if (!dress) { ctx.fillStyle = '#f2f2ec'; ctx.fillRect(x - s * .03, y - s * .4, s * .06, s * .14); } } }
    const s = ph * .62, x = px + pw / 2, y = py + ph * 1.02;
    human(ctx, x, y, s, { color: '#0c0c0c' }); ctx.strokeStyle = '#0c0c0c'; ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s * .09, y - s * .78); ctx.lineTo(x - s * .34, y - s * .62); ctx.moveTo(x + s * .09, y - s * .78); ctx.lineTo(x + s * .34, y - s * .62); ctx.stroke();
    ctx.fillStyle = '#e6e6e0'; ctx.beginPath(); ctx.arc(x, y - s * .92, s * .075, 0, TAU); ctx.fill(); ctx.fillRect(x - s * .03, y - s * .8, s * .06, s * .16); ctx.fillStyle = '#0c0c0c'; ctx.beginPath(); ctx.arc(x, y - s * .95, s * .078, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#0c0c0c'; ctx.lineWidth = Math.max(.6, s * .008); ctx.beginPath(); ctx.arc(x, y - s * .91, s * .04, .2, Math.PI - .2); ctx.stroke();
    ctx.fillStyle = '#efefe8'; ctx.fillRect(px, py + ph, pw, ph * .13); ctx.font = `500 ${ph * .05}px 'IBM Plex Mono', monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1a1a19'; ctx.fillText('OVERLOOK HOTEL · JULY 4TH BALL · 1921', px + pw / 2, py + ph * 1.066);
  }

  // The first eight notes of the plainchant "Dies irae", about seven hundred years old, played very low.
  const DIES = [[53, 2], [52, 2], [53, 2], [50, 2], [52, 2], [48, 2], [50, 2], [50, 4]];
  const DAYS = [[.08, 'The Interview'], [.16, 'Closing Day'], [.3, 'A Month Later'], [.42, 'Tuesday'], [.48, 'Thursday'], [.54, 'Saturday'], [.6, 'Monday'], [.66, 'Wednesday'], [.77, '8 am'], [2, '4 pm']];

  SCENES.overlook = {
    len: 1100,
    rest: .36,
    init(el, st) {
      build();
      st.k = kit(el, {
        label: 'A small yellow car on a mountain road above a lake; the view from behind a boy on a tricycle riding down a hotel corridor to where two girls in blue dresses stand; a typewriter and a page with one sentence typed over and over; an axe breaking through a door; a snow-covered hedge maze from above with a boy and a man in it; a framed photograph of a ballroom crowd.',
        kicker: 'The Overlook Hotel, closed for the winter',
        readout: ['Title card'],
        beats: [
          [.02, .14, 'A writer, his wife and their son drive up to look after a mountain hotel through the winter, alone.'],
          [.17, .29, 'The boy rides the corridors. The camera follows a few feet behind him, at his height: a new invention, the Steadicam.'],
          [.31, .41, 'Carpet, then bare boards, then carpet. Then he turns a corner.'],
          [.44, .53, 'The writer types all winter. His wife reads the pages at last.'],
          [.56, .65, 'He comes through the bathroom door with a fire axe.'],
          [.68, .78, 'The boy runs into the hedge maze in the snow. His father follows the footprints.'],
          [.79, .87, 'So the boy walks backwards in his own prints, steps aside, and lets him go past.'],
          [.9, 1.01, 'The last shot goes slowly into a photograph on the lobby wall.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .16, drive], [.16, .43, corridors], [.43, .55, page], [.55, .67, door], [.67, .89, maze], [.89, 1, photo]]);
      vig(ctx, w, h, .5);
      st.k.read(0, DAYS.find(([to]) => p < to)[1]);
      if (cross(st, 'dies', p, .02) && Sound.live()) Sound.tune(Sound.master, DIES, { beat: .52, type: 'sawtooth', g: .12, lp: 420 });
      [.569, .6, .632].forEach((at, i) => { if (cross(st, `axe${i}`, p, at)) Sound.thump(70, .8); });
      // wheels on carpet make no sound; on boards they roar
      if (p > .23 && p < .268 && Sound.live() && Math.floor(t * 9) !== st.rum) { st.rum = Math.floor(t * 9); Sound.burst(Sound.master, 'lowpass', 220, .8, .12, .22); }
      st.k.beat(p);
    },
  };

  // An empty building in winter: wind round the eaves, a low note that does not move.
  Sound.beds.overlook = function () {
    return this.bed(0.8, (k) => {
      const [, f] = k.noise('bandpass', 380, 1.2, .09); k.lfo(f.frequency, .06, 200);
      k.osc('sine', 49, .07);
    });
  };
}

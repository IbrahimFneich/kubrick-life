// Killer's Kiss (1955). Black and white, New York at night. Six shots, cut with dips to black:
//   1 The windows     two lit windows facing each other across a courtyard: a boxer in one, a dancer in the other
//   2 The ring        his fight, under one hard lamp; he goes down, flashbulbs pop
//   3 The street      neon and a crowd in hats outside the dance hall, the camera tracking along the pavement
//   4 The roofs       dawn over the rooftops and water tanks; one man runs, two chase
//   5 The mannequins  a loft full of shop dummies; two men fight among them with an axe and a pole
//   6 The station     the concourse, light through the high windows; he waits with a suitcase, she runs in
{
  const g8 = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  const bricks = (ctx, x, y, ww, hh, m, col) => { ctx.fillStyle = col; for (let yy = y; yy < y + hh; yy += m * .022) ctx.fillRect(x, yy, ww, 1); };

  // ---- 1. The windows ----
  function windowsShot(ctx, w, h, k, t) {
    const m = Math.min(w, h), ww = w * .36;
    zoomTo(ctx, w, h, .5, .5, 1.12 - k * .12);
    sky(ctx, w, h, [[0, '#050505'], [1, '#232323']]);
    // far roofs and a water tank between the two walls
    ctx.fillStyle = '#0d0d0d'; ctx.fillRect(w * .4, h * .5, w * .2, h * .5); ctx.fillRect(w * .46, h * .36, m * .07, h * .14); poly(ctx, [[w * .46 - 4, h * .36], [w * .46 + m * .035, h * .31], [w * .46 + m * .07 + 4, h * .36]]); ctx.fill();
    for (let i = 0; i < 26; i++) { ctx.fillStyle = g8(210, .25 + hash(i) * .5); ctx.fillRect(w * (.405 + hash(i + 2) * .19), h * (.53 + hash(i + 5) * .4), m * .008, m * .012); }
    for (let side = 0; side < 2; side++) {
      const x0 = side ? w - ww : 0, wx = x0 + ww * (side ? .2 : .3), wy = h * .3, wd = ww * .5, wh = h * .36;
      ctx.fillStyle = '#161616'; ctx.fillRect(x0, 0, ww, h); bricks(ctx, x0, 0, ww, h, m, '#0c0c0c');
      const fl = .9 + .1 * Math.sin(t * 5 + side * 3);
      ctx.fillStyle = g8(232, fl); ctx.fillRect(wx, wy, wd, wh);
      // inside: on the left he shadow-boxes at a mirror; on the right she brushes her hair
      const fy = wy + wh + m * .06, hs = wh * .98, px = wx + wd * (side ? .42 : .56);
      if (!side) {
        const jab = Math.sin(t * 5) * .5 + .5;
        human(ctx, px, fy, hs, { color: '#0a0a0a' });
        ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = hs * .07; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px + hs * .08, fy - hs * .78); ctx.lineTo(px + hs * (.2 + jab * .16), fy - hs * .84); ctx.moveTo(px - hs * .02, fy - hs * .78); ctx.lineTo(px + hs * .16, fy - hs * .72); ctx.stroke();
      } else {
        human(ctx, px, fy, hs * .94, { color: '#0a0a0a', coat: 1, dir: -1 });
        ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.ellipse(px + hs * .03, fy - hs * .8, hs * .09, hs * .16, .2, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = hs * .05; ctx.beginPath(); ctx.moveTo(px - hs * .08, fy - hs * .74); ctx.lineTo(px - hs * .17, fy - hs * (.86 + Math.sin(t * 3) * .03)); ctx.lineTo(px - hs * .05, fy - hs * .92); ctx.stroke();
      }
      ctx.fillStyle = '#161616'; ctx.fillRect(wx - 2, wy + wh, wd + 4, h);
      ctx.strokeStyle = '#000'; ctx.lineWidth = m * .012; ctx.strokeRect(wx, wy, wd, wh); ctx.lineWidth = m * .006; ctx.beginPath(); ctx.moveTo(wx, wy + wh * .5); ctx.lineTo(wx + wd, wy + wh * .5); ctx.moveTo(wx + wd / 2, wy); ctx.lineTo(wx + wd / 2, wy + wh); ctx.stroke();
      ctx.fillStyle = '#2a2a2a'; ctx.fillRect(wx - m * .02, wy + wh, wd + m * .04, m * .014);
      // a fire escape down the inner edge of each wall
      const ex = side ? x0 : ww; ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath();
      for (let j = 0; j < 5; j++) { const yy = h * (.1 + j * .2); ctx.moveTo(ex - m * .06, yy); ctx.lineTo(ex + m * .06, yy); ctx.moveTo(ex - m * .05, yy); ctx.lineTo(ex + m * .05, yy + h * .2); for (let q = -3; q <= 3; q++) { ctx.moveTo(ex + q * m * .018, yy); ctx.lineTo(ex + q * m * .018, yy - m * .04); } }
      ctx.stroke();
    }
  }

  // ---- 2. The ring ----
  function ring(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .7, rw = Math.min(w * .42, m * .62);
    ctx.fillStyle = '#040404'; ctx.fillRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, h * .05, 0, fy); g.addColorStop(0, 'rgba(255,255,250,.5)'); g.addColorStop(1, 'rgba(255,255,250,.04)'); ctx.fillStyle = g; poly(ctx, [[w / 2 - m * .03, h * .05], [w / 2 + m * .03, h * .05], [w / 2 + rw, fy], [w / 2 - rw, fy]]); ctx.fill();
    ctx.fillStyle = '#e8e8e2'; poly(ctx, [[w / 2 - rw, fy], [w / 2 + rw, fy], [w / 2 + rw * 1.12, fy + m * .1], [w / 2 - rw * 1.12, fy + m * .1]]); ctx.fill();
    ctx.fillStyle = '#111'; ctx.fillRect(w / 2 - rw * 1.12, fy + m * .1, rw * 2.24, m * .1);
    // the crowd: rows of heads in the dark, and now and then a flashbulb
    for (let i = 0; i < 90; i++) { const x = hash(i) * w, y = fy + m * (.12 + hash(i + 9) * .2); ctx.fillStyle = g8(22 + hash(i + 4) * 22 | 0); ctx.beginPath(); ctx.arc(x, y, m * .016, 0, TAU); ctx.fill(); }
    for (let i = 0; i < 5; i++) { const ph = (t * .9 + hash(i + 50) * 7) % 1.7; if (ph < .12) glow(ctx, hash(i + 60 + Math.floor(t * .9 + hash(i + 50) * 7)) * w, fy + m * .22, m * .12, [255, 255, 255], .8 * (1 - ph / .12)); }
    // two boxers; ours is on the right and goes down
    const down = smooth(seg(k, .55, .8)), hs = m * .3, bob = Math.sin(t * 6) * m * .006;
    const boxer = (x, lean, fall) => {
      ctx.save(); ctx.translate(x, fy + m * .03); ctx.rotate(fall * 1.45); human(ctx, 0, 0, hs, { color: '#0b0b0b', dir: lean });
      ctx.strokeStyle = '#0b0b0b'; ctx.lineWidth = hs * .075; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lean * hs * .08, -hs * .78); ctx.lineTo(lean * hs * (.26 + (fall ? 0 : Math.max(0, Math.sin(t * 6 + x)) * .12)), -hs * .86 + bob); ctx.stroke();
      ctx.fillStyle = '#0b0b0b'; ctx.beginPath(); ctx.arc(lean * hs * (.28 + (fall ? 0 : Math.max(0, Math.sin(t * 6 + x)) * .12)), -hs * .87 + bob, hs * .055, 0, TAU); ctx.fill(); ctx.restore();
    };
    boxer(w / 2 - hs * .32, 1, 0); boxer(w / 2 + hs * .32 + down * hs * .3, -1, down);
    // ropes and posts
    ctx.strokeStyle = '#f2f2ec'; ctx.lineWidth = 2; for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(w / 2 - rw * 1.1, fy + m * .1 - i * m * .075); ctx.lineTo(w / 2 + rw * 1.1, fy + m * .1 - i * m * .075); ctx.stroke(); }
    ctx.fillStyle = '#f2f2ec'; ctx.fillRect(w / 2 - rw * 1.12, fy - m * .14, m * .014, m * .24); ctx.fillRect(w / 2 + rw * 1.12 - m * .014, fy - m * .14, m * .014, m * .24);
  }

  // ---- 3. The street ----
  const SIGNS = [['DANCING', .16, .3], ['HOTEL', .1, .52], ['BAR', .12, .22], ['PLEASURELAND', .22, .4], ['CAFE', .1, .56], ['PHOTOS', .09, .28], ['ROOMS', .1, .5]];
  function street(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8, pan = k * w * 1.4;
    ctx.fillStyle = '#060606'; ctx.fillRect(0, 0, w, h);
    // the fronts: lit windows, awnings, and signs hung out over the pavement
    for (let i = 0; i < 8; i++) {
      const bw = w * .3, x = ((i * bw - pan) % (bw * 8) + bw * 8) % (bw * 8) - bw;
      if (x > w) continue;
      ctx.fillStyle = g8(16 + (i % 3) * 6); ctx.fillRect(x, 0, bw - 3, gy);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { ctx.fillStyle = hash(i * 31 + r * 7 + c) > .55 ? g8(205, .8) : '#0a0a0a'; ctx.fillRect(x + bw * (.1 + c * .22), h * (.06 + r * .12), bw * .11, h * .07); }
      ctx.fillStyle = g8(236, .9); ctx.fillRect(x + bw * .08, gy - h * .2, bw * .8, h * .2); ctx.fillStyle = '#0a0a0a'; ctx.fillRect(x + bw * .4, gy - h * .16, bw * .16, h * .16);
      const [word, sw, sy] = SIGNS[i % SIGNS.length], fl = hash(i + Math.floor(t * 3)) > .1 ? 1 : .35, fs = Math.min(m * .07, w * sw * 1.4 / word.length * 1.1);
      ctx.fillStyle = '#000'; ctx.fillRect(x + bw * .04, h * sy - fs * .9, w * sw * 1.4 + fs * .8, fs * 1.8);
      ctx.font = `800 ${fs}px 'Jost', sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = g8(250, fl); ctx.fillText(word, x + bw * .04 + fs * .4, h * sy);
      glow(ctx, x + bw * .3, h * sy, m * .28, [255, 255, 255], .1 * fl);
    }
    ctx.fillStyle = '#1a1a1a'; ctx.fillRect(0, gy, w, h - gy);
    for (let i = 0; i < 14; i++) { ctx.fillStyle = g8(220, .1); const x = ((i * w * .19 - pan) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * .1; ctx.fillRect(x, gy + 3, w * .08, h * .2); }
    // the crowd, both ways
    for (let i = 0; i < 16; i++) { const dir = i % 2 ? 1 : -1, x = ((hash(i + 3) * w * 1.6 + dir * (t * 26 + k * w * .5) * (.6 + hash(i)) - pan * .9) % (w * 1.5) + w * 1.5) % (w * 1.5) - w * .25, s = m * (.2 + hash(i + 8) * .06); human(ctx, x, gy + m * (.03 + hash(i + 5) * .09), s, { color: '#000', walk: t * 1.6 + i, dir, hat: i % 3 ? 'brim' : '', coat: i % 4 === 0 ? 1 : .4 }); }
  }

  // ---- 4. The roofs ----
  function roofs(ctx, w, h, k, t) {
    const m = Math.min(w, h), pan = k * w * .9;
    sky(ctx, w, h, [[0, '#6f6f6c'], [.6, '#c9c9c4'], [1, '#ecece6']]);
    // far skyline, then the roofs we run across
    ctx.fillStyle = '#9a9a96'; for (let i = 0; i < 40; i++) { const x = ((i * w * .06 - pan * .15) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * .1; ctx.fillRect(x, h * (.4 - hash(i) * .2), w * .05, h); }
    const tank = (x, y, s) => { ctx.fillRect(x - s * .5, y - s * 1.3, s, s * .8); poly(ctx, [[x - s * .58, y - s * 1.3], [x, y - s * 1.7], [x + s * .58, y - s * 1.3]]); ctx.fill(); ctx.fillRect(x - s * .42, y - s * .5, s * .06, s * .5); ctx.fillRect(x + s * .36, y - s * .5, s * .06, s * .5); ctx.fillRect(x - s * .03, y - s * .5, s * .06, s * .5); };
    ctx.fillStyle = '#4e4e4b';
    for (let i = 0; i < 10; i++) { const bw = w * .3, x = ((i * bw - pan * .5) % (bw * 10) + bw * 10) % (bw * 10) - bw, top = h * (.56 + hash(i + 3) * .1); ctx.fillRect(x, top, bw - 4, h); if (hash(i) > .4) tank(x + bw * .5, top, m * .1); }
    const tops = []; ctx.fillStyle = '#131313';
    for (let i = 0; i < 10; i++) { const bw = w * .42, x = ((i * bw - pan) % (bw * 10) + bw * 10) % (bw * 10) - bw, top = h * (.72 + hash(i + 20) * .07); ctx.fillRect(x, top, bw - m * .02, h); ctx.fillRect(x, top - m * .02, m * .012, m * .02); ctx.fillRect(x + bw * .7, top - m * .07, m * .05, m * .07); if (hash(i + 30) > .5) tank(x + bw * .3, top, m * .13); tops.push([x, x + bw - m * .02, top]); }
    const topAt = (x) => { const r = tops.find(([a, b]) => x >= a && x <= b); return r ? r[2] : null; };
    // the runner, and the two after him
    [[.62, 0], [.3, .3], [.2, .7]].forEach(([fx, ph], i) => { const x = w * (fx + Math.sin(k * 5 + i) * .03), y = topAt(x); human(ctx, x, (y ?? h * .74) - (y === null ? m * .04 : 0), m * .11, { color: '#000', walk: k * 22 + ph, hat: i ? 'brim' : '', coat: i ? .6 : 0 }); });
    ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = ((hash(i) * w + t * 30 + k * w * .3) % w), y = h * (.12 + hash(i + 2) * .2), f = Math.sin(t * 9 + i) * m * .008; ctx.moveTo(x - m * .012, y - f); ctx.lineTo(x, y); ctx.lineTo(x + m * .012, y - f); } ctx.stroke();
  }

  // ---- 5. The mannequins ----
  function dummy(ctx, x, y, s, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - s * .9, s * .085, 0, TAU); ctx.fill(); poly(ctx, [[x - s * .14, y - s * .78], [x + s * .14, y - s * .78], [x + s * .08, y - s * .46], [x + s * .12, y - s * .3], [x - s * .12, y - s * .3], [x - s * .08, y - s * .46]]); ctx.fill(); ctx.fillRect(x - s * .012, y - s * .3, s * .024, s * .3); ctx.fillRect(x - s * .1, y - 2, s * .2, 3); }
  function mannequins(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .82;
    sky(ctx, w, h, [[0, '#1c1c1c'], [1, '#3a3a38']]);
    const g = ctx.createLinearGradient(0, 0, w * .4, h); g.addColorStop(0, 'rgba(255,255,250,.22)'); g.addColorStop(1, 'rgba(255,255,250,0)'); ctx.fillStyle = g; poly(ctx, [[w * .2, 0], [w * .5, 0], [w * .95, h], [w * .3, h]]); ctx.fill();
    // shelves of heads and hands along the back wall, then three ranks of dummies
    for (let r = 0; r < 3; r++) { ctx.fillStyle = '#0f0f0f'; ctx.fillRect(0, h * (.16 + r * .11), w, 3); for (let i = 0; i < 30; i++) { ctx.fillStyle = g8(150 + hash(i + r * 40) * 60 | 0); const x = (i + .5) / 30 * w; if ((i + r) % 3) { ctx.beginPath(); ctx.arc(x, h * (.16 + r * .11) - m * .022, m * .017, 0, TAU); ctx.fill(); } else ctx.fillRect(x - m * .005, h * (.16 + r * .11) - m * .04, m * .01, m * .04); } }
    for (let r = 0; r < 3; r++) { const s = m * (.22 + r * .09), y = fy - m * (.2 - r * .1), n = Math.ceil(w / (s * .5)); for (let i = 0; i <= n; i++) dummy(ctx, (i + (r % 2) * .5) * s * .5 + Math.sin(i * 7.3 + r) * s * .05, y, s, g8(120 + r * 45 + hash(i + r * 9) * 30 | 0)); }
    ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, fy, w, h - fy);
    // the fight: one swings an axe, the other holds him off with a long pole
    const hs = m * .34, a = Math.sin(k * 14) * .5, ax = w * (.4 + Math.sin(k * 6) * .04), bx = w * (.6 + Math.sin(k * 6 + 1) * .04);
    human(ctx, ax, fy + m * .05, hs, { color: '#000', walk: k * 8 });
    ctx.save(); ctx.translate(ax + hs * .1, fy + m * .05 - hs * .8); ctx.rotate(-1 + a); ctx.fillStyle = '#000'; ctx.fillRect(0, -hs * .012, hs * .5, hs * .024); poly(ctx, [[hs * .42, -hs * .012], [hs * .54, -hs * .12], [hs * .56, hs * .06], [hs * .5, hs * .012]]); ctx.fill(); ctx.restore();
    human(ctx, bx, fy + m * .05, hs, { color: '#000', dir: -1, walk: k * 8 + .5, hat: 'brim' });
    ctx.save(); ctx.translate(bx - hs * .1, fy + m * .05 - hs * .62); ctx.rotate(Math.PI + .25 - a * .5); ctx.fillStyle = '#000'; ctx.fillRect(-hs * .2, -hs * .012, hs * .95, hs * .024); ctx.restore();
  }

  // ---- 6. The station ----
  function station(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8;
    ctx.fillStyle = '#0c0c0c'; ctx.fillRect(0, 0, w, h);
    // three high arched windows and the light they throw down across the hall
    for (let i = 0; i < 3; i++) { const x = w * (.22 + i * .28), ww = w * .16, top = h * .12; ctx.fillStyle = '#e9e9e2'; ctx.beginPath(); ctx.moveTo(x - ww / 2, h * .56); ctx.lineTo(x - ww / 2, top + ww / 2); ctx.arc(x, top + ww / 2, ww / 2, Math.PI, 0); ctx.lineTo(x + ww / 2, h * .56); ctx.fill(); ctx.strokeStyle = '#0c0c0c'; ctx.lineWidth = 3; ctx.beginPath(); for (let j = 1; j < 4; j++) { ctx.moveTo(x - ww / 2 + j * ww / 4, top); ctx.lineTo(x - ww / 2 + j * ww / 4, h * .56); } for (let j = 1; j < 5; j++) { ctx.moveTo(x - ww / 2, top + j * h * .09); ctx.lineTo(x + ww / 2, top + j * h * .09); } ctx.stroke(); ctx.fillStyle = 'rgba(255,255,250,.12)'; poly(ctx, [[x - ww / 2, top], [x + ww / 2, top], [x + ww / 2 - w * .2, h], [x - ww / 2 - w * .34, h]]); ctx.fill(); }
    ctx.fillStyle = '#2b2b2a'; ctx.fillRect(0, fy, w, h - fy);
    for (let i = 0; i < 8; i++) human(ctx, w * (.05 + hash(i + 2) * .9), fy + m * .01, m * .07, { color: '#050505', hat: i % 2 ? 'brim' : '', coat: .6, walk: t * .8 + i, dir: i % 2 ? 1 : -1 });
    // he waits with his suitcase; she runs the length of the hall to him
    const hs = m * .3, run = smooth(seg(k, .1, .8));
    human(ctx, w * .58, fy + m * .1, hs, { color: '#000', coat: .7, dir: -1 }); ctx.fillStyle = '#000'; ctx.fillRect(w * .58 + hs * .16, fy + m * .1 - hs * .2, hs * .26, hs * .2); ctx.fillRect(w * .58 + hs * .26, fy + m * .1 - hs * .24, hs * .06, hs * .04);
    human(ctx, w * mix(-.05, .5, run), fy + m * .1, hs * .92, { color: '#000', coat: 1, walk: run < 1 ? run * 9 : null });
  }

  SCENES.roof = {
    len: 860,
    rest: .64,
    init(el, st) {
      st.k = kit(el, {
        label: 'Black and white. Two lit windows facing each other across a courtyard; a boxing ring; a street of neon signs and a crowd; a chase across rooftops at dawn; two men fighting among shop dummies; a railway station where a woman runs to a waiting man.',
        kicker: 'New York, three days',
        beats: [
          [.02, .15, 'A boxer near the end of his career and a dance-hall hostess live across a courtyard, each in the other’s window.'],
          [.18, .31, 'He loses his fight that night.'],
          [.34, .49, 'She works at a dance hall off Times Square. Her boss will not let her go.'],
          [.52, .69, 'Dawn. The boss’s men chase him over the rooftops.'],
          [.72, .88, 'It ends in a loft full of shop mannequins: an axe against a pole.'],
          [.91, 1.01, 'He waits for his train, sure she is not coming.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .17, windowsShot], [.17, .33, ring], [.33, .51, street], [.51, .71, roofs], [.71, .9, mannequins], [.9, 1, station]]);
      vig(ctx, w, h, .6);
      if (cross(st, 'bell', p, .18)) Sound.tick();
      st.k.beat(p);
    },
  };

  // The city at night from a high window: a low hum, traffic far below, and a slow walking bass.
  Sound.beds.roof = function () {
    return this.bed(0.95, (k) => {
      k.noise('lowpass', 220, .5, .1); k.osc('sine', 55, .03);
      const walk = [45, 48, 50, 51, 52, 50, 48, 43];
      let i = 0;
      k.every(620, () => { this.pluck(k.out, 440 * 2 ** ((walk[i++ % walk.length] - 69) / 12), .2); });
    });
  };
}

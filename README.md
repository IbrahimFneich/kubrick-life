# Kubrick Life

An unofficial scrolling tribute to the work and life of the film director Stanley Kubrick.
One page, thirteen films, and for each film one long scroll scene drawn in code.

Live: https://ibrahimfneich.github.io/kubrick-life/

It is a sister of [Nolan Life](https://ibrahimfneich.github.io/nolan-life/) and
[Villeneuve Life](https://ibrahimfneich.github.io/villeneuve-life/). All three owe their shape to
[kubrick.life](https://kubrick.life/), which is a different site made by other people. This one is not connected
with it: every drawing and every line of text here was made for this page.

## Run it

There is no build step. Serve the folder and open it:

```
python3 -m http.server 8114 --bind 127.0.0.1
```

Then open http://127.0.0.1:8114/.

## What is where

| File | What it holds |
|:--|:--|
| `index.html` | All the text: cover, life, the thirteen chapters, filmography, credits |
| `styles.css` | Layout, the type, one palette per film |
| `app.js` | The scroll engine, the numbers worked out from the page, the menu, the timecode, the release notes |
| `cursor.js` | The mouse cursor: a dot that inverts what is under it and swells on links |
| `scenes/core.js` | The scene registry, the drawing kit (with one-point perspective), and the sound engine |
| `scenes/cover.js` | The cover: a gallery with one vanishing point |
| `scenes/<name>.js` | One file per film: its scroll scene and its sound |
| `scenes/titles.js` | The thirteen film titles: each chapter opens on a title drawn for its own film |
| `assets/` | Forty photographs from Wikimedia Commons, credited at the foot of the page |
| `tools/` | Two checks that run the page in a hidden browser |

The filmography table, the totals in the prologue and "the company he kept" are not typed in: `app.js` works them
out from each chapter's `data-` attributes and credits. Change a chapter and they follow.

| Scene file | Film |
|:--|:--|
| `raft.js` | Fear and Desire (1953) |
| `roof.js` | Killer's Kiss (1955) |
| `track.js` | The Killing (1956) |
| `trench.js` | Paths of Glory (1957) |
| `legion.js` | Spartacus (1960) |
| `road.js` | Lolita (1962) |
| `warroom.js` | Dr. Strangelove (1964) |
| `monolith.js` | 2001: A Space Odyssey (1968) |
| `ludovico.js` | A Clockwork Orange (1971) |
| `candle.js` | Barry Lyndon (1975) |
| `overlook.js` | The Shining (1980) |
| `corps.js` | Full Metal Jacket (1987) |
| `fidelio.js` | Eyes Wide Shut (1999) |

## How a scene works

A scene is pinned to the screen while the visitor scrolls through it. The scroll position, from 0 to 1, is the
only thing that drives the story, so a scene looks the same whether you scroll down, scroll back up, or jump in
from the menu. Time only moves what moves by itself: wind, smoke, flames, snow.

```js
SCENES.name = {
  len: 900,   // scroll length, in vh
  rest: .6,   // the frame drawn as a still for visitors who asked for reduced motion
  init(el, st) { st.k = kit(el, { label, kicker, beats, readout }); },
  frame(p, t, el, st) { const { w, h } = st.k.size(); /* draw */ st.k.beat(p); },
};
Sound.beds.name = function () { return this.bed(1, (k) => { /* a quiet loop */ }); };
```

Most scenes are a strip of shots (`shots()`), cut with short dips to black. Kubrick's frame has one vanishing
point in the middle, so the kit has two helpers for it: `persp(cx, cy, f)` puts a point given in metres on the
screen, and `floor7()` lays a textured floor or ceiling running away to that point. The trench, the château, the
hotel corridor and the squad bay are all built with them.

The title that opens each chapter is a scene too (`t-raft`, `t-roof`, …, all in `scenes/titles.js`): neon for
*Killer's Kiss*, soldiers standing in the shape of the name for *Spartacus*, a mirror for *The Shining*. The real
heading stays in the page for screen readers and for visitors who asked for reduced motion.

The top comment of `scenes/core.js` has the full contract. Every scene file starts with a note on what it shows,
shot by shot.

## Checks

Both need Node 18 or newer and Playwright, and neither opens a window.

```
NODE_PATH=$(npm root -g) node tools/check.cjs            # the whole page: errors, missing files, sideways scroll, reduced motion
NODE_PATH=$(npm root -g) node tools/check.cjs --sound    # also starts every sound and compares their levels
NODE_PATH=$(npm root -g) node tools/shot.cjs overlook    # a contact sheet of one scene, and what a frame costs
```

## Releases

The page shows its version at the foot, with a "what is new" sheet. Every change that ships raises `VER` in
`app.js` and adds a note at the top of `NOTES`; `tools/check.cjs` fails when the two disagree.

## Credits and limits

- Not affiliated with Stanley Kubrick's family or estate, or with any studio or distributor of his films.
- No posters or recordings are used. The scenes are original drawings made by the browser, and the sound is
  synthesised there. Five film frames are shown: four from trailers published without a copyright notice and one
  from *Fear and Desire*, whose copyright was not renewed. They are in the public domain in the United States. Where a film has a famous designed object (a carpet, a computer's eye, a mask), the
  drawing here is my own version of the idea, not a copy of the design.
- The few tunes that can be heard are old enough to belong to everybody: Johann Strauss II's "The Blue Danube"
  (1866), the opening of Richard Strauss's "Also sprach Zarathustra" (1896), the theme of the last movement of
  Beethoven's Ninth Symphony (1824) and the plainchant "Dies irae". They are played by oscillators, not taken from
  any recording.
- Photographs: Wikimedia Commons, each credited at the foot of the page with its author, its source and its
  licence. Three come from the Look Magazine Photograph Collection at the Library of Congress, whose former owner
  gave its rights to the public and asked only that the pictures not be used for advertising or trade. The copies
  in `assets/` are resized and carry the same licences as their originals.
- The three typefaces (Jost, Newsreader, IBM Plex Mono; SIL Open Font License) load from Google Fonts. The page
  stores nothing on the visitor's device and has no analytics.
- There is no licence file: the code and text are not offered for reuse.
- Facts and figures come from the sources listed at the foot of the page, read in December 2026. Where sources
  disagree (budgets, running times, the famous take counts), the page says so or leaves the claim out.

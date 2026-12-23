// Visuals for the page: ring around the portrait, film (scroll-driven frames)
// and project dishes (2D canvas). Plain JavaScript, no libraries.
(() => {
  'use strict';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;
  const rand = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
  const TAU = Math.PI * 2;

  // Match the canvas bitmap to its CSS size; returns false while it is hidden
  function fit(canvas) {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return false;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    return true;
  }

  /* ===== Ring of colonies around the portrait: grows once, then stays still ===== */
  const ring = $('#ring');
  const ringCtx = ring.getContext('2d');
  const colonies = (() => {
    const rnd = rand(77), out = [], step = 0.0225;
    for (let y = -1, row = 0; y < 1; y += step * 0.87, row++) for (let x = -1 + (row % 2) * step / 2; x < 1; x += step) {
      const px = x + (rnd() - 0.5) * step * 0.4, py = y + (rnd() - 0.5) * step * 0.4, d = Math.hypot(px, py);
      const size = 0.2 + rnd() * 0.24;
      if (d > 0.91 && d < 0.985) out.push([px, py, size * step, (Math.atan2(py, px) / TAU + 1.25) % 1]);
    }
    return out;
  })();
  function drawRing(t) {
    if (!fit(ring)) return;
    const h = ring.width / 2;
    ringCtx.setTransform(1, 0, 0, 1, 0, 0);
    ringCtx.clearRect(0, 0, ring.width, ring.height);
    ringCtx.setTransform(h, 0, 0, h, h, h);
    ringCtx.fillStyle = '#023145';
    for (const [x, y, r, turn] of colonies) {
      const k = smooth(turn * 0.8, turn * 0.8 + 0.3, t);
      if (k > 0) { ringCtx.beginPath(); ringCtx.arc(x, y, r * k, 0, TAU); ringCtx.fill(); }
    }
  }
  if (reduced) drawRing(2);
  else {
    let began = 0;
    const grow = (now) => { began = began || now; const t = (now - began) / 1300; drawRing(t); if (t < 1.15) requestAnimationFrame(grow); };
    requestAnimationFrame(grow);
  }
  addEventListener('resize', () => drawRing(2));

  /* ===== Film: frames scrubbed by scrolling, from the yeast cell to the protein ===== */
  const AGAR = [228, 197, 93], INK = [2, 49, 69];
  const film = $('#about');
  const run = film.querySelector('.film-run');
  const stage = film.querySelector('.film-stage');
  const text = film.querySelector('.film-text');
  const header = $('#site-header');
  const filmCanvas = $('#film');
  const filmCtx = filmCanvas.getContext('2d');
  const narrow = matchMedia('(max-width: 860px)');
  let count = 96, frames = [], stills = [], goal = 0, shown = 0, dark = false, ticking = 0;

  function loadFilm() {
    const dir = narrow.matches ? 'film-s' : 'film';
    count = narrow.matches ? 64 : 96;
    const load = (name) => {
      const im = new Image();
      im.onload = () => { im.ready = true; paintFilm(); };
      im.src = `assets/${dir}/${name}.webp`;
      return im;
    };
    // Sharper stills for the first and last picture, where people stop to look
    stills = [load('start'), load('end')];
    // Every eighth frame first, so scrubbing works before the rest has arrived
    frames = [];
    for (let pass = 0; pass < 8; pass++) for (let i = pass; i < count; i += 8) frames[i] = load(String(i).padStart(2, '0'));
  }

  const nearest = (i) => {
    for (let d = 0; d < count; d++) {
      if (frames[i - d] && frames[i - d].ready) return frames[i - d];
      if (frames[i + d] && frames[i + d].ready) return frames[i + d];
    }
    return null;
  };

  function paintFilm() {
    const p = shown;
    // Ground and text change colour while the camera passes the cell wall
    const tone = smooth(0.45, 0.51, p);
    const ground = AGAR.map((c, i) => Math.round(mix(c, INK[i], tone))).join(' ');
    film.style.backgroundColor = `rgb(${ground})`;
    if (dark !== tone > 0.5) { dark = !dark; film.classList.toggle('dark', dark); updateHeader(); }

    if (!fit(filmCanvas)) return;
    const index = Math.round(p * (count - 1));
    const still = index === 0 ? stills[0] : index === count - 1 ? stills[1] : null;
    const im = still && still.ready ? still : nearest(index);
    if (!im) return;
    const w = filmCanvas.width, h = filmCanvas.height, nw = im.naturalWidth, nh = im.naturalHeight;
    const fade = (x0, y0, x1, y1, from = 0) => {
      const g = filmCtx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(from, `rgb(${ground})`);
      g.addColorStop(1, `rgb(${ground} / 0)`);
      filmCtx.fillStyle = g;
      filmCtx.fillRect(0, 0, w, h);
    };
    filmCtx.fillStyle = `rgb(${ground})`;
    filmCtx.fillRect(0, 0, w, h);

    if (narrow.matches) {
      // Phone: fill the screen inside the cell colony, then fit the protein to the width
      const scale = mix(Math.max(w / nw, h / nh), Math.min(w, h * 0.8) / nw * 1.06, smooth(0.52, 0.95, p));
      const iw = nw * scale, ih = nh * scale, top = (h - ih) * 0.54;
      filmCtx.drawImage(im, (w - iw) / 2, top, iw, ih);
      const y0 = Math.max(0, top), y1 = Math.min(h, top + ih), soft = ih * 0.13;
      fade(0, y0, 0, y0 + soft);
      fade(0, y1, 0, y1 - soft);
      if (iw < w) { fade((w - iw) / 2, 0, (w - iw) / 2 + soft, 0); fade((w + iw) / 2, 0, (w + iw) / 2 - soft, 0); }
      fade(0, 0, 0, (w / filmCanvas.clientWidth) * 165, 0.68); // calm ground behind the title
      return;
    }
    // Centre the subject in the free space to the right of the text
    const left = (text.getBoundingClientRect().right / innerWidth) * w;
    const middle = (left + w) / 2, subject = mix(0.67, 0.715, p);
    const scale = Math.max(h / nh, (w - middle) / ((1 - subject) * nw));
    filmCtx.drawImage(im, middle - nw * scale * subject, (h - nh * scale) / 2, nw * scale, nh * scale);
    fade(0, 0, left * 1.22, 0, 0.78);
    if (tone < 0.98) { filmCtx.globalAlpha = 1 - tone; fade(0, 0, 0, h * 0.2); filmCtx.globalAlpha = 1; }
  }

  // Follow the scroll position with a little inertia, so wheel steps look like one camera move
  function tick() {
    const gap = goal - shown;
    shown = reduced || Math.abs(gap) < 0.0015 ? goal : shown + gap * 0.16;
    paintFilm();
    ticking = shown === goal ? 0 : requestAnimationFrame(tick);
  }

  function updateFilm() {
    // The stretch the film is pinned for: the whole section, or on phones the part before the text
    const span = narrow.matches ? run : film;
    const box = span.getBoundingClientRect(), vh = innerHeight;
    if (box.top > vh * 1.5 || (box.bottom < -vh && shown === 1)) return;
    const lead = vh * (narrow.matches ? 0.06 : 0.25); // the camera already moves while the section arrives
    const travel = Math.max(1, span.offsetHeight - stage.offsetHeight);
    goal = clamp((lead - box.top) / (lead + travel * 0.9));
    if (!ticking) ticking = requestAnimationFrame(tick);
  }

  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); loadFilm(); } }, { rootMargin: '1200px' }).observe(film);
  narrow.addEventListener('change', () => { if (frames.length) loadFilm(); });

  /* ===== Header takes the colour of the section below it ===== */
  const toned = [...document.querySelectorAll('main > section')];
  function updateHeader() {
    const y = header.offsetHeight / 2;
    const now = toned.find((el) => { const b = el.getBoundingClientRect(); return b.top <= y && b.bottom > y; });
    header.dataset.on = now === film ? (dark ? 'ink' : 'agar') : now ? now.dataset.tone : scrollY < 10 ? 'agar' : 'ink';
  }

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; updateFilm(); updateHeader(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { onScroll(); paintFilm(); });
  onScroll();

  /* ===== Dishes: each project drawn with colonies =====
     Coordinates run from -1 to 1. dot(x, y, r, red) draws one colony. */
  const noise = rand(4242);
  const table = Array.from({ length: 400 }, () => [noise(), noise(), noise()]);

  const dishes = {
    // The LEGO crane: lower, grab the wheel, carry it across and back
    legocrane(t, dot) {
      const c = (t / 6.5) % 2, back = c >= 1, p = c % 1;
      const go = smooth(0.36, 0.64, p), x = mix(0, 0.42, back ? 1 - go : go);
      const up = smooth(0.12, 0.34, p) * smooth(0.9, 0.68, p), y = mix(0.36, 0.02, up);
      const open = Math.max(smooth(0.1, 0.02, p), smooth(0.92, 0.99, p)) * 0.07;
      for (let i = 0; i < 9; i++) dot(-0.68 + i * 0.075, 0.58, 0.034);
      for (let i = 0; i < 14; i++) { dot(-0.46, 0.5 - i * 0.075, 0.026); dot(-0.34, 0.5 - i * 0.075, 0.026); }
      for (let i = 0; i < 17; i++) dot(-0.62 + i * 0.075, -0.52, 0.03);
      for (let yy = -0.44; yy < y - 0.24; yy += 0.05) dot(x, yy, 0.013);
      for (let i = -2; i <= 2; i++) dot(x + i * (0.1 + open / 2), y - 0.22, 0.028);
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) dot(x + s * (0.2 + open), y - 0.15 + i * 0.062, 0.028);
      for (let i = 0; i < 12; i++) dot(x + Math.cos(i / 12 * TAU) * 0.125, y + Math.sin(i / 12 * TAU) * 0.125, 0.03, true);
      dot(x, y, 0.035, true);
    },
    // Sensor on a servo: 0 to 180 degrees, echoes light up as the sweep passes
    picoradar(t, dot) {
      const sweep = Math.PI * (0.5 - 0.5 * Math.cos(t * 0.8));
      for (const R of [0.36, 0.66, 0.96]) for (let i = 0; i <= 44 * R; i++) {
        const a = (i / (44 * R)) * Math.PI; dot(-Math.cos(a) * R * 0.86, 0.42 - Math.sin(a) * R * 0.86, 0.009);
      }
      for (let i = 0; i < 46; i++) {
        const a = (i / 45) * Math.PI;
        const wall = 0.62 + 0.1 * Math.sin(a * 3 + 0.6) - (i > 26 && i < 33 ? 0.24 : 0) + table[i][0] * 0.03;
        const hit = Math.exp(-Math.abs(a - sweep) * 5);
        dot(-Math.cos(a) * wall * 0.86, 0.42 - Math.sin(a) * wall * 0.86, 0.02 + hit * 0.026);
      }
      for (let i = 1; i < 15; i++) dot(-Math.cos(sweep) * i * 0.057, 0.42 - Math.sin(sweep) * i * 0.057, 0.015, true);
      dot(0, 0.42, 0.055);
    },
    // The promo video: camera pulls back from one window to the whole tower
    higgsfield(t, dot, ctx) {
      const z = mix(5.2, 1, smooth(0.08, 0.62, (t / 9) % 1)) ;
      for (let y = -6; y <= 6; y++) for (let x = -3; x <= 3; x++) {
        const px = x * 0.17 * z, py = y * 0.145 * z, s = 0.052 * z;
        if (Math.hypot(px, py) > 1.3) continue;
        ctx.globalAlpha = 1;
        ctx.fillRect(px - s, py - s, s * 2, s * 2);
        ctx.save(); ctx.fillStyle = '#e4c55d';
        const bob = Math.sin(t * 1.3 + x * 2 + y) * 0.004 * z;
        ctx.beginPath(); ctx.arc(px, py + s * 0.1 + bob, s * 0.3, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.arc(px, py + s * 1.02 + bob, s * 0.56, Math.PI, TAU); ctx.fill();
        ctx.restore();
        if (!x && !y) { ctx.save(); ctx.lineWidth = s * 0.22; ctx.strokeStyle = '#c9284a'; ctx.strokeRect(px - s, py - s, s * 2, s * 2); ctx.restore(); }
      }
    },
    // A local model pulls three kinds of facts out of a letter
    localai(t, dot) {
      const c = (t / 7) % 1, k = smooth(0.2, 0.5, c) * smooth(1, 0.86, c);
      let found = 0;
      for (let row = 0; row < 11; row++) for (let i = 0; i < 17; i++) {
        const id = row * 17 + i, last = 9 + Math.floor(table[row][0] * 8);
        if (i > last) continue;
        const x = -0.56 + i * 0.07, y = -0.6 + row * 0.12;
        if (table[id][1] > 0.87 && found < 18) {
          const g = found % 3, j = Math.floor(found / 3); found++;
          dot(mix(x, -0.32 + j * 0.128, k), mix(y, -0.3 + g * 0.3, k), mix(0.027, 0.056, k), true);
        } else dot(x, y, 0.026 * (1 - k * 0.72));
      }
    },
    // Memory: eight bytes counting up
    cs50x(t, dot) {
      for (let row = 0; row < 8; row++) {
        const value = Math.floor(t * 3) + row * 37;
        for (let bit = 0; bit < 8; bit++) {
          const on = (value >> (7 - bit)) & 1;
          dot(-0.56 + bit * 0.16, -0.56 + row * 0.16, on ? 0.062 : 0.015, on && row === 3);
        }
      }
    },
    // Indented Python being typed
    cs50p(t, dot) {
      const lines = [[0, 11], [1, 8], [1, 12], [2, 9], [2, 6], [1, 10], [0, 0], [0, 8], [1, 11], [1, 5]];
      let left = Math.floor((t * 13) % 118);
      for (let i = 0; i < lines.length; i++) {
        const [indent, len] = lines[i], y = -0.56 + i * 0.125;
        const shownDots = Math.min(len, left);
        for (let j = 0; j < shownDots; j++) dot(-0.55 + indent * 0.17 + j * 0.073, y, 0.028);
        left -= len;
        if (left <= 0) { dot(-0.55 + indent * 0.17 + shownDots * 0.073, y, 0.042, true); break; }
      }
    },
    // People find each other and form squads
    squadmode(t, dot) {
      const k = smooth(-0.35, 0.55, Math.sin(t * 0.7));
      for (let i = 0; i < 54; i++) {
        const [a, b, c] = table[i], squad = i % 9, seat = Math.floor(i / 9);
        const A = a * TAU + t * 0.05, R = 0.84 * Math.sqrt(b);
        const ga = (squad / 8) * TAU, gr = squad === 8 ? 0 : 0.56;
        const sa = (seat / 6) * TAU + t * 0.5;
        dot(mix(Math.cos(A) * R, Math.cos(ga) * gr + Math.cos(sa) * 0.105, k),
            mix(Math.sin(A) * R + Math.sin(t + c * 9) * 0.02, Math.sin(ga) * gr + Math.sin(sa) * 0.105, k), 0.04, squad === 8);
      }
    },
    // The recruiting workflow: one mail runs through the nodes
    n8n(t, dot) {
      const nodes = [[-0.7, -0.1], [-0.38, -0.1], [-0.05, -0.42], [-0.05, 0.22], [0.3, -0.42], [0.3, 0.22], [0.64, -0.1], [-0.38, 0.42]];
      const links = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6], [1, 7]];
      const c = (t * 0.42) % 1.5;
      links.forEach(([a, b], i) => {
        const [x1, y1] = nodes[a], [x2, y2] = nodes[b], stage0 = [0, 0.25, 0.25, 0.5, 0.5, 0.75, 0.75, 0.25][i];
        for (let j = 1; j < 9; j++) {
          const q = j / 9, e = q * q * (3 - 2 * q), near = Math.exp(-(((c - stage0 - q * 0.25) / 0.045) ** 2));
          dot(mix(x1, x2, q), mix(y1, y2, e), 0.011 + near * 0.026, near > 0.3);
        }
      });
      nodes.forEach(([x, y], i) => {
        const when = [0, 0.25, 0.5, 0.5, 0.75, 0.75, 1, 0.5][i];
        dot(x, y, 0.082 + 0.028 * Math.exp(-(((c - when) / 0.07) ** 2)));
      });
    },
    // A chat with the agent, message by message
    hermes(t, dot) {
      const speed = t * 0.55, first = Math.floor(speed), part = speed - first;
      for (let i = -1; i < 8; i++) {
        const id = first + i, mine = ((id % 2) + 2) % 2, len = 4 + Math.floor(table[(id + 400) % 400][0] * 6);
        const y = 0.72 - (7 - i + part - 1) * 0.215 + 0.215;
        const pop = i === 7 ? smooth(0, 0.5, part) : 1;
        for (let j = 0; j < len; j++) dot(mine ? 0.58 - j * 0.092 : -0.58 + j * 0.092, y, 0.04 * pop, !!mine);
      }
    },
  };

  // A dish stands still and plays while its card is hovered or focused.
  // On touch screens the card at the front of the slider plays.
  const track = $('#news-track');
  const samples = [...track.querySelectorAll('.sample')].map((card) => {
    const canvas = card.querySelector('.dish');
    const ctx = canvas.getContext('2d');
    const paint = dishes[canvas.dataset.dish];
    let time = 4.2, id = 0, last = 0;
    const draw = () => {
      if (!fit(canvas)) return;
      const h = canvas.width / 2;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(h, 0, 0, h, h, h);
      ctx.save();
      ctx.beginPath(); ctx.arc(0, 0, 0.97, 0, TAU); ctx.clip();
      ctx.fillStyle = '#023145';
      paint(time, (x, y, r, red) => {
        ctx.fillStyle = red ? '#c9284a' : '#023145';
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }, ctx);
      ctx.restore();
    };
    const loop = (now) => { time += Math.min(0.05, (now - last) / 1000 || 0); last = now; draw(); id = requestAnimationFrame(loop); };
    const play = (on) => {
      if (reduced || on === !!id) return;
      if (on) { last = performance.now(); id = requestAnimationFrame(loop); } else { cancelAnimationFrame(id); id = 0; }
    };
    draw();
    addEventListener('resize', draw);
    return { card, play };
  });

  if (matchMedia('(hover: hover)').matches) {
    samples.forEach(({ card, play }) => {
      card.addEventListener('pointerenter', () => play(true));
      card.addEventListener('pointerleave', () => play(false));
      card.addEventListener('focusin', () => play(true));
      card.addEventListener('focusout', () => play(false));
    });
  } else {
    let visible = false;
    const pick = () => {
      const left = track.getBoundingClientRect().left;
      const gaps = samples.map(({ card }) => Math.abs(card.getBoundingClientRect().left - left - 20));
      const front = gaps.indexOf(Math.min(...gaps));
      samples.forEach(({ play }, i) => play(visible && i === front));
    };
    track.addEventListener('scroll', pick, { passive: true });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; pick(); }, { threshold: 0.3 }).observe(track);
  }
})();

import {useEffect, useRef} from "react";
import {CREW} from "../../lib/crew";

export const BOT_SIZE = 48;
const NAV = 64;
const PERCHES = ".card, .term, .pipeline-scene, .pc, .prose pre";
const rand = (a, b) => a + Math.random() * (b - a);

// Moves the bots by writing transforms directly, so React doesn't re-render each frame.
// They walk along the bottom of the window and hop onto cards that are in view.
export default function useRoaming(enabled, heldRef) {
  const nodes = useRef({});
  const bots = useRef({});

  useEffect(() => {
    if (!enabled) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0;

    // Keeps clear of the crew button (left) and chat button (right).
    // On phones there's no room between them, so the floor sits above both.
    const floor = () => {
      const phone = innerWidth <= 700;
      return {left: phone ? 8 : 150, right: innerWidth - BOT_SIZE - (phone ? 8 : 240), y: innerHeight - (phone ? 74 : 8)};
    };
    const area = el => {
      if (!el) return floor();
      const r = el.getBoundingClientRect();
      return {left: r.left + 6, right: r.right - BOT_SIZE - 6, y: r.top + 2};
    };
    const usable = el => {
      if (!el.isConnected) return false;
      const a = area(el);
      return a.right > a.left && a.y > NAV + BOT_SIZE && a.y < floor().y - 30;
    };
    const clamp = (x, a) => Math.max(a.left, Math.min(a.right, x));

    CREW.forEach((c, i) => {
      const a = floor();
      bots.current[c.id] = {x: a.left + (a.right - a.left) * (i + 0.5) / CREW.length, perch: null, mode: "idle", dir: 1, wait: rand(0.5, 3)};
    });

    const draw = (id, x, y) => {
      const node = nodes.current[id], b = bots.current[id];
      if (!node) return;
      node.style.transform = `translate3d(${x.toFixed(1)}px,${(y - BOT_SIZE).toFixed(1)}px,0)`;
      if (node.dataset.mode !== b.mode) node.dataset.mode = b.mode;
      if (node.dataset.dir !== String(b.dir)) node.dataset.dir = b.dir;
      const side = x < 110 ? "left" : x > innerWidth - 170 ? "right" : "mid";
      if (node.dataset.side !== side) node.dataset.side = side;
    };

    const hop = (b, perch) => {
      const from = area(b.perch), to = area(perch);
      const x = clamp(b.x + rand(-260, 260), to);
      Object.assign(b, {mode: "hop", t: 0, fromX: b.x, fromY: from.y, toX: x, perch, dir: x < b.x ? -1 : 1});
    };

    const decide = (b, c) => {
      const chance = Math.random();
      if (b.summoned || chance < c.hop) {
        b.summoned = false;
        const spots = [...document.querySelectorAll(PERCHES)].filter(el => el !== b.perch && usable(el));
        const spot = spots[Math.floor(Math.random() * spots.length)];
        if (spot) return hop(b, spot);
        if (b.perch) return hop(b, null);
      }
      if (chance < 0.8) {
        const a = area(b.perch);
        b.goal = clamp(b.x + rand(-320, 320), a);
        b.mode = "walk";
        b.dir = b.goal < b.x ? -1 : 1;
      } else {
        b.mode = "idle";
        b.wait = rand(1.5, 5);
      }
    };

    const step = now => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (const c of CREW) {
        const b = bots.current[c.id];
        if (b.mode === "hop") {
          b.t = Math.min(1, b.t + dt / 0.75);
          const y = area(b.perch).y;
          b.x = b.fromX + (b.toX - b.fromX) * b.t;
          draw(c.id, b.x, b.fromY + (y - b.fromY) * b.t - Math.sin(Math.PI * b.t) * 70);
          if (b.t === 1) { b.mode = "idle"; b.wait = rand(0.6, 2); }
          continue;
        }
        if (b.perch && !usable(b.perch)) { hop(b, null); continue; }
        const a = area(b.perch);
        if (heldRef.current.has(c.id)) {
          b.mode = "idle";
          b.wait = 1;
        } else if (b.mode === "walk") {
          b.goal = clamp(b.goal, a);
          const move = c.speed * dt;
          if (Math.abs(b.goal - b.x) <= move) { b.x = b.goal; b.mode = "idle"; b.wait = rand(1, 4); }
          else b.x += Math.sign(b.goal - b.x) * move;
        } else if ((b.wait -= dt) <= 0) decide(b, c);
        b.x = clamp(b.x, a);
        draw(c.id, b.x, a.y);
      }
      frame = requestAnimationFrame(step);
    };

    const lineUp = () => CREW.forEach((c, i) => {
      const a = floor(), b = bots.current[c.id];
      Object.assign(b, {mode: "idle", perch: null, x: a.left + (a.right - a.left) * (i + 0.5) / CREW.length});
      draw(c.id, b.x, a.y);
    });
    const start = () => {
      cancelAnimationFrame(frame);
      if (still.matches) return lineUp();
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const resized = () => { if (still.matches) lineUp(); };
    start();
    still.addEventListener("change", start);
    window.addEventListener("resize", resized);
    return () => {
      cancelAnimationFrame(frame);
      still.removeEventListener("change", start);
      window.removeEventListener("resize", resized);
    };
  }, [enabled, heldRef]);

  // Sends a bot to a card that's on screen, once the page has finished scrolling there.
  const summon = id => setTimeout(() => {
    const b = bots.current[id];
    if (b) Object.assign(b, {summoned: true, wait: 0});
  }, 1000);

  return {nodes, summon};
}

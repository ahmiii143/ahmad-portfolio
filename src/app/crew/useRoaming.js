import {useEffect, useRef} from "react";
import {CREW} from "../../lib/crew";

export const BOT_SIZE = 64;
const NAV = 64;
const PERCHES = ".card, .term, .ops-card, .pc, .prose pre";
// Starts and ends at zero speed and zero acceleration.
const ease = t => t * t * t * (t * (t * 6 - 15) + 10);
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
      bots.current[c.id] = {x: a.left + (a.right - a.left) * (i + 0.5) / CREW.length, perch: null, mode: "idle", v: 0, lean: 0, wait: rand(0.5, 3)};
    });

    const draw = (id, x, y) => {
      const node = nodes.current[id], b = bots.current[id];
      if (!node) return;
      node.style.transform = `translate3d(${x.toFixed(2)}px,${(y - BOT_SIZE).toFixed(2)}px,0)`;
      const [body, ...legs] = b.parts?.[0]?.isConnected ? b.parts : b.parts = [node.querySelector(".crew-flip"), ...node.querySelectorAll(".crew-leg")];
      const set = (el, value) => { if (el.style.transform !== value) el.style.transform = value; };
      // Steps follow the distance covered, so feet slow down and stop along with the body.
      const swing = Math.sin(b.stride || 0) * (b.gait || 0);
      const rise = legs.length ? Math.abs(swing) * -1.5 : 0;
      set(body, `translateY(${rise.toFixed(2)}px) rotate(${b.lean.toFixed(2)}deg)`);
      legs.forEach((leg, i) => set(leg, `translateY(${Math.min(0, i ? swing * 6 : swing * -6).toFixed(1)}px)`));
      const side = x < 110 ? "left" : x > innerWidth - 170 ? "right" : "mid";
      if (node.dataset.side !== side) node.dataset.side = side;
    };

    const hop = (b, perch) => {
      const from = area(b.perch), to = area(perch);
      const fromY = Math.max(0, Math.min(innerHeight + BOT_SIZE, from.y));
      const toX = clamp(b.x + rand(-260, 260), to);
      const distance = Math.hypot(toX - b.x, to.y - fromY);
      Object.assign(b, {mode: "hop", t: 0, fromX: b.x, fromY, toX, perch, lasts: 1.3 + Math.min(distance, 900) / 600, lift: 26 + Math.min(distance, 600) * 0.06});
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
        b.goal = clamp(b.x + rand(-6, 6) * c.speed, a); // up to 6 seconds of walking
        b.mode = "walk";
      } else {
        b.mode = "idle";
        b.wait = rand(1.5, 5);
      }
    };

    const step = now => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      // Every position is worked out before anything is drawn, so the browser lays out once per frame.
      const frames = CREW.map(c => {
        const b = bots.current[c.id];
        const before = b.x;
        let y;
        if (b.mode !== "hop" && b.perch && !usable(b.perch)) hop(b, null);
        const a = area(b.perch);
        if (b.mode === "hop") {
          b.t = Math.min(1, b.t + dt / b.lasts);
          const p = ease(b.t);
          b.x = b.fromX + (b.toX - b.fromX) * p;
          y = b.fromY + (a.y - b.fromY) * p - Math.sin(Math.PI * p) * b.lift;
          b.v = 0;
          b.gait = 0;
          if (b.t === 1) { b.mode = "idle"; b.wait = rand(0.8, 2.5); }
        } else {
          const held = heldRef.current.has(c.id);
          let want = 0;
          if (held) {
            b.mode = "idle";
            b.wait = 1;
          } else if (b.mode === "walk") {
            b.goal = clamp(b.goal, a);
            const left = b.goal - b.x;
            want = Math.sign(left) * Math.min(c.speed, Math.abs(left) * 1.4);
            if (Math.abs(left) < 1) { b.mode = "idle"; b.wait = rand(1, 4); }
          } else if ((b.wait -= dt) <= 0) decide(b, c);
          b.v += (want - b.v) * (1 - Math.exp(-dt * 3.5));
          if (b.mode !== "hop") b.x = clamp(b.x + b.v * dt, a);
          b.gait = Math.min(1, Math.abs(b.v) / c.speed);
          b.stride = (b.stride || 0) + Math.abs(b.v) * dt * 0.28;
          y = a.y;
        }
        const pace = dt ? (b.x - before) / dt : 0;
        b.lean += (Math.max(-7, Math.min(7, pace * 0.07)) - b.lean) * (1 - Math.exp(-dt * 5));
        return [c.id, b.x, y];
      });
      for (const [id, x, y] of frames) draw(id, x, y);
      frame = requestAnimationFrame(step);
    };

    const lineUp = () => CREW.forEach((c, i) => {
      const a = floor(), b = bots.current[c.id];
      Object.assign(b, {mode: "idle", perch: null, v: 0, gait: 0, lean: 0, x: a.left + (a.right - a.left) * (i + 0.5) / CREW.length});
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

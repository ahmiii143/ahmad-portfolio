// A small simulation of a web fleet behind a load balancer. Each tick stands for 5 seconds.
export const HISTORY = 60;
export const SCALE_AT = 70;
const MIN_WEB = 2, MAX_WEB = 5, BASE_RPS = 420, SPIKE_RPS = 1400;
const ZONES = ["asia-south1-a", "asia-south1-b", "asia-south1-c"];

const vm = (name, role, i, state = "running") => ({name, role, zone: ZONES[i % 3], state, age: 0, cpu: 0, memory: role === "db" ? 61 : 44, disk: role === "db" ? 41 : 28, history: []});
const note = (s, level, text) => { s.log = [{id: s.nextId++, tick: s.tick, level, text}, ...s.log].slice(0, 40); };

// Fixed noise for the first render, so the server and browser draw the same thing.
function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

export function createCloud() {
  let s = {tick: 0, nextId: 1, rps: BASE_RPS, spike: 0, hot: 0, cool: 0, disk: "ok", cleaning: 0, errors: 0.08, latency: 96, log: [],
    vms: [vm("web-1", "web", 0), vm("web-2", "web", 1), vm("db-1", "db", 0)]};
  const random = seeded(7);
  for (let i = 0; i < HISTORY + 20; i++) s = step(s, random); // 20 extra to settle
  return {...s, log: [{id: 0, tick: s.tick, level: "good", text: "All health checks passing"}]};
}

export function step(prev, random = Math.random) {
  const s = {...prev, tick: prev.tick + 1, vms: prev.vms.map(v => ({...v, age: v.age + 1}))};
  const wobble = size => (random() - 0.5) * size;
  s.rps = Math.max(50, s.rps + ((s.spike > 0 ? SPIKE_RPS : BASE_RPS) - s.rps) * 0.35 + wobble(24));
  if (s.spike > 0 && --s.spike === 0) note(s, "info", "Traffic is returning to normal");

  for (const v of s.vms) {
    if (v.state === "failed" && v.age >= 3) {
      Object.assign(v, {state: "repairing", age: 0});
      note(s, "warn", `${v.name} failed 3 health checks. Load balancer stopped sending it traffic, recreating the VM`);
    } else if (v.state === "repairing" && v.age >= 6) {
      Object.assign(v, {state: "running", age: 0, cpu: 10});
      note(s, "good", `${v.name} rebuilt and healthy, back in the load balancer`);
    } else if (v.state === "starting" && v.age >= 4) {
      Object.assign(v, {state: "running", age: 0, cpu: 10});
      note(s, "good", `${v.name} passed its health check and is taking traffic`);
    }
  }

  const web = s.vms.filter(v => v.role === "web");
  const running = web.filter(v => v.state === "running");
  const failed = web.filter(v => v.state === "failed"); // still in the load balancer until detected
  const share = s.rps / Math.max(1, running.length + failed.length);
  for (const v of s.vms) {
    const target = v.state !== "running" ? 0 : v.role === "db" ? 16 + s.rps * 0.022 : 12 + share * 0.11;
    v.cpu = v.state === "running" ? Math.min(99, Math.max(1, v.cpu + (target - v.cpu) * 0.5 + wobble(5))) : 0;
    v.memory = v.state === "running" ? Math.min(95, (v.role === "db" ? 58 : 38) + v.cpu * 0.2) : 0;
    v.history = [...v.history, v.cpu].slice(-HISTORY);
  }

  const average = running.reduce((sum, v) => sum + v.cpu, 0) / Math.max(1, running.length);
  const settled = running.length === web.length;
  s.hot = average > SCALE_AT ? s.hot + 1 : 0;
  s.cool = average < 30 && settled && s.spike === 0 ? s.cool + 1 : 0;
  if (s.hot >= 3 && web.length < MAX_WEB && !web.some(v => v.state === "starting")) {
    const number = [1, 2, 3, 4, 5].find(n => !web.some(v => v.name === `web-${n}`));
    s.vms.splice(web.length, 0, vm(`web-${number}`, "web", number - 1, "starting"));
    note(s, "warn", `Average web CPU is ${Math.round(average)}%, over the ${SCALE_AT}% target. Autoscaler is adding web-${number}`);
    s.hot = 0;
  } else if (s.cool >= 6 && web.length > MIN_WEB) {
    const last = web.at(-1);
    s.vms = s.vms.filter(v => v !== last);
    note(s, "info", `Load is low. Autoscaler removed ${last.name} to save cost`);
    s.cool = 0;
  }

  const db = s.vms.find(v => v.role === "db");
  if (s.disk === "filling") {
    db.disk = Math.min(96, db.disk + 7);
    if (db.disk >= 90) {
      s.disk = "cleaning";
      s.cleaning = 4;
      note(s, "bad", `db-1 disk is ${db.disk}% full. Alert fired, running cleanup playbook`);
    }
  } else if (s.disk === "cleaning" && --s.cleaning === 0) {
    s.disk = "ok";
    db.disk = 41;
    note(s, "good", "Ansible rotated and compressed old logs. db-1 disk is back to 41%");
  }

  const lost = failed.length / Math.max(1, running.length + failed.length);
  s.errors = Math.max(0.02, 0.08 + wobble(0.04) + lost * 60 + Math.max(0, average - 85) * 0.15);
  s.latency = Math.max(60, 96 + wobble(12) + Math.max(0, average - 55) * 7 + lost * 400);
  return s;
}

export const canTrigger = (s, action) => ({
  spike: s.spike === 0,
  crash: s.vms.filter(v => v.role === "web").every(v => v.state === "running"),
  disk: s.disk === "ok"
})[action];

export function trigger(prev, action) {
  if (!canTrigger(prev, action)) return prev;
  const s = {...prev, vms: prev.vms.map(v => ({...v}))};
  if (action === "spike") {
    s.spike = 36;
    note(s, "info", "Traffic is climbing to more than three times normal");
  } else if (action === "crash") {
    const target = s.vms.filter(v => v.role === "web").at(-1);
    Object.assign(target, {state: "failed", age: 0});
    note(s, "bad", `${target.name} stopped responding`);
  } else {
    s.disk = "filling";
    note(s, "warn", "db-1 is writing logs much faster than usual");
  }
  return s;
}

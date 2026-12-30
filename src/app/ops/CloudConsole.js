"use client";
import "./ops.css";
import {useEffect, useRef, useState} from "react";
import {createCloud, step, trigger, canTrigger, HISTORY, SCALE_AT} from "../../lib/cloudSim";
import {clock} from "../../lib/pipelineRun";

const STATE = {
  running: ["good", "✓", "Healthy"], starting: ["warn", "↑", "Starting"],
  failed: ["bad", "✕", "Not responding"], repairing: ["warn", "↻", "Rebuilding"]
};
const ACTIONS = [["spike", "Send a traffic spike"], ["crash", "Crash a web VM"], ["disk", "Fill the database disk"]];

function Meter({value, limit = 85}) {
  return <span className="vm-meter"><i><em className={value >= limit ? "over" : ""} style={{width: `${value}%`}}/></i>{Math.round(value)}%</span>;
}

function CpuChart({vm}) {
  const [hover, setHover] = useState(null);
  const points = vm.history, offset = HISTORY - points.length;
  const x = i => ((i + offset) / (HISTORY - 1)) * 100;
  const line = points.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(2)} ${(100 - v).toFixed(2)}`).join("");
  const index = hover === null ? null : Math.max(0, Math.min(points.length - 1, Math.round(hover * (HISTORY - 1)) - offset));
  const ago = index === null ? 0 : (points.length - 1 - index) * 5;
  return <figure className="cpu">
    <figcaption>{vm.name} CPU, last 5 minutes</figcaption>
    <div className="cpu-plot" role="img" aria-label={`${vm.name} CPU is ${Math.round(points.at(-1) || 0)}%`}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setHover((e.clientX - r.left) / r.width); }} onPointerLeave={() => setHover(null)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[0, 50, 100].map(y => <path key={y} className="cpu-grid" d={`M0 ${y}H100`}/>)}
        {vm.role === "web" && <path className="cpu-limit" d={`M0 ${100 - SCALE_AT}H100`}/>}
        {points.length > 1 && <><path className="cpu-area" d={`${line}L100 100L${x(0)} 100Z`}/><path className="cpu-line" d={line}/></>}
      </svg>
      <span className="cpu-y" style={{top: 0}}>100%</span><span className="cpu-y" style={{top: "50%"}}>50%</span>
      {vm.role === "web" && <span className="cpu-limit-label" style={{top: `${100 - SCALE_AT}%`}}>adds a VM above {SCALE_AT}%</span>}
      {index !== null && points.length > 0 && <>
        <i className="cpu-cross" style={{left: `${x(index)}%`}}/><i className="cpu-dot" style={{left: `${x(index)}%`, top: `${100 - points[index]}%`}}/>
        <span className={"cpu-tip" + (x(index) > 60 ? " flip" : "")} style={{left: `${x(index)}%`}}><b>{Math.round(points[index])}%</b> {ago ? `${clock(ago)} ago` : "now"}</span>
      </>}
    </div>
    <div className="cpu-x"><span>5 min ago</span><span>now</span></div>
  </figure>;
}

export default function CloudConsole() {
  const [cloud, setCloud] = useState(createCloud);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("web-1");
  const root = useRef(null);

  // Only runs while it's on screen.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {rootMargin: "80px"});
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || paused) return;
    const timer = setInterval(() => setCloud(c => step(c)), 1000);
    return () => clearInterval(timer);
  }, [visible, paused]);

  const selected = cloud.vms.find(v => v.name === name) || cloud.vms[0];
  const healthy = cloud.vms.filter(v => v.state === "running").length;
  const act = action => { setPaused(false); setCloud(c => trigger(c, action)); };
  const tiles = [
    ["Healthy VMs", `${healthy} of ${cloud.vms.length}`, healthy < cloud.vms.length && "warn"],
    ["Requests per second", Math.round(cloud.rps).toLocaleString("en-US")],
    ["p95 latency", `${Math.round(cloud.latency)} ms`, cloud.latency > 250 && "warn"],
    ["Error rate", `${cloud.errors.toFixed(2)}%`, cloud.errors > 1 && "bad"]
  ];

  return <div className="ops" ref={root}>
    <div className="ops-bar">
      <div className="ops-choices" role="group" aria-label="Break something">
        {ACTIONS.map(([id, label]) => <button type="button" key={id} disabled={!canTrigger(cloud, id)} onClick={() => act(id)}>{label}</button>)}
      </div>
      <button type="button" className="ops-pause" onClick={() => setPaused(p => !p)}>{paused ? "Resume" : "Pause"}</button>
    </div>
    <div className="ops-card">
      <dl className="tiles">{tiles.map(([label, value, level]) => <div key={label}><dt>{label}</dt><dd>{value}{level && <span className={"tag " + level}>{level === "bad" ? "✕ High" : "! Watch"}</span>}</dd></div>)}</dl>
      <div className="cloud-body">
        <table className="vms">
          <thead><tr><th scope="col">VM</th><th scope="col">Status</th><th scope="col">CPU</th><th scope="col" className="wide">Memory</th><th scope="col">Disk</th></tr></thead>
          <tbody>{cloud.vms.map(v => {
            const [level, icon, word] = STATE[v.state];
            return <tr key={v.name} className={selected.name === v.name ? "on" : ""}>
              <th scope="row"><button type="button" aria-pressed={selected.name === v.name} onClick={() => setName(v.name)}>{v.name}<small>{v.zone}</small></button></th>
              <td><span className={"tag " + level}><span aria-hidden="true">{icon}</span> {word}</span></td>
              <td><Meter value={v.cpu}/></td><td className="wide"><Meter value={v.memory}/></td><td><Meter value={v.disk}/></td>
            </tr>;
          })}</tbody>
        </table>
        <CpuChart vm={selected}/>
      </div>
      <div className="ops-label"><span>Events</span></div>
      <ul className="cloud-log" tabIndex={0} aria-label="Fleet events, newest first" aria-live="polite">
        {cloud.log.map(e => <li key={e.id} className={e.level}><time>{clock(e.tick * 5)}</time><span>{e.text}</span></li>)}
      </ul>
    </div>
    <p className="ops-note">Simulated fleet with made-up numbers, not a live system. One second here is five in the simulation.</p>
  </div>;
}

"use client";
import "./ops.css";
import {useEffect, useMemo, useRef, useState} from "react";
import {STAGES, SCENARIOS, buildRun, stageStates, clock} from "../../lib/pipelineRun";

const ICON = {idle: "", running: "", passed: "✓", failed: "✕", waiting: "?", skipped: "–"};
const WORD = {idle: "Not started", running: "Running", passed: "Passed", failed: "Failed", waiting: "Needs approval", skipped: "Skipped"};
const RESULT = {success: "Succeeded", failure: "Failed", aborted: "Cancelled", rolledback: "Rolled back"};

export default function Pipeline() {
  const [scenario, setScenario] = useState("healthy");
  const [decision, setDecision] = useState(null);
  const [count, setCount] = useState(0);
  const [picked, setPicked] = useState(null);
  const log = useRef(null);

  const events = useMemo(() => buildRun(scenario, decision), [scenario, decision]);
  const played = events.slice(0, count);
  const latest = played.at(-1);
  const result = latest?.result;
  const atGate = Boolean(latest?.gate && !decision);
  const running = count > 0 && !result && !atGate;
  const states = stageStates(played);
  const run = SCENARIOS[scenario];
  const stage = STAGES.find(s => s.id === (picked || latest?.stage)) || STAGES[0];

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setCount(c => c + 1), events[count]?.status === "running" ? 520 : 380);
    return () => clearTimeout(timer);
  }, [running, count, events]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [count, picked]);

  function reset(next = scenario) { setScenario(next); setDecision(null); setPicked(null); setCount(0); }
  function start() { reset(); setCount(1); }
  const statusOf = id => states[id]?.status || (result ? "skipped" : "idle");
  const lines = picked ? played.filter(e => e.stage === picked) : played;
  const summary = result ? RESULT[result] : atGate ? "Waiting for approval" : running ? "Running" : "Ready";

  return <div className="ops">
    <div className="ops-bar">
      <div className="ops-choices" role="group" aria-label="What happens in this run">
        {Object.entries(SCENARIOS).map(([id, s]) => <button type="button" key={id} aria-pressed={scenario === id} disabled={running} onClick={() => reset(id)}>{s.label}</button>)}
      </div>
      <button type="button" className="btn" onClick={start} disabled={running || atGate}>{result ? "Run again" : "Run pipeline"}</button>
    </div>

    <div className="ops-card">
      <div className="run-head">
        <b>web-app #{run.number}</b><span>{run.message}</span><code>{run.commit}</code>
        <span className={"run-state " + (result || (atGate ? "waiting" : ""))} role="status">{summary}{latest && <time>{clock(latest.t)}</time>}</span>
      </div>
      <ol className="run-stages">
        {STAGES.map(s => {
          const status = statusOf(s.id), time = states[s.id];
          return <li key={s.id} className={"is-" + status}>
            <button type="button" aria-pressed={stage.id === s.id} onClick={() => setPicked(p => (p === s.id ? null : s.id))} aria-label={`${s.name}: ${WORD[status]}`}>
              <i aria-hidden="true">{ICON[status]}</i><b>{s.name}</b><small>{time && status !== "running" && status !== "waiting" ? clock(time.to - time.from) : s.tool}</small>
            </button>
          </li>;
        })}
      </ol>

      {atGate && <div className="run-gate">
        <p><b>Staging looks good. Deploy {run.commit} to production?</b></p>
        <button type="button" className="btn" onClick={() => setDecision("approve")}>Approve</button>
        <button type="button" className="btn ghost" onClick={() => setDecision("abort")}>Reject</button>
      </div>}

      <div className="run-body">
        <div className="run-log">
          <div className="ops-label"><span>{picked ? `${stage.name} log` : "Console output"}</span>{picked && <button type="button" onClick={() => setPicked(null)}>Show all</button>}</div>
          <div className="run-lines" ref={log} tabIndex={0} role="region" aria-label="Pipeline log">
            {lines.length ? lines.map((e, i) => <p key={i} className={e.level}><time>{clock(e.t)}</time><span>{e.text}</span></p>)
              : <p><span>{count ? "This stage hasn't written anything." : "Run the pipeline to see its log here."}</span></p>}
          </div>
        </div>
        <div className="run-about">
          <h3>{stage.name}<small>{stage.tool}</small></h3>
          <p>{stage.note}</p>
          <pre tabIndex={0}><code>{stage.code}</code></pre>
        </div>
      </div>
    </div>
    <p className="ops-note">Simulated run with made-up commits, sped up so you don't have to wait.</p>
  </div>;
}

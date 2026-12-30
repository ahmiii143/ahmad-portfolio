"use client";
import "./crew.css";
import {useEffect, useRef, useState} from "react";
import {useRouter} from "next/navigation";
import {CREW} from "../../lib/crew";
import {redact} from "../../lib/redact";
import BotArt from "./BotArt";
import useRoaming, {BOT_SIZE} from "./useRoaming";

const STORE = "crew-hidden";
const stored = {
  get: () => { try { return localStorage.getItem(STORE) === "1"; } catch { return false; } },
  set: v => { try { localStorage.setItem(STORE, v ? "1" : "0"); } catch {} }
};

function FileCard({file}) {
  const [copied, setCopied] = useState("");
  async function copy() {
    try { await navigator.clipboard.writeText(file.content); setCopied("Copied"); }
    catch { setCopied("Copy failed"); }
    setTimeout(() => setCopied(""), 1600);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([file.content], {type: "text/plain"}));
    const a = Object.assign(document.createElement("a"), {href: url, download: file.name.split(/[\\/]/).pop() || "file.txt"});
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <div className="crew-file">
    <div className="crew-file-bar"><b>{file.name}</b><button type="button" onClick={copy}>{copied || "Copy"}</button><button type="button" onClick={download}>Download</button></div>
    <pre tabIndex={0}><code>{file.content}</code></pre>
  </div>;
}

function Answer({message, onGo}) {
  const {content, files = [], findings = [], links = [], email} = message;
  return <div className="crew-answer">
    <p>{content}</p>
    {findings.length > 0 && <ul className="crew-findings">{findings.map((f, i) => <li key={i} className={"sev-" + f.severity}><small>{f.severity}</small><b>{f.title}</b><p>{f.fix}</p></li>)}</ul>}
    {files.map((f, i) => <FileCard key={i} file={f}/>)}
    {links.map(l => <button type="button" className="crew-go" key={l.path} onClick={() => onGo(l.path)}>{l.label}<span aria-hidden="true">→</span></button>)}
    {email && <div className="crew-mail"><b>{email.subject}</b><p>{email.body}</p>
      <a href={"https://mail.google.com/mail/?view=cm&fs=1&to=ahmii722@gmail.com&su=" + encodeURIComponent(email.subject) + "&body=" + encodeURIComponent(email.body)} target="_blank" rel="noreferrer">Open draft in Gmail</a></div>}
  </div>;
}

// What the bot sees of its own earlier turns, so "change the schedule to weekly" works.
const forApi = m => ({
  role: m.role,
  content: [m.content, ...(m.findings || []).map(f => `[${f.severity}] ${f.title}: ${f.fix}`), ...(m.files || []).map(f => `FILE ${f.name}\n${f.content}`)].join("\n\n")
});

function Panel({bot, chat, onSwitch, onSend, onGo, onClose, onHide}) {
  const [draft, setDraft] = useState("");
  const log = useRef(null), input = useRef(null);
  const {messages, busy, error} = chat;

  useEffect(() => { input.current?.focus({preventScroll: true}); }, [bot.id]);
  useEffect(() => { log.current?.scrollTo({top: log.current.scrollHeight}); }, [messages.length, busy, error, bot.id]);

  function submit(e) {
    e?.preventDefault();
    if (!draft.trim() || busy) return;
    onSend(draft);
    setDraft("");
  }
  return <section className="crew-panel" style={{"--bot": bot.color}} role="dialog" aria-label={`${bot.name}: ${bot.job}`} onKeyDown={e => e.key === "Escape" && onClose()}>
    <div className="crew-tabs">
      {CREW.map(c => <button type="button" key={c.id} aria-pressed={c.id === bot.id} style={{"--bot": c.color}} onClick={() => onSwitch(c.id)}><BotArt bot={c} size={40} still/>{c.name}</button>)}
      <button type="button" className="crew-x" onClick={onClose} aria-label="Close">×</button>
    </div>
    <div className="crew-log" ref={log} aria-live="polite">
      <div className="crew-intro"><BotArt bot={bot} size={104}/><div><h2>{bot.name}</h2><small>{bot.job}</small><p>{bot.intro}</p></div></div>
      {!messages.length && <div className="crew-examples">{bot.examples.map(x => <button type="button" key={x} onClick={() => onSend(x)}>{x}</button>)}</div>}
      {messages.map((m, i) => m.role === "user" ? <div className="crew-you" key={i}>{m.content}</div> : <Answer key={i} message={m} onGo={onGo}/>)}
      {busy && <p className="crew-busy">{bot.working}<i>…</i></p>}
      {error && <p className="crew-error" role="alert">{error}</p>}
    </div>
    <form className="crew-form" onSubmit={submit}>
      <textarea ref={input} rows={2} maxLength={6000} value={draft} placeholder={bot.placeholder} aria-label={`Message ${bot.name}`} onChange={e => setDraft(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e); }}/>
      <button disabled={busy || !draft.trim()}>Send</button>
    </form>
    <div className="crew-foot"><span>Answers come from Google Gemini. Check before you run anything, and leave out private data.</span><button type="button" onClick={onHide}>Hide bots</button></div>
  </section>;
}

const emptyChat = {messages: [], busy: false, error: ""};

export default function Crew() {
  const router = useRouter();
  const [hidden, setHidden] = useState(true); // stays hidden until the saved choice is read
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(null);
  const [recent, setRecent] = useState("build");
  const [chats, setChats] = useState({});
  const [say, setSay] = useState(null);
  const held = useRef(new Set());
  const opener = useRef(null);
  const {nodes, summon} = useRoaming(!hidden, held);

  useEffect(() => { setHidden(stored.get()); setReady(true); }, []);

  // Idle chatter is canned text, so it never uses the AI budget.
  useEffect(() => {
    if (hidden || active) { setSay(null); return; }
    let fade, clear;
    const timer = setInterval(() => {
      const bot = CREW[Math.floor(Math.random() * CREW.length)];
      setSay({id: bot.id, line: bot.lines[Math.floor(Math.random() * bot.lines.length)], on: true});
      fade = setTimeout(() => setSay(s => s && {...s, on: false}), 3800);
      clear = setTimeout(() => setSay(null), 4300); // after it has faded out
    }, 11000);
    return () => { clearInterval(timer); clearTimeout(fade); clearTimeout(clear); };
  }, [hidden, active]);

  function open(id) {
    opener.current = document.activeElement;
    held.current.clear();
    held.current.add(id);
    setRecent(id);
    setActive(id);
  }
  function close() {
    held.current.clear();
    setActive(null);
    opener.current?.focus?.({preventScroll: true});
  }
  function hide(value) {
    stored.set(value);
    setHidden(value);
    if (value) close();
  }
  function go(path) {
    router.push(path);
    if (window.innerWidth <= 700) close();
    held.current.delete("guide");
    summon("guide");
  }
  const update = (id, change) => setChats(all => {
    const chat = all[id] || emptyChat;
    return {...all, [id]: {...chat, ...change(chat)}};
  });

  async function send(id, raw) {
    const chat = chats[id] || emptyChat;
    if (chat.busy) return;
    const next = [...chat.messages, {role: "user", content: redact(raw.trim())}];
    update(id, () => ({messages: next, busy: true, error: ""}));
    try {
      const response = await fetch("/api/crew", {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify({bot: id, messages: next.slice(-6).map(forApi)})
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "I couldn't get an answer just now. Please try again.");
      const {reply, ...rest} = data;
      update(id, c => ({messages: [...c.messages, {role: "assistant", content: reply, ...rest}], busy: false}));
    } catch (err) {
      update(id, () => ({busy: false, error: err.message}));
    }
  }

  if (!ready) return null;
  const bot = CREW.find(c => c.id === active);
  return <>
    {!hidden && <div className="crew-layer">
      {CREW.map(c => <button type="button" key={c.id} className="crew-bot" ref={n => { nodes.current[c.id] = n; }} style={{"--bot": c.color, width: BOT_SIZE, height: BOT_SIZE}}
        aria-label={`${c.name}: ${c.job}`} onClick={() => open(c.id)}
        onPointerEnter={() => held.current.add(c.id)} onPointerLeave={() => { if (active !== c.id) held.current.delete(c.id); }}
        onFocus={() => held.current.add(c.id)} onBlur={() => { if (active !== c.id) held.current.delete(c.id); }}>
        <span className="crew-flip"><BotArt bot={c} size={BOT_SIZE}/></span>
        <span className={"crew-say" + (say?.id === c.id && say.on ? " on" : "")} aria-hidden="true">
          {say?.id === c.id ? say.line : <><b>{c.name}</b> {c.job}</>}
        </span>
      </button>)}
    </div>}
    {!bot && <button type="button" className="crew-pill" onClick={() => { if (hidden) hide(false); open(recent); }}><BotArt bot={CREW[0]} size={32} still/><span>Ask a bot</span></button>}
    {bot && <Panel bot={bot} chat={chats[bot.id] || emptyChat} onSwitch={open} onSend={t => send(bot.id, t)} onGo={go} onClose={close} onHide={() => hide(true)}/>}
  </>;
}

import {useId} from "react";

// Mirrors the left half of a figure.
const Both = ({children}) => <>{children}<g transform="translate(96 0) scale(-1 1)">{children}</g></>;
const Star = ({x, y, r, ...rest}) => <g {...rest}><rect x={x - r} y={y - r} width={r * 2} height={r * 2}/><rect x={x - r} y={y - r} width={r * 2} height={r * 2} transform={`rotate(45 ${x} ${y})`}/></g>;

const BODIES = {
  // Automation: an iron colossus with a furnace gear turning in its chest
  build: (c, metal) => <>
    <Both><path className="crew-leg" d="M29 70h16v20l3 5H25l3-5z" fill="#2B2320" stroke="#5A463A" strokeWidth="1.500"/></Both>
    <g>
      <Both>
        <path d="M9 48l15 1-1 19H8z" fill="#2B2320"/><path d="M4 66h21v14l-5 6H9l-5-6z" fill={metal} stroke="#1A1412" strokeWidth="1.500"/><path d="M10 74v7M15 74v7M20 74v7" stroke="#1A1412" strokeWidth="1.800"/>
      </Both>
      <path d="M19 33h58l-7 42H26z" fill={metal} stroke="#1A1412" strokeWidth="1.500"/><path d="M26 75l2-10h40l2 10z" fill="#2B2320"/>
      <Both><path d="M2 40l8-14 18-3 7 14-8 14-22 1z" fill={metal} stroke="#1A1412" strokeWidth="1.500"/><path d="M8 38l5-8 12-2" fill="none" stroke={c} strokeWidth="1.800" opacity=".8"/><circle cx="26" cy="43" r="2" fill="#1A1412"/></Both>
      <circle cx="48" cy="54" r="14" fill="#140E0B"/><circle cx="48" cy="54" r="5.500" fill="#FFE2A8"/>
      <path d="M37 11h22l6 9-3 17H34l-3-17z" fill={metal} stroke="#1A1412" strokeWidth="1.500"/><path d="M48 5l5 8-5 6-5-6z" fill={c}/><path d="M34 22h28l-2 8H36z" fill="#140E0B"/>
      <path d="M38 24.500l8 1.500v2l-7-.5zM58 24.500L50 26v2l7-.5z" fill="#FFE2A8"/>
    </g>
  </>,
  // Tashkhis: a floating steel monolith that reads faults through one great lens
  debug: (c, metal) => <g>
    <Both><path d="M4 34l13-7 3 30-9 11-9-12z" fill={metal} stroke="#0B1720" strokeWidth="1.500"/><path d="M8 40l5-3 1 17" fill="none" stroke={c} strokeWidth="1.800"/></Both>
    <path d="M48 3l23 17 5 40-28 27-28-27 5-40z" fill={metal} stroke="#0B1720" strokeWidth="1.500"/><path d="M48 3l23 17 5 40-28 27z" fill="#081018" opacity=".35"/>
    <path d="M48 3l8 14-8 5-8-5z" fill={c} opacity=".85"/>
    <path d="M27 62l21 12 21-12M31 67l17 10 17-10" fill="none" stroke="#0B1720" strokeWidth="2"/>
    <path d="M48 23l17 9v17l-17 10-17-10V32z" fill="#050C12" stroke={c} strokeWidth="1.800"/>
    <g><circle cx="48" cy="41" r="6.500" fill={c}/><path d="M48 35.500l2.600 5.500-2.600 5.500-2.600-5.500z" fill="#F0FCFF"/></g>
    <path d="M34 41h28" stroke="#F0FCFF" strokeWidth="1.200" opacity=".8"/>
    <path d="M42 87l6 8 6-8-6-3z" fill={c}/>
  </g>,
  // Himayat: an armoured warden behind a tower shield
  secure: (c, metal) => <>
    <Both><path className="crew-leg" d="M28 72h15v18l2 5H23l3-5z" fill="#15241E" stroke="#35584A" strokeWidth="1.500"/></Both>
    <g>
      <path d="M22 36h52l-4 44H26z" fill="#15241E"/>
      <Both><path d="M3 56V38l7-9 20-3 4 15-9 13z" fill={metal} stroke="#0A1410" strokeWidth="1.500"/><path d="M5 38v-9h5v4h4v-5h5v4h4v-5h6v9z" fill={metal} stroke="#0A1410" strokeWidth="1.200"/><path d="M5 56h13l2 18-6 5-9-5z" fill="#1C3129"/></Both>
      <path d="M31 28h34l3 15-20 7-20-7z" fill="#1C3129"/><path d="M48 1l2.500 9C62 13 66 20 66 31H30c0-11 4-18 15.500-21z" fill={metal} stroke="#0A1410" strokeWidth="1.500"/>
      <path d="M31 27h34v5l-5 6H36l-5-6z" fill="#060D0A"/><path d="M36 30l9 2v2l-7-.5zM60 30l-9 2v2l7-.5z" fill="#D9FFEC"/><path d="M46.500 12h3v25l-1.500 3-1.500-3z" fill={c}/>
      <path d="M20 47l28-6 28 6v18c0 15-15 25-28 30-13-5-28-15-28-30z" fill={metal} stroke={c} strokeWidth="2.200"/><path d="M48 41l28 6v18c0 15-15 25-28 30z" fill="#06120C" opacity=".35"/>
      <Star x={48} y={66} r={9} fill="#06120C" stroke={c} strokeWidth="1.600"/><circle cx="48" cy="66" r="5" fill={c}/>
      <g fill="#0A1410"><circle cx="26" cy="52" r="1.700"/><circle cx="70" cy="52" r="1.700"/><circle cx="48" cy="88" r="1.700"/></g>
    </g>
  </>,
  // Al-Ghayb: a faceless veiled guide carrying a turning compass star
  guide: (c, metal) => <g>
    <path d="M48 2c16 4 25 16 27 34l12 50-14-6-9 14-16-9-16 9-9-14-14 6 12-50C23 18 32 6 48 2z" fill={metal} stroke="#0D0818" strokeWidth="1.500"/>
    <path d="M25 80l6-34M71 80l-6-34M39 86l3-26M57 86l-3-26" stroke="#0D0818" strokeWidth="2" fill="none"/>
    <Both><path d="M48 44L20 34 8 52l18 8 22-4z" fill="#2A1D47" stroke="#0D0818" strokeWidth="1.500"/><path d="M12 51l10-13 24 8" fill="none" stroke={c} strokeWidth="1.600" opacity=".85"/></Both>
    <path d="M48 7c12 4 17 14 17 25 0 9-8 15-17 19-9-4-17-10-17-19C31 21 36 11 48 7z" fill="#06030D" stroke={c} strokeWidth="1.600"/>
    <path d="M37 29l8 3.500-1 2.500-6-2zM59 29l-8 3.500 1 2.500 6-2z" fill="#F1E6FF"/>
    <circle cx="48" cy="67" r="13" fill={c} opacity=".3"/>
  </g>
};
// The part of each figure that turns, and the height of its centre.
const TURNING = {
  build: [54, c => <circle cx="48" cy="54" r="11" fill="none" stroke={c} strokeWidth="4" strokeDasharray="5.760 2.880"/>],
  debug: [41, c => <circle cx="48" cy="41" r="11.500" fill="none" stroke={c} strokeWidth="2.200" strokeDasharray="12 6"/>],
  guide: [67, () => <path d="M48 53l3.200 10.800L62 67l-10.800 3.200L48 81l-3.200-10.800L34 67l10.800-3.200z" fill="#F1E6FF"/>]
};
const METAL = {build: ["#A9744A", "#4A3024"], debug: ["#6E93AD", "#1F3444"], secure: ["#6FA58C", "#1F4334"], guide: ["#5D4594", "#1C1233"]};
const FLOATS = ["debug", "guide"];

// Stacked layers that only move, turn or fade as a whole, so the browser never redraws the artwork to animate it.
export default function BotArt({bot, size = 48, still = false}) {
  const id = "bot" + useId().replace(/\W/g, "");
  const [light, dark] = METAL[bot.id];
  const [centre, turning] = TURNING[bot.id] || [];
  return <span className={"crew-art" + (still ? " still" : "")} style={{"--bot": bot.color, width: size, height: size}} aria-hidden="true">
    <span className="crew-aura"/>
    <svg className="crew-sigil" viewBox="0 0 96 96"><Star x={48} y={48} r={36} fill="none" stroke={bot.color} strokeWidth="1.200" opacity=".5"/></svg>
    <span className={FLOATS.includes(bot.id) ? "crew-hover" : undefined}>
      <svg viewBox="0 0 96 96">
        <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="70" y2="92"><stop stopColor={light}/><stop offset="1" stopColor={dark}/></linearGradient></defs>
        {BODIES[bot.id](bot.color, `url(#${id})`)}
      </svg>
      {turning && <svg className="crew-turn" viewBox="0 0 96 96" style={{transformOrigin: `50% ${centre / 0.96}%`}}>{turning(bot.color)}</svg>}
    </span>
  </span>;
}

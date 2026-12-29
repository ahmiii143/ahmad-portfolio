const INK = "#0A0B0F";

const BODIES = {
  // Dusty: a boxy little compactor on treads, with big binocular eyes
  build: c => <>
    <g fill="#3A3F4C"><rect x="5" y="40" width="15" height="21" rx="6"/><rect x="44" y="40" width="15" height="21" rx="6"/></g>
    <g stroke="#8A90A0" strokeWidth="9" strokeDasharray="2 3"><path className="crew-tread" d="M12.500 43v16"/><path className="crew-tread" d="M51.500 43v16"/></g>
    <g className="crew-torso">
      <rect x="14" y="28" width="36" height="27" rx="4" fill={c}/>
      <path d="M14 38h36" stroke="#A97A22" strokeWidth="2"/><path d="M20 44h14M20 49h14" stroke="#A97A22" strokeWidth="2.400" strokeLinecap="round"/><circle cx="43" cy="46.500" r="3" fill="#E2574C"/>
      <g className="crew-peek">
        <path d="M32 29v-9" stroke="#7D8392" strokeWidth="5"/>
        <g fill="#B4BAC8"><ellipse cx="21.500" cy="14" rx="11" ry="9" transform="rotate(14)"/><ellipse cx="42.500" cy="14" rx="11" ry="9" transform="rotate(-14)"/></g>
        <g className="crew-eyes"><circle cx="22.500" cy="14.500" r="6" fill={INK}/><circle cx="41.500" cy="14.500" r="6" fill={INK}/><circle cx="24.500" cy="12.500" r="1.900" fill="#fff"/><circle cx="43.500" cy="12.500" r="1.900" fill="#fff"/></g>
      </g>
    </g>
  </>,
  // Orbit: a hovering lab helper with a wide dome head and a screen for a face
  debug: c => <>
    <ellipse className="crew-glow" cx="32" cy="59.500" rx="11" ry="2.500" fill={c}/>
    <g className="crew-hover">
      <path d="M21 38h22l-5 15q-6 4-12 0z" fill="#C9D3E4"/><circle cx="32" cy="46" r="3.400" fill={c}/>
      <path d="M20 41l-8 6M44 41l8 6" stroke="#8E9AB3" strokeWidth="4" strokeLinecap="round"/>
      <path d="M46 12l5-8" stroke="#8E9AB3" strokeWidth="2.500"/><circle className="crew-glow" cx="51.500" cy="4" r="3" fill="#FFD166"/>
      <g fill={c}><rect x="3" y="18" width="8" height="14" rx="4"/><rect x="53" y="18" width="8" height="14" rx="4"/></g>
      <path d="M7 29C7 15 17 7 32 7s25 8 25 22c0 7-5 11-12 11H19C12 40 7 36 7 29z" fill="#F1F5FB"/>
      <rect x="13" y="17" width="38" height="18" rx="9" fill="#16203A"/>
      <g className="crew-eyes" fill={c}><rect x="21" y="20.500" width="6" height="8.500" rx="3"/><rect x="37" y="20.500" width="6" height="8.500" rx="3"/></g>
      <path d="M29 30.500q3 2.200 6 0" fill="none" stroke={c} strokeWidth="1.800" strokeLinecap="round"/>
    </g>
  </>,
  // Krom: an armoured steel head with a furnace behind the eyes
  secure: c => <>
    <path className="crew-glow" d="M26 54h12l-6 9z" fill={c}/>
    <g className="crew-hover">
      <path d="M8 45l12-6h24l12 6-6 10H14z" fill="#59606F"/><path d="M8 45l12-6 4 16H14zM56 45l-12-6-4 16h10z" fill="#777F90"/><circle className="crew-glow" cx="32" cy="49" r="3.500" fill={c}/>
      <path d="M11 9l8 7-3 8zM53 9l-8 7 3 8z" fill="#8D95A6"/>
      <path d="M32 3l14 8 3 15-6 13-11 5-11-5-6-13 3-15z" fill="#B3BAC8"/><path d="M32 3l14 8 3 15-6 13-11 5z" fill="#8D95A6"/>
      <path d="M32 3l4 14-4 5-4-5z" fill="#DDE2EB"/>
      <path d="M17.500 19L30 25l-3 4.500-8-2zM46.500 19L34 25l3 4.500 8-2z" fill={INK}/>
      <g className="crew-eyes" fill={c}><path d="M19.500 21.500l8.500 4-1.500 2.200-6-1.400zM44.500 21.500l-8.500 4 1.500 2.200 6-1.400z"/></g>
      <path d="M24 34.500l5 2h6l5-2-3.500 5.500h-9z" fill={INK}/><path className="crew-glow" d="M27.500 38h9" stroke={c} strokeWidth="1.500" strokeDasharray="1.500 1"/>
    </g>
  </>,
  // Tilly Tock: a twin-bell alarm clock who can't stand still
  guide: c => <>
    <g stroke={INK} strokeWidth="6" strokeLinecap="round"><path className="crew-leg" d="M25 50v9"/><path className="crew-leg crew-leg-b" d="M39 50v9"/></g>
    <g stroke="#FFE3C7" strokeWidth="3.500" strokeLinecap="round"><path className="crew-leg" d="M25 50v10"/><path className="crew-leg crew-leg-b" d="M39 50v10"/></g>
    <g className="crew-torso">
      <path d="M12 34L4 28M52 34l7 5" stroke="#FFE3C7" strokeWidth="3.500" strokeLinecap="round"/>
      <g className="crew-bells"><path d="M32 9V4" stroke="#C9CEDA" strokeWidth="3"/><path d="M12 16A9 9 0 0 1 27 7zM52 16A9 9 0 0 0 37 7z" fill="#E4B23C"/></g>
      <circle cx="32" cy="30" r="22" fill={c}/><circle cx="32" cy="30" r="17" fill="#FFF6E6"/>
      <path d="M32 15v3M47 30h-3M32 45v-3M17 30h3" stroke="#C98A55" strokeWidth="2" strokeLinecap="round"/>
      <path className="crew-hand" d="M32 30V19" stroke="#E9B98E" strokeWidth="2.500" strokeLinecap="round"/>
      <g className="crew-eyes"><ellipse cx="26" cy="28" rx="3" ry="4.200" fill={INK}/><ellipse cx="38" cy="28" rx="3" ry="4.200" fill={INK}/><circle cx="27" cy="26.500" r="1.100" fill="#fff"/><circle cx="39" cy="26.500" r="1.100" fill="#fff"/></g>
      <path d="M26 35q6 6 12 0z" fill="#B8433A"/><g fill="#FFB8A0"><circle cx="21.500" cy="34" r="2"/><circle cx="42.500" cy="34" r="2"/></g>
    </g>
  </>
};

export default function BotArt({bot, size = 48}) {
  return <svg className="crew-art" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">{BODIES[bot.id](bot.color)}</svg>;
}

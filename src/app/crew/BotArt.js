const INK = "#0A0B0F";
const eyes = (y, l = 25, r = 39, size = 3.4) => <g className="crew-eyes" fill={INK}><circle cx={l} cy={y} r={size}/><circle cx={r} cy={y} r={size}/></g>;

const BODIES = {
  // Square builder in a hard hat, carrying a hammer
  forge: c => <>
    <rect x="13" y="20" width="38" height="33" rx="7" fill={c}/>
    <path d="M12 22c0-11 8-16 20-16s20 5 20 16z" fill="#FFF0D6"/><rect x="8" y="20" width="48" height="5" rx="2.5" fill="#FFF0D6"/>
    {eyes(34)}<path d="M26 44h12" stroke={INK} strokeWidth="3" strokeLinecap="round"/>
    <g className="crew-tool"><path d="M55 50V34" stroke="#C99B6A" strokeWidth="3.5" strokeLinecap="round"/><rect x="48" y="29" width="14" height="8" rx="2" fill="#B9BECC"/></g>
  </>,
  // Round medic with a plaster and a cross
  patch: c => <>
    <circle cx="32" cy="32" r="22" fill={c}/>
    <g transform="rotate(-24 43 16)"><rect x="33" y="12" width="20" height="8" rx="4" fill="#F6DCC4"/><rect x="40" y="13.500" width="6" height="5" fill="#E0B896"/></g>
    {eyes(31, 24, 38)}<path d="M26 39q5 5 10 0" fill="none" stroke={INK} strokeWidth="2.600" strokeLinecap="round"/>
    <path d="M32 44v7M28.500 47.500h7" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
  </>,
  // Hooded inspector with one scanning eye
  vex: c => <>
    <path d="M32 4C45 13 52 28 52 53H12C12 28 19 13 32 4z" fill={c}/>
    <path d="M32 17c9 5 13 11 13 20 0 6-6 9-13 9s-13-3-13-9c0-9 4-15 13-20z" fill={INK}/>
    <g className="crew-scan"><ellipse cx="32" cy="34" rx="6" ry="4.500" fill="#fff"/><circle cx="32" cy="34" r="2.400" fill={c}/></g>
  </>,
  // Small capsule with a propeller and a scarf
  scout: c => <>
    <path d="M32 16V7" stroke="#D5EBFF" strokeWidth="3"/><rect className="crew-prop" x="19" y="4" width="26" height="4.500" rx="2.200" fill="#D5EBFF"/>
    <rect x="16" y="15" width="32" height="38" rx="16" fill={c}/>
    <rect x="20" y="22" width="24" height="15" rx="7.500" fill="#EAF6FF"/>{eyes(29.500, 27, 37, 3)}
    <path d="M17 42h30" stroke="#FF8A5C" strokeWidth="5" strokeLinecap="round"/><path className="crew-scarf" d="M18 42L6 47l3-8z" fill="#FF8A5C"/>
  </>
};

export default function BotArt({bot, size = 48}) {
  return <svg className="crew-art" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <g stroke={bot.color} strokeWidth="6" strokeLinecap="round"><path className="crew-leg" d="M25 52v9"/><path className="crew-leg crew-leg-b" d="M39 52v9"/></g>
    <g className="crew-torso">{BODIES[bot.id](bot.color)}</g>
  </svg>;
}

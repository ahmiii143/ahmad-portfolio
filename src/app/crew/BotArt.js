const INK = "#0A0B0F";

const BODIES = {
  // Rivet: a sturdy toolbox with latch eyebrows and tools poking out of the top
  build: c => <>
    <g stroke="#8C3A48" strokeWidth="7" strokeLinecap="round"><path className="crew-leg" d="M21 53v5"/><path className="crew-leg crew-leg-b" d="M43 53v5"/></g>
    <g className="crew-torso">
      <g className="crew-peek"><path d="M17 24V9" stroke="#C9CEDA" strokeWidth="4"/><path d="M12 3v5q5 5 10 0V3" fill="none" stroke="#C9CEDA" strokeWidth="4" strokeLinecap="round"/><path d="M47 24V14" stroke="#C9CEDA" strokeWidth="3"/><rect x="43.500" y="3" width="7" height="12" rx="3" fill="#5AC8B0"/></g>
      <path d="M25 24v-5q0-3 3-3h8q3 0 3 3v5" fill="none" stroke="#F4D9DC" strokeWidth="4"/>
      <rect x="6" y="22" width="52" height="33" rx="6" fill={c}/><path d="M6 43h52v6a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill="#D95A69"/>
      <g fill="#F4D9DC"><rect x="16" y="25" width="10" height="4" rx="1.500"/><rect x="38" y="25" width="10" height="4" rx="1.500"/></g>
      <g className="crew-eyes" fill={INK}><circle cx="21" cy="35" r="3.400"/><circle cx="43" cy="35" r="3.400"/></g>
      <path d="M27 48h10" stroke="#F4D9DC" strokeWidth="3.500" strokeLinecap="round"/>
    </g>
  </>,
  // Nova: a little ringed planet that floats along, trailing sparks
  debug: c => <>
    <ellipse className="crew-glow" cx="32" cy="61" rx="10" ry="2" fill={c}/>
    <g className="crew-hover">
      <path d="M8 38C2 28 24 17 44 15s18 5 12 11" fill="none" stroke="#B98A2E" strokeWidth="4" strokeLinecap="round"/>
      <path d="M32 11c-1-5 2-8 6-9-1 4 0 7-3 10z" fill="#7BF0C8"/>
      <circle cx="32" cy="31" r="20" fill={c}/><path d="M46 17a20 20 0 0 1-28 28c14 3 30-9 28-28z" fill="#7A69D8"/>
      <circle cx="22" cy="19" r="3" fill="#C9C0FF"/><circle cx="29" cy="15.500" r="1.600" fill="#C9C0FF"/>
      <g className="crew-eyes" fill="#7BF0C8"><path d="M25 23l1.600 4.400L31 29l-4.400 1.600L25 35l-1.600-4.400L19 29l4.400-1.600z"/><path d="M40 23l1.600 4.400L46 29l-4.400 1.600L40 35l-1.600-4.400L34 29l4.400-1.600z"/></g>
      <path d="M8 38c5 7 27 3 40-5 8-5 10-9 8-12" fill="none" stroke="#FFD166" strokeWidth="4" strokeLinecap="round"/>
    </g>
  </>,
  // Mallow: a plump quilted padlock with sleepy eyes and a keyhole on its tummy
  secure: c => <>
    <g stroke="#4E8F69" strokeWidth="8" strokeLinecap="round"><path className="crew-leg" d="M23 53v5"/><path className="crew-leg crew-leg-b" d="M41 53v5"/></g>
    <g className="crew-torso">
      <path className="crew-peek" d="M20 26V17a12 12 0 0 1 24 0v9" fill="none" stroke="#FFC9A8" strokeWidth="6"/>
      <rect x="7" y="22" width="50" height="33" rx="14" fill={c}/>
      <path d="M8 44q24 9 48 0-2 11-13 11H21Q10 55 8 44z" fill="#6DB98A"/>
      <path d="M13 30l-2 3M51 30l2 3M13 39l-2 3M51 39l2 3" stroke="#4E8F69" strokeWidth="1.800" strokeLinecap="round"/>
      <g className="crew-eyes" fill="none" stroke={INK} strokeWidth="2.600" strokeLinecap="round"><path d="M18 32q3.500 4 7 0M39 32q3.500 4 7 0"/></g>
      <g fill="#FFC9A8"><circle cx="16" cy="39" r="2.400"/><circle cx="48" cy="39" r="2.400"/></g>
      <path d="M32 38a4 4 0 0 1 2.200 7.300L35.500 51h-7l1.300-5.700A4 4 0 0 1 32 38z" fill={INK}/>
    </g>
  </>,
  // Tilly Tock: a twin-bell alarm clock who can't stand still
  guide: c => <>
    <g stroke={INK} strokeWidth="6" strokeLinecap="round"><path className="crew-leg" d="M25 50v9"/><path className="crew-leg crew-leg-b" d="M39 50v9"/></g>
    <g stroke="#D6EEFF" strokeWidth="3.500" strokeLinecap="round"><path className="crew-leg" d="M25 50v10"/><path className="crew-leg crew-leg-b" d="M39 50v10"/></g>
    <g className="crew-torso">
      <path d="M12 34L4 28M52 34l7 5" stroke="#D6EEFF" strokeWidth="3.500" strokeLinecap="round"/>
      <g className="crew-bells"><path d="M32 9V4" stroke="#C9CEDA" strokeWidth="3"/><path d="M12 16A9 9 0 0 1 27 7zM52 16A9 9 0 0 0 37 7z" fill="#E4B23C"/></g>
      <circle cx="32" cy="30" r="22" fill={c}/><circle cx="32" cy="30" r="17" fill="#F4FBFF"/>
      <path d="M32 15v3M47 30h-3M32 45v-3M17 30h3" stroke="#5B8FB5" strokeWidth="2" strokeLinecap="round"/>
      <path className="crew-hand" d="M32 30V19" stroke="#9CC9E6" strokeWidth="2.500" strokeLinecap="round"/>
      <g className="crew-eyes"><ellipse cx="26" cy="28" rx="3" ry="4.200" fill={INK}/><ellipse cx="38" cy="28" rx="3" ry="4.200" fill={INK}/><circle cx="27" cy="26.500" r="1.100" fill="#fff"/><circle cx="39" cy="26.500" r="1.100" fill="#fff"/></g>
      <path d="M26 35q6 6 12 0z" fill="#B8433A"/><g fill="#FFB8A0"><circle cx="21.500" cy="34" r="2"/><circle cx="42.500" cy="34" r="2"/></g>
    </g>
  </>
};

export default function BotArt({bot, size = 48}) {
  return <svg className="crew-art" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">{BODIES[bot.id](bot.color)}</svg>;
}

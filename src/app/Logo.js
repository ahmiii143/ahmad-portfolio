export default function Logo({ size = 46 }) {
  return (
    <svg className="logo" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Ahmad">
      <rect x="1" y="1" width="62" height="62" rx="16" fill="#0A0B0F" stroke="rgba(255,255,255,.14)" strokeWidth="2" />
      <path d="M17 47L32 17l15 30M23 36h18" fill="none" stroke="#8B93FF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

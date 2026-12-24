export function preview(md = "", n = 210) {
  const t = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#{1,6}\s+.*$/gm, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/^\s*(?:[-*]|\d+\.)\s+/gm, "")
    .replace(/[*>~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t;
}
export const readTime = (md = "") => Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 200));
export function cover(seed = "") {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = h % 360, b = (a + 55 + (h % 40)) % 360;
  const x1 = 15 + (h % 60), y1 = 10 + ((h >> 3) % 40), x2 = 40 + ((h >> 5) % 55), y2 = 20 + ((h >> 7) % 50);
  return `radial-gradient(60% 70% at ${x1}% ${y1}%, hsla(${a},85%,60%,.55), transparent 70%), radial-gradient(55% 65% at ${x2}% ${y2}%, hsla(${b},80%,55%,.45), transparent 72%), radial-gradient(1px 1px at 12% 22%, #fff, transparent), radial-gradient(1.5px 1.5px at 38% 12%, #fff, transparent), radial-gradient(1px 1px at 63% 30%, #fff, transparent), radial-gradient(1.5px 1.5px at 82% 16%, #fff, transparent), radial-gradient(1px 1px at 90% 42%, #fff, transparent), radial-gradient(1px 1px at 26% 40%, #fff, transparent), linear-gradient(160deg,#080a1a,#14103a)`;
}

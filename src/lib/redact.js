// Strips likely credentials. Runs in the browser before sending, and again on the server.
const MASK = "[REDACTED_SECRET]";
const PATTERNS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY-----|$)/g,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g,
  /\bAIza[\w-]{30,}/g,
  /\b(?:gh[pousr]_|github_pat_|glpat-|sk-|sk_live_|rk_live_|xox[abprs]-)[\w-]{16,}/g,
  /\beyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]*/g
];
export function redact(text = "") {
  let out = String(text);
  for (const pattern of PATTERNS) out = out.replace(pattern, MASK);
  return out
    .replace(/(\b[a-z][a-z0-9+.-]*:\/\/[^\s:/@]*:)(?![${<[])[^\s@/]+(?=@)/gi, "$1" + MASK)
    .replace(/(\bBearer\s+)(?![${<[])[\w.~+/=-]{12,}/gi, "$1" + MASK)
    .replace(/^(\s*(?:ENV|ARG)\s+\w*(?:password|passwd|secret|token|api_?key|access_?key)\w*[ \t]+)(?![${<[])\S{6,}/gim, "$1" + MASK)
    // Leaves placeholders such as ${VAR}, {{ var }} and <value> alone.
    .replace(/((?:password|passwd|secret|token|api[_-]?key|access[_-]?key)["']?\s*[:=]\s*["']?)(?![${<[])[^\s"',;]{6,}/gi, "$1" + MASK);
}

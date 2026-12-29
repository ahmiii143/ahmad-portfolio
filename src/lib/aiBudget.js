// One request budget shared by every route that uses GEMINI_API_KEY.
// Counters live in memory, so they are per server instance and reset on restart.
// The hard ceiling must be a quota set on the key in Google Cloud.
const PER_MINUTE = 6;
const PER_VISITOR_DAY = 40;
const DEFAULT_DAILY = 200;
const state = globalThis.__aiBudget ||= {day: "", total: 0, visitors: new Map()};

function dailyLimit() {
  const raw = process.env.AI_DAILY_LIMIT;
  if (raw === undefined || raw.trim() === "") return DEFAULT_DAILY;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 ? n : 0; // unreadable limit: block
}

// Counts an extra Gemini call made for a request that was already allowed.
export function spendRetry() {
  if (state.total >= dailyLimit()) return false;
  state.total++;
  return true;
}

// Returns an error message when the request must be blocked, otherwise null.
// Requests are counted before the call, so failures use budget too.
export function spendRequest(request) {
  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  if (state.day !== day) Object.assign(state, {day, total: 0, visitors: new Map()});
  if (state.total >= dailyLimit()) return "The bots have used up today's AI budget. Please come back tomorrow.";

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const visitor = state.visitors.get(ip) || {count: 0, recent: []};
  visitor.recent = visitor.recent.filter(t => now - t < 60000);
  if (visitor.count >= PER_VISITOR_DAY) return "You've reached today's message limit. Please come back tomorrow.";
  if (visitor.recent.length >= PER_MINUTE) return "That's a lot of messages at once. Give it a minute and try again.";

  visitor.count++;
  visitor.recent.push(now);
  state.visitors.set(ip, visitor);
  state.total++;
  return null;
}

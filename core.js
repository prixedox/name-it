// Pure learning logic, no DOM. Tested in test.mjs.
export const DAY = 86400000;
// Growing gaps keep the daily workload small; research finds them no better than equal gaps for memory.
export const INTERVALS = [0, 1, 3, 7, 16, 35, 90];
const NEW_PER_SESSION = 5;
const DUE_PER_SESSION = 12;

export const startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
const addDays = (ms, n) => { const d = new Date(startOfDay(ms)); d.setDate(d.getDate() + n); return d.getTime(); };

/** Next card state. An engineer who recalls a brand-new word unaided skips the early repetitions. */
export function grade(card, ok, track, now) {
  const box = !ok ? 1 : !card ? (track === "engineer" ? 3 : 1) : Math.min(card.box + 1, INTERVALS.length - 1);
  return { box, due: addDays(now, INTERVALS[box]) };
}

/** Exercise steps. Beginners see a worked example first; engineers must produce the answer first. */
export function stepsFor(card, track) {
  if (!card) return track === "engineer" ? ["type", "write", "reveal"] : ["choose", "reveal"];
  if (card.box === 1) return [track === "engineer" ? "type" : "choose", "reveal"];
  return card.box % 2 === 0 ? ["type", "write", "reveal"] : ["type", "reveal"];
}

export function isDue(card, now) { return !!card && card.due <= now; }

export function buildSession(terms, state, now) {
  const inAreas = terms.filter((t) => state.areas.includes(t.area));
  const due = terms.filter((t) => isDue(state.cards[t.id], now))
    .sort((a, b) => state.cards[a.id].due - state.cards[b.id].due).slice(0, DUE_PER_SESSION);
  // Take one word from each chosen area in turn, easiest first (engineers start at level 2).
  const rank = (t) => (state.track === "engineer" ? [0, 3, 1, 2][t.level] : t.level);
  const queues = state.areas.map((a) => inAreas.filter((t) => t.area === a && !state.cards[t.id]).sort((x, y) => rank(x) - rank(y)));
  const learned = state.areas.map((a) => inAreas.filter((t) => t.area === a && state.cards[t.id]).length);
  const fresh = [];
  while (fresh.length < NEW_PER_SESSION && queues.some((q) => q.length)) {
    let best = -1;
    queues.forEach((q, i) => { if (q.length && (best < 0 || learned[i] < learned[best])) best = i; });
    fresh.push(queues[best].shift());
    learned[best]++;
  }
  // Mix new words between reviews.
  const out = [];
  const gap = Math.max(1, Math.ceil(due.length / Math.max(1, fresh.length)));
  while (due.length || fresh.length) { out.push(...due.splice(0, gap)); if (fresh.length) out.push(fresh.shift()); }
  return out.map((t) => t.id);
}

export const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\([^)]*\)/g, "").replace(/[^a-z0-9+]/g, "");

function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1]));
    prev = row;
  }
  return prev[b.length];
}

/** Accept the term or an alias, plural s, and small typos in longer words. */
export function matches(input, term) {
  const a = norm(input);
  if (!a) return false;
  return [term.term, ...term.aka].map(norm).some((b) =>
    a === b || a === b + "s" || a + "s" === b || (b.length >= 6 && distance(a, b) <= (b.length >= 11 ? 2 : 1)));
}

export function mentions(text, term) {
  const hay = norm(text);
  return [term.term, ...term.aka].some((w) => {
    const n = norm(w);
    if (n.length <= 4) return new RegExp(`(^|[^a-z0-9])${w.toLowerCase().replace(/[^a-z0-9 ]/g, "\\$&")}s?($|[^a-z0-9])`).test(text.toLowerCase());
    return hay.includes(n) || (n.endsWith("ing") && hay.includes(n.slice(0, -3)));
  });
}

/** Only what plain code can judge reliably. The rest is left to the learner as questions. */
export function checkPrompt(text, term) {
  return [
    { ok: mentions(text, term), label: `uses "${term.term.replace(/ \(.*\)/, "")}"` },
    { ok: text.trim().split(/\s+/).length >= 8, label: "has enough detail (8 words or more)" },
  ];
}

const STOP = new Set("a an the and or but of to in on at for with is are was be it its i my me you your they them that this so not do does when what how want wants like have has just very too more make makes should would can cannot from by as if then".split(" "));
const words = (s) => s.toLowerCase().replace(/[^a-z0-9+ ]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
const stem = (w) => w.replace(/(ing|ies|ed|es|s|e|y)$/, "");

/** Find the proper word from a plain-language description. */
export function search(query, terms) {
  const q = [...new Set(words(query).map(stem))].filter((w) => w.length > 1);
  if (!q.length) return [];
  const docs = terms.map((t) => ({ t, name: words([t.term, ...t.aka].join(" ")).map(stem), body: words(`${t.plain} ${t.def} ${t.vague}`).map(stem) }));
  const hit = (list, w) => list.some((x) => x === w || (w.length > 3 && x.startsWith(w)));
  const weight = new Map(q.map((w) => [w, Math.log(1 + terms.length / (1 + docs.filter((d) => hit(d.body, w) || hit(d.name, w)).length))]));
  return docs.map((d) => ({ t: d.t, s: q.reduce((s, w) => s + weight.get(w) * (hit(d.name, w) ? 2.5 : hit(d.body, w) ? 1 : 0), 0) }))
    .filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, 8).map((r) => r.t);
}

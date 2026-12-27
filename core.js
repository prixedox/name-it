// Pure learning logic, no DOM. Tested in test.mjs.
export const DAY = 86400000;
// Growing gaps keep the daily workload small; research finds them no better than equal gaps for memory.
export const INTERVALS = [0, 1, 3, 7, 16, 35, 90];
/** Daily time in minutes that the learner can choose. */
export const MINUTES = [5, 10, 20];
/** Most new words a day, for a daily time. More would come back as repeats that do not fit. */
export const newPerDay = (minutes) => Math.round(minutes / 2);

export const startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
const addDays = (ms, n) => { const d = new Date(startOfDay(ms)); d.setDate(d.getDate() + n); return d.getTime(); };

/** How many times the word was reviewed. Progress saved before this was counted falls back to the level. */
const asked = (card) => card?.n ?? card?.box ?? 0;

/** Next card state. A hint keeps the word at its level, a miss drops it two levels and brings it back tomorrow. */
export function grade(card, ok, track, now, hinted = false) {
  const last = INTERVALS.length - 1, n = asked(card) + 1;
  // The first guess at an unknown word is no mistake.
  const miss = (card?.miss ?? 0) + (card && !ok ? 1 : 0);
  if (!ok) return { n, miss, box: Math.max(1, (card?.box ?? 0) - 2), due: addDays(now, 1) };
  const box = hinted ? card?.box ?? 1 : !card ? (track === "engineer" ? 3 : 1) : Math.min(card.box + 1, last);
  return { n, miss, box, due: addDays(now, INTERVALS[box]) };
}

/** Exercise steps. Beginners guess and see a worked example first; engineers must produce the answer first. */
export function stepsFor(card, track) {
  if (!card) return track === "engineer" ? ["type", "write", "reveal"] : ["choose", "reveal"];
  return card.box % 2 === 0 ? ["type", "write", "reveal"] : ["type", "reveal"];
}

const wordCount = (...texts) => texts.join(" ").split(/\s+/).length;
/** Estimated seconds for one word: reading at 180 words a minute, 12 s to recall and type, 6 s to choose, 60 s to write a prompt, 3 s for each screen. One review in five is missed and comes back in the same session, as every new word does for beginners. */
export function secondsFor(term, card, track) {
  const read = (...texts) => wordCount(...texts) / 3, brief = read(term.def, term.eg, term.eg2 ?? "", term.why);
  const type = read(term.plain) + 15, reveal = 3 + brief + (card ? 0 : read(term.vague ?? "", term.precise, term.trap ?? ""));
  const step = { type, reveal, choose: read(term.plain) + 9, write: 63 };
  return Math.round(stepsFor(card, track).reduce((s, k) => s + step[k], 0) + (!card && track !== "engineer" ? 1 : 0.2) * (type + 3 + brief));
}

const BLANK = "_____";
const escapeRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Different questions for one word, so that the learner recalls the idea and not one memorised sentence. */
export function cues(term) {
  const names = [term.term.replace(/ \([^)]*\)/, ""), term.term, ...term.aka].sort((a, b) => b.length - a.length);
  const gap = names.reduce((s, n) => s.replace(new RegExp(`(?<![a-z0-9])${escapeRe(n).replace(/[ -]/g, "[ -]")}(?:e?s)?(?: \\([a-z]+\\))?(?![a-z0-9])`, "gi"), BLANK), term.precise);
  const all = [{ kind: "situation", text: term.plain }];
  if (term.quiz) all.push({ kind: "demo", text: "" });
  if (term.shows) all.push({ kind: "diagram", text: "" });
  if (term.photo?.ask) all.push({ kind: "photo", text: term.photo.ask });
  if (term.eg2) all.push({ kind: "example", text: term.eg2 });
  if (gap.includes(BLANK) && !mentions(gap, term)) all.push({ kind: "gap", text: gap });
  all.push({ kind: "example", text: term.eg });
  if (!mentions(term.def, term)) all.push({ kind: "meaning", text: term.def });
  return all;
}
/** New word: situation, then its meaning later in the session. The review count, not the level, picks the question, so two reviews in a row never ask the same one. */
export function cueFor(term, card, again) {
  const all = cues(term);
  return all[(asked(card) + (again ? all.length - 1 : 0)) % all.length];
}

export const hint = (term) => term.term.replace(/ \([^)]*\)/, "").split(" ").map((w) => w[0] + "·".repeat(w.length - 1)).join(" ");

const SMALL = new Set("a an the and or of to in on at for with as by is it one you not no".split(" "));
/** First hint: the learner's own note, or the picture from "Remember it", with every word of the name taken out, also when it is split as in "fall back". Empty if too little is left to help. */
export function picture(term, note = "") {
  const parts = [...new Set([term.term, ...term.aka].join(" ").toLowerCase().split(/[^a-z0-9+.]+/))].filter((w) => w && !SMALL.has(w)).sort((a, b) => b.length - a.length);
  const pattern = (w) => { const root = w.replace(/(ization|isation|ation|ing|ies|ed|es|s|e|y)$/, ""); return root.length >= 4 || (root.length === 3 && w.length >= 6) ? `(?:[a-z]+-)?${root.length >= 5 ? [...root].map(escapeRe).join("[ -]?") : escapeRe(root)}[a-z]*` : `${escapeRe(w)}(?:s|es|ing|ed)?(?![a-z0-9])`; };
  const hide = (text) => parts.reduce((s, w) => s.replace(new RegExp(`(?<![a-z0-9])${pattern(w)}`, "gi"), BLANK), text);
  const helps = (text, least) => { const words = text.split(/\s+/).filter((w) => /[a-z]/i.test(w)).length; return words >= least && words >= 2 * (text.split(BLANK).length - 1); };
  return [[note, 1], [term.why, 4]].map(([text, least]) => [hide(text), least]).find(([text, least]) => helps(text, least))?.[0] ?? "";
}

/** Words missed at least twice and not known yet, worst first. */
export const hardWords = (cards) => Object.keys(cards).filter((id) => cards[id].miss >= 2 && cards[id].box < 4).sort((a, b) => cards[b].miss - cards[a].miss);

/** Adds one answer to the log: d = day, id = word, ok, from = level before (0 for a new word), to = level after. A corrected answer replaces the one of the same day. Older than a week is dropped. */
export function logAnswer(log, id, ok, before, after, now) {
  const d = startOfDay(now);
  return [...log.filter((e) => e.d >= addDays(now, -6) && !(e.d === d && e.id === id)), { d, id, ok, from: before?.box ?? 0, to: after.box }];
}
/** The last seven days. The latest answer decides if a word is slipping. */
export function lookBack(log, now) {
  const week = log.filter((e) => e.d >= addDays(now, -6) && e.d <= now).sort((a, b) => a.d - b.d), back = week.filter((e) => e.from), last = new Map(back.map((e) => [e.id, e]));
  const reached = new Set(back.filter((e) => e.from < 4 && e.to >= 4).map((e) => e.id));
  return { days: new Set(week.map((e) => e.d)).size, started: week.length - back.length, asked: back.length, right: back.filter((e) => e.ok).length,
    known: [...last.values()].filter((e) => e.to >= 4 && reached.has(e.id)).map((e) => e.id), slipping: [...last.values()].filter((e) => !e.ok).map((e) => e.id) };
}

export function isDue(card, now) { return !!card && card.due <= now; }

export const newToday = (state, now) => (state.day?.start === startOfDay(now) ? state.day.count : 0);

/** Counts one answered word towards today's new words and today's time. */
export function countToday(state, term, card, now) {
  const today = state.day?.start === startOfDay(now) ? state.day : { count: 0, spent: 0 };
  return { start: startOfDay(now), count: today.count + (card ? 0 : 1), spent: (today.spent ?? 0) + secondsFor(term, card, state.track) };
}

/** Fills the daily time: words the learner picked, then repeats, then new words if every repeat fits. `extra` asks for one more round after today's time is used up. */
export function buildSession(terms, state, now, extra = false) {
  const minutes = state.minutes ?? 10, most = newPerDay(minutes), share = extra ? most : Math.max(0, most - newToday(state, now));
  let left = minutes * 60 - (extra || state.day?.start !== startOfDay(now) ? 0 : state.day.spent ?? 0);
  const fits = (t) => { const s = secondsFor(t, state.cards[t.id], state.track); if (s > left) return false; left -= s; return true; };
  const inAreas = terms.filter((t) => state.areas.includes(t.area));
  // Take one word from each chosen area in turn, the most useful first, then by level. Engineers start at level 2 and get basic words last.
  const rank = (t) => (state.track === "engineer" ? [0, 300, 100, 200][t.level] + (t.first < 0 ? 99 : t.first) : t.first < 0 ? t.level * 100 : t.first);
  const queues = state.areas.map((a) => inAreas.filter((t) => t.area === a && !state.cards[t.id]).sort((x, y) => rank(x) - rank(y)));
  const learned = state.areas.map((a) => inAreas.filter((t) => t.area === a && state.cards[t.id]).length);
  // Words the learner picked come first, whatever their area.
  const fresh = (state.picked ?? []).map((id) => terms.find((t) => t.id === id)).filter((t) => t && !state.cards[t.id]).slice(0, share).filter(fits);
  const waiting = terms.filter((t) => isDue(state.cards[t.id], now)).sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
  const stop = waiting.findIndex((t) => !fits(t)), due = stop < 0 ? waiting : waiting.slice(0, stop);
  queues.forEach((q, i) => { queues[i] = q.filter((t) => !fresh.includes(t)); });
  while (stop < 0 && fresh.length < share && queues.some((q) => q.length)) {
    let best = -1;
    queues.forEach((q, i) => { if (q.length && (best < 0 || learned[i] < learned[best])) best = i; });
    if (!fits(queues[best][0])) break;
    fresh.push(queues[best].shift());
    learned[best]++;
  }
  // Mix new words between reviews.
  const out = [];
  const gap = Math.max(1, Math.ceil(due.length / Math.max(1, fresh.length)));
  while (due.length || fresh.length) { out.push(...due.splice(0, gap)); if (fresh.length) out.push(fresh.shift()); }
  return out.map((t) => t.id);
}

/** Words for a speed round: never seen, not waiting for practice, from each chosen area in turn, the most used first. */
export function unsorted(terms, state) {
  const waiting = new Set(state.picked), queues = state.areas.map((a) => terms.filter((t) => t.area === a && !state.cards[t.id] && !waiting.has(t.id)).sort((x, y) => y.use - x.use || x.level - y.level));
  const out = [];
  for (let i = 0; queues.some((q) => i < q.length); i++) for (const q of queues) if (q[i]) out.push(q[i]);
  return out;
}
/** Card for a word the learner already knew. Picking from four proves little, so it comes back once to be typed, in two weeks to two months, on the day with the fewest repeats. */
export function knewIt(cards, now) {
  const load = new Map(); for (const c of Object.values(cards)) { const d = startOfDay(c.due); load.set(d, (load.get(d) ?? 0) + 1); }
  const days = Array.from({ length: 47 }, (_, i) => addDays(now, 14 + i));
  return { n: 1, box: 3, due: days.reduce((best, d) => ((load.get(d) ?? 0) < (load.get(best) ?? 0) ? d : best)) };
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

/** Accept the term, an alias or another right answer, with or without an article, plural s, and small typos in longer words. */
export function matches(input, term) {
  const a = norm(input.trim().replace(/^(?:an?|the)\s+/i, ""));
  if (!a) return false;
  return [term.term, ...term.aka, ...term.also].map(norm).some((b) =>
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

/** Whole-word pattern for the term and its other names, longest first. */
const nameRe = (term) => new RegExp(`(?<![a-z0-9])(?:${[term.term.replace(/ \([^)]*\)/, ""), ...term.aka].sort((a, b) => b.length - a.length).map((n) => escapeRe(n).replace(/[ -]/g, "[ -]")).join("|")})s?(?![a-z0-9])`, "i");

const MIN_FIT = 8;
/** Look through a real prompt: vague words, dictionary words already used, and words that may fit. */
export function review(text, terms, vagueRows) {
  const vague = vagueRows.flatMap(([pattern, question, ids]) => {
    const found = [...new Set([...text.matchAll(new RegExp(`(?<![a-z0-9])(?:${pattern})(?![a-z0-9])`, "gi"))].map((m) => m[0].toLowerCase()))];
    return found.length ? [{ found, question, ids }] : [];
  });
  const used = terms.filter((t) => nameRe(t).test(text)).map((t) => t.id), taken = new Set([...used, ...vague.flatMap((v) => v.ids)]);
  const fit = new Map(), docs = terms.map(entry), rarity = new Map();
  const has = (d, w) => d.body.includes(w) || d.name.includes(w);
  for (const sentence of text.split(/[.!?;\n]+/)) {
    const q = [...new Set(words(sentence).map(stem))].filter((w) => w.length > 2);
    for (const w of q) if (!rarity.has(w)) rarity.set(w, Math.log(terms.length / (1 + docs.filter((d) => has(d, w)).length)));
    for (const d of docs) {
      const hits = q.filter((w) => has(d, w)), score = hits.reduce((s, w) => s + rarity.get(w), 0);
      // One shared word, or two common ones such as "write" and "app", are a coincidence.
      if (hits.length >= 2 && score >= MIN_FIT && !taken.has(d.t.id)) fit.set(d.t.id, Math.max(fit.get(d.t.id) ?? 0, score));
    }
  }
  return { vague, used, fit: [...fit].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => id) };
}

/** Find the proper word from a plain-language description. */
const index = new WeakMap();
const entry = (t) => {
  if (!index.has(t)) index.set(t, { t, names: [t.term, ...t.aka].map(norm), name: words([t.term, ...t.aka].join(" ")).map(stem), body: words(`${t.plain} ${t.def} ${t.vague} ${t.rel.join(" ")}`).map(stem), rel: t.rel.map(norm) });
  return index.get(t);
};
export function search(query, terms, limit = 40) {
  const q = [...new Set(words(query).map(stem))].filter((w) => w.length > 1);
  const typed = norm(query), docs = terms.map(entry);
  if (!typed) return [];
  // A typed name wins over a description: exact, then beginning of a name.
  const named = (d) => (d.names[0] === typed ? 2000 : d.names.includes(typed) ? 1000 : d.rel.includes(typed) ? 700 : d.names.some((n) => n.startsWith(typed)) ? 500 : 0);
  const hit = (list, w) => list.some((x) => x === w || (w.length > 3 && x.startsWith(w)));
  const weight = new Map(q.map((w) => [w, Math.log(1 + terms.length / (1 + docs.filter((d) => hit(d.body, w) || hit(d.name, w)).length))]));
  return docs.map((d) => ({ t: d.t, s: q.reduce((s, w) => s + weight.get(w) * (hit(d.name, w) ? 1.3 : hit(d.body, w) ? 1 : 0), named(d)) }))
    .filter((r) => r.s > 0).sort((a, b) => b.s - a.s).slice(0, limit).map((r) => r.t);
}

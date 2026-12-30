// Pure learning logic, no DOM. Tested in test.mjs.
import { FORMS, SAME } from "./data/synonyms.js";
import { AREAS, slug } from "./data/areas.js";
import { OBJECTS, TASKS } from "./data/tasks.js";
export { MINUTES } from "./data/areas.js";
export const DAY = 86400000;
// Growing gaps keep the daily workload small; research finds them no better than equal gaps for memory.
export const INTERVALS = [0, 1, 3, 7, 16, 35, 90];
/** Most new words a day, for a daily time. More would come back as repeats that do not fit. */
export const newPerDay = (minutes) => Math.round(minutes / 2);

export const startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
/** Two midnights of one calendar day may differ by some hours after a journey to another time zone. */
export const sameDay = (a, b) => Math.abs(a - b) < 12 * 3600e3;
export const addDays = (ms, n) => { const d = new Date(startOfDay(ms)); d.setDate(d.getDate() + n); return d.getTime(); };

/** How many times the word was reviewed. Progress saved before this was counted falls back to the level. */
const asked = (card) => card?.n ?? card?.box ?? 0;

/** Next card state. A hint keeps the word at its level, a miss drops it two levels and brings it back tomorrow. */
export function grade(card, ok, track, now, hinted = false) {
  const last = INTERVALS.length - 1, n = asked(card) + 1;
  // The first guess at an unknown word is no mistake.
  const miss = (card?.miss ?? 0) + (card && !ok ? 1 : 0);
  if (!ok) return { n, miss, ...(card?.w && { w: card.w }), box: Math.max(1, (card?.box ?? 0) - 2), due: addDays(now, 1) };
  // A word recalled long after its day has proved the longer gap. A word that needed a hint has not proved a long one.
  const gap = card && INTERVALS[card.box] + Math.max(0, Math.round((startOfDay(now) - card.due) / DAY));
  const box = hinted ? Math.min(card?.box ?? 1, 3) : !card ? (track === "engineer" ? 3 : 1) : Math.min(last, Math.max(card.box + 1, INTERVALS.findLastIndex((d) => d <= gap) + 1));
  return { n, miss, ...(card?.w && { w: card.w }), box, due: addDays(now, INTERVALS[box]) };
}

/** The AI judged the learner's prompt as wrong or half right: the word comes back in three days at the latest, from level 2 with the writing task. */
export const rewrite = (card, now) => ({ ...card, box: Math.min(card.box, 2), due: Math.max(startOfDay(now), Math.min(card.due, addDays(now, 3))) });

/** Most prompts to write in one practice. Writing takes a minute, so without a limit a short practice has no time left for new words. */
export const writesFor = (minutes) => Math.max(1, Math.floor(minutes / 5));
/** Exercise steps. `quick` leaves out the writing. Beginners guess and see a worked example first; engineers must produce the answer first. */
export function stepsFor(card, track, quick = false) {
  if (!card && track !== "engineer") return ["choose", "reveal"];
  if (quick) return ["type", "reveal"];
  if (!card) return ["type", "write", "reveal"];
  return card.box % 2 === 0 ? ["type", "write", "reveal"] : ["type", "reveal"];
}

const wordCount = (...texts) => texts.join(" ").split(/\s+/).length;
const WRITE = 63;
/** A practice from ten minutes up has at least one prompt to write. If no word asks for one, the best known of its words gets it. */
export function writingTask(ids, state) {
  const seen = ids.filter((id) => state.cards[id]);
  return state.quick || (state.minutes ?? 10) < 10 || seen.length < 3 || seen.some((id) => stepsFor(state.cards[id], state.track).includes("write")) ? null : seen.sort((a, b) => state.cards[b].box - state.cards[a].box)[0];
}
/** Estimated seconds for one word: reading at 180 words a minute, 12 s to recall and type, 6 s to choose, 60 s to write a prompt, 3 s for each screen. One review in five is missed and comes back in the same session, as every new word does for beginners. */
export function secondsFor(term, card, track, quick = false) {
  const read = (...texts) => wordCount(...texts) / 3, brief = read(term.def, term.eg, term.eg2 ?? "", term.why);
  const type = read(term.plain) + 15, reveal = 3 + brief + (card ? 0 : read(term.vague ?? "", term.precise, term.trap ?? ""));
  const step = { type, reveal, choose: read(term.plain) + 9, write: WRITE };
  return Math.round(stepsFor(card, track, quick).reduce((s, k) => s + step[k], 0) + (!card && track !== "engineer" ? 1 : 0.2) * (type + 3 + brief));
}

const BLANK = "_____";
/** "OEE (overall equipment effectiveness)": in a word of the learner the brackets hold the full name. In the dictionary they only say the field. */
const full = (t) => (t.own ? [t.term.replace(/ \([^)]*\)/, ""), ...[...t.term.matchAll(/\(([^)]{4,})\)/g)].map((m) => m[1])] : []);
export const escapeRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Different questions for one word, so that the learner recalls the idea and not one memorised sentence. */
export function cues(term) {
  const names = [term.term.replace(/ \([^)]*\)/, ""), term.term, ...full(term), ...term.aka].sort((a, b) => b.length - a.length);
  const gap = names.reduce((s, n) => s.replace(new RegExp(`(?<![a-z0-9])${escapeRe(n).replace(/[ -]/g, "[ -]")}(?:e?s)?(?: \\([a-z]+\\))?(?![a-z0-9])`, "gi"), BLANK), term.precise), hide = (text) => (term.own ? names.reduce((s, n) => s.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escapeRe(n)}(?![\\p{L}\\p{N}])`, "giu"), BLANK), text) : text);
  const all = [{ kind: "situation", text: hide(term.plain) }];
  if (term.quiz) all.push({ kind: "demo", text: "" });
  if (term.shows) all.push({ kind: "diagram", text: "" });
  if (term.photo?.ask) all.push({ kind: "photo", text: term.photo.ask });
  if (term.eg2) all.push({ kind: "example", text: term.eg2 });
  if (gap.includes(BLANK) && !mentions(gap, term)) all.push({ kind: "gap", text: gap });
  // Two examples in a row feel like the same question, so the second one moves forward if nothing stands between them.
  else if (term.eg2 && all.length > 2) all.splice(1, 0, all.pop());
  if (term.eg) all.push({ kind: "example", text: term.eg });
  if (term.def !== term.plain && !mentions(term.def, term)) all.push({ kind: "meaning", text: term.def });
  return all;
}
/** New word: situation, then its meaning later in the session. The review count, not the level, picks the question, so two reviews in a row never ask the same one. */
export function cueFor(term, card, again) {
  const all = cues(term);
  return all[(asked(card) + (again ? all.length - 1 : 0)) % all.length];
}

export const hint = (term) => term.term.replace(/ \([^)]*\)/, "").trim().split(/\s+/).map((w) => { const [first, ...rest] = w; return first + "·".repeat(rest.length); }).join(" ");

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
export const hardWords = (cards) => Object.keys(cards).filter((id) => cards[id].miss >= 2 && cards[id].box < 3).sort((a, b) => cards[b].miss - cards[a].miss);

/** Adds one answer to the log: d = day, id = word, ok, from = level before (0 for a new word), to = level after. A corrected answer replaces the one of the same day. Older than a week is dropped. */
export function logAnswer(log, id, ok, before, after, now) {
  const d = startOfDay(now);
  return [...log.filter((e) => e.d >= addDays(now, -6) && !(e.d === d && e.id === id)), { d, id, ok, from: before?.box === 3 && before.n === 1 ? 4 : before?.box ?? 0, to: after.box }];
}
/** The last seven days. The latest answer decides if a word is slipping. */
export function lookBack(log, now) {
  const week = log.filter((e) => e.d >= addDays(now, -6) && e.d <= now).sort((a, b) => a.d - b.d), back = week.filter((e) => e.from), last = new Map(back.map((e) => [e.id, e]));
  const reached = new Set(back.filter((e) => e.from < 4 && e.to >= 4).map((e) => e.id));
  return { days: week.map((e) => e.d).filter((d, i, all) => all.findIndex((x) => sameDay(x, d)) === i).length, started: week.length - back.length, asked: back.length, right: back.filter((e) => e.ok).length,
    known: [...last.values()].filter((e) => e.to >= 4 && reached.has(e.id)).map((e) => e.id), slipping: [...last.values()].filter((e) => !e.ok).map((e) => e.id) };
}

/** Not for beginners, yet every developer uses these at work, so they come after the others, like the basic words. */
export const EVERYDAY = new Set("data/database-index data/transaction data/aggregation data/view backend/background-job backend/async-await backend/orm backend/middleware backend/microservice backend/webhook frontend/asynchronous-code frontend/typescript-type cloud/docker-image cloud/serverless-function cloud/load-balancer cloud/object-storage cloud/region quality/regression-test quality/end-to-end-test quality/integration-test quality/mock quality/ci-pipeline quality/test-coverage quality/technical-debt security/sql-injection security/single-sign-on security/penetration-test".split(" "));
export const CRAFT = new Set(["prompting", "agents", "quality", "backend", "data", "cloud", "security", "frontend", "mobile"]);
export function isDue(card, now) { return !!card && card.due <= now; }

export const newToday = (state, now) => (sameDay(state.day?.start, startOfDay(now)) ? state.day.count : 0);

/** Counts one answered word towards today's new words and today's time. */
export function countToday(state, term, card, now, quick = false, task = false) {
  const today = sameDay(state.day?.start, startOfDay(now)) ? state.day : { count: 0, spent: 0 };
  return { start: startOfDay(now), count: today.count + (card ? 0 : 1), spent: (today.spent ?? 0) + secondsFor(term, card, state.track, quick) + (task ? WRITE : 0) };
}

/** Estimated seconds of a whole practice, with its limit of prompts to write. */
export function sessionSeconds(list, state) {
  const task = writingTask(list.map((t) => t.id), state);
  let writes = writesFor(state.minutes ?? 10) - (task ? 1 : 0);
  return list.reduce((sum, t) => { const card = state.cards[t.id], s = secondsFor(t, card, state.track, !writes); if (stepsFor(card, state.track, !writes).includes("write")) writes--; return sum + s; }, task ? WRITE : 0);
}
/** Fills the daily time: words the learner picked, then repeats, then new words if every repeat fits. While more repeats wait than there are minutes, only one picked word gets in, or a long list would push the repeats out for weeks. `extra` asks for one more round after today's time is used up. */
export function buildSession(terms, state, now, extra = false) {
  const minutes = state.minutes ?? 10, most = newPerDay(minutes), share = extra ? most : Math.max(0, most - newToday(state, now));
  let left = minutes * 60 - (extra || !sameDay(state.day?.start, startOfDay(now)) ? 0 : state.day.spent ?? 0);
  let writes = state.quick ? 0 : writesFor(minutes);
  const fits = (t) => { const card = state.cards[t.id], s = secondsFor(t, card, state.track, !writes); if (s > left) return false; left -= s; if (stepsFor(card, state.track, !writes).includes("write")) writes--; return true; };
  const inAreas = terms.filter((t) => state.areas.includes(t.area));
  // Take one word from each chosen area in turn, the most useful first, then by level. Engineers know the basic words of software and prompting, so these come last. In a game, a kitchen or a photo they start like everybody.
  const rank = (t) => (state.track === "engineer" && CRAFT.has(t.area) ? [0, 300, EVERYDAY.has(t.id) ? 250 : 100, 200][t.level] + (t.first < 0 ? 99 - t.use : t.first) : t.first < 0 ? t.level * 100 + 9 - t.use : t.first);
  const queues = state.areas.map((a) => inAreas.filter((t) => t.area === a && !state.cards[t.id]).sort((x, y) => rank(x) - rank(y)));
  const learned = state.areas.map((a) => inAreas.filter((t) => t.area === a && state.cards[t.id]).length);
  const waiting = terms.filter((t) => isDue(state.cards[t.id], now)).sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
  if (writingTask(waiting.map((t) => t.id), state)) { left -= WRITE; writes--; }
  // Words the learner picked come first, whatever their area.
  const fresh = (state.picked ?? []).map((id) => terms.find((t) => t.id === id)).filter((t) => t && !state.cards[t.id]).slice(0, waiting.length > minutes ? Math.min(share, 1) : share).filter(fits);
  const next = () => { let best = -1; queues.forEach((q, i) => { if (q.length && (best < 0 || learned[i] < learned[best])) best = i; }); return best; };
  // One new word gets its time before the repeats, or a short practice would have none for a week. Not while many repeats wait.
  queues.forEach((q, i) => { queues[i] = q.filter((t) => !fresh.includes(t)); });
  if (!fresh.length && share && (extra || !sameDay(state.day?.start, startOfDay(now))) && waiting.length <= minutes * 2) { const i = next(); if (i >= 0 && fits(queues[i][0])) { fresh.push(queues[i].shift()); learned[i]++; } }
  const stop = waiting.findIndex((t) => !fits(t)), due = stop < 0 ? waiting : waiting.slice(0, stop);
  while (stop < 0 && fresh.length < share && queues.some((q) => q.length)) {
    const best = next(); if (!fits(queues[best][0])) break;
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

/** A short beginning that turns the meaning around is no typo: supervised and unsupervised, dependent and independent. */
const opposite = (a, b) => { const [short, long] = a.length < b.length ? [a, b] : [b, a]; return long.endsWith(short) && /^(?:un|in|im|ir|il|non|dis|de|re|a)$/.test(long.slice(0, long.length - short.length)); };
/** Two neighbouring letters in the wrong order: hitbxo. */
const swapped = (a, b) => { if (a.length !== b.length || b.length < 5) return false; const i = [...a].findIndex((c, k) => c !== b[k]); return i >= 0 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2); };
const same = (a, b) => a === b || a === b + "s" || a + "s" === b || (/(?:x|ch|sh|ss)$/.test(b) && a === b + "es") || (/[^aeiou]y$/.test(b) && a === b.slice(0, -1) + "ies");
/** Real words one letter away from a term. They are another answer, not a typo. */
const OTHER = new Set(["mindmap", "denounce", "framing", "boots", "singing", "trail", "content", "contest", "spring", "print", "translation", "reliability", "planning", "branching"]);
/** Without the article, in the answer and in the name: an own word may be called "The Fold". */
const plain = (s) => s.trim().replace(/^(?:an?|the)\s+/i, "");
/** Accept the term, an alias or another right answer, with or without an article, plural s, and small typos in longer words. */
export function matches(input, term) {
  const a = norm(plain(input));
  if (!a) return false;
  const digits = (s) => s.replace(/\D/g, "");
  return [term.term, ...full(term), ...term.aka, ...term.also].map((x) => norm(plain(x))).some((b) =>
    same(a, b) || digits(a) === digits(b) && ((!OTHER.has(a) && swapped(a, b)) || (b.length >= 6 && !OTHER.has(a) && !opposite(a, b) && distance(a, b) <= (b.length >= 11 ? 2 : 1))));
}

/** Is it a name of the word without a typing mistake? */
const american = (s) => norm(s).replace(/colour/g, "color").replace(/centre/g, "center").replace(/grey/g, "gray").replace(/isation/g, "ization");
export const spelled = (input, term) => { const a = american(plain(input)); return [term.term, ...full(term), ...term.aka, ...term.also].map((x) => american(plain(x))).some((b) => same(a, b)); };
export function mentions(text, term) {
  const hay = norm(text);
  return [term.term, ...term.aka].some((w) => {
    const n = norm(w);
    if (n.length <= 4) return new RegExp(`(^|[^a-z0-9])${w.toLowerCase().replace(/[^a-z0-9 ]/g, "\\$&")}s?($|[^a-z0-9])`).test(text.toLowerCase());
    return hay.includes(n) || (n.endsWith("y") && hay.includes(n.slice(0, -1) + "ies")) || (n.endsWith("ing") && hay.includes(n.slice(0, -3)));
  });
}

/** Only what plain code can judge reliably. The rest is left to the learner as questions. */
/** The word with a small typing mistake somewhere in a text, by the same rule as a typed answer. The first letter must be right: "fixing" is not Mixing. */
const nearly = (text, term) => { const name = term.term.replace(/ \([^)]*\)/, ""), list = text.split(/[^\p{L}\p{N}-]+/u), n = name.split(" ").length; return list.some((_, i) => { const part = list.slice(i, i + n).join(" "); return part[0]?.toLowerCase() === name[0].toLowerCase() && matches(part, term); }); };
/** The word itself in a text. A name on -ing or -ion counts in its other verb forms too: ease for Easing, decompose for Decomposition. */
const stands = (text, term) => [term.term.replace(/ \([^)]*\)/, ""), ...term.aka].some((name) => {
  const root = name.replace(/(?:ing|(?:it|at)?ion)$/i, ""), single = root.replace(/([bdgklmnprt])\1$/i, "$1"), form = (s, end) => new RegExp(`(?<![a-z0-9])${escapeRe(s).replace(/[ -]/g, "[ -]?")}${end}(?![a-z0-9])`, "i").test(text);
  if (root !== name && root.length > 2) return form(name, "s?") || form(root, "(?:e|es|ed|s|ing|ate|ates|ated|ating)?") || (single !== root && single.length > 2 && form(single, "s?"));
  return form(name, "(?:s|es|d|ed|ing)?") || (/e$/i.test(name) && form(name.slice(0, -1), "ing")) || (/[aeiou][bdgmnprt]$/i.test(name) && form(name + name.at(-1), "(?:ed|ing)")) || (/y$/.test(name) && form(name.slice(0, -1), "ies"));
});
/** Forms that professionals say instead of the general name. */
const SPOKEN = new Map([["feel/screen-shake", /\bshak(?:e|es|ing) the (?:screen|camera|picture)\b/i], ["feel/knockback", /\bknock(?:s|ed|ing)? (?:\w+ ){0,3}back\b/i], ["image/shot-size", /\b(?:close-?up|(?:medium|wide|long|full|establishing) shot)\b/i]]);
/** Do two texts have a word of meaning in common? */
let filler = null; const fillers = () => (filler ??= new Set("please make write do use give want need good better nice nicer short shorter new more everything minute time thing".split(" ").map(stem)));
export const shares = (a, b) => { const said = new Set(words(b).map(stem)); return words(a).filter((w) => !/^\d+$/.test(w)).map(stem).some((w) => said.has(w) && !fillers().has(w)); };
export function checkPrompt(text, term) {
  return [
    { ok: !!SPOKEN.get(term.id)?.test(text) || stands(text, term) || nearly(text, term), label: `uses "${term.term.replace(/ \(.*\)/, "")}"` },
  ];
}

const STOP = new Set("a an the and or but of to in on at for with is are was were be been it its i my me you your they them their that this these those so not do does did when what which who how want wants like have has had just very too more most make makes making made should would can cannot could from by as if then than there here some thing things something someone somebody people one get gets got no we us our he she his her him will about into out up also only every each all any go goes let lets need needs use used using put because while where call called".split(" "));
/** "Makes things up" consists of words that say nothing alone. */
export const words = (s) => s.toLowerCase().replace(/\bma(?:kes?|king|de) (?:things|stuff|facts|it|answers|sources|names) up\b|\bma(?:kes?|king|de) up(?= (?:(?:a|an|the|some|its|his|her|their) )?(?:things|stuff|facts?|answers?|sources?|names?|stor(?:y|ies)|information|numbers|quotes?)\b)|(?<=\b(?:is|are|was|were) )made up\b(?! of\b)/g, " invents ").replace(/['’]s\b/g, "").replace(/n['’]t\b/g, "").replace(/[^a-z0-9+ ]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
const stem = (form) => {
  const w = FORMS.get(form) ?? form;
  let s = w.length > 4 ? w.replace(/ies$/, "y").replace(/(ss|sh|ch|x)es$/, "$1").replace(/([^s])s$/, "$1") : w.length === 4 ? w.replace(/([^su])s$/, "$1") : w;
  const root = s.replace(/(ing|ed|er|ly)$/, "");
  if (root.length >= 3 && /[aeiouy]/.test(root)) s = root.replace(/([bdfgklmnprt])\1$/, "$1");
  return s.replace(/e$/, "").replace(/y$/, "i");
};
const NEAR = new Map();
for (const line of SAME) { const g = [...new Set(line.map(stem))]; for (const w of g) NEAR.set(w, [...new Set([...(NEAR.get(w) ?? []), ...g.filter((x) => x !== w)])]); }

/** Whole-word pattern for the term and its other names, longest first. */
const nameRe = (term) => new RegExp(`(?<![a-z0-9])(?:${[term.term.replace(/ \([^)]*\)/, ""), ...term.aka].sort((a, b) => b.length - a.length).map((n) => escapeRe(n).replace(/[ -]/g, "[ -]").replace(/([^aeiou])y$/i, "$1(?:y|ie)")).join("|")})s?(?![a-z0-9])`, "i");

/** What each text of a word says about its meaning. The weights were tuned on 132 described words and checked on 132 others. */
const WEIGHT = { say: 1, plain: 3, def: 2.5, eg: 0.7, eg2: 0.7, why: 0.7, vague: 0.5, precise: 0.4, trap: 0.4 };
const indexes = new WeakMap();
function indexOf(terms) {
  if (indexes.has(terms)) return indexes.get(terms);
  const docs = [], places = new Map(); let total = 0;
  for (const t of terms) {
    const count = new Map(), add = (text, weight) => { for (const w of words(text ?? "").map(stem)) count.set(w, (count.get(w) ?? 0) + weight); };
    add([t.term, ...t.aka, ...t.also].join(" "), 2); for (const [field, weight] of Object.entries(WEIGHT)) add(t[field], weight);
    const length = [...count.values()].reduce((s, n) => s + n, 0); total += length;
    const i = docs.push({ t, length, names: [t.term, ...t.aka, ...t.also].map(norm), rel: t.rel.map(norm), phrases: [t.plain ?? "", t.def ?? "", ...(t.say ?? "").split(";")].map((p) => [...new Set(words(p).map(stem))]).filter((p) => p.length > 1) }) - 1;
    for (const [w, n] of count) { if (!places.has(w)) places.set(w, []); places.get(w).push([i, n]); }
  }
  indexes.set(terms, { docs, places, mean: total / docs.length });
  return indexes.get(terms);
}
/** How well each word fits a description (BM25): rare words count more, a synonym about half, and words that cover the whole description win. */
/** Known words one slip away from an unknown one. Looked up by the first letter and the length, because this runs at every typed letter. */
const shelves = new WeakMap();
function slips(w, places) {
  let shelf = shelves.get(places);
  if (!shelf) { shelf = new Map(); for (const x of places.keys()) { const k = x[0] + x.length; shelf.set(k, [...(shelf.get(k) ?? []), x]); } shelves.set(places, shelf); }
  return [-1, 0, 1].flatMap((n) => shelf.get(w[0] + (w.length + n)) ?? []).filter((x) => distance(w, x) < 2 || swapped(w, x));
}
const PHRASE = 10;
function rank(query, terms) {
  const { docs, places, mean } = indexOf(terms), q = [...new Set(words(query).map(stem))], score = new Float64Array(docs.length), covered = new Float64Array(docs.length); let all = 0;
  const rarity = (w) => { const n = places.get(w)?.length ?? 0; return Math.log(1 + (docs.length - n + 0.5) / (n + 0.5)); };
  for (const w of q) {
    const best = new Map(), own = rarity(w); all += own;
    const take = (x, factor) => { for (const [i, n] of places.get(x) ?? []) { const s = factor * Math.min(rarity(x), own + 1) * n * 2.2 / (n + 1.2 * (0.4 + 0.6 * docs[i].length / mean)); if (s > (best.get(i) ?? 0)) best.set(i, s); } };
    take(w, 1); for (const x of NEAR.get(w) ?? []) take(x, 0.45);
    // An unfinished or unknown word: take what begins like it.
    if (!places.has(w) && w.length > 3) for (const x of places.keys()) if (x.startsWith(w) || (x.length > 3 && w.startsWith(x))) take(x, 0.7);
    // The dictionary does not know it: perhaps a typing mistake.
    if (!places.has(w) && w.length > 3) for (const x of slips(w, places)) take(x, 0.9);
    for (const [i, s] of best) { score[i] += s; covered[i] += Math.min(own, s); }
  }
  // A word with many phrasings is long, and each of them would count less. So one phrase that says nearly the same counts by itself.
  const asked = new Set(q), weight = (list) => list.reduce((s, w) => s + rarity(w), 0);
  const phrase = (d) => { let best = 0; for (const p of d.phrases) { const same = p.filter((w) => asked.has(w)); if (same.length < 2) continue; const x = weight(same); best = Math.max(best, x / (all + weight(p) - x)); } return best; };
  return docs.flatMap((d, i) => (score[i] ? [{ d, s: score[i] * (0.4 + 0.6 * covered[i] / all) * (1 + 0.04 * d.t.use) + PHRASE * phrase(d) }] : []));
}

const fields = new WeakMap();
/** After words were added or changed. */
export const reindex = (terms) => { indexes.delete(terms); fields.delete(terms); };
/** The fields a text may be about, best first. The first opinion is naive Bayes over everything that the words of each field say. */
/** A page to build says more about the field than the game, the shop or the AI it is for. */
const PAGE = /\b(?:landing|web|home) ?(?:page|site)s?\b/i;
export const OWN = 3, TASK = 2.5, CLOSE = 1.2;
const THIN = new Set("take takes taking look looks numbers match dont doesnt easy easier simple simpler better nice nicer good great cool clean small smaller big bigger short shorter long longer fast faster slow work works working fix again help way thing things stuff please here there wrong bad improve change do done can you this up again".split(" "));
export function fieldsOf(text, terms, own = []) {
  const { docs, places } = indexOf(terms);
  if (!fields.has(terms)) {
    const size = new Map(), said = new Map();
    for (const [w, list] of places) { const by = new Map(); for (const [i, n] of list) { const a = docs[i].t.area, c = Math.min(n, 3); by.set(a, (by.get(a) ?? 0) + c); size.set(a, (size.get(a) ?? 0) + c); } said.set(w, by); }
    fields.set(terms, { size, said });
  }
  const { size, said } = fields.get(terms), sum = (m) => [...m.values()].reduce((x, y) => x + y, 0), whole = sum(size), score = new Map([...size.keys()].map((a) => [a, 0]));
  for (const w of new Set(words(text).map(stem))) if (said.has(w)) { const by = said.get(w), base = sum(by) / whole; for (const [a, n] of size) score.set(a, score.get(a) + Math.log(((by.get(a) ?? 0) + 100 * base) / (n + 100) / base)); }
  // The fields of the best fitting words are the second opinion. Together they are right more often than either alone.
  const fit = new Map([...size.keys()].map((a) => [a, 0])); for (const { d, s } of rank(text, terms).sort((a, b) => b.s - a.s).slice(0, 20)) fit.set(d.t.area, fit.get(d.t.area) + s);
  const even = (m) => { const mean = sum(m) / m.size, wide = Math.sqrt([...m.values()].reduce((s, x) => s + (x - mean) ** 2, 0) / m.size) || 1; return (a) => (m.get(a) - mean) / wide; };
  const one = even(score), two = even(fit);
  // People mostly write about their own areas, so these win when it is close.
  const task = new Map(); for (const [re, a, weight = 1] of TASKS) { const hits = new Set([...text.matchAll(re)].map((m) => m[0].toLowerCase())).size; if (hits) task.set(a, Math.max(task.get(a) ?? 0, a === "look" && !task.has("writing") && !task.has("quality") && PAGE.test(text) ? 3 * TASK : weight * TASK)); }
  // "Make this easier" says nothing about a field, so chance would decide. Then only the own fields count.
  const said1 = words(text).filter((w) => !THIN.has(w)), thin = own.length && !task.size && said1.length === 0;
  const total = (a) => one(a) + two(a) + (task.get(a) ?? 0) + (own.includes(a) ? (thin ? 20 : OWN) : 0);
  const list = [...size.keys()].sort((a, b) => total(b) - total(a));
  // `close` holds the first field and those nearly as likely.
  list.close = list.slice(0, 3).filter((a) => total(a) > total(list[0]) - CLOSE);
  return list;
}
/** How much a word counts when its field is the likely one, one nearly as likely, among the first four, or any other. Tuned on 50 prompts and checked on 50 others: a right word for 78 % of them. As a filter the field gave only 56 %, because a good word often comes from a neighbouring field. */
const NEARBY = [1, 0.8, 0.3, 0.1], MOST = 4;
/** Texts whose right words are known: the worked examples and the situations of the writing steps. */
export const asCases = (scenes, situations) => {
  const doc = (text, precise, area, good) => ({ term: "", aka: [], also: [], rel: [], plain: text, precise, use: 0, area, good });
  return [{ near: 5, weight: 1, docs: scenes.map((x) => doc(x.vague, x.better, x.area, x.good.map(([id]) => id))) }, { near: 8, weight: 2, docs: [...situations].flatMap(([id, list]) => list.map((text) => doc(text, "", id.split("/")[0], [id]))) }];
};
/** Words that may fit a prompt: its best part counts, the whole text, and the words of similar cases. `field` is one area that the learner chose, or the ranked guess of `fieldsOf`. */
/** How well a word must fit the text itself or a known case like it, to be a guess at all, and to be a sure one. Fitted on 282 suggestions for 60 prompts, judged by a reader: as sure words 62 % were useful and 18 % misleading, before 43 % and 39 %. */
const WEAK = { direct: 6, alike: 9 }, SURE = 11;
/** Words for selling by email. An email to one person needs none of them. */
/** Words of science for a review of code. */
const PAPER = /^research\/(?:preprint|peer-review)$/, CODE = /\b(?:prs?|pull requests?|code|commit|branch)\b/i;
const SELLING = /^(?:sales\/(?:cold-email|sales-cadence)|(?:writing|sales)\/(?:drip-campaign|newsletter))$/, SELLS = /\b(?:sales?|sell(?:ing)?|customers|clients|leads?|prospects?|buyers?|company|users|signed up|subscribers?|campaigns?|marketing|newsletter|offer|cold|strangers?|companies)\b/i;
/** Words that share letters with the prompt, but belong to another kind of text. */
/** Words of the coding agent need a repository, an agent or files in the text: "two users edit the same customer" is no Git worktree. */
const AGENTIC = /\b(?:agents?|sub-?agents?|claude|codex|copilot|cursor|gemini|repo\w*|git\w*|branch\w*|commits?|merge|pull request|prs?|worktrees?|mcp|cli|terminal|session|context|prompts?|hooks?|skills?|plugins?|code|coding|files?|folders?|tests?|refactor\w*|ai|llm|model|instructions?|rules?|plan|tasks?)\b/i;
const foreign = (id, text) => (id.startsWith("agents/") && !AGENTIC.test(text)) || (SELLING.test(id) && !SELLS.test(text)) || (PAPER.test(id) && CODE.test(text)) || !(ONLY.get(id)?.test(text) ?? true);
export function suggest(typed, terms, field, taken = new Set(), cases = []) {
  // A pasted log repeats itself: lines that differ only in numbers say nothing new, and ranking them takes half a second.
  const text = typed.length < 1500 ? typed : [...new Map(typed.split("\n").map((l) => [l.replace(/\d+/g, "0"), l])).values()].join("\n").slice(0, 3000);
  const direct = new Map(), alike = new Map(), sum = new Map(), best = new Map(), byName = new Map(terms.map((t) => [t.id, t]));
  for (const { d, s } of rank(text, terms)) { sum.set(d.t, s); direct.set(d.t, s); }
  for (const part of text.split(/[.!?;:,\n]+| and | but | so | when | because /i)) if (words(part).length > 1) for (const { d, s } of rank(part, terms)) if (s > (best.get(d.t) ?? 0)) best.set(d.t, s);
  for (const [t, s] of best) sum.set(t, (sum.get(t) ?? 0) + s);
  const top = Math.max(...sum.values(), 1);
  for (const { docs, near, weight } of cases) {
    const list = rank(text, docs).sort((a, b) => b.s - a.s).slice(0, near);
    for (const { d, s } of list) for (const id of d.t.good) { const t = byName.get(id); if (t) alike.set(t, Math.max(alike.get(t) ?? 0, s)); if (t) sum.set(t, (sum.get(t) ?? 0) + weight * top * s / list[0].s / 3); }
  }
  const place = (a) => { const i = field.indexOf(a); return NEARBY[i === 0 ? 0 : field.close.includes(a) ? 1 : i < 4 ? 2 : 3]; }, page = PAGE.test(text) && !["feel", "design"].includes(field[0]), fits = typeof field === "string" ? (a) => (a === field ? 1 : 0) : (a) => (page && ["feel", "design"].includes(a) ? 0 : place(a)); // A page about a game needs no words for the game itself.
  const found = [...sum].filter(([t]) => typeof field === "string" || (direct.get(t) ?? 0) >= WEAK.direct || (alike.get(t) ?? 0) >= WEAK.alike).map(([t, s]) => [t.id, taken.has(t.id) || foreign(t.id, text) ? 0 : s * (1 + 0.2 * t.use) * fits(t.area)]).filter(([, s]) => s).sort((a, b) => b[1] - a[1]).filter(([, s], i, all) => s >= all[0][1] / 2).slice(0, Math.min(MOST, Math.max(2, Math.ceil(words(text).length / 2)))).map(([id]) => id); // A short prompt says too little for four.
  // The best word is also sure when three words of the prompt stand in its texts.
  const mine = new Set(words(text).map(stem)), shared = (t) => new Set(words([t.term, t.def, t.plain, t.say ?? "", t.eg ?? "", ...t.aka].join(" ")).map(stem).filter((w) => mine.has(w))).size;
  found.sure = new Set(found.filter((id, i) => { const t = byName.get(id); return (direct.get(t) ?? 0) + 0.7 * (alike.get(t) ?? 0) >= SURE || (!i && shared(t) >= 3); }));
  // A single word that comes from another field is nearly always chance: "Scale to zero" for the prices of a game.
  const web = (a) => groupId(a) === "web-and-apps", near = (a) => typeof field === "string" || field.close.includes(a) || a === "prompting" || (web(a) && web(field[0]));
  // Two words of the prompt in one phrase of the word: then two of three guesses fit, otherwise only half of them. The best one may stand on its score alone.
  const phrase = (t) => Math.max(...[t.def, t.plain, t.eg ?? "", t.eg2 ?? "", ...(t.say ?? "").split(";")].map((p) => new Set(words(p).map(stem).filter((w) => mine.has(w))).size));
  const kept = found.filter((id, i) => (!i && found.sure.has(id)) || phrase(byName.get(id)) >= 2).filter((id) => found.sure.has(id) || (near(byName.get(id).area) && shared(byName.get(id)) >= 2)); kept.sure = found.sure;
  return kept;
}
/** Has the dictionary probably no word for this description? The limit is measured: 17 of 167 good test searches lie below it, and 14 of 19 everyday ones without a word. */
export function weak(query, terms) {
  const list = rank(query, terms), typed = norm(query); if (indexOf(terms).docs.some((d) => d.names.includes(typed) || d.rel.includes(typed) || slip(typed, d))) return false; if (!list.length) return true;
  // A plural or a small typing mistake of a known name.
  if ([...list].sort((a, b) => b.s - a.s).slice(0, 10).some(({ d }) => matches(query, d.t))) return false;
  // "ci/cd" finds "CI pipeline" by its name.
  const best = list.reduce((a, b) => (b.s > a.s ? b : a)).d, parts = query.split(/[\s/,]+/).map(norm).filter((w) => w.length > 1 && !STOP.has(w));
  if (best.names.some((n) => { const same = parts.filter((w) => n.split(" ").includes(w) || (w.length > 4 && n.includes(w))).length; return same && (same * 2 > parts.length || typed.length < 6); })) return false;
  return !indexOf(terms).docs.some((d) => d.names.some((n) => n.startsWith(typed))) && Math.max(...list.map((x) => x.s)) < 13;
}
/** The line of a heading such as "Professional terms", or -1. */
const headingAt = (all) => {
  // Other names of the list count only in a line that looks like a heading: "- Keep terminology consistent" belongs to the prompt.
  const lines = all.map((l) => (/^\s*(?![-*•] )(?:#+|\*\*|__)?\s*(?:\d+[.)] ?)?[^\p{L}\d\n-]{0,4}(?:(?!keep |use |check |explain )\p{L}+ ){0,4}(?:terminology|key concepts|termíny|pojmy|fachbegriffe)(?: \([^)]*\))?[:*_\s]*$/iu.test(l) ? "Terms:" : l));
  // A row "- Long-tail keywords: more specific search terms" and a closing question are no headings.
  const row = (l) => /^\s*(?:[-*•|]|\d+[.)])/.test(l), head = (l, i) => lines.slice(i + 1).some((x) => /^\s*(?:[-*•|]|\d+[.)]|[^:.?!]{2,40}: \S)/.test(x)) && l.length < 90 && /\b(terms|vocabulary|glossary)\b/i.test(l) && !/^\s*\|?\s*terms?\s*[|\t]/i.test(l) && !/\?[\s*_]*$/.test(l) && !(row(l) && /(?::[*_]*|\s[–—-])\s+\S/.test(l)) && !/^[^:]{2,50}:\s.*\b(?:terms|vocabulary|glossary)\b/i.test(l);
  let at = lines.findLastIndex(head);
  // Two lists, each with its own heading, belong together.
  for (let i = at - 1; i >= 0 && (!lines[i].trim() || row(lines[i]) || head(lines[i], i)); i--) if (!row(lines[i]) && /^\W*(?:(?:professional|technical|key|more) )?(?:terms|vocabulary|glossary)\b/i.test(lines[i]) && head(lines[i], i)) at = i;
  return at;
};
/** Dictionary words that an AI listed, in a list, a table or as headings. Only the beginning of a line counts, because many terms are also everyday words. After a heading such as "Professional terms" only the rest counts, so "Scope:" in the prompt itself does not. */
/** The lines of an AI answer, without code. A table row becomes "- term: meaning", without the header and the row number. */
const linesOf = (text) => {
  // "Term: Idempotency" and "Meaning: ..." on two lines are one entry.
  text = text.replace(/^[^\w\n]*(?:\d+[.)][^\w\n]*)?(?:term|word|name|pojem|begriff)[*_`]*:[*_`\s]*(.+?)[*_`]*[ \t]*\n+[^\w\n]*(?:meaning|definition|explanation|význam|bedeutung)[*_`]*:[*_`]*[ \t]*(.+)$/gim, "- $1: $2");
  const plain = text.replace(/(?<=(?:\b(?:terms|vocabulary|glossary|terminology|key concepts|fachbegriffe|pojmy)\b|termíny)[^\n]{0,90}\n\s*)`{3,}\w*\n([\s\S]*?)(?:`{3,}|$)/gi, "$1").replace(/`{3,}[\s\S]*?(?:`{3,}|$)/g, (code) => (headingAt(code.split("\n")) >= 0 ? code.replace(/`{3,}\w*/g, "") : "")), lines = (plain.trim() ? plain : text).replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").split(/\r?\n/);
  const rule = (l) => /^[\s|:-]*-{2,}[\s|:-]*$/.test(l ?? "") && l.includes("|"), split = (l) => l.trim().replace(/^\||\|$/g, "").split(l.includes("\t") ? "\t" : "|").map((c) => c.trim());
  let head = null; // The cells of the header while the lines belong to one table.
  return lines.flatMap((line, i) => {
    if (rule(lines[i + 1])) { head = split(line); return []; }
    if (rule(line)) return [];
    if (!head && line.includes("\t") && lines[i + 1]?.includes("\t") && split(line).filter((c) => /^(?:\w+ ){0,2}(?:terms?|words?|concepts?|names?|meaning|definition|explanation)$/i.test(c)).length > 1) { head = split(line); return []; }
    if (!line.includes("|") && !line.includes("\t")) { head = null; return [line]; }
    if (!head && !/^\s*\|/.test(line) && !line.includes("\t")) return [line];
    const cells = split(line), column = (re) => (head ?? []).findIndex((c) => re.test(c)), named = [/^(?!.*\byour\b).*\bterms?\b/i, /^(?!.*\byour\b).*\bconcepts?\b/i, /^(?!.*\byour\b).*\b(?:words?|names?)\b/i].map(column).find((n) => n >= 0) ?? -1, at = named >= 0 ? named : /^(?:#|\d+\.?)$/.test(cells[0]) ? 1 : 0, told = column(/\b(?:meaning|definition|explanation|význam|bedeutung)\b/i), rest = (told >= 0 && told !== at && cells[told]) || cells.slice(at + 1).find(Boolean) || (named > 0 ? cells[at - 1] : "");
    return !cells[at] || !rest || /^[*_`]*(?:terms?|words?|name)[*_`]*$/i.test(cells[at]) ? [] : [`- ${cells[at]}: ${rest}`];
  });
};
const namesOf = (terms) => { const names = new Map(); for (const t of terms) for (const n of new Set([t.term.replace(/ \([^)]*\)/, ""), ...t.aka].map(norm))) names.set(n, [...(names.get(n) ?? []), t]);
  // Answers that are right as well count only where the name has another owner too: "Regression" is a test and a statistic, and the meaning beside it decides.
  const more = new Map(); for (const t of terms) for (const n of new Set((t.also ?? []).map(norm))) more.set(n, [...(more.get(n) ?? []), t]);
  for (const [n, list] of more) if (names.has(n) || list.length > 1) names.set(n, [...new Set([...(names.get(n) ?? []), ...list])]); return names; };
/** The owners of a name, also when it stands in the plural. */
const owners = (names, n) => { n = norm(n); return names.get(n) ?? names.get(n.replace(/s$/, "")) ?? names.get(n.replace(/ies$/, "y")) ?? names.get(n.replace(/es$/, "")); };
/** A list line "- Term: meaning", or null. Under a heading such as "Professional terms" it needs no bullet. */
const termLine = (line, headed) => { const m = line.match(/^\s*([-*•]|\d+[.)])?\s*[*_`"“]*((?:[^:*_`"”]|:(?=\d)){2,60}?)[*_`"”]*\s*(?::(?!\d)[*_]*|\s[–—-])\s+(.{5,300})$/); return m && (m[1] || headed) && m[2].split(/\s+/).length <= (headed ? 6 : 4) ? { term: m[2].trim(), def: m[3].replace(/[*_`]/g, "").trim() } : null; };
/** The dictionary word inside a longer name: the longest name of two words or more, or a last word whose meaning fits as well. */
function inside(line, terms, names, headed) {
  const l = termLine(line, headed); if (!l) return null;
  const parts = l.term.replace(/\([^)]*\)/g, " ").split(/[\s-]+/).map(norm).filter(Boolean), find = (n) => owners(names, n);
  for (let size = parts.length - 1; size > 1; size--) for (let i = parts.length - size; i >= 0; i--) { const same = find(parts.slice(i, i + size).join(" ")); if (same) return { term: l.term, t: (same.length > 1 && search(line, terms, 1, (t) => same.includes(t))[0]) || same[0] }; }
  const last = parts.length > 1 && find(parts.at(-1)), fit = last && search(l.def, terms, 3).find((t) => last.includes(t) && norm(t.term).replace(/s$/, "") === parts.at(-1).replace(/s$/, "")); return fit ? { term: l.term, t: fit } : null;
}
/** Names in an AI answer that are longer than the word of the dictionary: [{ term, t }]. */
export function longer(text, terms) { const names = namesOf(terms), lines = linesOf(text), from = headingAt(lines); return lines.slice(from + 1).filter((l) => !exact(l, names)).map((l) => inside(l, terms, names, from >= 0)).filter(Boolean); }
const exact = (line, names) => { const l = termLine(line, true); return !!l && !!owners(names, l.term); };
export function listed(text, terms) {
  const names = namesOf(terms);
  const find = (n) => owners(names, n), lines = linesOf(text);
  const from = headingAt(lines);
  const read = (part) => [...new Set(part.flatMap((line) => {
    const row = line.replace(/^[\s>|#*•–-]*(?:\[[ x]\]\s*|\d+[.)]\s*)?[*_`"“‘]*/i, ""), name = row.match(/^(.{2,60}?)[*_`"”’]*\s*(?::(?!\d)|[|(\t→=]|\s[–—-]\s|–|—|$)/)?.[1] ?? "";
    const joined = from >= 0 && / and | or /i.test(name) ? name.split(/\s+(?:and|or)\s+/i).map(find) : [], best = (x) => (x.length > 1 && search(line, terms, 1, (t) => x.includes(t))[0] || x[0]).id;
    const whole = find(name), some = whole ? [whole] : joined.length && joined.every(Boolean) ? joined : name.split(/\s*[/,]\s*/).map(find).filter(Boolean), same = some[0]; if (from >= 0 && some.length > 1) return some.map(best); if (!same) { const near = inside(line, terms, names, from >= 0)?.t.id; return near ? [near] : []; }
    // Two words share a name, such as Cooldown in games and in sport: the meaning beside it decides.
    return [best(same)];
  }))];
  const after = read(lines.slice(from + 1)); return after.length ? after : read(lines);
}
/** Names that are everyday words too. They count only when the rest of the prompt speaks about their field: "mix the flour" is no sound mixing. */
const PLAIN = new Set("rest|hook|hooks|idle|season|yield|dash|juice|exposure|bark|conflict|theme|foil|card|cards|switch|chip|chips|state|props|bundle|native|route|race|normalize|join|view|null|seed|branch|push|clone|index|canary|islands|container|region|port|domain|grain|mean|pilot|trigger|lead|leads|pitch|champion|hedge|transfer|abstract|primer|interrupt|temper|folding|resting|supports|taper|superset|stem|mix|stakes|climax|pan|rig|arc|pivot|origin|mesh|billboard|particles|texture|bloom|friction|ascension|prestige|agency|mechanic|exploit|landmark|commit|agent|context|scope|reference|token|plugin|terminal|skill|spa|session|filter|grid|slider|toast|accordion|carousel|avatar|sheet".split("|"));
const HEADING = /^(?:the )?(?:key |main |useful |important )?(?:terms?|words?|vocabulary|glossary)(?: used| to learn)?$/i;
/** Lines "- Term: meaning" of an AI answer whose term is not in the dictionary. */
export function unlisted(text, terms) {
  const lines = linesOf(text), from = headingAt(lines);
  return lines.slice(from + 1).flatMap((line) => {
    const l = termLine(line, from >= 0); return l && !HEADING.test(l.term) && !listed(from >= 0 ? `Terms:\n${line}` : line, terms).length ? [l] : [];
  }).slice(0, 12);
}
/** Counts words from a real prompt, only those the learner has started or waits for: many terms are everyday words too. */
export function countUsed(state, ids, now) {
  const used = { ...state.used }, day = startOfDay(now);
  for (const id of ids) if (state.cards[id] || state.picked.includes(id)) used[id] = [(used[id]?.[0] ?? 0) + 1, day];
  return used;
}
/** The dictionary is English. A text with few words that it knows is probably in another language. */
function english(text, terms) { const { places } = indexOf(terms), all = words(text); return all.length < 4 || all.filter((w) => places.has(stem(w))).length / all.length > 0.5; }
/** The thing that a vague word at `at` describes: the nearest one in its sentence, and the one behind it when two are equally near. */
const PLAY = new Set(["fight", "jump", "feel", "design", "camera"]), PLAYS = /\b(?:games?|gameplay|players?|enem(?:y|ies)|boss(?:es)?|combat|platformer|shooter|rpg|(?:my|the|our) hero(?! (?:section|image|banner|text))|swords?|guns?)\b/i;
function thingAt(text, at, length, plays) {
  const ends = [...text.matchAll(/[.!?](?!\w)|\n/g)].map((m) => m.index), from = (ends.filter((i) => i < at).at(-1) ?? -1) + 1, rest = (ends.find((i) => i >= at) ?? at - 1) - at, sentence = text.slice(from, rest < 0 ? undefined : at + rest);
  let best = null, near = Infinity, stands = 0;
  for (const [re, keys] of OBJECTS) if (plays || !PLAY.has(keys[0])) for (const m of sentence.matchAll(re)) { const start = from + m.index, far = start >= at ? start - at - length : at - start - m[0].length + 0.5; if (far >= 0 && far < near) { near = far; best = keys; stands = start; } }
  // "Create a page where people book a room, it should look modern": what is made counts, unless another thing stands right beside the vague word or in the same part of the sentence.
  const before = sentence.slice(0, at - from), made = [...before.matchAll(/\b(?:create|build|make|design|write|draw|add|generate|prepare|code|develop|implement)\b(?! (?:it|this|that|them|these)\b)(?: (?!and\b|or\b)[\w-]+){0,4}/gi)].at(-1), comma = from + before.lastIndexOf(",");
  if (!made || (stands > comma && (near <= 14 || comma >= from))) return best;
  const end = made.index + made[0].length; let first = null, start = Infinity;
  for (const [re, keys] of OBJECTS) if (plays || !PLAY.has(keys[0])) for (const m of sentence.matchAll(re)) if (m.index >= made.index && m.index + m[0].length <= end && m.index < start) { start = m.index; first = keys; }
  return first ?? best;
}
const GENERAL = /^(?:bad|better|improved?|nicer?|good|great|cool|awesome|amazing|some|a few|several|many|a lot|lots|bit|slightly|short|long)$/;
/** The group whose advice also fits a field. A song or a story is no game, although the areas stand in one group. */
const wide = (id) => (id === "sound" || id === "story" ? "" : groupId(id));
const groupId = (id) => slug(AREAS.find((a) => a.id === id)?.group ?? "");
/** Question and words for one vague word: by the thing it describes, unless the learner chose the field, then by the field, its group, or neutral. */
/** Groups in which advice from the software fields makes sense, and those fields. */
const SOFT = new Set(["ai", "games", "web-and-apps", "engineering"]), SOFTWARE = new Set(["quality", "backend", "data", "aiapps", "cloud", "security", "frontend", "agents", "ml", "mobile"]);
export function advise(v, field, chosen = false) {
  const server = ["backend", "data", "cloud"].includes(field) && /^(?:fast|faster|quick|quicker|slow|slower|slowly)$/.test(v.found[0]); // The orders page is slow, and the person works on the server.
  if (v.first && (v.built || SOFTWARE.has(field))) return { found: v.found, question: "What can be left out of the first version, and what must work from the start?", ids: ["prompting/scope", "product/mvp", "product/non-goal"] };
  const own = !chosen && !server && v.thing ? v.thing.map((k) => v.by?.[k] ?? v.by?.[wide(k)]).find(Boolean) : null;
  const loose = !chosen && !own && !SOFT.has(groupId(field)) && /^(?:big|bigger|small|smaller|huge|tiny|hard|harder)$/.test(v.found[0]);
  const meant = own ?? (loose ? null : v.by?.[field] ?? v.by?.[wide(field)]), [question, ids] = meant ?? [v.question, v.ids]; // Words chosen for this very field stay, whatever they are.
  return { found: v.found, question, ids: meant || SOFT.has(groupId(field)) ? ids : ids.filter((id) => !SOFTWARE.has(id.split("/")[0]) && id !== "prompting/success-check") };
}
/** Words that are vague only sometimes: [word, what stands before it, what stands after it, what must not stand anywhere in the text]. "Two small kids" and "how many orders" need no number. */
const CLEAR = [[/^(?:slow|slowly|fast|faster|long)$/i, /\b(?:app|application) (?:is |gets |feels |starts |opens )?(?:very |too |so )?$/i, /^[^.!?\n]{0,20}\b(?:starts?|starting|opens?|opening|launch\w*)\b/i, null], [/^(?:fast|faster|slow|slowly)$/i, /\bscroll\w*(?: very| too| more| really)? $/i, null, null], [/^(?:some|a few|several)$/i, null, /^ (?:of (?:the|our|my) )?(?:\w+ )?(?:users?|people|customers?|clients?|phones?|devices?|computers?|browsers?|requests?|pages?|e-?mails?|orders?|tests?|files?|images?|calls?|accounts?|rows?)\b[^.!?\n]{0,40}\b(?:not|cannot|can.?t|dont|don.?t|doesnt|doesn.?t|didnt|didn.?t|never|fails?|failed|failing|time ?outs?|times? out|errors?|crash\w*|waits?|broken|missing|lost|empty|twice|slow|arrive)\b/i, null], [/^(?:some|a few|several)$/i, /\b(?:not|cannot|can.?t|dont|don.?t|doesnt|doesn.?t|didnt|didn.?t|never|fails?|failed|failing|time ?outs?|times? out|errors?|crash\w*|waits?|broken|missing|lost|empty|twice|slow|arrive)\b[^.!?\n]{0,40}$/i, /^ (?:\w+ )?(?:users?|people|customers?|clients?|phones?|devices?|computers?|browsers?|requests?|pages?|e-?mails?|orders?|tests?|files?|images?|calls?|accounts?|rows?)\b/i, null], [/^long$/i, null, /^ (?:forms?|lists?|tables?|names?|titles?|lines|running)\b/i, null], [/^bigger$/i, /\ba $/i, /^ (?:ship|map|house|room|team|car|boat|boss|bag|table)\b/i, null], [/^(?:latest|newest)$/i, null, /^ (?:order|row|record|entry|entries|value|version|date|invoice|login|price|message|status|score)s?\b/i, null], [/^small$/i, null, /^ (?:phones?|screens?|devices?|displays?|windows?)\b/i, null], [/^made up$/i, /\b(?:it|claude|chatgpt|the (?:model|bot|chatbot|ai|agent|assistant)|has|have|completely) $/i, null, null], [/^bold$/i, /\b(?:in|price|prices|text|title|words?|numbers?|names?|total|heading|font|letters) $/i, null, null], [/^bold$/i, null, /^ (?:text|font|type|letters|and \d|\d|weight)/i, null], [/^hard to read$/i, /\b(?:text|label|title|caption|letters)\b[^]*$/i, /\b(?:photo|picture|image|background|banner|video|dark|light)\b/i, null], [/^(?:fast|quickly|quick)$/i, /\b(?:restore|recover)\b[^.!?\n]*$/i, null, null], [/^(?:fast|quick|quickly|asap|soon)$/i, /\b(?:back|again|restore\w*|recover\w*)(?: up| online| again| very| as| really)* $/i, null, null], [/^soon$/i, /\b(?:expir\w+|ends?|ending|runs? out|running out)(?: very| too)? $/i, null, null], [/^better$/i, /\b(?:expired|nobody noticed|failed|went down|was down|crashed)\b[^]*$/i, null, null], [/^hard$/i, null, /^ (?:drive|disk|disc|copy|code|link|skill)s?\b/i, null], [/^(?:stable|unstable)$/i, /\b(?:tests?|playwright|cypress|selenium)\b[^.!?\n]*$/i, null, null], [/^report$/i, /\b(?:bug|error|crash|test) $/i, null, null], [/^cheap$/i, /\b(?:looks?|feels?|sounds?) (?:so |too |very |a bit |kind of |less )?$/i, null, null], [/^(?:clean|cleaner)$/i, /\b(?:disk|drive|storage|logs?|temp(?:orary)? files?|cache)\b[^]*$/i, null, null], [/^weird$/i, null, /^ (?:cases?|inputs?|values?)\b/i, null], [/^everything$/i, /\b(?:forgot|forgets|forgotten|remembers?|lost) $/i, null, null], [/^report$/i, /\b(?:broke|breaks|broken?|our|the) $/i, null, null], [/^small$/i, /\b(?:my|our|a|the) $/i, /^ (?:\w+ )?(?:coffee|cafe|shop|store|business|company|bakery|studio|restaurant|stand|town|village|team)\b/i, null], [/^long$/i, /\btak(?:es?|ing) (?:too|so|very|way too|really) $/i, null, null], [/^(?:don'?t|do not) break$/i, null, /^ (?:lines?|words?|the lines?|in the)\b/i, null], [/^(?:don'?t|do not) break$/i, /\b(?:words?|text|lines?|titles?) $/i, null, null], [/^(?:don'?t|do not) break$/i, null, /^ (?:anything|something|it|other|the rest)\b(?![^]*\b(?:rules|guests|kids|children|glass(?:es)?|fragile)\b)/i, null], [/^good$/i, null, /^ (?:\w+ )?coverage\b/i, null], [/^(?:bigger|larger|smaller|longer|shorter|faster|slower|more|fewer|less)$/i, null, /^ than \d/i, null], [/^(?:laggy|slow|slowly)$/i, null, null, /^(?![^]*\btyp(?:e|es|ing) (?:in|into)\b)(?![^]*\b(?:when|while) (?:\w+ )?typ(?:e|es|ing)\b)/i], [/^whole$/i, null, /^ (?:list|page|screen|app|site)\b/i, /^(?![^]*\b(?:laggy|slow|lags?|freez\w*|blank|white|crash\w*|hangs|blocks|blocked)\b)/i], [/^long$/i, /\b(?:when|if) (?:it|the \w+) (?:is|gets) (?:too )?$/i, null, null], [/^(?:good|nice|great)$/i, null, null, /\b(?:page|site|website|logo|design|customers)\b|^(?![^]*\b(?:(?:should|shall|can|could|do) (?:i|we) (?:buy|order)|(?:to|i) buy|is (?:this|it|that) (?:a )?good (?:\w+ )?(?:washing machine|dishwasher|fridge|freezer|oven|dryer|vacuum(?: cleaner)?|laptop|notebook|phone|tablet|monitor|printer|headphones|keyboard|bike|car|stroller|mattress|sofa|tv|camera|coffee machine|drill|tent|backpack|shoes)))/i], [/^(?:nice|good|great|cool)$/i, null, /^ (?:\w+ )?(?:birthday|part(?:y|ies))\b(?! (?:page|site|card|app|invitation|video|logo))/i, null], [/^catchy$/i, null, null, /^(?![^]*\b(?:videos?|reels?|tiktoks?|shorts|youtube|intro|podcast)\b)/i], [/^hard$/i, null, /^ cuts?\b/i, null], [/^(?:too fast|fast|faster)$/i, /\b(?:costs?|prices?|grow|grows|growing) (?:too )?$/i, null, null], [/^formal$/i, null, /^ (?:warnings?|notice|complaint|education)\b/i, null], [/^(?:good|great|nice)$/i, /\b(?:he|she|they|who) (?:is|are|was|were) (?:(?:really|very|so|quite|not|always) )*$/i, null, null], [/^(?:strange|weird|odd|wrong)$/i, /\b(?:if|when|whether) (?:something|anything) (?:is|looks|seems) $/i, null, null], [/^realistic$/i, /\bnot $/i, null, /\b(?:pictures?|images?|photos?|render|look)\b/i], [/^quick$/i, null, /^ (?:summary|overview|look|question|check|answer|note|win|fix|start|recap)\b/i, null], [/^(?:slower|slow|faster|fast|quick|quicker)$/i, null, null, /^(?![^]*\b(?:animations?|animate|fades?|transitions?)\b)/i], [/^things$/i, /\bma(?:kes?|king|de) up $/i, null, null], [/^(?:simple|easy)$/i, null, /^ (?:words|language|english)\b/i, null], [/^many$/i, /\btoo $/i, /^ (?:ideas|tasks|requests|wishes|features|priorities|things to do)\b/i, null], [/^(?:messy|mess|confusing)$/i, /\b(?:charts?|graphs?) (?:is|are|looks?) (?:(?:too|so|very|a|really) )*$/i, null, null], [/^(?:small|tiny)$/i, null, /^ kitchen\b/i, /\b(?:furniture|cabinets?|renovat\w*|layout|shel(?:f|ves)|design|look|bigger|walls?)\b/i], [/^smaller$/i, null, /^ (?:\w+ )?(?:services|steps|parts|pieces|tasks|chunks|modules|functions|classes|files|components|batches)\b/i, null], [/^some$/i, /\b(?:for|in|on|from) $/i, /^ \w+ (?:but|and it|although|while)\b/i, null], [/^everything$/i, null, /^ (?:is|looks|feels) (?:too |so |very |just )?(?!important|equally|in|on|at|there|ok|fine|included|about)\w+/i, null], [/^(?:easy|easier|hard|harder)$/i, null, /^ to read\b/i, null], [/^natural$/i, null, /^ (?:gas|stone|language|fibers?|fibres?|wood)\b/i, null], [/^boring$/i, /\b(?:not|never|isn't|without being) (?:(?:too|so|very|be|being|get) )?$/i, null, null], [/^some$/i, null, /^ time\b/i, null], [/^(?:scary|scarier|creepy|spooky|tense)$/i, /\b(?:not|nothing|never|isn't|without) (?:(?:too|so|very|be|being|anything) )?$/i, null, null], [/^things$/i, /\b(?:left|put|puts|leave|bought|buy|sell|ordered|pack|packs) (?:\w+ )?$/i, null, null], [/^(?:bigger|smaller)$/i, /\blooks? $/i, null, /\b(?:rooms?|bedroom|bathroom|flat|kitchen|hall|office|house|apartment)\b/i], [/^(?:small|big)$/i, null, /^ (?:pupils?|students?|children|brothers?|sisters?|siblings?)\b/i, null], [/^fix it$/i, /\b(?:makes? (?:\w+ )?things up|invents?|hallucinat\w*)\b[^]*$/i, null, null], [/^(?:statistics|stats)$/i, null, /^ for (?:my |the )?(?:exam|test|course|class|homework)\b/i, null], [/^bug$/i, null, /^[^.!?]{0,40}\b(?:wings?|legs?|insects?|spiders?|bites?|plants?)\b/i, null], [/^(?:statistics|stats)$/i, /\b(?:study|learn|teach me|understand|explain|lecture|professor|tutor)\b[^.!?]*$/i, null, null], [/^(?:statistics|stats)$/i, null, /^ (?:exams?|books?|class(?:es)?|courses?|homework|lectures?|tests?|textbooks?|degree|assignments?|teachers?|professor|notes|paper)\b/i, null], [/^(?:stuff|things)$/i, /\btoo (?:much|many) $/i, null, null], [/^bug$/i, /\b(?:ticket|issue|report|story|test) (?:for|about) (?:this |the |a |that )?$/i, null, null], [/^report$/i, /\bexport(?:s|ed|ing)? (?:the |a |our |this )?$/i, null, null], [/^fix it$/i, /\b(?:slow\w*|laggy)\b[^]*$/i, null, null], [/^many$/i, null, /^ (?:\w+ )?questions\b/i, null], [/^things$/i, /\bbreak(?:s|ing)? (?:my |our |other |any )?$/i, null, null], [/^(?:good|great|nice)$/i, null, /^ (?:people|candidates?|applicants?)\b/i, null], [/^(?:hard|harder|difficult)$/i, null, /^ to (?:unit[- ]?)?test\b/i, null], [/^(?:report|dashboard)$/i, null, /^ (?:runs?|takes?|needs?)\b[^.!?]{0,20}\d/i, null], [/^sometimes$/i, null, /^[^.!?]{0,20}\b(?:file|message|event|order|invoice|request|row|record|webhook|payment|e-?mail)s?\b[^.!?]{0,20}\b(?:twice|two times|duplicated)\b/i, null], [/^(?:good|nice|great|friendly)$/i, null, /^ (?:company|team|colleagues|atmosphere|salary|pay)\b(?! (?:name|page|website|photo|picture|logo|sheet|meeting)\b)/i, null], [/^everything$/i, null, /^ (?:just |suddenly |always )?(?:hangs?|crash\w*|freez\w*)\b/i, null], [/^(?:whole|entire)$/i, /\b(?:our|my|the) $/i, /^[^.!?]{0,30}\b(?:hangs?|crash\w*|freez\w*|stops?|fails?|is down)\b/i, null], [/^good$/i, null, /^ (?:morning|evening|afternoon|night|day|luck)\b/i, null], [/^simple$/i, /\b(?:why|how)\b[^.!?]{0,20}\b(?:my|the|a|this) $/i, null, null], [/^reports?$/i, /\b(?:cover|title) page (?:for|of) (?:(?:my|the|a|our) )?(?:\w+ )?$/i, null, null], [/^weight$/i, /\b(?:los(?:e|ing)|gain(?:ing)?|my|body) (?:\w+ )?$/i, null, null], [/^rude$/i, /\b(?:wait(?:er|ress)|staff|employee|driver|seller|clerk|cashier|he|she|they) (?:was|were|is|are) (?:\w+ )?$/i, null, null], [/^dashboard$/i, /\b(?:to|on|in|of) (?:the|my|our) $/i, null, null], [/^automatically$/i, /\b(?:counts?|calculat\w*|comput\w*|sums?|adds? up)\b[^.!?]{0,40}$/i, null, /\b(?:send|mail|every|daily|weekly|deploy)/i], [/^fix it$/i, /\b(?:twice|two times)\b|\w(?:error|exception)\b|is not a function|cannot read propert/i, null, null], [/^things?$/i, /\bmak(?:e|es|ing) $/i, /^ up\b/i, null], [/^(?:small|smaller|big|bigger|tiny|huge)$/i, null, /^ (?:web ?sites?|apps?|shops?|business(?:es)?|compan(?:y|ies)|games?|projects?|teams?|agenc(?:y|ies)|startups?)\b/i, null], [/^a few$/i, /\bafter $/i, /^ (?:seconds|minutes|hours|days|weeks)\b/i, null], [/^impact$/i, null, /^ (?:of|on)\b/i], [/^good$/i, null, /^ ?(?:or|and|\/) ?bad\b/i], [/^(?:fast|faster|quick|quickly)$/i, /\b(?:exams?|learn|study)(?: \w+){0,3} $/i, null, /\b(?:apps?|pages?|(?:web)?sites?|screens?|servers?|loads?|loading|quer(?:y|ies))\b/i], [/^(?:strong|stronger|powerful|heavy|heavier|satisfying)$/i, null, null, /\b(?:click(?:s|ing)?|taps?|tapping|buttons?|animations?|games?|gameplay|players?|enem(?:y|ies)|boss(?:es)?|combat|hero|swords?|guns?|hits?|jumps?|jumping|punch(?:es)?|attacks?|shots?|shooting|explosions?|weapons?|car|controls)\b/i], [/^(?:faster|slower)$/i, null, /^ than (?:the|my|a|an)\b/i], [/^many$/i, null, /^ of (?:them|these|those)\b/i], [/^some$/i, null, /^ (?:(?:\w+ )?(?:are|is|were|was)|of (?:them|these|those))\b/i], [/^good$/i, /\b(?:english|czech|german|spelling|grammar) is not (?:so |very |that )?$/i, null], [/^(?:fast|quick)$/i, /\b(?:click|press|tap|type)(?:s|ed|ing)? $/i, null], [/^bit$/i, /\ba $/i, /^ (?!of\b|to\b|more\b|less\b|(?!(?:under|over|clever|bitter|tender|sober|eager|after)\b)[a-z]+er\b)[a-z]+/i], [/^(?:fast|quick|slow)$/i, /\b(?:(?:gets?|got|getting) (?:so |very |really |too )?(?:angry|bored|tired|hungry|sick|upset|nervous|cold|dirty)|angry|bored|tired|hungry|finish(?:es|ed)?|learns?|talks?|speaks?|grows?|eats?) (?:so |very |really )?$/i, null, /\b(?:apps?|pages?|(?:web)?sites?|screens?|lists?|quer(?:y|ies)|servers?|apis?|games?|players?|enem(?:y|ies)|characters?|cars?|animations?|videos?|code|scripts?|programs?|tests?|builds?|phones?|laptops?|computers?|wifi|internet|loads?|loading)\b/i], [/^simple$/i, /\b(?:present|past|future) $/i, null], [/^weak$/i, null, /^ (?:pupils?|students?|learners?|readers?|knees?|back|wifi|password|spots?|in )/i], [/^warm$/i, null, /^ (?:welcome|water|clothes|jacket|weather|meal|up)\b/i], [/^clean$/i, null, /^ (?:jokes?|water|clothes|up)\b/i], [/^(?:small|big|tiny)$/i, null, /^ (?:\w+ )?(?:kids?|child(?:ren)?|patients?|bab(?:y|ies)|sons?|daughters?|boys?|girls?|dogs?|cats?|business|company|shop|team|town|village|platformer|games?|studio|bakery|caf[eé]|restaurant|hotel|clinic|school|office|posters?|flyers?)\b/i], [/^(?:many|long)$/i, /\bhow $/i, null], [/^long$/i, null, /^ (?:reports?|texts?|documents?|lists?|articles?|videos?|e-?mails?)\b/i], [/^boring$/i, /\blooks? (?:\w+ and |\w+, )?$/i, null]];
const clear = (text, at, word) => CLEAR.some(([w, before, after, unless]) => w.test(word) && !unless?.test(text) && (!before || before.test(text.slice(0, at))) && (!after || after.test(text.slice(at + word.length))));
/** Terms that are everyday words too: an "epic" is planned work only where people plan, and a "warmer" is an exercise only in a class. */
/** "Reach" as a thing, not "our posts reach more people". */
const REACH = /\b(?:the|our|my|their|your|a|of|and|more|total|average|weekly|monthly|post|ad|audience|campaign) reach\b|\breach (?:of|per|and|rate|fell|grew|is|was)\b|\breach *[,:.]/i;
const ONLY = new Map([["agents/permission-rule", /\b(?:permission rules?|agents?|claude|codex|copilot|cursor|bash|allow ?list|deny|tools?|commands?)\b/i], ["people/employee-onboarding", /^(?![^]*\b(?:register|sign ?up|app|users?|screens?|customers?|download|tutorial)\b)/i], ["backend/rest-api", /^(?![^]*\b(?:the|and|all) rest\b(?! (?:api|endpoint|client|call|service|interface)))|\brest(?:ful)? (?:api|endpoint|client|call|service)|\bREST\b/], ["security/authentication", /\bauth\w*\b|\b(?:log ?in|sign ?in)\b(?! (?:form|page|button|screen|link|field|box|icon|dialog))/i], ["look/white-space", /^(?![^]*\b(?:there is|remove|strange|a|the) white ?space\b)(?![^]*\bwhite ?space\b[^.!?\n]{0,20}\b(?:right|left|side|bottom|end|characters?|trim)\b)/i], ["image/negative-space", /^(?![^]*\b(?:there is|remove|strange|a|the) white ?space\b)(?![^]*\bwhite ?space\b[^.!?\n]{0,20}\b(?:right|left|side|bottom|end|characters?|trim)\b)/i], ["writing/headline", /\bheadlines?\b|\btitles? (?:for|of) (?:the |my |our |this |an? )?(?:\w+ )?(?:article|ad|post|text|video|blog|newsletter|story|email|book|talk)\b/i], ["agents/auto-accept-mode", /^(?![^]*\b(?:did(?: not|n.?t) ask|not asked|never asked|without asking me|too much|unrelated)\b)/i], ["visuals/fog", /^(?![^]*\b(?:morning|weather|drive|driving)\b)/i], ["finance/purchase-order", /^(?![^]*\b(?:po files?|gettext|translations?)\b)/i], ["fitness/range-of-motion", /^(?![^]*\b(?:burn|flash|emulator|image|console)\b)/i], ["making/bill-of-materials", /^(?![^]*\b(?:utf|encoding|bytes?)\b)/i], ["sound/mixing", /^(?![^]*\b(?:flour|eggs?|dough|batter|paints?|concrete|milk|sugar)\b)/i], ["analysis/standard-deviation", /^(?![^]*\b(?:sd cards?)\b)/i], ["cloud/active-directory", /\b(?:[Aa]ctive [Dd]irectory|ACTIVE DIRECTORY|[Ee]ntra|[Dd]irectory [Ss]ervice|LDAP|ldap|[Aa]zure (?:AD|ad)|AD (?:users?|groups?|accounts?|sync|domain|computers?|login)|(?:users?|groups?|accounts?|login) (?:in|from|to|of) (?:the |our )?AD)\b/], ["prompting/token", /^(?![^]*\b(?:jwt|expir\w+|refresh|log ?in|access tokens?|auth\w*|bearer|csrf|game|board|player)\b)/i], ["analysis/regression-analysis", /\b(?:regression analysis|linear|logistic|multiple|statistic\w*|predict\w*|variables?|correlat\w*|model|coefficients?|trend|data ?set|r2)\b/i], ["sales/sales-pipeline", /^(?![^]*\b(?:data|ci|build|etl|deploy\w*|import) pipelines?\b)[^]*\b(?:sales|deals?|leads?|crm|customers?|prospects?|quarter|opportunit\w+)\b/i], ["quality/locator", /^(?![^]*\b(?:store|shop|branch|dealer|atm) locators?\b)/i], ["quality/severity", /^(?![^]*\b(?:storm|weather|injury|disease|pain|symptoms?|punishment)\b)/i], ["quality/test-fixture", /^(?![^]*\b(?:football|soccer|match(?:es)?|league|light|lighting|bathroom|kitchen|lamps?)\b)/i], ["agents/hook", /^(?=[^]*\b(?:claude|agents?)\b)|^(?![^]*\b(?:react|custom|components?|use[A-Z]\w*|video|reel|slogan|headline|grappling|plot)\b)/], ["data/slowly-changing-dimension", /\b(?:scd|slowly.changing|histor\w+|old versions?|versions? of)\b/i], ["quality/heartbeat", /^(?=[^]*\b(?:service|jobs?|servers?|backups?)\b)|^(?![^]*\b(?:my heartbeat|when i run|pulse|heart rate|horror|music|sound|drum|scene|story|animation|fear|bpm)\b)/i], ["writing/post-editing", /\b(?:translat\w*|machine|deepl|mtpe)\b/i], ["writing/back-translation", /^(?![^]*\b(?:coordinates?|matrix|vector|camera|pixels?|axis)\b)/i], ["writing/localization", /^(?![^]*\b(?:robots?|lidar|slam|gps|sensors?|drone)\b)/i], ["frontend/internationalization", /\b(?:i18n|internationali[sz]ation)\b/i], ["data/database-index", /\bindex(?:es)?\b(?! (?:of|out|page|file|is off|\d))(?<!\b(?:loop|array|list|z|zero|last|first|start|end)[ -]index)/i], ["frontend/state", /(?<!\b(?:terraform|by|each|every|us|solid|order) )\bstate\b(?! of (?:the|an?|my|our|this)\b(?! (?:component|page|form|app|screen|ui)))(?! (?:file|tax|law|school))/i], ["product/sprint", /^(?![^]*\b(?:player|stamina|speed|key|button|animation|shift|character|run(?:s|ning)?|enemy|jump)\b)/i], ["writing/hook-writing", /^(?![^]*\b(?:use[A-Z]\w*|react hooks?|hooks? to (?:load|fetch|get|save|run|check)|git|commit|pre-?push|webhook|agent|claude|plot|grappling|components?)\b)/i], ["story/voice-character", /\b(?:characters?|hero|heroine|villain|narrator|novel|dialogues?|story|chapter)\b/i], ["people/redundancy", /\bredundancy (?:letter|pay|notice|payment|talk|plan)\b|\b(?:employees?|staff|colleagues?|workers?|jobs?|people|positions?|notice period|severance|hr|manager|department)\b(?![^]*\b(?:code|modules?|servers?|databases?|class(?:es)?|cluster|disks?|zones?|nodes?)\b)(?<!\b(?:code|modules?|servers?|databases?|class(?:es)?|cluster|disks?|zones?|nodes?)\b[^]*)/i], ["writing/key-message", /^(?![^]*\b(?:console|missing key message|log)\b)(?![^]*\bmessage (?:queue|broker|bus|body|id|key|handler|type|format)\b)/i], ["people/change-management", /\bchange management\b(?! (?:table|system|database|module|api|service|class|column|page|screen))|\b(?:organi[sz]ational change|managing change)\b/i], ["people/intellectual-property", /\bprotect (?:our|my|the) ip\b|\b(?:our|my) ip\b(?= (?:before|when|if|from|and|in)\b)(?=[^]*\b(?:investors?|partners?|freelancers?|suppliers?|competitors?|clients?)\b)|\bintellectual property\b|\bip (?:rights?|clause|law|protection|ownership|portfolio|transfer|assignment)\b|\b(?:contract|patents?|copyright|licen[cs]e|trademark|invention)\b[^]*\bip\b|\bip\b[^]*\b(?:contract|patents?|copyright|licen[cs]e|trademark|invention)\b/i], ["fitness/doms", /\bsore\b|\bdoms\b|\b(?:day|days|morning|hours) after\b|\bafter (?:the |my |a |an |each |every )?(?:\w+ )?(?:workout|training|gym|squats|run|exercise)\b/i], ["analysis/bounce-rate", /\b(?:pages?|sites?|website|visitors?|visits|newsletter|blog|shop|landing|traffic|mail|emails?|analytics)\b/i], ["look/spring-animation", /\b(?:animat\w*|motion|physics|stiffness|damping|easing|css|bounc\w*|ui|button|transition)\b/i], ["writing/organic-reach", /\b(?:reach|traffic|posts?|ads?|visitors|followers|seo|search|marketing)\b/i], ["analysis/reach", /\b(?:posts?|ads?|campaign|audience|impressions|followers|social|instagram|facebook|linkedin|tiktok|marketing)\b/i], ["image/macro-shot", /\b(?:photos?|pictures?|images?|lens|shots?|camera|close-?up|midjourney|photography)\b/i], ["look/font-weight", /\b(?:fonts?|typeface|css)\b|\b(?:bold|thin|light|heavy|regular) weight\b|\bweight \d{3}\b|\bweight (?:of|for) (?:the |my |our |all )?(?:\w+ )?(?:text(?! file)|headings?|headlines?|titles?|letters?)\b|\b(?:headings?|headlines?|titles?|letters?|text(?! file))\b[^.!?\n]{0,20}\bweight\b/i], ["backend/grpc", /\b(?:rpc|apis?|services?|backend|microservices?|protobuf|server)\b/i], ["feel/input-lag", /\b(?:games?|players?|controls?|controller|input|button|press|mouse|keyboard|jump)\b/i], ["frontend/props", /^(?!.*\bpropert(?:y|ies) of (?:undefined|null))/is], ["prompting/interview-prompt", /\binterview (?:me|prompt)|\bask me\b|questions/i], ["image/white-balance", /photo|picture|image|camera|light|lamp|yellow|blue|orange/i], ["backend/api-contract", /\bapis?\b|endpoint|backend|frontend|json|schema/i], ["office/slide-deck", /presentation|deck|\bslides?\b(?! (?:in|out|up|down|to|across|over|along|under|into)\b)/i], ["product/rice-score", /RICE|\b[Rr]ice score|prioriti[sz]/], ["mobile/cross-platform", /cross.?platform|platforms|android|iphone|ios\b|windows|mac\b|linux|both/i], ["fitness/taper", /\b(?:taper|race|marathon|competition|event|match|tournament)\b/i], ["fitness/personal-best", /\b(?:personal best|run(?:ning)?|race|squat|bench|deadlift|lift(?:ing)?|workout|gym|km|kg|marathon)\b/i], ["office/meeting-minutes", /\bmeetings?\b|\b(?:write|take|the|our) minutes\b/i], ["product/epic", /\b(?:epics|backlog|sprint|jira|user stor(?:y|ies)|stories|tickets?|roadmap)\b/i], ["teaching/warm-up-activity", /\b(?:warm-?up|class|lesson|students?|pupils?|teach\w*)\b/i]]);
/** "Because of big pictures" and "the menu covers everything" describe a cause or a fault. They need no question about size or scope. */
const EXACT = /\b(?:big|huge|large) (?:pictures?|images?|photos?|files?|videos?)\b|\b(?:covers?|hides?|breaks?|blocks?|deletes?|loses?|forgets?) (?:everything|the whole|the full)\b/i;
/** A number limits the result only with a measure behind it: "at 40 words", but not "for 3 offices". */
const MEASURE = "(?:%|:|/|[x×]\\s?\\d|(?:px|rem|em|percent|words?|char(?:acter)?s?|letters?|sentences?|lines?|paragraphs?|pages?|slides?|rows?|columns?|steps?|points?|bullets?|items?|examples?|questions?|options?|versions?|ideas?|variants?|frames?|fps|bpm|ms|milliseconds?|s|secs?|seconds?|mins?|minutes?|hours?|days?|k?m|cm|mm|k?g|ml|l|kb|mb|gb|degrees?|°c?|times|bars?|levels?)(?![a-z]))";
const LOOSE = new RegExp(`(?<![\\w.,])(?:\\d[\\d.,]*(?: \\d{3})*(?![\\d.,])|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\\w{3,5}teen|twenty|thirty|forty|fifty|sixty|hundred|dozen)(?![\\s-]?${MEASURE})(?!\\w)`, "gi");
export const LIMIT = /(?<![a-z])\d(?!d\b)|\b(?:so that|must|should|only|at (?:most|least)|until|without|except|instead|because|never|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w{3,5}teen|twenty|thirty|forty|fifty|sixty|hundred|dozen|up to|(?:no )?(?:longer|more|less|fewer|shorter) than|by (?:\w+day|tomorrow|tonight|noon|the end)|half|max(?:imum)?|min(?:imum)?|do not|don['’]t|done when|under|within)\b/i;
/** What a good prompt of this field usually says, for a prompt in which nothing else was found. */
export function checkOf(check, guess) {
  // Two guesses that point to different kinds of work: a question about software would be a shot in the dark.
  const [first, second] = [guess].flat(), soft = (a) => SOFT.has(groupId(a)), field = first === "prompting" || (second && soft(first) && !soft(second)) ? "" : first;
  const [question, ids] = check[field] ?? check[groupId(field)] ?? check[""]; return { question, ids }; }
/** From this score on, the best word for a description is right in about four of five prompts. Below it is mostly chance. Measured on 180 prompts. */
const NAMED = 17;
/** The word for what the prompt describes, beside its vague words: "The jump feels bad when I run off the edge" is Coyote time. Up to two ids, mostly none. */
export function described(text, terms, vague, near, taken = new Set()) {
  let rest = straight(text); for (const w of vague) rest = rest.replace(new RegExp(`(?<![a-z0-9])${escapeRe(w)}(?![a-z0-9])`, "gi"), " ");
  for (const t of terms) if (taken.has(t.id)) rest = rest.replace(new RegExp(nameRe(t).source, "gi"), " "); // What is named already needs no word.
  const mine = new Set(words(rest).map(stem)), shared = (t) => Math.max(...[t.def, t.plain, t.eg ?? "", t.eg2 ?? "", ...(t.say ?? "").split(";")].map((phrase) => new Set(words(phrase).map(stem).filter((w) => mine.has(w))).size)); // Two words must stand in one phrase: spread over several texts they are chance.
  const list = rank(rest, terms).map(({ d, s }) => ({ t: d.t, s: s * (near.includes(d.t.area) ? 1.15 : 0.8) })).filter(({ t }) => !taken.has(t.id) && !foreign(t.id, text)).sort((a, b) => b.s - a.s);
  const covered = (t) => { const all = new Set(words([t.term, t.def, t.plain, t.eg ?? "", t.say ?? "", ...t.aka].join(" ")).map(stem)); return [...mine].filter((w) => all.has(w)).length / mine.size; };
  // Checked on 92 prompts that the rule had not seen: a middle score needs three words in one phrase, or most of the prompt.
  const clear = ({ t, s }) => { const n = shared(t); return n > 2 || (n === 2 && (s >= NAMED + 3 || covered(t) >= 0.75)); };
  if (!list.length || list[0].s < NAMED) return [];
  return list.slice(0, 3).filter((x) => x.s >= NAMED - 2 && x.s >= list[0].s * 0.85 && clear(x) && (clear(list[0]) || shared(x.t) > 3)).slice(0, 2).map(({ t }) => t.id);
}
/** Is the text about software? The guessed field can be wrong, but nobody writes unit tests or a nightly import outside software. */
const softly = (text, field) => !field || (SOFT.has(groupId(field)) && !["image", "sound", "story"].includes(field)) || /\b(?:(?:unit|integration) tests?|(?:nightly|hourly) (?:import|export|sync|job)|memoryerror|out ?of ?memory(?:error|exception))\b/i.test(text);
/** The question for a problem that the text describes. It matters more than any vague word beside it: "a big table, and some rows are there twice". */
/** Fields where "sales dropped" or "counted twice after the join" is about numbers, and not about a game, a wall or a server. */
const NUMBERS = new Set(["analysis", "data", "finance", "office", "product", "sales", "backend", "ui", "frontend"]);
export function problemOf(typed, rows, field = "") {
  const text = straight(typed), row = rows.find((x) => (x[3] === "trouble" || (x[3] === "numbers" && (!field || NUMBERS.has(field))) || (x[3] === "symptom" && softly(text, field))) && new RegExp(`(?<![a-z0-9])(?:${x[0]})(?![a-z0-9])`, "i").test(text));
  return row ? { question: row[1], ids: row[2] } : null;
}
/** The open question of a prompt that has no vague word and sets no limit, or null. */
export function openAsk(typed, rows, start = null, field = "") {
  const text = straight(typed);
  const soft = softly(text, field);
  // A reply to a customer needs the rule and an offer, whatever numbers it names.
  const reply = !/\b(?:offer|instead|voucher|discount|automat\w*|function|api|page|app|table|scripts?|website|contract|invoice|error|crash(?:es)?|bug|password)\b/i.test(text) && rows.find((x) => x[3] === "reply" && new RegExp(`(?<![a-z0-9])(?:${x[0]})(?![a-z0-9])`, "i").test(text));
  if (reply) return { question: reply[1], ids: reply[2] };
  // A big task needs its questions, even when the text sets some limit.
  const task = rows.find((x) => x[3] === "task" && new RegExp(`(?<![a-z0-9])(?:${x[0]})(?![a-z0-9])`, "i").test(text));
  if (task) return { question: task[1], ids: task[2] };
  const problem = problemOf(text, rows, field); if (problem) return problem;
  // An error report is long and full of numbers, and still lacks the case that causes it.
  const wish = /^\s*(?:please |can you |could you )?(?:add|build|create|make|write|implement|show|list|design|plan|generate|explain|handle|send)\b|\b(?:i|we|users?|they|customers?|players?) (?:need|want|would like)s?\b/i.test(text);
  // "I want to log in but the server crashes" reports a fault all the same.
  const report = (/^\s*(?:please |can you |could you )?(?:add|build|create|make|write|implement|show|list|design|plan|generate|explain|handle)\b/i.test(text) ? /\bbut\b|\w(?:error|exception)\b/i : /\b(?:but|fix(?:ed)?|help)\b|\w(?:error|exception)\b|[:.,] *(?:the|my|it|i|we|request)\b|\band (?:then )?(?:it|the \w+) (?:crash|fail|freez|hang)/i).test(text);
  const bug = (!wish || report) && (!field || SOFT.has(groupId(field))) && !/\b(?:(?:i|we) expected|expected (?:result|behaviou?r)|should (?:have|show|be|return|make|open|happen))\b/i.test(text) && rows.find((x) => x[3] === "bug" && new RegExp(`(?<![a-z0-9])(?:${x[0]})(?![a-z0-9])`, "i").test(text));
  if (bug) return { question: bug[1], ids: bug[2] };
  // "An offer for 3 offices" is still a short wish. In a longer text a number is a detail that somebody thought about.
  const thin = text.trim().split(/\s+/).length <= 12 && !text.includes(":");
  if (LIMIT.test(text.replace(/\b\d+ (?:lines|files)\b/g, "").replace(LOOSE, (n) => (thin ? " " : n))) || text.split(/\s+/).length > 25 || /^\s*(?:why|what|how|when|where|which|who|does|do|did|is|are|was)\b/i.test(text)) return null;
  const hits = rows.filter((x) => !["bug", "reply", "task", "symptom", "trouble", "numbers"].includes(x[3])).filter((x) => !x[3] || soft).map(([verb, question, ids]) => ({ at: text.search(new RegExp(`(?<![a-z0-9])(?:${verb})(?![a-z0-9])`, "i")), question, ids })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at);
  const row = start && (start[field] ?? start[groupId(field)] ?? start[""]), ofField = row && { question: row[0], ids: row[1] };
  // A contract for a musician and a menu with sound settings are no sounds.
  if (field === "sound" && start && /^\s*(?:please )?(?:add|build|create|make|write|design) (?:(?:me|us|a|an|the|my|our|simple|short|new) )*(?:contract|invoice|menu|settings|page|(?:web)?site|app|e-?mail|letter|button)s?\b(?! (?:music|sounds?|songs?|jingle|melody|loop|click))/i.test(text)) return hits[0] ?? { question: start[""][0], ids: start[""][1] };
  // "Write a newsletter" needs a reader, not a list of parts.
  if (hits[0]?.ids[0] === "prompting/acceptance-criteria" && ofField && (field === "look" || (["image", "sound", "writing", "office", "teaching"].includes(field) && !/\b(?:(?:web)?sites?|apps?|games?|tools?|bots?|plugins?|shops?)\b/i.test(text.slice(hits[0].at).split(/\s+/).slice(1, 5).join(" "))))) return ofField;
  if (hits[0] || !start || text.trim().split(/\s+/).length > 12) return hits[0] ?? null;
  // Colors alone do not make a text about design: yellow leaves need no page.
  if (field === "look" && !/\b(?:pages?|(?:web)?sites?|apps?|screens?|designs?|logos?|layouts?|posters?|buttons?|menus?|headers?|cards?|flyers?|brand\w*|ui|theme|palette|fonts?|styles?|website|shop|banners?|icons?)\b/i.test(text)) return start[""] ? { question: start[""][0], ids: start[""][1] } : null;
  return ofField;
}
/** Look through a real prompt: vague words, dictionary words already used, and the fields it may be about. */
/** Phones type a curly apostrophe, the patterns know the straight one. The length stays. */
const straight = (text) => text.replace(/[’‘]/g, "'");
/** The prompt with the material taken out that the person hands over: "from this list: fixed login bug, faster search." Its words are no wishes. Same length, so that places stay. */
export const ownWords = (text) => text.replace(/(?<=\b(?:release notes|change ?log|summar(?:y|i[sz]e)|user stor(?:y|ies)|acceptance criteria)\b(?=[^:.!?\n]{0,60}:)[^:.!?\n]{0,40}\b(?:this|these|following|below|list|notes|story|summary|changes|commits)\b[^:.!?\n]{0,30}: *|\b(?:this|these) (?:summary|story|changelog|release notes): *)[^\n]*?(?=[.!?](?:\s|$)|\n|$)/gi, (x) => (/^\s*(?:please |then )?(?:make|keep|use|it|write|add|the \w+ (?:should|must))\b|\b(?:it|they|this|text|summary|page) (?:should|must|has to|needs? to)\b/i.test(x) ? x : " ".repeat(x.length)));
/** Something new has no code yet that could be hard to change. */
/** Parts of software. "Keep it simple" beside them means a small first version, whatever field the rest of the text sounds like. */
const BUILT = /\b(?:buttons?|endpoints?|apis?|apps?|websites?|logins?|exports?|imports?|webhooks?|features?|functions?|screens?|checkout|sign.?up|settings page|dashboards?)\b/i;
const NEWLY = /^\s*(?:(?:please|can you|could you|help me|let's|lets|i want to|we want to|i need to|we need to|i want you to) )*(?:(?:add|build|create|implement|develop|program|code)\b(?! (?:is|are|was|(?:\w+ )?(?:fails?|failed|broke|breaks|review)|it|this|that|the)\b)|(?:write|make|set up|setup|(?:i|we) (?:need|want|would like)) (?:me |us )?(?:an?|some)\b)/i;
export function review(typed, terms, vagueRows, own = []) {
  const text = straight(typed), wish = ownWords(text);
  const fields = fieldsOf(text, terms, own), plays = PLAYS.test(text) || groupId(fields[0]) === "games";
  const vague = vagueRows.flatMap(([pattern, question, ids, by]) => {
    // "Nicer" for a button and for an email in one prompt are two findings.
    const rows = new Map();
    for (const m of wish.matchAll(new RegExp(`(?<![a-z0-9])(?:${pattern})(?![a-z0-9])`, "gi"))) { if (EXACT.test(text.slice(Math.max(0, m.index - 24), m.index + m[0].length + 24)) && /^(?:big|huge|large|everything|whole|full)$/i.test(m[0])) continue; if (clear(text, m.index, m[0])) continue; const thing = by ? thingAt(text, m.index, m[0].length, plays) : null, own = thing?.map((k) => (by[k] ? k : by[wide(k)] ? wide(k) : "")).find(Boolean) ?? "", row = rows.get(own) ?? { found: [], question, ids, by, thing: own ? thing : null, first: NEWLY.test(text) && /^(?:simple|easy)$/i.test(m[0]) && !/^ (?:button|icon|logo|design|layout)s?\b/i.test(text.slice(m.index + m[0].length)), built: BUILT.test(text) && /(?:keep|make|do|leave) (?:it|this|that|everything) (?:very |really |as )?$|[,.;] ?$/i.test(text.slice(0, m.index)) }; if (!row.found.includes(m[0].toLowerCase())) row.found.push(m[0].toLowerCase()); rows.set(own, row); }
    return [...rows.values()];
  });
  const near = fields.slice(0, 4), nick = (t) => !near.includes(t.area) && t.aka.some((a) => /^[a-z]{3,12}$/.test(a)) && !nameRe({ term: t.term, aka: t.aka.filter((a) => !/^[a-z]{3,12}$/.test(a)) }).test(text);
  const plain = (t) => { const names = [t.term, ...t.aka], mine = names.filter((n) => PLAIN.has(n.toLowerCase())); if (!mine.length) return false; const [term, ...aka] = names.filter((n) => !mine.includes(n)); if (term && nameRe({ term, aka }).test(text)) return false; return !fieldsOf(mine.reduce((x, n) => x.replace(new RegExp(`\\b${escapeRe(n)}s?\\b`, "gi"), " "), text), terms, own).slice(0, 3).includes(t.area); };
  const used = terms.filter((t) => nameRe(t).test(text) && (ONLY.get(t.id)?.test(text) ?? true) && !nick(t) && !plain(t) && !(t.id === "analysis/reach" && !REACH.test(text))).map((t) => t.id);
  // "Better" says the least, so its advice stands last.
  const says = (v) => GENERAL.test(v.found[0]) || /^(?:fix it|make it work)$/.test(v.found[0]); vague.sort((x, y) => says(x) - says(y));
  // "Floaty" already says what is wrong with the jump, so "better" needs no advice of its own.
  const exact = vague.some((v) => /^(?:floaty|punchy|clunky|bouncy|juicy|laggy|blurry)$/i.test(v.found[0])), rows = exact ? vague.filter((v) => !v.found.every((w) => /^(?:better|improved?|nicer?|good)$/i.test(w))) : vague;
  return { vague: rows.map((v) => (used.includes("product/epic") ? { ...v, found: v.found.filter((w) => w !== "epic") } : v)).filter((v) => v.found.length), used: used.filter((id) => { const name = terms.find((t) => t.id === id).term.toLowerCase(); return !vague.some((v) => v.found.some((w) => w.toLowerCase() === name && w !== "epic")); }), taken: new Set(used), fields, english: english(text, terms) };
}

/** Is it one of the names with one letter wrong? "Kering", "golde hour". */
const slip = (typed, d) => typed.length > 4 && d.names.some((n) => n[0] === typed[0] && Math.abs(n.length - typed.length) < 2 && (distance(typed, n) < 2 || swapped(typed, n)));
/** Find the proper word from a plain-language description. `only` limits the answers to some of the words. Words from the `own` fields come first when it is close. */
export function search(query, terms, limit = 40, only = null, own = []) {
  query = query.replace(/^\s*(?:what(?:'s| is| are| does)|meaning of|define|explain)\s+(?:(?:an?|the)\s+)?(?=\S)/i, "").replace(/\s+(?:mean|means)\s*\?*\s*$/i, "");
  query = query.replace(/\b(do|does|did|ca|wo|is|are|was|could|should|would|has|have)nt\b/gi, "$1n't"); // "dont pay" is typed as often as "don't pay".
  const typed = norm(query), found = new Map(); if (!typed) return [];
  for (const { d, s } of rank(query, terms)) found.set(d, own.includes(d.t.area) ? s * 1.15 : s);
  // A typed name wins over a description: exact, then beginning of a name.
  for (const d of indexOf(terms).docs) { const bonus = d.names[0] === typed ? 2000 : d.names.includes(typed) ? 1000 : d.rel.includes(typed) ? 700 : d.names.some((n) => n.startsWith(typed)) ? 500 : slip(typed, d) ? 300 : 0; if (bonus) found.set(d, (found.get(d) ?? 0) + bonus); }
  return [...found].filter(([d]) => !only || only(d.t)).sort((a, b) => b[1] - a[1]).slice(0, limit).map(([d]) => d.t);
}

/** Joins the progress of two devices. For each word the state with more reviews wins, everything else comes from the device used last. */
export function merge(a, b) {
  const [last, other] = (a.at ?? 0) >= (b.at ?? 0) ? [a, b] : [b, a], main = last.track ? last : other, cards = { ...other.cards };
  for (const [id, c] of Object.entries(last.cards)) if (!cards[id] || (c.n ?? 0) >= (cards[id].n ?? 0)) cards[id] = c;
  // "Did you only guess it?" on the last device: the word waits for practice again, so the card of the skip round on the other one is out of date.
  for (const id of last.picked) if (!last.cards[id] && cards[id]?.n === 1 && cards[id].box === 3 && !other.log.some((e) => e.id === id)) delete cards[id];
  const log = new Map([...other.log, ...last.log].map((e) => [`${e.d} ${e.id}`, e])), [x, y] = [last.day, other.day];
  return {
    ...last, track: main.track, minutes: main.minutes, areas: main.areas, cards,
    // A word that was taken off the list on the last device does not come back from the other one.
    picked: [...new Set([...last.picked, ...other.picked.filter((id) => !last.dropped.includes(id))])].filter((id) => !cards[id]),
    off: Object.fromEntries([...Object.entries(other.off ?? {}), ...Object.entries(last.off ?? {})].sort((p, q) => Math.abs(p[1]) - Math.abs(q[1]))),
    own: Object.fromEntries([...Object.entries(other.own ?? {}), ...Object.entries(last.own ?? {})].sort((p, q) => p[1].at - q[1].at)),
    used: Object.fromEntries([...Object.entries(other.used ?? {}), ...Object.entries(last.used ?? {})].sort((p, q) => p[1][0] - q[1][0])),
    notes: { ...other.notes, ...last.notes }, mine: { ...other.mine, ...last.mine }, fixed: [...other.fixed.filter((k) => !last.fixed.includes(k)), ...last.fixed],
    log: [...log.values()].sort((p, q) => p.d - q.d),
    day: !x || !y ? x ?? y : x.start !== y.start ? (x.start > y.start ? x : y) : { start: x.start, count: Math.max(x.count, y.count), spent: Math.max(x.spent, y.spent) },
  };
}

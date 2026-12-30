import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { apply, current } from "./version.mjs";
import { OBJECTS } from "./data/tasks.js";
import { AREAS, TERMS, addPhrases, byId, setOwn, slug } from "./data/index.js";
import { PLAYBOOKS } from "./data/playbooks.js";
import { VAGUE, CHECK } from "./data/vague.js";
import second from "./data/second.js";
import { pairsOf, PAIRS } from "./data/pairs.js";
import { near, NEAR } from "./data/near.js";
import { SETS } from "./data/groups.js";
import { SCENES } from "./data/scenes.js";
import { PHOTOS } from "./data/photos.js";
import { DIAGRAMS, diagram } from "./data/diagrams.js";
import tips from "./data/tips.js";
import also from "./data/also.js";
import { DEMOS, kit } from "./demos.js";
import FIRST from "./data/first.js";
import { EVERYDAY, shares, checkOf, described, problemOf, weak, words, newToday, LIMIT, openAsk, spelled, norm, fieldsOf, writingTask, sessionSeconds, writesFor, advise, asCases, reindex, unlisted, countUsed, rewrite, merge, listed, suggest, logAnswer, lookBack, cues, cueFor, hardWords, hint, picture, MINUTES, newPerDay, secondsFor, countToday, grade, stepsFor, buildSession, unsorted, knewIt, matches, mentions, checkPrompt, review, search, startOfDay, DAY } from "./core.js";

const NOW = new Date(2026, 11, 25, 15).getTime();

test("content is complete and consistent", () => {
  assert.equal(byId.size, TERMS.length, "duplicate ids");
  for (const t of TERMS) {
    for (const k of ["term", "plain", "def", "precise", "eg", "why", "vague", "trap"]) assert.ok(t[k]?.length > 2, `${t.id}: ${k}`);
    assert.ok([1, 2, 3].includes(t.level), t.id);
    assert.ok(!mentions(t.plain, t), `${t.id}: situation gives the word away`);
    assert.ok(checkPrompt(t.precise, t).every((c) => c.ok), `${t.id}: model prompt fails its own check`);
    if (t.demo) assert.ok(DEMOS[t.demo], `${t.id}: demo ${t.demo}`);
  }
  for (const a of AREAS) assert.ok(TERMS.filter((t) => t.area === a.id).length >= 20, a.id);
  assert.equal(new Set(TERMS.map((t) => t.term)).size, TERMS.length, "the same word in two areas");
  const used = new Set(TERMS.map((t) => t.demo));
  for (const d of Object.keys(DEMOS)) assert.ok(used.has(d), `unused demo ${d}`);
});
test("every tip belongs to one word of the short lists", () => {
  const seen = new Set();
  for (const l of tips.trim().split("\n")) {
    const [term, vague, trap, ...rest] = l.split("|"), t = TERMS.find((x) => x.term === term);
    assert.ok(t && vague && trap && !rest.length && !seen.has(term), l); seen.add(term);
    assert.deepEqual([t.vague, t.trap], [vague, trap], `${term} already has its own tip`);
    assert.ok(!mentions(vague, t), `${term}: the vague prompt already names it`);
  }
});
test("offline copy lists the current files", () => {
  const sw = readFileSync(new URL("sw.js", import.meta.url), "utf8");
  assert.ok(apply(sw, current()) === sw, "run: node version.mjs");
});
test("demos draw at every setting and never show the word they ask for", () => {
  for (const t of TERMS.filter((x) => x.demo)) {
    const d = DEMOS[t.demo], said = [];
    const g = new Proxy({}, { get: (_, k) => (k === "fillText" ? (s, x, y) => { said.push(s); assert.ok(Number.isFinite(x + y), t.id); } : k === "measureText" ? (s) => ({ width: s.length * 7 }) : k === "createRadialGradient" || k === "createLinearGradient" ? () => ({ addColorStop() {} }) : (...a) => assert.ok(a.flat().every((n) => typeof n !== "number" || Number.isFinite(n)), `${t.id}: ${String(k)} ${a}`)), set: () => true });
    const k = kit(g, { ink: "#000", mute: "#000", line: "#000", soft: "#000", card: "#000", blue: "#000", red: "#000" });
    for (const pickValue of [(x) => x[5], (x) => x[2], (x) => x[3]]) for (let i = 0; i < (d.dur ? 12 : 1); i++) d.draw(k, (d.dur * i) / 12, Object.fromEntries(d.p.map((x) => [x[0], pickValue(x)])));
    // One letter chunks are pictures of letters, not words.
    for (const s of said.filter((x) => x.length > 1)) assert.ok(!mentions(s, t), `${t.id}: demo says "${s}"`);
  }
});
test("a demo used as a question fits one word and does not name it", () => {
  const quiz = TERMS.filter((t) => t.quiz);
  assert.equal(new Set(quiz.map((t) => t.demo)).size, quiz.length);
  for (const t of quiz) { const d = DEMOS[t.demo]; for (const s of [d.task, ...d.p.map((x) => x[1])]) assert.ok(!mentions(s, t), `${t.id}: "${s}"`); assert.ok(cues(t).some((c) => c.kind === "demo"), t.id); }
});
test("the last seven days are summed up from the log", () => {
  const card = (box) => ({ box }), at = (n) => NOW - n * DAY; let log = [];
  const add = (id, ok, before, after, now) => { log = logAnswer(log, id, ok, before && card(before), card(after), now); };
  add("old", true, 3, 4, at(9)); add("a", true, 3, 4, at(5)); add("b", true, 3, 4, at(4)); add("n", false, 0, 1, at(4)); add("b", false, 4, 2, at(2)); add("c", false, 2, 1, at(2)); add("c", true, 1, 2, at(1)); add("d", false, 2, 1, NOW);
  assert.ok(!log.some((e) => e.id === "old"));
  assert.deepEqual(lookBack(log, NOW), { days: 5, started: 1, asked: 6, right: 3, known: ["a"], slipping: ["b", "d"] });
  add("d", true, 2, 3, NOW + 1000);
  assert.deepEqual([lookBack(log, NOW).right, lookBack(log, NOW).asked, lookBack(log, NOW).slipping], [4, 6, ["b"]]);
  assert.equal(lookBack(log, at(-30)).asked, 0);
});
test("every word has a second example", () => {
  for (const t of TERMS) assert.ok(t.eg2, t.id);
  const all = TERMS.flatMap((t) => [t.eg, t.eg2]).filter(Boolean);
  assert.equal(new Set(all).size, all.length, "no example belongs to two words");
  assert.equal(second.trim().split("\n").length, TERMS.filter((t) => t.eg2).length);
});
test("playbooks link to real words", () => {
  for (const p of PLAYBOOKS) for (const s of p.steps) { assert.equal(s.length, 5); for (const id of s[4]) assert.ok(byId.has(id), `${p.id}: ${id}`); }
});
test("scheduling", () => {
  assert.equal(grade(undefined, true, "beginner", NOW).box, 1);
  assert.equal(grade(undefined, true, "engineer", NOW).box, 3);
  assert.deepEqual(grade({ box: 5 }, false, "engineer", NOW), { n: 6, miss: 1, box: 3, due: startOfDay(NOW + DAY) });
  assert.equal(grade({ box: 1 }, false, "beginner", NOW).box, 1);
  assert.equal(grade({ box: 3 }, true, "beginner", NOW, true).box, 3);
  assert.equal(grade(undefined, true, "engineer", NOW, true).box, 1);
  assert.equal(grade({ box: 6 }, true, "beginner", NOW).box, 6);
  assert.equal(grade(undefined, true, "beginner", NOW).due, startOfDay(NOW + DAY));
});
test("words missed twice are hard until they are known", () => {
  let c = grade(undefined, false, "beginner", NOW); assert.equal(c.miss, 0, "a first guess is no mistake");
  c = grade(c, false, "beginner", NOW); assert.deepEqual(hardWords({ a: c }), []);
  c = grade(c, false, "beginner", NOW); assert.deepEqual(hardWords({ x: { box: 1 }, b: { box: 2, miss: 5 }, a: c }), ["b", "a"]);
  for (let i = 0; i < 3; i++) c = grade(c, true, "beginner", NOW);
  assert.equal(c.miss, 2); assert.deepEqual(hardWords({ a: c }), []);
});
test("tracks get different exercises", () => {
  assert.deepEqual(stepsFor(undefined, "beginner"), ["choose", "reveal"]);
  assert.deepEqual(stepsFor(undefined, "engineer"), ["type", "write", "reveal"]);
});
test("every word has several different questions that do not give it away", () => {
  for (const t of TERMS) {
    const all = cues(t);
    assert.ok(all.length >= 2, `${t.id}: only one question`);
    for (const c of all) assert.ok(!mentions(c.text, t), `${t.id}: ${c.kind} gives the word away`);
    assert.notEqual(cueFor(t, undefined, false).kind, cueFor(t, undefined, true).kind, t.id);
    for (const track of ["beginner", "engineer"]) for (const pattern of [[1], [0], [1, 0], [1, 1, 0]]) {
      let card, before = cueFor(t, card, false).text + cueFor(t, card, false).kind;
      for (let i = 0; i < 8; i++) { card = grade(card, !!pattern[i % pattern.length], track, NOW); const now = cueFor(t, card, false).text + cueFor(t, card, false).kind; assert.notEqual(now, before, `${t.id}: ${track} gets the same question twice in a row`); before = now; }
    }
  }
  assert.equal(hint(byId.get("feel/coyote-time")), "C····· T···".replace("T", "t"));
});
test("new words have a daily share, picked words come first", () => {
  const st = { track: "beginner", areas: ["ui"], cards: {}, picked: ["finance/vat"], day: null };
  assert.ok(buildSession(TERMS, st, NOW).includes("finance/vat"));
  st.day = { start: startOfDay(NOW), count: newPerDay(10) };
  assert.equal(buildSession(TERMS, st, NOW).length, 0);
  assert.equal(buildSession(TERMS, st, NOW, true).length, newPerDay(10));
  assert.equal(buildSession(TERMS, st, NOW + DAY).length, newPerDay(10));
});
test("practice fits the daily time, repeats come before new words, nothing piles up", () => {
  const time = (ids, st) => sessionSeconds(ids.map((id) => byId.get(id)), st);
  for (const track of ["beginner", "engineer"]) for (const minutes of MINUTES) {
    const st = { track, minutes, areas: AREAS.map((a) => a.id), cards: {}, picked: [], day: null };
    let worst = 0;
    for (let d = 0; d < 120; d++) {
      const now = NOW + d * DAY, ids = buildSession(TERMS, st, now), due = TERMS.filter((t) => st.cards[t.id]?.due <= now);
      assert.ok(time(ids, st) <= minutes * 60, `${track} ${minutes}: day ${d} is too long`);
      if (due.some((t) => !ids.includes(t.id))) assert.ok(ids.filter((id) => !st.cards[id]).length <= 1, "at most one new word while repeats wait");
      worst = Math.max(worst, ...due.map((t) => (now - st.cards[t.id].due) / DAY));
      const task = writingTask(ids, st); let writes = writesFor(minutes);
      ids.forEach((id, i) => { const card = st.cards[id], write = stepsFor(card, track, !writes).includes("write"); if (write) writes--; st.day = countToday(st, byId.get(id), card, now, !write, id === task); st.cards[id] = grade(card, (i + d) % 5 !== 0, track, now); });
      assert.deepEqual(buildSession(TERMS, st, now), [], `${track} ${minutes}: day ${d} is finished after one practice`);
    }
    assert.ok(worst <= 5, `${track} ${minutes}: a word came ${worst} days late`);
    assert.ok(Object.keys(st.cards).length > minutes * 3, `${track} ${minutes}: only ${Object.keys(st.cards).length} words started`);
  }
});
test("a speed round asks unseen words of each area, the most used first, and spreads the known ones", () => {
  const state = { areas: ["feel", "ui"], cards: {}, picked: [] }, all = unsorted(TERMS, state), now = new Date(2026, 0, 5, 12).getTime();
  assert.equal(all.length, TERMS.filter((t) => state.areas.includes(t.area)).length);
  assert.deepEqual(all.slice(0, 4).map((t) => t.area), ["feel", "ui", "feel", "ui"]);
  const feel = all.filter((t) => t.area === "feel"); assert.ok(feel.every((t, i) => !i || feel[i - 1].use >= t.use));
  state.cards[all[0].id] = knewIt({}, now); state.picked.push(all[1].id);
  assert.ok(!unsorted(TERMS, state).some((t) => t === all[0] || t === all[1]));
  const cards = {}; for (const t of all.slice(0, 94)) cards[t.id] = knewIt(cards, now);
  const days = Object.values(cards).map((c) => c.due), most = Math.max(...days.map((d) => days.filter((x) => x === d).length));
  assert.equal(most, 2); assert.ok(days.every((d) => d >= now + 13 * DAY && d <= now + 61 * DAY));
  assert.equal(buildSession(TERMS, { track: "engineer", areas: ["feel"], cards: { "feel/juice": knewIt({}, now) }, picked: ["ui/modal"].filter((id) => byId.has(id)) }, now).includes("feel/juice"), false);
});
test("the most useful words of an area come first", () => {
  for (const a of AREAS) {
    const list = TERMS.filter((t) => t.area === a.id && t.first >= 0).sort((x, y) => x.first - y.first);
    assert.equal(list.length, FIRST[a.id].length, `${a.id}: a word to learn first is missing or listed twice`);
    assert.ok(list.length >= 12 && list.every((t) => t.level < 3) && list.filter((t) => t.level === 2).length >= 5, a.id);
    for (let i = 1; i < list.length; i++) assert.ok(!pairsOf(list[i]).some((p) => p.a === list[i - 1] || p.b === list[i - 1]), `${list[i].id} follows a similar word`);
    const st = { track: "beginner", minutes: 10, areas: [a.id], cards: {}, picked: [], day: null };
    assert.deepEqual(buildSession(TERMS, st, NOW).slice(0, 4), list.slice(0, 4).map((t) => t.id));
    // Whoever builds software knows its basic words, but not those of a game or a photo.
    const craft = ["prompting", "agents", "quality", "backend", "data", "cloud", "security", "frontend", "mobile"].includes(a.id);
    assert.equal(buildSession(TERMS, { ...st, track: "engineer" }, NOW)[0], (craft ? list.find((t) => t.level === 2 && !EVERYDAY.has(t.id)) : list[0]).id);
  }
});
test("the first hint is a picture that does not give the word away", () => {
  const with_ = TERMS.filter((t) => picture(t));
  assert.ok(with_.length > TERMS.length * 0.9, `only ${with_.length} words have a picture`);
  for (const t of with_) assert.ok(!mentions(picture(t), t), `${t.id}: ${picture(t)}`);
  assert.equal(picture(byId.get("people/gdpr")), "");
  assert.equal(picture(byId.get("feel/hitstop"), "Street Fighter hitstop"), "Street Fighter _____");
  assert.equal(picture(byId.get("feel/hitstop"), "Hitstop"), picture(byId.get("feel/hitstop")), "a note that is only the word does not help");
});
test("other right answers count, but never for two words of one area", () => {
  const list = also.trim().split("\n");
  assert.equal(TERMS.filter((t) => t.also.length).length, list.length, "every line of also.js names a word");
  for (const t of TERMS) for (const a of t.also) for (const o of TERMS) if (o !== t && o.area === t.area) assert.ok(!matches(a, o), `${a}: ${t.id} or ${o.id}`);
  for (const [answer, id] of [["the Socratic method", "teaching/socratic-questioning"], ["a haptic feedback", "feel/haptics"], ["A/B test", "writing/a-b-test"]]) assert.ok(matches(answer, byId.get(id)), answer);
  assert.ok(!matches("the", byId.get("feel/hitstop")));
});
test("session mixes areas and puts due words in", () => {
  const cards = { "feel/hitstop": { box: 1, due: NOW - DAY }, "feel/juice": { box: 2, due: NOW + DAY } };
  const s = buildSession(TERMS, { track: "beginner", areas: ["feel", "ui", "backend"], cards }, NOW);
  assert.ok(s.includes("feel/hitstop") && !s.includes("feel/juice"));
  assert.equal(s.length, 6);
  assert.ok(new Set(s.map((i) => i.split("/")[0])).size >= 2);
  const e = buildSession(TERMS, { track: "engineer", areas: ["backend"], cards: {} }, NOW);
  assert.ok(e.every((i) => byId.get(i).level === 2));
});
test("answers accept typos and aliases, not wrong words", () => {
  const t = byId.get("feel/hitstop");
  for (const a of ["Hitstop", "hit stop", "hitstp", "hit pause"]) assert.ok(matches(a, t), a);
  for (const a of ["", "knockback", "shake"]) assert.ok(!matches(a, t), a);
  assert.ok(!matches("authentication", byId.get("security/authorization")));
  assert.ok(!matches("authorization", byId.get("security/authentication")));
  for (const [a, id] of [["unsupervised learning", "ml/supervised-learning"], ["dependent variable", "research/independent-variable"], ["denormalization", "data/normalization"]]) assert.ok(!matches(a, byId.get(id)), a);
  assert.ok(matches("supervized learning", byId.get("ml/supervised-learning")));
});
test("confusable pairs have a case for each word that does not name it", () => {
  for (const p of PAIRS) {
    assert.ok(p.a && p.b && p.a !== p.b && p.diff && p.cases.length === 2, `${p.a?.term} / ${p.b?.term}: ${p.diff}`);
    for (const c of p.cases) for (const t of [p.a, p.b]) assert.ok(c && !mentions(c, t), `${t.term}: ${c}`);
  }
});
test("a neighbouring word outside the dictionary gets an explanation and is not accepted", () => {
  for (const { t, words, note } of NEAR) {
    assert.ok(t && note, words.join());
    for (const w of words) { assert.ok(!matches(w, t), `${w} is accepted for ${t.term}`); assert.ok(!TERMS.some((x) => matches(w, x)), `${w} is in the dictionary`); }
  }
  const t = byId.get("analysis/distribution");
  assert.match(near(t, "a Histogram"), /is the chart/);
  assert.equal(near(t, "banana"), "");
});
test("scenes offer words that help and words that do not, and the better prompt uses the first ones", () => {
  assert.equal(new Set(SCENES.map((x) => x.key)).size, SCENES.length);
  for (const { area, vague, good, bad, better } of SCENES) {
    const ids = [...good, ...bad].map(([id]) => id); assert.ok(AREAS.some((a) => a.id === area), area);
    assert.ok(good.length >= 3 && good.length <= 4 && bad.length === 3 && new Set(ids).size === ids.length, vague);
    for (const [id, why] of [...good, ...bad]) assert.ok(byId.has(id) && why && !mentions(vague, byId.get(id)), `${id}: ${vague}`);
    for (const [id] of good) assert.ok(mentions(better, byId.get(id)), `${id} is not in: ${better}`);
  }
  for (const a of AREAS) assert.ok(SCENES.some((x) => x.area === a.id), `no scene for ${a.id}`);
});
test("groups have three or four words, each with a line and a case that names none of them", () => {
  const all = SETS.flatMap((g) => g.cases); assert.equal(new Set(all).size, all.length);
  for (const { words, notes, cases } of SETS) {
    assert.ok(words.length >= 3 && words.length <= 4 && new Set(words).size === words.length, cases[0]);
    words.forEach((t, i) => assert.ok(t && notes[i] && cases[i], `${notes[i]} ${cases[i]}`));
    for (const c of cases) for (const t of words) assert.ok(!mentions(c, t), `${t.term}: ${c}`);
  }
});
test("every word has a usage from 1 to 5", () => { for (const t of TERMS) assert.ok([1, 2, 3, 4, 5].includes(t.use), t.id); });
test("every word has a demo, a diagram or a photo", () => {
  for (const t of TERMS) { assert.equal(t.diagram, DIAGRAMS.has(t.term), t.term); assert.equal(t.shows, !!DIAGRAMS.get(t.term)?.quiz, t.term); assert.ok(t.demo || t.diagram || t.photo, t.term); }
});
test("diagrams draw, belong to a word without a demo, and do not name it", () => {
  for (const [name, { quiz, lines }] of DIAGRAMS) {
    const t = TERMS.find((x) => x.term === name); assert.ok(t && !t.demo, name);
    const svg = diagram(name, t.def); assert.ok(!/NaN|undefined/.test(svg), name);
    const labels = [...svg.matchAll(/<text[^>]*>([^<]*)/g)].map((m) => m[1]).join(" ");
    if (quiz) assert.ok(!mentions(labels, t), `${name}: ${labels}`);
    assert.ok(lines.length > 2, name);
  }
});
test("photos exist, are free to use, credited, and their question does not name the word", () => {
  for (const [name, p] of PHOTOS) {
    const t = TERMS.find((x) => x.term === name); assert.ok(t && !t.demo && !t.diagram, name);
    assert.ok(existsSync(new URL(`photos/${p.file}`, import.meta.url)), p.file);
    assert.match(p.licence, /^(CC0|Public domain|CC BY(-SA)? \d)/, name); assert.match(p.link, /^https?:/, name); assert.match(p.page, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/, name);
    assert.ok(p.author && p.look && +p.w && +p.h, name); assert.ok(!mentions(p.ask, t), name);
  }
});
test("prompt review", () => {
  for (const [p, q, base, by = {}] of VAGUE) { const ids = [...base, ...Object.values(by).flatMap(([ask, list]) => { assert.ok(ask.endsWith("?") || ask.endsWith(".")); return list; })]; for (const k of Object.keys(by)) assert.ok(AREAS.some((a) => a.id === k || slug(a.group) === k) || OBJECTS.some(([, keys]) => keys[0] === k), k); assert.doesNotThrow(() => new RegExp(p)); assert.ok(q.endsWith("?") || q.endsWith(".")); for (const id of ids) assert.ok(byId.has(id), id); }
  const r = review("Make the combat more satisfying. The page jumps when the image loads.", TERMS, VAGUE);
  assert.ok(r.vague.some((v) => v.found.includes("satisfying") && advise(v, "feel").ids.includes("feel/hitstop")));
  assert.ok(r.fields.length === AREAS.length && r.fields.slice(0, 4).includes("frontend"), r.fields.slice(0, 4).join());
  const fit = suggest("Make the combat more satisfying. The page jumps when the image loads.", TERMS, "frontend", r.taken);
  assert.ok(fit.includes("frontend/layout-shift") && fit.length <= 6 && fit.every((id) => id.startsWith("frontend/")), fit.join());
  assert.ok(!suggest("The page jumps when the image loads.", TERMS, "frontend", new Set(["frontend/layout-shift"])).includes("frontend/layout-shift"));
  assert.deepEqual(["Zrychli mi prosím tu stránku, je pomalá a skáče", "refactor OrderRepository.cs to use EF Core IQueryable instead of raw SqlConnection", "Make it better"].map((x) => review(x, TERMS, VAGUE).english), [false, true, true]);
  const ok = review("Add hitstop of 80 ms on sword hits.", TERMS, VAGUE);
  assert.deepEqual([ok.vague.length, ok.used], [0, ["feel/hitstop"]]);
  assert.ok(!review("Put them each in a row", TERMS, VAGUE).used.includes("sound/leitmotif"));
});
test("the word list in an answer of an AI", () => {
  const answer = "Here is the scope of your card:\n\nFinal prompt: add a toast.\n\n- **Hitstop**: a short freeze\n* Layout shift: content jumps\n3. Coyote Time – late jumps\n| Knockback | pushes away |\n- `Skeleton screens` (loading)\n- Hitstop: again\n- Unknown thing: no";
  assert.deepEqual(listed(answer, TERMS), ["feel/hitstop", "frontend/layout-shift", "feel/coyote-time", "feel/knockback", "ui/skeleton-screen"]);
  const both = ["frontend/layout-shift", "ui/skeleton-screen"];
  for (const text of ["Term\tMeaning\nLayout shift\tx\nSkeleton screen\ty", "| Term | Meaning |\n|---|---|\n| **Layout shift** | x |\n| Skeleton screen | y |", "### Layout shift\nx\n### Skeleton screen\ny", "- [ ] Layout shift / CLS → x\r\n- [x] Skeleton screens = y", "Scope: one page\nContext: shop\n\n**Professional terms used:**\n- Layout shift\n- Skeleton screen"]) assert.deepEqual(listed(text, TERMS), both, text);
  assert.deepEqual(listed("- Cooldown: the wait before an ability can be used again\n- Cool-down: slow walking after training", TERMS), ["feel/cooldown", "fitness/cool-down"]);
  assert.deepEqual(listed("The card should have a toast and a good scope.", TERMS), []);
});
test("a long list of chosen words does not push the repeats out", () => {
  const ids = TERMS.slice(0, 131).map((t) => t.id), st = { track: "beginner", minutes: 5, areas: ["feel"], cards: Object.fromEntries(ids.slice(0, 60).map((id) => [id, { box: 1, n: 1, due: NOW - DAY }])), picked: ids.slice(60) }, s = buildSession(TERMS, st, NOW);
  assert.equal(s.filter((id) => !st.cards[id]).length, 1); assert.ok(s.length >= 4, String(s.length));
  st.cards = Object.fromEntries(Object.entries(st.cards).slice(0, 2)); assert.equal(buildSession(TERMS, st, NOW).filter((id) => !st.cards[id]).length, newPerDay(5) );
});
test("late success, hints and a bad verdict of the AI", () => {
  assert.equal(grade({ box: 1, due: NOW - 21 * DAY }, true, "beginner", NOW).box, 5, "22 days proved, the next gap is 35");
  assert.equal(grade({ box: 6, due: NOW }, true, "beginner", NOW, true).box, 3);
  assert.equal(rewrite({ box: 1, due: NOW + DAY }, NOW).due, NOW + DAY, "never later than planned"); assert.equal(hint({ term: "Alpha  bravo" }), "A···· b····");
  const c = rewrite({ box: 5, n: 6, due: NOW + 9 * DAY }, NOW); assert.deepEqual([c.box, c.n, c.due], [2, 6, startOfDay(NOW + 3 * DAY)]); assert.ok(stepsFor(c, "beginner").includes("write"));
});
test("own words join the dictionary, and real use is counted", () => {
  const n = TERMS.length; setOwn({ "own/god-object": { term: "God object", def: "One class that does everything.", plain: "One file knows about the whole app.", precise: "", area: "backend", at: 1 }, "own/old": { gone: true, at: 2 } }); reindex(TERMS);
  const t = byId.get("own/god-object"); assert.equal(TERMS.length, n + 1); assert.equal(search("one file knows about the whole app", TERMS, 1)[0], t);
  assert.deepEqual(cues(t).map((c) => c.kind), ["situation", "meaning"]); assert.ok(secondsFor(t, undefined, "beginner") > 5); assert.ok(matches("god object", t));
  assert.equal(buildSession(TERMS, { track: "beginner", minutes: 5, areas: ["feel"], cards: {}, picked: [t.id] }, NOW).includes(t.id), true);
  assert.deepEqual(unlisted("- Goal: a page that sells\n- Layout: two columns\n\nProfessional terms used:\n- Golden path: the one main way", TERMS).map((x) => x.term), ["Golden path"]);
  assert.deepEqual(unlisted("Terms:\n- **Hitstop**: a freeze\n- **Golden path**: the one main way through an app\n- just a line", TERMS), [{ term: "Golden path", def: "the one main way through an app" }]);
  setOwn({}); reindex(TERMS); assert.equal(TERMS.length, n); assert.equal(byId.has("own/god-object"), false);
  assert.deepEqual(countUsed({ used: { "ui/modal": [2, 5] }, cards: { "ui/modal": {} }, picked: ["ui/toast"] }, ["ui/modal", "ui/toast", "ui/badge"], NOW), { "ui/modal": [3, startOfDay(NOW)], "ui/toast": [1, startOfDay(NOW)] });
});
test("two devices join their progress", () => {
  const base = { track: "engineer", minutes: 10, areas: ["feel"], cards: {}, picked: [], notes: {}, mine: {}, mixed: [], log: [], fixed: [], dropped: [], day: null, at: 1 };
  const phone = { ...base, at: 5, minutes: 5, cards: { "feel/hitstop": { box: 2, n: 3, due: 9 }, "ui/modal": { box: 1, n: 1, due: 4 } }, picked: ["ui/toast"], dropped: ["ui/badge"], notes: { "ui/toast": "" }, log: [{ d: 3, id: "ui/modal", ok: true, from: 0, to: 1 }], day: { start: 100, count: 2, spent: 60 }, fixed: ["a"] };
  const pc = { ...base, at: 4, cards: { "feel/hitstop": { box: 1, n: 4, due: 7 }, "ui/toast": { box: 1, n: 1, due: 3 } }, picked: ["ui/badge", "data/join"], notes: { "ui/toast": "old", "ui/modal": "kept" }, log: [{ d: 2, id: "feel/hitstop", ok: false, from: 2, to: 1 }, { d: 3, id: "ui/modal", ok: false, from: 0, to: 1 }], day: { start: 100, count: 3, spent: 40 }, fixed: ["b"] };
  const m = merge(phone, pc);
  assert.deepEqual(merge(pc, phone), m, "the order does not matter"); assert.deepEqual(merge(m, pc), m, "joining again changes nothing"); assert.deepEqual(merge(m, m), m);
  assert.deepEqual([m.cards["feel/hitstop"].n, Object.keys(m.cards).length, m.minutes], [4, 3, 5]);
  assert.deepEqual(m.picked, ["data/join"], "started and dropped words do not come back");
  assert.deepEqual([m.notes["ui/toast"], m.notes["ui/modal"], m.day, m.log.map((e) => e.ok), m.fixed.sort()], ["", "kept", { start: 100, count: 3, spent: 60 }, [false, true], ["a", "b"]]);
  assert.deepEqual(merge({ ...base, at: 9, off: { a: 5, b: -8 } }, { ...base, off: { a: -7, b: 6 } }).off, { a: -7, b: -8 }, "the later switch wins");
  assert.equal(merge({ ...base, track: null, areas: [], at: 9 }, pc).track, "engineer", "a new device takes over the settings");
});
test("prompt check", () => {
  const t = byId.get("feel/hitstop");
  assert.ok(checkPrompt(t.precise, t).every((c) => c.ok));
  assert.ok(checkPrompt("make it better", t).every((c) => !c.ok));
});
test("plain-language search finds the word", () => {
  for (const [q, id] of [["customer leaves", "product/churn"], ["again after an error", "backend/exponential-backoff"], ["photo has dark corners", "visuals/vignette"]]) assert.ok(search(q, TERMS).slice(0, 5).some((t) => t.id === id), `${q}: ${search(q, TERMS).slice(0, 5).map((t) => t.term)}`);
  assert.ok(search("sound", TERMS, 40, (t) => t.area === "sound").every((t) => t.area === "sound"));
  const top = (q) => search(q, TERMS).slice(0, 3).map((t) => t.id);
  assert.ok(top("screen trembles after explosion").includes("feel/screen-shake"));
  assert.ok(top("grey shapes while loading").includes("ui/skeleton-screen"));
  assert.ok(top("user clicked pay twice").includes("backend/idempotency"));
  assert.ok(top("jump after leaving the ledge").includes("feel/coyote-time"));
  assert.equal(search("CDN", TERMS)[0].id, "cloud/cdn");
  assert.equal(search("i18n", TERMS)[0].id, "frontend/internationalization");
  assert.deepEqual(search("  ", TERMS), []);
  for (const t of TERMS) assert.equal(search(t.term, TERMS)[0].term.replace(/ \(.*/, ""), t.term.replace(/ \(.*/, ""), t.id);
});

test("advice for a vague word depends on the field, and phrasings and examples help", async () => {
  const { SCENES } = await import("./data/scenes.js"), { SITUATIONS } = await import("./data/situations.js"), [clean] = review("make the code cleaner", TERMS, VAGUE).vague;
  assert.ok(advise(clean, "quality").ids.includes("quality/refactoring")); assert.ok(advise(clean, "look", true).ids.includes("look/minimalism")); assert.ok(!advise(clean, "sound", true).ids.some((id) => id.startsWith("look/")));
  await addPhrases(); reindex(TERMS); const top = (q, n) => search(q, TERMS, n).map((t) => t.id);
  assert.ok(TERMS.filter((t) => t.say).length > 1200);
  for (const [q, id] of [["jump feels floaty", "feel/gravity-scale"], ["when I resize the window everything breaks", "ui/responsive-layout"], ["the same order is saved twice", "backend/idempotency"], ["money customers pay every month", "finance/monthly-recurring-revenue"]]) if (byId.has(id)) assert.ok(top(q, 5).includes(id), `${q}: ${top(q, 5)}`);
  const fight = "The sword fight in my game feels weak. Make the hits better.", cases = asCases(SCENES, SITUATIONS), words = suggest(fight, TERMS, review(fight, TERMS, VAGUE).fields, new Set(), cases); assert.ok(suggest(fight, TERMS, "sound", new Set(), cases).every((id) => id.startsWith("sound/"))); assert.ok(words.includes("feel/hitstop"), String(words)); assert.ok(words.length <= 4);
});

test("advice follows the thing that a vague word describes", () => {
  const ids = (text, field, chosen) => review(text, TERMS, VAGUE).vague.map((v) => advise(v, field, chosen).ids);
  assert.ok(ids("Write a nice email to an angry customer.", "sales")[0].includes("writing/tone-of-voice"));
  assert.ok(ids("The boss fight feels slow.", "feel")[0].includes("design/pacing"));
  assert.ok(ids("The boss fight feels slow.", "backend", true)[0].includes("quality/profiling"));
  assert.ok(ids("Make my living room look bigger.", "look")[0].includes("interior/zoning"));
  assert.equal(ids("Make the button nicer and the email nicer.", "ui").length, 2);
  for (const text of ["Make the page pop.", "The explosion should feel epic.", "The sound is annoying."]) assert.equal(ids(text, "ui").length, 1, text);
  const plan = review("Split this epic into user stories.", TERMS, VAGUE); assert.deepEqual([plan.vague.length, plan.used.includes("product/epic")], [0, true]);
  assert.equal(review("Write an epic story about a dragon.", TERMS, VAGUE).vague.length, 1);
  assert.ok(!review("The explosion should feel epic.", TERMS, VAGUE).used.includes("product/epic"));
});

test("every word has two more situations to write a prompt for", async () => {
  const { SITUATIONS } = await import("./data/situations.js"); assert.equal(SITUATIONS.size, TERMS.filter((t) => !t.own).length);
  for (const [id, list] of SITUATIONS) { const t = byId.get(id); assert.ok(t, id); assert.equal(new Set([t.vague, ...list]).size, 3, id); for (const text of list) { assert.ok(/[.?]$/.test(text) && text.split(" ").length <= 20, text); assert.ok(t.term.length < 4 || !` ${text.toLowerCase()} `.includes(` ${t.term.replace(/ \(.*/, "").toLowerCase()} `), `${id}: ${text}`); } }
});

test("every situation has a good answer that uses the word, and every word a check question", async () => {
  const { SITUATIONS } = await import("./data/situations.js"), { ANSWERS } = await import("./data/answers.js"); assert.deepEqual([...ANSWERS.keys()].sort(), [...SITUATIONS.keys()].sort());
  for (const [id, [a, b, ask, more]] of ANSWERS) { const t = byId.get(id); assert.ok(a !== b && !more && /^(?:Did you|Does your prompt|Is) .+\?$/.test(ask), id); for (const text of [a, b]) { assert.ok(checkPrompt(text, t)[0].ok, `${id}: ${text}`); assert.ok(text.split(" ").length <= 34, text); } }
});

test("small rules of round 7: a closing question is no heading, a guessed word stays in practice after a sync", () => {
  assert.deepEqual(unlisted("Terms:\n- Golden path: the one main way through an app\n\nWant me to explain any of these terms?", TERMS).map((x) => x.term), ["Golden path"]);
  const base = { track: "beginner", minutes: 10, areas: ["feel"], cards: {}, picked: [], dropped: [], log: [], fixed: [], notes: {}, mine: {}, day: null }, now = Date.now();
  const joined = merge({ ...base, at: 2, picked: ["feel/juice"] }, { ...base, at: 1, cards: { "feel/juice": knewIt({}, now) } });
  assert.deepEqual([joined.picked, Object.keys(joined.cards)], [["feel/juice"], []]);
});

test("two swapped letters and a plural are typing mistakes, another word is not", () => {
  const is = (text, id) => matches(text, byId.get(id));
  assert.ok(is("hitbxo", "feel/hitbox") && is("hitboxes", "feel/hitbox") && !is("hurtbox", "feel/hitbox"));
  for (const a of TERMS) for (const b of TERMS) if (a !== b && ![b.term, ...b.aka, ...b.also].map(norm).includes(norm(a.term)) && norm(a.term).length === norm(b.term).length && norm(a.term) !== norm(b.term) && [...norm(a.term)].sort().join() === [...norm(b.term)].sort().join()) assert.ok(!matches(a.term, b), `${a.term} for ${b.term}`);
});
test("a landing page is about design, whatever it is for", () => {
  for (const text of ["Build a landing page for my game, make it look professional and not like AI made it.", "A landing page for my bakery, warm and simple."]) assert.equal(fieldsOf(text, TERMS)[0], "look", text);
});

test("small rules of round 8", () => {
  assert.ok(matches("user stories", TERMS.find((t) => t.term === "User story")) && spelled("user stories", TERMS.find((t) => t.term === "User story")));
  assert.notEqual(fieldsOf("Write a newsletter about my web site", TERMS)[0], "look");
  const base = { track: "engineer", minutes: 10, areas: ["feel"], cards: {}, picked: ["feel/juice"], dropped: [], log: [], fixed: [], notes: {}, mine: {}, day: null }, now = Date.now(), card = { n: 1, box: 3, due: now };
  assert.ok(merge({ ...base, at: 2 }, { ...base, at: 1, picked: [], cards: { "feel/juice": card }, log: [{ d: now, id: "feel/juice", ok: 1 }] }).cards["feel/juice"], "a real review stays");
  assert.deepEqual(merge({ ...base, at: 2, fixed: ["b", "a"] }, { ...base, at: 1, fixed: ["a", "b", "c"] }).fixed, ["c", "b", "a"]);
});

test("a message to the boss is no fight and no sales campaign", () => {
  const text = "Write an email to my boss that I need two days off next week, make it polite and nice", r = review(text, TERMS, VAGUE), asked = r.vague.map((v) => advise(v, r.fields[0]).question).join(" ");
  assert.equal(r.fields[0], "writing"); assert.doesNotMatch(asked, /fight|player/);
  assert.ok(!suggest(text, TERMS, r.fields).some((id) => /cold-email|cadence|drip/.test(id)));
  assert.match(review("Make the boss better", TERMS, VAGUE).vague.map((v) => advise(v, "design").question).join(" "), /fight/);
});
test("every name that the app imports exists", async () => {
  const { readFileSync } = await import("node:fs");
  for (const file of ["app.js", "setup.js", "start.js"]) for (const [, names, from] of readFileSync(new URL(file, import.meta.url), "utf8").matchAll(/^import \{([^}]+)\} from "(\.[^"]+)"/gm)) {
    if (from === "./app.js" || from === "./setup.js") continue; // They need a browser.
    const module = await import(from); for (const name of names.split(",").map((n) => n.trim().split(" ")[0]).filter(Boolean)) assert.ok(name in module, `${file}: ${name} from ${from}`);
  }
});

test("small rules of round 9", () => {
  for (const text of ["Make a landing page for my workout app", "Build a landing page for our chatbot"]) assert.equal(fieldsOf(text, TERMS)[0], "look", text);
  assert.ok(suggest("Write an email to prospects who never heard of us", TERMS, fieldsOf("Write an email to prospects who never heard of us", TERMS)).includes("sales/cold-email"));
  assert.ok(review("Write three user stories for the login page of our app.", TERMS, []).used.some((id) => byId.get(id).term === "User story"));
  const now = Date.now(); assert.deepEqual(lookBack(logAnswer([], "x", true, { n: 1, box: 3 }, { box: 4 }, now), now).known, [], "known before, so not new");
});

test("a request without a limit gets one question, PR is a pull request, table answers are read", async () => {
  const { OPEN } = await import("./data/vague.js");
  for (const [, , ids] of OPEN) for (const id of ids) assert.ok(byId.has(id), id);
  assert.match(openAsk("fix the failing test", OPEN).question, /error text/); assert.match(openAsk("refactor OrderService, its 2000 lines and nobody understands it", OPEN)?.question ?? "", /^$|stay the same/);
  assert.match(openAsk("review my PR and tell me if something is wrong", OPEN).question, /^Review for what/); assert.equal(openAsk("Add a sound of at most 200 ms when the player lands", OPEN), null);
  const pr = review("review my PR and tell me if something is wrong", TERMS, VAGUE, ["prompting", "backend"]); assert.ok(!pr.used.includes("fitness/personal-best")); assert.ok(["quality", "agents", "backend"].includes(pr.fields[0]), pr.fields[0]);
  assert.deepEqual(unlisted("| Term | Meaning |\n|---|---|\n| Advisory lock | a lock that programs agree to respect |", TERMS), [{ term: "Advisory lock", def: "a lock that programs agree to respect" }]);
  assert.deepEqual(review("The page is slow because of big pictures and the menu covers everything", TERMS, VAGUE).vague.flatMap((v) => v.found), ["slow"]);
});

test("small rules of round 10", async () => {
  const { OPEN } = await import("./data/vague.js");
  for (const text of ["Why does the build fail on the server?", "Translate the menu to German, never change the prices"]) assert.equal(openAsk(text, OPEN), null, text);
  const names = (text) => unlisted(text, TERMS).map((x) => x.term);
  assert.deepEqual(names("Professional terms\nWrite-through cache: writes go to both places\nIdempotency: same result"), ["Write-through cache"]);
  assert.deepEqual(names("| # | Concept | Meaning |\n|---|---|---|\n| 1 | Idempotency | same result |\n| 2 | Advisory lock | a lock that programs respect |"), ["Advisory lock"]);
  assert.deepEqual(listed("| # | Concept | Meaning |\n|---|---|---|\n| 1 | Idempotency | same result |", TERMS), ["backend/idempotency"]);
  assert.deepEqual(names("Term\tMeaning\nAdvisory lock\ta lock that programs respect"), ["Advisory lock"]);
});

test("software advice stays with software, and a bare wish gets a question of its field", async () => {
  const { OPEN, START } = await import("./data/vague.js"), all = [...OPEN.flatMap(([, , ids]) => ids), ...Object.values(START).flatMap(([, ids]) => ids)];
  for (const id of all) assert.ok(byId.has(id), id);
  const parcel = review("write to a customer, the package came broken and he wants money back", TERMS, VAGUE, ["prompting", "writing"]);
  assert.equal(parcel.fields[0], "sales"); assert.ok(!parcel.vague.flatMap((v) => advise(v, parcel.fields[0]).ids).some((id) => /^(?:quality|aiapps)/.test(id)));
  const logo = review("logo for flower shop", TERMS, VAGUE, ["prompting", "writing"]); assert.match(openAsk("logo for flower shop", OPEN, START, logo.fields[0]).question, /show, in which style/);
  assert.match(openAsk("deploy it to azure and tell me when it goes down", OPEN, START, "cloud").question, /go back/);
  assert.ok(checkPrompt("Decompose moving the company into ten steps", TERMS.find((t) => t.term === "Decomposition"))[0].ok);
});

test("small rules of round 11", async () => {
  const { OPEN, START } = await import("./data/vague.js"), ask = (text, field) => openAsk(text, OPEN, START, field).question;
  assert.doesNotMatch(ask("fix the hole in my living room wall", "interior"), /error text/); assert.doesNotMatch(ask("publish my poem in the school newspaper", "writing"), /go back/); assert.match(ask("fix the login page", "frontend"), /error text/);
  assert.notEqual(ask("logo for flower shop", "sound"), ask("logo for flower shop", "image"));
  assert.ok(LIMIT.test("Add coyote time of ten frames after leaving a ledge"));
  const has = (text, name) => checkPrompt(text, TERMS.find((t) => t.term === name))[0].ok;
  for (const [text, name] of [["Make the door open more nicely in 300 ms, please", "Easing"], ["Give the text more space", "Pacing"], ["I am fixing the song", "Mixing"], ["Ask the composer for a song", "Composition"]]) assert.ok(!has(text, name), name);
  for (const [text, name] of [["Ease the door open in 300 ms", "Easing"], ["Decompose the move into ten steps", "Decomposition"], ["Add hit stop of 80 ms", "Hitstop"], ["Shrink the hitbxo", "Hitbox"]]) assert.ok(has(text, name), name);
  const names = (text) => unlisted(text, TERMS).map((x) => x.term);
  assert.deepEqual(names("type State = string | null;\nif (a || b) return;\nHome | About us"), []);
  assert.deepEqual(names("Category | Term | Meaning\n---|---|---\nBackend | Idempotency | same result\nBackend | [Advisory lock](https://example.org) | programs agree to respect it"), ["Advisory lock"]);
  assert.deepEqual(listed("Category | Term | Meaning\n---|---|---\nBackend | Idempotency | same result", TERMS), ["backend/idempotency"]);
  assert.equal(fieldsOf("remove the background from this photo", TERMS, ["prompting"])[0], "image");
});

test("a vague word is read with its neighbours", async () => {
  const { VAGUE } = await import("./data/vague.js"), found = (text, own = ["prompting", "teaching"]) => review(text, TERMS, VAGUE, own).vague.flatMap((v) => v.found);
  for (const text of ["explain the present simple", "she gets angry fast", "help a weak pupil", "two small kids", "how many orders came", "a clean joke"]) assert.deepEqual(found(text), [], text);
  for (const [text, word] of [["My app gets really slow after login", "slow"], ["The page gets very slow when I scroll", "slow"], ["The enemy walks slow", "slow"], ["my laptop gets slow", "slow"], ["the skin looks plastic in my photo", "plastic"], ["the export runs slow", "slow"], ["the game runs slow", "slow"], ["the menu slides in too fast", "fast"], ["make the code simple", "simple"], ["the hit feels weak", "weak"]]) assert.ok(found(text, ["feel"]).includes(word), text);
  for (const [text, word] of [["Make the text a bit wider", "bit"], ["move it a bit to the left", "bit"], ["The voiceover speaks too fast", "fast"], ["The export finishes too slow", "slow"]]) assert.ok(found(text, ["feel"]).includes(word), text);
  const { OPEN, START } = await import("./data/vague.js"), ask = (text, field) => openAsk(text, OPEN, START, field).question;
  for (const [text, field] of [["Build a website for my bakery", "sales"], ["Create a training plan", "fitness"], ["Write a small app for my shop", "writing"]]) assert.match(ask(text, field), /^Which parts/, text);
  assert.match(ask("Write a newsletter for our autumn sale", "writing"), /^Who gets it/);
  assert.doesNotMatch(ask("my tomato leaves are yellow what to do", "look"), /visitor/); assert.match(ask("A page for my bakery", "look"), /visitor/);
  assert.notEqual(review("Rewrite the text from the handbook", TERMS, VAGUE, ["prompting", "writing"]).fields[0], "aiapps");
  // The page is slow, whatever the rest of the text is about: the words for a page stay.
  const slowPage = review("The page is slow and the email is boring", TERMS, VAGUE, ["writing"]).vague.find((v) => v.found.some((w) => /slow/i.test(w)));
  assert.ok(advise(slowPage, "writing").ids.length >= 3);
  // "Hits" belongs to a game only in a text about a game.
  const asks = (text, own) => { const r = review(text, TERMS, VAGUE, own); return r.vague.flatMap((v) => advise(v, r.fields[0]).ids); };
  for (const [text, own, yes, no] of [["write email to a mother whose son hits other children, be nice but clear", ["teaching", "writing"], "writing/tone-of-voice", "feel/hitstop"], ["draw a hedgehog in cute style for a worksheet", ["teaching", "image"], "image/style-reference", "image/chiaroscuro"], ["Make the hits better", ["feel"], "feel/hitstop", "writing/tone-of-voice"], ["The jump should feel nicer", ["prompting"], "feel/coyote-time", "writing/tone-of-voice"]]) { const ids = asks(text, own); assert.ok(ids.includes(yes) && !ids.includes(no), `${text}: ${ids}`); }
  for (const text of ["Make it a bit under 100 words", "Make it a bit clever"]) assert.ok(!found(text, ["writing"]).includes("bit"), text);
  assert.match(ask("Create a presentation about our shop", "office"), /^Who gets it/); assert.match(ask("Create a lesson about fractions", "teaching"), /^Who gets it/);
  assert.ok(!asks("Write a cute story about a fox", ["story"]).includes("visuals/silhouette"));
  assert.ok(!asks("Plan a jump rope workout, make it fun", ["fitness"]).some((id) => id.startsWith("design/")));
  for (const [typed, term] of [["The Fold", "The Fold"], ["fold", "The Fold"], ["a priori", "a priori"]]) assert.ok(matches(typed, { term, aka: [], also: [] }) && spelled(typed, { term, aka: [], also: [] }), typed);
  const noon = new Date(2027, 0, 5, 12).getTime(), night = new Date(2027, 0, 5).getTime(); assert.equal(newToday({ day: { start: night - 3600e3, count: 5 } }, noon), 5); assert.equal(newToday({ day: { start: night - 86400e3, count: 5 } }, noon), 0);
  const G18 = ["feel", "design", "visuals"];
  assert.ok(asks("when player kill enemy nothing really happens, i want it to feel strong", G18).includes("feel/hitstop"));
  assert.ok(asks("camera is following my hero too hard", G18).includes("visuals/camera-dead-zone"));
  for (const [text, word] of [["the background should move slower than the front", "slower"], ["he should pick up many of them", "many"], ["Choose a strong password", "strong"]]) assert.ok(!found(text, G18).includes(word), text);
  assert.ok(!asks("My camera is hard to clean", ["image"]).includes("visuals/camera-dead-zone")); assert.ok(!asks("nothing happens when I press save", ["backend", "ui"]).includes("feel/hitstop"));
  for (const [text, word, yes] of [["The jump feels bad", "bad", true], ["My website looks bad", "bad", true], ["Plan a trip for bad weather", "bad", false], ["If nothing happens for 5 seconds, show a spinner", "nothing happens", false], ["The coffee should feel stronger", "stronger", false], ["The hit should feel stronger", "stronger", true]]) assert.equal(found(text, G18).includes(word), yes, text);
  assert.ok(words("it makes things up").includes("invents") && words("make up a story").includes("invents")); for (const text of ["make up tutorial for beginners", "make up a team", "women make up half of the users", "the team is made up of 5 people"]) assert.ok(!words(text).includes("invents"), text);
  assert.ok(asks("Our order is late and the customer is angry. Write a nice mail and offer something.", ["office"]).includes("writing/tone-of-voice"));
  assert.ok(!found("in my list some customers are twice", ["office"]).includes("some"));
  assert.ok(!found("The team is made up of five people", ["people"]).includes("made up"));
  assert.equal(found("The sword feels powerful", G18).filter((w) => w === "powerful").length, 1);
  const answer20 = "Final prompt: x\n\nProfessional terms:\n- Shallow depth of field: only the cake is sharp\n- Golden-hour light: warm light before sunset\n- **Warm color grading**: orange tones\n- 4:5 aspect ratio: the shape for a feed\n- Clear call to action (CTA): what to do next\n- Design token: a named value for a color or a space in a design\n- Golden path: the one main way";
  assert.deepEqual(listed(answer20, TERMS), ["image/depth-of-field", "image/golden-hour", "image/color-grading", "image/aspect-ratio", "ui/call-to-action", "ui/design-tokens"]);
  assert.ok(!listed("Terms:\n- Access token: a key that lets a program in", TERMS).includes("prompting/token"));
  assert.deepEqual(unlisted(answer20, TERMS).map((x) => x.term).at(-1), "Golden path");
  for (const [q, id] of [["aperature", "image/aperture"], ["bokhe", "image/bokeh"]]) assert.equal(search(q, TERMS, 1)[0]?.id, id);
  assert.ok(!asks("write to my landlord that there are small scratches on the floor from before", ["image", "writing"]).some((id) => /^(?:look|interior|visuals)/.test(id)));
  assert.ok(asks("photo of chocolate cake, make it look tasty", ["image", "cooking"]).includes("image/backlighting"));
  assert.deepEqual(listed("Professional terms:\n- Call to action: the main button\n- Social proof: quotes that build trust\n- Long-tail keywords: more specific search terms\n- Search intent: what the person wants", TERMS).slice(0, 2), ["ui/call-to-action", "writing/social-proof"]);
  assert.deepEqual(listed("Professional terms:\n- Hitstop: a freeze\n- Layout shift: a jump\n\nWant me to explain any of these terms?\n- Edge cases: tell me more", TERMS).slice(0, 2), ["feel/hitstop", "frontend/layout-shift"]);
  assert.deepEqual(listed("Final prompt: make a page.\n- Scope: one page\n\nTerms (design):\n- Layout shift: a jump\n\nTerms (games):\n- Hitstop: a freeze", TERMS), ["frontend/layout-shift", "feel/hitstop"]);
  for (const [q, term] of [["transitoin", "Transition"], ["headine", "Headline"], ["costraint", "Constraint"]]) assert.ok(search(q, TERMS, 5).some((t) => t.term === term), q);
  assert.ok(!found("write an essay if school uniforms are good or bad", ["writing"]).includes("good") && found("write a good essay", ["writing"]).includes("good"));
  assert.match(ask("write an essay if school uniforms are good or bad", "writing"), /^Which position/);
  const exam = "i have exam from history on friday about ww1, help me learn it fast"; assert.ok(!found(exam, ["teaching"]).includes("fast")); assert.match(ask(exam, "teaching"), /how many days/);
  assert.match(ask("prepare me for a job interview", "people"), /other side/); assert.match(ask("prepare me for the biology exam", "teaching"), /how many days/);
  assert.ok(!asks("write a message to my landlord that the heating does not work and he ignores me", ["writing"]).includes("quality/regression-test"));
  assert.ok(asks("deploy it to azure so that nothing breaks for users during update", ["backend"]).includes("cloud/zero-downtime-deployment"));
  assert.deepEqual(listed("Write a landing page.\n- Avoid technical terms\n- Tone of voice: friendly\n- Scope: one page\n\n**Professional terms:**\n- Hero section: the top\n- Call to action: the button", TERMS), ["ui/hero-section", "ui/call-to-action"]);
  assert.deepEqual(listed("Professional terms\nCall to action: the main button\nSocial proof: quotes\nLong-tail keywords: more specific search terms\nSearch intent: what the person wants", TERMS).slice(0, 2), ["ui/call-to-action", "writing/social-proof"]);
  assert.ok(!asks("refactor this so nothing breaks", ["backend"]).includes("quality/blue-green-deployment") && asks("refactor this so nothing breaks", ["backend"]).includes("quality/regression-test"));
  assert.match(ask("write an essay about the impact of tourism", "writing"), /^Which position/); assert.ok(!found("write an essay about the impact of tourism", ["writing"]).includes("impact"));
  assert.doesNotMatch(String(openAsk("help me prepare a presentation about bees", OPEN, START, "office")?.question), /other side/);
  assert.ok(found("make the study app load fast", ["frontend"]).includes("fast")); assert.match(ask("make a 2d platformer", "design"), /^Which parts/);
  const open = (text, field) => openAsk(text, OPEN, START, field)?.ids ?? [];
  for (const t of ["i get cannot read properties of undefined (reading 'map') in my product list", "TypeError: x is not a function when i open the page, fix"]) { assert.deepEqual(found(t, ["frontend"]), []); assert.equal(open(t, "frontend")[0], "quality/stack-trace"); }
  assert.ok(found("my grandmother cannot read the menu", ["frontend"]).includes("cannot read"));
  const twice = "when i click the button twice it makes two orders, please fix"; assert.deepEqual(found(twice, ["frontend"]), []); assert.equal(open(twice, "backend")[0], "backend/idempotency");
  assert.deepEqual(found("when i click the button nothing happens", ["frontend"]), []); assert.equal(open("when i click the button nothing happens", "frontend")[0], "quality/reproduction-steps");
  assert.ok(found("more people should click the button on my page", ["frontend"]).includes("click the button"));
  assert.ok(!open("i pressed the shirt twice and it is still creased", "frontend").includes("backend/idempotency"));
  assert.ok(!asks("make login page with email and password, should look nice", ["frontend"]).includes("sales/service-recovery") && asks("write a nice email to my boss", ["writing"]).includes("writing/tone-of-voice"));
  assert.ok(asks("add a chat with our documentation to the web app, answers must be correct", ["aiapps"]).includes("aiapps/rag"));
  assert.equal(open("make a excel table for my monthly spending", "office")[0], "office/data-validation");
  for (const [t, f] of [["the test passes on my pc but fails in the pipeline", "quality"], ["page is blank after deploy, no error in console", "frontend"], ["login works in chrome but not in safari", "security"], ["enemy gets stuck in the wall", "feel"]]) { assert.equal(open(t, f)[0], "quality/reproduction-steps", t); assert.deepEqual(found(t, [f]), [], t); }
  for (const [t, f] of [["add a page that shows failed payments", "frontend"], ["write a story about a plane that crashed", "story"], ["add a message for the user when login fails", "frontend"], ["help a pupil who failed the exam", "teaching"], ["add retry when a payment is refused", "backend"]]) assert.notEqual(open(t, f)[0], "quality/reproduction-steps", t);
  for (const t of ["we need an alert when the server crashes", "I need a page with all failed payments", "Users need a warning when a payment failed", "List all jobs that failed last night", "my cake failed", "my tap leaks", "the stock market crashed"]) assert.notEqual(open(t, "backend")[0], "quality/reproduction-steps", t);
  for (const t of ["I click the button and nothing happens", "I press Save and nothing happens"]) { assert.deepEqual(found(t, ["frontend"]), [], t); assert.equal(open(t, "frontend")[0], "quality/reproduction-steps", t); }
  assert.equal(open("TypeError: expected string or bytes-like object", "backend")[0], "quality/stack-trace");
  assert.notEqual(open("When the user clicks the card twice, flip it back", "frontend")[0], "backend/idempotency");
  assert.deepEqual(found("I can’t read the text on the buttons", ["ui"]), ["can't read"]);
  const log = "2026-12-30 05:12:44 INFO request handled in 32 ms by worker 7\n".repeat(400), from = performance.now(); openAsk(log, OPEN, START, "backend"); assert.ok(performance.now() - from < 200);
  for (const t of ["find strange values in the orders table and clean it", "please clean the orders table, remove duplicates"]) assert.ok(asks(t, ["data"]).includes("analysis/data-cleaning") && !asks(t, ["data"]).includes("quality/refactoring"), t);
  for (const t of ["make the code clean", "make a clean page with a table", "a clean table design", "clean the kitchen table"]) assert.ok(!asks(t, ["frontend"]).includes("analysis/data-cleaning"), t);
  assert.doesNotMatch(ask("write me a contract for the musician who makes my music", "sound"), /mood/); assert.match(ask("music for the menu of my game", "sound"), /mood/);
  assert.equal(open("clean up this csv", "office")[0], "analysis/data-cleaning");
  for (const t of ["I want to log in but the server crashes", "We need help: the app crashes when I open settings", "Send button: request fails"]) assert.equal(open(t, "backend")[0], "quality/reproduction-steps", t);
  for (const t of ["I want an alert when the server crashes", "we need a page with all requests that failed"]) assert.notEqual(open(t, "backend")[0], "quality/reproduction-steps", t);
  for (const t of ["Compose a calm piano track for my app", "Create a notification sound that fits my app", "Record a voice-over for my website"]) assert.match(ask(t, "sound"), /mood/, t);
  assert.ok(!asks("Clean code in the export function", ["backend"]).includes("analysis/data-cleaning"));
  assert.equal(hint({ term: "🚀 Rocket launch" }), "🚀 R····· l·····");
  const about = asks("rewrite this text for the About us page so it sounds better and not so boring", ["writing"]); assert.ok(!about.some((id) => /^(?:sound|design|feel)\//.test(id)) && about.includes("writing/copy-editing") && !about.includes("look/white-space"), String(about));
  assert.ok(!asks("make the song less boring", ["sound"]).includes("design/core-loop")); assert.ok(asks("make the sound better", ["sound"]).includes("sound/mixing"));
  assert.ok(!listed("Terms:\n- Schedule widget: a small live timetable of classes\n- Hero section: the top of the page", TERMS).includes("mobile/home-screen-widget"));
  assert.deepEqual(found("how much should i charge for a small website for a dentist", ["writing"]), []); assert.ok(found("the button is small", ["ui"]).includes("small"));
  assert.ok(!found("chatbot for our docs, it must not make things up", ["aiapps"]).includes("things"));
  assert.equal(open("make a excel table for invoices so i see who did not pay", "office")[0], "office/data-validation"); assert.equal(open("write a contract with a client for a website", "writing")[0], "people/contract-clause");
  for (const t of ["My email sounds bad", "My email sounds better than before but is too long"]) assert.ok(!asks(t, ["writing"]).some((id) => id.startsWith("sound/")), t);
  assert.ok(asks("the sound is not good", ["sound"]).includes("sound/mixing"));
  for (const t of ["I want to upload a photo, the upload fails", "I want to play my game and it crashes", "When I want to upload a photo, the app crashes"]) assert.equal(open(t, "backend")[0], "quality/reproduction-steps", t);
  for (const t of ["Create a page. It shows a message when the upload fails", "Add a help page for users whose login failed", "Add a page that shows an error message"]) assert.ok(!/^quality/.test(open(t, "frontend")[0]), t);
  for (const t of ["I get an error when I click save", "My code gives an error"]) assert.equal(open(t, "backend")[0], "quality/stack-trace", t);
  const room = asks("create a simple prototype of a page where people can book a meeting room, should look modern", ["product"]); assert.ok(room.includes("look/accent-colour") && !room.some((id) => id.startsWith("interior/")), String(room));
  assert.ok(asks("make my living room look modern, i have a big sofa", ["interior"]).includes("interior/ambient-lighting")); assert.ok(asks("make a page with a big button", ["ui"]).includes("ui/touch-target"));
  assert.ok(asks("add a boss fight that feels better", ["design"]).includes("design/telegraphing"));
  assert.equal(open("the app loses the form when I rotate the phone", "mobile")[0], "quality/reproduction-steps"); assert.notEqual(open("a page that resets the password", "frontend")[0], "quality/reproduction-steps");
  const again = "when the user clicks save twice it creates two records, fix it"; assert.deepEqual(found(again, ["backend"]), []); assert.equal(open(again, "backend")[0], "backend/idempotency");
  assert.ok(found("write job ad for a junior tester, make it attractive", ["people"]).includes("attractive"));
  const adv = (t) => asks(t, ["prompting"]);
  assert.ok(adv("Create a website for my shop, the photos of the products should look better").includes("image/composition"));
  assert.ok(adv("Write an email to my boss, the report about the last quarter should look better").includes("writing/executive-summary"));
  assert.ok(adv("Create a landing page for my bakery and write an email to my customers, it should sound better").includes("writing/tone-of-voice"));
  for (const h of ["**Použité odborné termíny:**", "Verwendete Fachbegriffe:", "## Terminology", "Key concepts:"]) assert.deepEqual(listed(`Write a mail.\n- **Audience:** new customers\n- **Tone:** friendly\n- **Constraints:** 100 words\n\n${h}\n- Hero section: the top\n- Call to action: the button`, TERMS), ["ui/hero-section", "ui/call-to-action"], h);
  assert.ok(asks("build a rag over our confluence pages, answers must be good", ["aiapps"]).includes("aiapps/evals")); assert.ok(!asks("make our faq page better", ["sales"]).includes("look/white-space"));
  assert.ok(asks("make the page better", ["ui"]).includes("look/white-space"));
  for (const t of ["customer wants to return shoes after 40 days, write no", "write the answer for customer, she got wrong size"]) assert.equal(open(t, "sales")[0], "writing/tone-of-voice", t);
  for (const t of ["write a newsletter to our customers", "build a page where a customer asks for a refund"]) assert.notEqual(open(t, "writing")[1], "sales/return-policy", t);
  assert.ok(asks("i have a table with orders from last month, tell me what is interesting", ["office"]).includes("analysis/trend")); assert.ok(!asks("make the story interesting", ["story"]).includes("analysis/trend"));
  assert.equal(open("add a retry when the openai call fails", "backend")[0], "backend/exponential-backoff");
  assert.equal(review("camera goes through walls in my third person game", TERMS, VAGUE, ["feel", "threed"]).fields[0], "feel");
  for (const t of ["Write a contract for a client", "Write an invoice for a customer", "Our client wants dark mode", "Write a python script for my client", "Customer wants to change the password but gets an error"]) assert.ok(!open(t, "writing").includes("sales/return-policy"), t);
  for (const t of ["reply to an angry customer", "write an email to a customer", "client asks for a refund"]) assert.ok(open(t, "sales").includes("sales/return-policy"), t);
  assert.ok(!open("Add a retry button to the game over screen", "design").includes("backend/timeout"));
  for (const t of ["Write a LinkedIn post about our sales numbers, make it more interesting", "Analyze the sales data. Then write an interesting blog post about hiking"]) assert.ok(!asks(t, ["writing"]).includes("analysis/trend"), t);
  assert.deepEqual(listed("Terms:\n- Hitstop: a short pause\n- Knockback: the push\n\nPrompt:\n- Keep terminology consistent\n- Scope: one level\n- Tone of voice: friendly", TERMS).slice(0, 2), ["feel/hitstop", "feel/knockback"]);
  assert.ok(asks("Create a chatbot for our website that gives better answers", ["aiapps"]).includes("aiapps/evals"));
  const oee = { ...TERMS[0], id: "own/oee", own: true, term: "OEE (overall equipment effectiveness)", plain: "OEE is how much of the time a machine works", precise: "", aka: [], also: [] };
  assert.ok(matches("overall equipment effectiveness", oee) && matches("oee", oee)); assert.ok(!/OEE/.test(cues(oee)[0].text));
  const iso = { ...oee, term: "ISO 27001", plain: "a norm" }; assert.ok(matches("iso 27001", iso) && !matches("iso 27002", iso));
  assert.ok(asks("make a test about fractions for 7th grade, not too hard", ["teaching"]).includes("teaching/scaffolding-learning")); assert.ok(!asks("the unit test is hard to read", ["quality"]).some((id) => id.startsWith("teaching/")));
  assert.deepEqual(found("excel table for grades that counts the average automatically", ["office"]), []); assert.equal(open("excel table for grades that counts the average automatically", "office")[0], "office/data-validation"); assert.ok(found("send the report automatically", ["office"]).includes("automatically"));
  assert.ok(!asks("two users save the same order at the same time, handle it better", ["backend"]).includes("quality/refactoring")); assert.ok(asks("make this code better", ["quality"]).includes("quality/refactoring"));
  assert.ok(!asks("admin page lists 2 million rows, users export it to excel, make it fast", ["backend", "data"]).includes("frontend/skeleton-screen"));
  assert.ok(asks("clicking the big cookie button should feel more satisfying", ["feel"]).includes("look/micro-interaction")); assert.ok(!found("a satisfying meal", ["cooking"]).includes("satisfying"));
  assert.equal(open("write a complaint to the shop, the sofa came with a scratch", "sales")[0], "prompting/context");
  for (const t of ["Write a customer newsletter", "Write a buyer persona", "Write a customer survey", "Write a guest list for my wedding", "Write a client in Python for the weather service", "Answer customer questions with a bot"]) assert.ok(!open(t, "writing").includes("sales/return-policy"), t);
  for (const t of ["answer the customer politely", "reply to a client who wants money back"]) assert.ok(open(t, "sales").includes("sales/return-policy"), t);
  for (const t of ["Make a summary of my meetings automatically", "Add new leads to the CRM automatically", "Detect the country automatically and set the language"]) assert.ok(found(t, ["office"]).includes("automatically"), t);
  for (const h of ["Here are the key concepts:", "## 2. Key concepts", "## 📚 Klíčové pojmy", "Hier sind die Fachbegriffe:", "Terminology (new for you):"]) for (const [x, y] of [["", ""], ["```\n", "\n```"]]) assert.deepEqual(listed(`Write a page.\n- Layout: two columns\n- State: saved\n\n${h}\n${x}Debounce: wait until the typing stops\nFoobar: nothing special${y}`, TERMS), ["frontend/debounce"], h + x);
  assert.ok(asks("Make the button click feel more satisfying", ["ui"]).includes("look/micro-interaction") && !asks("Make the button click feel more satisfying", ["ui"]).includes("feel/screen-shake"));
  assert.notEqual(open("Handle complaints about the shop", "sales")[0] + open("Handle complaints about the shop", "sales")[2], "prompting/contextsales/return-policy");
  const cake = asks("recipe for gluten free banana bread for 20 pieces, easy one", ["cooking"]); assert.ok(cake.includes("cooking/yield") && !cake.includes("cooking/braising"), String(cake)); assert.ok(asks("the meat is too hard", ["cooking"]).includes("cooking/braising"));
  assert.equal(open("calculate price for cappuccino, milk is more expensive now", "office")[0], "finance/cost-of-goods-sold");
  for (const t of ["make a staff plan for next week", "need roster for my cafe", "plan shifts for the weekend"]) assert.equal(open(t, "people")[0], "people/shift-schedule", t);
  assert.notEqual(open("work out a plan for my garden", "making")[0], "finance/cost-of-goods-sold");
  assert.ok(!found("answer the review, waitress was rude", ["writing"]).includes("rude") && found("the text is too rude", ["writing"]).includes("rude"));
  const unity = asks("make the lights in my unity scene better, it should look more atmospheric", ["feel", "visuals"]); assert.ok(!unity.some((id) => id.startsWith("story/")), String(unity));
  assert.ok(asks("compare results of our two landing pages from last month and tell me which one is better", ["writing"]).includes("writing/a-b-test")); assert.ok(asks("make the landing page better", ["writing"]).includes("look/white-space"));
  assert.ok(asks("give me better subject line for our newsletter", ["writing"]).includes("writing/open-rate"));
  assert.ok(asks("balance the prices of upgrades in my idle game", ["design"]).includes("design/sink-and-faucet")); assert.ok(asks("the boss is not balanced", ["design"]).includes("design/difficulty-curve"));
  assert.equal(open("I need a campaign for black friday for our shoes", "writing")[0], "writing/target-audience"); assert.equal(open("build a chatbot that answers from our wiki, it must not make things up", "aiapps")[0], "aiapps/rag");
  assert.equal(review("write a linkedin post that I am looking for new job as senior backend developer", TERMS, VAGUE, ["backend"]).fields[0], "writing");
  assert.equal(found("plan trip to Porto for 4 days, not too expensive", ["writing"]).length, 1);
  for (const [t, f] of [["create a campaign mode for my strategy game with 10 missions", "design"], ["write a D&D campaign about a lost city", "story"], ["in my game, make a campaign for two people", "design"]]) assert.notEqual(open(t, f)[0], "writing/target-audience", t);
  for (const t of ["add a discord bot that deletes spam files", "fix bug: assistant crashes when it opens files"]) assert.notEqual(open(t, "backend")[0], "aiapps/rag", t);
  assert.ok(asks("which is better, redis or postgres for sessions", ["backend"]).includes("prompting/trade-off")); assert.ok(!asks("balance the weapons and upgrades", ["design"]).includes("design/sink-and-faucet"));
  for (const [t, f] of [["Calculate the total price of the order in JavaScript", "frontend"], ["Calculate the shipping cost at checkout", "finance"], ["Set the profit chart color to green", "look"], ["Calculate the cost of my trip to Italy", "finance"]]) assert.notEqual(open(t, f)[0], "finance/cost-of-goods-sold", t);
  for (const t of ["Work schedule for my thesis", "Make a work plan for my bathroom renovation", "Plan staff onboarding", "Schedule employees meeting for Monday"]) assert.notEqual(open(t, "people")[0], "people/shift-schedule", t);
  for (const t of ["Make a duty roster for the fire station", "work schedule for my waiters"]) assert.equal(open(t, "people")[0], "people/shift-schedule", t);
  assert.equal(open("Set a price for my handmade candles", "sales")[0], "finance/cost-of-goods-sold"); assert.notEqual(open("Add a loading screen to my game", "design")[0], "ui/skeleton-screen");
  for (const t of ["Build a simple recipe app", "Make the text on my bread bakery page easier to read", "I bake bread and need an easy website"]) assert.ok(!asks(t, ["look"]).includes("cooking/mise-en-place"), t);
  assert.ok(asks("a simple dinner for four people", ["cooking"]).includes("cooking/mise-en-place"));
  for (const t of ["easy recipes for the week", "Give me easy recipes for kids"]) assert.ok(asks(t, ["cooking"]).includes("cooking/mise-en-place"), t);
  for (const t of ["My three.js scene is too dark", "The scene in my unity game is too dark"]) assert.ok(!asks(t, []).some((id) => id.startsWith("story/")), t); assert.ok(asks("The scene in my novel is too dark", ["story"]).some((id) => id.startsWith("story/")));
  assert.equal(open("Make a shift plan for 6 nurses", "people")[0], "people/shift-schedule");
  for (const t of ["Balance the weapon prices in my rpg", "balance prices in my tycoon game"]) assert.ok(asks(t, []).includes("design/sink-and-faucet"), t); assert.ok(!asks("balance the costs between two teams", []).includes("design/sink-and-faucet"));
  assert.equal(open("Build a chatbot that answers questions from our company PDFs", "aiapps")[0], "aiapps/rag"); assert.equal(open("Plan a marketing campaign for my mobile game", "writing")[0], "writing/target-audience");
  assert.equal(review("Fix the subject line in the email template, it shows undefined", TERMS, VAGUE, []).fields[0], "writing");
  for (const t of ["write an offer for painting of 3 offices", "make me offer for reconstruction of bathroom, around 200 000 czk", "I need plan for building a garage, 3 months, 4 people", "write a mail to 2 clients that the price goes up"]) assert.ok(open(t, "writing").length, t);
  for (const t of ["write an offer for painting of 3 offices in 120 words", "Add coyote time of ten frames after leaving a ledge", "make a table with 4 columns", "make a picture 1200x800 px", "plan the trip, at most 500 euros"]) assert.equal(open(t, "writing").length, 0, t);
  assert.ok(asks("write email to supplier asking for better price", ["sales"]).includes("sales/negotiation")); assert.ok(!asks("make the offer better", ["sales"]).includes("sales/negotiation"));
  assert.ok(asks("what should i cook for 6 people on saturday, something easy", ["cooking"]).includes("cooking/mise-en-place"));
  assert.ok(!asks("Summarize this contract and tell me what is dangerous for us", ["people"]).includes("prompting/reference")); assert.ok(asks("the forest should be dangerous", ["design"]).length);
  assert.deepEqual(unlisted("Terms:\n- Idempotency key: a unique id for a request", TERMS), []);
  for (const t of ["Write a 300-word blog post", "Write a 2-page summary", "make a 12-slide presentation", "make a two-page flyer", "plan a 5-step warm-up"]) assert.equal(open(t, "writing").length, 0, t); assert.ok(open("write a mail to 3 clients", "writing").length);
  for (const t of ["Avoid risky deploys on Friday", "Is it risky to take ibuprofen with alcohol"]) assert.ok(!asks(t, []).includes("people/liability"), t); assert.ok(asks("which parts of this contract are risky", []).includes("people/liability"));
  assert.ok(asks("Make a simple contract for renting my flat", []).includes("people/contract-clause")); assert.ok(!asks("make the menu of my game simple", ["design"]).includes("people/contract-clause"));
  assert.ok(!asks("I need poster for waiting room about flu vaccination, make it nice", ["writing", "office"]).some((id) => id.startsWith("interior/"))); assert.ok(asks("make my bedroom nice", []).some((id) => id.startsWith("interior/")));
  assert.equal(open("set up alerts for the data pipeline so we know when something is broken", "data")[0], "quality/observability"); assert.ok(!found("set up alerts for the data pipeline so we know when something is broken", ["data"]).includes("broken")); assert.ok(found("the pipeline is broken", ["data"]).includes("broken"));
  assert.ok(!found("write to the mother of a small patient", ["writing"]).includes("small")); assert.equal(open("make a table with holidays of our doctors", "office")[0], "prompting/output-format");
  for (const q of ["loyalty card", "how to remove a stain", "wedding ring"]) assert.ok(weak(q, TERMS), q);
  for (const q of ["mail that goes to many people but they dont see each other", "bcc", "email signature", "hitst", "the consumer is slower than producer", "white space at the edge of the paper when printing"]) assert.ok(!weak(q, TERMS), q);
  for (const q of ["ci/cd", "pressure"]) assert.ok(!weak(q, TERMS), q); assert.equal(search("bpm", TERMS, 1)[0].term, "Tempo");
  assert.ok(asks("We have a dangerous query in production that deletes rows", ["data"]).includes("product/risk-register")); assert.ok(!asks("make the cave more dangerous", ["design"]).includes("product/risk-register"));
  assert.ok(!found("Send me an email if the build is broken", ["backend"]).includes("broken")); assert.ok(!found("Make a small poster for my shop", ["writing"]).includes("small")); assert.ok(found("Make a small button", ["ui"]).includes("small"));
  assert.ok(asks("explain elasticity of demand in a simple way", ["finance"]).includes("writing/target-audience")); assert.ok(!asks("make the page simple", ["look"]).includes("writing/target-audience"));
  assert.equal(open("write a cover letter for an internship at Deloitte, i study economics in 2nd year and have no experience", "people")[0], "people/job-description"); assert.notEqual(open("write a cover letter from this advert, 200 words", "people")[0], "people/job-description");
  assert.ok(asks("the list with 5000 rows is laggy when scrolling, make it smooth", ["frontend"]).includes("frontend/list-virtualization")); assert.ok(asks("make the jump smooth", ["feel"]).includes("feel/easing"));
  assert.equal(search("number of players who come back next day", TERMS, 1)[0].id, "product/retention"); assert.ok(!found("a logo for a small cafe", ["look"]).includes("small"));
  for (const t of ["Add a weight field to the product form", "Make the headline font weight heavier", "calculate the shipping weight of an order"]) assert.ok(!found(t, ["frontend"]).some((w) => /weight|heavier/.test(w)), t); assert.ok(found("the sword has no weight", ["feel"]).includes("weight"));
  for (const t of ["Is this medicine dangerous for dogs?", "The stairs in my house are dangerous, what can i do"]) assert.ok(asks(t, []).includes("product/risk-register"), t); assert.ok(!asks("the boss is dangerous only at the end of the level", ["design"]).includes("product/risk-register"));
  assert.ok(asks("My list with 5000 rows is slow when scrolling", ["frontend"]).includes("frontend/list-virtualization")); for (const t of ["the page is slow", "the camera scroll is too slow", "make the camera scroll smooth"]) assert.ok(!asks(t, ["frontend"]).includes("frontend/list-virtualization"), t);
  assert.ok(asks("explian how taxes work, keep it simple", []).includes("writing/target-audience")); assert.ok(!found("Explain why my simple query is so slow", ["data"]).includes("simple"));
  for (const t of ["If the payment is broken, retry it and notify me", "If the image is broken show a placeholder", "Mail me if the website is broken"]) assert.ok(!found(t, ["frontend"]).includes("broken"), t); assert.ok(found("The page is broken when I open it on my phone", ["ui"]).includes("broken"));
  assert.ok(!found("write a cover page for my report", ["writing"]).includes("report")); for (const q of ["the smell of rain"]) assert.ok(weak(q, TERMS), q);
  for (const t of ["customer is angry because the parcel is late, write him a nice answer", "customer left bad review because of color, write nice reply"]) { const l = asks(t, ["sales", "writing"]); assert.ok(l.includes("writing/tone-of-voice") && l.includes("sales/de-escalation") && !l.includes("prompting/success-check"), t + l); }
  for (const t of ["make the chatbot give a good answer", "make the button nice", "make a good email server"]) assert.ok(!asks(t, []).includes("sales/de-escalation"), t);
  assert.ok(open("reply to a woman who wants to return a necklace but she already wear it", "sales").includes("sales/return-policy")); assert.ok(!open("write a function that answers a person object", "backend").includes("sales/return-policy"));
  assert.equal(open("how much should i ask for a knitted sweater, it takes me 12 hours", "sales")[0], "finance/cost-of-goods-sold"); assert.equal(open("which products should i stop to sell, look at this table", "sales")[0], "prompting/decision-matrix");
  assert.ok(!asks("Make the jump feel better, now it is floaty", ["feel"]).includes("feel/hitstop")); assert.ok(asks("Make the jump feel better", ["feel"]).length); assert.ok(!asks("a cheap trip to Vienna", []).includes("finance/fixed-costs"));
  assert.ok(!open("reply to a parent who complains about the grade of her son", "teaching").includes("sales/return-policy")); assert.ok(open("reply to a parent who complains about the grade of her son", "teaching").includes("sales/de-escalation"));
  assert.equal(open("reply to the person in this thread in 2 sentences", "writing").length, 0); assert.ok(!found("good morning, translate this mail", ["writing"]).includes("good"));
  assert.ok(asks("the bot should give a nice answer when it does not know", ["aiapps"]).includes("aiapps/evals"));
  for (const t of ["write to the customer that we are closed", "Reply to a customer asking about our opening hours", "Reply to the client that the meeting is moved to Friday"]) assert.equal(open(t, "sales")[1], "ui/call-to-action", t);
  assert.ok(open("Reply to a customer asking about a refund", "sales").includes("sales/return-policy")); assert.ok(open("write to the client that the parcel is late", "sales").includes("sales/service-recovery"));
  for (const t of ["How much should I charge my phone each day", "how much should we take with us on a trip to Norway", "What price should I expect for a new roof", "how much should i ask for my old bike"]) assert.notEqual(open(t, "sales")[0], "finance/cost-of-goods-sold", t); assert.equal(open("how much should I charge for a haircut", "sales")[0], "finance/cost-of-goods-sold");
  for (const t of ["make a good answer key for my maths test", "Give a good answer to the interview question why do you want this job"]) assert.ok(!asks(t, ["teaching"]).includes("sales/de-escalation") && !asks(t, ["teaching"]).includes("prompting/few-shot-examples"), t);
  for (const id of Object.values(CHECK).flatMap((x) => x[1])) assert.ok(byId.has(id), id); for (const a of AREAS) assert.ok(checkOf(CHECK, a.id).question.endsWith("?"), a.id);
  assert.equal(open("write a python script that reads 2 GB csv and loads it to sql server, now it runs out of memory", "backend")[0], "aiapps/batch-processing"); assert.equal(open("two users edit the same order and the second one overwrites the first", "data")[0], "data/optimistic-locking");
  assert.equal(open("refactor this 900 line service class but dont break anything", "quality")[0], "quality/regression-test"); assert.notEqual(open("write a story about a vase, dont break it", "story")[0], "quality/regression-test");
  assert.equal(open("when supplier API is down our whole order page hangs", "backend")[0], "backend/timeout"); assert.ok(!found("when supplier API is down our whole order page hangs", ["backend"]).includes("whole")); assert.ok(found("rewrite the whole page", ["look"]).includes("whole"));
  assert.equal(open("prepare a test on irregular verbs for class 7", "teaching")[0], "teaching/learning-objective"); for (const t of ["write tests for the checkout", "write a unit test for the login", "make a test page about cats"]) assert.notEqual(open(t, "quality")[0], "teaching/learning-objective", t);
  assert.ok(asks("make a nice poster for school play, romeo and juliet, 12 may", ["teaching"]).includes("ui/call-to-action"));
  for (const t of ["Write tests for my class Invoice in C#", "Create a test for my class Calculator in Python", "Create tests for my class PaymentService with xUnit", "write tests for my class Invoice"]) { const f = fieldsOf(t, TERMS)[0]; assert.equal(f, "quality", t); for (const a of [f, "teaching"]) assert.notEqual(open(t, a)[0], "teaching/learning-objective", t + a); }
  for (const t of ["make a test for my class", "create a quiz for my class about WW2", "write a test for my class, 20 minutes", "make a quiz on fractions for my pupils"]) assert.equal(open(t, "teaching")[0], "teaching/learning-objective", t);
  const general = CHECK[""][0]; assert.equal(checkOf(CHECK, ["prompting", "writing"]).question, general); assert.equal(checkOf(CHECK, ["data", "teaching"]).question, general);
  assert.notEqual(checkOf(CHECK, ["backend", "data"]).question, general); assert.notEqual(checkOf(CHECK, "backend").question, general);
  assert.ok(!found("Everything hangs when I open the settings", ["quality"]).includes("everything")); assert.ok(found("improve everything", ["quality"]).includes("everything"));
  for (const t of ["My phone is out of memory, which photos can I delete", "We ran out of memory cards for the camera"]) assert.notEqual(open(t, "data")[0], "quality/profiling", t);
  assert.notEqual(open("Update the config and don't overwrite my comments", "backend")[0], "data/optimistic-locking"); assert.notEqual(open("When the internet service is down my mom stops calling me, write her a letter", "backend")[0], "backend/timeout");
  assert.equal(open("write a nightly sync of orders from our ERP to the web shop", "backend")[0], "backend/idempotency"); assert.equal(open("add an endpoint for invoices of a customer", "backend")[0], "security/authorization"); assert.equal(open("write tests for the discount calculation", "quality")[0], "prompting/edge-case");
  assert.notEqual(open("write a test for my English class", "teaching")[0], "prompting/edge-case"); assert.notEqual(open("add login with microsoft", "security")[0], "backend/idempotency");
  assert.ok(asks("make the jump in my platformer feel better", ["feel"]).includes("feel/coyote-time")); assert.ok(!asks("make the sword feel better", ["feel"]).includes("feel/coyote-time"));
  assert.ok(!asks("healthy dinner recipes for the week, quick ones", ["cooking"]).includes("quality/bottleneck")); for (const t of ["the recipe page is slow", "the dinner app is slow", "the recipe search is slow"]) assert.ok(asks(t, ["frontend"]).length > 1, t);
  assert.ok(asks("job ad for a driver, good company, nice team", ["people"]).includes("people/job-description")); assert.ok(!asks("make a nice team page", ["look"]).includes("people/job-description")); assert.ok(found("logo for a bakery, simple and elegant", ["look"]).includes("elegant"));
  assert.ok(found("this service is a mess and hard to test", ["quality"]).includes("mess")); assert.ok(!found("clean up the mess hall plan", []).includes("mess"));
  for (const [t, f, id] of [["query takes 40 seconds on the orders table, 20 million rows", "data", "data/database-index"], ["loads the csv from sftp every night into postgres, sometimes the file comes twice", "data", "backend/idempotency"], ["add login with company accounts", "security", "security/authentication"], ["add login with company accounts so people do not need another password", "security", "security/authentication"]]) assert.equal(open(t, f)[0], id, t);
  for (const t of ["water the plants twice a week", "send the newsletter email twice a month", "make a nice login page", "the meeting takes 40 minutes", "read the message twice"]) assert.ok(!["data/database-index", "backend/idempotency", "security/authentication"].includes(open(t, "writing")[0]), t);
  assert.ok(!found("sometimes the file comes twice", ["data"]).includes("sometimes")); assert.ok(found("sometimes the page is blank", ["frontend"]).includes("sometimes"));
  { const x = review("the dashboard is slow, make it faster", TERMS, VAGUE, ["frontend"]); assert.ok(!x.used.includes("analysis/dashboard") || !x.vague.some((v) => v.found.includes("dashboard"))); }
  assert.ok(!asks("write mail to collegues that they must not park in front of the building anymore, but nice", ["office"]).includes("sales/service-recovery"));
  assert.notEqual(open("i sent the message twice and she did not reply", "backend")[0], "backend/idempotency"); assert.ok(found("sometimes people book the same room twice", ["data"]).includes("sometimes"));
  assert.ok(!found("our sql report runs 12 minutes", ["data"]).includes("report")); assert.equal(open("our sql report runs 12 minutes", "data")[0], "data/database-index"); assert.ok(found("make a report for my boss", ["office"]).includes("report"));
  for (const t of ["nightly import of orders from SAP into our database", "write a script that syncs contacts from hubspot to our db every night", "sync orders with our erp"]) assert.equal(open(t, "backend")[0], "backend/idempotency", t);
  for (const t of ["Sync my phone with my car", "sync the subtitles with the video", "import duties for shoes from China"]) assert.notEqual(open(t, "backend")[0], "backend/idempotency", t);
  assert.equal(open("create a REST endpiont for uploading files", "backend")[0], "security/authorization"); assert.notEqual(open("Select the best photo, it takes 5 minutes to upload", "cloud")[0], "data/database-index");
  { const l = asks("write an offer for redesign of a dentist website, make it sound professional", ["look", "ui"]); assert.ok(l.includes("writing/tone-of-voice") && !l.includes("look/type-scale"), "" + l); }
  assert.ok(asks("give me nice colors for a yoga studio website", ["look"]).includes("look/analogous-colors")); assert.ok(!asks("make the button nice, the colors stay", ["ui"]).includes("look/analogous-colors"));
  { const l = asks("plan me a cheap dinner for 6 friends, something easy and tasty", ["look"]); assert.ok(!l.includes("cooking/braising"), "" + l); }
  { const l = asks("make me a logo for a small bakery, it should look modern but friendly", ["look"]); assert.ok(l.includes("image/style-reference") && !l.includes("prompting/few-shot-examples"), "" + l); } assert.ok(asks("write a friendly mail to my landlord", ["look"]).includes("writing/tone-of-voice"));
  assert.ok(!asks("the song should sound professional", ["sound"]).includes("writing/tone-of-voice")); assert.ok(asks("the song should sound professional", ["sound"]).includes("sound/mastering"));
  { const l = asks("write a python script that imports csv to postgres and make it robust", ["backend"]); assert.ok(l.includes("backend/idempotency") && !l.includes("cloud/autoscaling"), "" + l); } assert.ok(asks("make our api robust", ["backend"]).includes("quality/load-test"));
  assert.ok(asks("this service is messy and hard to test", ["quality"]).includes("backend/dependency-injection")); assert.ok(!found("this class is hard to test", ["quality"]).includes("hard")); assert.ok(found("the level is too hard", ["design"]).includes("hard"));
  assert.ok(!review("i want to loose some weight, make me a good training plan at home", TERMS, VAGUE, []).used.includes("look/font-weight"));
  assert.ok(found("Make the page load quicker", ["frontend"]).includes("quicker"));
  for (const own of [[], ["teaching"]]) assert.equal(open("Write unit tests for the OrderService class", fieldsOf("Write unit tests for the OrderService class", TERMS, own)[0])[0], "prompting/edge-case"); assert.equal(open("Create a nightly import of prices from the supplier csv", "office")[0], "backend/idempotency");
  for (const t of ["Need covid tests for the trip to Japan", "I need a pregnancy test for tomorrow", "Need rapid tests for our office"]) assert.notEqual(open(t, "backend")[0], "prompting/edge-case", t); assert.notEqual(open("Create an endpoint security policy for our laptops", "security")[0], "security/authorization");
  assert.ok(!asks("Make the jump scare better in my horror game", ["design"]).includes("feel/coyote-time")); assert.ok(!asks("Find me a good company to work for", ["people"]).includes("people/job-description"));
  for (const t of ["Make a simple website for lunch orders", "Build an easy app for planning family meals"]) { const l = asks(t, ["look"]); assert.ok(!l.some((id) => id.startsWith("cooking/")), t + l); } assert.ok(asks("an easy dinner for two", ["cooking"]).includes("cooking/mise-en-place"));
  assert.ok(!asks("Make the guitar sound more natural in my mix", ["sound"]).includes("writing/tone-of-voice"));
  { const w = (t) => review(t, TERMS, VAGUE, []).used.includes("look/font-weight"); for (const t of ["Calculate the weight of a package from the text file", "Track my weight in a simple app with bold headings"]) assert.ok(!w(t), t); for (const t of ["Use weight 600 for headings", "font weight 700", "the headings need a bold weight"]) assert.ok(w(t), t); }
  for (const t of ["This idea is hard to test with users", "Our hypothesis is hard to test"]) assert.ok(!asks(t, ["quality"]).includes("backend/dependency-injection"), t);
  assert.ok(asks("Make the excel import macro robust", ["office"]).length); assert.ok(asks("Make a robust CSV import for our products", ["backend"]).includes("backend/idempotency"));
  assert.ok(!review("Make the excel import macro robust", TERMS, VAGUE, []).used.includes("image/macro-shot")); assert.ok(review("a macro shot of a bee", TERMS, VAGUE, []).used.includes("image/macro-shot"));
  for (const t of ["make these user stories better", "write user stories for the checkout, they should be good", "improve my user story, it is not good enough"]) for (const own of [["product"], []]) { const l = asks(t, own); assert.ok(l.includes("prompting/acceptance-criteria") && !l.some((id) => id.startsWith("story/")), t + l); } assert.ok(asks("make my story better", ["story"]).includes("story/stakes"));
  assert.ok(asks("write python script that reads all csv files from folder and puts them to sql server, it must be robust", ["data"]).includes("data/transaction"));
  { const l = asks("my api is slow when many users export the report at once, fix it", ["backend"]); assert.ok(l.includes("quality/bottleneck") && !l.includes("sales/service-recovery") && !l.includes("analysis/dashboard"), "" + l); } assert.ok(found("the login is broken, fix it", ["backend"]).length);
  assert.ok(!found("developers always ask me many questions", ["product"]).includes("many")); assert.ok(found("the page has many buttons", ["ui"]).includes("many"));
  assert.equal(open("set up claude code for our repo so it does not break things and follows our style", "agents")[0], "agents/permission-rule"); assert.equal(open("two users edit the same invoice and one loses changes, how to solve it", "backend")[0], "data/optimistic-locking");
  assert.ok(asks("generate a picture of an old wizard in a forest for my game menu, make it look cool", ["image"]).includes("image/composition")); assert.ok(asks("write a job ad for a senior tester, it should attract good people", ["people"]).includes("people/job-description"));
  assert.ok(asks("make my prompt better", ["prompting"]).includes("prompting/few-shot-examples")); assert.ok(asks("write a better system prompt for my agent", ["agents"]).includes("prompting/few-shot-examples"));
  { const l = asks("write a good ticket for this bug", ["product", "quality"]); assert.ok(l.includes("prompting/edge-case") && !l.includes("sales/service-recovery"), "" + l); } assert.ok(!asks("make the ticket shop better", ["frontend"]).includes("product/definition-of-done"));
  assert.ok(!asks("write a good commit message for this change", ["quality"]).includes("prompting/few-shot-examples")); assert.ok(!asks("write a nice release note for our users", ["quality"]).includes("quality/refactoring"));
  assert.equal(fieldsOf("make this class better, it does too much", TERMS, ["backend"])[0], "quality"); assert.equal(fieldsOf("make a fun lesson for my class", TERMS, [])[0], "teaching");
  for (const t of ["Write a script for my podcast, make it better", "Write a movie script about a robot, make it better", "Write a script for a tiktok video, make it better", "write a script for a short film, make it better"]) assert.ok(!asks(t, ["quality"]).some((id) => id.startsWith("quality/")), t); assert.ok(asks("Write a script that renames files, make it better", ["quality"]).includes("quality/refactoring"));
  for (const t of ["Fix the bug in the login and write a release note", "Write a bug report for the login page", "Fix the bug in the login"]) for (const own of [["backend"], ["writing"], []]) { const l = asks(t, own); assert.ok(l.includes("quality/reproduction-steps") && !l.includes("sales/service-recovery"), t + own + l); } assert.ok(!asks("The customer found a bug in his jacket, reply to him", ["sales"]).includes("quality/reproduction-steps"));
  assert.ok(!asks("Make a picture of good people helping", ["image"]).includes("people/job-description")); assert.ok(asks("our startup looks for good people", ["people"]).includes("people/job-description"));
  for (const t of ["Make a photo gallery page and make it look cool", "Add an image slider to my site, make it look cool"]) assert.ok(!asks(t, ["look"]).includes("image/key-light"), t);
  for (const t of ["make me a study plan for my statistics exam in 3 weeks", "summarize chapter 4 of my statistics book", "help me learn statistics"]) assert.ok(!found(t, ["teaching"]).includes("statistics"), t); assert.ok(found("show the statistics on the page", ["ui"]).includes("statistics"));
  assert.equal(open("study plan for my biology exam in 2 weeks", "teaching")[0], "teaching/spaced-repetition");
  for (const t of ["write a python program that reads a csv with grades", "write a python function that sorts a list of names", "write code in python for my homework"]) { assert.equal(fieldsOf(t, TERMS, ["teaching", "writing"])[0], "backend", t); for (const f of ["teaching", "backend"]) assert.equal(open(t, f)[0], "prompting/edge-case", t + f); } assert.notEqual(open("write a mail about our java course", "writing")[0], "prompting/edge-case");
  for (const t of ["my python homework gives wrong result when the list is empty, fix it", "my python code does not work, fix it"]) { const l = asks(t, ["teaching"]); assert.ok(l.includes("quality/reproduction-steps") && !l.includes("sales/service-recovery"), t + l); } assert.ok(asks("the coffee machine does not work", ["interior"]).length);
  assert.ok(!asks("there is too much stuff on it, the page looks bad", ["look"]).includes("prompting/interview-prompt")); assert.ok(!asks("make a nice logo with a fox", ["image"]).includes("image/key-light"));
  for (const t of ["my excel formula is not working", "the vlookup is not working, it returns N/A"]) for (const own of [["office"], []]) { const l = asks(t, own); assert.ok(l.includes("quality/reproduction-steps") && !l.includes("sales/service-recovery"), t + l); }
  assert.ok(!asks("My relationship is not working", ["people"]).includes("quality/regression-test")); assert.ok(asks("the build is not working", ["quality"]).includes("quality/reproduction-steps"));
  for (const t of ["write a script for a youtube video about coffee", "Write a podcast script about sleep"]) assert.equal(open(t, fieldsOf(t, TERMS, [])[0])[0], "writing/target-audience", t);
  assert.equal(open("Write a go program that counts words", fieldsOf("Write a go program that counts words", TERMS, ["writing"])[0])[0], "prompting/edge-case"); assert.notEqual(fieldsOf("help me go to class every day", TERMS, [])[0], "backend");
  assert.ok(!found("Statistics for my exam: explain the t-test", ["teaching"]).includes("statistics")); assert.ok(!found("What bug is this with red wings", []).includes("bug")); for (const x of ["cumulative layout shift", "CLS"]) assert.ok(matches(x, TERMS.find((t) => t.term === "Layout shift")), x);
  const trouble = (t, f) => problemOf(t, OPEN, f)?.ids[0];
  assert.equal(trouble("I have a big table with invoices and some are there twice, how to find them", "office"), "data/deduplication"); assert.equal(trouble("remove duplicates from my list of names", "office"), "data/deduplication");
  assert.equal(trouble("add retry to the http client that calls the ERP api, sometimes it returns 503", "backend"), "backend/exponential-backoff"); assert.equal(trouble("Write a python script that loads a big csv to Azure SQL, it runs out of memory now", "backend"), "aiapps/batch-processing");
  for (const t of ["the meeting is twice a week", "this box is twice as big", "i got 503 guests for the wedding", "make the page better", "the double room is nice"]) assert.equal(trouble(t, "writing"), undefined, t);
  assert.ok(!found("our chatbot over company documents makes things up, how do I fix it", ["aiapps"]).includes("fix it"));
  for (const t of ["Clean the backlog: merge duplicates, and show the top 10", "Do not add a retry, find the cause", "Add rate limiting: 100 requests a minute per API key, return 429 with Retry-After"]) assert.equal(trouble(t, "backend"), undefined, t);
  assert.ok(!found("A message to parents of small pupils about the trip", []).includes("small")); assert.ok(found("make a small logo", ["image"]).includes("small"));
  for (const f of ["", "prompting", "backend"]) for (const t of ["The word is there twice in my essay, rephrase the sentence", "The room is double booked on Friday, write a polite email", "Your coffee is in there twice, tell the waiter politely", "She got 503 votes in the election, write a headline", "Write a letter that I got 429 crowns back too little", "My grandma is running out of memory, how do I talk with her about it", "Write house rules for guests: do not break anything, no smoking", "If the service is slow at the restaurant, what blocks a good review"]) assert.equal(trouble(t, f), undefined, t);
  assert.equal(trouble("There are duplicated rows in the table, get rid of them", "writing"), "data/deduplication"); for (const t of ["pandas MemoryError when reading big file", "it ends with OutOfMemoryException"]) assert.equal(trouble(t, "writing"), "aiapps/batch-processing", t);
  for (const t of ["we get 429 from the maps api", "the api returns 503 sometimes", "got a 502 bad gateway", "it throws error 504"]) assert.equal(trouble(t, "backend"), "backend/exponential-backoff", t);
  assert.equal(trouble("add a column to the guests table, dont break anything", "data"), "quality/regression-test"); assert.equal(trouble("when the api is down the restaurant page hangs", "backend"), "backend/timeout");
  for (const [q, id] of [["people put things in the basket but do not pay", "sales/abandoned-cart"], ["the stars and comments of other customers on the page", "writing/social-proof"], ["customer writes a bad review what do i answer", "sales/service-recovery"]]) assert.ok(search(q, TERMS, 3).some((t) => t.id === id), q);
  assert.ok(!found("write a mail to people who left things in the cart", ["sales"]).includes("things")); assert.ok(found("add filters, sorting and other things", ["ui"]).includes("things"));
  assert.ok(!found("what color of the label makes the jar look bigger", ["design"]).includes("bigger")); assert.equal(trouble("Add error handling to the upload: retry twice on a network failure", "backend"), undefined); assert.ok(found("make the logo bigger", ["look"]).includes("bigger"));
  assert.equal(trouble("write an import that handles errors properly", "backend"), "backend/error-handling"); assert.equal(trouble("how do I handle my failures in life", "writing"), undefined);
  assert.equal(trouble("put the buy button higher and make it more visible on mobile", "ui"), "look/above-the-fold"); assert.equal(trouble("make the button blue", "ui"), undefined);
  assert.match(openAsk("I need a contract for a helper who packs orders", OPEN, START, "people").question, /which country/); assert.doesNotMatch(openAsk("write a contract with a supplier of lamps", OPEN, START, "people").question, /which country/);
  for (const q of ["edge cases", "storyboards", "checkpoints", "staging tabel", "coupon"]) assert.ok(!weak(q, TERMS), q); for (const q of ["purple monkey", "where my packet is right now"]) assert.ok(weak(q, TERMS), q);
  assert.equal(trouble("Teach me handling failure well in life", "backend"), undefined); assert.equal(trouble("Put the elevator button higher on the wall so kids cannot reach it", "ui"), undefined);
  for (const t of ["Need a contract class with helper methods in C#", "Prepare a lesson on contracts for law students", "Write a contract helper function in Solidity"]) assert.doesNotMatch(openAsk(t, OPEN, START, "people")?.question ?? "", /which country/, t);
  const late = "write me an email to supplier that the windows are late again and we need them until friday, be polite but strong"; assert.equal(trouble(late, "sales"), "product/deadline"); assert.equal(trouble("write a mail to the supplier that our payment will be late", "sales"), undefined); assert.equal(trouble("write to my boss that I will be late", "sales"), undefined);
  assert.equal(open("check this contract with subcontractor if something is wrong for us", "people")[0], "people/contract-clause"); assert.notEqual(open("check this contract class in C#", "backend")[0], "people/contract-clause");
  assert.ok(!open("help me to answer the client, he is angry because of the noise and dust", "sales").includes("sales/return-policy")); assert.ok(open("answer the customer who wants to return the shoes", "sales").includes("sales/return-policy"));
  assert.ok(["ui", "frontend", "look"].includes(fieldsOf("make the dashboard look modern and clean", TERMS, ["backend"])[0])); assert.equal(search("money we keep back until the defects are repaired", TERMS, 1)[0].id, "finance/retention-money"); assert.equal(search("list of small things to finish before handover", TERMS, 1)[0].id, "interior/punch-list");
  for (const [q, id] of [["Kering", "Kerning"], ["Pacng", "Pacing"], ["golde hour", "Golden hour"], ["One-on-one", "One-on-one"], ["P&L", ""]]) { assert.ok(!weak(q, TERMS), q); if (id) assert.equal(search(q, TERMS, 1)[0].term.replace(/ \([^)]*\)/, ""), id); }
  for (const [t, f] of [["Write to the contractor that I will be late tomorrow", "sales"], ["Email to suppliers about our late opening hours", "sales"], ["My son does not handle failure well", "backend"], ["Move the power button higher on the case I print", "making"], ["Make the button on my remote control easier to find", "making"]]) assert.equal(trouble(t, f), undefined, t);
  assert.ok(!found("picture of a happy sun for my classroom, not scary", ["image"]).includes("scary")); assert.ok(found("make the cave scary", ["image"]).includes("scary")); assert.ok(found("the monster is not good, make it scary", ["story"]).includes("scary"));
  assert.equal(trouble("this query is slow, optimize it: select * from Orders o join Customers c", "data"), "data/query-plan"); assert.equal(trouble("why is my sql so slow", "backend"), "data/query-plan"); assert.equal(trouble("the page with search query field is nice", "data"), undefined);
  assert.match(openAsk("my sister has birthday, write funny poem", OPEN, START, "writing").question, /shared memory/); assert.doesNotMatch(openAsk("make a toast with cheese", OPEN, START, "cooking")?.question ?? "", /shared memory/); assert.doesNotMatch(openAsk("create a greeting card shop", OPEN, START, "ui")?.question ?? "", /shared memory/);
  for (const t of ["Make a toast notification for the save button", "Create a toast message component in React", "Make French toast for four people", "Write an essay about a poem by Robert Frost", "Make a quiz about the poem we read in class", "Create a poem database in Postgres"]) assert.doesNotMatch(openAsk(t, OPEN, START, "writing")?.question ?? "", /shared memory/, t); assert.match(openAsk("write a toast for my brother's wedding", OPEN, START, "writing").question, /shared memory/);
  for (const t of ["Select a wine from the menu, the service is slow", "Select photos from my trip, the upload is slow", "The SQL course is too slow for me", "My answer to customer queries is slow, write an apology"]) assert.notEqual(trouble(t, "data"), "data/query-plan", t); assert.equal(trouble("select * from orders is slow", "data"), "data/query-plan");
  const named = (t, near) => described(t, TERMS, review(t, TERMS, VAGUE, near).vague.flatMap((v) => v.found), near, review(t, TERMS, VAGUE, near).taken);
  for (const [t, near, id] of [["jump feels bad when I run off the edge", ["feel"], "feel/coyote-time"], ["two people buy the last ticket at the same time, handle it good", ["backend"], "backend/race-condition"], ["pixel art forest background that moves nice when the player walks", ["design", "visuals"], "visuals/parallax"], ["the page jumps when the picture loads, make it nice", ["frontend"], TERMS.find((t) => t.term === "Layout shift").id]]) assert.ok(named(t, near).includes(id), t + named(t, near));
  for (const [t, near] of [["the macro is slow", ["office"]], ["make a login page that looks modern", ["ui"]], ["make me a logo for a small bakery, it should look modern but friendly", ["look"]], ["Plan a 4 day trip to Rome with two children, not too expensive", ["teaching"]], ["make the page better", ["ui"]]]) assert.deepEqual(named(t, near), [], t);
  assert.equal(trouble("Import job sometimes creates duplicate rows when it is started twice, fix it", "data"), "backend/idempotency"); assert.equal(trouble("I started the task again after lunch", "writing"), undefined);
  assert.ok(!found("music for the menu, calm but not boring", ["sound"]).includes("boring")); assert.ok(found("the level is boring", ["design"]).includes("boring")); assert.ok(!found("the coin sound is annoying after some time", ["sound"]).includes("some"));
  assert.equal(fieldsOf("plan me a dinner for 4 people", TERMS, ["feel"])[0], "cooking"); assert.notEqual(fieldsOf("make a dinner planner app", TERMS, ["ui"])[0], "cooking"); assert.equal(search("tileable", TERMS, 1)[0].id, "visuals/seamless-texture");
  for (const [t, near, id] of [["Make the shop in my game better, all players buy the same sword", ["design"], "dominant-strategy"], ["Improve the table, I need months as columns instead of rows", ["office"], "pivot-table"], ["Make the spreadsheet better, the formula breaks when I copy it down", ["office"], "absolute-reference"], ["Make the search good, it sends a request after every letter I type", ["frontend"], "debounce"]]) assert.ok(named(t, near)[0]?.endsWith("/" + id), t + named(t, near));
  for (const t of ["make the import service better", "our message queue should be more reliable"]) assert.deepEqual(named(t, ["backend"]), [], t);
  assert.ok(!named("Write an email to my boss that I need two days off next week, make it polite and nice", ["writing"]).some((id) => /campaign|cadence|cold/.test(id))); assert.equal(named("write to a customer, package came broken, he wants money back", ["sales"])[0], "sales/service-recovery");
  for (const [t, near] of [["Make the bot cheaper, easy questions do not need the biggest model", ["aiapps"]], ["Make a good plan for my money, I want to have three months of costs saved for bad times", ["finance"]]]) assert.deepEqual(named(t, near), [], t);
  assert.ok(asks("make a picture of a woman drinking our herbal tea, it should look natural and not like AI", ["image"]).includes("image/photorealism")); assert.ok(asks("write a post, it should sound natural", ["writing"]).includes("writing/tone-of-voice")); assert.ok(!asks("a mail to the gas company about natural gas", ["writing"]).includes("image/photorealism"));
  const usedIn = (text) => review(text, TERMS, VAGUE, []).used;
  assert.ok(asks("make a banner for facebook for our spring sale, the text must be easy to read", ["image", "writing"]).includes("look/contrast-ratio")); assert.ok(!usedIn("make a banner for facebook for our spring sale").includes("look/spring-animation")); assert.ok(usedIn("add a spring animation to the button").includes("look/spring-animation"));
  assert.ok(!found("everything is grey, make it nicer", ["look"]).includes("everything")); assert.ok(found("rewrite everything", ["quality"]).includes("everything"));
  for (const [q, id] of [["the button that you want people to press", "ui/call-to-action"], ["when people leave the page without clicking", "analysis/bounce-rate"], ["same look of all our posts, colors and fonts", "look/style-guide"], ["how many people saw the post", "analysis/reach"], ["who exactly we want to reach", "writing/target-audience"]]) assert.equal(search(q, TERMS, 1)[0].id, id, q);
  assert.equal(found("This function is hard to read", ["quality"]).length, 1); assert.ok(!found("Our dashboard is easy to read, but add a filter", ["analysis"]).some((w) => /read/.test(w))); assert.ok(found("Make sure it is easy to read", ["writing"]).some((w) => /read/.test(w)));
  assert.ok(!asks("Send the customer the photos and write a natural reply", ["writing"]).includes("image/key-light")); assert.ok(asks("Send the customer the photos and write a natural reply", ["writing"]).includes("writing/tone-of-voice"));
  for (const [q, id] of [["what is landing page", "landing-page"], ["what is a landing page?", "landing-page"], ["what does long press mean?", "long-press"], ["search should suggest words while I type", "autocomplete"]]) assert.ok(search(q, TERMS, 1)[0].id.endsWith("/" + id), q);
  for (const [t, id, yes] of [["Our posts reach fewer people without ads", "analysis/reach", false], ["Make a table of our last posts: reach, likes", "analysis/reach", true], ["The ball has a bounce rate of 0.8 in the game", "analysis/bounce-rate", false], ["The bounce rate of our page is 80 %", "analysis/bounce-rate", true]]) assert.equal(review(t, TERMS, VAGUE, []).used.includes(id), yes, t);
  assert.ok(!found("we want to move from one big app to smaller services", ["backend"]).includes("smaller")); assert.ok(found("make the button smaller", ["ui"]).includes("smaller"));
  assert.ok(!found("my excel formula shows #N/A for some names but they are in the list", ["office"]).includes("some")); assert.ok(found("give me some exercises", ["fitness"]).includes("some")); assert.ok(found("answer this angry customer nicely", ["sales"]).includes("nicely"));
  assert.equal(named("Summarize this meeting, what we agreed and who does what", ["office"])[0], "office/meeting-minutes"); assert.equal(named("we want to move from one big app to smaller services, what should be first", ["backend"])[0], "backend/microservice"); assert.ok(!named("my knee hurts when i do squats, give me something else for legs", ["fitness"]).includes("fitness/doms"));
  assert.equal(named("Keep the header at the top of the screen when the user scrolls", ["frontend"])[0], "ui/sticky-header");
  for (const [t, id] of [["sales dropped in march, find out why from this table", "analysis/baseline"], ["revenue went down in april, tell me the reason, data is attached", "analysis/baseline"], ["my query counts some orders twice after I joined the items table", "analysis/grain"], ["totals are too high after join with order lines", "analysis/grain"], ["left join gives me more rows than the first table has", "analysis/grain"], ["the chart is messy, there are 14 lines in it and nobody can read it", "ui/visual-hierarchy"], ["the numbers in my report and in the ERP are not the same", "finance/reconciliation"]]) assert.equal(problemOf(t, OPEN, "analysis")?.ids[0], id, t);
  for (const t of ["write a mail to customers why costs went up", "two people joined the meeting twice", "the plot of my novel is confusing", "phone numbers in the report are different", "our orders grew by 5 percent", "make a chart of sales, not too many colors", "add a column to the table"]) assert.ok(!/one row|shop, product|turn grey|the truth/.test(problemOf(t, OPEN, "writing")?.question ?? ""), t);
  assert.ok(!found("plan a dinner for 6 people, i have a small kitchen and one oven", ["cooking"]).includes("small")); assert.ok(found("this page is confusing", ["ui"]).includes("confusing"));
  for (const [t, id] of [["Revenue is down 15 percent since June, tell me why", "analysis/baseline"], ["Why is our conversion rate so low", "analysis/baseline"], ["find the reason for the drop in sales", "analysis/baseline"], ["What made the churn rate jump", "analysis/baseline"], ["orders are counted several times when I join the items table", "analysis/grain"], ["Nobody understands my chart", "ui/visual-hierarchy"], ["Two reports show different revenue", "finance/reconciliation"], ["dashboard says 120, export says 134", "finance/reconciliation"]]) assert.equal(problemOf(t, OPEN, "analysis")?.ids[0], id, t);
  for (const [t, f] of [["Traffic goes down to the second server, why?", "cloud"], ["Tell the customer why the numbers on his invoice went up", "finance"], ["The user joined the room twice and sees duplicate rows in the chat", "backend"], ["Join two boards so that the table is twice as long", "making"], ["Draw an org chart that is not confusing", "office"], ["Write a mail that the figures in the report differ because of a late payment", "finance"], ["why did the score drop, sales are fine", "design"]]) assert.ok(!/one row|shop, product|turn grey|the truth/.test(problemOf(t, OPEN, f)?.question ?? ""), t);
  assert.deepEqual(listed("Terms:\n- Baseline / Segmentation: the value that you compare later numbers with\n- Idempotency and Unique constraint: no doubles", TERMS), ["analysis/baseline", "analysis/segmentation", "backend/idempotency", "data/unique-constraint"]);
  const notes = "make release notes from this list: fixed login bug, new export button, faster search. keep it simple"; assert.deepEqual(found(notes, ["product", "writing"]), ["simple"]); assert.ok(!asks(notes, ["product", "writing"]).some((id) => /^(?:quality|backend)/.test(id)), String(asks(notes, ["product", "writing"])));
  const story = asks("I need better acceptance criteria for this story: As a manager I want to see all orders", ["product", "writing"]); assert.ok(!story.some((id) => id.startsWith("story/")), String(story)); assert.ok(story.includes("prompting/edge-case"), String(story));
  assert.equal(problemOf("write tests for this function and make sure they are good", OPEN, "quality")?.ids[0], "prompting/edge-case"); assert.notEqual(problemOf("write a test of grammar for my class", OPEN, "teaching")?.ids[0], "prompting/edge-case");
  assert.equal(problemOf("sometimes two workers process the same message from the service bus queue and the customer gets two emails", OPEN, "backend")?.ids[0], "backend/idempotency"); assert.equal(problemOf("we have too many ideas for next quarter, help me decide what to do first", OPEN, "product")?.ids[0], "product/prioritization");
  assert.ok(asks("explain my mother how to back up photos from her phone, simple words", ["backend"]).includes("writing/plain-language")); assert.ok(found("Write a summary. Goal: make it better", ["writing"]).includes("better")); assert.equal(search("SLA", TERMS, 1)[0].id, "people/service-level-agreement");
  for (const [t, w] of [["Write a summary for my boss: it should be short, professional and clear", "professional"], ["Write a summary for my boss: short, professional and clear", "professional"], ["Add a summary at the top of the dashboard: make it look nice and easy to read", "nice"], ["Summarize this text: keep it professional", "professional"]]) assert.ok(found(t, ["office"]).includes(w), t + found(t, ["office"]));
  assert.ok(!found("Summarise this: we need a nicer logo and a faster page", ["office"]).length); for (const t of ["Write a test for the first aid module", "Write a test for the service staff in our restaurant", "My two servers bring the same order to a table"]) assert.ok(!/faked|same one/.test(problemOf(t, OPEN, "backend")?.question ?? ""), t);
  assert.deepEqual(listed("Terms:\n- Search and filter: find things in a list", TERMS).filter((id) => /filter/.test(id)).length <= 1, true);
  const orders = "make the orders page faster, it is really slow when there are many orders"; assert.equal(problemOf(orders, OPEN, "backend")?.ids[0], "backend/pagination"); assert.ok(!asks(orders, ["backend", "data"]).some((id) => id.startsWith("frontend/"))); assert.ok(asks("make the page faster", ["frontend"]).includes("frontend/core-web-vitals"));
  assert.ok(asks("add login to my web app, should be secure and simple", ["backend", "security"]).includes("prompting/scope")); assert.ok(asks("the code is too complicated, make it simple", ["backend"]).includes("quality/refactoring")); assert.ok(!found("our chatbot makes up things that are not in the documents", ["aiapps"]).includes("things"));
  for (const [q, id] of [["faq", "office/knowledge-base"], ["when the ticket goes to a higher colleague", "aiapps/escalation"]]) assert.equal(search(q, TERMS, 1)[0].id, id, q);
  for (const t of ["i need a simple api for notes", "write a simple background worker", "can you create a simple booking service", "build a simple tool for invoices"]) assert.ok(asks(t, ["backend", "data"]).includes("prompting/scope"), t);
  for (const t of ["build fails after a simple change, why", "make this service simple", "create it simple"]) assert.ok(!asks(t, ["backend", "data"]).includes("product/mvp"), t);
  for (const t of ["slow down the player when he carries many items", "the kitchen is slow when there are many orders on friday"]) assert.notEqual(problemOf(t, OPEN, "backend")?.ids[0], "backend/pagination", t);
  assert.ok(!found("create a quick summary of this code", ["backend"]).includes("quick")); assert.ok(found("make the api quick", ["backend"]).includes("quick")); assert.ok(!asks("make the animation slower", ["frontend"]).includes("frontend/core-web-vitals")); assert.equal(problemOf("make the animation slower", OPEN, "look")?.ids[0], "feel/easing");
  assert.equal(fieldsOf("our azure bill is too high, find what costs so much", TERMS, ["backend"])[0], "cloud");
  for (const [q, id] of [["change management", "people/change-management"], ["letter that says we dont take you", "people/rejection-letter"], ["warning letter", "people/formal-warning"], ["restructuring", "people/redundancy"], ["employer branding", "people/employer-branding"]]) assert.equal(search(q, TERMS, 1)[0].id, id, q);
  assert.equal(problemOf("write a mail to all employees that we will have less home office from march. people will be angry so make it nice", OPEN, "people")?.ids[0], "writing/key-message"); assert.notEqual(problemOf("write a mail to everybody who comes to my party", OPEN, "writing")?.ids[0], "writing/key-message");
  assert.equal(problemOf("the job imports the csv from the supplier every night, sometimes the file is broken", OPEN, "backend")?.ids[0], "backend/error-handling"); assert.ok(!found("write to the applicant, he was really good", ["people"]).includes("good")); assert.ok(found("write a good mail", ["people"]).includes("good"));
  assert.ok(!found("the deadline is not realistic, tell him", ["people"]).includes("realistic")); assert.ok(!found("read the log and tell me if something is strange", ["backend"]).includes("strange"));
  assert.ok(!shares("Please write it better and shorter, 5 minutes", "Write 5 better lines about the refund for a customer, please")); assert.ok(shares("Tell the customers about it", "Answer a customer who wants a refund"));
  const usedBy = (t) => review(t, TERMS, VAGUE, ["backend", "data", "quality"]).used;
  for (const t of ["restructuring of the order code into modules", "add redundancy to the database servers", "the main message queue is full", "change management table to customers", "limit how many times one ip can call the login"]) assert.ok(!usedBy(t).some((id) => /^people|key-message/.test(id)), t + usedBy(t));
  for (const [t, id] of [["Explain redundancy to a manager: notice period and money", "people/redundancy"], ["plan change management for the new cash register", "people/change-management"], ["put the main message in the first line", "writing/key-message"], ["who owns the IP in this contract", "people/intellectual-property"]]) assert.ok(usedBy(t).includes(id), t + usedBy(t));
  assert.notEqual(problemOf("the transition to the new api is slow", OPEN, "backend")?.ids[0], "feel/easing"); assert.equal(problemOf("write to staff that there is no bonus this year", OPEN, "people")?.ids[0], "writing/key-message"); assert.equal(problemOf("the csv from the supplier has broken lines", OPEN, "backend")?.ids[0], "backend/error-handling");
  assert.ok(!asks("upgrade costs grow too fast in my idle game", ["design"]).some((id) => /frame|p95|profil/.test(id)));
  assert.equal(problemOf("dates are one day off for users in america", OPEN, "backend")?.ids[0], "backend/utc"); assert.equal(problemOf("validate the vat number before saving the company", OPEN, "backend")?.ids[0], "security/input-validation"); assert.notEqual(problemOf("the train comes two hours too late", OPEN, "home")?.ids[0], "backend/utc");
  for (const [t, f, id] of [["write me a script for a 30 second reel, the start should be catchy so people dont scroll away", "writing", "writing/hook-writing"], ["write a catchy intro for my youtube video about cheap lenses", "image", "writing/hook-writing"], ["the voice in my video sounds like i am in a bathroom, how do i fix it", "sound", "sound/reverb"], ["the azure function sometimes times out when calling the SAP api, add something so it tries again but does not kill the SAP", "backend", "backend/exponential-backoff"], ["validate the vat number before saving the company", "finance", "security/input-validation"]]) assert.equal(problemOf(t, OPEN, f)?.ids[0], id, t);
  for (const t of ["write a catchy slogan for my cafe", "add an echo effect to the cave in my game", "validate my idea for a startup"]) assert.ok(!/hook-writing|reverb|input-validation/.test(problemOf(t, OPEN, "writing")?.ids[0] ?? ""), t); assert.ok(!usedBy("the voice in my video has a lot of echo").includes("story/voice-character"));
  for (const [t, id] of [["index of the last item", "data/database-index"], ["show the state of the order", "frontend/state"], ["sprint with shift", "product/sprint"], ["use a hook to load the data", "writing/hook-writing"]]) assert.ok(!review(t, TERMS, VAGUE, ["backend", "data"]).used.includes(id), t);
  for (const [t, id] of [["add an index on customer_id", "data/database-index"], ["keep the filter in the state of the page", "frontend/state"], ["plan the next sprint", "product/sprint"], ["write a hook for my reel", "writing/hook-writing"]]) assert.ok(review(t, TERMS, VAGUE, ["backend", "data"]).used.includes(id), t);
  for (const [t, id] of [["timestamps are off by an hour", "backend/utc"], ["orders from new york show up on the wrong day", "backend/utc"]]) assert.equal(problemOf(t, OPEN, "backend")?.ids[0], id, t);
  assert.notEqual(problemOf("make a video player with a start button that is not boring", OPEN, "frontend")?.ids[0], "writing/hook-writing"); for (const t of ["add echo to the voice in the cave", "the voice of the brand should echo our values"]) assert.notEqual(problemOf(t, OPEN, "sound")?.ids[0], "sound/reverb", t);
  assert.ok(!asks("make it work offline", ["mobile"]).includes("quality/reproduction-steps")); assert.ok(!asks("ef core loads the whole table into memory", ["backend"]).includes("product/non-goal"));
  assert.equal(grade({ box: 2, due: 0, n: 2, w: 3 }, false, "beginner", Date.now()).w, 3);
  for (const [t, f, id] of [["which washing machine should i buy, good and not expensive", "sales", "finance/budget"], ["is this good washing machine for 5 people?", "sales", "finance/budget"], ["my chicken is always dry, what am i doing wrong", "cooking", "cooking/internal-temperature"], ["write a letter to the city that the street lamp is broken", "image", "writing/key-message"], ["plan a nice birthday party for my 6 year old", "product", "prompting/constraint"], ["the azure function takes 10 seconds on first call in the morning", "cloud", "mobile/cold-start"]]) assert.equal(problemOf(t, OPEN, f)?.ids[0], id, t);
  for (const t of ["put the buy button on top, it should look good", "let customers buy a gift card", "add a chicken to my farm game, it walks into dry grass", "send an email to the customer", "which message broker should we use, good and simple"]) assert.ok(!["finance/budget", "cooking/internal-temperature", "writing/key-message"].includes(problemOf(t, OPEN, "frontend")?.ids[0]), t);
  assert.ok(!asks("which washing machine should i buy, good and not expensive", ["home", "interior"]).some((id) => /^interior|^look/.test(id))); assert.ok(review("make the buy button look good", TERMS, VAGUE, ["ui"]).vague.length);
  for (const t of ["the azure function takes 10 seconds on first call in the morning, how to solve it", "our lambda takes 9 seconds"]) assert.equal(review(t, TERMS, VAGUE, ["backend", "data"]).fields[0], "cloud", t); assert.notEqual(review("write a python function that sorts orders", TERMS, VAGUE, ["backend"]).fields[0], "cloud");
  const usedIt = (t, id) => review(t, TERMS, VAGUE, ["backend", "data"]).used.includes(id);
  for (const [t, id] of [["plan the next sprint with the team", "product/sprint"], ["unique index in postgres", "data/database-index"], ["write a redundancy letter", "people/redundancy"], ["protect our ip before we show it to investors", "people/intellectual-property"], ["hook for a video about react", "writing/hook-writing"]]) assert.ok(usedIt(t, id), t);
  for (const [t, id] of [["player can sprint for 3 seconds", "product/sprint"], ["terraform state is locked", "frontend/state"], ["sort customers by state", "frontend/state"], ["loop index is off by one", "data/database-index"], ["add a pre-push hook", "writing/hook-writing"], ["redundancy for the worker nodes", "people/redundancy"], ["missing key message in the console", "writing/key-message"]]) assert.ok(!usedIt(t, id), t);
  for (const [t, id] of [["customers can see invoices of other customers when they change the id in the url", "security/insecure-direct-object-reference"], ["someone pushed the api key to github", "security/secret-management"], ["passwords are stored in plain text, fix it", "security/password-hashing"], ["what if the whole region goes down", "cloud/failover"], ["the form is lost after a refresh", "ui/autosave"]]) assert.equal(problemOf(t, OPEN, "backend")?.ids[0], id, t);
  for (const t of ["add an e-mail field to the insurance form", "send letter pdf to the council api", "write to the authority table only once", "help me pick tablet breakpoint in css", "help me choose a camera angle for the boss fight", "cooking game where the fish sticks to the pan", "the pizza order page does not rise above 60 fps", "read the api key from the key vault", "let users view another customer"]) assert.ok(!/key-message|finance.budget|internal-temp|secret-man|insecure/.test(problemOf(t, OPEN, "backend")?.ids[0] ?? ""), t);
  for (const [t, id] of [["the dropdown is hidden behind the modal, fix it", "z-index"], ["dropdown shows under the modal", "z-index"], ["when i type in the search field the whole list is laggy", "debounce"], ["my useEffect runs again and again and calls the api forever", "side-effect"], ["the button is not centered in the div", "flexbox"], ["the styles of one component break another component", "css-selector"], ["clicking outside does not close the menu", "event-handler"], ["i cant reach the menu with the keyboard", "focus-state"], ["the background still scrolls when the modal is open", "overflow"], ["images look blurry on my macbook", "responsive-images"], ["change the column type in production without downtime", "migration"], ["write an email to a supplier that their API is unreliable", "key-message"]]) assert.ok(problemOf(t, OPEN, "frontend")?.ids[0].endsWith(id), t + problemOf(t, OPEN, "frontend")?.ids);
  for (const t of ["put the button under the header image", "add a menu under the profile picture", "type the name into the field and save it", "the hero is in the center of the story", "load the page twice as fast", "sort the results when the user types a name", "change the column width in the table", "add a page with a blurry background image", "show the total under the table", "play an effect when the player jumps"]) assert.ok(!/z-index|debounce|side-effect|flexbox|migration|responsive-images/.test(problemOf(t, OPEN, "frontend")?.ids[0] ?? ""), t + problemOf(t, OPEN, "frontend")?.ids);
  assert.equal(problemOf("memory grows until the server crashes after a few hours", OPEN, "backend")?.ids[0], "quality/memory-leak"); for (const t of ["the form sends twice when i click fast", "the date shows different on server and client", "error in one widget makes the whole page blank"]) assert.ok(problemOf(t, OPEN, "frontend")?.question.startsWith("Which steps"), t);
  for (const t of ["write an error message for a wrong password", "the shop shows different prices for members, add that"]) problemOf(t, OPEN, "frontend");
  for (const t of ["make a nice landing page where people want to buy a phone", "count the tokens in the code before we send it", "read the api key from key vault into the code", "show a dropdown below the button", "change the column width of the table in the live report", "split the text into two columns for the live blog", "write a page with a footer, contact data at the bottom"]) assert.ok(!/budget|secret-man|z-index|migration|flexbox/.test(problemOf(t, OPEN, "frontend")?.ids[0] ?? ""), t + problemOf(t, OPEN, "frontend")?.ids);
  for (const t of ["make a nice landing page where people want to buy a phone", "a nice birthday page for my shop", "should I buy a domain, and make a good logo"]) assert.ok(found(t, ["ui"]).length, t);
  for (const [t, id] of [["proofread my translation and don't change too much, just mistakes", "writing/proofreading"], ["check that i used the same term everywhere in this 40 page manual", "writing/glossary"], ["the translation sounds like a machine wrote it, fix it", "writing/literal-translation"], ["translate this contract from german to english", "writing/language-register"]]) assert.equal(problemOf(t, OPEN, "writing")?.ids[0], id, t);
  assert.ok(!named("translate this contract from german to english, keep the legal terms", ["writing"]).includes("frontend/internationalization")); assert.equal(review("proofread my translation, just mistakes", TERMS, VAGUE, ["writing"]).fields[0], "writing"); assert.notEqual(review("load the translation strings in the react app from json", TERMS, VAGUE, ["frontend"]).fields[0], "writing");
  for (const t of ["correct the address of the customer", "use the same name for the branch and the ticket", "translate the coordinates to the screen", "translate the sql query to linq"]) assert.ok(!/proof|language-reg/.test(problemOf(t, OPEN, "backend")?.ids[0] ?? ""), t);
  assert.deepEqual(found("the azure function times out when the file is bigger than 100 mb", ["cloud"]).filter((w) => w === "bigger"), []); assert.ok(found("make the button bigger", ["ui"]).includes("bigger"));
  for (const [t, f, id] of [["endpoint returns 500 when the body is empty, should be 400", "backend", "status-code"], ["api of the supplier is down sometimes and our page dies with it", "backend", "timeout"], ["users paste text that tells the bot to ignore the rules", "aiapps", "prompt-injection"], ["holes where someone can put sql in the search", "security", "sql-injection"], ["bot makes up product names", "aiapps", "hallucination"], ["always return json with these 4 fields", "aiapps", "structured-output"], ["need to know when the site is down before customers call", "cloud", "uptime"], ["deploy takes the site down for 2 minutes", "cloud", "zero-downtime-deployment"], ["the panel just appears, make it nicer", "ui", "easing"], ["move the passwords out of appsettings", "backend", "secret-management"], ["the slogan does not work in french, find something with the same effect", "writing", "transcreation"]]) assert.ok(problemOf(t, OPEN, f)?.ids[0].endsWith(id), t + problemOf(t, OPEN, f)?.ids);
  for (const [t, f] of [["add an endpoint that returns 200 orders", "backend"], ["show a banner when the shop is closed", "ui"], ["write the bot for our support chat", "aiapps"], ["return the orders as json", "backend"], ["put the sql in a separate file", "data"], ["it makes a table with all names", "data"], ["send me a mail when an order comes", "backend"]]) assert.ok(!/status-code|uptime|injection|halluc|structured-out/.test(problemOf(t, OPEN, f)?.ids[0] ?? ""), t);
  assert.equal(review("the bill for azure doubled", TERMS, VAGUE, ["backend"]).fields[0], "cloud"); assert.equal(review("build in github actions takes 20 min, npm install every time", TERMS, VAGUE, ["backend", "agents"]).fields[0], "quality");
  for (const [t, id] of [["post editing form does not save", "writing/post-editing"], ["localization of the robot with lidar", "writing/localization"], ["back translation of the coordinates", "writing/back-translation"]]) assert.ok(!usedIt(t, id), t);
  assert.deepEqual(listed("- Regression: something that worked and is now broken", TERMS), ["quality/regression-test"]); assert.deepEqual(listed("- Regression: a line through the points that predicts a number from another number", TERMS), ["analysis/regression-analysis"]);
  { const t = "add a button to export invoices to csv, keep it simple and dont break anything"; assert.ok(asks(t, ["office", "product"]).includes("prompting/scope"), String(asks(t, ["office", "product"]))); assert.ok(!asks(t, ["office", "product"]).includes("look/minimalism")); assert.equal(problemOf(t, OPEN, "frontend")?.ids[0], "quality/regression-test"); assert.ok(!found(t, ["office", "product"]).some((w) => /break/.test(w))); }
  assert.ok(!asks("add a simple button", ["ui"]).includes("product/mvp")); assert.ok(!asks("write a mail to my boss, keep it simple", ["writing"]).includes("product/mvp")); assert.ok(!found("write unit tests for this code, good coverage", ["backend"]).includes("good"));
  assert.equal(problemOf("people sign up but they never come back after first day, what can i do", OPEN, "product")?.ids[0], "product/retention");
  assert.deepEqual(search("people put things in the cart but dont pay", TERMS, 3).map((t) => t.id), search("people put things in the cart but don't pay", TERMS, 3).map((t) => t.id));
  { const own = ["backend", "data", "cloud", "aiapps", "agents"]; for (const t of ["make this easier", "is there an easy way to do this", "make it work", "make it better", "can you fix this"]) assert.ok(own.includes(review(t, TERMS, VAGUE, own).fields[0]), t + review(t, TERMS, VAGUE, own).fields[0]); assert.equal(review("make this easier", TERMS, VAGUE, ["fitness"]).fields[0], "fitness"); }
  assert.ok(asks("the request takes too long", ["backend"]).includes("quality/profiling"), String(asks("the request takes too long", ["backend"]))); assert.ok(!found("the request takes too long", ["backend"]).includes("long")); assert.ok(found("the text is too long", ["writing"]).some((w) => /long/.test(w)));
  assert.deepEqual(listed("**Term:** Idempotency\n**Meaning:** same result when it runs twice", TERMS), ["backend/idempotency"]); assert.deepEqual(listed("Terms:\n- Database indexes: help to find rows\n- Repositories: the folders with the code\n- Branches: lines of work", TERMS).length, 3);
  assert.deepEqual(listed("- Drift: the infrastructure no longer matches the code", TERMS), ["cloud/configuration-drift"]); assert.deepEqual(listed("- Hook: a function that lets a React component use state", TERMS), ["frontend/react-hook"]);
  assert.ok(!found("words dont break in the narrow column", ["frontend"]).some((w) => /break/.test(w)));
  for (const [t, id] of [["pipeline failed at night and nobody noticed, I want to know next time", "quality/alert-rule"], ["monitor the nightly job and warn me on teams when it fails", "quality/alert-rule"], ["his table change broke our report", "data/data-contract"], ["there are strange values in the price column of the table", "data/data-quality-check"]]) assert.equal(problemOf(t, OPEN, "data")?.ids[0], id, t);
  for (const t of ["show a message when the password is wrong", "tell the user if the form is not complete", "send an email when an order comes", "write a job ad for a data engineer", "buy a monitor for the office", "nobody noticed the hero at the party"]) assert.notEqual(problemOf(t, OPEN, "backend")?.ids[0], "quality/alert-rule", t);
  assert.ok(!found("a logo for my small coffee stand", ["image"]).includes("small")); assert.ok(found("make the button small", ["ui"]).includes("small")); assert.ok(!usedIt("play a heartbeat sound when the player is afraid", "quality/heartbeat"));
  assert.equal(open("add a chat to our intranet that answers questions from company documents and doesn't make things up", "aiapps")[0], "aiapps/rag"); assert.equal(problemOf("send us a mail when the backup did not run", OPEN, "backend")?.ids[0], "quality/alert-rule");
  for (const t of ["start running the tests in ci", "try running the server locally", "start running the migration on staging"]) assert.notEqual(problemOf(t, OPEN, "quality")?.ids[0], "fitness/progressive-overload", t); assert.equal(problemOf("i want to start running again", OPEN, "fitness")?.ids[0], "fitness/progressive-overload");
  for (const t of ["text me when the import dies", "let us know on slack if the backup did not run", "i want an email if the job doesnt finish by 7"]) assert.equal(problemOf(t, OPEN, "backend")?.ids[0], "quality/alert-rule", t);
  for (const [t, q] of [["numbers dont match", /two numbers/], ["disk is full on the prod server, clean it", /What fills it/], ["tests take 40 minutes", /longest/], ["container gets killed at night", /last log line/], ["the csv has dates in 3 formats", /Which formats/], ["write tests for the weird cases", /Which inputs/]]) assert.match(problemOf(t, OPEN, "backend")?.question ?? "", q, t);
  assert.ok(!found("logo looks cheap", ["look"]).includes("cheap")); assert.ok(found("a cheap flight to Rome", ["home"]).includes("cheap")); assert.ok(!usedIt("react hook for window size", "agents/hook")); assert.ok(!usedIt("my heartbeat is 150 when i run", "quality/heartbeat"));
  assert.equal(listed("1. Name: Race condition\n   Definition: two things at once\n2. Name: Deadlock\n   Definition: both wait forever", TERMS).length, 2); assert.equal(review("this takes too long", TERMS, VAGUE, ["backend"]).fields[0], "backend");
  { const t = "write playwright test for checkout, it must be stable, now it fails randomly every few runs"; assert.equal(problemOf(t, OPEN, "quality")?.ids[0], "quality/flaky-test"); assert.ok(!asks(t, ["quality"]).includes("quality/load-test")); assert.ok(found("our server must be stable", ["backend"]).includes("stable")); }
  for (const [q, id] of [["check that old features still work after change", "quality/regression-test"], ["try the smallest and biggest allowed value", "quality/boundary-value-analysis"], ["table design without repeated data", "data/normalization"]]) { const hits = search(q, TERMS, 3); assert.equal(hits[0].id, id, q); assert.ok(!weak(q, TERMS), q); }
  assert.equal(problemOf("i need test data for customers form, make 50 rows", OPEN, "quality")?.ids[0], "quality/test-data"); assert.ok(!found("make a bug report from this", ["quality"]).includes("report"));
  for (const t of ["try running claude in the background", "learn running docker containers", "start with cycling through the api keys"]) assert.notEqual(problemOf(t, OPEN, "agents")?.ids[0], "fitness/progressive-overload", t); for (const t of ["i want to start running", "start yoga twice a week", "learn swimming, i am 40"]) assert.equal(problemOf(t, OPEN, "fitness")?.ids[0], "fitness/progressive-overload", t);
  assert.ok(!usedIt("add a regression test for this bug", "analysis/regression-analysis")); assert.ok(usedIt("run a linear regression on the prices", "analysis/regression-analysis")); assert.ok(!usedIt("the pipeline is unstable", "sales/sales-pipeline")); assert.ok(usedIt("put these deals in our pipeline", "sales/sales-pipeline")); assert.ok(!usedIt("add a store locator to the page", "quality/locator"));
  assert.ok(!found("make the page look less cheap", ["ui"]).includes("cheap")); assert.ok(usedIt("write a hook that lints my react components after claude edits them", "agents/hook")); assert.ok(usedIt("heartbeat for the music service so we see when it dies", "quality/heartbeat"));
  for (const t of ["report total is different from what the erp shows", "sales in the dashboard and in the erp are not the same"]) assert.match(problemOf(t, OPEN, "data")?.question ?? "", /two numbers|numbers/i, t); assert.match(problemOf("the server has no space left", OPEN, "cloud")?.question ?? "", /What fills it/);
  assert.doesNotMatch(problemOf("our service gets killed by the competition", OPEN, "cloud")?.question ?? "", /log line/); assert.doesNotMatch(problemOf("show the date in the local format", OPEN, "ui")?.question ?? "", /Which formats/);
  for (const [t, f, id] of [["after windows update one server doesnt boot, i need to get it back fast", "cloud", "cloud/recovery-time-objective"], ["need to get the site back fast when the deploy fails", "backend", "cloud/recovery-time-objective"], ["which certificates in Key Vault expire soon, write a script", "security", "quality/alert-rule"], ["show me which user accounts expire soon", "backend", "quality/alert-rule"]]) { assert.equal(problemOf(t, OPEN, f)?.ids[0], id, t); assert.ok(!found(t, [f]).some((w) => /fast|soon/.test(w)), t); }
  assert.ok(!found("our website certificate expired again and nobody noticed, how to do it better", ["cloud"]).includes("better")); assert.ok(found("make the orders page fast", ["backend"]).includes("fast")); assert.ok(found("we need this soon", ["product"]).includes("soon")); assert.ok(found("make the website look better", ["ui"]).includes("better")); assert.notEqual(problemOf("bring the ball back fast to the goalkeeper", OPEN, "feel")?.ids[0], "cloud/recovery-time-objective");
  assert.equal(fieldsOf("prepare slides for management why we should rewrite the old ERP module", TERMS)[0], "office"); assert.equal(search("give the user only the rights he needs", TERMS, 3)[0].id, "security/least-privilege"); assert.equal(search("the server moves the work to another one when it dies", TERMS, 3)[0].id, "cloud/failover");
  for (const t of ["write an ad for our bakery", "show an ad after level 3", "ad hoc report for finance", "Write a funny AD for our shop"]) assert.ok(!usedIt(t, "cloud/active-directory"), t); for (const t of ["create the users in Active Directory", "sync the groups from our AD to the app"]) assert.ok(usedIt(t, "cloud/active-directory"), t);
  assert.ok(!usedIt("jwt token expired, refresh it silently", "prompting/token")); assert.ok(usedIt("keep the answer under 500 tokens", "prompting/token")); assert.ok(!usedIt("data pipeline for sales orders", "sales/sales-pipeline"));
  for (const t of ["jwt token expired, refresh it silently", "the player runs out of ammo this early", "coupon expires next week, show a banner", "make the app run again fast on old phones", "put the button back quickly on the app header"]) assert.doesNotMatch(problemOf(t, OPEN, "backend")?.question ?? "", /Within how many days|be down/, t);
  for (const [t, f, q] of [["queue keeps growing", "backend", /per minute/], ["export takes forever", "backend", /how many rows/], ["chatbot ignores my rules", "aiapps", /Which rule/], ["server costs doubled", "cloud", /which service costs/], ["who broke the build", "quality", /last version that worked/], ["tests pass locally only", "quality", /different there/], ["i want to see who opened a patient record", "security", /Which actions/], ["let people undo a deletion", "ui", /come back/], ["it stopped in the middle and only half of the invoices were sent", "backend", /done already/], ["our tokens never expire", "security", /stay valid/], ["support can see too much customer data", "security", /Which role/], ["restore the database as fast as possible", "data", /From which copy/], ["passwords about to expire, send a reminder", "security", /Within how many days/]]) assert.match(problemOf(t, OPEN, f)?.question ?? "", q, t);
  assert.ok(!found("hero gets stronger every level", ["design"]).length); assert.ok(found("i want to get stronger", ["fitness"]).length); assert.notEqual(fieldsOf("make a slide for the player to escape", TERMS, ["feel"])[0], "office"); assert.equal(fieldsOf("support can see too much customer data", TERMS, ["security"])[0], "security");
  for (const [t, id] of [["copy it to the sd card", "analysis/standard-deviation"], ["mix the flour with eggs", "sound/mixing"], ["the bom at the start of the utf-8 file", "making/bill-of-materials"], ["burn the rom image", "fitness/range-of-motion"], ["po file for translations", "finance/purchase-order"]]) assert.ok(!usedIt(t, id), t); assert.ok(usedIt("add fog to the level", "visuals/fog")); assert.ok(usedIt("send a PO to the supplier", "finance/purchase-order"));
  for (const [t, f, id] of [["on iphone my page can be moved a little to the right and there is white space, fix it", "ui", "frontend/overflow"], ["fix the horizontal scroll on iphone", "frontend", "frontend/overflow"], ["make the header on my wordpress site stay on top when scrolling, now it hides the title of the section", "ui", "ui/sticky-header"], ["the agent changes files I did not ask for and says it is done when tests fail", "agents", "prompting/scope"], ["claude says tests pass but they dont", "agents", "prompting/success-check"], ["the menu is behind the picture", "ui", "frontend/z-index"], ["the keyboard covers the input on android", "mobile", "mobile/virtual-keyboard"]]) assert.equal(problemOf(t, OPEN, f)?.ids[0], id, t);
  for (const t of ["add a horizontal scroll gallery for the photos", "the hero moves to the right when I press D", "claude, change the files and say when you are done", "the agent adds a comment to each ticket"]) assert.ok(!/wider than the screen|may it touch|proves it/.test(problemOf(t, OPEN, "feel")?.question ?? ""), t);
  assert.ok(!usedIt("on iphone there is white space on the right, fix it", "look/white-space")); assert.ok(usedIt("more white space between the cards", "look/white-space")); assert.ok(!usedIt("it hides the title of the section", "writing/headline")); assert.ok(usedIt("write a title for my article", "writing/headline"));
  assert.ok(!found("price in bold, legal text is 12px", ["ui"]).includes("bold")); assert.ok(found("make the design bold", ["ui"]).includes("bold")); assert.ok(!found("button text is hard to read on the photo", ["ui"]).includes("hard to read")); assert.ok(TERMS.every((t) => !/\bD:[A-Z]/.test(t.precise)), "a Windows path lost its backslash"); assert.equal(search("page moves sideways on phone", TERMS, 3)[0].id, "frontend/overflow"); assert.equal(search("text over picture is not readable", TERMS, 3)[0].id, "ui/scrim");
  for (const t of ["fix the header and keep the rest as it is", "center the login form on the page", "mix the flour with eggs", "the race for the city hall", "the season starts in march"]) assert.deepEqual(review(t, TERMS, VAGUE, []).used.filter((id) => /rest-api|authentication|mixing|race-condition|season/.test(id)), [], t);
  for (const [t, id] of [["write a REST endpoint for orders", "backend/rest-api"], ["add a login with Google to the API", "security/authentication"], ["use a card for each product in the grid of the page", "ui/card"]]) assert.ok(usedIt(t, id), t);
  for (const [t, f, id] of [["it made up an error message that was never in the log", "agents", "prompting/hallucination"], ["codex uses a library function that does not exist", "agents", "prompting/hallucination"], ["chatbot tells customers prices that are not true", "aiapps", "prompting/grounding"], ["the bot does not say where it got the information", "aiapps", "aiapps/citation"], ["bot returns json with text around it", "aiapps", "prompting/structured-output"], ["check that email is valid before saving", "frontend", "ui/inline-validation"], ["get the latest order for each customer", "data", "data/window-function"], ["our openai bill tripled this month", "aiapps", "cloud/cost-alert"], ["date shows one day earlier for some users", "backend", "backend/utc"]]) { assert.equal(problemOf(t, OPEN, f)?.ids[0], id, t); assert.ok(!found(t, [f]).some((w) => /^(?:check|latest|made up)$/.test(w)), t); }
  assert.match(openAsk("check my text", OPEN, START, "writing").question, /Review for what/); assert.doesNotMatch(openAsk("check that the total fits", OPEN, START, "backend").question, /Review for what/); assert.deepEqual(unlisted("**Terms used:** Debounce (wait), Pagination (pages).", TERMS), []);
  for (const t of ["carousel should slide sideways when i swipe", "the piano keyboard covers three octaves"]) assert.ok(!/wider than the screen|somebody types/.test(problemOf(t, OPEN, "ui")?.question ?? ""), t);
  { const t = "two users edit the same customer at the same time and the second one overwrites the first, solve it", names = (x) => described(x, TERMS, [], ["backend"]); assert.ok(!names(t).includes("agents/git-worktree")); assert.ok(names("two agents edit the same files at the same time in one repo").every((id) => id.startsWith("agents/"))); }
  for (const [t, f, id] of [["app is slow when it starts, some users wait 6 seconds", "mobile", "mobile/cold-start"], ["the list must scroll fast on older android", "mobile", "frontend/jank"], ["notifications dont arrive on some xiaomi phones", "mobile", "quality/reproduction-steps"], ["some requests time out in the evening", "backend", "quality/reproduction-steps"], ["excel with sums by region and month", "analysis", "analysis/pivot-table"]]) { assert.equal(problemOf(t, OPEN, f)?.ids[0], id, t); assert.deepEqual(found(t, [f]).filter((w) => /^(?:some|slow|fast|long)$/.test(w)), [], t); }
  assert.ok(found("add some users for the test", ["backend"]).includes("some")); assert.ok(found("a long break between the lessons", ["teaching"]).includes("long")); assert.ok(!found("long form, make it nice", ["ui"]).includes("long")); assert.ok(found("the page is slow", ["frontend"]).includes("slow")); assert.ok(!usedIt("ask for the location permission later", "agents/permission-rule"));
  const used = (text) => review(text, TERMS, VAGUE, []).used;
  assert.ok(!used("contract for renting the gym").includes("backend/api-contract")); assert.ok(!used("the menu slides in").includes("office/slide-deck")); assert.ok(used("five slides about bees").includes("office/slide-deck"));
  const term = (name) => TERMS.find((t) => t.term === name);
  assert.ok(checkPrompt("Shake the screen for 200 ms, at most 6 px", term("Screen shake"))[0].ok); assert.ok(checkPrompt("The enemy gets knocked back 2 tiles", term("Knockback"))[0].ok);
});

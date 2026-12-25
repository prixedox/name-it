import assert from "node:assert/strict";
import test from "node:test";
import { AREAS, TERMS, byId } from "./data/index.js";
import { PLAYBOOKS } from "./data/playbooks.js";
import { DEMOS } from "./demos.js";
import { grade, stepsFor, buildSession, matches, mentions, checkPrompt, search, startOfDay, DAY } from "./core.js";

const NOW = new Date(2026, 11, 25, 15).getTime();

test("content is complete and consistent", () => {
  assert.equal(byId.size, TERMS.length, "duplicate ids");
  for (const t of TERMS) {
    for (const k of ["term", "plain", "def", "vague", "precise", "trap"]) assert.ok(t[k]?.length > 2, `${t.id}: ${k}`);
    assert.ok([1, 2, 3].includes(t.level), t.id);
    assert.ok(!mentions(t.plain, t), `${t.id}: situation gives the word away`);
    assert.ok(checkPrompt(t.precise, t).every((c) => c.ok), `${t.id}: model prompt fails its own check`);
    if (t.demo) assert.ok(DEMOS[t.demo], `${t.id}: demo ${t.demo}`);
  }
  for (const a of AREAS) assert.ok(a.rows.length >= 8, a.id);
  const used = new Set(TERMS.map((t) => t.demo));
  for (const d of Object.keys(DEMOS)) assert.ok(used.has(d), `unused demo ${d}`);
});
test("playbooks link to real words", () => {
  for (const p of PLAYBOOKS) for (const s of p.steps) { assert.equal(s.length, 5); for (const id of s[4]) assert.ok(byId.has(id), `${p.id}: ${id}`); }
});
test("scheduling", () => {
  assert.equal(grade(undefined, true, "beginner", NOW).box, 1);
  assert.equal(grade(undefined, true, "engineer", NOW).box, 3);
  assert.equal(grade({ box: 5 }, false, "engineer", NOW).box, 1);
  assert.equal(grade({ box: 6 }, true, "beginner", NOW).box, 6);
  assert.equal(grade(undefined, true, "beginner", NOW).due, startOfDay(NOW + DAY));
});
test("tracks get different exercises", () => {
  assert.deepEqual(stepsFor(undefined, "beginner"), ["choose", "reveal"]);
  assert.deepEqual(stepsFor(undefined, "engineer"), ["type", "write", "reveal"]);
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
});
test("prompt check", () => {
  const t = byId.get("feel/hitstop");
  assert.ok(checkPrompt(t.precise, t).every((c) => c.ok));
  assert.ok(checkPrompt("make it better", t).every((c) => !c.ok));
});
test("plain-language search finds the word", () => {
  const top = (q) => search(q, TERMS).slice(0, 3).map((t) => t.id);
  assert.ok(top("screen trembles after explosion").includes("feel/screen-shake"));
  assert.ok(top("grey shapes while loading").includes("ui/skeleton-screen"));
  assert.ok(top("user clicked pay twice").includes("backend/idempotency"));
  assert.ok(top("jump after leaving the ledge").includes("feel/coyote-time"));
  assert.deepEqual(search("the", TERMS), []);
});

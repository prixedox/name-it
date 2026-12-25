import { AREAS, TERMS, byId } from "./data/index.js";
import { PLAYBOOKS } from "./data/playbooks.js";
import { buildSession, checkPrompt, grade, isDue, matches, search, stepsFor } from "./core.js";
import { mount } from "./demos.js";

const KEY = "name-it.v1", app = document.querySelector("#app");
const blank = () => ({ track: null, areas: [], cards: {} });
const valid = (s) => s && typeof s === "object" && [null, "beginner", "engineer"].includes(s.track) && Array.isArray(s.areas) && s.cards && typeof s.cards === "object";
function clean(s) {
  const cards = Object.fromEntries(Object.entries(s.cards).filter(([id, c]) => byId.has(id) && Number.isInteger(c?.box) && c.box >= 1 && c.box <= 6 && Number.isFinite(c.due)).map(([id, c]) => [id, { box: c.box, due: c.due }]));
  return { track: s.track, areas: s.areas.filter((a) => AREAS.some((x) => x.id === a)), cards };
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return valid(s) ? clean(s) : blank(); } catch { return blank(); } }
let state = load(), session = null, stops = [], guideTrack = null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: progress lasts until the tab closes */ } };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const area = (id) => AREAS.find((a) => a.id === id);
const areaName = (t) => area(t.area).name;
const LEVEL = ["", "Basic", "Builder", "Engineer"];
const known = (id) => (state.cards[id]?.box ?? 0) >= 4;

function show(html, { focus = true } = {}) {
  stops.forEach((s) => s()); stops = [];
  app.innerHTML = html;
  app.querySelectorAll("[data-demo]").forEach((el) => stops.push(mount(el, el.dataset.demo, { controls: el.dataset.controls !== "no", label: el.dataset.label })));
  if (focus) { window.scrollTo(0, 0); (app.querySelector("[autofocus]") ?? app.querySelector("h1"))?.focus({ preventScroll: true }); }
}
const demo = (t, controls) => (t.demo ? `<div class="demo" data-demo="${t.demo}" data-controls="${controls ? "yes" : "no"}" data-label="${esc(controls ? `Live demo: ${t.def}` : t.plain)}"></div>` : "");
const correction = (t) => `<div class="fix"><p class="vague"><span class="sr">Vague prompt: </span><s>${esc(t.vague)}</s></p><p class="precise"><span class="sr">Precise prompt: </span>${esc(t.precise)}</p><button class="link" type="button" data-copy="${esc(t.precise)}">Copy prompt</button></div>`;
const wordLink = (t) => `<a class="word" href="#/word/${t.id}">${esc(t.term)}</a>`;

function home() {
  if (!state.track || !state.areas.length) return setup();
  const now = Date.now(), due = TERMS.filter((t) => isDue(state.cards[t.id], now)).length, seen = Object.keys(state.cards).length, plan = buildSession(TERMS, state, now);
  const next = Object.values(state.cards).map((c) => c.due).filter((d) => d > now).sort((a, b) => a - b)[0];
  show(`<h1 tabindex="-1">${plan.length ? "Today’s practice" : "Nothing left for today"}</h1>
  ${plan.length ? `<p class="lead">${due ? `${Math.min(due, 12)} to repeat, ` : ""}${plan.length - Math.min(due, 12)} new. About ${Math.max(2, Math.round(plan.length * (state.track === "engineer" ? 1 : 0.7)))} minutes.</p><p><button class="btn" data-act="start">Start practice</button></p>`
    : `<p class="lead">${next ? `The next words come back on ${new Date(next).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.` : ""} You have started every word in your areas. <a href="#/settings">Add an area</a>.</p>`}
  <h2>Your areas</h2><ul class="areas">${state.areas.map((id) => { const all = TERMS.filter((t) => t.area === id), k = all.filter((t) => known(t.id)).length, s = all.filter((t) => state.cards[t.id]).length; return `<li><a href="#/words/${id}"><span>${esc(area(id).name)}</span><span class="count">${s} of ${all.length} started, ${k} known</span><span class="bar" aria-hidden="true"><i style="width:${(s / all.length) * 100}%"></i><b style="width:${(k / all.length) * 100}%"></b></span></a></li>`; }).join("")}</ul>
  <h2>Building something now?</h2><p>Describe what you see and <a href="#/find">find the word</a>, or follow a <a href="#/build">build guide</a> with ready prompts.</p>
  ${seen ? "" : `<p class="note">A word counts as known after you recall it several times over about two weeks.</p>`}`);
}

function setup() {
  const groups = [...new Set(AREAS.map((a) => a.group))];
  show(`<h1 tabindex="-1" class="hero"><s>Make it feel better.</s><span>Add 80 ms of hitstop.</span></h1>
  <p class="lead">AI builds what you can name. Learn the words that people in the field use, and practise putting them into prompts.</p>
  <form id="setup"><fieldset><legend>How much have you built before?</legend>
  <label class="pick"><input type="radio" name="track" value="beginner" ${state.track !== "engineer" ? "checked" : ""}><span><strong>I am new to this</strong>You choose from four words, see an example, and recall it on later days.</span></label>
  <label class="pick"><input type="radio" name="track" value="engineer" ${state.track === "engineer" ? "checked" : ""}><span><strong>I build software already</strong>You answer from memory and write the prompt first. Words you know get skipped quickly.</span></label></fieldset>
  <fieldset><legend>What do you want to build?</legend>${groups.map((g) => `<div class="group"><h3>${g}</h3>${AREAS.filter((a) => a.group === g).map((a) => `<label class="chip"><input type="checkbox" name="area" value="${a.id}" ${(state.areas.length ? state.areas : ["prompting"]).includes(a.id) ? "checked" : ""}><span>${esc(a.name)}</span></label>`).join("")}</div>`).join("")}</fieldset>
  <p class="error" role="alert" hidden>Choose at least one area.</p><button class="btn">Save and continue</button></form>`);
}

function startSession() { const ids = buildSession(TERMS, state, Date.now()); if (!ids.length) return home(); session = { queue: ids, total: ids.length, done: 0, right: 0, missed: [], i: 0 }; begin(); }
function begin() {
  const id = session.queue[0]; if (!id) return finish();
  const t = byId.get(id), retry = session.missed.includes(id);
  Object.assign(session, { t, retry, steps: retry ? ["type", "reveal"] : stepsFor(state.cards[id], state.track), i: 0, ok: null, answer: "", draft: "" });
  step();
}
const head = () => `<div class="progress"><span>${session.done + 1} of ${session.total}</span><progress max="${session.total}" value="${session.done}">${session.done}</progress><button class="link" data-act="quit">End practice</button></div>`;
function step() {
  const { t } = session, kind = session.steps[session.i];
  if (kind === "choose") {
    const pool = TERMS.filter((x) => x.area === t.area && x.id !== t.id).sort((a, b) => Math.abs(a.level - t.level) - Math.abs(b.level - t.level)).slice(0, 7).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [t, ...pool].sort(() => Math.random() - 0.5);
    show(`${head()}<p class="where">${esc(areaName(t))}</p><h1 tabindex="-1" class="ask">${esc(t.plain)}</h1>${demo(t, false)}<p>What is this called? A guess is fine.</p><div class="opts">${opts.map((o) => `<button class="opt" data-choose="${o.id}">${esc(o.term)}</button>`).join("")}</div>`);
  } else if (kind === "type") {
    show(`${head()}<p class="where">${esc(areaName(t))}</p><h1 tabindex="-1" class="ask">${esc(t.plain)}</h1>${demo(t, false)}<form id="type"><label for="a">What is this called?</label><div class="row"><input id="a" autocomplete="off" autocapitalize="off" spellcheck="false" autofocus><button class="btn">Check</button></div><button class="link" type="submit" name="dunno">I don’t know</button></form>`);
  } else if (kind === "write") {
    show(`${head()}${verdict()}<h1 tabindex="-1" class="ask">Write a better prompt with <em>${esc(t.term)}</em></h1><p>${esc(t.def)}</p><p class="vague big"><span class="sr">Vague prompt: </span><s>${esc(t.vague)}</s></p><form id="write"><label for="w">Your version</label><textarea id="w" rows="4" autofocus></textarea><button class="btn">Compare</button> <button class="link" type="submit" name="skip">Skip writing</button></form>`);
  } else reveal();
}
const verdict = () => (session.ok === null ? "" : session.ok ? `<p class="verdict good" role="status">Correct.</p>` : `<p class="verdict bad" role="status">${session.answer ? `Not “${esc(session.answer)}”. ` : ""}The word is ${esc(session.t.term)}.</p>`);
function reveal() {
  const { t, draft } = session;
  show(`${head()}${verdict()}<p class="where">${esc(areaName(t))}</p><h1 tabindex="-1">${esc(t.term)}</h1><p class="lead">${esc(t.def)}</p>${demo(t, true)}
  ${draft ? `<h2>Your prompt</h2><p class="mine">${esc(draft)}</p><ul class="checks">${checkPrompt(draft, t).map((c) => `<li class="${c.ok ? "yes" : "no"}">${c.ok ? "Yes" : "Missing"}: ${esc(c.label)}</li>`).join("")}</ul><p>Now judge it yourself: could someone else tell when it is done? Did you say how much, where, and what must not change?</p>` : ""}
  <h2>In a prompt</h2>${correction(t)}<h2>Watch out</h2><p>${esc(t.trap)}</p><p><button class="btn" data-act="next">Continue</button></p>`);
}
function answer(ok, text) {
  const s = session, id = s.t.id; s.ok = ok; s.answer = text;
  if (!s.retry) { state.cards[id] = grade(state.cards[id], ok, state.track, Date.now()); if (ok) s.right++; save(); }
  s.i++; step();
}
function advance() {
  const s = session, id = s.queue.shift();
  if (!s.ok) { if (!s.missed.includes(id)) s.missed.push(id); s.queue.splice(Math.min(3, s.queue.length), 0, id); } else s.done++;
  begin();
}
function finish() {
  const s = session; session = null;
  show(`<h1 tabindex="-1">Practice finished</h1><p class="lead">${s.right} of ${s.total} right on the first try.</p>${s.missed.length ? `<h2>These come back tomorrow</h2><p class="wordlist">${s.missed.map((id) => wordLink(byId.get(id))).join(" ")}</p>` : ""}<h2>Use one today</h2><p>Pick one of these words and use it in a real prompt. Practice on your own work matters more than another round here.</p><p><a class="btn" href="#/">Back to today</a></p>`);
}

function find(q = "") {
  show(`<h1 tabindex="-1">Find the word</h1><p class="lead">Describe it in your own words. You get the proper term and a prompt.</p><label for="q">What do you see or want?</label><input id="q" type="search" value="${esc(q)}" placeholder="the page jumps when the picture loads" autofocus autocomplete="off"><div id="results" aria-live="polite"></div>`);
  results(q);
}
function results(q) {
  const el = document.querySelector("#results"); if (!el) return;
  const r = search(q, TERMS);
  el.innerHTML = !q.trim() ? `<p class="note">Try: “enemy attack without warning”, “user paid twice”, “text hard to read”.</p>` : r.length ? r.map((t) => `<article class="hit"><h2>${wordLink(t)}</h2><p>${esc(t.def)} <span class="where">${esc(areaName(t))}</span></p>${correction(t)}</article>`).join("") : `<p>No match. Ask the AI: “What is the professional term for this: ${esc(q)}? Give me 3 candidates and how they differ.”</p>`;
}
function wordsView(id) {
  const list = id && area(id) ? [area(id)] : AREAS;
  show(`<h1 tabindex="-1">${id && area(id) ? esc(area(id).name) : "All words"}</h1>${id ? `<p><a href="#/words">All areas</a></p>` : `<p class="lead">${TERMS.length} words in ${AREAS.length} areas.</p>`}${list.map((a) => `${id ? "" : `<h2>${esc(a.name)}</h2>`}<ul class="terms">${TERMS.filter((t) => t.area === a.id).map((t) => `<li>${wordLink(t)}<span>${esc(t.def)}</span><small>${LEVEL[t.level]}${known(t.id) ? ", known" : state.cards[t.id] ? ", started" : ""}</small></li>`).join("")}</ul>`).join("")}`);
}
function wordView(id) {
  const t = byId.get(id); if (!t) return missing();
  show(`<p class="where"><a href="#/words/${t.area}">${esc(areaName(t))}</a>, ${LEVEL[t.level].toLowerCase()}</p><h1 tabindex="-1">${esc(t.term)}</h1><p class="lead">${esc(t.def)}</p><p>${esc(t.plain)}</p>${demo(t, true)}<h2>In a prompt</h2>${correction(t)}<h2>Watch out</h2><p>${esc(t.trap)}</p>${t.aka.length ? `<p class="note">Also: ${esc(t.aka.join(", "))}</p>` : ""}`);
}
function build(id) {
  const p = PLAYBOOKS.find((x) => x.id === id);
  if (!id) return show(`<h1 tabindex="-1">Build guides</h1><p class="lead">The order of steps that saves the most rework, with a prompt for each step.</p><ul class="guides">${PLAYBOOKS.map((x) => `<li><a href="#/build/${x.id}"><strong>${esc(x.name)}</strong><span>${esc(x.for)}</span><small>${x.steps.length} steps</small></a></li>`).join("")}</ul>`);
  if (!p) return missing();
  const eng = (guideTrack ?? state.track) === "engineer";
  show(`<p class="where"><a href="#/build">Build guides</a></p><h1 tabindex="-1">${esc(p.name)}</h1><p class="lead">${esc(p.for)}</p><div class="seg" role="group" aria-label="Prompt version"><button data-track="beginner" aria-pressed="${!eng}">New to this</button><button data-track="engineer" aria-pressed="${eng}">Engineer</button></div><ol class="steps">${p.steps.map(([title, why, b, e, w]) => `<li><h2>${esc(title)}</h2><p>${esc(why)}</p><div class="fix"><p class="precise">${esc(eng ? e : b)}</p><button class="link" type="button" data-copy="${esc(eng ? e : b)}">Copy prompt</button></div><p class="wordlist">${w.map((x) => wordLink(byId.get(x))).join(" ")}</p></li>`).join("")}</ol>`);
}
function settings() {
  setup(); app.querySelector("h1").outerHTML = `<h1 tabindex="-1">Settings</h1>`; app.querySelector(".lead").remove();
  app.insertAdjacentHTML("beforeend", `<h2>Your progress</h2><p>It is stored only in this browser. Save a file to move it to another device.</p><p class="row"><button class="btn quiet" data-act="export">Save to file</button><label class="btn quiet">Load from file<input class="sr" type="file" id="import" accept="application/json"></label><button class="btn quiet danger" data-act="reset">Delete progress</button></p><p id="msg" role="status"></p>
  <h2>Why it works this way</h2><p>Recalling a word on several days beats reading it many times: a <a href="https://link.springer.com/10.1007/s10648-020-09572-8">2020 meta-analysis of 29 studies</a> found a strong benefit. Beginners learn more with an example first, while experienced people need less help. That is the <a href="https://www.doi.org/10.1007/S10648-007-9054-3">expertise reversal effect</a>, and the reason for two tracks.</p>`);
}
const missing = () => show(`<h1 tabindex="-1">This page does not exist</h1><p><a href="#/">Back to today</a></p>`);

function route() {
  session = null;
  const [, page = "", ...rest] = location.hash.split("/"), arg = decodeURIComponent(rest.join("/"));
  document.querySelectorAll("nav a").forEach((a) => (a.getAttribute("href") === `#/${page === "word" ? "words" : page}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  ({ "": home, find: () => find(arg), words: () => wordsView(arg), word: () => wordView(arg), build: () => build(arg), settings }[page] ?? missing)();
}

document.addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.copy) { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; } catch { b.textContent = "Copy failed. Select the text instead."; } setTimeout(() => { b.textContent = "Copy prompt"; }, 1800); }
  else if (b.dataset.choose) { const ok = b.dataset.choose === session.t.id; answer(ok, ok ? "" : byId.get(b.dataset.choose).term); }
  else if (b.dataset.track) { guideTrack = b.dataset.track; route(); }
  else if (b.dataset.act === "start") startSession();
  else if (b.dataset.act === "next") advance();
  else if (b.dataset.act === "quit") { session = null; home(); }
  else if (b.dataset.act === "export") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" })); a.download = "name-it-progress.json"; a.click(); URL.revokeObjectURL(a.href); }
  else if (b.dataset.act === "reset" && confirm("Delete all progress in this browser? This cannot be undone.")) { state = blank(); save(); location.hash = "#/"; route(); }
});
document.addEventListener("submit", (e) => {
  e.preventDefault(); const f = e.target;
  if (f.id === "setup") { const d = new FormData(f), areas = d.getAll("area"); if (!areas.length) { f.querySelector(".error").hidden = false; return; } state.track = d.get("track"); state.areas = areas; save(); if (location.hash && location.hash !== "#/") location.hash = "#/"; else route(); }
  if (f.id === "type") { const v = f.querySelector("input").value.trim(); if (e.submitter?.name === "dunno") return answer(false, ""); if (v) answer(matches(v, session.t), v); }
  if (f.id === "write") { const v = f.querySelector("textarea").value.trim(); if (e.submitter?.name !== "skip" && !v) return; session.draft = e.submitter?.name === "skip" ? "" : v; session.i++; step(); }
});
document.addEventListener("input", (e) => { if (e.target.id === "q") results(e.target.value); });
document.addEventListener("change", async (e) => {
  if (e.target.id !== "import" || !e.target.files[0]) return;
  let s; try { s = JSON.parse(await e.target.files[0].text()); } catch { /* reported below */ }
  const ok = valid(s); if (ok) { state = clean(s); save(); settings(); }
  document.querySelector("#msg").textContent = ok ? "Progress loaded." : "This file is not a progress file from this app.";
});
addEventListener("hashchange", route);
route();

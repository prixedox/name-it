import { AREAS, TERMS, addPhrases, byId, setOwn, slug } from "./data/index.js";
import { PLAYBOOKS } from "./data/playbooks.js";
import { OPEN, START, CHECK, VAGUE } from "./data/vague.js";
import { PAIRS, pairsOf } from "./data/pairs.js";
import { near } from "./data/near.js";
import { SETS } from "./data/groups.js";
import { ownWords, shares, CRAFT, fieldsOf, described, problemOf, checkOf, weak as unlikely, LIMIT, norm, openAsk, writingTask, sessionSeconds, writesFor, countToday, logAnswer, addDays, lookBack, buildSession, checkPrompt, cueFor, escapeRe, grade, hardWords, hint, isDue, knewIt, listed, unlisted, longer, countUsed, reindex, merge, rewrite, matches, newPerDay, spelled, startOfDay, sameDay, picture, review, search, stepsFor, suggest, unsorted, advise, asCases, words as wordsOf } from "./core.js";
import { MINUTES } from "./data/areas.js";
import { setupPage } from "./setup.js";
import { mount } from "./demos.js";

const KEY = "name-it.v1", app = document.querySelector("#app");
const blank = () => ({ track: null, minutes: 10, areas: [], cards: {}, picked: [], day: null, mine: {}, notes: {}, mixed: [], log: [], fixed: [], dropped: [], off: {}, own: {}, used: {}, at: 0 });
/** Pairs the learner mixed up are saved by their two words, so that new pairs in the list do not shift them. */
const pairKey = (p) => `${p.a.id}+${p.b.id}`;
const words = new Set(TERMS.map((t) => t.id));
const valid = (s) => s && typeof s === "object" && [null, "beginner", "engineer"].includes(s.track) && Array.isArray(s.areas) && s.cards && typeof s.cards === "object";
function clean(s) {
  const own = Object.fromEntries(Object.entries(s.own ?? {}).filter(([id, o]) => /^own\/[a-z0-9-]+$/.test(id) && Number.isFinite(o?.at) && (o.gone || (o.term && o.def && [o.term, o.def, o.plain ?? "", o.precise ?? ""].every((x) => typeof x === "string") && AREAS.some((a) => a.id === o.area)))));
  const byId = { has: (id) => (id in own ? !own[id].gone : !String(id).startsWith("own/") && words.has(id)) };
  const cards = Object.fromEntries(Object.entries(s.cards).filter(([id, c]) => byId.has(id) && Number.isInteger(c?.box) && c.box >= 1 && c.box <= 6 && Number.isFinite(c.due)).map(([id, c]) => [id, { box: c.box, due: c.due, ...(Number.isInteger(c.n) && c.n >= 0 && { n: c.n }), ...(Number.isInteger(c.miss) && c.miss > 0 && { miss: c.miss }), ...(Number.isInteger(c.w) && c.w > 0 && { w: c.w }) }]));
  const texts = (o) => Object.fromEntries(Object.entries(o ?? {}).filter(([id, text]) => byId.has(id) && typeof text === "string"));
  return { track: s.track, minutes: MINUTES.includes(s.minutes) ? s.minutes : 10, areas: s.areas.filter((a) => AREAS.some((x) => x.id === a)), cards,
    picked: Array.isArray(s.picked) ? s.picked.filter((id) => byId.has(id)) : [],
    mine: texts(s.mine), notes: texts(s.notes), mixed: Array.isArray(s.mixed) ? s.mixed.filter((k) => PAIRS.some((p) => pairKey(p) === k)) : [],
    own, used: Object.fromEntries(Object.entries(s.used ?? {}).filter(([id, u]) => byId.has(id) && Number.isInteger(u?.[0]) && Number.isFinite(u?.[1]))),
    off: Object.fromEntries(Object.entries(s.off ?? {}).filter(([id, at]) => byId.has(id) && Number.isFinite(at))),
    dropped: Array.isArray(s.dropped) ? s.dropped.filter((id) => byId.has(id)) : [], at: Number.isFinite(s.at) ? s.at : 0,
    fixed: Array.isArray(s.fixed) ? s.fixed.filter((k) => typeof k === "string") : [],
    log: Array.isArray(s.log) ? s.log.filter((e) => Number.isFinite(e?.d) && byId.has(e.id) && Number.isInteger(e.from) && Number.isInteger(e.to)) : [],
    day: Number.isFinite(s.day?.start) && Number.isInteger(s.day?.count) ? { start: s.day.start, count: s.day.count, spent: Number.isFinite(s.day.spent) ? s.day.spent : 0 } : null };
}
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return valid(s) ? clean(s) : blank(); } catch { return blank(); } }
let state = load(), session = null, paused = null, stops = [], guideTrack = null;
/** Puts the learner's own words into the dictionary, after every change that may touch them. */
const withOwn = () => { setOwn(state.own); reindex(TERMS); };
withOwn();
let unsaved = false;
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); unsaved = false; } catch { unsaved = true; /* private mode: progress lasts until the tab closes */ } };
const warnUnsaved = () => (unsaved ? `<p class="verdict bad" role="status">This browser does not save your progress. It is lost when you close the tab. <a href="#/settings">Export it in Settings.</a></p>` : "");
const save = () => { state.at = Date.now(); store(); if (link) { clearTimeout(waiting); waiting = setTimeout(sync, 15000); } };

/** Optional sync with a personal store. Nothing is sent before the learner opens a sync link and confirms it. */
const LINK = "name-it.sync", HOST = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/;
let link = null, waiting = 0, busy = false, synced = "";
try { const l = JSON.parse(localStorage.getItem(LINK)); if (HOST.test(l?.host) && typeof l.key === "string") link = l; } catch { /* no sync */ }
const sorted = (x) => (!x || typeof x !== "object" ? x : Array.isArray(x) ? x.map(sorted) : Object.fromEntries(Object.keys(x).sort().map((k) => [k, sorted(x[k])])));
const flat = (x) => JSON.stringify(sorted(x));
async function sync() {
  clearTimeout(waiting); if (!link || busy) return;
  busy = true; const used = link, headers = { "X-Key": used.key }, url = `https://${used.host}/state`;
  try {
    const r = await fetch(url, { headers }); if (!r.ok) throw new Error(r.status === 403 ? "The key is not valid." : `The store answered ${r.status}.`);
    const raw = await r.json(); if (used !== link) return;
    const there = valid(raw) ? clean(raw) : null, before = flat(clean(state));
    if (there) state = used.first ? clean({ ...merge({ ...state, at: 0 }, there), at: Math.max(state.at, there.at) }) : clean(merge(state, there));
    if (used.first) { delete used.first; try { localStorage.setItem(LINK, JSON.stringify(used)); } catch { /* until the tab closes */ } }
    const changed = flat(state) !== before; if (changed) { withOwn(); store(); }
    if (!there || flat(state) !== flat(there)) { const body = JSON.stringify(state), p = await fetch(url, { method: "PUT", headers: { ...headers, "Content-Type": "application/json" }, body, keepalive: body.length < 60000 }); if (!p.ok) throw new Error(`The store answered ${p.status}.`); }
    synced = `Synced at ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.`;
    // New words or repeats from the other device: show them, unless the learner is in the middle of something.
    if (changed && ["", "#/"].includes(location.hash) && !session && !paused && !app.querySelector(".finished") && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) home();
  } catch (e) { synced = `Not synced: ${e instanceof TypeError ? "no connection." : e.message} It tries again later.`; } finally { busy = false; }
  const box = document.querySelector("#synced"); if (box) box.textContent = synced;
}
const unlink = () => { link = null; synced = ""; clearTimeout(waiting); try { localStorage.removeItem(LINK); } catch { /* nothing stored */ } };
/** Address #/sync/<host>/<key>. The key leaves the address bar at once. */
function connectView(arg) {
  const [host = "", key = ""] = arg.split("/"); if (!HOST.test(host) || !key) return missing();
  history.replaceState(null, "", "#/settings");
  show(`<h1 tabindex="-1">Connect this browser?</h1><p class="lead">Your progress will be stored at <strong>${esc(host)}</strong> and joined with the progress there.</p><p>Continue only if this is your own link. Everyone who has it can read and change your progress, your notes and the prompts you wrote here.</p><p class="row"><button class="btn" data-act="connect">Connect</button><a class="btn quiet" href="#/">Cancel</a></p>`);
  app.querySelector("[data-act=connect]").addEventListener("click", async () => { link = { host, key, first: true }; try { localStorage.setItem(LINK, JSON.stringify(link)); } catch { /* until the tab closes */ } await sync(); location.hash = "#/settings"; route(); }, { once: true });
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const area = (id) => AREAS.find((a) => a.id === id);
const areaName = (t) => area(t.area).name;
const LEVEL = ["", "Basic", "Intermediate", "Advanced"];
/** `off` keeps the time of the last change, negative when the word was switched on again, so that two devices agree. */
const isOff = (id) => state.off[id] > 0;
const active = () => TERMS.filter((t) => !isOff(t.id));
/** Recalled over weeks, or right at the very first question, as in a speed round. */
const known = (id) => { const c = state.cards[id]; return !!c && (c.box >= 4 || (c.box === 3 && c.n === 1)); };

/** Every field has its own colour. `tone` colours the whole screen, data-tone one part of it. */
const toneOf = (areaId) => slug(area(areaId).group);
const HOME = document.title;
function show(html, { focus = true, tone = "" } = {}) {
  stops.forEach((s) => s()); stops = [];
  app.innerHTML = html; document.body.dataset.tone = tone;
  // A practice has its own way out, so on a phone the menu makes room for it.
  document.body.classList.toggle("busy", !!app.querySelector(".progress"));
  app.querySelectorAll("[data-demo]").forEach((el) => stops.push(mount(el, el.dataset.demo, { controls: el.dataset.controls !== "no", label: el.dataset.label })));
  const p = app.querySelector("progress[data-to]"); if (p) { lastBar = Number(p.dataset.to); requestAnimationFrame(() => requestAnimationFrame(() => { p.value = lastBar; })); }
  // The browser history and a screen reader name the page by its title. A question is no title.
  const name = location.hash.length > 2 && app.querySelector("h1:not(.ask)")?.textContent.trim(); document.title = name ? `${name} | Name It` : HOME;
  if (focus) { window.scrollTo(0, 0); (app.querySelector("[autofocus]") ?? app.querySelector("h1"))?.focus({ preventScroll: true }); }
}
/** The drawings are the largest file, so they load after the first screen. Until then an empty picture of the same size keeps the place. */
let draw = (term, label) => `<svg class="diagram" viewBox="0 0 320 180" role="img" data-term="${esc(term)}" aria-label="${esc(label)}"></svg>`;
const diagram = (term, label) => draw(term, label);
import("./data/diagrams.js").then((m) => m.diagram, () => (term, label) => `<p class="lead">${esc(label)}</p>`).then((ready) => {
  draw = ready; document.querySelectorAll("svg[data-term]").forEach((el) => { el.outerHTML = draw(el.dataset.term, el.getAttribute("aria-label")); });
});
const demo = (t, controls, label = controls ? `Live demo: ${t.def}` : t.plain) => (t.demo ? `<div class="demo" data-demo="${t.demo}" data-controls="${controls ? "yes" : "no"}" data-label="${esc(label)}"></div>` : t.diagram ? diagram(t.term, label.replace("Live demo", "Diagram")) : controls ? photo(t) : "");
/** While it is a question, the credit has no link, because the address of a photo often names the word. The full credit follows with the answer. */
const photo = (t, asked = false) => { const p = t.photo; return p ? `<figure class="photo"><img src="photos/${p.file}" width="${p.w}" height="${p.h}" alt="${esc(asked ? t.plain : p.look)}"><figcaption>${asked ? "" : `<strong>${esc(p.look)}</strong> `}<small>Photo: ${esc(p.author)}, ${asked ? esc(p.licence) : `<a href="${esc(p.link)}">${esc(p.licence)}</a>, <a href="${esc(p.page)}">source</a>, resized`}</small></figcaption></figure>` : ""; };
const correction = (t) => !t.precise ? "" : `<div class="fix">${t.vague ? `<p class="vague"><span class="sr">Vague prompt: </span><s>${esc(t.vague)}</s></p>` : ""}<p class="precise"><span class="sr">Precise prompt: </span>${esc(t.precise)}</p><button class="link" type="button" data-copy="${esc(t.precise)}">Copy prompt</button></div>`;
const names = (t) => `${t.aka.length ? `<p class="note">Also called: ${esc(t.aka.join(", "))}</p>` : ""}${t.rel.length ? `<p class="note">Related, not the same: ${esc(t.rel.join(", "))}</p>` : ""}`;
const trap = (t) => (t.trap ? `<h2>Watch out</h2><p>${esc(t.trap)}</p>` : "");
const inPrompt = (t) => (t.precise ? `<h2>In a prompt</h2>${correction(t)}` : "");
const remember = (t, both = true) => (!t.eg && !t.why && !state.notes[t.id] ? `<dl class="remember" hidden></dl>` : `<dl class="remember">${t.eg ? `<dt>${t.eg2 && both ? "Examples" : "Example"}</dt><dd>${esc(t.eg)}</dd>` : ""}${t.eg2 && both ? `<dd>${esc(t.eg2)}</dd>` : ""}${t.why ? `<dt>Remember it</dt><dd>${esc(t.why)}</dd>` : ""}${state.notes[t.id] ? `<dt>Your own</dt><dd class="own">${esc(state.notes[t.id])}</dd>` : ""}</dl>`);
const noteForm = (t) => `<form id="note" data-id="${t.id}"><label for="n">Your own way to remember it</label><textarea id="n" rows="2" placeholder="A person, a place or a project where you saw this">${esc(state.notes[t.id] ?? "")}</textarea><button class="btn quiet">Save</button> <span id="noted" role="status"></span></form>`;
/** `link` is off during practice, where leaving the page would end the session. */
const mine = (t) => (state.mine[t.id] ? `<h2>Your last prompt</h2><p class="mine">${esc(state.mine[t.id])}</p>` : "");
const unmix = (p) => { state.mixed = state.mixed.filter((k) => k !== pairKey(p)); };
const mix = (p) => { unmix(p); state.mixed.push(pairKey(p)); };
const twins = (t, link = true, shown = null) => { const l = pairsOf(t).filter((p) => p !== shown); return l.length ? `<h2>Easy to confuse</h2><ul class="twins">${l.map((p) => `<li><span>${[p.a, p.b].map((x) => (x === t || !link ? `<strong>${esc(x.term)}</strong>` : wordLink(x))).join(" or ")}</span> <span>${esc(p.diff)}</span></li>`).join("")}</ul>` : ""; };
const speech = "speechSynthesis" in window;
const listen = (t, wrap = true) => { const b = speech ? `<button class="link" type="button" data-say="${esc(t.term.replace(/ \(.*\)/, ""))}">Listen</button>` : ""; return wrap && b ? `<p>${b}</p>` : b; };
const offButton = (t) => `<button class="link" type="button" data-off="${t.id}">${isOff(t.id) ? "Practise it again" : "Not useful to me"}</button>`;
const pick = (t) => (state.cards[t.id] || isOff(t.id) ? "" : `<button class="link" type="button" data-pick="${t.id}">${state.picked.includes(t.id) ? "Remove from next practice" : "Add to next practice"}</button>`);
const USE = ["", "Rarely said", "Said now and then", "Said regularly", "Said every week", "Said every day"];
const meter = (t) => `<span class="use" role="img" aria-label="${USE[t.use]}" title="${USE[t.use]}" style="--u:${t.use}"></span>`;
const wordLink = (t) => `<a class="word" href="#/word/${t.id}">${esc(t.term)}</a>`;

const some = (ids) => `${ids.slice(0, 10).map((id) => wordLink(byId.get(id))).join(" ")}${ids.length > 10 ? ` and ${ids.length - 10} more` : ""}`;
/** Words missed several times, then words missed last time. */
const weak = () => [...new Set([...hardWords(state.cards), ...lookBack(state.log, Date.now()).slipping])].filter((id) => !isOff(id));
const weekView = () => {
  const w = lookBack(state.log, Date.now()); if (!w.asked) return ""; w.known = w.known.filter((id) => known(id) && !isOff(id));
  return `<h2>Your last seven days</h2><p>You practised on ${w.days} ${w.days === 1 ? "day" : "days"}${w.started ? ` and started ${w.started} new ${w.started === 1 ? "word" : "words"}` : ""}. You recalled the word in ${w.right} of ${w.asked} ${w.asked === 1 ? "review" : "reviews"}.</p>${w.known.length ? `<h3>Now known</h3><p class="wordlist">${some(w.known)}</p>` : ""}`;
};
/** One filled dot for each of the last seven days with practice. */
const sevenDays = (now) => {
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 6 + i); return d; }), on = days.map((d) => state.log.some((e) => sameDay(e.d, d.getTime())));
  return `<p class="week" role="img" aria-label="Practised on ${on.filter(Boolean).length} of the last 7 days">${days.map((d, i) => `<span class="${on[i] ? "on" : ""}">${d.toLocaleDateString("en-GB", { weekday: "narrow" })}</span>`).join("")}</p>`;
};
/** The same word all day, from the learner's areas, one that people say often and that has a drawing. */
const wordOfDay = (now) => {
  const list = active().filter((t) => state.areas.includes(t.area) && t.diagram && t.use >= 3); if (!list.length) return "";
  const t = list[(Math.round(Date.UTC(new Date(now).getFullYear(), new Date(now).getMonth(), new Date(now).getDate()) / 864e5) * 37) % list.length];
  return `<section class="daily" data-tone="${toneOf(t.area)}"><div><p class="where">Word of the day</p><h2><a href="#/word/${t.id}">${esc(t.term)}</a></h2><p>${esc(t.def)}</p><p class="note">${esc(t.eg)}</p></div>${diagram(t.term, `Diagram: ${t.def}`)}</section>`;
};
function home() {
  // start.js may have drawn the first screen already. Drawing it again would lose the choices made meanwhile.
  if (!state.track && app.querySelector("#setup") && !app.querySelector("#msg")) return;
  if (!state.track || !state.areas.length) return setup();
  const now = Date.now(), due = active().filter((t) => isDue(state.cards[t.id], now)).length, seen = Object.keys(state.cards).length, plan = buildSession(active(), state, now), hard = weak(), more = plan.length ? 0 : buildSession(active(), state, now, true).length;
  const back = plan.filter((id) => state.cards[id]).length, wait = due - back, minutes = Math.max(1, Math.round(sessionSeconds(plan.map((id) => byId.get(id)), state) / 60));
  const rest = resumable(), left = rest && rest.queue.filter((id) => byId.has(id) && !isOff(id)).length - (rest.ok && rest.typed && rest.steps[rest.i] === "reveal" ? 1 : 0), mixed = state.mixed.slice(-3).reverse().map((k) => PAIRS.find((p) => pairKey(p) === k));
  const mastered = active().filter((t) => known(t.id)).length, gained = lookBack(state.log, now).known.filter((id) => !isOff(id) && known(id)).length, soon = active().filter((t) => state.cards[t.id]?.box === 3 && !known(t.id)).length;
  const started = active().filter((t) => state.cards[t.id]).length;
  const total = mastered ? `${mastered} ${mastered === 1 ? "word" : "words"} known${gained ? (gained === mastered ? ", new this week" : `, ${gained} of them new this week`) : soon ? `, ${soon} nearly` : ""}` : soon ? `${soon} ${soon === 1 ? "word is" : "words are"} nearly known` : started ? `${started} ${started === 1 ? "word" : "words"} started` : "";
  const away = state.log.length > 0 && Math.max(...state.log.map((e) => e.d)) < addDays(startOfDay(now), -4);
  const next = Object.entries(state.cards).filter(([id]) => !isOff(id)).map(([, c]) => c.due).filter((d) => d > now).sort((a, b) => a - b)[0];
  show(`${warnUnsaved()}<div class="cols"><div><section class="today"><h1 tabindex="-1">${rest ? "Go on with your practice" : plan.length ? (away ? "Welcome back" : "Today’s practice") : wait ? "Done for today" : "Nothing left for today"}</h1>${total ? `<p class="total"><strong>${total}</strong></p>` : ""}
  ${rest ? `<p class="lead">${left ? `You stopped in the middle. ${left} ${left === 1 ? "word" : "words"} to go.` : "Only the last answer is left to read."}</p><p class="row"><button class="btn" data-act="resume">Continue practice</button></p>` : plan.length ? `<p class="lead">${[back && `${back} to repeat`, plan.length - back && `${plan.length - back} new`].filter(Boolean).join(", ")}. About ${minutes} ${minutes === 1 ? "minute" : "minutes"}.</p>${wait ? `<details class="later"><summary>${back ? "The oldest come first, the others in the next days" : "Words you chose come first, repeats in the next days"}</summary><p>${wait} more ${wait === 1 ? "word waits" : "words wait"}.${plan.length === back ? ` New words start again when the repeats fit into your ${state.minutes} minutes a day.` : ""} <a href="#/settings">Change the time</a></p>${wait > 5 ? `<p><button class="link" data-act="quick">Catch up: more repeats, no writing</button></p>` : ""}</details>` : ""}${state.track === "engineer" && seen < 20 ? `<p>You know some of these words already. Twenty quick questions take them out of your practice.</p><p class="row"><a class="btn" href="#/speed">Skip what I know</a> <button class="btn quiet" data-act="start">Start practice</button></p>` : `<p class="row"><button class="btn" data-act="start">Start practice</button> <a class="btn quiet" href="#/speed">Skip what I know</a></p>`}`
    : wait ? `<p class="lead">${wait} more ${wait === 1 ? "word waits" : "words wait"} to be repeated. The oldest come first tomorrow.</p><p><button class="btn quiet" data-act="more">Practise ${more} more now</button></p>`
    : `<p class="lead">${next ? `The next words come back on ${new Date(next).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.` : ""} ${more ? "A short practice every day works better than a long one once a week." : `${active().some((t) => state.areas.includes(t.area)) ? "You have started every word in your areas." : "Every word in your areas is switched off."} <a href="#/settings">Add an area</a>.`}</p>${more ? `<p><button class="btn quiet" data-act="more">Learn ${more} more now</button></p>` : ""}`}
  ${sevenDays(now)}</section>
  <form id="find"><label for="f">What is it called?</label><div class="row"><input id="f" autocomplete="off" placeholder="the page jumps when the picture loads"><button class="btn quiet">Find the word</button></div></form></div>
  ${wordOfDay(now)}</div>
  ${hard.length ? `<section class="weak"><h2>Needs work</h2><p class="wordlist">${hard.slice(0, 5).map((id) => wordLink(byId.get(id))).join(" ")}${hard.length > 5 ? ` and ${hard.length - 5} more` : ""}</p><p><button class="btn quiet" data-act="hard">Practise ${hard.length === 1 ? "it" : hard.length > 10 ? "ten of them" : "them"} now</button></p><p class="note">You missed ${hard.length === 1 ? "this word" : "these words"}. Extra practice does not change when a word comes back.</p></section>` : ""}
  ${realUse(now)}
  ${weekView()}
  <h2>Your areas</h2><ul class="areas">${state.areas.map((id) => { const all = active().filter((t) => t.area === id), k = all.filter((t) => known(t.id)).length, s = all.filter((t) => state.cards[t.id]).length, m = all.filter((t) => state.cards[t.id]?.box === 3 && !known(t.id)).length; return `<li><a href="#/words/${id}" data-tone="${toneOf(id)}"><span>${esc(area(id).name)}</span><span class="count">${s} of ${all.length} started${m ? `, ${m} nearly known` : ""}, ${k} known</span><span class="bar" aria-hidden="true"><i style="width:${(s / all.length) * 100}%"></i><b style="width:${(k / all.length) * 100}%"></b></span></a></li>`; }).join("")}</ul>
  ${rest ? "" : askFeedback()}<h2>More to do</h2><ul class="guides cards">
    <li><a href="#/fix"><strong>Fix the prompt</strong><span>Five vague prompts. Choose the words that make each one precise, then see the better version.</span></a></li>
    <li><a href="#/pairs"><strong>Tell them apart</strong><span>${mixed.length ? `You mixed up ${mixed.map((p) => `${esc(p.a.term)} and ${esc(p.b.term)}`).join(", ")}. The next round includes ${state.mixed.length === 1 ? "this pair" : "the pairs you mixed up"}.` : "Hitstop or slow motion? Ten short cases, two to four similar words each."}</span></a></li>
    <li><a href="#/words/all/0d"><strong>Browse the demos</strong><span>Move a slider and see what a word changes. ${DEMO_WORDS.length} words have one.</span></a></li></ul>
  ${seen ? "" : `<p class="note">A word counts as known after you recall it several times over about two weeks.</p>`}`);
}

function setup(first = true) { show(setupPage(state, first)); }

/** `drill` holds word ids for extra practice, which leaves the schedule alone. */
/** The word and three others of its area. `like` puts a similar word among them, so that a rough idea is not enough. */
const fourWords = (t, like = null) => shuffled([t, ...(like ? [like] : []), ...shuffled(TERMS.filter((x) => x.area === t.area && x.id !== t.id && norm(x.term) !== norm(t.term) && x !== like && Math.abs(x.level - t.level) <= 1)).slice(0, like ? 2 : 3)]);
const twin = (t) => { const p = shuffled(pairsOf(t))[0]; return p ? (p.a === t ? p.b : p.a) : null; };
/** Adds words to the coming practices. Says when they come, because new words a day are limited. */
function learn(ids) {
  const add = ids.filter((id) => !state.cards[id] && !state.picked.includes(id) && !isOff(id)), most = newPerDay(state.minutes); state.picked.push(...add); state.dropped = state.dropped.filter((id) => !add.includes(id)); save();
  const off = ids.filter(isOff), told = !add.length ? (ids.every(isOff) ? "You marked this as not useful to you. Open the word to practise it again." : "You are already learning these.") : state.picked.length > most ? `${add.length} added. They come before other new words, up to ${most} a day and fewer on days with many repeats.` : `${add.length} added to your next practice.`;
  return off.length && off.length < ids.length ? `${told} Not added, because you marked them as not useful: ${off.map((id) => byId.get(id).term).join(", ")}.` : told;
}
let situations = null, answers = null;
/** Vague prompts for the writing steps. They are large, so they load with the first practice. */
/** Tasks that mean nothing to somebody who never touches code. */
const SOFTWARE_TASK = /\b(?:build a page|script|code|server|api|database|function|deploy|repo|bug|app|website)\b/i;
const loadSituations = () => (situations ? null : Promise.all([import("./data/situations.js"), import("./data/answers.js").catch(() => ({}))]).then(([a, b]) => { situations = a.SITUATIONS; answers = b.ANSWERS; }, () => {}));
function startSession(extra = false, drill = null, quick = false) { const ids = drill ?? buildSession(active(), quick ? { ...state, quick } : state, Date.now(), extra || quick); if (!ids.length) return home(); if (!drill) paused = null;
  const task = drill ? null : writingTask(ids, { ...state, quick });
  session = { quick, writes: quick ? 0 : writesFor(state.minutes), task, drill: !!drill, queue: ids, total: ids.length, done: 0, right: 0, missed: [], again: new Set(), boxes: new Map(), drafts: new Map(), fails: new Map(), recalled: 0, i: 0, dues: new Map(ids.map((id) => [id, state.cards[id]?.due])) }; begin(); }
function begin() {
  loadSituations();
  // A word may have been removed or switched off meanwhile, here or on another device.
  // Or another tab has practised it since this practice began.
  const ready = (x) => byId.has(x) && !isOff(x) && (session.drill || session.again.has(x) || session.dues.get(x) === state.cards[x]?.due); while (session.queue.length && !ready(session.queue[0])) { session.again.delete(session.queue.shift()); session.total--; }
  const id = session.queue[0]; if (!id) return finish();
  const t = byId.get(id), retry = session.again.has(id);
  if (!retry) session.boxes.set(id, state.cards[id]);
  Object.assign(session, { t, retry, steps: retry || session.drill ? ["type", "reveal"] : id === session.task ? ["type", "write", "reveal"] : stepsFor(state.cards[id], state.track, session.writes <= 0), i: 0, ok: null, answer: "", draft: "", hinted: false, accepted: false, before: "", prev: session.boxes.get(id), cue: cueFor(t, session.boxes.get(id), retry), scene: null, wrote: false });
  if (session.steps.includes("write")) session.writes--;
  step();
}
/** A missed word comes back, so "3 of 5" alone would stand still. It counts half until it is typed correctly. */
let lastBar = 0;
const bar = (done, total, again, end) => `<div class="progress"><span>${done} of ${total} done${again ? `, ${again} to repeat` : ""}</span><progress aria-label="Words done" max="${total}" value="${lastBar}" data-to="${done + again / 2}"></progress>${end}</div>`;
const head = () => {
  // A typed right answer counts at once, on the same screen that says so.
  const s = session, won = s.ok && s.typed ? 1 : 0; if (!s.done && !s.again.size && !won) lastBar = 0;
  return bar(s.done + won, s.total, s.again.size - (won && s.again.has(s.t.id) ? 1 : 0), `<button class="link" data-act="quit">End practice</button>`);
};
function step() {
  const { t } = session, kind = session.steps[session.i], tone = toneOf(t.area);
  if (kind === "choose") {
    const opts = fourWords(t);
    show(`${head()}<p class="where">${esc(areaName(t))}</p><h1 tabindex="-1" class="ask">${esc(t.plain)}</h1>${demo(t, false)}<p>What is this called? A guess is fine.</p><div class="opts">${opts.map((o) => `<button class="opt" data-choose="${o.id}">${esc(o.term)}</button>`).join("")}</div>`, { tone });
  } else if (kind === "type") {
    const fails = session.retry ? session.fails.get(t.id) ?? 0 : 0, help = fails >= 3 ? `<span>This one is hard today. Type it once: <strong>${esc(t.term.replace(/ \([^)]*\)/, ""))}</strong>. ${session.drill ? "" : "It comes back tomorrow."}</span>` : fails === 2 ? `<span class="letters-hint">Starts like this: ${esc(hint(t))}</span>` : "";
    show(`${head()}<p class="where">${esc(areaName(t))}</p><div id="question">${ask()}</div><form id="type"><label for="a">${session.cue.kind === "gap" ? "Which word is missing?" : "What is this called?"}</label><div class="row"><input id="a" required aria-describedby="question" autocomplete="off" autocapitalize="off" spellcheck="false" ${session.cue.kind === "demo" ? "" : "autofocus"}><button class="btn">Check</button></div><p id="hint" role="status">${help}</p>${help ? "" : `<button class="link" type="button" data-act="hint">Hint</button> &nbsp; `}<button class="link" type="submit" name="dunno" formnovalidate>I don’t know</button></form>`, { tone });
  } else if (kind === "write" && !situations && !session.waited) {
    // The tasks are still on their way. Without them everybody would get "your own work".
    const now = session; show(`${head()}<p id="wait" role="status">One moment…</p>`, { tone });
    Promise.race([loadSituations(), new Promise((done) => setTimeout(done, 3000))]).then(() => { now.waited = true; if (session === now && document.querySelector("#wait")) step(); });
  } else if (kind === "write") {
    // Another situation each time, and never the one whose answer the word's page shows. After those from the file comes the learner's own work.
    const list = situations?.get(t.id) ?? [], soft = state.areas.some((a) => ["ai", "games", "web-and-apps", "engineering"].includes(groupOf(a)?.id)), fits = list.map((_, i) => i).filter((i) => soft || !SOFTWARE_TASK.test(list[i])), tasks = fits.length ? fits : list.map((_, i) => i), slot = (state.cards[t.id]?.w ?? 0) % (tasks.length + 1), turn = slot < tasks.length ? tasks[(slot + (state.track === "beginner")) % tasks.length] : list.length, { task } = session.scene ??= { task: list[turn], answer: list[turn] && answers?.get(t.id)?.[turn] }; // The same task after "Not yet, change my prompt".
    show(`${head()}<div id="told">${verdict()}</div><h1 tabindex="-1" class="ask">Write a better prompt with <em>${esc(t.term)}</em></h1><p>${esc(t.def)}</p>${task ? `<p class="task big"><span class="sr">Vague prompt: </span>${esc(task)}</p>` : `<p class="lead">Now for your own work. Think of something you make or want to make, and ask the AI for it with this word.</p>`}<form id="write"><label for="w">Your version</label><textarea id="w" rows="4" aria-describedby="told" autofocus>${esc(session.text ?? "")}</textarea><button class="btn">Compare</button> <button class="link" type="submit" name="skip">Skip writing</button></form>`, { tone }); session.text = "";
  } else reveal();
}
const gaps = (text) => esc(text).replace(/_____/g, `<span class="gap"><span class="sr">missing word</span></span>`);
const ask = () => { const { cue, t } = session; return cue.kind === "gap" ? `<h1 tabindex="-1" class="ask">Complete the prompt</h1><p class="precise">${gaps(cue.text)}</p>` : cue.kind === "example" ? `<h1 tabindex="-1" class="ask">What is this an example of?</h1><p class="lead eg">${esc(cue.text)}</p>` : cue.kind === "diagram" ? `<h1 tabindex="-1" class="ask">What does this diagram show?</h1>${diagram(t.term, t.plain)}` : cue.kind === "photo" ? `<h1 tabindex="-1" class="ask">${esc(cue.text)}</h1>${photo(t, true)}` : cue.kind === "demo" ? `<h1 tabindex="-1" class="ask">Move the slider and watch</h1>${demo(t, true, t.plain)}` : `<h1 tabindex="-1" class="ask">${esc(cue.text)}</h1>${cue.kind === "situation" && !t.quiz ? demo(t, false) : ""}`; };
/** The pair behind a wrong answer: the learner gave the similar word. */
const mixUp = () => { const { ok, answer, t } = session; return ok === false && answer ? pairsOf(t).find((p) => matches(answer, p.a === t ? p.b : p.a)) ?? null : null; };
function verdict(name = true, versus = name) {
  const { ok, answer, t, typed } = session; if (ok === null) return "";
  if (ok) return `<p class="verdict good" role="status">${name && !versus ? "You knew the word" : "Correct"}${session.hinted ? ", with a hint" : ""}.${typed && !session.accepted && !spelled(answer, t) ? ` Mind the spelling: ${esc(t.term)}.` : ""}</p>`;
  return `<p class="verdict bad" role="status">${answer ? `Not “${esc(answer)}”.` : ""} The word is${name ? ` ${esc(t.term)}.` : ":"}</p>${versus ? contrast() : ""}`;
}
/** What the learner answered instead. It stands below the right word, so that the right one is read first. */
function contrast() {
  const { ok, answer, t, typed } = session; if (ok || ok === null) return "";
  const pair = mixUp(), other = pair ? (pair.a === t ? pair.b : pair.a) : answer && (TERMS.find((x) => x.id !== t.id && x.term.toLowerCase() === answer.trim().toLowerCase()) ?? TERMS.find((x) => x.id !== t.id && spelled(answer, x)) ?? TERMS.find((x) => x.id !== t.id && matches(answer, x))), note = answer && !other ? near(t, answer) : "";
  return `${pair ? `<p><strong>${esc(pair.a.term)} or ${esc(pair.b.term)}?</strong> ${esc(pair.diff)}</p>` : ""}${note ? `<p><strong>Close, but not the same.</strong> ${esc(note)}</p>` : ""}${other ? `<dl class="versus one"><dt>You ${typed ? "wrote" : "chose"} ${esc(other.term)}. It means:</dt><dd>${esc(other.def)}</dd></dl>` : ""}${typed && answer ? `<p><button class="link" type="button" data-act="accept">My answer means the same, count it</button></p>` : ""}`;
}
/** The learner's prompt between its task and a good answer to the same task. Only the learner or an AI can judge the meaning, so the page asks instead of approving. */
function compared() {
  const { t, draft, scene, before } = session, ask = answers?.get(t.id)?.[2], [used] = checkPrompt(draft, t), good = scene?.answer, known = `${scene?.task ?? ""} ${good ?? ""} ${t.term} ${t.def}`.toLowerCase(), loose = [...new Set(review(draft.replace(/```[^]*?(?:```|$)/g, " "), TERMS, VAGUE, [t.area]).vague.flatMap((v) => v.found))].filter((w) => !known.includes(w.toLowerCase())).slice(0, 3);
  return `${scene?.task ? `<h2>The task</h2><p class="task big">${esc(scene.task)}</p>` : ""}<h2>Your prompt</h2><p class="mine">${esc(draft)}</p>${scene?.task && !shares(draft, `${scene.task} ${good ?? ""} ${t.term} ${t.def}`) ? `<p class="note">Your prompt does not mention the task yet. Say what it is about.</p>` : used.ok ? "" : `<p class="note">You did not use the word <strong>${esc(t.term.replace(/ \([^)]*\)/, ""))}</strong>. That is fine if you described exactly what it means.</p>`}${draft.trim().split(/\s+/).length < 5 ? "<p>This is very short. Add what it is for, and a number, a place or a limit.</p>" : draft.trim().split(/\s+/).length < 13 && !LIMIT.test(draft) && /\d/.test(good || t.precise) ? "<p>There is no number or limit in it yet. How much, how long, or until when?</p>" : ""}${loose.length ? `<p id="loose">Still open: ${loose.map((w) => `<strong>${esc(w)}</strong>`).join(", ")}. How would somebody see that it is so?</p>` : ""}
  ${good || t.precise ? `<h2>${good ? "A good answer to this task" : "A good prompt for another task"}</h2><div class="fix"><p class="precise">${esc(good || t.precise)}</p></div>` : ""}
  <div class="judge"><p><strong>Check yourself:</strong> ${esc(ask ?? "Could someone else tell when it is done?")}</p><p><button class="link" type="button" data-act="again">Not yet, change my prompt</button></p></div>${before && before !== draft ? `<h3>What you wrote last time</h3><p class="mine">${esc(before)}</p>` : ""}${feedback("Copy for feedback from the AI")}`;
}
function reveal() {
  // Recalled words need less help. A new or missed word shows everything, and so does a comparison with the learner's own prompt.
  const { t, draft } = session, short = session.ok && session.typed && (session.prev || session.retry), fold = (html) => (short ? `<details class="more"><summary>${t.demo ? "Demo, prompt" : t.diagram ? "Diagram, prompt" : t.photo ? "Photo, prompt" : "Prompt"} and common mistake</summary>${demo(t, true)}${html}</details>` : html);
  const more = `${trap(t)}${twins(t, false, mixUp())}`;
  const top = draft ? `<div class="answer">${verdict(true, false)}</div><h1 tabindex="-1" class="compare">Compare your prompt</h1>${compared()}<div class="answer"><h2 class="pop">${esc(t.term)}</h2>` : `<div class="answer">${verdict(false)}<h1 tabindex="-1" class="pop">${esc(t.term)}</h1>`;
  show(`${head()}${top}<p class="where">${esc(areaName(t))} ${listen(t, false)}</p><p class="lead">${esc(t.def)}</p>${session.cue.kind !== "situation" || session.retry ? (t.plain === t.def ? "" : `<p>${esc(t.plain)}</p>`) : ""}</div>${contrast()}${remember(t, session.cue.text === t.eg2 || known(t.id))}${short ? "" : demo(t, true)}
  
  ${short ? fold(`${draft ? "" : inPrompt(t)}${more}`) : `${draft ? "" : inPrompt(t)}${more ? `<details class="more"><summary>${[t.trap && "Common mistake", pairsOf(t).some((p) => p !== mixUp()) && "similar words"].filter(Boolean).join(" and ").replace(/^s/, "S")}</summary>${more}</details>` : ""}`}${state.cards[t.id]?.miss >= 2 ? `<h2>Still hard?</h2><p>You have missed this word ${state.cards[t.id].miss} times. Link it to something you know.</p>${noteForm(t)}` : ""}<p class="next"><button class="btn" data-act="next">Continue</button> ${session.retry ? "" : offButton(t)}</p>`, { tone: toneOf(t.area) });
}
function record(ok, again = false) {
  const s = session, id = s.t.id, now = Date.now();
  if (s.retry || !byId.has(id)) return; // An own word may have been removed in another tab.
  if (s.drill) { if (ok) s.right++; return; }
  // Another tab has practised or loaded this word meanwhile: its result stays.
  if (!again && s.dues.get(id) !== state.cards[id]?.due) { if (ok) s.right++; s.kept = id; return; }
  if (again && s.kept === id) { s.right++; return; }
  if (!again) state.day = countToday(state, s.t, s.prev, now, !s.steps.includes("write"), id === s.task); state.picked = state.picked.filter((x) => x !== id);
  const w = state.cards[id]?.w; state.cards[id] = grade(s.prev, ok, state.track, now, s.hinted); if (w) state.cards[id].w = w; state.log = logAnswer(state.log, id, ok, s.prev, state.cards[id], now); if (ok) { s.right++; if (s.prev) s.recalled++; } save();
}
function answer(ok, text, typed = false) {
  const s = session; s.ok = ok; s.answer = text; s.typed = typed;
  // A guess at a word never seen before is no mix-up.
  const pair = typed && (s.prev || s.retry) ? mixUp() : null; if (pair) { mix(pair); save(); }
  record(ok);
  s.i++; step();
}
function advance() {
  const s = session, id = s.queue.shift(), fails = s.fails.get(id) ?? 0, last = s.retry && fails >= 3;
  if (!s.ok) s.fails.set(id, fails + 1);
  if (!s.ok && !s.missed.includes(id)) s.missed.push(id);
  // Every word must be typed correctly once per session. Clicking the right option is not enough.
  if ((s.ok && s.typed) || last) { s.again.delete(id); s.done++; } else { s.again.add(id); s.queue.splice(Math.min(3, s.queue.length), 0, id); }
  begin();
}
function finish() {
  if (!session.total) { session = null; return home(); }
  const s = session, here = (id) => byId.has(id); session = null; s.missed = s.missed.filter(here); if (s.drafts.size) { toGrade = [...toGrade.filter(([id]) => !s.drafts.has(id)), ...[...s.drafts].map(([id, text]) => [id, text, startOfDay(Date.now())])]; copied = false; }
  const met = [...s.boxes.values()].filter((c) => !c).length, back = s.boxes.size - met, knew = [...s.boxes].filter(([id, card]) => !card && here(id) && known(id)).length;
  const now = [...s.boxes].filter(([id, card]) => card && card.box < 4 && !(card.box === 3 && card.n === 1) && here(id) && !isOff(id) && known(id)).map(([id]) => id), sum = active().filter((t) => known(t.id)).length;
  const close = now.length || s.drill ? null : [...s.boxes.keys()].filter((id) => here(id) && !isOff(id) && !known(id) && state.cards[id]?.box === 3)[0];
  const best = byId.get([...s.boxes.keys()].filter((id) => here(id) && !isOff(id)).sort((a, b) => (state.cards[a]?.n ?? 0) - (state.cards[b]?.n ?? 0) || s.missed.includes(a) - s.missed.includes(b))[0]);
  show(`${warnUnsaved()}<section class="today finished">${s.right * 2 >= s.total || (!s.drill && s.recalled * 2 >= back) ? `<span class="confetti" aria-hidden="true">${"<i></i>".repeat(18)}</span>` : ""}<h1 tabindex="-1">Practice finished</h1><p class="lead">${s.drill ? `${s.right} of ${s.total} recalled on the first try.` : [back && `${s.recalled} of ${back} ${back === 1 ? "repeat" : "repeats"} recalled`, met && `${met} new ${met === 1 ? "word" : "words"} met${knew ? `, ${knew} of them you already knew` : ""}`].filter(Boolean).join(", ") + "."}</p>${now.length ? `<p><strong>Now known: ${now.map((id) => esc(byId.get(id).term)).join(", ")}.</strong> ${sum} in total.</p>` : close ? `<p><strong>Nearly known: ${esc(byId.get(close).term)}.</strong> One more right answer on ${new Date(state.cards[close].due).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}.</p>` : ""}${sevenDays(Date.now())}</section>${best ? `<section class="daily use-now" data-tone="${toneOf(best.area)}"><div><p class="where">Use one today</p><h2>${esc(best.term)}</h2><p>${esc(best.def)}</p></div>${correction(best)}</section>` : ""}<p class="row"><a class="btn" href="#/improve">Try it in my own prompt</a><a class="btn quiet" href="#/">Back to today</a></p>${s.missed.length ? `<h2>${s.drill ? "Still hard" : "These come back tomorrow"}</h2><p class="wordlist">${s.missed.map((id) => wordLink(byId.get(id))).join(" ")}</p>` : ""}${askFeedback()}`);
}

const GROUPS = [...new Set(AREAS.map((a) => a.group))].map((name) => ({ id: slug(name), name, areas: AREAS.filter((a) => a.group === name) }));
let dict = { filter: "all", level: 0, demo: false, az: false, q: "" };
const DEMO_WORDS = TERMS.filter((t) => t.demo);
const nextDemo = (t) => (t.demo ? `<p>Next demo: ${wordLink(DEMO_WORDS[(DEMO_WORDS.indexOf(t) + 1) % DEMO_WORDS.length])}, or <a href="#/words/all/0d">see all ${DEMO_WORDS.length}</a></p>` : "");
const groupOf = (f) => GROUPS.find((g) => g.id === f || g.areas.some((a) => a.id === f));
const inFilter = (f) => { const g = GROUPS.find((x) => x.id === f); return f === "all" ? TERMS : TERMS.filter((t) => (g ? g.areas.some((a) => a.id === t.area) : t.area === f)); };
const chip = (id, name) => `<button type="button" class="tag" data-tone="${id === "all" ? "" : groupOf(id).id}" data-filter="${id}" aria-pressed="${dict.filter === id || (GROUPS.some((g) => g.id === id) && groupOf(dict.filter)?.id === id)}">${esc(name)} <small>${inFilter(id).length}</small></button>`;

/** Address: #/words/<filter>/<level>/<query>. Every part is optional. A "d" after the level means only words with a demo. */
function dictionary(arg) {
  const [filter = "", level = "0", ...q] = arg.split("/");
  dict = { filter: groupOf(filter) ? filter : "all", level: [1, 2, 3].includes(parseInt(level)) ? parseInt(level) : 0, demo: level.includes("d"), az: level.includes("a"), q: q.join("/") };
  show(`<h1 tabindex="-1">Dictionary</h1><p class="lead">${TERMS.length} words in ${AREAS.length} areas. Type a word, or describe what you mean. <a href="#/own">Add your own word</a></p>
  <label for="q">Search</label><input id="q" type="search" value="${esc(dict.q)}" placeholder="the page jumps when the picture loads" autocomplete="off"><div id="filters"></div><div id="results"></div>`);
  drawDictionary(); helpers().then(() => { const list = document.querySelector("#results"); if (dict.q && list && !list.querySelector("details[open]") && !list.contains(document.activeElement)) drawDictionary(); });
}
function drawDictionary() {
  const g = groupOf(dict.filter), q = dict.q.trim().replace(/^(?:what(?:'s| is| are| does)?|meaning(?: of)?|define|explain)(?: (?:an?|the))?$/i, ""), base = inFilter(dict.filter).filter((t) => (!dict.level || t.level === dict.level) && (!dict.demo || t.demo));
  const rows = document.querySelector("#filters"), at = new Map([...rows.children].map((r) => [r.ariaLabel, r.scrollLeft]));
  rows.innerHTML = `<div class="tags" role="group" aria-label="Field">${chip("all", "All")}${GROUPS.map((x) => chip(x.id, x.name)).join("")}</div>${g ? `<div class="tags sub" role="group" aria-label="Area in ${esc(g.name)}">${g.areas.map((a) => chip(a.id, a.name)).join("")}</div>` : ""}<div class="tags sub" role="group" aria-label="Level and demo">${["All levels", ...LEVEL.slice(1)].map((n, i) => `<button type="button" class="tag" data-level="${i}" aria-pressed="${dict.level === i}">${n}</button>`).join("")}<button type="button" class="tag" data-demos aria-pressed="${dict.demo}">Only with a demo <small>${inFilter(dict.filter).filter((t) => t.demo && (!dict.level || t.level === dict.level)).length}</small></button></div>`;
  // On a phone each row scrolls sideways: keep its place, and show the chosen filter in a new row.
  for (const r of rows.children) { const on = r.querySelector("[aria-pressed=true]"); r.scrollLeft = at.get(r.ariaLabel) ?? (on && on.offsetLeft + on.offsetWidth > r.clientWidth ? on.offsetLeft - 60 : 0); }
  // The dictionary is English. Czech letters would only find words that look alike.
  const list = /[ěščřžůťďň]/i.test(q) ? search(q, TERMS, 40, (t) => t.own && base.includes(t)) : q ? search(q, TERMS, 40, (t) => base.includes(t), state.areas) : [...base].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  if (!q && !dict.az) list.sort((a, b) => b.use - a.use || state.areas.includes(b.area) - state.areas.includes(a.area) || (b.first >= 0) - (a.first >= 0));
  const opened = history.state?.open ?? [], row = (t) => `<details data-id="${t.id}" data-tone="${toneOf(t.area)}" ${opened.includes(t.id) ? "open" : ""}><summary><span><span class="word">${esc(t.term)}</span> ${meter(t)}</span><span>${esc(t.def)}</span><small>${esc(areaName(t))}${known(t.id) ? ", known" : state.cards[t.id] ? ", started" : ""}${t.demo ? ", demo" : ""}${t.own ? ", yours" : ""}</small></summary><div class="entry">${opened.includes(t.id) ? entry(t) : ""}</div></details>`;
  const letter = (t) => (/^[a-z]/i.test(t.term) ? t.term[0].toUpperCase() : "#"), letters = [...new Set(list.map(letter))];
  const wide = `<button type="button" class="link" data-filter="all" data-clear>Search the whole dictionary</button>`, best = q && list.length ? search(q, TERMS, 1, null, state.areas)[0] : null, askAi = `Ask the AI: “What is the professional term for this: ${esc(q)}? Give me 3 candidates and how they differ.”`;
  const poor = q && list.length > 0 && unlikely(q, TERMS);
  const none = `<p>No match here. ${/[ěščřžůťďň]/i.test(q) ? "The dictionary understands English. " : ""}${dict.filter !== "all" || dict.level || dict.demo ? wide : `${askAi} Then <a href="#/own">add the word here</a>.`}</p>`;
  // The filter may hide a better answer.
  const elsewhere = best && !list.includes(best) ? `<p>The best match is outside this filter: ${wordLink(best)}. ${wide}</p>` : "";
  const start = q || dict.level || dict.demo ? [] : base.filter((t) => t.first >= 0 && t.area === dict.filter).sort((a, b) => a.first - b.first);
  document.querySelector("#results").innerHTML = `${start.length ? `<h2>Learn these first</h2><p class="wordlist">${start.map(wordLink).join(" ")}</p><p class="note">The most useful words here, in the order you get them in practice.${state.track === "engineer" && CRAFT.has(dict.filter) ? " Basic and everyday words come last for you." : ""}</p>` : ""}<div class="count-row"><p class="note" role="status">${q && list.length && poor ? "Maybe not in the dictionary. The closest words" : q && list.length > 5 ? "The five closest words" : `${list.length} ${list.length === 1 ? "word" : "words"}`}${q ? "" : dict.az ? "" : ". The order is our estimate of how often people in the field say them."}</p>${q || !list.length ? "" : `<div class="seg" role="group" aria-label="Order"><button type="button" data-sort="use" aria-pressed="${!dict.az}">Most used</button><button type="button" data-sort="az" aria-pressed="${dict.az}">A to Z</button></div>`}</div>${!list.length ? none : q ? `${poor ? `<p>${askAi} Then <a href="#/own">add the word here</a>.</p>` : ""}${elsewhere}${list.slice(0, 5).map(row).join("")}${poor ? "" : `<p class="note">Not what you mean? ${askAi}</p>`}${list.length > 5 ? `<details class="more others" ${history.state?.more === q ? "open" : ""}><summary>${list.length - 5} more, less likely</summary>${list.slice(5).map(row).join("")}</details>` : ""}` : dict.az ? `<div class="letters" role="group" aria-label="Jump to letter">${letters.map((l) => `<button type="button" data-letter="${l}">${l}</button>`).join("")}</div>${letters.map((l) => `<section><h2 id="letter-${l}" tabindex="-1">${l}</h2>${list.filter((t) => letter(t) === l).map(row).join("")}</section>`).join("")}` : [5, 4, 3, 2, 1].filter((u) => list.some((t) => t.use === u)).map((u) => `<section><h2>${USE[u]}</h2>${list.filter((t) => t.use === u).map(row).join("")}</section>`).join("")}`;
  history.replaceState(history.state, "", `#/words/${dict.filter}/${dict.level}${dict.demo ? "d" : ""}${dict.az ? "a" : ""}${q ? `/${encodeURIComponent(q)}` : ""}`);
}
function wordView(id) {
  const t = byId.get(id); if (!t) return missing();
  show(`<section class="today name"><p class="where"><a href="#/words/${t.area}">${esc(areaName(t))}</a>, ${LEVEL[t.level].toLowerCase()}</p><h1 tabindex="-1">${esc(t.term)}</h1><p class="lead">${esc(t.def)}</p>${t.own ? "" : `<p class="said">${meter(t)} ${USE[t.use]}</p>`}<p class="row">${listen(t, false)} ${pick(t)} ${offButton(t)}</p>${isOff(t.id) ? `<p class="note">You switched this word off. It does not come in practice.</p>` : ""}</section><div class="cols"><div>${demo(t, true)}${nextDemo(t)}${t.plain === t.def ? "" : `<p>${esc(t.plain)}</p>`}${remember(t)}</div><div class="first-h2">${t.own ? `<p class="row"><a class="btn quiet" href="#/own/${t.id}">Edit</a><button class="btn quiet danger" data-forget="${t.id}">Remove</button></p>` : ""}${inPrompt(t)}${mine(t)}${trap(t)}${twins(t)}${names(t)}${noteForm(t)}</div></div>`, { tone: toneOf(t.area) });
}
/** Adds or changes a word of the learner and puts it first in the next practice. */
function addOwn({ term, def, plain = "", precise = "", area: at = "" }, old = "") {
  const base = `own/${slug(term)}`; if (!old && base === "own/") return null;
  let id = old || base; for (let i = 2; !old && state.own[id] && !state.own[id].gone && state.own[id].term.toLowerCase() !== term.toLowerCase(); i++) id = `${base}-${i}`;
  state.own[id] = { term, def, plain, precise, area: area(at) ? at : fieldsOf(`${term}. ${def} ${plain}`, TERMS, state.areas)[0] ?? "prompting", at: Date.now() };
  if (!state.cards[id] && !state.picked.includes(id)) state.picked.unshift(id);
  withOwn(); save(); return id;
}
const ownDrafts = {};
function ownWord(id) {
  const o = state.own[id] && !state.own[id].gone ? state.own[id] : null; if (id && !o) return missing();
  const v = ownDrafts[o ? id : ""] ?? o ?? {}, at = v.area ?? (AREAS.some((x) => x.id === dict.filter) ? dict.filter : "");
  show(`<h1 tabindex="-1">${o ? "Edit your word" : "Add your own word"}</h1><p class="lead">A word from your work that is not in the dictionary. You practise it like the others.</p><form id="own" data-id="${o ? id : ""}">
  <label for="ot">Word</label><input id="ot" name="term" required maxlength="50" value="${esc(v.term ?? "")}" autocomplete="off"><p class="error" role="alert" hidden></p>
  <label for="od">What it means</label><textarea id="od" name="def" rows="2" required maxlength="300">${esc(v.def ?? "")}</textarea>
  <label for="op">When do you need it? Describe the situation without the word</label><textarea id="op" name="plain" rows="2" maxlength="300">${esc(v.plain ?? "")}</textarea>
  <label for="ox">A prompt with it (you can add it later)</label><textarea id="ox" name="precise" rows="3" maxlength="600">${esc(v.precise ?? "")}</textarea>
  <label for="oa">Field</label><select id="oa" name="area"><option value="">Guess it from the meaning</option>${AREAS.map((x) => `<option value="${x.id}" ${x.id === at ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>
  <p class="row next"><button class="btn">Save and practise it</button></p></form>`);
}
/** Which of the learned words reached real prompts. */
const realUse = (now) => {
  const month = Object.entries(state.used).filter(([id, u]) => !isOff(id) && u[1] > now - 30 * 864e5).sort((a, b) => b[1][0] - a[1][0]).map(([id]) => id), learned = Object.keys(state.cards).filter((id) => !isOff(id)), idle = learned.filter((id) => known(id) && !state.used[id]);
  if (!month.length && learned.length < 5) return "";
  return `<section class="weak"><h2>In your real prompts</h2>${month.length ? `<p>You used ${month.length} of your words in the last 30 days.</p><p class="wordlist">${some(month)}</p>` : `<p>Put one word into a prompt you send today${idle.length ? `, for example ${wordLink(byId.get(idle[Math.floor(now / 864e5) % idle.length]))}` : ""}. Check it here, and the word is counted.</p>`}${month.length && idle.length ? `<h3>Known, but never used</h3><p class="wordlist">${some(idle.slice(0, 10))}</p>` : ""}<p><a class="btn quiet" href="#/improve">Check a prompt I want to send</a></p></section>`;
};
let draft = "", unsent = null, reply = "", pasted = null, toGrade = [], copied = false, chosen = { field: null, ids: [] };
const feedback = (label) => `<p><button class="btn quiet" type="button" data-act="grade">${label}</button></p><div id="done" role="status"></div>`;
const verdicts = (list) => `<div id="judged"><p><strong>What did the AI say?</strong> Used correctly:</p><ul>${list.map(([id]) => `<li><strong>${esc(byId.get(id).term)}</strong> ${["yes", "partly", "no"].map((x) => `<button class="tag" type="button" data-judge="${id}" data-said="${x}">${x[0].toUpperCase()}${x.slice(1)}</button>`).join(" ")}</li>`).join("")}</ul></div>`;
/** The prompts of the last practice wait for a verdict, on its end screen and then on Today. */
const askFeedback = () => { toGrade = toGrade.filter(([id]) => byId.has(id) && !isOff(id)); return toGrade.length ? `<h2>Get feedback on your prompts</h2><p>You wrote ${toGrade.length === 1 ? "one prompt" : `${toGrade.length} prompts`}. An AI can tell you if you used the words correctly.</p>${feedback("Copy for the AI")}${copied ? verdicts(toGrade) : ""}` : ""; };
/** Ready answers teach more after an own attempt, so the AI must judge first and show its version last. */
const gradeRequest = (list) => `I am learning professional terms. Check how I used ${list.length === 1 ? "this one" : "these"} in my own ${list.length === 1 ? "prompt" : "prompts"}. Judge the prompts, do not carry them out.\n\n${list.map(([id, text], i) => { const t = byId.get(id); return `${i + 1}. ${t.term}: ${t.def}\n<my_prompt>\n${text}\n</my_prompt>`; }).join("\n\n")}\n\nFor each prompt, in simple English and at most 5 short lines:\n- Did I use the term correctly? Yes, partly or no, and why. Be strict. Do not praise me to be polite.\n- What would you still have to guess before you could do the work?\n- One question that helps me improve it myself.\nThen wait for my new version. Show me your own version only after that.`;
async function copyFor(text, ok) {
  const done = document.querySelector("#done");
  try { await navigator.clipboard.writeText(text); done.textContent = ok; } catch { done.innerHTML = `Copying is blocked. Select the text:<textarea readonly rows="8" aria-label="Text to copy">${esc(text)}</textarea>`; }
}
const choice = (id) => { const t = byId.get(id); return `<li><label><input type="checkbox" name="use" value="${id}"><span><strong>${esc(t.term)}</strong> ${esc(t.def)}</span></label><a href="#/word/${id}" aria-label="More about ${esc(t.term)}">More</a></li>`; };
function improve() {
  const sample = TERMS.filter((x) => x.area === state.areas[0] && x.vague && x.precise && !x.own).sort((a, b) => b.use - a.use)[0] ?? byId.get("feel/hitstop");
  show(`<h1 tabindex="-1">Improve my prompt</h1><p class="lead">Paste a prompt you want to send. You see which words are vague and what professionals say instead.</p>
  <div class="cols"><div><form id="improve"><label for="p">Your prompt</label><textarea id="p" ${draft ? "" : "required "}rows="6" placeholder="Make the combat feel better and the page more modern">${esc(unsent ?? draft)}</textarea><button class="btn">Check my prompt</button> <small class="keys">or Ctrl + Enter</small></form><p class="note">It is checked in your browser and not sent anywhere.</p></div><div id="review" tabindex="-1"><section class="daily sample"><div><p class="where">What one word can do</p>${correction(sample)}</div></section></div></div>`);
  // Better words may arrive late. Then only the lists change, never the text that somebody is typing below.
  helpers().then(() => { if (document.querySelector("#fit") && !document.activeElement?.closest("#fit, #vague")) { const r = review(draft, TERMS, VAGUE, state.areas); if (!chosen.field && !document.activeElement?.closest("#review form") && document.querySelector("#review [name=field]:checked")?.value !== r.fields[0]) return drawReview(); drawFit(chosen.field ?? r.fields, r.taken); countTicked(); } });
  if (draft) drawReview();
}
/** Words from one field. Those already ticked stay when the field changes, and after a visit to another page. */
let cases = [];
/** Everyday phrasings and worked examples make the suggestions better. They are large, so they load when they are needed first. */
const helpers = (() => { let p; return () => (p ??= Promise.all([addPhrases().then(() => new Promise((done) => {
  // Building the search takes a moment on a phone. It happens while nothing else does, not at the first typed letter.
  (window.requestIdleCallback ?? setTimeout)(() => { reindex(TERMS); search("a", TERMS, 1); done(); }, { timeout: 1500 });
})), Promise.all([import("./data/scenes.js"), import("./data/situations.js")]).then(([a, b]) => { cases = asCases(a.SCENES, b.SITUATIONS); })]).catch(() => { p = null; })); })();
/** The advice for the vague words depends on the field. */
function drawVague(found, field, taken = new Set()) {
  taken = [...taken]; const problem = found.length ? problemOf(draft, OPEN, field) : null, offered = new Set(taken), named = problem || (!found.length && taken.length) ? [] : described(draft, TERMS, found.flatMap((v) => v.found), [field, ...state.areas], offered), rows = [...[...(problem ? [{ ...problem, found: [] }] : named.length ? [{ question: named.length > 1 ? "One of these may be the word for it." : "This may be the word for it.", ids: named, found: [], named: true }] : []), ...found.map((v) => advise(v, field, !!chosen.field))].reduce((m, v) => m.set(v.question, { ...v, found: [...new Set([...(m.get(v.question)?.found ?? []), ...v.found])] }), new Map()).values()].map((v) => ({ ...v, ids: v.ids.filter((id) => !offered.has(id) && offered.add(id)) })), box = document.querySelector("#vague"); if (!box) return;
  // Rows that the person opened or closed stay so when another field or Back draws them again.
  box.innerHTML = rows.map((v, i) => `<details class="vague-item" data-row="${esc(v.found.join())}" ${chosen.rows?.[v.found.join()] ?? (!i || (i === 1 && rows[0].named)) ? "open" : ""}><summary><span>${v.found.length ? v.found.map((w) => `<s>${esc(w)}</s>`).join(" ") : `<strong>${v.named ? "What you describe" : "The problem itself"}</strong>`}</span><span>${esc(v.question)}</span></summary>${v.ids.length ? `<ul class="choices">${v.ids.map(choice).join("")}</ul>` : `<p class="note">Answer this question in your prompt.</p>`}</details>`).join("");
}
let vagueNow = [];
/** `field` is one chosen area, or all of them, ranked, while it is only a guess. */
function drawFit(field, taken = review(draft, TERMS, VAGUE).taken) {
  const first = [field].flat()[0], box = document.querySelector("#open"); drawVague(vagueNow, first, taken);
  if (box) { const open = openAsk(draft, OPEN, START, first), ask = open ?? checkOf(CHECK, field);
    // The general question knows only the field, so the sure words of the prompt itself stand first. Beside a better question they are right too seldom.
    const near = (id) => [first, ...(field.close ?? [])].includes(byId.get(id).area), hits = open ? [] : suggest(draft, TERMS, field, new Set(taken), cases), best = hits.filter((id) => hits.sure.has(id) && near(id)).slice(0, 2);
     box.innerHTML = `<h2>${open ? "Not vague, but something is missing" : "No vague words found"}</h2>${open ? "" : "<p>Now check if your prompt already says this:</p>"}<p class="lead">${esc(ask.question)}</p><ul class="choices">${[...new Set([...best, ...ask.ids])].filter((id) => !taken.has(id) && !document.querySelector(`.vague-item [value="${id}"]`)).slice(0, 4).map(choice).join("")}</ul>`; }
  const above = new Set([...document.querySelectorAll(".vague-item [name=use], #open [name=use]")].map((x) => x.value)), keep = chosen.ids.filter((id) => byId.has(id) && !above.has(id));
  const home = new Set([first, ...(field.close ?? []), ...state.areas]), guesses = suggest(draft, TERMS, field, new Set([...taken, ...keep, ...above]), cases), fits = guesses.filter((id) => home.has(byId.get(id).area)), sure = fits.filter((id) => guesses.sure.has(id)), list = [...sure, ...fits.filter((id) => !guesses.sure.has(id)).slice(0, 2)];
  const fit = document.querySelector("#fit"), wide = !fit.dataset.field ? chosen.open ?? !!chosen.field : fit.dataset.field === String(chosen.field) ? fit.querySelector("details")?.open : !!chosen.field; fit.dataset.field = chosen.field;
  // Single words cannot tell what a sentence means, so guesses stay folded until somebody asks for them or has named the field.
  fit.innerHTML = `${keep.length ? `<ul class="choices">${keep.map(choice).join("")}</ul>` : ""}${list.length ? `<details class="more" ${wide ? "open" : ""}><summary>${list.length === 1 ? "One guess" : `${list.length} guesses`} from the dictionary</summary><p class="note">Guessed from single words of your prompt, so some will not fit. Tick only what you mean.</p><ul class="choices">${list.map(choice).join("")}</ul></details>` : ""}`;
  document.querySelectorAll("#review [name=use]").forEach((x) => { x.checked = chosen.ids.includes(x.value); });
  countTicked();
}
/** The words above and below change with the field. The tapped field stays where it is, so nothing jumps under the finger. */
function toField(input) {
  const top = () => input.getBoundingClientRect().top, before = top(); drawFit(chosen.field = input.value);
  scrollBy({ top: top() - before, behavior: "instant" });
}
/** On a phone the fields are one row: the chosen one is moved into sight, without moving the page. */
const inSight = () => { const row = document.querySelector("#field .chips"), on = row?.querySelector("label:has(:checked)"); if (on) row.scrollLeft = on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; };
function drawReview() {
  const r = review(draft, TERMS, VAGUE, state.areas), likely = r.fields.slice(0, 6), field = chosen.field ?? likely[0];
  const text = draft.toLowerCase(), all = r.vague.flatMap((v) => v.found.map((w) => w.toLowerCase()));
  // "easy" is no finding of its own when it stands only inside "easy to use".
  const alone = (w) => all.filter((x) => x !== w && x.includes(w)).reduce((s, x) => s.replaceAll(x, " "), text).includes(w);
  const vague = r.vague.map((v) => ({ ...v, found: v.found.filter((w) => alone(w.toLowerCase())) })).filter((v) => v.found.length);
  vagueNow = vague;
    const found = r.vague.flatMap((v) => v.found).sort((a, b) => b.length - a.length).map((w) => escapeRe(esc(w)));
  const wish = ownWords(draft), marked = found.length ? esc(draft.replace(new RegExp(`(?<!\\p{L})(?:${found.join("|")})(?!\\p{L})`, "giu"), (x, at) => (wish[at] === draft[at] ? `\u0001${x}\u0002` : x))).replaceAll("\u0001", "<mark>").replaceAll("\u0002", "</mark>") : "";
  document.querySelector("#review").innerHTML = `<div>${!r.english ? `<h2>Is this another language?</h2><p>This page knows only English words. Write the prompt in English, or copy the request below: the AI understands your language and answers with the English terms.</p>` : `${r.vague.length ? `<h2>Vague words</h2><p class="mine marked">${marked}</p><div id="vague"></div>` : `<div id="vague"></div><div id="open"></div>`}
  <form id="field"><fieldset><legend>What is it about?</legend><p class="note">This is a guess. Tap the right field to get better words.</p><div class="chips">${likely.map((id) => `<label class="chip"><input type="radio" name="field" value="${id}" ${id === field ? "checked" : ""}><span>${esc(area(id).name)}</span></label>`).join("")}</div><select name="other" aria-label="Another field"><option value="">Another field…</option>${AREAS.filter((x) => !likely.includes(x.id)).map((x) => `<option value="${x.id}" ${x.id === field ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></fieldset></form>
  <div id="fit"></div>`}
  ${r.used.length ? `<h2>Precise words you already use</h2><p class="wordlist">${r.used.map((id) => wordLink(byId.get(id))).join(" ")}</p>` : ""}
  <p>${r.english ? `<span id="tick">Tick the words that match what you mean. Then let</span><span id="only">Let</span>` : "Let"} the AI ask you for the missing details.</p><p class="row next"><button class="btn" type="button" data-act="ask-ai">Copy request for the AI</button><span id="done" role="status"></span></p>${r.english ? `<p id="ticked"><button class="link" type="button" data-act="learn">Practise ticked words</button></p>` : ""}</div>
  <form id="reply"><h2>Back from the AI?</h2><label for="r">Paste its last answer, with the list of terms. The terms go to your practice.</label><textarea id="r" rows="4"></textarea><button class="btn quiet">Find the words</button><div id="found" role="status"></div></form>`;
  if (r.english) { drawFit(chosen.field ?? r.fields, r.taken); inSight(); }
  countTicked();
  if (pasted ?? reply) document.querySelector("#r").value = pasted ?? reply;
  if (reply && pasted === null) drawReply();
}
/** What the AI answered: its words go to the practice. */
let got = [];
function drawReply(fresh = false) {
  if (fresh) got = [];
  const f = document.querySelector("#reply"), text = reply, ids = listed(text, TERMS), inside = ids.length ? [] : review(text, TERMS, []).used, news = unlisted(text, TERMS);
  f.querySelector("#found").innerHTML = ids.length ? `<p>${fresh ? esc(learn(ids)) : "These words were in the answer."}</p><p class="wordlist">${ids.map((id) => wordLink(byId.get(id))).join(" ")}</p>${longer(text, TERMS).map((x) => `<p class="note">${esc(x.term)} stands here as <strong>${esc(x.t.term)}</strong>.</p>`).join("")}`
    : inside.length ? `<p>This answer has no list of terms, but these words are in it. Tick those you want to learn.</p><ul class="choices">${inside.map((id) => choice(id).replace('name="use"', 'name="got"')).join("")}</ul><p><button class="btn quiet" type="button" data-act="learn">Practise ticked words</button> <span role="status"></span></p>` : news.length ? "" : "<p>No words from the dictionary found in this text.</p>";
  f.querySelectorAll("[name=got]").forEach((x) => { x.checked = got.includes(x.value); });
  if (news.length) f.querySelector("#found").insertAdjacentHTML("beforeend", `<p><strong>Not in the dictionary yet:</strong></p><ul class="choices">${news.map((n) => `<li><span><strong>${esc(n.term)}</strong> ${esc(n.def)}</span><button class="link" type="button" data-add-own="${esc(JSON.stringify(n))}">Add as my word</button></li>`).join("")}</ul>`);
  if (fresh) f.querySelector("#found").scrollIntoView({ block: "center" }); // On a phone the result stands below the screen.
}
const countTicked = () => { const any = !!document.querySelector("#review [name=use]"); for (const [id, on] of [["tick", any], ["ticked", any], ["only", !any]]) { const el = document.getElementById(id); if (el) el.hidden = !on; }
  const n = ticked().length, b = document.querySelector("[data-act=ask-ai]"); if (b) b.textContent = `Copy request for the AI${n ? ` (${n} ${n === 1 ? "word" : "words"})` : ""}`; };
const ticked = () => [...document.querySelectorAll("[name=use]:checked")].map((x) => x.value).filter((v, i, a) => a.indexOf(v) === i);
function aiRequest() {
  const words = ticked().map((id) => byId.get(id));
  return `Rewrite my prompt so that it is precise. Do not do the task yet.\n\n<prompt>\n${document.querySelector("#p").value.trim() || draft}\n</prompt>\n\n${words.length ? `I mean these terms:\n${words.map((t) => `- ${t.term}: ${t.def}`).join("\n")}\n\n` : ""}First ask me up to 5 short questions about what is missing: numbers, limits, examples, and how we check that it is done. Then write the final prompt in English, and after it list the professional terms you used, one per line, as "- Term: meaning".`;
}
/** Is it the same prompt after an edit? Then ticks and the chosen field stay. */
const VERBS = new Set("create write improve make build design draw plan add change update generate rewrite give show fix new better nice".split(" "));
const edited = (a, b) => {
  const about = (x) => new Set(wordsOf(x).filter((w) => !VERBS.has(w))), was = about(a), is = about(b), small = Math.min(was.size, is.size), kept = [...was].filter((w) => is.has(w)).length; let i = 0; while (i < a.length && a[i] === b[i]) i++;
  let end = 0; while (end < Math.min(a.length, b.length) - i && a.at(-1 - end) === b.at(-1 - end)) end++;
  // A short prompt has few words to compare, so one common word is enough when most of the letters stayed.
  return kept > 0 && (kept >= (Math.max(was.size, is.size) > 2 * small ? 1 : 0.6) * small || (small < 3 && i + end >= 0.5 * Math.min(a.length, b.length)));
};
let duel = null, sprint = null, desk = null;
const shuffled = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
/** Two to four similar words, one case: which is it? Half pairs, half groups. The learner's areas come first, a missed case returns at the end. */
function pairs() {
  const mine = (words) => (words.every((t) => state.areas.includes(t.area)) ? 2 : words.some((t) => state.areas.includes(t.area)) ? 1 : 0) + (words.some((t) => state.cards[t.id]) ? 0.5 : 0);
  const rank = (p) => (state.mixed.includes(pairKey(p)) ? 3 : mine([p.a, p.b]));
  // One round never asks for the same word twice, and never sets the same two words against each other again.
  const asked = new Set(), sets = [], pick = (list, n) => { const out = []; for (const x of list) { if (out.length === n) break; const free = shuffled([...x.words.keys()]).find((i) => !asked.has(x.words[i])); if (free === undefined || sets.some((s) => x.words.filter((w) => s.includes(w)).length > 1)) continue; asked.add(x.words[free]); sets.push(x.words); out.push({ ...x, i: free }); } return out; };
  const on = (words) => !words.some((t) => isOff(t.id)), couples = shuffled(PAIRS.filter((p) => on([p.a, p.b]))).sort((x, y) => rank(y) - rank(x)).map((p) => ({ p, words: [p.a, p.b], cases: p.cases, notes: [p.a.def, p.b.def] })), again = couples.filter((x) => state.mixed.includes(pairKey(x.p)));
  // What the learner mixed up comes before everything else.
  const list = pick(again, 10), groups = pick(shuffled(SETS.filter((x) => on(x.words))).sort((x, y) => mine(y.words) - mine(x.words)), 10 - Math.max(5, list.length));
  list.push(...pick(couples.filter((x) => !again.includes(x)), 10 - groups.length - list.length));
  duel = { queue: shuffled([...list, ...groups]), total: list.length + groups.length, right: 0, picked: null, missed: [] };
  drawPair();
}
function drawPair() {
  const d = duel, q = d.queue[0];
  if (!q) return show(`<section class="today"><h1 tabindex="-1">Round finished</h1><p class="lead">${d.right} of ${d.total} right on the first try.</p></section>${d.missed.length ? `<h2>Look at these again</h2><p class="wordlist">${d.missed.map((id) => wordLink(byId.get(id))).join(" ")}</p><p><button class="link" type="button" data-act="pairs-learn">Practise these words</button> <span id="done" role="status"></span></p>` : ""}<p class="row"><button class="btn" data-act="pairs">Another round</button><a class="btn quiet" href="#/">Back to today</a></p>`);
  const { p, i, words, cases, notes } = q, ok = d.picked === i;
  show(`${bar(d.total - d.queue.length, d.total, d.queue.filter((x) => x.missed).length, `<a href="#/">End round</a>`)}
  ${d.picked === null ? "" : `<p class="verdict ${ok ? "good" : "bad"}" role="status">${ok ? "Correct. " : ""}${ok ? "" : `Not ${esc(words[d.picked].term)}. `}This is ${esc(words[i].term)}.</p>`}<h1 tabindex="-1" class="ask">${esc(cases[i])}</h1>
  ${d.picked === null ? `<p>Which one is it?</p><div class="opts">${words.map((t, n) => `<button class="opt" data-duel="${n}">${esc(t.term)}</button>`).join("")}</div>`
    : `${p ? `<p><strong>${esc(p.a.term)} or ${esc(p.b.term)}?</strong> ${esc(p.diff)}</p>` : ""}<dl class="versus">${[i, ...words.keys()].filter((n, k) => !k || n !== i).map((n) => `<dt>${esc(words[n].term)}</dt><dd>${esc(notes[n])}<br><small>${n === i ? "This case" : `Case: ${esc(cases[n])}`}</small></dd>`).join("")}</dl><p class="next"><button class="btn" data-act="pair-next">Continue</button></p>`}`);
}
/** Speed round: twenty quick questions that sort out what the learner already knows. A guess before learning helps to remember the answer, so a miss shows it at once and goes to practice. */
function speed() {
  if (!state.track || !state.areas.length) return setup();
  const words = unsorted(active(), state).slice(0, 20);
  if (!words.length) return show(`<h1 tabindex="-1">Every word is sorted</h1><p class="lead">You know them or they wait for practice. <a href="#/settings">Add an area</a> for more.</p><p><a class="btn" href="#/">Back to today</a></p>`);
  sprint = { queue: words, total: words.length, knew: [], learn: [], last: null }; drawSpeed();
}
function drawSpeed(missed = null) {
  const s = sprint, t = missed ?? s.queue[0], pair = missed && pairsOf(t).find((p) => [p.a.term, p.b.term].includes(s.last)), done = s.knew.length + s.learn.length;
  if (!t) return speedDone();
  const bar = `<div class="progress"><span>${done + (missed ? 0 : 1)} of ${s.total}</span><progress max="${s.total}" value="${done}">${done}</progress><button class="link" data-act="speed-end">End round</button></div>`, tone = toneOf(t.area);
  if (missed) return show(`${bar}<p class="verdict bad" role="status">${s.last ? `Not ${esc(s.last)}. ` : ""}This is ${esc(t.term)}.</p>${pair ? `<p><strong>${esc(pair.a.term)} or ${esc(pair.b.term)}?</strong> ${esc(pair.diff)}</p>` : ""}<h1 tabindex="-1" class="ask">${esc(t.plain)}</h1><p class="lead">${esc(t.def)}</p>${t.demo ? demo(t, true) : t.diagram ? diagram(t.term, `Diagram: ${t.def}`) : photo(t)}<p>${esc(t.why)}</p><p class="next"><button class="btn" data-act="speed-next">Continue</button></p>`, { tone });
  show(`${bar}${s.last ? `<p class="verdict good" role="status">Correct: ${esc(s.last)}.</p>` : `<p class="note">Pick a word only if you know it. A miss costs nothing.</p>`}<p class="where">${esc(areaName(t))}</p><h1 tabindex="-1" class="ask">${esc(t.plain)}</h1><div class="opts">${fourWords(t, twin(t)).map((o) => `<button class="opt" data-speed="${o.id}">${esc(o.term)}</button>`).join("")}</div><p class="next"><button class="btn quiet" data-speed="">I don’t know</button></p>`, { tone });
}
function speedAnswer(id) {
  const s = sprint, t = s.queue.shift();
  if (id === t.id) { s.knew.push(t.id); s.last = t.term; state.cards[t.id] = knewIt(state.cards, Date.now()); save(); return drawSpeed(); }
  s.learn.push(t.id); s.last = id ? byId.get(id).term : null; state.picked.push(t.id); save(); drawSpeed(t);
}
function speedDone() {
  const s = sprint, left = unsorted(active(), state).length; if (!s.knew.length && !s.learn.length) { sprint = null; return home(); }
  show(`${warnUnsaved()}<section class="today">${s.knew.length ? `<span class="confetti" aria-hidden="true">${"<i></i>".repeat(18)}</span>` : ""}<h1 tabindex="-1">Round finished</h1><p class="lead">You knew ${s.knew.length} of ${s.knew.length + s.learn.length} words.</p><p class="row">${left ? `<button class="btn" data-act="speed">Another round</button>` : ""}<a class="btn quiet" href="#/">Back to today</a></p></section>
  ${s.knew.length ? `<h2>You knew these</h2><p>Practice skips them. Each comes back in two weeks or later, to check. Did you only guess one? Tap it to learn it.</p><p class="row">${s.knew.map((id) => `<button class="tag" data-guessed="${id}" data-tone="${toneOf(byId.get(id).area)}">${esc(byId.get(id).term)}</button>`).join("")}</p>` : ""}
  ${s.learn.length ? `<h2>Next in your practice</h2><p class="wordlist">${s.learn.map((id) => wordLink(byId.get(id))).join(" ")}</p>` : ""}
  <p class="note">${left ? `${left} words in your areas are not sorted yet.` : "Every word in your areas is sorted."}</p>`);
}
/** Fix the prompt: choose the words that help one vague request, then see why. Practice asks for single words, real work asks which words belong together. The scenes load only here. */
async function fix() {
  show(`<h1 tabindex="-1">Fix the prompt</h1><p class="note">Loading…</p>`);
  const here = location.hash, { SCENES } = await import("./data/scenes.js").catch(() => ({}));
  if (location.hash !== here) return;
  if (!SCENES) return show(`<h1 tabindex="-1">Fix the prompt</h1><p>This exercise did not load. Check the connection and try again.</p><p><a class="btn" href="#/fix">Try again</a></p>`);
  const met = (x) => x.good.filter(([id]) => state.cards[id]).length, rank = (x) => (state.fixed.includes(x.key) ? 0 : 2 + state.areas.includes(x.area)), turn = new Map();
  desk = { queue: shuffled(SCENES).filter((x) => [...x.good, ...x.bad].every(([id]) => byId.has(id)) && !x.good.some(([id]) => isOff(id))).sort((x, y) => state.fixed.indexOf(x.key) - state.fixed.indexOf(y.key) || met(y) - met(x)).map((x) => { const k = `${rank(x)} ${x.area}`, n = turn.get(k) ?? 0; turn.set(k, n + 1); return { ...x, n }; }).sort((x, y) => rank(y) - rank(x) || x.n - y.n).slice(0, 5), done: 0, right: 0, found: 0, of: 0, missed: [] };
  drawFix();
}
function drawFix(picked = null) {
  const d = desk, q = d.queue[0], total = d.done + d.queue.length;
  if (!q) return show(`<section class="today">${d.right * 2 >= total ? `<span class="confetti" aria-hidden="true">${"<i></i>".repeat(18)}</span>` : ""}<h1 tabindex="-1">Round finished</h1><p class="lead">You found ${d.found} of ${d.of} right words${d.right ? `, and ${d.right} ${d.right === 1 ? "prompt was" : "prompts were"} exactly right` : ""}.</p><p class="row"><button class="btn" data-act="fix">Another round</button><a class="btn quiet" href="#/">Back to today</a></p></section>${d.missed.length ? `<h2>Words you missed</h2><p class="wordlist">${d.missed.map((id) => wordLink(byId.get(id))).join(" ")}</p><p><button class="btn quiet" data-act="fix-learn">Add them to my practice</button> <span id="done" role="status"></span></p>` : ""}<h2>Now your own</h2><p>Take a prompt you want to send today and <a href="#/improve">find its vague words</a>.</p>`);
  const tone = toneOf(q.area), bar = `<div class="progress"><span>${d.done + 1} of ${total}</span><progress max="${total}" value="${d.done}">${d.done}</progress><a href="#/">End round</a></div><p class="where">${esc(area(q.area).name)}</p>`;
  if (!picked) {
    q.order ??= shuffled([...q.good, ...q.bad]);
    if (!q.named) return show(`${bar}<h1 tabindex="-1" class="ask">Which words would you ask for?</h1><p class="request">${esc(q.vague)}</p><form id="recall"><label for="rc">Name what is missing, from memory</label><textarea id="rc" rows="2" placeholder="Two or three words are enough"></textarea><p class="next"><button class="btn">Show the choices</button></p></form>`, { tone });
    return show(`${bar}<h1 tabindex="-1" class="ask">Which words make this prompt better?</h1><p class="request">${esc(q.vague)}</p>${q.wrote ? `<p class="note">You wrote: ${esc(q.wrote)}</p>` : ""}<p>${q.named.length ? `You named ${q.named.map((id) => `<strong>${esc(byId.get(id).term)}</strong>`).join(" and ")} yourself. ` : ""}${q.good.length} of these ${q.order.length} words help here.</p><div class="opts many">${q.order.map(([id]) => `<button class="opt" data-word="${id}" aria-pressed="${q.named.includes(id)}"><span>${esc(byId.get(id).term)}<small hidden>${esc(byId.get(id).def)}</small></span></button>`).join("")}</div><p><button class="link" data-act="meanings">Show the meanings</button></p><p class="next"><button class="btn" data-act="fix-check" ${q.named.length ? "" : "disabled"}>Check</button></p>`, { tone });
  }
  const found = q.good.filter(([id]) => picked.includes(id)).length, wrong = q.bad.filter(([id]) => picked.includes(id)).length, all = found === q.good.length && !wrong;
  const line = ([id, why], helps) => { const on = picked.includes(id); return `<li class="${on === helps ? "yes" : "no"}"><strong>${esc(byId.get(id).term)}</strong> <small>${on === helps ? (helps ? "You chose it" : "You left it out") : helps ? "You missed it" : "You chose it, but it does not help"}</small><br>${esc(why)}</li>`; };
  const bold = q.good.map(([id]) => byId.get(id)).flatMap((t) => [t.term.replace(/ \([^)]*\)/, ""), ...t.aka]).sort((a, b) => b.length - a.length).map((n) => escapeRe(esc(n)).replace(/[ -]/g, "[ -]"));
  show(`${bar}<p class="verdict ${all ? "good" : "bad"}" role="status">${all ? "Exactly right." : `You found ${found} of ${q.good.length}${wrong ? `, and ${wrong} that ${wrong === 1 ? "does" : "do"} not help` : ""}.`}</p><h1 tabindex="-1" class="ask">The better prompt</h1><p class="note">Before: ${esc(q.vague)}</p><div class="fix"><p class="precise">${esc(q.better).replace(new RegExp(`(?<![a-z0-9])(?:${bold.join("|")})(?![a-z0-9])`, "gi"), "<strong>$&</strong>")}</p><button class="link" type="button" data-copy="${esc(q.better)}">Copy prompt</button></div>
  <h2>These help</h2><ul class="why">${q.good.map((x) => line(x, true)).join("")}</ul><h2>These do not help here</h2><ul class="why">${q.bad.map((x) => line(x, false)).join("")}</ul><p class="next"><button class="btn" data-act="fix-next">Continue</button></p>`, { tone });
}
function fixCheck() {
  const d = desk, q = d.queue[0], picked = [...document.querySelectorAll("[data-word][aria-pressed=true]")].map((b) => b.dataset.word), missed = q.good.map(([id]) => id).filter((id) => !picked.includes(id));
  if (!missed.length && picked.length === q.good.length) d.right++;
  d.of += q.good.length; d.found += q.good.length - missed.length;
  d.missed.push(...missed.filter((id) => !d.missed.includes(id))); state.fixed = [...state.fixed.filter((k) => k !== q.key), q.key]; save(); drawFix(picked);
}
/** The picture of a guide: a drawing of a word from its main field that no guide before it uses. */
const covers = new Map();
const mainTone = (ids) => { const n = {}; ids.forEach((i) => { const t = toneOf(i.split("/")[0]); n[t] = (n[t] ?? 0) + (t === "ai" ? 0.6 : 1); }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; };
const guideTone = (x) => mainTone(x.steps.flatMap((s) => s[4]));
const cover = (x) => { if (!covers.has(x.id)) { const ids = x.steps.flatMap((s) => s[4]).map((i) => byId.get(i)).filter((t) => t.diagram), fresh = ids.filter((t) => ![...covers.values()].includes(t)); covers.set(x.id, fresh.find((t) => toneOf(t.area) === guideTone(x)) ?? fresh[0] ?? ids[0]); } return covers.get(x.id); };
function build(id) {
  const p = PLAYBOOKS.find((x) => x.id === id);
  // Guides with the most words from the learner's areas come first.
  const mine = (x) => { const ids = x.steps.flatMap((step) => step[4]); return ids.filter((i) => state.areas.includes(i.split("/")[0])).length / ids.length; };
  if (!id) return show(`<h1 tabindex="-1">Build guides</h1><p class="lead">The order of steps that saves the most rework, with a prompt for each step.</p><ul class="guides cards pictures">${[...PLAYBOOKS].sort((x, y) => mine(y) - mine(x)).map((x) => `<li><a href="#/build/${x.id}" data-tone="${guideTone(x)}">${diagram(cover(x).term, "")}<strong>${esc(x.name)}</strong><span>${esc(x.for)}</span><small>${x.steps.length} steps</small></a></li>`).join("")}</ul>`);
  if (!p) return missing();
  const tone = guideTone(p), eng = (guideTrack ?? state.track) === "engineer";
  show(`<p class="where"><a href="#/build">Build guides</a></p><h1 tabindex="-1">${esc(p.name)}</h1><p class="lead">${esc(p.for)}</p><div class="seg" role="group" aria-label="Prompt version"><button data-track="beginner" aria-pressed="${!eng}">New to this</button><button data-track="engineer" aria-pressed="${eng}">Experienced</button></div><ol class="steps">${p.steps.map(([title, why, b, e, w]) => `<li><h2>${esc(title)}</h2><p>${esc(why)}</p><div class="fix"><p class="precise">${esc(eng ? e : b)}</p><button class="link" type="button" data-copy="${esc(eng ? e : b)}">Copy prompt</button></div><p class="wordlist">${w.map((x) => wordLink(byId.get(x))).join(" ")}</p></li>`).join("")}</ol><p class="row next"><button class="btn" data-act="guide" data-id="${p.id}">Practise the words of this guide</button><span id="done" role="status"></span></p>`, { tone });
}
function setUp(f) {
  const d = new FormData(f), areas = d.getAll("area"); f.querySelector(".error").hidden = !!areas.length; if (!areas.length) return false;
  state.track = d.get("track"); state.minutes = Number(d.get("minutes")); state.areas = areas; save(); return true;
}
function settings() {
  setup(false); app.querySelector("h1").textContent = "Settings"; document.title = `Settings | ${HOME.split(":")[0]}`; app.querySelector(".lead").outerHTML = `<p class="note">Changes are saved at once.</p>`; app.querySelector("#setup .btn").textContent = "Back to today";
  app.insertAdjacentHTML("beforeend", `<h2>Your progress</h2>${link ? `<p>It is synced with <strong>${esc(link.host)}</strong>. <span id="synced" role="status">${esc(synced)}</span></p><p class="row"><button class="btn quiet" data-act="sync">Sync now</button><button class="btn quiet" data-act="copy-link">Copy link for another device</button><button class="btn quiet" data-act="unlink">Turn off sync here</button></p>` : `<p>It is stored only in this browser. Save a file to move it to another device.</p>`}<p class="row"><button class="btn quiet" data-act="export">Save to file</button><label class="btn quiet">Load from file<input class="sr" type="file" id="import" accept="application/json"></label><button class="btn quiet danger" data-act="reset">Delete progress</button></p><p id="msg" role="status"></p>
  ${Object.keys(state.off).some(isOff) ? `<h2>Words you switched off</h2><p class="wordlist">${Object.keys(state.off).filter(isOff).map((id) => wordLink(byId.get(id))).join(" ")}</p>` : ""}
  <h2>Daily reminder</h2><p>A short practice every day only works if you remember it. Put it into your calendar.</p><form id="remind"><label for="at">Time</label><div class="row"><input id="at" type="time" value="19:00" required><button class="btn quiet" name="google">Add to Google Calendar</button><button class="btn quiet" name="file">Calendar file</button></div></form>
  <h2>Use it as an app</h2>${standalone() ? "<p>It is installed. It also works without internet.</p>" : `${installer ? `<p><button class="btn quiet" data-act="install">Install Name It</button></p>` : ""}<p>${installer ? "Or open" : "Open"} this page on your phone, then choose “Add to Home screen” in the browser menu (Android) or in the Share menu (iPhone). After the first visit it also works without internet.</p><p class="note">On iPhone the installed app keeps its own progress. ${link ? "Connect it with your sync link." : "Save yours to a file first, then load it there."}</p>`}
  <h2>Why it works this way</h2><ul class="why"><li><strong>You type each word correctly once per practice, on several days.</strong> This is <a href="https://journals.sagepub.com/doi/full/10.1177/09637214221100484">successive relearning</a>. Recall spread over days also beats recall in one block (<a href="https://link.springer.com/10.1007/s10648-020-09572-8">29 studies</a>).</li>
  <li><strong>The question changes.</strong> You get a situation, a prompt with a gap, an example, the meaning, a diagram, a photo, or a live demo to name. <a href="https://www.researchgate.net/publication/321988375_Retrieving_and_applying_knowledge_to_different_examples_promotes_transfer_of_learning">Different examples</a> help you use an idea in new places.</li>
  <li><strong>Every word has a concrete example, and harder words have two from different settings.</strong> Students who got <a href="https://www.researchgate.net/publication/271922117_The_Power_of_Examples_Illustrative_Examples_Enhance_Conceptual_Learning_of_Declarative_Concepts">examples with definitions</a> understood new terms better than students who reread the definitions. Ready examples also <a href="https://eric.ed.gov/?id=EJ1170236">worked better than ones they made up</a>.</li>
  <li><strong>“Remember it” explains the name or gives you a picture.</strong> In a study of <a href="https://e-flt.nus.edu.sg/wp-content/uploads/docroot/v12n12015/vasiljevic.pdf">foreign idioms</a>, the origin of a phrase helped people keep its meaning. Memory tricks alone <a href="https://stars.library.ucf.edu/facultybib1990/1773/">can fade quickly</a>, so you still have to recall the word.</li>
  <li><strong>You guess before you learn.</strong> A wrong guess followed by the answer <a href="https://www.sciencedirect.com/science/article/abs/pii/S1041608025000597">helps you remember it</a>.</li>
  <li><strong>New words come from different areas,</strong> because <a href="https://www.sciencedirect.com/science/article/pii/S0346251X26001727">words with similar meanings</a> are slower to learn together.</li>
  <li><strong>You write your own prompts and can get them checked.</strong> People often <a href="https://eric.ed.gov/?id=EJ1170236">misjudge their own examples</a>. So the text for the AI asks for strict feedback first and a better version last.</li>
  <li><strong>Two tracks.</strong> Beginners need examples first, experienced people <a href="https://www.doi.org/10.1007/S10648-007-9054-3">need less help</a>.</li></ul>`);
}
let installer = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const missing = () => show(`<h1 tabindex="-1">This page does not exist</h1><p><a href="#/">Back to today</a></p>`);

const decode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
/** Leaving a practice, also by the Back button, keeps it with the text written so far. Only until the day ends. */
function pause() {
  if (!session) return;
  if (session.drill) { session = null; return; } // Extra practice must not hide the daily one.
  paused = halfway(); session = null;
}
const halfway = () => ({ ...session, text: document.querySelector("#w")?.value ?? session.text ?? "", day: startOfDay(Date.now()) });
const resumable = () => (paused?.queue.some((id) => byId.has(id) && !isOff(id)) && sameDay(paused.day, startOfDay(Date.now())) ? paused : null);
/** A phone unloads this page while the learner is in the AI app. So the open practice and the open prompt are stored whenever the page is left, for the same day and only in this browser. */
const OPEN_WORK = { practice: "name-it.practice", prompt: "name-it.prompt", feedback: "name-it.feedback" }, MAPS = ["boxes", "drafts", "fails", "dues"], kept = new Set();
function keep() {
  const s = session && !session.drill ? halfway() : resumable(), work = {
    practice: s && { ...s, t: { id: s.t.id }, again: [...s.again], ...Object.fromEntries(MAPS.map((k) => [k, [...s[k]]])) },
    prompt: draft || unsent || pasted ? { day: startOfDay(Date.now()), draft, unsent, reply, pasted, chosen } : null,
    feedback: toGrade.length ? { day: Math.max(...toGrade.map((x) => x[2])), toGrade, copied } : null };
  // Another tab may have stored its own work: only remove what belongs to this one.
  for (const [k, name] of Object.entries(OPEN_WORK)) try { if (work[k]) { localStorage.setItem(name, JSON.stringify(work[k])); kept.add(k); } else if (kept.delete(k)) localStorage.removeItem(name); } catch { /* it lasts until the tab closes */ }
}
const DAYS = { feedback: 3 }; // An evening learner reads the verdict of the AI the next day.
const stored = (k) => { try { const x = JSON.parse(localStorage.getItem(OPEN_WORK[k])); if (x) kept.add(k); return x && x.day >= addDays(startOfDay(Date.now()), -(DAYS[k] ?? 0)) ? x : null; } catch { return null; } };
function reopenPractice() {
  const p = stored("practice"); paused = null;
  try { if (byId.has(p?.t?.id) && p.queue.length && p.steps.length && p.cue) paused = { ...p, waited: false, again: new Set(p.again), ...Object.fromEntries(MAPS.map((k) => [k, new Map(p[k].map(([id, v]) => [id, v ?? undefined]))])) }; } catch { /* stored by another version: start again */ }
}
function reopenFeedback() {
  const f = stored("feedback"); toGrade = []; copied = false;
  if (Array.isArray(f?.toGrade) && f.toGrade.every((x) => Array.isArray(x) && typeof x[1] === "string")) { copied = f.copied; toGrade = f.toGrade.map(([id, text, day]) => [id, text, day ?? f.day]).filter((x) => x[2] >= addDays(startOfDay(Date.now()), -DAYS.feedback)); }
}
function reopen() {
  reopenPractice(); reopenFeedback(); const w = stored("prompt");
  if (typeof w?.draft === "string" && Array.isArray(w.chosen?.ids)) ({ draft, unsent, reply, pasted, chosen } = w);
}
// Another tab went on with the practice or finished it: do not offer the old state here.
addEventListener("storage", (e) => { const verdict = e.key === OPEN_WORK.feedback; if (!verdict && e.key !== OPEN_WORK.practice) return; if (session) { if (verdict) reopenFeedback(); return; } const had = !!paused; if (!e.newValue) kept.delete(verdict ? "feedback" : "practice"); if (verdict) reopenFeedback(); else reopenPractice(); if ((verdict || had || paused) && ["", "#/"].includes(location.hash) && app.querySelector(".today:not(.finished)")) home(); });
addEventListener("pagehide", keep);
document.addEventListener("visibilitychange", () => { if (document.hidden) keep(); });
function route() {
  pause(); duel = null; sprint = null; desk = null;
  const [, page = "", ...rest] = location.hash.split("/"), arg = decode(rest.join("/"));
  document.querySelectorAll("nav a").forEach((a) => (a.getAttribute("href") === `#/${["word", "find", "own"].includes(page) ? "words" : page}` ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  ({ "": home, find: () => dictionary(`all/0/${arg}`), words: () => dictionary(arg), word: () => wordView(arg), build: () => build(arg), improve, pairs, speed, fix, settings, own: () => ownWord(arg), sync: () => connectView(arg) }[page] ?? missing)();
}

document.addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return;
  // The second half of a double click would press what has just appeared in the same place: skip an answer, or give one.
  if (e.detail > 1 && b.matches(".opt, [data-act$=next], [data-speed]")) return;
  if (b.dataset.copy) { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; } catch { b.textContent = "Copy failed. Select the text instead."; } setTimeout(() => { b.textContent = "Copy prompt"; }, 1800); }
  else if (b.dataset.choose) { const ok = b.dataset.choose === session.t.id; answer(ok, ok ? "" : byId.get(b.dataset.choose).term); }
  else if (b.dataset.filter || b.dataset.level) {
    if (b.dataset.filter) dict.filter = b.dataset.filter; else dict.level = Number(b.dataset.level);
    if ("clear" in b.dataset) { dict.level = 0; dict.demo = false; }
    const sel = b.dataset.filter ? `[data-filter="${dict.filter}"]` : `[data-level="${dict.level}"]`; drawDictionary(); document.querySelector(`#filters ${sel}`)?.focus({ preventScroll: true });
  }
  else if (b.dataset.sort) { dict.az = b.dataset.sort === "az"; drawDictionary(); document.querySelector(`[data-sort=${b.dataset.sort}]`).focus({ preventScroll: true }); }
  else if ("demos" in b.dataset) { dict.demo = !dict.demo; drawDictionary(); document.querySelector("#filters [data-demos]").focus({ preventScroll: true }); }
  else if (b.dataset.letter) { const h = document.getElementById(`letter-${b.dataset.letter}`); h.scrollIntoView(); h.focus({ preventScroll: true }); }
  else if (b.dataset.track) { guideTrack = b.dataset.track; route(); document.querySelector(`[data-track="${guideTrack}"]`)?.focus(); }
  else if (b.dataset.duel) { const d = duel, q = d.queue[0]; d.picked = Number(b.dataset.duel); const pair = q.p ?? pairsOf(q.words[q.i]).find((p) => [p.a, p.b].includes(q.words[d.picked]) && d.picked !== q.i); if (d.picked === q.i && !q.missed) { d.right++; if (q.p) unmix(q.p); } if (d.picked !== q.i) { q.missed = q.again = true; d.missed = [...new Set([...d.missed, q.words[q.i].id, q.words[d.picked].id])]; if (pair) mix(pair); } save(); drawPair(); }
  else if (b.dataset.act === "pair-next") { const q = duel.queue.shift(); if (q.again) { const order = shuffled([...q.words.keys()]); duel.queue.push({ ...q, again: false, i: order.indexOf(q.i), words: order.map((n) => q.words[n]), cases: order.map((n) => q.cases[n]), notes: order.map((n) => q.notes[n]) }); } duel.picked = null; drawPair(); }
  else if (b.dataset.act === "pairs") pairs();
  else if ("speed" in b.dataset) speedAnswer(b.dataset.speed);
  else if (b.dataset.act === "speed-next") { sprint.last = null; drawSpeed(); }
  else if (b.dataset.act === "speed-end") speedDone();
  else if (b.dataset.act === "speed") speed();
  else if (b.dataset.word) { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); document.querySelector("[data-act=fix-check]").disabled = !document.querySelector("[data-word][aria-pressed=true]"); }
  else if (b.dataset.act === "meanings") { document.querySelectorAll("[data-word] small").forEach((x) => { x.hidden = false; }); document.querySelector("[data-word]").focus(); b.remove(); }
  else if (b.dataset.act === "fix-check") fixCheck();
  else if (b.dataset.act === "fix-next") { desk.queue.shift(); desk.done++; drawFix(); }
  else if (b.dataset.act === "pairs-learn") { document.querySelector("#done").textContent = learn(duel.missed); }
  else if (b.dataset.act === "fix-learn") { document.querySelector("#done").textContent = learn(desk.missed); }
  else if (b.dataset.act === "fix") fix();
  else if (b.dataset.guessed) { const id = b.dataset.guessed; delete state.cards[id]; state.picked.push(id); sprint.knew = sprint.knew.filter((x) => x !== id); sprint.learn.push(id); save(); speedDone(); }
  else if (b.dataset.act === "start") startSession();
  else if (b.dataset.act === "more") startSession(true);
  else if (b.dataset.act === "quick") startSession(false, null, true);
  else if (b.dataset.act === "hard") startSession(false, weak().slice(0, 10));
  else if (b.dataset.act === "ask-ai") await copyFor(aiRequest(), "Copied. Paste it into Claude or another AI.");
  else if (b.dataset.act === "grade") {
    const list = session ? [[session.t.id, session.draft]] : toGrade; await copyFor(gradeRequest(list), "Copied. Paste it into Claude or another AI.");
    if (!document.querySelector("#judged")) document.querySelector("#done").insertAdjacentHTML("afterend", verdicts(list)); if (list === toGrade) copied = true;
  }
  else if (b.dataset.act === "guide") document.querySelector("#done").textContent = learn([...new Set(PLAYBOOKS.find((x) => x.id === b.dataset.id).steps.flatMap((step) => step[4]))]);
  else if (b.dataset.act === "learn") { const got = b.closest("#found"), ids = got ? [...got.querySelectorAll("[name=got]:checked")].map((x) => x.value) : ticked(); (b.parentElement.querySelector("[role=status]") ?? document.querySelector("#done")).textContent = ids.length ? learn(ids) : "Tick at least one word first."; }
  else if (b.dataset.act === "hint") { // First the picture, so that the learner still has to find the word. The letters come on the second tap.
    const pic = session.hinted ? "" : picture(session.t, state.notes[session.t.id]);
    document.querySelector("#hint").insertAdjacentHTML("beforeend", pic ? `<span>Think of this: ${gaps(pic)}</span>` : `<span class="letters-hint">Starts like this: ${esc(hint(session.t))}</span>`);
    session.hinted = true; if (pic) b.textContent = "Show the first letters"; else b.hidden = true;
    document.querySelector("#a").focus(); }
  else if (b.dataset.act === "accept") { const pair = mixUp(); if (pair) { unmix(pair); save(); } const text = document.querySelector("#w")?.value; session.ok = session.accepted = true; record(true, true); step(); if (text) document.querySelector("#w").value = text; }
  else if (b.dataset.say) { const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = "en-US"; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  else if (b.dataset.pick) { const id = b.dataset.pick, on = state.picked.includes(id); state.picked = on ? state.picked.filter((x) => x !== id) : [...state.picked, id]; state.dropped = [...state.dropped.filter((x) => x !== id), ...(on ? [id] : [])]; save(); b.textContent = on ? "Add to next practice" : "Remove from next practice"; }
  else if (b.dataset.addOwn) { const id = addOwn({ ...JSON.parse(b.dataset.addOwn), area: chosen.field ?? "" }); const next = b.parentElement; b.outerHTML = id ? `<a href="#/own/${id}">Added. Edit</a>` : "<span>Write this word in Latin letters under <a href=\"#/own\">My words</a>.</span>"; next.querySelector(`a[href^="#/own"]`)?.focus(); }
  else if (b.dataset.forget && confirm("Remove your word and its progress?")) {
    const id = b.dataset.forget; delete ownDrafts[id]; state.own[id] = { gone: true, at: Date.now() }; state = clean(state); withOwn(); save(); location.hash = "#/words";
  }
  else if (b.dataset.off) {
    const id = b.dataset.off, on = isOff(id); state.off[id] = on ? -Date.now() : Date.now(); if (!on) state.picked = state.picked.filter((x) => x !== id); save();
    if (session) { session.ok = session.typed = true; advance(); } else wordView(id);
  }
  else if (b.dataset.judge) {
    const id = b.dataset.judge, good = b.dataset.said === "yes"; if (session) session.drafts.delete(id); else { toGrade = toGrade.filter(([x]) => x !== id); if (!toGrade.length) document.querySelector("[data-act=grade]")?.parentElement.remove(); } if (!good && state.cards[id]) { state.cards[id] = rewrite(state.cards[id], Date.now()); save(); }
    b.closest("li").innerHTML = `<strong>${esc(byId.get(id).term)}</strong> ${good ? "Good. It keeps its place." : !state.cards[id] ? "Look at it again." : `It comes back on ${new Date(state.cards[id].due).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}${state.cards[id].box === 2 ? ", and you write with it again" : ""}.`}`;
  }
  else if (b.dataset.act === "install") { const i = installer; installer = null; await i.prompt(); await i.userChoice; if (location.hash === "#/settings") settings(); }
  else if (b.dataset.act === "again" && session?.draft) { const text = session.draft; session.i = session.steps.indexOf("write"); step(); const w = document.querySelector("#w"); if (w) { w.value = text; w.focus(); } }
  else if (b.dataset.act === "next") advance();
  else if (b.dataset.act === "resume") { if (resumable()?.draft && !situations) { await Promise.race([loadSituations(), new Promise((done) => setTimeout(done, 3000))]); if (session || !b.isConnected) return; } session = resumable(); paused = null; if (!session) return home(); const { id } = session.t; if (!byId.has(id) || isOff(id) || (!session.retry && !session.drill && session.ok === null && session.dues.get(id) !== state.cards[id]?.due)) return begin(); session.t = byId.get(session.t.id); step(); }
  else if (b.dataset.act === "quit") { pause(); home(); }
  else if (b.dataset.act === "sync") { document.querySelector("#synced").textContent = "Syncing…"; sync(); }
  else if (b.dataset.act === "unlink") { unlink(); settings(); }
  else if (b.dataset.act === "copy-link") { const box = document.querySelector("#synced"), url = `${location.origin}${location.pathname}#/sync/${link.host}/${link.key}`; try { await navigator.clipboard.writeText(url); box.textContent = "Copied. Send it only to yourself."; } catch { box.innerHTML = `Copying is blocked. Select the link: <textarea readonly rows="3" aria-label="Sync link">${esc(url)}</textarea>`; } }
  else if (b.dataset.act === "export") { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" })); a.download = "name-it-progress.json"; a.click(); URL.revokeObjectURL(a.href); }
  else if (b.dataset.act === "reset" && confirm(`Delete all progress in this browser? This cannot be undone.${link ? " Sync is turned off here. The synced copy stays." : ""}`)) { unlink(); for (const id in ownDrafts) delete ownDrafts[id]; state = blank(); withOwn(); paused = null; toGrade = []; try { for (const name of Object.values(OPEN_WORK)) localStorage.removeItem(name); } catch { /* nothing was stored */ } draft = reply = ""; unsent = pasted = null; chosen = { field: null, ids: [] }; save(); location.hash = "#/"; route(); }
});
document.addEventListener("submit", (e) => {
  e.preventDefault(); const f = e.target;
  if (f.id === "setup") { if (setUp(f)) { if (location.hash && location.hash !== "#/") location.hash = "#/"; else route(); } return; }
  if (f.id === "find") { const v = f.querySelector("input").value.trim(); location.hash = `#/find/${encodeURIComponent(v)}`; return; }
  if (f.id === "remind") {
    const pad = (n) => String(n).padStart(2, "0"), stamp = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`, d = new Date(), [h, m] = f.at.value.split(":"); d.setHours(h, m, 0, 0); if (d < Date.now()) d.setDate(d.getDate() + 1);
    const end = new Date(+d + state.minutes * 60000), page = location.origin + location.pathname, title = "Name It: practise words";
    if (e.submitter?.name !== "file") { open(`https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${stamp(d)}/${stamp(end)}`, recur: "RRULE:FREQ=DAILY", details: page })}`, "_blank", "noopener"); return; }
    const a = document.createElement("a"), now = new Date().toISOString().replace(/[-:]|\.\d+/g, ""); a.download = "name-it-reminder.ics";
    a.href = URL.createObjectURL(new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Name It//EN", "BEGIN:VEVENT", `UID:name-it-${+d}`, `DTSTAMP:${now}`, `DTSTART:${stamp(d)}`, `DTEND:${stamp(end)}`, "RRULE:FREQ=DAILY", `SUMMARY:${title}`, `DESCRIPTION:${page}`, "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${title}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR", ""].join("\r\n")], { type: "text/calendar" })); a.click(); URL.revokeObjectURL(a.href); return;
  }
  if (f.id === "note") { const v = f.querySelector("textarea").value.trim(), id = f.dataset.id; state.notes[id] = v; save(); document.querySelector(".remember").outerHTML = remember(byId.get(id), !session || session.cue.text === byId.get(id).eg2 || known(id)); f.querySelector("#noted").textContent = v ? "Saved." : "Removed."; return; }
  if (f.id === "improve") { const v = f.querySelector("textarea").value.trim(); f.querySelector("textarea").required = !v; unsent = null; if (v !== draft && !edited(draft, v)) { chosen = { field: null, ids: [] }; reply = ""; pasted = null; } if (!v && draft) { draft = ""; route(); document.querySelector("#p").focus(); return; } const again = v === draft; draft = v; if (draft) { if (!again) { state.used = countUsed(state, review(draft, TERMS, []).used, Date.now()); save(); } drawReview(); const box = document.querySelector("#review"); box.focus(); if (box.getBoundingClientRect().top < 0) box.scrollIntoView(); } }
  if (f.id === "reply") {
    reply = f.querySelector("textarea").value; pasted = null; return drawReply(true);
  }
  if (f.id === "own") {
    const d = Object.fromEntries([...new FormData(f)].map(([k, x]) => [k, k === "precise" ? x.trim() : x.replace(/\s+/g, " ").trim()])), plainName = (x) => x.toLowerCase().replace(/[\s-]+/g, ""), same = TERMS.find((t) => t.id !== f.dataset.id && [t.term, ...t.aka].some((x) => plainName(x) === plainName(d.term)))?.id, error = f.querySelector(".error");
    if (same) { error.hidden = false; error.innerHTML = `This word is already here: ${wordLink(byId.get(same))}.`; f.querySelector("#ot").focus(); error.scrollIntoView({ block: "center" }); return; }
    const id = d.term && d.def && addOwn(d, f.dataset.id); if (id) delete ownDrafts[f.dataset.id]; if (id) location.hash = `#/word/${id}`; else { error.hidden = false; error.textContent = "Write the word in Latin letters, and what it means."; } return;
  }
  if (f.id === "recall") { const q = desk.queue[0]; q.wrote = f.querySelector("textarea").value.trim(); q.named = review(q.wrote, TERMS, []).used.filter((id) => q.order.some(([x]) => x === id)); return drawFix(); }
  if (f.id === "type") { const v = f.querySelector("input").value.trim(); if (e.submitter?.name === "dunno" || /^(?:no idea|(?:i )?don['’]?t know|dunno|idk|\?+)$/i.test(v)) return answer(false, ""); if (v) answer(matches(v, session.t) && (spelled(v, session.t) || !TERMS.some((x) => x !== session.t && spelled(v, x))), v, true); }
  if (f.id === "write") { const v = f.querySelector("textarea").value.trim(); if (e.submitter?.name !== "skip" && !v) return; session.draft = e.submitter?.name === "skip" ? "" : v; if (session.draft) { if (!session.drafts.has(session.t.id)) session.before = state.mine[session.t.id]; session.drafts.set(session.t.id, v); state.mine[session.t.id] = v; } const card = state.cards[session.t.id]; if (card && !session.wrote) { card.w = (card.w ?? 0) + 1; session.wrote = true; } save(); session.i++; step(); }
});
document.addEventListener("input", (e) => { const mine = e.target.closest("#own"); if (mine) ownDrafts[mine.dataset.id] = Object.fromEntries(new FormData(mine)); if (e.target.id === "p") unsent = e.target.value; if (e.target.id === "r") pasted = e.target.value; if (e.target.id === "q") { dict.q = e.target.value; history.replaceState({ ...history.state, open: undefined }, ""); drawDictionary(); } });
// A tap on the field that is already guessed confirms it. The browser reports no change then.
document.addEventListener("click", (e) => { const row = e.target.closest?.(".vague-item > summary")?.parentElement; if (row) (chosen.rows ??= {})[row.dataset.row] = !row.open; });
document.addEventListener("click", (e) => { if (e.target.name === "field" && !chosen.field && e.target.checked) toField(e.target); });
document.addEventListener("change", async (e) => {
  if (e.target.name === "field") { e.target.form.other.value = ""; inSight(); return toField(e.target); }
  if (e.target.name === "other" && !e.target.value) { const top = e.target.getBoundingClientRect().top; chosen.field = null; drawReview(); const list = document.querySelector("#review [name=other]"); scrollBy({ top: list.getBoundingClientRect().top - top, behavior: "instant" }); return list.focus({ preventScroll: true }); }
  if (e.target.name === "other") { e.target.form.querySelectorAll("[name=field]").forEach((x) => { x.checked = false; }); return toField(e.target); }
  if (e.target.name === "got") { got = [...document.querySelectorAll("[name=got]:checked")].map((x) => x.value); return; }
  if (e.target.name === "use") { document.querySelectorAll(`[name=use][value="${e.target.value}"]`).forEach((x) => { x.checked = e.target.checked; }); chosen.ids = ticked(); countTicked(); return; }
  if (e.target.form?.id === "setup" && document.querySelector("#msg")) return setUp(e.target.form);
  if (e.target.id !== "import" || !e.target.files[0]) return;
  let s; try { s = JSON.parse(await e.target.files[0].text()); } catch { /* reported below */ }
  const ok = valid(s);
  if (ok && (Object.keys(state.cards).length || Object.keys(state.own).length) && !confirm("Replace the progress in this browser with the file? This cannot be undone.")) { e.target.value = ""; return; }
  if (ok) { state = clean(s); for (const id in ownDrafts) if (id) delete ownDrafts[id]; paused = null; withOwn(); save(); settings(); }
  document.querySelector("#msg").textContent = ok ? unsaved ? "Progress loaded, but this browser does not save it. It is lost when you close the tab." : "Progress loaded." : "This file is not a progress file from this app.";
  document.querySelector("#import").focus({ preventScroll: true }); document.querySelector("#msg").scrollIntoView({ block: "center" });
});
// Entries fill in when opened, so 900 closed rows stay light.
/** The opened row of the dictionary. After Back it is drawn at once, otherwise the place on the page is wrong. */
const entry = (t) => `<p>${esc(t.plain)}</p>${t.diagram ? diagram(t.term, `Diagram: ${t.def}`) : photo(t)}${remember(t)}${correction(t)}${t.trap ? `<p><strong>Watch out:</strong> ${esc(t.trap)}</p>` : ""}${names(t)}<p class="row"><a class="link" href="#/word/${t.id}">${t.demo ? "Try the live demo" : "Open its page"}</a> ${pick(t)}</p>`;
document.addEventListener("toggle", (e) => {
  if (e.target.parentElement?.id === "fit") chosen.open = e.target.open;
  // After Back the folded results are open again, as they were left.
  if (e.target.matches?.(".others")) history.replaceState({ ...history.state, more: e.target.open ? dict.q.trim() : undefined }, "");
  const d = e.target, t = d.dataset?.id && byId.get(d.dataset.id), box = d.querySelector?.(".entry");
  if (t && d.open && !box.innerHTML) box.innerHTML = entry(t);
  if (t && d.closest("#results")) history.replaceState({ ...history.state, open: [...document.querySelectorAll("#results details[data-id][open]")].map((x) => x.dataset.id) }, "");
}, true);
// Back and Forward return to the same place on the page. Every address in the history gets a number, a known number means that the learner was here before.
const places = new Map(); let place = 0, steps = Date.now();
const number = () => { const been = history.state?.place; place = been ?? ++steps; if (!been) history.replaceState({ place }, ""); return been; };
number(); addEventListener("scroll", () => { if (!app.querySelector(".progress, .finished, .answer")) places.set(place, scrollY); }, { passive: true });
history.scrollRestoration = "manual";
// Rows of the dictionary that were not drawn yet have an estimated height, so there the topmost row in sight and its position count, not the pixels.
const rowsAt = new Map();
addEventListener("hashchange", () => {
  const top = scrollY && [...document.querySelectorAll("#results details[data-id]")].map((d) => [d.dataset.id, d.getBoundingClientRect()]).find(([, box]) => box.bottom > 0);
  if (top) rowsAt.set(place, [top[0], top[1].top]); else rowsAt.delete(place);
  const been = number(), y = places.get(been) ?? 0, [id, at] = rowsAt.get(been) ?? []; route(); if (!y) return;
  const row = id && document.querySelector(`#results details[data-id="${CSS.escape(id)}"]`); if (!row) return scrollTo(0, y);
  const settle = (times) => { if (!row.isConnected) return; scrollBy({ top: row.getBoundingClientRect().top - at, behavior: "instant" }); if (times) requestAnimationFrame(() => settle(times - 1)); }; settle(3);
});
// Another tab saved progress: take it over, or the next save here would erase it.
addEventListener("storage", (e) => { if (e.key === KEY && e.newValue) { state = load(); withOwn(); if (location.hash === "#/settings" && app.querySelector("#remind")) { const at = app.querySelector("#at").value, y = scrollY; settings(); app.querySelector("#at").value = at; scrollTo(0, y); } } });
// Enter moves on from an answer. A held key does not, so the Enter that sent the answer cannot skip it.
addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.repeat && !e.target.closest("a, button, input, textarea, summary")) app.querySelector("[data-act=next], [data-act=pair-next], [data-act=speed-next], [data-act=fix-next]")?.click(); });
// With a live demo the heading has the focus. The first typed letter moves to the answer field, and the browser puts it there.
addEventListener("keydown", (e) => { if (e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest("input, textarea, select")) app.querySelector("#a")?.focus(); });
// Ctrl+Enter sends a long text, as in most chats.
addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.repeat && e.target.matches("textarea")) e.target.form?.requestSubmit(); });
// Number keys pick an answer.
addEventListener("keydown", (e) => { if (/^[1-9]$/.test(e.key) && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest("input, textarea")) app.querySelectorAll(".opt")[e.key - 1]?.click(); });
// Practice does not change the address, so a link to the current address would do nothing.
document.addEventListener("click", (e) => { const a = e.target.closest("a[href^='#/']"); if (a && a.getAttribute("href") === location.hash && !e.ctrlKey && !e.metaKey && !e.shiftKey) route(); });
document.addEventListener("visibilitychange", () => { if (document.hidden ? waiting : true) sync(); });
// Today left open overnight shows the new day.
let today = startOfDay(Date.now());
document.addEventListener("visibilitychange", () => { const now = startOfDay(Date.now()); if (document.hidden || now === today) return; today = now; if (app.querySelector("#find") && !session && !app.querySelector("#f").value) home(); });
reopen(); route(); sync();

addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installer = e; if (location.hash === "#/settings") settings(); });
if (standalone()) navigator.storage?.persist?.();
// Offline copy. Off on the developer's own computer, where it would hide fresh edits (add ?sw to test it).
if ("serviceWorker" in navigator && (!["localhost", "127.0.0.1"].includes(location.hostname) || location.search === "?sw")) {
  const update = !!navigator.serviceWorker.controller;
  // A new version is ready: show it now, unless the learner is in the middle of something. A practice or prompt left open is stored and survives it.
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (update && !session && !duel && !sprint && !desk && !app.querySelector(".finished") && ![...app.querySelectorAll("textarea, input:not([type=checkbox], [type=radio], [type=file])")].some((x) => x.value !== x.defaultValue) && !["#/improve", "#/settings"].includes(location.hash)) location.reload(); });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => { /* the app works without it */ });
}

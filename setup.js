import { AREAS, MINUTES, slug } from "./data/areas.js";

/** The first screen, and the upper part of Settings. */
export function setupPage(state) {
  const groups = [...new Set(AREAS.map((a) => a.group))];
  return `<h1 tabindex="-1" class="hero"><s>Make it feel better.</s><span>Add 80 ms of hitstop.</span></h1>
  <p class="lead">AI builds what you can name. Learn the words that people in the field use, and practise putting them into prompts.</p>
  <form id="setup"><fieldset><legend>How much have you built before?</legend>
  <label class="pick"><input type="radio" name="track" value="beginner" ${state.track !== "engineer" ? "checked" : ""}><span><strong>I am new to this</strong>You guess from four words, see an example, then type the word from memory.</span></label>
  <label class="pick"><input type="radio" name="track" value="engineer" ${state.track === "engineer" ? "checked" : ""}><span><strong>I build software already</strong>You answer from memory and write the prompt first. Words you know get skipped quickly.</span></label></fieldset>
  <fieldset><legend>How much time do you have a day?</legend>${MINUTES.map((m) => `<label class="chip"><input type="radio" name="minutes" value="${m}" ${state.minutes === m ? "checked" : ""}><span>${m} minutes</span></label>`).join("")}<p class="note">Repeats come first, except for words you choose yourself. New words fill the rest, so you never collect more than you can repeat.</p></fieldset>
  <fieldset><legend>What do you want to build?</legend>${groups.map((g) => `<div class="group" data-tone="${slug(g)}"><h3>${g}</h3>${AREAS.filter((a) => a.group === g).map((a) => `<label class="chip"><input type="checkbox" name="area" value="${a.id}" ${(state.areas.length ? state.areas : ["prompting"]).includes(a.id) ? "checked" : ""}><span>${a.name}</span></label>`).join("")}</div>`).join("")}</fieldset>
  <p class="error" role="alert" hidden>Choose at least one area.</p><button class="btn">Save and continue</button></form>`;
}

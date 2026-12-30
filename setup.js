import { AREAS, MINUTES, slug } from "./data/areas.js";

const TRY = [["Lazy loading"], ["Scroll jacking"], ["Layout shift", 1], ["Overflow"]];
const tryIt = `<section class="today" id="try"><p class="where">Try one</p><h2>You want to tap a link. A picture loads above it, everything jumps down, and you tap an ad. What is this jump called?</h2><div class="opts">${TRY.map(([w, ok]) => `<button class="opt" type="button" data-try="${ok ? "yes" : "no"}">${w}</button>`).join("")}</div></section>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-try]"); if (!b) return;
  const ok = b.dataset.try === "yes";
  document.querySelector("#try").innerHTML = `<p class="where" role="status">${ok ? "Correct." : `Not “${b.textContent}”. A wrong guess also helps you remember.`}</p><h2 tabindex="-1">Layout shift</h2><p>Now the AI knows what to repair:</p><p class="lead"><s>The page is jumpy, fix it.</s><br><strong>Reserve space for every image and ad, so that layout shift stays under 0.1.</strong></p><p><button class="btn" type="button" data-go>Choose what I learn</button></p>`;
  document.querySelector("#try h2").focus({ preventScroll: true });
});
document.addEventListener("click", (e) => { if (e.target.closest("[data-go]")) { const l = document.querySelector("#setup legend"); l.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); document.querySelector("#setup input:checked").focus({ preventScroll: true }); } });

const chosenText = (ids) => (ids.length ? `You learn: ${AREAS.filter((a) => ids.includes(a.id)).map((a) => a.name).join(", ")}.` : "");
document.addEventListener("change", (e) => { if (e.target.name === "area" && e.target.form?.id === "setup") document.querySelector("#chosen").textContent = chosenText([...e.target.form.querySelectorAll("[name=area]:checked")].map((x) => x.value)); });
/** The first screen, and the upper part of Settings (`first` is false there). */
export function setupPage(state, first = true) {
  const groups = [...new Set(AREAS.map((a) => a.group))];
  return `<h1 tabindex="-1" class="hero"><s>Make it look better.</s><span>Golden hour, low angle, shallow depth of field.</span></h1>
  <p class="lead">AI builds what you can name. Learn the words that people in the field use, and practise putting them into prompts.</p>${first ? tryIt : ""}
  <form id="setup"><fieldset><legend>Do you build software?</legend>
  <label class="pick"><input type="radio" name="track" value="beginner" ${state.track !== "engineer" ? "checked" : ""}><span><strong>I am new to this</strong>You guess from four words, see an example, then type the word from memory.</span></label>
  <label class="pick"><input type="radio" name="track" value="engineer" ${state.track === "engineer" ? "checked" : ""}><span><strong>I build software already</strong>You answer from memory and write the prompt first. Words you know get skipped quickly.</span></label></fieldset>
  <fieldset><legend>How much time do you have a day?</legend>${MINUTES.map((m) => `<label class="chip"><input type="radio" name="minutes" value="${m}" ${state.minutes === m ? "checked" : ""}><span>${m} minutes</span></label>`).join("")}<p class="note">Words you choose yourself come first, then repeats. New words fill the rest, so you never collect more than you can repeat.</p></fieldset>
  <fieldset><legend>What do you use AI for?</legend><p class="note">Open a field and choose. You can change it later in Settings.</p>${groups.map((g) => { const inside = AREAS.filter((a) => a.group === g), on = state.areas.length ? state.areas : ["prompting"]; return `<details class="group" data-tone="${slug(g)}" ${inside.some((a) => on.includes(a.id)) ? "open" : ""}><summary><strong>${g}</strong><small>${inside.map((a) => a.name).join(", ")}</small></summary>${inside.map((a) => `<label class="chip"><input type="checkbox" name="area" value="${a.id}" ${on.includes(a.id) ? "checked" : ""}><span>${a.name}</span></label>`).join("")}</details>`; }).join("")}</fieldset>
  <p class="note" id="chosen">${chosenText(state.areas.length ? state.areas : ["prompting"])}</p><p class="error" role="alert" hidden>Choose at least one area.</p><p class="next"><button class="btn">Save and continue</button></p></form>`;
}

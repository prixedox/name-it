// Draws the first screen for a new visitor at once and loads the dictionary behind it.
import { setupPage } from "./setup.js";

const main = document.querySelector("#app");
let used = false, sent = false, ready = false, label = null;
try { used = !!localStorage.getItem("name-it.v1"); } catch { /* private mode: treated as a new visitor */ }
if (!used && ["", "#/"].includes(location.hash)) main.innerHTML = setupPage({ track: null, minutes: 10, areas: [] });

// Somebody can finish the form before the words arrive. Then it is sent as soon as the app can take it.
document.addEventListener("submit", (e) => {
  if (ready) return;
  e.preventDefault(); sent = true;
  const b = e.target.querySelector(".btn"); label ??= b.textContent; b.textContent = "Loading the words…";
});
import("./app.js").then(() => { ready = true; const f = sent && main.querySelector("#setup"); if (f) { f.querySelector(".btn").textContent = label; f.requestSubmit(); } }, () => {
  main.innerHTML = `<h1>The words did not load</h1><p>Check the connection, then <a href="">try again</a>.</p>`;
});

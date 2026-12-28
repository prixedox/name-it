// Draws the first screen for a new visitor at once and loads the dictionary behind it.
import { setupPage } from "./setup.js";

const main = document.querySelector("#app");
let used = false, sent = false, ready = false;
try { used = !!localStorage.getItem("name-it.v1"); } catch { /* private mode: treated as a new visitor */ }
if (!used && ["", "#/"].includes(location.hash)) main.innerHTML = setupPage({ track: null, minutes: 10, areas: [] });

// Somebody can finish the form before the words arrive. Then it is sent as soon as the app can take it.
document.addEventListener("submit", (e) => {
  if (ready) return;
  e.preventDefault(); sent = true;
  e.target.querySelector(".btn").textContent = "Loading the words…";
});
import("./app.js").then(() => { ready = true; if (sent) main.querySelector("#setup")?.requestSubmit(); }, () => {
  main.innerHTML = `<h1>The words did not load</h1><p>Check the connection, then <a href="">try again</a>.</p>`;
});

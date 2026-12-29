import { AREAS, slug } from "./areas.js";
import { PHOTOS } from "./photos.js";
import usage from "./usage.js";
import extra from "./extra.js";
import rememberExtra from "./remember/extra.js";
import { prompting, agents, image } from "./ai.js";
import { feel, design, visuals } from "./games.js";
import { ui, look, frontend } from "./web.js";
import { backend, data, quality, security } from "./engineering.js";
import { writing, analysis, product } from "./work.js";
import moreAi from "./more-ai.js";
import moreGames from "./more-games.js";
import moreWeb from "./more-web.js";
import moreEngineering from "./more-engineering.js";
import moreWork from "./more-work.js";
import { MORE as DEMOS } from "../demos-more.js";
import second from "./second.js";
import first from "./first.js";
import also from "./also.js";
import tips from "./tips.js";
import rememberAi from "./remember/ai.js";
import rememberGames from "./remember/games.js";
import rememberWeb from "./remember/web.js";
import rememberEngineering from "./remember/engineering.js";
import rememberWork from "./remember/work.js";

export { AREAS, slug };
const MORE = { ...moreAi, ...moreGames, ...moreWeb, ...moreEngineering, ...moreWork };

const ROWS = { prompting, agents, image, feel, design, visuals, ui, look, frontend, backend, data, quality, security, writing, analysis, product };

const TIPS = new Map(tips.trim().split("\n").map((l) => { const [term, vague, trap] = l.split("|"); return [term, { vague, trap }]; }));
/** Memory aids by term: [everyday or well-known example, why it has this name or a picture to remember it by]. */
const REMEMBER = new Map([rememberAi, rememberGames, rememberWeb, rememberEngineering, rememberWork, rememberExtra].join("\n").split("\n").filter(Boolean).map((l) => { const [term, eg, why] = l.split("|"); return [term, { eg, why }]; }));

const DEMO = new Map(Object.entries(DEMOS).map(([id, d]) => [d.of, id]));
/** Demos that fit two words equally well, so they cannot be a question. */
const UNCLEAR = new Set(["context", "p95", "particles", "space", "proximity", "grid", "queue", "embedding"]);
/** Words whose diagram helps to remember but does not give one clear answer, so it cannot be a question. */
const UNSHOWN = new Set(["Level design", "Photorealism", "Heightmap", "Core Web Vitals", "Service layer", "App store optimization", "Font pairing", "Neutral palette", "Dark mode"]);
const ALSO = new Map(also.trim().split("\n").map((l) => { const [term, list] = l.split("|"); return [term, list.split(",")]; }));
const SECOND = new Map(second.trim().split("\n").map((l) => l.split("|")));
/** How often people in the field say a word: 5 every day, 1 rarely. An estimate, not a count. */
const USED = new Map(Object.entries(usage).flatMap(([n, list]) => list.split("|").map((term) => [term, Number(n)])));
const make = (area, term, level, plain, def, vague, precise, trap, extra = {}, demo = extra.demo ?? DEMO.get(term)) => ({
  id: `${area}/${term === "Accent color" ? "accent-colour" : slug(term)}`, area, term, level, plain, def, vague, precise, trap, use: USED.get(term) ?? 0, demo, quiz: !!demo && !UNCLEAR.has(demo), diagram: !demo && !PHOTOS.has(term), shows: !demo && !PHOTOS.has(term) && !UNSHOWN.has(term), photo: PHOTOS.get(term) ?? null, aka: extra.aka ?? [], also: ALSO.get(term) ?? [], rel: extra.rel ?? [], ...REMEMBER.get(term), eg2: SECOND.get(term),
  /** Place among the words to learn first in this area, or -1. */
  first: first[area].indexOf(term),
});
/** Dictionary row "Term|level|situation|definition|prompt|aliases|related". Related words are searchable but not accepted as answers. The vague prompt and the common mistake come from tips.js. */
const parse = (area, line) => {
  const [term, level, plain, def, precise, aka = "", rel = ""] = line.split("|");
  return make(area, term, Number(level), plain, def, TIPS.get(term)?.vague ?? "", precise, TIPS.get(term)?.trap ?? "", { aka: aka.split(",").filter(Boolean), rel: rel.split(",").filter(Boolean) });
};

export const TERMS = AREAS.flatMap((a) => [
  ...(ROWS[a.id] ?? []).map((r) => make(a.id, ...r)),
  ...`${MORE[a.id] ?? ""}\n${extra[a.id] ?? ""}`.trim().split("\n").filter(Boolean).map((l) => parse(a.id, l)),
]);

export const byId = new Map(TERMS.map((t) => [t.id, t]));

/** Words the learner added. They join the dictionary at run time; `own` maps "own/<slug>" to { term, def, plain, precise, area, at } or { gone: true, at }. */
export function setOwn(own) {
  for (let i = TERMS.length - 1; i >= 0 && TERMS[i].own; i--) byId.delete(TERMS.pop().id);
  for (const [id, o] of Object.entries(own)) if (!o.gone) {
    const t = { id, area: o.area, term: o.term, level: 1, plain: o.plain || o.def, def: o.def, vague: "", precise: o.precise ?? "", trap: "", use: 3, quiz: false, diagram: false, shows: false, photo: null, aka: [], also: [], rel: [], eg: "", why: "", first: -1, own: true };
    TERMS.push(t); byId.set(id, t);
  }
}

/** Adds the everyday phrasings to the words. The caller must rebuild the search afterwards. */
export async function addPhrases() {
  for (const line of (await import("./say.js")).default.trim().split("\n")) { const [id, say] = line.split("|"), t = byId.get(id); if (t) t.say = say; }
}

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

const MORE = { ...moreAi, ...moreGames, ...moreWeb, ...moreEngineering, ...moreWork };

export const AREAS = [
  { id: "prompting", group: "AI", name: "Prompting basics", rows: prompting },
  { id: "agents", group: "AI", name: "Claude and coding agents", rows: agents },
  { id: "image", group: "AI", name: "Image and video", rows: image },
  { id: "aiapps", group: "AI", name: "Building AI features", rows: [] },
  { id: "ml", group: "AI", name: "Machine learning", rows: [] },
  { id: "feel", group: "Games", name: "Game feel", rows: feel },
  { id: "design", group: "Games", name: "Game design", rows: design },
  { id: "visuals", group: "Games", name: "Camera, light and art", rows: visuals },
  { id: "sound", group: "Games", name: "Sound and music", rows: [] },
  { id: "threed", group: "Games", name: "3D and animation", rows: [] },
  { id: "story", group: "Games", name: "Story and dialogue", rows: [] },
  { id: "ui", group: "Web and apps", name: "Interface parts", rows: ui },
  { id: "look", group: "Web and apps", name: "Visual design and motion", rows: look },
  { id: "frontend", group: "Web and apps", name: "Frontend", rows: frontend },
  { id: "mobile", group: "Web and apps", name: "Mobile apps", rows: [] },
  { id: "backend", group: "Engineering", name: "Backend and APIs", rows: backend },
  { id: "data", group: "Engineering", name: "Databases", rows: data },
  { id: "quality", group: "Engineering", name: "Testing, speed and release", rows: quality },
  { id: "security", group: "Engineering", name: "Security", rows: security },
  { id: "cloud", group: "Engineering", name: "Cloud and hosting", rows: [] },
  { id: "writing", group: "Other jobs", name: "Writing and marketing", rows: writing },
  { id: "analysis", group: "Other jobs", name: "Data analysis", rows: analysis },
  { id: "product", group: "Other jobs", name: "Product and business", rows: product },
  { id: "office", group: "Other jobs", name: "Office and spreadsheets", rows: [] },
  { id: "sales", group: "Other jobs", name: "Sales and support", rows: [] },
  { id: "finance", group: "Other jobs", name: "Finance and accounting", rows: [] },
  { id: "people", group: "Other jobs", name: "HR and legal", rows: [] },
  { id: "teaching", group: "Other jobs", name: "Teaching and learning", rows: [] },
  { id: "research", group: "Other jobs", name: "Research and science", rows: [] },
  { id: "making", group: "Home and hobbies", name: "Electronics and 3D printing", rows: [] },
  { id: "interior", group: "Home and hobbies", name: "Home and interior", rows: [] },
  { id: "cooking", group: "Home and hobbies", name: "Cooking", rows: [] },
  { id: "fitness", group: "Home and hobbies", name: "Training and fitness", rows: [] },
];

const TIPS = new Map(tips.trim().split("\n").map((l) => { const [term, vague, trap] = l.split("|"); return [term, { vague, trap }]; }));
/** Memory aids by term: [everyday or well-known example, why it has this name or a picture to remember it by]. */
const REMEMBER = new Map([rememberAi, rememberGames, rememberWeb, rememberEngineering, rememberWork, rememberExtra].join("\n").split("\n").filter(Boolean).map((l) => { const [term, eg, why] = l.split("|"); return [term, { eg, why }]; }));

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const DEMO = new Map(Object.entries(DEMOS).map(([id, d]) => [d.of, id]));
/** Demos that fit two words equally well, so they cannot be a question. */
const UNCLEAR = new Set(["context", "p95", "particles", "space", "proximity", "grid", "queue", "embedding"]);
/** Words whose diagram helps to remember but does not give one clear answer, so it cannot be a question. */
const UNSHOWN = new Set(["Service layer", "App store optimization", "Font pairing", "Neutral palette", "Dark mode"]);
const ALSO = new Map(also.trim().split("\n").map((l) => { const [term, list] = l.split("|"); return [term, list.split(",")]; }));
const SECOND = new Map(second.trim().split("\n").map((l) => l.split("|")));
/** How often people in the field say a word: 5 every day, 1 rarely. An estimate, not a count. */
const USED = new Map(Object.entries(usage).flatMap(([n, list]) => list.split("|").map((term) => [term, Number(n)])));
const make = (area, term, level, plain, def, vague, precise, trap, extra = {}, demo = extra.demo ?? DEMO.get(term)) => ({
  id: `${area}/${slug(term)}`, area, term, level, plain, def, vague, precise, trap, use: USED.get(term) ?? 0, demo, quiz: !!demo && !UNCLEAR.has(demo), diagram: !demo && !PHOTOS.has(term), shows: !demo && !PHOTOS.has(term) && !UNSHOWN.has(term), photo: PHOTOS.get(term) ?? null, aka: extra.aka ?? [], also: ALSO.get(term) ?? [], rel: extra.rel ?? [], ...REMEMBER.get(term), eg2: SECOND.get(term),
  /** Place among the words to learn first in this area, or -1. */
  first: first[area].indexOf(term),
});
/** Dictionary row "Term|level|situation|definition|prompt|aliases|related". Related words are searchable but not accepted as answers. The vague prompt and the common mistake come from tips.js. */
const parse = (area, line) => {
  const [term, level, plain, def, precise, aka = "", rel = ""] = line.split("|");
  return make(area, term, Number(level), plain, def, TIPS.get(term)?.vague ?? "", precise, TIPS.get(term)?.trap ?? "", { aka: aka.split(",").filter(Boolean), rel: rel.split(",").filter(Boolean) });
};

export const TERMS = AREAS.flatMap((a) => [
  ...a.rows.map((r) => make(a.id, ...r)),
  ...`${MORE[a.id] ?? ""}\n${extra[a.id] ?? ""}`.trim().split("\n").filter(Boolean).map((l) => parse(a.id, l)),
]);

export const byId = new Map(TERMS.map((t) => [t.id, t]));

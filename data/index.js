import { prompting, agents, image } from "./ai.js";
import { feel, design, visuals } from "./games.js";
import { ui, look, frontend } from "./web.js";
import { backend, data, quality, security } from "./engineering.js";
import { writing, analysis, product } from "./work.js";

export const AREAS = [
  { id: "prompting", group: "AI", name: "Prompting basics", rows: prompting },
  { id: "agents", group: "AI", name: "Claude and coding agents", rows: agents },
  { id: "image", group: "AI", name: "Image and video", rows: image },
  { id: "feel", group: "Games", name: "Game feel", rows: feel },
  { id: "design", group: "Games", name: "Game design", rows: design },
  { id: "visuals", group: "Games", name: "Camera, light and art", rows: visuals },
  { id: "ui", group: "Web and apps", name: "Interface parts", rows: ui },
  { id: "look", group: "Web and apps", name: "Visual design and motion", rows: look },
  { id: "frontend", group: "Web and apps", name: "Frontend", rows: frontend },
  { id: "backend", group: "Engineering", name: "Backend and APIs", rows: backend },
  { id: "data", group: "Engineering", name: "Databases", rows: data },
  { id: "quality", group: "Engineering", name: "Testing, speed and release", rows: quality },
  { id: "security", group: "Engineering", name: "Security", rows: security },
  { id: "writing", group: "Other jobs", name: "Writing and marketing", rows: writing },
  { id: "analysis", group: "Other jobs", name: "Data analysis", rows: analysis },
  { id: "product", group: "Other jobs", name: "Product and business", rows: product },
];

export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const TERMS = AREAS.flatMap((a) =>
  a.rows.map(([term, level, plain, def, vague, precise, trap, extra = {}]) => ({
    id: `${a.id}/${slug(term)}`, area: a.id, term, level, plain, def, vague, precise, trap,
    demo: extra.demo, aka: extra.aka ?? [],
  })));

export const byId = new Map(TERMS.map((t) => [t.id, t]));

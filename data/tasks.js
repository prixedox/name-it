// Phrases that say which kind of work a prompt is about: [pattern, area]. Single nouns such as "button", "table" or "customer" were tried and mislead more often than they help, so only a task or a very telling word counts.
const t = (words, area) => [new RegExp(`(?<![a-z0-9])(?:${words})(?![a-z0-9])`, "gi"), area];
const make = "(?:write|draft|rewrite|create|make|generate|draw|need|want|plan)(?: (?!and |but )[\\w'-]+){0,4}? ";
export const TASKS = [
  t(`${make}(?:blog post|article|e-?mail|newsletter|post|slogan|headline|product description|press release|caption|advert|ad)`, "writing"),
  t(`${make}(?:image|picture|photo|video|portrait|illustration)|midjourney`, "image"),
  t(`${make}(?:story|novel|chapter|villain|dialogue)|my (?:novel|story)`, "story"),
  t(`${make}(?:song|melody|beat|soundtrack|lyrics)|soundtrack`, "sound"),
  t(`${make}(?:training|training plan|workout|workout plan)|workouts?`, "fitness"),
  t(`${make}(?:lesson|course|worksheet)|my (?:students|pupils|class)`, "teaching"),
  t("refactor|(?:make|keep) the code|unit tests?|codebase", "quality"),
  t("chat ?bot|from our (?:documents|docs)", "aiapps"),
  t("react|css|html|javascript", "frontend"),
  t("sql|database", "data"),
  t("excel|spreadsheets?", "office"),
  t("log in|sign in|signed in|passwords", "security"),
  t("arduino|raspberry|3d print(?:er|ed|ing)?", "making"),
  t("blender|3d models?", "threed"),
  t("claude|codex|sub-?agents?", "agents"),
  t("living room|bedroom|sofa|my (?:flat|apartment)", "interior"),
  t("landing page|web design", "look"),
];

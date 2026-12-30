// Phrases that say which kind of work a prompt is about: [pattern, area]. Single nouns such as "button", "table" or "customer" were tried and mislead more often than they help, so only a task or a very telling word counts.
const t = (words, area) => [new RegExp(`(?<![a-z0-9])(?:${words})(?![a-z0-9])`, "gi"), area];
const make = "(?:write|draft|rewrite|create|make|generate|draw|need|want|plan)(?: (?!and |but )[\\w'-]+){0,4}? ";
export const TASKS = [
  [...t("answers? (?:are|is) (?:sometimes |often )?(?:made up|wrong|invented)|(?:bot|assistant|ai|answers?|it)\\b[^.!?]{0,60}\\b(?:uses?|from|reads?) (?:only )?(?:our|my|the) (?:own )?(?:docs|documents|documentation|handbook)", "aiapps"), 2],
  [...t("rewrite (?:this|it|my)(?! (?:code|function|class|script|app|service))|sounds? (?:so |too |more |less |very |a bit |not |really )*(?:rude|polite|angry|formal|friendly|professional|natural|nice|good|human|stupid|arrogant|like)", "writing"), 3],
  t(`${make}(?:blog post|article|e-?mail|newsletter|post|slogan|headline|product description|press release|caption|advert|ad)`, "writing"),
  t(`${make}(?:image|picture|photo|video|portrait|illustration)|midjourney`, "image"),
  t(`${make}(?:story|novel|chapter|villain|dialogue)|my (?:novel|story)`, "story"),
  t(`${make}(?:song|melody|beat|soundtrack|lyrics)|soundtrack`, "sound"),
  t(`${make}(?:training|training plan|workout|workout plan)|workouts?`, "fitness"),
  t(`${make}(?:lesson|course|worksheet)|my (?:students|pupils|class)`, "teaching"),
  t("refactor|(?:make|keep) the code|unit tests?|codebase|(?:slow|down|crash(?:es)?) when (?:many|a lot of|too many) (?:users|people|visitors)|many users(?: \\w+){0,2} at (?:once|the same time)", "quality"),
  // A message to a person is about writing, whatever it asks for.
  [...t("(?:e-?mail|message|letter|note|reply|answer|text)(?: \\w+){0,3}? to (?:my|our|the|a|an|his|her) (?:\\w+ )?(?:boss|manager|colleagues?|co-?workers?|team|teacher|landlord|neighbou?rs?|friends?|parents|doctor|customers?|clients?|guests?)", "writing"), 2],
  [...t("(?:my|our|this|the|a|an|open|review|merge) prs?|pull requests?|merge conflicts?|(?:failing|flaky) tests?", "quality"), 3],
  [...t("(?:angry|unhappy|upset) (?:customer|client|guest)s?|money back|(?:package|parcel|order) (?:came|arrived)|refunds?|complain(?:s|ed|ts?)?", "sales"), 3],
  [...t("job (?:ad|post|offer|description)s?|(?:applicants?|candidates?)", "people"), 2],
  [...t("logos?|flyers?|(?:remove|change|blur|cut out|replace) (?:the|my) background|(?:from|in|on|of) (?:this|my|the) (?:photo|picture)", "image"), 3],
  t("chat ?bot|from our (?:documents|docs)", "aiapps"),
  t("react|css|html|javascript", "frontend"),
  t("sql|database", "data"),
  t("excel|spreadsheets?|powerpoint|(?:the|my|our|a) (?:presentation|slides)", "office"),
  t("soup|sauce|stew|curry|dough|my (?:cake|bread)|cook (?:a|the|some)", "cooking"),
  t("draw (?:a|an|me|the)", "image"),
  t("log in|sign in|signed in|passwords", "security"),
  t("arduino|raspberry|3d print(?:er|ed|ing)?", "making"),
  t("blender|3d models?", "threed"),
  t("claude|codex|sub-?agents?", "agents"),
  t("living room|bedroom|sofa|my (?:flat|apartment)", "interior"),
  t(`landing page|web design|${make}(?:web ?page|web ?site|home ?page)`, "look"),
];

// Things a vague word can describe, and where its advice comes from: the first key that the row in vague.js knows. The thing nearest to the vague word in the same sentence counts.
const o = (things, ...keys) => [new RegExp(`(?<![a-z0-9])(?:${things})(?![a-z0-9])`, "gi"), keys];
export const OBJECTS = [
  o("heating|heater|radiator|boiler|fridge|freezer|washing machine|dishwasher|toilet", "interior"),
  o("cameras?(?= (?:is |should |that |which )*(?:follow|lag|mov|shak|jump|too|feel|to the))", "camera", "feel"),
  o("(?:e-?)?mails?(?! (?:and|or|\\+|&) password| fields?| address)|reply|replies|letter", "email", "writing"),
  o("(?<=\\b(?:texts?|copy|e-?mails?|articles?|posts?|paragraphs?|letter|message|sentence|answer|speech)\\b[^.!?\\n]{0,60} )sounds", "writing"),
  o("buttons?|icons?", "button", "ui"),
  o("landing pages?|web ?pages?|web ?sites?|home ?pages?|pages?|layout|header|footer", "look"),
  o("menus?|forms?|pop-?ups?|sidebar|dropdown|settings screen|dashboard", "ui"),
  o("(?:prototypes?|mock-?ups?|wireframes?)(?= (?:of|for) (?:an? |the |my )?(?:\\w+ )?(?:pages?|apps?|screens?|(?:web)?sites?|forms?))", "look"),
  o("(?<!(?:meeting|chat|conference|class|show) ?)rooms?|living room|bedroom|kitchen|bathroom|hallway|(?:my|our|the|a) (?:\\w+ )?flat(?! \\w)|apartment", "interior"),
  o("fights?|fighting|(?<!(?:my|our|your|his|her|their) )boss|boss fight|bosses|combat|battles?", "fight", "design"),
  o("enemy|enemies|levels?|quests?|puzzles?|gameplay", "design"),
  o("jumps?|jumping|swords?|punch|punches|guns?|shots?|shooting|explosions?|hits?|attacks?", "feel"),
  o("music|songs?|(?<!\\b(?:it|that|this|which|text|copy|page|he|she|still|also|always|just|all) )sounds?(?! (?:so |too |more |less |very |a bit |not |really )*(?:bad|better|worse|boring|wrong|off|strange|weird|stiff|cold|robotic|rude|polite|angry|formal|friendly|professional|natural|nice|good|human|stupid|arrogant|like)\\b)|soundtrack|melody|beat|voice", "sound"),
  o("blog posts?|articles?|posts?|texts?|paragraphs?|headlines?|slogans?|newsletters?|cover letter", "writing"),
  o("(?<!\\bwith (?:the |my |some |big |nice )?)(?:pictures?|photos?|images?)|portraits?|posters?|thumbnails?", "image"),
  o("story|stories|chapters?|scenes?|villains?|dialogues?|novel", "story"),
  o("code|functions?|classes|scripts?|components?", "quality"),
  o("quer(?:y|ies)|apis?|servers?|endpoints?|database", "backend"),
  o("presentations?|slides?|report", "office"),
  o("tastes?|dish|meat|soup|sauce|cake|bread|pasta|curry|stew|dough", "cooking"),
];

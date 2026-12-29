// [pattern, question to answer, term ids that say it precisely, { field or area: [question, term ids] }]
// The same vague word means different things in a game, on a page or in code. The third part is for fields without an own entry, so it must fit everywhere.
const G = "games", W = "web-and-apps", E = "engineering", J = "other-jobs", H = "home-and-hobbies";
export const VAGUE = [
["better|improve|improved|nicer|nice|good|great|cool|awesome|amazing", "Better in what way, and how would a stranger notice?", ["prompting/acceptance-criteria", "prompting/reference", "prompting/success-check"]],
["modern|sleek|stylish|fancy|beautiful|pretty|professional", "Which example looks or sounds like that? What exactly should be copied from it?", ["prompting/reference", "look/style-guide"], {
  [W]: ["Which site or app looks like that? What exactly should be copied from it?", ["prompting/reference", "look/type-scale", "look/white-space", "look/accent-colour"]],
  [G]: ["Which game looks like that? What exactly should be copied from it?", ["visuals/art-direction", "visuals/color-palette", "visuals/silhouette", "prompting/reference"]],
  image: ["Which picture looks like that? What exactly should be copied from it?", ["image/style-reference", "image/color-grading", "image/key-light", "image/composition"]],
  writing: ["Which text sounds like that? Paste two sentences of it.", ["writing/tone-of-voice", "writing/target-audience", "prompting/few-shot-examples"]],
  interior: ["Which room looks like that? What exactly should be copied from it?", ["look/mood-board", "visuals/focal-point", "interior/ambient-lighting"]] }],
["clean|cleaner|simple|simpler|minimal|minimalistic", "What should disappear, and what must stay?", ["prompting/scope", "prompting/constraint"], {
  [W]: ["What should disappear, and what must stay?", ["look/minimalism", "look/white-space", "ui/visual-hierarchy", "ui/progressive-disclosure"]],
  [E]: ["What makes the code hard to change now, and what must keep working?", ["quality/refactoring", "quality/technical-debt", "quality/regression-test", "backend/separation-of-concerns"]],
  [G]: ["What should disappear from the screen or the rules, and what must stay?", ["design/core-loop", "ui/visual-hierarchy", "ui/progressive-disclosure"]],
  agents: ["What makes the code hard to change now, and what must keep working?", ["quality/refactoring", "quality/regression-test", "agents/independent-review"]],
  writing: ["For whom, and which words or sentences should go?", ["writing/plain-language", "writing/target-audience", "writing/active-voice"]] }],
["smooth|smoother|fluid|stutters|jerky|choppy", "Is it about movement, or about waiting?", ["quality/profiling", "quality/reproduction-steps"], {
  [G]: ["Is the movement wrong, or are pictures missing?", ["feel/easing", "feel/frame-rate", "feel/linear-interpolation", "frontend/jank"]],
  [W]: ["Is it about movement, or about loading?", ["feel/easing", "look/spring-animation", "ui/skeleton-screen", "frontend/jank"]],
  cooking: ["Where are the lumps from, and how thick should it be?", ["cooking/emulsion", "cooking/deglazing"]] }],
["bouncy|juicy|satisfying|punchy|weight|heavier|impact|floaty", "Which one action should feel that way?", ["prompting/reference", "prompting/acceptance-criteria"], {
  [G]: ["Which one action should feel that way?", ["feel/hitstop", "feel/screen-shake", "feel/squash-and-stretch", "feel/juice", "feel/gravity-scale", "feel/variable-jump-height"]],
  [W]: ["Which one tap or movement should feel that way?", ["look/spring-animation", "look/micro-interaction", "feel/haptics"]] }],
["fun|funnier|exciting|addictive|engaging|interesting|boring", "Who is it for, and what should they do or feel at the end?", ["writing/target-audience", "prompting/acceptance-criteria"], {
  [G]: ["What does the player do again and again, and what do they decide?", ["design/core-loop", "design/risk-and-reward", "design/meaningful-choice", "design/pacing"]],
  writing: ["Who reads it, and what is the first thing that should catch them?", ["writing/hook-writing", "writing/target-audience", "writing/headline", "writing/tone-of-voice"]],
  story: ["What does the character want, and what can they lose?", ["story/stakes", "story/conflict", "story/foreshadowing"]],
  teaching: ["What do the learners do themselves, and how do they see that they are right?", ["teaching/retrieval-practice", "teaching/formative-assessment", "teaching/scaffolding-learning"]],
  sales: ["Who is it for, and what is their biggest doubt?", ["writing/value-proposition", "writing/objection-handling"]] }],
["hard to read|hard to see|unreadable|can't read|cannot read", "Is it too small, too pale or too long?", ["look/contrast-ratio", "look/type-scale", "look/line-height"], {
  [E]: ["Is it the names, the length or the nesting?", ["quality/refactoring", "agents/independent-review"]],
  writing: ["Are the sentences too long, or the words too rare?", ["writing/plain-language", "writing/active-voice"]] }],
["hard|harder|easy|easier|balanced|balance|unfair|too difficult", "For whom, and at which step exactly?", ["prompting/success-check"], {
  [G]: ["At which level or minute, and what should change: damage, warning or number of enemies?", ["design/difficulty-curve", "design/telegraphing", "design/power-curve"]],
  [W]: ["Which step is hard, and for whom?", ["product/usability-test", "product/pain-point", "ui/affordance"]],
  teaching: ["What do they know already, and where do they get stuck?", ["teaching/prior-knowledge", "teaching/scaffolding-learning", "teaching/learning-objective"]],
  fitness: ["Which weight, how many repetitions, and how hard did the last one feel?", ["fitness/progressive-overload", "fitness/rpe"]] }],
["realistic|dramatic|cinematic|atmospheric|moody", "Which example comes close, and what in it matters?", ["prompting/reference"], {
  image: ["Where does the light come from, and what should the viewer feel?", ["image/key-light", "image/color-grading", "image/volumetric-light", "image/depth-of-field"]],
  [G]: ["Where does the light come from, and what should the player feel?", ["visuals/global-illumination", "visuals/post-processing", "image/key-light", "visuals/art-direction"]],
  sound: ["Which instruments, how loud, and which film sounds like that?", ["sound/instrumentation", "sound/compression-audio", "sound/reverb"]],
  story: ["What does the character want, and what can they lose?", ["story/stakes", "story/conflict"]] }],
["fast|faster|quick|slow|slower|laggy|optimize|optimise|performance", "What is slow, how slow is it now, and what number is good enough?", ["quality/bottleneck", "prompting/acceptance-criteria"], {
  [G]: ["Is it the picture or the controls, and how many frames per second do you get?", ["quality/profiling", "feel/frame-rate", "frontend/jank", "feel/input-buffering"]],
  [W]: ["Which page, how many seconds now, and on which connection?", ["frontend/core-web-vitals", "frontend/lazy-loading", "ui/skeleton-screen", "quality/bottleneck"]],
  [E]: ["What is slow, how slow is it now, and what number is good enough?", ["quality/profiling", "quality/bottleneck", "quality/p95-latency", "backend/cache"]],
  office: ["Which step takes the most time, and how often is it done?", ["office/macro", "office/trigger", "quality/bottleneck"]] }],
["secure|safe|safer|safely|protect", "What do you protect, and from whom?", ["prompting/constraint"], {
  [E]: ["What do you protect, and from whom?", ["security/threat-model", "security/authorization", "security/least-privilege"]],
  [W]: ["What do you protect, and from whom?", ["security/threat-model", "security/authentication", "backend/session"]],
  agents: ["What must it never touch without asking?", ["agents/permission-rule", "agents/sandbox", "security/least-privilege"]] }],
["scalable|robust|solid|enterprise", "For how many users, and which failure must it survive?", ["prompting/constraint", "quality/load-test"], {
  [E]: ["For how many users, and which failure must it survive?", ["quality/load-test", "backend/exponential-backoff", "cloud/autoscaling"]] }],
["user friendly|user-friendly|intuitive|easy to use|usable", "Which task should a new user finish without help?", ["product/usability-test", "ui/affordance", "design/onboarding"]],
["mobile friendly|mobile-friendly|on mobile|on phone|on my phone|on the phone", "What is the narrowest screen, and what changes there?", ["ui/responsive-layout", "ui/touch-target", "mobile/safe-area"]],
["catchy|engaging text|convincing|persuasive|click the button|don't click", "Who reads it, and what is their biggest doubt?", ["writing/target-audience", "writing/value-proposition"], {
  [W]: ["Who comes to the page, and what is the one thing they should do?", ["ui/call-to-action", "ui/visual-hierarchy", "writing/value-proposition", "writing/a-b-test"]],
  writing: ["Who reads it, and what is their biggest doubt?", ["writing/value-proposition", "writing/objection-handling", "ui/call-to-action", "writing/headline"]],
  sound: ["Which part should people hum afterwards?", ["sound/leitmotif", "sound/verse-and-chorus"]] }],
["friendly|formal|human|natural|sound like ai|sounds like ai|like a robot", "Can you paste two samples that sound right?", ["writing/tone-of-voice", "prompting/few-shot-examples"]],
["fix it|make it work|doesn't work|does not work|not working|broken|bug|works on my computer", "What did you do, what did you expect, and what happened?", ["quality/reproduction-steps", "quality/root-cause", "quality/regression-test"]],
["don't break|do not break|without breaking|don't change anything else|keep everything", "How will you know that nothing broke?", ["quality/regression-test", "prompting/scope", "prompting/success-check"]],
["everything|whole|all of it|complete|completely|full", "What is in, and what is out?", ["prompting/scope", "product/non-goal", "prompting/decomposition"]],
["sometimes|from time to time|randomly", "When exactly? What is the same each time it happens?", ["quality/reproduction-steps", "quality/root-cause"], {
  [E]: ["When exactly? What is the same each time it happens?", ["quality/reproduction-steps", "backend/race-condition", "quality/structured-logging", "quality/root-cause"]],
  aiapps: ["In how many answers of 100, and for which questions?", ["aiapps/evals", "aiapps/golden-dataset", "prompting/hallucination"]] }],
["some|a few|several|many|a lot|lots|bit|slightly|short|long|big|bigger|small|smaller", "How many, or how much? Give a number.", ["prompting/constraint", "prompting/output-format"]],
["etc|and so on|or something|whatever|stuff|things|somehow", "What else belongs here? If you do not know, ask the AI to list it.", ["prompting/interview-prompt", "prompting/open-question", "prompting/assumption"]],
["properly|correctly|best practice|best practices|high quality|perfect", "Which rule or check decides that?", ["prompting/acceptance-criteria", "prompting/success-check", "agents/independent-review"]],
["animation|animations|animated|effects", "What moves, when, for how long?", ["feel/easing"], {
  [W]: ["What moves, when, for how long?", ["feel/easing", "look/staggered-animation", "look/micro-interaction", "look/reduced-motion"]],
  [G]: ["What moves, when, for how long?", ["feel/easing", "feel/squash-and-stretch", "threed/keyframe", "visuals/particle-system"]] }],
["dashboard|report|statistics|stats", "Which decision should somebody make after seeing it?", ["analysis/key-performance-indicator", "analysis/dashboard"]],
["compelling|creative|innovative|eye-catching|eye catching|attention-grabbing", "What should people notice first, and which example already does it well?", ["prompting/reference", "prompting/brainstorming"], {
  writing: ["What should the reader notice first, and which example already does it well?", ["writing/hook-writing", "writing/headline", "prompting/reference", "prompting/brainstorming"]],
  [W]: ["What should people notice first, and which example already does it well?", ["ui/visual-hierarchy", "ui/hero-section", "prompting/reference"]] }],
["detailed|more detail|in detail|in depth|in-depth|thorough|comprehensive", "Which questions must it answer, and how many pages or points may it have?", ["prompting/scope", "writing/outline", "prompting/output-format"]],
["go viral|viral|boost sales|more sales|more customers|more traffic|brand awareness", "Which number should grow, from what to what, and by which date?", ["analysis/conversion-rate", "writing/click-through-rate", "sales/ideal-customer-profile", "product/go-to-market-plan"]],
["insights|key takeaways|interesting patterns|deep dive", "Which decision depends on the answer, and which groups or periods should be compared?", ["analysis/segmentation", "analysis/trend", "analysis/outlier", "analysis/key-performance-indicator"]],
["significantly|substantially|considerably|dramatically|drastically", "By how much, and compared with what?", ["analysis/baseline", "analysis/statistical-significance", "analysis/percentage-point", "research/effect-size"]],
["profitable|worth it|pay off|pays off|make money|save money", "How much goes in, how much comes back, and after how many months?", ["finance/return-on-investment", "finance/payback-period", "finance/break-even-point", "finance/profit-margin"]],
["cheap|cheaper|affordable|inexpensive|low cost|low-cost|cost effective|cost-effective", "What is the highest price, and does it include running costs?", ["finance/budget", "finance/fixed-costs", "finance/variable-costs", "prompting/constraint"]],
["team player|right person|right candidate|strong candidate|culture fit|cultural fit|self-starter", "What did this person do in a past job that would prove it?", ["people/job-description", "people/structured-interview", "people/star-method"]],
["basics|the basics|basic knowledge|basic understanding|fundamentals", "What should the person be able to do afterwards, and what do they know already?", ["teaching/learning-objective", "teaching/prior-knowledge", "teaching/curriculum"]],
["tasty|tastier|delicious|yummy|flavorful|flavourful", "Which taste should be stronger: salty, sour, sweet, bitter or savoury? Which dish do you like?", ["cooking/flavor-profile", "cooking/seasoning", "cooking/caramelization"]],
["until it's done|until it is done|until it's ready|until it is ready|until ready|when it's ready|when it is ready", "Which sign or measurement shows that it is ready?", ["agents/stop-condition", "product/definition-of-done"], { cooking: ["Which sign or temperature shows that it is ready?", ["cooking/internal-temperature", "cooking/resting"]] }],
["cozy|cosy|cozier|cosier|homely|inviting|welcoming", "What makes it feel that way: light, colour, material or words?", ["look/mood-board", "prompting/reference"], { interior: ["What makes it feel that way: light, colour, material or the way the furniture stands?", ["interior/ambient-lighting", "interior/color-temperature", "interior/dimmer", "look/mood-board"]] }],
["spacious|roomy|airy|cramped|cluttered|crowded|too much on", "What is there too much of, and what is the one important thing?", ["ui/visual-hierarchy"], {
  interior: ["Where exactly is there too little space, and how many centimetres do you need there?", ["interior/clearance-room", "interior/traffic-flow", "interior/floor-plan"]],
  [W]: ["What is there too much of, and what is the one important thing?", ["look/white-space", "ui/visual-hierarchy", "look/information-density", "ui/progressive-disclosure"]],
  [G]: ["What does the player need in a fight, and what can go?", ["ui/visual-hierarchy", "visuals/heads-up-display"]] }],
["get fit|get fitter|in shape|get stronger|gets stronger|tone up|toned|more stamina", "What do you want to manage, by when, and how many days a week can you train?", ["fitness/personal-best", "fitness/progressive-overload", "fitness/training-split", "fitness/periodization"]],
["upbeat|energetic|relaxing|calming|uplifting|chill", "What comes close to it, and how would a stranger notice?", ["prompting/reference"], { sound: ["How fast is it, which instruments play, and which song is close to it?", ["sound/tempo", "sound/instrumentation", "sound/major-and-minor", "prompting/reference"]] }],
["louder|quieter|too loud|too quiet|muffled|tinny|muddy sound", "Which sound, compared with which other sound, and on which speaker or headphones?", ["sound/mixing", "sound/loudness-normalization", "sound/equalization", "sound/compression-audio"]],
["believable|relatable|gripping|emotional|heartwarming|touching story", "What does the character want, what stands in the way, and what can they lose?", ["story/stakes", "story/conflict", "story/character-arc", "story/show-don-t-tell"]],
["game ready|game-ready|highly detailed|high detail|ultra detailed|lifelike", "How close does the viewer get, and how many triangles and which texture size are allowed?", ["threed/polygon-count", "threed/high-poly-bake", "visuals/level-of-detail", "visuals/texel-density"]],
["send notifications|send reminders|notify users|notify me|remind users|keep users informed", "Which event sends the message, to whom, and how often at most?", ["mobile/push-notification", "office/trigger", "mobile/permission-prompt"]],
["automatic|automatically|automate|by itself|deploys itself", "What starts it, how often, and who is told when it fails?", ["office/trigger", "agents/stop-condition"], {
  [E]: ["What starts it, how often, and who is told when it fails?", ["quality/ci-pipeline", "quality/rollback", "backend/background-job", "cloud/environment"]],
  office: ["What starts it, how often, and who is told when it fails?", ["office/trigger", "office/macro", "analysis/pivot-table"]] }],
["messy|organize|organise|tidy|tidy up", "By which rule should it be sorted, and what happens to duplicates and empty values?", ["office/naming-convention"], {
  data: ["By which rule should it be sorted, and what happens to duplicates and empty values?", ["data/normalization", "data/deduplication", "analysis/data-cleaning"]],
  analysis: ["By which rule should it be sorted, and what happens to duplicates and empty values?", ["analysis/data-cleaning", "data/deduplication", "office/naming-convention"]],
  [E]: ["What makes it hard to change now, and what must keep working?", ["quality/refactoring", "quality/technical-debt", "backend/separation-of-concerns"]],
  office: ["By which rule should it be sorted, and what happens to duplicates and empty values?", ["office/naming-convention", "data/deduplication", "analysis/data-cleaning"]] }],
["user data|user info|customer info", "Which fields exactly, who may see them, and how long are they kept?", ["data/schema", "data/data-type", "data/data-retention", "security/personal-data"]],
["smart|smarter|intelligent|ai powered|ai-powered|with ai|use ai", "What goes in, what should come out, and what happens when the answer is wrong?", ["aiapps/classification", "aiapps/entity-extraction", "aiapps/evals", "aiapps/fallback"], {
  [G]: ["What should the enemy notice, decide and do?", ["threed/animation-state-machine", "design/pathfinding", "design/telegraphing", "design/behavior-tree"]] }],
["accurate|accurately|reliable|reliably|trustworthy|makes things up|made up", "How many mistakes in 100 are acceptable, and which kind of mistake is worse?", ["aiapps/evals", "prompting/success-check"], {
  aiapps: ["How many wrong answers in 100 are acceptable, and where must the facts come from?", ["prompting/grounding", "prompting/hallucination", "aiapps/evals", "aiapps/golden-dataset"]],
  ml: ["How many mistakes in 100 are acceptable, and which kind of mistake is worse?", ["ml/precision", "ml/recall", "ml/test-set"]],
  prompting: ["Which source must it use, and what should it say when the source has no answer?", ["prompting/grounding", "prompting/hallucination", "prompting/fact-checking"]],
  [E]: ["Which failure must it survive, and how often may it happen?", ["backend/exponential-backoff", "backend/idempotency", "quality/regression-test"]] }],
["asap|as soon as possible|soon|urgent|urgently|when you can", "By which day and hour, and what can be left out to make it?", ["product/milestone", "product/prioritization", "product/mvp"]],
["latest|up to date|up-to-date|newest", "From which date, and which source should be checked?", ["prompting/knowledge-cutoff", "prompting/grounding", "prompting/fact-checking"]],
["blurry|blurred|blurry background", "What must stay sharp, and how soft is the rest?", ["image/depth-of-field", "image/bokeh", "image/aperture"]],
["old movie|old film|old photo|vintage|film noir", "Which years, black and white or colour, and how much damage in the picture?", ["image/film-grain", "image/monochrome", "image/chiaroscuro", "image/style-reference"]],
];

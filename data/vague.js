// [pattern, question to answer, term ids that say it precisely, { field or area: [question, term ids] }]
// A key can also be a thing from OBJECTS in tasks.js, such as "email" or "fight": the thing beside the vague word says more than the field.
// The same vague word means different things in a game, on a page or in code. The third part is for fields without an own entry, so it must fit everywhere.
const G = "games", W = "web-and-apps", E = "engineering", J = "other-jobs", H = "home-and-hobbies";
export const VAGUE = [
["(?<=\\bwhich (?:\\w+ ){0,3}(?:is|are|was|works?|performs?) )(?:better|best)|(?<=\\bwhich )(?:better|best)", "What matters most to you here, and which point would decide if both are close?", ["prompting/decision-matrix", "prompting/trade-off"], {
  look: ["Which number decides, over what time, and is the difference big enough to be no accident?", ["writing/a-b-test", "analysis/conversion-rate", "analysis/statistical-significance"]],
  writing: ["Which number decides, over what time, and is the difference big enough to be no accident?", ["writing/a-b-test", "analysis/conversion-rate", "analysis/statistical-significance"]],
  analysis: ["Which number decides, over what time, and is the difference big enough to be no accident?", ["analysis/key-performance-indicator", "analysis/statistical-significance", "analysis/conversion-rate"]] }],
["(?!(?<=\\bwhich (?:\\w+ ){0,3}(?:is|are|was|works?|performs?) )(?:better|best)|(?<=\\bwhich )(?:better|best))better|improve|improved|nicer|nice|good|great|cool|awesome|amazing|(?<=\\b(?:looks?|feels?|sounds?) (?:so |very |really |too |a bit )?)bad", "Better in what way, and how would a stranger notice?", ["prompting/acceptance-criteria", "prompting/reference", "prompting/success-check"], {
  aiapps: ["What counts as a correct answer, and on which 20 questions will you test it?", ["aiapps/evals", "prompting/grounding", "aiapps/rag", "prompting/acceptance-criteria"]],
  subject: ["What is in the mail for the reader, and how will you compare two versions?", ["writing/open-rate", "writing/a-b-test", "writing/preheader"]],
  email: ["What should the reader feel, and what should they do next?", ["writing/tone-of-voice", "sales/active-listening", "sales/service-recovery", "ui/call-to-action"]],
  button: ["Is it the shape, the color or what happens when you press it?", ["look/border-radius", "look/accent-colour", "ui/hover-state", "look/micro-interaction"]],
  fight: ["What does the player decide in the fight, and what do they feel when they hit?", ["design/telegraphing", "feel/hitstop", "design/pacing", "design/counterplay"]],
  feel: ["Which moment exactly: the press, the movement or the hit?", ["feel/hitstop", "feel/screen-shake", "feel/anticipation", "feel/follow-through"]],
  interior: ["Is it the light, the colors or where the furniture stands?", ["interior/ambient-lighting", "interior/60-30-10-rule", "interior/zoning", "look/mood-board"]],
  writing: ["For whom, and what should they do after reading?", ["writing/target-audience", "writing/tone-of-voice", "writing/copy-editing"]],
  image: ["Is it the light, the colors or the place of things in the picture?", ["image/composition", "image/key-light", "image/color-grading", "image/style-reference"]],
  sound: ["Which part: the volume, the tone or the melody?", ["sound/mixing", "sound/equalization", "sound/instrumentation"]],
  story: ["What does the character want, and what can they lose?", ["story/stakes", "story/conflict", "story/character-arc"]],
  office: ["Which decision should the reader make, and what can go?", ["writing/executive-summary", "writing/outline", "prompting/acceptance-criteria"]],
  quality: ["Better means what here: easier to change, faster or fewer errors?", ["quality/refactoring", "quality/technical-debt", "prompting/acceptance-criteria"]],
  [E]: ["Better means what here: faster, fewer errors or easier to change? What happens now, and what should happen?", ["prompting/acceptance-criteria", "prompting/success-check"]],
  [G]: ["Which part of the game, and how would a player notice?", ["design/playtest", "design/core-loop", "feel/juice"]],
  [W]: ["Is it the look, the order of things or how it reacts?", ["ui/visual-hierarchy", "look/white-space", "look/type-scale", "prompting/acceptance-criteria"]] }],
["modern|sleek|stylish|attractive|fancy|beautiful|pretty|professional", "Which example looks or sounds like that? What exactly should be copied from it?", ["prompting/reference", "look/style-guide"], {
  [W]: ["Which site or app looks like that? What exactly should be copied from it?", ["prompting/reference", "look/type-scale", "look/white-space", "look/accent-colour"]],
  [G]: ["Which game looks like that? What exactly should be copied from it?", ["visuals/art-direction", "visuals/color-palette", "visuals/silhouette", "prompting/reference"]],
  image: ["Which picture looks like that? What exactly should be copied from it?", ["image/style-reference", "image/composition", "image/negative-space", "look/mood-board"]],
  writing: ["Which text sounds like that? Paste two sentences of it.", ["writing/tone-of-voice", "writing/target-audience", "prompting/few-shot-examples"]],
  email: ["How should it sound to the reader? Paste one mail that sounds right.", ["writing/tone-of-voice", "writing/subject-line", "prompting/few-shot-examples"]],
  sound: ["Which recording sounds like that, and what in it do you like?", ["sound/mastering", "sound/mixing", "sound/instrumentation"]],
  interior: ["Which room looks like that? What exactly should be copied from it?", ["look/mood-board", "visuals/focal-point", "interior/ambient-lighting"]] }],
["(?<!\\b(?:a|an|more|very|so|looks?|be|is|nice|simple|modern) )clean(?:(?= (?:up )?(?:(?!code|kitchen|dining|coffee|wooden|pool)\\w+ ){0,3}(?:tables?|data|datasets?|csv|columns?|rows?|values?|records?|spreadsheets?|excel|export)\\b(?! (?:design|layout|page|structure)))|(?<=\\b(?:data|datasets?|csv|rows?|values|records|columns?|spreadsheets?|excel|duplicates?)\\b[^!?\\n]{0,60})(?= (?:it|them)\\b))", "Which errors are in it, and what should happen to a bad row: fix, remove or mark?", ["analysis/data-cleaning", "analysis/missing-data", "data/deduplication", "analysis/outlier"]],
["(?!(?<!\\b(?:a|an|more|very|so|looks?|be|is|nice|simple|modern) )clean(?:(?= (?:up )?(?:(?!code|kitchen|dining|coffee|wooden|pool)\\w+ ){0,3}(?:tables?|data|datasets?|csv|columns?|rows?|values?|records?|spreadsheets?|excel|export)\\b(?! (?:design|layout|page|structure)))|(?<=\\b(?:data|datasets?|csv|rows?|values|records|columns?|spreadsheets?|excel|duplicates?)\\b[^!?\\n]{0,60})(?= (?:it|them)\\b)))clean|cleaner|(?!(?<=\\brecipe\\b(?! (?:app|page|website|site|blog))[^!?\\n]{0,80})(?:easy|easier|simple)(?! to read| (?:\\w+ )?(?:app|page|website|web|site|shop|blog|event|text|form|logo|menu|list)s?\\b)|(?:easy|easier|simple)(?= (?:\\w+ ){0,2}(?:recipe|dinner|lunch|meal|cake|bread|dish)\\b(?! (?:\\w+ )?(?:app|page|website|web|site|shop|blog|event|text|form|logo|menu|list)s?\\b)))simple|simpler|minimal|minimalistic", "Simple or clean for whom, and which example shows it?", ["prompting/reference", "prompting/constraint"], {
  ai: ["What should disappear, and what must stay?", ["prompting/scope", "prompting/constraint"]],
  image: ["What should disappear from the picture, and what must stay?", ["image/negative-space", "image/composition"]],
  [W]: ["What should disappear, and what must stay?", ["look/minimalism", "look/white-space", "ui/visual-hierarchy", "ui/progressive-disclosure"]],
  [E]: ["What makes the code hard to change now, and what must keep working?", ["quality/refactoring", "quality/technical-debt", "quality/regression-test", "backend/separation-of-concerns"]],
  [G]: ["What should disappear from the screen or the rules, and what must stay?", ["design/core-loop", "ui/visual-hierarchy", "ui/progressive-disclosure"]],
  agents: ["What makes the code hard to change now, and what must keep working?", ["quality/refactoring", "quality/regression-test", "agents/independent-review"]],
  writing: ["For whom, and which words or sentences should go?", ["writing/plain-language", "writing/target-audience", "writing/active-voice"]] }],
["smooth|smoother|fluid|stutters|jerky|choppy", "Is it about movement, or about waiting?", ["quality/profiling", "quality/reproduction-steps"], {
  [G]: ["Is the movement wrong, or are pictures missing?", ["feel/easing", "feel/frame-rate", "feel/linear-interpolation", "frontend/jank"]],
  [W]: ["Is it about movement, or about loading?", ["feel/easing", "look/spring-animation", "ui/skeleton-screen", "frontend/jank"]],
  cooking: ["Where are the lumps from, and how thick should it be?", ["cooking/emulsion", "cooking/deglazing"]] }],
["floaty", "How high is the jump, how long is it in the air, and how fast does it fall?", ["feel/gravity-scale", "feel/variable-jump-height", "feel/air-control", "feel/coyote-time"]],
["punchy|punchier|impact", "What should people see, hear or feel in that moment? Name one example.", ["prompting/reference", "prompting/acceptance-criteria"], {
  [G]: ["What makes the hit strong: a pause, a shake, a push back or a sound?", ["feel/hitstop", "feel/screen-shake", "feel/knockback", "feel/juice"]],
  sound: ["Which part should hit harder: the start of the sound or the low tones?", ["sound/adsr-envelope", "sound/compression-audio", "sound/equalization"]],
  writing: ["Which one sentence should stay in the head?", ["writing/headline", "writing/hook-writing", "writing/filler-words"]] }],
["bouncy|juicy|satisfying|weight|heavier", "Which one action should feel that way?", ["prompting/reference", "prompting/acceptance-criteria"], {
  [G]: ["Which one action should feel that way?", ["feel/hitstop", "feel/screen-shake", "feel/squash-and-stretch", "feel/juice", "feel/gravity-scale", "feel/variable-jump-height"]],
  [W]: ["Which one tap or movement should feel that way?", ["look/spring-animation", "look/micro-interaction", "feel/haptics"]] }],
["looks? (?:(?:very|so|too|a bit) )?(?:flat|dull)(?: and boring)?|looks? (?:\\w+ and )?boring", "What should stand out first, and against what?", ["prompting/reference"], {
  [W]: ["What should people see first, and which page shows the look you want?", ["ui/visual-hierarchy", "look/accent-colour", "look/white-space", "prompting/reference"]],
  [G]: ["What should the player see first, and does it differ from the background in light and color?", ["visuals/value-contrast", "visuals/color-palette", "visuals/silhouette", "visuals/focal-point"]],
  image: ["What should people see first, and where does the light come from?", ["image/key-light", "image/depth-of-field", "image/composition"]] }],
["(?<=\\b(?:answers?|replies|reply|bot|chat|assistant) (?:must|should|has to|have to|needs? to) (?:always )?be )(?:correct|right|true|accurate)", "How will you check an answer, and what should it say when it does not know?", ["prompting/success-check", "prompting/grounding"], {
  ai: ["How will you check an answer, and what should it say when it does not know?", ["aiapps/rag", "prompting/grounding", "aiapps/evals"]],
  [W]: ["How will you check an answer, and what should it say when it does not know?", ["aiapps/rag", "prompting/grounding", "aiapps/evals"]],
  [E]: ["How will you check an answer, and what should it say when it does not know?", ["aiapps/rag", "prompting/grounding", "aiapps/evals"]] }],
["dumb|stupid|brainless", "What does it do now, and what should a clever one do instead?", ["prompting/success-check", "prompting/few-shot-examples"], {
  [G]: ["What should an enemy notice, and how should it react?", ["design/behavior-tree", "design/telegraphing", "design/pathfinding"]] }],
["(?<=\\bfeels? (?:more |very |so |really )?)(?:strong|stronger|powerful|heavy|heavier)|(?<!\\b(?:if|when|while) )(?<!\\b(?:when|if|after|every time|each time|i|you|we)\\b[^.!?\\n]{0,30}\\b(?:click|press|tap|submit|open)\\w*\\b[^.!?\\n]{0,40})nothing (?:really )?happens(?! for \\d)", "What should people see, hear or feel then? Name one example.", ["prompting/reference", "prompting/success-check"], {
  [G]: ["What shows the power: a short pause, a shake, a sound or particles?", ["feel/hitstop", "feel/screen-shake", "visuals/particle-system", "sound/sound-effect"]] }],
["weak|weaker|no (?:power|punch)", "Weak in what exactly, and what shows it?", ["prompting/success-check"], {
  ai: ["Compared to what, and how should people notice the strength?", ["prompting/reference", "prompting/success-check"]],
  [G]: ["What should the player see, hear and feel at the moment of the hit?", ["feel/hitstop", "feel/screen-shake", "feel/knockback"]] }],
["(?:less )?fake|artificial(?! intelligence)|plastic(?= (?:look|skin|face)\\w*)|(?<=\\blooks? (?:like |so |too )?)plastic", "Which part gives it away, and what would a real one look like?", ["prompting/reference"], {
  image: ["Which part gives it away: skin, light, hands or background?", ["image/photorealism", "image/film-grain", "image/negative-prompt"]],
  [G]: ["Which part gives it away: light, movement or surfaces?", ["visuals/global-illumination", "visuals/art-direction"]] }],
["(?:keeps?|always|still) (?:forget(?:s|ting)?|ignor(?:es?|ing))", "What exactly does it forget, and after how long?", ["prompting/context", "prompting/constraint"], {
  ai: ["What exactly does it forget, and after how long: in one chat, or in every new one?", ["agents/claude-md", "agents/context-window", "agents/compaction"]] }],
["(?<=\\b(?:tables?|orders|data|numbers|csv|spreadsheets?|excel|sales figures|statistics)\\b[^.!?\\n]{0,80})(?<!\\b(?:posts?|articles?|blog|stor(?:y|ies)|quiz|newsletter|video|headline)\\b[^!?\\n]*)(?:interesting|important|strange|unusual)", "Which decision should it help with, and compared with what: last month, last year or a goal?", ["analysis/trend", "analysis/outlier", "analysis/pivot-table", "analysis/key-performance-indicator"]],
["fun|funnier|exciting|addictive|engaging|(?!(?<=\\b(?:tables?|orders|data|numbers|csv|spreadsheets?|excel|sales figures|statistics)\\b[^.!?\\n]{0,80})(?<!\\b(?:posts?|articles?|blog|stor(?:y|ies)|quiz|newsletter|video|headline)\\b[^!?\\n]*)(?:interesting|important|strange|unusual))interesting|boring", "Who is it for, and what should they do or feel at the end?", ["writing/target-audience", "prompting/acceptance-criteria"], {
  [G]: ["What does the player do again and again, and what do they decide?", ["design/core-loop", "design/risk-and-reward", "design/meaningful-choice", "design/pacing"]],
  writing: ["Who reads it, and what is the first thing that should catch them?", ["writing/hook-writing", "writing/target-audience", "writing/headline", "writing/tone-of-voice"]],
  story: ["What does the character want, and what can they lose?", ["story/stakes", "story/conflict", "story/foreshadowing"]],
  teaching: ["What do the learners do themselves, and how do they see that they are right?", ["teaching/retrieval-practice", "teaching/formative-assessment", "teaching/scaffolding-learning"]],
  sales: ["Who is it for, and what is their biggest doubt?", ["writing/value-proposition", "writing/objection-handling"]] }],
["hard to read|hard to see|unreadable|(?:can't|cannot) read(?! propert)", "Is it too small, too pale or too long?", ["look/contrast-ratio", "look/type-scale", "look/line-height"], {
  [E]: ["Is it the names, the length or the nesting?", ["quality/refactoring", "agents/independent-review"]],
  writing: ["Are the sentences too long, or the words too rare?", ["writing/plain-language", "writing/active-voice"]] }],
["(?<=\\brecipe\\b(?! (?:app|page|website|site|blog))[^!?\\n]{0,80})(?:easy|easier|simple)(?! to read| (?:\\w+ )?(?:app|page|website|web|site|shop|blog|event|text|form|logo|menu|list)s?\\b)|(?:easy|easier|simple)(?= (?:\\w+ ){0,2}(?:recipe|dinner|lunch|meal|cake|bread|dish)\\b(?! (?:\\w+ )?(?:app|page|website|web|site|shop|blog|event|text|form|logo|menu|list)s?\\b))", "How much time do you have, which equipment is there, and which ingredients are out?", ["cooking/mise-en-place", "cooking/yield", "prompting/constraint"]],
["balanc(?:e|ed|ing)(?= (?:\\w+ ){0,3}(?:prices?|costs?|economy|currency|coins|gold)\\b)", "Who pays which part now, and which split do you want?", ["prompting/constraint", "finance/budget"], {
  [G]: ["How many minutes should a player save for each step, and where does the money come from and go?", ["design/sink-and-faucet", "design/progression", "design/power-curve", "design/core-loop"]] }],
["(?!(?<=\\brecipe\\b(?! (?:app|page|website|site|blog))[^!?\\n]{0,80})(?:easy|easier|simple)(?! to read| (?:\\w+ )?(?:app|page|website|web|site|shop|blog|event|text|form|logo|menu|list)s?\\b)|(?:easy|easier|simple)(?= (?:\\w+ ){0,2}(?:recipe|dinner|lunch|meal|cake|bread|dish)\\b(?! (?:\\w+ )?(?:app|page|website|web|site|shop|blog|event|text|form|logo|menu|list)s?\\b)))(?:easy|easier)|hard|harder|(?!balanc(?:e|ed|ing)(?= (?:\\w+ ){0,3}(?:prices?|costs?|economy|currency|coins|gold)\\b))(?:balanced|balance)|unfair|too difficult", "For whom, and at which step exactly?", ["prompting/success-check"], {
  cooking: ["Which piece is it, how long did it cook, and at what heat?", ["cooking/braising", "cooking/resting", "cooking/internal-temperature"]],
  camera: ["Should the camera lag behind, look ahead, or wait until the hero leaves the middle?", ["visuals/camera-dead-zone", "feel/look-ahead-camera", "feel/acceleration-curve"]],
  [G]: ["At which level or minute, and what should change: damage, warning or number of enemies?", ["design/difficulty-curve", "design/telegraphing", "design/power-curve"]],
  [W]: ["Which step is hard, and for whom?", ["product/usability-test", "product/pain-point", "ui/affordance"]],
  teaching: ["What do they know already, and where do they get stuck?", ["teaching/prior-knowledge", "teaching/scaffolding-learning", "teaching/learning-objective"]],
  fitness: ["Which weight, how many repetitions, and how hard did the last one feel?", ["fitness/progressive-overload", "fitness/rpe"]] }],
["realistic|dramatic|cinematic|atmospheric|moody", "Which example comes close, and what in it matters?", ["prompting/reference"], {
  image: ["Where does the light come from, and what should the viewer feel?", ["image/key-light", "image/color-grading", "image/volumetric-light", "image/depth-of-field"]],
  [G]: ["Where does the light come from, and what should the player feel?", ["visuals/global-illumination", "visuals/post-processing", "image/key-light", "visuals/art-direction"]],
  sound: ["Which instruments, how loud, and which film sounds like that?", ["sound/instrumentation", "sound/compression-audio", "sound/reverb"]],
  story: ["What does the character want, and what can they lose?", ["story/stakes", "story/conflict"]] }],
["fast|faster|quick|slow|slower|laggy|optimize|optimise|performance", "What should be quicker, and how long may it take?", ["prompting/acceptance-criteria"], {
  camera: ["How far may the hero move before the camera follows, and how long may it take?", ["visuals/camera-dead-zone", "feel/look-ahead-camera", "feel/acceleration-curve"]],
  ai: ["What is slow, how slow is it now, and what number is good enough?", ["quality/bottleneck", "prompting/acceptance-criteria"]],
  [G]: ["What is too slow or too fast: the picture, the controls or the hero? From which number to which?", ["feel/frame-rate", "feel/input-buffering", "feel/acceleration-curve"]],
  [W]: ["Which page, how many seconds now, and on which connection?", ["frontend/core-web-vitals", "frontend/lazy-loading", "ui/skeleton-screen", "quality/bottleneck"]],
  [E]: ["What is slow, how slow is it now, and what number is good enough?", ["quality/profiling", "quality/bottleneck", "quality/p95-latency", "backend/cache"]],
  fight: ["Is there too much waiting, or does every enemy live too long?", ["design/pacing", "design/time-to-kill", "feel/attack-windup", "feel/recovery-frames"]],
  story: ["Which scene is slow, and what is at risk in it?", ["story/pacing-story", "story/stakes", "story/conflict"]],
  sound: ["How many beats per minute now, and how many do you want?", ["sound/tempo"]],
  office: ["Which step takes the most time, and how often is it done?", ["office/macro", "office/trigger", "quality/bottleneck"]] }],
["secure|safe|safer|safely|protect", "What do you protect, and from whom?", ["prompting/constraint"], {
  [E]: ["What do you protect, and from whom?", ["security/threat-model", "security/authorization", "security/least-privilege"]],
  [W]: ["What do you protect, and from whom?", ["security/threat-model", "security/authentication", "backend/session"]],
  agents: ["What must it never touch without asking?", ["agents/permission-rule", "agents/sandbox", "security/least-privilege"]] }],
["scalable|robust|solid|enterprise", "For how many users, and which failure must it survive?", ["prompting/constraint", "quality/load-test"], {
  [E]: ["For how many users, and which failure must it survive?", ["quality/load-test", "backend/exponential-backoff", "cloud/autoscaling"]] }],
["user friendly|user-friendly|intuitive|easy to use|usable", "Which task should a new user finish without help?", ["product/usability-test", "ui/affordance", "design/onboarding"]],
["mobile friendly|mobile-friendly|on mobile|on phone|on my phone|on the phone", "What is the narrowest screen, and what changes there?", ["ui/responsive-layout", "ui/touch-target", "mobile/safe-area"]],
["catchy|engaging text|convincing|persuasive|(?<!\\b(?:when|if|after|once|time) (?:\\w+ ){1,2})click the button(?! (?:twice|two times|and nothing))|don't click", "Who reads it, and what is their biggest doubt?", ["writing/target-audience", "writing/value-proposition"], {
  [W]: ["Who comes to the page, and what is the one thing they should do?", ["ui/call-to-action", "ui/visual-hierarchy", "writing/value-proposition", "writing/a-b-test"]],
  writing: ["Who reads it, and what is their biggest doubt?", ["writing/value-proposition", "writing/objection-handling", "ui/call-to-action", "writing/headline"]],
  sound: ["Which part should people hum afterwards?", ["sound/leitmotif", "sound/verse-and-chorus"]] }],
["stable|unstable|stability", "How often does it fail now, and what may happen at most?", ["quality/regression-test", "prompting/success-check"], {
  [E]: ["How often does it fail now, and under how many users?", ["quality/load-test", "backend/exponential-backoff", "quality/structured-logging"]],
  [W]: ["How often does it fail now, and on which device?", ["mobile/crash-report", "quality/regression-test", "frontend/layout-shift"]],
  [G]: ["How often does it crash, and at which place?", ["quality/reproduction-steps", "feel/frame-rate", "design/playtest"]] }],
["aggressive|pushy|harsh|rude|cringe|cringy|cheesy|salesy", "Which words or actions feel too strong, and to whom?", ["writing/tone-of-voice", "prompting/few-shot-examples"], {
  sound: ["Is it too loud, or are the high tones too strong?", ["sound/equalization", "sound/low-pass-filter", "sound/compression-audio"]],
  [G]: ["How close, how often and how hard does the enemy attack?", ["design/difficulty-curve", "feel/cooldown", "design/telegraphing", "design/behavior-tree"]] }],
["scary|scarier|creepy|spooky|tense|mysterious|dangerous|alive|lively|magical", "What should people see or hear in that moment?", ["prompting/reference"], {
  [G]: ["What should the player see or hear, and what do they not know yet?", ["sound/ambience", "design/telegraphing", "visuals/silhouette", "visuals/fog"]],
  sound: ["Which sounds, how loud, and what comes after the silence?", ["sound/ambience", "sound/stinger", "sound/reverb"]],
  story: ["What does the reader know that the hero does not?", ["story/foreshadowing", "story/dramatic-irony", "story/stakes"]],
  image: ["Where does the light come from, and what stays hidden?", ["image/key-light", "image/chiaroscuro", "image/color-grading", "image/composition"]] }],
["cute|cuter|adorable", "What should people see or read that makes it cute? Name one example.", ["prompting/reference"], {
  story: ["What does the character do or say that is cute?", ["story/character-arc", "writing/tone-of-voice", "prompting/reference"]],
  writing: ["How does it sound: playful, warm or funny?", ["writing/tone-of-voice", "prompting/few-shot-examples"]],
  [G]: ["What makes it cute: the proportions, the face or the way it moves?", ["visuals/silhouette", "feel/squash-and-stretch", "sound/sound-effect"]],
  image: ["What makes it cute: big eyes, round shapes or soft colors?", ["image/style-reference", "image/flat-illustration", "look/pastel-colors"]],
  look: ["What makes it cute: round corners, soft colors or small pictures?", ["look/border-radius", "look/pastel-colors", "look/mood-board"]] }],
["warmer|colder|darker|brighter|too dark|too bright|gloomy", "Is it the light or the colors, and how much?", ["prompting/reference"], {
  interior: ["Is it the lamps, the walls or the daylight?", ["interior/color-temperature", "interior/ambient-lighting", "interior/dimmer", "interior/accent-wall"]],
  image: ["Where does the light come from, and which colors should win?", ["image/color-grading", "image/key-light", "image/golden-hour"]],
  sound: ["Is it the key, the instruments or the high tones?", ["sound/major-and-minor", "sound/instrumentation", "sound/equalization", "sound/low-pass-filter"]],
  story: ["What bad thing happens, and how does the reader feel after it?", ["story/stakes", "story/conflict", "story/theme"]],
  [G]: ["Is it the light, the colors or the fog?", ["visuals/color-palette", "visuals/tone-mapping", "visuals/global-illumination"]],
  [W]: ["Which colors, and can people still read the text?", ["look/dark-mode", "look/saturation", "look/contrast-ratio"]] }],
["warm", "Is it the tone, the light or the temperature?", ["prompting/reference"], {
  writing: ["Can you paste two samples that sound right?", ["writing/tone-of-voice", "prompting/few-shot-examples"]],
  email: ["Can you paste two samples that sound right?", ["writing/tone-of-voice", "prompting/few-shot-examples"]],
  image: ["Which light and which colors make it warm?", ["image/golden-hour", "image/color-grading", "image/key-light"]],
  interior: ["Which light, colors and materials make it warm?", ["interior/color-temperature", "interior/ambient-lighting", "look/mood-board"]],
  sound: ["Is it the key, the instruments or the high tones?", ["sound/major-and-minor", "sound/instrumentation", "sound/equalization"]] }],
["friendly|polite|politely|formal|human|natural|sound like ai|sounds like ai|like a robot", "Can you paste two samples that sound right?", ["writing/tone-of-voice", "prompting/few-shot-examples"]],
["(?<=\\b(?:deploy|updat|releas|migrat|upgrad|publish|server|production)[^.!?\\n]{0,80})nothing (?:breaks|goes down)|(?:without|no) (?:any )?downtime", "What may people notice while it changes, and how do you go back when it fails?", ["prompting/success-check", "prompting/constraint"], {
  [E]: ["May it stop at all, for how long, and how do you go back when it fails?", ["cloud/zero-downtime-deployment", "quality/blue-green-deployment", "quality/rollback"]],
  [W]: ["May it stop at all, for how long, and how do you go back when it fails?", ["cloud/zero-downtime-deployment", "quality/blue-green-deployment", "quality/rollback"]] }],
["fix it|make it work|doesn't work|does not work|not working|broken|bug|works on my computer", "What did you do, what did you expect, and what happened?", ["quality/reproduction-steps", "quality/root-cause", "quality/regression-test"], {
  [J]: ["What exactly is broken, since when, and what should happen now?", ["prompting/context", "sales/service-recovery", "sales/de-escalation"]],
  [H]: ["What exactly is broken, since when, and what did you already try?", ["prompting/context", "prompting/constraint"]] }],
["(?<!\\b(?:deploy|updat|releas|migrat|upgrad|publish|server|production)[^.!?\\n]{0,80})nothing breaks(?! (?:when|if) i move)|don't break|do not break|without breaking|don't change anything else|keep everything", "How will you know that nothing broke?", ["quality/regression-test", "prompting/scope", "prompting/success-check"]],
["do something(?: with (?:it|this|that))?", "Which result do you want to see at the end?", ["prompting/acceptance-criteria", "prompting/success-check"]],
["everything|whole|all of it|complete|completely|full", "What is in, and what is out?", ["prompting/scope", "product/non-goal", "prompting/decomposition"]],
["sometimes|from time to time|randomly", "When exactly? What is the same each time it happens?", [], {
  [E]: ["When exactly? What is the same each time it happens?", ["quality/reproduction-steps", "backend/race-condition", "quality/structured-logging", "quality/root-cause"]],
  aiapps: ["In how many answers of 100, and for which questions?", ["aiapps/evals", "aiapps/golden-dataset", "prompting/hallucination"]] }],
["big|bigger|small|smaller|huge|tiny", "Compared with what? Give a size or a number.", ["prompting/constraint", "prompting/reference"], {
  interior: ["Must it be bigger, or only look bigger?", ["interior/open-plan-layout", "interior/zoning", "interior/ambient-lighting", "interior/clearance-room"]],
  button: ["How many pixels, and is it for fingers or for a mouse?", ["ui/touch-target", "look/visual-weight", "ui/visual-hierarchy"]],
  feel: ["Which part should look bigger: the picture, the sound or the camera?", ["feel/screen-shake", "visuals/particle-system", "feel/camera-punch"]],
  [W]: ["Which element, and how important is it compared with the others?", ["look/type-scale", "ui/visual-hierarchy", "look/visual-weight"]] }],
["pop|pops|stand out|stands out|bold|bolder|wow|striking", "What should people see first, and what should be quieter?", ["visuals/focal-point", "prompting/reference"], {
  [W]: ["What should people see first, and what should be quieter?", ["ui/visual-hierarchy", "look/accent-colour", "look/white-space", "look/contrast-ratio"]],
  [G]: ["What must the player see first against the background?", ["visuals/silhouette", "visuals/value-contrast", "visuals/rim-light", "visuals/color-palette"]],
  image: ["What should people see first, and what is behind it?", ["image/composition", "image/depth-of-field", "look/complementary-colors", "image/key-light"]],
  writing: ["What should the reader notice first?", ["writing/headline", "writing/hook-writing", "writing/unique-selling-point"]],
  sound: ["Which instrument should come forward?", ["sound/mixing", "sound/equalization"]],
  interior: ["Which one thing should people see when they enter?", ["interior/accent-wall", "visuals/focal-point", "interior/task-lighting"]] }],
["epic(?!s| and user stor| and stor)|(?<!\\bfeels? (?:more |very |so |really )?)powerful|intense|legendary", "Which moment, and what should people feel in it?", ["prompting/reference"], {
  [G]: ["Which moment, and what do the camera, the sound and the picture do in it?", ["feel/screen-shake", "feel/slow-motion", "visuals/particle-system", "feel/camera-punch"]],
  sound: ["Which instruments, and where is the loudest moment?", ["sound/crescendo", "sound/instrumentation", "sound/leitmotif"]],
  story: ["What is lost if the hero fails?", ["story/stakes", "story/climax", "story/antagonist"]],
  writing: ["What should the reader do or feel, and which fact proves it?", ["writing/hook-writing", "writing/storytelling", "writing/social-proof"]],
  image: ["Where does the camera stand, and where does the light come from?", ["image/camera-angle", "image/volumetric-light", "image/composition"]] }],
["annoying|annoys|irritating|frustrating|frustrates|painful", "When exactly, and after how many times?", ["product/pain-point", "quality/reproduction-steps"], {
  sound: ["Is it too loud, too sharp or repeated too often?", ["sound/pitch-variation", "sound/attenuation", "sound/low-pass-filter", "sound/ducking"]],
  [G]: ["At which place do players get angry, and what do they lose there?", ["design/difficulty-spike", "design/fail-state", "design/quality-of-life-improvement", "design/playtest"]],
  [W]: ["At which step, and what does the person want to do there?", ["product/pain-point", "product/usability-test", "ui/progressive-disclosure"]] }],
["weird|strange(?! (?:values?|numbers?|rows?|records?|data)\\b)|ugly|odd|awful|terrible|looks off|feels off|looks wrong", "What do you see, and what should it look like instead?", ["prompting/reference"], {
  [W]: ["What do you see: wrong places, sizes or colors?", ["look/alignment", "look/white-space", "look/complementary-colors", "look/font-pairing"]],
  [G]: ["What do you see: the shape, the light or the movement?", ["visuals/art-direction", "visuals/color-palette", "feel/easing", "visuals/z-fighting"]],
  image: ["Which part is wrong, and what should it look like?", ["image/negative-prompt", "image/inpainting", "image/style-reference"]],
  story: ["Which scene, and what does not make sense in it?", ["story/plot-hole", "story/exposition", "story/point-of-view"]],
  [E]: ["What makes it hard to change now, and what must keep working?", ["quality/refactoring", "quality/technical-debt", "quality/regression-test"]],
  sound: ["Which sound, and at which second?", ["sound/clipping", "sound/equalization", "sound/mixing"]] }],
["not too (?:much|many|long|complicated|far|spicy)|some|a few|several|many|a lot|lots|bit|slightly|short|long", "How many, or how much? Give a number.", ["prompting/constraint"]],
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
["cheap|cheaply|not (?:too )?expensive|cheaper|affordable|inexpensive|low cost|low-cost|cost effective|cost-effective", "What is the highest price, and does it include running costs?", ["finance/budget", "finance/fixed-costs", "finance/variable-costs", "prompting/constraint"]],
["team player|right person|right candidate|strong candidate|culture fit|cultural fit|self-starter", "What did this person do in a past job that would prove it?", ["people/job-description", "people/structured-interview", "people/star-method"]],
["basics|the basics|basic knowledge|basic understanding|fundamentals", "What should the person be able to do afterwards, and what do they know already?", ["teaching/learning-objective", "teaching/prior-knowledge", "teaching/curriculum"]],
["(?<=\\b(?:photos?|pictures?|images?)\\b[^.!?\\n]{0,60})(?:tasty|tastier|delicious|yummy)", "What makes it look fresh: steam, shine, crumbs or a cut? And where does the light come from?", ["image/macro-shot", "image/backlighting", "image/depth-of-field"]],
["(?<!\\b(?:photos?|pictures?|images?)\\b[^.!?\\n]{0,60})(?:tasty|tastier|delicious|yummy|flavorful|flavourful)", "Which taste should be stronger: salty, sour, sweet, bitter or savoury? Which dish do you like?", ["cooking/flavor-profile", "cooking/seasoning", "cooking/caramelization"]],
["until it's done|until it is done|until it's ready|until it is ready|until ready|when it's ready|when it is ready", "Which sign or measurement shows that it is ready?", ["agents/stop-condition", "product/definition-of-done"], { cooking: ["Which sign or temperature shows that it is ready?", ["cooking/internal-temperature", "cooking/resting"]] }],
["cozy|cosy|cozier|cosier|homely|inviting|welcoming", "What makes it feel that way: light, color, material or words?", ["look/mood-board", "prompting/reference"], { interior: ["What makes it feel that way: light, color, material or the way the furniture stands?", ["interior/ambient-lighting", "interior/color-temperature", "interior/dimmer", "look/mood-board"]] }],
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
  image: ["What should disappear from the picture: remove it, blur it or crop it?", ["image/background-removal", "image/depth-of-field", "image/negative-space"]],
  data: ["By which rule should it be sorted, and what happens to duplicates and empty values?", ["data/normalization", "data/deduplication", "analysis/data-cleaning"]],
  analysis: ["By which rule should it be sorted, and what happens to duplicates and empty values?", ["analysis/data-cleaning", "data/deduplication", "office/naming-convention"]],
  [E]: ["What makes it hard to change now, and what must keep working?", ["quality/refactoring", "quality/technical-debt", "backend/separation-of-concerns"]],
  office: ["By which rule should it be sorted, and what happens to duplicates and empty values?", ["office/naming-convention", "data/deduplication", "analysis/data-cleaning"]] }],
["user data|user info|customer info", "Which fields exactly, who may see them, and how long are they kept?", ["data/schema", "data/data-type", "data/data-retention", "security/personal-data"]],
["smart|smarter|intelligent|ai powered|ai-powered|with ai|use ai", "What goes in, what should come out, and what happens when the answer is wrong?", ["aiapps/classification", "aiapps/entity-extraction", "aiapps/evals", "aiapps/fallback"], {
  [G]: ["What should the enemy notice, decide and do?", ["threed/animation-state-machine", "design/pathfinding", "design/telegraphing", "design/behavior-tree"]] }],
["accurate|accurately|reliable|reliably|trustworthy|makes things up|made up(?! of\\b)", "How many mistakes in 100 are acceptable, and which kind of mistake is worse?", ["aiapps/evals", "prompting/success-check"], {
  [J]: ["How would a stranger notice it? Name something that can be checked.", ["prompting/success-check", "prompting/acceptance-criteria"]],
  [H]: ["How would you notice it? Name something that can be checked.", ["prompting/success-check"]],
  aiapps: ["How many wrong answers in 100 are acceptable, and where must the facts come from?", ["prompting/grounding", "prompting/hallucination", "aiapps/evals", "aiapps/golden-dataset"]],
  ml: ["How many mistakes in 100 are acceptable, and which kind of mistake is worse?", ["ml/precision", "ml/recall", "ml/test-set"]],
  prompting: ["Which source must it use, and what should it say when the source has no answer?", ["prompting/grounding", "prompting/hallucination", "prompting/fact-checking"]],
  [E]: ["Which failure must it survive, and how often may it happen?", ["backend/exponential-backoff", "backend/idempotency", "quality/regression-test"]] }],
["asap|as soon as possible|soon|urgent|urgently|when you can", "By which day and hour, and what can be left out to make it?", ["product/milestone", "product/prioritization", "product/mvp"]],
["latest|up to date|up-to-date|newest", "From which date, and which source should be checked?", ["prompting/knowledge-cutoff", "prompting/grounding", "prompting/fact-checking"]],
["blurry|blurred|blurry background", "What must stay sharp, and how soft is the rest?", ["image/depth-of-field", "image/bokeh", "image/aperture"]],
["old movie|old film|old photo|vintage|film noir", "Which years, black and white or color, and how much damage in the picture?", ["image/film-grain", "image/monochrome", "image/chiaroscuro", "image/style-reference"]],
];

/** Requests without a vague word that still leave the most important thing open: [verb, question, words]. Asked only when nothing vague was found and the prompt sets no limit. */
export const OPEN = [
  ["(?:campaign|ads?|advert\\w*)\\b(?![^]*\\b(?:audience|budget|goal|games?|missions?|quests?|levels?|d&d|dnd|dungeons?|players?|story|heroes|rpg)\\b)(?<!\\b(?:game|games|d&d|dnd|rpg|player|players|story)\\b[^]*)(?<=\\b(?:need|want|make|create|plan|write|prepare)\\b[^.!?\\n]{0,30})", "Who should see it, what should they do, and what may it cost?", ["writing/target-audience", "ui/call-to-action", "analysis/key-performance-indicator", "finance/budget"], "task"],
  ["(?:chat ?bot|assistant|bot)\\b(?![^]*\\b(?:rag|cites?|sources?)\\b)[^!?\\n]{0,40}\\b(?:answers?|answering|replies|explains?|knows|based on|questions)\\b[^!?\\n]{0,40}\\b(?:wiki|docs|documents|documentation|handbook|manual|faq|files|knowledge base)", "Which texts may it use, should it show its source, and what does it say when it finds nothing?", ["aiapps/rag", "prompting/grounding", "aiapps/guardrails", "aiapps/evals"], "task"],
  ["(?:(?:add|make|show|build|create)\\b[^.!?\\n]{0,20}\\b)?loading (?:state|indicator|spinner)", "What should people see while it loads, and after how many milliseconds?", ["ui/skeleton-screen", "frontend/layout-shift", "frontend/optimistic-update"], "software"],
  ["(?:(?:make|create|write|prepare|need|do)\\b[^.!?\\n]{0,20})?\\b(?:(?:staff|shift|duty) (?:plan|schedule|rota)|work (?:plan|schedule) for (?:my |our |the )?(?:\\w+ )?(?:staff|people|team|employees|waiters|nurses|workers))|(?:make|create|write|prepare|need|do)\\b[^.!?\\n]{0,20}\\b(?:roster|rota)\\b|(?:make |create |write )?(?:a |the )?(?:plan|organi[sz]e|schedule) (?:for )?(?:the |my |our )?(?:shifts|staff|waiters|employees)(?! (?:training|party|meeting|event|onboarding|files?))", "Which hours must be covered, how many people do you need at a time, and how many hours may each one work?", ["people/shift-schedule", "people/full-time-equivalent", "prompting/constraint"]],
  ["(?:calculate|work out|figure out|set)\\b[^.!?\\n]{0,20}\\b(?:prices?|margins?)(?! (?:label|tag|field|column|chart|list|table))(?![^]*\\b(?:javascript|typescript|python|sql|css|code|function|api|class|orders?|cart|checkout|shipping|trip|travel|holiday|colou?r|button|component|game)\\b)", "What does one piece cost you, how much should stay for you, and what do others charge?", ["finance/cost-of-goods-sold", "finance/profit-margin", "finance/break-even-point", "finance/variable-costs"]],
  ["(?<!\\b(?:handle|answer|reply to|respond to|process|sort|collect) (?:\\w+ )?)(?:write |make |draft )?(?:a |an |my |the )?complain(?:t|ing)?\\b[^.!?\\n]{0,20}\\b(?:to|about|at) (?:the |a |my |an )?(?:shop|store|seller|company|hotel|airline|landlord|bank|e-?shop)", "What happened and when, what do you want from them, and until when?", ["prompting/context", "writing/tone-of-voice", "sales/return-policy"]],
  ["(?:write|say)(?: (?:no|back|politely|sorry|the|an?|reply|answer))* (?:to|for) (?:a |an |the |this |my |our |angry |unhappy )*(?:customer|client|guest|buyer)(?!s)|(?:answer|reply|respond)(?: (?:no|back|politely|sorry))* (?:to |for )?(?:a |an |the |this |my |our |angry |unhappy )*(?:customer|client|guest|buyer)(?!s)(?! (?!and\\b|or\\b|who\\b|that\\b|about\\b|because\\b|politely\\b|with\\b|in\\b)\\w+)|(?:reply|answer|response|e-?mail|message|letter|apology)\\b[^.!?\\n]{0,20}\\b(?:to|for) (?:a |an |the |this |my |our |angry |unhappy )*(?:customer|client|guest|buyer)(?!s)|(?:customer|client|guest|buyer) (?:wants?|asks?(?: for)?) (?:to (?:return|cancel|exchange|send (?:it |them )?back)|(?:a |her |his |their )?(?:refund|money|discount|replacement|compensation))|(?:customer|client|guest|buyer) (?:got (?:the )?(?:wrong|broken|damaged)|complains?|is (?:angry|upset|unhappy))", "What does your rule say, what do you offer instead, and how should it sound?", ["writing/tone-of-voice", "sales/return-policy", "sales/service-recovery", "sales/de-escalation"], "reply"],
  ["(?:add|build|implement|write)\\b[^.!?\\n]{0,20}\\b(?:retry|retries)(?! (?:buttons?|screens?|menus?|options?))", "How many times, with which pause, and what if the first call did work after all?", ["backend/exponential-backoff", "backend/idempotency", "backend/timeout", "backend/dead-letter-queue"], "software"],
  ["clean(?:ing)? up (?:\\w+ ){0,3}(?:tables?|data|datasets?|csv|columns?|rows?|spreadsheets?|excel|export)", "Which errors are in it, and what should happen to a bad row: fix, remove or mark?", ["analysis/data-cleaning", "analysis/missing-data", "data/deduplication", "analysis/outlier"]],
  ["(?:(?:make|create|build|prepare|set up)\\b[^.!?\\n]{0,20})?\\b(?:excel|spreadsheet|google sheets?)\\b[^.!?\\n]{0,60}\\b(?:spending|expenses|budget|costs|money|income|savings)|(?:spending|expenses|budget|costs|money|income|savings)\\b[^.!?\\n]{0,40}\\b(?:excel|spreadsheet|google sheets?)", "Which columns and categories does it need, and when should it warn you?", ["office/data-validation", "office/conditional-formatting", "analysis/pivot-table", "finance/budget"]],
  ["(?:make|create|build|prepare|set up)\\b[^.!?\\n]{0,20}\\b(?:excel|spreadsheet|google sheets?)|(?:excel|spreadsheet) (?:tables?|sheets?|files?)", "Which columns does it need, what should it calculate, and what should stand out?", ["office/data-validation", "office/lookup-formula", "office/conditional-formatting", "analysis/pivot-table"]],
  ["(?:write|draft|make|prepare|create)\\b[^.!?\\n]{0,20}\\bcontracts?(?! tests?)", "What does each side deliver, when is it paid, and what happens if one side fails?", ["people/contract-clause", "finance/payment-terms", "people/termination-clause", "people/liability"]],
  ["(?:clicks?|clicked|press(?:es|ed)?(?= (?:\\w+ ){0,3}(?:button|key|link))|taps?|tapped|submits?)[^.!?\\n]{0,40}\\b(?:twice|two times|double)\\b(?=[^!?\\n]*\\b(?:two|2|twice|double|duplicates?|again|fix|bug|error|wrong)\\b)|double[- ]click\\w*[^.!?\\n]{0,40}\\b(?:two|twice|double|duplicate)", "What should the second click do, and what stops it: the page, the server or the database?", ["backend/idempotency", "ui/disabled-state", "data/unique-constraint", "quality/reproduction-steps"], "bug"],
  ["(?:type|reference|syntax|range|value|key|index|attribute|import|runtime|null ?reference|null ?pointer|argument)(?:error|exception)|cannot read propert(?:y|ies)|is not a function|is not defined|is not iterable|undefined is not|stack ?trace|unhandled (?:promise )?(?:rejection|exception)", "Which line of your code does the error name, which input causes it, and what did you expect?", ["quality/stack-trace", "quality/reproduction-steps", "quality/root-cause"], "bug"],
  ["(?:when|if|after|every time|each time|i|you|we)\\b[^.!?\\n]{0,30}\\b(?:click|press|tap|submit|open)\\w*\\b[^.!?\\n]{0,40}\\bnothing (?:really )?happens", "What should happen, what does the console show, and since which change?", ["quality/reproduction-steps", "quality/root-cause", "frontend/event-handler"], "bug"],
  ["(?:gets?|got|gives?|throws?|shows?|there is|there's|returns?|have) (?:me )?(?:an? |this |some )?(?:\\w+ )?errors?(?! (?:messages?|pages?|handling|state|log)\\b)", "What is the exact text of the error, which step causes it, and what did you expect?", ["quality/stack-trace", "quality/reproduction-steps", "quality/root-cause"], "bug"],
  ["\\b(?:apps?|pages?|(?:web)?sites?|forms?|games?|screens?)\\b (?:loses|forgets|deletes|resets|closes|jumps|flickers)\\b|\\b(?:apps?|pages?|(?:web)?sites?|servers?|builds?|pipelines?|tests?|parser|scripts?|programs?|api|database|quer(?:y|ies)|jobs?|requests?|uploads?|logins?|payments?|deploy(?:ment)?|browser|games?|code|process|service|container|import|export|sync|memory|plugin|function|editor|screen|bot|agent|hydration|player|enem(?:y|ies)|hero|characters?|cars?|units?|npcs?|ball)\\b[^.!?\\n]{0,40}\\b(?:fails|failed|crash(?:es|ed)|freezes|hangs|leaks|gets? stuck)(?! (?:the|an|my|your|his|her) exam)|\\bfails (?:in|on) (?:the )?(?:pipeline|ci|production|server)|(?:connection|connect) ?(?:econn)?refused|econn\\w+|(?:is|are|stays?|goes) (?:blank|white|empty) (?:after|when|on)|works? (?:in|on|for) [^.!?\\n]{1,30} but not (?:in|on|for)|(?:falls?|walks?|goes) through (?:the )?(?:floor|walls?|ground)|(?:is|are|gets?) logged out|duplicate key|memory grows", "Which steps cause it each time, what did you expect, and what do the logs say?", ["quality/reproduction-steps", "quality/root-cause", "quality/regression-test"], "bug"],
  ["(?:write|make|need|have|help me)\\b[^.!?]{0,40}\\b(?:essay|term paper|seminar paper)s?", "Which position do you take, how long may it be, and which evidence must be in it?", ["writing/thesis-statement", "writing/counterargument", "research/primary-source"]],
  ["(?:prepare me|help me (?:to )?prepare)(?=[^!?]*\\b(?:interview|negotiat\\w+|talk|meeting|conversation|call|date|discussion|boss|manager)\\b)", "What do you want to reach, who sits on the other side, and what is your limit?", ["prompting/context", "prompting/role-prompting", "teaching/role-play"]],
  ["help me (?:to )?(?:learn|study|understand)|learn for|study for|prepare me", "What do you know already, which topics do you need, and how many days are left?", ["teaching/prior-knowledge", "teaching/retrieval-practice", "teaching/spaced-repetition"]],
  ["review|check|look (?:at|over|through)", "Review for what: mistakes, safety, speed or style? And what should the answer look like?", ["prompting/scope", "prompting/output-format", "prompting/acceptance-criteria"]],
  ["fix|repair|solve|debug", "What happens now, what should happen, and what is the exact error text?", ["quality/root-cause", "quality/reproduction-steps", "prompting/context"], "software"],
  ["deploy|publish|release|host|install|migrate", "To which place, what may it cost, and how do you go back when it fails?", ["quality/rollback", "cloud/cost-alert", "prompting/constraint"], "software"],
  ["refactor|clean up|rewrite|restructure", "What must stay the same, and what should be easier afterwards?", ["quality/refactoring", "quality/regression-test", "prompting/scope"], "software"],
  ["add|build|create|make|implement|write|generate", "Which parts, for whom, and how will you know that it is done?", ["prompting/acceptance-criteria", "prompting/scope", "prompting/constraint"]],
  ["summari[sz]e|explain|describe|translate", "For whom, how long, and in which form?", ["prompting/output-format", "writing/target-audience", "prompting/constraint"]],
];

/** The same for a short prompt without any verb, such as "logo for flower shop", by field or group. */
export const START = {
  image: ["What should it show, in which style, and where will it be used?", ["image/style-reference", "image/aspect-ratio", "image/composition"]],
  sound: ["Where does it play, how long is it, and which mood should it have?", ["prompting/reference", "prompting/constraint", "prompting/context"]],
  look: ["What is it for, what should a visitor do there, and which page do you like?", ["ui/call-to-action", "prompting/reference", "ui/visual-hierarchy"]],
  sales: ["What happened, what does the customer want, and what do you offer?", ["prompting/context", "writing/tone-of-voice", "sales/de-escalation"]],
  people: ["Who is it about, what happened so far, and what should come out of it?", ["prompting/context", "prompting/role-prompting", "prompting/output-format"]],
  "home-and-hobbies": ["What do you have there, what may it cost, and what should the result look like?", ["prompting/context", "prompting/constraint", "prompting/success-check"]],
  "other-jobs": ["Who gets it, how long may it be, and what should they do afterwards?", ["writing/target-audience", "writing/tone-of-voice", "prompting/output-format"]],
  "": ["What should be there at the end, for whom, and how will you know that it is done?", ["prompting/context", "prompting/constraint", "prompting/acceptance-criteria"]],
};

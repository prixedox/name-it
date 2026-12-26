// Term|likely answer, other names|why it is not the same. Words outside the dictionary that people (and AIs in a blind test) give instead.
import { TERMS } from "./index.js";
import { matches } from "../core.js";
const LINES = `
Distribution|histogram|A histogram is the chart. The distribution is what it shows: how often each value occurs.
Distribution|normal distribution,bell curve,bimodal distribution|That is one shape. Distribution is the word for any shape, whether it has one hump, two or none.
Standard deviation|variance|Variance is the same spread squared, so its unit is strange. The standard deviation is in the original unit, such as minutes.
Correlation|spurious correlation|In a spurious correlation, two numbers move together only by chance or because of a third thing. Correlation is any such moving together.
Sampling bias|survivorship bias|Survivorship bias is one kind: you see only those who made it. Sampling bias is any wrong choice of whom you ask.
Segmentation|clustering|Clustering is one method, in which the computer finds the groups. Segmentation is the splitting itself, also by hand.
Statistical significance|p-value|The p-value is the number you calculate. Significance is the verdict you make from it.
Missing data|imputation|Imputation is one repair: you fill in the gaps. Missing data is the problem itself.
Causal inference|natural experiment,difference-in-differences,control group|That is one way to do it. Causal inference is the whole effort to show that one thing causes another.
Acceptance criteria|definition of done|The definition of done is the same for every task. Acceptance criteria belong to this one task.
Stop condition|definition of done|The definition of done says when the work is good. A stop condition also ends it when things go badly, for example after five tries.
Interview prompt|clarifying questions,requirements gathering|Those are the questions themselves. An interview prompt is your instruction that makes the AI ask them.
Delimiter|xml tags|XML tags are one kind of delimiter. A line of dashes or three quotation marks work too.
Structured output|json schema|The schema describes the format. Structured output is the answer that follows it.
Golden dataset|ground truth|Ground truth is the right answer to one question. A golden dataset is the whole set of questions with such answers.
Embedding|semantic similarity|Similarity is what you measure between two texts. An embedding is the list of numbers that makes it possible.
Vector database|semantic search|Semantic search is what the user does. The vector database is where it looks.
Hybrid search|keyword search|Keyword search is only one half. Hybrid search joins it with search by meaning.
Exponential backoff|retry|A retry is one more try. Exponential backoff says how long to wait before each: 1, 2, 4, 8 seconds.
Path-scoped rule|nested claude.md|A nested CLAUDE.md sits in the folder it is about. A path-scoped rule names the files it is about and can live elsewhere.
Permission rule|allowlist|An allowlist holds only what is allowed. Permission rules can also forbid something or ask first.
Pull request|code review|The review is what a colleague does with it. The pull request is your offer of the changes.
Independent review|fresh context|Fresh context is the reason why it works. The independent review is the check itself.
Camera angle|low-angle shot,worm's-eye view|That is one angle, from below. Camera angle is the name of the whole choice.
Camera movement|tracking shot,dolly shot,dolly in,push-in,orbit shot|That is one movement. Camera movement is the name of the whole choice.
Shot size|framing|Framing is everything you place in the picture. Shot size is only how much of the person you see.
Composition|framing|Framing decides what is in the picture. Composition decides how those things are arranged inside it.
Macro shot|extreme close-up|An extreme close-up shows one part, such as an eye. A macro shot makes a tiny thing, such as an ant, look very big.
Flat illustration|flat design|Flat design is a style of whole screens. A flat illustration is one picture in that style.
Flat illustration|pictogram|A pictogram is a very simple sign that stands for one thing, such as a toilet sign. A flat illustration can show a whole scene.
Chiaroscuro|low-key lighting|Low-key lighting is a dark scene with few lamps. Chiaroscuro is the strong contrast of light and dark, a word from painting.
B-roll|cutaway|A cutaway is one short shot away from the main scene. B-roll is all the extra material you cut from.
Style reference|style transfer|Style transfer repaints a finished picture. A style reference shows the look before a new one is made.
Monochrome|sepia tone|Sepia is one colour, brown. Monochrome is any single colour in light and dark shades.
Anti-aliasing|aliasing|Aliasing is the problem, the stairs on the edges. Anti-aliasing is the cure.
Light baking|lightmap|The lightmap is the finished picture of the light. Light baking is the work that makes it.
Normal map|bump map|A bump map stores only height. A normal map stores the direction of the surface, so the light looks more exact.
Tone mapping|hdr|HDR is the wide range of light in the scene. Tone mapping squeezes it onto a normal screen.
Tone mapping|overexposure|Overexposure is a problem: bright areas turn pure white and lose detail. Tone mapping helps to keep that detail on a normal screen.
Global illumination|color bleeding,colour bleeding|Colour bleeding is one effect of it: a red carpet makes the wall pink. Global illumination is all the light that bounces.
Fog|atmospheric perspective|Atmospheric perspective is the effect in nature and painting. Fog is the setting in a game engine that imitates it.
Billboard|impostor|An impostor is a picture taken from the real model. A billboard is any flat picture that always turns to the camera.
Tileset|tilemap|The tileset is the box of pieces. The tilemap is the level built from them.
Juice|game feel|Game feel is how the controls feel as a whole. Juice is the extra reaction on top: sparks, shakes and sounds.
Loot table|drop rate|The drop rate is one number in it. The loot table is the whole list of what can fall and how often.
Idle game|offline progress|Offline progress is one feature of it. An idle game is the kind of game that plays on without you.
Prestige|new game plus|New game plus starts the same story again with your equipment. Prestige takes your progress and gives a lasting bonus.
Difficulty curve|difficulty spike|A spike is one place where it suddenly gets hard. The curve is the whole way from start to end.
Rubber banding|catch-up mechanic|A catch-up mechanic is any help for those behind. Rubber banding adjusts speed or difficulty automatically, by how far apart the players are.
Metroidvania|ability gating|Ability gating is one door that opens only with a new skill. A Metroidvania is a game built from such doors.
Recovery frames|whiff punish|A whiff punish is what the opponent does with your weak moment. Recovery frames are that moment.
Follow-through|secondary motion|Secondary motion is any movement caused by the main one, such as hair bouncing during a run. Follow-through continues after the main move stops.
Onboarding|tutorial|A tutorial explains step by step. Onboarding is the whole first experience, which may teach without a word.
Ducking|sidechain compression|Sidechain compression is the tool. Ducking is the result: the music goes down when somebody speaks.
Tempo|bpm|BPM is the unit, beats per minute. Tempo is the speed itself.
Stem|stem separation|Stem separation takes a finished song apart. A stem is one of the parts.
Equalization|frequency masking|Masking is the problem, when two sounds cover each other. Equalization is the tool that makes room.
Foreshadowing|setup and payoff|Setup and payoff is the whole pair: something is shown, then it matters later. Foreshadowing is only the early hint.
Foreshadowing|dramatic irony|In dramatic irony the audience knows more than the hero. Foreshadowing only hints, and you understand it later.
Inciting incident|call to adventure|The call to adventure is a step of the hero's journey, which the hero can refuse. The inciting incident is any event that starts the story.
World-building|lore|Lore is the history and legends you invent. World-building is the work of inventing them, with the rules and places too.
Call to action|primary button|The primary button is the strongest button in the design. A call to action is the invitation itself, and it can also be a sentence.
Widow|orphan|Books disagree about which is which. In design a widow is usually the lonely last word, and an orphan is a lonely first line.
Z-index|stacking context|The stacking context is the group in which layers are compared. The z-index is the number inside it.
Overflow|text truncation|Truncation is one solution, which cuts the text. Overflow is what happens when content does not fit.
Overflow|horizontal overflow|Horizontal overflow is one direction: the content is too wide. Overflow is the general word, for content too wide or too tall.
Elevation|drop shadow|The shadow is the means. Elevation is the idea: how high above the page a thing seems to be.
ARIA label|accessible name|The accessible name is what the screen reader says. The ARIA label is one way to give it.
Type scale|typographic hierarchy|The hierarchy says what is more important. The type scale is the row of sizes you use for it.
Internationalization|localization|Localization makes the German version. Internationalization prepares the app so that any version can be made.
CORS|same-origin policy|The same-origin policy is the browser's ban. CORS is how a server allows an exception.
Local storage|cookie|A cookie travels to the server with each request. Local storage stays in the browser.
Semantic HTML|keyboard accessibility|Keyboard use is one thing you gain. Semantic HTML is the choice of the right tags.
Permission prompt|permission priming|Priming is your own screen before it, which explains why. The permission prompt is the question from the system.
Universal link|url parameter|A parameter is a detail at the end of an address. A universal link is an address that opens the app.
Event-driven architecture|publish-subscribe,pub/sub|Publish-subscribe is one way to pass the news. Event-driven architecture is a whole system built on such news.
Reverse proxy|api gateway|An API gateway also counts, limits and checks API calls. A reverse proxy is any server that stands in front and passes requests on.
Duplication|dry,single source of truth|That is the cure: say each thing in one place. Duplication is the problem.
Coupling|breaking change|A breaking change is one change that harms others. Coupling is the reason why it can.
Race condition|lost update|A lost update is one possible harm. A race condition is any bug that depends on who comes first.
Optimistic locking|lost update|The lost update is the problem. Optimistic locking prevents it.
Eventual consistency|replication lag|The lag is the delay itself. Eventual consistency is the promise that all copies will agree after it.
Many-to-many relationship|junction table,join table|The junction table is how you store it. The relationship is the fact: a student has many courses, a course has many students.
Enum|check constraint|A check constraint can hold any rule, such as "over zero". An enum is a fixed list of allowed values.
Aggregation|group by|GROUP BY is the command that makes the groups. Aggregation is the calculation, such as a sum for each group.
Transaction|atomicity|Atomicity is the quality "all or nothing". The transaction is the group of steps that has it.
Replication|read replica|A read replica is one copy, only for reading. Replication is the copying.
Primary key|unique identifier|A unique identifier can be any number that does not repeat. The primary key is the one the table has chosen.
Database index|full table scan|A full table scan is what happens without it: the database reads every row.
Encryption at rest|full-disk encryption|Full-disk encryption is one way. A single file or column can be encrypted at rest too.
Insecure direct object reference|broken access control|Broken access control is the whole family. This member of it is the one where you change a number in the address.
Password hashing|salted hash|The salt is a random addition, so that two equal passwords look different. Hashing is the one-way scramble itself.
Graceful shutdown|connection draining|Draining is one part: no new requests, finish the old ones. A graceful shutdown also saves the work and closes files.
Load test|stress testing,stress test|A stress test goes on until something breaks. A load test checks the traffic you expect.
Observability|monitoring|Monitoring watches for problems you know. Observability lets you ask about those nobody expected.
Observability|distributed tracing|Distributed tracing follows one request through many services. It is one source of data. Observability also uses logs and metrics.
Backup and restore|snapshot|A snapshot is one copy at one moment. The restore is the half that people forget to test.
Service level objective|sla,service level agreement|The SLA is a contract with a penalty. The objective is your own target, usually a stricter one.
Cost alert|spending cap|A cap stops the service. An alert only tells you.
Subject line|open rate|The open rate is what you measure. The subject line is what changes it.
Copy editing|proofreading|Proofreading is the last look for typos. Copy editing comes earlier and also repairs style and unclear sentences.
Income statement|cash flow forecast|The forecast says when money will come and go. The income statement says whether you earned in the past period.
Burn rate|runway|The runway is how many months are left. The burn rate is how much disappears each month.
Markup|gross margin|Both use the same profit. Markup divides it by the cost, margin by the price.
Balance sheet|equity|Equity is one part of it: what is left after the debts. The balance sheet shows everything.
Return on investment|return on ad spend|Return on ad spend compares sales with the cost of adverts only. Return on investment compares profit with any cost.
Data anonymization|data masking|Masking hides part of the data, and the original often still exists. After anonymization nobody can find the person again.
Intellectual property|copyright|Copyright is one kind. Trademarks, patents and trade secrets are others.
Compliance|compliance audit|The audit is one check. Compliance is keeping the rules every day.
Knowledge base|faq|An FAQ is one page of common questions. A knowledge base is a searchable collection of many articles.
Knowledge base|wiki|A wiki is a site whose pages many users can edit. A knowledge base is any organized collection of help articles, whoever writes it.
Canned response|auto-reply|An auto-reply goes out by itself. A person chooses a canned response and sends it.
Decision maker|gatekeeper|The gatekeeper decides whether you get in. The decision maker says yes or no to the purchase.
Lead qualification|qualifying question|One question is a tool. Qualification is the whole judgement, whether the lead is worth your time.
Metacognition|zone of proximal development|That zone is what you can do with help but not alone. Metacognition is noticing how you learn.
Scaffolding (learning)|gradual release|Gradual release is taking the help away step by step. Scaffolding is the help.
Prioritization|triage,impact-effort matrix|That is one way to do it. Prioritization is any decision about what comes first.
Bisecting|binary search|Binary search finds a value in a sorted list. Bisecting uses the same trick to find the change that broke the program.
Static analysis|code review|A code review is done by a person. Static analysis is done by a tool that reads the code without running it.
Fallback|graceful degradation|Graceful degradation is the goal: worse, but still working. The fallback is the replacement you use for it.
Change data capture|event sourcing|In event sourcing, the events are the main record. Change data capture watches an ordinary database and reports its changes.
Migration|zero-downtime migration|That is a migration done while the site runs. Any planned change of the database structure is a migration.
Meaningful choice|moral dilemma,dilemma|A dilemma is one kind, where both options hurt. A choice has meaning when each option changes what follows.
Quest hook|side quest|The side quest is the task. The hook is the moment that makes you want it.
Keyframe|key pose|In drawn animation it is nearly the same. In software, a keyframe can hold any value, such as size or colour.
Readability|character silhouette|A clear silhouette is one way to get it. Readability is the result for the player.
`;
const byTerm = new Map(TERMS.map((t) => [t.term, t]));
export const NEAR = LINES.trim().split("\n").map((l) => { const [term, words, note] = l.split("|"); return { t: byTerm.get(term), words: words.split(","), note }; });
export const near = (t, answer) => NEAR.find((n) => n.t === t && n.words.some((w) => matches(answer, { term: w, aka: [], also: [] })))?.note ?? "";

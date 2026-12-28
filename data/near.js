// Term|likely answer, other names|why it is not the same. Words outside the dictionary that people (and AIs in a blind test) give instead.
import { TERMS } from "./index.js";
import { matches } from "../core.js";
const LINES = `
Distribution|histogram|A histogram is the chart. The distribution is what it shows: how often each value occurs.
Distribution|bimodal distribution|That is one shape. Distribution is the word for any shape, whether it has one hump, two or none.
Standard deviation|variance|Variance is the same spread squared, so its unit is strange. The standard deviation is in the original unit, such as minutes.
Correlation|spurious correlation|In a spurious correlation, two numbers move together only by chance or because of a third thing. Correlation is any such moving together.
Sampling bias|survivorship bias|Survivorship bias is one kind: you see only those who made it. Sampling bias is any wrong choice of whom you ask.
Statistical significance|p-value|The p-value is the number you calculate. Significance is the verdict you make from it.
Causal inference|natural experiment,difference-in-differences|That is one way to do it. Causal inference is the whole effort to show that one thing causes another.
Interview prompt|clarifying questions,requirements gathering|Those are the questions themselves. An interview prompt is your instruction that makes the AI ask them.
Delimiter|xml tags|XML tags are one kind of delimiter. A line of dashes or three quotation marks work too.
Structured output|json schema|The schema describes the format. Structured output is the answer that follows it.
Golden dataset|ground truth|Ground truth is the right answer to one question. A golden dataset is the whole set of questions with such answers.
Embedding|semantic similarity|Similarity is what you measure between two texts. An embedding is the list of numbers that makes it possible.
Hybrid search|keyword search|Keyword search is only one half. Hybrid search joins it with search by meaning.
Exponential backoff|retry|A retry is one more try. Exponential backoff says how long to wait before each: 1, 2, 4, 8 seconds.
Path-scoped rule|nested claude.md|A nested CLAUDE.md sits in the folder it is about. A path-scoped rule names the files it is about and can live elsewhere.
Pull request|code review|The review is what a colleague does with it. The pull request is your offer of the changes.
Independent review|fresh context|Fresh context is the reason why it works. The independent review is the check itself.
Camera angle|low-angle shot,worm's-eye view|That is one angle, from below. Camera angle is the name of the whole choice.
Camera movement|dolly in,orbit shot|That is one movement. Camera movement is the name of the whole choice.
Shot size|framing|Framing is everything you place in the picture. Shot size is only how much of the person you see.
Composition|framing|Framing decides what is in the picture. Composition decides how those things are arranged inside it.
Macro shot|extreme close-up|An extreme close-up shows one part, such as an eye. A macro shot makes a tiny thing, such as an ant, look very big.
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
Inciting incident|call to adventure|The call to adventure is a step of the hero's journey, which the hero can refuse. The inciting incident is any event that starts the story.
World-building|lore|Lore is the history and legends you invent. World-building is the work of inventing them, with the rules and places too.
Call to action|primary button|The primary button is the strongest button in the design. A call to action is the invitation itself, and it can also be a sentence.
Widow|orphan|Books disagree about which is which. In design a widow is usually the lonely last word, and an orphan is a lonely first line.
Z-index|stacking context|The stacking context is the group in which layers are compared. The z-index is the number inside it.
Overflow|horizontal overflow|Horizontal overflow is one direction: the content is too wide. Overflow is the general word, for content too wide or too tall.
Elevation|drop shadow|The shadow is the means. Elevation is the idea: how high above the page a thing seems to be.
ARIA label|accessible name|The accessible name is what the screen reader says. The ARIA label is one way to give it.
Type scale|typographic hierarchy|The hierarchy says what is more important. The type scale is the row of sizes you use for it.
Internationalization|localization|Localization makes the German version. Internationalization prepares the app so that any version can be made.
CORS|same-origin policy|The same-origin policy is the browser's ban. CORS is how a server allows an exception.
Local storage|cookie|A cookie travels to the server with each request. Local storage stays in the browser.
Semantic HTML|keyboard accessibility|Keyboard use is one thing you gain. Semantic HTML is the choice of the right tags.
Permission prompt|permission priming|Priming is your own screen before it, which explains why. The permission prompt is the question from the system.
Event-driven architecture|publish-subscribe,pub/sub|Publish-subscribe is one way to pass the news. Event-driven architecture is a whole system built on such news.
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
Encryption at rest|full-disk encryption|Full-disk encryption is one way. A single file or column can be encrypted at rest too.
Insecure direct object reference|broken access control|Broken access control is the whole family. This member of it is the one where you change a number in the address.
Password hashing|salted hash|The salt is a random addition, so that two equal passwords look different. Hashing is the one-way scramble itself.
Graceful shutdown|connection draining|Draining is one part: no new requests, finish the old ones. A graceful shutdown also saves the work and closes files.
Load test|stress testing,stress test|A stress test goes on until something breaks. A load test checks the traffic you expect.
Observability|monitoring|Monitoring watches for problems you know. Observability lets you ask about those nobody expected.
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
Decision maker|gatekeeper|The gatekeeper decides whether you get in. The decision maker says yes or no to the purchase.
Lead qualification|qualifying question|One question is a tool. Qualification is the whole judgement, whether the lead is worth your time.
Prioritization|impact-effort matrix|That is one way to do it. Prioritization is any decision about what comes first.
Bisecting|binary search|Binary search finds a value in a sorted list. Bisecting uses the same trick to find the change that broke the program.
Static analysis|code review|A code review is done by a person. Static analysis is done by a tool that reads the code without running it.
Fallback|graceful degradation|Graceful degradation is the goal: worse, but still working. The fallback is the replacement you use for it.
Change data capture|event sourcing|In event sourcing, the events are the main record. Change data capture watches an ordinary database and reports its changes.
Migration|zero-downtime migration|That is a migration done while the site runs. Any planned change of the database structure is a migration.
Meaningful choice|moral dilemma,dilemma|A dilemma is one kind, where both options hurt. A choice has meaning when each option changes what follows.
Keyframe|key pose|In drawn animation it is nearly the same. In software, a keyframe can hold any value, such as size or colour.
Readability|character silhouette|A clear silhouette is one way to get it. Readability is the result for the player.
Underfitting|undertraining|Too little training is only one possible cause. A model that is too simple stays weak however long it learns.
Class imbalance|biased data, bias|Bias means that the data show the world wrongly. Here the data can be right, but one group is much bigger than the other.
Cross-validation|bootstrapping|Bootstrapping draws many random samples, and the same item can come more than once. Here the data are split into parts that take turns.
Decision tree|random forest|A random forest is many trees that vote together. This word means one single tree.
Neural network|deep learning|Deep learning is the field that uses networks with many layers. The word here is the model itself, and it can also be small.
Hyperparameter|model parameter|The model finds its parameters by itself during training. This is a setting that a person chooses.
Learning rate|number of epochs, epochs|Epochs count how many times the model goes through all examples. This says how big each correction is.
Accuracy|f1 score|The F1 score joins precision and recall into one number. This is simply the share of all answers that are right.
Data augmentation|synthetic data|Synthetic data can be made completely new, for example by a simulation. Here you change real examples that you already have.
Confusion matrix|correlation matrix|A correlation matrix shows how strongly pairs of columns go together. This table compares predicted and real classes.
Literature review|annotated bibliography|An annotated bibliography is a list with a note under each source. A review joins the sources into one connected text.
Abstract|introduction|The introduction leads into the topic and the question. This short text sums up the whole paper, with the results.
Control group|treatment group, experimental group|That group gets the thing you test. This group does not get it, so that you can compare.
Placebo|placebo effect|The effect is the improvement that people feel. This word is the empty pill or treatment itself.
Primary source|secondary source|A secondary source writes about the original later. A diary from the war is primary, and a history book about it is secondary.
Null hypothesis|alternative hypothesis|The alternative says that there is an effect. This one says that there is none.
Longitudinal study|cross-sectional study|A cross-sectional study measures people at one point in time. This one comes back to the same people again and again.
Reproducibility|replicability|In many fields replicability means a new study with new data finds the same thing. Here the same data and code give the same result.
Randomized controlled trial|clinical trial|A clinical trial is any planned test of a treatment on people, and some have only one group. Here chance divides people into groups.
Microcontroller|microprocessor, cpu|A microprocessor needs separate memory and other chips around it. This chip has the processor, memory and pins together.
Microcontroller|arduino|An Arduino is a whole ready board with software. The chip on that board is the thing we ask for.
Breadboard|circuit board, pcb|On a circuit board the parts are usually soldered and stay there. Here you push them into holes and can pull them out again.
Resistor|capacitor|A capacitor stores a little electric charge. This part limits the current.
Sensor|actuator|An actuator does something, for example it moves or heats. This part only measures.
Servo motor|stepper motor|A stepper motor turns in small equal steps and usually does not check where it is. This one measures its position and corrects it.
Soldering|welding|Welding melts the parts themselves. Here only the added metal melts, and the parts stay solid.
Filament|resin|Resin is a liquid that another type of printer hardens with light. This is a solid plastic thread.
Slicer|cad software, cad|In CAD you draw the model. This program takes the finished model and prepares it for the printer.
Slicer|g-code|G-code is the file with commands for the printer. This is the program that writes the file.
Clearance|tolerance|Tolerance is how much a size may differ from the plan. This is the space left on purpose between two parts.
Overhang|bridging|A bridge is printed through the air between two points that hold it. This part is held on one side only.
Floor plan|blueprint|A blueprint can be any technical drawing of a building, also of its front or its pipes. This one shows the rooms from above.
Task lighting|accent lighting|Accent lighting shows off a thing, such as a picture on the wall. This light helps you to do some work.
Grout|tile adhesive|The adhesive is under the tile and holds it on the wall. This filling is between the tiles.
Grout|silicone, caulk|Silicone stays elastic and is used in corners and around the bath. This filling gets hard and is used between tiles.
Baseboard|crown molding|Crown molding runs along the top of the wall, at the ceiling. This strip is at the floor.
Drywall|plaster|Plaster is a wet mass that is spread on the wall and dries there. This comes as finished boards.
MDF|plywood|Plywood is made of thin sheets of wood glued on top of each other. This board is made of fine wood fibres.
MDF|chipboard, particle board|Chipboard is pressed from larger wood chips and has a rough inside. This board is made of fine fibres and is smooth.
Veneer|laminate|Laminate usually has a printed picture of wood under a plastic layer. This is a thin sheet of real wood.
Load-bearing wall|partition wall|A partition wall only divides rooms. This one also carries the weight above it.
Color temperature|lumens, light output|Lumens say how much light a lamp gives. This says if the light looks warm or cool.
Simmer|boil, boiling|Boiling means many big bubbles at full heat. Here the liquid stays just below that, with small bubbles.
Simmer|poaching, poach|Poaching is even gentler, with almost no bubbles, for soft food such as eggs or fish.
Sauté|deep-frying, deep fry|In deep-frying the food swims in hot oil. Here there is only a little fat in the pan.
Dice|mince, chop|Chopped pieces can have any shape, and minced ones are tiny. Here you want equal cubes.
Marinade|spice rub|A spice rub is a mix of spices without liquid that you press onto the food. This one is liquid.
Seasoning|garnish|A garnish decorates the finished plate. This changes the taste of the food.
Blanching|parboiling|Parboiling cooks the food about halfway, and it is finished later in another way. This is shorter and ends in ice water.
Roux|slurry, cornstarch slurry|A slurry is starch mixed with cold water. This is flour cooked in fat.
Braising|stewing, stew|In a stew small pieces are covered with liquid. Here it is often one large piece with only a little liquid.
Folding|whisking, whipping|Whisking is fast and beats air into the mass. This is slow and protects the air that is already there.
Yield|serving size|The serving size is the amount for one person. This says how much the whole recipe makes.
Warm-up|stretching|Stretching can be one part of it. The whole thing also raises the heart rate with easy movement.
Compound exercise|isolation exercise|An isolation exercise works mainly one muscle at one joint. This one uses several joints at once.
Range of motion|flexibility|Flexibility is an ability of your body. This says how far a joint really moves, also in one exercise.
Cadence|pace|Pace is the time you need for one kilometre. This counts steps or turns in one minute.
Superset|drop set|In a drop set you do the same exercise again at once with less weight. Here you change to another exercise.
Hypertrophy|strength training|Strength training is the activity. This word names one result of it, bigger muscles.
Deload|rest day|A rest day is one day without training. This is usually a whole week in which you train, but more easily.
Training volume|training intensity|Intensity says how heavy or hard the work is. This says how much work you do in total.
Eccentric phase|concentric phase|In the concentric phase the muscle gets shorter, usually when you lift. This is the other half, usually when you lower.
Depreciation|amortization|Amortization is usually used for things you cannot touch, such as a licence, or for paying off a loan. This is for machines, cars and buildings.
Invoice|receipt|A receipt proves that somebody has paid. This paper asks for the payment.
Compound interest|simple interest|Simple interest is counted only from the first amount. Here you also earn interest on the earlier interest.
Liquidity|solvency|Solvency asks if a company can pay all its debts in the long run. This asks how fast it can get cash.
Capital expenditure|operating expense, opex|Operating expenses are daily costs such as rent and wages. This is money for things that serve for years.
Net income|gross profit|Gross profit is sales minus only the direct cost of the goods. Here all costs and taxes are already taken away.
EBITDA|operating income, ebit|There depreciation and amortization are already taken away as costs. Here they are not.
Cost of goods sold|overhead, overheads|Overheads are general costs such as the office or the accountant. This is the direct cost of the things you sold.
VAT|sales tax|A sales tax is usually charged once, when the final customer buys. This tax is collected at every step from maker to shop.
Job description|job advert, job posting|An advert wants to attract people to the job. This text says what the person in the position does.
Cover letter|cv, resume|A CV is a list of your jobs and schools. This letter says why you want this job and fit it.
Mentoring|coach|A coach usually works on one goal and asks questions. Here an experienced person shares their own knowledge for a longer time.
Employee turnover|employee retention|Retention says how many people stay. This says how many leave.
Trademark|patent|A patent protects an invention. This protects a name or a logo.
Conflict mediation|arbitration|An arbitrator decides who is right. Here the helper decides nothing, and the two sides find the agreement.
Delegation|outsourcing|Outsourcing gives work to another company. Here you usually give a task to somebody in your own team.
Lead|prospect|In many firms a prospect was already checked and fits. This is anybody who might become a customer.
Sales pipeline|sales funnel|A funnel shows how many people remain after each step. This shows the open deals and the stage of each one.
Quote|estimate|An estimate is a rough guess, and the price can still change. This is an exact offer that is usually fixed for some time.
Commission|bonus|A bonus can be paid for many reasons, for example a good year. This is a share of what you sold.
Referral|testimonial|A testimonial is a quote from a happy customer that you publish. Here the customer sends you a new customer.
Curriculum|syllabus|A syllabus usually covers one course. This covers a whole programme or school.
Concept map|mind map|A mind map grows from one topic in the middle, usually without words on the lines. Here the lines say how the ideas are related.
Mnemonic|acronym|An acronym is a word from first letters, and it is only one kind of memory trick. A rhyme or a picture can help too.
Flipped classroom|blended learning|Blended learning is any mix of online and classroom teaching. Here the order is changed: new content at home, practice at school.
Antagonist|villain|A villain is a bad person. This can also be a good person, or a storm, that stands against the hero.
Flashback|flash-forward|A flash-forward jumps into the future. This scene goes back to the past.
Cliffhanger|open ending|An open ending leaves questions for the reader forever. This stops at a tense moment, and the next part goes on.
Motion capture|rotoscoping|In rotoscoping an artist draws over a film, picture by picture. Here a system records the movement as data.
UV unwrapping|texturing|Texturing puts colors and pictures on the model. This step comes before it and makes the surface flat.
Reverb|echo, delay|An echo is a repeat that you hear separately. Here many reflections flow together into one long tail.
Tempo|rhythm|Rhythm is the pattern of long and short notes. This is only the speed.
Melody|harmony|Harmony is several notes that sound at the same time. This is one note after another.
Splash screen|loading screen|A loading screen can come at any time, for example between two levels of a game. This one appears only when the app starts.
Reverse proxy|forward proxy|A forward proxy stands in front of the users and goes out to the internet for them. This one stands in front of the servers.
Region|availability zone|A zone is one separate part inside it, with its own data centers. This is the whole area, for example Frankfurt.
Carousel|image gallery, gallery|A gallery often shows many pictures at once. Here you see one or a few, and you swipe to the next.
Truncation|text wrapping, line wrap|Wrapping moves the rest of the text to the next line. Here the rest is cut off and not shown.
`;
const byTerm = new Map(TERMS.map((t) => [t.term, t]));
export const NEAR = LINES.trim().split("\n").map((l) => { const [term, words, note] = l.split("|"); return { t: byTerm.get(term), words: words.split(","), note }; });
export const near = (t, answer) => NEAR.find((n) => n.t === t && n.words.some((w) => matches(answer, { term: w, aka: [], also: [] })))?.note ?? "";

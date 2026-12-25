// Term A|Term B|how to tell them apart|a case for A|a case for B
import { TERMS } from "./index.js";
const LINES = `
Authentication|Authorization|The first asks who you are, the second what you may do.|The app must check that this visitor really is Eva.|Eva is signed in, but must not open the admin page.
Encryption at rest|Encryption in transit|Resting data lies on a disk, data in transit travels over a network.|Somebody steals the disk with the customer files, and must not be able to read them.|Somebody listens on the cafe wifi while the customer sends a form.
Encryption in transit|End-to-end encryption|In transit, the server in the middle can still read it. End to end, only the two people can.|Our server may read the messages, but nobody on the network may.|Not even our own company may be able to read the chat.
Cross-site scripting|CSRF|One runs foreign code in your page. The other uses your signed-in browser to send a request.|A comment contains code, and it runs for everyone who reads it.|A foreign page quietly submits a transfer form while you are signed in to the bank.
CSRF|SSRF|The letters say who is tricked: C is the visitor's browser (cross-site), the double S is your server.|A signed-in user visits a bad page, and their browser changes their password.|Someone enters an internal address in "load image from URL", and our server fetches it.
Replication|Sharding|Copies of everything, or a different part on each server.|Three servers each hold all the data, so one may fail.|Customers A to M live on one server, N to Z on another.
Sharding|Partitioning|Both split data. Shards sit on different servers, partitions can stay in one database.|One server cannot hold all users any more, so they are divided among four.|The orders table is divided by month inside the same database.
View|Materialized view|A view runs its query each time. A materialized one stores the result.|I want a saved query that always shows current rows.|The report takes 40 seconds, so calculate it at night and read the stored result.
Primary key|Foreign key|Primary identifies its own row, foreign points to a row in another table.|Every customer needs one number that is never repeated.|Each order must point to a customer who exists.
Horizontal scaling|Vertical scaling|More machines, or a bigger machine.|Add three more servers of the same size.|Move the database to a server with twice the memory.
Concurrency|Race condition|The first is many things in progress at once. The second is the bug when their order matters.|The server should handle 200 requests at the same time.|Two people buy the last ticket in the same second, and both get it.
Race condition|Deadlock|In a race both go ahead and the result is wrong. In a deadlock nobody moves.|Two withdrawals read the same balance, and one is lost.|Job A waits for B, B waits for A, and both hang forever.
Polling|Webhook|You ask again and again, or they call you when it happens.|Our app asks the payment company every 10 seconds if the money came.|The payment company calls our address once the money came.
WebSocket|Server-sent events|Both sides talk, or only the server talks.|Players send moves and receive moves over one open connection.|The page only listens for new share prices.
Rate limiting|Exponential backoff|The server limits callers. The caller waits longer and longer.|Our API should accept at most 100 calls a minute from each user.|After each failure, our script should wait 1, 2, 4, then 8 seconds.
Authentication|Two-factor authentication|One proof of who you are, or two of different kinds.|The visitor must prove who they are before they see their account.|After the password, also ask for a code from the phone.
Docker image|Container|The image is the packed template. The container is a running copy of it.|Build one package that we can start on any server.|Restart the running copy that ran out of memory.
Unit test|Integration test|One small part alone, or several parts together.|Check that the price function rounds correctly, with nothing else involved.|Check that saving an order really writes into the database.
Smoke test|Regression test|A quick look whether it runs at all, or a guard against an old bug.|After the release, just check in a minute that the main pages open.|Last month's rounding bug must never return unnoticed.
Load test|Profiling|One tests how much traffic it survives. The other finds where time is spent.|Does the shop survive 5,000 visitors at once?|The export takes 9 seconds. Which function eats them?
Canary release|Blue-green deployment|A few users first, or everybody switched between two full copies.|Give the new version to 2% of users and watch the errors.|Prepare the new version beside the old one and switch all traffic at once.
Rollback|Feature flag|One returns the whole old version. The other switches one feature off.|The release is broken, so put yesterday's version back.|Hide only the new search without a new release.
Refactoring|Regression test|One changes the code but not the behaviour. The other checks the behaviour.|Clean up this file, and it must do exactly the same as before.|Add a check that fails if the fixed bug comes back.
Root cause|Reproduction steps|Why it happens, or how to make it happen.|Do not patch the symptom, find out why the total is wrong.|Write what to click so that the error appears every time.
Modal|Popover|A modal blocks the page. A popover is a small panel you can ignore.|Nothing else may be clicked until the user confirms the deletion.|A small colour picker opens next to the button, and the page stays usable.
Tooltip|Popover|A tooltip is a short hint on hover or focus. A popover can hold buttons and fields.|When the mouse rests on the icon, show the word "Export".|Clicking the date opens a small calendar beside the field.
Toast|Modal|A toast goes away by itself, a modal waits for an answer.|Say "Saved" for three seconds, without interrupting.|Ask "Discard changes?" and wait for the answer.
Skeleton screen|Spinner|Grey shapes show what is coming, a turning wheel only says "wait".|While loading, show grey boxes where the cards will be.|Show a small turning circle inside the button.
Progress bar|Spinner|A bar shows how much is left, a wheel does not know.|Show that 40 of 100 files are uploaded.|We cannot tell how long it takes, so only show that something is happening.
Hover state|Focus state|Hover is for the mouse, focus is for the keyboard.|The card should lift when the mouse is over it.|Keyboard users must see which button they are on.
Pagination|Infinite scroll|Pages with numbers, or a list that keeps loading.|Show 20 results at a time, with "Next" and "Previous".|Load more posts when the user reaches the bottom.
Kerning|Letter spacing|Between one pair of letters, or evenly between all.|In the logo, only the A and V stand too far apart.|Spread all letters of the small heading a little.
Hue|Saturation|Which colour it is, or how strong it is.|Change the button from blue to green.|Keep it blue, but make it less vivid.
Serif|Sans-serif|Little feet on the letters, or none.|Use a book typeface with small strokes at the ends of letters.|Use a typeface with plain ends, like on road signs.
Debounce|Lazy loading|One waits until you stop, the other waits until it is needed.|Search only after the user stops typing for 300 ms.|Fetch pictures only when they come near the screen.
Server-side rendering|Static site generation|Built for each request, or built once before anyone comes.|Build the page on the server at each visit, with the user's own data.|Build all blog pages once, at release.
Flexbox|CSS grid|One direction, or rows and columns together.|Put five buttons in one row with even gaps.|Lay out a gallery with exact rows and columns.
Media query|Container query|It looks at the screen, or at the box around the element.|On screens under 600 px, hide the side menu.|The card should change when its own column is narrow, whatever the screen.
Alt text|ARIA label|Text for a picture, or a name for a control.|Describe the photo of the team for blind readers.|The button has only an x, so give it a readable name.
Native app|Progressive web app|Made for one system, or a website that can be installed.|Build it in Swift, only for iPhone.|Let people add our website to the home screen and open it without a network.
Hitstop|Slow motion|A freeze of a few frames at impact, or a longer stretch of slowed time.|Freeze both fighters for 80 ms when the sword lands.|After a perfect dodge, everything runs at 30% speed for two seconds.
Screen shake|Camera punch|Trembling in many directions, or one push and back.|The picture should tremble after the explosion.|One quick push of the picture toward the enemy on a critical strike.
Coyote time|Input buffering|A jump pressed too late still counts, or a press made too early is remembered.|The player ran off the edge and pressed jump 80 ms later. Let it work.|The player pressed jump just before landing. Do it on landing.
Anticipation|Follow-through|Before the action, or after it.|Before the jump, the character bends the knees.|After the stop, the cloak keeps swinging.
Attack windup|Recovery frames|Before the hit, or after it.|The boss lifts the axe, so the player has time to dodge.|After a missed blow, the player cannot move for a moment.
Hitbox|Invincibility frames|Where you can be hit, or when you cannot.|Bullets hurt the ship although they only touch the wing tip.|After damage, nothing may hurt the player for one second.
Hit flash|Hit reaction|A colour, or a movement.|The enemy turns white for two frames when damaged.|The enemy staggers back when damaged.
Core loop|Meta progression|What you repeat within the play, or what you keep between runs.|Fight, loot, upgrade, fight again.|After death you keep the unlocked weapons.
Fail state|Soft lock|You lose and are told so, or you are stuck and nobody tells you.|At zero health, show the defeat screen.|The key fell into the lava, and the game goes on without any way to finish.
Power creep|Snowballing|New content outgrows old, or the leader grows within one match.|Every new card is stronger than last year's.|Whoever wins the first fight wins the whole match.
Snowballing|Rubber banding|The leader runs away, or the game pulls the last one back.|The first kill gives gold, which gives more kills.|The last car gets a little faster.
Greyboxing|Vertical slice|The shape of a level without art, or a small part with everything finished.|Build the level from plain cubes to test the distances.|Finish one short level with final art, sound and interface.
Bloom|Rim light|Bright things glow, or a bright edge separates the figure.|The neon sign should have a soft shine around it.|The hero gets lost in the dark. Draw a thin bright line around the body.
Normal map|Texel density|Fake bumps, or how sharp the picture on the surface is.|The flat wall should look as if the bricks stick out.|The crate is sharp and the wall beside it is blurry.
Rigging|Skinning|Building the bones, or tying the surface to them.|The model needs a skeleton and controls for the animator.|The skeleton is ready, but the elbow of the mesh does not follow it.
Foreshadowing|Red herring|A true hint, or a false one.|Hint early on at what really happens in the end.|Lead the reader to suspect the wrong person.
Subtext|Exposition|What is meant but not said, or facts explained directly.|They talk about the weather, but it is clear that they are breaking up.|The reader must learn how the war began.
Reverb|Pitch variation|How the room answers, or how high the sound is.|Footsteps should sound as if in a big empty church.|The same footstep sample repeats and gets boring. Make each a bit higher or lower.
Depth of field|Focal length|What is sharp, or how wide the lens sees.|Only the eyes should be sharp, everything else blurred.|Use a 24 mm lens, so that the whole room fits.
Inpainting|Outpainting|Change something inside the picture, or extend it beyond the edge.|Replace the cup on the table and leave the rest.|Make the square picture wide by adding more sky at the sides.
Constraint|Acceptance criteria|A limit on how it is made, or a test of whether it is done.|Do not add any new library.|It is done when the form rejects an empty email and saves a correct one.
Constraint|Scope|What the solution must respect, or which parts it touches.|The page must load under one second.|Change only the checkout page.
Context|Few-shot examples|Background facts, or finished samples to copy.|Our customers are nurses, and they read this on a phone at night.|Here are three finished product names. Continue in the same pattern.
RAG|Fine-tuning|Look it up when asked, or train it in beforehand.|The bot should find the paragraph in our manual, and then answer.|Train the model further on 5,000 of our own replies, so it keeps the style.
Hallucination|Grounding|The problem, or the cure.|The answer cites a law that does not exist.|Every claim must come with a quote from the attached file.
Hook|Skill|It runs by itself at a fixed moment, or it is knowledge loaded when needed.|Run the formatter after each edit, without asking anybody.|Write down how we make release notes, and load it only for that job.
Subagent|Handoff document|A helper working now, or a note for whoever comes next.|Send a helper to read 40 files and return only a summary.|I am ending for today. Write down what is done and what is next.
Correlation|Causal inference|They move together, or one is shown to make the other happen.|Sales and temperature rise together.|Did the discount bring the sales, or would they have come anyway?
Median|Outlier|The middle value, or the strange one.|Two managers earn millions. What does the person in the middle earn?|One order is 400 times larger than all others.
Vanity metric|North star metric|It looks good but decides nothing, or it leads all decisions.|We celebrate 50,000 downloads, although nobody opens the app.|The whole company watches one number: lessons finished per week.
Retention|Churn|Those who stayed, or those who left.|How many of the January users are still here in March?|How many subscribers cancelled this month?
Profit margin|Markup|Share of the selling price, or addition to the cost. Cost 50, price 100: 50% and 100%.|What part of each 100 Kč of sales is left to us?|We buy for 40 and add 60% on top.
Fixed costs|Variable costs|The same every month, or growing with each piece sold.|The rent is due even if nobody comes.|Each cake we sell needs flour and a box.
Accounts receivable|Accounts payable|They owe us, or we owe them.|Three customers have not paid their invoices.|We have to pay the supplier by Friday.
Balance sheet|Income statement|A photo of one day, or a film of a period.|What does the company own and owe on 31 December?|How much did we earn and spend this year?
Upsell|Cross-sell|A better version, or something else to go with it.|Offer the larger laptop instead of the small one.|Offer a bag to go with the laptop.
Wireframe|Prototype|A sketch to look at, or something to try.|Draw the screen with plain boxes, no colours.|Make a clickable trial, so that people can go through the order.
Pre-mortem|Postmortem|Before the start, or after the failure.|The launch is next month. Imagine it failed, and write why.|The site was down on Monday. Write what happened and what we change.
Roadmap|Backlog|Direction over time, or a waiting list of work.|Show the directors what comes this quarter and next.|Put this small wish on the list of things to do someday.
Formative assessment|Summative assessment|During learning, or at the end.|A two-minute quiz shows me what to explain again tomorrow.|The final exam decides the grade.
Spaced repetition|Interleaving|The same thing with time between, or different things mixed.|Repeat these words tomorrow, in three days and in a week.|Mix area, volume and angle problems in one practice.
`;
const byTerm = new Map(TERMS.map((t) => [t.term, t]));
export const PAIRS = LINES.trim().split("\n").map((l) => { const [a, b, diff, caseA, caseB] = l.split("|"); return { a: byTerm.get(a), b: byTerm.get(b), diff, cases: [caseA, caseB] }; });
export const pairsOf = (t) => PAIRS.filter((p) => p.a === t || p.b === t);

// Three or four similar words to tell apart. One line per word: Word|the one thing that sets it apart|a case that does not name any word of the group
import { TERMS } from "./index.js";
const LINES = `
Unit test|Checks one small piece alone.|Check only the function that adds tax: 100 must become 121.
Integration test|Checks that several parts work together.|Check that saving an order really writes a row into the database.
End-to-end test|Goes through the whole app like a user.|Let a robot open the shop, choose shoes, pay and wait for the confirmation.
Smoke test|A quick look whether it runs at all.|One minute after the release: does the site open, and can I sign in?

Load test|How it behaves with many users.|Let 5,000 pretend visitors come at once and watch the response times.
Benchmark|Compares speed under the same conditions.|Run both sorting functions on the same million rows and tell me which is faster.
Profiling|Finds which part of the program eats the time.|The report takes 40 seconds. Show me in which function it spends them.

Authentication|Who are you?|Check that the visitor really is Eva.
Authorization|What may you do?|Eva is signed in. May she delete this invoice?
Session|How the server remembers you between clicks.|After signing in, the site should know her for the next 30 minutes.
Single sign-on|One sign-in for many apps.|Staff should sign in once in the morning and have the mail, the calendar and the CRM open.

Encryption at rest|Protects stored data.|If somebody steals the disk, they must not read the customer files.
Encryption in transit|Protects data on its way.|Nobody on the cafe wifi may read the form while it is being sent.
End-to-end encryption|Only the two people can read it, not even the service.|Even our own company must not be able to read the chat messages.
Password hashing|A one-way scramble that nobody turns back.|Store the sign-in secrets so that even we can only compare them, never read them.

Cross-site scripting|Foreign code runs in your page.|A comment contains a script, and it runs for everyone who opens the page.
SQL injection|Foreign text becomes a command for the database.|Someone types a quotation mark and a command into the search field, and the customer table is gone.
CSRF|A foreign page uses your signed-in browser.|While you are signed in to the bank, a page in another tab quietly sends a payment form.
SSRF|Your server is tricked into opening an address.|In "load image from URL", someone enters an internal address, and our own server opens it.

Session|The server keeps the notes about you.|The browser has only a number, and everything about the user lies on the server.
JWT|A signed card you carry with you.|The server keeps nothing. Every request brings a signed note that says who it is.
OAuth|You let one app into another without your password.|The printing service may see your photos in Google, but it never learns your Google password.

Polling|You keep asking.|Every ten seconds the page asks: is the export ready?
Webhook|The other server calls yours when it happens.|The payment company should notify our server the moment an invoice is paid.
WebSocket|An open line in both directions.|In the chat, both sides write at any moment, and nobody has to ask.
Server-sent events|An open line in one direction, from the server.|The page only listens: new match results should flow in, and nothing goes back.

Timeout|How long you wait before you give up.|If the bank does not answer in five seconds, stop waiting.
Exponential backoff|Longer and longer pauses between tries.|Try again after 1 second, then 2, then 4, then 8.
Circuit breaker|You stop calling a broken service for a while.|After ten failures in a row, do not even call them for a minute.
Fallback|You use something else instead.|When the maps service is down, show a plain address.

Replication|The same data in several places.|Three servers should each hold all the orders, in case one dies.
Sharding|Different data on different servers.|Customers A to M go to the first server, N to Z to the second.
Partitioning|One big table cut into parts in one database.|Keep the invoices of each year in a separate piece of the table, on the same server.
Backup and restore|A copy you can go back to.|Somebody deleted the orders by mistake. We need yesterday's.

Primary key|The value that identifies each row, never empty and never repeated.|Each customer gets a number that other tables use to find them.
Foreign key|Points to a row in another table.|Each order must belong to a customer that exists.
Unique constraint|A value that must not repeat.|Two accounts must not have the same email.
Database index|Makes searching fast.|Searching by surname takes nine seconds. It should jump straight to the right rows.

View|A saved question, calculated each time.|Save this long query under a name, and always show fresh numbers.
Materialized view|A saved answer, refreshed from time to time.|The report takes a minute to calculate. The database should save its rows every night, so that we can query them like a table.
Cache|A quick copy kept near for a while.|Keep the product page in memory for five minutes, so that the database is not asked each time.

Container|A running program with all it needs.|Start three running copies of the shop, each in its own closed box.
Docker image|The packed template you start from.|Build one package of the app that starts the same way on every server.
Virtual machine|A whole computer inside a computer.|I need a complete Windows with its own system, running inside my Linux server.
Serverless function|Code that wakes only when it is called.|This bit of code runs only when a photo is uploaded, and we pay for those two seconds.

Horizontal scaling|More machines.|Two servers are not enough. On Thursday, our admin will add eight more of the same size by hand.
Vertical scaling|A bigger machine.|Give the database server twice as much memory.
Autoscaling|The number changes by itself.|Add servers when traffic grows and remove them at night, without anybody watching.
Load balancer|Divides the visitors among the servers.|We have five servers. Something must send each visitor to the one that is least busy.

Feature flag|A switch in the running app.|Turn the new checkout off in a second, without a release.
Canary release|A few users get it first.|Send the new version to 5% of the traffic and watch the errors.
Blue-green deployment|Two complete copies, and you switch between them.|Prepare the new version on a second full set of servers, then move everyone over at once.
Rollback|Back to the old version.|The release broke payments. Put back the one from yesterday.

Server-side rendering|The page is made for each request.|The server should put together the finished page each time someone asks for it.
Static site generation|The pages are made once, before anybody comes.|Build all 200 articles as ready files when we publish.
Client-side routing|The page changes without a new load.|Clicking "Orders" should change the view and the address, without asking the server for a new page.

Debounce|Waits until you stop.|Search only when the user has not typed for 300 ms.
Rate limiting|Allows only so many per minute.|Each customer may call our API at most 100 times a minute.
Lazy loading|Loads it only when it is needed.|Fetch the pictures at the bottom only when the visitor scrolls there.

Flexbox|One row or one column.|Put the logo on the left and three links on the right, in a single row.
CSS grid|Rows and columns together.|Lay out twelve photos so that they line up both across and down.
Media query|Reacts to the size of the whole browser window.|When the whole window is narrower than 600 pixels, hide the side menu.
Container query|Reacts to the size of the box it is in.|The same card should look different in a narrow side column and in the wide middle.

Tooltip|A short label on hover.|When the mouse rests on the icon, show the two words "Copy link".
Popover|A small box with content, opened by a click.|A click on the date opens a small calendar right next to it.
Modal|Blocks everything until you answer.|Nothing else may be clicked until the user decides whether to delete the account.
Toast|A short message that goes away by itself.|After saving, show "Saved" in the corner for three seconds.

Skeleton screen|Grey shapes where the content will be.|While it loads, show pale boxes in the places of the photo and the text.
Spinner|Something is going on, nobody knows how long.|Show a small turning circle while we wait for the bank.
Progress bar|How much is already done.|Show that 40 of the 100 photos have been sent.
Empty state|There is nothing here yet, and what to do.|A new user has no projects. Explain that, and offer to create the first one.

Radio button|One of a few, all visible.|Three ways of delivery, each with a small circle, and only one may be chosen.
Toggle switch|On or off, at once.|Notifications: on or off, and it takes effect right away.
Dropdown|One of many, hidden until you click.|Choose one of 30 countries from a list that opens after a click.
Combobox|A list you can also type into.|There are 4,000 cities, so the user types "Pra" and picks from what is left.

Hitstop|Time freezes for a moment on impact.|When the sword lands, everything stands still for 80 ms.
Slow motion|Time runs slower for a while.|The last blow of the fight should take three seconds instead of one.
Screen shake|The picture trembles.|When the bomb goes off, the whole view should tremble for a moment.
Hit flash|The one who was hit lights up white.|The enemy should turn white for two frames when an arrow reaches it.

Coyote time|You may still jump just after the edge.|The player pressed jump a moment after running off the cliff. Let it count.
Input buffering|A press just before landing is remembered.|The player pressed jump a moment before touching the ground. Do it on landing.
Ledge magnetism|You are pulled onto the edge.|The hero missed the platform by two pixels. Pull him up onto it.
Variable jump height|How long you hold decides how high.|A short press makes a small hop, a long one a big leap.

Anticipation|A small movement before a big one.|Before the leap, the character bends its knees.
Follow-through|What goes on moving afterwards.|The hero has stopped, but the cape swings forward for another moment.
Easing|How the speed changes on the way.|The door should start slowly, speed up and slow down before it closes.
Squash and stretch|The body changes shape.|The ball gets flat on the ground and long in the air.

Power creep|Every new thing is stronger than the old.|After three updates, nobody uses the old swords, because the new ones are all better.
Snowballing|Who leads gets an even bigger lead.|Whoever wins the first fight buys better weapons and then wins all the others.
Rubber banding|The game adjusts itself, so that nobody falls too far behind.|The last car should be a little faster and the first a little slower.
Difficulty curve|How the challenge grows.|The first ten levels are too easy, and the eleventh is impossible.

Roguelike|A new dungeon each run, and death sends you to the start.|One life, new rooms each time, and after death you begin again.
Metroidvania|One big map that opens with new abilities.|You pass a high ledge, and hours later you come back with a double jump.
Idle game|It plays on without you.|The bakery earns coins even while the phone lies in your pocket.

Bloom|A glow around bright things.|The neon sign should shine into the dark around it.
Ambient occlusion|Soft dark in corners and cracks.|Where the wall meets the floor, it should be a little darker.
Global illumination|Light that bounces and carries colour.|The red carpet should make the white wall slightly pink.
Rim light|A bright edge from behind.|The dark hero is lost in the dark cave. Draw a thin shining outline around him.

Albedo|The pure colour.|Paint only the colour of the bricks, without any light or shadow.
Normal map|Fake bumps for the light.|The flat wall should catch the light as if it had grooves, without more geometry.
Roughness|How blurred the reflections are.|The same metal should be a mirror in one place and matt in another.

Golden hour|Warm low sun.|The portrait should have warm orange light and long shadows, just before sunset.
Blue hour|The sun is down, the sky is deep blue.|The city lamps are on, but the sky is not black yet.
Overcast light|Soft light without shadows, under clouds.|A street portrait on a grey day, with no hard shadows.
Chiaroscuro|Strong light against deep dark.|One candle, half of the face in black, like an old painting.

Depth of field|How much is sharp.|Only the eyes should be sharp, and everything behind them blurred.
Focal length|The lens's millimetres: a small number sees wide, a big one sees narrow.|With 24 mm I must stand so close that her nose looks huge. Use 85 mm from further away.
Aspect ratio|The shape of the frame.|I need the picture tall for a phone, 9 to 16.
Shot size|How much of the person you see.|Show her from the waist up, not the whole body.

Foreshadowing|A quiet hint of what will come.|Long before the storm, the old sailor says that he does not like this wind.
Chekhov's gun|What you show, you must use.|If a sword hangs on the wall in the first scene, let somebody use it, or take it away.
Red herring|A false trail on purpose.|The reader should suspect the gardener, although he is innocent.
Plot hole|A mistake in the logic.|She lost the key in chapter two. In chapter five she opens the door with it, and the author never noticed.

Hallucination|The AI invents something false.|It quoted a law that does not exist.
Assumption|It silently took something for granted.|You did not say which currency, and it used euros.
Knowledge cutoff|It cannot know what came later.|It does not know the version that came out last week, after its training ended.
Slop|A lot of text without care or value.|Five smooth paragraphs, and after reading them you know nothing new.

Grounding|Answers only from the given sources.|Use only the attached manual. If the answer is not there, say so.
Citation|Says where it comes from.|After each sentence, add the page number.
RAG|First finds the right passages, then answers.|We have 9,000 documents. Before each answer, find the five best passages and give them to the model.
Fine-tuning|Trains the model on your examples.|Teach the model our style from 2,000 finished answers, so that we need not explain it each time.

CLAUDE.md|Read at the start of each session.|These six rules of the project should be known to Claude at the start of every session.
Skill|Opened only when the task needs it.|The steps for a release should be read only when somebody wants a release.
Hook|Runs by itself at a set event, such as after a file edit.|After every change of a file, the formatter must run, without Claude having to think of it.
Subagent|A helper that works in its own separate context and returns only the result.|Let somebody else read the 40 files and bring back only the conclusion.

MVP|The smallest thing people can really use.|Release only ordering and payment, and see if people buy.
Prototype|A model you try things on.|Make a clickable model of the checkout to show five people. Nothing has to be stored.
Wireframe|Boxes and lines, without design.|Draw only grey boxes: where the menu, the photo and the button will be.
Vertical slice|One small part in final quality.|Finish one level of the game completely, with final art, sound and controls.

Fixed costs|The same whatever you sell.|The rent is 30,000 even in a month without a single customer.
Variable costs|Grow with each piece.|Each cake takes flour, eggs and packaging for 60 crowns, so ten cakes take 600.
Break-even point|Where the loss ends.|How many cakes must we sell so that we are neither losing nor earning?
Profit margin|How much of the price is left for you.|A cake sells for 200, and 50 of it stays with us. What percentage is that?

Balance sheet|What you own and owe on one day.|On 31 December we have a house and stock, and we owe the bank three million.
Income statement|What you earned and spent in a period.|Did we earn more than we spent this year?
Cash flow|When the money really comes and goes.|The customers pay in March, but wages are due in January.

Upsell|A better version of the same.|The customer wants the small coffee machine. Offer the bigger one.
Cross-sell|Something else that goes with it.|The customer is buying a coffee machine. Offer cups and beans.
Price anchoring|A high first number makes the next look small.|Show the 900 plan first, so that the 300 one looks cheap.

Formative assessment|Along the way, to help.|In the middle of the lesson, find out what they have not understood yet.
Summative assessment|At the end, to judge.|In June, one big exam decides the grade.
Retrieval practice|Recalling as a way to learn.|Close the book and write down all you remember.
Spaced repetition|Coming back after longer and longer breaks.|Look at the same words tomorrow, in three days and in a week.
`;
const byTerm = new Map(TERMS.map((t) => [t.term, t]));
/** A pair and a group have the same shape for the exercise: words, one case and one line for each. */
export const SETS = LINES.trim().split("\n\n").map((g) => { const rows = g.split("\n").map((l) => l.split("|")); return { words: rows.map(([w]) => byTerm.get(w)), notes: rows.map((r) => r[1]), cases: rows.map((r) => r[2]) }; });

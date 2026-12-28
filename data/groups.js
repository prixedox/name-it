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

Overfitting|perfect on the examples it learned from, weak on new ones|The program got 99 of 100 old photos right, but only 60 of 100 new photos from the same camera.
Underfitting|weak on old and new examples, because it is too simple|The program guesses flat prices only from the number of rooms, and it is far off even for the flats it learned from.
Target leakage|an input secretly contains the answer|The program guesses who will leave the gym, and one column in its table is the date of the goodbye letter.
Model drift|it was good once, but the world has changed|The program guessed bike sales well for two years, but since the new cycle path opened it is wrong every week.

Training data|the examples the model learns from|We showed the program 5,000 photos of apples with their names, and from these it learned to tell the sorts apart.
Validation set|used again and again to choose the best version|We built six versions of the program and used the same 500 separate photos to choose the best one.
Test set|used once at the end for an honest final score|The program is finished and nothing will change, so today we open the 500 photos that nobody has touched yet.
Cross-validation|every part of the data takes a turn as the exam|We have only 200 photos, so we split them into five parts, and each part is the exam once while the other four teach.

Foley|everyday sounds recorded by hand to match the picture|Petr watches the film and walks in old boots on gravel, exactly in step with the actor.
Ambience|the quiet constant background of a place|Under the whole cafe scene we hear soft talk, cups and a distant tram, and it never stops.
Stinger|one very short piece of music for one moment|When the player finds the key, three loud trumpet notes play, and then it is quiet again.
Leitmotif|a tune that returns with one person or idea|Every time the grandmother appears in the series, the same five piano notes return, sometimes slow and sometimes fast.

Equalization|changes how strong low, middle and high tones are|The guest on the recording sounds dull, so Jana makes the high tones a little stronger and the deep ones weaker.
Compression (audio)|brings loud and quiet parts closer together|The speaker whispers and then shouts, so Jana makes the difference between the two smaller.
Reverb|makes the sound seem to be in a larger room|The song was recorded in a small wardrobe, but Jana wants it to sound as if it were sung in a church.
Panning|places the sound between the two speakers|Jana wants to hear the guitar more from one side and the piano more from the other.

Rigging|builds the skeleton and controls inside the model|The model of the dog is finished, but it has no bones yet, so nobody can bend its legs.
Skinning|decides which bone moves which part of the surface|The dog has bones, but when it lifts a leg, a piece of its belly moves with it.
Keyframe|one pose that the animator sets at one time|Eva puts the dog's paw on the floor at second 1 and in the air at second 2, and the computer does the rest.
Motion capture|records the movement of a real body|An actor in a suit with small markers climbs a ladder, and the giant in the game then climbs in the same way.

Extrusion|pulls a flat face out to give it depth|Tomas draws the flat outline of a house and pulls it up 3 metres, and he has a block.
Bevel|cuts or rounds a sharp edge|The table model looks fake because its edges are as sharp as a knife, so Tomas makes them slightly round.
Boolean operation|uses one shape to cut or join another|Tomas pushes a cylinder through a wall and takes its shape away, so a round window stays.
Subdivision surface|splits all faces to make the whole form smooth|Tomas edits a rough pillow of 24 faces, and the computer shows it soft and round with thousands of them.

Cold start|the app opens slowly, because nothing is in memory|After the phone is turned on, the first opening of the map takes 6 seconds, and later openings take only one.
App not responding|the app is open but does not react|Lucie taps Save five times, nothing on the screen moves, and the phone asks if she wants to wait or close it.
Process death|the system quietly ends the app in the background|Lucie writes half a message, takes a long video with the camera, and when she comes back, the message is empty.
Crash report|a record that tells developers where the app failed|The app closed on 40 phones last night, and in the morning the team reads which line of code was the cause.

Staged rollout|users get the new version in growing groups|On Monday 5 percent of users get the new version, on Wednesday 20 percent, and on Friday everybody.
Forced update|the old version stops working until you install the new one|The bank app shows only one screen: install the new version, or you cannot continue.
Over-the-air update|The device gets the new version wirelessly, without a cable.|At night the car downloads its new software from the maker through home Wi-Fi, without a cable or a visit to a garage.
Beta testing|a small group tries it before the official release|Before the app is in the shop for everybody, 30 volunteers use it for two weeks and write down what is wrong.

Kerning|the space between two particular letters|On the shop sign only the A and the V stand too far apart, and all the other letters look fine.
Letter spacing|the space between all letters of a text|The small title in capitals is hard to read, so every letter in it gets a little more room on both sides.
Line height|the vertical distance between lines|The rows of the recipe nearly touch each other, so we move them further apart from top to bottom.
Line length|how many characters fit in one row|On the wide monitor each row of the article has 160 characters, and readers get lost on the way back.

Complementary colors|two colors from opposite sides of the wheel|The poster shows an orange boat on blue water, and the two colors make each other look stronger.
Analogous colors|neighbors on the wheel|The tea box goes calmly from yellow through yellow-green to green.
Neutral palette|greys and near-greys|The office website uses only white, light grey and dark grey, so that the product photos stand out.
Pastel colors|pale tones that seem mixed with much white|The baby shop uses pale pink, pale blue and pale mint on its bags.

Slogan|a short line that stands for a brand for years|The bakery has the same four words under its name on the door, the bags and the van.
Headline|the title that opens one article or ad|Above the article about the new bridge stand seven big words, and most people read nothing else.
Subject line|the title of an email in the inbox|Martin has 60 unread mails and decides from one row of text which of them he will open.
Caption|the short text that belongs to a picture|Under the photo in the newspaper there is one small line: the mayor opens the new pool on 3 May.

Jargon|words that only people in the field know|The mechanic tells Mrs. Novak three technical names for car parts, and she understands none of them.
Cliché|a phrase used so often that it is empty|The firm writes that it thinks outside the box, just like a hundred other firms.
Filler words|words you can delete without losing meaning|From the sentence 'I just really basically want to ask' we delete three words, and it says the same.
Nominalization|a verb hidden inside a noun|We change 'we made a decision to pay the bill' to 'we decided to pay the bill'.

Mean|the sum divided by the number of values|Five friends spent 1,000 crowns together, so we say 200 crowns for each, even though one of them paid only 50.
Median|the middle value of a sorted row|Nine salaries stand in a row from lowest to highest, and we take the fifth, so the rich director changes nothing.
Weighted average|some values count more than others|The big exam counts three times and the small test once, and from this the teacher gets the final grade.
Moving average|a new result for each sliding period|For each day the shop draws the result of the last seven days, so the line is smooth and weekends do not jump.

Bar chart|compares separate categories by length|We want to compare the sales of six shops in May, one long or short column for each.
Line chart|shows a change over time|We want to show how the temperature in the greenhouse went up and down during 48 hours.
Scatter plot|shows two values for each item as a point|For 80 flats we want to see if a longer way to the metro goes together with a lower price.
Pie chart|shows the parts of one whole|We want to show that rent takes half of the family money, food a quarter and all the rest a quarter.

Filter|hides rows that do not match|The table has 900 orders, and Karel wants to see only the rows from Brno for a moment.
Slicer (spreadsheet)|visible buttons that narrow a table by clicking|The boss does not know spreadsheets, so Karel puts big buttons with the names of the cities beside the table.
Conditional formatting|changes the look, but hides nothing|Karel wants all 900 orders to stay visible, but late ones should turn red by themselves.
Freeze panes|keeps some rows or columns in view while you scroll|At row 400 Karel no longer knows which column is which, because the names at the top are gone.

Lookup formula|brings a value from another table|The order has only the product number, and the price must come from the price list on the second sheet.
Conditional sum|adds only the values that match|From all payments of the year, Alena needs one total for fuel only.
IF function|returns one of two results|The cell should say 'free delivery' for orders over 1,000 crowns and '99 crowns' for the others.
Goal seek|finds the input for a wanted result|Alena wants a monthly payment of exactly 8,000 crowns and asks the sheet how much she can borrow.

Non-disclosure agreement|forbids telling secrets|Before the firm shows Adam its new engine, he signs that he will not tell anybody about it.
Non-compete clause|forbids working for a rival|Adam may not start a job in another lift company for one year after he leaves this one.
Data processing agreement|rules for a supplier who handles personal data|An outside company will send out payslips, and the contract says what it may do with the names and addresses.
Power of attorney|lets another person act for you|Adam is abroad, so his sister sells his car and signs the papers in his name.

One-on-one|a regular talk between a manager and one person|Every second Tuesday Hana and her boss talk for 30 minutes about her work, plans and problems.
Performance review|the formal evaluation of a longer period|In December the boss goes through Hana's whole year with her, gives her a rating and writes it in her file.
360-degree feedback|opinions from people all around you|Hana's boss, four colleagues and two customers fill in the same questions about how she works.
Exit interview|a talk with a person who is leaving|Hana has a new job from June, and in her last week the firm asks her why she is going.

Literature review|an overview of what others wrote about a topic|In the first chapter Ota describes what 25 earlier authors wrote about sleep and school marks.
Systematic review|finds all studies by a strict written plan|Two people search five databases with fixed words, note every paper they reject and why, and sum up the rest.
Meta-analysis|joins the numbers of many studies into one|Ota takes the results of 12 similar experiments and calculates one common number from them.
Peer review|experts check one paper before it is published|The journal sends Ota's text to two other scientists, and they return it with 14 comments.

Publication bias|studies without an effect stay unpublished|Nine teams found that the tea does nothing and put the results in a drawer, and only the tenth team got into a journal.
P-hacking|trying many analyses until one looks good|Ota tried 30 ways to count the results and wrote only about the one that looked like a success.
Preregistration|the plan is public before the data exist|In March Ota puts his exact plan on a public website, and only in April does he measure the first person.
Reproducibility|others get the same result from the same data|A colleague in Oslo gets Ota's table and code, runs it and sees exactly the same numbers.

Infill|how full the inside of the print is|The printed box is too heavy and slow to make, so we leave more air inside its walls.
Layer height|how thick each printed slice is|We can see steps on the round face of the printed figure, so we print it in thinner slices.
Support structure|extra material that holds parts in the air|The printed figure stretches its arm to the side, so a thin tower grows under the arm and is broken off later.
Bed adhesion|how well the first slice sticks to the plate|After ten minutes a corner of the print lifts up, and the whole piece starts to slide on the plate.

Pull-up resistor|gives an open input a clear high level|When nobody presses the button, the input reads 0 and 1 by chance, and we want it to read 1.
Voltage divider|makes a smaller fixed part of a voltage|The sensor sends 5 volts, but the small chip can read only 3.3 volts, so two parts in a row lower the signal.
Decoupling capacitor|covers short dips right beside a chip|The chip restarts each time it needs a little more current for a moment, so we put a tiny store of energy next to its power pins.
Flyback diode|gives the current of a coil a safe way out|Each time the small relay switches off, its coil makes a voltage spike that destroys the transistor.

Task lighting|bright light for one activity in one place|Marie cannot see well when she cuts vegetables, so she wants a lamp right above the worktop.
Ambient lighting|general light for the whole room|The living room has only one small lamp in the corner, and Marie wants soft, even light everywhere.
Color temperature|how warm or cool the white light is|The new bulb is bright enough, but its light is blue like in an office, and Marie wants it yellow like a candle.
Color rendering index|how true colors look under the lamp|Under the shop lamp the jacket looked brown, but outside in daylight Marie saw that it was dark red.

Baseboard|a strip along the bottom of the wall|There is an ugly gap between the wall and the new floor, and a narrow strip should cover it.
Wainscoting|decorative boards on the lower part of a wall|In the hall we want white wooden boards from the floor up to about one metre, and paint above them.
Backsplash|protects the wall behind the cooker or sink|Tomato sauce lands on the paint behind the cooker, so we want glass there that we can wipe.
Accent wall|one wall that looks different from the others|Three sides of the bedroom stay white, and the one behind the bed will be dark green.

Simmer|gentle cooking in liquid with small bubbles|The soup stays on low heat for two hours, and only a few small bubbles come up.
Blanching|very short boiling, then ice water|The broccoli goes into boiling water for two minutes and then straight into a bowl with ice water, so it stays bright green.
Braising|browned first, then cooked slowly with little liquid under a lid|The beef gets brown in the pot, then a glass of stock is added, the lid goes on, and it cooks slowly for three hours.
Searing|only the surface gets brown at very high heat|The steak lies in a very hot pan for one minute on each side to get a brown crust.

Deglazing|liquid loosens the brown bits in the pan|The meat is out, brown bits stick to the pan, and Pavel pours in a little wine and scrapes them off.
Reduction|water boils away, so the sauce gets thicker|Pavel lets the sauce boil without a lid until only half of it is left and the taste is strong.
Roux|fat and flour cooked together to thicken|Pavel melts butter, stirs in the same weight of flour, and then slowly adds milk.
Emulsion|tiny drops of one liquid stay in another|Pavel beats oil into lemon juice and mustard drop by drop, until they no longer separate.

Deload|a planned easier week inside a long plan|After five hard weeks in the gym, Filip lifts lighter weights for one week and then goes on with the plan.
Taper|less training just before a race|The marathon is in two weeks, so Filip runs fewer kilometres each day to stand fresh at the start.
Active recovery|easy movement instead of lying down|The day after a hard match Filip does not stay on the sofa, but goes for a slow 30-minute bike ride.
Rest interval|the break between two rounds of an exercise|Filip puts down the bar, waits 90 seconds by the clock and then lifts it again.

Interval training|hard and easy parts take turns|Sara runs fast for one minute, walks for two minutes, and does this eight times.
Circuit training|a row of different exercises, then the round again|In the hall there are eight places with eight exercises, and Sara goes from one to the next and then starts again.
Superset|two exercises in a pair without a break between them|Sara does ten push-ups and right after them ten rows with a dumbbell, and only then does she sit down.
Tempo run|one steady, hard but controlled speed|Sara runs 30 minutes without stopping, at a speed at which she can say only a few words.

Accounts receivable|customers owe us for invoices we sent|We delivered the chairs and sent the bill, but the hotel has not paid us the 40,000 crowns yet.
Accounts payable|we owe suppliers for bills we received|The bill for the wood is on our table, and we must send 15,000 crowns to the sawmill by Friday.
Accrual|the cost belongs to this month, but no bill came yet|We used electricity in December, the bill will come in February, and we still write the cost into December.
Deferred revenue|money came first, the service comes later|A customer paid today for the whole next year of cleaning, and we have not cleaned anything yet.

Payback period|answers how long until the money is back|The solar panels cost 200,000 crowns and save 25,000 a year, so we wait eight years.
Return on investment|answers how much we gain compared with the cost, in percent|The fair cost us 50,000 crowns and brought 60,000, so we gained 20 percent.
Net present value|the result is an amount of money today|We turn all future income from the machine into today's money, take away its price, and 30,000 crowns remain.
Internal rate of return|the result is a yearly percentage where value and cost balance|We look for the yearly percentage at which the future income of the machine is worth exactly its price today.
`;
const byTerm = new Map(TERMS.map((t) => [t.term, t]));
/** A pair and a group have the same shape for the exercise: words, one case and one line for each. */
export const SETS = LINES.trim().split("\n\n").map((g) => { const rows = g.split("\n").map((l) => l.split("|")); return { words: rows.map(([w]) => byTerm.get(w)), notes: rows.map((r) => r[1]), cases: rows.map((r) => r[2]) }; });

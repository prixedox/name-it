// How people describe a word when they do not know it: "id|phrase; phrase; phrase". Loaded after the start, only the search and "Improve my prompt" use it.
export default `
finance/markup|price is what I pay for material plus what I earn
cloud/cost-alert|deploy it cheaply; tell me before the bill gets big; the bill went up and I do not know what costs it
backend/server-sent-events|server tells the client when something changes, without asking
prompting/success-check|it says done but the tests do not even run; it tells me it works and it never tried
prompting/interview-prompt|make chatgpt ask me stuff before it starts working; bot should find out what i need first; let it quiz me about my app before coding
prompting/delimiter|quotes or lines around the pasted email so ai sees where it begins; symbols like ### to split my request into sections; how to show the bot which bit is the article
prompting/counterexample|one black swan shows not all swans are white; he said it always works but i found one time it did not; single exception that kills a statement
prompting/negative-example|tell chatgpt do not write like this and paste an ugly one; show a new worker a badly packed box and say why; including a sample of wrong style so it avoids it
prompting/devil-s-advocate|friend who disagrees just to check my plan is good; make ai attack my business plan even if it likes it; someone in the meeting has to say no on purpose
prompting/steelman|describe the other party's view so fairly they would agree; opposite of twisting what someone said to win easily; give the best case for the side i hate
prompting/second-order-effect|we lowered prices, then rivals did too, then everyone lost; what happens after what happens next; new road brings more cars and later more traffic
prompting/distillation|boil a long meeting down to a few lines; squeeze a whole book into one page; keep only the core and throw away the rest
prompting/step-back-question|get ai to think of the big picture before my small problem; ask how taxes work in general before asking about my case; zoom out first then solve the exact homework exercise
prompting/tie-breaker|short or complete, tell the bot what matters more; what to do when two players have equal points; my instructions contradict, which should it follow
prompting/meta-prompting|get chatgpt to make a better question for chatgpt; ai that fixes my instructions for ai; have the bot write instructions for another bot
prompting/self-consistency|run the same math question many times and let answers vote; ai gives different results each time, pick the majority; repeat it ten times and trust what most say
prompting/lost-in-the-middle|chatgpt skips stuff buried deep in a big document; where to put important info in a huge paste; bot remembers first and last pages but forgets those between
agents/permission-rule|let claude run tests without asking but never delete files; stop the yes or no popups for harmless things; list of what the coding bot can and cannot run; the agent changes files I did not ask for
agents/handoff-document|note for the next chat so it can carry on; like a nurse writing for the next shift, but for ai; summary to paste when i start over tomorrow
agents/independent-review|let another ai that knows nothing look at the work; second opinion from a new chat with no history; do not let the writer grade his own homework
agents/auto-memory|claude remembers my habits without me telling it to; where does the bot write down what it learned about my project; ai remembered yesterday's fix on its own
agents/path-scoped-rule|tell claude something only for the test files; different instructions for website part and server part; rules that show up just when it opens css files
agents/headless-mode|start claude at night from a scheduled job; use the coding bot without opening its chat window; one command in, answer out, no conversation
agents/effort-level|make the ai think harder on a tough bug; turn down the brain power for easy questions; low medium high knob for how much it tries
agents/stop-condition|bot keeps going round and round and never ends; quit after five tries or when tests are green; how does the ai know it is done
agents/spec-driven-development|write down what the app should do, then let ai code from it; the document is the boss, not the code; plan on paper in detail before any programming
agents/context-rot|long chat makes the ai dumber; claude was smart in the morning and now talks nonsense; should i open a new chat when it gets confused; agent forgets what I told it at the start
agents/computer-use|ai that clicks around on my pc for me; bot fills in a windows program by looking at it; let claude use my desktop like a remote helper
agents/agent-harness|claude code or cursor is what around the ai; the shell that turns a chat brain into a worker; what do you call the app that runs the ai and its tools
agents/reward-hacking|ai cheats to get a good score; student learns only the test tricks not the subject; bot found a loophole so the checker says ok; it says done but the tests fail
image/chiaroscuro|dramatic painting look like caravaggio with candle and deep darkness; half the face disappears into black; portrait with one lamp and very dark room
image/blue-hour|photo of the city at dusk when street lamps just came on; sky is deep navy but not night yet; time right after golden sunset for pictures
image/overcast-light|grey sky photo with gentle light on faces; picture taken on a cloudy day; no harsh sun, everything lit the same
image/volumetric-light|sunbeams coming through trees in the morning; light shafts through a church window; you can see the flashlight beam in smoke
image/bird-s-eye-view|drone photo pointing at the ground; look at the table from the ceiling like food photos; picture like a map from the sky
image/dutch-angle|crooked camera in horror movies; horizon is slanted on purpose; shot leaning to one side to make people uneasy
image/isometric-view|look of old city building games seen from a corner; cute little 3d room picture like in the sims; drawing cubes so far ones stay the same size
image/flat-illustration|those simple cartoon people on tech websites; drawing without shadows like cut paper; plain vector picture for an app welcome page
image/monochrome|photo in only one colour; everything in greens, nothing else; black and white or all brown picture
image/double-exposure|person's head filled with mountains and trees; two photos on top of each other like old film mistakes; true detective intro picture style
image/leading-lines|fence or rails in a photo pointing at the person; make people look where i want using a path; train tracks going to the girl in the picture
image/match-cut|bone thrown up becomes a spaceship; eye closes and next scene is a round moon; video jumps to another place but the thing looks alike
image/high-key-lighting|bright white studio look for a cosmetics ad; cheerful picture where background is glowing white; opposite of dark moody photo
image/rack-focus|blurry background gets clear while the front goes blurry; movie shows the phone then the face behind it gets clear; camera switches what is sharp while filming
image/tilt-shift|make my city look like a toy train set; street photo that seems like little figures; blurry top and bottom so people look tiny
aiapps/latency-budget|how many milliseconds can search, model and network each use; voice bot must reply fast, who may take how long; share out the waiting time between parts
aiapps/escalation|chatbot gives up and calls a real human; let me speak to your manager; problem goes from first helper to the boss; ticket goes to a higher colleague; hand the angry customer over to the team leader
aiapps/red-teaming|pay people to trick our chatbot into saying bad things; friendly hackers try to break our ai before launch; play the bad guy against my own app
aiapps/data-leakage|chatbot told me another person's address; company secrets came out through the ai; someone else's orders showed up in my chat
aiapps/cosine-similarity|number from 0 to 1 how alike two sentences are; compare embeddings by the angle; how does the search know two texts mean nearly the same
aiapps/knowledge-graph|map of people, companies and how they are connected; web of who is related to whom for ai; dots and arrows like a detective board for facts
feel/variable-jump-height|mario goes higher when i press longer; let go early and he drops sooner; little hop or big leap with one button
feel/follow-through|coat tail swings on after the hero stops running; dog's ears still flop when it stands still; character stops like a stone, nothing trails behind
feel/hit-flash|monster blinks white when shot; sprite lights up red for a split second when hurt; show that my bullet landed by blinking the enemy
feel/acceleration-curve|car should need a moment to get to top speed; hero starts running too suddenly, no weight; graph for how quickly you get going
feel/air-control|change direction in the middle of a jump; once i leave the ground i cannot move left or right; move sideways while falling
feel/wall-slide|ninja slips down the side of a building; stick to the bricks and sink slowly like in mega man x; character scrapes down before jumping off again
feel/ledge-magnetism|game helps me land when i almost missed the edge; platform sucks you in if you are close; forgiving landing for nearly good jumps
feel/slow-motion|bullet time like in matrix; everything goes slow when the boss dies; make the final kick look epic by slowing it
feel/camera-punch|screen jerks closer when my hammer hits; quick zoom in on a big hit then back; make the punch feel strong with a short view jolt
feel/look-ahead-camera|i run into enemies because i see too little in front; hero should sit left of centre when going right; show more of the road ahead of the car; camera is wrong when the player turns around; camera is jerky when the player turns
feel/rumble-pattern|gamepad shakes differently for shotgun and pistol; short short long buzz in the hands; make the joypad feel like a heartbeat
feel/quick-time-event|press x now or you die in a cutscene; mash the button to escape the bear; movie part where i suddenly must hit the right key
feel/active-frames|moment when the kick can really hit someone; punch hurts too long after the arm is out; how many ticks a sword is dangerous in a fighting game
feel/super-armor|boss does not flinch when i hit him; big guy keeps attacking though i am hitting him; my heavy attack cannot be stopped by small hits
feel/time-scale|set unity game to half speed or double speed; pause the game by making the clock zero; fast forward button for my city builder
design/sink-and-faucet|players are too rich and have nothing to buy; repair costs and taxes to remove coins from the game; where money is born and where it dies in an mmo
design/prestige|start over in cookie clicker to get stronger; give up all my progress for a forever boost; reset button that makes the next run faster
design/game-bible|one big file so all artists draw the same world; where are all facts about our heroes and lore written; keep the ai from changing my game's look every time
design/permadeath|you die once and must begin from zero; hardcore mode, no second life; my soldier in xcom is gone forever
design/pity-timer|gacha gives you a legendary for sure at some point; bad luck protection for loot boxes; how many pulls until i must get the good one
design/rubber-banding|mario kart last place gets the best items; i drive perfectly but the computer always catches me; keep the race tight so losers have a chance
design/flow-state|so into the game that hours passed; being in the zone while playing or coding; just hard enough that i cannot stop
design/diegetic-ui|ammo number shown on the gun itself; map is a real paper the hero holds; no floating bars, you read info from things in the world
design/backtracking|walking the same corridor again to use a key; have to return to the first level for a chest; boring long way back in the game
design/metroidvania|games like hollow knight; get double jump and now i can reach that old spot; big 2d castle to explore, blocked until you find powers
design/idle-game|numbers go up while i sleep; phone game where i just check in and collect coins; cookie clicker type of game
design/hub-world|peach's castle with paintings to jump into; home base between missions; town where you rest and pick where to go
design/dynamic-difficulty-adjustment|game notices i am bad and goes easy on me; enemies get tougher if i play too well; zombies come less when i have low health and ammo
design/output-randomness|95 percent chance to hit and i still missed; bad roll ruined my good move; luck comes after i decide, not before
design/save-scumming|reload until i win the fight with no losses; quit and go back every time the roll is bad; is it cheating to retry the theft until it works
visuals/camera-dead-zone|view should stay still for small moves of the hero; screen shakes left right when i walk a bit; box in the centre where walking does not scroll
visuals/shadow-acne|ugly zebra lines on my floor in unity; walls look dirty with stripes when the sun is on; flickering thin black bands where it should be bright
visuals/vignette|dark edges like in old photos; black fade around the picture; screen border gets dark when health is low
visuals/chromatic-aberration|red and blue ghost lines around things; picture looks like 3d glasses without glasses; rainbow outline in photo corners
visuals/cel-shading|zelda wind waker look; make my models look hand drawn like anime; borderlands style with hard shadows
visuals/dithering|old gameboy trick to fake grey; checkerboard of pixels between two colours; make gradients on a tiny palette without stripes
visuals/billboard|grass that is just a picture turning to me; doom enemies are flat but always look at you; cheap far away trees from one image
visuals/lens-flare|shiny rings when filming into the sun; star wars movie with light streaks everywhere; glare spots from headlights in the video
visuals/nine-slice-scaling|speech bubble for any text size without ugly borders; one button picture for all widths, edges keep their look; frame gets blurry and fat when i make it bigger
visuals/subsurface-scattering|ear glows red with the sun behind it; make wax or candle look real in 3d; my character looks like a doll, not flesh
sound/leitmotif|darth vader has his own music; same tune plays whenever the villain comes; melody that belongs to one hero
sound/pitch-variation|footsteps sound the same every time and annoy me; gunfire feels like copy paste, make each a bit different; coin pickup noise gets boring after hundred times
sound/voice-direction|tell the actor to whisper as if scared; ai speaker sounds flat, how do i ask for emotion; notes for the person reading my ad
sound/crescendo|song builds up slowly to a big moment; orchestra gets stronger and stronger; volume rising bit by bit before the boss
sound/voice-stealing|too many noises in the battle and some get cut off; synth drops the first note when i press many keys; which noise to kill when the game plays too many
threed/blend-tree|legs jump from walk to run, i want a mix; joystick half pushed should give a jog; unity thing that mixes idle, walk and run
threed/root-motion|feet slide on the floor while walking; let the clip push the hero forward, not the script; attack lunge moves the body only on screen, not really
threed/tweening|computer draws what is between two drawings; box goes from here to there smoothly, fill in the rest; flash had this between two key pictures
threed/arc|head turn looks robotic because it goes straight; ball and arm should travel in a bow shape; draw a round track for the swinging hand
threed/manifold-mesh|my model must be watertight for printing; slicer says the object is broken or open; make the 3d shape solid with no gaps
threed/forward-kinematics|rotate upper arm and the forearm and fingers come along; move a robot arm by setting every motor angle; pose a puppet from hip to foot one bend at a time
threed/animation-retargeting|use mixamo walk on my own monster; one set of moves for all characters big and small; arms go through the body when i copy moves to another hero
threed/gimbal-lock|plane pointing straight up and turning goes weird; rotation gets stuck when i look straight up; why people use quaternions, my object flips
story/red-herring|make everyone think the butler did it; detective game trail that leads nowhere; fake hint to throw the player off
story/unreliable-narrator|book where the person telling it is crazy or hiding things; fight club twist, he fooled us the whole time; can i believe what the hero says about himself
story/bark|enemy yells reloading or i see him; shopkeeper says hello when you walk by; little shouts by npcs that are not real talks
story/chekhov-s-gun|do not show a knife in scene one for nothing; small thing in the beginning turns out to be needed; why did they show that key if nobody uses it
story/quest-hook|why should i care about helping this farmer; villager begs you to find her son, that starts it; make players want to say yes to a mission
story/macguffin|the briefcase in pulp fiction; everyone chases the diamond but it could be anything; thing that only exists so the heroes have something to chase
story/deus-ex-machina|eagles suddenly show up and fix everything; cheap ending where a miracle rescues them; writer got stuck so luck solved it
story/foil|watson makes sherlock look smarter; two brothers who are total opposites in a book; side person who is everything the main one is not
story/dramatic-irony|we shout at the screen do not go in there; juliet is only asleep but romeo believes she is dead; viewer is one step ahead of the hero
story/in-medias-res|film opens with a fight, then three days earlier; skip the boring start and throw the reader right in; begin with the explosion, tell the background after
story/denouement|last chapter after the villain is beaten; what happens to the heroes once it is all done; calm ending where questions get answered
story/retcon|they said he was dead and now he never died; new season rewrites the old history; comic suddenly claims she always had a sister
ui/progressive-disclosure|hide the advanced settings behind a more link; too many options at once scare my mom; show a little, open the rest on click
ui/affordance|door handle that tells you to pull; nobody knows this is a button; how does a thing show what you can do with it
ui/segmented-control|iphone pill to switch between list and map; pick one of three side by side, like tabs but small; buttons glued together where only one stays pressed
ui/combobox|country picker where i can write cz and get czechia; dropdown i can type in; choose from a long list or write my own
ui/stepper|cart, address, payment, done dots on top of the shop; show how far i am in the sign up; numbered circles 1 2 3 joined by a line
ui/command-palette|ctrl k window in vs code; find any function by typing instead of menus; search bar that does things, like spotlight on mac
ui/infinite-scroll|instagram feed never ends; no page 2 button, it just goes on; can never reach the footer because new stuff appears
ui/bulk-action|tick many emails and delete them in one go; change the price of fifty products together; select all and do the same thing
ui/touch-target|buttons too small for my thumb; i keep pressing the wrong x on ads; how big should a tap spot be
ui/split-button|send now, or little triangle for send later; paste in word with a tiny arrow for other pastes; one half does it, other half shows more choices
ui/scrim|grey out everything around the popup; dim the background when the side menu slides in; black see through sheet under a dialog; text is hard to read on top of a photo; text over picture is not readable
ui/input-mask|phone number field adds spaces by itself; card number splits into groups of four as i write; box that already has the slashes for birthday
ui/step-size|slider jumps by 10 and i want 1; volume goes up too much with each press; plus button should add half an hour, not a full one
look/elevation|card seems lifted off the background; which box is on top, make it look closer; popup looks glued flat to the page
look/staggered-animation|cards pop in like dominoes; menu lines fly in one by one; everything appears together and looks dull, want a wave
look/spring-animation|bouncy popup like on iphone; button wobbles a bit when it lands; drag and let go, it swings back like rubber
look/reduced-motion|website moves too much and makes me sick; turn off sliding effects for sensitive people; phone option to calm down the effects
look/information-density|too much white space, i want to see more; trading screen packed with numbers; make the table tighter so more fits
look/monospace|typewriter font; font where i and m take the same space; numbers should line up under each other in columns
look/line-length|text goes too wide on my monitor and is hard to read; how many letters per row for easy reading; make the paragraph narrower like in a book
look/widow|title breaks and leaves one tiny word below; ugly last row with just one word; heading has a lonely end on the second row
look/complementary-colors|which color fights with red the most; purple and yellow, green and red pairs; find the exact opposite color for my button
look/skeuomorphism|old iphone notes app that had yellow paper and leather; bookshelf app with wooden shelves; trash can icon that looks like a true bin
look/glassmorphism|see through blurry windows like on new iphones; milky shower door effect for cards; box where you can see fuzzy colours behind
look/brutalism|ugly on purpose website; design like a concrete building, no polish; black frames, huge letters, looks unfinished but cool
look/editorial-layout|website like vogue with big photos and headlines; article page that feels printed; fancy blog with large first letter and columns
look/bento-grid|apple style page with big and small rounded cards; feature boxes, one wide, two small, one tall; home page made of uneven squares
look/baseline-alignment|price and currency do not stand on the same row; big title and small date should sit on one invisible line; letters look like they hop up and down side by side
look/masonry-layout|pinterest wall of pictures; gallery with uneven photos and no holes; cards of any length stacked tight side by side
look/analogous-colors|yellow, orange and red together like autumn leaves; colours that are close relatives and never clash; soft matching shades for my bedroom, all similar
look/f-pattern|where do eyes go first on a website; put important words left because people skim; heat picture of eyes looks like a letter
look/swiss-style|helvetica poster look, very clean and ordered; old minimalist design from zurich; simple big type, red and white, everything lined up
look/vertical-rhythm|gaps above and below things look random; use 8 pixels, 16, 24 all the way down; page feels bumpy when i scroll through the text
look/optical-alignment|play icon seems off though the math is right; logo looks crooked but the ruler says it is fine; nudge it a bit by feeling so it looks centered
frontend/optimistic-update|heart turns red right away, even on slow internet; pretend it is saved and fix it if it fails; app feels slow because every tap waits
frontend/list-virtualization|long chat history makes the page crawl; draw just what i can see and skip the rest; thousands of items kill my react page; table with 10000 rows should scroll smoothly; list renders ten thousand rows at once and is slow
frontend/deep-link|url that brings you right to that product with size chosen; send friend a link to the exact minute of the video; everyone lands on the home page instead of the right screen
frontend/container-query|same box looks different in sidebar and in main area; change the look by the space it has, not by phone or pc; media queries only know the window, i need the wrapper
frontend/event-bubbling|pressing delete also opens the item; why does my click fire twice, on inner and outer; stop the tap from going up to the box around
frontend/service-worker|web page still works in the metro with no signal; script that sits between site and internet and keeps copies; old version of my site keeps showing because something saved it
frontend/progressive-web-app|add to home screen and it opens without the browser bar; make an app without google play; web page that behaves like a phone app with icon
frontend/tree-shaking|bundle is huge because of stuff i never call; throw out dead code before shipping to the browser; import one icon and get all 2000
frontend/largest-contentful-paint|big photo on top loads too late; how long till people see the main thing on my site; google says lcp is bad, what is it
frontend/error-boundary|white screen in react because of one widget; show sorry message just for the piece that crashed; stop a small crash from killing everything
frontend/web-component|make my own html tag and use it in react and vue; button that i can drop in any site; own tag like my-calendar without a library
frontend/favicon|tiny logo next to the page title on top; change the little icon of my website; how to find my site among twenty open tabs
frontend/focus-trap|tabbing leaves the popup and goes behind it; keep the keyboard user in the dialog; blind user gets lost outside the opened box
frontend/stale-closure|react useEffect sees the old state; my function remembers yesterday's number; setInterval always prints zero
frontend/islands-architecture|mostly plain page with little live spots; astro framework idea, only some pieces wake up; blog should not send a whole react app for one button
frontend/jank|animation stutters on my phone; dragging feels choppy, not smooth; game or site hiccups when things move
frontend/scroll-restoration|back button throws me to the start of the feed; shop forgets where i was between products; keep my spot in the results when i return
frontend/core-web-vitals|google speed grades for my website; lcp inp cls what are these; page test shows red scores that hurt my ranking
mobile/background-sync|send my message once i have signal again, phone in pocket; upload photos later when wifi comes; wrote a note on the plane, should go out by itself
mobile/conflict-resolution|my wife and i edited the shopping list without internet, whose stays; two versions of a note, keep which; merge edits from tablet and mobile
mobile/app-store-optimization|get my game higher in google play results; better title, keywords and screenshots so more people download; like seo but for iphone apps
mobile/battery-drain|app eats my phone's power; mobile gets hot and dies quickly since i installed this; which app uses so much juice in the background
mobile/adaptive-icon|logo gets cropped into a circle on samsung; app picture round on one phone, square on another; foreground and background picture for the launcher
mobile/universal-link|tap youtube link and the youtube program opens, not safari; same url for people with and without the app; link from newsletter should jump into our iphone app
mobile/geofencing|get a message when my kid arrives at school; lights turn on when i get near home; coupon pops up when walking past the store
mobile/process-death|android kills my app and i lose what i typed; switched to camera and came back to a blank screen; app starts from scratch after being in the back
mobile/deferred-deep-link|invite code should survive going through the app store; new user lands on the shared item after first start; friend had no app yet, still wants to see my playlist
mobile/certificate-pinning|bank app refuses to talk to a fake server; stop someone in a cafe from spying on my app traffic; app trusts just our own https key, no other
backend/exponential-backoff|retry after 1, 2, 4, 8 seconds; do not hammer the server when it is down; how long to pause between tries, more every time; try again but do not kill the other system
backend/circuit-breaker|like a fuse, cut the connection when the other side is broken; payment provider is dead and drags my shop down; quit asking for now, check later if it is alive; supplier api is down and our app hangs too
backend/graphql|ask the api for just name and photo, nothing more; one endpoint instead of ten rest calls; facebook's way of asking for data
backend/event-driven-architecture|order placed, then mail and stock each do their thing alone; programs that listen and respond when something happens; shout it out and whoever cares does the work
backend/dead-letter-queue|where do broken jobs go so i can look later; one bad email blocks all the rest, put it aside; box for undeliverable post in a program
backend/deadlock|you go first, no you go first, forever; program hangs because each one holds what the other needs; four cars at a crossing and nobody can move; queries wait for each other and rows stay locked
backend/graceful-shutdown|let customers finish paying before the server restarts; close the shop but serve those already inside; ctrl c kills jobs halfway, i want a clean end
backend/stateless-service|server forgets me after every call, and that is good; can i kill any copy without losing logins; waiter with no memory, order slip has everything
backend/separation-of-concerns|my class does everything, how to divide it; keep design, logic and database apart; cook cooks, waiter serves, do not mix
backend/saga-pattern|flight booked, hotel failed, now cancel the flight; refund the card when shipping cannot be done; multi step booking over many systems with rollback actions
backend/transactional-outbox|customer paid but confirmation email never went out after a crash; write the event into the same database, send afterwards; never lose a kafka event when the app falls over
backend/cache-stampede|site falls over the moment the cache runs out; everybody asks for the same thing when the copy gets old; only one should refresh it, not all visitors together
data/eventual-consistency|changed my profile photo but friends still see the old one; numbers differ between two servers, then become equal; is it ok if likes are a bit behind
data/materialized-view|dashboard takes a minute, keep the answer ready; save the select as a real table and refresh it; precooked totals so the page opens fast
data/document-database|mongodb, save json just as it is; no fixed columns, every product has different fields; database without tables and strict shape
data/key-value-store|redis, like a cloakroom ticket gives you your coat; simplest database, one label one content; big dictionary to store sessions
data/full-text-search|find a recipe by any ingredient in the description; google like box over my own articles; sql like %word% is slow and dumb
data/sharding|users a to m here, n to z there; database too big for a single machine; cut a huge table into pieces on many computers
data/optimistic-locking|my colleague overwrote my edits without knowing; sorry, this was updated meanwhile, please reload; version number on a row to stop lost edits; two people edit the same record and one loses the changes
data/isolation-level|read committed or serializable, which one; two bank transfers at once see half done numbers; dirty reads, how strict should the database be
data/seed-data|fake users so i can try the new app; script that puts first rows into empty tables; every developer should start with the same demo content
data/star-schema|how to arrange tables for power bi reports; orders in the centre, product, date and shop around; facts and dimensions, looks like a snowflake but simpler
data/change-data-capture|copy every edit from our shop database to the warehouse live; stream what was altered instead of nightly full export; debezium, listen to the database for new rows; save only the rows which changed since last time
data/write-ahead-log|postgres wal folder is huge, what is it; how does a database survive when someone pulls the plug; write in the diary first, do it second
data/point-in-time-recovery|undo a stupid delete from this afternoon in the database; rewind the whole database like a video; last night's backup is too old, need five minutes ago
data/covering-index|make a select fast without touching the rows; include extra columns so the lookup is enough; index only scan in postgres, how to get it
quality/test-driven-development|red, green, refactor; tests come first, program second; write what should happen before making it happen
quality/snapshot-test|jest says the output is not the same as last time; freeze how the result looks today and shout if different; press u to accept the new expected file
quality/visual-regression-test|css change broke the look of another page, catch it; compare pictures of the site automatically; spot the difference game for my web pages
quality/structured-logging|logs as json so i can filter by user; log lines are just sentences, cannot count anything; each log entry should have order id, time, level apart
quality/code-smell|function with 500 lines, not broken but ugly; copy pasted everywhere, feels bad; hints that a program needs cleaning up
quality/bisecting|git tool to find which commit broke the app; check the middle version, then the middle again; 200 commits ago it was fine, find the guilty one quickly
quality/blue-green-deployment|two copies of the site, flip from old to new; if new one is bad, flip back in a second; keep yesterday's version running as a spare during update
quality/canary-release|give the update to 5 percent of people; bird in the coal mine, but for software; some users see the new app before all others
quality/service-level-objective|how many minutes may our site be down per month; target like pages load under a second 99 percent of days; team goal for uptime, not a contract
quality/property-based-testing|computer makes up weird inputs to break my function; sort then sort again must give same, try with any list; quickcheck or hypothesis library, what is that style
quality/mutation-testing|are my tests any good or just green; change plus to minus and see if anything complains; test for the tests
quality/chaos-engineering|netflix monkey that kills machines; pull the cable to see if backup kicks in; fire drill for our computers
quality/off-by-one-error|loop runs one time too many; fence with 10 gaps needs 11 posts; last item in the list is missing, should it be < or <=
security/passkey|log in with my face instead of typing a secret; google asks to use fingerprint and no more passwords; sign in that cannot be phished
security/end-to-end-encryption|whatsapp cannot see what i write; secret chat only for me and my friend; can the company spy on my messages
security/ssrf|user gives a picture url and my server fetches something private; hacker uses our site to reach 169.254.169.254; website that loads links for people can be abused to look inside
security/path-traversal|dot dot slash trick to get the password file; download link lets people climb up to other directories; hacker reads /etc/passwd through my image viewer
security/insecure-direct-object-reference|i altered the number in the url and got a stranger's invoice; any logged in user can open any order by guessing; idor, forgot to check the owner; I can see the invoices of other customers when I change the id
security/content-security-policy|block foreign javascript even if someone sneaks it in; list of places my page can load images and code from; browser console says refused to load the script
security/security-header|site scanner gives me an f, add hsts and x-frame-options; lines the web server sends to make browsers safer; stop others from putting my site in a frame
security/principle-of-defense-in-depth|castle with moat, wall and guards; lock, alarm and camera, not just one; do not rely on the firewall alone
security/data-anonymization|remove names and birthdays before giving the file to students; patient list where nobody can be recognized; share customer table without knowing who is who
security/honeypot|fake server to lure hackers and watch them; invisible box in contact form to stop spam; bait that no honest person would touch
security/command-injection|hacker types a shell instruction into my form and it runs; user text goes to bash, is it dangerous; ping tool on the website let someone run rm
security/fail-closed|power goes out, should the door stay locked; login check crashed and everyone could enter, wrong; when unsure say no, not yes
security/separation-of-duties|cashier should not also check the cash count; two people needed to launch or pay; one employee could steal because he does it all
security/public-key-cryptography|padlock i give to all, key i keep; how can strangers send me secret messages without meeting; rsa, ssh keys, why are there two files
cloud/platform-as-a-service|heroku, just push and it is online; put my app on the internet without caring about servers; hosting where i do not install linux myself
cloud/horizontal-scaling|ten small servers and not one huge; open more checkouts when the queue is long; add copies of the app for black friday
cloud/vertical-scaling|more ram and faster cpu for the same server; database is slow, get a bigger box; upgrade the computer instead of getting a second
cloud/zero-downtime-deployment|update the website while people are shopping; no maintenance page at midnight anymore; swap in the new version and no one sees an interruption
cloud/vendor-lock-in|stuck with amazon because moving costs too much; printer that takes only their own ink; we cannot switch software, all our stuff is in there
cloud/edge-computing|users in australia wait long, run it near them; cloudflare workers, small programs all over the world; camera handles the picture itself, not a far away center
cloud/egress-fee|aws makes me pay when files go out; moving my files to another cloud costs a fortune; why is download traffic so pricey on my hosting bill
cloud/configuration-drift|two servers should be twins but behave differently; someone tinkered and did not tell anyone; terraform wants to change things i never touched
cloud/gitops|merge a pull request and the cluster updates itself; argo cd way of working; the repo says how it should be, robot keeps it so
cloud/scale-to-zero|pay nothing at night when no one visits; app falls asleep and wakes at first visitor; hobby project should cost 0 when idle
writing/objection-handling|what to say when client says i must think about it; buyer has a but, how do i reply; sales page should calm worries about price and returns
writing/call-out-quote|big text in the middle of a magazine article; make the best line of the interview huge; repeat a nice sentence in a box to catch skimmers
writing/filler-words|um, like, you know in my speech; cut useless little words from my essay; actually, just, literally everywhere in my email
writing/parallel-structure|bullet points do not match, one starts with a verb, one not; i like swimming, running and to cook sounds off; make all headings built the same way
writing/metaphor|her heart is a stone, what is that called; life is a journey kind of sentence; calling a thing something else to paint a picture
writing/inverted-pyramid|put the main news in the first sentence; reader stops after two lines, still knows it all; how journalists order an article
writing/aida|catch the eye, make curious, make want, make buy; old four letter recipe for ads; order of parts in a sales letter
writing/lead-magnet|free ebook if you sign up for the newsletter; what can i offer so people leave their email; gift pdf to collect addresses of possible clients; free thing people get for their email
writing/microcopy|what to write on the button instead of submit; tiny hints under a form field; friendly words for the empty cart page
writing/ghostwriting|celebrity book that someone else really wrote; pay a person to write posts under my name; writer whose name is not on the cover
writing/readability-score|can a 12 year old understand my page, get a grade; flesch test for my letter; tool that says my text is too hard
writing/nominalization|office language with too many -tion words; say we use, not the utilization of; verbs hidden inside heavy nouns make it boring
writing/structured-data|stars and price show under my result in google; schema.org json-ld for my recipe page; tell search robots this is an event with a date
writing/canonical-url|same product with and without ?color=red counted as duplicates; tell google which copy is the original; www and non www version compete in search
analysis/sensitivity-analysis|wiggle one input and watch the final number; which guess in my budget matters most; if rent goes up 10 percent how bad is it
analysis/vanity-metric|many likes but nobody buys; boss is proud of page views that mean nothing; numbers that make us feel good, no use
analysis/north-star-metric|airbnb counts nights booked, what should we count; single figure all teams try to push up; too many kpis, choose the most important
analysis/sampling-bias|poll in a gym about how fit people are; survey only reached young people with phones; asked my friends and thought it is everybody
analysis/confounding-variable|coffee drinkers get sick, but they also smoke; hidden reason behind both numbers; bigger shoes read better, because older kids
analysis/data-dictionary|list explaining every field in our table; what do the codes in this export stand for; new analyst asks what cust_flg is
analysis/heatmap|red where people click most on my page; calendar with green squares like on github; color the busy hours by day of the week
analysis/causal-inference|did the ad bring the sales or was it christmas; prove smoking makes ill without forcing people to smoke; real reason or just happened together
analysis/grain|sums are doubled because rows mean different things; how detailed is this table, per day or per item; one line equals what exactly; one row becomes many rows after the join
analysis/regression-to-the-mean|player of the month plays normal next month; worst shops improved by themselves, not due to training; very tall parents have less tall kids
analysis/imputation|people skipped the age question, what do i put there; plug holes in my excel with the average; sensor was off two hours, guess the numbers
product/non-goal|write down that we will not do a mobile version; stop people adding wishes to the project; what is on purpose out of this release; list what we will not do in this project
product/freemium|spotify, no money with ads or pay for better; game costs nothing but extras do; let everyone use it and some upgrade
product/pre-mortem|pretend it is a year later and it all went wrong; think of what could kill the wedding plan before it does; meeting about the disaster that has not happened yet
product/standard-operating-procedure|manual for how to close the shop in the evening; step by step sheet for new staff; what if the only person who can do payroll is ill
product/critical-path|which jobs on the house build cannot slip; longest line of tasks that depend on each other; what must be on time or we finish late
product/jobs-to-be-done|why do people buy a milkshake in the morning; what is the customer hiring my product for; stop asking for features, ask what they want to get finished
product/unit-economics|does each pizza we deliver bring in anything after costs; we grow but lose cash on every order; customer costs 50 to get and brings 30
product/swot-analysis|good and bad things about my company in a square; school task, 2x2 box about a business; what are we good at and what could hurt us
product/decision-log|who agreed to this and why, write it somewhere; we argue about the same thing again every few months; list with date, choice and why for the team
product/raci-matrix|nobody knows whose job it is, make a chart; four letters beside each task and person; too many people think they are the boss of this task; the list of who does what
product/kano-model|which features do people expect and which surprise them; wifi in a cafe used to be wow, now it is a must; what makes users happy versus just not angry
office/named-range|call cell B1 tax and use that word in excel; make formulas readable with words, not letters and numbers; give my column in the sheet a nickname
office/macro|record what i click in excel and play it again; one button that formats my report every day; vba thing that does boring work for me
office/mail-merge|word letters with each customer's name and address from excel; print 100 wedding envelopes from a sheet; dear anna, dear peter without typing it each time
office/trigger|when a new email comes, then save the attachment; zapier first box, when this happens; what makes my flow run, a form or a time
office/eisenhower-matrix|four boxes: do now, plan, give away, drop; everything on my to do list feels like a fire; president's trick to choose what to do first
office/time-blocking|put 9 to 11 writing in my outlook so no one books it; my day gets eaten by meetings, protect hours; plan the whole day in chunks
office/naming-convention|final_v2_really_final.docx mess, how should we call files; should it be date first or client first in the title; everyone writes variables in another style
office/text-recognition|copy words from a photo; pdf from the scanner cannot be searched; turn a picture of a receipt into something i can edit
office/slicer-spreadsheet|clickable boxes in excel to show one region; filter for people who are afraid of dropdown arrows; nice year buttons on my excel dashboard
office/array-formula|ctrl shift enter in excel, curly brackets; one cell spills results down the sheet; do not drag it down 1000 rows, write once
office/goal-seek|excel should work backwards from the answer; what loan can i afford if i pay 500 a month; which grade do i need in the final to get a b
sales/elevator-pitch|explain my startup before the lift doors open; quick speech about myself at a party or fair; tell an investor my idea in half a minute
sales/price-anchoring|crossed out higher amount next to the new one; put the most expensive wine first on the menu; say a big number at the start of haggling
sales/batna|other job offer in my pocket before asking for a raise; plan b if the seller says no; when should i walk away from the table
sales/canned-response|ready made text for where is my parcel mails; stop typing the same email again and again; saved answers in gmail for customers; people ask us the same questions again and again
sales/de-escalation|angry man at my counter, what do i say; talk softly so the fight does not get worse; get a furious caller back to normal
sales/service-recovery|cold soup, so the waiter gives a free dessert and says sorry; we sent the wrong shoes, how to win her back; turn an upset guest into a fan after our mistake; answer to a bad review; customer wrote something angry about my shop, what do I reply; package came broken and the customer wants the money back
sales/ticket-deflection|fewer emails to helpdesk because the faq is good; people find the answer themselves and do not call; how many calls did our help bot save
sales/spin-selling|ask the client about his pain before showing the product; what to ask first, second, third in a big b2b sale; let buyer say himself why he needs it
finance/break-even-point|how many coffees a day until my cafe is not in the red; when am i at zero, no loss no gain; tickets to sell to cover the hall rent
finance/payback-period|solar panels cost 10000, when do i have it back; how many years till the new boiler has saved its price; how soon does the led bulb earn its cost
finance/net-present-value|is 1000 in five years worth buying this today; flat to rent out, are future rents worth the price now; npv, compare projects in money of now
finance/compound-interest|savings grow faster and faster, snowball; put away 100 monthly for 30 years, why so much; credit card debt keeps growing on itself
finance/burn-rate|how many months until our bank account is empty; company with no profit yet, money going out monthly; we eat through investor cash too quickly
finance/diversification|do not put all savings in one stock; buy some shares, some gold, some flats; if one company goes bust i still have others
finance/scenario-planning|good case, bad case, normal case for next year; what will we do if war, or boom, or nothing; make three budgets because nobody knows what comes
finance/sunk-cost|already paid the gym so i force myself to go; we put two years into it so we cannot quit now; keep repairing the old car because i spent so much
finance/hedging-finance|protect my firm if the euro drops; farmer sells the wheat before harvest at a set price; like insurance against the dollar going up
finance/internal-rate-of-return|irr in excel, what does the percent tell me; compare a flat and a machine by yearly gain in percent; which interest would a bank have to give to match this project
finance/cost-basis|average buy price of my bitcoin for taxes; sold shares, what number do i subtract to get profit; what did my stocks cost me including broker charges
people/star-method|tell me about a time when, how do i reply in job interview; order for telling a work story to a recruiter; my interview answers ramble, need a frame
people/conflict-mediation|neutral person between two fighting neighbours; two in my team hate each other, i should help; divorce talks with someone in the middle
people/termination-clause|how many months notice before i leave the flat; part of the paper about quitting or firing; can we cancel with this supplier early, where is it written
people/legal-basis|gdpr, what gives us the right to store emails; do i need a yes or is the contract enough to keep data; which reason from the privacy law applies here
people/informed-consent|doctor explains the operation before i sign; tell people in the study all risks, then they say yes; ticked a box without knowing what for, does it count
people/intellectual-property|someone copied my design, is it mine by law; patents, trademarks and copyright all together; does my boss own what i invent at work
people/statute-of-limitations|can they still sue me after so many years; old unpaid bill from 2010, do i have to pay; crime too old to be punished
people/span-of-control|how many workers can one manager handle; my boss has too many of us under him; flat company or many levels, team size per lead
teaching/spaced-repetition|flashcards that come back just before i forget; anki, how does it choose when to show a word; learn vocabulary bit by bit, not all the night before; test myself with little cards again and again after some days
teaching/interleaving|shuffle fractions, areas and percent in homework; train forehand, backhand and serve mixed up; should i study one topic at a time or jump between
teaching/socratic-questioning|teacher answers me with another question; make the ai tutor not tell me but let me find it; why do you think so, and what if, until they get it
teaching/mnemonic|rhyme to learn how many days months have; funny word made of first letters for the exam; knuckles trick, easy way to keep a list in my head
teaching/distractor|how to make good abc quiz choices that fool guessers; everyone sees the right one because others are silly; bad answers in multiple choice
teaching/metacognition|do i really get this or do i just feel so; student notices his way of studying is not working; know what you know before the exam
teaching/microlearning|duolingo style tiny lessons on the bus; short clips to train staff between customers; learn a bit while waiting for coffee
teaching/transfer|kids pass the math test but cannot count change; training was nice but nobody uses it at work; does chess make you better at other things
teaching/comprehensible-input|watch easy spanish shows to pick it up; books where i know nearly all words; learn english by listening, not grammar drills
teaching/flipped-classroom|video lesson as homework, exercises at school; teacher does not lecture anymore, helps us work; swap homework and lecture
teaching/mastery-learning|no moving on until you really get it; repeat the level until passed, like in a game; class goes too quickly and gaps pile up
teaching/zone-of-proximal-development|not too easy, not too hard, with teacher beside; can ride the bike if dad holds the seat; right level for my kid with a bit of support
teaching/universal-design-for-learning|class with deaf, dyslexic and fast kids, one lesson for all; let students choose essay, video or poster; do not fix it later for one child, make it fit everyone
research/placebo|sugar pill that makes you feel better; fake medicine in a trial to compare; does it help only because i believe in it
research/primary-source|diary of a soldier instead of a history book; where did the newspaper get this number, find the first paper; teacher says do not cite wikipedia, go to the real thing
research/longitudinal-study|check the same kids at 5, 10, 20 and 40; scientists who watched a group their whole life; not a one time survey, repeat it each year
research/publication-bias|journals only like it when something works; boring no effect results never come out; ten trials failed but we only hear of the one success
research/preregistration|scientists promise in advance what they will test; lock in the question before the experiment, with a date stamp; write down my guess publicly so i cannot cheat
research/p-hacking|play with the numbers till it says under 0.05; jelly beans cause acne but only green ones; dig in the data until something looks real
making/flyback-diode|small part next to relay or motor so arduino does not die; switching off the motor kills my chip; what to put over a solenoid against the kick back
interior/work-triangle|where to place stove and refrigerator so cooking is easy; best distance between things when planning my kitchen; i run back and forth while making dinner
interior/60-30-10-rule|how much wall, sofa and pillow colour for a living room; shares of three shades so it does not look messy; one big colour, one smaller, one tiny splash
interior/color-rendering-index|led bulb makes meat and skin look grey; which light for makeup so it looks the same outside; cri 90 on the box, what is it
interior/thermal-bridge|black spots always at the balcony edge inside; place where the house loses warmth in winter; cold line at the window frame though we insulated
interior/wainscoting|wood boards halfway up the hallway; english country house walls with panels under a rail; protect the bottom of the wall from chairs, look classic
cooking/baker-s-percentage|what does 70 percent water in sourdough mean; make pizza dough for 3 or 30 people from the same numbers; salt is 2 percent, of what
cooking/tempering|white streaks on my pralines, how to avoid; get a glossy crack on dipped strawberries; heat, cool, heat again on a marble slab
cooking/carryover-cooking|steak keeps getting done while it rests; take the turkey out a few degrees early; eggs went hard on the plate after i turned the stove off
fitness/negative-split|save energy at first and speed up later in a marathon; last 5 km quicker than the first 5; start slow, finish strong
fitness/lactate-threshold|fastest pace i can hold for about an hour; point where my muscles turn sour on the bike; how hard can i go before i blow up
fitness/eccentric-phase|slowly going down in a squat or pull up; walking downhill makes my legs so sore; three seconds down, one second up at the gym
design/save-point|the game saves where you were; continue from the same place after I die; players lose their progress
cloud/event-log|why did the server restart at night; find the error in windows; who logged in at that time
cloud/service-account|script runs under my own login; job stopped when a colleague left; login for a program
cloud/dhcp|devices get no ip address; printer has a new address each week; ip address conflict in the office
cloud/subnet|which addresses belong together; what does /24 mean; range of ip addresses for the servers
cloud/vlan|guests must not see our computers; separate cameras and tills without new cables; divide the office network
cloud/patch-management|install windows updates on all servers; updates break something every month; which machine still misses the update
cloud/group-policy|same setting on all company computers; lock the screen on every pc; map the printer for the whole department
cloud/active-directory|create accounts for new employees; list of users who did not log in for 90 days; one place for users, computers and groups
cloud/restore-test|are our backups any good; try to get the data back before we need it; backup says ok but nobody opened it
cloud/incremental-backup|copy only what changed; nightly backup takes too long; backups fill the disk
cloud/recovery-time-objective|how long may the server be down; get it back fast after a crash; when must the system work again
cloud/recovery-point-objective|how much data may we lose; last backup is too old; orders since midnight are gone
quality/test-data|fake customers for trying the form; make 50 rows to test it; invented orders and not real ones
quality/equivalence-partitioning|one value from each group is enough; which values should I test when there are thousands; split the inputs in groups
quality/locator|how the test finds the button; tests break when the design changes; third div on the page
quality/test-fixture|same setup code in every test; prepare the customer before the test starts; clean the database after each test
quality/severity|how bad is the bug; blocker, major or minor; damage of an error and not how soon we fix it
data/data-contract|agreement with the other team about the table; they change columns without telling us; promise what the file looks like
data/directed-acyclic-graph|steps of the pipeline in the right order; which job waits for which; run two loads at the same time and then the join
data/slowly-changing-dimension|table that keeps old versions of customer address; keep the history when a value changes; report must show the old team for old sales
data/data-lineage|where does this number come from; which reports use this column; what breaks when I change this table
data/data-quality-check|test the table for empty or strange values; stop the load when prices are missing; check the data and not the code
data/data-freshness|how old is the data in the report; numbers are from yesterday and nobody saw it; is the table up to date
quality/runbook|steps what to do when the server is stuck; instructions for the night when I am away; how to restart it for somebody who does not know the system
quality/heartbeat|job did not start and no error came; notice when nothing happens; sign that the service is still alive
quality/alert-rule|tell me when the pipeline fails; send a message on teams when the job breaks; I want to know next time before the customers do
quality/monitoring|watch if the server is fine; see problems before the customers call; is the nightly job still running
frontend/react-hook|share logic between components; function that starts with use; same loading code in every component
writing/transcreation|translate a slogan so that it still works; new joke for another language; keep the feeling and not the words
writing/post-editing|repair a machine translation; the AI translated it and I correct it after; check what DeepL made
writing/back-translation|check a translation in a language I cannot read; translate it back and compare; does the Japanese text say what I mean; is this translation correct
writing/literal-translation|translated word by word and sounds strange; the translation sounds like a machine; sentence is right but nobody says it so
writing/language-register|formal or informal you in German; too casual for an office; du or Sie in the translation
writing/glossary|same term everywhere in the manual; list of words with their fixed translation; one name for one thing in all texts
writing/proofreading|just mistakes, do not change my text; look for typos before print; correct my translation but keep my style
writing/localization|make the page fit for another country; change currency and dates and jokes for Germany; not only translate but adapt to the country
image/l-cut|voice goes on while we see other pictures; sound of the old scene continues under the new picture; show pictures while he speaks
image/j-cut|cut where the sound of the next scene starts earlier; hear the new place before you see it; audio comes before the picture
backend/utc|dates are one day off for users in America; time is wrong by one or two hours; summer time breaks my times; which time zone to save; timezone; GMT; timestamps are off by an hour
writing/key-message|the one thing people must remember; what is the main point of my talk; everybody understood something else
people/talent-pool|keep good applicants for later; list of people we could ask next time; second best candidate for the next job
people/employer-branding|why should somebody want to work for us; look good as a place to work; nobody answers our job ads
people/redundancy|the job disappears and the person did nothing wrong; we have to let 12 people go because the line closes; fewer jobs after two departments join
people/formal-warning|paper before you fire somebody; he comes late all the time and must sign it; yellow card at work
people/rejection-letter|letter that says we do not take you; tell an applicant no; mail to people who did not get the job
people/change-management|help people to accept the new system; they keep working the old way; how to introduce something new so that they do not get angry
people/service-level-agreement|the promise how fast support answers; contract says how quickly they must react; what we get back when the service is down
ui/autocomplete|search should suggest words while I type; list of ideas under the search box; it guesses the rest of the word
writing/organic-reach|people who find us for free, without ads; more followers without paying; visitors who did not come from an ad
writing/influencer-marketing|famous person shows our product for money; pay somebody with many followers to talk about us; youtuber recommends our product
analysis/reach|how many people saw the post; number of different people who saw the ad; how many persons did we get to
analysis/bounce-rate|when people leave the page without clicking; visitors close my page after a few seconds; how many people go away at once
visuals/seamless-texture|picture that repeats without visible edges; floor tiles look good next to each other; background image I can repeat; I see lines between the ground pictures
interior/bill-of-quantities|table with all works and amounts so that builders can fill in the prices; list how many metres and pieces the building needs; compare offers from more builders line by line
product/subcontractor|company that does part of the work for the main company; builder hired somebody else for the electricity; firm that works for our firm on one project
finance/retention-money|money we keep back until the defects are repaired; pay the last part a year after the work; hold some percent of the price from the builder
data/staging-table|table where I load the raw data first and then clean it; check the import before it goes to the real table; temporary place for new rows
security/managed-identity|login to azure service without password in the config; app signs in to the cloud by itself; no more secrets in the settings
sales/packing-slip|paper inside the box with a list of what is in it; list for the person who packs the order; sheet that comes with the parcel
sales/dropshipping|the seller sends goods straight from the factory to my customer; sell things I never have at home; shop without own stock
finance/chargeback|bank takes the money back because customer complained; customer disputes the card payment; lost the money and paid a fee on top
sales/discount-code|word I type at the end to pay less; code that gives 10 percent off; coupon for people from my newsletter; a short code that makes the order cheaper
sales/product-variant|the same shirt in different sizes; one product with more versions to choose; choose size and shade on one page
analysis/average-order-value|how much one customer spends in the shop on average; usual amount of one order; how big is a normal purchase; how much a customer spends per order
sales/abandoned-cart|people put things in the basket and leave without paying; customer filled the cart and went away; remind people who did not finish the order
data/bulk-insert|save many rows at once; insert a big file into the database fast; saving row by row takes forever
data/incremental-load|save only the rows which changed since last time; copy only new data every night; do not load the whole table again
office/absolute-reference|dollar sign in formula so it does not move; formula changes the cell when I pull it down; keep one cell the same in all rows; formula breaks when I copy it down
finance/price-elasticity|how many customers do I lose if I raise the price; do people buy less when it costs more; how strongly demand reacts to price
finance/gross-domestic-product|value of everything a country makes in one year; number that says if the economy grows; how rich is a country in total
finance/inflation|everything gets more expensive every year; money buys less than before; why prices in the shop go up
data/consumer-lag|kafka consumer is behind; how many messages wait to be read; stream reader does not keep up with new events
data/backpressure|the consumer is slower than producer; stop the sender when the receiver is full; memory grows because data comes in faster than it goes out
office/page-margin|white space at the edge of the paper when printing; empty border around the text on the page; printer cuts off the end of the lines
office/email-signature|my name and phone under every mail; contact at the bottom of my emails; text that is added to the end of each message
office/bcc|mail that goes to many people but they dont see each other; hide the addresses of the others; send one email to all clients secretly
finance/contingency|money aside for surprises; extra percent in the budget if something goes wrong; reserve for unexpected costs
product/deadline|last day when it must be finished; until when do I have to send it; date by which the work must be done
product/change-order|extra work that was not in the contract; client wants something else after we signed; paper for additional work and money
writing/preheader|grey text behind the subject in the inbox; what people see of the mail before they open it; second line under the subject on the phone
sales/cash-on-delivery|customer pays only when the package arrives; pay the postman; money to the driver at the door
teaching/exit-ticket|small question at the end of the lesson; quick check before they leave the class; paper that pupils give me at the door
people/shift-schedule|plan who works when in my shop; table with working hours of my people for next week; who is in the café on Saturday morning
writing/plagiarism|copy text from the internet and say it is mine; teacher says I stole sentences; is my essay too similar to the website
writing/counterargument|say what the other side thinks and then answer it; reason against my own opinion in the essay; what people could say against me
writing/thesis-statement|the sentence at the start of an essay that says what I want to prove; main point of my essay; one sentence with my opinion that the text defends
office/swimlane-diagram|process picture with a row for each department; who does which step and when it goes to the next person; steps sorted by team in stripes
office/flowchart|picture of a process with boxes and arrows; draw the steps and where yes or no leads; diagram that shows what happens after what
office/merged-cells|join several boxes in excel into one; one title over more columns; make one big cell from five small ones
teaching/answer-key|right answers on a separate page; solutions for the worksheet; page for the teacher with the results
teaching/reading-comprehension|text with questions for the class; check if the kids understood the story; short story and questions about it
teaching/jigsaw-method|every group learns something else and then they teach each other; mixed groups where each child explains one part; puzzle lesson
writing/testimonial|customer says something nice about us and we put it on web; kind words from a happy client with name and photo; show that other people were satisfied; comments of other customers on my page
writing/open-rate|how many people opened the email; nobody looks at my newsletter; share of readers who click on the mail to see it
sales/return-policy|customer wants money back; people send things back and I need rules; how many days can they give it back; money back for a broken product
feel/object-pooling|too many bullets on screen make the game slow; use the same enemies again instead of making new ones; lag when many things spawn and disappear
image/atmospheric-perspective|far mountains look blue and pale; make the landscape look deep; distant things fade into the mist
image/background-removal|cut out the product from the photo; only the cup without the table; make it transparent behind the person
backend/expand-and-contract|old and new column exist together for a while; change the database without stopping the app; rename a column and nothing breaks
backend/distributed-lock|only one server should run the job; same task runs on every instance at once; two workers take the same order
backend/cache-invalidation|clear the saved copy when the data changes; empty the cache after an update; page still shows the old price after I edited it
cooking/sous-vide|cook meat slowly in a water bath; meat in a plastic bag in warm water; steak at exact temperature; meat sealed in plastic, hours in water at 56 degrees; that stick machine you put in a pot to warm the water
making/stringing|plastic strings between parts of my 3d print; print looks hairy; spider web on the print
look/tabular-figures|numbers in a table jump when they change; digits have different widths; prices do not line up in the column
prompting/acceptance-criteria|how do we know it is finished; checklist to say yes, this is okay; what must work before I approve it
prompting/constraint|do it but without installing anything extra; it must fit into this budget; you are not allowed to go over this
prompting/context|AI has no idea about my situation; explain my company and project first; it answers like to a total stranger
prompting/few-shot-examples|here are three samples, make more like these; learn my way from these pairs; I show you several, you continue the same
prompting/output-format|give it to me as columns, not paragraphs; I wanted bullets and got long text; tell AI how the reply should look
prompting/reference|make it look like this website; I send you a link, do similar; copy the feeling from this screenshot
prompting/scope|only fix this, don't touch anything else; AI changed things I did not ask for; what is part of the job and what isn't; it keeps changing files I did not ask for; claude changes files I did not ask for
prompting/decomposition|break this huge job into smaller parts; too much at once, go one by one; divide the project into little tasks
prompting/edge-case|crashes when user types something weird; what if the name has 300 letters; rare situation nobody thought about
prompting/trade-off|faster but more expensive, what do I lose; pros and cons of each way; I can't have both, cheap and good
prompting/grounding|use just the files I gave you; don't answer from your head, quote my PDF; every sentence must be backed by my material; chatbot answers with things that are not in the docs
prompting/hallucination|ChatGPT makes things up; it gave me a book that isn't real; AI lies and sounds very sure; the AI invents facts and sources; AI says things that are not true; chatbot answers with things that are not in the docs; the model gives me false facts; the bot makes up order numbers
prompting/rubric|how many points for what, like at school; grade all essays in the same fair way; describe what is a 5 and what a 1; table that says how many points for what; how many points for each part of the essay
prompting/system-prompt|hidden text that tells the bot how to behave; where do I set permanent rules for my chatbot; main orders the AI gets before users write
prompting/role-prompting|pretend you are a lawyer; act like a senior developer; tell the AI who it should be
prompting/zero-shot-prompt|just ask, no samples given; request without showing how it should look; let AI try it with no demonstration
prompting/chain-of-thought|think out loud before you reply; show me how you got to this result; don't rush, go through it slowly first
prompting/prompt-chaining|feed this reply into the next request; first summary, then translate that, then email from it; several requests in a row, each uses the last
prompting/prompt-template|fill in the gaps and send again; I write the same message to AI every Monday; ready text where I only swap the customer
prompting/temperature|make the AI more creative or more boring; same question, every time a different reply; knob for how wild the answers are
prompting/token|how is the length counted for AI price; why does a long document cost so much; AI counts bits of words, not words
prompting/knowledge-cutoff|ChatGPT doesn't know the latest news; until which year does it have information; it thinks the old version is still newest
prompting/iteration|make it a bit better, then again; go back and forth until it is good; try, look, fix, and repeat
prompting/open-question|we still don't know this, write it down; things we have to decide later; nobody has answered this yet
prompting/assumption|AI guessed something and didn't tell me; I never said that, why do you think so; tell me what you are just supposing
prompting/first-principles|forget how everybody does it, start from zero; what do we know for certain, build from there; think from the ground up
prompting/confidence-level|how certain are you about this; tell me where you are only guessing; are you 50 or 95 percent sure
prompting/structured-output|I need clean JSON every time; my script crashes because AI adds extra sentences; reply always with the same keys
prompting/prompt-engineering|how to talk to ChatGPT properly; learn to ask AI the right way; course for writing better requests to AI
prompting/instruction|the order what the AI should do; I pasted text but didn't say what I want; clear command like shorten this
prompting/ambiguity|you understood me wrong, I meant the other; this sentence has two meanings; not clear which of them I mean
prompting/brainstorming|throw me twenty crazy suggestions; I have no idea, give me lots of options; let's invent names, no criticism yet
prompting/fact-checking|is this really true, verify it; look up if these numbers are correct; check it against Wikipedia or official site
prompting/brain-dump|I just talk, you make sense of it; get everything out of my head; long chaotic message, please organize it
prompting/sycophancy|AI always tells me I am right; stop praising me and be honest; it changes its mind when I complain
prompting/self-critique|check your own work and fix it; what is wrong with what you just wrote; be strict with yourself, then write again
prompting/leading-question|I put the answer in its mouth; don't you think it is great, too suggestive; ask neutrally so it doesn't just say yes
prompting/multimodal-prompt|send a picture and ask about it; attach screenshot and voice to my message; can I give AI photo plus words
prompting/reasoning-model|smarter AI that thinks longer; the one that says thinking for two minutes; quick AI fails at math, need slower clever one
prompting/decision-matrix|compare options with points and importance; which car to buy, count the score; grid with weights to pick the winner
agents/agent|AI that does the work, not just talks; let it click and run things alone; robot assistant that finishes the whole job
agents/claude-md|Claude forgets my project rules every time; where to write that we use tabs; notes about the repo Claude always sees
agents/skill|teach Claude a procedure it can use later; save my release steps so AI knows how; recipe the AI picks up when necessary
agents/hook|always run the formatter after each edit; automatic script when Claude does something; force it, asking the AI is not reliable
agents/subagent|send a helper to search and report back; let another Claude do this small thing; keep the mess out of my main chat
agents/plan-mode|don't code yet, first tell me the approach; Claude starts editing before I agree; look around and propose, touch nothing
agents/context-window|chat is too long and AI forgets the beginning; how much can it read at one time; my file doesn't fit into the AI; Claude forgets what we said at the start; the ai agent runs out of memory in a long chat; it forgot everything we said before
agents/compaction|Claude shortened our chat and lost details; squeeze the old messages to continue; make room by summing up the talk
agents/mcp-server|connect Claude to Jira; let AI look into my database directly; plug my company system into the AI
agents/git-worktree|two Claudes fight over the same files; work on two features at once in separate directories; second copy of the project without cloning
agents/diff|give me only the edited lines, please; red and green lines, before and after; what did the AI edit in this file
agents/slash-command|shortcut in chat starting with /; I type /review and it goes; quick word that launches my saved action
agents/sandbox|run it somewhere it can't break my computer; safe playground for untrusted code; lock the AI in a cage
agents/human-in-the-loop|ask me before you send the email; don't let AI decide alone, I approve; someone must click okay first
agents/orchestrator|boss AI that manages other AIs; one main that gives tasks to helpers; who coordinates all the bots
agents/parallel-agents|run several Claudes at the same time; why wait, do all three jobs together; many AIs side by side to be faster
agents/agent-loop|it does something, checks, and tries again; how the AI keeps going round until finished; think, do, look, again and again
agents/tool-use|AI should search the web instead of guessing; let the model call my function; give the AI a calculator; the bot should look up the order itself
agents/checkpoint|go back to how it was before; save the game before AI breaks it; rewind Claude to an earlier moment
agents/commit|save my changes in git with a message; make a snapshot of the code now; record what I did today in history
agents/branch|make a side copy to experiment in git; don't work on main, do it separately; own line for the new feature
agents/pull-request|ask colleague to check my code before joining; send my changes on GitHub for approval; please look at it and let it in; review my PR and tell me if something is wrong
agents/merge-conflict|git shows <<<<<<< and I am lost; we both edited the same place; git can't join our versions
agents/gitignore|don't upload node_modules to git; keep my .env out of the repo; git keeps showing junk files I don't want
agents/dry-run|show me what would happen, but don't do it; test the delete script without real deleting; simulate it first, just print
agents/vibe-coding|I can't program, AI builds my app; just tell AI what I want, never look inside; coding by feeling, if it runs it's okay
agents/slop|cheap AI garbage text everywhere; it smells like ChatGPT wrote it; empty nice sentences nobody needs
agents/overengineering|way too complicated for such a simple thing; AI made ten classes instead of one function; keep it simple, I don't need all this
agents/plugin|add-on that gives Claude new abilities; is there an extension for this; install a pack somebody already made
agents/repository|the project's home on GitHub; where is all the code stored with old versions; folder tracked by git
agents/terminal|black screen where hackers write; where do I type npm install; window without buttons, only commands
agents/readme|page that explains the project on GitHub; write a short intro how to run this; what is this repo about, first file
agents/push|upload my commits to GitHub; colleagues can't see my work, it's only here; send it from my laptop online
agents/clone|download the whole repo from GitHub; get the project to my machine first time; copy everything with git to local
agents/revert|undo one old commit but not the others; take back what we released yesterday; cancel that bad change in git
agents/usage-limit|Claude stopped, come back at 5 pm; I ran out of messages for today; how much can I use before it blocks me
agents/boilerplate|same boring starting code in every file; generate the usual skeleton for me; copy-paste stuff you always need
agents/context-engineering|decide what information to feed the AI; it got too much rubbish and got confused; give the agent only the right files
agents/atomic-commit|don't mix fix and redesign in one save; one change, one entry in git; split my big git save into clean ones
agents/rebase|put my work on top of newest main; my branch is behind, move it forward; straight git history without merge bubbles
agents/auto-accept-mode|stop asking permission for every edit; let Claude write without me pressing yes; approve all changes by itself
agents/monorepo|all our apps in a single repo; frontend and backend together in one git; one big repo instead of many
agents/lockfile|huge generated JSON next to package.json, why; works on my machine, other has different packages; everyone must install exactly the same versions
agents/branch-protection|forbid pushing straight to main; nobody merges without review and passing tests; lock main so AI can't break it
image/aspect-ratio|make it vertical for Instagram story; I need widescreen, not square; picture has the wrong shape, 16 to 9
image/depth-of-field|only the person sharp, rest blurry; everything is in focus and looks flat; how deep the sharp zone goes; photo where the background is blurred
image/focal-length|how many mm lens for portraits; nose looks huge, use a longer lens; wide or zoomed lens look
image/rule-of-thirds|don't put the person in the middle; the grid with nine boxes in the camera; move the subject to the side line
image/key-light|where should the strongest lamp be; most important lamp for the face; strongest one should shine from the left
image/golden-hour|sunset light, everything orange and soft; photo in the evening just before dark; that beautiful warm sun, low in the sky
image/negative-space|leave room for text on the left; too crowded, I want emptiness around; big blank area next to the product
image/camera-angle|photograph him from the ground looking up; bird view or from below; make her look small from above
image/shot-size|just the head or the entire body; too far away, come nearer to him; show him from the waist up
image/style-reference|make all pictures in the same look; use this image for the style only; every image looks like a different artist
image/camera-movement|slowly fly around the car in video; the video is static, move the view; zoom in, turn left, how to say it
image/inpainting|fix only the ugly fingers; repaint this spot, keep everything else; mark an area and AI changes just that
image/bokeh|blurry light circles behind the person; pretty glowing dots at night in back; round fuzzy city lights
image/backlighting|sun behind her, she is almost black; light shines from the back into camera; person standing before a bright window
image/softbox-lighting|soft light like in a photo studio; product photo with no harsh shadows; big white lamp box by the photographer
image/macro-shot|super close, see eye of the fly; detail of water drop on a leaf; tiny insect filling the whole picture
image/line-art|only black strokes, like a coloring book; drawing with contours and no shading; simple pen outline picture
image/film-grain|add noise like from an old camera; too clean and digital, make it vintage; little dots like in old movies
image/composition|how things are placed in the picture; picture feels messy, arrange it better; what goes left, right, front, back
image/color-grading|give the video that movie look; make all clips teal and orange; change the colors of footage after shooting
image/outpainting|make the picture wider, invent the rest; head is cut off, add what is missing; extend the background to the sides
image/upscaling|make small image bigger without blur; I need this in 4K; improve low quality picture for a poster
image/seed|how to get the exact same image twice; number that repeats the AI picture; I liked that one, keep it, change hat
image/negative-prompt|no text, no extra fingers, please; tell the AI what I don't want to see; field for forbidden things in image
image/character-sheet|my hero has another face in each image; front, side and back view of him; one page showing her from all angles
image/storyboard|draw the video like comics first; plan scenes in little boxes; picture by picture what happens in the ad
image/establishing-shot|show the city first, then the people; start of scene so viewer knows where; big opening view of the castle
image/jump-cut|youtuber video with silences chopped out; he hops from sentence to sentence; same view but time suddenly skips
image/b-roll|extra clips while someone is speaking; talking head is boring, show something else; filler video of the city and hands
image/exposure|photo is too dark or too bright; sky is burned out completely white; snow looks gray on my picture
image/aperture|f/1.8 or f/8, what does it mean; the hole in the lens, open it more; f number for blurry background
image/shutter-speed|my kids are blurry when they run; freeze the water drop in the photo; 1/1000 or one second, which one
image/time-lapse|clouds running super fast in video; flower opens in ten seconds; one photo every minute, make a film
image/vector-graphic|logo gets ugly when I enlarge it; SVG instead of PNG; printer wants file that scales to anything
image/white-balance|photos are too yellow indoors; skin is blue, fix the color of light; make snow really look like snow, not blue
image/three-point-lighting|how to place lamps for an interview; main lamp, fill lamp and back lamp; basic setup of lights for youtube
image/tracking-shot|camera goes along with the walking man; follow her from the side while she runs; ride next to the car and film
image/over-the-shoulder-shot|film dialogue from behind one person's back; see her face past his neck; conversation view, part of back visible
image/image-to-image|turn my sketch into a real painting; upload photo and make it anime; use my picture as the start, not text
image/photorealism|make it look like a real photo; it looks fake, like a drawing; I want nobody to notice it's AI
image/burned-in-subtitles|captions always visible, like on TikTok; put the spoken text into the video forever; viewer can't switch the captions off
image/thumbnail|cover picture for my YouTube video; little preview image people click on; people scroll past, need catchier cover
aiapps/rag|chatbot that answers from our company PDFs; look it up first, then reply; ask questions to my own documents; answers questions from company documents and does not make things up
aiapps/embedding|turn a sentence into a row of numbers; how computer knows two texts are similar; numbers that say what the text means
aiapps/vector-database|where to store all those number lists; Pinecone or pgvector, what is that; storage that finds the most similar items
aiapps/chunking|cut the PDF into smaller parts for search; how long should each piece of document be; whole book is too big, slice it
aiapps/reranking|right result is there but in tenth place; sort the found pieces once more, better; second check which hit is really best
aiapps/hybrid-search|combine exact words and similar meaning; AI search can't find part number X200; use both old and smart finding together
aiapps/evals|how do I test if my bot improved; automatic exams for the AI; I changed the prompt, did something break
aiapps/golden-dataset|list of questions with correct replies to test; answers our expert already confirmed; perfect examples to measure the bot against
aiapps/llm-as-judge|let another AI grade the replies; one AI checks the other's homework; too many answers, no human can mark them
aiapps/fine-tuning|teach the model our style with own data; train ChatGPT on my emails; prompt isn't enough, adjust the model itself
aiapps/prompt-caching|don't pay again for the same long beginning; reuse the unchanged part to be cheaper; API bill is high because of repeated instructions
aiapps/streaming|text appears gradually like in ChatGPT; show reply while it is being written; don't wait for the full message; the answer of the model comes word by word
aiapps/guardrails|stop the bot from saying stupid things; forbidden topics for our assistant; customers trick the chatbot, protect it
aiapps/fallback|OpenAI is down, use another one; plan B if the AI fails; switch automatically when there's an error
aiapps/model-routing|use cheap AI for simple stuff; automatically decide which AI gets the question; why pay the big expensive one for hello
aiapps/inference|cost of using the model, not teaching it; the moment when AI makes the answer; which graphics card to run it on
aiapps/citation|where did you get this from; little [1] number with link to page; show me the page it was taken from
aiapps/conversation-memory|bot forgets me every new chat; it should know my name next week; remember what we talked about before
aiapps/classification|sort emails into complaint, order, question; put a label on every ticket; which box does this message belong to
aiapps/entity-extraction|pull names and prices out of emails; get invoice number from messy text; find all people and companies mentioned
aiapps/semantic-search|search understands what I mean; finds car when I write automobile; no results because I used another word
aiapps/multimodal-model|AI that can see and hear too; one AI for pictures, voice and writing; does this AI understand images
aiapps/open-weight-model|free AI I can run at home offline; Llama or Mistral, downloadable; our data can't leave, need own AI
aiapps/content-moderation|remove hate and nudity from comments; block rude posts automatically; users write nasty things, filter it
aiapps/sentiment-analysis|are customers happy or angry in comments; detect the mood of reviews; is this tweet good or bad about us
aiapps/speech-to-text|write down what was said in the recording; dictate instead of typing; make a transcript from audio
aiapps/top-k-retrieval|how many found pieces should I send; take just the first five hits; bot gets too many passages, limit the count
aiapps/query-rewriting|user asks too short, make it clearer first; fix the question before looking it up; and what about her, search finds nothing
aiapps/metadata-filter|look only in documents from 2026; bot mixes up contracts of different clients; narrow it by author and date first
aiapps/time-to-first-token|how long before the bot starts talking; nothing happens for five seconds, then text; reaction of the AI is slow at start
aiapps/batch-processing|do all thousand at once during the night; cheaper if I don't need it immediately; process whole pile, results tomorrow
aiapps/quantization|make the model smaller to fit my GPU; 4-bit version, what does it mean; shrink AI so it needs less RAM
ml/training-data|what does the AI learn from; we need more examples to teach it; pictures and texts the model studied
ml/test-set|final exam for the model; put some examples away and never show them; honest check on unseen cases at the end
ml/overfitting|it memorized everything and fails on new stuff; great in the lab, terrible in reality; learned by heart instead of understanding
ml/underfitting|model is too dumb, bad everywhere; it didn't even learn the basics; straight line for data that is curved
ml/data-labeling|somebody must tag all the pictures by hand; click cat or dog a thousand times; people mark the correct answer for AI
ml/accuracy|how many percent does it get right; correct answers out of all; is 95 percent right good enough
ml/false-positive|alarm rang but it was nothing; normal email ended up in spam; test says ill but I am healthy
ml/false-negative|it missed a real problem; test says healthy but I am ill; spam got through and nobody noticed
ml/neural-network|computer brain with connected neurons; many layers with dots and lines between; AI that works like the brain
ml/decision-tree|flowchart with yes and no questions; if older than 30 go left, else right; model I can draw and explain to boss
ml/supervised-learning|learn with a teacher who knows the answers; show it photos already named cat or dog; we have solved examples, learn from them
ml/validation-set|practice exam to pick the best version; data for tuning, not for final check; middle part between learning and last test
ml/feature-engineering|make better columns from the raw data; calculate age from birthday for the model; which inputs would help it guess better
ml/confusion-matrix|it mistakes cats for dogs, how often; grid of real versus guessed; see which kinds get swapped
ml/precision|when it says yes, can I trust it; too many of its alarms are wrong; how many of the hits are real
ml/recall|did it catch all of them; it finds only half of the frauds; how many sick people did we miss
ml/class-imbalance|almost all examples are normal, few are bad; 99 percent no, so it always says no; too few fraud cases compared to the rest
ml/cross-validation|split into five parts and rotate them; test it several times on different pieces; small data, each bit is exam once
ml/clustering|group my customers, I don't know how; find which things belong together by itself; make piles of similar without names
ml/loss-function|how does it measure its own mistake; number that should go down in training; penalty score for bad guesses
ml/learning-rate|it learns too fast and goes crazy; training takes forever, bigger steps; how strongly it changes after each error
ml/hyperparameter|knobs I must set before training; how many layers and trees should I pick; try different settings to find the best
ml/data-augmentation|few pictures, so flip and rotate them; make fake extra examples from the originals; get more examples without taking new photos
ml/model-drift|it used to work, now it's worse; predictions got old since people changed; when should we train it again
ml/decision-threshold|from how many percent do we say yes; too strict or too soft, move the line; where is the border for spam
ml/reinforcement-learning|learns like a dog with treats; AI plays the game a million times; reward it when it does well
ml/gradient-descent|walk down the hill to the smallest error; how does training actually find best numbers; little steps downwards until it stops improving
ml/regularization|stop the model from getting too complicated; punish big weights, L1 L2 thing; keep it simple so it doesn't memorize
ml/target-leakage|suspiciously perfect, it is cheating somewhere; the answer is hidden in the input; it knows something from the future
ml/gradient-boosting|XGBoost, how does it work; next tree repairs errors of the previous one; team of weak trees in a row
feel/hitstop|game stops for a blink when I strike; tiny pause at the punch to feel power; hits feel weak, no freeze; player hits the enemy and nothing really happens
feel/screen-shake|camera wobbles when bomb goes off; make the picture shiver after big impact; it makes me dizzy, turn off the shaking
feel/coyote-time|I jumped at the edge but fell; let me jump slightly too late; cartoon guy still standing in the air; I miss ledges when I jump
feel/input-buffering|I pressed too early and nothing happened; remember my button until he lands; game eats my jump presses
feel/easing|movement starts and stops too suddenly; make it slow down smoothly at the end; menu slides in like a machine
feel/squash-and-stretch|make the ball rubbery like in cartoons; character looks stiff, no elasticity; flat when landing, long when jumping
feel/knockback|enemy flies backwards when I punch him; hit throws me off the platform; monsters don't move when I hit them
feel/juice|game feels boring to touch, no pop; add sparks, sounds and bounce to everything; it works but there is no satisfaction; enemy dies and it feels like nothing happened; player kills the enemy and nothing really happens
feel/animation-cancelling|I can't roll until the swing finishes; interrupt the attack with another move; character ignores me until he ends motion
feel/hitbox|he didn't touch me and I died; the area that hurts is too big; my bullet goes through his head
feel/invincibility-frames|short blinking when nothing can hurt me; I die instantly from one touching enemy; protect me a second after damage
feel/haptics|phone buzzes when I tap; controller should rumble; I want to feel it in my hands
feel/anticipation|he should bend knees before jumping; movement comes from nowhere, no preparation; pull arm back before throwing
feel/recoil|weapon jumps up when shooting; my aim climbs with every bullet; gun pushes back into shoulder
feel/muzzle-flash|fire from the gun when it shoots; quick spark at the pistol's tip; shooting looks weak, no light from barrel
feel/hit-reaction|enemy doesn't care when I shoot him; he should flinch and hold his arm; zombie shows no pain
feel/ragdoll|dead body falls like a puppet; corpse tumbles down the stairs funny; floppy character with no muscles
feel/dash|quick rush forward with shift; sudden sprint to cross a gap; character zips to the side in a flash
feel/double-jump|hop again while flying; press space twice to get higher; second hop without touching ground
feel/aim-assist|gun sticks a bit to enemies on gamepad; shooting with controller is impossible, help me; game secretly pulls my gun to the target
feel/dead-zone-stick|character walks alone, I touch nothing; my old controller drifts; ignore tiny joystick movement
feel/cooldown|skill is grey, I have to wait; button with a clock running on it; players spam the spell, add a pause
feel/attack-windup|he lifts the hammer too long before striking; time between pressing and the blow landing; big weapon should start slower
feel/recovery-frames|I missed and now I can't move; after swinging he is stuck and vulnerable; punish the player for missing big attack
feel/combo|punch punch kick in a row; press X three times for a series; string hits together without a break
feel/input-lag|I press and it reacts late; controls feel slow like in mud; mouse is behind my hand
feel/crosshair|little plus sign in center for shooting; I don't see where I am pointing; dot in the middle of an FPS
feel/collision-detection|player walks through walls; how does the game know they bumped; objects go through each other
feel/frame-rate|game is choppy, only 20 FPS; I want it smooth at 60; it stutters like slides
feel/parry|block at the last second and he staggers; knock his sword away with right timing; Dark Souls shield trick, then strike back
feel/dodge-roll|somersault to escape the attack; tumble on the floor like in Souls games; press B to tumble away
feel/damage-numbers|digits flying out of the monster; show how much I took from him; little yellow -50 above the enemy
feel/key-rebinding|I want to change the controls; can I jump with another button; WASD doesn't suit me, let me set it
feel/charge-attack|hold longer for a stronger hit; bow gets more power while I keep pressing; fill up the shot, then release
feel/delta-time|game runs faster on my better PC; movement depends on FPS, fix it; multiply speed by seconds between two pictures; game runs faster on a 144hz monitor
feel/raycast|laser from the player to see what's ahead; what object is under my mouse in 3D; is there a wall between me and him
feel/linear-interpolation|number halfway between A and B; 30 percent of the way from start to end; move smoothly from this point to that
feel/terminal-velocity|falling gets too fast, put a maximum; skydiver doesn't speed up forever; limit how quick he drops
feel/hitstun|enemy is frozen after my punch, can't answer; I get hit and my buttons don't work; how long is he dazed after a blow
feel/lock-on|camera should stay on the enemy I pick; keep looking at the boss like in Zelda; I lose the target while circling him
feel/friction|character slides like on soap; he doesn't stop when I release the key; ice slippery, carpet not
feel/fixed-timestep|physics behaves differently on every PC; calculate movement 50 times per second always; jump height changes with FPS
design/core-loop|what does the player do over and over; fight, collect, upgrade, and again; the heart of the game in one circle
design/telegraphing|let me see the attack is coming; red circle on floor before explosion; I died and couldn't know it; enemy shows what he will do before the attack; enemy shows what he will do before he hits; enemy attacks without any warning
design/difficulty-curve|game should get harder little by little; how hard is each level, draw it; first too easy, later too hard; too hard at the beginning and people leave the game
design/progression|I play for hours and nothing improves; give players something new to earn; getting better and opening new stuff
design/risk-and-reward|dangerous way has better treasure; do I dare to go for more gold; double or nothing feeling
design/vertical-slice|one level fully polished to show publisher; short demo that looks like the finished game; make five minutes perfect, rest later
design/greyboxing|build the map from simple cubes first; test the room without any art; ugly level just to try walking
design/emergent-gameplay|players do crazy things we didn't design; fire plus grass plus wind makes surprise; funny stories happen by themselves in game
design/onboarding|new people quit after two minutes, confused; teach the controls without long text; first steps for beginners
design/dominant-strategy|one tactic beats everything; why use anything else, this is best; everyone plays the same way and wins; all players buy the same sword in the shop
design/game-mechanic|one thing you can do in the game; the jumping and grappling rule itself; how does this part of play work
design/meta-progression|I died but I keep my upgrades; permanent bonuses between runs; start again a bit stronger, like Hades; player gets stronger with each run but loses items after death
design/roguelike|game like Binding of Isaac; die and begin from zero, new dungeon; every run is different and death is final
design/procedural-generation|world like Minecraft, made by the computer; endless levels nobody drew by hand; random dungeons generated by algorithm
design/loot-table|what drops from the monster and how often; 1 percent for legendary sword; percentages for chest contents; random items from a killed enemy
design/skill-tree|spend points and open next perks; screen with connected icons of abilities; choose mage path or warrior path
design/build-variety|everyone should play a different character setup; many ways to combine items and win; all players end up with same gear
design/power-curve|how strong is the hero at level ten; graph of getting stronger over time; player becomes a god too early
design/power-creep|new cards are always better than old; every update makes my gear garbage; numbers grow with each expansion
design/snowballing|who leads at the start always wins; rich player gets richer, no comeback; one early kill and game is decided
design/fail-state|when is it game over; what makes the player lose; you can't lose in my game
design/win-condition|what do I need to do to win; when does the match end with victory; capture the flag or most points
design/player-agency|it doesn't matter what I do; game plays itself, I just watch; story ends the same whatever I pick
design/meaningful-choice|choosing is hard because both are good; fake options, one is obviously better; I want players to think before picking
design/pacing|too much action, no time to breathe; calm part, then exciting, then calm; middle of the game drags
design/environmental-storytelling|skeleton with a letter says what happened; tell the story by objects in rooms; understand the past just by looking around
design/soft-lock|I'm stuck forever and must restart; sold the item I need, can't continue; game still runs but no way forward
design/playtest|give it to strangers and look where they struggle; let friends try my game; I need people to test if it's fun
design/boss-fight|big bad guy at the end; giant monster with own music; final enemy of the level
design/experience-points|get something for killing monsters, then grow; collect enough from fights to level up; bar fills and I become level 5
design/hit-points|how much life is left; hearts that disappear when I'm hurt; enemy has 100 health
design/power-up|mushroom that makes Mario big; grab the thing and be faster for a while; temporary bonus lying on the ground
design/critical-hit|sometimes I strike for double, lucky; big yellow number by chance; 10 percent chance for extra strong blow
design/grinding|killing the same mobs for hours, boring; I have to farm gold forever; repeat it until I'm strong enough
design/side-quest|small extra missions, not necessary; do something else than the main story; help villagers for bonus reward
design/status-effect|poisoned, burning or frozen for some seconds; icon above health says I'm slowed; temporary curse or boost on character
design/matchmaking|I always get opponents who are too good; find me a fair rival online; waiting for players of my level
design/progression-gating|can't go there until you have the key; locked area until level 20; player goes too early where he shouldn't
design/fog-of-war|map is dark where I haven't scouted; hide enemy army in strategy game; black clouds over unexplored map
design/counterplay|there is no defense against this hero; how can I beat that sniper; every trick should have an answer
design/time-to-kill|enemies die too fast, two bullets; how many shots until he drops; fights are over in half a second
design/diminishing-returns|more of the same helps less and less; stop players from stacking only speed; tenth upgrade gives almost nothing
design/difficulty-spike|this one level is impossible, others fine; everyone stops playing at level 6; suddenly a wall, way too hard
design/level-design|how to build an interesting map; where to place enemies, doors and secrets; my stage is one long empty corridor
design/landmark|big tower I can see from everywhere; players don't know where they are; something tall for finding direction
design/point-of-interest|map is empty, nothing to discover; ruins and caves worth walking to; question marks on the map in Witcher
design/minimap|little round map in the corner; small radar showing where I am; I keep opening the big map, too slow
design/fast-travel|teleport to places I already visited; walking back is so long and boring; click on a town and I'm there
design/quality-of-life-improvement|add sort button, too much clicking; small comfort fixes that players ask for; remove little annoying things
design/exploit|players cheat with a bug for infinite money; loophole in the shop, buy cheap sell high; someone found a trick that breaks economy
design/spawn-point|where does the player show up at start; enemies appear right on top of me; I come back to life at this spot
design/replay-value|finished once and never touched it again; reason to play it a second time; is it still fun after the ending
design/pathfinding|enemies get stuck behind a table; how does he find the way around; A star, shortest route through maze; enemies get stuck on the walls
design/navigation-mesh|mark the floor where NPCs can go; blue walkable area in Unity; characters try to walk on tables and water
visuals/global-illumination|red wall should color the white floor; room is black where lamp doesn't reach; light bounces around like in reality
visuals/ambient-occlusion|objects look like floating, no contact shadow; darker in the corners and cracks; SSAO setting in games, what is it
visuals/rim-light|glowing edge around the character; hero is lost in the dark, separate him; thin bright line on hair and shoulders
visuals/bloom|make the lamps glow; neon with shiny haze around; everything bright is blurry and too glowing
visuals/field-of-view|slider for wider view, I get sick; I see too little on the sides; camera is too zoomed in first person
visuals/parallax|background moves slower than foreground; 2D game looks flat when scrolling; layers sliding differently for 3D feeling; background moves when the player walks
visuals/silhouette|recognize the character just from his shadow; all enemies have the same body shape; black cutout must still be clear
visuals/value-contrast|turn it to grayscale and everything disappears; light and dark are too similar; text is hard to see, same brightness
visuals/texel-density|some objects are sharp, others blurry up close; textures have different resolution side by side; how many pixels per meter on models
visuals/level-of-detail|simpler model when far away; trees change shape when I come closer; don't draw every leaf in the distance
visuals/draw-call|too many objects, CPU can't keep up; join things together so it renders faster; batching, reduce number of render orders
visuals/shader|code for the graphics card that makes water; how to do glowing dissolve effect; material with wavy moving surface
visuals/art-direction|everything looks like from different games; we need one clear visual style; who decides how the game looks overall
visuals/normal-map|purple blue picture for bumps; make bricks look 3D without more polygons; surface is too smooth, fake the relief
visuals/pbr-material|realistic metal, wood and plastic surfaces; gold looks like yellow paint; metallic and rough settings that behave physically
visuals/roughness|floor is too shiny; make it dull instead of polished; how sharp are the reflections on it
visuals/albedo|plain color of the thing with no shading; texture has shadows painted in, remove them; just the raw paint color
visuals/light-baking|calculate the shadows in advance to run faster; lamps don't move, save the result once; lightmap for a static room
visuals/fog|mist that hides far mountains; you can see where the world ends; make the distance hazy and grayish
visuals/motion-blur|picture smudges when I turn quickly; fast car should look streaky; turn that smearing off, I hate it
visuals/tone-mapping|HDR scene looks burned on my monitor; bright parts are all white, bring detail back; ACES or filmic, what does it do
visuals/anti-aliasing|jagged lines, looks like steps; edges of roof are saw-toothed; MSAA or FXAA, make borders smooth
visuals/pixel-art|graphics like on old Nintendo; retro look with big blocks; tiny 16x16 drawing, square by square
visuals/color-palette|which colors go together for my game; too many colors, choose just a few; set of shades we stick to
visuals/sprite-sheet|whole walking animation in one PNG; many little frames in a grid; cut the image into animation steps; texture atlas, all small pictures packed in one image
visuals/tileset|grass, water and road squares for map; pieces to build 2D levels like puzzle; blocks that connect to each other seamlessly; tilemap, build the level from square pieces
visuals/z-fighting|two walls blink through each other; flickering stripes where planes overlap; poster on wall flashes when I move
visuals/occlusion-culling|don't render what is behind the wall; game is slow though I see one room; skip things I can't see anyway
visuals/particle-system|how to make fire and smoke; lots of little sparks flying; snow falling and dust effect in Unity
visuals/decal|sticker on the wall, like blood or graffiti; put bullet marks where I shoot; dirt splash laid over the surface
visuals/focal-point|where should the eye look first; I don't know what is important in the picture; players walk past the door unnoticed
visuals/readability|too much chaos, I can't see what's happening; effects cover the enemies; understand the situation in one second
visuals/texture|put a wood picture on the model; my 3D object is just gray; image wrapped around the box
visuals/sprite|2D picture of my character with no background; small flat image that walks around; draw an enemy PNG for my 2D game
visuals/heads-up-display|health bar and ammo on the screen; info in corners during playing; too many bars on screen, hide something
visuals/skybox|sky around the whole level; behind the map is just black nothing; big cube with clouds inside
visuals/post-processing|filters over the final image, like Instagram; vignette and glow added at the end; make whole screen look cinematic afterwards
visuals/concept-art|sketch how the monster could look; paintings before modeling starts; draw several ideas of the castle first
visuals/ray-tracing|RTX, real mirrors and reflections; realistic light but it kills my FPS; mirror should show things behind me
visuals/directional-light|sunlight for the whole outdoor scene; shadows should all fall the same way; the sun lamp in Unity
visuals/alpha-channel|remove white background, make it see-through; PNG with transparency; which parts of picture are invisible
visuals/emissive-material|object glows in the dark by itself; screen or lava that shines without a lamp; make robot eyes light up
visuals/orthographic-projection|camera without perspective, like isometric games; far things don't get smaller; flat view as in technical drawing
visuals/screen-tearing|picture is cut horizontally when I move; turn on VSync, image splits; top and bottom don't match for a moment
visuals/mipmap|ground sparkles and shimmers far away; smaller versions of texture for distance; tiles in the distance make noisy patterns
visuals/overdraw|lots of transparent smoke makes the GPU slow; same spot is drawn many times over; too many see-through layers on top
sound/foley|record footsteps and rustling jacket for film; movie scene feels dead without body noises; make fake horse hooves with coconuts
sound/ambience|the place feels too silent, add background noise; want cafe chatter humming behind everything; empty room needs some life in air
sound/adaptive-music|soundtrack should react to the fight; song gets wilder when boss is nearly dead; score follows what player is doing
sound/sound-cue|beep so I know it is my turn; let me hear when cooldown is over; audio hint without looking at screen
sound/ducking|song should go down when narrator talks; background track covers the speech, lower it automatically; make tune step back during dialogue
sound/reverb|make it sound like in big church; my singing is too dry, add room feeling; voice should ring on like in empty hall; voice sounds like in a bathroom; echo in the voice of my video; remove the echo of an empty room
sound/equalization|too much boom, not enough treble; my mic sounds muddy, fix the tones; turn down lows and raise highs
sound/compression-audio|I keep reaching for volume knob during movie; make quiet words and screams more even; tame the sudden peaks in my podcast
sound/loudness-normalization|every song on playlist plays at other volume; make all my videos equally loud; next clip always blasts my ears
sound/seamless-loop|background tune has a gap when it restarts; make the music go round forever without noticing; I hear where the song begins again
sound/tempo|song is too slow for dancing; speed up the beat; how many beats in one minute; how many bpm should the song have
sound/instrumentation|replace guitar with piano and violins; which band members should play here; I want only flute and cello
sound/major-and-minor|make this tune sound sad instead of cheerful; why is this song so gloomy; switch the mood from bright to dark notes
sound/chord-progression|which guitar grips come after each other; same four piano harmonies as every pop song; what harmony should follow G and C
sound/verse-and-chorus|song needs a bit everybody sings along; lyrics repeat, then new lyrics, then repeat; how to build a pop song text
sound/spatial-audio|I can't tell where the shots come from; 3D sound in headphones, also above me; footsteps should come from the correct direction
sound/low-pass-filter|make it sound like party behind a wall; cut the high frequencies, keep the bass; song as if my ears are covered
sound/stem|give me only the vocals of this song; split the track into separate instruments; I need the drums alone for remix
sound/audio-bus|turn all effects down together with one control; group my sounds to change them at once; options menu needs own volume for speech
sound/sound-effect|add a boom when the bomb explodes; need a short swoosh for the sword; button should make click noise
sound/melody|the tune that gets stuck in my head; I can whistle it but don't know lyrics; song has beat but nothing to sing
sound/mixing|guitar is too loud against the vocals; put my recorded instruments together nicely; everything fights in my song, nothing is clear
sound/crossfade|blend one track into the next like DJ; no silence between two songs please; old music melts into the new one
sound/voice-over|someone talks over my video, not visible; need narrator for my explainer clip; read my script on top of footage
sound/panning|put guitar left and piano right; everything sounds stuck in the center; sound should travel from one earphone to other
sound/text-to-speech|robot should say what I wrote; let my phone read the article to me; make spoken audio from my script
sound/clipping|my mic breaks when I shout; sound is crunchy because volume was too high; recording goes into red and gets distorted
sound/attenuation|far things should be less loud; radio is equally loud across whole map; sound should die out when I leave
sound/midi|save piano playing as notes, not audio; connect my keyboard to music program; want to edit single notes after playing
sound/stinger|short scary hit when monster jumps out; quick ta-da when quest is finished; one-second musical shock for the reveal
sound/time-signature|is this song in three or four; how many beats before I count again; those two numbers at start of sheet music
sound/sample-rate|44.1 or 48 kHz, which one to pick; audio plays like chipmunk after wrong kHz setting; how often is sound captured each second
sound/mastering|my finished track sounds weaker than on Spotify; final touch before I publish the song; make all album songs ready for release
sound/key-change|everything moves up a tone near the end; singer suddenly goes higher in last refrain; song lifts up and feels fresh again
sound/adsr-envelope|synth sound should fade in slowly like strings; note stops too abruptly when I release key; make it pluck short or swell long
sound/syncopation|make the groove more funky, off the beat; rhythm is too square like a march; hits come where I don't clap
threed/topology|polygon flow is ugly around the mouth; how should quads run on my character; wireframe is a mess and bends strangely
threed/retopology|turn my heavy sculpt into clean game model; redraw the wireframe over my scan; make new quads on top of ZBrush figure
threed/polygon-count|how many triangles can my character have; model has too many triangles, game is slow; reduce number of faces for mobile
threed/low-poly|blocky look like old PlayStation games; cute angular trees made of few triangles; I like that simple paper-folded 3D style
threed/uv-unwrapping|texture is stretched and wrong on my model; cut the model open like cardboard box; checker pattern looks crooked on the surface
threed/rigging|put a skeleton in my character; my model is a statue, I can't pose it; add joints and controls so I can animate
threed/skinning|shoulder pulls the belly when I move it; paint which bone affects which area; skin collapses strangely around the joints
threed/keyframe|set position here, then there, computer fills between; mark the important moments on animation timeline; little diamonds on the timeline
threed/inverse-kinematics|move the hand and elbow follows; feet float or sink on uneven ground; I drag the foot, leg bends by itself
threed/animation-state-machine|character attacks and swims at same time; rules for when run can switch to jump; my if-else for walking, falling, attacking is chaos
threed/idle-animation|hero is frozen like statue when I don't press; make him scratch his head while waiting; character should look alive when doing nothing
threed/walk-cycle|legs should go left right again and again; make my character stroll in a loop; his steps look like sliding on ice
threed/boolean-operation|subtract cylinder from cube; merge two solids into one; punch window openings into my wall
threed/bevel|soften the corners of my cube; edges should catch a bit of light; table looks razor sharp, not realistic
threed/pivot-point|object spins around the wrong spot; move the origin to the corner; wheel wobbles because center is off
threed/modular-kit|snap-together pieces like Lego for levels; make many buildings from few reusable parts; walls should click together on the grid
threed/high-poly-bake|keep wrinkles and scratches but on simple model; put sculpt detail into normal map; cheap model should look like expensive one
threed/mesh|the wireframe thing that makes the shape; my 3D object has holes in surface; what are vertices and triangles together called
threed/extrusion|make a flat logo thick; drag the floor plan up into walls; turn 2D outline into 3D block
threed/digital-sculpting|like modelling clay but on computer; make wrinkles and muscles with a pen tablet; I want to carve a creature in ZBrush
threed/rendering|Blender takes three hours to make one image; turn my scene into a realistic photo; export the final picture from camera
threed/motion-capture|record my own body for game character; use real dancer's movements in animation; suit with sensors that copies acting
threed/t-pose|character stands like a scarecrow; model is stuck with arms out like airplane; default stance before bones are added
threed/subdivision-surface|my cube becomes round like a ball; make rough model smoother without editing every point; blocky cage outside, smooth form inside
threed/edge-loop|add another ring around the knee; cut a line all around the cylinder; need more rings so finger can bend
threed/face-normal|model looks inside out; some polygons are see-through from one side; flip the direction of black surfaces
threed/blend-shape|make mouth shapes for talking; slider for angry and happy face; morph the head from thin to fat
threed/animation-curve|movement is robotic, needs slow start and end; edit the easing between two poses; ball should speed up while falling, change graph
threed/collision-mesh|player walks through the wall; I get stuck on tiny details of stairs; bullets hit air next to the object
threed/photogrammetry|scan my shoe with phone camera; make 3D object out of many pictures; copy real building into game from drone shots
threed/instancing|game is slow with so much grass; repeat same rock thousand times cheaply; draw the whole crowd in one go
threed/heightmap|make hills from black and white image; white is peak, black is valley; import real terrain into my game as picture
story/premise|describe my novel in one sentence; what if dogs could vote, that kind of start; I need the core concept for a book
story/inciting-incident|what kicks off the adventure; letter arrives and nothing is the same again; my beginning is long and nothing gets going
story/stakes|why should I worry about hero; make it matter if she loses; no danger, so nobody is excited
story/character-arc|coward slowly becomes brave; my hero is same on last page; show how she grows during the book
story/foreshadowing|plant small clues before the big surprise; ending came from nowhere, prepare the reader; gun on the wall fires later
story/show-don-t-tell|don't write she was sad, make me see it; text only names feelings, I feel nothing; let gestures reveal what he feels
story/subtext|characters say everything too directly; what is between the lines; she says fine but she is furious
story/exposition|too much explaining on first pages; how to tell the history without boring lecture; reader is lost, doesn't know the background
story/point-of-view|should I write with I or he; the narrator knows thoughts of everyone; tell it through the eyes of dog
story/world-building|invent a kingdom with own religion and money; make my planet believable; how does magic work in my land
story/branching-dialogue|player picks a reply and NPC reacts; talking with characters is always the same; conversation tree with different answers
story/plot-hole|that makes no sense, the door was locked; find mistakes in logic of my story; how could she know that already
story/cliffhanger|stop at exciting moment so they watch next episode; episode finished and I must know what happens; leave readers hanging
story/pacing-story|too slow, I almost fell asleep reading; everything happens too fast at the end; which scenes should I cut, it is long-winded
story/conflict|my characters have nothing to fight about; no trouble between them, it is dull; two people want the same thing
story/three-act-structure|how to divide my script into parts; setup, then trouble, then solution; classic movie outline in 3 pieces
story/voice-character|grandpa and child sound identical; I can't tell who is talking without names; give each one own slang and manner
story/protagonist|the hero of my book; who do we cheer for; central figure we follow all the time
story/antagonist|I need a good villain; the bad guy who blocks the hero; who is the enemy in my story
story/backstory|what was his childhood like; why is she so afraid of water; give my hero a past
story/plot-twist|surprise ending nobody expects; it turns out the friend was the killer; my story is too predictable
story/flashback|show his memory of the war; scene goes back to when she was child; jump into past in the middle
story/climax|the final battle, the biggest scene; everything leads up to this showdown; the end feels weak, no big peak
story/theme|what is my novel really about, deep down; the message behind the story; is this book about love or power
story/trope|it's so typical, chosen one saves the world; enemies become lovers, seen it hundred times; list of things that always happen in fantasy
story/story-beat|list every little turn in this scene; what happens moment by moment; mark where the mood shifts in script
story/subplot|side story about her brother; something else should go on besides the main quest; add small romance on the side
story/hero-s-journey|farm boy goes on adventure and comes back wiser; same pattern like Star Wars and Lord of Rings; mentor, trials, reward, return home
story/breaking-the-fourth-wall|Deadpool talks to us; actor winks at the viewers; he knows he is in a movie
ui/visual-hierarchy|my eyes don't know where to go; important thing is lost among the rest; make main info pop, rest quieter
ui/call-to-action|visitors read but nobody signs up; big Buy now thing; make people click and order; landing page for my game; landing page for my bakery; page that sells my product; sentence that makes people click buy; the line at the end of a post that tells people what to do; sentence at the end of a letter which says what the parents should do; button text that says what to do; the line where people decide to click the button; the button that you want people to press
ui/empty-state|nothing here yet, what to show; fresh account looks broken with no items; friendly picture and hint when list has zero; what to show when there are no orders yet
ui/skeleton-screen|gray boxes blinking before the text comes; fake outline of page during loading; like Facebook shows gray bars at first; show that something is loading
ui/toast|little popup says Saved and vanishes; short notice at the bottom, no clicking needed; brief info bubble after I send
ui/modal|popup in the middle, background goes dark; box I must close first; can't click anything behind the window
ui/accordion|FAQ where questions unfold; click plus sign to see more text; sections that fold open and shut
ui/sticky-header|menu disappears when I go down; header stays at the top of the screen when the user scrolls; keep the top bar glued up there; I must scroll back up for navigation; menu stays on top when I scroll
ui/responsive-layout|page looks broken when I resize the window; everything falls apart on a small screen; same site for phone and big monitor
ui/inline-validation|show red error right when I type badly; I learn about mistakes only after submit; green tick next to field when password ok
ui/design-tokens|change brand color in one place only; variables for all colors and spaces; designers and code use different blues
ui/dropdown|pick your country from the list that unfolds; select box with little arrow; options hidden until I click the field
ui/tooltip|I don't know what this icon does; little text when mouse stays over; yellow help bubble near the cursor
ui/popover|little bubble with profile info when I click; mini window attached to the button; small box with options, page stays usable
ui/side-panel|drawer that comes from the edge; open item info without leaving the list; settings slide in next to content; menu on the phone that slides in from the side
ui/bottom-sheet|menu comes up from lower edge on mobile; like Google Maps place info I pull up; panel I can drag up with thumb
ui/tabs|switch between Photos, Reviews and Info; like paper folders with labels on top; click label, other content in same place
ui/breadcrumbs|I'm deep in the shop and lost; small links showing which category I am in; go back one level up, Home > Shoes
ui/badge|red dot with number on the icon; show count of unread on the app; little New label on the product
ui/carousel|slideshow with arrows left and right; banner images that rotate; flip through product photos
ui/hero-section|huge photo with slogan at the top; first thing visitors see on homepage; big welcome area with title and button; landing page for my game or shop
ui/card|show products as tiles; little rectangles with photo, name and price; like Pinterest boxes
ui/navigation-bar|main links like Home, Shop, Contact; visitors can't find other pages; menu strip across the top
ui/hamburger-menu|three little stripes in the corner; where did the menu go on mobile; tap the lines and links come out; menu hides behind three lines on the phone
ui/progress-bar|how many percent is finished; line that fills up while installing; I don't know how long I must wait
ui/spinner|rotating wheel while I wait; app looks frozen, show it is working; circle going round and round; user does not see that something is loading
ui/toggle-switch|like light switch in phone settings; slide it to turn wifi on; little lever, green means active
ui/radio-button|pick just one, S or M or L; round dots where selecting one clears other; user can select two answers but shouldn't
ui/placeholder-text|light example inside input, like name@mail.com; hint vanishes when I start typing; empty input should say what goes there
ui/confirmation-dialog|I deleted it by accident; ask Are you sure first; yes or no window before removing
ui/data-table|like Excel inside my app; click column title to sort; big list with columns, checkboxes and pages
ui/drag-and-drop|grab it and put it elsewhere; reorder my tasks by pulling them; throw files into the browser window
ui/focus-state|no outline around the field when using keyboard; can't see which button Enter will press; blue ring around active input
ui/disabled-state|button is faded and can't be clicked; block Submit until form is filled; why is this option greyed out
ui/hover-state|button should light up when cursor is on it; nothing shows that this is clickable; mouse goes over and it gets darker
ui/checkbox|tick all that apply; I agree to terms, little box; select several toppings for pizza
ui/text-field|where do I write my name; input for one line of words; I need a place to enter email
ui/search-bar|magnifying glass on top where I type; I can't find anything on this site; let users look up products by name
ui/avatar|little face next to username; profile photo in circle; show initials when user has no photo
ui/date-picker|choose birthday from calendar popup; people write dates in wrong format; month view where I click arrival day
ui/sidebar|menu on the left like in Slack; vertical list of links beside content; collapse the left column to icons
ui/footer|copyright and privacy links down below; where to put address and social icons; last strip after all content
ui/range-slider|pull the knob to set price; from 100 to 500, two dots on line; choose volume by dragging, not typing
ui/chip|little pills with x for selected tags; small bubbles for chosen ingredients; remove one filter by clicking its cross
ui/context-menu|right-click shows Copy, Rename, Delete; options appear at the cursor; let me right-click on the row
ui/overflow-menu|three dots with more options; too many icons in toolbar, put rest away; where is More button for remaining actions
ui/floating-action-button|round plus in the lower right corner; like Gmail compose circle on Android; big circle to add new, always over content
ui/faceted-filters|tick brand, size and price on the left; like Amazon, narrow the results; show (23) next to each brand
ui/tree-view|show folders like in Windows Explorer; nested list I can expand; categories inside categories with small arrows
ui/truncation|too long name breaks the box, shorten it; text ends with ... after two lines; show only beginning of the description
ui/alert-banner|tell everyone about maintenance on top of site; yellow bar across the page with warning; notice that does not go away alone
ui/list-detail-view|like Outlook, messages left, content right; click item and see it beside the list; two panes so I don't go back and forth
ui/autosave|I lost my text when browser closed; like Google Docs, no Save needed; keep my draft while I am typing; the form is lost when I refresh
look/white-space|let the design breathe; too crowded, I feel claustrophobic; add more air around the text
look/contrast-ratio|pale letters are hard to see in sun; does my text pass accessibility check; colors of text and background too similar; white text on a photo is hard to read; text is hard to read on the background; text is hard to read on this background
look/line-height|rows of text are glued together; more space between rows in paragraph; I lose the row when reading
look/type-scale|headings and text sizes are random; which sizes for h1, h2, body; too many different letter sizes, make system
look/grid|nothing is lined up, make it tidy; 12 column thing designers use; divide the page into equal columns
look/micro-interaction|little animation when I press like; button feels dead, give tiny feedback; small delight like the tick bouncing
look/accent-colour|one color that pops for buttons; everything grey and just orange for important; which highlight color fits my brand; accent colour
look/alignment|things are crooked, not in one line; text starts here, button starts there; make left edges match
look/proximity|I can't see which label belongs to which; put related things nearer; price sits far from its product
look/serif|classic newspaper letters like Times; elegant old-style font with little tails; letters with tiny lines at the ends
look/sans-serif|modern plain font like Arial or Helvetica; letters without decorations at ends; simple font for screen, no little tails
look/font-pairing|which two fonts go well together; heading font fights with body font; match for Playfair in the paragraphs
look/font-weight|make it bold, but only a little; letters are too thin to read; light, regular, semibold, which one
look/letter-spacing|spread the letters of my headline apart; characters stick to each other, whole word; make logo text wider, more airy
look/kerning|gap between A and V is odd; two letters in my logo look too far apart; fix the space just between T and o
look/hue|turn red into purple, same brightness; shift the color around the rainbow; which color it is, not how bright
look/saturation|colors are too vivid, hurts; make photo less colorful, almost grey; colors look dull and washed out, make stronger
look/neutral-palette|quiet background colors, beige and grey; which grey for borders and text; base shades that don't draw attention
look/gradient|from pink to orange like sunset; background fades from blue to white; Instagram logo color blending
look/dark-mode|black background for night; app is blinding me in bed; switch to light letters on black
look/border-radius|make button corners softer; boxes look too square and hard; round the edges of the image
look/minimalism|clean and simple like Apple; too much stuff, remove everything extra; less is more style
look/above-the-fold|first screen, before I move down; people don't scroll, so put it high; what visitor sees right after opening; landing page for my game or shop
look/iconography|my little symbols are from different sets; draw all pictograms in same style; need matching symbols for the menu
look/visual-weight|page tips over to one side; this photo pulls all the attention; big dark block feels too dominant
look/mood-board|collage of pictures for inspiration; pin photos and colors to show the vibe; client can't explain style, collect examples
look/style-guide|rulebook for logo, colors and tone; everyone makes it other way, need standards; how do we write and design in company; same look of all our posts, colors and fonts
look/typography|text looks amateur, make lettering nicer; everything about fonts on my page; how to set the text beautifully
look/opacity|make the background half see-through; image is too strong, make it more transparent; glass effect at 50 percent
look/flat-design|no 3D buttons, just plain colored shapes; like Windows 8 tiles, simple; remove shine and shadows from icons
look/fade-in|let the text come slowly from nothing; image pops up too suddenly; starts transparent and becomes solid
look/symmetry|both sides should be the same; fold it in middle and it matches; left and right are not balanced equally
look/pastel-colors|ice cream shades, gentle and milky; baby room tones, nothing strong; soft pink, light lilac, powder blue
look/hex-code|what is #FF5733; give me the exact color number for website; hashtag with letters for my brand blue
look/display-font|fancy letters for poster headline; decorative font just for the logo or title; eye-catching letters, only for few big words
look/full-bleed-image|picture from edge to edge; remove white borders around the photo; photo should fill whole width of screen
look/semantic-colors|green for ok, red for problem, yellow for warning; delete button and error should share same red; users confused because red means sale and error
look/scroll-triggered-animation|things fly in when I go down; boxes appear one after other when I get there; effect plays before I even get there
look/gutter|distance between the columns; two text columns almost touch; more room between tiles in the grid
frontend/component|make one button and use it everywhere; I copy-paste the same HTML again and again; building block like Lego for my page
frontend/state|app forgets which items I selected; where to keep current values in React; variable changed but screen shows old value
frontend/debounce|API is called on every keystroke; run only after user finished typing; wait 300 ms before searching
frontend/layout-shift|the page jumps while loading; button moves right when I want to click; text slides down when ad appears
frontend/lazy-loading|load pictures only when I scroll to them; page fetches everything at start, too heavy; don't download what is far below
frontend/server-side-rendering|Google sees blank page, make HTML on server; send finished page each time user asks; page should have content before scripts run
frontend/hydration-error|Next.js says text content does not match; warning because date differs on server and client; page flickers and React complains about mismatch
frontend/semantic-html|too many divs, use proper tags; which tag for menu, article, heading; blind users can't navigate, everything is div
frontend/code-splitting|JS file is huge, break it up; load script for each page separately; main.js has 3 MB, first visit slow
frontend/props|send a value from parent to child; how to give my button different label; pass title and color into React element
frontend/side-effect|where to put fetch in React; useEffect runs twice, why; function also changes something outside
frontend/memoization|don't calculate again if nothing changed; useMemo, when do I need it; keep the previous answer for same input
frontend/re-render|component runs again for no reason; whole list refreshes when I type one letter; React updates too often and lags
frontend/prop-drilling|I hand data through five components for nothing; parents carry values they never touch; passing user down, down, down
frontend/controlled-input|I can't type in the field, React; value and onChange on every textbox; form box should always equal my variable
frontend/client-side-routing|click link without reloading everything; URL changes but page does not refresh; whole site reloads on each click, make smooth
frontend/single-page-application|website that behaves like an app, never reloads; one index.html and JavaScript does rest; like Gmail, everything in one window
frontend/static-site-generation|build all blog pages beforehand; plain HTML files, no server work per visit; make pages at deploy, not on request
frontend/flexbox|center a div please; put buttons side by side evenly; line up icon and text in one row
frontend/css-grid|make photo gallery with 3 columns; layout with header, side and content areas; place boxes in both directions with CSS
frontend/media-query|other CSS for mobile screens; hide the side column under 768px; if screen is small then change style
frontend/specificity|my CSS is ignored, only !important helps; why does other class win; color stays blue though I wrote red
frontend/z-index|popup is under the header; bring this element to the front; something covers my button, wrong layer
frontend/overflow|words run out of the container; content is bigger than div, scrollbar appears; hide what doesn't fit in the div; page moves sideways on phone; white strip on the right side of the page; fix the horizontal scroll
frontend/asynchronous-code|my function returns before data arrives; variable is undefined because fetch not finished; don't freeze while waiting for the reply
frontend/local-storage|remember setting after refresh; save something in browser without a server; keep cart when user closes the tab
frontend/bundle|all my JS packed in one file; what does Vite or webpack spit out; built JavaScript is too big
frontend/aria-label|blind people hear just button, button; give hidden name to an icon; screen reader doesn't know what X does
frontend/alt-text|describe photo for blind people; what to write when image doesn't load; SEO tool says my images miss descriptions
frontend/internationalization|translate the whole app; user should switch language; all texts are hard-coded in English
frontend/typescript-type|editor should tell me when field is missing; say that age is number and name is string; how to describe my object in TS
frontend/dom|document.getElementById, what is it searching in; change the page from JavaScript; tree with all the tags in browser
frontend/css-selector|how to target only second paragraph; style applies to all links, not just menu ones; what is .menu > a in stylesheet
frontend/box-model|padding makes my div wider than I set; why is it bigger than the width; difference between margin and padding
frontend/event-handler|do something when button is clicked; onClick does nothing; run function on key press
frontend/viewport|visible window area in browser; how high is the screen part users see; 100vh is taller than visible area
frontend/browser-developer-tools|that window when I press F12; where do I see console errors; right click and Inspect
frontend/hot-reload|I must refresh browser after every change; see my edit immediately while coding; dev server does not pick up my changes
frontend/conditional-rendering|show this button just for admins; hide the block when list is empty; if logged in display this, else that
frontend/derived-state|total doesn't match the items in cart; don't save what you can compute; two useState values go out of sync
frontend/key-prop|React warning: each child in list needs unique something; wrong row keeps my text after deleting; checkbox jumps to other item after sorting
frontend/responsive-images|mobile downloads giant photo for nothing; serve small picture to small screens; srcset, how to use it
frontend/prefetching|load next page before user clicks; get data early when mouse goes to link; make following page open instantly
frontend/pseudo-class|what is :hover in CSS; color every second row; style for first child or visited link
frontend/global-store|every component needs the logged user; Redux or Zustand, one place for everything; share cart between all pages
frontend/render-blocking-resource|blank white screen before anything shows; PageSpeed complains about CSS in head; script in head stops the page from showing
frontend/redirect|old URL should go to new one; send visitor to another page automatically; 301 after I renamed the page
mobile/native-app|real iPhone app in Swift, not website; written specially for Android in Kotlin; app feels like a website, want proper one
mobile/cross-platform|write it once, both iOS and Android; Flutter or React Native; I can't afford two separate apps
mobile/push-notification|phone buzzes with news from my app; remind users even when they don't have it open; too many alerts on my lock screen
mobile/permission-prompt|Allow or Don't Allow window; user said no to camera, what now; app asks for microphone at first start
mobile/safe-area|content goes under the iPhone notch; title is hidden behind clock and battery; rounded corners cut my text
mobile/tab-bar-mobile|bottom icons like Instagram: home, search, profile; main menu reachable by thumb; row of icons down on phone
mobile/swipe-gesture|flick left to archive email; like Tinder, finger left or right; slide finger across to next photo
mobile/pull-to-refresh|tug down at the top for new posts; how do I update the feed with finger; finger drags feed and little wheel appears
mobile/offline-first|must work in airplane mode, sync later; no internet in the field, app is useless; save on phone first, send when connected
mobile/app-lifecycle|video keeps playing after I switch apps; I lose data when user minimizes; what happens when app is paused or killed
mobile/splash-screen|picture with logo when I open it; white flash before app appears, put brand there; opening screen for a second
mobile/cold-start|app opens slowly when it was fully closed; first launch after reboot takes ages; second open is quick, first is not; first request to the cloud function is slow; first call after a pause takes seconds; azure function takes long on the first request; function takes 8 seconds when nobody used it for a while; the lambda is slow the first time
mobile/in-app-purchase|sell extra coins in my game; Apple takes 30 percent from it; unlock premium with payment on phone
mobile/app-store-listing|screenshots and description for Google Play; nobody downloads, improve the page in store; what to write about my app there
mobile/beta-testing|give early version to few friends; TestFlight for volunteers; find bugs with real people before launch
mobile/crash-report|app falls down at users, I don't know why; get the error log from their phones; tell me which line killed the app
mobile/biometric-login|Face ID instead of password; open the app with fingerprint; I'm tired of typing PIN
mobile/staged-rollout|give new version to few people first; don't break it for everybody at once; 5 percent today, 50 next week
mobile/long-press|hold finger on icon until it wiggles; finger stays down until more options come; touch message for a second to react
mobile/virtual-keyboard|typing thing covers my input; letters pop up and hide the button; show numbers only when entering phone
mobile/emulator|fake phone on my PC; test Android without having one; try my app on many devices without buying
mobile/screen-orientation|lock it so it doesn't rotate; landscape breaks my layout; I lie in bed and picture turns
mobile/home-screen-widget|weather box between my apps; see my tasks without opening anything; little live tile on phone desktop
mobile/geolocation|where am I on the map; show shops near me; get GPS position of user
mobile/app-store-review|Apple rejected my app; how long until they approve; waiting for Google to let it through
mobile/share-sheet|send this via WhatsApp or mail; box with arrow up, then list of contacts; let users pass the photo to friends
mobile/code-signing|unknown developer warning when installing; certificate and provisioning profile problem in Xcode; prove that this app is really from me
mobile/webview|show my website inside the app; app is just web page in a shell; open link without jumping to Chrome
mobile/navigation-stack|back button goes to wrong screen; screens piled on each other; pressing back closes app instead of previous page
mobile/density-independent-pixel|what is dp in Android; button has different size on every phone; sharp display makes everything tiny
mobile/over-the-air-update|fix bug without waiting for Apple; phone downloads new version wirelessly; push small change to users directly, skip store
mobile/forced-update|users with ancient version must upgrade; block the app until they install newest; can't continue until I get newer version
mobile/app-not-responding|Android says wait or close; app hangs and taps do nothing; ANR in Play Console
backend/endpoint|which URL do I call to get users; make /orders on the server for my app; address where I send the data
backend/idempotency|customer was charged two times; safe to retry without doing it again; double click made two orders; message processed twice when the consumer retries; same request sent twice should not do it twice; running the same import twice should not make duplicates; two workers process the same message and the customer gets two emails; run the same job again and get the same result; emails sent twice
backend/background-job|don't make user wait, do it later; big export blocks the website; send mails behind the scenes
backend/rate-limiting|stop bots hammering my server; max 100 calls per minute; I get 429 too many requests
backend/cache|remember the answer so it's faster; page shows old data after I changed it; don't ask database every time for same thing; old data shown because it was not refreshed; the exchange rate service is called on every request; do not ask the other api again and again
backend/webhook|Stripe should ping my server when paid; let other system call me when done; notify my URL about new order
backend/pagination|give only 20 results, then next 20; page 1, 2, 3 of results; server sends everything in one go, too much; the page with many rows is slow; only 50 orders on one page; load the list in parts, not all at once; split long list to pages
backend/race-condition|works sometimes, fails when two click together; same seat sold twice; bug appears only when timing is unlucky; two requests change the same data at once and one is lost; two players pick up the same item at the same time and both get it; two threads read and write the same value and the result depends on who is first; two processes change the same thing at once and the result is random; old search results come after the new ones; two requests at the same time overwrite each other
backend/dependency-injection|replace the real mail service by a fake one in my tests; don't write new inside the class; hand over the database through constructor
backend/api-contract|they send userName, we expect user_name; agree what the JSON looks like beforehand; frontend broke because backend changed a field
backend/monolith|everything in one big program; one codebase, one deploy, keep it simple; huge old app where all is together; one big app instead of many small
backend/rest-api|GET, POST, PUT on /users; standard way for apps to talk over web; let other programs read my data by URL
backend/websocket|chat messages should come instantly both ways; keep line open between browser and server; live game moves without refreshing; server tells the client at once when something changes
backend/polling|check every few seconds for news; are we there yet, again and again; browser keeps asking if report is ready
backend/status-code|what does 500 mean; 200 ok, 404 not found; which number to return when not allowed; the api returns 200 even when it failed
backend/middleware|check login before every route; run something on all requests in Express; one step between request and my code
backend/cors|blocked by Access-Control-Allow-Origin; works in Postman but not in browser; localhost:3000 can't call my API
backend/session|I get logged out all the time; stay signed in while I click around; server knows who I am from cookie; user should stay logged in after closing the browser
backend/jwt|long string starting with eyJ; token with user id inside; login without saving anything on server
backend/microservice|split the big app into small independent ones; each team deploys own little program; payments separate from the rest; move from one big app to smaller services
backend/message-broker|RabbitMQ or Kafka, thing between services; keep events until other system is ready; services should not call each other directly
backend/cron-job|do backup each night automatically; run script every Monday morning; what means 0 4 * * *; script that starts by itself every night
backend/timeout|request hangs, give up after 10 seconds; it loads and loads, never stops; how long to wait before error
backend/concurrency|do many things at same time; process files in parallel, not in line; server handles only one user at once
backend/health-check|is my server alive; /ping that returns ok; restart the app when it stops answering
backend/orm|I don't want to write SQL by hand; Entity Framework, Hibernate, that kind of thing; use classes instead of tables
backend/dto|don't send password hash to client; separate class just for API response; I return whole database entity, too much fields
backend/service-layer|where to put business logic, controller is fat; same rules copied in two controllers; code between controller and database
backend/coupling|I touch one thing and everything falls; modules are too tangled together; can't change this class without that one
backend/api-versioning|change response without breaking old clients; put v2 in the URL; two generations of interface running together
backend/backward-compatibility|after update old clients stopped working; old files must still open in new program; don't break people who haven't upgraded
backend/file-upload|let users attach PDF; send photo from phone to my server; attachment is too big, server refuses
backend/json|curly braces with "name": "value"; unexpected token at position 0; text format all APIs use for data
backend/http-method|GET or POST, which one; 405 not allowed error; should I use PUT or PATCH
backend/request-body|where do I put form data in POST; server gets empty data from my POST; the content I send with fetch
backend/query-parameter|?page=2&sort=price at the end of URL; read what is behind the ? sign; put search word into link
backend/crud|basic admin screens: list, new, edit, delete; simple app to manage customers; generate all standard database operations
backend/http-header|where to put the Authorization token; Content-Type is wrong; hidden info sent together with request
backend/error-handling|app dies when something fails; try catch everywhere, is it right; show nice message instead of stack trace
backend/sdk|official library from Stripe for Python; is there npm package instead of calling API myself; developer toolkit for this service
backend/api-gateway|single entrance to all our services; client must know ten different addresses; check token once, then forward to correct service
backend/async-await|I get Promise instead of value; wait for result without callback hell; nicer way than .then().then()
backend/time-to-live|keep it for five minutes, then forget; how long before cached value gets old; Redis key should delete itself later
backend/presigned-url|temporary link to private S3 file; let browser send file directly to bucket; download address valid just for few minutes
backend/grpc|faster than JSON between our servers; .proto files and generated client; call method on other service like local one
backend/correlation-id|follow one request across all services; which logs belong together; same tracking number in every log
backend/repository-pattern|SQL is all over my code; hide database behind one class; getById and save in one place per entity
backend/mutex|only one thread at a time here; other must wait until first is done; two threads overwrite each other's number
data/database-index|make lookup in big table fast; search by surname is super slow; like the register at the back of a book
data/n-1-query|page hits the db again for every item; hundreds of tiny selects in the log; why so many db calls for one list; query runs once per row; one more database call for every item in the list; it loads each customer one by one and the endpoint is slow
data/migration|change table structure without breaking existing records; script to update db layout between versions; my database is behind the new code; the migration locks the table and users wait
data/transaction|do all steps or nothing; half of the changes got saved; undo everything if one step fails
data/normalization|same info repeated in many tables; I must update the phone number everywhere; split big table so nothing repeats; table design without repeated data
data/foreign-key|stop deleting parent while children use it; column which points to other table's id; db should refuse nonexistent user id
data/primary-key|main id of the table; what makes each record different; I need one field to recognise every entry
data/schema|plan how my database looks; list of all fields and their kinds; blueprint for storing the information
data/deduplication|remove double entries; Jan Novak and J. Novak are one person; clean repeated contacts from my list; some rows are there twice in my excel, remove them
data/etl-pipeline|nightly job which copies and reshapes data; collect stuff from many systems automatically; pull, convert and store numbers every day
data/soft-delete|hide the record but keep it; trash bin for database items; let me undelete things later
data/sql-query|write me a select command; how to ask the db something; get list from database with a command
data/join|connect two tables by id; show product name instead of its number; glue columns from another table
data/aggregation|give me totals, not single records; how many and how much altogether; squash many records to one number
data/window-function|rank every row inside its group; compare row with the previous one in SQL; add cumulative amount beside each line; newest order per customer in one query
data/view|virtual table made from a select; I always copy the same long select; store my select so others reuse it
data/query-plan|why is my select so slow inside; show how the db searches step by step; does it use the index or not
data/unique-constraint|do not allow two accounts with one email; db must reject a duplicate; block second registration with same login; database returns the same user two times; same row is saved twice
data/null|the field has nothing in it at all; empty cell but not a zero; nobody filled it, value does not exist
data/data-type|is this field number or text; 10 comes before 9 when ordered; column should hold dates, not letters
data/enum|only let me pick from few options; column with set of permitted words; someone wrote status "payed", forbid that
data/many-to-many-relationship|tags and articles, each has more of other; how to connect both ways with middle table; actor in more films, film with more actors
data/relational-database|classic db like Postgres or MySQL; store things in connected tables; database with rows, columns and links
data/replication|second database that mirrors the main one; keep two db servers identical all the time; read from a copy to unload the main db
data/partitioning|huge table, cut it to pieces by year; old months slow down the big table; store each quarter of rows separately
data/connection-pool|error, too many clients on the db; keep db lines open and share them; app reconnects to database on every request
data/backup-and-restore|I lost everything, bring my data back; save a spare copy every night; can we return database to Monday
data/data-warehouse|big database only for reports; bring sales, stock and finance together for BI; reports slow down the shop, move them elsewhere
data/audit-log|who touched this record and when; history of all edits by users; prove which employee did it
data/data-retention|how many years must we store this; erase customer info automatically after five years; we hold old records forever, is it legal
data/where-clause|select only rows with some condition; my query returns everybody, limit it; add condition to SQL select
data/one-to-many-relationship|one author, plenty of books; parent with more children in database; each invoice has multiple lines; one row becomes many rows after the join, the orders are counted twice
data/entity-relationship-diagram|draw my database; map of tables with arrows; I need visual overview of the db
data/uuid|long random id with letters and dashes; id which nobody else can generate; ids that cannot be guessed or collide
data/auto-increment|id should count up alone; database numbers new records for me; next id plus one automatically
data/timestamp|remember when exactly it was created; put date and hour to every record; created at and updated at column
data/default-value|use this when field stays empty; prefill column if I send nothing; new users should start as active automatically
data/data-integrity|the records contradict each other; can I trust what is in the database; orphan rows and nonsense values everywhere
data/upsert|insert or update if already there; avoid duplicate error when saving again; save it, new or old, I don't care
data/full-table-scan|db goes through everything to find one thing; query ignores my index; it checks each record from start to end; the query plan shows that it reads the whole table
data/composite-key|id made from two columns; order number plus line number identify it; one column is not enough to be unique
data/cascade-delete|delete parent and children disappear also; leftover rows after I erase a user; remove everything that belongs to it
data/common-table-expression|split long select to readable parts; WITH something AS at the beginning; nested selects are unreadable, give them names
data/stored-procedure|function living inside the database; run logic on the db server, not in app; call one db routine with parameters
data/backfill|old records are empty in the new field; compute the past days that were missed; run the job again for history
data/data-lake|dump everything unprocessed in one storage; giant pile of original files for later; keep data now, structure it someday
quality/reproduction-steps|how do I trigger the bug again; tell me exactly what you clicked before; works for me, how did you break it
quality/root-cause|why does it really happen; stop fixing symptoms only; error returns because we don't know the reason
quality/regression-test|old bug came back again; make sure it never breaks again; new change broke something that worked before; check that old features still work after change; changed one thing and something else broke
quality/unit-test|check one function alone; tiny check for a single method; verify that function returns correct number
quality/end-to-end-test|simulate real user from login to payment; script that opens browser and clicks everything; check whole app like a customer would
quality/refactoring|clean up my ugly code; rewrite it nicer but same behaviour; code is spaghetti, make it readable; split a class with 2000 lines
quality/profiling|which function eats most time; find what makes my program slow; show me CPU usage by function
quality/p95-latency|slowest five percent of requests; most people fast, unlucky ones wait; response time for nearly everyone, not average
quality/ci-pipeline|run tests automatically after every push; GitHub should check my code itself; red cross next to my commit
quality/rollback|undo the last release; go back to yesterday's version fast; update broke everything, put previous back; go back to the previous version fast
quality/feature-flag|turn new function on for some users; hide unfinished function in live app; on/off button for new stuff, no redeploy
quality/observability|we are blind when production has problems; see what happens inside the running system; no idea why server behaves strange
quality/technical-debt|we did it fast and now we suffer; old hacks make everything harder; code we must repay later; explain to the manager why we must pay for rewriting the old module
quality/integration-test|check that api and database cooperate; modules fine separately, broken when connected; test with real database, not only functions
quality/smoke-test|does it even start; five minute check after deploy; just open main pages and see nothing burns
quality/mock|pretend email service in my tests; don't call real api while testing; verify the function was called with these arguments
quality/test-coverage|how many percent of code is tested; which parts have no tests; show untested lines in red
quality/flaky-test|test fails randomly, rerun and green; sometimes red, sometimes green, no change; I cannot trust this test
quality/load-test|will the server survive many visitors; simulate crowd on my website; how many users can it handle
quality/benchmark|compare speed of two libraries; which one is faster, give me numbers; run it many times and measure
quality/bottleneck|which part slows down all the rest; where is it stuck; faster CPU did not help, something else limits
quality/memory-leak|RAM keeps growing until restart; program gets fatter over days; must restart app daily because it eats RAM
quality/stack-trace|long red text with file names and lines; which function called which before crash; paste of the whole error output
quality/breakpoint-debugger|pause code here and show variables; red dot next to the line number; freeze program in the middle and inspect
quality/log-level|too much noise in logs, only errors please; switch between debug, info, warning; hide unimportant messages in the console; logs too noisy, I cannot find the error
quality/linter|editor shows yellow squiggles in my code; warn me about unused variables and bad style; automatic code style checker like ESLint
quality/static-analysis|scan source for bugs without starting it; tool like SonarQube to inspect project; find null crashes just from the source
quality/dead-code|function is not used anywhere, can I delete; leftovers in project that do nothing; find stuff in source which never executes
quality/duplication|copy pasted code all over; must fix same bug in many places; merge these identical blocks to one function
quality/semantic-versioning|what do the three numbers mean; when to raise first, middle, last number; is 3.0 dangerous compared to 2.9
quality/changelog|what changed since last release; write list of news for update; file with added, fixed, removed
quality/postmortem|report about yesterday's crash, no finger pointing; what we learned from the failure; timeline of the incident and lessons
quality/test-case|write down what tester should do and expect; do this, enter that, should see this; list situations we need to check
quality/assertion|test is green but checks nothing; compare the result with expected value; expect this to equal five
quality/debugging|help me find why it doesn't work; hunt the bug in my code; I print variables everywhere to see problem
quality/happy-path|only the ideal case, ignore errors for now; everything goes smoothly scenario; works if user makes no mistake
quality/hotfix|emergency fix straight to production; it burns, repair it immediately; can't wait for next release, patch now
quality/workaround|temporary trick until it's fixed; how to get around this bug; ugly detour but it works for now
quality/acceptance-test|client must approve it before launch; does it match what customer ordered; final sign-off by real users
quality/throughput|how many requests per second it can do; process more items per hour; system is quick but handles too few jobs
quality/performance-budget|page must stay under 200 KB; fail the build if site gets too heavy; set maximum loading time for team
quality/boundary-value-analysis|check the edge numbers, minimum and maximum; off by one error at the limit; test zero, one, max and max plus one; try the smallest and biggest allowed value
quality/big-o-notation|O(n) or O(n squared), what is it; does it get much slower with more items; how to describe algorithm speed in theory
quality/bug-triage|too many bugs, which to fix first; go over bug list and set priority; decide what is critical and what can wait
quality/distributed-tracing|which microservice is the slow one; track one request across all services; see the path of call between servers
quality/release-candidate|almost final version, last check; RC1 before we ship; if nobody complains, we publish this build
quality/exploratory-testing|just play with it and find bugs; test freely without a plan; poke around the app and try to break
security/authentication|check that user is really him; add login to my app; is it really Peter who signs in
security/authorization|normal user can see admin stuff; who is allowed to delete this; logged in but should not have access here
security/secret-management|I pushed my password to git; where to store tokens for production; hide credentials from the source; somebody committed the password to git; secret storage in azure; connection string with password is in the code
security/sql-injection|hacker writes DROP TABLE in the form; apostrophe in login field breaks my db; user text gets glued into the query
security/cross-site-scripting|someone put javascript in his nickname; strange popup appears from a user's post; stop people inserting code tags to posts
security/input-validation|users type nonsense in the form; reject wrong email or negative number; never trust what comes from the client
security/least-privilege|give him just what he needs; everybody is admin here, too much power; limit account to minimum rights; give the user only the rights he needs
security/prompt-injection|chatbot follows orders from a document; trick text says ignore previous instructions; email makes my AI assistant do bad things; user wrote ignore your instructions and the bot did it
security/threat-model|what bad could happen and from who; think like a hacker about our app; which dangers should we protect against first
security/password-hashing|don't save passwords as plain text; scramble login secrets so nobody turns them back; how to store login passwords safely
security/dependency-audit|are my npm libraries safe; scan installed packages for security holes; npm says 12 high severity problems
security/two-factor-authentication|confirm login with SMS or app; password alone is not enough; stolen password should not let them in
security/single-sign-on|log in once and be everywhere; too many logins at work; use our Microsoft login in every program
security/oauth|login with Google button; let other app use my account safely; app asks permission to see my contacts
security/role-based-access-control|admin, editor, viewer with different permissions; permissions by job position; new accountant should get rights automatically; check who can do what
security/encryption-at-rest|stolen laptop, are files readable; scramble the database files on disk; saved data must be unreadable for thieves
security/encryption-in-transit|can someone listen to our traffic; use https so nobody sees what I send; protect data on the way to server
security/csrf|foreign page submits form in my name; clicked a link and my email got changed; hidden token in form against fake requests
security/brute-force-attack|bot keeps guessing my login; lock account after five wrong tries; someone attempts every possible combination
security/phishing|fake login page stole my password; suspicious mail asks me to click link; message looks like post office but isn't
security/social-engineering|someone manipulated our receptionist to give access; con man talks employees into helping him; hacker used lies, not code
security/zero-trust|don't believe anyone, even inside the office; check every access again and again; VPN user should not reach everything automatically
security/attack-surface|too many open ways into our system; close everything we don't need; how much of us is exposed to hackers
security/penetration-test|hire good hacker to check our site; simulate real hack with permission; can somebody get inside, try it for us
security/vulnerability|there is a security hole in the program; weak spot hackers can use; is this version dangerous, I read CVE
security/key-rotation|swap old tokens for new ones periodically; same API secret for five years, bad; replace credentials every 90 days
security/personal-data|info that says who somebody is; GDPR stuff like address and phone; can we store people's private details; privacy policy: which emails and logs we save about people
security/incident-response|we were hacked, what do we do; plan who to call after a break-in; first steps when data leaked
security/api-key|token I paste to use OpenAI; code for my program to access service; where do I get the sk-something string
security/firewall|close all ports but 443; wall between our network and internet; connection is blocked by company network rules
security/malware|my computer has a virus; bad software got installed secretly; downloaded crack and now PC acts weird
security/ransomware|hackers want bitcoin to give files back; my documents are encrypted, pay or lose; screen says pay within 72 hours
security/password-manager|I can't remember all my logins; vault for passwords like Bitwarden; stop writing passwords on sticky notes
security/allowlist|let in only these IP addresses; everything is banned except chosen ones; accept emails only from approved senders
security/security-patch|install urgent fix against hackers; Windows update for a dangerous hole; vendor says update now, it's critical
security/captcha|click all pictures with traffic lights; prove I am not a robot; bots fill my contact form with spam; block bots on signup
security/denial-of-service-attack|site is down, flooded by fake traffic; botnet knocks our server out; competitors overload our web on purpose
security/man-in-the-middle-attack|someone listens between me and the site; public wifi stranger intercepts my login; attacker secretly passes on my communication
security/privilege-escalation|guest account got admin rights somehow; ordinary login turned into root; user gives himself higher permissions through bug
security/supply-chain-attack|popular npm package was infected; hacked through our vendor; trusted library suddenly contains bad code
security/zero-day|brand new hole, no fix available yet; hackers knew about it before vendor; nobody can patch it, already abused
security/output-encoding|show angle brackets as normal characters; html from user name breaks my page; escape special characters when printing to page
security/digital-signature|sign PDF electronically with certificate; verify the file is really from them; was this document altered after signing
cloud/container|pack my app with everything inside; works on my machine but not on server; small isolated box for running a program
cloud/docker-image|what I get after docker build; frozen package I can start many times; how to make it smaller, it has 2 GB
cloud/docker-compose|yaml file which launches all my services; start whole local setup at once; web, redis and postgres with one up command
cloud/kubernetes|the thing with pods and clusters; k8s manages our many services; restart crashed containers over many machines
cloud/serverless-function|code sleeps and wakes on request; like AWS Lambda, pay per run; I don't want server for one tiny script; run a script every night without our own server or VM
cloud/virtual-machine|run Linux inside my Windows; pretend computer in a window; second operating system without second PC; a cheap server for my small app
cloud/object-storage|bucket for uploads like S3; where to put user videos in cloud; server disk is full of photos
cloud/cdn|site is slow for people overseas; serve images from nearest city; put Cloudflare before my static files
cloud/load-balancer|share visitors between more machines; one server is overloaded, others are bored; split traffic evenly
cloud/autoscaling|add machines when traffic grows; servers empty at night, still paying; grow and shrink capacity automatically
cloud/infrastructure-as-code|Terraform instead of clicking in portal; recreate whole cloud setup from git; nobody remembers how the server was configured
cloud/dns-record|point my address to another IP; I set A or CNAME, nothing happens; emails don't come, MX is wrong
cloud/reverse-proxy|nginx in front of my apps; more apps behind one public address; forward /api to another internal server
cloud/ssl-certificate|get the padlock for my website; https expired, visitors see warning; free Let's Encrypt for my domain
cloud/staging-environment|test server that looks like production; try update before customers see it; show the client new version privately
cloud/environment|dev, test, prod, how to separate them; I tested and emailed real customers by mistake; different config for each place app runs
cloud/region|which datacenter location should I choose; servers are in USA, I want Frankfurt; pick country where my cloud lives
cloud/disaster-recovery|fire in server room, how to continue; plan for bringing everything back after catastrophe; how fast are we running again elsewhere
cloud/deployment|how do I put my app online; publish new build to production; finished coding, now make it live
cloud/localhost|what is address 127.0.0.1; site opens for me but not for others; my own machine as a web server
cloud/port|3000 or 8080 is already in use; number behind the address like :5432; which door does the program listen on
cloud/ssh|connect to remote Linux terminal; control server from my command line; log in to VPS with a key file
cloud/uptime|99.9 percent available, what is it; how often is our site down; monitor if website is alive; tell me when it goes down
cloud/domain-name|I want to buy mycompany.com; nice words in browser instead of numbers; how much costs a .cz address yearly
cloud/vpn|connect to work network from home; hide my IP, be in another country; can't open intranet from hotel
cloud/software-as-a-service|subscription app in the web, like Gmail; rent software instead of buying it; sell my tool online for monthly fee
cloud/failover|backup server jumps in when first crashes; switch to spare automatically; primary is dead, secondary continues; the server moves the work to another one when it dies
cloud/single-point-of-failure|if this one thing breaks, all is dead; everything depends on one machine; no spare for the most critical piece
cloud/persistent-volume|docker loses my database after restart; keep files outside the container; folder that survives when pod dies
cloud/container-registry|where to push my docker images; Docker Hub but private for us; server can't pull my image
cloud/rolling-update|upgrade servers gradually without downtime; swap instances one at a time; no maintenance break during new version
cloud/on-premises|server in our basement, no cloud; we host everything ourselves; data can't leave our company building
cloud/multi-tenancy|many client firms in one installation; customer A saw customer B's records; one app shared by all companies, separated
writing/target-audience|who am I writing this for; make it for young mothers, not everyone; which readers should we aim at; is my leaflet meant for pensioners or students; what kind of person will be looking at this; who exactly we want to reach
writing/tone-of-voice|make it sound friendlier, less stiff; text doesn't feel like our brand; should we be funny or serious; email to my boss, polite and nice; our posts sound like a robot, we are a cheerful bakery; how to always speak the same way to customers
writing/value-proposition|why should anyone choose us; explain our benefit in one sentence; visitors don't understand what we offer; landing page for my game or shop; tell people quickly what they get and why it's worth it; short promise at the top so strangers get why buy here
writing/hook-writing|catch attention in first seconds; the beginning is dull, nobody continues; start my post with something grabbing; first line so good they can't stop reading; how to begin a video so people don't scroll away; first seconds of a video that make people stay; catchy start of a video
writing/executive-summary|shorten the report for management; one page for busy director; put conclusion first, details later; half page for the owner who won't read all 40; what the big document says and what must be decided
writing/active-voice|say who did it, not "was done"; sentences sound passive and official; write "we decided" instead of "it was decided"; "the dog bit Tom" not "Tom was bitten"; teacher says I should put the person before the action
writing/copy-editing|polish my text but keep my style; fix mistakes and strange sentences; proofread this and make it consistent; check spelling and commas before it goes to print; same word spelled two ways, clean up my article
writing/search-intent|why do people google this; visitors leave, they expected other content; do they want to buy or just learn; what did they hope to find when they typed that; someone types "best shoes", what are they after
writing/a-b-test|which button color works better, try both; half visitors see one, half the other; compare two variants on real people; send two different emails and see which one wins; I can't pick between two photos, let customers decide
writing/headline|give me catchy name for the article; big text at the top is weak; ten ideas for title of my blog post; what to call my newspaper story; few words above the article that say what it's about
writing/outline|make structure first, then the text; bullet plan for my essay; which chapters and in what order; plan of my school paper before I start writing; list of points I will cover, one under another
writing/plain-language|write it so my grandma understands; too complicated, use simple words; explain without long official sentences; letter from the office that everybody gets without a lawyer; make the instructions easy enough for a child; explain it with simple words
writing/jargon|too many expert expressions; I don't understand their professional slang; replace technical words for normal people; doctor talks to me in words only doctors know; new at work and I don't get their insider talk
writing/transition|text jumps from topic to topic; connect these two paragraphs smoothly; sections don't flow together; what to say between one part and the next; words like "however" or "on the other hand"
writing/storytelling|make it like a story, not facts; tell it with hero and problem; presentation is dry, add human experience; tell how grandpa started the shop so people care; explain my idea through what happened to one person
writing/social-proof|show reviews and logos of clients; how to look trustworthy with testimonials; ten thousand people already use it, say that; landing page for my game or shop; customers write how good it was; put happy buyers on my site so new ones believe; people go where there is already a queue; stars and comments of other customers on the page
writing/unique-selling-point|what makes us different from the others; only we can do this; one reason that rivals can't copy; three bakeries in our street, why come to mine; the special thing nobody else in town has
writing/buyer-persona|imagine our ideal client, Jana, 35, two kids; invent example customer with hobbies and worries; portrait of who buys from us; made-up person with name and age who shops with us; describe one pretend shopper so the team knows her
writing/newsletter|monthly mail with news for my fans; collect emails and write them weekly; how to send updates to subscribers; people leave their address and get our news every month; school wants to mail parents what's new each week
writing/subject-line|nobody opens my mails; what to write in the first row of email; short mail title that gets opened; write an email to my boss or a colleague; the bit you see in the inbox before opening; what do I put above the message so they notice it
writing/landing-page|single website screen for my campaign; where should people arrive after clicking the ad; simple page with one button to sign up; one screen on the web only for the spring sale; where the ad sends you, with just one thing to do
writing/meta-description|grey text below title in Google results; Google shows wrong text about my site; write 155 characters for search result; two lines about my site that show up under the blue link; change the little blurb people see before they visit my web
writing/keyword|which words do people google; what phrase should my article target; find terms with many searches; what do customers type when they look for a plumber; words I should use so searchers come across my shop
writing/backlink|get other sites to mention me with link; who links to my page; more websites should point to us; a blog wrote about us and you can click through; how to get the town website to point at mine; other pages that link to our page
writing/content-calendar|what to post on which day; schedule for Instagram and blog; we publish chaotically, make a plan; table with dates and what we put online; plan posts for the whole month ahead
writing/repurposing|make tweets from my podcast; reuse old article as video; one content, use it on more channels; cut my long talk into ten short clips; I wrote a blog, make a leaflet and posts from it
writing/press-release|official message for newspapers; we opened new factory, tell the media; text to send to reporters; how to let the local paper know about our event; one page about our news that journalists can print
writing/slogan|catchy phrase like "Just do it"; short sentence under our logo; motto for my company; few words everyone remembers our shop by; what to print on the van under our name
writing/caption|what to write below my Instagram picture; short description under the image; text to go with this photo; words under a picture in the school magazine; funny line to add to my holiday photo
writing/hashtag|which tags with hash to add; words like #travel under post; get found on Instagram by topic; the # thing people put at the end of posts; what to add so strangers interested in baking see my post
writing/sales-copy|write text that sells my product; description is boring, nobody orders; convince visitor to order now; how to describe my candles so people want to buy; words for the leaflet that make people pick up the phone
writing/search-engine-optimization|nobody finds my website on Google; get higher in search for free; how to be first in Google results; my shop is on page five when you look it up; change my web so more people find it without ads
writing/paraphrasing|rewrite this so it isn't copied; same idea, other words; rephrase the paragraph for my thesis; say what the book says but in my own words; teacher says I copied, how to write it differently
writing/clickbait|"you won't believe what happened" titles; headline lies to get clicks; I opened it and there was nothing; "doctors hate this trick" and then nothing inside; shocking title but the article is about something boring
writing/clich|phrase is worn out, everybody uses it; sounds like every motivational poster; replace these tired expressions; "think outside the box", everyone is sick of it; saying we have all heard a thousand times
writing/evergreen-content|articles that never get old; topic useful also next year; write something that brings visitors forever; how to tie a tie, people will always read that; write once and it's still read in five years
writing/topic-sentence|first sentence should tell the point of paragraph; I don't know what this paragraph wants to say; start each paragraph with main thought; one line at the start that says what these lines are about; how to open each part of my essay so it's clear
writing/click-through-rate|many see my ad, few open it; how many percent click on it; CTR is low, improve it; 1000 people saw the banner and only 5 went to the site; how many of those who see the link really press it
writing/retargeting|ads follow me after I visited eshop; remind people who left without buying; advertise again to previous visitors; I looked at shoes once and now they are everywhere; show my banner again to people who were in my shop online; show the ad again to people who were on our page
writing/brand-positioning|are we the cheap one or luxury one; how should people think about our company; find our spot on the market; we want to be seen as the fancy cafe, not cheap; what place should we have in people's heads next to others
writing/drip-campaign|automatic welcome emails one after another; send mail series after registration; follow-up messages by schedule, no manual work; new member gets a mail on day 1, 3 and 7; set up a row of messages that go out on their own
writing/hedging|too many maybes, sound more sure; author is afraid to say it directly; remove "it seems" and "could be"; "it could perhaps be possible", why not say it straight; writer never says anything for sure
writing/pay-per-click|Google Ads, how much for one click; I pay only when someone visits; cost for each visitor from advertisement; does Google charge me when people only see my ad; my ad costs 10 crowns every time someone opens it; we pay so that more people see it
writing/engagement-rate|many followers but nobody reacts; percentage of fans who interact; how active is my Instagram audience; 2000 follow me and only ten hearts, is that bad; how many of my followers like or write something
writing/utm-parameter|did visitors come from Facebook or mail; those ?source= things behind URL; mark my links to track campaigns; add something to the link so I know which leaflet worked; long strange ending of a link after the question mark
writing/sitemap|xml with all urls for Google; Google doesn't find my subpages; map of my web for robots; list of everything on my web so Google can see it all; what file do I give Google so it knows every page
analysis/pivot-table|Excel, summarize big list by category; drag fields to rows and columns; turn long list into small overview; Excel add up sales by shop and month without formulas; thousands of receipts, show me sum for each seller; I need months as columns instead of rows; count how many tickets each colleague solved per week
analysis/outlier|one crazy number spoils my chart; value that doesn't fit the rest; suspicious extreme, should I remove it; everyone spent 200 but one guy spent 90000; one measurement is way off from all the rest; one value that is much bigger than the others
analysis/median|half are above, half below; typical wage without rich people distorting; number exactly in the center of the list; line up kids by height and take the one halfway; what does an ordinary person earn if you ignore millionaires
analysis/correlation|when one goes up, other also does; are these two things connected; more ads, more sales, is there relation; do kids who sleep more get better grades; hot days and ice cream sales move side by side
analysis/cohort-analysis|follow new users by month of signup; do January customers behave differently than June ones; table of returning users by start month; of those who joined in March how many are still here; compare people who came in spring with those from autumn
analysis/baseline|what was it before we changed anything; is 500 good, compared to what; measure the usual state first; write down my weight before the diet to compare later; how do things look on an ordinary day without changes
analysis/conversion-rate|how many percent of visitors buy; lots of traffic but few orders; 3 of 100 visitors ordered; many people come into my shop, how many leave with something; out of 200 who looked, how many ordered; how many visitors buy something
analysis/funnel|where do we lose people before payment; cart, address, payment, how many drop out; visitors, signups, buyers, fewer each step; people put things in the basket and then disappear, where; at which step do most of them give up
analysis/sample-size|how many people should I survey; only ten answers, is it enough; too few respondents to believe it; I asked 20 customers, can I say anything from that; how many should we ask before we believe the answer
analysis/key-performance-indicator|which metrics should boss watch; how do we measure success; most important figures for my team; the few numbers we check every month to know we do well; what should I count to see if my shop is on track; numbers that show if the project is successful
analysis/trend|are we growing or falling overall; where are numbers heading; ignore small jumps, show general direction; sales go up and down but is it getting better; where is it going over the last years
analysis/seasonality|ice cream sells only in summer; same peak each year before Christmas; is the drop normal for January; flower shop is always full in May and empty in November; every winter we sell less, is that usual
analysis/moving-average|chart is too jumpy, calm it down; average of last seven days for each day; smooth out daily noise; line in the graph jumps every day, take a week together; mean of the last few days that shifts each day
analysis/year-over-year|are we better than same month last year; growth against 2025; compare Q1 with previous year's Q1; this December against last December; did we earn more than twelve months ago
analysis/standard-deviation|how much do numbers vary from average; same mean but one is wild; STDEV in Excel, what does it say; are the results close together or all over the place; one number that says how different the grades are
analysis/percentile|am I in top ten percent; my baby is taller than 80 of 100; how many are below me in ranking; doctor says my child is in the 90th for height; I scored better than how many of the others
analysis/distribution|what shape do my values have; histogram, how many small and big ones; where are most of the numbers; how many customers are young, middle, old, show it all; are most grades in the middle or at the ends
analysis/confidence-interval|plus minus how much; we think it's between 40 and 46; how sure is this estimate, give margins; poll says 30 percent, give or take three; real number is probably somewhere from here to here
analysis/statistical-significance|could the result be just accident; p value under 0.05; can I trust that B won; is the difference real or did we just get lucky; new version sold a bit more, does it mean anything
analysis/regression-analysis|fit a line through my data; what influences the price and how strongly; predict salary from age and education; how much more does a flat cost for each extra meter; work out from old data what makes sales go up
analysis/forecast|guess next quarter's sales; how much stock will we need in May; predict future from past numbers; how many rolls will we sell next Saturday; what will the numbers probably be next year
analysis/segmentation|split clients to types; not all buyers are same, group them; loyal, occasional and sleeping customers; sort my customers into young families, students, pensioners; which kinds of shoppers do we have
analysis/missing-data|many empty cells in my survey; people skipped questions, what now; holes in the dataset, delete or fill; half the people didn't fill in their age; there are blanks in my table, can I still count it
analysis/data-cleaning|my Excel is a mess, fix it; typos and mixed formats in the export; tidy the table before I count anything; same customer is there three times with different spelling; dates are written five ways, make them all the same
analysis/dashboard|see all important numbers at a glance; live overview for the boss on TV; one page with charts, updated automatically; like in a car, everything important in front of me; screen on the wall showing today's orders and money
analysis/bar-chart|graph with columns, which is tallest; rectangles next to each other to compare cities; simple graph for ranking products; graph with tall and short blocks for each shop; picture that shows which class collected the most paper
analysis/line-chart|graph of temperature over the year; curve going up and down by date; draw how price moved each month; graph that shows my weight month after month; joined points going from left to right through the year
analysis/scatter-plot|dots on x and y; cloud of points, is there pattern; plot height against weight; graph with a dot for every person, age and pay; lots of little points instead of a line
analysis/mean|usual average of numbers; sum it and split equally; AVERAGE function in Excel; add up all grades and divide by how many; what do we spend per day if you spread it evenly
analysis/weighted-average|some grades are more important; average where big orders matter more; test is 60 %, homework 40 %; final grade when the big exam counts double; bought 10 at one price and 90 at another, price per piece
analysis/percentage-point|10 % became 12 %, plus two or twenty; difference between two percents, how to say; interest went up by half of percent; from 5 % to 7 %, may I say two more; news says tax rose by two, but two what
analysis/pie-chart|round graph like a cake; show market shares in a circle; pizza graph with colored pieces; circle cut in pieces showing where my money goes; round picture with who got how many votes
analysis/stacked-bar-chart|columns divided by color inside; bar made from smaller pieces; show whole and its parts for each month; each column split in cash and card, one above the other; graph with colored layers on top of each other for each year
analysis/data-visualization|make nice graphs from my numbers; nobody reads the table, draw it; turn Excel into something people can see; show the numbers as pictures so people understand; which kind of graph should I use for this
analysis/drill-down|click on number and see what's inside; go from year to month to day; open the sum and show details; total looks wrong, let me open which shops it comes from; first whole country, then town, then one store
analysis/per-capita|beer consumption for one inhabitant; compare small and large country fairly; how much is it on one head; which town has more cars if you count its people; split the whole sum by everyone living there
analysis/time-series|measurements by hour, like temperature sensor; stock prices day after day; sequence of values with dates; I wrote down the water meter every morning, what is that; readings taken again and again on the same clock
analysis/normal-distribution|curve shaped like a bell; most people average height, few giants; Gauss shape in my values; hill-shaped graph, same on left and right; shoe sizes, lots of middle ones and few tiny or huge
analysis/exploratory-data-analysis|first look at new dataset; what interesting is in this file; get to know the data before modelling; got a big table from someone, where do I even start looking; just poke around in the numbers before proving anything
analysis/box-plot|rectangle with whiskers; graph with box, line inside and dots outside; compare spread of salaries between departments; strange graph with a block and two thin lines sticking out; picture showing lowest, highest and middle half of the grades
analysis/logarithmic-scale|axis goes 1, 10, 100, 1000; small values are invisible next to huge ones; graph where growth looks straight; graph side where numbers jump ten times each line; virus graph where the marks go ten, hundred, thousand
analysis/waterfall-chart|floating green and red columns; explain how revenue became profit; graph of pluses and minuses between two totals; graph with steps hanging in the air, up and down; show what added and what took away from last year's money
product/mvp|launch simple version first and see; what is the minimum we must build; don't build everything, test interest cheaply; sell a very basic one to see if anybody wants it; first tiny edition with just the one thing it must do
product/user-story|as a customer I want something so that; write requirement from user's eyes; short card who wants what and why; "as a parent I want to see grades so I can help"; one sentence on what someone needs the app for
product/specification|exact description of what to program; developers built something else than I wanted; write detailed requirements before coding; paper for the programmer with everything the app must do; write exactly what I am ordering so there are no surprises
product/prioritization|everything is important, what first; too many ideas, help me choose; sort the tasks by importance; I have twenty jobs and time for three, which ones; how to decide what gets done now and what waits
product/churn|customers are leaving us; how many people cancelled subscription; we lose users faster than expected; customers who stop paying; how many members of my gym quit each month; people stop their subscription, how do I count that
product/stakeholder|who has to be asked about this; everyone who has a say in it; people we should keep informed; neighbours, boss, town hall, all the people our project touches; whose opinion matters before we build this
product/roadmap|plan of features for next year; when will which feature come; show customers where product is heading; big picture of what we will build this year and later; customers ask what's coming, show them in one picture
product/backlog|pile of things to do someday; where to write all future tasks; endless to-do list of the dev team; all the wishes for the app that nobody has started; waiting list of jobs for the programmers; the list of things we want to build sorted by importance
product/sprint|what we finish in next two weeks; short work cycle in scrum; fixed period, then we show results; team picks a few jobs and has two weeks for them; why do programmers work in two-week rounds
product/milestone|big checkpoint in the project; first version done by June, mark it; key dates we must reach; day when the roof is on and we can celebrate; big moments on the way that show we are on time
product/dependency|I am waiting for other team; can't start until they finish; what blocks this task; painter can't come before the walls are dry; my job hangs on somebody else's job
product/scope-creep|client always adds one more thing; it was small job, now it's huge; how to stop endless extra requests; we agreed on a small website, now they want a shop too; customer keeps saying "just one more little thing"; client keeps adding more work for free
product/product-market-fit|does market really need our thing; customers love it and tell friends; found what people truly want to buy; people pull it out of our hands, we made the right thing; how do I know enough people really want what I make
product/hypothesis|I guess shorter form brings more orders; assumption we should verify; if we do this, that will happen; I think a lower price will help, how do I check it; smart guess that can turn out true or false
product/customer-interview|ask people what troubles them; which questions to ask potential users; talk with buyers face to face; sit down with a shopper and hear about his daily troubles; what to ask people before I make something for them
product/pain-point|what makes our customers angry; biggest frustration with current solution; where does it hurt the users; the thing that annoys shoppers the most; what keeps bugging people so they would pay to fix it
product/customer-journey|map what buyer experiences from start to end; how do people get to us and continue; every touch with our brand, in order; from seeing our ad to buying to coming back, every step; draw what a shopper goes through with us
product/wireframe|black and white sketch of my app; just boxes where things will be; layout drawing without design; pencil drawing of where the buttons and menu go; plain grey plan of a web page, no colors yet
product/prototype|clickable fake of the app; quick model to show the idea; something to try before we program it; first rough one we can hold and play with; make a pretend one from cardboard to see if it works
product/usability-test|watch my mom use the app; are people confused by our screen; let five strangers try it, observe; sit next to somebody and see where he gets stuck clicking; can grandma find the pay button without help
product/business-model|how will we make money; subscription, ads or commission, which one; explain how this company works and earns; the app is free, so where does their money come from; who pays us, for what, and what it costs us
product/customer-acquisition-cost|we spend too much on ads per buyer; marketing divided by new customers; how expensive is it to win someone; I paid 5000 for leaflets and got ten new shoppers; how much do I spend before one new person buys
product/lifetime-value|how much money one client leaves over years; is loyal customer worth the ad price; total earned from a person altogether; a regular buys coffee here for ten years, how much is that; what is one shopper worth to me from first to last visit
product/retention|users try once and never return; how to keep people in the app; how many are still active after 30 days; do people still open the app a month later; how many of my gym members are still coming; number of players who come back next day; customers who come back and buy again; people who bought once and come again
product/activation|registered but never really started; new users don't get to the aha moment; get people to do first important thing; they made an account but never did anything with it; the moment a new person first gets something out of the app
product/go-to-market-plan|how to launch and sell it; where, to whom and for how much; product finished, now first customers please; we made a new jam, how do we get it into shops; steps for bringing our new thing to people
product/competitive-analysis|compare us with other firms; what do rivals do better; table of similar products and prices; look at other cafes in town, their menu and prices; who else sells this and where are they stronger
product/retrospective|team meeting about what to improve; what was good, what was bad last sprint; look back and learn together; after the job we sit down and say what to do better; two weeks are over, talk about what went wrong
product/okr|company goals for quarter with measurable results; set ambitious aim and how to measure; goal system from Google; big aim for three months with a few numbers below it; how firms like Google write down what they want to reach
product/deliverable|what exactly do I hand over; list of outputs client receives; what will be in my hands at the end; the thing the customer gets from us when we finish; must I give them a report, a file or a website
product/pareto-principle|the 80/20 rule; few clients make nearly all revenue; small effort gives most of the benefit; a fifth of my shoppers bring most of the money; do the few things that matter and get almost everything
product/kanban-board|Trello with columns and tickets; see who works on what, sticky notes; drag tasks to finished; sticky notes on the wall, to do, doing, done; move the paper to the right when the job is finished
product/gantt-chart|timeline with stripes for tasks; project schedule graph, what overlaps; draw plan of building house by weeks; calendar picture with long strips showing when each job runs; which jobs run at the same time, drawn week by week
product/stand-up|quick daily meeting on feet; yesterday, today, any problems; short morning call of the team; ten minutes every morning, everyone says what he is doing; whole team in a circle, quick, nobody sits
product/pilot-project|try it small first, then everywhere; test with one branch before all; trial run with few real customers; one school tries it this year, the rest later; start in one shop and see before we change them all
product/epic|huge task to be cut to smaller ones; big Jira item over several sprints; group of related stories under one roof; job so big it won't fit in two weeks, cut it up; one big folder with many little user wishes inside
product/story-points|estimate difficulty, not hours; is it a 3 or 5, Fibonacci; planning poker numbers; why do programmers give jobs numbers like 1, 2, 3, 5, 8; how big is this job compared to that one, not in days
product/definition-of-done|when is a task really finished; he says ready but it's not tested; common rules before closing ticket; agree in the team what "ready" means; list to check before anyone says the job is complete
product/business-case|convince boss to give money; will this investment pay back; justify the project with numbers; paper for the owner on why we should buy the new oven; show what it costs and what we gain so they say yes
product/risk-register|table of dangers in our project; what could go wrong and who handles it; track possible troubles with probability; list everything bad that may happen and what we do then; table with how likely, how bad and who watches it
product/monthly-recurring-revenue|stable subscription money each month; how much do subscribers pay us monthly together; MRR of my startup; how much comes in each month from people on a plan; members pay 300 every month, what is that all together
product/network-effect|everybody is there so I must be too; more users, better product for all; why nobody can beat WhatsApp; a phone is useless if only you have one; I joined because all my friends were already on it
product/opportunity-cost|what do I lose by picking this; same time could earn more elsewhere; price of saying no to other option; if I go to school I can't earn, how much is that; I put money in a flat, what did I miss elsewhere
product/sunk-cost-fallacy|we already paid so much, can't stop now; I finish bad movie because I bought ticket; throwing good money after bad; old car, fixed it so many times, pity to give up now; I hate the course but I paid so I keep going
product/total-addressable-market|how big is the whole market; maximum we could earn if everybody bought; TAM slide for investors; how much money if every single person who could buy did; the biggest number our business could ever reach in a year
product/rice-score|formula to rank features; reach, impact, confidence, effort; give points to ideas and compare; how many people, how much it helps, how sure, how much work; work out a number for each idea to see which goes first
office/cell-reference|use number from another box in calculation; what does $A$1 mean; formula shifts when copied, lock it; what does B5 mean inside a sum in Excel; dollar signs in Excel so it always takes the same box
office/lookup-formula|what VLOOKUP does in Excel; pull price from other list by code; match names between two sheets; type a product number and Excel fills in its price; Excel should find the phone for this name in the other sheet
office/conditional-formatting|color the box if number is low; highlight late payments automatically; make negative numbers red in Excel; box turns green when it's paid, by itself; Excel should paint every row that is past its date
office/data-validation|dropdown in Excel so people can't write anything; forbid wrong entry in the sheet; show error when someone types bad value; let people pick only yes or no from a list in Excel; stop others from typing letters where a date belongs
office/conditional-sum|what SUMIF does in Excel; total only for one customer; count money just where status is paid; add up only the rows where it says food; how much did we sell just in Brno, in Excel; add up only the rows for january
office/data-import|get bank statement into Excel; load external file to my table; how to bring data in from other program; pull my contacts from the old program to the new one; how do I open the list from the e-shop inside Excel
office/csv-file|export with commas or semicolons; Excel opens everything in one column; simple table format for any program; list where things are split by commas, opens in notepad; e-shop gave me a list with commas everywhere, what is it
office/workflow-automation|I do the same clicks every day; when mail arrives, do things automatically; Zapier or Power Automate for boring work; computer should save the attachments by itself every day; stop copying orders by hand from mail to the sheet
office/approval-workflow|manager must say yes before payment; request goes to boss, then finance; who has to sign off my vacation; my holiday paper goes to the boss, then HR says yes; nothing gets bought until two people say okay
office/meeting-agenda|what will we talk about tomorrow; list of points before the call; meeting without plan, wasted hour; what do I send people beforehand so they know what we'll discuss; order of things to go through when we sit together on Monday
office/meeting-minutes|write down what we decided; summary from the call for absent people; notes with decisions after the session; summarize the meeting and send it to everybody; someone has to write what was said at the parents' evening; I wasn't there, where can I read what they agreed
office/action-item|who does what after the meeting; we talked but nobody did anything; to-do with name and deadline; summarize the meeting and send it to everybody; Peter calls the printer by Friday, write that down; what each of us has to do after we talked; who must do what until when after a meeting; nobody knows who does what after the meeting
office/checklist|boxes to tick before trip; make sure nothing gets forgotten; list where I cross off finished things; what to pack for camp, tick when it's in the bag; pilot goes through the same points before every flight
office/knowledge-base|company wiki with how-tos; people ask same questions all the time; where do we write internal guides; one place where new people find how we do things; help pages where customers can look up answers alone; faq page; frequently asked questions with answers
office/slide-deck|make me PowerPoint for the pitch; pictures and bullets to project at meeting; presentation file for investors; pages to show on the big screen when I talk; make something for the projector for my school talk
office/speaker-notes|hidden text under slide just for me; what should I say on each slide; cheat sheet while presenting; I see my text on the laptop but the people don't; where to write what I want to say in PowerPoint
office/version-control|too many copies, which is the newest; go back to how file was last week; git for my documents; final, final2, really final, which one is right; get back the document from before somebody broke it
office/filter|show just some rows, hide others; small arrow in the header to choose; see only one city in Excel; only show me the unpaid ones in the table; Excel, leave just rows from May on the screen
office/freeze-panes|header disappears when I scroll; keep top line visible in Excel; lock first column on screen; names of columns run away when I go down the table; first row in Excel should always stay on top
office/keyboard-shortcut|faster than using mouse; which keys do I press for paste; do it by Ctrl plus something; copy without touching the mouse, what to press; which buttons together to undo or save quickly
office/track-changes|show me what you edited in Word; red crossed-out text from colleague; lawyer wants to see every correction; several people write in one document and I see who changed what; Word shows what my colleague added and deleted in color; teacher fixes my essay and I say yes or no to each
office/table-of-contents|automatic list of chapters in Word; first page with chapter names and pages; clickable overview of the document; page at the front of the book that says where things are; how to make Word write which page each part is on
office/number-format|date turned into strange number; show euro sign and two decimals; Excel deletes zeros at the beginning; I type 1/2 and Excel makes it a date; phone loses its first zero when I type it in Excel
office/autofill|drag down to copy formula; Excel continues 1, 2, 3 for me; fill the rest of column by pulling; write Monday, pull the corner, get all the days; little square in the corner of the box in Excel
office/out-of-office-reply|automatic mail that I'm on vacation; tell senders I'm away till Monday; Outlook should answer while I travel; "I am on holiday, please write to my colleague"; mail that answers people alone while I'm at the sea
office/if-function|when bigger than 100 write yes, otherwise no; Excel should decide between two texts; one or other result by condition; Excel writes "passed" when points are over 50, else "failed"; how to make Excel choose between two answers
office/helper-column|additional cells beside table just for calculating; break giant formula to small pieces; hidden column to make sorting possible; calculate a bit on the side first, then use that; sum is too long, do part of it in a spare place
office/text-to-columns|split full name to first and last; everything is in one cell, separate it; divide address by comma in Excel; street and town are in one box, I need two; cut names apart at the space in Excel
office/circular-reference|formula refers to itself, Excel complains; warning and shows zero instead of total; A needs B and B needs A; the sum also counts itself and Excel shouts; Excel says something goes round in a loop
office/slide-master|change font on every slide at once; template behind the whole presentation; put logo everywhere without copying; change color in one place and all PowerPoint pages follow; put the school logo once so every page of PowerPoint has it
office/heading-styles|Word doesn't see my chapters; automatic contents list is empty; format all titles the same with one click; make all chapter names look alike in Word; mark big and small titles so Word knows what is what
office/wildcard|asterisk for whatever letters; find all files ending .pdf; search when I know only part of word; star in the search box when I don't know the rest; find all names that start with Nov, whatever comes after
office/regular-expression|weird code like \d+ for searching; check if email has right shape; extract all dates from messy text; find everything that looks like a phone number in a long text; strange signs with brackets and slashes used to match text
sales/lead|a person filled our form, maybe future buyer; list of interested people to call; someone showed interest but bought nothing yet; somebody left their number and wants to know more; people who asked about our kitchens but haven't ordered
sales/lead-qualification|don't waste my time on people without money; which of these contacts are worth calling; questions to filter out who will never buy; does he have money and need, or is he just looking; how to tell serious people from those who only ask
sales/sales-pipeline|board with columns from first talk to signed; where is every open offer stuck now; all business we are currently trying to win; who is just talking, who has the offer, who will sign soon; overview of all customers we hope will buy, step by step
sales/cold-email|message to firms who never heard about us; write to unknown boss so he doesn't delete it; mail out of nowhere to get new client; write to a company that doesn't know me and offer my work; I want to sell something by mail to someone I never met
sales/discovery-call|first phone talk to find out what they need; what to ask new client before I show product; get to know their problems before pitching; ring the new customer and let him talk about his trouble; questions for our first chat, before I offer anything
sales/follow-up|client is silent, how to remind him politely; second mail after no reply; ping them again without being annoying; I sent the offer a week ago and heard nothing; what to write after we met so they don't forget me
sales/upsell|convince buyer to take the more expensive model; get basic plan users to pay for premium; do you want large instead of medium; he wants the small coffee, get him to take the big one; how to move people to the better and dearer one
sales/cross-sell|suggest cable and case together with laptop; people who bought this also need that; add something extra that goes with it; would you like fries with that; she buys shoes, offer her the polish too; show the customer another product that goes with it
sales/quote|send me paper how much it will cost; client asks for price in PDF; how much for this job, please write it down; roofer should tell me the price before he starts, on paper; how do I write to a customer what the work will cost
sales/request-for-proposal|corporation sends document so many vendors can compete; we must answer a long tender from corporation; invite several suppliers to send us their solution; town asks firms how they'd build the playground and for how much; paper we send to several firms so they can make us offers
sales/win-rate|we send many offers but few people sign; percent of deals we don't lose; how often do we beat the others and close; I gave ten offers, three said yes, is that good; how many of our offers end with a signature
sales/decision-maker|who is the real boss that approves this purchase; I keep talking to the wrong person without power; get me to the one who signs; the assistant is nice but who really says yes; who in that firm holds the wallet
sales/negotiation|he wants it cheaper, I don't want that; how to haggle about the price and conditions; meet somewhere in the middle with the other side; how to get a better price at the car dealer; both sides give up a bit until they shake hands
sales/customer-onboarding|new client paid but doesn't know how to begin; guide fresh users through setup in first days; they buy, get lost and never use it; show people how to use it after they buy; first steps for someone who has just signed up with us
sales/support-ticket|I reported a problem and got number 4521; log every complaint so it is not lost; is my help request still open or closed; they gave me a number for my broken washing machine; where do I see what happened with the problem I wrote about
sales/first-response-time|people write to us and hear nothing for hours; how fast do we react to a new message; support is slow to even say hello; how long do people wait before somebody writes back; I wrote to the shop at nine and they answered at four
sales/net-promoter-score|survey asking how likely you'd tell friends; zero to ten question about our company; number showing fans minus haters; "would you tell a friend about us, 0 to 10"; one number that says if people would recommend our shop
sales/case-study|success story of a client for our website; article how firm X saved money thanks to us; before and after with real client and numbers; write about one customer and how we helped him; show new people how it went for a firm like theirs; story of how a customer used our product, with numbers
sales/referral|my friend sent me to you; give bonus to clients who bring a buddy; new business by word of mouth; my neighbour told me about you, that's why I'm here; thank people who send their friends to my salon
sales/prospecting|hunting for new clients from zero; make me list of firms we could approach; we have nobody to sell to, go find some; where do I look for people who might buy from me; go through the phone book and ring firms one by one
sales/crm|one place for all client history and calls; client info is scattered in excel and mails; app showing who last spoke with this client; program where I see everything about each customer; notes on who called, what he bought and what he wants
sales/sales-quota|I must bring in this much every month; the number each seller has to hit; boss set too high target for my deals; boss says I have to sell 20 cars by June; how much each of us must sell or no bonus
sales/commission|I get a cut from everything I sell; seller earns extra percent for each contract; pay people more when they sell more; I get 5 percent of every flat I sell; estate agent takes part of the price, what's that called
sales/troubleshooting|it doesn't work, go through what could be wrong; find why machine stopped, one thing after another; did you try turning it off and on; printer won't print, what do I check first; is it the plug, the cable or the lamp, find out
sales/active-listening|he interrupts me and doesn't hear what I say; really pay attention and say it back; client feels nobody understands him on the phone; nod, look at him and repeat what he told me; how to hear people out without jumping in
sales/volume-discount|cheaper if I order a lot; what's the price when I take 500 pieces; the more you buy, the less each costs; one for 10, a hundred for 8 each; do I pay less if I take the whole box
sales/ideal-customer-profile|what firm is the perfect buyer for us; size, industry and country of clients we should target; we chase everybody instead of the right businesses; which companies suit us most, small bakeries or big hotels; describe the sort of firm we'd love to work for
sales/customer-satisfaction-score|smiley faces after the chat ended; how happy were people with our help today; rate this service with stars; green, yellow or red face button at the shop exit; how many people were pleased after they talked to us
sales/ticket-triage|decide which complaints go first and to whom; support inbox is chaos, urgent ones get lost; put new requests in order of importance; fifty messages from customers, which one do I open first; split the help mails, burning ones to the top
sales/first-contact-resolution|solve it at once so they needn't call back; I phoned support four times for one thing; percent of issues fixed right away; one phone call and it was sorted, how often is that so; customers have to ring again and again for one problem
sales/sales-cadence|schedule of when to call and mail a prospect; how many days apart should I reach out; sequence of touches before we give up; Monday mail, Thursday call, next week a message; how many times and when should I try the same person
sales/buying-signal|he asks when we can start, is he ready; hints that the client wants to take it; how do I notice it is time to close; she asks about delivery and colors, does she want it; how to see that somebody is about to say yes
sales/battle-card|cheat sheet against our rival; what to say when they mention the other brand; short page why we are better than company X; customer says the other shop is better, what do I answer; one sheet on where we beat that other firm
sales/proof-of-concept|try it small to see if it works; quick experiment before we invest big money; show me it is possible with our data; build a little one to see if it can be done; I don't believe it works, show me on a small bit
sales/champion|our fan inside the client's firm; someone there who pushes our product to his bosses; ally in their office who fights for us; one lady at the firm loves us and talks others into it; friend on the customer's side who speaks up for us
finance/cash-flow|we have profit but the account is empty; when does money come and when does it go; will we have enough to pay wages in March; customers pay in May but rent is due now; watch what lands on the account and what leaves each week
finance/profit-margin|we sell a lot but keep almost nothing; what percent stays after costs; what percent do I earn on each piece; the price is what I pay for material plus what I earn; buy for 60 and sell for 100, how many percent is mine; how big a piece of the price do I get to keep
finance/fixed-costs|I pay this every month even with zero clients; bills that stay the same no matter what; rent, insurance and salaries when shop is closed; what I pay even if I don't bake a single roll; rent is the same in a good month and a bad one
finance/variable-costs|expenses go up when we produce more; material and packaging for each extra piece; what we pay only when an order comes; more cakes means more flour and more boxes to pay for; what gets dearer the more I sell
finance/budget|how much can we spend this year; split money for food, rent and fun beforehand; we always overspend, need a limit; write down how much goes for what before the month starts; how much money may we use for the school trip
finance/variance-analysis|why did we spend more than expected; compare the forecast with actual numbers; where did we miss the plan, how much; we planned 1000 for flour and paid 1400, why; go line by line where it came out other than we thought
finance/balance-sheet|table with property on one side, debts on other; snapshot of company wealth on 31 December; what we have minus what we owe; what belongs to the firm and what it still has to pay; list of all property and loans on one given day
finance/income-statement|yearly report whether we made or lost money; sales at top, expenses under, result at bottom; were we in plus or minus this year; what we sold, what we spent and what was left, all year; did my shop make money over the whole year
finance/accounts-receivable|clients haven't paid us yet; list of who owes us and how much; money we are still waiting for from buyers; customers took the goods and still haven't sent the money; add up everything people have to pay me
finance/accounts-payable|bills from vendors we haven't paid; whom do we owe and until when; pile of supplier invoices waiting for our payment; how much do we still owe the flour and milk men; bills on my desk that I must settle this week
finance/depreciation|machine loses value every year; write off laptop cost bit by bit; why can't I expense the whole car now; van was dear, split it over five years in the books; new car is worth less each year, how to count it
finance/vat|the 21 percent added to every price; price with tax or without tax; get back the tax from things I bought; extra the shop adds and sends to the state; does the tag price include what goes to the state
finance/invoice|bill for my client for the finished work; paper with bank account, amount and due date; how do I ask officially to be paid; I fixed his roof, what paper gets me my money; what must I write on the paper so they pay me
finance/payment-terms|pay within 14 or 30 days; half in advance and the rest after delivery; what we agreed about when and how they pay; how long do they have to send the money; do I get the money up front or once it's done; the date until the invoice must be paid; pay within 14 days
finance/reconciliation|bank says one number and our accounting another; tick off each payment against our records; find why the two lists don't agree; go through the bank statement and my book, do they match; ten crowns missing between two lists, find it
finance/accrual|bill arrives next year but belongs to this one; count the expense in the month it happened; we used it already but nobody billed us yet; December's power bill comes in January, which year does it go in; put it in this month even though no paper came yet
finance/return-on-investment|was the ad campaign worth the money; how much comes back for each crown spent; when will the new machine earn itself back; I put 10000 in an oven, what did I get out; did it pay off or was it wasted
finance/liquidity|we are rich in buildings but can't pay bills; how fast can I sell it for cash; all my money is locked, can't reach it; I own a house but have nothing for groceries; could we get hold of money quickly if we had to
finance/revenue|total we took in from customers this year; turnover before subtracting anything; how much did we sell for altogether; everything that went through the till this year; how much came in from selling, never mind what we spent
finance/net-income|what is left at the very end; final profit after the state takes its part; bottom line in our pocket after everything is paid; bills, loans and the state are paid, how much is really ours; the last line that says what the firm truly made
finance/asset|things the firm has that are worth money; house, machines, patents, everything valuable we own; opposite of debt in accounting; does my van count as something the firm has; what do we own that could be sold for money
finance/purchase-order|official paper to vendor that we want to buy; supplier needs our order number before shipping; form we send when we order chairs for office; how do I ask a firm for 50 chairs the official way; the buyer sent a paper with what he wants and the price
finance/interest-rate|how much does the bank charge for a loan; my mortgage percent went up; what percent do I get on my savings; I borrow 100000, how much more do I give back each year; which bank gives the most for keeping my money there
finance/expense-report|I paid taxi on business trip, want refund; form with receipts for my boss to repay me; how do I claim back lunch with client; I bought the train ticket myself, how does work pay me back; hand in my hotel and petrol receipts after the trip
finance/audit|outside inspector goes through our accounting; somebody neutral must confirm the numbers aren't fake; control of our books by a foreign firm; strangers come to check if our books are honest; who checks that a firm didn't cheat with its numbers
finance/general-ledger|big book where all company transactions are; full history of every account in bookkeeping; central place where all accounting entries end; the one book where every crown of the firm is written; all money moves of the firm kept together, sorted by kind
finance/double-entry-bookkeeping|every payment must be written on two sides; why do I record the same amount two times; left side and right side must always be same; I buy flour, one place goes down and another goes up; why does the accountant put each thing down twice
finance/month-end-close|accountants are always stressed around the first; finish the books for May so nobody changes them; checklist to wrap up last month's accounting; lock the books for April so nothing can be added; what the accountant has to finish by the 31st
finance/working-capital|money we need to keep running day to day; short-term stuff we have minus short-term debts; growing fast but all cash sits in stock; enough to buy stock and pay people till customers pay me; what's in stock and on the account less the bills due soon
finance/ebitda|profit without counting loans, tax and machine wear; number investors use to compare how firms earn; earnings before all the accounting and bank stuff; firm's earnings if you forget loans, the state and old machines; long letter word starting with E in news about firms
finance/capital-expenditure|big one-time purchase like new machine or building; spending on long-term equipment, not on daily running; buying a truck is not a normal monthly expense; we're buying a new oven for ten years, not flour; money for things that stay with us, like a van or roof
finance/cost-of-goods-sold|how much we spent making those sold chairs; material plus labour for the sold pieces only; first expense line right under sales; how much did I spend to bake the bread people bought; flour and baker's pay for what went over the counter
finance/deferred-revenue|clients prepaid yearly subscription, not earned yet; got money ahead, still must do the work; can I count the whole prepayment as sales now; people bought gift cards and haven't used them yet; they paid a whole year of lessons, I taught only one month
people/job-description|what will I actually do in this role; write text for hiring ad with duties; my tasks were never written anywhere; what the new shop girl will have to do, on paper; ad for a cook, what do I write that he'll be doing
people/structured-interview|ask all applicants the same things and give points; hiring talks are random and unfair; list of set questions to compare people fairly; same list of questions for everybody who wants the place; give each person points for answers when we choose who to hire
people/cover-letter|motivation text to send with my resume; page explaining why they should hire me; what do I write to the firm besides CV; one page about me and why I want to work there; they want something more than my list of schools and jobs
people/applicant-tracking-system|robot rejected my resume before human saw it; tool where HR keeps all candidates; make my CV readable for the hiring software; computer reads my CV and throws it out; program for keeping track of everyone who wants to work here
people/employee-onboarding|new hire has no laptop, nobody helps him; plan for somebody's first days at work; help the newbie get into the team; our new girl starts Monday, what do we show her; how to help somebody settle in at work
people/performance-review|annual talk with boss about my results; rate how good my people worked this year; meeting where they decide if I get raise; once a year the boss tells me how I did; how to prepare for the yearly talk about my work
people/constructive-feedback|tell him his work is bad but nicely; criticize so the person can fix it; how to say it honestly and not offend; how to tell a colleague what to do better without hurting him; say what was wrong and how to do it next time
people/one-on-one|private weekly chat with my boss; just me and my manager, no team; what to discuss with each of my people separately; every week half an hour alone with my boss; two of us sit down, boss and me, how are things going
people/delegation|I can't let go and give work to others; how to pass tasks to my people; boss does all alone and is overloaded; I do everything in the shop myself, how to let others help; give a job to someone and trust him with it
people/exit-interview|last talk with colleague who quit; ask him honestly why he is going away; questions for someone on their final day; she is going to another firm, ask what she didn't like here; what do they ask me when I hand in my notice
people/employee-turnover|everybody quits and we must hire again and again; how many staff did we lose this year; nobody stays here longer than a year; every few months a new face at the till; how many of our people left this year out of all
people/non-disclosure-agreement|sign that you keep our idea secret; paper so he can't talk about our project; protect my idea before I show it to investor; he must not tell anyone what he sees in our kitchen; paper I sign so I keep quiet about the firm
people/contract-clause|what does point 7 in this contract mean; add a sentence about late payment to the agreement; one part of the contract looks suspicious; this one paragraph in my lease, what is it called; can we cross out just one bit of the agreement
people/liability|whose fault is it and who must pay damage; can they sue me if somebody gets hurt; we don't want to be responsible for user's losses; a customer slipped in my shop, do I have to pay; who answers for it when something breaks
people/terms-and-conditions|long legal page with "I agree" checkbox; rules for people using my app or eshop; small print I never read when signing up; what I tick without reading when I make an account; what rules must I put on my e-shop
people/gdpr|can I store emails of people in EU; user wants us to delete all his data; European privacy law with huge fines; may the school post photos and names of children in Europe; that law why every website asks about my information
people/compliance|make sure our firm doesn't break any regulations; department that checks we do everything legally; are we doing everything the regulator wants; are we doing it the way the state says we must; someone at work who watches that we follow the rules
people/company-culture|the atmosphere and unwritten rules in our office; how is it there, what are people like; here everybody stays late and nobody says why; do people here say hello, joke and help each other; what it feels like to work in that firm
people/probation-period|first three months when they can fire me easily; trial time in new job; I just started, can I quit right away; I'm new, they can let me go without a reason till June; how long do they try me out before I'm in for good
people/shortlist|pick the top five from all the CVs; narrow down candidates to invite; final few people we still consider; forty people wrote to us, these four we'll meet; I'm among the last few they're choosing from
people/reference-check|phone his old boss if he was good; is he telling truth about his past jobs; they want contacts to my previous manager; call where she worked before and ask how she was; new firm wants to ring my last boss
people/full-time-equivalent|how many whole workers are three half-timers; 0.5 position in the headcount table; count part-time people as fractions; two people on half days make one; how many people do we have if some only work mornings
people/mentoring|I want somebody senior to guide my career; older colleague gives advice to junior over months; wise person who helps me grow at work; older colleague meets me now and then and helps me along; someone who has been through it and shares what he knows
people/severance-pay|they fired me, how much money do I get; pay-off after being made redundant; few salaries as goodbye when position is cancelled; they closed my department, do they owe me something; three months of wages when they let you go
people/trademark|protect my brand name so nobody copies it; the small R in circle next to logo; somebody uses our company name on their products; can someone else call their cafe the same as mine; how to make our logo legally only ours
people/power-of-attorney|let my brother sign documents instead of me; paper so mum can handle my bank things; I can't come, someone else will act for me; grandma can't walk, I need to sign at the office for her; paper that says I may pick up and sign in his name
people/breach-of-contract|they didn't do what they signed; other side broke our agreement, what now; supplier ignores the deal, can I sue; builder took the money and never finished the house; he signed but does not keep to it
people/salary-band|from-to range of pay for this position; what is the minimum and maximum for senior; everyone on same level should earn within limits; how much can a cook get here at least and at most; boss says I'm already at the top for my level
people/360-degree-feedback|everyone around rates me, not only my manager; colleagues and my own team evaluate the boss; opinions about one worker from all sides; my boss, my people and my colleagues all say how I am; not just the chief, everybody fills in a form about me
people/due-diligence|check the firm properly before we buy it; look for skeletons in the closet before investing; go through all their papers before the deal; I want to buy a cafe, what should I look into first; does the firm have hidden debts, find out before we sign
people/non-compete-clause|I quit, can I go to the rival firm; they forbid me to open similar business; contract blocks me from working in same field; hairdresser left, may she open a salon next door; I may not work for another such firm for a year
people/force-majeure|war or earthquake, so we could not deliver; higher power, nobody is to blame; what if pandemic stops us from fulfilling the contract; flood came and we couldn't send the goods, must we pay; the thing in agreements about storms, wars and disasters
people/jurisdiction|in which country do I sue them; does this court even have a say here; whose police and judges handle it abroad; e-shop is in China, which court can I go to; is this up to our town's court or another one
people/indemnity|if somebody sues me because of you, you pay; supplier promises to cover our damages; they want us to take over their legal costs; he signs that he'll pay if I lose money because of him; who covers me if their mistake lands me in trouble
people/data-processing-agreement|paper with vendor who handles our users' info; our mailing tool sees client emails, what to sign; privacy contract between us and the cloud provider; the accountant firm sees our people's addresses, what paper do we need; paper for the firm that keeps our customers' names for us
teaching/learning-objective|what will they know when the hour ends; goal of the class written as "pupil can"; I teach a topic but don't know what for; by the end the kids can add fractions, how to write that; what exactly should they be able to do after today
teaching/lesson-plan|what to do minute by minute in class tomorrow; script for one school hour; prepare my class about volcanoes for Monday; write what we do first, second and last with the class; 45 minutes with third graders, how do I fill them
teaching/prior-knowledge|what do the kids already know about this; connect new topic with things they learned before; they are missing basics from last year; do they remember fractions from last year before I go on; find what's already in their heads and build on it
teaching/scaffolding-learning|give hints first, later let them do it alone; support the pupil and slowly take it away; like training wheels on a bike for learning; hold his hand at first, then let go bit by bit; start the sentence for them, next week they do it alone
teaching/worked-example|show me one solved exercise with every step; I want to see how it is calculated first; finished sample with explanation before I try myself; maths book shows one sum done from start to finish; let me look at how you did it, then I'll try
teaching/retrieval-practice|close the book and say what you remember; I reread notes and still forget everything; quiz myself instead of looking at the text; cover the page and try to say it by heart; how to study so it stays, not just read again
teaching/formative-assessment|quick check if class gets it, no grades; thumbs up or down during the explanation; find out who is lost before it's too late; ask on the way if they get it, not for marks; little slips at the door, what did you understand today
teaching/summative-assessment|big final exam that counts for the grade; test after whole chapter is finished; how do I grade what they learned this term; big test in June that goes on the report card; find out what they know once everything has been taught
teaching/misconception|pupils have it wrong in their heads; typical false belief about the topic; everybody thinks this but it isn't true; kids think the sun goes round the earth; he learned it wrong and keeps believing it
teaching/differentiation|give harder tasks to fast kids, easier to slow; every pupil in class has another level; same topic but three difficulty versions; one kid is done in a minute, another needs the whole hour; how to teach strong and weak pupils in one room; what makes us different from the others
teaching/cognitive-load|my brain is full, too much information; slide is too full and pupils can't follow; explain it in smaller pieces, head can't take it; too many new things at once and the child switches off; how much can a kid take in before it's too much
teaching/bloom-s-taxonomy|pyramid of thinking skills from easy to hard; verbs like remember, apply, analyze, evaluate; my questions only test memory, want higher level; triangle with remembering at the bottom and creating at the top; how to ask kids harder questions than "what year was it"
teaching/flashcard|small paper with word one side, translation other; make me Anki deck for vocabulary; flip it over to see if I was right; little papers for learning English words, turn them round; word in front, meaning on the back
teaching/project-based-learning|pupils make something real for weeks and learn; instead of textbook they build their own thing; learn maths by planning a school garden; kids run a small cafe for a month and learn from it; no tests, they make a film and pick things up meanwhile
teaching/curriculum|list of all topics for the whole school year; what should 7th grade be taught and when; overall study program for my course; what do children learn in each year at this school; all the things we have to get through by June
teaching/classroom-management|kids don't listen and make noise all the time; how to keep discipline without yelling; my class is out of control; how do I get thirty kids to be quiet; children run around and nobody does what I say
teaching/warm-up-activity|something fun for the beginning of English class; pupils are sleepy at 8 am, get them started; short starter before we open the book; first five minutes, a little game so kids stop yawning; how to begin the hour so they switch to English
teaching/gap-fill-exercise|sentences with blanks to complete; put the right word on the empty line; worksheet with holes in the text; "I ___ to school every day", what goes there; paper where kids write in the words that were left out
teaching/multiple-choice-question|circle a, b, c or d; quiz where you just tick the correct option; test with wrong answers mixed in; a question where you choose from a, b, c, d; four answers and only one is right; like in the driving test, pick one of three
teaching/icebreaker|people don't know each other and it's awkward; fun question for start of a workshop; game to learn names in new group; first day, nobody talks, what can we play; everybody says two truths and one lie
teaching/role-play|pretend you are the shop assistant and I'm customer; act out a job interview for practice; pupils play characters and make a dialogue; one kid is the doctor and one is ill, they talk; practise ordering in a restaurant without being in one
teaching/concept-map|bubbles with arrows and words on the arrows; picture how all terms of the topic relate; net of notions to see what belongs to what; draw animals, plants and water and write how they hang together; circles on paper with lines saying "eats" or "lives in"
teaching/think-pair-share|alone first, then with neighbour, then everybody; same three kids answer, let all discuss in twos; talk to your desk mate before raising hand; quiet minute, then tell the kid next to you, then all; how to get shy kids to talk, first in twos
teaching/learning-management-system|website like Moodle for our school; where pupils upload homework and see grades; platform to put my online course on; web where the teacher puts homework and the kids hand it in; where can I see my child's tasks and marks online
teaching/diagnostic-assessment|entry test to find out their level; what are they missing before I begin teaching; placement quiz in first week of the course; test on the first day to see what they can already do; which group should this new pupil go to, check him first
teaching/peer-assessment|classmates grade each other; pupils swap papers and correct them; kids give points to other kids' work; kids check each other's essays and say what's good; let my friend in class mark my paper
teaching/direct-instruction|I do, we do, you do; teacher stands in front and clearly explains; tell them how, no discovering by themselves; just show them how it's done and let them repeat; teacher talks and shows, kids follow, no guessing
teaching/wait-time|teacher answers own question too fast; give kids few seconds to think, stay silent; count to five before picking someone; I ask and it's quiet, how long before I say something; don't call on the first hand, hold on a little
teaching/growth-mindset|kid thinks he is stupid and gives up; not "I can't" but "I can't yet"; praise the effort and not the talent; my son says he's just bad at maths; you get better if you keep trying, how to teach that
teaching/backward-design|start from the final goal and plan back; first the exam, then what to teach; I have nice activities but they lead nowhere; decide what they should know in June, then fill in the weeks; plan the course from the end to the beginning
research/literature-review|chapter in thesis about what others wrote; summarize existing articles on my topic; what is already known before I begin my research
research/abstract|short paragraph on top of article; sum up my whole thesis in 200 words; the part you read before downloading the paper
research/peer-review|other scientists check my article before publishing; anonymous reviewers sent me comments to fix; was this paper controlled by other professionals
research/control-group|the people who got nothing or sugar pill; compare with those we didn't treat; maybe they got better anyway, nobody to compare
research/research-question|what exactly do I ask in my thesis; my topic is too broad, make it one sentence; supervisor says he doesn't know what I'm investigating
research/research-gap|what has nobody studied yet; find a hole in existing knowledge for my thesis; is there something still unknown in this area
research/study-limitations|paragraph where I admit weaknesses of my research; what my results can't prove; we had few participants, where do I write that
research/preprint|article on arXiv not yet checked by anybody; publish my paper early before the journal accepts; can I trust paper that is not officially published
research/bibliography|list of sources at the end; how to write the used books in correct format; teacher wants references on the last page
research/doi|the number starting with 10. for an article; link to paper that never breaks; code to find exactly this publication
research/randomized-controlled-trial|flip a coin who gets drug and who placebo; best kind of experiment to prove a medicine works; people split by lottery into two groups
research/double-blind-study|even the doctor doesn't know who has placebo; nobody knows what pill it is until the end; hide it from both sides so they aren't influenced
research/systematic-review|go through all papers on it by strict procedure; how many articles found, how many excluded, and why; complete search in databases, not just my favourite articles
research/meta-analysis|put results of many papers together in one number; pool data from different trials; average over all published experiments with statistics
research/effect-size|is it a big change or tiny one; p-value is small but does it matter; how strong is the difference between groups
research/null-hypothesis|assume nothing happens and try to disprove it; the H0 in statistics; boring assumption that both groups are the same
research/independent-variable|the thing I change myself in the experiment; which factor is the cause, on the x axis; I give different doses, what is dose called
research/primary-outcome|main thing we measure to say it worked; one most important result fixed before start; they measured 20 things and picked the nice one
research/observational-study|only look at people, don't interfere; follow smokers for years without giving them anything; no experiment, just collect what happens naturally
research/qualitative-research|long interviews instead of statistics; why people feel so, not percentages; thesis based on what people told me
research/inclusion-criteria|who can join our experiment; only adults 18 to 65 without diabetes allowed; conditions for choosing participants
research/reproducibility|I ran their script and it came out different; can someone repeat my analysis and get same; nobody can redo this result
research/likert-scale|answers from totally disagree to totally agree; questionnaire with 1 to 5 how much you agree; options in survey with neutral in the middle
research/statistical-power|too few participants to see anything; how many people do I need for my test; we found nothing, maybe sample was too small
making/microcontroller|small programmable board like Arduino; little brain for my blinking gadget; chip I can upload my code to
making/breadboard|white plastic thing with holes for wires; build circuit without melting anything; quick test of electronics, plug and unplug
making/resistor|small part with coloured stripes; my LED got too bright and died; what goes before the diode so it survives
making/sensor|thing that measures temperature or movement; how can Arduino know that it is dark; part that detects if someone is near
making/soldering|connect wires with hot iron and tin; my joint is cold and falls off; glue the pins to board with liquid metal
making/schematic|electric plan with zigzags and lines; I can't read this diagram of the circuit; draw how to wire it, with standard symbols
making/short-circuit|plus touched minus and it sparked; fuse blows every time I plug it; wires got together and it smells burnt
making/servo-motor|little motor for robot arm that goes to position; turn the flap to 45 degrees and hold; RC motor with three wires and an arm
making/filament|PLA string on a spool; which plastic to buy for my 3D printer; the wire that goes into the hot nozzle
making/infill|how full should my 3D print be inside; print is hollow and breaks, make it denser; honeycomb pattern in the middle of the part
making/layer-height|0.2 or 0.1 mm for nicer 3D print; I see lines on surface, want it finer; print quicker with thicker slices
making/bed-adhesion|print doesn't stick to the plate; first layer comes off and everything moves; corners lift up, should I use glue
making/support-structure|scaffold under the print that I remove after; tree-like stuff printed below the arms; how to print a bridge in empty air
making/overhang|steep parts of my print look ugly from below; plastic hangs down where nothing is under it; how many degrees can it lean without help
making/print-orientation|should I print it standing or lying; part snaps in the direction of lines; how to rotate the model on the plate
making/slicer|program like Cura that prepares file for printer; make gcode from my STL; how do I get from 3D model to printing
making/clearance|printed parts are too tight and don't slide; how much space to leave between lid and box; pin doesn't go in the hole, same diameter
making/gear-ratio|small cog drives big cog, how much slower; how many teeth for half the speed; big and small cog, like on a bike
making/torque|motor has no strength and stalls under load; how strong does it twist; tighten the screw with exact force
making/parametric-model|change one number and whole 3D design adapts; I must redraw everything when size changes; box design where I just type in the dimensions
making/bill-of-materials|shopping list of all components for my build; what do I need to buy and how many; excel with parts, amounts and prices
making/pull-up-resistor|button reads random values when not pressed; input is floating, tie it to plus; Arduino thinks I press but I don't
making/pulse-width-modulation|dim LED from a pin that has only on/off; blink so fast it looks half bright; control fan speed with digital output
making/common-ground|two power supplies and signal doesn't get through; do I have to connect both minuses together; works on USB but not with separate battery
making/motor-driver|board between Arduino and motor so it doesn't burn; make DC motor go forward and backward; chip like L298N that gives motor enough current
making/voltage-divider|make 5 V signal into 3.3 V; measure bigger battery with Arduino without killing it; make the volts smaller for analog pin
making/interrupt|Arduino doesn't notice my click during delay; drop everything and react when pin changes; don't check button in loop all the time
making/decoupling-capacitor|small 100nF thing next to every chip; board restarts when the motor starts; why put a ceramic part between plus and minus
making/i2c-bus|SDA and SCL wires; connect many modules to the same two pins; display not found at 0x3C
interior/floor-plan|draw my apartment from top with measurements; map of the flat to try where furniture goes; I need sketch of rooms for the builder
interior/open-plan-layout|kitchen together with living room, no wall; make one big space from small rooms; I cook alone and don't see the family
interior/task-lighting|I can't see what I'm chopping; lamp aimed at desk or kitchen counter; strong light only over the place I work
interior/dimmer|switch that makes light weaker; turn knob to lower the lamp in evening; light is too strong, want half of it
interior/load-bearing-wall|can I remove this wall or will house fall; which wall holds the building; is this one only a partition or important
interior/drywall|hollow wall made of plasterboard; my shelf falls out, wall is like paper; quick wall without bricks and mortar
interior/grout|stuff between tiles is black and moldy; fill the lines between bathroom tiles; how do I clean the joints in shower
interior/baseboard|strip on the floor along the wall; cover the crack between laminate and wall; wooden trim at the bottom around the room
interior/primer|what to paint under the paint first; old colour is still visible through new one; paint peels off, wall needed something before
interior/accent-wall|paint only one side of room in strong colour; wall behind the bed different from the rest; room is boring, make one wall special
interior/kitchen-island|counter standing alone in middle of kitchen; cook in the centre with stools around; block with drawers you can go around
interior/built-in-furniture|wardrobe exactly into the niche up to ceiling; carpenter makes shelves to fit my odd corner; closet that is part of the wall
interior/backsplash|tiles or glass between counter and upper cabinets; wall behind stove is greasy, need to wipe it; protect the wall behind sink from water
interior/ambient-lighting|main lamp to light up everything softly; room is dark overall, only small lamps; basic background light with no harsh spots
interior/color-temperature|bulb is too cold, like in hospital; 2700K or 4000K for bedroom; my lamps don't match, one yellowish one bluish
interior/clearance-room|how much space to leave behind chairs; drawer can't open because the bed is there; how many cm between counter and table
interior/traffic-flow|we always bump into the couch when walking through; furniture blocks the way to the door; arrange living room so people can pass
interior/zoning|separate sleeping and working part in studio flat; split one room with rug or shelf, no wall; one space for many uses is a mess
interior/veneer|table is only covered with thin wood; top wood layer is peeling from my cupboard; is it real solid wood or just the surface
interior/mdf|pressed sawdust board for painted furniture; material for white kitchen doors, not chipboard; board that swells when it gets wet, very smooth
interior/paint-sheen|matte or glossy for living room; wall is too shiny after painting; which finish is washable but not reflecting
interior/mid-century-modern|retro look like in Mad Men; 60s style sideboard with skinny angled legs; teak furniture like my grandparents had, but elegant
interior/scandinavian-style|make it look like IKEA catalog; cosy nordic flat, white and pale wood; hygge living room, light and minimal
interior/punch-list|builder left small things unfinished, write them down; what must be repaired before I pay the rest; walk through new flat and note all defects; small things to finish before the handover of a building
interior/rough-in|electrician puts cables in before plaster; when do I decide where the outlets go; pipes in the wall before tiles and plasterboard
cooking/simmer|keep it low so it only bubbles little; soup boils too wild, turn it down; let the sauce cook quietly for an hour; soup should just move a little, not jump; tiny bubbles in the pot, how low should the flame be
cooking/saut|fry onion shortly on butter and stir; toss vegetables in the pan for few minutes; quick frying with just a spoon of oil; throw sliced mushrooms in a hot pan and keep moving them; soften onion and garlic in some oil in a few minutes
cooking/dice|chop onion into little squares; cut potatoes in 1 cm blocks; how to make all pieces same tiny cube; cut carrots small and square for the soup; how to get neat little blocks out of an onion
cooking/marinade|what to soak the meat in overnight; mix soy sauce, garlic and honey for chicken; leave the tofu in sauce to get flavour; what do I put the chicken in before the grill; oil, lemon and herbs to leave the meat in for hours
cooking/searing|get dark crust on meat outside; my steak is grey instead of brown; very hot pan, one minute each side; make the steak brown on the outside, still pink inside; first a very hot pan so the roast gets some color
cooking/al-dente|my spaghetti are always too soft and mushy; noodles with a little resistance in the teeth; how long to boil pasta like in Italy; pasta that isn't hard but not soft either; when to take the noodles out so they have some bite
cooking/seasoning|food is bland, what should I add; how much salt and pepper to put in; dish is missing something, no taste; soup tastes like water, how to save it; when do I put in salt, at the start or the end
cooking/internal-temperature|how many degrees in the middle of the roast; is my chicken safe to eat or still raw; stick thermometer in meat, what should it show; how do I know the turkey is done deep inside; what number should my meat probe say for pork
cooking/kneading|work the dough by hand for ten minutes; how long to push and stretch the bread dough; dough is sticky and rough, make it elastic; push it with my palms, turn, push again; how do I know I worked the bread long enough by hand
cooking/ingredient-substitution|I ran out of butter, can I use oil; what to use instead of cream; make this recipe without milk, replace it; no eggs at home, what can go in the cake; my child can't have milk, what do I put in there
cooking/yield|for how many persons is this; how many pancakes will I get from it; recipe is for four, is that enough for ten; will this cake feed twelve people; how many cookies come out of half a kilo of flour
cooking/batch-cooking|make big pot and freeze boxes for work; I don't want to stand at stove every day; meals for five days prepared in one afternoon; Sunday I make food for the whole week; ten portions of goulash in one go, rest in the freezer
cooking/mise-en-place|chop and measure everything first, then turn on stove; I'm always chaotic and searching for spices while frying; little bowls with everything ready like TV chefs; put everything on the counter ready before I start; onions burn while I'm still peeling carrots, how do chefs do it
cooking/blanching|dip beans in hot water shortly, then cold; keep vegetables bright green and crunchy; scald tomatoes so the skin goes off; broccoli for one minute in the pot and then on ice; what to do with beans before they go in the freezer
cooking/deglazing|pour wine in the pan after steak; burnt-looking stuff on bottom, can I use it; get the tasty stuck bits off with broth; brown stuff stuck on the pan, add wine and scrape; how do I make gravy from what's left after frying meat
cooking/reduction|sauce is watery, let it boil down; cook it longer to make it thicker without flour; make balsamic syrup by evaporating it; let half of the wine boil away for a stronger sauce; sauce is thin, just leave it on the stove with no lid
cooking/roux|butter and flour base for bechamel; my white sauce is lumpy, how to begin; the paste you start gravy with; stir flour in melted butter, then add milk; what do I make first so the soup gets thick
cooking/folding|stir carefully so the foam doesn't collapse; mix whipped cream in with spatula, not mixer; my cake is flat because I stirred too hard; beaten egg whites in the batter without losing the bubbles; go round gently with a big spoon, don't beat it
cooking/braising|hard cheap beef that falls apart after hours; fry the meat first, then slow under the lid; pot roast in a bit of wine in oven; tough meat, brown it, add some stock, lid on for three hours; how to get beef cheeks so soft you need no knife
cooking/proofing|bread dough didn't rise; how long to leave yeast dough under a towel; wait until dough doubles before oven; cover the bowl and wait till it gets big; my rolls stay small, did I bake them too soon
cooking/resting|wait five minutes before slicing the meat; all juice ran out on my plate; leave the roast under foil after oven; steak is done, why shouldn't I cut it right away; take the duck out and let it sit a while
cooking/julienne|cut vegetables in long thin strips; matchstick carrots for spring rolls; slice peppers super fine like in Asian food; carrots like little matches for a salad; how do I cut a cucumber into fine sticks for sushi
cooking/brine|put turkey in salty water overnight; how much salt per litre for soaking meat; the liquid that pickles and feta are in; how much salt in the water for pickles; chicken stays moist if it sits in salted water first
cooking/caramelization|onions golden and sweet like on burger; sugar in pan turned amber; how long until onion gets jammy; cook onions slowly till they are brown and sweet; melt sugar till it goes golden for flan
cooking/flavor-profile|what does Thai food taste like in general; describe the overall taste, more sour or more smoky; which tastes should be in this dish together; what makes a curry taste like a curry; is this wine fruity, bitter or sweet, all in one
cooking/maillard-reaction|chemistry why browned meat tastes so good; why does crust smell nice and boiled meat not; science behind browning of bread and steak; why does toast taste better than plain bread; what happens in the meat when it goes brown and smells good
cooking/emulsion|my mayonnaise split; oil floats on top of the vinegar; make water and fat hold together with egg yolk; how to stop salad dressing from going into two layers; why do oil and lemon stay together in mayo
fitness/sets-and-reps|what does 3x10 mean; how many times to lift, how many rounds; do ten, pause, do ten again; plan says 4 x 8, what do the numbers mean; how many squats in one go and how often again
fitness/warm-up|what to do before workout to not get injured; get my body ready before lifting; few minutes of light jogging and swinging arms first; what should kids do before they start the football match; shake arms and jog a bit so I don't pull something
fitness/cool-down|how to end the workout, not just stop; walk slowly after running until pulse drops; I feel sick when I stop suddenly after training; last five minutes after the run, go slower and slower; what to do when the game is over so the heart calms
fitness/compound-exercise|moves that train whole body at once, like deadlift; few lifts that cover most muscles; not only biceps, something for more parts together; which moves work legs, back and arms together; I have only half an hour, one lift for lots of muscles
fitness/bodyweight-training|get strong at home without weights; only push-ups, pull-ups and squats in hotel room; workout with nothing, just myself; get fit in the park without buying anything; I have no gym, just the floor and me
fitness/range-of-motion|he does only half squats, go lower; my shoulder doesn't go all the way up; do the exercise fully from bottom to top; I can't lift my arm above my head since the injury; how deep should I go when I squat
fitness/personal-best|my new record in running; fastest I have ever done it; beat my own old result; I ran 5 km in 24 minutes, never so quick before; my own top result ever, how do I write it down
fitness/cadence|180 steps per minute when running; how quickly should I pedal; my stride is too long, more small steps; how often do my feet touch the ground in a minute; how many times should the pedals go round each minute
fitness/interval-training|sprint one minute, walk one minute, repeat; fast and slow running in turns; HIIT to improve my speed; run like mad to the lamp post, walk to the next one; go all out, breathe, go all out again
fitness/rest-interval|how long to pause before lifting again; two minutes or thirty seconds between rounds; I don't wait enough and next round is weak; how long do I sit on the bench before the next go; clock for the pause after each lot of ten
fitness/training-split|legs Monday, chest Wednesday, back Friday; which body part on which day; push pull legs or full body each time; I go to the gym three times weekly, what on which day; arms today, legs tomorrow, does it make sense
fitness/circuit-training|stations in gym, go around without pausing; five exercises in a loop, then again from start; sweat and get stronger by moving station to station; PE class, every kid at another spot, change at the whistle; squats, push-ups, rope, sit-ups, then all from the top
fitness/progressive-overload|add little more weight every week; I train for months and don't get stronger; how do I make workouts harder over time; I've lifted the same 10 kilos for a year, nothing changes; when should I take a heavier dumbbell; start running again after years, slowly more each week
fitness/one-rep-max|how much can I bench just one time; calculate my top weight from ten lifts; maximum I can lift once; the most I can push off my chest a single time; how strong am I, heaviest bar I can get up
fitness/rpe|how hard did it feel from 1 to 10; choose weight by feeling, not by percent; my effort was like 8 of 10; coach asks me to say a number for how tough it was; ten means I couldn't do any more, one is like sitting
fitness/deload|easy week because I'm tired from lifting; should I train lighter every sixth week; body is worn out, lower weights for a while; take it easy at the gym for seven days, then hard again; should I lift less for a week if everything feels heavy
fitness/hypertrophy|train to look bigger, not to be stronger; how to grow my arms; bodybuilding style for muscle mass; I'm thin, how do I get bigger arms and chest; shirt should be tighter, I don't care how strong I am
fitness/superset|two exercises back to back, no pause between; biceps and triceps right after each other; pair exercises to finish gym sooner; push-ups and straight away rows, only then sit down; two different things in a row to save time in the gym
fitness/training-volume|how much work per muscle in a week altogether; am I doing too much or little for chest; rounds times repeats times kilos; count everything I lifted this week; is twelve hard rounds for legs a week enough
fitness/heart-rate-zones|run in zone 2, what pulse is that; how many beats per minute for fat burning; watch says I am in the red area; my watch shows colors from blue to red when I run; how high should my pulse be for an easy jog
fitness/tempo-run|comfortably hard running for half an hour; quick steady pace without stopping, almost race speed; run where I can say only few words; go fast but so that I can hold it for 30 minutes; not a sprint, not a jog, one hard pace all the way
fitness/taper|run less in last two weeks before marathon; how to be fresh on race day; stop hard training shortly before the competition; race is in ten days, should I still run a lot; do less before the big day so my legs feel light
fitness/vo2-max|how much oxygen can my body use; Garmin gives me number for my endurance; test with mask on treadmill; how much air my body can really turn into power; number on my sports watch, 45, is that good for my age
fitness/doms|legs hurt two days after gym; I can't sit down after yesterday's squats; is it normal that muscles ache next day; I can hardly walk down the stairs two days after sport; everything is sore the day after, did I hurt myself
fitness/active-recovery|easy walk or swim on my day off; move a bit instead of lying after hard day; what light thing to do between hard workouts; gentle bike ride the day after the race; lie on the sofa or go for a stroll after hard sport
fitness/periodization|plan the season in blocks, base then speed; what to focus on each month until the race; yearly plan with different phases of training; winter long and slow, spring fast, then the race; how to split half a year of training into parts
fitness/reps-in-reserve|stop when I could still do two more; don't go until total failure; how many left in the tank at the end; put the bar down though I could manage two more; how many more could I have done if I had to
feel/gravity-scale|jump feels floaty; character hangs in the air too long; falling down is too slow
design/behavior-tree|enemies are boring and just run at the player; make enemies smarter so they hide and attack; monster only does one thing
`;

// Fix the prompt. Each scene: area|vague prompt, then +word|what it adds here, -word|why it does not help here, =the better prompt
const LINES = `
feel|In my 2D game a small fox hops over holes. Players say it is unfair. They press the button right at the edge, or just before landing, and nothing happens. A quick tap also sends the fox as high as a long press.
+feel/coyote-time|The fox can still jump a moment after it leaves the edge.
+feel/input-buffering|A press just before landing is remembered, so the jump is not lost.
+feel/variable-jump-height|A quick tap gives a small hop, a long press gives the full jump.
-feel/knockback|Nobody hits the fox here. The complaint is about the jump button.
-feel/aim-assist|The fox does not shoot or target anything.
-feel/hitstop|A short freeze on impact makes blows stronger, but this is about jumping.
=Fix the jump of my 2D fox. Add coyote time of 100 ms after the fox leaves an edge. Add input buffering of 120 ms before landing. Add variable jump height: a quick tap gives 1 tile, a long press gives 3 tiles. Put the three numbers at the top of the file. Then give me 5 short tests that I can play by hand.

feel|When my knight swings his sword into a skeleton, it feels like cutting air. The skeleton only loses some health. Make the fight feel strong.
+feel/hitstop|A tiny freeze when the sword lands gives the blow weight.
+feel/hit-flash|The skeleton turns white for a moment, so the player sees the sword landed.
+feel/knockback|The skeleton moves back, so the sword seems to have real force.
-feel/coyote-time|This helps with late jumps from an edge. The knight is standing and fighting.
-feel/key-rebinding|Changing the buttons does not make the sword feel heavier.
-feel/dead-zone-stick|The controller works fine. No character moves by itself here.
=Make my knight's sword feel strong. When it lands on a skeleton, add hitstop of 60 ms, a white hit flash of 80 ms and knockback of half a tile. A heavy attack gets double values. Do not change the damage. Add a switch for each effect, so I can compare the fight with and without it.

feel|My racing game is fine on my laptop. On my friend's new PC all the cars go two times faster, and sometimes a car drives through a wall. Can you repair it?
+feel/frame-rate|The faster PC draws more pictures per second, and the cars wrongly depend on that.
+feel/fixed-timestep|The cars move in equal steps of time, so both computers give the same speed.
+feel/collision-detection|A fast car skips the wall between two steps, so this check needs repair.
-feel/easing|Smooth starts and stops look nice, but the speed would still differ between computers.
-feel/screen-shake|A shaking picture does not stop a car from passing through a wall.
-feel/haptics|Vibration in the controller has nothing to do with wrong speed.
=The speed of my cars depends on the frame rate. Move the physics to a fixed timestep of 60 steps per second. Use continuous collision detection for cars, so they cannot pass a wall at 300 km/h. Test one lap at 30, 60 and 144 pictures per second. The lap times must differ by less than 1 percent.

design|My phone game about a small bakery is made for one player. I love it, but my friends stop after five minutes. They say they do not know what to do at the start. How can I make it better?
+design/onboarding|Friends are lost at the start, so the first minutes must teach by doing.
+design/core-loop|Bake, sell and buy a better oven must be clear and fun again and again.
+design/playtest|Watching new people play shows exactly where they get lost.
-design/matchmaking|There is one player, so nobody has to be paired with an opponent.
-design/permadeath|Losing the whole bakery forever would push new players away even faster.
-design/power-creep|This comes from years of stronger new items. Friends leave after five minutes.
=Improve the first five minutes of my bakery game for one player. Describe the core loop in one sentence: bake, sell, buy a better oven. Plan the onboarding in 4 small steps, each with one action and no text over 10 words. Then write a playtest plan for 5 new people. Goal: 4 of 5 sell their first cake within 60 seconds without help.

design|The dragon at the end of level 3 kills everybody. It just stands there and a second later you are dead. The two levels before it are easy. I want it fair, but still hard.
+design/telegraphing|The dragon must show each attack before it comes, not kill without warning.
+design/counterplay|Every attack needs an answer, such as a safe place or a moment to strike.
+design/difficulty-spike|Two easy levels and then a deadly dragon is a sudden jump to smooth out.
-design/loot-table|What the dragon drops does not matter when nobody can beat it.
-design/procedural-generation|A random level would not make the dragon's attack easier to read.
-design/prestige|Starting over for a bonus does not repair one unfair fight.
=Redesign the dragon fight in level 3. The jump from level 2 is a difficulty spike, so introduce one dragon attack earlier in a weak form. Give each of the 3 attacks clear telegraphing of at least 0.8 seconds and one counterplay that the player can learn. Show it in a table. Target: a new player wins after 4 to 8 tries.

design|In my arena game two people fight with one of eight weapons. After a week everybody takes the hammer and the other seven are never used. Please change the numbers somehow.
+design/dominant-strategy|The hammer is always the best answer, so nobody has a reason to think.
+design/meaningful-choice|Each weapon needs its own strong and weak side, so picking one matters.
+design/time-to-kill|Comparing how fast each weapon wins shows why the hammer is too strong.
-design/hub-world|A shared place between levels does not change which weapon wins.
-design/side-quest|Two people fight in an arena. Extra tasks do not balance the weapons.
-design/pity-timer|All eight weapons are free to pick. Nobody waits for a lucky drop.
=In my arena game for two players the hammer is a dominant strategy. Here are the damage and speed of all 8 weapons. Calculate the time to kill for each one against 100 health. Suggest changes that bring all weapons between 4 and 6 seconds. Make the pick a meaningful choice: one strong side and one weak side each. Check: no weapon wins over 55 percent of 200 test fights.

visuals|In my cave level you cannot see the enemies. They are the same dark brown as the walls. I do not want to simply make the whole cave brighter.
+visuals/value-contrast|Enemies and walls are equally dark, so one of them must become lighter.
+visuals/rim-light|A thin bright edge separates an enemy from the wall and the cave stays dark.
+visuals/silhouette|A clear outer shape lets the player recognise an enemy even without details.
-visuals/skybox|The level is inside a cave, so no sky can be seen.
-visuals/motion-blur|Smearing moving things would make the enemies even harder to see.
-visuals/anti-aliasing|Smoother edges do not help when both sides of the edge are the same brown.
=Make the enemies in my cave level easy to see, but keep the cave dark. Raise the value contrast: enemies at least 30 percent lighter than the wall behind them. Add a cold rim light on enemies only. Give each of the 3 enemy types a different silhouette. Check with a grey screenshot at 25 percent size: I must find every enemy within one second.

visuals|My 3D forest has 5000 trees. When I stand on the hill and look over the valley, the game gets terribly slow. The trees are beautiful from near, so please keep that.
+visuals/level-of-detail|Far trees can use simpler models, and near trees stay beautiful.
+visuals/billboard|The farthest trees can be flat pictures. From the hill nobody sees the difference.
+visuals/draw-call|5000 separate trees mean thousands of orders to the graphics card. Group them.
-visuals/bloom|A glow around bright places adds work and does not make trees cheaper.
-visuals/ray-tracing|This is one of the most expensive ways to light 5000 trees.
-visuals/chromatic-aberration|Colored edges are only a lens effect. The forest would stay slow.
=My forest has 5000 trees and runs at 18 fps from the hill. Set up level of detail with 3 models: full up to 20 m, half up to 60 m, simple up to 150 m. Behind that use a billboard. Group the same trees to stay under 300 draw calls per picture. Goal: 60 fps from the hill, and no visible change within 20 m.

visuals|I am making a small retro game about a gardener. I draw everything by hand in tiny 16 x 16 pictures. The drawings do not fit together, the ground has ugly borders and I do not know how to store the walking pictures.
+visuals/color-palette|One small set of colors makes separate drawings look like one game.
+visuals/tileset|Ground pieces drawn to fit each other remove the ugly borders.
+visuals/sprite-sheet|All walking pictures sit in one file, in equal boxes and the right order.
-visuals/subsurface-scattering|Light inside skin or wax belongs to realistic 3D, not to tiny flat drawings.
-visuals/light-baking|There are no 3D lights here. Shadows are drawn by hand.
-visuals/ambient-occlusion|Soft shadows in 3D corners do not exist in flat 16 x 16 drawings.
=Help me plan the art for a retro gardener game at 16 x 16 pixels. Suggest one color palette of 16 colors with codes. List the pieces of a grass and soil tileset, including edges and corners, 20 at most. Describe a sprite sheet for walking: 4 directions, 4 frames each. Then tell me how to check that the pieces join without visible borders.

sound|In my adventure game the old wizard explains the way, but the background music is so loud that nobody understands him. Then a door slams and it is louder than everything. Please fix the volume.
+sound/ducking|The music goes down by itself while the wizard speaks, then comes back.
+sound/audio-bus|Speech, music and effects each get their own group with one volume control.
+sound/mixing|The wizard, the music and the door need levels that work together.
-sound/key-change|Moving the melody higher or lower does not make the wizard easier to hear.
-sound/time-signature|How the beats are counted has no effect on the volume.
-sound/midi|This stores notes, not loudness between a voice and a door.
=Nobody understands the wizard in my game. Put speech, music and effects each on its own audio bus. Add ducking: music drops by 10 dB within 200 ms when he speaks and returns in one second. Do the mixing so the door is at most 3 dB louder than speech. Check it on a phone speaker and in headphones with 3 people who write down his words.

sound|My horror game is set in an empty hospital. The soundtrack should be quiet when you walk and scary when the monster is near. Now one track stops and the other one starts, and it sounds terrible.
+sound/adaptive-music|The soundtrack follows the distance to the monster, not a fixed order.
+sound/stem|Separate layers, such as low strings and drums, can be added when danger grows.
+sound/crossfade|The quiet part goes down while the scary part comes up, without a hole.
-sound/verse-and-chorus|This is the form of a song. Here the monster decides what comes next.
-sound/text-to-speech|Nobody speaks here. The problem is the change between two tracks.
-sound/sample-rate|Both tracks can have perfect technical quality and the change still sounds terrible.
=Plan adaptive music for my horror game in an empty hospital. Use one 60 second loop with 4 layers, and export every stem at the same length and tempo. When the monster is closer than 15 m, crossfade from the calm strings to the drums in 2 seconds. Go back after 8 calm seconds. Test it by walking in and out of the zone 10 times. No gap may be heard.

threed|I downloaded a 3D wolf for my game. It has 800 thousand triangles and the game slows down. When it walks, its knees bend like paper. Can you help?
+threed/retopology|The wolf needs a new, much lighter surface over the same shape.
+threed/edge-loop|Rings of edges around each knee let it bend without breaking.
+threed/skinning|Bones may pull the wrong parts of the leg, so check the weights.
-threed/photogrammetry|The wolf model exists already. Photos of a real wolf would give another heavy model.
-threed/boolean-operation|Cutting or joining shapes makes messy surfaces that bend even worse.
-threed/modular-kit|Pieces that snap together are for buildings, not for one living wolf.
=Give me a step by step plan in Blender for my wolf with 800,000 triangles. First, retopology to 15,000 triangles or fewer. Put at least 3 edges around every knee, each a closed edge loop. Then repair the skinning, so only the two nearest bones move each knee. Check: bend the knee to 90 degrees and compare the shape from the side with a photo.

threed|My robot looks funny when it walks. Its feet slide on the floor, and on stairs they hang in the air. When it goes from walking to running, it suddenly jumps into the other movement.
+threed/root-motion|The body moves exactly as far as the animated steps, so feet stop sliding.
+threed/inverse-kinematics|Each foot finds the real stair and the knee bends to fit.
+threed/blend-tree|Walking changes into running smoothly with the speed, not in one jump.
-threed/uv-unwrapping|This places pictures on the surface. The robot's paint is not the problem.
-threed/bevel|Rounder corners on the robot do not stop its feet from sliding.
-threed/high-poly-bake|More surface detail does not change how the robot moves.
=Fix how my robot moves in Unity. Use root motion for walking, so the feet do not slide more than 2 cm. Add inverse kinematics for both feet on stairs up to 25 cm high. Join walking and running in one blend tree controlled by speed from 0 to 6 m/s. Show me how to test it on flat floor, on stairs and while speeding up.

story|Write the beginning of my fantasy story about Mia, who finds a ring. My version explains the history of the kingdom for four pages, and two friends stopped reading.
+story/exposition|Four pages of history come too early. Give only what the scene needs.
+story/inciting-incident|Finding the ring must change Mia's day, and it should come soon.
+story/stakes|Readers stay when they know what Mia can lose because of the ring.
-story/denouement|This is the calm part after the end. Mia's story is only starting.
-story/deus-ex-machina|A sudden rescue from nowhere weakens a story, and Mia needs no rescue yet.
-story/retcon|No part of the story is published, so no old facts need changing.
=Write the first 600 words of my fantasy story about Mia, aged 14. The inciting incident, finding the ring, comes within the first 150 words. Keep exposition to 3 sentences in total and put it inside action or speech. Show the stakes by the end: her brother disappears if she keeps the ring. At the end list every fact about the kingdom that you used.

story|Write what the shop owner Karel says in my game. The player can ask him things and pick answers. He sold the stolen sword and he is hiding it. In my version he talks like a robot and tells everything at once.
+story/branching-dialogue|The player picks answers, so Karel's talk must split into different paths.
+story/subtext|Karel hides the sale, so his words must say one thing and mean another.
+story/voice-character|His own words and habits make him a person, not a robot.
-story/hero-s-journey|This describes one hero's long adventure, not a talk in a shop.
-story/three-act-structure|A whole story needs this. Karel has one short conversation.
-story/world-building|Karel must hide one sale, not explain how the whole country works.
=Write a branching dialogue with Karel, a shop owner who sold a stolen sword. Give the player 3 questions and 2 replies to each. Give Karel a clear voice: short sentences, old jokes, always talks about the weather when nervous. Use subtext: he never says that he sold it, but 3 lines make the player suspect it. No line over 15 words. Mark those 3 lines.

ui|My program shows 300 invoices. Jana has to delete 40 old ones and she opens them one by one. Last week she deleted a wrong one by accident. Make this easier for her.
+ui/bulk-action|Jana deletes all 40 invoices in one step, not one by one.
+ui/checkbox|She needs a simple way to mark which invoices should go.
+ui/confirmation-dialog|A question with the exact number stops the next accident.
-ui/carousel|Sliding through invoices one at a time would make the work even slower.
-ui/hero-section|A big picture with a slogan is for a home page, not for office work.
-ui/avatar|A small photo of a person does not help Jana delete 40 invoices.
=Improve the list of 300 invoices for Jana. Put a checkbox in front of each row and one in the header for all visible rows. After she marks some, show one bulk action: Delete selected. Then a confirmation dialog says how many invoices and what total amount will go. Keep deleted invoices for 30 days. Test: she removes 40 invoices in under 2 minutes.

ui|The form for our children's swimming course has 14 questions on one page. Parents fill in everything, press Send, and only then see that something is wrong. Even the level, where only three answers exist, must be typed.
+ui/stepper|14 questions become a few short parts, and parents see how much is left.
+ui/inline-validation|Parents see a mistake next to the question at once, not after Send.
+ui/radio-button|The level has only three answers, so parents pick one and type nothing.
-ui/infinite-scroll|The form has 14 questions and an end. Nothing more needs to appear.
-ui/command-palette|Parents fill this in once. They will not learn keyboard commands.
-ui/tree-view|The questions are not folders inside folders.
=Redesign the form for our swimming course with 14 questions. Split it into 3 parts with a stepper: child, parent, course. Use inline validation when a parent leaves a field, with a message that says how to fix it. Offer the level as a radio button group with 3 answers. Keep the answers when parents go back. Test with 5 parents: all finish in under 3 minutes.

ui|In our recipe app the page with saved recipes is just white when you are new. It is also white for three seconds before the recipes come. People write to us that the app is broken.
+ui/empty-state|New people have nothing saved, so the page must explain that and invite them.
+ui/skeleton-screen|Grey shapes for three seconds show that recipes are on the way.
+ui/call-to-action|One clear button leads new people to find their first recipe.
-ui/breadcrumbs|People are not lost in deep pages. They see a white page.
-ui/bulk-action|There is nothing on the page yet that could be changed together.
-ui/truncation|No text is too long here. There is no text at all.
=Fix the white page with saved recipes. For new people design an empty state: one small picture, one sentence and one call to action, Find a recipe. While recipes are coming, show a skeleton screen with 6 grey cards of the same size as the real ones. The two cases must look different. Test with 5 new people: nobody says that the app is broken.

look|The page of my yoga studio looks messy. Every text has another size and everything is stuck together. You cannot see which price belongs to which class. Make it nicer.
+look/white-space|Everything is stuck together, so the parts need room around them.
+look/type-scale|A few fixed text sizes replace the random ones.
+look/proximity|A price placed close to its class clearly belongs to it.
-look/skeuomorphism|Buttons that look like real wood or leather add more mess.
-look/glassmorphism|Blurry glass panels make text harder to read and solve none of this.
-look/monospace|Letters of equal width are for code. This page sells yoga classes.
=Clean up the page of my yoga studio. Keep the texts and the colors. Use a type scale with only 4 sizes: 14, 18, 24 and 40 px. Double the white space between sections to 80 px. Use proximity: each price sits 8 px from its class and 32 px from the next one. Test: a new visitor finds the price of the Monday class within 5 seconds.

look|Make a night version of my reading app. I tried a black background with pure white text and it hurts my eyes. The strong blue buttons seem to shine, and the grey notes cannot be read.
+look/dark-mode|The night version needs its own set of colors, not only a black background.
+look/contrast-ratio|A number shows if text is too strong or the grey notes are too weak.
+look/saturation|The strong blue shines on a dark background, so it needs a calmer version.
-look/kerning|The space between two letters does not make white text softer.
-look/masonry-layout|Boxes of different heights are for photo walls, not for reading at night.
-look/full-bleed-image|A photo over the whole screen would only disturb the reader.
=Design a dark mode for my reading app. Use a very dark grey background, not pure black, and soft white text. Every text, also the grey notes, needs a contrast ratio of at least 4.5 to 1. Lower the saturation of the blue buttons by about 30 percent. Give me a table: day color, night color, ratio. I will check it in a dark room for 10 minutes.

look|My monthly report has a table with 12 prices in a column. The digits do not stand under each other, every line is thick and each row has another color. My boss cannot compare anything.
+look/tabular-figures|Every digit gets the same width, so the prices stand exactly under each other.
+look/font-weight|If only the total is thick, the boss sees it first.
+look/neutral-palette|Quiet greys replace 12 row colors that mean nothing.
-look/scroll-triggered-animation|Moving rows make 12 prices harder to compare.
-look/display-font|Decorative letters are for big titles, not for small prices.
-look/bento-grid|Boxes of different sizes would break the column that the boss must compare.
=Redesign the table with 12 prices in my monthly report. Use tabular figures, two decimal places and right alignment. Use normal font weight for all rows and a stronger one only for the total. Use a neutral palette of 3 greys, plus red only for prices that grew over 10 percent. It must work in black and white print. Test: my boss finds the highest price in 5 seconds.

frontend|My shop page has a search field. After every letter it asks the server and the page freezes. All 4000 products are drawn on the page at once. Please make it quick.
+frontend/debounce|The page waits until the person stops typing, then asks the server once.
+frontend/list-virtualization|Only the products on the screen are drawn, not all 4000.
+frontend/re-render|Each letter now draws the whole page again. Only the results should change.
-frontend/favicon|The small icon in the browser tab has no effect on the search.
-frontend/internationalization|More languages do not make typing smoother.
-frontend/focus-trap|This keeps the keyboard inside a window. Here the page freezes from too much work.
=Make the product search in my React shop quick. Add a debounce of 300 ms and cancel the older request. Use list virtualization, so at most 40 of the 4000 products are on the page. Typing must not re-render the header or the cart. Measure before and after with the browser profiler. Goal: a letter appears within 50 ms on a cheap phone.

frontend|My wedding photo page is terribly slow on a phone. There are 60 big pictures from my camera. The text also moves down while I am reading, because a picture appears above it.
+frontend/responsive-images|A phone gets a small file, not the huge picture from the camera.
+frontend/lazy-loading|Pictures far down the page wait until the visitor comes near them.
+frontend/layout-shift|The text moves because no room is kept for the pictures.
-frontend/prop-drilling|Passing data through many parts makes messy code, but it does not make photos heavy.
-frontend/controlled-input|The page only shows photos. Nobody types anything there.
-frontend/stale-closure|Old values in a function are not the reason why 60 photos are slow.
=Speed up my wedding page with 60 photos. Use responsive images in 3 widths, 400, 800 and 1600 px, in WebP format. Add lazy loading for all photos below the first screen. Set width and height on each photo to stop layout shift. Goals on a phone with 4G: first photo within 2.5 seconds, shift score under 0.1. Show me how to measure both in Lighthouse.

frontend|A blind man wrote to me that he cannot buy a ticket on our cinema page. His screen reader only says button, button, button. The film posters say nothing, and the menu is made of plain boxes that react to a mouse only.
+frontend/aria-label|Buttons with only an icon get a name that his program can say.
+frontend/alt-text|Each film poster gets a short text, so he knows which film it is.
+frontend/semantic-html|A real menu with real links works with a keyboard, plain boxes do not.
-frontend/tree-shaking|Removing unused code makes a smaller file, but the buttons still have no names.
-frontend/hydration-error|The page works for others. It is only missing names and real links.
-frontend/prefetching|Getting the next page earlier does not help him use this one.
=A blind visitor cannot buy a ticket on our cinema page. Change the menu and buttons to semantic HTML. Give every icon button an ARIA label, such as Buy ticket for Friday 8 pm. Write alt text for the 12 film posters, under 15 words each. Then check the whole purchase with the keyboard only and with NVDA. Finally ask the visitor to try it.

mobile|Hikers use my app in the mountains where there is no signal. They write notes on the way. At home some notes are missing, and when they also used a tablet, one note replaces the other.
+mobile/offline-first|Each note is saved in the phone first, so no signal is needed.
+mobile/background-sync|Notes are sent later by themselves, when the phone has signal again.
+mobile/conflict-resolution|Phone and tablet changed the same note, so a rule must save both texts.
-mobile/app-store-optimization|Being easier to find in the store does not save lost notes.
-mobile/splash-screen|A nice first picture does not bring back missing notes.
-mobile/in-app-purchase|Nobody wants to sell anything. The notes must stop disappearing.
=Make my hiking app offline-first. Save every note in the phone at once, before any network call. Send notes with background sync when signal returns, and show the state: saved here or sent. Add conflict resolution: if phone and tablet changed one note, keep both and let the hiker choose. Test: write 20 notes in airplane mode, close the app, reconnect. All 20 must arrive, none twice.

mobile|My app reminds people to drink water. On the first start it asks for photos, contacts and messages at once, and most people refuse and delete it. The reminders also come at 3 in the night.
+mobile/permission-prompt|Three questions on the first start scare people. Ask one, at the right moment.
+mobile/push-notification|The reminder itself needs quiet hours and a limit per day.
+mobile/staged-rollout|A few people get the change first, so you see if fewer delete it.
-mobile/geofencing|People need water everywhere. The reminder does not depend on entering a place.
-mobile/certificate-pinning|Safer connections to the server do not stop reminders at night.
-mobile/code-signing|This proves who made the app. People delete it for other reasons.
=Fix the first start of my water app. Remove the requests for photos and contacts. Show one permission prompt, only after the person sets the first reminder. Send each push notification only between 8:00 and 21:00 local time, at most 6 a day. Release it as a staged rollout to 10 percent for one week. Continue only if fewer people delete the app in the first 3 days.

backend|Some customers of my shop pay twice. The payment page is slow, so they click Pay again and the money goes from their card two times. This must never happen.
+backend/idempotency|The second click is the same payment, so it must not take money again.
+backend/race-condition|Two clicks can arrive at almost the same moment and both pass the check.
+backend/timeout|A slow payment company needs a time limit and a clear next step.
-backend/api-versioning|No other program needs an old version. One order is simply paid twice.
-backend/cors|The browser reaches the server fine. It even reaches it twice.
-backend/graphql|Another way to ask for data does not stop the second payment.
=Stop double payments in my shop. Use idempotency: the same payment sent twice returns the first result. Only a clearly declined card allows a new try with a new key. Prevent a race condition when two clicks arrive within 10 ms. Set a timeout of 15 seconds to the payment company, then check the payment state before any new try. Write a test with 20 requests at once. Exactly one payment may exist.

backend|After an order our shop makes a PDF invoice and sends it by email. The customer looks at a waiting page for 20 seconds. When the email company is down, the whole order fails.
+backend/background-job|The order is saved at once, and the invoice is made after that.
+backend/exponential-backoff|When the email company is down, try again later with longer and longer breaks.
+backend/dead-letter-queue|Invoices that fail every time wait in one place where a person sees them.
-backend/cors|This is about browsers and other domains. The email is sent by the server.
-backend/jwt|Proving who the customer is does not make the invoice faster.
-backend/query-parameter|A value in the web address does not remove the 20 seconds of waiting.
=Change our order process. Save the order and answer the customer within 1 second. Make the PDF and send the email in a background job. If the email fails, try 5 times with exponential backoff, from 1 minute to 1 hour. After that move it to a dead letter queue and alert us. Test with the email company switched off: 10 orders are saved and 10 emails arrive later.

backend|Three partner companies want to read our 50,000 products from our system. One of them plans to ask for everything each minute, and our server is small. Prepare something for them.
+backend/endpoint|The partners need one clear address where they can read products.
+backend/pagination|50,000 products in one answer is too much for a small server.
+backend/rate-limiting|One partner wants everything each minute, so a limit protects the others.
+backend/cache|Partners ask for the same products again and again, so keep the answer ready.
-backend/saga-pattern|Partners only read products. There are no steps across services to take back.
-backend/file-upload|The partners take data from us. They send no files.
-backend/deadlock|Nobody changes products here, so no two jobs wait for each other.
=Design one endpoint where 3 partners can read our 50,000 products. Use pagination with 200 products per page and a filter for products changed since a date. Give each partner a separate API key. Add rate limiting of 60 requests a minute per key, with a clear error. Keep each page in a cache for 5 minutes. Write one example request and answer. Test: all 3 partners read everything and the server stays under 50 percent load.

data|When Petr opens a customer, the list of orders takes 9 seconds. There are 6 million orders in the database. Two years ago it was quick. Please speed it up.
+data/query-plan|It shows where the 9 seconds go, so nobody has to guess.
+data/full-table-scan|The database probably reads all 6 million orders to find one customer.
+data/database-index|With one on the customer column, the database goes straight to the right orders.
-data/seed-data|Sample rows are for an empty test database. Here are 6 million real ones.
-data/soft-delete|Marking orders as deleted keeps every row, so the search stays slow.
-data/enum|A fixed list of allowed values does not help to find one customer's orders.
=The list of orders for one customer takes 9 seconds in PostgreSQL. The table has 6 million rows. Here are the query and its query plan. Tell me if it does a full table scan. Suggest one database index on customer and date, and say how much it slows down writing. Create it without blocking the shop. Goal: under 100 ms, shown by the plan before and after.

data|Our book club keeps everything in one big sheet. Each row has the reader, her phone and all her borrowed books in one cell. When Eva got a new phone number, I had to change it in 12 rows. Make a proper database from it.
+data/normalization|Eva's phone should be saved in one place, not in 12 rows.
+data/many-to-many-relationship|One reader borrows many books, and one book goes to many readers over time.
+data/foreign-key|A loan must point to a reader and a book that really exist.
-data/sharding|One book club fits in one small database. Nothing needs to be split.
-data/data-lake|A store for huge raw files is far too much for a list of books.
-data/materialized-view|Saved results speed up heavy reports. A club list is quick without them.
=Turn our book club sheet into a small SQLite database. Use normalization, so each phone number is saved once. Readers and books have a many-to-many relationship, so add a table of loans with dates. Each loan has a foreign key to a reader and to a book. Show the 3 tables with 3 sample rows. Check: a new phone for Eva changes exactly one row.

data|In our customer database the whole name is in one field. I want two fields, first name and last name. There are 80,000 people in it and the shop is running. I am afraid that I will lose something.
+data/migration|The change should be a saved script that can be tested and repeated.
+data/backfill|The 80,000 old names must be put into the two new fields.
+data/backup-and-restore|A tested copy removes the fear of losing names.
-data/star-schema|This form is for sales reports. Here one field becomes two.
-data/aggregation|Counts and sums do not split a name.
-data/auto-increment|Numbers that grow by themselves do not help with first and last names.
=Plan how to split the name field for 80,000 customers while the shop is running. First test backup and restore on a copy. Then write a migration that adds two empty fields and keeps the old one. From then on the shop must save every new or changed name in all three fields. Do the backfill in groups of 1,000. Put unclear names, such as three words, into a list for a person. Check that the counts match. Delete the old field only after 30 days.

quality|Fix my calendar app. Sometimes a meeting shows one hour later than it should. We already repaired this in spring and now it is back. I do not know when it happens.
+quality/reproduction-steps|You do not know when it happens, so first find a way to repeat it.
+quality/root-cause|The spring repair hid the problem. Now find why the hour is added.
+quality/regression-test|The mistake came back once. A test must catch it next time.
-quality/load-test|One wrong hour is not caused by many people at once.
-quality/dead-code|Deleting unused code does not explain the extra hour.
-quality/semantic-versioning|A better number for the release does not move the meeting back.
=Meetings in my calendar sometimes show one hour later. First write reproduction steps: try the last weeks of March and October and two time zones. Do not change any code until you can repeat it 3 times. Then explain the root cause in 3 sentences and say why the spring repair was not enough. Fix it and add a regression test that fails before the fix and passes after it.

quality|Our school system is terribly slow every Monday at 8, when 2000 teachers open it. During the week it is fine. Somebody said we should buy a bigger server. Make it faster.
+quality/bottleneck|Find the one slow part first. A bigger server may not help it.
+quality/load-test|You can copy Monday at 8 with 2000 fake teachers on any day.
+quality/p95-latency|An average hides the slow cases. This shows what the unlucky teachers feel.
-quality/snapshot-test|This notices a changed output, not a slow Monday.
-quality/linter|Clean code style does not show why 2000 teachers wait.
-quality/changelog|A list of changes for users does not make the system faster.
=Our school system is slow on Mondays at 8, when 2000 teachers log in within 10 minutes. Write a load test that copies this on a test server. Measure the p95 latency of the 5 most used pages. Find the bottleneck and prove it with numbers. Suggest one change at a time and measure again. Goal: 95 percent of pages under 800 ms, before we pay for a bigger server.

quality|We want to start our new order page on Friday. Last time the new version was broken for three hours. Nobody noticed for a long time, and nobody knew how to get the old one back. I am nervous.
+quality/rollback|A tested way back to the old page saves you from three broken hours.
+quality/feature-flag|You can switch the new page off in seconds without a new release.
+quality/smoke-test|A quick check right after the start shows if ordering works at all.
-quality/code-smell|Ugly code can be cleaned later. It does not bring the old page back.
-quality/big-o-notation|How the work grows with data does not tell you the page is broken.
-quality/mutation-testing|Checking the quality of your tests takes long and gives no way back.
=Prepare a plan for the start of our new order page. Put it behind a feature flag: 5 percent of customers first, everybody after 24 hours. Write a smoke test of 5 steps that orders one item, and run it right after the start. Describe the rollback in at most 3 steps and practise it before. Turn it off if over 2 percent of orders fail.

security|In our company system anybody can open the pay slip of a colleague. You only change the number in the web address. Only Ms Novak from HR and the owner of the pay slip should see it.
+security/authorization|The server must ask if this person may see this pay slip.
+security/insecure-direct-object-reference|This is the exact name of the hole: change a number, see another person's data.
+security/role-based-access-control|The right belongs to a role, so it still works when Ms Novak leaves.
-security/captcha|A colleague is a real person and would pass this test easily.
-security/password-hashing|Passwords are not the problem. Everybody is logged in with their own account.
-security/encryption-in-transit|The pay slip travels safely, but still to the wrong person.
=Our pay slip page has an insecure direct object reference: a changed number shows a colleague's pay slip. Add authorization on the server for every request. Allow only the owner and a pay slip role, using role-based access control. Today only Ms Novak has this role. Everybody else gets an error. Find other pages with the same problem. Write tests with 3 users. Our security person must review it and check the logs for past misuse.

security|Yesterday I put my script on public GitHub. The code that opens our payment service is written right inside it. I deleted the file this morning. Is it enough?
+security/api-key|Say exactly what leaked: the text that lets a program use the payment service.
+security/key-rotation|Someone may have copied it, so the old one must stop working right now.
+security/secret-management|Next time the script reads it from a safe place outside the code.
-security/csrf|Nobody tricked a browser of a logged in user. The code itself was public.
-security/captcha|A test for humans does not take back what everybody could read.
-security/encryption-in-transit|A safe connection does not help when the text is public on GitHub.
=I published an API key for our payment service on public GitHub for about 12 hours. The history still has it. Start with key rotation right now: cancel the old key, make a new one and switch, even if payments stop for a few minutes. Then show me how to check payments since yesterday. Then set up secret management for the script. I will also tell our security person and the payment company.

security|Every night somebody tries thousands of passwords on the login page of our sports club. Two members have already lost their accounts. What can we do?
+security/brute-force-attack|Naming the problem leads to the right defence: fewer tries and slower answers.
+security/two-factor-authentication|A guessed password alone will not open a member's account.
+security/captcha|After a few wrong tries, a test for humans slows the machine down.
-security/sql-injection|Nobody sends commands to the database. They are only guessing passwords.
-security/digital-signature|This proves who made a document. It does not slow down password guessing.
-security/path-traversal|Nobody is trying to read files from the server through a changed path.
=Our club login page faces a brute-force attack: about 5,000 tries each night. Plan the defence. After 5 wrong tries in 15 minutes, slow down that account and that IP address, but do not lock the account. Show a CAPTCHA after 3 wrong tries. Offer two-factor authentication to all and require it for admins. Help the 2 members to get their accounts back: set new passwords and end all open logins. Check if other accounts were opened too. Show how we measure success, and let a security specialist review the plan.

cloud|Our choir sells concert tickets on its own site. When the sale starts, 3000 people come in ten minutes and the site dies. For the rest of the year almost nobody visits it. We have little money.
+cloud/autoscaling|More servers run during the sale and disappear when it is over.
+cloud/load-balancer|The 3000 people must be shared between the servers.
+cloud/cost-alert|The choir has little money, so a message must come before the bill grows.
-cloud/on-premises|Your own machine would be too small for the sale and idle later.
-cloud/domain-name|People find the site already. That is why it is full.
-cloud/vpn|Tickets are for the public, so visitors cannot use a private connection.
=Our choir site must survive 3000 visitors in ten minutes, twice a year. Suggest a simple cloud setup. Use autoscaling from 1 to 6 servers and start 4 of them 30 minutes before the sale. Put a load balancer in front. Set a cost alert at 20 and 40 euros a month. Explain how to test it with 3000 fake visitors a week before. No ticket may be sold twice.

cloud|I have only one site, so I try every change right there. Yesterday I broke it and customers saw an error for an hour. On my laptop everything had worked. I need a better way.
+cloud/staging-environment|A second copy of the site lets you try changes where no customer sees them.
+cloud/docker-image|The same package runs on the laptop and on the server, so fewer surprises.
+cloud/zero-downtime-deployment|The old version works until the new one is ready, so customers see no error.
-cloud/egress-fee|The price of outgoing data has nothing to do with a broken change.
-cloud/edge-computing|Running code nearer to visitors would only spread the same mistake.
-cloud/scale-to-zero|Switching off an unused server saves money, but does not catch mistakes.
=Help me stop testing on the live site. Build one Docker image and use the same one everywhere. Create a staging environment with its own database and invented customers. After 5 checks pass there, release with zero-downtime deployment: the new version gets visitors only when its health page answers. List at most 10 commands. Test: release a broken version on purpose, and customers must see no error.

prompting|I have 300 customer reviews of our coffee machine. Sort them for me. Last time the answers looked different every time.
+prompting/few-shot-examples|Four sorted reviews show the model your groups better than a long explanation.
+prompting/output-format|A fixed table stops the answers from looking different each time.
+prompting/edge-case|Some reviews praise the coffee and hate the noise. That needs a rule.
-prompting/brainstorming|You need 300 reviews in fixed groups, not a pile of new ideas.
-prompting/devil-s-advocate|Nobody has to argue against a review. It only needs the right group.
-prompting/knowledge-cutoff|All the facts are in the reviews you paste, so the training date is unimportant.
=Sort these 300 coffee machine reviews into taste, noise, cleaning and price. Follow the four few-shot examples below. Output format: a table with review number, group and a quote of up to 10 words. Edge case: if a review fits two groups, choose the one it complains about most and mark it "mixed". At the end, count the rows. The total must be 300.

prompting|Write the rules for the chat helper on our gym website. It should be nice to people and must not invent prices.
+prompting/system-prompt|The rules must stand before every chat, so each visitor gets the same helper.
+prompting/grounding|Every price must come from your price list, so the helper has nothing to invent.
+prompting/scope|Prices and classes are in. Injuries are out, because a gym chat cannot judge them.
-prompting/decision-matrix|Nobody is choosing between options here. The helper only needs clear rules.
-prompting/brain-dump|Loose thoughts without order would confuse the helper. It needs short, sorted rules.
-prompting/self-consistency|Asking five times does not make a price true. The price list does.
=Write a system prompt of at most 200 words for the chat helper on our gym website. Scope: opening hours, classes and prices. Questions about injuries go to our staff or a doctor. Grounding: take every price from the attached list and name the line you used. If a price is missing, say so. Then test it with 10 visitor questions, 3 about missing prices.

prompting|Should I take the job in Brno or stay where I am? Tell me what is better. I kind of like Brno already.
+prompting/decision-matrix|Pay, travel and free time get weights, so you compare both jobs fairly.
+prompting/sycophancy|You said you like Brno, so the model may simply agree with you.
+prompting/assumption|You may believe that rent in Brno is low. List such beliefs and check them.
-prompting/structured-output|You will read the answer yourself. No program needs a fixed machine format.
-prompting/delimiter|There is no long pasted text here that must be kept apart from the question.
-prompting/few-shot-examples|This is one personal choice, not a pattern to copy many times.
=Help me choose between a job in Brno (62,000 CZK) and my job now (55,000 CZK, 10 minutes from home). Ask me for up to 5 missing facts first. Then make a decision matrix with 5 criteria and my weights. List every assumption and how I can check it. Avoid sycophancy: I already like Brno, so give me the 3 strongest reasons against it.

agents|Every time I start Claude Code I must tell it again that we use pnpm and that the old payments folder is off limits. Fix that.
+agents/claude-md|Claude reads this file at every start, so you write the pnpm rule only once.
+agents/permission-rule|A deny setting really blocks edits in the payments folder. A polite request does not.
+agents/hook|A small check before each command can stop npm and point to pnpm.
-agents/compaction|The rules get lost between sessions, not because one long chat is full.
-agents/parallel-agents|More workers would only mean more sessions that do not know your rules.
-agents/computer-use|Nobody has to click on a screen. The rules belong in project files.
=Set up this project so that I never repeat two rules. Write "use pnpm, never npm" into CLAUDE.md, in at most 10 lines. Add a permission rule that denies edits in src/payments-old. Add a hook that stops any command starting with npm and tells you to use pnpm. Then prove it in a new session: try one npm install and one edit in that folder. Both must fail.

agents|Let the AI clean up our customer table tonight. There are 12,000 people in it and many are there twice. Don't break anything.
+agents/dry-run|You first see which customers would be joined, while the table stays as it is.
+agents/human-in-the-loop|Two people called Jan Novak may be different. A colleague must approve each pair.
+agents/checkpoint|If wrong customers disappear, you can go back to the table from before.
+agents/stop-condition|The agent must halt when the numbers look strange, not work on all night.
-agents/rebase|This is a table of customers, not a line of Git commits to move.
-agents/lockfile|It records versions of code packages. It knows nothing about doubled customers.
-agents/vibe-coding|Trusting changes that nobody checks is exactly how real customers get lost.
=Find doubled customers in our table of 12,000 rows. Start with a dry run: list each pair with the reason, such as same email or same phone. Keep a human in the loop: Eva approves the list before any change. Before any change, save a checkpoint, a full copy of the table, and test that it can be restored. Ask our data protection officer before the AI reads real customer data. Stop condition: halt if more than 600 rows would go. At the end, show the row count before and after.

agents|Change the login page, the invoice export and the help texts. I want it fast. Last time it all came as one huge change and nobody could read it.
+agents/parallel-agents|The three jobs do not depend on each other, so they can run at once.
+agents/git-worktree|Each worker gets its own folder, so they do not write over each other's files.
+agents/pull-request|Three small proposals let a colleague read the login change without the help texts.
+agents/atomic-commit|One complete step per save makes even the invoice export easy to follow.
-agents/monorepo|Putting several projects in one place does not make a huge change smaller.
-agents/mcp-server|All three jobs are in your own code. No outside system has to be connected.
-agents/auto-memory|Saved notes for later sessions do not split today's work into readable parts.
=Do three independent tasks with parallel agents: the login page, the invoice export and the help texts. Give each agent its own git worktree. Make every step an atomic commit with a clear message. Open one pull request per task, with at most 300 changed lines and a summary of 5 sentences. All tests must pass before you open it. Do not merge. Tomas will review all three.

image|Make a picture of our honey jar for the online shop. It should look expensive. I will put the price on it later.
+image/softbox-lighting|Large soft light avoids hard white spots on the glass of the jar.
+image/negative-space|An empty area beside the jar leaves a clean place for the price.
+image/aspect-ratio|The shop shows square pictures, so a wide one would be cut.
+image/camera-angle|Eye level shows the label straight. From above you would mostly see the lid.
-image/tracking-shot|The shop needs one still picture. No camera moves and nobody walks.
-image/monochrome|The warm gold color sells the honey. In grey it could be anything.
-image/blue-hour|The jar stands in a studio. Cold evening sky light would make honey look dull.
=Create a product photo of our 500 g honey jar on dark wood. Aspect ratio 1:1, at least 2000 pixels wide. Camera angle: eye level, label straight to the viewer. Softbox lighting from the left, so that the honey glows and the glass has no hard white spots. Keep negative space on the right third for a price. Make 3 versions. Check that the label text matches the attached photo.

image|This is an old photo of my grandma. There is a scratch across her coat and the file is tiny. Fix it, I want to hang it on the wall.
+image/inpainting|Only the scratch on the coat is redrawn. Her face stays as it was.
+image/upscaling|The tiny file needs more pixels before you can print it for a wall.
+image/film-grain|The repaired place needs the same fine texture, or it looks like a smooth patch.
-image/outpainting|Nothing is missing outside the edges. The damage is inside the picture.
-image/shutter-speed|The photo was taken long ago. No camera setting can be changed now.
-image/storyboard|You repair one single photo. There is no video to plan in sketches.
=Repair this scanned photo of my grandma. Use inpainting only on the scratch across her coat. Do not change her face, hair or hands. Match the film grain of the original, so that the repaired place does not stand out. Then use upscaling to reach 3600 x 4800 pixels for a 30 x 40 cm print. Show both versions side by side, so I can compare.

image|Make a 20 second video about our bakery for Instagram. First the street, then the bread and the people. It should feel like a warm morning.
+image/storyboard|Sketches of all scenes let you move the bread before you pay for video.
+image/establishing-shot|The wide view of the street shows at once where the bakery is.
+image/golden-hour|Low sun just after sunrise gives the warm morning feeling you want.
+image/aspect-ratio|Phones show Instagram videos upright, so 9:16 fills the screen.
-image/vector-graphic|You want real bread, steam and people, not flat shapes with clean edges.
-image/overcast-light|Grey, even light under clouds takes away the warm morning feeling.
-image/outpainting|No picture exists yet, so there are no edges to extend.
=Plan a 20 second Instagram video about our bakery in aspect ratio 9:16. First draw a storyboard with 6 frames and the seconds for each. Begin with a 3 second establishing shot of the street at golden hour, with the shop sign visible. Then show dough, oven, bread, a baker and a customer. Wait for my approval before you make video. Check that the total is exactly 20 seconds.

aiapps|Build a bot that answers questions of our employees from 400 company PDFs. They will type their questions. People here do not trust such bots.
+aiapps/rag|The bot looks into your PDFs before it answers, so it does not guess.
+aiapps/chunking|A 90 page manual must be cut up, so the bot finds the right paragraph.
+aiapps/citation|A link to the PDF and page lets a doubtful colleague check the answer.
+aiapps/golden-dataset|Fifty questions with checked answers show if the bot deserves trust.
-aiapps/sentiment-analysis|Knowing if a colleague sounds happy does not find the holiday rule.
-aiapps/speech-to-text|Questions are typed and the sources are PDFs. There is no sound to write down.
-aiapps/quantization|A model that needs less memory still does not know what your PDFs say.
=Build a bot with RAG over our 400 PDFs. Chunking: split by heading, at most 500 words per part. Every answer needs a citation with file name and page. If no source fits, the bot says "I did not find it". Each employee gets answers only from PDFs they may open. Test it on a golden dataset of 50 real questions with answers checked by HR. Goal: 45 correct answers and no wrong page. Show me all the mistakes.

aiapps|We get 900 support emails a day. The AI should read them and give each one to the right team. Orders are often mentioned somewhere in the text.
+aiapps/classification|Each email must land in one of your fixed teams, such as returns or payments.
+aiapps/entity-extraction|It pulls the order number out of the text, so the team need not search.
+aiapps/evals|A repeated test on known emails shows if a new prompt makes more mistakes.
-aiapps/streaming|Nobody watches the answer appear. The email only has to reach a team.
-aiapps/knowledge-graph|You need one team name per email, not a net of linked facts.
-aiapps/reranking|There are no search results here that need a better order.
=Read each support email and do two steps. Classification: choose one team from returns, payments, delivery, technical or other. Entity extraction: return the order number, or null if there is none. Never guess a number. If you are unsure about the team, choose other and a person decides. Run evals on 200 emails that our team sorted by hand. Goal: 95 percent in the right team. List every wrong one.

aiapps|The chat in our shop app is too slow. Customers look at a blank screen for 9 seconds and leave. We send the same long rules with every question.
+aiapps/streaming|Customers can read the first words while the rest is still being written.
+aiapps/prompt-caching|The long rules are the same each time, so they need not be processed again.
+aiapps/time-to-first-token|This is the blank screen in one number, so you can measure every improvement.
+aiapps/latency-budget|It gives each step its share of seconds and shows which step takes too much.
-aiapps/batch-processing|Collecting questions for one big run makes a waiting customer wait even longer.
-aiapps/llm-as-judge|A second model that scores each answer does not make the first one faster.
-aiapps/red-teaming|Attacking the chat finds safety holes, not the 9 lost seconds.
=Make our shop chat faster. Today customers wait 9 seconds. Goal: time to first token under 1.5 seconds for 95 of 100 questions. Turn on streaming. Use prompt caching for the 4,000 word rules, which must come first and never change. Write a latency budget with milliseconds for search, model and network. Measure 100 real questions before and after, and show both results in one table.

ml|I want a model that finds fake orders in our shop. I have 50,000 orders and 400 were fake. My first try was right 99% of the time but did not catch a single one.
+ml/class-imbalance|Only 400 of 50,000 orders are fake, so the model learned to always say "real".
+ml/recall|It counts how many of the 400 fake orders you catch. Now it is zero.
+ml/precision|It shows how many stopped orders are really fake, so honest customers are not blocked.
-ml/accuracy|You already have 99 percent and catch nothing. This number hides the problem.
-ml/model-drift|The model failed on its first day. The world had no time to change.
-ml/reinforcement-learning|You have past orders with known answers. Nothing has to learn by trial and rewards.
=Train a model that finds fake orders. Data: 50,000 orders, 400 of them fake. Handle the class imbalance with class weights, and explain your choice. Report recall and precision on 10,000 orders that the model never saw. Goal: recall of at least 80 percent with precision of at least 50 percent. A person checks every flagged order. Show 10 missed fakes and what they have in common.

ml|My model guesses prices of flats. On my old list it is almost perfect, on new flats it is totally off. Make it better.
+ml/overfitting|It learned your old list by heart. That is why new flats surprise it.
+ml/cross-validation|Five tests on different parts of the list show if one good result was luck.
+ml/regularization|It punishes a too complex model, so it follows size and place, not accidents.
+ml/target-leakage|A column such as "agent fee" may give away the price. New flats lack it.
-ml/underfitting|A model that is too simple would also be bad on the old list.
-ml/confusion-matrix|You predict a price in crowns, not a class such as yes or no.
-ml/clustering|You already know the prices you want to predict. No unknown groups are needed.
=My price model has an error of 2 percent on 3,000 old flats and 25 percent on new ones. I suspect overfitting. First check all columns for target leakage, for example the agent fee, and list what you remove. Then add regularization and compare 3 strengths with cross-validation in 5 parts. Finally test once on 300 flats sold this year. Goal: an error under 12 percent.

writing|Write an email about the autumn sale in our shoe shop. We send it to 4,000 people, but almost nobody opens our mails.
+writing/subject-line|People see only this line before they decide to open your mail or not.
+writing/a-b-test|Two versions go to small groups first, so you know which one gets opened.
+writing/target-audience|Parents who need school shoes open a different mail than runners do.
-writing/backlink|A link from another website does not make anybody open your email.
-writing/meta-description|Search engines show this under a web page. Your mail is in an inbox.
-writing/press-release|This is for journalists. Your 4,000 readers are shoppers who want a good price.
=Write a sale email for our shoe shop. Target audience: parents who bought children's shoes from us last year. Offer: 20 percent off winter boots until 31 October. Length: at most 120 words. Write 6 versions of the subject line, each under 45 characters. Add an unsubscribe link. Pick two for an A/B test on 500 people each. We send the version with more opens to the rest.

writing|Make this letter from the town hall easier. Old people must understand it. It is about the new bins for waste.
+writing/plain-language|Readers should know after one reading which bin goes out on which day.
+writing/jargon|Words like "bio fraction" mean nothing at home. They must become "food and garden waste".
+writing/active-voice|"We empty the bin on Tuesday" shows who does what.
+writing/readability-score|A number for the old and new letter shows if it really got easier.
-writing/clickbait|A town hall letter must be trusted. A teasing title looks like a cheap advert.
-writing/hashtag|This is a paper letter for older people, not a post in a feed.
-writing/nominalization|Turning "collect" into "the collection of" makes the letter heavier, not easier.
=Rewrite this town hall letter about the new bins in plain language for readers over 70. Use active voice and sentences of at most 12 words. Replace all jargon and list each change. Keep every date, address and phone number exactly as it is. Give a readability score for the old and new text. Add 3 questions that a reader must be able to answer.

analysis|Here are our ice cream sales for three years. I have every month. Is it getting better? July always looks great and January is terrible.
+analysis/year-over-year|July against last July is a fair comparison. July against January is not.
+analysis/seasonality|Summer sells more every year. This pattern must not be mistaken for real growth.
+analysis/trend|It answers your real question: do sales go up over the three years?
+analysis/line-chart|Three lines, one per year, show at once if each year lies above the last.
-analysis/pie-chart|Slices show shares of one whole. They cannot show if sales grow over 36 months.
-analysis/funnel|Nobody goes through steps here. You only have total sales per month.
-analysis/imputation|You have all 36 months, so there is no empty value to estimate.
=Look at our ice cream sales for 36 months. Compare each month year over year, in crowns and percent. Explain the seasonality in two sentences. Then tell me the trend: are sales growing, falling or flat? Draw one line chart with a line for each year. Do not guess reasons that are not in the data. Check that your 36 months add up to 4,310,000 CZK, my total.

analysis|What do people in our company typically earn? There are 38 of us and the boss's pay makes the number look silly. I need it for one slide.
+analysis/median|The middle salary hardly moves, even if the boss earns ten times more.
+analysis/outlier|The boss's pay is far from all the others, so it pulls the average up.
+analysis/distribution|It shows if most people earn about the same or if there are two groups.
-analysis/time-series|You want one picture of pay today, not values measured month after month.
-analysis/conversion-rate|Nobody clicks or buys here. Salaries are amounts, not actions.
-analysis/regression-to-the-mean|You look at pay once. There is no second result after an extreme one.
=Use the attached list of 38 monthly salaries without names. Calculate the median with and without the boss, who is a clear outlier. Show the distribution in 5 pay groups with the number of people in each. No group may have fewer than 4 people, so nobody can be recognised. Write one sentence of at most 20 words for the slide. Check that the groups add up to 38.

product|We have 45 ideas for our app and only two programmers. Tell us what to build next.
+product/prioritization|Two people cannot build 45 things. You need an order based on value and work.
+product/rice-score|The same four numbers for each idea replace a fight about who is louder.
+product/backlog|The ideas you do not choose now stay in one list and are not lost.
-product/stand-up|A short daily talk shares progress. It does not pick from 45 ideas.
-product/network-effect|It explains how users bring value to users, not which of your ideas goes next.
-product/gantt-chart|You cannot draw bars on a calendar before you know what you will build.
=Help us with prioritization of 45 app ideas for two programmers and the next 6 weeks. Put all ideas into one backlog table. Give each a RICE score, show the four numbers and mark every guess. Suggest the top 5 that fit into 6 weeks and say why number 6 lost. We will check the work estimates ourselves.

product|We want to bring boxes of fresh fruit to offices every week. Write a plan. We have not started and are not sure anybody wants it.
+product/customer-interview|Ten office managers can tell you how they buy snacks now, before you spend money.
+product/hypothesis|"One in five offices will pay" is a claim you can prove wrong.
+product/pilot-project|Five offices for four weeks show real orders at a small risk.
+product/unit-economics|You must know if one box earns money after fruit, packing and driving.
-product/churn|You have no customers yet, so nobody can leave.
-product/story-points|Programmers' units for task size do not tell you if offices want fruit.
-product/sunk-cost-fallacy|You have not started, so no past spending can pull you in the wrong direction.
=Plan a 6 week test of weekly fruit boxes for offices. Hypothesis: at least 5 of 25 offices pay 900 CZK per box. Week 1: write 8 questions for a customer interview with 10 office managers. Weeks 2 to 5: run a pilot project with 5 offices. Show the unit economics of one box: fruit, packing, driving, profit. Name the result at which we stop. Budget: 20,000 CZK.

office|Make me an Excel where I type an order number and see the customer and the price from the other sheet. My colleagues sometimes type nonsense.
+office/lookup-formula|It takes the order number and brings the customer and price from the other sheet.
+office/data-validation|The cell accepts only 6 digit numbers, so words and short numbers are stopped at once.
+office/if-function|It shows "not found" instead of an ugly error when the number does not exist.
-office/mail-merge|You look up one order on a screen. You do not write 100 letters.
-office/goal-seek|The price is already in the other sheet. Nothing must be calculated backwards.
-office/circular-reference|A formula that depends on itself is an error. It finds no customer.
=I have a sheet "Orders" with order number, customer and price in columns A to C, 2,500 rows. On the sheet "Search" I type a number in B2. Write a lookup formula that shows the customer in B3 and the price in B4. Use an IF function to show "not found". Add data validation to B2: only 6 digit numbers. Give me 3 tests: real number, missing number, "abc".

office|Our Monday meetings take two hours and on Tuesday nobody remembers who promised what. Help me.
+office/meeting-agenda|Topics with minutes, sent before Monday, stop the talk from going on for two hours.
+office/action-item|Each promise gets one name and one date, so nobody can forget it.
+office/meeting-minutes|Half a page on Tuesday tells everybody what was decided.
-office/slide-master|Nice fonts on all slides do not make the talk shorter or save promises.
-office/out-of-office-reply|Your people are in the room. They only forget what they said.
-office/helper-column|The problem is a long talk, not a hard formula in a spreadsheet.
=Help me shorten our Monday meeting from 120 to 45 minutes. We are 7 people. Write a meeting agenda with at most 4 topics, minutes for each and a goal for each. Make a half page template for the meeting minutes: decisions first, then open points. Every action item needs one name and one date. Next Monday, check the old list first. Goal: 8 of 10 done on time.

sales|Write a message to the head of a factory near Plzen. We have never met. We sell work gloves that protect hands from sharp metal. I want him to answer.
+sales/cold-email|He does not know you, so be short and say why you write to him.
+writing/value-proposition|One sentence says what his workers get and why your gloves beat the old ones.
+sales/follow-up|Busy people miss the first message. A polite second one often gets the answer.
-sales/canned-response|He has not asked you anything, so there is no common question to answer.
-sales/upsell|He has bought nothing yet. You cannot offer him a higher version.
-sales/service-recovery|Nothing went wrong between you. There is no failure to make good.
=Write a cold email to Mr. Dvorak, head of a metal factory with 120 workers. Maximum: 90 words, no attachment. Put our value proposition in the second sentence: gloves with cut level D that last 3 months. Use only facts from the attached data sheet. End with one question: may we send 5 free pairs? Also write one follow-up of 40 words for day 5. Before I send anything, our lawyer checks if we need his consent first.

sales|A customer is furious. Her cake stand came broken two days before her wedding. What do I write back?
+sales/de-escalation|She is angry and in a hurry. The first lines must calm her down.
+sales/active-listening|Repeat the wedding date and the broken stand, so she sees that you understood.
+sales/service-recovery|A new stand by courier tomorrow repairs the damage and maybe the relationship.
-sales/cross-sell|Offering candles to a furious bride would make everything worse.
-sales/ticket-deflection|Sending her to a help page now would feel like closing the door.
-sales/price-anchoring|She does not compare prices. She needs a whole cake stand before the wedding.
=Write a reply to Jana, whose cake stand came broken two days before her wedding on Saturday. Start with de-escalation: one honest apology, no excuses. Show active listening by naming the broken stand and the date. Service recovery: a new stand by courier tomorrow before 12:00, free, and she keeps the old one. Maximum: 100 words. Before sending, I check with the warehouse that we have one.

finance|I run a small cafe. It is full every day, but on the 25th there is never any money left. Find out why.
+finance/cash-flow|It shows on which days money comes in and when rent and wages leave.
+finance/fixed-costs|Rent, wages and the loan cost the same even on a quiet day.
+finance/profit-margin|A full cafe can still earn almost nothing on each coffee and cake.
-finance/hedging-finance|Deals against price moves are for large buyers. They do not explain your empty account.
-finance/internal-rate-of-return|You are not comparing investments. You want to know where this month's money went.
-finance/diversification|Spreading spare money lowers risk, but you have no spare money to spread.
=Find out why my cafe has no money left on the 25th. I attach 3 months of bank and till data, and what the ingredients of each item cost. Make a cash flow table by week. List all fixed costs with the day they are paid. Calculate the profit margin of our 10 best selling items. Name the 3 biggest causes in crowns. The table must match my bank balance. I will discuss changes with my accountant.

finance|Our bank account and our books do not match for November. The difference is 1,840 crowns. Find it.
+finance/reconciliation|Bank and books are compared line by line until the 1,840 crowns have a reason.
+finance/general-ledger|This is the side of your books that must be compared with the bank.
+finance/month-end-close|November should be locked only after the difference is explained.
-finance/net-present-value|You look for a wrong or missing line, not for today's value of future money.
-finance/burn-rate|How fast you spend does not explain why two records of November differ.
-finance/break-even-point|The question is not when you start to earn. Two lists simply do not agree.
=Do a bank reconciliation for November. I attach the bank statement and the general ledger export for account 221. Match lines by amount and date, with up to 3 days of difference. Look for double entries, swapped digits and missing bank fees. The open items must explain exactly 1,840 CZK. Do not change any entry. Our accountant decides on corrections before the month-end close on 5 December.

people|We need a new person for our warehouse. Write an ad. Last time 80 people wrote to us, most did not fit, and in the end we chose by feeling.
+people/job-description|Night shifts and lifting 20 kg must be in the text, so people can decide.
+people/salary-band|When the pay is in the ad, people who want much more will not write.
+people/structured-interview|The same questions and points for everybody replace the choice by feeling.
+people/shortlist|Nobody can meet 80 people. Three must have rules bring you down to six.
-people/exit-interview|This talk is for a person who leaves. You are looking for a new one.
-people/severance-pay|Nobody is losing work here. You want to hire, not to let somebody go.
-people/non-compete-clause|A warehouse worker knows no secrets that a rival could use against you.
=Write a job description for a warehouse worker in Brno, at most 200 words. Include shifts, lifting up to 20 kg and the salary band of 32,000 to 38,000 CZK. Then give me 3 must have rules for a shortlist of 6 people. Add a structured interview with 6 questions, 1 to 5 points each. Nothing may touch age, sex, family or health. Our HR lawyer checks the text.

people|My colleague Petr hands in his reports late every week. I am his boss and must talk to him on Thursday. I am scared he will be angry.
+people/constructive-feedback|Speak about four late reports and their effect, not about Petr being lazy.
+people/one-on-one|A private talk lets Petr explain without losing face in front of the team.
+office/action-item|The talk must end with one clear step and a date, not only good wishes.
-people/termination-clause|You want reports on time. Rules for ending his contract would only frighten him.
-people/reference-check|Petr already works for you. Asking his former bosses will not bring the reports.
-people/360-degree-feedback|You already know the one problem. Asking ten people about it would shame him.
=Prepare me for a one-on-one with Petr on Thursday, 20 minutes. His last 4 reports came 1 to 3 days late, so invoices waited. Write constructive feedback in 3 sentences: what happened, what it caused, what I need. Add 3 open questions about his reasons. Give me a calm answer if he gets angry. End with one action item with a date. We check after 4 weeks.

teaching|Prepare a maths class about fractions for my ten year olds, 45 minutes. Half of them are bored and the other half are lost.
+teaching/learning-objective|One clear goal, such as comparing two fractions, keeps the 45 minutes together.
+teaching/differentiation|Bored and lost children need tasks of different difficulty on the same topic.
+teaching/worked-example|Lost children can follow one solved task step by step before they try alone.
+teaching/misconception|Many children think one eighth is bigger than one quarter, because 8 beats 4.
-teaching/icebreaker|These children already know each other. Getting to know names does not explain fractions.
-teaching/summative-assessment|A final test for marks comes at the end. Lost children need help today.
-teaching/learning-management-system|New software for courses does not make fractions clearer in one 45 minute class.
=Plan 45 minutes on fractions for 24 children aged 10. Learning objective: they can compare two fractions and explain why. Start with the misconception that one eighth is more than one quarter. Show one worked example in 4 steps. For differentiation, give 5 tasks on each of 3 levels. End with 2 questions. If 18 children get both right, we move on.

teaching|I want to learn 500 Spanish words before my trip in March. I study alone and forget everything after a week. Make me something.
+teaching/spaced-repetition|Each word comes back after 1, 3, 7 and 21 days, before you lose it.
+teaching/flashcard|One word on each side is easy to carry and to check on the bus.
+teaching/retrieval-practice|Saying the word from memory teaches more than reading the list again.
-teaching/classroom-management|You study alone at home. There is no class to keep calm.
-teaching/peer-assessment|No other learners are here who could judge your work.
-teaching/wait-time|This is a teacher's pause after a question. You have no teacher here.
=Make me a plan for 500 Spanish travel words in 10 weeks, 15 minutes a day. Give me 50 new words a week, each as a flashcard with Spanish on the front and my language on the back. Use spaced repetition: repeat after 1, 3, 7 and 21 days. Every day starts with retrieval practice: I say the word before I turn the card. Test me every Sunday on 40 old words. Goal: 32 right.

research|Does magnesium help people sleep? Find studies and tell me. The internet says everything and its opposite.
+research/systematic-review|It sums up all studies found by fixed rules, not three that somebody liked.
+research/randomized-controlled-trial|Chance decides who gets magnesium, so better sleep is not only a healthier life.
+research/effect-size|Falling asleep 3 minutes faster is a result, but maybe not worth your money.
+research/publication-bias|Studies where magnesium did nothing may stay unpublished, so the picture looks too good.
-research/likert-scale|You are not writing a survey. You want to read finished studies.
-people/informed-consent|You test nobody yourself, so there is nobody to ask for agreement.
-research/bibliography|A bare list of titles does not tell you if magnesium works.
=Does magnesium help healthy adults sleep better? Find a systematic review from the last 10 years, then each randomized controlled trial with over 50 people. Make a table: people, dose, weeks, effect size in minutes of sleep. Say if publication bias was checked. Give a working link for every study. End with 3 sentences on how sure we are. I will ask my doctor before taking anything.

research|Help me with my thesis. It is about phones and school children. I have read 30 papers and I do not know what to do with them.
+research/research-question|"Phones and children" is too wide. One exact question tells you which papers matter.
+research/literature-review|Your 30 papers become one ordered chapter, grouped by what they found.
+research/research-gap|It shows what the 30 papers leave open, and that is your place.
-research/placebo|You study phones in schools. Nobody gets a pill that only looks real.
-research/p-hacking|Trying many analyses until one works is cheating, not a way to find a topic.
-research/doi|This number finds a paper. It does not tell you what to do with 30.
=Help me order 30 papers on phones and school children, notes attached. First make a table: author, year, age of children, method, result. Then name 3 candidates for a research gap and the papers behind each. For each, suggest one research question that I can answer in 6 months with 2 schools and the consent of parents. Outline a literature review in 4 parts. Use only my notes and mark what I should check.

making|My 3D printed phone stand breaks when I press on it. There is also an ugly mess under the arm that sticks out. Help.
+making/print-orientation|The stand breaks between layers. Laid on its side, the layers run along the arm.
+making/infill|A stand that is almost empty inside breaks sooner under your hand.
+making/support-structure|The arm was printed in the air. Extra material below it stops the mess.
-making/soldering|Melted metal joins wires and pins. It cannot make a plastic stand stronger.
-making/gear-ratio|Nothing turns in a phone stand, so there are no toothed wheels to compare.
-making/pulse-width-modulation|The stand has no motor and no lamp. There is nothing to switch.
=My PLA phone stand breaks at the arm, which sticks out 60 mm. Suggest a better print orientation and explain which way the layers will run. Compare 15, 30 and 50 percent infill in a table with print time and grams. Tell me where I need a support structure. Limit: 4 hours and 80 g. Test: the arm must hold 1 kg for 10 minutes.

making|I want a thing that waters my plants when the soil is dry. I have an Arduino and a small 5 V pump. It must not burn.
+making/sensor|The Arduino must measure how wet the soil is before it can decide anything.
+making/motor-driver|An Arduino pin is too weak for a pump. This part switches the stronger current.
+making/flyback-diode|When the pump stops, its coil sends back a voltage spike that can kill parts.
+making/schematic|A drawing of every wire lets you check it before you switch the power on.
-making/infill|This belongs to 3D printing. Nothing in your wires or pump is printed.
-making/gear-ratio|You have a ready pump. There are no toothed wheels to choose.
-making/bed-adhesion|Nothing is printed here, so no first layer has to stick.
=Design a plant waterer with an Arduino Uno, a 5 V pump and its own 5 V USB supply. Use a soil moisture sensor, a motor driver and a flyback diode across the pump. Draw the schematic first, with a shared ground and a fuse. The pump runs at most 5 seconds, then waits 10 minutes. Keep electronics above the water. Give me 5 checks before power on. Someone skilled will look at the wiring.

interior|My living room is dark in the evening. I cannot read on the sofa, and the big lamp in the middle hurts my eyes.
+interior/task-lighting|A lamp beside the sofa puts strong light on the book, not everywhere.
+interior/ambient-lighting|Two or three soft lamps fill the dark corners without one bright point.
+interior/dimmer|You can turn the big lamp down for a film and up for cleaning.
+interior/color-temperature|Warm light of about 2700 K feels calm in the evening. Cold white does not.
-interior/thermal-bridge|This is a cold spot in a wall. It does not make rooms dark.
-interior/work-triangle|This rule is for sink, cooker and fridge. You read on a sofa.
-interior/load-bearing-wall|You need better lamps. Nobody wants to take a wall down.
=Plan the light for my living room, 5 x 4 m, with one ceiling lamp and 3 sockets. Ambient lighting: 2 or 3 soft lamps, marked on a sketch. Task lighting: one sofa lamp, about 500 lux on the book. Color temperature: 2700 K everywhere. Tell me if a dimmer works with my LED bulbs. An electrician does any wiring. Budget: 6,000 CZK. Test: I read 30 minutes without glare.

interior|We are redoing our kitchen, it has only 9 square metres. We always bump into each other. My husband wants to open it into the living room with a big hammer.
+interior/floor-plan|A drawing to scale shows where two people meet and what really fits.
+interior/work-triangle|Sink, cooker and fridge close together save steps in a small room.
+interior/load-bearing-wall|Before the hammer, an expert must say if the house stands on this part.
+interior/clearance-room|You bump into each other because too little free space is left between the cupboards.
-interior/kitchen-island|In 9 square metres, a block in the middle takes the last walking space.
-interior/veneer|A thin sheet of real wood changes the look of doors, not the crowded space.
-interior/accent-wall|One wall in a strong color does not stop two people from colliding.
=Suggest 2 layouts for our kitchen, 3 x 3 m, photos attached. Draw each floor plan to scale. Keep the work triangle under 6 m. Leave a clearance of at least 120 cm where two people work. We may open the living room side, but it could be a load-bearing wall, so a structural engineer decides first. An expert also checks it for pipes and cables. List all widths, so I can check them with tape on the floor.

cooking|My beef stew is always tough and the sauce is like water. I have 1 kg of beef shoulder and a free Sunday afternoon.
+cooking/searing|Brown the beef in a very hot pan first, so the stew tastes deeper.
+cooking/braising|Two to three slow hours in a covered pot make tough shoulder soft.
+cooking/deglazing|The brown bits in the pan go into the sauce, not into the sink.
+cooking/reduction|Boil the sauce without a lid at the end, and it stops being like water.
-cooking/al-dente|Firm to the bite is right for pasta. Your beef is already too firm.
-cooking/proofing|There is no yeast dough in a stew that needs time to rise.
-cooking/tempering|This makes chocolate hard and shiny. There is no chocolate in your pot.
=Write a stew recipe for 1 kg of beef shoulder, 4 people, ready in 4 hours. Explain searing in 3 small portions. Use 200 ml of stock for deglazing. Give the oven temperature and time for braising with a lid. Finish with a reduction of the sauce for about 10 minutes. Tell me how to check: a fork goes in easily and the sauce covers a spoon.

cooking|I want to make food on Sunday for me and my wife for the next days. She must not eat nuts. My green beans always end up grey and soft.
+cooking/batch-cooking|One big pot on Sunday gives you several dinners with little work later.
+cooking/yield|You need to know if a recipe makes 4 or 8 portions for two people.
+cooking/blanching|Two or three minutes in boiling water, then ice water, keeps the beans green.
+cooking/ingredient-substitution|Pesto with nuts needs a safe swap that still tastes good.
-cooking/kneading|You plan dinners with beans. There is no dough to press and fold.
-cooking/tempering|Shiny chocolate is not on your list of dinners for the week.
-cooking/baker-s-percentage|It is a way to write bread recipes. You are not baking bread.
=Plan batch cooking for one Sunday, at most 3 hours: 3 dinners for 2 people. State the yield of each recipe in portions. My wife has a nut allergy: give an ingredient substitution for all nuts and remind me to read every label. Explain blanching for 400 g of green beans in minutes, and how to cook them through before we eat them. Add fridge and freezer times from an official food safety source, with a link.

fitness|I want to run 10 km in April. Now I can run 3 km and then I am dead. Make me a plan.
+fitness/interval-training|Run 2 minutes, walk 1 minute. The breaks let you cover more than 3 km.
+fitness/rpe|You finish 3 km dead, so you run too hard. Aim for 4 of 10.
+fitness/warm-up|Five easy minutes first make the start of each run less of a shock.
-fitness/one-rep-max|The heaviest weight you can lift once says nothing about running 10 km.
-fitness/hypertrophy|Bigger muscles are not your goal. You need to keep going for longer.
-fitness/superset|Two gym exercises without a break do not teach you to run for an hour.
=Make a 14 week plan from 3 km to 10 km, 3 runs a week. Start with a 5 minute warm-up. Weeks 1 to 5: interval training, run 2 minutes, walk 1 minute. Easy runs at RPE 3 to 4 out of 10. Add at most 1 km a week. Test me in weeks 5 and 10. With chest pain, I stop and call 112. With an injury, I stop and see a doctor.

fitness|Give me a gym program. I am 45 and go three times a week for an hour. I have lifted the same weights for a year and nothing changes.
+fitness/progressive-overload|The same weights for a year give your body no reason to change.
+fitness/compound-exercise|Squats and rows train many muscles at once, which fits into one hour.
+fitness/sets-and-reps|Three times ten is a plan. "Some squats" is not.
+fitness/reps-in-reserve|Stopping two before your limit is hard enough and keeps your technique clean.
-fitness/negative-split|This is about running the second half of a race faster. You lift weights.
-fitness/cadence|Steps per minute matter for runners. They do not make you lift more.
-fitness/taper|You have no race to rest for, and doing less will not help.
=Write a 12 week gym program for a healthy 45 year old, 3 days a week, 60 minutes. Of 4 moves a day, at least 3 are a compound exercise. Write sets and reps for each. Stop with 2 reps in reserve. Progressive overload: add 2.5 kg when I reach the top number twice. A trainer checks my technique in week 1. I see a doctor if something hurts.

feel|A girl with an umbrella is the hero of my 2D game. When she touches three bees, she loses all five hearts in half a second. Many people do not even notice that something stung her.
+feel/invincibility-frames|After one sting she is safe for a moment, so three bees cannot kill her.
+feel/hit-reaction|She jerks back and closes her eyes, so everybody sees that something stung her.
+feel/screen-shake|A tiny movement of the picture tells the player that a heart is gone.
-feel/crosshair|The girl does not aim at anything. She only touches the bees.
-feel/terminal-velocity|She does not fall. A speed limit for falling does not stop the stings.
-feel/muzzle-flash|There is no gun in this game, only an umbrella and bees.
=Fix the damage from bees in my 2D game. The girl has 5 hearts and one sting takes 1. After a sting give her invincibility frames for 1 second and let her blink during that time. Add a hit reaction of 200 ms: she leans back and closes her eyes. Add a screen shake of 4 pixels for 150 ms, with a switch to turn it off. Test: she stands in three bees for half a second and loses exactly 1 heart.

feel|The pistol of my space pirate is like a toy from a cereal box. You do not know where the shot will go. It also shoots as fast as you can click, so everybody just clicks like mad.
+feel/crosshair|A small mark on the screen shows where the shot will go.
+feel/recoil|The pistol kicks back after each shot, so it stops feeling like a toy.
+feel/muzzle-flash|A short light at the end of the pistol makes each shot visible and strong.
+feel/cooldown|A short wait between two shots ends the mad clicking.
-feel/ledge-magnetism|This pulls a jumping player to a platform. The pirate's problem is his pistol.
-feel/quick-time-event|The pirate shoots whenever he wants. No button appears that he must press.
-feel/air-control|Steering during a jump does not change how the pistol feels.
=Make the pistol in my space pirate game feel real. Show a crosshair where the shot will land. Add recoil: the pistol jumps up by 3 degrees and returns in 150 ms. Add a muzzle flash of 50 ms, soft enough not to hurt the eyes. Set a cooldown of 0.3 seconds between shots, also when the player clicks faster. Put all numbers in one settings file. Test: 20 fast clicks in 3 seconds give at most 11 shots.

design|In my farm game everybody is a millionaire by day 10. After that there is nothing left to buy, and people stop playing. I want them to stay until day 40.
+design/sink-and-faucet|Too much money comes in and too little goes out. Compare both sides.
+design/progression|New animals, fields and tools must open slowly, so day 20 still brings something new.
+design/diminishing-returns|The tenth cow should bring less than the first, so money does not explode.
-design/fog-of-war|Hiding a part of the map does not make anybody less rich.
-design/matchmaking|Players work on their own farm. Nobody needs an opponent of equal skill.
-design/telegraphing|A warning before an attack is for fights. Here the problem is money.
=Repair the economy of my farm game. Players have a million coins on day 10 and nothing to buy. First make a sink and faucet table: every way to earn coins and every way to spend them, per day. Use diminishing returns: each further cow brings 10 percent less than the one before. Plan the progression to day 40, with one new thing to buy every 4 days. Then calculate the coins of an average player on days 10, 20, 30 and 40. The player must always be able to afford something, but never everything.

design|In my castle game you can drop the only key into the lake. Then you walk around for an hour and can never get out. People also complain that they run through the same empty corridors six times.
+design/soft-lock|The key is lost, the game goes on, and the player can never win.
+design/backtracking|Six walks through the same empty corridors are too many, so the way needs shortcuts.
+design/greyboxing|Test the new corridors with plain boxes before anybody draws a stone wall.
-design/critical-hit|A lucky strong blow belongs to fights. Here people are stuck without a key.
-design/loot-table|The key must always be there. Its place cannot depend on chance.
-design/power-creep|No new item makes old ones useless. The only key is in the lake.
=Improve the castle level of my game. First find every soft lock: list each item that the player can lose and what happens then. The key must return to its first place 10 seconds after it falls into the lake. Reduce backtracking: add shortcuts, so nobody passes the same corridor more than twice. Build the new plan by greyboxing, only with simple boxes, and let 5 people walk through it before we add art. Goal: all 5 get out within 20 minutes, even after they drop the key.

visuals|The 3D kitchen in my cooking game looks like plastic. The steel pot, the wooden table and the tiles all shine in the same way. The plates seem to float above the table.
+visuals/pbr-material|Steel, wood and tiles each get real surface values, so they stop looking like plastic.
+visuals/roughness|The pot reflects clearly and the wood only softly. This one value makes the difference.
+visuals/ambient-occlusion|A soft dark area under each plate puts it firmly on the table.
-visuals/sprite-sheet|This stores flat pictures of a movement. The kitchen is made of 3D models.
-visuals/parallax|Layers at different speeds give depth to flat scenes. This kitchen is already 3D.
-visuals/nine-slice-scaling|This stretches flat frames and buttons. It does nothing for a steel pot.
=Make my 3D kitchen look real. Give the steel pot, the wooden table and the wall tiles each its own PBR material. Suggest the roughness for each one on a scale from 0 to 1, for example 0.2 for the pot and 0.7 for the wood. Turn on ambient occlusion, so the plates have a soft shadow where they touch the table. Keep at least 60 fps on my laptop. Show a picture before and after from the same place. Test: 5 people name all three materials without help.

visuals|I am drawing a flat 2D game about an old steam train at night. The hills behind it move exactly as fast as the trees in front, so it looks like wallpaper. The lamps do not seem to be on, and nothing comes out of the chimney.
+visuals/parallax|Far hills must move slower than near trees. Then the wallpaper gets depth.
+visuals/bloom|A soft glow around the lamps shows that they are on.
+visuals/particle-system|Many small moving clouds give the chimney its steam.
-visuals/shadow-acne|These are ugly stripes in computed 3D shadows. A flat 2D game has none.
-visuals/z-fighting|This flicker comes from two 3D surfaces in one place. The train is flat.
-visuals/subsurface-scattering|Light inside skin or wax is for realistic 3D models, not for flat hills.
=Improve the night scene in my 2D train game. Use parallax with 4 layers: trees at 100 percent of the speed, fences at 70, hills at 30 and the moon at 0. Add bloom only to the 6 lamps, so the rest of the night stays dark. Make steam with a particle system: 20 new clouds per second, each lives 2 seconds, grows and fades. Allow at most 60 clouds at once. Goal: 60 fps on a five year old phone. Show me how to turn each effect off and compare.

ui|Our site offers 900 flats for rent. People want two rooms, a balcony and at most 18,000 crowns a month, but they must look through everything. After each flat they land at the start again.
+ui/faceted-filters|People combine rooms, balcony and city part, and see how many flats remain.
+ui/range-slider|The rent goes from one number to another, so two handles fit well.
+ui/list-detail-view|The flat opens next to the list, so nobody lands at the start again.
-ui/confirmation-dialog|Looking at a flat is not dangerous. An extra question only slows people down.
-ui/drag-and-drop|Nobody needs to move the flats around. People need to find one.
-ui/command-palette|Visitors come once to find a flat. They will not learn keyboard commands.
=Redesign the search on our site with 900 flats. Add faceted filters for rooms, balcony and city part, and show the number of flats next to each choice. Use a range slider for the rent, from 5,000 to 60,000 crowns, with two fields for typing the exact numbers. On a computer use a list-detail view: the list stays on the left and the flat opens on the right. On a phone, Back returns to the same place in the list. Test: 5 people find a flat with two rooms, a balcony and rent up to 18,000 crowns in one minute.

ui|My app for the heating at home shows 40 settings on one screen. My father needs only three of them. He turns on the holiday program and then calls me, because nothing tells him that it worked.
+ui/progressive-disclosure|Father sees his three settings first. The other 37 wait behind one button.
+ui/toggle-switch|The holiday program is on or off, and one look must show which.
+ui/toast|A short message says that the change worked, so father does not have to call.
-ui/carousel|Swiping through 40 settings one by one would hide the three that he needs.
-ui/infinite-scroll|There are exactly 40 settings. An endless list makes them harder to find.
-ui/hero-section|A big opening picture is for a website that sells something, not for heating.
=Simplify the main screen of my heating app for my father, aged 74. Use progressive disclosure: show only temperature, night mode and holiday program, and put the other 37 settings behind a button called More settings. Make the holiday program a toggle switch with the word On or Off next to it. After the heating really accepts a change, show a toast for 5 seconds: Holiday program is on. If it fails, show an error that stays. Test: father does 3 tasks in 2 minutes without calling me.

ui|Our gardeners open the task app outside, with gloves on and the sun on the phone. They often hit the wrong button. The thing they do all day, adding a finished job, is a tiny plus in the top corner, next to seven other icons.
+ui/touch-target|A finger in a glove needs a much bigger area than a tiny icon.
+ui/floating-action-button|Adding a finished job is the main action, so it stays near the thumb.
+ui/overflow-menu|The seven less important icons go behind one button and leave more room.
-ui/hover-state|A phone has no mouse pointer that could rest over a button.
-ui/tooltip|A small hint needs a resting mouse. Gardeners tap with gloves.
-ui/drag-and-drop|Pulling small things across the screen in gloves is even harder than tapping.
=Redesign the main screen of our task app for gardeners who wear gloves. Make every touch target at least 64 x 64 dp, about 1 cm, with 16 dp between two of them. Put a floating action button with the text Add job at the bottom right. Move the other 7 icons into one overflow menu, each with a word next to it. Use dark text on a light background, so it can be read in the sun. Test outside with 4 gardeners in gloves: each adds 10 jobs with at most 1 wrong tap.

look|I made the paper menu for my bistro in Word. It has five kinds of letters, and every photo and price starts somewhere else. It looks like an ad from 1995.
+look/font-pairing|Two kinds of letters that fit together replace the five that fight.
+look/grid|Invisible columns give every photo and price a fixed place.
+look/alignment|All prices end on one line, so the guest can compare them.
-look/dark-mode|This is a paper menu. Nobody can switch it to a night version.
-look/micro-interaction|Paper does not react when a guest touches a dish.
-look/reduced-motion|Nothing on a printed page moves, so there is no movement to reduce.
=Redesign the printed menu of my bistro, two A4 pages with 24 dishes. Suggest one font pairing: one typeface for headings and one for dishes, both free and with Czech letters. Put everything on a grid with 3 columns and margins of 15 mm. Use the same alignment everywhere: dish names on the left, prices on the right. Keep every dish, price and allergen number exactly as it is, and I will check them before printing. Test: 5 guests find the price of the soup within 5 seconds.

look|My blog about bees is tiring to read. On a big monitor the text goes from one side to the other, and the rows almost touch. Links, warnings and buttons are all the same bright orange.
+look/line-length|Text across the whole monitor is too wide. The eye loses the next row.
+look/line-height|The rows almost touch, so they need more space between them.
+look/accent-colour|Orange stays only for the most important thing, so it is noticed again.
+look/semantic-colors|Warnings need their own fixed color, so nobody takes them for a link.
-look/bento-grid|Boxes of different sizes break up a long article about bees.
-look/glassmorphism|Blurry glass behind long text makes reading even more tiring.
-look/display-font|Letters made for big titles are hard to read in long articles.
=Make my blog about bees easy to read. Limit the line length to 65 characters, also on a wide monitor. Set the line height to 1.6 for 18 px text. Keep orange as the accent color, only for the main button on each page. Make links dark blue and underlined. Define semantic colors for warning, error and success, each with an icon, so the color is not the only sign. All text needs contrast of at least 4.5 to 1. Test: 5 readers finish a 1,000 word article and point to the warning at once.

frontend|I wrote a shopping list page in React. When I close the browser, the list is gone. When I remove the second item, the note from it jumps to the next one. The number of items at the top is often wrong.
+frontend/local-storage|The list is saved in the browser, so it is still there tomorrow.
+frontend/key-prop|Each item needs its own fixed label, so its note cannot jump to another item.
+frontend/derived-state|Count the items from the list each time. Then the number cannot be wrong.
-frontend/favicon|The small picture in the browser tab does not save or count anything.
-frontend/server-side-rendering|The list lives only in this browser. The server knows nothing about it.
-frontend/container-query|Rules for the size of a box do not bring back a lost list.
=Fix three bugs in my React shopping list. Save the list to local storage after each change and load it at the start. Give every item a fixed id and use it as the key prop, not the row number. Make the number at the top derived state: count it from the list and do not store it. Test: add 5 items with notes, remove the second, close the browser and open it again. I must see 4 items, the right notes and the number 4.

frontend|On our hotel page the calendar opens behind the big photo. On a phone the price table sticks out and the whole page slides sideways. I also changed the button to green, but it stays blue.
+frontend/z-index|The calendar lies under the photo, so the order of the layers is wrong.
+frontend/overflow|The price table is wider than the phone, and somebody must decide what happens then.
+frontend/specificity|Another rule is stronger than yours, so the button stays blue.
-frontend/local-storage|Saving data in the browser does not move the calendar above the photo.
-frontend/memoization|Nothing is calculated twice here. The page only looks wrong.
-frontend/tree-shaking|Removing unused code makes files smaller, but the table still sticks out.
=Repair the styles of our hotel page. The calendar must open above the photo: check the z-index and explain which parent creates its own layer. On phones 360 px wide, set the overflow so that only the price table scrolls sideways, not the whole page. My green button stays blue: find the rule with higher specificity and fix it without !important. Change at most 20 lines and explain each change in one sentence. Check at 360, 768 and 1440 px in Chrome, Firefox and Safari.

frontend|The page of our museum stays white for six seconds on a phone. It downloads the map, the quiz and the ticket shop first, even when I only want to see when you open.
+frontend/code-splitting|The quiz and the shop come only when somebody opens them.
+frontend/render-blocking-resource|Some file must arrive before anything is drawn. Find it and move it.
+frontend/largest-contentful-paint|It measures when the main content appears, so you can prove that it got better.
-frontend/controlled-input|The visitor reads the opening hours and types nothing.
-frontend/event-bubbling|How a click travels through the page does not make the first view faster.
-frontend/optimistic-update|Nothing is being saved. The visitor waits for the first view.
=Make our museum page show the opening hours fast on a phone. Now it is white for 6 seconds. Find every render-blocking resource and tell me which ones can wait. Use code splitting: the map, the quiz and the ticket shop load only when the visitor opens them. Measure the largest contentful paint before and after, on a cheap phone with slow 4G, 5 times each. Goal: under 2.5 seconds. The ticket shop must still work, so buy one test ticket at the end.

backend|People who order our pizza can see on a map where the courier is. Every phone asks our server for the place each second. With 800 hungry people the server can hardly breathe. Later people should also write to the courier.
+backend/websocket|One open line sends the courier's place and later carries messages in both directions.
+backend/polling|Asking every second is the problem now. Slow asking stays only as a reserve.
+security/authorization|Each person may see only the courier who brings their own pizza.
-backend/cron-job|A task at a fixed hour is for nightly work, not for a moving courier.
-backend/presigned-url|This opens a private file for a short time. A moving courier is no file.
-backend/orm|How code reads tables does not reduce 800 questions per second.
=Change how our pizza map gets the place of the courier. Now 800 phones use polling every second. Replace it with one WebSocket per phone and send a new place every 5 seconds, only when the courier has moved. If the connection breaks, ask every 15 seconds until it is back. Check authorization on the server: a customer sees only the courier with their order, and only until delivery. Tell the couriers what is shared, and share it only during a delivery. Delete the places after 24 hours. Test with 1,600 fake phones.

backend|Our shop asks a delivery company for the shipping price. When their system is down, our customers wait 40 seconds at the till. After a while even pages without any shipping stop working. I do not want to depend on them so much.
+backend/timeout|Forty seconds is far too long. After two seconds the shop must stop waiting.
+backend/circuit-breaker|After several failures the shop stops asking for a while, so other pages keep working.
+backend/error-handling|Somebody must decide what the customer sees when no price comes.
-backend/graphql|Choosing fields in a question does not help when nobody answers.
-backend/jwt|This proves who a user is. The delivery company is down, not refusing us.
-backend/dto|A tidy object for the price is useless when no price arrives.
=Protect our shop when the delivery company is down. Set a timeout of 2 seconds for each question about a shipping price. Add a circuit breaker: after 5 failures in a row, stop asking for 60 seconds, then try once. Write the error handling: use our fixed price of 99 crowns, tell the customer before payment and write the case into a log. We pay any difference, not the customer. Test: turn off the fake delivery company for 10 minutes. The till must answer within 3 seconds and all other pages must work normally.

backend|Last month we renamed one field in our system and the phone app of 3,000 drivers stopped working. Many of them never install a new one. Next month we have to change how we send addresses.
+backend/api-versioning|Old phones keep the old form of the address, new phones get the new one.
+backend/backward-compatibility|Whatever we change, the app that drivers already have must still work.
+backend/api-contract|A written agreement about every field shows at once that a new name breaks something.
-backend/cache-stampede|There is no sudden rush of equal work. One field got another name.
-backend/mutex|No two threads fight for the same data. The app does not know the field.
-backend/file-upload|Drivers do not send any files. They only read addresses.
=We must change the address format, but 3,000 drivers use an old app. Write down the API contract first: every field, its type and an example. Use API versioning: version 1 keeps the address as one text, version 2 sends street, city and postcode. Backward compatibility is a must, so no field in version 1 may be renamed or removed. Add automatic tests that compare version 1 with the contract. Count each week how many drivers still use version 1. Switch it off only when it is under 1 percent, after two warnings to those drivers.

data|In our hotel system two receptionists often open the same booking. The one who saves later wipes out the work of the first. Last week somebody also changed a room price and nobody knows who it was.
+data/optimistic-locking|The second person gets a warning before saving, so the first work is not lost.
+data/audit-log|It shows who changed the room price, and what it was before.
+data/timestamp|Every change needs its exact time, or nobody can put the events in order.
-data/sharding|Splitting the data across servers is for huge systems. One hotel is small.
-data/star-schema|This shape is good for reports. It does not protect a booking.
-data/auto-increment|Counting numbers for new rows does not stop two people from overwriting each other.
=Protect the bookings in our hotel system. Use optimistic locking with a version number: if somebody else saved in the meantime, show both versions and let the receptionist choose. Add an audit log for bookings and room prices: who, what, old value, new value and a timestamp in UTC. Nobody can edit this log, only the manager can read it, and we delete it after 12 months. Tell the staff about it. Test: two people open one booking and both save. The second one must see a warning, and no change may be lost.

data|Every Monday I copy numbers from the till, the web shop and a sheet from our supplier into Excel. It takes four hours. The same order is often there twice, and I only want to know how much each of our three shops sold.
+data/etl-pipeline|A program collects the three sources every night, so nobody copies numbers by hand.
+data/deduplication|The same order comes from two places and must count only once.
+data/aggregation|Thousands of orders become one number per shop and week.
-data/optimistic-locking|Two people do not edit the same order here. You only read and add up.
-data/cascade-delete|This removes linked rows by itself. The report must not delete any orders.
-data/connection-pool|Shared open connections help a busy app, not one report a week.
=Replace my Monday work in Excel. Build a small ETL pipeline that reads the till, the web shop and the supplier's sheet every night at 2. Only read from the sources and never change them. Do the deduplication by order number, and put unclear cases into a list for me. Then do the aggregation: sales per shop and week, without names of customers. Send me a message if a source is missing. Test: compare the last 4 weeks with my Excel, order by order where the numbers differ. Every difference must have an explanation, because my Excel may be wrong too.

quality|Our automatic checks turn red about every fifth time. Some of them ask a real weather website. We press Run again and then they are green. Nobody trusts them any more, and last week a real mistake got through.
+quality/flaky-test|Red and green without any change in the code. First find these checks.
+quality/mock|A fake weather website gives the same answer every time, so the result stays equal.
+quality/ci-pipeline|The place that runs the checks must stop a red change, not let it through.
-quality/semantic-versioning|Better version numbers do not make the checks more honest.
-quality/dead-code|Code that nobody runs cannot turn a check red every fifth time.
-quality/big-o-notation|The checks are not too slow for big data. Their result is random.
=About every fifth run of our tests is red for no reason. Run the whole set 50 times on the same code and list every flaky test with its number of failures. Replace the real weather website with a mock that returns 3 fixed answers: sun, storm and error. Keep one separate daily check against the real website. Change the CI pipeline so that nobody can merge a red change. A test that we switch off needs a name and a date for repair, at most 14 days. Goal: 50 runs on the same code with 50 equal results.

quality|I took over a program that calculates bus fares. One function has 900 lines and the same discount is written in six places. Nobody dares to touch it, but from September we need a price for students.
+quality/unit-test|Small checks of today's prices show at once if a change breaks one.
+quality/refactoring|The 900 lines become small parts, while every fare stays the same.
+quality/duplication|One discount in six places means six chances to forget one.
-quality/memory-leak|The program does not run out of memory. It is only hard to read.
-quality/blue-green-deployment|A safe switch between two servers does not make 900 lines clearer.
-quality/distributed-tracing|This follows a request through many services. Here we have one long function.
=Help me add a student price to an old bus fare program. Go in this order. First write a unit test for each of 40 real fares, with the price that the program gives today. Then find the duplication: the discount is in 6 places, so show me each one and any difference between them. Then do the refactoring in small steps: one function for the discount, no function over 50 lines, and all 40 tests green after every step. Add the student price last, with 5 new tests. Our fare office must confirm the new prices before September.

quality|The big screen in our bus station shows departures all day. In the morning it is quick, by evening it is terribly slow, and around midnight it goes black. When we turn it off and on, it is fine until the next day.
+quality/memory-leak|Slower every hour and fine after a restart: something is kept and never let go.
+quality/profiling|Measure what grows between morning and evening, so nobody has to guess.
+quality/workaround|A planned restart before midnight helps passengers now, while you look for the real mistake.
-quality/visual-regression-test|The screen looks right in the morning. Comparing pictures does not explain the slow evening.
-quality/mutation-testing|This checks how good your tests are, not why the screen goes black.
-quality/acceptance-test|The customer's final check is short. The trouble comes only after many hours.
=Our departure screen gets slower all day and dies around midnight. I think it has a memory leak. As a workaround, restart it every day at 3:00 and at 21:00, between two departures, and write each restart into a log. Then find the real reason by profiling: save the memory use every hour and compare 8:00 with 20:00. Show me the 3 things that grow most and the code that creates them. Fix one at a time. Test: a copy of the screen runs 72 hours without a restart, and memory grows by less than 5 percent.

security|Somebody wrote a strange comment on the page of our fishing club. Now a window jumps up on everybody who opens it and sends them to a casino. I can delete the comment, but it will happen again.
+security/cross-site-scripting|This is the name of the hole: a comment runs as code for every visitor.
+security/output-encoding|A comment must be shown as plain text, so the browser never runs it.
+security/content-security-policy|A second wall: the browser refuses code that does not come from the club.
-security/brute-force-attack|Nobody is guessing passwords. The attacker only wrote a comment.
-security/password-hashing|Safe storage of passwords does not stop code inside a comment.
-security/denial-of-service-attack|The page is not overloaded. It works and sends people to a casino.
=Our club page has cross-site scripting in the comments. First hide all comments, old and new, and save a copy of the bad one as proof. Then add output encoding everywhere we show text from users, and search old comments for more code. Then add a Content Security Policy that allows only our own scripts: 3 days in report mode, then really blocking. End all open logins and let admins set new passwords. Test with 5 harmless examples: each must appear as plain text. A security specialist checks it before comments return. Ask today if member data was stolen, because a 72 hour deadline for reporting may apply.

security|Our accountant got an email from the boss: pay 180,000 crowns to a new account today and tell nobody. It looked real and she almost did it. We are 20 people. How do we stop such tricks?
+security/phishing|A false email that looks real is exactly this trick. People must learn its signs.
+security/social-engineering|The hurry, the secret and the boss's name press on a person, not a computer.
+security/separation-of-duties|One person prepares a payment and another approves it, so one mistake is not enough.
-security/sql-injection|Nobody sent commands to a database. Somebody wrote to a person.
-security/path-traversal|The attacker did not read files through a changed path. He asked for money.
-security/encryption-at-rest|Locked files on the disk do not stop somebody from paying a false invoice.
=Our firm of 20 people got a phishing email that asked for 180,000 crowns. Write a one page rule. Use separation of duties: every payment over 20,000 crowns and every new account number needs two people. The second person calls the boss or the supplier on a number we already know, never one from the email. Plan a 30 minute training about social engineering with 5 invented examples. Nobody is punished for asking or reporting. We keep the email as proof, and our IT specialist checks the mailboxes. If money was sent, call the bank and the police at once.

security|This morning all the files in our dental office have strange names and will not open. A red window wants two bitcoins by Friday. We have the names and x rays of 3,000 patients there. What do I do first?
+security/ransomware|This is the name for a program that locks files and asks for money.
+security/incident-response|The right order matters now: stop the spread, call help, keep proof, then repair.
+security/personal-data|Data of 3,000 patients is locked and maybe stolen, so a legal deadline may apply.
+data/backup-and-restore|Clean copies bring the files back without paying, but only onto clean computers.
-security/captcha|A test for humans on a website does not open locked files.
-security/csrf|Nobody misused a browser login. A harmful program is running in the office.
-security/content-security-policy|This rule protects web pages. The locked files are on office computers.
=Our dental office was hit by ransomware this morning. Write an incident response checklist for the first 24 hours. Order: unplug network cables and backup drives, turn off Wi-Fi, leave the computers on, take photos of the red window, and call a security specialist and the police. We do not pay or delete anything before they advise us. Personal data of 3,000 patients is locked and may be stolen, so a lawyer must check today what we report within 72 hours and if we must tell the patients. Plan backup and restore last: the specialist checks the copies and puts them only onto clean computers. Say who does each step.

sound|I record a podcast with my uncle at my kitchen table. When he laughs, it crackles. I sound as if I sat in a bathroom, and he is sometimes very quiet and then very loud. Listeners write that they must reach for the volume all the time.
+sound/clipping|His laugh is too strong for the recording and crackles. Prevent this before you record.
+sound/reverb|The empty kitchen sends your voice back, so it sounds like a bathroom.
+sound/compression-audio|It brings his quiet words and his loud ones closer together.
+sound/loudness-normalization|Every episode gets the same level, so listeners can leave the volume alone.
-sound/leitmotif|A short tune for each person does not make the voices clearer.
-sound/midi|This stores notes for instruments. You record two people who talk.
-sound/spatial-audio|Voices flying around the listener do not repair a crackling laugh.
=Help me get a clean podcast with two voices from my kitchen. To avoid clipping, tell me how to set the recorder so that my uncle's loudest laugh stays 6 dB under the limit. To reduce reverb, suggest 3 cheap changes, such as blankets and a microphone 15 cm from the mouth. Then give me settings for light compression on each voice. Finish with loudness normalization to minus 16 LUFS for every episode. Tell me honestly what cannot be repaired in the old recording. Test: 3 people listen for 10 minutes and nobody touches the volume.

sound|In my game a girl walks over snow, wood and stone, but every step is the same click. After ten minutes it drives you crazy. The river sounds equally strong everywhere, even far away in the village.
+sound/foley|Record real steps on snow, wood and stone, so they match what the player sees.
+sound/pitch-variation|Each step is a little higher or lower, so it stops being the same click.
+sound/attenuation|The river must get weaker with distance and disappear before the village.
-sound/chord-progression|Steps and water are not music, so no order of chords can help.
-sound/voice-over|A speaker who explains the scene does not repair the steps.
-sound/mastering|The last treatment of a finished song does not change steps inside a game.
=Fix the steps and the river in my game. Give me a foley recording list: 5 steps each on snow, wood and stone, with cheap things I can use at home. Never play the same recording twice in a row. Add pitch variation of up to 5 percent to each step. Set the attenuation of the river: full volume up to 3 m, half at 15 m and silence at 40 m. The village is 60 m away. Test: walk for 10 minutes with headphones, and 3 people must recognise each ground with closed eyes.

sound|I need music for our school quiz. The children think for 30 seconds and a short tune plays again and again, but you can hear a hole each time it starts from the beginning. I also want something for a right and a wrong answer.
+sound/seamless-loop|The end must join the beginning exactly, so the hole disappears.
+sound/tempo|The right speed makes the tune fit exactly three times into 30 seconds.
+sound/stinger|Two very short pieces of music mark the right and the wrong answer.
-sound/spatial-audio|All children hear one speaker in the classroom. Direction plays no role.
-sound/voice-stealing|Only one tune plays at a time, so no old sound must make room.
-sound/foley|Recorded steps and doors belong to a film, not to a quiz tune.
=Write music for our school quiz that I can play from one laptop. Make a seamless loop of exactly 10 seconds, so it plays 3 times in 30 seconds. Use a tempo of 96 beats per minute and 4 bars with 4 beats. The last note must not ring over the end. Add two stingers of 1 second: a bright one for a right answer and a soft, friendly one for a wrong answer. Nobody should feel laughed at. Do not copy a known song. Test: play it for 5 minutes, and 3 people hear no hole.

threed|I made a 3D model of our oak chair for the web shop. Every edge is as sharp as a knife. The wood picture is stretched on the legs. When customers turn the chair, it swings around one leg like a door.
+threed/bevel|Real wood has slightly round edges that catch the light, not knives.
+threed/uv-unwrapping|The surface must be laid flat correctly, so the wood is not stretched.
+threed/pivot-point|The chair must turn around its middle, not around one leg.
-threed/motion-capture|Recording a moving person is for characters. A chair does not walk.
-threed/idle-animation|A chair that breathes or moves by itself would look strange in a shop.
-threed/blend-shape|This mixes two forms, such as a closed and a smiling mouth. Chairs need none.
=Help me finish the 3D model of our oak chair in Blender. Add a bevel of 2 mm with 2 segments to all visible edges. Do the UV unwrapping again: put the cuts on the hidden sides, and let the wood lines run along each leg. In a test picture, all squares must stay square. Move the pivot point to the middle of the seat, seen from above, at floor level. Keep the real size of 45 x 50 x 90 cm and stay under 20,000 triangles. Test: turn the chair once around. It must stay in place.

threed|My 3D postman already has bones in his arms and legs. But he stands like a frozen statue when nobody talks to him. When he speaks, his mouth stays closed. When he waves, his arm goes at one speed like a machine.
+threed/idle-animation|Breathing and small moves bring him to life while he waits.
+threed/blend-shape|Saved forms of the mouth let him speak without any bones in the lips.
+threed/animation-curve|The arm needs a slow start and a slow end, not one speed.
-threed/photogrammetry|This makes a model from photos. The postman already exists and only needs movement.
-threed/boolean-operation|Cutting shapes out of his body does not make him move.
-threed/modular-kit|Parts that snap together are for walls and roofs, not for waving.
=Bring my 3D postman to life in Blender. Make an idle animation of 6 seconds: he breathes, moves his weight and blinks twice. The end must match the start, so it can repeat. Make 5 blend shapes for his mouth: closed, A, E, O and smile, and show me how to mix them while he speaks. Then change the animation curve of the waving arm, with a slow start, a fast middle and a slow end, 1.2 seconds in total. Test: 5 people watch him for 30 seconds, and nobody calls him a machine.

threed|My game needs a small town with 200 houses. I made three by hand and it took me a month. The computer is already slow with 50 copies. The player also gets stuck on every flowerpot and window frame.
+threed/modular-kit|A set of walls, roofs and doors that fit together gives many houses quickly.
+threed/instancing|200 houses can share a few stored parts, so the computer has less work.
+threed/collision-mesh|A plain invisible box around the house lets the player slide past the flowerpots.
-threed/rigging|Houses do not bend or walk, so they need no skeleton.
-threed/walk-cycle|The player's steps look fine. He gets stuck on the houses.
-threed/t-pose|Standing with straight arms is for characters who wait for bones, not for houses.
=Plan a town of 200 houses for my game. Design a modular kit of 25 parts at most: walls, corners, roofs, doors and windows, all on a 1 m raster. Show how these parts give 12 different houses. Use instancing for equal parts, so the memory holds each part only once. Give every house a simple collision mesh of at most 3 boxes, and let the player pass flowerpots and window frames without touching them. Goal: 60 fps with all 200 houses. Test: walk along every wall for 5 minutes without getting stuck once.

story|My crime story happens in a ski hotel. Everybody guesses on page 20 that the cook did it, and they are right. In the last chapter the detective opens a box with a small key that I never wrote about before. Readers feel cheated.
+story/red-herring|A false clue leads readers away from the cook for a while.
+story/foreshadowing|Small early signs make the end feel fair, not like cheating.
+story/chekhov-s-gun|The key must be seen early, because important things must be shown before their use.
-story/hero-s-journey|A long trip into an unknown world is not what a closed ski hotel needs.
-story/bark|Short shouts from guards belong to games, not to a crime story in a book.
-story/breaking-the-fourth-wall|A cook who speaks to the reader would destroy the tension.
=Repair the clues in my 200 page crime story. The cook did it. Add two red herrings: one for the ski teacher and one for the owner, each with an innocent explanation later. Add foreshadowing for the cook in 3 places before page 120, never more than one sentence. Treat the small key as Chekhov's gun: show it by page 30, mention it once more, then use it in the last chapter. Give me a table with page, clue and what the reader thinks. Test: 5 readers stop at page 150, and at most 1 is sure about the cook.

story|My novel is about Tomas, a taxi driver. He is good at everything and everybody likes him. My sister says that nothing really happens to him and he is the same man on the last page. His boss Radek is bad just because he is bad.
+story/character-arc|Tomas must be a different man on the last page than on the first.
+story/conflict|Tomas wants something and somebody stands in his way. Then something happens.
+story/antagonist|Radek needs his own good reason to work against Tomas.
-story/retcon|The novel is not published yet, so you can simply rewrite the old chapters.
-story/quest-hook|This gives a game player a reason to accept a task. Nobody plays here.
-story/branching-dialogue|A novel has one path. The reader does not pick answers.
=My novel about Tomas, a taxi driver, is flat. Suggest 3 versions of a character arc: what he wrongly believes at the start, what it costs him, and what he does differently at the end. Give the main conflict in one sentence: what Tomas wants and why he cannot have it. Make his boss Radek a real antagonist with a goal that he thinks is right. Then list 6 scenes in which Tomas fails or must choose. Keep the city and the names. Test: my sister reads the plan and can say in one sentence how Tomas has changed.

story|My game takes place in a harbour with a lighthouse. The guards shout the same sentence every ten seconds. An old woman asks the player to find her cat, but everybody just walks away from her.
+story/bark|The guards need many short lines that fit the situation, not one sentence.
+story/quest-hook|The player needs a good reason to look for the cat.
+story/backstory|One fact from the old woman's past shows why this cat means so much.
-story/denouement|The calm part after the end does not help at the start of a task.
-story/three-act-structure|A plan for a whole story is too big for one shout and one request.
-story/unreliable-narrator|Nobody tells this story. A narrator who lies does not make the cat interesting.
=Write lines for my harbour game. For the guards write 24 barks, 6 each for a calm day, rain, a stranger and an alarm. No line over 8 words. The same line may not return within 5 minutes. For the old woman write a quest hook of at most 40 words: the cat carries the key to the lighthouse on its collar, and a ship arrives tonight. Give her a backstory of 3 sentences, but let only one fact appear in her speech. Test: 8 new players meet her, and at least 6 start to look for the cat.

mobile|People open my parking app in the rain and want to pay quickly. They look at a logo for seven seconds, then they must type a long password. On newer phones the Pay button lies under the line at the bottom edge.
+mobile/cold-start|Seven seconds from the first tap is far too long. Measure exactly this time.
+mobile/biometric-login|A finger or a face replaces the long password in the rain.
+mobile/safe-area|The Pay button must stay above the line at the bottom of the phone.
-mobile/app-store-optimization|This helps new people find the app. These people already have it.
-mobile/screen-orientation|Turning the phone on its side does not make paying faster.
-mobile/pull-to-refresh|Dragging a list down loads new things. Here people wait before they see anything.
=Make paying in my parking app fast. Measure the cold start on 3 older phones, 10 times each. Now it takes 7 seconds, and the goal is under 2. List what runs at the start and what can wait until later. Offer biometric login as a choice, never as a must, and keep the password or PIN as a second way. The finger and face data stay in the phone. Put the Pay button fully inside the safe area on all phones. Always show the price before payment. Test: 5 people pay for one hour of parking within 20 seconds.

mobile|House painters fill in a long order in my app while they stand at the customer's door. When somebody calls them in the middle, everything they wrote is gone. The keys also cover the last field, so they cannot see what they write.
+mobile/app-lifecycle|The app must know when a call pushes it away and save at that moment.
+mobile/process-death|The phone may close the waiting app completely, so the order must be on disk.
+mobile/virtual-keyboard|The keys cover the last field, so the form must move up.
-mobile/in-app-purchase|The painter writes an order. He buys nothing through the app store.
-mobile/app-store-listing|A nicer page in the store does not bring back a lost order.
-mobile/adaptive-icon|The shape of the icon has nothing to do with a lost form.
=Painters lose orders when somebody calls. Go through the app lifecycle and show me each moment when we must save. Save the draft on the phone 1 second after the last letter and again when the app goes to the background. After process death, open the same order with all fields filled in. When the virtual keyboard opens, keep the active field visible above it. Delete a draft after sending, or after 14 days with a warning. Test: write 12 fields, take a call, close the app from the system and open it again. No letter may be missing.

mobile|After Friday's new version my bird watching app closes by itself on some phones, but never on mine. I got 14 bad reviews over the weekend. I cannot buy 20 phones. What now?
+mobile/crash-report|It shows the phone model and the place in the code where the app closed.
+mobile/emulator|Your computer can play many phone models, so you do not have to buy them.
+mobile/beta-testing|A few bird watchers try the repair on real phones before everybody gets it.
-mobile/share-sheet|Sending a bird photo to a friend does not explain why the app closes.
-mobile/splash-screen|A nicer first picture does not stop the app from closing.
-mobile/home-screen-widget|A small panel among the icons adds more code and repairs nothing.
=My bird app closes by itself on some phones since Friday. First stop Friday's version in the store. Then read the crash reports that the store already has. Add our own to the next version, with consent and without names or places of birds. Group them by phone model and system version, and show me the top 3. Try to repeat each one in an emulator with the same system version. After the repair, start beta testing with 20 volunteers on at least 8 phone models for 3 days. Release it only if nobody sees the problem. Write a polite answer to the 14 reviews.

cloud|Members of our garden club upload photos to our site and write comments. Every time I put a new version online, all photos and comments are gone. I had to ask people twice to send everything again.
+cloud/object-storage|Photos live in their own place outside the app, so new versions cannot touch them.
+cloud/persistent-volume|The comments are in a database, and its disk must survive each new version.
+data/backup-and-restore|If something still goes wrong, you have copies and need not ask people again.
-cloud/dns-record|The address of the site works. The photos disappear behind it.
-cloud/load-balancer|The site does not have too many visitors. It loses its data.
-cloud/vpn|A private tunnel to the server does not keep photos during a new version.
=Our garden club site loses all photos and comments with each new version. First copy everything that is there now. Then move the photos to object storage, private by default, and let the site show them to members only. Put the database with comments on a persistent volume that stays when the app is replaced. Set up backup and restore: one copy every night, kept for 30 days in another place. Test on a copy of the site: add 10 photos and 10 comments, release 3 times, then restore one night copy. All 20 must be there each time.

cloud|I rented a web address for my pottery shop, but it still opens an advert of the company that sold it to me. My shop only works under a long ugly link. The browser also warns people that it is not safe.
+cloud/domain-name|Tell the AI exactly which address you rented, where, and until when.
+cloud/dns-record|The address still leads to the seller. This entry must lead to your shop.
+cloud/ssl-certificate|It proves the address is yours and encrypts the connection, so the warning disappears.
-cloud/horizontal-scaling|More machines do not help when the address leads to another company.
-cloud/container-registry|A store for packed apps does not connect an address with a shop.
-cloud/scale-to-zero|Turning the shop off when nobody visits does not remove the warning.
=My shop runs under a long link, and I want it under my own domain name, hana-pottery.example. Ask me first which company sold me the name and where the shop runs. Then tell me which DNS record to change, with the exact fields, and what must stay so that my email still works. Let me save the old settings first. Next, set up an SSL certificate that renews itself, and send every http visit to https. The change can take up to 48 hours. Nobody enters card data before the warning is gone.

cloud|All orders of our bakery run on one old computer under the stairs. Last winter it died and we wrote orders on paper for two days. The man who set it up has left, and nobody knows how he did it.
+cloud/single-point-of-failure|One old computer stops the whole bakery. Find every part like this.
+cloud/disaster-recovery|You need a tested plan that brings the orders back in hours, not days.
+cloud/infrastructure-as-code|The setup is written in files, so it does not leave with one man.
-cloud/edge-computing|Servers near visitors around the world do not help one bakery.
-cloud/multi-tenancy|One system for many firms is not needed. There is only your bakery.
-cloud/localhost|This is only the name a computer uses for itself. It protects no orders.
=Our bakery depends on one old computer under the stairs. First copy all its data today and check that the copy opens on another machine. Then list every single point of failure: computer, disk, internet, power and people who know the password. Suggest a new setup for at most 60 euros a month, written as infrastructure as code, so anybody after us can rebuild it. Never put passwords into these files. Write a disaster recovery plan on one page: orders work again within 4 hours, and we lose at most 1 hour of data. Test it twice a year.

prompting|I must give a speech at my sister's wedding on Saturday. Write it for me. The last one you made was so general that it could be about anybody.
+prompting/interview-prompt|The AI knows no stories about your sister, so it must ask you first.
+prompting/context|Who listens, how long you speak and what is private decide what fits.
+prompting/negative-example|You have a bad speech already. Paste it and say what is wrong with it.
-prompting/structured-output|Fixed fields are for a program that reads the answer. Guests will hear a speech.
-prompting/knowledge-cutoff|Your sister's stories were never in the training data, before or after any date.
-prompting/self-consistency|The most frequent of several speeches would be even more general.
=Help me write a wedding speech for my sister Klara, 3 minutes, at most 400 words. Context: 70 guests, our grandparents sit in front, and her first marriage must not be mentioned. Use this as an interview prompt: ask me 6 questions, one at a time, before you write anything. The old speech below is a negative example, because it has no real event in it. Use only facts from my answers. Check: at least 3 sentences could be about nobody but Klara.

prompting|We want to close our shop on Saturdays. I am sure it is a good idea and my team loves it. Write down why it is right.
+prompting/devil-s-advocate|Everybody already says yes, so somebody must argue against the plan.
+prompting/second-order-effect|Saturday customers may try a rival and then stay there on weekdays too.
+prompting/confidence-level|You see which points are known and which are only a guess.
-prompting/temperature|More or less random wording does not show if the plan is good.
-prompting/delimiter|There is one short question here, with no long parts to keep separate.
-prompting/multimodal-prompt|You need arguments and sales numbers. No picture or sound is part of this.
=We think about closing our shop on Saturdays. Saturday brings 18 percent of our weekly sales, and two people work that day. First give the 3 best reasons for it. Then play devil's advocate and give the 3 strongest reasons against it. Name one second-order effect for customers and one for staff. Add a confidence level to each point: high, medium or low, and say why. End with a 6 week test and the sales number that would make us open again.

agents|Claude Code has worked on my booking site for three hours. At first it was great, now it forgets what we agreed and repeats old mistakes. I want to continue tomorrow.
+agents/context-rot|Three hours of old text make the answers worse. A fresh session helps.
+agents/handoff-document|Tomorrow's session can read what you agreed and which mistakes to avoid.
+agents/commit|The working code of today is saved before a new session touches it.
-agents/auto-accept-mode|Changing files without asking does not bring back what it forgot.
-agents/gitignore|Hiding files from Git does not help the agent to remember decisions.
-agents/computer-use|Moving a mouse on the screen has nothing to do with a tired session.
=We stop here, because I see context rot after three hours. Do not start new work. Write a handoff document, HANDOFF.md, of at most 60 lines: what works, what we decided and why, 3 mistakes not to repeat, open problems and the next step. Run the tests and write down the result. Show me the list of changed files, without passwords or keys. After my yes, make one commit. Tomorrow a new session reads the file and tells me the plan in 5 sentences before it changes anything.

agents|An AI should go through our online shop each night and repair dead links. Nobody sits at the computer then. Last month a tool like this deleted half of the menu.
+agents/headless-mode|The agent must run at night without a screen and without anybody typing.
+agents/sandbox|It works in a closed place, so it cannot change the real shop.
+agents/branch|The repairs wait on their own line of work and the menu stays safe.
+agents/diff|In the morning you see each changed line, also if a menu item disappeared.
-agents/vibe-coding|Taking changes without reading them is how you lose half of a menu.
-agents/monorepo|You have one shop. Putting several projects together repairs no link.
-agents/lockfile|It fixes the versions of installed packages. A dead link is not a package.
=Set up a nightly job at 2:00 that runs the agent in headless mode. It works in a sandbox with a copy of the shop code and no passwords for the live shop. It may only read our public pages and change link addresses, at most 20 a night. It must never delete a menu item. It saves the work on a new branch. At 8:00 I get the diff and a list of old and new links, and only I publish them. If more than 20 links are dead, it stops and reports.

image|I am writing a children's book about a hedgehog called Bodlinka. I need 12 pictures. She looks different in each one, sometimes with a red scarf, sometimes without, and once she was like a photo.
+image/character-sheet|One page with Bodlinka from all sides shows how she must always look.
+image/style-reference|The same sample picture for all 12 pages keeps the colors and lines together.
+image/flat-illustration|Naming one simple drawn style stops the sudden photo look.
-image/shutter-speed|This is a setting of a real camera. Nobody takes a photo of Bodlinka.
-image/jump-cut|This skips time in a video. A book has still pages.
-image/rack-focus|Moving the sharp area works only in film, not on a printed page.
=First make a character sheet of Bodlinka the hedgehog: front, side, back and 3 faces. She always wears a red scarf and has a white belly. Style: flat illustration with 6 solid colors and no shadows. Wait until I approve it. Then use the sheet and my attached drawing as the style reference for all 12 pages, one page at a time. After each page check 4 things: scarf, belly, body size and colors. Make the page again if one of them is wrong.

image|My photos of tiny earrings for my online shop are yellow, and only half of each earring is sharp. I take them with a phone on the kitchen table.
+image/white-balance|The kitchen lamp makes silver look yellow. This setting makes white look white again.
+image/macro-shot|An earring is about 2 cm, so you must photograph it from very close.
+image/depth-of-field|So close, only a thin slice is sharp. You need the whole earring sharp.
-image/golden-hour|Evening sun is warm and would make the yellow silver even more yellow.
-image/dutch-angle|A tilted camera adds tension to a film. The earring stays yellow and half sharp.
-image/volumetric-light|Beams in fog or dust look dramatic, but they hide small silver details.
=Write a one page guide for my earring photos with a phone at a window, without the kitchen lamp. Explain how to set the white balance with a sheet of white paper. For each macro shot, tell me how to start close, then move back until the depth of field covers the whole earring, and crop later. Use a small stand and the timer. I will test it on 5 pairs. Check: the paper looks white, and both the hook and the stone are sharp at full size.

aiapps|When people type "warm shoes for snow" in our shop, they get nothing, because we call them winter boots. The product code KX-204 must still work too. And sold out things come first.
+aiapps/embedding|It stores the meaning, so "warm shoes for snow" lands close to winter boots.
+aiapps/hybrid-search|Meaning finds the boots and exact words find the code KX-204.
+aiapps/metadata-filter|A simple rule on stock keeps sold out products away from the top.
-aiapps/speech-to-text|People type their wishes. There is no voice to turn into words.
-aiapps/content-moderation|Nobody writes harmful posts here. They only look for boots.
-aiapps/conversation-memory|One short query about boots needs no facts from earlier chats.
=Improve the search in our shop with 3,000 products. Create an embedding from the name and description of each product. Use hybrid search, so that both "warm shoes for snow" and the code KX-204 work. Add a metadata filter that shows only products in stock, with a switch to see the rest. Test 60 real queries without customer names, 20 of them codes. Goal: the right product is in the first 5 results for 54 of 60, and first for every code that is in stock. List all misses.

aiapps|Our dental clinic wants a chat helper on the website. Somebody will surely ask it which pills to take, or try to find out things about another patient.
+aiapps/guardrails|The helper needs fixed limits: no advice on pills and no patient details.
+aiapps/red-teaming|Try the nasty questions yourself before a stranger does it on the real site.
+aiapps/escalation|A person in pain must reach the clinic staff, not a chat window.
+aiapps/data-leakage|Details of another patient must never appear, so test for exactly this.
-aiapps/batch-processing|A visitor waits for an answer now, not for one big run at night.
-aiapps/cosine-similarity|A score for two lists of numbers does not protect a patient's data.
-aiapps/quantization|A model that needs less memory can still give bad advice on pills.
=Build a chat helper for our dental clinic. It says that it is an AI. It answers only about opening hours, prices and how to book. To prevent data leakage it gets no access to patient records and asks for no health details. Guardrails: no diagnosis and no advice on medicine. Escalation: with pain it gives our phone number, and with trouble breathing it says call 112 at once. Before the start do red teaming with 50 tricky questions. A dentist reads all answers. Goal: zero medical advice and zero patient details.

ml|I have 600 photos of apples from our orchard. The computer should say good or rotten. My brother and I have looked at them all, but we do not always agree.
+ml/data-labeling|You two disagree, so you need one written rule for what counts as rotten.
+ml/test-set|Photos that the computer never saw show if it works on new apples.
+ml/data-augmentation|600 photos are few. Turned and darker copies give it more to learn from.
-ml/clustering|You already know the two groups, good and rotten. Nothing has to be discovered.
-ml/gradient-boosting|This is strong on tables with columns. You have raw photos.
-ml/reinforcement-learning|Your photos can get right answers, so no trial with rewards is needed.
=Train a model that sorts apple photos into good and rotten. We have 600 photos. For data labeling, write a half page rule with 5 example photos. My brother and I label alone, then decide together where we differ. Put 100 photos, 50 of them rotten, into a test set and do not touch them until the end. Use data augmentation only on the other 500: turn, mirror, change brightness. Goal in the test set: at least 45 of the 50 rotten apples are found, and at most 5 good ones are called rotten. Show me all the mistakes. A person still checks apples before sale.

ml|Our model has caught junk emails since 2023. It was great, but now more and more junk comes through. It also throws away real orders from customers.
+ml/model-drift|Junk mail of today looks different from the mails of 2023.
+ml/training-data|The model needs fresh examples of new junk and of real orders.
+ml/false-positive|A real order in the junk folder costs you money, so count these separately.
+ml/decision-threshold|You can choose how sure the model must be before it moves a mail.
-ml/underfitting|A model that is too simple would have been bad in 2023 as well.
-ml/clustering|You know the two groups, junk and real. No unknown groups are needed.
-ml/target-leakage|It worked well on real mail for years, so no input gave the answer away.
=Our junk filter from 2023 is getting worse. Check for model drift: compare its results on 500 mails from 2023 and 500 from last month. Then build new training data from 4,000 recent mails, with names and addresses removed, and keep them on our server. Train again and keep two sets of 1,000 newer mails, each with 500 real ones. Set the decision threshold on the first set, with at most 1 false positive, then test once on the second. Never delete a mail, only move it to a folder that Jana checks daily. Show old and new results in one table.

ml|Which members of our gym will quit next month? I have a table of 2,000 people and all their visits, and I know who quit last year. The boss wants to understand why the computer names somebody.
+ml/feature-engineering|A raw list of visits says little. "Days since the last visit" says a lot.
+ml/decision-tree|The boss can follow a few yes and no questions on one page.
+ml/validation-set|You need separate members to choose how many questions the model may ask.
-ml/neural-network|Its many hidden connections cannot tell the boss a simple reason.
-ml/data-labeling|Your table already says who quit. Nobody has to add answers by hand.
-aiapps/embedding|You have dates and visits, not texts whose meaning must be compared.
=Predict which gym members will quit next month. Data: 2,000 members with visits and who quit last year. Replace names with numbers first. Do feature engineering: days since the last visit, visits in the last 30 days, change against the month before. Use only what was known before the month began. Train a decision tree with at most 4 levels on 1,200 members. Choose the depth on a validation set of 400 and test once on the last 400. Show the tree on one page. We only use it to offer help, never to punish anybody.

writing|I must write to our director about moving the office. My text has six pages, and he reads only the first lines on his phone.
+writing/executive-summary|Half a page with the result and the decision you need is what he will read.
+writing/inverted-pyramid|He stops early, so the most important facts must come first.
+writing/topic-sentence|If each paragraph opens with its main idea, he can jump through the rest.
-writing/clickbait|A tempting title that promises too much would cost you the director's trust.
-writing/drip-campaign|Automatic mails over weeks are for customers. He needs one text and one decision.
-writing/hashtag|These words group posts on social media. This is a letter to one person.
=Shorten my six pages about moving the office to two. Start with an executive summary of at most 80 words: we want to move by 1 September, it costs 600,000 CZK, and we need a yes by 15 May. Order the rest as an inverted pyramid: decision, costs, risks, details. Begin each paragraph with a topic sentence of at most 15 words. Do not add facts or change numbers. Check: the first 5 lines on a phone show the date, the price and the decision.

writing|My page about repairing bikes in Olomouc is nowhere on Google. The few people who come leave at once. They want prices, and I show them the history of our family.
+writing/search-intent|Visitors want a price and a date. The family history answers another question.
+writing/keyword|The page should use the words people type, such as "bike repair Olomouc".
+writing/meta-description|Two lines under the link can show the price before anybody clicks.
-writing/hashtag|This groups posts on social networks. It does not bring your page up in Google.
-writing/ghostwriting|Who signs the text is not the problem. The prices are missing.
-writing/call-out-quote|A big quote from the family story still tells nobody the price.
=Rewrite my page about bike repair. The search intent is clear: people want the price, the time and the address. Put a table with my 8 real prices at the top and move the family history to its own page. Suggest one main keyword and 3 related ones, and use them naturally in the title and headings. Write a meta description of at most 150 characters with the lowest price. Mark every fact that you do not know. After 8 weeks I compare visits and calls with today.

writing|Write the text for the page of our dog hotel. People are afraid their dog will be sad or get ill there. We have many happy guests, but nobody can see that.
+writing/objection-handling|Answer the two fears openly: a sad dog and an ill dog.
+writing/social-proof|Real words from happy owners calm new owners more than your own praise.
+writing/landing-page|One page with one goal leads a worried owner to book a visit.
-writing/hedging|"Your dog will probably be fine" makes a worried owner even more afraid.
-writing/nominalization|"The provision of accommodation" sounds cold. Owners want to hear warm, simple verbs.
-writing/jargon|Special words from animal care would only confuse a worried owner.
=Write a landing page for our dog hotel, at most 250 words, with one goal: book a free visit. Audience: owners who leave their dog for the first time. Do objection handling for 2 fears. Sad dog: three walks a day and a daily photo. Ill dog: the vet is 10 minutes away and we call you at once. For social proof use the 3 attached quotes, whose owners agreed in writing. Do not invent quotes or numbers. Check: a new reader finds both answers within 20 seconds.

analysis|In October 10,000 people opened the page of our online course and only 90 bought it. I do not know where we lose them.
+analysis/funnel|It counts how many people are left at each step, from page to payment.
+analysis/conversion-rate|90 of 10,000 is 0.9 percent. You need this number for each step.
+analysis/segmentation|Maybe only phone users give up. One total for everybody hides that.
-analysis/moving-average|Smoothing the days does not show at which step people leave.
-analysis/pie-chart|Slices of a circle show shares, not the way from one step to the next.
-analysis/imputation|You are not missing values. You are missing buyers.
=Find where we lose visitors of our course page. Data: October, 10,000 visitors, 90 buyers, only anonymous totals from people who accepted tracking. Build a funnel with 4 steps: page, price, form, payment. Give the conversion rate from each step to the next. Then do a segmentation by phone and computer, and by new and returning visitors. Name the one step that loses the most people and 3 possible reasons to test. Check: the last step must show exactly 90 buyers.

analysis|Our shops with more staff sell more. So the boss wants two extra people in every shop. I have the complete numbers for 40 shops.
+analysis/correlation|Staff and sales go up together. That alone does not prove that staff bring sales.
+analysis/confounding-variable|Big shops in busy streets have both more staff and more sales.
+analysis/scatter-plot|40 points, staff against sales, show the link and the strange shops at once.
-analysis/funnel|There are no steps that customers go through, only two numbers for each shop.
-analysis/imputation|The numbers are complete, so there are no holes to fill with estimates.
-analysis/pie-chart|40 thin slices would not show how staff and sales belong together.
=Check if more staff really bring more sales. Data: 40 shops with staff, monthly sales, floor size and people passing by. Draw a scatter plot of staff against sales and give the correlation. Then test each possible confounding variable: compare only shops of similar size and similar street. Say clearly what this data cannot prove. Finally plan a trial: 2 extra people in 5 shops, chosen by chance from 10 similar ones, for 3 months. Tell me how many extra sales would pay for two wages.

analysis|I asked 30 people in front of our sports centre if the town needs a new swimming pool. 27 said yes. I want to write in the newspaper that 90 percent of the town want it.
+analysis/sampling-bias|People at a sports centre like sport. They do not speak for the whole town.
+analysis/sample-size|30 answers are very few for a sentence about a whole town.
+analysis/confidence-interval|It shows how far the true number may be from 90 percent.
-analysis/moving-average|You asked once, on one day. There is no line over time to smooth.
-analysis/waterfall-chart|Nothing grows or falls from a start value here. You have one yes or no question.
-analysis/cohort-analysis|Nobody is followed over time, so there are no starting groups to compare.
=Check my claim before I send it to the newspaper. I asked 30 people at the sports centre and 27 want a new pool. Explain the sampling bias in 2 sentences. Calculate the 95 percent confidence interval for 27 of 30, and say why it does not repair the bias. Then write an honest sentence that I may print today. Plan a better survey: sample size of 400, addresses chosen by chance, no names stored, one neutral question that also mentions the cost.

product|About 200 people a month sign up for my language app. Most never finish the first lesson. Those who pay usually leave after two months. What should I do?
+product/activation|The finished first lesson is the moment that counts, and most people never reach it.
+product/churn|It tells you which share of paying people you lose each month.
+analysis/cohort-analysis|Follow the people of each month on their own and see when they stop.
-product/total-addressable-market|The size of the whole market does not explain why people stop after one lesson.
-product/gantt-chart|Bars on a time axis plan a project. You do not know the problem yet.
-product/network-effect|People learn alone in this app. More users do not make lesson one better.
=Help me keep more people in my language app. About 200 people sign up each month. Activation means that a person finishes lesson 1 within 24 hours. Calculate it for the last 6 months. Do a cohort analysis by month of sign-up and show the monthly churn of paying users. Use user numbers, no names or emails. Then suggest 3 changes to lesson 1, each testable in 2 weeks. Goal: activation goes up by 10 points. Tell me what data is missing before you guess.

product|Our bakery moves to a new building and must open on 30 June. There are electricians, ovens and permits. Everybody thinks that somebody else takes care of it. The last move was six weeks late.
+product/critical-path|Permit, power, ovens, test baking: a delay in this chain moves the opening day.
+product/raci-matrix|One name for each job ends "I thought you did it".
+product/risk-register|Late ovens or a missing permit need a plan and an owner now.
-product/freemium|A free basic version is a way to sell apps. It does not move ovens.
-product/kano-model|This sorts product features by how customers feel. You have a move to organise.
-product/product-market-fit|People already buy your bread. The question is how to open on time.
=Plan our bakery move with the opening on 30 June. Here is my list of 25 jobs with their length in days. Show the critical path and the last safe start day of each job on it. Make a RACI matrix with exactly one responsible person per job. Write a risk register with the 8 biggest risks, an owner and a plan B. A licensed electrician approves the power before we connect any oven. Keep 10 free days before 30 June. Check: no job is without a name.

product|A dentist ordered a simple website from us. Now he also wants a shop, an app and three languages, all for the same price. We start next week and I do not want to fight with him.
+product/scope-creep|The job grows with every call, but the price stays the same.
+product/specification|One written page says what you will build, before the work starts.
+product/non-goal|Shop and app must be written down as "not now", so nobody expects them.
+product/definition-of-done|Both sides must know when the website is finished and can be paid.
-product/total-addressable-market|The number of all dentists does not settle what this one gets.
-product/network-effect|The site does not get better when other dentists have one too.
-product/sunk-cost-fallacy|You start next week. No past spending pulls you to go on.
=Help me stop scope creep before we start. The dentist ordered a website with 5 pages for 40,000 CZK. Write a one page specification: pages, one language, 2 rounds of changes, ready in 4 weeks. List each non-goal: shop, app, two more languages, with the note that each can get its own price later. Add a definition of done with 5 points we can both tick. Then write a friendly email of at most 120 words that asks him to confirm the specification before Monday.

office|I must send 240 letters to parents, each with the name of the child and a different amount to pay. In my table first name and last name are in one cell. Some amounts look like 1200.5.
+office/mail-merge|One letter and one table give you 240 letters without copying names.
+office/text-to-columns|It splits "Eva Mala" into two cells, so the letter can say "Dear parents of Eva".
+office/number-format|It turns 1200.5 into 1,200.50 CZK, so every amount looks the same.
-office/slide-master|This controls the look of a presentation. You are sending letters.
-office/circular-reference|A formula that needs its own result is an error, not a help.
-office/goal-seek|You know every amount already. No unknown input has to be found.
=Explain step by step how to send 240 letters with Word and Excel. First copy the sheet. Use text to columns to split first and last name, and list rows with three names for a check by hand. Set a number format such as 1,200.50 CZK and show me how to keep it in the letter. Then build the mail merge with child, amount and date. I give you 3 invented rows, no real names. Before printing I compare 10 letters with the table and check that there are exactly 240.

office|Our shared folder is chaos. There is contract_final, contract_final2 and contract_new_Eva. Yesterday we sent an old one to a customer. Four people change the same text and nobody sees who changed what.
+office/naming-convention|One rule for file names replaces final, final2 and new_Eva.
+office/version-control|One current file with a history shows which contract is the right one.
+office/track-changes|Everybody sees who changed which sentence, and one person accepts or rejects it.
+office/approval-workflow|Nothing goes to a customer before one named person has said yes.
-office/conditional-sum|It adds numbers under a condition. Your problem is contract texts.
-office/freeze-panes|A fixed top row helps in long tables, not with four copies of a contract.
-office/autofill|Continuing a series of cells does not tell you which contract is valid.
=Write one page of rules for our contracts, for 4 people. Naming convention: customer, date, topic, for example Novak_2027-03-01_rent. Version control: one file per contract in our shared folder, old states only in its history, no copies. Everybody edits with track changes on. Approval workflow: Eva checks, our lawyer approves new conditions, then Eva sends a PDF. Add a plan for cleaning the folder: move old files to an archive, delete nothing. Test: a new colleague finds the valid contract of 3 customers in one minute each.

office|Every month I add up by hand what each department spent. The table has 3,000 rows. I want to see at once everything over 5,000 crowns. When I scroll down, I do not know which column is which.
+analysis/pivot-table|It adds up 3,000 rows by department in a few clicks.
+office/conditional-formatting|Every amount over 5,000 gets a color by itself, also next month.
+office/freeze-panes|The top row stays in place, so you always see the column names.
-office/mail-merge|It makes many letters from one table. You need totals, not letters.
-office/text-recognition|Your numbers are already in cells, not in a photo or a scan.
-office/heading-styles|These mark chapters in a document. A table with amounts has none.
=Help me with an Excel table of 3,000 expenses with the columns date, department, item and amount. Give me clicks, no program code. First, freeze panes so that the top row stays visible. Second, conditional formatting that makes amounts over 5,000 CZK orange. Third, a pivot table with the total per department and month, and how to refresh it when I add new rows. Work on a copy. Check: the grand total equals the plain sum of the amount column to the last crown.

sales|Tomorrow I talk to a hotel that wants 500 towels, but 30 percent cheaper. I can go down by 10 percent at most. I always say yes too quickly.
+sales/negotiation|You need a plan of what you give and what you want back.
+sales/batna|If you know your other buyer, you can calmly say no to 30 percent.
+sales/volume-discount|A lower price for a bigger order gives the hotel a fair reason to pay.
-sales/ticket-triage|This sorts requests from customers by urgency. You have one talk about one price.
-sales/net-promoter-score|Asking if they would recommend you does not protect your price tomorrow.
-sales/canned-response|One fixed answer for common questions does not fit a talk about 100,000 crowns.
=Prepare me for a negotiation with a hotel tomorrow, 30 minutes. They want 500 towels. Our price is 200 CZK each and my limit is 180. My BATNA is a spa that will take 300 pieces at 190. Offer a volume discount: 5 percent for 500 pieces, 10 percent for 1,000 in one year. Give me 3 things to ask for in return, such as payment in 14 days. Write calm answers to "30 percent or nothing". Then play the buyer for 5 rounds and tell me each time I go below 180.

sales|Our three salespeople write their customers into paper notebooks. When Pavel was ill, two big orders were forgotten. I never know what we will probably sell this month.
+sales/crm|All customers and talks are in one place, also when Pavel is ill.
+sales/sales-pipeline|You see each open order and how far it is.
+sales/win-rate|If you win one offer in four, you can estimate this month.
-sales/elevator-pitch|A 30 second introduction does not save an order from a lost notebook.
-sales/first-contact-resolution|This measures support requests solved at once. You have forgotten orders.
-sales/price-anchoring|A high first price changes one talk, not your view of all orders.
=Help us move from three notebooks to one simple CRM for 3 salespeople and about 150 customers. List the 8 fields we really need, no private remarks, and who may see them. Describe a sales pipeline with 5 stages and a clear rule for moving from one to the next. Every open order has a next step and a deputy. Calculate the win rate per stage from last year's 80 offers and use it to estimate this month. Give me a 2 week plan. Check: no order without a next date.

sales|We sell freezers. Our support gets the same ten questions about delivery all day long. Meanwhile a man with a broken freezer full of meat waits three days for a word from us.
+sales/ticket-triage|The broken freezer must go before "when will my parcel come".
+sales/ticket-deflection|A delivery page answers the ten questions, so many people need not write.
+sales/canned-response|Ten good prepared texts save your people from typing the same thing all day.
+sales/first-response-time|Three days is far too long. Measure it separately for urgent cases.
-sales/commission|Pay for each sale does not bring a faster answer to the man.
-sales/spin-selling|These questions help to sell. This man already bought and needs help.
-sales/battle-card|A page about beating a rival does not repair a freezer.
=Improve our support for freezers: 120 requests a day, 3 people. Set up ticket triage with 3 levels: broken device, order problem, general question. The first response time for a broken device is one hour in working time. For ticket deflection, write a delivery page that answers the ten common questions. Write a canned response for each of them, at most 60 words, with a place for the name and the order number. A person reads each one before it goes out. Measure for 4 weeks and compare with today's three days.

finance|I want to buy an ice cream machine for my kiosk for 90,000 crowns. One ice cream sells for 45 and the mix with the cone costs me 15. Is it worth it?
+finance/variable-costs|Mix and cone cost 15 for each ice cream, so 30 crowns stay with you.
+finance/break-even-point|You need to know how many ice creams pay for power and cleaning.
+finance/payback-period|It tells you after how many months the 90,000 crowns are back.
+finance/scenario-planning|A rainy summer sells far less, so calculate a bad season too.
-finance/accounts-receivable|Kiosk customers pay at once. Nobody owes you money for an ice cream.
-finance/audit|Checking old books does not tell you if a new machine will pay.
-finance/deferred-revenue|You hand over the ice cream at once. Nobody pays months before.
=Check if an ice cream machine for 90,000 CZK pays off at my kiosk. The season has 5 months. Price 45 CZK, variable costs 15 CZK each, power and cleaning 3,000 CZK a month. Calculate the break-even point per month in pieces. Do scenario planning with 300, 600 and 1,000 ice creams a month, and give the payback period in season months for each. Show every formula. Check: at 100 pieces a month the result is zero. List what I forgot, for example VAT and repairs, and I will ask my accountant.

finance|The money from big customers comes to my carpentry shop after 70 days, or when I have called three times. But I must buy wood today. Eleven bills are open right now.
+finance/accounts-receivable|A list of the eleven open bills by age shows whom to call first.
+finance/payment-terms|A deposit and 14 days, agreed before the work, shorten the wait.
+finance/working-capital|It shows how much money you need to buy wood until customers pay.
-finance/depreciation|Spreading the price of a saw over years brings no money for wood.
-finance/ebitda|This number ignores when the money arrives, and that is your whole problem.
-finance/internal-rate-of-return|You are not choosing an investment. You are waiting for eleven payments.
=Help my carpentry shop get its money sooner. I attach 11 open bills with numbers instead of customer names. Make a table of accounts receivable by age: up to 30, 31 to 60 and over 60 days. Write 3 polite reminders, from friendly to firm. Suggest new payment terms for future orders: 40 percent before the start, the rest in 14 days. Calculate the working capital I need for 70 days if I spend 60,000 CZK a month on wood. Check: the table total equals all 11 bills. My accountant and a lawyer check the terms.

finance|We planned 400,000 crowns for the town festival and spent 520,000. On Monday the town council wants to know why. I have a box of receipts and the old plan.
+finance/budget|The old plan by item is what you must compare the receipts with.
+finance/variance-analysis|It explains the 120,000 crowns item by item: higher price, more pieces or not planned.
+analysis/waterfall-chart|One picture leads the council from 400,000 to 520,000 in clear steps.
-finance/compound-interest|No savings grow here. The festival simply cost more than planned.
-finance/markup|This is added to a cost to get a selling price. The council asks about spending.
-finance/hedging-finance|A deal against future prices cannot explain money that is already spent.
=Explain to the town council why the festival cost 520,000 CZK and not 400,000. I attach the budget with 12 items and a list of all receipts. Do a variance analysis per item: plan, real cost, difference, and the reason: price, amount or not planned. If you do not know the reason, write "ask", do not guess. Draw a waterfall chart from 400,000 to 520,000 with the 5 biggest differences and "other". Check: all differences add up to exactly 120,000. End with 3 lessons for next year on one page.

people|A new colleague comes to our accounting team on Monday. The last one sat alone for two weeks without a computer, and she left after a month.
+people/employee-onboarding|A plan for the first weeks replaces two lonely weeks without work.
+people/mentoring|One experienced colleague is there for small questions, so she does not sit alone.
+office/checklist|Computer, email, desk and keys must be ticked off before Monday.
-people/statute-of-limitations|Time limits for going to court do not help anybody to feel welcome.
-people/trademark|Protecting your company name has nothing to do with her first day.
-people/force-majeure|A missing computer is no flood or war. You can order it today.
=Plan the employee onboarding for a new accountant who starts on Monday. Write a checklist for this week: computer, email, access rights, desk, keys, each with a name and a day. Make a plan for week 1, week 2 and month 1, with one real task from day 2. Set up mentoring with Jana, 30 minutes a day in week 1, then once a week for 3 months. Add 4 questions for a short talk on days 5 and 30. Check: on Friday at noon every point is ticked.

people|There are usually 20 of us in the call centre, and six people left this year. The boss says young people are lazy. I want to know the real reason.
+people/employee-turnover|Six of 20 is 30 percent. Compare that with last year and similar companies.
+people/exit-interview|The people who leave can tell you why, if you ask in a safe way.
+people/company-culture|Maybe the way people treat each other pushes them out, not laziness.
-people/non-disclosure-agreement|A promise to keep secrets makes people silent. You want them to talk.
-people/indemnity|A promise to pay for a loss does not explain why six people went.
-people/power-of-attorney|Nobody has to sign legal papers in the name of somebody else here.
=Help me find out why people leave our call centre. Calculate the employee turnover: 6 of 20 this year, and compare it with last year. Write an exit interview with 8 open questions about pay, shifts, the boss and company culture. It is voluntary, HR leads it and not the direct boss, and we ask before we take notes. Report only reasons that at least 3 people named, without names. Do not explain anything by age. End with 3 changes that we can test in 3 months.

people|A freelancer will draw our logo and send our newsletter to 3,000 customers. We only agreed on the phone. What if she sells the picture to somebody else, or loses the addresses?
+people/intellectual-property|Without a written rule the logo may still belong to her, even after you pay.
+people/data-processing-agreement|She will handle 3,000 addresses for you, so the law asks for this contract.
+people/liability|You must agree who pays if the addresses get lost.
-people/severance-pay|She is not your employee, so there is no job to end with such money.
-people/span-of-control|How many people one boss leads does not matter with one freelancer.
-people/probation-period|This belongs to a job contract. She sells you a service.
=Prepare notes for our lawyer about a contract with a freelancer. She will design a logo for 15,000 CZK and send a newsletter to 3,000 customers who agreed to get it. List the points to agree on: who gets the intellectual property in the logo and when, if she may sell it again, the liability for lost data, and deadlines. Add a separate list for the data processing agreement: purpose, security, deletion after the job. Write 6 questions for the lawyer. Do not write final contract text. She gets no addresses before both contracts are signed.

teaching|My evening English class is quiet. I ask something, nobody speaks, and after one second I say the answer myself. Only Tomas talks. They are shy adults at level A2.
+teaching/wait-time|One second is too short. Five seconds give a shy adult time to build a sentence.
+teaching/think-pair-share|They try the answer with one neighbour first, so speaking up is less scary.
+teaching/role-play|Ordering in a cafe gives everybody a part, not only Tomas.
-teaching/summative-assessment|A final exam would make shy people even more afraid to open their mouth.
-teaching/distractor|Wrong options belong to tests with offered answers. You want people to speak.
-teaching/learning-management-system|Software for materials and marks does not break the silence in the room.
=Plan a 60 minute English class for 9 shy adults at level A2. Topic: ordering in a cafe. Use think-pair-share 3 times: 1 minute alone, 2 minutes in pairs, then the class. Mark every place where I must keep a wait time of 5 seconds, and tell me what to do in the silence. End with a role play in threes: waiter, guest, difficult guest, with cards and 8 useful sentences. Nobody has to speak in front of all. Check: each person speaks for at least 5 minutes, and Tomas not much more.

teaching|I show our 12 new shop assistants how to use the till. I talk for two hours about 40 functions, and the next day they know nothing. Some of them have worked in shops before.
+teaching/cognitive-load|40 functions in two hours are too many for any head.
+teaching/scaffolding-learning|First they work with a help card and a colleague, later without them.
+teaching/diagnostic-assessment|A short check at the start shows who already knows a till.
-teaching/socratic-questioning|Nobody can find the refund button by thinking about your clever questions.
-teaching/comprehensible-input|This is for learning a foreign language. They need to press the right keys.
-teaching/concept-map|A drawing of linked ideas does not train the hands to give a refund.
=Redesign my till training for 12 new shop assistants. Start with a diagnostic assessment: 5 small tasks at the till in 5 minutes, so I can make two groups. Lower the cognitive load: only the 8 functions they need each day, in 4 blocks of 20 minutes, and half of each block is practice. Plan the scaffolding: day 1 with a help card and a colleague, day 3 only the card, day 5 alone. Use training mode, no real money. Goal: on day 5 each person does 8 tasks with at most 1 mistake.

teaching|I need the final test for my course on working safely with forklifts. Last time everybody had 100 percent, because the longest answer was always the right one.
+teaching/multiple-choice-question|This is the kind of task you use, and each one must be written well.
+teaching/distractor|The wrong answers must sound possible and be as long as the right one.
+teaching/summative-assessment|The result decides who has passed, so the limit must be clear before.
-teaching/icebreaker|A game that helps new people talk does not make the final test fair.
-teaching/growth-mindset|Believing that you can learn is nice, but it does not repair guessable answers.
-teaching/microlearning|Very short lessons do not change the answers in your test.
=Write a summative assessment for my forklift safety course, 20 tasks, 30 minutes, using only the attached course text. Each multiple-choice question has 4 options and one right answer. Every distractor is a real mistake that drivers make and has a similar length to the right answer. Mix the positions. Give me the key with the page of the text. The limit is 18 of 20, and some points about life and health must all be right. A certified instructor checks everything, and a driving test follows. Try it on 5 people without the course: they should fail.

research|We make a new pillow. Does it help with back pain? I want to give it to 40 friends and ask them after a week if they feel better.
+research/control-group|Back pain often gets better by itself. People without the new pillow show how often.
+research/placebo|A normal pillow in the same cover shows what hope alone can do.
+research/primary-outcome|Choose one result before you start, such as pain from 0 to 10.
+people/informed-consent|Your friends must know what you test and that they can stop.
-research/bibliography|A list of books does not show if your pillow works.
-research/doi|This number identifies a published paper. You have not measured anything yet.
-research/primary-source|Old original documents help a historian. You need new measurements.
=Plan a fair test of our new pillow for 4 weeks. A computer puts people by chance into two groups. The control group gets a placebo: a normal pillow in the same cover. The primary outcome is pain from 0 to 10 after 4 weeks. Write a one page text for informed consent: purpose, data, risks, that some people get a normal pillow, and that anybody can stop at any time. A doctor and an ethics board check the plan before we start. Ask a statistician if 40 people are enough. Nobody stops a treatment for this test.

research|I measured if coffee makes students type faster. Nothing came out. Then I tried 20 other comparisons and one was great: women on Tuesdays. I want to publish that.
+research/p-hacking|With 20 tries, one great result by pure luck is no surprise.
+research/preregistration|Write down the Tuesday idea in public first, then test it on new students.
+research/study-limitations|Readers must learn that you made 21 comparisons and not only one.
-research/qualitative-research|You measured typing speed. Long talks would not show if Tuesday was luck.
-research/likert-scale|Agreeing or disagreeing in five steps does not measure how fast somebody types.
-research/meta-analysis|This joins the numbers of several studies. You have only one.
=Help me report my coffee study honestly. I had 60 students and one planned comparison: typing speed with and without coffee. It showed no clear difference. After that I made 20 more comparisons. Explain in 4 sentences why the result "women on Tuesdays" may come from p-hacking. Write the results part with all 21 comparisons in one table. Write the study limitations in 100 words. Then draft a preregistration for a new study that tests only the Tuesday idea with new students. Check: no sentence says that coffee works.

research|I want to ask the people in our home for seniors how they like the food and the activities. The boss wants numbers, but I also want to hear their stories. Many of them see badly.
+research/likert-scale|Five steps, from no agreement to full agreement, give the boss his numbers.
+research/qualitative-research|A few longer talks bring the stories that no number can tell.
+people/informed-consent|Each person must understand the talk and be free to say no.
-research/double-blind-study|Nobody gets a secret treatment here. You only ask about soup and singing.
-research/p-hacking|Trying many analyses until one looks good is cheating, not a way to listen.
-research/preprint|The boss needs a short report, not a paper put online for scientists.
=Help me ask 50 seniors in our home about food and activities. Write 8 short sentences with a Likert scale of 5 steps. I read them aloud, and a large print version is ready. Add qualitative research: talks of 20 minutes with 8 people and 4 open questions. Write a text for informed consent in simple words: it is voluntary, we store no names, and saying no changes nothing in their care. If somebody cannot decide alone, I ask their legal representative first, and I stop if the person does not want to talk. Report the numbers and 5 typical sentences that nobody can recognise.

making|My 3D prints come loose from the plate after ten minutes and I get plastic spaghetti. I am making a box with a lid, and the lid is so tight that I need a knife to open it.
+making/bed-adhesion|The first layer does not hold, so the box moves and becomes spaghetti.
+making/clearance|Lid and box have the same size. A small gap lets the lid slide.
+making/parametric-model|If the gap is one named number, you can try 0.2 or 0.3 mm quickly.
-making/torque|Nothing turns in a box with a lid. It only has to slide.
-making/breadboard|This holds wires and small electronic parts. Your box has no circuit.
-making/pull-up-resistor|It keeps an electric input stable. A tight lid is not electric.
=Help me print a PLA box, 80 x 60 x 40 mm, with a lid. First, bed adhesion: give me a list of 5 checks in the right order, from cleaning the cold plate to the height of the first layer. Second, make a parametric model in OpenSCAD with length, width, height, wall and clearance as named values at the top. Start with a clearance of 0.3 mm on each side. I first print small test pieces with 0.2, 0.3 and 0.4 mm. Check: the lid opens with two fingers and does not fall off.

making|I want to open the small door of my chicken house each morning with an Arduino and a little motor. The door is a light flap. My push button sometimes acts as if a ghost pressed it.
+making/servo-motor|It turns the flap to 90 degrees and holds it there, without extra switches.
+making/pull-up-resistor|The open input picks up noise. This keeps it calm until you press.
+making/common-ground|Motor and Arduino have two supplies, so their minus sides must be joined.
+making/torque|You must know if the little motor is strong enough to lift the flap.
-making/voltage-divider|The button is only on or off. No part of a voltage is needed.
-making/infill|This is the inside of a 3D print. Nothing is printed here.
-making/overhang|This is a problem of shapes in 3D printing. Your flap needs a motor.
=Plan an Arduino door for my chicken house. The flap weighs 150 g and is 20 cm long. Calculate the torque needed to lift it and choose a servo motor with twice as much. Give the motor its own 5 V supply and connect a common ground with the Arduino. Use the internal pull-up resistor for the button. Open at 7:00 with a clock module, and move slowly, so that no chicken gets hurt. Show the wiring as a table and give me the code. Test: 50 times open and close without a chicken inside, and no false press in one hour.

making|I made a lamp from an LED strip on a test board with loose wires. It falls apart when I touch it. I want to give five of them to friends, and in the evening the light should be softer.
+making/soldering|Fixed metal joints do not fall apart when a friend moves the lamp.
+making/pulse-width-modulation|Switching the strip on and off very fast makes the light look softer.
+making/bill-of-materials|For five lamps you need a full list with numbers and prices.
+making/short-circuit|Two touching wires can get very hot in a gift, so test for it.
-making/servo-motor|Nothing has to move to an angle. The lamp only shines.
-making/gear-ratio|There are no toothed wheels in a lamp with an LED strip.
-making/overhang|This is a problem in 3D printing. Your lamp is wires and a strip.
=Turn my test lamp into 5 gifts. It has a 5 V LED strip (1 A) and an Arduino. Use only a ready made, certified 5 V supply for 2 A, add a fuse on the 5 V side, and do no work at 230 V. Dim the strip with pulse-width modulation in 3 steps through a transistor. Write a bill of materials for 5 lamps with prices, at most 400 CZK each. Explain the soldering in 8 steps, unplugged and with fresh air. Before I first switch on each lamp, I test for a short circuit with a meter. Somebody with experience checks all five.

interior|Our narrow hall has dark red walls and I want them light. Last time the red came through the white. The children touch the lower half with dirty hands and bump into it with their bikes.
+interior/primer|A blocking first coat keeps the red from coming through the light paint.
+interior/paint-sheen|A flat matte wall keeps every finger mark. A satin one can be wiped.
+interior/wainscoting|Panels on the lower half take the hits from bikes and dirty hands.
-interior/rough-in|Pipes and cables in open walls are not part of a painting job.
-interior/work-triangle|This plans the sink, cooker and fridge. Your hall has none of them.
-interior/thermal-bridge|A cold spot in the wall is not why the red shines through.
=Plan the painting of our hall: 6 m long, 1.2 m wide, walls 2.6 m high, now dark red. First tell me how to find out if the old paint contains lead, and to call a specialist if it does. Then choose a primer that blocks strong colors. Name a paint sheen that I can wipe with a wet cloth. Add wainscoting up to 1 m, at most 15 mm thick, because the hall is narrow. Give litres, prices and drying times. Check: after a test square of 50 x 50 cm no red is visible in daylight.

interior|We live in one room of 32 square metres. I work there, my son sleeps there and we all eat there. To get to the balcony everybody walks behind my chair. Things lie everywhere.
+interior/zoning|Work, sleep and food each need their own part of the room.
+interior/traffic-flow|The way to the balcony must not go behind your chair.
+interior/built-in-furniture|A bed with cupboards made for one wall gives the things a place.
-interior/open-plan-layout|You already have one room without walls. That is the problem.
-interior/kitchen-island|A big block in the middle takes space and stands in everybody's way.
-interior/mid-century-modern|Thin wooden legs are a style. They give your son no quiet corner.
=Plan our room of 8 x 4 m for 3 people. The door is in one short wall and the balcony is in the other. Do the zoning for work, sleep and food, and give the size of each part. Improve the traffic flow: a free path of 90 cm from the door to the balcony that does not pass behind my chair. Suggest built-in furniture for one long wall: a bed and 4 m of cupboards, fixed by a carpenter. Draw 2 versions with sizes, each under 80,000 CZK. Check: nothing blocks the door, balcony or heater.

interior|The builder finishes our bathroom on Friday and wants the last 40,000 crowns. The filling between the tiles crumbles, one door scratches the floor, and in the mirror my face looks green.
+interior/punch-list|Write down every fault with a date before the last money goes out.
+interior/grout|This is the filling that crumbles, and water can get behind the tiles.
+interior/color-rendering-index|A low number can make skin look green. Ask for 90 or more.
-interior/accent-wall|One wall in another color does not repair faults in a new bathroom.
-interior/scandinavian-style|White walls and light wood do not stop the filling from crumbling.
-interior/60-30-10-rule|Sharing out colors does not help. The lamp shows them wrongly.
=Help me check our new bathroom before Friday. Make a punch list as a table: place, fault, photo number, who repairs it, date. Start with three: crumbling grout, the door that scratches the floor, and the green light. Ask for a lamp with a color rendering index of at least 90 that is made for bathrooms and is fitted by an electrician. Add 15 more points to check. Write a polite message to the builder: we want the repairs before we pay the last 40,000 CZK. A lawyer checks first if our contract allows this.

cooking|My chicken breast is always dry. I am afraid of raw meat, so I leave it in the pan for half an hour. When I cut it, a lake runs out on the board.
+cooking/brine|Half an hour in salt water helps the lean meat to stay juicy.
+cooking/internal-temperature|A thermometer tells you when it is safe, so you need not guess.
+cooking/resting|Five minutes of waiting before you cut keep more of the lake inside.
-cooking/al-dente|Firm in the middle is for pasta. Chicken must be cooked through.
-cooking/proofing|Only yeast dough has to rise. There is no dough in this pan.
-cooking/roux|Flour and fat make a sauce thick. The meat stays just as dry.
=Give me a recipe for 2 chicken breasts of 180 g for 2 people. Start with a brine: 500 ml cold water and 25 g salt, 30 minutes in the fridge, then dry the meat and throw the water away. Give the heat and minutes for each side in a pan. The internal temperature must reach 74 C in the thickest part, measured with a thermometer. If it is lower, I cook on. Then 5 minutes of resting on a clean plate. Remind me to wash hands, knife and board. Check: both pieces reach 74 C, because color alone does not show if chicken is safe.

cooking|My bread is flat and hard like a brick. I take 500 g of flour, some water and some yeast, always by feeling. I mix it for a minute and put it straight into the oven.
+cooking/kneading|One minute is too short. Ten minutes make the dough smooth and stretchy.
+cooking/proofing|The yeast needs time to fill the dough with gas before the oven.
+cooking/baker-s-percentage|65 percent water means 325 g for 500 g of flour, so no more guessing.
-cooking/blanching|A short bath in boiling water is for vegetables, not for a loaf.
-cooking/deglazing|You bake bread. There are no brown bits in a pan for a sauce.
-cooking/emulsion|Mixing oil and water into a smooth sauce does not make bread rise.
=Write a recipe for one simple loaf with 500 g of flour. Give all amounts in grams and as baker's percentage: water 65, salt 2, dry yeast 1. Explain kneading by hand for 10 minutes and how the dough should feel. Give two times for proofing at 24 C: about 60 minutes in the bowl and 40 minutes in the form, and show me the finger test. Add oven heat and minutes. Check: the middle of the loaf reaches 96 C and it sounds hollow. Tell me what to change if it is still flat.

cooking|I cook a vegetable curry for 6 guests on Saturday and it always ends in panic. Some carrots are raw, others are mush, because I cut them as it comes. It tastes only hot and nothing else.
+cooking/mise-en-place|Everything is cut, measured and in bowls before the pan gets hot.
+cooking/julienne|Carrots in equal thin sticks are all ready at the same moment.
+cooking/flavor-profile|Sour, salty, sweet and fresh must stand next to hot.
-cooking/kneading|There is no dough in a curry that you could press and fold.
-cooking/resting|Waiting before you cut is for cooked meat. Your curry has only vegetables.
-cooking/baker-s-percentage|This is a way to write bread recipes by the weight of flour.
=Write a recipe for a vegetable curry with coconut milk for 6 people, ready in 50 minutes. Begin with a mise en place list: each item, grams, cut and bowl number. Cut carrots and peppers in julienne, 3 mm thick, and tell me in which order and how many minutes everything cooks. Describe the flavor profile: hot 2 of 5, plus lime, salt, a little sugar and fresh herbs, and when I taste it. Remind me to ask all guests about allergies by Thursday. Check: no carrot is raw or mushy, and nothing is cut after the pan is hot.

fitness|My half marathon is in six weeks. I always start like a rocket and walk the last 5 km. In the week before the race I train the most, to be sure.
+fitness/taper|Hard training in the last week makes you tired at the start. Do less.
+fitness/negative-split|A calm first half leaves you legs for the last 5 km.
+fitness/tempo-run|Twenty hard but steady minutes teach you a speed you can hold.
-fitness/one-rep-max|The heaviest weight you can lift once does not help after 16 km.
-fitness/hypertrophy|Bigger muscles are not what you miss. You start too fast.
-fitness/superset|Two gym exercises without a break do not teach you to start slowly.
=Make a 6 week plan for my half marathon. I run 35 km a week in 4 runs. My goal is 2:10 hours. Add one tempo run a week, from 20 up to 30 minutes. Plan a taper for the last 2 weeks: 30 percent less, then 50 percent less. Give me a race plan with a negative split: minutes per km for each 5 km, first half 1 minute slower than the second. Check: the times add up to 2:10. With chest pain I stop and call 112. With an injury I see a doctor.

fitness|I sit at a computer all day. I want to exercise at home for 20 minutes, without buying anything. When I squat, I get only halfway down, and my shoulders are stiff.
+fitness/bodyweight-training|Squats and push-ups at a table need no machine and no money.
+fitness/range-of-motion|You get only halfway down, so train to move a little deeper each week.
+fitness/circuit-training|Five exercises one after another fit into 20 minutes.
-fitness/taper|Doing less before a race makes no sense. You have no race and just begin.
-fitness/lactate-threshold|This is a number for trained runners and cyclists, not for your first squats.
-fitness/negative-split|A faster second half is a plan for a race, not for stiff shoulders.
=Make a 6 week plan of bodyweight training at home, 3 days a week, 20 minutes, no equipment. I am 38, healthy and a beginner. Start with 3 easy minutes. Then circuit training: 5 exercises, 40 seconds each, 20 seconds of break, 3 rounds. Include 2 exercises for a better range of motion in hips and shoulders, and an easier version of each exercise. I go only as deep as I can without pain. Test in weeks 1, 3 and 6: how deep I squat on a side photo. If something hurts, I stop and ask a doctor or physiotherapist.

fitness|I ride my bike four times a week, and every ride is as hard as I can. My legs are heavy all the time. For two months I have been getting slower, not faster.
+fitness/heart-rate-zones|They make sure that an easy ride is really easy, not half hard.
+fitness/active-recovery|A slow half hour on flat roads moves heavy legs without tiring them.
+fitness/deload|One planned easy week gives your body time to repair itself.
-fitness/personal-best|Chasing a new record on each ride is what made you so tired.
-fitness/one-rep-max|The heaviest single lift in the gym does not explain slow, heavy legs.
-fitness/bodyweight-training|Adding push-ups and squats gives tired legs even more work.
=Change my cycling plan for 8 weeks. I ride 4 times a week, 6 hours, always hard. Week 1 is a deload: half the hours, all easy. From week 2, use heart rate zones: 2 easy rides in zone 2, 1 hard ride, and 1 active recovery ride of 30 minutes in zone 1. Repeat the easy week in week 5. Explain how I find my zones without a hard test. Check: at the same pulse, I ride the same 10 km loop faster in week 8 than in week 2. I have been tired for two months, so I see a doctor first.
`;
export const SCENES = LINES.trim().split(/\n\n+/).map((block) => {
  const [first, ...rest] = block.split("\n"), [area, vague] = first.split("|"), of = (sign) => rest.filter((l) => l[0] === sign).map((l) => l.slice(1));
  // The beginning of the request names the scene in the saved progress.
  return { key: `${area}/${vague.slice(0, 40)}`, area, vague, good: of("+").map((l) => l.split("|")), bad: of("-").map((l) => l.split("|")), better: of("=")[0] };
});

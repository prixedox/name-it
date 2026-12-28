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
-visuals/chromatic-aberration|Coloured edges are only a lens effect. The forest would stay slow.
=My forest has 5000 trees and runs at 18 fps from the hill. Set up level of detail with 3 models: full up to 20 m, half up to 60 m, simple up to 150 m. Behind that use a billboard. Group the same trees to stay under 300 draw calls per picture. Goal: 60 fps from the hill, and no visible change within 20 m.

visuals|I am making a small retro game about a gardener. I draw everything by hand in tiny 16 x 16 pictures. The drawings do not fit together, the ground has ugly borders and I do not know how to store the walking pictures.
+visuals/color-palette|One small set of colours makes separate drawings look like one game.
+visuals/tileset|Ground pieces drawn to fit each other remove the ugly borders.
+visuals/sprite-sheet|All walking pictures sit in one file, in equal boxes and the right order.
-visuals/subsurface-scattering|Light inside skin or wax belongs to realistic 3D, not to tiny flat drawings.
-visuals/light-baking|There are no 3D lights here. Shadows are drawn by hand.
-visuals/ambient-occlusion|Soft shadows in 3D corners do not exist in flat 16 x 16 drawings.
=Help me plan the art for a retro gardener game at 16 x 16 pixels. Suggest one color palette of 16 colours with codes. List the pieces of a grass and soil tileset, including edges and corners, 20 at most. Describe a sprite sheet for walking: 4 directions, 4 frames each. Then tell me how to check that the pieces join without visible borders.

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
=Clean up the page of my yoga studio. Keep the texts and the colours. Use a type scale with only 4 sizes: 14, 18, 24 and 40 px. Double the white space between sections to 80 px. Use proximity: each price sits 8 px from its class and 32 px from the next one. Test: a new visitor finds the price of the Monday class within 5 seconds.

look|Make a night version of my reading app. I tried a black background with pure white text and it hurts my eyes. The strong blue buttons seem to shine, and the grey notes cannot be read.
+look/dark-mode|The night version needs its own set of colours, not only a black background.
+look/contrast-ratio|A number shows if text is too strong or the grey notes are too weak.
+look/saturation|The strong blue shines on a dark background, so it needs a calmer version.
-look/kerning|The space between two letters does not make white text softer.
-look/masonry-layout|Boxes of different heights are for photo walls, not for reading at night.
-look/full-bleed-image|A photo over the whole screen would only disturb the reader.
=Design a dark mode for my reading app. Use a very dark grey background, not pure black, and soft white text. Every text, also the grey notes, needs a contrast ratio of at least 4.5 to 1. Lower the saturation of the blue buttons by about 30 percent. Give me a table: day colour, night colour, ratio. I will check it in a dark room for 10 minutes.

look|My monthly report has a table with 12 prices in a column. The digits do not stand under each other, every line is thick and each row has another colour. My boss cannot compare anything.
+look/tabular-figures|Every digit gets the same width, so the prices stand exactly under each other.
+look/font-weight|If only the total is thick, the boss sees it first.
+look/neutral-palette|Quiet greys replace 12 row colours that mean nothing.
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
-image/monochrome|The warm gold colour sells the honey. In grey it could be anything.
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
=Make me a plan for 500 Spanish travel words in 10 weeks, 15 minutes a day. Give me 50 new words a week, each as a Spanish and Czech flashcard. Use spaced repetition: repeat after 1, 3, 7 and 21 days. Every day starts with retrieval practice: I say the word before I turn the card. Test me every Sunday on 40 old words. Goal: 32 right.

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
-interior/accent-wall|One wall in a strong colour does not stop two people from colliding.
=Suggest 2 layouts for our kitchen, 3 x 3 m, photos attached. Draw each floor plan to scale. Keep the work triangle under 6 m. Leave a clearance of at least 110 cm where two people work. We may open the living room side, but it could be a load-bearing wall, so a structural engineer decides first. An expert also checks it for pipes and cables. List all widths, so I can check them with tape on the floor.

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
`;
export const SCENES = LINES.trim().split(/\n\n+/).map((block) => {
  const [first, ...rest] = block.split("\n"), [area, vague] = first.split("|"), of = (sign) => rest.filter((l) => l[0] === sign).map((l) => l.slice(1));
  // The beginning of the request names the scene in the saved progress.
  return { key: `${area}/${vague.slice(0, 40)}`, area, vague, good: of("+").map((l) => l.split("|")), bad: of("-").map((l) => l.split("|")), better: of("=")[0] };
});

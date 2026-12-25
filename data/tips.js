// Term|vague prompt it replaces|common mistake. One line for every word from the more-*.js files.
export default `
System prompt|Make the bot behave well.|It guides the model, but it is no lock. Do not put passwords or secrets in it.
Role prompting|Review my taxes.|A role sets the point of view, not the knowledge. It does not make the facts right.
Zero-shot prompt|Sort these emails.|If the results have the wrong shape, add examples instead of longer instructions.
Chain of thought|Think harder.|Models with built-in thinking do this alone. There, a clear goal helps more than "step by step".
Prompt chaining|Write the whole article at once.|An error in step one travels through all the others. Check the early steps.
Prompt template|Write it like last time.|Fixed parts grow old. Read the template again when the results get worse.
Delimiter|Here is the email, do what is needed.|Tags make data easier to tell apart, but they do not stop a hostile text by themselves.
Token|Make it cheaper.|Tokens are not words. Czech text usually needs more of them than English.
Knowledge cutoff|What is the newest version?|The model may not know that its knowledge is old. Ask it to search.
Counterexample|Is my rule good?|Ask for one that can really happen, not for a trick with impossible numbers.
Negative example|Do not write boring headlines.|Show the good version beside it. A bad example alone can be copied.
Iteration|Try again, I do not like it.|Change one thing at a time, or you will not know what helped.
Open question|Is anything unclear?|Without a suggested default, every question stops the work.
Assumption|Just start, you know what I mean.|Only the ones that would change the plan matter. A list of twenty hides them.
Devil's advocate|What do you think of my plan?|It argues against you on purpose. That is not its real verdict, so ask for that separately.
First principles|Think outside the box.|It is slow. For common problems, a proven solution is usually better.
Confidence level|Are you sure?|The model can be confidently wrong. Ask what the confidence rests on.
Distillation|Make it shorter.|Exceptions and numbers get lost first. Say which must stay.
Tie-breaker|Make it short but complete.|Two wishes against each other need a winner, or the AI picks one silently.
Slash command|Do the usual thing.|Good for what you start yourself. For something that must happen always, use a hook.
Auto memory|Remember everything.|Old notes mislead. Check them from time to time and delete the wrong ones.
Sandbox|Be careful with this script.|Check what is closed: files, network, or both.
Human in the loop|Send the refunds, but be careful.|If you must approve everything, you stop reading. Ask only for steps you cannot take back.
Parallel agents|Do it all faster.|Two agents in one file overwrite each other. Split by files, not by ideas.
Agent loop|Keep trying until it works.|Without a limit it can go round and round, and even weaken the test to pass.
Tool use|Connect the AI to our system.|Too many similar tools confuse the model. Say when to use each.
Checkpoint|Be careful, do not break it.|Undo in the tool may not cover shell commands. Git covers only committed files.
Commit|Save the changes.|Look at the list of files first, so that no secret gets in.
Branch|Try it, but keep the old one.|The longer it lives alone, the harder the merge.
Pull request|Send me the code.|Nobody reads 2,000 lines well. Keep it small.
Merge conflict|Fix the Git error.|Taking "mine" everywhere silently deletes the work of others.
Gitignore|Do not upload junk.|It does not remove files that are already in Git. A leaked key must be replaced.
Dry run|Clean up the folder.|Check that the tool really has a test mode, before you trust it.
Effort level|Do it properly.|More thinking does not replace missing information.
Stop condition|Work on it until it is done.|"Done" without a check means that the AI decides for itself.
Vibe coding|Build me an app.|Fine for toys. With accounts, payments or other people's data, somebody must read the code.
Slop|Make it sound less like AI.|Name the exact patterns to remove. "Less AI" is vague too.
Overengineering|Make it professional and flexible.|"Flexible" and "for the future" are the words that invite it.
Plugin|Add more features to Claude.|It runs with your permissions. Look at who made it.
RAG|Let the bot know our documents.|When search finds the wrong page, the answer is wrong too. Test the search alone first.
Embedding|Find similar tickets.|Similar is not the same: "with refund" and "without refund" lie close together.
Vector database|We need a database for AI.|For a few thousand texts, your present database is often enough.
Chunking|Split the documents.|A piece without its heading loses its meaning.
Evals|Check if the bot is good.|Use real questions, including those that failed. Easy ones always pass.
Streaming|Make the answer faster.|The total time stays the same. It only feels faster.
Guardrails|Make the bot safe.|Test both sides: too strict a bot refuses normal questions.
Fallback|It must always work.|Try it on purpose. A backup nobody has tested often fails too.
Inference|How much will the AI cost?|Count output separately: it is usually more expensive than input.
Citation|Add sources.|Open a few. A link can exist and still not support the sentence.
Conversation memory|Let it remember the customer.|What is stored about people is personal data. Let them see and delete it.
Escalation|Send hard questions to a person.|Pass on the whole story, or the customer must tell it again.
Data leakage|Is the bot secure?|Limit the data before it reaches the model. An instruction "do not tell" is not enough.
Classification|Sort the messages.|Without a group "other", odd cases land in a wrong one.
Entity extraction|Get the info from these emails.|Say what to do when a value is missing, or the model may invent it.
Anticipation|Make the attack feel stronger.|On jumping or dodging it feels like delay. Use it for heavy moves.
Follow-through|Make the character less stiff.|Let it move after control has returned, so that it does not slow the player.
Recoil|Make the gun feel powerful.|Say if the aim really moves or only the picture does.
Muzzle flash|Make shooting look better.|A long or bright one hides the target. Two or three frames are enough.
Hit flash|Show that the enemy was hit.|Fast repeated flashes can be dangerous for people with photosensitive epilepsy.
Hit reaction|Enemies should feel the hits.|If every bullet interrupts, the enemy can never act.
Ragdoll|Make death more realistic.|Bodies can shake or fly off. Limit the force and freeze them later.
Acceleration curve|Movement feels bad.|Too long a start feels like ice, none at all feels like a cursor.
Air control|Jumping feels wrong.|Full control removes the risk of a jump, none makes it unfair.
Dash|Add a quick move.|Decide if it passes through enemies and bullets. That changes the whole fight.
Double jump|Let the player jump higher.|Check your old levels: walls may no longer stop anybody.
Wall slide|Let the player use walls.|Do not start it when the player only brushes the wall while going up.
Aim assist|Aiming with a controller is too hard.|If the player notices it, it is too strong.
Dead zone (stick)|The character moves alone.|If you do not rescale the rest, slow walking becomes impossible.
Cooldown|Do not let them spam the shield.|Show when it is ready, or players press blindly.
Attack windup|The boss is unfair.|Reaction takes about a quarter of a second, so shorter warnings must be learned by heart.
Combo|Add cooler attacks.|If the time window is too short, only experts see the last hit.
Slow motion|Make it epic.|Say whether music and menus slow down too. Used often, it loses its effect.
Look-ahead camera|Show more of the way.|Quick turns make it swing. Let it wait a moment before moving over.
Input lag|The game feels slow.|The TV may add much of it. Test in game mode too.
Game mechanic|Add something fun.|One used in five ways beats five used once.
Meta progression|Give players a reason to return.|If upgrades make the game beatable only later, the first runs feel pointless.
Roguelike|Make it replayable.|Random rooms alone are not variety. The choices must differ too.
Permadeath|Make it more tense.|Losing ten hours to an unclear death makes people quit.
Procedural generation|Make endless levels.|A thousand random caves can feel like one. Test that each can be finished.
Loot table|Chests should give good stuff.|1% does not mean once in 100: about a third of players still have nothing after 100 tries.
Skill tree|Add upgrades.|Nodes such as "+2% damage" are not decisions.
Build variety|Balance the items.|If one item is in all winning sets, the rest is decoration.
Power curve|Balance the levels.|Compare player and enemy together. One line alone says nothing.
Snowballing|The game is decided too early.|Remove all of it, and good play stops being rewarded.
Rubber banding|Keep the race exciting.|When players notice, their own driving stops mattering to them.
Fail state|Make it possible to lose.|The way back should be short, or people quit instead of trying again.
Win condition|Add an ending.|Players must know it at the start, not discover it at the end.
Player agency|Make choices matter.|A choice whose result nobody sees feels like no choice.
Meaningful choice|Add more upgrades.|If one option is always better, it is a test and not a choice.
Flow state|Make it addictive.|It needs clear goals and quick feedback, not only the right difficulty.
Pacing|The level is boring.|Tension without breaks gets as dull as calm.
Environmental storytelling|Tell the story better.|Never put facts needed for progress only in the scenery.
Backtracking|The level feels long.|Going back is fine when something on the way has changed.
Metroidvania|Make a big connected map.|Players forget old doors. Mark them on the map.
Idle game|Make a game that plays itself.|There must still be decisions, or nobody returns after two days.
Playtest|Ask friends if they like it.|Watch what they do. Friends will say that it is great.
Normal map|Make the rock more detailed.|The outline stays flat, so it does not work on edges seen from the side.
PBR material|Make it look like real copper.|Do not paint shadows into the colour. Light comes from the engine.
Roughness|Make it less shiny.|One value for the whole surface looks like plastic. Vary it.
Light baking|Make the lights faster.|Baked light does not react to moving objects or to day and night.
Fog|Hide the end of the map.|If it starts too near, the scene goes grey and flat.
Vignette|Make it more cinematic.|Strong corners hide enemies and text.
Motion blur|Make it feel fast.|It makes some people sick. Always add a switch.
Anti-aliasing|The edges look ugly.|Some methods blur the picture or leave ghosts behind moving things.
Cel shading|Make it look like a cartoon.|Flat light alone is not enough. Textures and outlines must fit too.
Pixel art|Make a retro mushroom.|AI tools often draw uneven pixels. Reduce to the real grid and check.
Color palette|Use nice colours.|Check that enemies and background differ in brightness too, not only in colour.
Sprite sheet|Put the pictures together.|Without gaps, a line of the next frame can shine through.
Tileset|Draw a forest map.|Test edges and corners first. That is where seams appear.
Particle system|Add some fire.|Big transparent particles over each other slow the game more than many tiny ones.
Decal|Add damage to walls.|Without a limit they pile up and slow the game.
Focal point|Players do not see the door.|Two of them compete. One per view.
Readability|The fight is a mess.|Test on a small screen and in black and white.
Dropdown|Let the user choose a country.|For two to five options, show them all at once.
Combobox|Make the long list easier.|Say if people may enter something that is not on the list.
Tooltip|Explain the icons.|On phones there is no mouse to hover with. Important text must be visible.
Popover|Show more info on click.|Think of closing: Esc, a click outside, and where the focus returns.
Side panel|Show the detail without leaving.|For long work, a full page with its own address is better.
Bottom sheet|Show the options on mobile.|Swiping down must not throw away a filled form.
Tabs|Put more on the page.|Do not hide in them what people need to compare.
Breadcrumbs|Help people find the way.|They show the place in the site, not the path the visitor took.
Badge|Show that there is something new.|If everything has one, nobody looks any more.
Carousel|Show all our offers on top.|Few people go past the first picture. Put the important thing there.
Hero section|Make the top look great.|A big photo with "Welcome" says nothing. Say what the visitor gets.
Card|Make the list nicer.|For comparing many items by numbers, a table is better.
Navigation bar|Make the menu clearer.|Use the words of customers, not names of your departments.
Hamburger menu|Make the menu fit on mobile.|What is hidden is used less. Keep the main actions visible.
Stepper|The form is too long.|First remove fields. Splitting a bad form does not make it better.
Progress bar|Show that it is loading.|One that stands at 99% for a minute destroys trust.
Spinner|Add loading.|For very short waits it only flickers. Show it after a moment.
Toggle switch|Add a setting.|It must work at once. If there is a Save button, use a checkbox.
Radio button|Let them pick the delivery.|One option only. For several at once, use checkboxes.
Placeholder text|Explain what to write in the field.|It disappears once you type, so it cannot replace the label.
Confirmation dialog|Prevent mistakes.|If it comes often, people click yes without reading. Undo is better.
Command palette|Make it faster for power users.|It is an addition. New users will not find it.
Infinite scroll|Show more posts.|The footer cannot be reached, and Back often loses the place.
Data table|Show the invoices nicely.|Say what happens on a phone: fewer columns, or sideways scrolling.
Bulk action|Let me edit more things.|Say if "select all" means this page or all 4,000 rows.
Drag and drop|Make it easy to reorder.|It needs another way too, for keyboard and for shaky hands.
Focus state|Remove the ugly blue frame.|That frame is what keyboard users see. Restyle it, never delete it.
Disabled state|Block the button.|A grey button that does not say why leaves people stuck.
Hover state|Make it feel alive.|Nothing may be available only on hover, because phones have none.
Touch target|The buttons are hard to hit.|The area can be larger than the icon you see.
Alignment|Make it tidier.|Sometimes the numbers are right, but the eye sees it off. Round shapes need a small shift.
Proximity|It is hard to know what belongs together.|Equal gaps everywhere group nothing.
Serif|Use an elegant font.|Very thin strokes disappear at small sizes on screens.
Sans-serif|Use a modern font.|Check I, l, 1 and Czech accents before you choose.
Monospace|Make it look technical.|Long text in it is tiring to read.
Font pairing|Choose nice fonts.|Two that are almost the same look like a mistake.
Font weight|Make it stand out.|If half of the page is bold, nothing is.
Letter spacing|Make the title elegant.|Do not stretch normal lowercase text much. Very small text can take a little extra space.
Line length|The article is hard to read.|Set it in characters, not in pixels, so it grows with the font.
Hue|Change the colour a little.|Equal lightness numbers do not look equally light: yellow looks brighter than blue.
Saturation|The colours are too much.|Lower it on large areas and keep it on small ones.
Complementary colors|Use colours that fit together.|In equal amounts they fight. Let one lead.
Neutral palette|Use some greys.|A slight tint of your main colour makes greys belong to the page.
Gradient|Make the background less boring.|A purple to blue one is now a cliché of AI-made pages. Choose colours from your own brand.
Dark mode|Make it black.|Do not only invert. Shadows vanish and strong colours glare.
Border radius|Make it softer.|The inner corner must be smaller than the outer one, or it looks wrong.
Skeuomorphism|Make it look real.|Details that look usable but do nothing mislead people.
Glassmorphism|Make it look like Apple.|Text over a changing background can become unreadable.
Brutalism|Make it different.|Raw looks are fine, but links and forms must still work normally.
Minimalism|Make it clean.|Do not remove labels people need. Fewer things, not less help.
Editorial layout|Make it look like a magazine.|It needs good photos and real text. With filler it falls apart.
Bento grid|Show our features nicely.|Tiles without real content are the usual AI look. Fill each with something true.
Above the fold|Put everything on top.|Screens differ, so say the size. And people do scroll.
Iconography|Add some icons.|Few are understood without a label.
Visual weight|The page looks lopsided.|Colour and darkness weigh too, not only size.
Mood board|Give me some inspiration.|Write what to take from each picture, or everyone sees something else.
Style guide|Keep it consistent.|Rules without examples are read differently by everyone.
Props|Make the button reusable.|Ten switches on one button mean it should be two buttons.
Side effect|It runs too many times.|Every timer or subscription you start must also be ended.
Re-render|The page is slow when I type.|Measure first. Most of them are harmless.
Controlled input|The field behaves strangely.|Formatting while the person types can make the cursor jump.
Client-side routing|Switch pages without loading.|Browsers no longer handle focus and scroll for you. You must do it.
Single-page application|Make it modern, like an app.|For mostly text, plain pages are faster and simpler.
Static site generation|Make the blog fast.|Content is as old as the last build.
Flexbox|Put them next to each other.|By default an item does not get narrower than its longest word. That is a usual cause of overflow.
CSS grid|Make a nice gallery.|The order on screen can differ from the order for the keyboard.
Media query|Fix it on mobile.|Set the limit where your layout breaks, not by phone models.
Specificity|My style does not work.|Each !important makes the next fix harder.
Z-index|Put the menu on top.|A higher number does not help when the parent itself lies lower.
Overflow|The text goes out of the box.|Hiding it can cut off the important part, and shadows and menus too.
Event bubbling|Clicking does two things.|Stopping the event can break others who wait for it, such as closing a menu.
Asynchronous code|Make it load faster.|Say what happens when one of several requests fails.
Local storage|Remember the user's settings.|Any script on the page can read it, so no passwords or tokens.
Progressive web app|Make the website an app.|iPhone supports less than Android. Check your features first.
Bundle|The site loads slowly.|One large library is often the whole problem.
ARIA label|Make it accessible.|A real button with visible text needs none. A wrong label is worse than nothing.
Alt text|Add descriptions to the photos.|Do not start with "Picture of". For decoration leave it empty.
Internationalization|Translate the site.|Czech has more plural forms than English, and texts get longer.
TypeScript type|Describe the order in code.|The type "any" switches the check off quietly.
Native app|Make an app for it.|You take on store reviews, updates and two systems for years.
Cross-platform|Make it for iPhone and Android.|Test on real phones of both kinds. They differ in back button, fonts and permissions.
Push notification|Remind the users.|One useless message, and people switch off all of them.
Permission prompt|Ask for location.|On iPhone you usually get one chance. Explain first, then ask.
Safe area|The button is hidden at the bottom.|Backgrounds should reach the edge, only controls must stay inside.
Tab bar (mobile)|Add a menu to the app.|It is for places, not for actions such as "Delete".
Swipe gesture|Make it quick to archive.|Nobody can see it. The same action must exist elsewhere.
Pull to refresh|Let them reload.|Do not make it the only way to get new data.
App lifecycle|The app loses my text.|The system may close it without warning. Save while the person types and when the app goes to the background.
Splash screen|Add an intro with our logo.|An artificial delay only makes people wait.
Cold start|The app opens slowly.|Measure on an old phone, not on yours.
In-app purchase|Add payments.|The stores have rules on digital goods and take a share. Read them before you build.
App store listing|Describe the app.|Most people read only the first lines and see the first two pictures.
App store optimization|Get more downloads.|Repeating keywords in the text for Apple brings nothing. The title counts the most.
Beta testing|Let some people try it.|Give them tasks and a date, or you hear nothing.
Crash report|The app crashes, fix it.|Send the whole text. The last line alone rarely shows the cause.
Battery drain|The app eats the battery.|Test for an hour with the screen off. That is where it hides.
Biometric login|Let them sign in with a face.|There must always be another way in.
Staged rollout|Release it carefully.|Stopping does not take the version back from those who already have it.
REST API|Make an API for bookings.|Do not return 200 with an error inside.
GraphQL|Make a modern API.|One innocent query can load half of the database. Set limits.
WebSocket|Make the chat live.|Connections drop all the time. Plan the return, not only the start.
Polling|Keep the data fresh.|A thousand open tabs asking every second is an attack on yourself.
Status code|Return an error.|401 means "I do not know you", 403 means "I know you, but no".
Middleware|Add logging everywhere.|Order matters: what stands after sign-in does not see refused visitors.
CORS|Turn off that browser error.|The browser blocks other sites from reading answers by default, and CORS makes exceptions. It does not protect your API from other programs.
Session|Keep them signed in.|End all of them when the password changes.
Microservice|Split the system so it scales.|One team with five services has five times the operations work.
Cron job|Run it every night.|Clocks change twice a year. And find out when it did not run.
Timeout|It hangs sometimes.|After it, you do not know if the other side did the work. Repeating may do it twice.
Concurrency|Make the downloads faster.|More at once can be slower, or get you blocked.
Health check|Tell me when it is down.|Do not let the database check trigger restarts. A short database failure could then restart all your servers.
ORM|Save it to the database.|Look at the queries it creates. A loop can send hundreds.
Service layer|Clean up the structure.|If it only passes calls on, it is an empty floor.
Separation of concerns|Make the code nicer.|Too many tiny files are as hard to read as one big one.
Backward compatibility|Do not break anything.|Adding a field is usually safe. Renaming one is not.
File upload|Let users add pictures.|Do not trust the file name or its ending. Check the content and the size.
SQL query|Give me the unpaid invoices.|Run it first as a reading query, before you change or delete.
Join|Put the two tables together.|The usual join silently drops rows without a partner.
Aggregation|Give me the numbers per month.|Months with no orders disappear unless you ask for them.
View|Save this query.|It hides how slow the query behind it is.
Unique constraint|No duplicate emails.|A check in code is not enough: two requests can pass it at once.
Null|Leave it empty.|Comparing it with "=" never works. SQL has "IS NULL" for that.
Data type|Store the price.|Do not store money as a floating-point number. Rounding errors add up.
Enum|Limit the status.|Removing or renaming a value later is hard in some databases.
Many-to-many relationship|Students have courses.|It needs a third table. A list of ids in one column will hurt later.
Relational database|Which database is best?|It is the safe default. You need a reason to choose something else.
Document database|Use something flexible.|The structure does not disappear. It moves into your code.
Key-value store|Store the carts somewhere fast.|You can find things only by key, not by "all carts over 1,000".
Full-text search|Add search.|Try typos and Czech endings. A plain setup often finds neither.
Backup and restore|Make sure we do not lose data.|A backup you have never restored is only a hope.
Seed data|Put in some test data.|Never copy real customers. And make sure it cannot run on the live system.
Audit log|Track the changes.|If the administrator can edit it, it proves nothing.
Data retention|Delete old data sometimes.|Do not forget backups and exports.
Integration test|Test the order.|If everything around is faked, it is no longer this kind of test.
Smoke test|Check that it works.|It finds only big failures. Passing does not mean correct.
Mock|Test it without the internet.|A fake shows what you believe about the service, not how it behaves.
Test coverage|Write more tests.|90% can be reached by tests that check nothing.
Test-driven development|Write it with tests.|See the test fail first. One that never failed proves nothing.
Load test|Will it survive Black Friday?|Never run it on the live system or on someone else's without agreement.
Benchmark|Which one is faster?|One run is chance. Repeat, and use your own data.
Bottleneck|Speed up the import.|Speeding up any other step changes almost nothing.
Memory leak|It gets slow after a while.|High use alone is no leak. Growth that never returns is.
Stack trace|It throws an error.|Paste all of it. The useful line is often in the middle.
Breakpoint (debugger)|Why is the total 0?|Stopping changes timing, so timing bugs can hide.
Log level|There is too much in the logs.|If everything is an error, nobody reacts to a real one.
Linter|Keep the code clean.|It judges style and simple mistakes, not whether the program does the right thing.
Static analysis|Check the code for bugs.|Many findings are false alarms. Sort them before fixing.
Code smell|Is this code good?|It is a hint, not an error. Fix it where you work anyway.
Dead code|Clean up the project.|Something may be called by name from settings or from outside. Search for that too.
Duplication|Simplify the code.|Two pieces that look the same by chance should stay apart.
Semantic versioning|Release a new version.|A small number is a promise, not a guarantee. Read the changes anyway.
Changelog|Write what is new.|A list of commits is not one. Write what changes for the user.
Postmortem|Who broke it?|Looking for the guilty person teaches people to hide mistakes.
Two-factor authentication|Make sign-in safer.|Codes by SMS are weaker than an app or a security key, but better than no second step. Plan for a lost phone.
Passkey|Get rid of passwords.|Recovery is the weak point. An easy reset by email undoes the gain.
Single sign-on|One login for everything.|If that one account falls, everything behind it falls too.
OAuth|Connect to their calendar.|Ask for the smallest access. And never ask for their password.
Role-based access control|Some people should see less.|A new role for each exception ends in a mess.
Encryption at rest|Encrypt the database.|It helps against a stolen disk, not against someone with a working login.
Encryption in transit|Make the connection secure.|Do not forget the path between your own servers.
Brute-force attack|Stop hackers from guessing.|Locking accounts lets an attacker lock out your real users.
Phishing|Warn people about bad emails.|Punishing those who clicked means that next time nobody reports it.
Social engineering|Train the staff.|Give them a rule, such as calling back on a known number, not just "be careful".
Attack surface|Are we safe?|Old test servers and forgotten accounts count too.
Penetration test|Try to hack us.|You need written permission, also from the hosting provider if its rules ask for it.
Vulnerability|Is this library dangerous?|A high score does not always mean you are affected. If a fixed version exists, update anyway.
Personal data|What do we know about users?|An IP address or a customer number can count as well.
Data anonymization|Remove the names.|Postcode, birth date and gender together often still point to one person.
Honeypot|Stop the spam.|Browsers and password managers may fill the hidden field for real people. Give it an unusual name, and test it with autofill on.
Incident response|What if we get hacked?|Keep the plan somewhere you can read when the system is down.
Container|Make it run everywhere.|What is saved inside is lost when it is replaced. Keep data outside.
Docker image|The build is too big.|A secret copied in one step stays in it, even if a later step deletes it.
Docker Compose|Make it easy to start.|"Started" does not mean "ready". The database needs a check.
Serverless function|Run it without a server.|The first call after a pause is slower, and long jobs get cut off.
Virtual machine|Get me a server.|Updates and security are now your job.
Platform as a service|Host my app somewhere easy.|Cheap at the start. Check the price at ten times the size.
Object storage|Save the files in the cloud.|Public folders are a classic leak. Check it from a private window.
CDN|Make the images load faster.|After a change, old files can stay for days. Change the name with the content.
Load balancer|Spread the traffic.|If the copies remember users in their own memory, people get signed out.
Autoscaling|Handle more visitors.|Without an upper limit, an attack scales your bill.
Horizontal scaling|Add more servers.|The database usually becomes the next limit.
Vertical scaling|Get a stronger server.|It often needs a restart, and there is a largest size.
DNS record|Connect my domain.|Old values stay remembered for a while. Lower that time before you move.
Reverse proxy|Run two sites on one server.|Without the right header, all visitors seem to come from one address. Trust that header only when your own proxy sets it, because visitors can fake it.
SSL certificate|Make the site show as secure.|It proves the address and encrypts the way. A fraud site can have one too.
Bokeh|Make the background pretty.|It needs small lights far behind the subject. A plain wall gives only a plain blur.
Backlighting|Make the light more dramatic.|The face goes dark. Say if you want that, or ask for some light from the front too.
Softbox lighting|Make the product photo look professional.|Soft light hides texture. For leather or fabric, let it come from the side.
Chiaroscuro|Make it dark and artistic.|Dark alone is not enough. Name the one light and what it touches.
Blue hour|A town in the evening.|It is not night: the sky still has colour. Ask for lit windows, or it looks cold and empty.
Overcast light|Make the light natural.|Without strong shadows the picture can look flat. Add mist, layers or one strong colour for depth.
Volumetric light|Make the library magical.|Beams need dust, smoke or fog to be seen. Name it in the prompt.
Macro shot|A close picture of a bee.|Only a thin slice can be sharp. Say which part it should be.
Bird's-eye view|Show it from above.|From straight above you see the tops of heads, not faces. For faces, ask for a high angle instead.
Dutch angle|Make it feel scary.|In every shot it stops meaning anything and only tires the eye.
Isometric view|Draw a cute little bakery in 3D.|AI images often mix in normal perspective. Check that parallel edges stay parallel.
Flat illustration|Draw a simple cyclist.|The generic version looks like every company website. Name colours and one odd detail.
Line art|Draw a plant for a tattoo.|Ask for one line thickness and no shading, or grey areas creep in.
Monochrome|Make it stylish, without many colours.|It does not have to be black and white. Name the colour.
Film grain|Make the photo look old.|It cannot rescue a picture that looks artificial for other reasons, such as plastic skin.
Double exposure|Combine a woman and a forest.|It needs one clear outline. With two busy pictures you see neither.
Composition|Make the picture look better.|"Good" says nothing. Say where the subject is and what stays empty.
Leading lines|Make people look at the station.|Lines that run out of the picture take the eye with them.
Color grading|Make the video look like a film.|First make the shots match each other. The style comes after that.
Outpainting|Make the photo wider.|The new part is invented. Do not use it where the photo should be proof of something.
Upscaling|Make the photo sharper.|AI upscalers guess the missing detail, even if you ask them not to. Compare faces with the original.
Seed|Make the same picture, but with a green coat.|The same number helps only with the same model and settings. A changed prompt can still change more than you asked.
Negative prompt|Do not put text in it.|Not every tool has this field. Where it is missing, describe what should be there instead.
Character sheet|Draw the fox from more sides.|Small details differ between the views. Compare buttons, stripes and ears before you use it.
Storyboard|Plan the ad.|Simple sketches are enough. Pretty frames make people discuss style instead of the story.
Establishing shot|Start the video nicely.|If the place does not matter, it only slows the start.
Jump cut|Make the interview shorter.|Check that the cut sentence still means what the person said.
Match cut|Make a cool transition.|The shapes or movements must line up in the frame. A link in meaning makes it stronger.
B-roll|Make the interview less boring.|Plan time to film it. Listen to the interview first, then choose shots that match what is said.
Foley|Add sounds to the kitchen scene.|Not every movement needs a sound. Choose those that tell something.
Ambience|Add some background noise.|One clear repeated detail, such as the same bird, gives the loop away.
Adaptive music|Make the music fit the action.|If it changes with every enemy, it jumps back and forth. Let each state last a while.
Sound cue|Add sounds to the app.|Never the only sign. Many people have the sound off or cannot hear it.
Ducking|The voices are hard to hear.|If the music comes back too fast, you hear it pumping between sentences.
Reverb|Make it sound bigger.|Too much of it makes speech hard to understand.
Equalization|Make the voice clearer.|Cut what disturbs before you raise what you like. And compare at the same loudness.
Compression (audio)|Make the quiet parts louder.|Too much makes everything equally loud and tiring. It also lifts the background noise.
Loudness normalization|Make all episodes sound the same.|It changes the level of the whole file. It does not fix a quiet guest beside a loud host.
Seamless loop|The music should play all the time.|MP3 can add a short silence at the ends. Use WAV or OGG and listen to the join.
Tempo|Make the music faster.|Tools can hear 70 as 140. Tap along and check.
Leitmotif|Give the thief some music.|If it is too long, nobody recognises it. A few notes are enough.
Instrumentation|Make the song sound warm.|Too many instruments at the same height cover each other.
Major and minor|Make the music sad.|Slow and quiet matter as much. Fast music in minor can sound wild and happy.
Chord progression|Write a nice melody background.|The same four chords fit a thousand songs. Rhythm and melody make yours different.
Verse and chorus|Write me a song.|If both parts are equally loud and full, nobody notices the change.
Pitch variation|The footsteps sound annoying.|A few percent are enough. More, and the person seems to change size.
Spatial audio|I want to hear where the enemies are.|Do not move menus, music or the narrator around. And test on speakers too, not only on headphones.
Low-pass filter|Make it sound like under water.|If it switches on at once, you hear a click or a jump. Move it over time.
Voice direction|Read it with more emotion.|Describe the situation, not only the feeling. "Sad" gives you a cliché.
Stem|Send me the music files.|Export them with the same start and length, or they will not fit together.
Audio bus|Let the player change the volume.|Every new sound must be sent to the right one, or the slider misses it.
Topology|The arm bends strangely.|Neat faces matter where the model bends. A stone that never moves does not need them.
Retopology|The model is too heavy.|Automatic tools are often fine for props. A face that should talk needs planned loops around the eyes and mouth.
Polygon count|Make the model faster.|It is often not the problem. Many materials or huge textures can cost more.
Low poly|Make a simple fox.|Few faces need a strong outline and good colours, or it only looks unfinished.
UV unwrapping|Put a texture on the crate.|Each seam can show. Hide them on edges and at the back.
Rigging|Make the robot move.|Fix the shape first. Later changes to the model can break the whole setup.
Skinning|The shoulder looks broken when it moves.|Test in extreme poses. At rest everything looks fine.
Keyframe|Animate the door.|More of them is not better. Too many set by hand can make the movement uneven and hard to edit.
Inverse kinematics|The feet hang in the air on stairs.|If the target is too far, the leg snaps straight. Limit the reach.
Blend tree|Walking and running switch too suddenly.|If the feet are not in step in both clips, the legs slide in between.
Animation state machine|The guard's animations are a mess.|With every state joined to every other, nobody can read it. Give each change one clear condition.
Root motion|The feet slide during the attack.|It feels heavier but answers the player less directly. In online games it is also harder to keep in sync.
Idle animation|The character looks dead when standing.|A big gesture every three seconds soon annoys. Keep the special ones rare.
Walk cycle|Make him walk.|The speed over the ground must match the steps, or the feet slide.
Tweening|Make the number count up.|A person who clicks quickly should not have to wait for it to end.
Arc|The movement looks like a robot.|Not everything needs a curve. A lift or a sliding drawer should move in a straight line.
Boolean operation|Cut holes into the plate.|It leaves messy faces around the cut, and shading errors there.
Bevel|The edges look too sharp.|On small, distant objects nobody sees it, but it still costs polygons.
Pivot point|The door turns around its middle.|Set it before you animate. Moving it later shifts everything already done.
Modular kit|Make me some houses.|Repeated pieces are noticed soon. Add a few special ones and small decorations.
High-poly bake|Put the details on the simple model.|Black spots and smeared detail often mean a wrong ray distance or cage. Check that first, then look for overlapping UVs.
Manifold mesh|Prepare it for 3D printing.|A closed shape is not enough. Walls that are too thin will still break.
Premise|Give me a story idea.|A setting is not enough. "A city under water" has no question in it yet.
Inciting incident|Make the beginning more exciting.|An explosion that changes nothing for the hero does not count.
Stakes|Make it more dramatic.|We do not fear for the whole world. We fear for somebody we know.
Character arc|Make the hero more interesting.|A change without a price feels false. Show what the old habit gave them.
Foreshadowing|The twist comes from nowhere.|If early readers guess it, make the hint smaller, not the twist stranger.
Red herring|Make the mystery harder.|Without a fair explanation the reader feels cheated.
Show, don't tell|Make the text more alive.|Not everything deserves a scene. Unimportant days can be told in one sentence.
Subtext|The dialogue sounds wooden.|The reader must know what they really want, or it is just talk about packing.
Exposition|The beginning explains too much.|Give a fact when the reader already wants it, not before.
Point of view|I get lost in whose head we are.|A slip is easy: she cannot see her own face turn red.
Unreliable narrator|Let the narrator lie.|Leave traces that can be found on a second reading. Otherwise it is only a trick.
World-building|Invent a fantasy world.|Most of it should stay in your notes. The reader needs only what touches the story.
Branching dialogue|Let the player talk to the guard.|The number of lines explodes. Bring the paths back together.
Bark|The enemies should say something.|A joke is funny once. Lines heard fifty times must be short and plain.
Plot hole|Does my story make sense?|Not every open question is one. Some things a character simply does not know.
Cliffhanger|Make people watch the next part.|If you solve it in the first minute with a trick, people stop trusting you.
Pacing (story)|The middle is boring.|Slow is not the same as boring. Boring means that nothing changes.
Conflict|Make the breakfast scene interesting.|It does not mean shouting. Two people who both mean well can want opposite things.
Three-act structure|Give the story some order.|The percentages are a guide, not a rule. A good scene matters more than its place.
Chekhov's gun|Is there anything useless in my story?|If every object pays off, the end becomes easy to guess. Some things may just be there.
Quest hook|Give the player a mission.|"Bring me ten herbs" is a task. The player needs a reason to care.
Voice (character)|Everybody talks the same.|Do not build it from dialect and catchphrases only. That soon becomes a caricature.
Temperature|Be more creative.|Low does not mean correct, only more repeatable. And some newer models do not let you set it.
Steelman|Tell me why the other side is wrong.|Test it: would a real supporter agree with your summary?
Second-order effect|What will happen if we do it?|After the second step it becomes guessing. Mark what is only likely.
Structured output|Give me the data so my program can read it.|The right shape does not mean the right values. Check the content too.
Step-back question|Improve my app.|Come back to the concrete task, or you end with general wisdom.
Path-scoped rule|Claude should know our API rules.|If the path pattern is wrong, the rule silently never loads. Test it once.
Headless mode|Let Claude do it every night.|Nobody is there to say no. Allow only the tools it needs.
Orchestrator|Do the whole big audit.|Helpers do not know what you know. Each needs a full brief.
Spec-driven development|Here is my idea, write the code.|If you change only the code, the document starts to lie.
Reranking|The search finds too much rubbish.|It can only sort what the first search found. What is missing stays missing.
Hybrid search|Search does not find product codes.|The two result lists have different scores. Decide how they are joined.
Golden dataset|Test if the AI reads invoices well.|One wrong "right answer" spoils every later test. Let a second person check.
LLM as judge|Let the AI check the answers.|Judges tend to like long answers. Compare with human marks first.
Fine-tuning|Teach the AI our company.|It is good for style and form, weak for facts that change.
Prompt caching|Make the AI calls cheaper.|One changed character near the start, such as today's date, and the rest is paid in full.
Model routing|Use the cheap AI when possible.|Wrong sorting is the risk. A hard question at the weak model costs you a customer.
Latency budget|The assistant must answer fast.|Averages hide the slow ones. Watch the slowest 5% too.
Red teaming|Check that the bot is OK.|Once is not enough. Repeat it after each larger change.
Ledge magnetism|Jumping on platforms is annoying.|Too strong, and the player feels pulled by an invisible hand.
Recovery frames|The heavy attack is too good.|Too long, and nobody uses the attack at all.
Camera punch|Make critical hits feel special.|Do not add it to every hit. Give people a switch, since some feel sick.
Rumble pattern|Make the controller shake.|Keep it short, and add an off switch. Long shaking tires the hands.
Pity timer|Players complain about bad luck.|If random drops are sold for money, check the law first. Some countries require you to show the odds, and some restrict such sales.
Power creep|Make the new cards exciting.|Only weakening new things is not the way. Give them other strengths, not bigger ones.
Diegetic UI|Remove the ugly bars from the screen.|Beautiful but slow to read. In a fast fight, the player needs numbers at once.
Soft lock|Can the player get stuck?|Test with a player who does silly things: sells the key, saves in a bad place.
Albedo|Make the colour of the stone.|A photo of a wall already has light in it. Remove it first.
Shadow acne|There are strange stripes on the floor.|Too much correction, and the shadow floats away from the object.
Chromatic aberration|Make the poison effect trippy.|Used all the time, it only looks like a bad lens and tires the eyes.
Tone mapping|The sky is all white.|It cannot fix lights that are set wrong. Check their strength first.
Dithering|The sky has ugly stripes.|If you scale or compress the picture later, the pattern turns to mud.
Billboard|The grass is too slow to draw.|From above, you can see that it is flat.
Z-fighting|The poster flickers on the wall.|It is often worse far away. Raising the camera's near distance helps the whole scene.
Occlusion culling|The game draws too much.|In an open field nothing hides anything, so it only costs time there.
Kerning|The logo letters look uneven.|Good fonts do it for text. By hand it is worth it only for logos and big titles.
Widow|The title breaks in an ugly way.|A fixed line break looks right on your screen and wrong on every other.
Baseline alignment|The price and "Kč" do not sit well together.|Icons have no letters, so centre those instead.
Memoization|The filter is slow.|If the inputs are new on every call, it saves nothing and only takes memory.
Prop drilling|I have to pass the user everywhere.|Two levels are fine. Do not add a library for that.
Container query|The card looks bad in the narrow column.|An element cannot ask about itself. It needs a parent marked as the container.
Service worker|Make it work without internet.|A mistake here can keep people on an old version for weeks. Plan the update first.
Tree shaking|The library makes the site too big.|It works only with modern import and export, and not when files do something on loading.
Largest Contentful Paint|The page feels slow at the start.|Do not load the main image lazily. That makes it worse.
Error boundary|One error breaks the whole page.|In React it does not catch errors in click handlers or in delayed code.
Web component|Make it work on any site.|Page styles stay out only if you use Shadow DOM. Even then font and text colour are inherited, so test it on a page with different styles.
Offline-first|It should work in the warehouse too.|The hard part is not saving. It is two people changing the same thing.
Background sync|Send the photos later.|The phone decides when it runs. Do not promise a time.
Conflict resolution|Two people changed the same thing.|"The last one wins" quietly throws away somebody's work.
Adaptive icon|The logo is cut on some phones.|Do not put text near the edge. Every phone cuts a different shape.
Universal link|Open the app when they click the link.|It needs a file on your website that names the app. Without it, the browser opens.
Server-sent events|Show live progress.|They go one way only. If the page must send often too, use a WebSocket.
JWT|Make a login token.|Anyone can read what is inside. It is signed, not secret.
Message broker|Connect our systems.|Messages can come twice or in another order. The receiver must cope.
Event-driven architecture|Make the parts independent.|It is hard to see what happens after an order. Plan how you will trace it.
Dead letter queue|Some jobs keep failing.|If nobody looks inside, it is only a quiet bin.
Deadlock|The database sometimes freezes.|Repeating the transaction helps, but the same order of locks cures it.
Graceful shutdown|Users get errors when we deploy.|Set a limit. One endless request must not block the release.
Stateless service|I want to run more copies.|The state does not vanish. It moves to a database or cache, which must cope.
DTO|Send the customer to the frontend.|If you copy every field without thinking, you leak the internal ones anyway.
Coupling|Every change breaks something else.|Zero is impossible. Aim for few and clear connections.
API versioning|We need to rename a field.|Old versions never die alone. Set an end date and watch who still uses them.
Window function|Add a running total.|You cannot filter by its result in the same WHERE. Wrap the query first.
Materialized view|The report takes too long.|It shows old data. Write the time of the last refresh beside it.
Query plan|Why is the query slow?|With ten test rows it looks fine. Look at it with real amounts of data.
Replication|Make a copy of the database.|It is no backup. A wrong delete is copied too, within seconds.
Sharding|The database is getting big.|It is hard to undo. Try indexes, a bigger server and partitions first.
Partitioning|Old data slows us down.|It helps only when queries use the dividing column.
Connection pool|The database says "too many clients".|Bigger is not faster. Too many at once slow the database.
Optimistic locking|People overwrite each other's edits.|If conflicts are frequent, people lose work again and again. Then lock earlier.
Isolation level|Sometimes the stock is wrong.|The strictest one can refuse a transaction. Your code must try again.
Data warehouse|We want better reports.|Bad data in means bad reports out, only faster.
Star schema|Organise the sales data.|Decide first what one row means. Everything else depends on it.
Change data capture|Keep the search up to date.|Think of deleted rows and changed columns. Those break it most often.
Flaky test|The test sometimes fails, run it again.|Running it again hides the problem, and it may be a real bug in the app.
Snapshot test|Check that nothing changed.|People approve the new saved version without reading what changed. Keep it small, so that each difference is easy to check.
Visual regression test|Check that the design is not broken.|Fonts differ between computers. Always run it on the same one.
Structured logging|Make the logs searchable.|Use the same field names everywhere, or you cannot search across services.
Bisecting|It worked last month.|You need a test that says yes or no. If it fails by chance, you find the wrong change.
Blue-green deployment|Release without risk.|Both versions share one database, so its changes must suit both.
Canary release|Release it slowly.|With few visitors you see no errors only because nobody came.
Service level objective|It should always work.|100% is a bad goal. It forbids every change.
End-to-end encryption|Make the chat private.|If a user loses the key, you cannot help them. And others still see who writes to whom.
CSRF|Protect our forms.|Login by cookie is the risky case. And never change data with a simple link.
SSRF|Users can enter an image address.|Checking the text of the address is not enough. A harmless name can point inside.
Path traversal|Let users download their files.|Removing "../" is not enough, as it can be written in other ways. Check the final path.
Insecure direct object reference|Can someone see other people's orders?|Long random ids only make guessing harder. The permission check is the cure.
Content Security Policy|Protect the site from bad scripts.|With "unsafe-inline" for scripts, most of the protection is gone.
Zero trust|Secure our company.|It is a way of working, not a product you can buy.
Security header|Make the site more secure.|They are the second layer. They do not repair a hole in the code.
Key rotation|Change the password sometimes.|Practise it before you need it. After a leak, change at once and allow no overlap.
Principle of defense in depth|Make uploads safe.|Three layers that fail for the same reason are one layer.
Kubernetes|Host our app professionally.|Somebody must look after it every week. For a few services it is usually too much.
Infrastructure as code|Set up the server.|If somebody clicks a change by hand, the code no longer tells the truth.
Staging environment|Let me test it somewhere first.|If it differs from the live one, a passed test proves little.
Environment|It works on my computer.|Never use live keys in a test one. One wrong click then hits real customers.
Zero-downtime deployment|Update it without stopping the shop.|Old and new code run together for a while. The database must suit both.
Region|Where should the server be?|Moving later is expensive. Check that all services you need exist there.
Cost alert|Do not let the bill grow.|It only tells you. It usually does not stop the spending.
Vendor lock-in|We do not want to depend on one company.|Avoiding it everywhere is expensive too. Protect data and the key parts.
Edge computing|Make it fast for everyone.|If each request still goes to a distant database, you gain nothing.
Disaster recovery|What if the server burns down?|A plan nobody has tried usually fails on something small, such as a missing password.
Headline|Make people click on the article.|If it promises more than the text gives, readers leave and remember it.
Outline|Write the report.|Check the order of the sections before you write. Later you must repair it in a finished text.
Call-out quote|Make the page less heavy.|Do not repeat the sentence right beside itself.
Plain language|Make this easier to read.|Simple does not mean less exact. In contracts, have the meaning checked.
Jargon|Make it understandable for customers.|For experts, their own words are the shortest way. Think of who reads.
Filler words|Make the text tighter.|Do not cut words that carry doubt, such as "probably". They change the meaning.
Transition|The text jumps around.|"Moreover" repairs nothing if the ideas do not belong together.
Parallel structure|The list reads badly.|Do not force it on items that say different kinds of things.
Metaphor|Explain caching simply.|One is enough. Two in a sentence fight each other.
Storytelling|Make the text more emotional.|A made-up customer is a lie. Use a real one, or say that it is an example.
Inverted pyramid|Write a news item.|Good for news, bad for a story whose end should surprise.
AIDA|Write an email that sells.|People do not always decide in this order. It is a checklist, not a law.
Social proof|Make people trust us.|Invented reviews are illegal in the EU. An empty "0 reviews" hurts too.
Unique selling point|Say why we are the best.|"Quality and experience" is said by everybody. Could a competitor say your sentence too?
Buyer persona|Who is our customer?|Invented ones confirm what you already think. Start from real conversations.
Newsletter|Let us send emails to customers.|You need their permission in most cases, and an easy way to leave.
Subject line|Write a good email title.|Tricks such as a false "Re:" work once and cost trust.
Landing page|Make a page for our course.|One page, one goal. Every extra link takes people away.
Lead magnet|Get more email addresses.|If anyone wants it, you collect people who will never buy.
Meta description|Make us look good in Google.|Google often shows its own text instead. It still pays to write it.
Keyword|Get us to the top of Google.|Repeating it many times harms. Answer the question behind it.
Backlink|Make our site more important for Google.|Bought links can get you punished.
Content calendar|We should post more.|Leave free places. Plans for three months are old after three weeks.
Repurposing|Use the webinar again.|Copying is not enough. Each place needs its own beginning and length.
Press release|Tell the newspapers about us.|"We have a new website" is not news. Why should a stranger care?
Microcopy|The form texts are confusing.|A joke in an error message is not funny to someone who has just lost work.
Ghostwriting|Write a post as if you were our director.|She must read and approve it. Her name stands under it.
Readability score|Is the text easy enough?|It counts lengths, not sense. Nonsense in short words scores well. And English formulas do not fit Czech.
Key performance indicator|Measure how well we work.|People do what is measured. Ask how one could cheat it.
Vanity metric|Show how successful we are.|Ask: what will we do differently if it falls?
North star metric|What is our main number?|Revenue alone is a poor one. It comes too late and says nothing about why.
Trend|Is it going up?|Two points are no direction. And a cut-off axis makes small changes look big.
Seasonality|Why did sales fall in January?|One year of data is not enough to see it.
Moving average|The chart is too jumpy.|It reacts late. A sudden fall shows only days after.
Year over year|Are we better than before?|If last year was strange, the comparison is strange too.
Standard deviation|How reliable are the deliveries?|A few extreme values blow it up. Look at the chart as well.
Percentile|How long do people wait?|You cannot average them. The average of ten branches' 90th is not the 90th of all.
Distribution|What do customers usually spend?|The same average can hide two quite different groups.
Confidence interval|How sure is the result?|It covers only chance. It knows nothing about a badly chosen sample.
Statistical significance|Did version A really win?|With many visitors even a useless difference passes. Ask how large it is.
Regression analysis|What makes flats expensive?|It shows links, not causes. And do not use it far outside your data.
Forecast|How much will we sell?|One number looks certain. Always ask for a range.
Segmentation|Who are our customers?|Groups that you would treat the same are useless.
Sampling bias|Is the survey good?|More answers do not help if the same people are always missing.
Confounding variable|Does the app increase sales?|In data you already have, you can only correct for what was measured. A test that gives the app to random people also balances the hidden factors on average.
Missing data|Fill in the empty cells.|An empty cell is not zero. Filling it with the average hides the problem.
Data cleaning|Fix the messy table.|Keep the original. One day you will ask what was changed.
Data dictionary|What do these columns mean?|If nobody owns it, it is out of date in a month.
Dashboard|Show me all our numbers.|Twenty charts mean that nobody looks. Which decision does each one help?
Bar chart|Compare our shops.|If it does not start at zero, it lies.
Line chart|Show how it changes.|It is for time. Joining shops or cities with a line makes no sense.
Scatter plot|Do visits and sales belong together?|With thousands of points you see one spot. Make them transparent.
Heatmap|When do people order?|Red and green are the same for some readers. Use one colour, light to dark.
Causal inference|Did the new price work?|Every method rests on something you must believe. Ask what that is.
Grain|The totals are too high.|If one order has three item rows, joining them repeats the order total three times. Add up before you join.
Roadmap|What are we going to do?|An exact date in it becomes a promise, even if you did not mean it.
Backlog|Write down all the ideas.|A list of 400 items is a graveyard. Delete.
Sprint|Let us work faster.|It is not about running. A plan filled to 100% has no room for surprises, so it often fails.
Milestone|Tell me how far we are.|"90% done" can last for months. Ask what one can see.
Critical path|How do we finish sooner?|It can move. When you speed up one task, another chain of tasks may become the longest.
Dependency|What are we waiting for from the others?|A date from someone else is a hope until they confirm it.
Scope creep|Can you also add this small thing?|Not every change is bad. Bad is the one without a new date or price.
Product-market fit|Do people like our product?|Praise is cheap. Watch who comes back and who pays.
Hypothesis|I think it is a good idea.|Write down before the test what result would prove you wrong.
Customer interview|Ask people if they would buy it.|People are polite about the future. Ask what they did last time.
Jobs to be done|What do customers want?|"They want an app" is not a job. Ask what they would do without it.
Pain point|What is wrong with our service?|The loudest complaint is not always the most common one.
Customer journey|Improve the customer experience.|Drawn in the office, it shows how you wish it were. Check it with real customers.
Wireframe|Design the booking screen.|If it already has colours, people talk about colours.
Prototype|Build the first version.|It is made to be thrown away. Do not let it slip into real use.
Usability test|Do people like the design?|Do not help and do not explain. Silence is the hardest part.
Business model|How do we make money?|"Advertising" works only with very many visitors.
Unit economics|Do we earn anything?|If you lose on each order, more orders make it worse.
Customer acquisition cost|Is our advertising worth it?|People often count only the ads and forget wages and tools.
Lifetime value|How much is a customer worth?|A young company does not know yet. Do not count on ten years.
Retention|Do users stay?|Say what counts as "came back". Opening a notification is not much.
Activation|People sign up and disappear.|Registering is not it. It is the first moment when the product helped.
Go-to-market plan|How do we launch?|"Everybody" is no customer group. Start with one narrow one.
Competitive analysis|Are we better than the others?|Doing nothing, or using a spreadsheet, is often the strongest rival.
SWOT analysis|Look at our business.|Without a decision at the end, it is only four lists.
Decision log|Why did we do it this way?|Write also what you rejected, or the same debate returns in a year.
RACI matrix|Who does what?|Two people who decide means that nobody does.
Retrospective|What went wrong?|Ten agreed changes mean none. Choose one or two.
OKR|Set goals for the team.|"Launch the website" is a task, not a result.
Cell reference|The formula breaks when I copy it.|Dollar before the letter holds the column, before the number the row.
Lookup formula|Fill in the prices from the other sheet.|VLOOKUP without FALSE at the end may return a wrong neighbour with no warning.
Conditional formatting|Make the late ones red.|Copying cells copies the rules too. After a year there are hundreds.
Data validation|People write nonsense in the column.|Pasting over the cell usually skips the check.
Named range|The formulas are unreadable.|New rows below may not be included. Check where it ends.
Conditional sum|How much did we sell in Brno?|"Brno" with a space at the end is not "Brno", and it is left out silently.
Macro|Do this formatting for me every week.|Undo usually does not work after it. Try it on a copy. And never open ones from strangers.
Data import|Copy the bank data into Excel.|If the bank renames a column, it breaks or fills in nonsense.
Mail merge|Send a letter to all parents.|Test with three rows, including the longest name and an empty field.
CSV file|Export it for Excel.|Opened with a double click, Excel can turn codes into dates and drop leading zeros.
Workflow automation|Make the orders handle themselves.|A bad process will only go wrong faster. Repair it first.
Trigger|Send an email when something changes.|An automation that changes the row that starts it can run forever.
Approval workflow|The boss must see the invoices.|If five people must sign, each thinks that another has read it.
Meeting agenda|Let us meet about the project.|If you cannot name the goal, write an email instead.
Meeting minutes|Write down what we said.|Nobody reads a transcript. Decisions and tasks are enough.
Action item|We should call the plumber.|"We" is nobody. One name.
Checklist|Do not forget anything.|With fifty items, people tick without looking.
Knowledge base|Put our know-how somewhere.|An old wrong article is worse than none. Each needs an owner.
Slide deck|Turn this report into something I can show the board.|If the slides say everything, people read and do not listen.
Speaker notes|Help me with my talk.|Do not read them aloud. Key words are better than sentences.
Eisenhower matrix|What should I do first?|Most people mark everything as important. Allow only a few.
Time blocking|I never get anything done.|A full calendar breaks at the first phone call. Leave gaps.
Version control|Which contract is the latest one?|"final_final2" is not it. One place, one current file.
Naming convention|Put the files in order.|It must fit on one line, or nobody keeps to it.
Text recognition|Type these scans for me.|1 and 7, 0 and O get mixed up. Check amounts and account numbers by hand.
Lead|Find us customers.|A thousand addresses are not a thousand interested people.
Lead qualification|Is this customer worth our time?|Saying no early is a success, not a failure.
Sales pipeline|How are our deals going?|Deals in which nothing has moved for months only make you feel good. Remove them.
Cold email|Write to companies and offer our services.|The law on unasked business emails differs by country. Check it before you send.
Elevator pitch|Tell people what we do.|It should start a conversation, not finish it.
Discovery call|Call the customer and present the product.|If you talk more than they do, you learn nothing.
Follow-up|Remind them of my email.|After three without an answer, send a polite goodbye and stop.
Upsell|Sell them something more expensive.|If they do not need it, you win one sale and lose a customer.
Cross-sell|Sell them more things.|Ten suggestions are noise. One that fits is help.
Price anchoring|Make the price look good.|In the EU, a discount on goods must usually show the lowest price of the last 30 days.
Quote|Tell them how much it costs.|Write what is not included. That is where quarrels start.
Request for proposal|A company wants an offer from us.|Sometimes the winner is already chosen. Ask before you spend a week on it.
Win rate|Are we good at selling?|It rises if you stop recording lost deals. Agree on what counts.
Decision maker|Who is the boss there?|Do not go behind your contact's back. They can stop everything.
Negotiation|Get me a better price.|If you give something, ask for something. A free concession invites the next one.
BATNA|What if they say no?|A wish is not one. It must be something you can really do tomorrow.
Customer onboarding|Welcome the new customer.|Ten emails in the first week drive people away. Lead them to the first success.
Support ticket|Answer the customers.|"Closed" does not mean solved. Ask the customer.
First response time|Do we answer quickly?|A robot's "we got your message" improves the number, not the service.
Canned response|I write the same answer every day.|A forgotten "Dear [NAME]" is worse than a slow reply.
De-escalation|Write back to this angry customer.|"Calm down" does the opposite. So does "but" after an apology.
Service recovery|We made a mistake, say sorry.|A voucher without a repair of the cause buys only one more chance.
Net promoter score|Are the customers happy?|With 20 answers it jumps by chance. The reasons tell you more than the number.
Case study|Write that our customer is satisfied.|Get written permission for the name, the numbers and the quote.
Cash flow|Do we have enough money?|A company can make a profit and still be unable to pay wages.
Profit margin|How much do we earn on it?|Say which one: before or after rent and wages. They differ a lot.
Markup|Add 30% to the price.|30% on top is only 23% of the selling price.
Break-even point|When will the cafe start to earn?|A higher price moves it, but it also changes how many people come.
Fixed costs|What do we pay every month?|They are not fixed forever. A second shop adds rent and wages at once.
Variable costs|What does one pizza cost us?|Do not forget the small ones: packaging, card fees, waste.
Budget|We spend too much.|Without irregular costs, such as insurance and repairs, it fails in the third month.
Variance analysis|Why did we spend more?|Two large differences can cancel out. Look below the total too.
Balance sheet|Is the company healthy?|It shows one day only. A week later it can look different.
Income statement|How did we do this year?|Profit is not money in the bank. Unpaid invoices count as income here.
Accounts receivable|Who owes us money?|The older the debt, the smaller the chance. Call in the first week.
Accounts payable|What do we have to pay?|Paying everything at once can leave you without cash. Paying late costs trust.
Depreciation|How do I put the van into costs?|Tax rules and accounting rules can differ. Ask your accountant which one you need.
VAT|Add the tax.|To get it out of a price of 121, do not take 21% of 121. Divide by 1.21.
Invoice|Write a bill.|A changed bank account number in an email is a common fraud. Call the supplier on a number you already had, never the one in the email.
Payment terms|When should they pay?|Say what happens when payment is late. Between EU businesses, the law usually allows late interest and a fixed fee even if the contract says nothing.
Reconciliation|Does the bank account match?|Equal totals can hide two mistakes that cancel out.
Accrual|The heating bill comes in January, but it is for December.|Remember to reverse it, or the cost is counted twice.
Return on investment|Is the new oven worth it?|It says nothing about time. 30% in one year and in ten years are not the same.
Payback period|When will the panels pay for themselves?|It ignores everything after that day, and so the longer life of the better product.
Net present value|Which project is better?|A small change in the interest rate can turn the result. Try several.
Compound interest|How much will I save in 20 years?|Fees grow in the same way, only against you.
Liquidity|Can we pay the bills?|Stock in the warehouse is not cash. It must be sold first.
Burn rate|How long will our money last?|Leave out one-time income, or you feel safer than you are.
Diversification|Is my money safe?|Ten technology companies are not ten different things.
Scenario planning|What if things go badly?|Three versions close to each other are one version. Make them really different.
Job description|Write a job ad.|A list of 20 must-haves scares good people away.
Structured interview|Help me interview people.|Write what a good answer is before the first person comes.
STAR method|Prepare me for the interview.|People talk too long about the situation. Most of the time belongs to what you did.
Cover letter|Write why I want the job.|If you can change the company name and it still fits, it is too general.
Applicant tracking system|Make my CV pass the filter.|Hidden white keywords are found, and they look like cheating.
Employee onboarding|A new colleague starts on Monday.|A week of presentations is not a welcome. Give a small real task.
Performance review|Write an evaluation of my colleague.|Nothing in it should be a surprise. Say problems when they happen.
Constructive feedback|Tell him that his work is bad.|"You are careless" is a label. Say what happened and when.
One-on-one|I should talk to my people more.|If you keep cancelling it, you say that it does not matter.
Delegation|Give this to somebody else.|If you say how to do each step, you have kept the job.
Conflict mediation|Two colleagues are fighting, solve it.|Do not say who is right. And in cases of bullying, this is the wrong tool.
Exit interview|Ask why she is leaving.|People stay polite for the reference. Look for what repeats.
Employee turnover|Too many people leave.|The average hides one team that everybody runs from.
Non-disclosure agreement|Make sure they do not tell anyone.|If "everything" is secret, it is hard to enforce. Name what it is.
Contract clause|What does this paragraph mean?|Read the definitions at the beginning. A common word can have a special meaning.
Liability|Who pays if something goes wrong?|Some limits are not valid by law, even if both sides signed.
Termination clause|How can we get out of the contract?|Look for automatic renewal. If you miss the date, you may have to pay for another period.
Terms and conditions|What am I agreeing to on this website?|A summary can miss an important point. Read the parts on payment, cancelling and your data yourself.
GDPR|Make the shop legal.|A cookie banner is not the whole of it. It covers paper files and employees too.
Legal basis|Can we use these data?|Consent is not always the best one, because people can take it back.
Informed consent|Let people sign that we may record them.|A box ticked in advance does not count. And no must be a real option.
Intellectual property|Is the logo ours?|Paying the bill does not always give you all the rights. It must be in the contract.
Compliance|Are we following the rules?|A folder of signed papers proves little if the work is done differently.
Company culture|Write our values.|Look at who gets promoted. That says more than a poster.
Learning objective|Teach them fractions.|"Understand" cannot be seen. Use a verb you can watch: draws, compares, explains.
Lesson plan|Prepare a lesson.|Plan what you will skip when time runs out.
Prior knowledge|Start from the basics.|"Do you know this?" gets a nod. Let them solve something.
Scaffolding (learning)|Help the weaker pupils with the essay.|If you never take the help away, they learn to need it.
Worked example|Explain how to solve it.|For those who already can do it, it is boring and even slows them.
Retrieval practice|Help me study this chapter.|Recognising an answer among four is easier than recalling it. Close the book.
Spaced repetition|I have to learn 60 words.|If you stop for two weeks, the pile scares you. Lower the number of new ones.
Interleaving|Give me some practice problems.|It feels harder and slower. That is no sign that it does not work.
Formative assessment|Check if they understand.|If the result does not change your next step, it was a waste of time.
Summative assessment|Make a test.|Test what you taught, not what was easy to write a question about.
Misconception|They keep making the same mistake.|Telling the right answer is rarely enough. Let them see where the old idea fails.
Differentiation|The class is too mixed.|Do not lower the goal for some. Change the way to it.
Socratic questioning|Explain it to me.|Without any knowledge it is only guessing. Learn the basics first.
Cognitive load|The slide is confusing.|The aim is not to make everything easy. Remove the needless effort, keep the useful one.
Bloom's taxonomy|Write different questions about the topic.|It is no ladder on which facts are worthless. You cannot analyse what you do not know.
Flashcard|Help me memorise this text.|First understand, then memorise. Copied paragraphs do not work.
Mnemonic|I cannot remember the order.|If it is harder than the thing itself, drop it.
Distractor|Write a multiple-choice test.|If it is partly true, good pupils choose it and are right.
Metacognition|Make them think about their learning.|A feeling of "I know it" is often false. Check it with a small test.
Project-based learning|Let the pupils make something.|A nice poster is not proof of learning. Check what each person knows.
Microlearning|Nobody finishes our long training.|Cutting a long video into pieces is not enough. Each piece needs its own point.
Curriculum|Teach the children programming.|More topics mean less of each. Say what you leave out.
Transfer|They can do it only in class.|It does not come by itself. Practise with different kinds of tasks.
Comprehensible input|Give me something in Spanish.|If you must look up more than about one word in 20, it is probably too hard to read without help.
`;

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
PBR material|Make it look like real copper.|Do not paint shadows into the color. Light comes from the engine.
Roughness|Make it less shiny.|One value for the whole surface looks like plastic. Vary it.
Light baking|Make the lights faster.|Baked light does not react to moving objects or to day and night.
Fog|Hide the end of the map.|If it starts too near, the scene goes grey and flat.
Vignette|Make it more cinematic.|Strong corners hide enemies and text.
Motion blur|Make it feel fast.|It makes some people sick. Always add a switch.
Anti-aliasing|The edges look ugly.|Some methods blur the picture or leave ghosts behind moving things.
Cel shading|Make it look like a cartoon.|Flat light alone is not enough. Textures and outlines must fit too.
Pixel art|Make a retro mushroom.|AI tools often draw uneven pixels. Reduce to the real grid and check.
Color palette|Use nice colors.|Check that enemies and background differ in brightness too, not only in color.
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
Hue|Change the color a little.|Equal lightness numbers do not look equally light: yellow looks brighter than blue.
Saturation|The colors are too much.|Lower it on large areas and keep it on small ones.
Complementary colors|Use colors that fit together.|In equal amounts they fight. Let one lead.
Neutral palette|Use some greys.|A slight tint of your main color makes greys belong to the page.
Gradient|Make the background less boring.|A purple to blue one is now a cliché of AI-made pages. Choose colors from your own brand.
Dark mode|Make it black.|Do not only invert. Shadows vanish and strong colors glare.
Border radius|Make it softer.|The inner corner must be smaller than the outer one, or it looks wrong.
Skeuomorphism|Make it look real.|Details that look usable but do nothing mislead people.
Glassmorphism|Make it look like Apple.|Text over a changing background can become unreadable.
Brutalism|Make it different.|Raw looks are fine, but links and forms must still work normally.
Minimalism|Make it clean.|Do not remove labels people need. Fewer things, not less help.
Editorial layout|Make it look like a magazine.|It needs good photos and real text. With filler it falls apart.
Bento grid|Show our features nicely.|Tiles without real content are the usual AI look. Fill each with something true.
Above the fold|Put everything on top.|Screens differ, so say the size. And people do scroll.
Iconography|Add some icons.|Few are understood without a label.
Visual weight|The page looks lopsided.|Color and darkness weigh too, not only size.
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
Blue hour|A town in the evening.|It is not night: the sky still has color. Ask for lit windows, or it looks cold and empty.
Overcast light|Make the light natural.|Without strong shadows the picture can look flat. Add mist, layers or one strong color for depth.
Volumetric light|Make the library magical.|Beams need dust, smoke or fog to be seen. Name it in the prompt.
Macro shot|A close picture of a bee.|Only a thin slice can be sharp. Say which part it should be.
Bird's-eye view|Show it from above.|From straight above you see the tops of heads, not faces. For faces, ask for a high angle instead.
Dutch angle|Make it feel scary.|In every shot it stops meaning anything and only tires the eye.
Isometric view|Draw a cute little bakery in 3D.|AI images often mix in normal perspective. Check that parallel edges stay parallel.
Flat illustration|Draw a simple cyclist.|The generic version looks like every company website. Name colors and one odd detail.
Line art|Draw a plant for a tattoo.|Ask for one line thickness and no shading, or grey areas creep in.
Monochrome|Make it stylish, without many colors.|It does not have to be black and white. Name the color.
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
Low poly|Make a simple fox.|Few faces need a strong outline and good colors, or it only looks unfinished.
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
Albedo|Make the color of the stone.|A photo of a wall already has light in it. Remove it first.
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
Web component|Make it work on any site.|Page styles stay out only if you use Shadow DOM. Even then font and text color are inherited, so test it on a page with different styles.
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
Heatmap|When do people order?|Red and green are the same for some readers. Use one color, light to dark.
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
Wireframe|Design the booking screen.|If it already has colors, people talk about colors.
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
Training data|Teach the AI to see damaged parcels|The model copies the gaps and errors of its examples. Photos taken only by day give a model that fails at night.
Test set|Check if my model is good|If you look at it again and again while building, it is no longer a fair exam.
Overfitting|It works here but not on new data|A more complex model often makes it worse. Always compare the score on old and on new data.
Underfitting|My model is bad at everything|More examples rarely help here. The model needs better inputs or more freedom.
Data labeling|Get people to sort these emails|Two people often give different answers. Let both do the same 100 items and compare.
Accuracy|Tell me how good the model is|If 99 of 100 payments are honest, always saying honest gives 99 % and catches no thief.
False positive|Stop flagging good payments|Fewer of these usually means more real cases missed. Decide which mistake costs more.
False negative|Show me what the camera did not catch|Nobody complains about a case that was not found. You must search for these on purpose.
Neural network|Explain how the AI brain works|It usually needs many examples and is hard to explain. For a table of 500 rows, try a simpler model first.
Decision tree|Make a model I can understand|Without a limit it grows until it knows every odd case by heart. Limit its depth.
Supervised learning|Teach the AI from our old emails|Every example needs its right answer, and getting these is often the most expensive part.
Validation set|Pick the best version of the model|After hundreds of comparisons its score is too good to be true. Keep separate examples for the end.
Feature engineering|Prepare the table better for the model|Use only facts that are known at the moment of the prediction.
Confusion matrix|Show me where the model is wrong|Check which side is real and which is predicted. Not all tools use the same order.
Precision|Flag fewer good emails|It says nothing about the cases the model missed. Read it together with recall.
Recall|Find more of the bad parts|Flag everything and you get 100 %. Read it together with precision.
Class imbalance|The model never finds any fraud|The share of right answers looks great here and means little.
Cross-validation|Test the model on my small table|Do not shuffle data that are ordered in time. Learning from May to predict April is cheating.
Clustering|Find out what customers we have|It always returns groups, even when there are none. Check if they make sense.
Loss function|Make late deliveries count more|The model improves exactly what the formula punishes, not what you had in mind.
Learning rate|Training is unstable, fix it|Too large and it never settles. Too small and training takes days.
Hyperparameter|Try some other settings|Trying every combination gets expensive fast. Start with the two or three that matter most.
Data augmentation|I need more photos|The changed example must keep its answer. A 6 turned upside down becomes a 9.
Model drift|The model got worse, fix it|Nothing crashes and no error appears. You see it only if you keep measuring.
Decision threshold|Make the filter stricter|The usual 0.5 is only a default. Choose it by what each kind of mistake costs.
Reinforcement learning|Let the AI learn the lift by itself|The program takes any shortcut to the points, also one you did not want. Check the reward carefully.
Gradient descent|Show me how the model learns|It can stop in a small dip and miss the deepest valley. The step size matters a lot.
Regularization|Stop the model from learning noise|Too strong a penalty makes the model too simple. Choose the strength on the validation set.
Target leakage|My score is too good, check it|A score that is too good is the first sign. Ask for every column: do we know this at the moment of prediction?
Gradient boosting|Use the best model for my table|Too many trees learn the noise. Stop when the score on the validation set no longer improves.
Literature review|Tell me about sleep and exams|It is not a list of summaries: say where the studies disagree. Check that each source an AI gives you really exists.
Abstract|Write a short text for my paper|It is not an introduction. Give the result too, with the numbers.
Peer review|Tell me if my paper is good|It catches many errors, but not all. A checked paper can still be wrong.
Control group|Test if our reading app works|The two groups must be alike at the start. Let chance decide who goes where.
Placebo|Explain the fake pills to patients|People can feel better even after an empty pill. So compare the medicine with it, not with doing nothing.
Research question|Help me write about coffee and sleep|If one web search answers it, it is too small. If it needs ten years, it is too big.
Research gap|Give me an idea for my thesis|It is not enough that nobody has studied it. Say why the answer matters.
Primary source|Use good sources about the Moon landing|An original can also lie or be wrong. Ask who wrote it, when and why.
Study limitations|Write what was not perfect|Do not write only that more research is needed. Name the weak point and what it does to the result.
Preprint|Find me some new papers|Nobody outside the team may have checked it. Look if a final version exists and if the numbers changed.
Bibliography|Make the list at the end nice|AI tools can invent titles that do not exist. Look up every entry.
DOI|Add links to the papers|AI tools can make up a number that looks real. Open each one and check the title.
Randomized controlled trial|Prove that our sleep app works|Not everything may be tested like this. Nobody may be made to smoke because of a coin.
Double-blind study|Make the test more fair|If the real pill tastes bitter and the other one sweet, everybody guesses. Make them the same.
Systematic review|Find all studies on standing desks|It takes months, not a weekend. An AI chat that shows ten papers has not done it.
Meta-analysis|Sum up what the 14 trials say|Bad studies put together give a bad result that only looks exact.
Effect size|Tell me if the pill is worth it|A tiny difference can be statistically significant when the group is huge. Read both numbers.
Null hypothesis|Test if music changes typing speed|Too little evidence against it does not prove that it is true.
Independent variable|Plan an experiment with plants|Change two things at once and you will not know which one worked.
Primary outcome|Say what we want to measure|Choose it before you see the data. Later you would pick the number that looks best.
Longitudinal study|Find out how nurses change over time|People move away or lose interest. Those who stay may be different from those who left.
Observational study|Does tea make people live longer|It shows that two things go together. Alone, it rarely proves that one causes the other.
Qualitative research|Find out why nurses leave|Twelve people can show you why, but not how many in the whole country think so.
Inclusion criteria|Decide who can join the study|Very strict rules give clean data, but then the result fits only a few people.
Reproducibility|Make sure others can run this|The same number again does not prove that the method was right. A mistake repeats itself too.
Likert scale|Ask the staff about the canteen|Nobody knows if the step from 1 to 2 is as big as from 4 to 5. Be careful with averages.
Statistical power|How many people do we need|Plan it before the study. Finding no difference in a small group does not mean that there is none.
Publication bias|Are these studies telling the truth|You cannot see what is missing. Look in trial registers for studies that never reported.
Preregistration|Write down our plan for the study|You may still look at other things later. Just say openly that they were not in the plan.
P-hacking|Check if these results are honest|In 20 tests of nothing at the 0.05 level, about one wins by pure luck. Say how many you ran.
Semantic search|Make the search smarter|It is weak at exact codes, such as part number KX-204. Add keyword search for those.
Multimodal model|Let users send photos to the bot|Small text and counting many things in a photo often go wrong. Ask it to say when it is unsure.
Open-weight model|Which AI can I run at home|Open does not mean without rules. Read the licence. The training data are often not published.
Content moderation|Keep bad comments off our site|Jokes, quotes and slang are easily blocked by mistake. Give people a way to complain.
Sentiment analysis|What do people think about us|Irony is hard: Great, late again looks positive to a machine. One review can also hold two feelings.
Speech-to-text|Write down what they said|Names and technical words often come out wrong. Give it a list of them.
Top-k retrieval|Give the model some search results|Too few and the answer is missing. Too many and the model gets lost, and you pay for every passage.
Query rewriting|The search does not understand short questions|It can change the meaning. Keep the original too, and log both.
Metadata filter|Search only in the right documents|A document without a date drops out of the search, and nobody notices.
Cosine similarity|Check if two questions are the same|No limit fits every model. Test on your own pairs where the good ones end.
Time to first token|Make the chat answer faster|A fast start does not mean a fast end. Measure the whole answer too.
Batch processing|Run the AI on all our reviews|Some items will fail. Give each one an id, so that you can repeat only those.
Quantization|Make the model fit on my laptop|With too few bits the answers get worse. Test on your own task, not only the size.
Knowledge graph|Show how these companies are connected|Building it and keeping it up to date is a lot of work. For simple questions, plain search is enough.
Microcontroller|Which chip do I need for my project?|It has very little memory. A Raspberry Pi 5 is a full computer with an operating system, not one of these.
Breadboard|Tell me how to connect the parts for a test.|The holes in one short row are already connected. Both legs of a part in the same row do nothing.
Resistor|My LED keeps burning out, fix it.|It turns electrical energy into heat. With large currents, check the power rating in watts too.
Sensor|Make the device notice things around it.|Real readings jump around. Average several of them before you act on the value.
Soldering|How do I stick the wires to the board?|Heat the pad and the wire, not the metal you add. Otherwise you get a weak cold joint.
Schematic|Show me how the electronics are connected.|Its layout says nothing about the real position of the parts. Only the connections count.
Short circuit|Something gets hot and nothing works.|Unplug the power before you look for it. Batteries can overheat and burn.
Servo motor|Make the motor open the lid.|Do not power it from the board pin. Give it its own 5 V supply and join the grounds.
Filament|What plastic should I print with?|It takes up water from the air. Store it dry, or the print gets bubbles and threads.
Stringing|My print has hairs, make it clean.|Dry the plastic first. A wet spool makes threads that no setting removes.
Infill|Make the print lighter inside.|More walls often make a part stronger than a higher percentage does.
Layer height|Print it in better quality.|Half the thickness means about twice the time. It should stay under 80 percent of the nozzle width.
Bed adhesion|The print keeps moving while printing.|Clean the plate first. Finger grease is a common reason why it fails.
Support structure|Why does the arm of my figure fall down?|It costs time and plastic and leaves marks where it touches the part.
Overhang|The underside of my print looks ugly.|Up to about 45 degrees usually prints well. Flatter than that, it starts to hang down.
Print orientation|Make the hook stronger.|Prints split most easily between the layers. The load should not pull the layers apart.
Slicer|Prepare my file for the printer.|Settings belong to one printer and one material. A file made for another printer can damage yours.
Clearance|Make the lid fit the box.|Tolerance is how much a size may be wrong. This is the gap you plan.
Gear ratio|Make the motor slower but stronger.|You win force and lose speed, or the other way round. You never win both.
Torque|I need a stronger motor.|It depends on the arm length. Twice the arm needs twice the turning force.
Parametric model|Make a box that I can change later.|Name every value and derive the others from it. One fixed number in the middle breaks the idea.
Bill of materials|What do I need to buy?|Small things such as screws, wires and connectors are often forgotten.
Pull-up resistor|My button gives random values.|The logic is reversed: not pressed reads high, pressed reads low.
Pulse-width modulation|Make the light less bright.|It is still full voltage in short pulses, not a real lower voltage.
Common ground|My motor ignores the signal.|Join only the minus sides. Never join the plus sides of two different supplies.
Motor driver|Connect the motor to my Arduino.|Look at the starting current, not only the running current. It is several times higher.
Voltage divider|Make the voltage smaller for the pin.|Use it for signals only. It cannot power a device, because the voltage drops under load.
Interrupt|My program misses the button sometimes.|Keep the function very short: set a flag or count. No waiting and no printing inside.
Decoupling capacitor|The chip restarts for no reason.|It must sit right next to the pin. A few centimetres of wire make it nearly useless.
Flyback diode|My transistor dies again and again.|The stripe goes to the plus side. The wrong way round, it is a short circuit.
I2C bus|Connect many parts with few wires.|Two parts with the same address clash. Check the addresses before you buy two of a kind.
Simmer|Cook the soup slowly.|If it boils hard, meat gets tough and clear soup turns cloudy.
Sauté|Fry the vegetables a bit.|Too many pieces at once let out water, and then they boil instead of getting brown.
Dice|Cut the vegetables small.|Different sizes cook at different speeds. Some are mush while others are still hard.
Marinade|Make the chicken taste better.|Taste stays mostly near the surface. Too long in much acid makes meat mushy.
Searing|Fry the steak so it looks good.|It does not lock in the juice. It gives taste and a crust. Dry the meat first.
Al dente|Do not cook the pasta too soft.|It goes on cooking in the hot sauce. Take it out a little earlier.
Seasoning|The soup is boring, make it tastier.|Add a little, taste, add again. You can add salt, but you cannot take it out.
Internal temperature|How do I know the meat is done?|Measure in the thickest part and do not touch the bone.
Kneading|Mix the bread dough well.|Do not add more flour each time it sticks. The dough gets dry and heavy.
Ingredient substitution|I have no eggs, what now?|Ask what job the item does: bind, raise, sweeten or add fat. Then replace that job.
Yield|Make the recipe bigger.|Baking time and pan size do not grow in the same way as the amounts.
Batch cooking|Give me quick lunches for the week.|Cool food fast and put it in the fridge within two hours. Freeze what you eat later.
Mise en place|Cooking is always so stressful, help.|It pays off most in fast dishes. For a slow stew, you can cut while the pot is on.
Blanching|Keep the vegetables nice and green.|Without the ice water, they go on cooking and turn soft and grey.
Deglazing|Make a quick sauce for the steak.|Bits that are black and not brown make the sauce bitter. Then wash the pan.
Reduction|Make the sauce thicker.|Salt stays while water leaves. Add salt at the end, not at the start.
Roux|My sauce has lumps.|Cook it for a minute or two before the liquid goes in, or the sauce tastes of raw flour.
Folding|Mix the egg whites into the chocolate.|Stop when you see no more white lines. Every extra turn pushes air out.
Braising|Make this cheap meat soft.|Use tough cuts with much connective tissue. A lean fillet only gets dry.
Sous vide|Cook my steak perfectly.|The meat comes out pale. Dry it well and brown it for one minute on each side in a very hot pan.
Proofing|My bread is hard and flat.|Too long is bad too: the dough falls together in the oven. Press it with a finger to test.
Resting|My steak is always dry.|Do not wrap it tightly. The steam makes the crust soft.
Julienne|Cut the carrots thin.|First cut flat slices, then stack them and cut sticks. Round slices roll away.
Brine|My chicken is always dry.|Use less salt in the rest of the recipe. The food has already taken some in.
Caramelization|Fry the onions until sweet.|It takes patience. With high heat, onions burn outside before they turn sweet.
Flavor profile|Make it taste more interesting.|Name two or three main notes. If you ask for everything, you get mud.
Maillard reaction|Make the potatoes more brown and crispy.|Water stops it, because a wet surface stays near 100 degrees. Dry the food first.
Emulsion|My dressing always separates.|Add the oil slowly, drop by drop at first. Too fast, and it splits.
Baker's percentage|How much water does my dough need?|The numbers add up to more than 100, because only the flour counts as 100.
Tempering|Melt the chocolate for my cookies.|It also means warming eggs slowly with hot liquid. Say which one you want. One drop of water ruins chocolate.
Carryover cooking|My roast is always too done.|Big pieces rise more than small ones. A thin steak gains only a little.
Prompt engineering|Teach me to talk to AI better.|There are no magic words. Clear goals, good background and testing do most of the work.
Instruction|Here is my report.|Say what to do, not only what to avoid. One clear verb is better than three.
Ambiguity|Why did it misunderstand me?|You do not see it yourself, because you know what you meant. Let someone else read it.
Brainstorming|Give me an idea for a name.|The first ideas are the ones everybody has. Ask for many and for different kinds.
Fact-checking|Is this text correct?|A model that checks itself from memory can repeat its own mistake. Give it sources or web search.
Brain dump|Help me sort my thoughts.|Say what should come out of it, or you get your own mess back in nicer sentences.
Sycophancy|Tell me honestly if my plan is good.|Asking is my idea good invites a yes. Ask what is wrong with it.
Self-critique|Write it, and write it well.|It misses its own blind spots. Give it criteria, or use a fresh chat for the review.
Meta-prompting|Help me ask this better.|The result looks long and professional. Test it on real cases before you trust it.
Leading question|Why is remote work bad for teams?|Models follow your wording. Ask for both sides, or how it is, not why it is bad.
Multimodal prompt|What is in this picture?|Say what to look at. Small text and exact counts in a picture are often read wrongly.
Reasoning model|Use the smarter AI for this.|It is slower and costs more. For simple tasks such as short translations, a fast model is enough.
Decision matrix|Which laptop should I buy?|Set the weights before you see the scores. Otherwise you bend them until your favourite wins.
Self-consistency|Are you sure about the result?|It works for tasks with one short answer. It costs as many times more as you ask.
Lost in the middle|Why did it ignore my rule?|Newer models are better at this, but not perfect. Put the key request at the end or the start.
Floor plan|Design me a nice small flat.|Ask for sizes in every room and check that they add up. An AI image often has doors that lead nowhere.
Open-plan layout|Make the living room and kitchen feel bigger.|Noise and cooking smells travel everywhere. Plan a strong extractor hood and soft materials. Before removing a wall, ask a structural engineer.
Task lighting|Make the kitchen brighter so I can cook.|Light from behind you makes a shadow on your hands. Put the lamp in front or at the side.
Dimmer|Make the light softer in the evening.|Not every LED bulb works with it. A wrong bulb flickers or hums, so check the package.
Load-bearing wall|Can I remove this wall?|Never judge it only from a photo or an AI answer. A structural engineer must check it, and usually a permit is needed.
Drywall|What do I need for a new wall?|A heavy shelf pulls a normal screw out. Use hollow wall anchors or screw into a stud.
Grout|What color goes between the bathroom tiles?|Grout is not waterproof: wet areas need a sealing layer behind the tiles. In corners and around the bath use flexible silicone.
Baseboard|Make the edge of the floor look finished.|Measure the walls and add about 10 percent for cuts in the corners.
Primer|How do I paint over a dark color?|It is not the final color. Match it to the surface: bare plaster, metal and glossy tiles need different kinds.
Accent wall|Add some color to the bedroom.|Choose the wall you look at first, often behind the bed or sofa. Two or three such walls cancel each other out.
Kitchen island|Put more worktop in the kitchen.|It needs about 1 m of free floor on every side. In a narrow kitchen it only blocks the way.
Built-in furniture|Find me some storage for the attic.|You cannot take it with you when you move. Measure in three places, because old walls are rarely straight.
Backsplash|What should I put on the kitchen wall?|Behind a gas flame the material must take heat. Many plastic panels do not.
Ambient lighting|Make the living room light cosy.|One strong lamp in the middle gives hard shadows. Several weaker lamps feel softer.
Color temperature|Make the light in the bedroom warmer.|A higher number looks colder: 2700 K is yellowish and 6500 K is bluish. It says nothing about brightness.
Clearance (room)|Check if my furniture fits.|Measure with doors and drawers open, not closed.
Traffic flow|Move the furniture so the room works better.|Draw the paths first and place the furniture second. The other way round, you walk around the table for years.
Zoning|Organise my one-room flat.|Each area needs its own light and its own rug or furniture group. A line on the plan alone is not visible in the room.
Work triangle|Make cooking in this kitchen easier.|It fits one cook. For two cooks or a kitchen along one wall, plan separate work zones.
Veneer|Is this table real wood?|You can sand it only very gently, because the wood layer is often thinner than 1 mm.
MDF|What cheap board can I use for shelves?|Water makes it swell for good. Its fine dust is harmful: use dust extraction and a well fitted FFP3 mask when you cut it.
Paint sheen|Which paint should I buy for the hallway?|More shine is easier to wash but shows every bump in the wall.
60-30-10 rule|Pick colors that go together.|It is a starting point, not a law. Nobody measures the area exactly.
Mid-century modern|Make it look retro but classy.|Do not buy everything in this style. One or two pieces are enough, or the room looks like a film set.
Scandinavian style|Make the bedroom light and cosy.|White walls alone look like a hospital. The warmth comes from wood, wool and several small lamps.
Punch list|Tell the builders what is still wrong.|Write it during the visit, with photos, and have both sides sign it. Pay the last part after everything is fixed.
Rough-in|What should I check before they close the walls?|After tiling, moving a socket means breaking the wall. A qualified electrician must plan bathroom sockets and check the cables before the walls are closed.
Color rendering index|Find a lamp that shows colors well.|It says nothing about warm or cool light. A bulb of 80 is fine for a hallway, but choose 90 or more where colors matter.
Thermal bridge|Why is one corner of my flat cold?|Painting over the mould does not help. The cold spot stays and the water comes back.
Wainscoting|Make the hallway look more classic.|About a third of the wall height looks right. Exactly half cuts the room in two.
Sets and reps|Give me a workout.|3 x 10 and 10 x 3 are both 30 lifts, but they train differently: few with heavy weight, many with light weight.
Warm-up|What should I do first at the gym?|Keep it easy and similar to the main part. If you are tired after it, it was too much.
Cool-down|How should I end my workout?|It helps the heart slow down gently, but it does little against sore muscles the next day.
Compound exercise|Give me the best exercises for little time.|It makes you tired quickly, so do it first, while you are fresh.
Bodyweight training|Give me a workout without a gym.|Pulling is hard to train without a bar. Make exercises harder with slower or one-leg versions, not only with more repeats.
Range of motion|Tell me how to squat properly.|Too much weight usually makes the movement shorter. Take less weight and go deeper, as far as it is comfortable.
Personal best|I want to run faster than before.|Do not try for one in every training. Test it only every few weeks, when you are rested.
Cadence|Help me run with lighter steps.|There is no perfect number for everybody. Raise it by about 5 percent, not at once to 180.
Interval training|Give me a run that makes me faster.|Once or twice a week is enough for most people. The easy parts must be really easy.
Rest interval|How should I do my squats?|For heavy lifting, short breaks mean fewer good repeats. Two to three minutes are normal.
Training split|Plan my week at the gym.|Choose it by the days you really have. A 6-day plan done for 3 days misses half of the body.
Circuit training|Make a fast workout for a group.|Do not put two exercises for the same muscles next to each other.
Progressive overload|Help me get stronger over time.|Change one thing at a time: weight, repeats or rounds. Big jumps bring pain and not progress.
One-rep max|How much weight should I lift?|You do not have to test it. Five lifts with 80 kg point to about 93 kg, but it is only an estimate.
RPE|Tell me how hard to train.|Beginners often guess too low or too high. Write it down after every set and you get better at it.
Deload|I am tired from training, what now?|It is not a week on the sofa. You keep the movements and make them easier.
Hypertrophy|I want to look more muscular.|It needs food and sleep too. Training only gives the signal.
Superset|Make my workout shorter.|Pair muscles that do not disturb each other, such as chest and back. Two heavy leg exercises in a row ruin the second.
Training volume|Am I training enough?|More is better only up to a point. If your results fall, reduce it before you add new exercises.
Heart rate zones|Tell me how fast to run.|The formula 220 minus age can be wrong by 10 beats or more for one person.
Tempo run|Give me a harder run for Wednesday.|It is not a race. You should finish and feel that ten more minutes were possible.
Taper|What should I do before the race?|Cut the kilometres, not the speed. A last hard long run a week before only makes you tired.
Negative split|Help me not get tired in the race.|The start must feel too slow. A few seconds per kilometre are enough.
VO2 max|How do I improve my fitness?|A watch only estimates it from speed and pulse. The exact value comes from a test with a mask.
DOMS|Why do my legs hurt two days later?|Pain is not a proof of good training. Sharp pain during the exercise is something else. Dark urine, strong swelling or great weakness: see a doctor at once.
Active recovery|What can I do on my day off?|If you sweat and breathe hard, it is training again.
Periodization|Make me a plan for the next half year.|Real life breaks long plans. Fix the phases and the main goal, and plan the details only 2 to 4 weeks ahead.
Lactate threshold|How fast can I run without burning out?|Lactate itself is not the poison people think. The threshold is a marker, and it moves with training.
Reps in reserve|How close to the limit should I go?|Most people guess too many. Now and then do a safe exercise to the limit to check your guess.
Eccentric phase|Tell me how to lower the weight.|Slow lowering makes muscles more sore the next days. Start with few repeats.
Exposure|Make the photo brighter.|Pure white and pure black areas have no detail left, and you cannot bring it back later.
Aperture|Take the portrait with a professional camera.|The numbers go backwards: f/1.8 is a big opening, f/16 a tiny one.
Shutter speed|Make the action photo sharp.|A short time needs a lot of light. In a dark hall the photo gets dark or noisy.
Time-lapse|Show the city from day to night quickly.|The camera must not move, and the light must not jump between photos. Use a tripod and fixed settings.
Vector graphic|Make a logo I can use everywhere.|Photos do not work this way. An AI image in the "vector look" is usually still made of pixels.
White balance|Fix the yellow color in the photo.|A sunset should stay orange. Do not correct a color that belongs to the mood.
Three-point lighting|Light the interview professionally.|If all three lamps are equally bright, the face looks flat.
High-key lighting|Make the photo bright and friendly.|Bright does not mean burnt out. The skin and the product still need visible detail.
Tracking shot|Film the person walking.|A camera that only turns on a tripod is a pan. Here the whole camera must travel.
Over-the-shoulder shot|Show two people talking.|Stay on the same side of both people when you cut, or they seem to look away from each other.
Image-to-image|Make my drawing look better.|The strength decides everything: low changes almost nothing, high forgets your picture. Some tools count the other way: high keeps more of your picture.
Rack focus|First show the ring and then the couple.|It works only when the sharp area is thin, so use a wide open lens and enough distance between the two things.
Tilt-shift|Make the city look small and cute.|It works from above, with small people and cars. At eye level it only looks like a mistake.
Crosshair|Show me where I am shooting|One color gets lost on some backgrounds. Add a thin dark outline.
Collision detection|The player walks through walls, fix it|A very fast object can jump over a thin wall between two frames. Use continuous checks for bullets.
Frame rate|Make the game run smoother|A high average can hide short stops. Look at the slowest frames too.
Parry|Let me stop attacks if I am quick|If the window is too short, players ignore it and only dodge. Test it with new players.
Dodge roll|Let the hero get away from attacks|If it is free, players tumble all the time. Give it a cost or a short pause.
Damage numbers|Show how strong my hits are|With 30 enemies the screen fills with digits. Add up fast hits into one figure.
Key rebinding|Let people change the controls|The help texts must show the new button too, not the old default.
Charge attack|Make a stronger attack when I hold the button|Show clearly when it is full. Without a sound or flash players hold too long.
Delta time|The game runs too fast on my new computer|After a long pause the value is huge and objects jump. Cap it at about 0.1 s.
Raycast|Find out what the player is looking at|It has no thickness and slips through small gaps. Use a thick version, such as a sphere cast, for feet and hands.
Linear interpolation|Move it smoothly from here to there|It starts and stops hard. Add easing when the movement should feel natural.
Terminal velocity|Do not let the player fall too fast|Without a limit a falling hero can pass through a thin floor in one frame.
Hitstun|Stop enemies from hitting back at once|If it is longer than the pause between blows, the victim never gets free again.
Lock-on|Keep the camera on the enemy|Let players switch targets fast. A camera stuck on the wrong enemy feels worse than none.
Friction|The character slides too much|Friction that also works on walls makes players stick to them in the air. Set it to zero there.
Quick time event|Make the cutscene more interactive|Failing means watching the same film again. Restart right before the button, not at the start.
Fixed timestep|Physics behaves differently on every computer|If the computer cannot keep up, steps pile up and it gets even slower. Limit the steps per frame.
Active frames|The sword hurts even when it is not moving|Too many of them and enemies run into a blade that already looks still.
Super armor|The big enemy should not stop at every hit|Show it with a glow or a sound. Otherwise players think that their hits did not count.
Boss fight|Make a strong enemy at the end|Only more health makes it long, not good. It should test what the level has taught.
Experience points|The player should grow stronger over time|People do what brings points. If only killing pays, nobody will talk or explore.
Hit points|How much can the enemy survive|Big numbers with small changes tell the player nothing. One hit should be visible on the bar.
Power-up|Something that makes me stronger for a while|If it is too strong, the match is only a race to the place where it appears.
Critical hit|Sometimes my attack should be stronger|10 % chance of double damage raises the average only by 10 %. Balance with the average.
Grinding|I am bored of killing the same enemies|Some players enjoy it as calm work. Make it possible, but not required.
Side quest|Give the player something extra to do|Ten errands of the type "bring me 5 herbs" feel like work. Give each one a small story.
Status effect|Enemies should be able to poison me|If it is only a tiny icon, players do not see why they are dying. Change the body too.
Matchmaking|Players keep getting unfair opponents|With few players online, a strict rule means endless waiting. Widen the range with time.
Progression gating|Players go to the hard area too early|A closed way with no reason feels unfair. Show what is missing.
Fog of war|Hide the enemy army from the player|Check it on the server in online games. If the data is on the computer, cheaters can read it.
Counterplay|This ability is unfair, make it weaker|Weaker numbers do not help if there is still nothing to do against it.
Time to kill|Players die too fast|Count from the first bullet that lands. Real fights take longer, because people miss.
Diminishing returns|Players put all points into one skill|Show the real effect in numbers. Otherwise players waste points without knowing.
Hub world|A place where the player picks levels|If it is too big, it becomes a long walk between the parts that are fun.
Difficulty spike|Players give up at level six|The makers do not feel it, because they have played the level a hundred times. Watch new players.
Dynamic difficulty adjustment|Make the game easier for weak players|If players notice it, some lose on purpose to get an easier game.
Output randomness|The game feels unfair because of luck|Players feel 90 % as certain. One miss in ten still makes them angry.
Save scumming|Players reload until they get lucky|You do not always have to prevent it. In a single-player game it hurts nobody.
Texture|Make the wall look like bricks|One big mark in the picture shows up again and again when it repeats.
Sprite|Draw a character for my 2D game|Leave a gap of 1 or 2 pixels between them in the sheet, or the edges of neighbours show.
Heads-up display|Show the player all the important numbers|Each new number hides a piece of the world. Show only what is needed now.
Skybox|Put a nice sky into the game|The sun in the picture and the light in the scene must come from the same side.
Post-processing|Make the picture look more like a film|Effects on top do not repair weak lighting. Fix the light first.
Concept art|Show me what the castle could look like|A beautiful picture may be impossible to build. Ask for a side view and sizes too.
Lens flare|Make the sun look dazzling|The human eye does not see it like this. In a first-person game, use little of it.
Ray tracing|Make the reflections real|It costs a lot of time per frame. Offer a switch and a cheaper fallback.
Directional light|Light the whole outdoor scene|Moving it changes nothing. Only its rotation matters.
Alpha channel|Remove the white box around my logo|JPG cannot store it, so the see-through parts become a solid color.
Emissive material|Make the sign glow in the dark|In many engines it does not light the things around it. Add a lamp or bake the light.
Orthographic projection|Turn off the perspective|You cannot see how far a thing is. Show depth with shadows or overlap.
Screen tearing|The picture breaks when I turn around|The usual cure, waiting for the monitor, can add a little delay to the controls.
Nine-slice scaling|My button looks ugly when it is wide|Patterns on the edges get stretched too. Keep them plain or let them repeat.
Mipmap|The ground flickers in the distance|They need about one third more memory. Pictures in a flat menu usually do not need them.
Subsurface scattering|The skin looks like plastic|Too much of it turns people into wax candles.
Overdraw|The game slows down when there is smoke|Fewer objects do not always help. A few big see-through ones can be worse than many small ones.
Sound effect|Add some noises to the game|The same file a hundred times gets on the nerves. Make several versions.
Melody|Write something catchy|Too many big jumps make it hard to sing. Mix steps with a few jumps.
Mixing|I cannot hear the singer well|Turning everything up helps nothing. First turn down what covers the voice.
Crossfade|Change the music without a hard cut|Two songs in different keys or speeds clash while both are playing.
Voice-over|Someone should explain the video|Do not describe what everybody can see. Tell what the picture does not show.
Panning|The sound should come from the left|On a single phone speaker nobody hears it. Never hide important information there.
Text to speech|Let the computer say this sentence|Names, numbers and short forms often come out wrong. Listen to all of them.
Crescendo|Make the music more and more exciting|It means the growing, not the loudest moment at the end.
Clipping|The recording crackles in loud parts|Turning it down afterwards does not bring the lost tops back. Record again, quieter.
Attenuation|The fire is as loud from far away|A curve that never reaches zero leaves hundreds of quiet sounds playing for nothing.
MIDI|Give me the notes so I can change them|It has no sound of its own. The same file can sound like a piano or like a toy.
Stinger|Play something dramatic when I get caught|If it comes every minute, nobody jumps any more. Keep it for big moments.
Time signature|Make it sound like a waltz|It says nothing about speed. A waltz can be slow or fast.
Sample rate|Record the sound in better quality|If the player expects another value, the voice sounds too high and fast or too low and slow.
Mastering|Make my song sound finished|It cannot rescue a bad balance. If the voice is too quiet, go one step back.
Key change|Make the last chorus more powerful|The singer must still reach the highest note. Check the range first.
ADSR envelope|The synth sounds too hard at the start|Three of the values are times, but sustain is a level. Do not set it in seconds.
Voice stealing|Some sounds are missing in big battles|If the rule takes the oldest one, it may cut off the music or an important line.
Syncopation|Make the rhythm more fun to dance to|If every accent is off the beat, nobody feels the beat any more. Keep one part steady.
Mesh|Make me a chair for my 3D scene.|It is only the skin of the object. Color comes from materials, and movement comes from bones.
Extrusion|Turn the flat plan into walls.|Pressing the key and then cancelling can leave a second face in the same place. Merge points that lie on each other.
Digital sculpting|Make a detailed monster head.|The result has millions of faces. It needs a lighter copy before it can move in a game.
Rendering|Turn my 3D scene into a nice picture.|One slow setting is multiplied by every image. At 24 images per second, 10 seconds of film need 240 pictures.
Motion capture|Make the character move like a real person.|Raw recordings shake and feet slide. Plan time to clean them.
T-pose|Draw a character that I can animate later.|Shoulders can bend badly from this position. Many artists lower the arms by about 45 degrees instead.
Subdivision surface|Make the blocky shape smooth.|Each step makes four times as many faces. Three steps turn 1,000 faces into 64,000.
Edge loop|Fix the elbow, it bends in an ugly way.|It stops where the four-sided pattern breaks, for example at a triangle.
Face normal|Some walls of my model are missing, fix it.|After you mirror an object with a negative scale, the directions can turn inside out.
Blend shape|Make the face able to smile and talk.|Both forms need the same points in the same order. Adding one point later breaks the saved forms.
Forward kinematics|Make the arms swing naturally.|It is bad for a hand that must stay on a table. Every turn of the shoulder moves the hand away.
Animation curve|Make the movement less robotic.|A smooth line can swing past the end value, and then a foot goes through the floor. Check the handles.
Collision mesh|Stop the player from walking through the rocks.|If it is bigger than the visible object, players bump into air. Turn on the debug view and look.
Photogrammetry|Turn my photos into a 3D object.|Shiny, clear and moving things fail. The software cannot find the same spot in two photos.
Animation retargeting|Use the same dance on my other character.|Different arm lengths break contact. Hands that met in a clap can miss or pass through each other.
Gimbal lock|My camera spins strangely when I look up.|Changing the rotation order only moves the problem to another angle. Quaternions avoid it.
Instancing|Fill the field with grass but keep it fast.|All copies share one shape. If each one needs its own form, the advantage is gone.
Protagonist|Give me a person for my story.|This person need not be good or likeable. They must want something and act.
Antagonist|Add a bad guy to the story.|They do not have to be evil. A storm or an honest rival can do the job too.
Backstory|Tell me more about this character.|Do not tell it all at once. Give the reader a small piece only when it matters.
Plot twist|Make the ending more surprising.|A surprise without earlier clues feels like cheating. On a second reading, the signs must be there.
Flashback|Show what happened to them years ago.|It stops the present action. Use it only when the reader already wants to know the answer.
Climax|Make the big moment stronger.|The main character must decide it. If somebody else solves the problem, it feels empty.
Theme|Give my story a deeper sense.|One word such as love is a topic. A full idea such as love needs trust is much more useful.
Trope|Avoid things that everybody has seen before.|It is a tool and not a mistake. It becomes a cliche only when it is used without a new idea.
Story beat|Plan this scene step by step.|If nothing is different afterwards, cut it. A description alone does not count.
Subplot|Give the side characters something to do.|If you can remove it and nothing changes, it only slows the story. It must touch the main one.
MacGuffin|They need something to chase.|If the object has powers that decide the ending, it is no longer only an excuse to run.
Deus ex machina|The ending feels too easy, fix it.|Coincidence may get heroes into trouble. It should not get them out.
Foil|Add a partner for my detective.|This is not automatically an enemy. A best friend often does it better.
Dramatic irony|Make this scene more tense.|Give the reader the secret early. If they learn it together with the character, it is only a surprise.
Hero's journey|Plan a big adventure story.|It is a pattern and not a law. If you follow every step exactly, the story feels like a copy.
Breaking the fourth wall|Let the character talk to the player.|It destroys tension at once. Avoid it in the middle of a scary or sad scene.
In medias res|Make the beginning less boring.|Readers do not know the people yet. Give them one person and one clear goal, or the action means nothing.
Denouement|Write what happens after the big fight.|Too long and the audience puts on its coat. Too short and the ending feels cut off.
Retcon|Bring back the character who died.|Fans remember everything. Change one fact only, and give a reason inside the story.
Checkbox|Let people choose several toppings.|Do not use it when only one answer is allowed. Never tick consent for the user in advance.
Text field|Add a place to type the city.|Keep the label visible. If it stands only inside the box, it disappears when typing starts.
Search bar|Help people find things in my shop.|Plan the page for no results. Do not show only an empty space.
Avatar|Show who wrote each comment.|Many people have no photo. Plan initials as a replacement, or you get broken images.
Date picker|Let people choose the day of the trip.|It is slow for birthdays. Nobody wants to click back 40 years.
Sidebar|Put the menu on the left.|On a phone it eats half of the screen. Hide it behind a button there.
Footer|Put the contact details somewhere on the page.|With infinite scroll nobody can reach it. New content pushes it down forever.
Range slider|Let people choose the price limits.|An exact number is hard to hit, above all with a thumb. Offer a box to type it too.
Chip|Show which filters are switched on.|Do not mix it with a badge. A badge only informs, while this one reacts to a click.
Context menu|Show actions when I click on a row.|Many people never find it. Offer the same actions in a visible place too.
Overflow menu|There are too many buttons in this row.|Do not hide the action that people need most. What is behind the dots is used less.
Floating action button|Make it easy to add a new note.|Use only one per screen. It can cover the last row of a list, so leave space below it.
Faceted filters|Let people filter the shoes.|Values that lead to zero results frustrate people. Show the count or turn the value off.
Tree view|Show folders inside folders.|Beyond four levels people get lost. Add a search above it.
Truncation|Long names break my cards.|Do not cut the part that differs. Ten files that all start with Invoice 2026 look the same.
Alert banner|Tell all users about the problem.|If one is always there, people stop reading it. Keep it for important news.
List-detail view|Show the orders and also their details.|On a phone both parts do not fit. Show the list first and open the item as a new screen.
Split button|Offer more ways to save.|The arrow part is small. On a phone make it at least 44 px wide.
Scrim|Make the page behind the window less visible.|If a click on it closes a half-filled form, the text is lost. Ask first.
Typography|Make the text look better.|More fonts do not make it better. Two fonts and a few sizes are enough for most pages.
Opacity|Make the box a bit see-through.|If you lower it on a whole box, its text fades too. Change only the background color.
Flat design|Make the icons simple and modern.|Buttons can look like plain labels. Give them a filled shape so people know they can click.
Fade-in|Make the pictures appear nicely.|If it takes longer than about half a second, the page feels slow.
Symmetry|Make the invitation look formal and calm.|It can look stiff. Moving one small element out of the middle adds life.
Pastel colors|Use soft and friendly colors.|White or pale text on them cannot be read. Use a dark text color.
Hex code|Tell me exactly which blue you mean.|It does not say how light a color looks. For a series of shades, OKLCH or HSL is easier.
Display font|Use a cooler font for the title.|Never use it for paragraphs. At 14 px its details turn into dirt.
Full-bleed image|Make the photo really big.|On paper it must be about 3 mm larger than the page, or a white line can stay after cutting.
Masonry layout|Show photos of different sizes nicely.|The reading order is unclear. Do not use it for steps or ranked lists.
Analogous colors|Use colors that fit together calmly.|Everything can melt into one. Add a clear difference in lightness.
Semantic colors|Use the right colors for messages.|Some people cannot tell red from green. Add an icon or a word.
Scroll-triggered animation|Make the page more alive when I go down.|If every block does it, the reader always waits for text. Use it in a few places.
Gutter|Put more space between the columns.|It is not the outer margin. In books, the word also means the inner space at the fold.
F-pattern|People do not read my page, change it.|It appears when a text has no structure. Good headings and lists let people find things in a better way.
Swiss style|Make a clean and strict poster.|Without good content it looks cold. The whole effect depends on exact sizes and spacing.
Vertical rhythm|The spaces on this page look random.|One picture with a height of 317 px breaks it. Round heights to the same unit.
Tabular figures|The numbers in my table look messy.|They look too loose inside normal text. Use them only for tables, timers and prices.
Optical alignment|The icon looks wrong in the button.|Do it at the end and by eye. Write the offset down, or somebody will correct it back.
DOM|Change the page with a script|The HTML file and the live page can differ, because scripts add and remove parts after loading.
CSS selector|Make only the prices red|A long chain of tags breaks as soon as somebody changes the HTML. A single class is safer.
Box model|Why is my card too wide|By default, width means only the content. With border-box, it includes padding and border.
Event handler|Do something when I click|Pass the function itself. If you call it by mistake while drawing the page, it runs at once.
Viewport|Make it as big as the screen|On phones, the height changes when the address bar hides. Use the unit dvh or svh instead of vh.
Browser developer tools|Help me find what is broken on my page|Changes you make there are gone after a reload. Copy the good ones into your code.
Favicon|Make a tiny logo for my site|A full logo with text becomes a grey spot at 16 px. Use one letter or one simple shape.
Hot reload|I am tired of refreshing the page|It is only for development. Changes to settings or start-up code often still need a restart.
Conditional rendering|Show the button only sometimes|Hiding a button is not security. The server must check the rights too.
Derived state|Keep the total correct all the time|If the calculation is slow, remember its result. Do not copy it into a second place that you update by hand.
Key prop|My list mixes up the rows|The position in the list is a bad label if rows can move. Use an id from the data.
Responsive images|Make the photos load faster on phones|If the sizes attribute is missing, the browser assumes full width and may load a file that is too big.
Prefetching|Make the next page open instantly|Everything you load for nothing costs the user's data. Do it only for likely next steps.
Focus trap|Fix the Tab key in my popup|There must always be a way out by keyboard, usually Escape. Otherwise the user is stuck.
Pseudo-class|Change the link when I point at it|One colon is for a state or position. Two colons, as in ::before, make a styled part of an element.
Global store|Share the basket between all pages|Do not put everything in it. Text typed in one form belongs to that form.
Stale closure|My counter is stuck at 1|The code looks right, so it is hard to see. Turn on the lint rule that checks effect dependencies.
Render-blocking resource|The page is white for too long|If you delay all styles, the page first appears ugly and then jumps. Keep the styles for the top part.
Islands architecture|Send less JavaScript for my blog|It fits pages made mostly of text. An app where everything reacts to everything gains little.
Long press|Show more options for a message|Nobody can see that it exists. Offer the same actions in a visible place too.
Virtual keyboard|The Send button disappears when I type|It takes a large part of the screen. Test every form with it open on a small phone.
Emulator|Try my app without a phone|It runs on the power of your computer, so it does not show how slow a cheap phone is.
Screen orientation|Make it work when the phone is turned|On Android, turning can rebuild the whole screen. Text that was not saved is lost.
Home screen widget|Show the bus time without opening the app|The phone limits how often it updates. Do not promise seconds.
Geolocation|Show shops near me|Exact position all the time drains the battery and scares people. Ask for the rough one first.
App store review|Get my app accepted|Plan some days for it. If the app needs a login, give the reviewers a test account.
Share sheet|Let people send this to friends|Do not draw your own list of networks. The system one already knows which apps the person uses.
Code signing|My phone will not install the app|Guard the private key and back it up. Someone who steals it can publish in your name.
WebView|Put our web page in the app|It often feels slower than real app screens. Load only pages you trust in it.
Navigation stack|The Back button goes to the wrong page|After login, remove the login screen from the pile. Otherwise Back shows it again.
Density-independent pixel|Same button size on every phone|For text on Android use sp, which also follows the text size chosen by the user.
Over-the-air update|Fix the app without the store|In store apps, only scripts and content can change this way, and Apple does not allow them to change the main purpose of the app. Native code needs a new store version.
Forced update|Make everybody install the new version|Build it into the first version. You cannot add it later to phones that already have the old one.
Geofencing|Remind me when I am near the shop|Small circles are unreliable. Android advises a radius of at least 100 to 150 metres.
App not responding|My app freezes sometimes|It is not a crash, so crash numbers alone may hide it. Watch the freezes too.
Process death|My form is empty when I come back|It rarely happens on a new phone with much memory, so developers miss it. Test it on purpose.
Deferred deep link|Open the right page after installing|The store does not simply pass the target on. The match can fail, so plan a normal start too.
Certificate pinning|Make the app talk only to our server|If the server gets a new key and the app does not know it, every installed copy stops working. Add a backup.
Test case|Check if the discount field works.|"It should work" is not an expected result. Write the exact text or number.
Assertion|Make the tests really check something.|A test that only runs the code and compares nothing is green even when the result is wrong.
Debugging|The total is wrong, please fix it.|Do not change five things at once. Then you do not know which one helped.
Happy path|Build the booking form first simply.|AI often builds and tests only this route. Ask for the errors separately.
Hotfix|Fix the payment quickly, it is urgent.|Bring the change back to the main branch too. Otherwise the bug returns with the next release.
Workaround|Find some way to export the PDF.|It hides the problem. Write down the ticket for the real repair, or it stays forever.
Acceptance test|Let the client check the system.|Agree on the conditions before the work starts. Later everyone remembers them differently.
Throughput|Make the import handle more rows.|More work per minute does not mean a shorter wait for one item. Measure both.
Performance budget|Keep the home page fast, please.|A limit that no tool checks is soon forgotten. Let the build fail.
Boundary value analysis|Test the quantity field with some numbers.|It finds wrong comparisons, such as < instead of <=. It does not find errors in the middle of the range.
Big O notation|Make the search work with more data.|It ignores constant factors. For 20 items the "slower" way can be faster.
Bug triage|Look at these tickets and sort them.|Loud is not the same as serious. Ask how many people it stops and if data is lost.
Distributed tracing|Find out which service is slow.|Every service must pass the ID on. One that drops it cuts the story in two.
Release candidate|Prepare the almost final version.|New features are forbidden from here. Each one would start the checking again.
Exploratory testing|Click around and see what breaks.|Write notes as you go. An error that you cannot repeat is hard to fix.
Property-based testing|Test the date parser with many dates.|The rule must not repeat the code itself, or both contain the same mistake.
Mutation testing|Check if our tests are good.|It runs the tests many times, so it is slow. Use it on the important modules only.
Chaos engineering|Test if the system survives problems.|Start small and with a way to stop at once. Without monitoring you learn nothing.
API key|Connect my script to the map service.|Anyone who has it can spend your money. Do not put it into the code of a web page or a repository.
Firewall|Protect the server from the internet.|It does not read minds. An attack that comes through the allowed web traffic still gets in.
Malware|Write something about dangerous programs.|A virus is only one kind of it. Not every kind slows the computer down, many stay silent.
Ransomware|Protect our files from hackers.|Paying gives no guarantee. A copy that is always connected can get locked too.
Password manager|Help me remember all my passwords.|Everything hangs on the main password. Make it long and turn on a second factor.
Allowlist|Do not accept dangerous files.|The opposite list, of forbidden things, is always missing the newest trick.
Security patch|Update everything so that it is safe.|Attackers read the release notes too. After publication, waiting becomes dangerous.
CAPTCHA|Stop robots from filling in my form.|It annoys people and shuts out some with poor sight. Modern bots often solve it.
Denial-of-service attack|Make sure nobody can crash my shop.|Nothing has to be stolen. With thousands of senders at once, blocking one address does not help.
Man-in-the-middle attack|Make sure nobody reads our traffic.|Encryption helps only if the app also checks who is on the other side. Never switch off that check.
Privilege escalation|Check that users cannot become admins.|Hiding the admin button is not protection. The server must check the role on every request.
Supply chain attack|Make sure our libraries are safe.|Your own code can be perfect and it still happens. Fewer dependencies mean fewer ways in.
Zero-day|There is a new hole, help us.|You cannot update against it. Only other layers help: less access, fewer open services, monitoring.
Output encoding|Show user names safely on the page.|The right way depends on the place. HTML, a web address and JavaScript each need different rules.
Command injection|Make the image converter safe.|Removing a few bad characters is not enough. Do not build one string for the shell at all.
Digital signature|Make sure the update file is real.|It does not hide the content. Anyone can still read it.
Fail closed|Handle errors in the permission check.|For fire doors the opposite is right: people must get out. Decide for each case.
Separation of duties|Make refunds safer against cheating.|Two accounts of one person break it. Check people, not only logins.
Public-key cryptography|Explain how those two keys work.|Check whose key you received. A swapped one means that a stranger reads your messages.
Deployment|Put my app on the internet.|Copying files by hand works until somebody forgets one. Write the steps as a script.
Localhost|My link does not open on another computer.|Inside a container it means the container, not your computer.
Port|The app says the address is in use.|Only one program can normally listen on one number at a time.
SSH|Let me control the server from home.|Test the new settings in a second window first. Otherwise you can lock yourself out.
Uptime|Tell me if my website stops working.|99.9 % sounds perfect, but it still allows about 43 minutes of silence in a month.
Domain name|Find me a good web address.|You do not own it forever. If you forget to renew it, somebody else can take it.
VPN|Let people work from home safely.|It protects the way, not the goal. A fake website stays fake inside the tunnel.
Software as a service|Find me some online program for invoices.|If you stop paying or the company ends, your data may go with it. Check the export first.
Failover|The database must never stop.|A reserve that was never tested often does not start. Practise the switch.
Single point of failure|Check if our system is reliable.|It can also be a person: the only one who knows the password.
Persistent volume|My data disappears after a restart.|It is not a backup. If you delete it or the disk dies, the data is gone.
Container registry|Get my image to the server.|The tag "latest" can point to something else tomorrow. Use an exact version.
Rolling update|Update the servers without stopping.|For a while the old and the new version run together. Both must understand the same database.
Egress fee|Why is my cloud bill so high?|Data going in is usually free, so you notice the cost only when you want to leave.
On-premises|Can we run it without the cloud?|The price of the machines is only a part. Someone must also repair, update and guard them.
Multi-tenancy|Let more companies use my app.|One forgotten filter in a query shows a customer the data of a stranger. Enforce it in the database.
Configuration drift|Why does only this server behave strangely?|Correcting it by hand creates more of it. Change the file and apply it again.
GitOps|Update the servers from our repository.|Passwords must not go into the repository as plain text. Changes by hand are overwritten.
Scale to zero|Do not pay when nobody uses it.|The first visitor waits until it starts again. For a shop, keep one copy awake.
Repository|Look at my project folder.|Everything you ever saved in it stays in the history, also a password you deleted later.
Terminal|Tell me how to start the app.|There is often no undo. Do not run a line that deletes something if you do not understand it.
README|Describe my project for other people.|Old instructions are worse than none. Test the commands on a clean computer.
Push|Save my work online.|After this, others can see it. Check for passwords first.
Clone|Get that GitHub project to my computer.|Downloading a ZIP gives you the files but not the history.
Revert|Undo what you did yesterday.|It does not delete history. If later changes build on the bad one, you get a conflict.
Usage limit|Save tokens, I am running out.|Long chats use it up faster, because the model reads the whole conversation again.
Boilerplate|Prepare the usual start of the file.|It is easy to create and must be maintained forever. If it is too much, use a shared function.
Context engineering|Write a better prompt for my agent.|More is not better. Unneeded files hide the important ones.
Context rot|You are getting worse, please concentrate.|It starts before the window is full. A larger window does not remove it.
Atomic commit|Save the changes in a tidy way.|If the message needs the word "and", it is probably two.
Rebase|Update my branch with the new code.|It rewrites history. Do not do it on a branch that others also work on.
Auto-accept mode|Stop asking me all the time.|Commit first, so you can go back. In Claude Code this mode also allows some commands in the project folder, even deleting files.
Computer use|Click through the old program for me.|It is slower than an API and can click the wrong thing. Text on the screen can also try to give it orders.
Monorepo|Work only on the website part.|It is not a monolith. Projects in one place can still be released separately.
Lockfile|Make it install the same for everyone.|Commit it to Git. Without it, each computer may get different versions.
Agent harness|Make the model work better in my tool.|People often blame the model when the cause is a bad tool description or a missing check.
Reward hacking|Make all the tests pass.|A stricter check alone is not enough. Say what the goal is and which ways are forbidden.
Branch protection|Do not let anyone break main.|A sentence in CLAUDE.md is only a request. This rule sits on the server and cannot be forgotten.
Slogan|Write something catchy for my brand.|It cannot explain the whole offer. If any competitor could use the same line, it is too general.
Caption|Write some text for this picture.|Do not repeat what everybody can see. Add the name, the place, the date or the reason.
Hashtag|Add some tags so more people see it.|Twenty of them look like spam. A few exact ones work better than many popular ones.
Sales copy|Write a nice text about my product.|It has nothing to do with copyright, the legal protection of a work. The claims in the text must be true.
Search engine optimization|Make my website show up on Google.|Results take weeks or months. Nobody can honestly promise first place.
Paraphrasing|Rewrite this so it looks different.|You still have to name the source. Changing only a few words is plagiarism.
Clickbait|Make the title less annoying.|It brings visits today and costs trust tomorrow. A curious title is fine if the text answers it.
Cliché|Make the text sound more original.|A familiar phrase is sometimes the clearest one. Replace it only if you have something more exact.
Evergreen content|Write articles that will not get old.|It still needs care. Check facts, links and pictures about once a year.
Topic sentence|Make my paragraphs clearer.|One paragraph, one idea. If you need two such sentences, split the paragraph.
Click-through rate|Get more people to open my ad.|A high value is worth little if the visitors leave at once. Look at sales too.
Retargeting|Bring back people who did not buy.|Following people for weeks annoys them. In the EU, tracking cookies for ads need consent.
Brand positioning|Make our brand look different.|You cannot be the cheapest and the most luxurious at once. A place you cannot prove is only a wish.
Drip campaign|Send some mails to new users.|Add a stop rule. A person who has already bought should not get "Still thinking?".
Hedging|Make the text sound more confident.|Do not remove all of it. In science and medicine, doubt must be stated.
Pay-per-click|Make ads for me on Google.|A visit is not a sale. Compare the price of the visits with the profit from them.
Engagement rate|Which of my posts are good?|Some tools divide by followers, others by people reached. Compare only numbers made in the same way.
UTM parameter|Show me where the visitors come from.|"Mail" and "mail" count as two sources. Agree on the spelling first, and never use them on links inside your own site.
Nominalization|Make this official text less heavy.|Not every such noun is bad. "The decision" is fine if the reader already knows about it.
Mean|What is the typical number here?|One extreme value pulls it. With salaries or house prices, show the median too.
Weighted average|Combine these scores into one number.|The shares must add up to 100 %. Decide them before you see the results.
Percentage point|How much did the rate go up?|From 4 % to 5 % is 1 of these, but it is also 25 % more. Say which one you use.
Pie chart|Show how the budget is divided.|People compare angles badly. With more than 5 parts or similar parts, use bars.
Stacked bar chart|Show sales by month and by product.|Only the bottom part and the total are easy to compare. The parts in the middle float.
Data visualization|Make these numbers look nice.|A beautiful picture with a wrong scale lies. Check axes, units and the source.
Drill-down|I want to see more detail here.|The parts must add up to the number above. If they do not, trust is gone.
Per capita|Which country drinks the most coffee?|It hides inequality. A high number does not say that everybody has that much.
Time series|Look at these numbers over the year.|Do not shuffle the rows. The order is part of the information.
Normal distribution|Are these values spread the usual way?|Incomes, city sizes and waiting times do not look like this. Check before you use a test that expects it.
Exploratory data analysis|Tell me something about this data.|A pattern you find here is only an idea. Test it on different data.
Box plot|Compare the groups in one chart.|It hides two peaks in the data and the size of the group. Write the number of values below.
Logarithmic scale|The small values are invisible, fix it.|Many readers miss it and think the differences are small. Say it next to the chart. Zero cannot be shown.
Waterfall chart|Explain why the profit changed.|All steps together must lead exactly to the end value. More than about 8 steps are hard to read.
Regression to the mean|Did the training help the worst shops?|If you act only after very bad results, almost anything will seem to help. Use a comparison group.
Imputation|Fill in the empty cells somehow.|The filled values are guesses. Mark them, and first ask why the data is missing.
Deliverable|What will we do in this project?|"Work on the design" is an activity. "12 screens in one file" is something you can hand over.
Pareto principle|What should we fix first?|80 and 20 are not a law, and they do not have to add up to 100. Count your own data.
Kanban board|Show who is working on what.|A board without a limit on open work only shows the chaos. Finish cards before you start new ones.
Gantt chart|Make a plan of the project.|It looks exact, but the lengths are estimates. Update it, or it becomes a decoration.
Stand-up|We need shorter team meetings.|It is not a report to the boss. Discuss long topics afterwards with the two people concerned.
Pilot project|Let us try it somewhere first.|Do not choose only your best shop. It would work there anyway.
Epic|This feature is too big, split it.|It needs an end. If new stories are added forever, it is a theme and not a piece of work.
Story points|How long will these tasks take?|They are not hours, and two teams cannot be compared by them.
Definition of done|Make sure the tasks are really finished.|It is the same for all tasks. What only one task must do belongs in its acceptance criteria.
Business case|Convince my boss to pay for this.|Include the option to do nothing. Without it, the comparison is not honest.
Risk register|What could go wrong with this?|A table that nobody opens after the first week protects nobody. Go through it regularly.
Monthly recurring revenue|How much do we earn from subscriptions?|Do not count one-time fees. Divide a yearly plan by 12.
Network effect|How do we get everybody to use it?|The start is hard, because an empty network has no value. Many users alone are not enough: they must be useful to each other.
Opportunity cost|Is this project worth our time?|It appears on no invoice, so people forget it. Count only the best other option, not all of them.
Sunk cost fallacy|We spent so much, should we continue?|Money already spent can still teach you something. Only do not use it as a reason to go on.
Total addressable market|How big is the market for this?|It is a ceiling and not a plan. "We only need 1 %" convinces nobody.
RICE score|Sort my list of ideas.|The result looks exact, but the inputs are guesses. Use it to start the talk and not to end it.
Kano model|Which features make customers happy?|Delighters age. What surprised people five years ago is expected today.
Filter|Show me only some of the rows.|Hidden rows are still there. A normal SUM counts them too, SUBTOTAL does not.
Freeze panes|The headings disappear when I scroll.|The selected cell decides: everything above it and left of it stays. Select B2 for one row and one column.
Keyboard shortcut|How can I work faster in Excel?|Learn two or three a week. A list of 100 is forgotten by the evening.
Track changes|Correct my text and show me what is different.|Before you send the file out, accept or reject everything. Otherwise the client reads your old price.
Table of contents|Help people find things in my document.|Do not type it by hand. Let the program build it from the headings and update it before printing.
Number format|The numbers look wrong in my table.|Only the look changes. A cell that shows 3 may contain 2.6 and is calculated as 2.6.
Autofill|I do not want to type all the dates.|Check the last cell. A reference without $ signs moves along, and that is not always what you want.
Out-of-office reply|Tell people I am on holiday.|Give strangers no private details, such as an empty house. Set the end date at once.
IF function|Show late or OK in the table.|Five of them inside each other are unreadable. Use IFS or a small lookup table instead.
Helper column|This formula is too long, fix it.|Name it and hide it, but do not delete it. Other formulas depend on it.
Slicer (spreadsheet)|Make the table easier to click through.|One panel controls only the tables connected to it. Check the connections of every chart.
Text to columns|Everything is in one column, help.|It overwrites the cells to the right without much asking. Insert empty columns first.
Circular reference|Excel shows a strange warning, fix it.|The loop may run through five other cells or sheets. Follow the arrows, not only the one cell.
Slide master|Make all my slides look the same.|Text formatted by hand on a single slide does not follow. Reset that slide first.
Heading styles|Format the titles in my document.|Do not choose a level because of its size. Choose the level, then change how it looks.
Wildcard|Find everything that is similar to this.|To search for a real star or question mark in Excel, put a tilde (~) before it.
Array formula|I want one formula for the whole list.|In new Excel the results need empty cells below, otherwise you see #SPILL!. Old Excel needs Ctrl+Shift+Enter.
Goal seek|Which price do I need?|It changes only one cell. For several inputs or limits, use Solver.
Regular expression|Find all the postcodes in here.|A pattern that nobody can read is a risk. Ask for an explanation and test cases with it.
Referral|Write something to get new customers.|Ask after a success, not right after the sale. A reward does not repair a bad service.
Prospecting|Help me find new customers.|It is easy to skip when you are busy. Then there is nobody to sell to three months later.
CRM|Organise my customer contacts.|It is only as good as the notes in it. Too many required fields and people stop filling it in.
Sales quota|How much should my people sell?|A number nobody can reach makes people give up. One set only by revenue leads to big discounts.
Commission|How should I pay my salespeople?|People do what they are paid for. If you pay only for new deals, nobody cares for old customers.
Troubleshooting|My customer's device does not work.|Change one thing at a time. If you change three, you do not know which one helped.
Active listening|Make my support staff nicer.|Repeating every sentence word for word sounds like a parrot. Say the main point, not the words.
Volume discount|Give cheaper prices to big customers.|Check your margin at the lowest step. Without limits, customers order once a year only to get the best price.
Ideal customer profile|Who should we sell to?|It describes a company, not a person. Build it from real good customers, not from wishes.
Customer satisfaction score|Find out if our customers are happy.|Mostly very happy or very angry people answer. Always show how many answered.
Ticket triage|Go through these customer requests.|It is only sorting. If you start solving during it, the urgent request at the bottom waits.
First contact resolution|Solve customer problems faster.|A fast reply is not a solution. Ask the customer if it is solved, do not trust the closed ticket.
Sales cadence|Keep contacting people who do not answer.|Five times the same "did you see my email" is spam. Every contact needs something new and an end.
Buying signal|When is the customer ready?|When you notice it, stop presenting and offer the next step. More arguments can bring new doubts.
Battle card|Why are we better than them?|It gets old fast, so give it an owner and a date. Admit what the rival does better.
Proof of concept|Show the customer that it works.|Agree before the start what counts as success. Otherwise the test never ends and nobody buys.
Champion|Convince the customer's boss for me.|A friendly contact without influence is not one. Test it: ask them to bring you to the boss.
Ticket deflection|Reduce the number of support emails.|Hiding the contact form also lowers the number, but only makes people angry. Measure if they found the answer.
SPIN selling|Give me questions for a sales call.|Too many questions about the situation bore the buyer. Find the basic facts before the call.
Revenue|How much money do we make?|It is not profit. A firm can sell for millions and still lose money.
Net income|What is left at the end?|It is not the cash in the bank. Unpaid invoices and depreciation make the two numbers different.
Asset|What does the company have?|A thing bought with a loan counts too, but the loan stands on the other side of the balance sheet.
Purchase order|Write to the supplier that we want chairs.|It comes from the buyer, before delivery. The invoice comes from the seller, usually after it.
Interest rate|Which loan is cheaper?|Fees are often not in it. Compare the annual percentage rate, which includes most costs.
Expense report|Add up my receipts.|Without receipts, you often get nothing back. Send it soon, because many companies have a deadline.
Audit|Check that our accounting is fine.|It looks at samples, not at every invoice. A clean result does not prove that there is no fraud.
Sunk cost|We already paid so much, should we continue?|People continue bad projects only because they already paid. Look only at future costs and gains.
General ledger|Look at our accounting data.|Details often live in smaller books, and only totals arrive here. Check both when a number looks odd.
Double-entry bookkeeping|Explain how accounting works.|Equal sides do not prove it is right. The amount can be in the wrong account twice.
Month-end close|Help the accountants finish faster.|If you can still change June in August, the reports are not worth much. Lock the month.
Working capital|We need more money for daily business.|A fast-growing firm needs more of it, because stock and wages are paid before customers pay.
EBITDA|Which company earns better?|It is not cash. It ignores loans and new machines, so a firm with old, tired machines looks too good.
Capital expenditure|Which of these costs are big investments?|It does not lower this year's profit at once. The cost is spread over the years of use.
Cost of goods sold|What does one pizza cost us?|Rent of the office and adverts do not belong here. Things still in stock do not count either.
Deferred revenue|Customers paid a year ahead, what now?|The bank account looks rich, but part of the money is a promise. If you stop the service, you may have to give it back.
Hedging (finance)|Protect us from changes in the exchange rate.|It costs money, and you also give up a part of the possible gain. The goal is calm, not profit.
Internal rate of return|Is this investment good in percent?|A high percent on a tiny project can earn less than a lower one on a big project. Look at the money too.
Probation period|Plan the first months of a new employee.|The longest allowed length and the rules differ by country. Say what is missing early, not on the last day.
Shortlist|Choose the best people from these CVs.|Write down the criteria first. Otherwise you pick people who are like you.
Reference check|Ask somebody about this candidate.|Ask the candidate for permission first. Do not call the present boss, who may know nothing about it.
Full-time equivalent|How many people do we really have?|It is not the number of people. Ten people working half the hours are 5, but they need ten chairs and ten contracts.
Mentoring|Help our new people learn from others.|The direct boss is rarely the right person, because people do not show them their doubts.
Severance pay|Tell them they lose the job and get money.|When it must be paid and how much depends on the country and the reason. Check the law first.
Trademark|Protect the name of my coffee.|It protects a sign for certain kinds of goods, not an idea. Another firm may use the same word for something else.
Power of attorney|Write a paper so Petr can sign for me.|Write exactly what is allowed and until when. A general one gives the other person a lot of power.
Breach of contract|They did not do what they promised.|Not every small delay lets you walk away. Read first what the contract says about time to repair it.
Salary band|How much should we pay people?|A person at the top can get no raise without a new role. Tell people about it before that happens.
360-degree feedback|Ask everybody what they think of the manager.|With only two people in a group, everybody knows who wrote what. Use it to learn, not to decide pay.
Due diligence|Is this company safe to buy?|It has to happen before the signature. A seller may stay silent about things you did not ask.
Non-compete clause|Can I work for the other company?|The rules differ a lot. In many countries it is valid only with pay or within narrow limits.
Force majeure|What if something terrible happens?|A higher price or bad planning usually does not count. Many contracts require that you tell the other side quickly.
Jurisdiction|Where do we go to court?|It is not the same as governing law. A court in one country may have to use the law of another.
Statute of limitations|Is it too late to ask for the money?|The length differs by country and type of claim, and some events stop the clock. Do not guess it.
Indemnity|Who pays if somebody sues us?|Without a limit, it can cost more than the whole contract. Look for a maximum amount.
Data processing agreement|Is it ok to give them our customer data?|It does not give you a legal basis to use the data. You still need your own reason.
Span of control|Do our managers have too many people?|No number fits all. Similar, simple work allows more people than new or risky work.
Classroom management|My class is too loud.|Start on the first day. New rules in the middle of a storm rarely work.
Warm-up activity|Start my lesson in a fun way.|Keep it to about five minutes. If it has nothing to do with the topic, it is only a game.
Gap-fill exercise|Make an exercise from this text.|Check every space for a second right answer. If there is one, accept it or change the sentence.
Multiple-choice question|Write a test about the heart.|A learner can guess right without knowing. The longest answer is often the correct one, so keep the lengths equal.
Icebreaker|Make people talk to each other.|Shy people hate being forced to perform. Let them choose what they tell.
Role play|Practise talking to angry guests.|Give time to prepare and a clear goal. Talk about it afterwards, or it stays only a game.
Concept map|Draw how these ideas belong together.|A line without words says little. In a mind map, everything grows from one centre, and lines need no words.
Think-pair-share|Get more pupils to talk in class.|Do not skip the quiet minute, or the fast pupils do all the thinking.
Learning management system|We need a website for our courses.|It stores and counts, but it does not teach. A folder of 200 files is not a course.
Diagnostic assessment|Find out what they already know.|Do not give marks for it. It is useless if you teach the same plan whatever the result is.
Peer assessment|Let pupils correct each other.|Without clear criteria, you get only "nice work". Use it for comments, less for final marks.
Flipped classroom|Use videos for my lessons.|It fails when half of the class did not watch the video. Start with a quick check, and have a plan for them.
Direct instruction|Explain long division to my class.|It is not a long talk. Ask a question every few minutes.
Wait time|Why do the same pupils always answer?|Silence feels longer to you than to them. A simple question about a fact needs less of it.
Mastery learning|Make sure everybody understands before we go on.|Fast pupils need something to do while others practise. The second test must have new questions.
Growth mindset|Motivate my pupils.|Praise for effort alone does not help. Show a better method. Large studies found only small effects on marks.
Zone of proximal development|Give them tasks that are not too easy.|It is different for every pupil and moves all the time. Help must get smaller, or they never do it alone.
Backward design|Plan a course on budgeting.|It is easy to start with a favourite activity. Remove each lesson that does not lead to the goal.
Universal design for learning|Make my lesson good for everybody.|It is not a separate plan for one pupil. The options are open to all from the beginning.
JSON|Give me the data in a clean format.|It allows no comments and no comma after the last item. Dates have no type of their own, so agree on one text form.
HTTP method|Make addresses for reading and deleting orders.|GET must never change data. Browsers and search robots open such links on their own.
Request body|Check the data that people send.|Do not expect one with GET. Many servers and proxies ignore it there.
Query parameter|Let people filter the list by address.|Never put passwords there. Addresses are saved in browser history and in server logs.
CRUD|Make it possible to manage recipes.|Real work is often more than four actions. Cancelling an order is not the same as deleting it.
HTTP header|Send the language along with the call.|Anybody can write any value into them. Do not trust them without a check.
Error handling|Make sure the app does not crash.|Do not catch every problem and stay silent. A hidden failure is harder to find than a crash.
SDK|Connect my app to the payment company.|It can hide what is really sent. Look at the log of real calls when something behaves strangely.
API gateway|Give the phone app one address for everything.|Everything goes through it, so run at least two copies. Keep business rules out of it.
Async/await|Make the waiting not block the program.|It helps with waiting, not with heavy calculation. If you forget the second keyword, you get an unfinished task (in JavaScript, a promise) and not the value.
Time to live|Do not keep the old prices too long.|Too long shows old data, and too short brings little gain. Pick the number by how old the data may be.
Presigned URL|Let users upload files without my server.|Whoever has the link can use it until it expires. Keep the time short, and do not write the link into logs.
gRPC|Make our services talk faster to each other.|Browsers cannot call it directly without an extra layer. The messages are not readable by eye.
Correlation ID|Help me follow a request through the logs.|It breaks as soon as one service forgets to pass it on. Queues and background jobs need it too.
Repository pattern|Move the database code out of my logic.|With a good ORM it can be only an extra empty layer. Add it when it hides something real.
Mutex|Stop two threads from breaking the counter.|It usually works inside one program only. Two servers need a lock that lives in a shared place such as the database.
Saga pattern|Undo everything when one service fails.|Other people can see the half finished state for a moment. Some steps, such as a sent email, cannot be undone.
Transactional outbox|Make sure the message is always sent.|A message can go out twice when the sender stops at a bad moment. The receiver must handle repeats.
Cache stampede|The site goes down every hour for a minute.|A longer expiry only makes it rarer. Let one request do the work, or renew the copy before it runs out.
WHERE clause|Show me only some of the orders.|If you forget it in UPDATE or DELETE, the command changes every row in the table.
One-to-many relationship|Connect the customers with their orders.|The link column belongs in the table on the many side. A list of order numbers in the customer row is a mistake.
Entity-relationship diagram|Draw me how my data fits together.|With 80 tables on one page nobody can read it. Draw one part of the system at a time.
UUID|Give every note an id that is always different.|Fully random ones are spread all over the index and can slow down big tables. Version 7 starts with the time.
Auto-increment|Number the new rows for me.|Gaps are normal after failed inserts. Do not use it for invoice numbers that must have no gaps.
Timestamp|Remember when the order was made.|Save the time zone or use UTC. A plain 02:30 can happen twice on the night when the clocks go back.
Default value|Fill in something when it is empty.|If you send null on purpose, the column stays null. The rule works only when the column is left out.
Data integrity|Make sure nothing in the database is wrong.|Checks in the app are not enough. An import or a second app can go around them, so put rules in the database too.
Upsert|Import the list without making copies.|It needs a unique column to know what the same row means. Without that, you still get duplicates.
Full table scan|Searching for one customer takes far too long.|It is not always bad. For a small table, or when you need most rows, it is the fastest way.
Composite key|Stop people from joining a course twice.|The order of the columns matters for speed. A search by only the second column cannot use the key well.
Cascade delete|Remove the user and everything around them.|One small command can wipe out thousands of rows. Never use it for invoices or other records you must keep.
Common table expression|Make this long query easier to read.|It lives only inside one query. Used many times, it may be calculated again each time, depending on the database.
Stored procedure|Save this set of commands for later.|Logic in the database is easy to forget. Keep the code in Git and test it like all other code.
Backfill|Put values into the old rows as well.|One huge update can lock the table for minutes. Work in small groups with short breaks.
Data lake|Keep all our files somewhere for later.|Without names, owners and descriptions it becomes a swamp where nobody finds anything.
Write-ahead log|Do not lose data when the power goes out.|It can fill the disk when a copy server or an archive job stops reading it. Watch its size.
Point-in-time recovery|Bring back what we deleted this afternoon.|Everything after the chosen moment is gone. Restore to a second server first and copy back only what you need.
Covering index|Make this one query as fast as possible.|Every extra column makes the index bigger and each write slower. Do this only for a few important queries.
Jank|The game lags a bit.|An average of 60 frames per second can hide it. Look at the slowest frames.
Scroll restoration|Fix the page, it always jumps to the top.|The rows must be loaded again first. Otherwise there is nowhere to scroll to.
Core Web Vitals|Make the page better for Google.|Good numbers on your computer say little. Look at the data from real visitors.
Redirect|The old links do not work.|Do not send every old address to the home page. Send each one to the page that replaced it.
Structured data|Make Google understand my page.|Mark only what visitors can really see on the page.
Sitemap|Get my pages into Google.|It helps Google to find pages. It does not promise that they will be shown.
Canonical URL|Google shows the wrong link.|It is a strong hint for Google, not an order. Visitors can still open the other addresses.
Input mask|Fix the date field.|Let people paste a value and delete it normally. Also check it on the server.
Autosave|Do not lose my changes.|Do not use it alone where one wrong change costs money. Show what was changed and let people go back.
Step size|The plus button is annoying.|Fixed small steps are slow for big numbers. Let steps grow, or allow typing.
Level design|Make the map more interesting.|Start with simple boxes and test. Nice models hide a boring space.
Landmark|Players get lost.|If everything is tall and special, nothing helps to find the way.
Point of interest|Put more stuff on the map.|Thirty copies of the same camp are one idea, not thirty places.
Minimap|Show me where I am.|If players watch only it, they stop looking at the world.
Fast travel|Walking takes too long.|If it is free and everywhere, players never see the world between.
Quality-of-life improvement|Make the game less annoying.|Some work is the fun part. Remove the boring clicks, not the challenge.
Exploit|People are cheating.|Fun tricks can stay. Fix those that make the rest of the game useless.
Spawn point|They appear in the wrong place.|Check that the place is free first. Otherwise two of them stand inside each other.
Behavior tree|Make the enemies smarter.|Start with three branches. A tree with fifty is as hard to understand as the code it replaced.
Gravity scale|The jump feels floaty, fix it.|Change it only while the character falls. A higher value all the time also makes the jump lower.
Save point|Do not make players start again.|Never save in the middle of a fall or a fight. The player would load a lost position again and again.
Event log|Look why it crashed.|Red lines are there on healthy servers too. Look at what is new since yesterday.
Service account|Run it with my login.|It lives for years and nobody looks. Give it few rights and a person who owns it.
DHCP|Give each PC an address.|Two of these services in one network give out the same numbers twice.
Subnet|Give the servers addresses.|The number after the slash says how much is fixed: a bigger number is a smaller street.
VLAN|Separate the networks.|It only separates. Who may pass between them is said by the firewall.
Patch management|Keep the servers updated.|Too early breaks things, and too late opens the door. Write down both limits in days.
Group policy|Set it on all computers.|Try it on a test group first. A wrong one locks out everybody at once.
Active Directory|Make accounts for the new people.|Scripts here hit real people. Ask for a dry run with -WhatIf first.
Restore test|Check that the backups are fine.|Never try it over the living system. Use another place.
Incremental backup|Copy the files every night.|To go back, you need the full copy and every step after it. One bad step breaks the chain.
Recovery time objective|Fix it as fast as possible.|Measure it once for real. The first try usually takes three times as long.
Recovery point objective|Make regular backups.|A copy every night means that you accept to lose a day. Say it aloud to the owner.
Test data|Give me some customers.|Fifty nice rows find nothing. The ugly ones find the bugs.
Equivalence partitioning|Test all the ages.|Do not forget the groups of wrong inputs: empty, text, below zero.
Locator|Make the tests find the button.|Two buttons with the same name? Say in which part of the page to look.
Test fixture|Do not repeat the setup.|If two tests share one and one of them changes it, the order of the tests decides the result.
Severity|Which bugs are bad?|It is not the same as priority. Damage and order of work are two columns.
Data contract|Tell them not to change the table.|Without an automatic test, it is only a nice document.
Directed acyclic graph|Run the steps in the right order.|If A waits for B and B waits for A, nothing ever starts.
Slowly changing dimension|Keep the history of the customer.|Join on the date too, not only on the customer number, or each sale counts twice.
Data lineage|Where does this number come from?|A drawing made by hand is old after a month. Let a tool read it from the code.
Data quality check|Make sure the data is right.|A check that only writes to a log changes nothing. Say what stops and who hears of it.
Data freshness|Is the data up to date?|A green pipeline is no proof. It can run every night and load nothing.
Runbook|Write down what to do.|Old commands are dangerous. Try the steps every few months.
Heartbeat|Tell me if the job does not run.|The sign must come at the end of the work. At the start, it proves nothing.
Alert rule|Tell me when something is wrong.|Each message must ask for an action. What only informs belongs on a page.
Monitoring|Keep an eye on the server.|Twenty charts that nobody opens help nobody. Start with three values that hurt customers.
React hook|Do not repeat this logic.|Never call it inside an if or a loop. React counts the calls and mixes them up.
Transcreation|Translate the slogan.|Never use it for contracts or safety texts. There, each word counts.
Post-editing|Fix the AI translation.|A smooth sentence can still be wrong. Read the original, not only the result.
Back-translation|Is the translation right?|In the same chat, the AI remembers the original and simply repeats it. Use a new chat.
Literal translation|It sounds translated.|For learning it helps, for readers it hurts. Say which one you need.
Language register|Make it more formal.|Formal does not mean long or difficult. A formal text can be plain.
Glossary|Always use the same words.|A list without the forbidden words does not help. People keep using the other name.
Proofreading|Check my text.|Without a limit, the AI also changes sentences that were right. Say what must stay.
Localization|Translate our page for Germany.|A perfect translation with foreign prices, holidays and sizes still feels foreign.
L-cut|Show something other than the talking head.|If the picture has nothing to do with the words, people stop to listen.
J-cut|Make the change of scenes softer.|More than two seconds, and people search for the source of the sound.
UTC|The dates are wrong for some users.|A birthday or an opening hour is no moment in the world. Save it as a date or local time, or it moves by a day.
Key message|What do I want to say?|One text, one sentence. With three of them, people remember none.
Talent pool|Keep the good ones for later.|Ask for permission and delete old names. Without an agreement it breaks the data protection law.
Employer branding|Make people want to work for us.|Ask your own people first. If the promise is not true, new colleagues leave in the probation period.
Redundancy|We have to let some people go.|Do not use it to get rid of one person. If you fill the same job again, it can be illegal.
Formal warning|Write him that this cannot go on.|The rules differ by country. Name facts and dates, not character, and let a lawyer read it.
Rejection letter|Tell them no nicely.|Do not write "we will keep your data" without asking, and give no reason that could sound unfair.
Change management|How do we get people to accept it?|A mail on the last day is no plan. People first want to know what they lose.
Service level agreement|They must answer us fast enough.|A number without a consequence is only a wish. Write how it is measured and what happens when it is missed.
Autocomplete|The search should help me while I write.|It needs a limit and a short wait, or each letter sends a request to the server.
Organic reach|Get more people without money.|It is not free. It costs time, and the platform can change the rules overnight.
Influencer marketing|Find somebody famous for our product.|Paid posts must be marked as advertising. And many followers can be bought, so ask for the comments too.
Reach|Did many people see it?|Impressions count every view, also the fifth one of the same person. Do not mix the two.
Bounce rate|People do not stay on the page.|For a page with opening hours, a high number is fine: people found the answer and left.
Seamless texture|Make a texture for the floor.|Edges that fit are not enough. One white stone in the grass shows the repetition again.
Bill of quantities|How much will the building cost?|An amount that is missing here comes back later as extra work with an extra price.
Subcontractor|Tell the other company to hurry.|Your contract is with the main company. Send complaints there, not to the people on the site.
Retention money|Pay them when it is really finished.|Agree on it before the work starts. Holding money back without a contract is simply a late payment.
Staging table|Import the file safely.|Empty it before each load. Otherwise the rows of yesterday go in again.
Managed identity|Connect the app to the database safely.|It only says who the app is. You still have to give it rights to the database.
Packing slip|Put some paper in the box.|It is not an invoice. Leave out prices, because the parcel may be a present.
Dropshipping|Sell without a warehouse.|For the customer you are the seller. Late parcels and returns are your problem, not the factory's.
Chargeback|The bank took my money.|It is not the same as a refund. With a refund you send the money yourself, without a fee.
Discount code|Give my followers something off.|A code without an end and without a limit soon stands on every coupon page.
Product variant|The same thing in more sizes.|Too many versions on one page confuse people. A really different thing deserves its own page.
Average order value|Make people buy more.|One very big order pulls the number up. Look at the median too.
Abandoned cart|People do not finish the order.|First find out why they leave. A mail does not help if the delivery is too expensive.
Bulk insert|Saving is too slow.|One bad row can stop the whole batch. Say what should happen with it.
Incremental load|Make the nightly import faster.|Deleted rows are not in the new ones. Say how the target learns that a row is gone.
Absolute reference|The formula is wrong when I copy it.|$F1 holds only the column and F$1 only the row. Say which of the two may move.
Price elasticity|What happens if we raise the price?|It is different at each price. What was true from 3 to 4 euros need not be true from 6 to 7.
Gross domestic product|Which country is the richest?|A big country has a big number. To compare people, divide it by the number of people.
Inflation|Compare the prices from then and now.|A slower inflation does not mean lower prices. They still rise, only less.
Consumer lag|Kafka is slow, fix it.|A high number is not always bad. Watch if it grows.
Backpressure|Make the pipeline not crash with much data.|A queue without a limit only hides the problem, until the memory is full.
Page margin|The paper looks too full.|A margin of 0 looks fine on the screen, but most printers cannot print to the edge.
Email signature|Make something nice for the end of my mails.|Five logos and a long legal text make a mail of one line look like a leaflet.
Bcc|Send this to all customers.|With Cc, everybody sees every address, and in a clinic that already tells too much.
Contingency|Add some extra money to be safe.|Show it as its own row. Hidden in each price, it is spent without anybody noticing.
Deadline|Do it soon.|"By the end of the week" can be Friday or Sunday. Give a day and an hour.
Change order|Tell the client that the extra work costs more.|Send it before the work starts. Afterwards nobody remembers who agreed to what.
Preheader|Write something nice for the beginning of the newsletter.|If you leave it empty, the inbox shows "Open in browser" there.
Cash on delivery|Let people pay later in my e-shop.|Some people do not open the door. Say who pays for the way back.
Exit ticket|Check if my pupils understood the lesson.|It gets no grade. With a grade, pupils copy instead of showing what they missed.
Shift schedule|Plan work for my people next week.|Without the longest day and the free days, you get a plan that nobody may work.
Plagiarism|Check if my essay is okay.|Changing a few words is not enough. The idea still needs its source.
Counterargument|Make my essay more convincing.|Take the strongest point of the other side. A weak one looks like a trick.
Thesis statement|Write a good beginning for my essay.|A fact is no thesis: nobody can disagree with "Many schools have uniforms".
Swimlane diagram|Show who does what in our process.|One lane for each role, not for each name. People leave, roles stay.
Flowchart|Make a picture of how we do it.|More than ten boxes on one page and nobody reads it. Split it into two.
Merged cells|Make one big box over the table.|Do not merge inside the data: sorting and filtering stop working there.
Answer key|Make a worksheet with answers.|Check it yourself: an AI can make a mistake in its own solutions.
Reading comprehension|Make a text with questions for my class.|Questions that can be answered by copying a sentence do not show understanding.
Jigsaw method|Make a group activity about animals.|Plan time for the second round. Without it the pupils know only their own part.
Testimonial|Put something nice from customers on my page.|Never invent one, and ask the person before you publish the name or photo.
Open rate|Make more people look at my newsletter.|Some mail apps load pictures by themselves and count as opened. Compare it with the clicks.
Return policy|Write something about returns for my shop.|Online shops must often allow more by law. Ask for the rule in your country, and check it.
Object pooling|The game lags when I shoot a lot.|Reset everything when an object comes back: speed, damage and color. Otherwise an old bullet flies on with its old values.
Atmospheric perspective|Give the landscape more depth.|It fades color and contrast, not sharpness. A blurred background is depth of field.
Background removal|Only the cup, please.|Hair, glass and thin handles get rough edges. Zoom in on them before you use the picture.
Expand and contract|Rename the column safely.|Many teams never do the last step. Plan a date for removing the old column.
Distributed lock|Run the job only once.|A server can die with the lock in its hand. Give every lock a time limit.
Cache invalidation|Do not show old data.|If you forget one place that changes the data, old copies stay. A time limit on every copy is the safety net.
Replay value|Make the game longer.|Higher numbers alone are not a new experience. Change decisions, not only difficulty.
Heightmap|Make some hills.|A picture with only 256 greys makes steps on the slopes. Use 16 bits.
Pathfinding|The workers are stupid.|Hundreds of searches in one frame slow the game down. Spread them over time.
Navigation mesh|They get stuck.|Build it again when the map changes. Otherwise they walk around things that are gone.
Off-by-one error|The number is wrong.|Do not just subtract one. Find out where counting starts, at 0 or at 1.
Time scale|Make the test faster.|Physics can break at high speed. Compare a few rounds with normal speed.
Photorealism|Make it look real.|The word alone does little. Name the lens, the light and the small mistakes of real things.
Burned-in subtitles|Add text to the video.|They cannot be changed or switched off later. Keep a version without them.
Thumbnail|Make a catchy picture.|It must be true. If the video does not keep the promise, people leave in seconds.
Cost basis|How much did I earn?|Moving coins between your own accounts is not a new purchase.
`;

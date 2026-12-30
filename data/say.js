// How people describe a word when they do not know it: "id|phrase; phrase; phrase". Loaded after the start, only the search and "Improve my prompt" use it.
export default `
finance/markup|price is what I pay for material plus what I earn
cloud/cost-alert|deploy it cheaply; tell me before the bill gets big
backend/server-sent-events|server tells the client when something changes, without asking
prompting/success-check|it says done but the tests do not even run; it tells me it works and it never tried
design/save-point|the game saves where you were; continue from the same place after I die; players lose their progress
feel/object-pooling|too many bullets on screen make the game slow; use the same enemies again instead of making new ones; lag when many things spawn and disappear
image/atmospheric-perspective|far mountains look blue and pale; make the landscape look deep; distant things fade into the mist
image/background-removal|cut out the product from the photo; only the cup without the table; make it transparent behind the person
backend/expand-and-contract|old and new column exist together for a while; change the database without stopping the app; rename a column and nothing breaks
backend/distributed-lock|only one server should run the job; same task runs on every instance at once; two workers take the same order
backend/cache-invalidation|clear the saved copy when the data changes; empty the cache after an update; page still shows the old price after I edited it
cooking/sous-vide|cook meat slowly in a water bath; meat in a plastic bag in warm water; steak at exact temperature
making/stringing|plastic strings between parts of my 3d print; print looks hairy; spider web on the print
look/tabular-figures|numbers in a table jump when they change; digits have different widths; prices do not line up in the column
prompting/acceptance-criteria|how do we know it is finished; checklist to say yes, this is okay; what must work before I approve it
prompting/constraint|do it but without installing anything extra; it must fit into this budget; you are not allowed to go over this
prompting/context|AI has no idea about my situation; explain my company and project first; it answers like to a total stranger
prompting/few-shot-examples|here are three samples, make more like these; learn my way from these pairs; I show you several, you continue the same
prompting/output-format|give it to me as columns, not paragraphs; I wanted bullets and got long text; tell AI how the reply should look
prompting/reference|make it look like this website; I send you a link, do similar; copy the feeling from this screenshot
prompting/scope|only fix this, don't touch anything else; AI changed things I did not ask for; what is part of the job and what isn't
prompting/decomposition|break this huge job into smaller parts; too much at once, go one by one; divide the project into little tasks
prompting/edge-case|crashes when user types something weird; what if the name has 300 letters; rare situation nobody thought about
prompting/trade-off|faster but more expensive, what do I lose; pros and cons of each way; I can't have both, cheap and good
prompting/grounding|use just the files I gave you; don't answer from your head, quote my PDF; every sentence must be backed by my material
prompting/hallucination|ChatGPT makes things up; it gave me a book that isn't real; AI lies and sounds very sure; the AI invents facts and sources; AI says things that are not true
prompting/rubric|how many points for what, like at school; grade all essays in the same fair way; describe what is a 5 and what a 1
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
agents/context-window|chat is too long and AI forgets the beginning; how much can it read at one time; my file doesn't fit into the AI; Claude forgets what we said at the start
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
agents/tool-use|AI should search the web instead of guessing; let the model call my function; give the AI a calculator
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
image/depth-of-field|only the person sharp, rest blurry; everything is in focus and looks flat; how deep the sharp zone goes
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
aiapps/rag|chatbot that answers from our company PDFs; look it up first, then reply; ask questions to my own documents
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
aiapps/streaming|text appears gradually like in ChatGPT; show reply while it is being written; don't wait for the full message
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
feel/hitstop|game stops for a blink when I strike; tiny pause at the punch to feel power; hits feel weak, no freeze
feel/screen-shake|camera wobbles when bomb goes off; make the picture shiver after big impact; it makes me dizzy, turn off the shaking
feel/coyote-time|I jumped at the edge but fell; let me jump slightly too late; cartoon guy still standing in the air; I miss ledges when I jump
feel/input-buffering|I pressed too early and nothing happened; remember my button until he lands; game eats my jump presses
feel/easing|movement starts and stops too suddenly; make it slow down smoothly at the end; menu slides in like a machine
feel/squash-and-stretch|make the ball rubbery like in cartoons; character looks stiff, no elasticity; flat when landing, long when jumping
feel/knockback|enemy flies backwards when I punch him; hit throws me off the platform; monsters don't move when I hit them
feel/juice|game feels boring to touch, no pop; add sparks, sounds and bounce to everything; it works but there is no satisfaction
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
feel/delta-time|game runs faster on my better PC; movement depends on FPS, fix it; multiply speed by seconds between two pictures
feel/raycast|laser from the player to see what's ahead; what object is under my mouse in 3D; is there a wall between me and him
feel/linear-interpolation|number halfway between A and B; 30 percent of the way from start to end; move smoothly from this point to that
feel/terminal-velocity|falling gets too fast, put a maximum; skydiver doesn't speed up forever; limit how quick he drops
feel/hitstun|enemy is frozen after my punch, can't answer; I get hit and my buttons don't work; how long is he dazed after a blow
feel/lock-on|camera should stay on the enemy I pick; keep looking at the boss like in Zelda; I lose the target while circling him
feel/friction|character slides like on soap; he doesn't stop when I release the key; ice slippery, carpet not
feel/fixed-timestep|physics behaves differently on every PC; calculate movement 50 times per second always; jump height changes with FPS
design/core-loop|what does the player do over and over; fight, collect, upgrade, and again; the heart of the game in one circle
design/telegraphing|let me see the attack is coming; red circle on floor before explosion; I died and couldn't know it; enemy shows what he will do before the attack
design/difficulty-curve|game should get harder little by little; how hard is each level, draw it; first too easy, later too hard
design/progression|I play for hours and nothing improves; give players something new to earn; getting better and opening new stuff
design/risk-and-reward|dangerous way has better treasure; do I dare to go for more gold; double or nothing feeling
design/vertical-slice|one level fully polished to show publisher; short demo that looks like the finished game; make five minutes perfect, rest later
design/greyboxing|build the map from simple cubes first; test the room without any art; ugly level just to try walking
design/emergent-gameplay|players do crazy things we didn't design; fire plus grass plus wind makes surprise; funny stories happen by themselves in game
design/onboarding|new people quit after two minutes, confused; teach the controls without long text; first steps for beginners
design/dominant-strategy|one tactic beats everything; why use anything else, this is best; everyone plays the same way and wins
design/game-mechanic|one thing you can do in the game; the jumping and grappling rule itself; how does this part of play work
design/meta-progression|I died but I keep my upgrades; permanent bonuses between runs; start again a bit stronger, like Hades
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
design/pathfinding|enemies get stuck behind a table; how does he find the way around; A star, shortest route through maze
design/navigation-mesh|mark the floor where NPCs can go; blue walkable area in Unity; characters try to walk on tables and water
visuals/global-illumination|red wall should color the white floor; room is black where lamp doesn't reach; light bounces around like in reality
visuals/ambient-occlusion|objects look like floating, no contact shadow; darker in the corners and cracks; SSAO setting in games, what is it
visuals/rim-light|glowing edge around the character; hero is lost in the dark, separate him; thin bright line on hair and shoulders
visuals/bloom|make the lamps glow; neon with shiny haze around; everything bright is blurry and too glowing
visuals/field-of-view|slider for wider view, I get sick; I see too little on the sides; camera is too zoomed in first person
visuals/parallax|background moves slower than foreground; 2D game looks flat when scrolling; layers sliding differently for 3D feeling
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
sound/reverb|make it sound like in big church; my singing is too dry, add room feeling; voice should ring on like in empty hall
sound/equalization|too much boom, not enough treble; my mic sounds muddy, fix the tones; turn down lows and raise highs
sound/compression-audio|I keep reaching for volume knob during movie; make quiet words and screams more even; tame the sudden peaks in my podcast
sound/loudness-normalization|every song on playlist plays at other volume; make all my videos equally loud; next clip always blasts my ears
sound/seamless-loop|background tune has a gap when it restarts; make the music go round forever without noticing; I hear where the song begins again
sound/tempo|song is too slow for dancing; speed up the beat; how many beats in one minute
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
ui/call-to-action|visitors read but nobody signs up; big Buy now thing; make people click and order; landing page for my game; landing page for my bakery; page that sells my product
ui/empty-state|nothing here yet, what to show; fresh account looks broken with no items; friendly picture and hint when list has zero
ui/skeleton-screen|gray boxes blinking before the text comes; fake outline of page during loading; like Facebook shows gray bars at first
ui/toast|little popup says Saved and vanishes; short notice at the bottom, no clicking needed; brief info bubble after I send
ui/modal|popup in the middle, background goes dark; box I must close first; can't click anything behind the window
ui/accordion|FAQ where questions unfold; click plus sign to see more text; sections that fold open and shut
ui/sticky-header|menu disappears when I go down; keep the top bar glued up there; I must scroll back up for navigation
ui/responsive-layout|page looks broken when I resize the window; everything falls apart on a small screen; same site for phone and big monitor
ui/inline-validation|show red error right when I type badly; I learn about mistakes only after submit; green tick next to field when password ok
ui/design-tokens|change brand color in one place only; variables for all colors and spaces; designers and code use different blues
ui/dropdown|pick your country from the list that unfolds; select box with little arrow; options hidden until I click the field
ui/tooltip|I don't know what this icon does; little text when mouse stays over; yellow help bubble near the cursor
ui/popover|little bubble with profile info when I click; mini window attached to the button; small box with options, page stays usable
ui/side-panel|drawer that comes from the edge; open item info without leaving the list; settings slide in next to content
ui/bottom-sheet|menu comes up from lower edge on mobile; like Google Maps place info I pull up; panel I can drag up with thumb
ui/tabs|switch between Photos, Reviews and Info; like paper folders with labels on top; click label, other content in same place
ui/breadcrumbs|I'm deep in the shop and lost; small links showing which category I am in; go back one level up, Home > Shoes
ui/badge|red dot with number on the icon; show count of unread on the app; little New label on the product
ui/carousel|slideshow with arrows left and right; banner images that rotate; flip through product photos
ui/hero-section|huge photo with slogan at the top; first thing visitors see on homepage; big welcome area with title and button; landing page for my game or shop
ui/card|show products as tiles; little rectangles with photo, name and price; like Pinterest boxes
ui/navigation-bar|main links like Home, Shop, Contact; visitors can't find other pages; menu strip across the top
ui/hamburger-menu|three little stripes in the corner; where did the menu go on mobile; tap the lines and links come out
ui/progress-bar|how many percent is finished; line that fills up while installing; I don't know how long I must wait
ui/spinner|rotating wheel while I wait; app looks frozen, show it is working; circle going round and round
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
ui/autosave|I lost my text when browser closed; like Google Docs, no Save needed; keep my draft while I am typing
look/white-space|let the design breathe; too crowded, I feel claustrophobic; add more air around the text
look/contrast-ratio|pale letters are hard to see in sun; does my text pass accessibility check; colors of text and background too similar; white text on a photo is hard to read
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
look/style-guide|rulebook for logo, colors and tone; everyone makes it other way, need standards; how do we write and design in company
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
frontend/overflow|words run out of the container; content is bigger than div, scrollbar appears; hide what doesn't fit in the div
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
mobile/cold-start|app opens slowly when it was fully closed; first launch after reboot takes ages; second open is quick, first is not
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
backend/idempotency|customer was charged two times; safe to retry without doing it again; double click made two orders
backend/background-job|don't make user wait, do it later; big export blocks the website; send mails behind the scenes
backend/rate-limiting|stop bots hammering my server; max 100 calls per minute; I get 429 too many requests
backend/cache|remember the answer so it's faster; page shows old data after I changed it; don't ask database every time for same thing; old data shown because it was not refreshed
backend/webhook|Stripe should ping my server when paid; let other system call me when done; notify my URL about new order
backend/pagination|give only 20 results, then next 20; page 1, 2, 3 of results; server sends everything in one go, too much; the page with many rows is slow; only 50 orders on one page; load the list in parts, not all at once
backend/race-condition|works sometimes, fails when two click together; same seat sold twice; bug appears only when timing is unlucky; two requests change the same data at once and one is lost; two players pick up the same item at the same time and both get it
backend/dependency-injection|how to swap real email sender for fake one; don't write new inside the class; hand over the database through constructor
backend/api-contract|they send userName, we expect user_name; agree what the JSON looks like beforehand; frontend broke because backend changed a field
backend/monolith|everything in one big program; one codebase, one deploy, keep it simple; huge old app where all is together
backend/rest-api|GET, POST, PUT on /users; standard way for apps to talk over web; let other programs read my data by URL
backend/websocket|chat messages should come instantly both ways; keep line open between browser and server; live game moves without refreshing; server tells the client at once when something changes
backend/polling|check every few seconds for news; are we there yet, again and again; browser keeps asking if report is ready
backend/status-code|what does 500 mean; 200 ok, 404 not found; which number to return when not allowed
backend/middleware|check login before every route; run something on all requests in Express; one step between request and my code
backend/cors|blocked by Access-Control-Allow-Origin; works in Postman but not in browser; localhost:3000 can't call my API
backend/session|I get logged out all the time; stay signed in while I click around; server knows who I am from cookie
backend/jwt|long string starting with eyJ; token with user id inside; login without saving anything on server
backend/microservice|split the big app into small independent ones; each team deploys own little program; payments separate from the rest
backend/message-broker|RabbitMQ or Kafka, thing between services; keep events until other system is ready; services should not call each other directly
backend/cron-job|do backup each night automatically; run script every Monday morning; what means 0 4 * * *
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
data/n-1-query|page hits the db again for every item; hundreds of tiny selects in the log; why so many db calls for one list; query runs once per row; one more database call for every item in the list
data/migration|change table structure without breaking existing records; script to update db layout between versions; my database is behind the new code
data/transaction|do all steps or nothing; half of the changes got saved; undo everything if one step fails
data/normalization|same info repeated in many tables; I must update the phone number everywhere; split big table so nothing repeats
data/foreign-key|stop deleting parent while children use it; column which points to other table's id; db should refuse nonexistent user id
data/primary-key|main id of the table; what makes each record different; I need one field to recognise every entry
data/schema|plan how my database looks; list of all fields and their kinds; blueprint for storing the information
data/deduplication|remove double entries; Jan Novak and J. Novak are one person; clean repeated contacts from my list
data/etl-pipeline|nightly job which copies and reshapes data; collect stuff from many systems automatically; pull, convert and store numbers every day
data/soft-delete|hide the record but keep it; trash bin for database items; let me undelete things later
data/sql-query|write me a select command; how to ask the db something; get list from database with a command
data/join|connect two tables by id; show product name instead of its number; glue columns from another table
data/aggregation|give me totals, not single records; how many and how much altogether; squash many records to one number
data/window-function|rank every row inside its group; compare row with the previous one in SQL; add cumulative amount beside each line
data/view|virtual table made from a select; I always copy the same long select; store my select so others reuse it
data/query-plan|why is my select so slow inside; show how the db searches step by step; does it use the index or not
data/unique-constraint|do not allow two accounts with one email; db must reject a duplicate; block second registration with same login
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
data/one-to-many-relationship|one author, plenty of books; parent with more children in database; each invoice has multiple lines
data/entity-relationship-diagram|draw my database; map of tables with arrows; I need visual overview of the db
data/uuid|long random id with letters and dashes; id which nobody else can generate; ids that cannot be guessed or collide
data/auto-increment|id should count up alone; database numbers new records for me; next id plus one automatically
data/timestamp|remember when exactly it was created; put date and hour to every record; created at and updated at column
data/default-value|use this when field stays empty; prefill column if I send nothing; new users should start as active automatically
data/data-integrity|the records contradict each other; can I trust what is in the database; orphan rows and nonsense values everywhere
data/upsert|insert or update if already there; avoid duplicate error when saving again; save it, new or old, I don't care
data/full-table-scan|db goes through everything to find one thing; query ignores my index; it checks each record from start to end
data/composite-key|id made from two columns; order number plus line number identify it; one column is not enough to be unique
data/cascade-delete|delete parent and children disappear also; leftover rows after I erase a user; remove everything that belongs to it
data/common-table-expression|split long select to readable parts; WITH something AS at the beginning; nested selects are unreadable, give them names
data/stored-procedure|function living inside the database; run logic on the db server, not in app; call one db routine with parameters
data/backfill|old records are empty in the new field; compute the past days that were missed; run the job again for history
data/data-lake|dump everything unprocessed in one storage; giant pile of original files for later; keep data now, structure it someday
quality/reproduction-steps|how do I trigger the bug again; tell me exactly what you clicked before; works for me, how did you break it
quality/root-cause|why does it really happen; stop fixing symptoms only; error returns because we don't know the reason
quality/regression-test|old bug came back again; make sure it never breaks again; new change broke something that worked before
quality/unit-test|check one function alone; tiny check for a single method; verify that function returns correct number
quality/end-to-end-test|simulate real user from login to payment; script that opens browser and clicks everything; check whole app like a customer would
quality/refactoring|clean up my ugly code; rewrite it nicer but same behaviour; code is spaghetti, make it readable
quality/profiling|which function eats most time; find what makes my program slow; show me CPU usage by function
quality/p95-latency|slowest five percent of requests; most people fast, unlucky ones wait; response time for nearly everyone, not average
quality/ci-pipeline|run tests automatically after every push; GitHub should check my code itself; red cross next to my commit
quality/rollback|undo the last release; go back to yesterday's version fast; update broke everything, put previous back
quality/feature-flag|turn new function on for some users; hide unfinished function in live app; on/off button for new stuff, no redeploy
quality/observability|we are blind when production has problems; see what happens inside the running system; no idea why server behaves strange
quality/technical-debt|we did it fast and now we suffer; old hacks make everything harder; code we must repay later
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
quality/log-level|too much noise in logs, only errors please; switch between debug, info, warning; hide unimportant messages in the console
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
quality/boundary-value-analysis|check the edge numbers, minimum and maximum; off by one error at the limit; test zero, one, max and max plus one
quality/big-o-notation|O(n) or O(n squared), what is it; does it get much slower with more items; how to describe algorithm speed in theory
quality/bug-triage|too many bugs, which to fix first; go over bug list and set priority; decide what is critical and what can wait
quality/distributed-tracing|which microservice is the slow one; track one request across all services; see the path of call between servers
quality/release-candidate|almost final version, last check; RC1 before we ship; if nobody complains, we publish this build
quality/exploratory-testing|just play with it and find bugs; test freely without a plan; poke around the app and try to break
security/authentication|check that user is really him; add login to my app; is it really Peter who signs in
security/authorization|normal user can see admin stuff; who is allowed to delete this; logged in but should not have access here
security/secret-management|I pushed my password to git; where to store tokens for production; hide credentials from the source
security/sql-injection|hacker writes DROP TABLE in the form; apostrophe in login field breaks my db; user text gets glued into the query
security/cross-site-scripting|someone put javascript in his nickname; strange popup appears from a user's post; stop people inserting code tags to posts
security/input-validation|users type nonsense in the form; reject wrong email or negative number; never trust what comes from the client
security/least-privilege|give him just what he needs; everybody is admin here, too much power; limit account to minimum rights
security/prompt-injection|chatbot follows orders from a document; trick text says ignore previous instructions; email makes my AI assistant do bad things
security/threat-model|what bad could happen and from who; think like a hacker about our app; which dangers should we protect against first
security/password-hashing|don't save passwords as plain text; scramble login secrets so nobody turns them back; how to store login passwords safely
security/dependency-audit|are my npm libraries safe; scan installed packages for security holes; npm says 12 high severity problems
security/two-factor-authentication|confirm login with SMS or app; password alone is not enough; stolen password should not let them in
security/single-sign-on|log in once and be everywhere; too many logins at work; use our Microsoft login in every program
security/oauth|login with Google button; let other app use my account safely; app asks permission to see my contacts
security/role-based-access-control|admin, editor, viewer with different permissions; permissions by job position; new accountant should get rights automatically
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
security/captcha|click all pictures with traffic lights; prove I am not a robot; bots fill my contact form with spam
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
cloud/serverless-function|code sleeps and wakes on request; like AWS Lambda, pay per run; I don't want server for one tiny script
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
cloud/failover|backup server jumps in when first crashes; switch to spare automatically; primary is dead, secondary continues
cloud/single-point-of-failure|if this one thing breaks, all is dead; everything depends on one machine; no spare for the most critical piece
cloud/persistent-volume|docker loses my database after restart; keep files outside the container; folder that survives when pod dies
cloud/container-registry|where to push my docker images; Docker Hub but private for us; server can't pull my image
cloud/rolling-update|upgrade servers gradually without downtime; swap instances one at a time; no maintenance break during new version
cloud/on-premises|server in our basement, no cloud; we host everything ourselves; data can't leave our company building
cloud/multi-tenancy|many client firms in one installation; customer A saw customer B's records; one app shared by all companies, separated
writing/target-audience|who am I writing this for; make it for young mothers, not everyone; which readers should we aim at
writing/tone-of-voice|make it sound friendlier, less stiff; text doesn't feel like our brand; should we be funny or serious; email to my boss, polite and nice
writing/value-proposition|why should anyone choose us; explain our benefit in one sentence; visitors don't understand what we offer; landing page for my game or shop
writing/hook-writing|catch attention in first seconds; the beginning is dull, nobody continues; start my post with something grabbing
writing/executive-summary|shorten the report for management; one page for busy director; put conclusion first, details later
writing/active-voice|say who did it, not "was done"; sentences sound passive and official; write "we decided" instead of "it was decided"
writing/copy-editing|polish my text but keep my style; fix mistakes and strange sentences; proofread this and make it consistent
writing/search-intent|why do people google this; visitors leave, they expected other content; do they want to buy or just learn
writing/a-b-test|which button color works better, try both; half visitors see one, half the other; compare two variants on real people
writing/headline|give me catchy name for the article; big text at the top is weak; ten ideas for title of my blog post
writing/outline|make structure first, then the text; bullet plan for my essay; which chapters and in what order
writing/plain-language|write it so my grandma understands; too complicated, use simple words; explain without long official sentences
writing/jargon|too many expert expressions; I don't understand their professional slang; replace technical words for normal people
writing/transition|text jumps from topic to topic; connect these two paragraphs smoothly; sections don't flow together
writing/storytelling|make it like a story, not facts; tell it with hero and problem; presentation is dry, add human experience
writing/social-proof|show reviews and logos of clients; how to look trustworthy with testimonials; ten thousand people already use it, say that; landing page for my game or shop; customers write how good it was
writing/unique-selling-point|what makes us different from the others; only we can do this; one reason that rivals can't copy
writing/buyer-persona|imagine our ideal client, Jana, 35, two kids; invent example customer with hobbies and worries; portrait of who buys from us
writing/newsletter|monthly mail with news for my fans; collect emails and write them weekly; how to send updates to subscribers
writing/subject-line|nobody opens my mails; what to write in the first row of email; short mail title that gets opened; write an email to my boss or a colleague
writing/landing-page|single website screen for my campaign; where should people arrive after clicking the ad; simple page with one button to sign up
writing/meta-description|grey text below title in Google results; Google shows wrong text about my site; write 155 characters for search result
writing/keyword|which words do people google; what phrase should my article target; find terms with many searches
writing/backlink|get other sites to mention me with link; who links to my page; more websites should point to us
writing/content-calendar|what to post on which day; schedule for Instagram and blog; we publish chaotically, make a plan
writing/repurposing|make tweets from my podcast; reuse old article as video; one content, use it on more channels
writing/press-release|official message for newspapers; we opened new factory, tell the media; text to send to reporters
writing/slogan|catchy phrase like "Just do it"; short sentence under our logo; motto for my company
writing/caption|what to write below my Instagram picture; short description under the image; text to go with this photo
writing/hashtag|which tags with hash to add; words like #travel under post; get found on Instagram by topic
writing/sales-copy|write text that sells my product; description is boring, nobody orders; convince visitor to order now
writing/search-engine-optimization|nobody finds my website on Google; get higher in search for free; how to be first in Google results
writing/paraphrasing|rewrite this so it isn't copied; same idea, other words; rephrase the paragraph for my thesis
writing/clickbait|"you won't believe what happened" titles; headline lies to get clicks; I opened it and there was nothing
writing/clich|phrase is worn out, everybody uses it; sounds like every motivational poster; replace these tired expressions
writing/evergreen-content|articles that never get old; topic useful also next year; write something that brings visitors forever
writing/topic-sentence|first sentence should tell the point of paragraph; I don't know what this paragraph wants to say; start each paragraph with main thought
writing/click-through-rate|many see my ad, few open it; how many percent click on it; CTR is low, improve it
writing/retargeting|ads follow me after I visited eshop; remind people who left without buying; advertise again to previous visitors
writing/brand-positioning|are we the cheap one or luxury one; how should people think about our company; find our spot on the market
writing/drip-campaign|automatic welcome emails one after another; send mail series after registration; follow-up messages by schedule, no manual work
writing/hedging|too many maybes, sound more sure; author is afraid to say it directly; remove "it seems" and "could be"
writing/pay-per-click|Google Ads, how much for one click; I pay only when someone visits; cost for each visitor from advertisement
writing/engagement-rate|many followers but nobody reacts; percentage of fans who interact; how active is my Instagram audience
writing/utm-parameter|did visitors come from Facebook or mail; those ?source= things behind URL; mark my links to track campaigns
writing/sitemap|xml with all urls for Google; Google doesn't find my subpages; map of my web for robots
analysis/pivot-table|Excel, summarize big list by category; drag fields to rows and columns; turn long list into small overview
analysis/outlier|one crazy number spoils my chart; value that doesn't fit the rest; suspicious extreme, should I remove it
analysis/median|half are above, half below; typical wage without rich people distorting; number exactly in the center of the list
analysis/correlation|when one goes up, other also does; are these two things connected; more ads, more sales, is there relation
analysis/cohort-analysis|follow new users by month of signup; do January customers behave differently than June ones; table of returning users by start month
analysis/baseline|what was it before we changed anything; is 500 good, compared to what; measure the usual state first
analysis/conversion-rate|how many percent of visitors buy; lots of traffic but few orders; 3 of 100 visitors ordered
analysis/funnel|where do we lose people before payment; cart, address, payment, how many drop out; visitors, signups, buyers, fewer each step
analysis/sample-size|how many people should I survey; only ten answers, is it enough; too few respondents to believe it
analysis/key-performance-indicator|which metrics should boss watch; how do we measure success; most important figures for my team
analysis/trend|are we growing or falling overall; where are numbers heading; ignore small jumps, show general direction
analysis/seasonality|ice cream sells only in summer; same peak each year before Christmas; is the drop normal for January
analysis/moving-average|chart is too jumpy, calm it down; average of last seven days for each day; smooth out daily noise
analysis/year-over-year|are we better than same month last year; growth against 2025; compare Q1 with previous year's Q1
analysis/standard-deviation|how much do numbers vary from average; same mean but one is wild; STDEV in Excel, what does it say
analysis/percentile|am I in top ten percent; my baby is taller than 80 of 100; how many are below me in ranking
analysis/distribution|what shape do my values have; histogram, how many small and big ones; where are most of the numbers
analysis/confidence-interval|plus minus how much; we think it's between 40 and 46; how sure is this estimate, give margins
analysis/statistical-significance|could the result be just accident; p value under 0.05; can I trust that B won
analysis/regression-analysis|fit a line through my data; what influences the price and how strongly; predict salary from age and education
analysis/forecast|guess next quarter's sales; how much stock will we need in May; predict future from past numbers
analysis/segmentation|split clients to types; not all buyers are same, group them; loyal, occasional and sleeping customers
analysis/missing-data|many empty cells in my survey; people skipped questions, what now; holes in the dataset, delete or fill
analysis/data-cleaning|my Excel is a mess, fix it; typos and mixed formats in the export; tidy the table before I count anything
analysis/dashboard|see all important numbers at a glance; live overview for the boss on TV; one page with charts, updated automatically
analysis/bar-chart|graph with columns, which is tallest; rectangles next to each other to compare cities; simple graph for ranking products
analysis/line-chart|graph of temperature over the year; curve going up and down by date; draw how price moved each month
analysis/scatter-plot|dots on x and y; cloud of points, is there pattern; plot height against weight
analysis/mean|usual average of numbers; sum it and split equally; AVERAGE function in Excel
analysis/weighted-average|some grades are more important; average where big orders matter more; test is 60 %, homework 40 %
analysis/percentage-point|10 % became 12 %, plus two or twenty; difference between two percents, how to say; interest went up by half of percent
analysis/pie-chart|round graph like a cake; show market shares in a circle; pizza graph with colored pieces
analysis/stacked-bar-chart|columns divided by color inside; bar made from smaller pieces; show whole and its parts for each month
analysis/data-visualization|make nice graphs from my numbers; nobody reads the table, draw it; turn Excel into something people can see
analysis/drill-down|click on number and see what's inside; go from year to month to day; open the sum and show details
analysis/per-capita|beer consumption for one inhabitant; compare small and large country fairly; how much is it on one head
analysis/time-series|measurements by hour, like temperature sensor; stock prices day after day; sequence of values with dates
analysis/normal-distribution|curve shaped like a bell; most people average height, few giants; Gauss shape in my values
analysis/exploratory-data-analysis|first look at new dataset; what interesting is in this file; get to know the data before modelling
analysis/box-plot|rectangle with whiskers; graph with box, line inside and dots outside; compare spread of salaries between departments
analysis/logarithmic-scale|axis goes 1, 10, 100, 1000; small values are invisible next to huge ones; graph where growth looks straight
analysis/waterfall-chart|floating green and red columns; explain how revenue became profit; graph of pluses and minuses between two totals
product/mvp|launch simple version first and see; what is the minimum we must build; don't build everything, test interest cheaply
product/user-story|as a customer I want something so that; write requirement from user's eyes; short card who wants what and why
product/specification|exact description of what to program; developers built something else than I wanted; write detailed requirements before coding
product/prioritization|everything is important, what first; too many ideas, help me choose; sort the tasks by importance
product/churn|customers are leaving us; how many people cancelled subscription; we lose users faster than expected; customers who stop paying
product/stakeholder|who has to be asked about this; everyone who has a say in it; people we should keep informed
product/roadmap|plan of features for next year; when will which feature come; show customers where product is heading
product/backlog|pile of things to do someday; where to write all future tasks; endless to-do list of the dev team
product/sprint|what we finish in next two weeks; short work cycle in scrum; fixed period, then we show results
product/milestone|big checkpoint in the project; first version done by June, mark it; key dates we must reach
product/dependency|I am waiting for other team; can't start until they finish; what blocks this task
product/scope-creep|client always adds one more thing; it was small job, now it's huge; how to stop endless extra requests
product/product-market-fit|does market really need our thing; customers love it and tell friends; found what people truly want to buy
product/hypothesis|I guess shorter form brings more orders; assumption we should verify; if we do this, that will happen
product/customer-interview|ask people what troubles them; which questions to ask potential users; talk with buyers face to face
product/pain-point|what makes our customers angry; biggest frustration with current solution; where does it hurt the users
product/customer-journey|map what buyer experiences from start to end; how do people get to us and continue; every touch with our brand, in order
product/wireframe|black and white sketch of my app; just boxes where things will be; layout drawing without design
product/prototype|clickable fake of the app; quick model to show the idea; something to try before we program it
product/usability-test|watch my mom use the app; are people confused by our screen; let five strangers try it, observe
product/business-model|how will we make money; subscription, ads or commission, which one; explain how this company works and earns
product/customer-acquisition-cost|we spend too much on ads per buyer; marketing divided by new customers; how expensive is it to win someone
product/lifetime-value|how much money one client leaves over years; is loyal customer worth the ad price; total earned from a person altogether
product/retention|users try once and never return; how to keep people in the app; how many are still active after 30 days
product/activation|registered but never really started; new users don't get to the aha moment; get people to do first important thing
product/go-to-market-plan|how to launch and sell it; where, to whom and for how much; product finished, now first customers please
product/competitive-analysis|compare us with other firms; what do rivals do better; table of similar products and prices
product/retrospective|team meeting about what to improve; what was good, what was bad last sprint; look back and learn together
product/okr|company goals for quarter with measurable results; set ambitious aim and how to measure; goal system from Google
product/deliverable|what exactly do I hand over; list of outputs client receives; what will be in my hands at the end
product/pareto-principle|the 80/20 rule; few clients make nearly all revenue; small effort gives most of the benefit
product/kanban-board|Trello with columns and tickets; see who works on what, sticky notes; drag tasks to finished
product/gantt-chart|timeline with stripes for tasks; project schedule graph, what overlaps; draw plan of building house by weeks
product/stand-up|quick daily meeting on feet; yesterday, today, any problems; short morning call of the team
product/pilot-project|try it small first, then everywhere; test with one branch before all; trial run with few real customers
product/epic|huge task to be cut to smaller ones; big Jira item over several sprints; group of related stories under one roof
product/story-points|estimate difficulty, not hours; is it a 3 or 5, Fibonacci; planning poker numbers
product/definition-of-done|when is a task really finished; he says ready but it's not tested; common rules before closing ticket
product/business-case|convince boss to give money; will this investment pay back; justify the project with numbers
product/risk-register|table of dangers in our project; what could go wrong and who handles it; track possible troubles with probability
product/monthly-recurring-revenue|stable subscription money each month; how much do subscribers pay us monthly together; MRR of my startup
product/network-effect|everybody is there so I must be too; more users, better product for all; why nobody can beat WhatsApp
product/opportunity-cost|what do I lose by picking this; same time could earn more elsewhere; price of saying no to other option
product/sunk-cost-fallacy|we already paid so much, can't stop now; I finish bad movie because I bought ticket; throwing good money after bad
product/total-addressable-market|how big is the whole market; maximum we could earn if everybody bought; TAM slide for investors
product/rice-score|formula to rank features; reach, impact, confidence, effort; give points to ideas and compare
office/cell-reference|use number from another box in calculation; what does $A$1 mean; formula shifts when copied, lock it
office/lookup-formula|what VLOOKUP does in Excel; pull price from other list by code; match names between two sheets
office/conditional-formatting|color the box if number is low; highlight late payments automatically; make negative numbers red in Excel
office/data-validation|dropdown in Excel so people can't write anything; forbid wrong entry in the sheet; show error when someone types bad value
office/conditional-sum|what SUMIF does in Excel; total only for one customer; count money just where status is paid
office/data-import|get bank statement into Excel; load external file to my table; how to bring data in from other program
office/csv-file|export with commas or semicolons; Excel opens everything in one column; simple table format for any program
office/workflow-automation|I do the same clicks every day; when mail arrives, do things automatically; Zapier or Power Automate for boring work
office/approval-workflow|manager must say yes before payment; request goes to boss, then finance; who has to sign off my vacation
office/meeting-agenda|what will we talk about tomorrow; list of points before the call; meeting without plan, wasted hour
office/meeting-minutes|write down what we decided; summary from the call for absent people; notes with decisions after the session; summarize the meeting and send it to everybody
office/action-item|who does what after the meeting; we talked but nobody did anything; to-do with name and deadline; summarize the meeting and send it to everybody
office/checklist|boxes to tick before trip; make sure nothing gets forgotten; list where I cross off finished things
office/knowledge-base|company wiki with how-tos; people ask same questions all the time; where do we write internal guides
office/slide-deck|make me PowerPoint for the pitch; pictures and bullets to project at meeting; presentation file for investors
office/speaker-notes|hidden text under slide just for me; what should I say on each slide; cheat sheet while presenting
office/version-control|too many copies, which is the newest; go back to how file was last week; git for my documents
office/filter|show just some rows, hide others; small arrow in the header to choose; see only one city in Excel
office/freeze-panes|header disappears when I scroll; keep top line visible in Excel; lock first column on screen
office/keyboard-shortcut|faster than using mouse; which keys do I press for paste; do it by Ctrl plus something
office/track-changes|show me what you edited in Word; red crossed-out text from colleague; lawyer wants to see every correction; several people write in one document and I see who changed what
office/table-of-contents|automatic list of chapters in Word; first page with chapter names and pages; clickable overview of the document
office/number-format|date turned into strange number; show euro sign and two decimals; Excel deletes zeros at the beginning
office/autofill|drag down to copy formula; Excel continues 1, 2, 3 for me; fill the rest of column by pulling
office/out-of-office-reply|automatic mail that I'm on vacation; tell senders I'm away till Monday; Outlook should answer while I travel
office/if-function|when bigger than 100 write yes, otherwise no; Excel should decide between two texts; one or other result by condition
office/helper-column|additional cells beside table just for calculating; break giant formula to small pieces; hidden column to make sorting possible
office/text-to-columns|split full name to first and last; everything is in one cell, separate it; divide address by comma in Excel
office/circular-reference|formula refers to itself, Excel complains; warning and shows zero instead of total; A needs B and B needs A
office/slide-master|change font on every slide at once; template behind the whole presentation; put logo everywhere without copying
office/heading-styles|Word doesn't see my chapters; automatic contents list is empty; format all titles the same with one click
office/wildcard|asterisk for whatever letters; find all files ending .pdf; search when I know only part of word
office/regular-expression|weird code like \d+ for searching; check if email has right shape; extract all dates from messy text
sales/lead|a person filled our form, maybe future buyer; list of interested people to call; someone showed interest but bought nothing yet
sales/lead-qualification|don't waste my time on people without money; which of these contacts are worth calling; questions to filter out who will never buy
sales/sales-pipeline|board with columns from first talk to signed; where is every open offer stuck now; all business we are currently trying to win
sales/cold-email|message to firms who never heard about us; write to unknown boss so he doesn't delete it; mail out of nowhere to get new client
sales/discovery-call|first phone talk to find out what they need; what to ask new client before I show product; get to know their problems before pitching
sales/follow-up|client is silent, how to remind him politely; second mail after no reply; ping them again without being annoying
sales/upsell|convince buyer to take the more expensive model; get basic plan users to pay for premium; do you want large instead of medium
sales/cross-sell|suggest cable and case together with laptop; people who bought this also need that; add something extra that goes with it
sales/quote|send me paper how much it will cost; client asks for price in PDF; how much for this job, please write it down
sales/request-for-proposal|corporation sends document so many vendors can compete; we must answer a long tender from corporation; invite several suppliers to send us their solution
sales/win-rate|we send many offers but few people sign; percent of deals we don't lose; how often do we beat the others and close
sales/decision-maker|who is the real boss that approves this purchase; I keep talking to the wrong person without power; get me to the one who signs
sales/negotiation|he wants it cheaper, I don't want that; how to haggle about the price and conditions; meet somewhere in the middle with the other side
sales/customer-onboarding|new client paid but doesn't know how to begin; guide fresh users through setup in first days; they buy, get lost and never use it
sales/support-ticket|I reported a problem and got number 4521; log every complaint so it is not lost; is my help request still open or closed
sales/first-response-time|people write to us and hear nothing for hours; how fast do we react to a new message; support is slow to even say hello
sales/net-promoter-score|survey asking how likely you'd tell friends; zero to ten question about our company; number showing fans minus haters
sales/case-study|success story of a client for our website; article how firm X saved money thanks to us; before and after with real client and numbers
sales/referral|my friend sent me to you; give bonus to clients who bring a buddy; new business by word of mouth
sales/prospecting|hunting for new clients from zero; make me list of firms we could approach; we have nobody to sell to, go find some
sales/crm|one place for all client history and calls; client info is scattered in excel and mails; app showing who last spoke with this client
sales/sales-quota|I must bring in this much every month; the number each seller has to hit; boss set too high target for my deals
sales/commission|I get a cut from everything I sell; seller earns extra percent for each contract; pay people more when they sell more
sales/troubleshooting|it doesn't work, go through what could be wrong; find why machine stopped, one thing after another; did you try turning it off and on
sales/active-listening|he interrupts me and doesn't hear what I say; really pay attention and say it back; client feels nobody understands him on the phone
sales/volume-discount|cheaper if I order a lot; what's the price when I take 500 pieces; the more you buy, the less each costs
sales/ideal-customer-profile|what firm is the perfect buyer for us; size, industry and country of clients we should target; we chase everybody instead of the right businesses
sales/customer-satisfaction-score|smiley faces after the chat ended; how happy were people with our help today; rate this service with stars
sales/ticket-triage|decide which complaints go first and to whom; support inbox is chaos, urgent ones get lost; put new requests in order of importance
sales/first-contact-resolution|solve it at once so they needn't call back; I phoned support four times for one thing; percent of issues fixed right away
sales/sales-cadence|schedule of when to call and mail a prospect; how many days apart should I reach out; sequence of touches before we give up
sales/buying-signal|he asks when we can start, is he ready; hints that the client wants to take it; how do I notice it is time to close
sales/battle-card|cheat sheet against our rival; what to say when they mention the other brand; short page why we are better than company X
sales/proof-of-concept|try it small to see if it works; quick experiment before we invest big money; show me it is possible with our data
sales/champion|our fan inside the client's firm; someone there who pushes our product to his bosses; ally in their office who fights for us
finance/cash-flow|we have profit but the account is empty; when does money come and when does it go; will we have enough to pay wages in March
finance/profit-margin|we sell a lot but keep almost nothing; what percent stays after costs; what percent do I earn on each piece; the price is what I pay for material plus what I earn
finance/fixed-costs|I pay this every month even with zero clients; bills that stay the same no matter what; rent, insurance and salaries when shop is closed
finance/variable-costs|expenses go up when we produce more; material and packaging for each extra piece; what we pay only when an order comes
finance/budget|how much can we spend this year; split money for food, rent and fun beforehand; we always overspend, need a limit
finance/variance-analysis|why did we spend more than expected; compare the forecast with actual numbers; where did we miss the plan, how much
finance/balance-sheet|table with property on one side, debts on other; snapshot of company wealth on 31 December; what we have minus what we owe
finance/income-statement|yearly report whether we made or lost money; sales at top, expenses under, result at bottom; were we in plus or minus this year
finance/accounts-receivable|clients haven't paid us yet; list of who owes us and how much; money we are still waiting for from buyers
finance/accounts-payable|bills from vendors we haven't paid; whom do we owe and until when; pile of supplier invoices waiting for our payment
finance/depreciation|machine loses value every year; write off laptop cost bit by bit; why can't I expense the whole car now
finance/vat|the 21 percent added to every price; price with tax or without tax; get back the tax from things I bought
finance/invoice|bill for my client for the finished work; paper with bank account, amount and due date; how do I ask officially to be paid
finance/payment-terms|pay within 14 or 30 days; half in advance and the rest after delivery; what we agreed about when and how they pay
finance/reconciliation|bank says one number and our accounting another; tick off each payment against our records; find why the two lists don't agree
finance/accrual|bill arrives next year but belongs to this one; count the expense in the month it happened; we used it already but nobody billed us yet
finance/return-on-investment|was the ad campaign worth the money; how much comes back for each crown spent; when will the new machine earn itself back
finance/liquidity|we are rich in buildings but can't pay bills; how fast can I sell it for cash; all my money is locked, can't reach it
finance/revenue|total we took in from customers this year; turnover before subtracting anything; how much did we sell for altogether
finance/net-income|what is left at the very end; final profit after the state takes its part; bottom line in our pocket after everything is paid
finance/asset|things the firm has that are worth money; house, machines, patents, everything valuable we own; opposite of debt in accounting
finance/purchase-order|official paper to vendor that we want to buy; supplier needs our order number before shipping; form we send when we order chairs for office
finance/interest-rate|how much does the bank charge for a loan; my mortgage percent went up; what percent do I get on my savings
finance/expense-report|I paid taxi on business trip, want refund; form with receipts for my boss to repay me; how do I claim back lunch with client
finance/audit|outside inspector goes through our accounting; somebody neutral must confirm the numbers aren't fake; control of our books by a foreign firm
finance/general-ledger|big book where all company transactions are; full history of every account in bookkeeping; central place where all accounting entries end
finance/double-entry-bookkeeping|every payment must be written on two sides; why do I record the same amount two times; left side and right side must always be same
finance/month-end-close|accountants are always stressed around the first; finish the books for May so nobody changes them; checklist to wrap up last month's accounting
finance/working-capital|money we need to keep running day to day; short-term stuff we have minus short-term debts; growing fast but all cash sits in stock
finance/ebitda|profit without counting loans, tax and machine wear; number investors use to compare how firms earn; earnings before all the accounting and bank stuff
finance/capital-expenditure|big one-time purchase like new machine or building; spending on long-term equipment, not on daily running; buying a truck is not a normal monthly expense
finance/cost-of-goods-sold|how much we spent making those sold chairs; material plus labour for the sold pieces only; first expense line right under sales
finance/deferred-revenue|clients prepaid yearly subscription, not earned yet; got money ahead, still must do the work; can I count the whole prepayment as sales now
people/job-description|what will I actually do in this role; write text for hiring ad with duties; my tasks were never written anywhere
people/structured-interview|ask all applicants the same things and give points; hiring talks are random and unfair; list of set questions to compare people fairly
people/cover-letter|motivation text to send with my resume; page explaining why they should hire me; what do I write to the firm besides CV
people/applicant-tracking-system|robot rejected my resume before human saw it; tool where HR keeps all candidates; make my CV readable for the hiring software
people/employee-onboarding|new hire has no laptop, nobody helps him; plan for somebody's first days at work; help the newbie get into the team
people/performance-review|annual talk with boss about my results; rate how good my people worked this year; meeting where they decide if I get raise
people/constructive-feedback|tell him his work is bad but nicely; criticize so the person can fix it; how to say it honestly and not offend
people/one-on-one|private weekly chat with my boss; just me and my manager, no team; what to discuss with each of my people separately
people/delegation|I can't let go and give work to others; how to pass tasks to my people; boss does all alone and is overloaded
people/exit-interview|last talk with colleague who quit; ask him honestly why he is going away; questions for someone on their final day
people/employee-turnover|everybody quits and we must hire again and again; how many staff did we lose this year; nobody stays here longer than a year
people/non-disclosure-agreement|sign that you keep our idea secret; paper so he can't talk about our project; protect my idea before I show it to investor
people/contract-clause|what does point 7 in this contract mean; add a sentence about late payment to the agreement; one part of the contract looks suspicious
people/liability|whose fault is it and who must pay damage; can they sue me if somebody gets hurt; we don't want to be responsible for user's losses
people/terms-and-conditions|long legal page with "I agree" checkbox; rules for people using my app or eshop; small print I never read when signing up
people/gdpr|can I store emails of people in EU; user wants us to delete all his data; European privacy law with huge fines
people/compliance|make sure our firm doesn't break any regulations; department that checks we do everything legally; are we doing everything the regulator wants
people/company-culture|the atmosphere and unwritten rules in our office; how is it there, what are people like; here everybody stays late and nobody says why
people/probation-period|first three months when they can fire me easily; trial time in new job; I just started, can I quit right away
people/shortlist|pick the top five from all the CVs; narrow down candidates to invite; final few people we still consider
people/reference-check|phone his old boss if he was good; is he telling truth about his past jobs; they want contacts to my previous manager
people/full-time-equivalent|how many whole workers are three half-timers; 0.5 position in the headcount table; count part-time people as fractions
people/mentoring|I want somebody senior to guide my career; older colleague gives advice to junior over months; wise person who helps me grow at work
people/severance-pay|they fired me, how much money do I get; pay-off after being made redundant; few salaries as goodbye when position is cancelled
people/trademark|protect my brand name so nobody copies it; the small R in circle next to logo; somebody uses our company name on their products
people/power-of-attorney|let my brother sign documents instead of me; paper so mum can handle my bank things; I can't come, someone else will act for me
people/breach-of-contract|they didn't do what they signed; other side broke our agreement, what now; supplier ignores the deal, can I sue
people/salary-band|from-to range of pay for this position; what is the minimum and maximum for senior; everyone on same level should earn within limits
people/360-degree-feedback|everyone around rates me, not only my manager; colleagues and my own team evaluate the boss; opinions about one worker from all sides
people/due-diligence|check the firm properly before we buy it; look for skeletons in the closet before investing; go through all their papers before the deal
people/non-compete-clause|I quit, can I go to the rival firm; they forbid me to open similar business; contract blocks me from working in same field
people/force-majeure|war or earthquake, so we could not deliver; higher power, nobody is to blame; what if pandemic stops us from fulfilling the contract
people/jurisdiction|in which country do I sue them; does this court even have a say here; whose police and judges handle it abroad
people/indemnity|if somebody sues me because of you, you pay; supplier promises to cover our damages; they want us to take over their legal costs
people/data-processing-agreement|paper with vendor who handles our users' info; our mailing tool sees client emails, what to sign; privacy contract between us and the cloud provider
teaching/learning-objective|what will they know when the hour ends; goal of the class written as "pupil can"; I teach a topic but don't know what for
teaching/lesson-plan|what to do minute by minute in class tomorrow; script for one school hour; prepare my class about volcanoes for Monday
teaching/prior-knowledge|what do the kids already know about this; connect new topic with things they learned before; they are missing basics from last year
teaching/scaffolding-learning|give hints first, later let them do it alone; support the pupil and slowly take it away; like training wheels on a bike for learning
teaching/worked-example|show me one solved exercise with every step; I want to see how it is calculated first; finished sample with explanation before I try myself
teaching/retrieval-practice|close the book and say what you remember; I reread notes and still forget everything; quiz myself instead of looking at the text
teaching/formative-assessment|quick check if class gets it, no grades; thumbs up or down during the explanation; find out who is lost before it's too late
teaching/summative-assessment|big final exam that counts for the grade; test after whole chapter is finished; how do I grade what they learned this term
teaching/misconception|pupils have it wrong in their heads; typical false belief about the topic; everybody thinks this but it isn't true
teaching/differentiation|give harder tasks to fast kids, easier to slow; every pupil in class has another level; same topic but three difficulty versions
teaching/cognitive-load|my brain is full, too much information; slide is too full and pupils can't follow; explain it in smaller pieces, head can't take it
teaching/bloom-s-taxonomy|pyramid of thinking skills from easy to hard; verbs like remember, apply, analyze, evaluate; my questions only test memory, want higher level
teaching/flashcard|small paper with word one side, translation other; make me Anki deck for vocabulary; flip it over to see if I was right
teaching/project-based-learning|pupils make something real for weeks and learn; instead of textbook they build their own thing; learn maths by planning a school garden
teaching/curriculum|list of all topics for the whole school year; what should 7th grade be taught and when; overall study program for my course
teaching/classroom-management|kids don't listen and make noise all the time; how to keep discipline without yelling; my class is out of control
teaching/warm-up-activity|something fun for the beginning of English class; pupils are sleepy at 8 am, get them started; short starter before we open the book
teaching/gap-fill-exercise|sentences with blanks to complete; put the right word on the empty line; worksheet with holes in the text
teaching/multiple-choice-question|circle a, b, c or d; quiz where you just tick the correct option; test with wrong answers mixed in; a question where you choose from a, b, c, d
teaching/icebreaker|people don't know each other and it's awkward; fun question for start of a workshop; game to learn names in new group
teaching/role-play|pretend you are the shop assistant and I'm customer; act out a job interview for practice; pupils play characters and make a dialogue
teaching/concept-map|bubbles with arrows and words on the arrows; picture how all terms of the topic relate; net of notions to see what belongs to what
teaching/think-pair-share|alone first, then with neighbour, then everybody; same three kids answer, let all discuss in twos; talk to your desk mate before raising hand
teaching/learning-management-system|website like Moodle for our school; where pupils upload homework and see grades; platform to put my online course on
teaching/diagnostic-assessment|entry test to find out their level; what are they missing before I begin teaching; placement quiz in first week of the course
teaching/peer-assessment|classmates grade each other; pupils swap papers and correct them; kids give points to other kids' work
teaching/direct-instruction|I do, we do, you do; teacher stands in front and clearly explains; tell them how, no discovering by themselves
teaching/wait-time|teacher answers own question too fast; give kids few seconds to think, stay silent; count to five before picking someone
teaching/growth-mindset|kid thinks he is stupid and gives up; not "I can't" but "I can't yet"; praise the effort and not the talent
teaching/backward-design|start from the final goal and plan back; first the exam, then what to teach; I have nice activities but they lead nowhere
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
interior/punch-list|builder left small things unfinished, write them down; what must be repaired before I pay the rest; walk through new flat and note all defects
interior/rough-in|electrician puts cables in before plaster; when do I decide where the outlets go; pipes in the wall before tiles and plasterboard
cooking/simmer|keep it low so it only bubbles little; soup boils too wild, turn it down; let the sauce cook quietly for an hour
cooking/saut|fry onion shortly on butter and stir; toss vegetables in the pan for few minutes; quick frying with just a spoon of oil
cooking/dice|chop onion into little squares; cut potatoes in 1 cm blocks; how to make all pieces same tiny cube
cooking/marinade|what to soak the meat in overnight; mix soy sauce, garlic and honey for chicken; leave the tofu in sauce to get flavour
cooking/searing|get dark crust on meat outside; my steak is grey instead of brown; very hot pan, one minute each side
cooking/al-dente|my spaghetti are always too soft and mushy; noodles with a little resistance in the teeth; how long to boil pasta like in Italy
cooking/seasoning|food is bland, what should I add; how much salt and pepper to put in; dish is missing something, no taste
cooking/internal-temperature|how many degrees in the middle of the roast; is my chicken safe to eat or still raw; stick thermometer in meat, what should it show
cooking/kneading|work the dough by hand for ten minutes; how long to push and stretch the bread dough; dough is sticky and rough, make it elastic
cooking/ingredient-substitution|I ran out of butter, can I use oil; what to use instead of cream; make this recipe without milk, replace it
cooking/yield|for how many persons is this; how many pancakes will I get from it; recipe is for four, is that enough for ten
cooking/batch-cooking|make big pot and freeze boxes for work; I don't want to stand at stove every day; meals for five days prepared in one afternoon
cooking/mise-en-place|chop and measure everything first, then turn on stove; I'm always chaotic and searching for spices while frying; little bowls with everything ready like TV chefs
cooking/blanching|dip beans in hot water shortly, then cold; keep vegetables bright green and crunchy; scald tomatoes so the skin goes off
cooking/deglazing|pour wine in the pan after steak; burnt-looking stuff on bottom, can I use it; get the tasty stuck bits off with broth
cooking/reduction|sauce is watery, let it boil down; cook it longer to make it thicker without flour; make balsamic syrup by evaporating it
cooking/roux|butter and flour base for bechamel; my white sauce is lumpy, how to begin; the paste you start gravy with
cooking/folding|stir carefully so the foam doesn't collapse; mix whipped cream in with spatula, not mixer; my cake is flat because I stirred too hard
cooking/braising|hard cheap beef that falls apart after hours; fry the meat first, then slow under the lid; pot roast in a bit of wine in oven
cooking/proofing|bread dough didn't rise; how long to leave yeast dough under a towel; wait until dough doubles before oven
cooking/resting|wait five minutes before slicing the meat; all juice ran out on my plate; leave the roast under foil after oven
cooking/julienne|cut vegetables in long thin strips; matchstick carrots for spring rolls; slice peppers super fine like in Asian food
cooking/brine|put turkey in salty water overnight; how much salt per litre for soaking meat; the liquid that pickles and feta are in
cooking/caramelization|onions golden and sweet like on burger; sugar in pan turned amber; how long until onion gets jammy
cooking/flavor-profile|what does Thai food taste like in general; describe the overall taste, more sour or more smoky; which tastes should be in this dish together
cooking/maillard-reaction|chemistry why browned meat tastes so good; why does crust smell nice and boiled meat not; science behind browning of bread and steak
cooking/emulsion|my mayonnaise split; oil floats on top of the vinegar; make water and fat hold together with egg yolk
fitness/sets-and-reps|what does 3x10 mean; how many times to lift, how many rounds; do ten, pause, do ten again
fitness/warm-up|what to do before workout to not get injured; get my body ready before lifting; few minutes of light jogging and swinging arms first
fitness/cool-down|how to end the workout, not just stop; walk slowly after running until pulse drops; I feel sick when I stop suddenly after training
fitness/compound-exercise|moves that train whole body at once, like deadlift; few lifts that cover most muscles; not only biceps, something for more parts together
fitness/bodyweight-training|get strong at home without weights; only push-ups, pull-ups and squats in hotel room; workout with nothing, just myself
fitness/range-of-motion|he does only half squats, go lower; my shoulder doesn't go all the way up; do the exercise fully from bottom to top
fitness/personal-best|my new record in running; fastest I have ever done it; beat my own old result
fitness/cadence|180 steps per minute when running; how quickly should I pedal; my stride is too long, more small steps
fitness/interval-training|sprint one minute, walk one minute, repeat; fast and slow running in turns; HIIT to improve my speed
fitness/rest-interval|how long to pause before lifting again; two minutes or thirty seconds between rounds; I don't wait enough and next round is weak
fitness/training-split|legs Monday, chest Wednesday, back Friday; which body part on which day; push pull legs or full body each time
fitness/circuit-training|stations in gym, go around without pausing; five exercises in a loop, then again from start; sweat and get stronger by moving station to station
fitness/progressive-overload|add little more weight every week; I train for months and don't get stronger; how do I make workouts harder over time
fitness/one-rep-max|how much can I bench just one time; calculate my top weight from ten lifts; maximum I can lift once
fitness/rpe|how hard did it feel from 1 to 10; choose weight by feeling, not by percent; my effort was like 8 of 10
fitness/deload|easy week because I'm tired from lifting; should I train lighter every sixth week; body is worn out, lower weights for a while
fitness/hypertrophy|train to look bigger, not to be stronger; how to grow my arms; bodybuilding style for muscle mass
fitness/superset|two exercises back to back, no pause between; biceps and triceps right after each other; pair exercises to finish gym sooner
fitness/training-volume|how much work per muscle in a week altogether; am I doing too much or little for chest; rounds times repeats times kilos
fitness/heart-rate-zones|run in zone 2, what pulse is that; how many beats per minute for fat burning; watch says I am in the red area
fitness/tempo-run|comfortably hard running for half an hour; quick steady pace without stopping, almost race speed; run where I can say only few words
fitness/taper|run less in last two weeks before marathon; how to be fresh on race day; stop hard training shortly before the competition
fitness/vo2-max|how much oxygen can my body use; Garmin gives me number for my endurance; test with mask on treadmill
fitness/doms|legs hurt two days after gym; I can't sit down after yesterday's squats; is it normal that muscles ache next day
fitness/active-recovery|easy walk or swim on my day off; move a bit instead of lying after hard day; what light thing to do between hard workouts
fitness/periodization|plan the season in blocks, base then speed; what to focus on each month until the race; yearly plan with different phases of training
fitness/reps-in-reserve|stop when I could still do two more; don't go until total failure; how many left in the tank at the end
feel/gravity-scale|jump feels floaty; character hangs in the air too long; falling down is too slow
design/behavior-tree|enemies are boring and just run at the player; make enemies smarter so they hide and attack; monster only does one thing
`;

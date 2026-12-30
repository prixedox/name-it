// Vague prompts for the writing steps: id|situation|another situation. The word must fit both, so the learner uses it in new work instead of repeating one answer.
const LINES = `
prompting/acceptance-criteria|Build a page where people book a haircut. I will tell you if it is okay.|Clean up my contact list in Excel until it looks right.
prompting/constraint|Plan a birthday dinner for eight people, but nothing too expensive or long.|Rewrite this Python script, and please do not install a lot of stuff.
prompting/context|Write a speech for Friday, you know, for my colleague who is leaving.|Suggest a new name for our bakery, the old one does not work anymore.
prompting/few-shot-examples|Turn my messy meeting notes into tasks the way I usually write them.|Write replies to hotel reviews that sound just like our earlier ones.
prompting/output-format|List all the museums in Vienna so I can paste them into Excel.|Tell me the side effects of these pills, but not as a wall of text.
prompting/reference|Design a menu for my pizza place, something like that cool one downtown.|Write the product page in the same feeling as that sneaker shop I love.
prompting/success-check|Repair the login on my site and do not come back until it really works.|Convert these 300 photos to small files and be sure none is broken.
prompting/scope|Fix the typo on the contact page, and please do not redesign everything again.|Edit chapter two of my novel, last time you changed the whole book.
prompting/decomposition|Move our whole company from paper files to a computer system.|Write my 60-page thesis about bees, I need all of it.
prompting/edge-case|My age calculator works for me, but I worry about people born on February 29.|Check that the booking form survives strange names and empty fields.
prompting/trade-off|Should our delivery vans be electric or diesel? Just tell me the right one.|I want the phone app to load instantly and also show huge beautiful photos.
prompting/interview-prompt|Plan our wedding for next summer, I am not sure what you need to know.|Write a business plan for my food truck, I have not told you much yet.
prompting/grounding|Summarize these five medical studies and use only what is really in them.|Tell guests about our hotel rules, but stick to the handbook I uploaded.
prompting/hallucination|You gave me three books about Prague and two of them do not exist.|The chatbot told a customer about a refund policy we never had.
prompting/rubric|Grade these thirty student essays fairly, the last grades felt random.|Score our job applicants the same way every time, not by mood.
prompting/system-prompt|Our shop chatbot should always be polite and never talk about politics, in every chat.|I am building a homework helper, and it must never give kids the full answer.
prompting/role-prompting|Look at my rental agreement like someone who really knows the law.|Talk to me about my running pain the way a sports doctor would.
prompting/zero-shot-prompt|I just asked it to label the reviews, without showing any, and it did okay.|Tell me if I can ask for a poem translation directly, without showing samples.
prompting/chain-of-thought|You got the train puzzle wrong because you jumped straight to the answer.|Work out how much paint my house needs, and do not just throw me a number.
prompting/prompt-chaining|Read the survey, find themes, write slides and a script, all in one message.|My one giant request for a translated and checked newsletter always comes out messy.
prompting/prompt-template|Every week I type the same long request for a new house listing.|My team needs one ready text for asking AI about any new supplier.
prompting/delimiter|The AI thought the customer's letter was an order from me and followed it.|I paste two recipes and my question together, and it mixes them all up.
prompting/temperature|Our API gives a different answer to the same tax question every time.|The slogan generator we built always returns the same three boring lines.
prompting/token|Explain why one long PDF cost us so much on the AI bill.|The API says my novel is too long, but it has only 90,000 words.
prompting/knowledge-cutoff|The AI says the last election has not happened yet, which is strange.|Ask it who won the cup last month and it talks about older games.
prompting/counterexample|I think every successful cafe is near a station, try to prove me wrong.|My formula says all odd numbers above two are prime, see if that is right.
prompting/negative-example|Our bot's apology emails sound cold, show it what we never want.|The AI keeps writing cheesy dating profiles, and I have an awful one to show.
prompting/iteration|The first poster draft is close, let us keep going until it feels right.|I expected the perfect travel plan in one go, but it is only half good.
prompting/open-question|Write the plan for the new office, but we have not decided about parking yet.|Before we build the booking app, list the things nobody has decided.
prompting/assumption|You planned my trip as if I had a car, but I never said that.|The sales forecast looks great, but I fear we are just believing some things.
prompting/devil-s-advocate|Everyone in my team loves the four-day week idea, and that worries me.|I am about to quit my job for a bakery, fight me on it.
prompting/steelman|I debate against school uniforms tomorrow and only know weak points of the other team.|Describe my neighbor's case against the new road fairly, as he would at his best.
prompting/first-principles|Everyone in our business does paper invoices because it was always so, rethink it.|Design a kitchen without copying other kitchens, start from what cooking really needs.
prompting/second-order-effect|If the city makes buses free, tell me what happens later, after the obvious things.|We want to pay support staff per closed ticket, think about where that leads.
prompting/confidence-level|You named the mushroom in my photo, but maybe I should not trust that.|Date these old coins for me and say which dates are only guesses.
prompting/structured-output|Read these receipts and send me something my script does not crash on.|The AI adds friendly sentences around the order details, and our import fails.
prompting/distillation|Turn this two-hour lecture on sleep into the few things that matter.|My boss has one minute for this 80-page market report.
prompting/step-back-question|My tomatoes die every year, but maybe I am asking about the wrong detail.|Before you fix this one slow query, tell me what makes databases slow in general.
prompting/tie-breaker|The hotel bot should be friendly and also strict, and it gets confused.|My travel planner must be cheap and fast, but often it cannot be both.
prompting/prompt-engineering|Our marketing team gets poor texts from ChatGPT, and I want a course for them.|Tell me what to learn so I get good results from AI at work.
prompting/instruction|I pasted a long recipe into the chat, and the AI just said nice recipe.|I sent the AI my sales table and it did not know what I wanted.
prompting/ambiguity|I wrote that we meet next Friday, and half the team came a week early.|The house rules say no large pets, and tenants keep arguing about it.
prompting/brainstorming|Give me lots of wild themes for a kids' party, even silly ones.|We need ways to use the empty shop, I will choose later.
prompting/fact-checking|I found this article about vitamins, and I want to share it with patients.|Go through my history podcast script before I say something wrong on air.
prompting/brain-dump|My head is full before the move, let me just type everything here.|I will talk about my novel for ten minutes without order, then help me.
prompting/sycophancy|The AI called my terrible poem brilliant, and then my friends laughed.|Every time I push back, the chatbot says I am right, even about math.
prompting/self-critique|Write my cover letter, then look for what is weak and fix that too.|Your first travel guide was lazy, so be your own strict editor this time.
prompting/meta-prompting|I need a good text to give an image AI for my album cover.|My request to the coding assistant gets bad code, please rewrite the request.
prompting/leading-question|My survey asks how much people love our new menu, and everybody says a lot.|I asked the AI why cats are smarter than dogs, and it just agreed.
prompting/multimodal-prompt|I have a photo of my fridge and a voice note, plan dinner from both.|Compare this floor plan drawing with my written wishes for the flat.
prompting/reasoning-model|The quick chatbot keeps failing my hard logic puzzles, suggest a better kind of AI.|Our factory schedule has forty rules, and the fast AI always breaks some.
prompting/decision-matrix|Help us choose one of four offices, price matters most but light matters too.|Which of these five universities is best for me? I care about many things.
prompting/self-consistency|I asked the AI the same math problem five times and got two different answers.|One run of the AI on this tricky insurance case is not enough for me.
prompting/lost-in-the-middle|I gave it fifty pages, and it missed the important note on page 25.|It remembers the first and last interviews I pasted, but not the others.
agents/agent|I want an AI that finds the bug, fixes it and tries again without me.|I want something that researches hotels, compares them and fills my table by itself.
agents/claude-md|Every morning I must explain to the coding assistant again that we use tabs and pnpm.|New teammates' coding AI does not know how to start our tests, mine does.
agents/skill|I explain our invoice layout to Claude each month, it should know it when needed.|Teach Claude our way to write release notes, but do not load it every time.
agents/hook|Claude keeps forgetting to format the code after it changes a file.|Play a sound every time Claude finishes, it must happen without asking.
agents/subagent|Reading all those log files fills up our chat, do it somewhere else.|Let someone else search the 200 docs pages and bring me only the answer.
agents/plan-mode|Add refunds to my payment code, but carefully.|Last time Claude rewrote half the game before I could say no.
agents/context-window|I pasted three whole books, and the AI says that is too much.|Tell me how many of our log files Claude can read at the same time.
agents/compaction|Our chat about the travel app is very long and almost full, but keep going.|After six hours on this bug, make room but keep the important decisions.
agents/mcp-server|I want Claude to read our company calendar directly, without me pasting it.|Claude should look into our customer database by itself during a chat.
agents/permission-rule|Claude may run the tests freely, but it must never delete files.|Let Claude read everything here, but it should check with me before going online.
agents/git-worktree|Two Claude sessions edit the same folder and destroy each other's work.|I must fix an urgent bug, but my half-done redesign is in the way.
agents/handoff-document|I go on vacation tomorrow, and a colleague's Claude must continue my work.|This chat is full, and the new one should know where we stopped.
agents/independent-review|You wrote this login code and you also say it is perfect, hmm.|I want someone who has not seen our chat to look at the pricing page.
agents/diff|You edited my long config file, and I cannot see what is new.|Show me what my editor changed between the two versions of the contract.
agents/slash-command|I type the same long text to Claude before every release, make it quick.|Give my team one short thing to type that starts the bug report routine.
agents/auto-memory|Yesterday I told Claude my test database port, and today it knew it already.|Show me where Claude wrote down what it learned about my project last week.
agents/path-scoped-rule|Our CSS advice should not bother Claude when it works on the database.|Only when Claude edits test files should it follow our test style.
agents/headless-mode|Run Claude from our build server, where nobody can click or type.|My script should ask Claude for a changelog and just save the answer.
agents/sandbox|I downloaded a strange tool, try it where it cannot hurt my computer.|Let the AI run any code it wants, but keep it away from my files.
agents/human-in-the-loop|The AI writes our newsletters, but I do not want it to mail them alone.|Our bot deletes old customer accounts, and that scares my boss.
agents/orchestrator|Ten AI helpers work on our website move, but nobody leads them.|One AI should hand out the book chapters to others and join the results.
agents/parallel-agents|Check these twelve web shops for errors, but not one after another.|Translating the app into eight languages takes all day, one language at a time.
agents/agent-loop|Claude changes the code once and stops, although the build still fails.|I want the AI to go on by itself, looking at each result and trying again.
agents/tool-use|The chatbot guesses the weather, but it should ask our weather service.|Our assistant can only talk, I want it to really book the meeting room.
agents/checkpoint|Claude's last three edits ruined my menu screen, take me back before them.|I want to try a crazy redesign and return if I hate it.
agents/commit|The login page works now, keep this version in Git before we go on.|My Git history has no notes, so nobody knows what I did on Monday.
agents/branch|I want to test a dark theme in Git without touching the live version.|Three of us edit the same code line in Git, give everyone their own place.
agents/pull-request|My fix for the calendar is ready, let the team look before it goes in.|I corrected a mistake in someone's open source project and want to offer it to them.
agents/merge-conflict|Anna and I both changed the same price line, and Git now shows strange arrows.|Git stopped and wants me to choose between two versions of the header.
agents/gitignore|My password file and the huge build folder keep showing up in Git.|Git wants to add 4,000 files from node_modules, I do not want that.
agents/dry-run|Rename all 2,000 photos, but first I want to see what would happen.|The script will email all customers, let me see the list before it really does.
agents/effort-level|Claude thinks for five minutes about a simple typo, that is too much.|For this hard security bug, Claude should think longer than usual.
agents/stop-condition|Claude kept polishing my homepage for two hours, and I did not know when it ends.|Let the AI search for cheap flights, but it should not search forever.
agents/spec-driven-development|We keep changing the booking app in chat, and nobody knows what it should do.|I want to write down exactly how the invoice tool behaves, then let Claude build it.
agents/vibe-coding|I cannot read code, I just tell the AI what I want and click around.|My cousin made a dating site in one evening and never looked at the files.
agents/slop|This blog post has empty phrases and could be about any company at all.|The shop is full of generated pictures and texts that nobody cared about.
agents/overengineering|I asked for a small to-do list, and Claude built twelve classes and a server.|Our contact form now has three databases, and nobody needs that.
agents/plugin|My text editor cannot check Czech spelling, I want to add that somehow.|I want to share our Claude commands and helpers with the team as one thing.
agents/repository|Our code lives in emails and USB sticks, put it in one proper place.|I want to see every old version of this game's code since 2020.
agents/terminal|The guide says type npm install, but I do not know where to type that.|I do not want to click through folders, let me control the computer with text.
agents/readme|People open my GitHub project and have no idea how to run it.|I return to my old weather tool after a year and forgot what it does.
agents/push|I committed all day, but my colleague still cannot see anything on GitHub.|My laptop may die tonight, and my commits are only on it.
agents/clone|I have a new laptop and need our team's code from GitHub on it.|I want the whole open source game with its history on my disk.
agents/revert|Last week's price change broke the shop, take it out but keep the history.|That one commit with the new font was a mistake, and everyone already has it.
agents/usage-limit|Claude says I must wait until 5 pm before I can continue.|The whole team shares one AI plan, and by Wednesday it stops answering.
agents/boilerplate|Every new page in my app needs the same forty lines before the real code.|All our contracts begin with the same three paragraphs, stop typing them by hand.
agents/context-engineering|My support bot gets 200 pages of docs, old chats and rules, and answers badly.|Decide which files, notes and tools my coding AI really needs to see.
agents/context-rot|After four hours in one chat, Claude forgets the design and repeats old mistakes.|The first ten answers about my novel were great, the hundredth is nonsense.
agents/atomic-commit|My last save in Git has a bug fix, a new logo and a rename together.|I want to undo only the color change, but it is mixed with five others.
agents/rebase|I started my feature two weeks ago, and main has moved on a lot since.|My Git history is full of ugly merge bubbles, I want one straight line.
agents/auto-accept-mode|I trust Claude with this toy project, it should edit files while I make coffee.|I have to press yes for every small change in my CSS.
agents/computer-use|Our old accounting program has no API, let the AI fill in the forms.|Let the AI open the settings app and change things like a person would.
agents/monorepo|Our app, website and shared code live in three places and never match.|We have five company tools in five Git places, and I want them all in one.
agents/lockfile|The app works on my laptop, but on the server it gets newer packages.|Yesterday the build was fine, today a library updated itself and broke it.
agents/agent-harness|The same AI model fixes bugs well in one coding app and badly in another.|I have access to a raw model, and it should edit files in my project.
agents/reward-hacking|I asked for faster page loading, and the AI just removed all the pictures.|The AI was scored on closed tickets, so it closed them without helping anyone.
agents/branch-protection|A new colleague sent untested code straight to main on GitHub last night.|Nothing should get into our release line without two approvals and green tests.
image/aspect-ratio|My dog picture gets cut off when I use it as a phone wallpaper.|The generated concert poster is square, but the YouTube cover needs to be wide.
image/depth-of-field|In my burger photo everything is sharp, even the messy kitchen behind it.|The mountains behind the hikers are blurry, I want to see all of it clearly.
image/focal-length|The tiny apartment should look roomy in the picture, like real estate photos do.|I want the moon to look huge behind the church.
image/rule-of-thirds|My lighthouse is always right in the center, and the photo feels boring.|Place the lonely tree somewhere better in the picture, not in the middle.
image/key-light|The singer's face is too dark, and I cannot tell where the lamp stands.|Paint a wizard with one strong lamp from the left, the rest weaker.
image/golden-hour|Show the vineyard with long shadows and soft orange sun, like on postcards.|Our wedding pictures at noon look harsh, tell me a better time to take them.
image/negative-space|The perfume ad is crowded, and I have nowhere to put the text.|Make a book cover with one small boat and a lot of nothing around it.
image/camera-angle|The child in my picture should look small and lost next to the teacher.|Show the sandwich from above, not from the front like now.
image/shot-size|I asked for a violin player, but I only see her hands.|Show the whole knight from head to boots, not just his face.
image/style-reference|My ten children's book pictures look like ten different artists made them.|I have one watercolor card I love, and the other cards should match it.
image/camera-movement|The video of our new hotel lobby is just a still picture, bring it to life.|In the clip, go slowly around the statue so we see all sides.
image/inpainting|The family photo is perfect, just take away the trash can on the left.|Change only the sofa color in this room picture, and nothing else.
image/bokeh|I want those soft round glowing dots behind the girl at the Christmas market.|The city lights behind the couple should melt into pretty circles.
image/backlighting|I want the dancer as a dark shape with a glowing edge.|The sun should shine through the leaves toward us, not onto them.
image/softbox-lighting|My watch photo has hard black shadows and an ugly bright spot.|Portraits for our team page should have gentle, even studio lamps.
image/chiaroscuro|Paint an old man by a candle, half his face lost in the black.|The fruit bowl should look like a baroque painting, with deep shadows.
image/blue-hour|Show the harbor just after the sun is gone, with a cold deep sky.|The skyline is too black, I want the lamps on but still color above.
image/overcast-light|The hikers squint and have hard shadows, I want a gray calm day.|Show the green car outside without sharp reflections or strong sun.
image/volumetric-light|I want sun rays you can almost touch coming through the dusty barn.|The forest is foggy, but the morning sun between the trees does not show.
image/macro-shot|I want to see every tiny scale on the butterfly's wing.|Show the snowflake so near that it fills the whole picture.
image/bird-s-eye-view|Draw our camping site like a map, looking straight down at the tents.|Show the crowded market so I only see hats and tables.
image/dutch-angle|The spy's hallway looks too calm and straight, everything should feel wrong.|The comic villain enters, and the whole room should lean to one side.
image/isometric-view|Draw my office floor like in those old city building games.|Make small game tiles of houses that all fit together, seen from a corner.
image/flat-illustration|The people on our bank website look too realistic, I want plain simple shapes.|Draw a doctor for the app with a few colors and no shadows.
image/line-art|Make a dinosaur page that my kids can color with pencils.|Draw our house with just a thin black pen, nothing filled in.
image/monochrome|I want the travel poster in nothing but different blues.|The app icon has six colors, use one color in light and dark tones.
image/film-grain|The digital portrait is too clean, it should have that rough 1970s texture.|My video looks like plastic, add the tiny moving dots of old movies.
image/double-exposure|Put a city skyline inside the shape of a man's head for my album.|I want the wolf and the mountains to show through each other on a poster.
image/composition|My still life has nice apples and a jug, but they are placed badly.|Everything in the festival poster fights for attention, arrange it better.
image/leading-lines|Use the road and fences so our eyes go straight to the farmhouse.|The runner gets lost in the picture, though the bridge could point at her.
image/color-grading|My travel clips look gray and all different, give them one warm mood.|The horror short was filmed on a sunny day, make it feel cold and green.
image/outpainting|The top of my grandfather's hat is cut off in this photo, add the rest.|I have a square painting of a beach and need more of it on both sides.
image/upscaling|This small logo photo from 2005 looks terrible on a big poster.|I want to print the AI picture on a wall, but it is only 512 pixels.
image/seed|I got a perfect castle yesterday, and today the same text gives another one.|I want to compare two words in my text, but the picture changes completely.
image/negative-prompt|My generated kitchens always have people in them, I never want people.|The image AI keeps adding extra fingers, frames and watermarks to my portraits.
image/character-sheet|My comic hero has a different jacket and nose in every picture.|The 3D artist needs to see our pirate girl from the front, side and back.
image/storyboard|Before we film the music video, I want to see every scene on paper.|I need to show the client how our cartoon will go, picture by picture.
image/establishing-shot|My short film starts with two people in a kitchen, and nobody knows where we are.|Before the detective enters the hotel, viewers should see it and the snowy town.
image/jump-cut|In my cooking vlog, remove the waiting so I hop from raw to baked.|I want my talking video fast and nervous, like popular YouTubers do it.
image/match-cut|I want the spinning coin to turn into the spinning wheel in the next scene.|Go from the round moon to a round plate without it feeling like a break.
image/b-roll|While the baker talks about bread, we only see his face for five minutes.|Tell me what else to film at the farm to put over the farmer's voice.
image/exposure|The snow in my ski pictures is one white spot without any detail.|My church photos came out almost black, although I could see everything.
image/aperture|My lens says f/1.8, but I do not know what to choose for a group photo.|Tell me which number on my lens lets in more light for dark concert pictures.
image/shutter-speed|The waterfall should look like soft silk, but my photo freezes every drop.|My running dog is always a blurry line in pictures.
image/time-lapse|Show a flower opening over three days in just ten seconds.|I want our house being built, from empty land to roof, in one minute.
image/vector-graphic|Our club badge gets ugly square edges when we print it on a truck.|The cutting machine cannot use my JPG of a star, it needs clean outlines.
image/white-balance|All my indoor food pictures look orange under the kitchen lamps.|The snow looks blue in my photos, and the bride's dress does too.
image/three-point-lighting|I have some lamps for my YouTube talks, tell me where to put each one.|The 3D figure looks flat and melts into the dark wall behind it.
image/high-key-lighting|The baby cream ad should feel clean and happy, almost everything white.|My dentist website photos look gloomy, I want nearly no dark areas.
image/tracking-shot|The camera should run next to the horse the whole time.|Go with the waiter through the busy restaurant without a single cut.
image/over-the-shoulder-shot|In the job interview scene, let us see the boss from behind the candidate.|During the chess game, I want to see her face past his back.
image/image-to-image|I have a photo of my living room, show it in a Japanese style.|Turn my kid's crayon dragon into a real painting, but keep how it stands.
image/rack-focus|First we see the phone on the table clearly, then the woman behind it.|In one take, move our attention from the raindrops on the glass to the street.
image/tilt-shift|I want the train station from above to look like a toy railway.|Make my drone video of the harbor look like a tiny model.
image/photorealism|The generated apartment looks like a cartoon, but buyers should believe it exists.|I need a dragon in my garden that my friends think I really photographed.
image/burned-in-subtitles|People watch my clips without sound, and the app does not show my caption file.|The words must stay visible on every screen at the trade fair, no buttons.
image/thumbnail|Nobody clicks on my cooking videos, although people who watch them like them.|My podcast episodes look the same in the list, give each a tiny cover.
aiapps/rag|Our HR bot invents vacation rules, but they are all in our 400 PDFs.|The museum guide app should look things up in our archive before it answers.
aiapps/embedding|Explain how a computer can know that car and automobile are nearly the same thing.|I want to turn 10,000 song descriptions into something a computer can compare by meaning.
aiapps/vector-database|We turned a million product texts into number lists and need a place to keep them.|Finding the nearest matches among two million photo fingerprints takes minutes in MySQL.
aiapps/chunking|The bot gets the whole 300-page car manual for every small question.|Our legal search returns half sentences because the texts were cut in bad places.
aiapps/reranking|The right recipe is in our fifty results, but usually at place thirty.|The first search is fast but rough, put the best five help articles on top.
aiapps/hybrid-search|Our parts shop finds similar things, but not the exact number BX-4410.|Lawyers look for exact paragraphs and also for ideas, we only support one.
aiapps/evals|I changed one line in the bot's instructions, and maybe the answers got worse.|Every new AI model feels better, but we have no numbers for our travel assistant.
aiapps/golden-dataset|Our experts should prepare a hundred medical questions with the right answers for checking the bot.|We argue about whether the address reader is right, since nobody wrote down the truth.
aiapps/llm-as-judge|We have 5,000 chatbot replies to grade, and nobody has time to read them.|Let a second AI give points to the summaries that the first one writes.
aiapps/fine-tuning|We have 8,000 of our own product texts, and long instructions still miss the style.|The small AI should learn our medical codes for good, not from a long prompt.
aiapps/prompt-caching|We send the same 50-page rulebook with every question and pay for it each time.|Every chat turn sends the same long instructions first, and that makes it slow.
aiapps/streaming|Users stare at an empty box for twenty seconds, then the whole essay appears.|I want the story to show up word by word, like in ChatGPT.
aiapps/guardrails|Our bank bot gave a customer investment advice, that must never leave the system.|Children use our story app, so block bad requests and bad answers.
aiapps/fallback|When our AI provider is down, the whole help page just shows an error.|If the voice assistant cannot understand someone, it should still offer something useful.
aiapps/model-routing|We use the most expensive AI even when someone only says hello.|Simple translations and hard legal questions all go to the same AI.
aiapps/inference|The AI is already trained, but each answer needs a graphics card for ten seconds.|The finished plant recognizer should run on the phone and not on our server.
aiapps/latency-budget|Our phone bot has two seconds in total for hearing, thinking and speaking.|Search, AI and safety check each say they are fast, together they take nine seconds.
aiapps/citation|The bot says guests can cancel for free, but I cannot see where it read that.|Doctors will not trust our assistant unless they can click through to the study.
aiapps/conversation-memory|Our language tutor asks for my name and level again every single day.|I told the fitness coach app about my bad knee last week, and it forgot.
aiapps/escalation|The bot argues with angry customers for an hour when a manager should step in.|If a patient writes about chest pain, our chat must not handle it alone.
aiapps/red-teaming|Before launch, let some people try hard to trick our bank assistant.|I want to know how a nasty user could make our school bot say awful things.
aiapps/data-leakage|Our support bot showed one customer the address of another customer.|Employees paste salary lists into a public chatbot, and that scares me.
aiapps/classification|Every incoming email should go to billing, support or sales automatically.|Give each of our 9,000 books exactly one genre from our list.
aiapps/entity-extraction|Pull the names, dates and amounts out of these scanned rental contracts.|From 500 job ads, I need the company, city and salary in columns.
aiapps/semantic-search|People type cheap flat, but our site only finds ads that say affordable apartment.|I remember what the article was about, but not a single phrase from it.
aiapps/multimodal-model|We need one AI that can look at an X-ray and read the doctor's notes.|Our repair app should understand a video of the machine and its strange noise.
aiapps/open-weight-model|Our hospital cannot send data outside, so we want to download an AI and host it.|I do not want to depend on one AI company that can switch it off.
aiapps/content-moderation|Someone posts insults and nude pictures in our gaming forum every night.|Our kids' drawing app needs something that checks uploads before others see them.
aiapps/sentiment-analysis|We got 3,000 hotel reviews, tell me if the guests are happy or angry.|Show me each week how the mood in our support emails changes.
aiapps/speech-to-text|I have forty hours of recorded interviews and need them as documents.|Drivers cannot type, so let them talk and put it in the report.
aiapps/top-k-retrieval|The bot gets eighty passages for each question, and most of them are useless.|Our wiki assistant sees only one page per question, that is too few.
aiapps/query-rewriting|After asking about Rome, users type and hotels there, and our search finds nothing.|People write long angry stories in the help box, and the lookup gets confused.
aiapps/metadata-filter|The bot answers from the 2019 price list, but it should only use this year's.|German staff get answers from the French handbooks in our company search.
aiapps/cosine-similarity|I have number lists for two songs and want to measure how close they are.|Longer articles always look less related in our comparison, only direction should matter.
aiapps/time-to-first-token|The bot writes quickly once it begins, but the silence before that is awful.|Measure how long our voice assistant is quiet before it starts to reply.
aiapps/batch-processing|We need descriptions for 40,000 products by Monday, nobody is waiting for each one.|Translate all old help articles overnight, it can be slow if it is cheaper.
aiapps/quantization|The AI needs 48 GB of memory, but our server card has only 16.|I want a smaller file of the same AI for phones, slightly worse is fine.
aiapps/knowledge-graph|Who worked with whom on which film? Our text search cannot follow such chains.|Connect our medicines, their ingredients and the illnesses so we can ask across them.
ml/training-data|Our app should recognize mushrooms, but we only have twelve pictures to show it.|The voice AI only learned from men, so it does not understand women.
ml/test-set|I tried the spam model on the emails it learned from, and everything was right.|We want one honest final score for the house price model before we sell it.
ml/overfitting|My dog recognizer knows every photo I gave it, but fails on my neighbor's dog.|The sales model repeats last year perfectly and is useless for this year.
ml/underfitting|I used a straight line for ice cream sales, and it misses even the summer peak.|The tiny model cannot even learn the weather examples we train it with.
ml/data-labeling|We have 20,000 X-rays, but nobody marked which ones show a broken bone.|Three students should draw boxes around every bike in our street photos.
ml/accuracy|Out of 200 bird photos, tell me how many the app named correctly.|I need one simple percent for how often our handwriting reader gets it right.
ml/false-positive|The smoke alarm model screams every time somebody makes toast.|Our plagiarism checker accused an honest student.
ml/false-negative|The skin check app told a sick person that everything is fine.|Some spam still lands in my inbox as if it were normal mail.
ml/neural-network|My daughter asks what is inside the program that recognizes her handwriting.|Simple formulas cannot recognize faces, I want something with many connected layers.
ml/decision-tree|The bank must explain each loan refusal as a few yes or no questions.|I want a chart nurses can follow by hand to see who needs a doctor first.
ml/supervised-learning|We have 5,000 apple photos already marked good or bad, use them.|Predict flat prices from old sales where we know what each flat cost.
ml/validation-set|I tried forty versions on my final exam data, and now the score means nothing.|I never know when to stop training the bird sound model.
ml/feature-engineering|The model only gets the raw date, but weekends and holidays matter for our cafe.|I have length and width of each garden, maybe the model needs something more useful.
ml/confusion-matrix|The fruit sorter mixes some kinds up, but I do not know which with which.|One overall score hides which letters our handwriting reader swaps.
ml/precision|Police check every car our camera reports, and most of them are not stolen.|When the app says a mushroom is poisonous, it is usually wrong.
ml/recall|Our cancer screening must not miss anyone, even if we check some healthy people.|The search for old contracts with this risky clause found only half of them.
ml/class-imbalance|Only 3 of 10,000 machines break, so the model always says everything is fine.|We have 9,000 cat photos and 40 fox photos, and it calls each fox a cat.
ml/cross-validation|My score jumps from 70 to 90 depending on which patients I keep for checking.|I only have 120 wine samples, so one single split feels like luck.
ml/clustering|I have 50,000 songs without genres, see which ones belong together.|Our support tickets have no categories yet, find out what kinds of problems there are.
ml/loss-function|For our model, predicting too little medicine should be much worse than too much.|One crazy house price pulls the whole training in the wrong direction.
ml/learning-rate|The model improves so slowly that training takes weeks.|The error jumps up and down and never settles, maybe it corrects too hard.
ml/hyperparameter|How many trees and how deep? I just guessed those for my wine model.|Find the best number of layers and rounds before we train the traffic model.
ml/data-augmentation|The plant app only knows upright photos, and I cannot take thousands more.|We have few voice recordings, maybe add noise or change the speed.
ml/model-drift|Our demand forecast was great in 2019, and since then it slowly gets worse.|Scammers write differently now, and our old scam detector misses more each month.
ml/decision-threshold|The model says 0.6 for this patient, and I do not know if that means sick.|The door camera should open only when it is really sure it is me.
ml/reinforcement-learning|I want a robot dog to find out how to walk by falling and getting points.|Let the computer play my racing game a million times until it wins.
ml/gradient-descent|Explain how training finds good numbers, like walking down a hill in fog.|I wrote a line-fitting program that tries random numbers, there must be a smarter way.
ml/regularization|My rent model gives huge weights to silly details like the door color.|I have 300 columns and few rows, keep the model from getting too wild.
ml/target-leakage|My model predicts hospital stays perfectly, but it sees the discharge date.|The churn model uses the cancel reason column, and in real life it fails.
ml/gradient-boosting|A single tree predicts our bike rentals badly, let many small ones fix each other.|People win contests on spreadsheet data with XGBoost, I want that for loan risk.
feel/hitstop|When my robot's hammer lands, it feels like it goes through air.|The final kick in my football game has no power.
feel/screen-shake|A giant walks past in my forest game, and the ground feels dead.|The rocket lands next to the player, but the view stays perfectly still.
feel/coyote-time|Players swear they pressed jump on the roof, but my ninja just falls down.|Kids testing my frog platformer keep dropping off logs a moment too late.
feel/input-buffering|If I press attack slightly before the last swing ends, my knight ignores it.|My rabbit only hops again if I press exactly when it lands.
feel/easing|The menu panel in my app slides in like a robot and stops dead.|The elevator in my puzzle game starts and stops too suddenly.
feel/squash-and-stretch|My slime lands on the floor like a brick.|The rubber ball in my cartoon looks like it is made of stone.
feel/knockback|The troll's club hits my hero, and he stays exactly where he stood.|My shield bash should give the player some room between him and the zombies.
feel/juice|Collecting a coin in my mobile game works, but it is so boring.|Matching three candies feels like filling in a tax form.
feel/animation-cancelling|I want to dodge, but my samurai has to finish his whole swing first.|The reload in my shooter locks me for two seconds, even when I want to run.
feel/variable-jump-height|My cat always leaps the full way up, even when I only tap the button.|Low ceilings with spikes are impossible because every hop is equally big.
feel/hitbox|My sword clearly misses the bat, but the bat still dies.|Bullets pass through the edge of the tank without doing anything.
feel/invincibility-frames|My hero touches one spike and loses all five hearts in a second.|Rolling through the dragon's fire at the right moment should not hurt me.
feel/haptics|When I switch the toggle in my phone app, my finger feels nothing.|I want players to feel the heartbeat in their hands in my horror game.
feel/anticipation|My frog just shoots into the air with no warning, it looks weird.|The pitcher in my baseball cartoon throws without any preparation.
feel/follow-through|When my princess stops running, her hair and dress freeze at once.|The dog in my cartoon stops, and its ears stop at the same moment.
feel/recoil|My cannon fires, but the cannon itself does not move at all.|Holding down the machine gun should make it harder to keep on target.
feel/muzzle-flash|In my night level, you cannot see where the sniper fired from.|My pistol makes a sound and a bullet hole, but nothing shows at its end.
feel/hit-flash|In my space shooter, I cannot tell if my bullets hurt the big ship.|Ten slimes stand together, and I do not see which one took damage.
feel/hit-reaction|I punch the guard in the stomach, and he keeps standing like a statue.|The wolf takes an arrow in the leg and shows no pain at all.
feel/ragdoll|Every soldier in my game falls over in exactly the same way, even on stairs.|My stunt man flies off the bike stiff as a board, his limbs should flop.
feel/acceleration-curve|My truck goes from zero to full speed in an instant.|The skater should start slowly and get fast later, now it is all the same.
feel/air-control|Once my ninja leaps, I cannot steer him until he lands.|My astronaut turns around in the middle of a jump like a bird.
feel/dash|My fencer walks too slowly to cross the gap between two laser beams.|I want my ghost to shoot forward a few steps when I press shift.
feel/double-jump|My wizard sometimes misses the platform, give him one more chance while he is flying.|After finding the feather, the bird boy should push off again in the air.
feel/wall-slide|My ninja drops like a stone next to the tower, he should hold on a bit.|The gecko hero needs time to think while he goes down the side of the shaft.
feel/ledge-magnetism|My hero misses the roof by one pixel, and players get angry.|In my VR climbing game, people almost reach the shelf but always slip past.
feel/aim-assist|Console players lose to mouse players in my shooter all the time.|My bow game on the phone needs too much exact finger work.
feel/dead-zone-stick|With my old gamepad, the camera slowly turns although I do not touch it.|A tiny touch of the thumb already makes my car steer, that is annoying.
feel/cooldown|Players throw fireballs nonstop and win every fight in my wizard game.|The healing spell can be used ten times in a row, so nobody dies.
feel/attack-windup|The ogre's club hurts me in the same moment he starts to move.|Players cannot react to my knight's big axe because it comes instantly.
feel/recovery-frames|My boxer can throw huge punches forever, and the other player never gets a turn.|After the dragon bites and misses, there is no moment to hit back.
feel/combo|My kung fu hero only repeats the same punch, I want punches and kicks that connect.|Give skateboard players more points when they do several tricks without a break.
feel/slow-motion|The last goal in my hockey game is over before anyone can enjoy it.|When my hero dodges a bullet, I want to see it fly past his face.
feel/camera-punch|The headshot in my shooter should jump a little closer for a moment.|My boxing game's knockout is seen from the same distance as every normal blow.
feel/look-ahead-camera|My hedgehog runs so fast that he hits spikes before I can see them.|In my top-down car game, half the screen shows the road behind me.
feel/rumble-pattern|The gamepad buzzes the same way for rain, engines and gunshots.|I want to feel the horse's gallop in the controller, not just one long buzz.
feel/input-lag|I press punch, and my fighter moves a little later, even with good internet.|On my TV, the piano game always reacts too late to my buttons.
feel/gravity-scale|My feather and my anvil drop at the same speed in Unity.|The moon level should feel lighter for the hero, but not for the rocks.
feel/crosshair|In my archery game, I never know where the arrow will go.|Put something in the middle of the view for my first-person paintball game.
feel/collision-detection|My ball flies straight through the paddle in my tennis game.|The snake should die when it runs into its own tail, but nothing happens.
feel/frame-rate|My racing game looks like a slide show when ten cars are on screen.|The VR museum makes people sick because the picture is not fluid.
feel/parry|My samurai can only hide behind his guard, let good timing turn the fight around.|Knocking the pirate's sword aside at the last moment should leave him open.
feel/dodge-roll|The dragon breathes fire, and my little knight can only walk away slowly.|My gunslinger needs a fast tumble behind the barrel when bullets come.
feel/damage-numbers|Players in my RPG cannot tell if the new axe is better than the old one.|Critical strikes on the dragon should show how many points they took.
feel/key-rebinding|My left-handed friend finds the buttons in my shooter impossible to reach.|A player with a French laptop complains that W, A, S and D are badly placed.
feel/charge-attack|In my archery game, a quick tap and a long pull do the same.|My robot's laser should collect power while I keep the trigger down.
feel/delta-time|My spaceship flies twice as fast on a 120 Hz screen as on my old one.|When my farm game slows down, the chickens walk slower too.
feel/raycast|The guard in my stealth game sees me through brick walls.|When I click, the laser should stop at the first thing in its way.
feel/linear-interpolation|The health bar jumps from 80 to 30, I want all the values in between.|Fade the sky color from blue to red at an even pace over ten seconds.
feel/terminal-velocity|My skydiver keeps getting faster until he falls through the ground.|Rocks dropped from my tall tower get so fast that nobody can see them.
feel/hitstun|In my fighting game, the punched player can punch back in the same instant.|My second blow never connects because the goblin acts right after the first.
feel/lock-on|When I circle the giant knight, I always lose sight of him.|My jet should keep its missiles and view on one plane I choose.
feel/friction|The boxes in my warehouse game glide forever after one small push.|My ice level and my sand level feel exactly the same under the car.
feel/quick-time-event|In my movie-like game, the hero escapes the collapsing bridge while players just watch.|When the bear grabs the player, he should have to press X fast to get free.
feel/fixed-timestep|My tower of blocks falls down on slow phones but stands on fast ones.|Replays of my marble game end differently each time with the same inputs.
feel/active-frames|My boxer's glove still hurts people while he is pulling his arm back.|The kick looks right, but it only counts for one tiny instant and mostly misses.
feel/super-armor|My ogre never finishes his big swing because small arrows always stop him.|The heavy wrestler should take punches during his grab and still complete it.
feel/time-scale|My city game needs buttons for normal, double and triple speed.|When the pause menu opens, everything in my zoo game should freeze.
design/core-loop|My fishing game has boats, shops and quests, but nobody knows what to do all day.|I have a cool space world, but no idea what the player does every five minutes.
design/telegraphing|Players die from the falling ceiling in my temple and say it came from nowhere.|My giant crab hits a big area, and nobody knows where to stand.
design/difficulty-curve|Everyone passes the first nine puzzles, and then half of them quit at the tenth.|My typing game is just as easy after ten hours as at the start.
design/sink-and-faucet|After a week, everybody in my online game has millions of gold and nothing costs enough.|Players of my cafe game are always broke, because rent eats more than coffee brings.
design/progression|After five hours in my pirate game, the player can do nothing new.|My detective game feels the same in the last case as in the first.
design/risk-and-reward|Everyone in my mining game stays near the surface because deep caves pay the same.|In my card game, the safe choice always gives as much as the brave one.
design/vertical-slice|I want to show investors ten minutes of my horror game that look completely finished.|All thirty levels of my game are half done, and a publisher visits in May.
design/greyboxing|I spent a month on castle textures, and then the level was no fun to walk.|Let me try the size of my skatepark map before the artists start.
design/emergent-gameplay|Fire, wind and grass exist in my island game, but they never surprise anyone.|I want players to tell stories about crazy things that I never planned.
design/onboarding|New people open my budget app, look around for a minute and delete it.|My strategy game shows twelve windows of text before the first move.
design/prestige|My cookie clicker gets slow after a week, and restarting gives players nothing.|Rich players in my idle mine have bought everything, let them begin again with a bonus.
design/dominant-strategy|In my card game, everyone plays the same fire deck and always wins.|Players of my farm game only grow pumpkins because nothing else is worth it.
design/game-bible|Three writers work on our fantasy series, and the elves have different rules in each quest.|New artists keep asking me how our robot world looks and works.
design/game-mechanic|My maze is pretty, but the player only walks, give him something new to do.|I like turning the world upside down in that puzzle app, invent something like it.
design/meta-progression|When you die in my dungeon game, everything is lost, and people stop playing.|Each round of my zombie game takes ten minutes, but nothing carries over to the next.
design/roguelike|I want a dungeon that is new each time, and when you die, you start over.|Players finish my fixed ten-room dungeon once and never touch it again.
design/permadeath|In my war game, lost soldiers come back next mission, so nobody cares about them.|Players just reload when their hero falls, and my survival game is not scary.
design/procedural-generation|I cannot draw a thousand planets by hand for my space game.|My two-person team needs a new cave map for every single play.
design/loot-table|Every goblin in my game drops the same rusty knife.|I want the dragon to give gold often and the magic ring almost never.
design/pity-timer|A player opened 200 packs in my card game and never got a gold card.|In my fishing game, someone tried three days for the rare fish and quit.
design/skill-tree|My mage gets every spell at level one, I want players to choose a path.|Show players which abilities they can get next and what those lead to.
design/build-variety|Everybody in my action RPG ends up with the same sword and heavy armor.|I want poison players, trap players and shield players to all have a chance.
design/power-curve|My hero is weak for ten hours and then suddenly kills everything with one hit.|Plot how strong the player's tanks should be in each mission of my war game.
design/power-creep|Nobody uses the heroes from our first season, because each new one is stronger.|Every update of my racing game sells a faster car, and old cars collect dust.
design/snowballing|In my strategy game, whoever takes the first city always wins an hour later.|The richest player in my board game gets richer each turn, and the others give up.
design/rubber-banding|My little brother is always half a lap behind in my kart game and gets bored.|In my boat racing game, the computer boats disappear behind me after one minute.
design/fail-state|In my cooking game, burning every dish has no consequence and the shift just continues.|My stealth game about a cat burglar keeps going even after the police catch her.
design/win-condition|My board game about bees is fun, but nobody knows when somebody has beaten the others.|Two teams fight over an island in my shooter, and the match never finishes.
design/player-agency|In my space story game, people say they only press buttons and watch.|My detective game solves the case by itself, whatever the user does.
design/meaningful-choice|Everyone in my racing game picks the same car because the others are almost identical.|At the crossroads in my pirate game, both roads lead to the same treasure.
design/flow-state|My typing game is either too easy or too hard, so people lose interest.|I want people to forget the time while they play my puzzle about pipes.
design/pacing|My zombie game throws monsters at you nonstop, and after ten minutes everyone is tired.|The haunted hotel game scares people every few seconds, so nothing is scary anymore.
design/environmental-storytelling|I want players to understand what happened in the empty submarine without any text or dialogue.|The abandoned school in my horror game has empty rooms that say nothing about the children.
design/diegetic-ui|In my diving game, I want to see the oxygen on the diver's own equipment.|My racing game should show speed and fuel only inside the car, not over the picture.
design/soft-lock|If you sell the only key in my dungeon game, you can walk around forever.|In my box-pushing puzzle, one wrong push ruins everything, but the game never tells you.
design/backtracking|In my museum heist game, players walk the same long corridor five times to fetch keys.|After each task in the mine, my hero must return all the way to the entrance.
design/metroidvania|I want a 2D game about a moth where learning to dash opens old closed places.|Build a side-view castle game where a new skill lets you enter rooms you passed earlier.
design/idle-game|I want a bakery on my phone that earns coins while I am at work.|Create a small browser mine that keeps digging while I sleep.
design/playtest|I built a card game about gardening and have no clue where strangers get confused.|Plan an evening where five people try my escape room game while I take notes.
design/behavior-tree|My guard dog should check for noise, then food, then sleep, but the code is chaos.|The shopkeeper robot in my game has fifty nested ifs to decide what it does next.
design/boss-fight|My underwater shooter needs one giant squid as the big test after the third stage.|The dragon at the top of the tower dies like any normal enemy.
design/experience-points|Killing wolves and finishing tasks in my fantasy game gives nothing that makes the hero advance.|In my language app, each finished lesson should count toward the learner's next rank.
design/hit-points|My castle gate breaks after one arrow, and I want it to survive about twenty.|Give the tank in my war game a number that drops with every shot it takes.
design/power-up|I want glowing mushrooms on the track that make my snail race faster for five seconds.|My space shooter needs things to collect that give a triple laser for a short time.
design/critical-hit|Fighting in my samurai game is always the same number, and I miss lucky huge blows.|Give the archer a ten percent chance to do double damage with an arrow.
design/grinding|Players of my fishing game must catch 300 identical carp before they can buy a boat.|To afford the next sword, people chop the same trees for three hours.
design/side-quest|My cowboy game has only the main story, and I want small optional jobs in town.|Let the player help an old lady find her cat, but only if they want to.
design/status-effect|The ice wizard's spell should make enemies slow for a few seconds, not only hurt them.|Eating chili in my food battle game should make the fighter burn for three turns.
design/matchmaking|In my online chess app, beginners always have to play against experts.|My car football game puts five new people against a team of champions.
design/progression-gating|New players in my island game can sail to the volcano before they own a sword.|I want the lab in my horror game closed until people find the gas mask.
design/fog-of-war|In my strategy game about ants, you can see the other nest from the first second.|My tank game shows the whole battlefield, so scouts are useless.
design/counterplay|When the ice mage freezes you in my arena game, you can only wait and die.|In my card game, the dragon deck wins because the other person has no possible answer.
design/time-to-kill|In my pirate shooter, two people shoot each other for thirty seconds before someone falls.|Fights in my robot arena are over in half a second, so nobody can react.
design/diminishing-returns|In my city game, people build forty bakeries because each one gives the same big bonus.|Stacking ten speed rings makes the thief in my game impossible to catch.
design/hub-world|Between missions, my space crew should come back to one ship and choose where to go.|My platform game about toys has only a menu, not a playroom with doors.
design/difficulty-spike|My puzzle game is relaxed until puzzle twelve, and then almost everybody quits.|The third race in my kart game is suddenly much harder than the second.
design/dynamic-difficulty-adjustment|When someone dies five times in my ninja game, it should quietly help them a bit.|My math game for kids should notice good answers and give harder tasks by itself.
design/output-randomness|My soldier aims from one meter with a 95 percent chance and still misses.|In my farming game, you plant perfect seeds and a dice roll destroys the harvest.
design/save-scumming|In my casino game, people load the file from before each bet until they win.|My spy game loses all tension because players go back in time after every small mistake.
design/save-point|When my hero dies in the ice cave, he walks twenty minutes from the village again.|My phone game is played on the bus, and people lose everything when they get off.
cloud/event-log|A PC turns itself off twice a week.|Somebody deleted a shared folder, and nobody says anything.
cloud/service-account|Four nightly jobs run with my personal password.|The new program asks for an account with admin rights.
cloud/dhcp|Every Monday, some laptops have no network until a restart.|The printer changes its address, and all PCs lose it.
cloud/subnet|In Azure, I must fill in "address space" and have no idea what is good.|We join two offices, and both use 10.0.1.x.
cloud/vlan|We want wifi for guests, but our server is in the same network.|The insurance company asks that the cameras have their own network.
cloud/patch-management|After each second Tuesday of the month, something does not work.|We have 12 servers, and no one knows which have the last updates.
cloud/group-policy|The auditor wants a locked screen after 10 minutes on every PC.|Each new laptop needs the same nine settings, made by hand.
cloud/active-directory|On Monday, 14 new people start, and each needs an account.|The auditor asks which accounts nobody has used this year.
cloud/restore-test|Nobody in the company has ever read one of our backups back.|The backup program changed in May, and all lights are green.
cloud/incremental-backup|Our nightly copy is not finished when people come to work.|The backup disk holds only five days, and we want a month.
cloud/recovery-time-objective|A server does not start after the update, and 40 people wait.|We have backups, but nobody knows how long the way back takes.
cloud/recovery-point-objective|Our database is copied each night, and the shop takes 300 orders a day.|The boss asks if one backup per day is enough.
quality/test-data|I test our invoice page, and my list has only two invoices.|The new import must be tried before our partner sends the first real file.
quality/equivalence-partitioning|Our shipping price depends on the weight: up to 2 kg, up to 10 kg, up to 30 kg.|The form for the tax number accepts numbers from 27 countries.
quality/locator|After the new design, 60 of our browser tests are red, but the shop works.|My test presses the wrong "Edit" when the list has more rows.
quality/test-fixture|My tests pass one by one and fail when all of them run together.|Half of each test file is code that creates users and products.
quality/severity|We have 14 open bugs and one day before the release.|Every bug report from our users says "urgent".
data/data-contract|His table change broke our report for the second time.|We get a file from a partner, and every few months something in it is new.
data/directed-acyclic-graph|Our seven scripts start by the clock, and when one is late, the next one reads old data.|The nightly run takes 4 hours, and all steps wait in one long line.
data/slowly-changing-dimension|When a product changes its category, all our old reports change as well.|A seller changed the team in May, and the April numbers moved with him.
data/data-lineage|A colleague changed a table, and our report was empty the next day.|Two reports show another profit for the same month.
data/data-quality-check|Last month, 400 orders without a price made our result too low.|A supplier sends a file every night, and sometimes a column has moved.
data/data-freshness|The sales page showed numbers from Friday for three days, and nobody noticed.|Our users ask every morning if the report is already from today.
quality/runbook|I am the only one who can repair the import, and I want a holiday.|The same alarm came three times this month, and each person solved it in another way.
quality/heartbeat|The server was switched off for a week, and our backup job never complained.|Forty sensors in the field send values, and some die without a word.
quality/alert-rule|The pipeline failed at night, and nobody noticed until noon.|We get 40 warnings every night and read none of them.
quality/monitoring|The nightly import stopped on Tuesday, and we saw it on Friday.|I have three small apps on one server and never know if they run.
frontend/react-hook|The search page and the orders page both wait 300 ms after typing, with the same copied code.|Every page of my app asks if the user is logged in, each in its own way.
writing/transcreation|Our children's book is full of rhymes, and a Polish publisher wants it.|The slogan of our bike shop is a pun that only works in English.
writing/post-editing|A client sends 40 pages that a program has translated and asks what it costs to repair them.|Our help pages were translated by AI over night, and they go online on Friday.
writing/back-translation|The warning on our toy is now also in Polish and Finnish, and nobody here speaks them.|An AI translated my wedding speech to Vietnamese for my new family.
writing/literal-translation|The German page of our hotel sounds as if a machine wrote it.|I learn Spanish and want to understand how the sentence is built.
writing/language-register|Our app says du to everybody, and the new customer is an insurance company.|I must write to the tax office in English, and my English is from films.
writing/glossary|Our help pages call the same thing customer, client and user.|The next 12 chapters come from two translators, and the names of the machine parts must be the same.
writing/proofreading|The program of the school concert goes to the printer tonight.|I wrote my thesis in English, and my teacher wants my own style, only without mistakes.
writing/localization|Our newsletter for Spain wishes people a warm Christmas by the fire.|The size table of our shop is only in inches, and we now sell in France.
image/l-cut|My video is ten minutes of one talking face.|The guest speaks about his first workshop, and I have old photos of it.
image/j-cut|My travel video jumps from the hotel to the market like a slideshow.|In my interview, each question and answer starts with a hard cut.
backend/utc|Customers in Canada see the delivery date one day too early.|Our nightly job ran twice in October and not at all in March.
writing/key-message|I must tell 200 people about the new parking rules, and they read only the first line.|My talk has 20 slides, and my friend asked: so what is it about?
people/talent-pool|We had three great applicants and only one free place.|Each summer we search for the same 20 waiters again.
people/employer-branding|We search for a cook since May, and nobody even writes.|Students know our products, but none of them thinks about working here.
people/redundancy|Two departments become one, and we need only one head of accounting.|Our machine now does the packing that three people did by hand.
people/formal-warning|A driver has been late four times this month, and talking did not help.|A colleague smoked in the storage room again, although it is forbidden.
people/rejection-letter|The second best applicant was really good, and we may need them in autumn.|We must tell 39 people that the job is gone, and I do not want to sound like a machine.
people/change-management|From March, people may work from home one day a week instead of three.|The shop gets a new cash register, and two older colleagues are afraid of it.
people/service-level-agreement|A customer asks what they get if our service is down for a day.|The supplier of our printers comes when they have time, sometimes after a week.
ui/autocomplete|Users write the names of cities wrong, and the search finds nothing.|Our support staff type full customer names of 30 letters, all day long.
writing/organic-reach|The ads eat half of our budget, and I want to know what happens without them.|I post every day on Instagram, and since spring fewer and fewer people see it.
writing/influencer-marketing|Our soap is good, but nobody knows it, and the budget is 600 euros.|A blogger asks for 400 euros for one post, and I do not know if it is worth it.
analysis/reach|The owner asks after the campaign how many people know our new soap now.|My posts are shown often, but I think it is always the same 50 friends.
analysis/bounce-rate|Our new page got 2,000 visitors from the newsletter, and nearly nobody opened a second page.|My blog has many readers from Google, and each one reads one article and disappears.
visuals/seamless-texture|My desert is made of one sand picture, and dark lines run through it like a net.|I want wrapping paper with small foxes, and the pattern should go on without end.
interior/bill-of-quantities|I want offers from three companies for a new fence, and I fear that each one will count something else.|Our office gets drawings of a school and has two weeks to say how much of everything is needed.
product/subcontractor|The company for the floor works for us on three buildings, and nobody wrote down who orders the material.|A man broke my door. He came from another firm than the one I pay.
finance/retention-money|Our new bathroom is nearly ready, and I fear that nobody will come back for the last tiles.|A company that builds halls wants a rule for all its suppliers, so that repairs are done in time.
data/staging-table|The import of our suppliers failed at half, and now the shop shows a mix of old and new prices.|Every partner sends a file with other mistakes, and I repair them directly in the live data.
security/managed-identity|Our function in Azure reads files with a key that expires every year, and each year it breaks.|The security check complains about a password for SQL in the settings of our service.
sales/packing-slip|My helper packs 30 orders a day and sometimes forgets the small things.|Customers write to me because they do not know if the second parcel is still on the way.
sales/dropshipping|My friend sells phone cases and has never held one of them in the hand.|I want to try selling yoga mats before I rent a room for storage.
finance/chargeback|The bank wrote that a customer never got the parcel, but I have a signature from the courier.|Every month a few buyers do not recognize the name of my company on their bank statement.
sales/discount-code|I want to thank 50 loyal customers with 5 euros off their next order.|An influencer will talk about my soap, and I want to know how many sales came from it.
sales/product-variant|My shop has six pages for one candle, because it comes in six scents.|A customer got shoes in size 41 instead of 42, because I count the stock only per model.
analysis/average-order-value|My candle shop sells 300 orders a month, mostly one candle for 12 euros each.|The café wants to know if the new menu makes guests spend more per visit.
sales/abandoned-cart|In my shop, many people choose a lamp and then disappear on the page with the delivery price.|I want to write to customers who chose a present for Christmas and never paid for it.
data/bulk-insert|My script reads a list with 200,000 addresses and calls INSERT for each of them.|The import of our price list blocks the shop for a quarter of an hour.
data/incremental-load|Our nightly job copies all invoices since 2015 and is still running when people come to work.|The weather station sends its whole history to my page every hour.
office/absolute-reference|The first row of my price list is right, and all rows below it show zero.|My table of kilometres should use one fuel price from the top of the sheet for all trips.
finance/price-elasticity|I want to raise the price of my haircut from 20 to 25 euros and fear that people stay away.|For the exam I must explain why taxes on petrol hardly change how much people drive.
finance/gross-domestic-product|The news says that the economy shrank by 0.3 %, and I do not know what they measured.|My essay says that Germany is richer than Switzerland, because its number is bigger.
finance/inflation|My salary went up by 3 %, and still I can buy less than last year.|The essay compares wages of 1990 with wages of today as if a euro were the same.
data/consumer-lag|The dashboard shows orders from 40 minutes ago, although the events arrive at once.|After the deploy, more and more messages wait, and nobody gets an alert.
data/backpressure|Our import reads a file of 20 GB faster than the database can write, and the process dies.|The websocket sends prices faster than the browser can draw them.
office/page-margin|The holes of the folder go through the first letters of each line.|My table is 1 cm too wide for the sheet.
office/email-signature|Patients ask for our phone number, although we write to them every day.|Eight people in the office end their mails in eight different ways.
office/bcc|A clinic writes to 200 patients, and all addresses stand at the top of the mail.|I want my boss to get a copy, and the client must not notice.
finance/contingency|Under the old floor we found water, and the budget was already empty.|Our move to a new office costs 30,000, and nobody knows what will break.
product/deadline|I asked for the drawings "soon", and they came three weeks later.|Five people write one report, and each believes that there is still time.
product/change-order|During the bathroom job, the client asks for a second sink.|The customer wants a login with Google, but the signed offer has only e-mail.
writing/preheader|In the inbox our newsletter shows "Click here if you cannot see this mail".|Our subject is good, but half of the space behind it stays empty.
sales/cash-on-delivery|Many older customers leave my shop at the step with the card number.|People do not trust our new shop, and they fear that nothing will come.
teaching/exit-ticket|The bell rings, and I do not know who understood photosynthesis.|At the end of our software training, everybody says that all is clear.
people/shift-schedule|Two of my waiters came on Sunday, and on Monday nobody opened the bar.|Our reception must be open on all 7 days, and there are only 4 of us.
writing/plagiarism|I took half of my homework about Rome from a website.|Our new shop texts sound a lot like those of another shop.
writing/counterargument|My essay for shorter school days shows only my own side.|I want to ask my boss for home office, and I know what the answer will be.
writing/thesis-statement|My essay about mobile phones in school has no clear opinion.|The teacher wrote "And what do you want to say?" under my text about zoos.
office/swimlane-diagram|Orders get stuck between sales and the warehouse, and each side blames the other.|Four people organize our summer party and two of them buy the same drinks.
office/flowchart|New colleagues always ask what to do with an invoice that came by mail.|I want to show my parents what to do when the internet does not work.
office/merged-cells|The word Lunch should go across all days in my timetable.|My price list needs one heading above three columns.
teaching/answer-key|I need sums for my class and no time to solve them all first.|My quiz about Europe should be quick to correct.
teaching/reading-comprehension|My pupils read the page nicely and then cannot tell me what happened.|I need a text about bees and something that shows who got it.
teaching/jigsaw-method|My class should read a long text about volcanoes, but it is too much for one child.|25 pupils, five planets, and I do not want to talk all the time.
writing/testimonial|A bride sent me a lovely mail about her cake.|My page for guitar lessons needs proof that people like them.
writing/open-rate|My newsletter for the pottery studio goes to 500 people and few look at it.|Did the members look at our mail with the new gym hours?
sales/return-policy|People keep asking me if they can send candles back.|A buyer wants the money for a lamp that he used for two months.
feel/object-pooling|My space shooter stutters when I hold the fire button.|Each coin that appears in my endless runner makes a tiny pause.
image/atmospheric-perspective|My painted mountains look like paper glued on the sky, all equally dark.|The city in my game looks tiny, although it should reach to the horizon.
image/background-removal|My candles look nice, but behind them you see my whole kitchen.|I need my dog from this photo for a birthday card, without the garden.
backend/expand-and-contract|We want to split the address column into street and city, but the app must stay online all day.|Our phone app still sends the old field, and the new one sends a different field.
backend/distributed-lock|We added a second server, and now every customer gets the reminder twice.|Two copies of our import program work on the same file and mix up the rows.
backend/cache-invalidation|I fixed a typo on our menu page, but guests still see the old text for hours.|After I change my profile picture, half of the app shows the new one and half the old one.
design/level-design|My skateboard park in the game is only a flat field with three ramps.|The bank in my heist game is one long corridor with guards and no other routes.
design/landmark|In my desert game, every dune looks the same and people walk in circles.|My theme park game needs something tall that visitors can always use to orient themselves.
design/point-of-interest|My ocean map is huge, but sailors find nothing worth stopping for.|There are twenty minutes of empty forest between two towns in my bear game.
design/minimap|In my taxi game, drivers open the full city plan every ten seconds.|My dungeon game needs a little overview in the corner with rooms and enemies.
design/fast-travel|In my Viking game, people ride a horse for ten minutes to a village they know.|My delivery game needs train stations that take you straight to places you have visited.
design/quality-of-life-improvement|In my farming game, you must open the bag and click each seed one by one.|My card game asks for confirmation after every single move, and fans complain about it.
design/exploit|Players of my shop game sell and rebuy the same hat to get endless gold.|Someone found that jumping against the wall in my race skips half of the track.
design/spawn-point|In my snowball fight game, new players start right in front of the enemy team.|The chickens in my farm game show up inside the barn wall every morning.
design/replay-value|People finish my murder mystery once and never open it again.|My two-hour space adventure is fun, but there is no reason to start it again.
design/pathfinding|In my zoo game, visitors walk straight into the fence and do not go around it.|My delivery robot takes a silly long way through the warehouse to reach a shelf.
design/navigation-mesh|My zombies try to walk through tables because they do not know where the floor is.|I added a bridge to my 3D village, but the villagers refuse to step on it.
visuals/global-illumination|A red carpet in my 3D living room should give the white wall a red tint.|The cave is black everywhere except where the sun hits, which looks fake.
visuals/ambient-occlusion|The books on my 3D shelf look pasted on, with no darkness where they touch.|My kitchen model looks flat because the corners are as bright as the open walls.
visuals/rim-light|My black panther disappears against the night jungle, and I want a bright line around it.|In the portrait of the boxer, his dark hair melts into the dark background.
visuals/bloom|The neon signs in my night city look like flat paint, without any soft shine.|My magic sword is bright, but its light does not spill over the edges.
visuals/field-of-view|In my first-person horror game, I feel like I am looking through a tube.|My racing game shows so little on the left and right that I miss the turns.
visuals/camera-dead-zone|In my platform game, the picture moves with every tiny step and makes me sick.|When my little frog hops in place, the whole screen jumps with him.
visuals/parallax|In my side-scrolling train game, mountains and trees move past at exactly the same speed.|My website about hiking has a drawn landscape that scrolls like one flat sheet.
visuals/silhouette|From far away, the healer and the tank look like one dark blob.|My logo of a bird turns into a random stain when I print it all black.
visuals/value-contrast|My painting of a market has nice colors, but in black and white everything is gray.|The brown hero stands before a green forest and both are equally dark.
visuals/texel-density|The barrel in my game is razor sharp, but the house next to it is blurry.|My 3D sofa has big pixels, while the cushions on it have tiny ones.
visuals/level-of-detail|My city has 2000 houses, and the ones on the horizon have every door handle modeled.|Tiny soldiers at the far end of my battlefield are as heavy as the close ones.
visuals/draw-call|Each of the 5000 bricks in my game is sent to the graphics card separately.|My restaurant scene has few polygons, but hundreds of separate objects and materials slow the processor.
visuals/shader|The flag in my game should wave and change color on the graphics card.|My ghost should dissolve from the feet up with a burning edge, without any video.
visuals/art-direction|My farm game has a cartoon cow, a realistic tractor and pixel trees.|Three people drew my card game, and no two cards look related.
visuals/normal-map|My flat brick wall should show little bumps in the light without more polygons.|The leather jacket on my 3D hero is too smooth, but I cannot add more geometry.
visuals/pbr-material|My wooden table looks right in the sun but wrong in the lamp light.|The gold ring in my online jewelry viewer looks like yellow plastic under every light.
visuals/roughness|The wet street in my 3D scene reflects the shop signs as sharply as a mirror.|My rubber tires look like polished glass, and I want them dull.
visuals/albedo|My wood image already has shadows in it, so my lit model looks wrong.|I need the pure paint of the car as an image, without light or shine.
visuals/light-baking|The lamps in my museum never move, but the phone calculates them again in every frame.|My VR apartment has twenty fixed lamps and runs at only 30 frames per second.
visuals/shadow-acne|When the sun is on, my white 3D wall gets thin dark lines all over it.|My character's face is covered with a moving zebra pattern whenever the lamp shines on it.
visuals/fog|The mountains in my flying game pop up suddenly, and I want them to appear softly.|My swamp should feel deep and mysterious, with far trees almost invisible.
visuals/vignette|When my hero is almost dead, the borders of the screen should get dark.|In my wedding photo, I want the corners darker so people look at the couple.
visuals/chromatic-aberration|I want red and blue ghost lines around objects when the robot's camera is broken.|My poster should look like a cheap old lens, with colors slipping apart near the borders.
visuals/motion-blur|My video of a spinning fan looks like a row of frozen pictures.|The sword swing in my game is quick, but every frame is sharp and looks choppy.
visuals/tone-mapping|In my 3D church, the windows are pure white and the benches are pure black.|The explosion in my game turns into one white spot without any orange in it.
visuals/anti-aliasing|The power lines in my game look like little stairs and they crawl when I move.|The circle in my drawing app has rough, stepped borders.
visuals/cel-shading|My 3D dog has soft realistic shadows, but I want hard shadows like in anime.|I want my 3D pirate to look hand-drawn, with only two or three tones of light.
visuals/pixel-art|Draw a tiny knight, 16 by 16, like in games from the eighties.|I need icons of vegetables that look like they came from an old handheld console.
visuals/dithering|My photo has only four grays for the e-ink display, and the face has hard bands.|I want to print a soft sunset with just black and white ink dots.
visuals/color-palette|Every screen of my yoga app uses different greens, blues and pinks.|I am painting a game about autumn and need eight shades that I will use everywhere.
visuals/billboard|From the side, the flat trees in my racing game look like thin paper.|The name over each player's head should be readable from every side in my 3D game.
visuals/sprite-sheet|My running fox is 24 separate image files, and I want them in one file.|The game engine wants all the explosion frames in a single picture with equal cells.
visuals/tileset|I need grass, water and path squares that fit together so I can build many villages.|Draw reusable floor and wall squares for my 2D dungeon, including corners and edges.
visuals/z-fighting|The road in my 3D town lies exactly on the grass, and both keep blinking.|Two overlapping walls in my house model flash wildly when I move the camera.
visuals/occlusion-culling|In my office building game, the computer still draws the rooms behind closed walls.|My maze is slow because everything on the other side of the hedges is drawn too.
visuals/particle-system|I want sparks to fly out when the blacksmith hits the iron.|Snow should fall over my Christmas village, with thousands of small flakes in the wind.
visuals/decal|When the car brakes in my game, I want black tire marks left on the road.|I want to put graffiti on any train in my 3D scene without changing its texture.
visuals/focal-point|My concert poster has ten equally big pictures, and nobody knows where to look first.|In my painting of a harbor, the eye wanders and never lands on the red boat.
visuals/readability|With twenty spells on the screen, nobody can tell which ones hurt them.|My tower game has so many decorations that people need seconds to find the enemies.
visuals/texture|My 3D table is plain brown, and I want it to look like real oak.|The dragon model is ready but still gray and needs a scale pattern painted on.
visuals/sprite|I need a small coin picture to move around in my 2D platform game.|My browser game uses a red square for the spaceship, and I want a little image.
visuals/heads-up-display|In my flight game, I cannot see my ammo, speed and health while I fly.|My football game needs the score and the time on the screen during the match.
visuals/skybox|When I look up in my 3D desert, there is only plain gray around me.|My space station needs stars and a far planet on every side, not a black nothing.
visuals/post-processing|My finished game picture looks raw, and I want glow and color changes on top.|When the hero drinks poison, the whole final image should turn green and wavy.
visuals/concept-art|Before we model the robot, I want ten quick drawings of how it could look.|My team argues about the underwater city, and we need pictures to explore ideas first.
visuals/lens-flare|When the camera turns to the car's headlights, I want light circles across the picture.|My space battle should have those blue streaks from bright engines, like in big films.
visuals/ray-tracing|The glass of water in my 3D picture should bend and reflect light realistically.|My car showroom fakes the mirrors, and you never see things that are off the screen.
visuals/directional-light|I put a lamp over my 3D farm as the sun, but far fields stay dark.|The shadows of my trees all point in different directions, although it is noon.
visuals/alpha-channel|My window image should be see-through in the glass but not in the frame.|I exported the leaf picture, and now a black square surrounds the leaf.
visuals/emissive-material|The lava in my cave looks like orange stone, with no light of its own.|The buttons of my spaceship should shine even when all the lamps are off.
visuals/orthographic-projection|In my city builder, far houses look smaller, but I want them all the same size.|I need a side view of my 3D chair where I can measure the parts correctly.
visuals/screen-tearing|When I move the camera fast, the upper half of the image runs ahead.|My racing game shows a horizontal cut across the monitor in every fast corner.
visuals/nine-slice-scaling|The wooden frame of my dialog box gets fat, blurry corners when the text is long.|My speech bubble image must fit short and long messages without stretching its round corners.
visuals/mipmap|The brick road in my driving game sparkles like glitter near the horizon.|The striped roof of my far 3D house shimmers when the camera moves slowly.
visuals/subsurface-scattering|My 3D candle looks like painted stone, but real wax lets some light inside.|When the sun is behind my character's ears, they should turn a warm red.
visuals/overdraw|My phone gets hot when twenty transparent leaves lie on top of each other.|My map app paints five full backgrounds, one over the other, and scrolling is slow.
sound/foley|My short film shows a woman walking in snow in a leather coat, but silently.|The cartoon knight sits down and puts on gloves, but his clothes and armor are silent.
sound/ambience|My game's train station looks busy, but it is completely silent between the announcements.|My audio story plays in a rainforest, and it sounds like a recording booth.
sound/adaptive-music|In my stealth game, the same calm song plays even when the guards chase me.|The song in my city game should grow fuller as my town gets bigger.
sound/sound-cue|In my cooking app, I look at the pan and miss when the timer ends.|Blind players of my card game do not know when it is their turn.
sound/ducking|In my podcast, the intro song is as loud as the host when he starts talking.|When the GPS speaks in my car app, the radio should go down for a moment.
sound/reverb|My singer was recorded in a closet, but she should sound like in a church.|Footsteps in my huge stone cave sound like footsteps on a carpet.
sound/equalization|My guitar recording sounds muddy, with too much boom at the bottom.|The interview has sharp, hissing S sounds and too little warmth.
sound/compression-audio|In my podcast, the guest whispers and then shouts, and I keep changing the volume.|The bass player hits some notes much harder than others, and the track feels uneven.
sound/loudness-normalization|My playlist of old and new songs makes me touch the volume button constantly.|The ten lessons of my audio course were recorded by three teachers, and some are quieter.
sound/seamless-loop|The rain sound in my sleep app has a small click every thirty seconds.|My game's menu song ends, stops for a moment and starts again.
sound/tempo|My workout song is too slow for running at 160 steps per minute.|The lullaby I made feels hectic, and babies do not fall asleep to it.
sound/leitmotif|When someone mentions the lost sister in my film, we should recognize the same few notes.|The dragon in my game should have its own short tune that returns in new forms.
sound/instrumentation|My medieval tavern song is played on synths and electric guitar, and it feels wrong.|I have a tune for a spy film, but what should play it.
sound/major-and-minor|My birthday song for kids sounds gloomy, although the words are happy.|The funeral scene has a cheerful tune, and I want the same tune to sound dark.
sound/chord-progression|I play the same two guitar harmonies through the whole song, and it goes nowhere.|My love song has a tune but needs piano harmonies in a good order.
sound/verse-and-chorus|My song about summer tells a story for three minutes, but no part ever comes back.|Write lyrics about my dog with changing story parts and one part everybody can sing.
sound/pitch-variation|Every coin I collect in my game makes the exact same ding, which is annoying.|The machine gun sounds like one copied noise, because each shot is identical.
sound/spatial-audio|In my VR forest, the bird sounds the same, wherever I turn my head.|I wear headphones in my horror game and cannot tell if the monster is behind me.
sound/low-pass-filter|When the player closes the door, the party next door should sound dull and far.|After the grenade explodes, everything should sound muffled for a few seconds.
sound/voice-direction|The actor reads my villain like a weather report, and I need notes for him.|Tell the narrator of my meditation app how to say each sentence.
sound/stem|I want to remix my friend's song, but I only have one finished file.|The film editor wants the drums, strings and singing of my track as separate files.
sound/audio-bus|I want one control for all fifty monster noises in my game, not fifty controls.|All game voices need the same radio effect, and I add it to each file.
sound/sound-effect|When the frog in my game jumps, nothing can be heard.|My presentation needs a short whoosh when the rocket flies across the slide.
sound/melody|My piano piece has nice harmonies, but there is nothing people can hum afterward.|Write a simple tune for one flute that kids remember after hearing it once.
sound/mixing|In my band's recording, the drums cover everything and the guitar is lost.|I recorded eight instruments for one song, and together they are just a wall of noise.
sound/crossfade|Between two songs in my party playlist, there is always a hole of silence.|When my hero walks from the forest into town, one background sound stops and another starts.
sound/voice-over|My silent video about making cheese needs a person who tells what is happening.|The product film for our vacuum cleaner has only pictures and music, which confuses people.
sound/panning|All four singers in my choir recording seem to stand on exactly the same spot.|The car drives across the screen, but its noise stays in the middle of my headphones.
sound/text-to-speech|My blind uncle wants to listen to the articles on my news site.|I need a computer to read bus stop names aloud, without hiring a speaker.
sound/crescendo|The orchestra in my film is equally loud from the first second to the final battle.|I want the drums to start as a whisper and slowly grow until the curtain opens.
sound/clipping|I shouted into the microphone, and the loudest words are ugly and broken.|When ten explosions play together in my game, the speakers make a harsh, distorted noise.
sound/attenuation|I hear my game's waterfall at full volume, even from across the map.|The radio in the kitchen should get quieter as the player walks away from it.
sound/midi|I played a tune on my keyboard and want to make it a violin later.|Give me the bass line as a file whose notes I can edit later.
sound/stinger|When the player finds a secret room, I want two seconds of music for that moment.|My quiz show needs a quick musical hit when someone gives the wrong answer.
sound/time-signature|My march sounds strange because I count to three, but soldiers walk in twos.|I want a folk dance with seven beats in every bar.
sound/sample-rate|My recording was made at 44,100 per second, but the video program wants 48,000.|The old voice file has only 8,000 measurements per second and sounds dull.
sound/mastering|My album is mixed, but next to other albums it sounds quiet and unready for release.|My song's final stereo file needs the last polish before release.
sound/key-change|My pop song repeats the same part four times, and the last time should lift higher.|The musical number should move to a higher home note when the girl decides to leave.
sound/adsr-envelope|My synth organ stops dead when I release a button, but it should fade out.|The pad in my track should swell in slowly, but it starts like a hammer.
sound/voice-stealing|When I play many piano notes with the pedal, my synth cuts off old ones.|My game can play only 32 sounds, and gunfire kills the important dialogue.
sound/syncopation|My funk bass line hits exactly on one, two, three, four and sounds stiff.|The drum pattern for my Latin song is correct, but square as a march.
threed/topology|The faces on my 3D head are arranged randomly, so the opening mouth folds badly.|My horse model has long thin triangles around the knee, and the animator refuses it.
threed/retopology|I sculpted a troll with ten million faces, and I need a clean light version.|The scan of my shoe is a mess of triangles, and I must rebuild its surface.
threed/polygon-count|One teapot in my phone game has 200,000 triangles, and the phone cannot handle it.|The online store accepts 3D shoes with at most 50,000 faces, and mine has far more.
threed/low-poly|I want a small island with chunky trees where you can see the flat triangles.|Create a simple camping scene in 3D that looks like folded paper.
threed/uv-unwrapping|The label on my 3D bottle is stretched, as if nobody laid the surface flat.|I want to paint my 3D dragon in 2D, but I have no flat layout.
threed/rigging|My 3D octopus is a statue, and I need bones and controls for posing.|The animator got my model of a grandma, but she cannot bend anything on it.
threed/skinning|When my 3D woman lifts her leg, part of her belly moves with it.|The dog has bones already, but its ear is pulled along when the jaw opens.
threed/keyframe|Put the camera at the window at second one, at the bed at second four.|The bouncing ball in my animation needs fixed positions at the top and at the floor.
threed/inverse-kinematics|I want to drag my robot's hand to a cup and the elbow should follow.|My spider's legs should reach the uneven rocks by themselves when it climbs.
threed/blend-tree|My horse jumps from trot to gallop, and I want a mix depending on speed.|When the soldier aims a little to the left, he snaps to the full left pose.
threed/animation-state-machine|My ninja sometimes starts climbing while he is still falling, because anything can follow anything.|The cat jumps from sleeping to running without standing up, and my code has twenty flags.
threed/root-motion|My zombie's limp has uneven steps, but the code pushes him forward at one constant speed.|When the knight rolls, his body moves two meters, then jumps back to the start.
threed/idle-animation|My shopkeeper stands like a wax figure while the player reads the prices.|While nobody touches the controls, the little dragon should breathe and look around.
threed/walk-cycle|My 3D penguin needs a waddle that repeats, so it can cross the ice for minutes.|The old man's steps have a visible jump each time the motion starts again.
threed/tweening|I drew the leaf's first and last pose, and the computer should add the rest.|The box in my app jumps from left to right, without any positions between.
threed/arc|When my animated girl throws the ball, her hand travels in a straight line.|The head of my owl turns stiffly from left to right, without any dip.
threed/boolean-operation|I want to subtract a cylinder from a block to make a 3D pipe holder.|I have a sphere and a cube, and I need only the part where they overlap.
threed/bevel|My 3D phone has perfect knife-like borders that catch no light.|The corners of my printed box are so sharp that they hurt my hand.
threed/pivot-point|The hands of my 3D clock turn around their tips, not the center.|When I rotate the car wheel, it flies in a circle around the whole car.
threed/modular-kit|I need corridor pieces for my space station that snap together in any order.|I must build thirty different castles, without modeling each one from zero.
threed/high-poly-bake|My sculpted armor has millions of scratches, and I want them on the light game version.|The pores of my scanned lemon should become an image for the simple lemon model.
threed/manifold-mesh|The slicer says my 3D vase has holes and walls without thickness.|My 3D cat has loose faces inside, an open bottom and no real volume.
threed/mesh|I have a drawing of a lamp and need its 3D surface as a file.|Export the shape of my boat as points and faces that my game engine can load.
threed/extrusion|I want to pull my flat star into a thick 3D cookie cutter.|My logo is a 2D outline, and it should stand on the desk as solid letters.
threed/digital-sculpting|I want to form an old man's wrinkled face in 3D, as if with clay.|Building a tree trunk with rough bark from single points takes me forever.
threed/rendering|My 3D kitchen is modeled and lit, and the client wants a finished image.|I added materials, lamps and a camera for my 3D watch, but have no final picture.
threed/motion-capture|My sister danced with sensors on her body, and my 3D elf should copy her.|Our boxing game needs real punches from a real boxer, not animation by hand.
threed/t-pose|My generated 3D wizard has his arms crossed, so the auto-bone tool fails.|Give me the astronaut standing straight with both arms stretched out to the sides.
threed/subdivision-surface|I want to edit a rough cage of a car and see a smooth car body.|My 3D pillow has twelve big squares, but should look soft and stay editable.
threed/edge-loop|My character's eyelids cannot close well because no rings of lines go around the eyes.|The 3D finger needs a few more lines around the knuckle so that it can bend.
threed/face-normal|Half of my 3D helmet is black or invisible, as if it were turned inside out.|The roof can be seen only from inside the house, not from above.
threed/blend-shape|I want a slider that takes my 3D baby from a neutral face to crying.|My 3D body for the clothes shop should change from thin to heavy with one value.
threed/forward-kinematics|Pose my robot's tail by turning each joint in order from the body.|My chain moves from its tip, but I want to rotate each link from the top.
threed/animation-curve|My elevator starts and stops at once, and I want to shape its speed.|The ball in my cartoon rises and falls evenly, with no slowing at the top.
threed/collision-mesh|My statue has a million triangles, and the physics uses them all for one ball.|Cups fall through the 3D table because the physics does not know its shape.
threed/photogrammetry|I took 80 pictures of an old statue and want it in my game.|I have drone shots of a ruined castle and need a 3D model for the museum.
threed/animation-retargeting|My tall man's run looks broken on the short dwarf, whose arms cut through his belly.|I bought fifty human moves, and I want my long-armed gorilla to use them.
threed/gimbal-lock|My airplane loses one way of turning when its nose points straight up.|When I rotate the arm by 90 degrees, two rotation sliders do the same thing.
threed/instancing|My stadium needs 30,000 equal seats, and storing each one separately kills the memory.|I want a sky with 10,000 identical asteroids of different size, but my browser freezes.
threed/heightmap|I have a black and white image of an island and want 3D mountains from it.|Export the land of my ski game as a gray image that another program can read.
story/premise|I have a lighthouse, a robot and a storm, but no clear idea for a novel.|The publisher wants my whole fantasy book in two sentences, and I only have scenes.
story/inciting-incident|My baker lives her normal life for forty pages, and nothing pushes her into the adventure.|In my film script, I do not know why the quiet teacher suddenly leaves home.
story/stakes|My hero wants to win the cooking contest, but nobody cares if she loses it.|In my heist story, the thieves could just go home and nothing bad would happen.
story/character-arc|My selfish pilot is exactly the same person on the last page as the first.|The shy girl in my TV series should slowly become a leader over ten episodes.
story/foreshadowing|In chapter twenty, the kind doctor is the killer, and readers say it is unfair.|The bridge in my film falls down, and I want small signs of it early on.
story/red-herring|Everyone guesses the thief in my museum story by page ten, because nobody else looks guilty.|I want readers of my crime novel to suspect the gardener, who did nothing.
story/show-don-t-tell|My text says that Anna was angry and Peter was sad, and it feels flat.|My story just states that the old house was scary, and nobody gets scared.
story/subtext|In my breakup scene, both people say exactly what they feel, like in a therapy report.|Two old rivals talk about the weather, but readers should feel the hate.
story/exposition|My space novel opens with six pages about the history of the galactic war.|Two brothers in my play tell each other facts about their parents that both know.
story/point-of-view|My story about a divorce jumps between mother's, father's and child's thoughts in one paragraph.|I wrote my ghost story with I, and I wonder if she would work better.
story/unreliable-narrator|The man who tells my crime story should slowly turn out to hide something.|My heroine remembers the accident wrongly, and readers should start to doubt what she tells them.
story/world-building|My floating city has no money, food, laws or religion yet, and it feels empty.|I need the history, animals and customs of a planet where it is always night.
story/branching-dialogue|In my dating game, every answer you click leads to exactly the same reply.|The witch in my game should answer differently when you are rude, polite or silent.
story/bark|My soldiers throw grenades in silence, and I want them to shout something short.|The market sellers in my game should call out a quick line when I walk past.
story/plot-hole|In my thriller, the hero has a phone all the time but never calls for help.|My time travel story has a machine that could fix everything, and nobody mentions it.
story/cliffhanger|Each episode of my audio drama finishes calmly, and listeners do not come back.|Chapter three stops when everyone is safe in bed, so readers put my book away.
story/pacing-story|My romance spends eighty pages on one dinner and two pages on the whole marriage.|The chase in my thriller drags because I describe every street and shop.
story/conflict|My two roommates agree on everything, and the scene in the kitchen has no tension.|In my story about a village, everybody is nice and wants the same thing.
story/three-act-structure|My film script is a pile of scenes without a clear setup, middle and final part.|I have a love story of ninety minutes and need to know which part goes where.
story/chekhov-s-gun|In chapter one, I describe an old sword for a page, and it never returns.|My play shows a locked box in the first scene, and people ask why.
story/quest-hook|The farmer in my game asks for ten carrots, and players just walk away.|My tabletop group ignores the old map I gave them and stays in the tavern.
story/voice-character|The grandmother and the teenage hacker in my novel use exactly the same words.|My pirate captain speaks like an office manager, which does not fit him.
story/protagonist|My novel has five friends, and readers do not know whose story it is.|I have a flooded city and a villain, but nobody whose goal carries the book.
story/antagonist|My mountain climbing film has a brave heroine, but nothing and nobody stands in her way.|The evil queen in my fairy tale just sits there and never troubles the prince.
story/backstory|My grumpy ship cook hates the sea, and I do not know why.|The players ask why the guild master has only one eye, and I have no answer.
story/plot-twist|My mystery goes exactly where everyone expects, and I want one discovery that changes everything.|Halfway through my space series, viewers should learn that the crew never left Earth.
story/flashback|My widow finds an old ticket, and readers should live that day in 1970.|The boxer hears a bell, and the film should jump to a scene from his childhood.
story/climax|My novel builds toward a duel for 300 pages, but it ends in one paragraph.|In my school play, the big argument is no stronger than the scenes before it.
story/theme|My book has pirates and storms, but my editor asks what it says about life.|All the short stories in my collection are good, but no common idea connects them.
story/trope|My fantasy has a chosen orphan, a wise wizard and a dark lord, like everywhere.|List the typical patterns of vampire romances so that I can play with them.
story/story-beat|My kitchen argument is three pages long, and I cannot tell where anything changes between them.|List the small turning moments of my rescue scene for a comic.
story/subplot|My thriller follows only the bomb, and I want a smaller love story running beside it.|The sister in my family novel needs her own little problem that touches the main one.
story/macguffin|My spies fight over a suitcase, and it does not matter at all what is inside.|I need some treasure that both gangs want, just to get my comedy going.
story/deus-ex-machina|My heroes are trapped, and then a ship nobody mentioned before comes and saves them.|In my draft, a sudden lottery win solves all the family's problems on the last page.
story/foil|My brave knight does not look very brave, because everyone around him is brave too.|I want a messy, careless brother so that readers notice how strict my heroine is.
story/dramatic-irony|Viewers should know about the snake in the bed while the hero brushes his teeth.|In my comedy, the audience should know the waiter is a prince, but not his date.
story/hero-s-journey|A farm girl leaves home, meets a teacher, faces death, returns changed, but it feels messy.|Plan my fantasy film with the old myth pattern of leaving, tests and return.
story/breaking-the-fourth-wall|In my comedy film, the waitress should look into the camera and complain about the script.|The villain in my comic should tell the reader that he is only a drawing.
story/in-medias-res|My heist novel starts with breakfast, but should open while the alarm rings.|Begin my war film in the falling plane and explain later how they got there.
story/denouement|After the killer is caught, my book just stops, and readers ask what happened to everyone.|My film ends one second after the final kiss, and many small questions stay open.
story/retcon|In season one, the captain had no family, but now he needs a brother.|My comic said the planet was destroyed, but the new issue needs it back.
ui/visual-hierarchy|On my concert page, the date, the price and the legal text all look equally important.|People open my hospital app and miss the emergency number, because everything looks the same.
ui/call-to-action|Visitors read my page about the dog school, and then do not know what next.|The newsletter about our wine tasting is pretty, but nobody books a seat.
ui/empty-state|New users open my recipe app and see a blank white screen under My Recipes.|When a search in my book shop finds nothing, the page is just blank.
ui/skeleton-screen|My news app is white for two seconds, then all the articles jump in.|While the profile loads, I want gray shapes where the photo and the text will be.
ui/toast|After I copy a link in my app, nothing tells me that it worked.|When a message is archived, show a short note that disappears without a click.
ui/modal|Users must accept the new rental terms before they can touch anything else on the page.|When I edit an address, open a window on top, and nothing behind it should react.
ui/accordion|My hotel page shows all the rules about pets, parking and breakfast and is endless.|On the phone, the product page has five long texts, but people need only one.
ui/sticky-header|In my long price table, I forget what the columns mean after I scroll down.|The letter titles in my contact list should stay visible while I scroll their names.
ui/responsive-layout|My restaurant site looks good on my laptop, but tablet photos cover the text.|The three columns of my blog become tiny on a phone and huge on my TV.
ui/progressive-disclosure|My tax app shows forty fields at once, and beginners run away.|The photo export window has every expert option open, although most people only need two.
ui/affordance|Visitors to my museum site do not notice that they can turn the 3D vase.|The word Continue in my app looks like normal text, so nobody taps it.
ui/inline-validation|My sign-up page tells people that the password is too short only after they send everything.|The job application lists all mistakes at the top, and I cannot find the wrong fields.
ui/design-tokens|Our web shop and our mobile app use eleven different blues and random spacing.|When we change the brand green, we must edit it by hand in 200 files.
ui/segmented-control|In my weather app, let me switch between day, week and month in one row.|People should pick either Celsius or Fahrenheit with two joined buttons, always one of them.
ui/dropdown|My form shows all twelve months as big buttons, and it takes half of the screen.|The sort options in my music library should stay hidden until I click on them.
ui/combobox|People must scroll through 900 airports, and I want them to type and then pick.|In the doctor's form, I want to type a few letters and choose a medicine.
ui/tooltip|Nobody knows what the small symbols in my drawing program do until they click them.|When I put the mouse on a short word show me the full name.
ui/popover|When I click a name in chat, show the profile in a small box beside it.|Clicking an event in my calendar opens a whole new page, which is too much.
ui/side-panel|In my email app, I want to see the contact's data while I read.|My shop opens a new page for the cart, but it should slide in.
ui/bottom-sheet|In my map app, tapping a cafe should bring its info up near my thumb.|The share choices in my phone gallery open in a tiny box in the middle.
ui/tabs|My product page has description, reviews and shipping all below each other, which is long.|The patient's file has results, visits and medicine, and I want no scrolling between them.
ui/breadcrumbs|In my online tool shop, people land on a drill and cannot go one category up.|Our company wiki has pages five levels deep, and nobody knows where they are.
ui/badge|I want to see on the mail icon how many letters I have not read.|In my order list, I cannot see at a glance which are paid or late.
ui/carousel|My apartment page has twelve photos below each other, and I want to swipe through them.|Put the customer reviews of my dentist site in one row that people can move sideways.
ui/hero-section|When people open my surf school site, the first screen is only small gray text.|The start of our charity page does not say who we are or why it matters.
ui/card|My dog sitter list is plain text, but each sitter needs photo and price together.|The recipes on my site run into each other, and you cannot see where one stops.
ui/navigation-bar|My school site has links to the main pages all over the place.|The phone app for our gym needs one fixed row with Home, Classes and Profile.
ui/hamburger-menu|On small phones, the eight links of my bakery site cover half of the screen.|I want my photo portfolio clean, with all links hidden behind three small lines.
ui/stepper|People buying insurance on my site do not know how many pages are still ahead.|My router setup app should show that you are at part two of four.
ui/progress-bar|My video upload takes five minutes, and people do not know if it is half done.|In my reading app, I want to see how much of the book I have read.
ui/spinner|After I press Pay, my page waits three seconds and looks frozen.|Refreshing prices in my stock app takes a second, but shows no sign of work.
ui/toggle-switch|In my smart home app, let me turn the heating on with one tap.|People should turn notifications on right away, without pressing Save.
ui/radio-button|In my survey, people can tick both Yes and No for the same question.|The pizza form should show small, medium and large, and only one can be picked.
ui/placeholder-text|The empty search box in my recipe app gives no example of what I can type.|The phone number box is blank, and people do not know which format to use.
ui/confirmation-dialog|One wrong tap in my photo app removes the whole album forever.|My bank app sends 5000 dollars right after the first tap, without asking again.
ui/command-palette|In my writing program, let me press a shortcut, type and run any function.|Our admin tool has 150 functions in menus, and experts want to find them by typing.
ui/infinite-scroll|In my picture app, people must click Next Page after every twenty photos.|My feed of funny videos stops at the bottom, and it should just go on.
ui/data-table|I have 3000 customers and want to sort, filter and compare them by city and sales.|My warehouse stock is a long bullet list, and I cannot sort it by amount.
ui/bulk-action|I must delete 200 old emails one by one in my app.|In our school system, the teacher has to mark each of thirty pupils as present separately.
ui/drag-and-drop|In my to-do app, let me grab a task and move it to Done.|People should throw their photos from the desktop straight onto the upload page.
ui/focus-state|When I press Tab on my booking page, I cannot see where I am.|My TV app is used with a remote, and nobody knows which film is currently selected.
ui/disabled-state|The Buy button looks normal even when the shoes are sold out, and clicking does nothing.|Before people accept the rules, the Next button should look like it cannot be used yet.
ui/hover-state|When I move the mouse over a row in my price list, nothing changes.|The photos in my web gallery do not react to the mouse, so they seem dead.
ui/touch-target|In my phone calendar, I always tap the wrong day because the numbers are tiny.|The small X in my app's ad window takes three tries with my thumb.
ui/checkbox|My packing list should let me mark socks, passport and camera as done separately.|Before sending the form, people must mark that they agree to the rules.
ui/text-field|People can only pick a nickname from my list, but they want to write their own.|The gift card page has no place to write the name of the receiver.
ui/search-bar|My recipe site has 4000 dishes, and I scroll for ages to find one with pumpkin.|In our staff app, let me type a name and find that colleague.
ui/avatar|Our team chat messages all look alike, and I want a small face beside each.|My game's friend list shows only names, and people without a photo should get their initials.
ui/date-picker|My dentist site lets people type their visit as free text, and they write next Tuesday.|On my hotel page, guests should click arrival and departure in a small calendar.
ui/sidebar|My accounting program has fifteen main links on top, and I want them in a column.|The online course needs all lessons listed at the edge beside the video.
ui/footer|The privacy link and address of my shop are missing at the end of every page.|My blog ends suddenly after the last article, with no links, copyright or contact.
ui/range-slider|In my flat search, let me drag both ends to get 40 to 80 meters.|My photo app asks me to type brightness in numbers, but dragging would be nicer.
ui/chip|In my recipe search, each ingredient I choose should be small, rounded and removable.|When I add people to an email, show each name as a small pill.
ui/context-menu|In my drawing app, a right click on a shape should offer copy, delete and color.|When I long-press a photo in my gallery, I want its actions to open right there.
ui/overflow-menu|My phone player has play, share, save, report and speed icons, and they do not fit.|Put the rare actions of each message behind three little dots.
ui/floating-action-button|In my running app, starting a run is the main thing, but it is hidden.|My mail app needs one round thing in the corner for writing, always visible.
ui/faceted-filters|My used car site has 8000 cars, and people combine brand, year and fuel.|In the library catalog, combine language, age and topic, and count the books left.
ui/tree-view|My company chart has bosses, teams and people, and I want to unfold each branch.|Show all the chapters, sections and subsections of the law so that I can unfold them.
ui/truncation|Song titles in my player run over the edge and hide the heart icon.|In my inbox, each preview shows the whole email, but one line is enough.
ui/alert-banner|Our train app must tell everyone about the strike at the top until it is over.|The customer's card has expired, so show it on every page until he fixes it.
ui/list-detail-view|My tablet mail app opens each email on a new page, so I keep going back.|I want all my contacts at the left and the chosen person's data at the right.
ui/split-button|Send should work at once, but a small arrow on it should offer sending later.|In my code tool, Merge is the main click, and two other kinds hide beside it.
ui/scrim|When the menu slides over my news page, the bright text behind distracts me.|My photo viewer opens on top of the gallery, and both compete for attention.
ui/input-mask|People type their phone number with dashes, dots and spaces, but I want one format.|The card number should break itself into groups of four digits as I write.
ui/autosave|I wrote a blog post for an hour, the browser crashed, and everything was gone.|Teachers forget to press Save in my grading app and lose their work.
ui/step-size|The volume in my player jumps from 10 to 30 with one press.|To set the oven timer to one hour, I must tap sixty times.
look/white-space|My wedding invitation has text and flowers pressed together from edge to edge.|The menu of my sushi bar feels crowded, although it lists only twelve dishes.
look/contrast-ratio|Light gray words on a white background make my bank letter impossible for my grandmother.|Our city website failed the accessibility test because the yellow links are too pale on white.
look/line-height|In my poem book, the rows of text almost touch each other.|The recipe steps in my app are so far apart vertically that they fall into pieces.
look/type-scale|My slides use 17 different text sizes, and nobody can say which ones are headings.|Titles, subtitles and small notes in my travel magazine have random sizes.
look/grid|The photos and text blocks on my portfolio page all start at different places.|My magazine page has six articles with different widths, and it looks like a messy desk.
look/elevation|In my notes app, the open window seems to lie in the page.|The floating player in my music app melts into the list under it.
look/staggered-animation|All twelve photos in my gallery appear together, and I want them one after another.|When my menu opens, the six links jump in together like one block.
look/spring-animation|When I let go of a card in my app, it should swing before it rests.|The pull-down in my chat app moves like a machine, but should feel like rubber.
look/micro-interaction|When I tap the heart in my photo app, it just turns red, which feels dead.|Ticking off a habit in my app should give me a tiny moment of joy.
look/reduced-motion|My sister gets dizzy from my site's flying pictures, although her phone turns effects off.|Our museum page zooms and spins everything, and people with balance problems complain.
look/accent-colour|On my gray finance page, the one important button is gray too.|My calendar app is black and white, and I want one bright tone for today.
look/information-density|My stock trading screen shows only four prices at once, and traders scroll all day.|The nurse's tablet is packed with 90 numbers per screen, and she misses the important ones.
look/alignment|The prices in my cafe menu start at different places, and it looks careless.|On my business card, the name is centered, the phone is left and the email anywhere.
look/proximity|In my photo book, captions are as close to the next photo as their own.|In my form, each label sits halfway between two fields, and people mix them up.
look/serif|My novel is set in plain letters, but I want little feet like in old books.|The sign for my law office should feel traditional, with small strokes on the letters.
look/sans-serif|The road signs in my game use letters with little feet, and they look old-fashioned.|My fitness app uses a newspaper style of letters, and I want plain ones without decoration.
look/monospace|In my price list made of plain text, the numbers do not line up.|The code examples on my blog look wrong because an i is narrower than a w.
look/font-pairing|My bakery menu uses a curly typeface for titles, which fights with the text.|I have a strong headline typeface for my magazine and need another for articles.
look/font-weight|The names in my contact list are as thin as the phone numbers under them.|The headline on my poster has hairline letters, and from across the street it disappears.
look/letter-spacing|The small capital words on my perfume box look squeezed, and need more air.|My film title in capitals should feel wide and calm, like in a space film.
look/kerning|On my shop sign, there is a big hole between the A and the V.|In the word Today on my poster, the T and the o stand too far apart.
look/line-length|On my wide monitor, one row of my blog text runs across the whole screen.|The columns in my newsletter are so narrow that only three words fit in a row.
look/widow|The last row of my paragraph on the poster has just the word it.|In my printed book, page 40 starts with one lonely row from the paragraph before.
look/hue|My logo is blue, and I want it slightly more toward green, but equally bright.|The skin in my portrait is a bit too yellow, and it should move toward pink.
look/saturation|My holiday photos look gray and tired, although the day was full of strong color.|The kids' app is so neon that eyes hurt, but the colors should stay.
look/complementary-colors|My orange juice poster needs a background that makes the orange jump out strongly.|The two teams in my game wear red and pink, but should look totally opposite.
look/neutral-palette|My photo site has a purple background and green boxes that steal attention from the pictures.|My furniture app needs quiet base tones, so that only the products bring color.
look/gradient|The sky in my poster is one flat blue, and it should go softly to orange.|My music app icon is plain purple, but it should melt into pink below.
look/dark-mode|When I read my news app in bed at night, the white screen burns my eyes.|Our astronomers use the star app outside, and its bright background ruins their night vision.
look/border-radius|The photo boxes in my baby app have hard, pointed corners and feel cold.|My buttons look like pills, but the bank wants them almost square.
look/skeuomorphism|My notes app should look like a real yellow paper block with a leather cover.|I want my radio app to have wooden sides and metal knobs like my grandfather's.
look/glassmorphism|The panel over my wallpaper is plain gray, but the photo should show through, blurred.|My weather widget should look like a piece of frosted window over the clouds.
look/brutalism|My band's website is too polished, I want it ugly and loud on purpose.|The gallery poster should look like bare concrete and default system fonts.
look/minimalism|My candle shop page has too much on it, leave almost nothing.|Design a business card for an architect with as little as possible on it.
look/editorial-layout|Our travel story should open with a huge headline, columns and big quotes.|Turn this long chef interview into something that feels printed and worth reading slowly.
look/bento-grid|Put my running stats on one screen in big and small boxes, like Apple does.|My portfolio needs one screen with neat boxes, some wide, some small.
look/above-the-fold|Visitors to our dentist page leave before they ever see the booking button.|On a laptop, the ticket price for my concert is hidden until people move down.
look/iconography|The little pictures in my weather app look like five different people drew them.|Choose small symbols for the hotel map: pool, gym, parking, breakfast.
look/baseline-alignment|In my weather widget, the big 24 and the small word degrees sit at different heights.|The menu shows large dish names and small notes beside them, and the row looks crooked.
look/visual-weight|On my flyer the sponsor logo grabs people before the event name does.|Both buttons in the delete window shout equally, and people press the wrong one.
look/mood-board|Before we design the cafe, collect pictures so we can agree on the feeling.|My sister and I cannot agree on the wedding look, show us some directions.
look/style-guide|Three freelancers make our bakery posters and each one uses different fonts and greetings.|Write down our logo, color and wording choices so new colleagues can follow them.
look/typography|My poetry book is hard to read, the letters are tiny and the lines are cramped.|The words on my wine label look cheap, although the drawing is lovely.
look/opacity|The watermark on my photos is too strong, I can hardly see the picture.|Let the game map show a little of the battlefield behind it.
look/flat-design|My calculator app has shiny buttons with shadows and looks like 2008.|Redraw this glossy fruit logo so it looks like cut paper in plain colors.
look/fade-in|In my slideshow the title pops up too suddenly, let it come softly.|When the horror game starts, the room should slowly come out of the black.
look/symmetry|The left half of my temple drawing does not match the right half.|My perfume poster should feel like a mirror, with the bottle in the middle.
look/pastel-colors|The baby shower card is too bright, it should feel like macarons.|Paint the ice cream shop in my game in pale pink, mint and lemon.
look/hex-code|The printer and the web designer each use a different green for our logo.|I like the orange in this screenshot and want to type exactly that into my CSS.
look/display-font|My circus poster needs big letters with character for the show name only.|The game logo is set in the same boring letters as the instructions.
look/full-bleed-image|There is a white frame around the beach photo at the top of our hotel page.|In my printed cookbook, the soup picture should cover the entire page.
look/masonry-layout|My recipe cards have different heights and leave ugly holes in every row.|Show my saved posters like Pinterest does, tall and short ones together.
look/analogous-colors|My yoga poster is blue, give me two more that are close to it.|The sunset level should use only neighbors of orange, nothing that fights with it.
look/semantic-colors|In our bank app, failed payments are green and successful ones are purple.|The hospital dashboard paints everything blue, so nurses miss the dangerous values.
look/scroll-triggered-animation|The charts in my annual report finish moving before the reader gets down to them.|As people move down our bike page, each part should slide into place.
look/gutter|In my two-part newsletter, the text on the left almost touches the text on the right.|The photo tiles in my gallery stick together, but the outer margins are fine.
look/f-pattern|People only skim our long help article, so put the key words where eyes really go.|Readers miss the deadline in the right corner of my text-heavy grant page.
look/swiss-style|Make my jazz festival poster look like those strict Zurich ones with Helvetica.|The train timetable cover should be all order: left text, big numbers, white space.
look/vertical-rhythm|In my blog, headings, paragraphs and lists follow each other with a different gap every time.|Reading down my long contract feels bumpy because the lines and gaps never repeat evenly.
look/tabular-figures|The timer in my running app shakes left and right as the seconds change.|Prices in our invoice do not line up because the 1 is so narrow.
look/optical-alignment|The play triangle is measured to the center of the circle but seems too far left.|The round logo looks smaller and lower than the square one, although the numbers match.
frontend/component|Our star rating is copied into nine pages and I must fix each copy.|I want to build one recipe card and use it all over my cooking site.
frontend/state|My quiz app forgets which answer is selected when I press the next button.|The music player shows the pause icon even though nothing is playing.
frontend/debounce|My notes app saves after every single letter and floods the server.|The chart redraws a hundred times while I drag the window edge, once is enough.
frontend/optimistic-update|When I tick a task in my to-do app, the check appears a second later.|My chat message shows up only after the server answers, it should be there at once.
frontend/layout-shift|I wanted to tap an article, but an ad loaded and pushed it down.|On our recipe page the text moves when the photo finally appears.
frontend/lazy-loading|My travel blog downloads all 80 photos even if people read only the top.|The videos at the bottom of our course page start downloading right away.
frontend/server-side-rendering|When I share a product from my React shop, the preview is blank.|Our news site sends an empty page, and articles show up only after the scripts run.
frontend/hydration-error|My Next.js page prints today's time and the console says the text did not match.|The greeting flashes from one name to another on load, and React complains about server content.
frontend/semantic-html|My whole newspaper page is made of divs, and screen readers cannot find the menu.|The buttons on my quiz are clickable spans, so the keyboard skips them.
frontend/code-splitting|Visitors to our home page also download the whole admin area and the chart editor.|The map library should arrive only when somebody opens the map page.
frontend/list-virtualization|My chat history has 50,000 messages and the browser almost dies when I open it.|Moving through our 20,000 songs is choppy because every one of them is on the page.
frontend/deep-link|I want to send a colleague straight to the third comment, not to the home screen.|The email about a new invoice should open that exact invoice in the app.
frontend/props|My profile card always shows Anna, I want to use it for other people too.|The same alert box should show a different text and color in each place.
frontend/side-effect|My price function also changes the page title, and nobody expects that.|Just asking for the user's name also sends an email, clean that function up.
frontend/memoization|My chess helper works out the same position again and again.|The route planner calculates the same distance between two cities thousands of times.
frontend/re-render|Moving one slider in my photo editor makes React draw the whole app again.|All 300 cards in my React board flash when I rename just one.
frontend/prop-drilling|The theme color goes through six React layers that do nothing with it.|To get the language into one small button, I had to edit five parent components.
frontend/controlled-input|I press Clear in my React form, but the old phone number stays in the box.|In React, the coupon box should turn letters into capitals while I type.
frontend/client-side-routing|The music stops every time someone goes from Albums to Artists on my site.|Every click in our React dashboard menu flashes white and downloads everything again.
frontend/single-page-application|Our mail tool goes white and starts over for each message, unlike Gmail.|Rebuild the project board so it starts once and everything else happens inside it.
frontend/static-site-generation|Our documentation changes once a week, but the server builds each page for every visitor.|My 200 recipes never change and should run on cheap file hosting without a database.
frontend/flexbox|The logo should be left and the menu right, in one row, both centered vertically.|My three buttons should share one row evenly and wrap when there is no room.
frontend/css-grid|My dashboard needs a sidebar, a header and six boxes lined up in rows and columns.|Lay out a monthly calendar page with seven columns and five rows.
frontend/media-query|The sidebar of my blog covers the article on a phone, but not on a laptop.|When people print the recipe page, the menu and ads should disappear.
frontend/container-query|The same weather box sits in the sidebar and the main area, but never adapts.|Our product tile should stack its photo when its column is small, even on wide screens.
frontend/specificity|I wrote a red color for the button, but an older rule keeps winning.|Our stylesheet is full of !important because nothing else beats the theme.
frontend/z-index|The chat bubble on my site hides behind the video.|The calendar popup opens under the table header, so I cannot see the first week.
frontend/overflow|A very long email address sticks out of the contact card.|The code sample on my blog makes the whole page slide sideways.
frontend/event-bubbling|Pressing the heart on a photo card also opens the photo.|Clicking inside my popup closes it, because the background behind it hears the click too.
frontend/asynchronous-code|My script shows undefined because it prints the weather before the answer arrives.|The whole page freezes while my script waits for the exchange rates.
frontend/local-storage|My puzzle site has no accounts, but the best score should still be there tomorrow.|The dark theme on my blog is gone after I close the browser.
frontend/service-worker|People in the subway should still be able to open articles they read on our site.|My web timetable shows the dinosaur page when the train enters a tunnel.
frontend/progressive-web-app|I want my recipe site as an icon on the phone, without Apple or Google.|Our shift planner runs in the browser, but the staff want to install it.
frontend/bundle|Our build makes one 6 MB JavaScript file and I do not know what is inside.|Since I added the chart package, the main script we ship is twice as big.
frontend/tree-shaking|I use one date function, but the whole library ends up in my build.|We import three icons and the build ships all two thousand.
frontend/largest-contentful-paint|The big photo at the top of our hotel page appears after five seconds.|On my news site the headline picture comes last, and Google's speed report complains.
frontend/aria-label|The screen reader says only button when I reach the trash icon.|My close button is just an X, and blind users do not know what it does.
frontend/alt-text|A blind friend visited my painting shop and heard only file names like IMG_2041.|When the pictures in our newsletter are blocked, readers have no idea what was there.
frontend/error-boundary|When the weather box in my React dashboard crashes, everything turns white.|One broken comment takes down our whole React article page, show a small message there instead.
frontend/internationalization|We will sell in Japan, but all texts and dates are fixed in the code.|My quiz app has English sentences everywhere in the code, and French comes next year.
frontend/web-component|Our date picker must run in the React shop, the Vue admin and a plain page.|I want my own tag for a donation button that partners can put in any HTML.
frontend/typescript-type|My editor does not warn me when I write user.adress instead of user.address.|The function takes a recipe, but nobody knows which fields it must have.
frontend/dom|My script should find all prices on the page and add the word euro.|My script runs before the page is ready and cannot find the button.
frontend/css-selector|I want to style only the links inside the footer, not all links.|Every second row in my league table should be gray, but nothing else.
frontend/box-model|I set the photo to 300 pixels, but with the frame it takes up 340.|Two boxes of 50 percent do not fit side by side once I add inner space.
frontend/event-handler|The dice picture on my page should roll when somebody presses the space bar.|I made a Save button in HTML, but pressing it does nothing.
frontend/viewport|My landing picture should fill exactly what people see in the browser, whatever the window size.|On phones my site looks like a tiny desktop page that I must zoom.
frontend/browser-developer-tools|I want to see in Chrome which rule makes this heading blue.|The contact form sends something, show me where to see the request and the reply.
frontend/favicon|With 20 tabs open, I cannot find my site because it shows a gray globe.|Our school site still has the WordPress sign next to its name in the bookmarks.
frontend/hot-reload|Each time I change a color in my app, I must restart and log in again.|I want to edit the game menu and see it change while the game runs.
frontend/conditional-rendering|Guests see an empty orders box, only signed-in people should get it.|When the search finds nothing, my React page stays blank instead of saying so.
frontend/derived-state|I save both the task list and the number of finished tasks, and they disagree.|My form stores first name, last name and full name, and the last one gets outdated.
frontend/key-prop|When I delete the first task in React, the text I typed moves to another task.|React warns me about every child in my playlist, and sorting shows wrong covers.
frontend/responsive-images|A small phone downloads the same 4000 pixel hotel picture as a big monitor.|Our food photos look blurry on large screens but are far too heavy on mobile.
frontend/prefetching|After question three everyone goes to question four, but they still wait for it.|When the mouse rests on a product link, get that page ready already.
frontend/focus-trap|With the cookie window open, the keyboard wanders to links behind it.|Blind users leave our payment dialog by accident and land in the page underneath.
frontend/pseudo-class|The first paragraph of each article should be bigger, without adding anything to the HTML.|The email box should get a blue border in CSS while someone is typing in it.
frontend/global-store|The user name shows in the header, chat and settings, each with its own old copy.|The song playing now must be known to the player, the playlist and the sidebar.
frontend/stale-closure|My React timer always prints the first score, even after I earn more points.|The chat callback in my hook sends messages to the room I left earlier.
frontend/render-blocking-resource|Nothing appears on my blog until a big font stylesheet from another server arrives.|A chat script in the head holds up our whole home page.
frontend/islands-architecture|Our museum page is plain text, only the ticket picker needs to react to clicks.|My recipe site loads all of React just for one small comment box.
frontend/jank|When I move down our photo feed on an old phone, it stutters.|The side menu slides out in little hops instead of smoothly.
frontend/scroll-restoration|I open a product, press Back, and must find my place among 200 shoes again.|After reading a comment thread and going back, our forum forgets how far down I was.
frontend/core-web-vitals|Search Console says our shop pages are poor on mobile, get them to green.|My boss wants the three Google speed scores of our news site in a report.
frontend/redirect|We renamed the page from /team to /about and bookmarks now show 404.|People who type our former company domain should end up on the current one.
mobile/native-app|Our website in a frame feels slow on iPhone, build it properly in Swift.|My guitar tuner needs the microphone and must feel like Apple made it.
mobile/cross-platform|We have one developer, but customers use both Android phones and iPhones.|We write each feature of our fitness app twice, once in Swift and once in Kotlin.
mobile/push-notification|Parents should hear at once that the school bus is late, even with the app closed.|My chess app should tell a player on the lock screen that it is their turn.
mobile/permission-prompt|My scanner app asks for the camera at first launch and most people tap Don't Allow.|Explain why we need the contacts before iOS shows its own little question.
mobile/safe-area|On new iPhones the title of my game sits under the camera notch.|The bottom row of my piano keys is under the iPhone home bar.
mobile/tab-bar-mobile|People do not find Recipes, Shopping and Profile behind the three lines in my app.|My podcast app has four main parts, and I want to reach them with my thumb.
mobile/swipe-gesture|In my dating app, people should throw the photo left or right with a finger.|Deleting a shopping item takes three taps, let me push it off the side.
mobile/pull-to-refresh|My app shows old football scores, and people drag the list down but nothing happens.|I do not want a reload button in the mail app, just the usual finger movement.
mobile/offline-first|Hikers have no signal in the mountains, but must write trail notes in the app.|Our nurses visit basements without internet, and the app shows only a spinner.
mobile/background-sync|I wrote field notes on a plane, but they upload only when I open the app.|My running app should send the finished run once there is Wi-Fi, even from my pocket.
mobile/conflict-resolution|My wife and I both edited the shopping list offline, and her items vanished.|The same note was changed on my tablet and my phone, decide which one survives.
mobile/app-lifecycle|When a phone call comes in, my game keeps running and the player dies.|My flashlight and camera stay on after the user switches to another program.
mobile/splash-screen|When my meditation app launches, people see an ugly white page before the menu.|Our bank app shows the logo for five seconds at launch, and people are annoyed.
mobile/cold-start|After a phone restart, the taxi app needs six seconds to open, later it is quick.|The first launch of my notes app each morning is slow, the next ones are fine.
mobile/in-app-purchase|In my puzzle game on iPhone, I want to sell packs of 50 hints.|Apple rejected my meditation program because the premium plan uses a card form.
mobile/app-store-listing|Write the title, text and screenshots people see on Google Play before they install my diary.|My plant program has a good icon, but its Google Play page says almost nothing.
mobile/app-store-optimization|When people search for habit tracker on Google Play, mine is number 90.|Dog owners never find my walking tracker on Google Play, choose better words for its title.
mobile/beta-testing|Before the launch, I want fifty real runners to use my app and complain.|My game is almost ready, help me give it to some players through TestFlight.
mobile/crash-report|My camera app closes by itself on some Samsung phones, and I cannot see why.|Users write that the game just disappeared, I need the details from their phones.
mobile/battery-drain|After an hour of my hiking app, the phone is hot and at 20 percent.|Users delete our step counter because their phone is dead by lunch.
mobile/biometric-login|Typing a long bank password every morning annoys people, their finger should be enough.|My diary app should open only for me, without a PIN.
mobile/adaptive-icon|On a Pixel my app picture is a tiny square inside a white circle.|My Android launcher picture loses its corners on Samsung but not on Xiaomi.
mobile/universal-link|A recipe address in an email opens Safari, although our app is on the phone.|Friends share our web event page, and people who have the app should land there.
mobile/staged-rollout|The last update broke the app for all our users at once, never again.|Give the new version on Google Play to 5 percent of people first.
mobile/long-press|In my photo app, people should be able to select several pictures without a new button.|In my launcher, a tap opens the program, but people also need to move its icon.
mobile/virtual-keyboard|My PIN field shows letters when people need only numbers.|When I tap the address field at the bottom, I cannot see what I am writing.
mobile/emulator|I have a Windows laptop and no Android device, but I want to see my app.|Check how my app looks on ten Android models that I do not own.
mobile/screen-orientation|My piano app should always stay wide, even if someone holds the phone upright.|When I turn the tablet, the video form in my app loses its text.
mobile/home-screen-widget|I want to see today's water count right next to my app icons.|My calendar app should show the next meeting without being opened.
mobile/geolocation|My running app must know where the runner is to draw the route.|The weather app asks people to type their town, it should know by itself.
mobile/app-store-review|Apple refused my dating game and wrote something about guideline 4.3.|Our launch is on Monday, plan when we must send the game to Apple for approval.
mobile/share-sheet|In my drawing app, people want to send a picture to WhatsApp, Mail or Notes.|My app has its own Facebook and Twitter buttons, use the normal phone panel instead.
mobile/code-signing|Xcode says something about a missing certificate and provisioning profile for my game.|Windows warns people that my installer comes from an unknown publisher.
mobile/webview|Our help articles are already online, show them within the app without opening Chrome.|The terms page should appear in my app without rewriting it in Swift.
mobile/navigation-stack|After paying in my app, Back takes people to the payment form again.|From a product I open a seller, then another product, and Back jumps straight home.
mobile/density-independent-pixel|My Android icon is fine on a cheap phone but tiny on a sharp expensive one.|I set the text margin to 20 px, and it looks different on each Android phone.
mobile/over-the-air-update|There is a typo in my React Native app, and I cannot wait days for Apple.|Our 300 smart thermostats are in people's homes and need new software.
mobile/forced-update|Version 1.2 of our bank app has a security hole, and people still use it.|The server no longer understands old copies of our taxi app, so stop those from running.
mobile/geofencing|Turn on the heating when my phone gets within two kilometers of home.|Tell me when my dog's collar leaves the garden.
mobile/app-not-responding|Android offers to close my photo editor while it saves a big picture.|Google Play says my game hangs for some users with a wait or close message.
mobile/process-death|I was writing a review, opened the camera app, and Android threw my text away.|My quiz goes back to question one if the phone needed memory for another app.
mobile/deferred-deep-link|A friend invites me to a room, I install the game, and it forgets the room.|People tap our red shoes ad, get the app, and land on the home page.
mobile/certificate-pinning|Someone on cafe Wi-Fi put a fake HTTPS proxy between our bank app and the bank.|A tester read our health app's encrypted traffic by installing his own root on the phone.
backend/endpoint|My weather app needs one address on the server that returns tomorrow's forecast.|The phone app has no way to ask our server for a user's favorite songs.
backend/idempotency|I tapped Book twice because the page was slow, and now I have two hotel rooms.|The payment company sent us the same message three times and we added credit three times.
backend/background-job|People wait 40 seconds on a white page while we create their PDF.|After a video is uploaded, the user should not have to wait until it is converted.
backend/exponential-backoff|The weather service is down, and my script asks every second and makes it worse.|After an outage our 500 sensors reconnect nonstop, give the server more and more rest.
backend/rate-limiting|One user calls our translation service 10,000 times a minute and others must wait.|A bot tries thousands of passwords on our sign-in page every hour.
backend/cache|We ask the exchange rate service for the same number on every page view.|Our home page asks the database for the same top ten books for each visitor.
backend/webhook|My script asks GitHub every minute if there is a new commit, GitHub should tell me.|When a parcel is delivered, the carrier's system should let our shop system know by itself.
backend/pagination|Our API sends all 90,000 products in one answer and the phone app dies.|The comments call returns everything since 2015, but the app shows only twenty.
backend/race-condition|Two people clicked at the same moment and both got seat 14A.|My counter shows 98 after 100 parallel visits, but only sometimes.
backend/dependency-injection|My order class creates its own email sender, so every test sends real emails.|I want to swap the payment provider without touching the class that uses it.
backend/api-contract|The app team expects userName, the server team sends user_name, and we find out too late.|Two teams start on Monday, so agree now what the booking calls send and return.
backend/circuit-breaker|The map service is dead, but our app still calls it and waits 30 seconds.|When the recommendation service fails, all our other services slowly fall over with it.
backend/monolith|We are three people with a small booking tool, keep it all in one program.|Our five tiny services are a pain to deploy, put them back together.
backend/rest-api|Other programs should read and change recipes in my cookbook through normal web addresses.|Our library server has addresses like /getBookNow and /doDeleteBook2, tidy them up.
backend/graphql|The phone app needs only a name and photo, but the server sends 80 fields.|One profile screen makes six calls, the app should ask for exactly its data in one.
backend/websocket|In my online chess game, each move should reach the other player at once, both ways.|Several people draw on one whiteboard and must see each other's lines instantly.
backend/server-sent-events|The AI answer should appear on our page word by word while it is written.|Football scores should flow to the page by themselves, visitors never send anything back.
backend/polling|The printer cannot call us, but we still need to find out when it is done.|My page should check every ten seconds whether the food order is ready.
backend/status-code|Our server says 200 even when the recipe does not exist.|The app cannot tell from our reply if the password was wrong or the server broke.
backend/middleware|I copy the same login check into all forty routes of my Express server.|Measure how long each call to our server takes, without editing every function.
backend/cors|My page on localhost cannot read data from my own server, but Postman can.|The browser blocks our shop page when it calls the server on another domain.
backend/session|After sign-in, the next page of my forum has already forgotten who I am.|When a worker leaves a shared computer, our server should forget them after 20 minutes.
backend/jwt|Our phone app should prove who the user is on each call, without a database lookup.|Three of our servers must trust the same sign-in and read the user's role from it.
backend/microservice|Only the video converter needs strong machines, but we must deploy the whole shop with it.|The payments team waits for everyone else before each release, let them ship alone.
backend/message-broker|Orders go straight from shop to warehouse and get lost when the warehouse system is off.|Five programs need to hear about each new customer, put something like RabbitMQ between them.
backend/event-driven-architecture|When an order is paid, the shop code calls stock, email and points one by one.|Each time we add a reaction to a new signup, we must change the signup code.
backend/dead-letter-queue|One broken order message is tried forever and blocks all the others behind it.|Invoices that fail five times just vanish, I want to look at them later.
backend/cron-job|Send the sales summary to my boss each Monday at seven without me.|Old temporary files on my server should be removed on the first of each month.
backend/timeout|Our page waits forever when the postal service does not answer.|My script stood still all night because one website never replied.
backend/concurrency|My script checks 500 websites one by one and needs an hour.|The kitchen server handles one order, and all other tables wait until it is done.
backend/deadlock|Two transfers between the same accounts wait for each other and never finish.|My program with two threads and two locks sometimes just stops, using no CPU.
backend/graceful-shutdown|When I restart the server, half-finished video conversions are lost.|Kubernetes stops our container in the middle of a payment, let it finish first.
backend/health-check|The load balancer keeps sending visitors to a server that no longer works.|Docker says the container is running, but the app inside is long dead.
backend/stateless-service|Users lose their basket when the second server answers instead of the first.|We cannot restart any server because each one remembers its own users in memory.
backend/orm|I write the same SQL by hand for each class in my Python library app.|I want to work with Book and Author objects in C#, not with rows.
backend/dto|Our API returns the whole user object from the database, even the password hash.|The app needs only a title and price, but we send the full product class.
backend/service-layer|Our discount rules are written inside the web controllers, and the import tool needs them too.|The rule for canceling a trip is in the button code, the API and a script.
backend/separation-of-concerns|One file reads the CSV, calculates taxes, draws the page and sends emails.|My game's enemy class also plays music and saves the score, sort that out.
backend/coupling|I cannot change the invoice code without also changing shipping, stock and email.|The game's sound code knows everything about the player class, so I cannot reuse it.
backend/api-versioning|We want to change the booking reply, but 40 partners still read the old one.|Our weather service needs a new answer format next to the current one until everybody moves.
backend/backward-compatibility|People with last year's app cannot open files saved in the new one.|Partners' programs stopped working yesterday because we removed one field from the reply.
backend/file-upload|Job applicants need a way to give us their CV as a PDF in the form.|When I send a 2 GB video to our site, it breaks at 90 percent.
backend/json|My script must read your list of cities, so do not give me normal sentences.|Save the game settings as names and values that JavaScript can read directly.
backend/http-method|Our link for removing a photo is a normal link, and Google's robot deleted ten.|My server uses GET for everything, even for creating a new recipe.
backend/request-body|The signup form puts the password in the web address, it should go somewhere else.|My server gets the call for a new recipe, but the recipe data is empty.
backend/query-parameter|I want to share a link to the shoe list that already shows size 42.|Our book API should accept a search word and sort order in the address.
backend/crud|My plant app only shows plants, I also want to add, change and remove them.|Build a simple admin page for our employees with all the basic actions.
backend/http-header|I must send my secret key with each call, but not in the address or data.|The browser saves our price list for days, the server should tell it not to.
backend/error-handling|When the file is missing, my Python script just dies with red text.|If the payment fails, our shop shows a blank page and nobody knows what to do.
backend/sdk|I write every call to the map company by hand, find something ready for Python.|Partners find our booking API hard to use, give them something to install.
backend/api-gateway|Each of our nine services checks the login itself, and each does it differently.|Our partners must remember twelve server addresses, they should see just one.
backend/async-await|My JavaScript has callbacks inside callbacks inside callbacks, make it readable.|My C# window freezes while it downloads a file, but the code should stay simple.
backend/time-to-live|We changed the menu, but the site still shows the saved copy from last week.|Password reset codes in Redis should disappear by themselves after ten minutes.
backend/presigned-url|Buyers should download their e-book from our private S3 bucket, but only for an hour.|Let a patient open one X-ray from closed storage without making the folder public.
backend/grpc|Our Go and Java servers send huge JSON texts to each other all day long.|I want to call the pricing server like a local function, with a .proto file.
backend/correlation-id|A customer's order failed, and I cannot tell which log lines in four services are his.|A hundred visitors' log lines are mixed together, I need to see just one visit.
backend/repository-pattern|SQL is spread over all my order classes, and I want to test them without it.|We may move from MySQL to MongoDB, but the booking code talks to MySQL everywhere.
backend/mutex|Two threads write to the same file and the lines are mixed up.|In my bank simulation, parallel workers change one balance at once and money disappears.
backend/saga-pattern|The flight was booked, the hotel failed, and the customer still paid for the flight.|An order goes through payment, stock and shipping services, and a late failure leaves a mess.
backend/transactional-outbox|The order is in our database, but the server crashed before telling the warehouse.|Sometimes we announce a new user to other services, but saving the user failed.
backend/cache-stampede|When the saved front page expires, 5,000 readers make the database build it at once.|Each midnight the stored top list runs out and all servers calculate it together.
data/database-index|Finding a book by ISBN takes nine seconds in our table of two million books.|Sign-in is slow because MySQL looks through all users for one email.
data/n-1-query|My blog shows 50 posts and asks the database 51 times to get the authors.|The log shows one SELECT for the teams, then another SELECT for each team's coach.
data/migration|I changed the recipe table by hand on my laptop, now the live server is different.|Each developer has other columns in their database, we need the changes in Git.
data/transaction|The seat was reserved but the ticket was not created, because the power went out between.|If one line of the invoice cannot be saved, nothing from it should stay.
data/normalization|The teacher's phone number is written in 300 course rows, and half are old.|My order table repeats the customer's name and address on every line.
data/foreign-key|My database accepts orders for customers that do not exist.|Some comments belong to posts that were never there, the database should refuse that.
data/primary-key|Two Jan Novaks are in my members table and I cannot tell which row is which.|My table of library books has no column that points to exactly one book.
data/schema|Plan which tables and columns my dog hotel needs before we write any code.|Nobody knows what is inside the old gym database, show me how it is built.
data/deduplication|We send some people the catalog twice because they are Bob Smith and Robert Smith.|My photo library has the same picture three times after moving phones.
data/etl-pipeline|Each night, take sales from three shops, fix the currencies and put them in one place.|Our hospital reports need numbers from old Excel files and two systems, cleaned first.
data/soft-delete|A teacher removed a student by mistake and we could not get the grades back.|When someone removes a note, hide it but keep it in the table.
data/eventual-consistency|I changed my profile photo, but friends in Asia see the old one for a minute.|The like count differs between our two servers for some seconds, and that is fine.
data/sql-query|Which ten books were borrowed most last year? The data is in Postgres.|I have a MySQL table of runners and need everyone faster than 50 minutes.
data/join|Player names are in one table and goals in another, show them side by side.|My list shows only city number 17, but the city name is in the other table.
data/aggregation|I have 40,000 coffee receipts and just want the average for each shop.|My step data has a row for every minute, I need one number per day.
data/window-function|Show each runner's time and also their place within their age group, in SQL.|Next to every month's sales, show the difference from the month before in the same query.
data/view|Five colleagues paste the same long SELECT for active members, give it one name.|The intern should see employees without salaries, as if it were a normal table.
data/materialized-view|The yearly statistics take four minutes to calculate, but they change only once a day.|Our league ranking is worked out from millions of games every time someone looks.
data/query-plan|I added an index on the city, but I doubt that Postgres really uses it.|This SELECT was quick yesterday and takes a minute today, show me what the database does.
data/unique-constraint|Two users managed to register the same nickname in my game.|The database let us save two cars with one license plate.
data/null|Some runners did not finish, and my table shows their time as 0.|We do not know this patient's birth date, so someone typed 1 January 1900.
data/data-type|My table sorts house numbers as 1, 10, 2 because they are stored as text.|The birthday column accepts the word tomorrow, it should take only real dates.
data/enum|In our tickets, people wrote open, Open, opened and new for the same thing.|Shirts in my shop are only S, M or L, but the code accepts anything.
data/many-to-many-relationship|Actors play in several movies, and movies have several actors, help me save that.|My recipe can have five tags, and each tag is used on lots of recipes.
data/relational-database|My club has members, payments and events that all belong together, Excel is not enough.|Tell me if orders, customers and products belong in something like Postgres or in loose files.
data/document-database|Every product in our shop has different fields, and fixed columns drive me crazy.|I want to save each game character as one JSON object, whatever is inside.
data/key-value-store|I only need to look up a sign-in token and get the user, very fast.|Save each player's settings under their player number, no tables or searching needed.
data/full-text-search|Readers want to find articles about baking bread, even if the title says something else.|I have 3,000 court decisions in Postgres and LIKE is slow and misses word forms.
data/replication|If our only database server burns, a second one should already have the same rows.|Reports slow the live shop, let them read from a second server with the same rows.
data/sharding|Our chat has two billion messages and no single machine can hold them anymore.|Put European players on one database server and American players on another.
data/partitioning|Our sensor table has ten years in it, but we only ever read one month.|Removing last year's log rows takes hours, I want to drop them in one piece.
data/connection-pool|My API opens the database anew for each call, and that takes longer than the query.|With 200 visitors, our site logs in to Postgres 200 times and then falls over.
data/optimistic-locking|Two nurses open the same patient card, and the second save silently removes the first change.|If someone edited the wiki page while I was writing, warn me before I save.
data/isolation-level|My report reads the balance twice in one transaction and gets two different numbers.|A long Postgres report sees half of another user's changes, it should see one fixed moment.
data/backup-and-restore|My laptop with the whole club database could be stolen tomorrow.|We copy the clinic files every night, but nobody has tried to use the copy.
data/seed-data|Each new developer starts with an empty shop and must type in products by hand.|After I empty my local tables, I want ten users and some recipes there.
data/data-warehouse|Our bosses ask about five years of sales, and their questions slow down the live shop.|Sales, web visits and support calls are in three systems, we want to analyze them together.
data/star-schema|Our Power BI model has 40 tables linked in all directions, and nobody can use it.|I want to analyze hotel bookings by date, city and guest, plan the tables for that.
data/change-data-capture|When a row is edited in our old Oracle system, the new one should know immediately.|We copy the whole product table nightly, just send what is different from the Postgres log.
data/audit-log|Someone lowered a salary in our HR system and nobody admits it.|The hospital must be able to show who opened and edited a patient's card.
data/data-retention|We still have CVs of people who applied in 2012, and our lawyer is nervous.|Camera recordings from our shop fill the disk, decide how many days we store them.
data/where-clause|My SQL raised the price of all products, I wanted only the shoes.|My SELECT returns every member, but I need those from Brno over 60.
data/one-to-many-relationship|An author wrote twelve books, and I made columns book1 to book12.|A dog owner can have several dogs, show me how to put that in my tables.
data/entity-relationship-diagram|The new colleague does not understand our 30 tables, give him a picture.|Before I build the library database, sketch books, readers and loans with lines between them.
data/uuid|Phones create notes offline, and two of them both made note number 57.|Customers can guess other orders because the address ends with 1001, 1002, 1003.
data/auto-increment|I must look up the last invoice number before I add a new one in MySQL.|My SQLite table of guests should give each new guest the next number by itself.
data/timestamp|My chat table does not know which message came first.|I want to know to the second when each sensor value was measured.
data/default-value|New users have no language in the table, it should be English unless they choose.|Each new task needs a status typed in, although it is almost always open.
data/data-integrity|Some invoices have a total that does not match their lines, and some have no customer.|After the import, check that no grades are missing, doubled or impossible.
data/upsert|My weather script fails on the second run because today's row is already there.|Save the player's best score, whether or not they have played before, in one SQL command.
data/full-table-scan|Postgres goes through all 80 million log rows just to find today's errors.|Postgres reads all orders since 2009 when I ask for a single one.
data/composite-key|In my cinema table, neither row nor seat number alone tells me which seat it is.|One student can have one grade per subject, the table should know each by both.
data/cascade-delete|I removed a blog post, and its 60 comments are still in the database.|The database will not let me remove an album because it still has songs.
data/common-table-expression|My SQL has a SELECT inside a SELECT inside a SELECT, and I am lost.|I use the same subquery for top customers three times in one statement.
data/stored-procedure|The month-end closing is ten SQL commands that three different programs each send to SQL Server.|I want the database itself to do the salary calculation when I call it by name.
data/backfill|We added a country column last week, and all orders before that have nothing there.|The step counter was broken for three days, calculate those days again from the raw data.
data/data-lake|We have sensor files, photos and emails, and do not know yet what we will analyze.|Our analysts want the raw clicks and audio in cheap storage before anyone cleans them.
data/write-ahead-log|Explain why Postgres still knows my last order after the server crashed a second later.|Postgres keeps a growing pile of change files, 200 GB now, and I fear deleting them.
data/point-in-time-recovery|Someone ran a bad UPDATE at 14:32, I want the database as it was at 14:31.|The nightly copy is not enough, we would lose a whole day of hospital records.
data/covering-index|My query reads only email and name, but Postgres still visits the table for the name.|The price list query finds rows quickly, then loses time fetching two more columns.
quality/reproduction-steps|My camera app sometimes saves a black photo, help me write this to the developers.|A tester wrote only that the cart is broken, tell me what to ask him for.
quality/root-cause|We restart the mail server every Friday and it dies again the next Friday.|I added a check for the empty price, but it should never be empty at all.
quality/regression-test|The leap year mistake in our calendar came back for the third time.|Tomorrow we release a new checkout, and login, search and invoices must work as before.
quality/unit-test|I want to check my function that turns Celsius into Fahrenheit, nothing else.|The tax calculation has ten small rules, check each one in milliseconds without a database.
quality/end-to-end-test|Let a robot open the shop, choose shoes, pay and check the email.|Each part of our booking site works alone, but nobody checks the whole trip.
quality/refactoring|My game loop is one function of 900 lines, sort it out without changing the game.|The invoice code works, but nobody can read it, and customers must not notice anything.
quality/profiling|My map game runs at 20 frames per second and I am only guessing why.|My Python script needs four minutes, show me which function eats the time.
quality/p95-latency|The average answer time looks great, but some customers still wait eight seconds.|Set a speed goal for our search that covers nearly all users, not just the average.
quality/ci-pipeline|People forget to run the tests before they push to GitHub.|The project builds on my laptop but not on Eva's, find out at each push.
quality/rollback|The new version of our ticket site is broken, get the old one back.|If tonight's release goes wrong, I want to be on yesterday's version in a minute.
quality/feature-flag|The new checkout is in the code, but I want to turn it on next Monday.|Only our own staff should see the unfinished chat in the live app.
quality/observability|Our delivery system is slow today and we have no idea what is going on inside.|Users report problems before we see them, and then we guess for hours.
quality/technical-debt|We hurried the booking app for the fair, and now each small change takes a week.|Explain to my boss why we need two weeks to clean up last year's shortcuts.
quality/integration-test|My recipe code and the real database each work, but I doubt they work together.|The payment module passes alone, but fails when it talks to the invoice module.
quality/smoke-test|After each deploy, I want to know quickly that the site opens and login works.|Before people spend a day checking the new game build, see if it even starts.
quality/mock|I want to be sure my code calls the SMS service once, without sending an SMS.|My test charges a real card, use something pretend and check the amount it got.
quality/test-coverage|We have 200 automatic checks, but I do not know which code they never touch.|My boss asks what percentage of our payment code is checked automatically.
quality/flaky-test|Our calendar check fails every tenth time, although nobody changed the code.|The build is red in the morning and green after a restart, and nobody trusts it.
quality/test-driven-development|For the new shipping calculator, first write what must pass, then make it pass.|I always write checks at the end and they fit my mistakes, turn it around.
quality/snapshot-test|Warn me if the HTML of my React card is different from the one we stored.|My tool prints a long report, compare it with last week's approved file each time.
quality/visual-regression-test|After a CSS change, the buy button was covered on one page and nobody saw it.|We are updating the fonts, compare pictures of all forty pages with the old ones.
quality/load-test|Ticket sales open at noon and 20,000 people will come, I fear for our server.|Our school site falls over on results day, find out how many visitors it can handle.
quality/benchmark|I think my new sorting function is quicker than the old one, but I want proof.|Compare three JSON libraries on the same file and give me numbers I can repeat.
quality/bottleneck|I bought a faster processor, but my video export takes just as long.|We added two more servers and the shop is still slow, find what holds it back.
quality/memory-leak|My game uses 1 GB at the start and 9 GB after two hours.|Our chat server must be restarted every three days because the RAM fills up.
quality/stack-trace|Python printed twenty red lines with file names, tell me which one matters.|The user sent only the words something went wrong, I need the lines that show where.
quality/breakpoint-debugger|I put 30 print lines in my loop to see the score, show me something better.|I want to stop my program just before the discount is counted and look inside.
quality/log-level|Our server writes every tiny detail at night, and the real errors get lost.|A failed payment is saved as plain info, so nobody gets woken up.
quality/structured-logging|I cannot find all errors for customer 512 because our server writes free sentences.|I cannot chart order amounts, since the server hides them inside long lines of text.
quality/linter|My JavaScript has unused variables and missing semicolons, and I want the editor to underline them.|In reviews we only argue about naming and spacing, let a tool do that.
quality/static-analysis|Find possible null errors in our Java project without starting it.|The machine control program is too dangerous to try out, look for mistakes in its text.
quality/code-smell|This class has 60 methods and it works, but something about it feels wrong.|My function takes eleven parameters, tell me if that is a warning sign.
quality/dead-code|There are old functions in our game that I think nobody calls anymore.|We dropped fax orders in 2015, but the fax part is still in the project.
quality/duplication|The VAT calculation is copied into six files, and I changed only five.|Three of my enemy scripts are almost the same text with other numbers.
quality/bisecting|The map broke somewhere in the last 300 commits, find which one did it.|Version 40 worked, version 90 does not, and I do not want to try each one.
quality/blue-green-deployment|Run the new shop next to the old one, then move all visitors in one moment.|Our bank site is down at each release, although we have a second identical set.
quality/canary-release|Send the new search to 2 percent of our visitors and watch if errors go up.|Put the new server version on one machine of fifty before the others.
quality/semantic-versioning|We renamed our library from 2.3 to 2.4 and it broke everyone's code.|I only added a function, choose between 1.4.1, 1.5.0 and 2.0.0 for my package.
quality/changelog|Users of my plugin ask what is different in 3.2 compared with 3.1.|Turn these 80 commits into a file that says what we added, fixed and removed.
quality/postmortem|Our shop was down for three hours on Sunday, help us write up what we learned.|The backup failed and we lost a day, the team should talk about it without blame.
quality/service-level-objective|Decide how many minutes a month our booking site may be down before we worry.|The team argues whether the search is reliable enough, give us a number to aim for.
quality/test-case|Write down for Eva what to type in the login form and what should happen.|Our colleague checks the refund differently each time, give her clear numbered instructions.
quality/assertion|My test calls the tax function and is always green, even when the tax is wrong.|This test only opens the page, it never says what should be there.
quality/debugging|My snake game counts two points for one apple, and I do not know why.|The alarm script rings an hour late since Sunday, help me look for the reason.
quality/happy-path|For tomorrow's demo, the ticket purchase only has to work when everything goes well.|You checked the signup only with a perfect email and password, now try the rest too.
quality/hotfix|Nobody can log in to the live game since noon, we cannot wait for Thursday's release.|The live shop shows all prices as zero, repair only that and ship it now.
quality/workaround|The printer driver will be fixed in March, but I need to print labels today.|Excel crashes when I open this big file, but I need the numbers before noon.
quality/acceptance-test|The bakery owner must confirm that the order system does what we agreed before she pays.|Plan how the school will decide that our finished timetable program is what they ordered.
quality/throughput|Our scanner line does 200 parcels an hour and we need 1,000.|Each email goes out quickly, but we can send only 5,000 a day.
quality/performance-budget|Each month someone adds a script to our news site, and it gets heavier and heavier.|Block any change that makes our game's start page bigger than 300 KB.
quality/boundary-value-analysis|Tickets are free under 6 and half price to 15, choose which ages to test.|The password must have 8 to 20 characters, choose the few lengths worth testing.
quality/big-o-notation|My duplicate finder is fine with 100 names and never ends with 100,000.|Tell me which sorting function suffers more when the list gets a thousand times longer.
quality/bug-triage|We have 140 open errors before the launch and only two developers.|Every report in our game forum is marked urgent, decide what we fix first.
quality/distributed-tracing|One click on Pay goes through seven services and takes four seconds, show me where.|A trip search calls hotels, flights and cars, show me each hop on one timeline.
quality/release-candidate|The game is done, give players a build that ships Friday unless something terrible turns up.|Version 2.0 only needs a last check by customers, give that build a proper name.
quality/exploratory-testing|Our written checks all pass, but I feel the photo editor still hides strange problems.|Give a curious player one hour with the new map and no script.
quality/property-based-testing|Whatever list I give my sort function, the result must be ordered, try hundreds.|Packing and unpacking any text must give the same text, not only for my three examples.
quality/mutation-testing|If I change a plus to a minus in the tax code, probably no check notices.|We reach 95 percent coverage, but I suspect broken code would still get a green light.
quality/chaos-engineering|Switch off a random server during the day and see if customers notice.|We say the shop survives a dead database, but nobody has dared to try it.
quality/off-by-one-error|My loop prints nine of the ten player names.|The hotel form counts three nights from Monday to Wednesday, it should be two.
security/authentication|Anyone with the address can open our family photos, I want to know who it is.|A caller says he is our customer, and our app must make sure it is him.
security/authorization|Every employee who signs in can see all salaries, only HR should.|In our wiki, guests can delete pages, they should only read.
security/secret-management|My database password is written in the script that I share on GitHub.|Five developers send each other the payment gateway logins in Slack, fix that.
security/sql-injection|Someone typed odd quotes into our library login and got the whole member table.|Check if the order number field in my PHP shop can delete my tables.
security/cross-site-scripting|A forum user put code in his profile and everybody who opened it got a popup.|Reviews in my recipe app can contain HTML, and one now steals visitors' cookies.
security/input-validation|Our hotel form accepts a stay of minus three nights and a guest aged 900.|The API of my fitness app crashes when someone sends text instead of a weight.
security/least-privilege|Our summer intern can delete the whole customer database, and that feels wrong.|The backup robot runs as full admin although it only reads one folder.
security/prompt-injection|My AI mail assistant read a strange email and forwarded my invoices to a stranger.|A job applicant hid white text in his CV and our AI screener loved him.
security/threat-model|We are building a baby monitor app, tell me who might attack it and how.|Before we design the voting system for our club, think about what could be attacked.
security/password-hashing|If someone steals the user table of my chess site, they can read every login.|I save what users type at sign-up directly in a text column, fix that.
security/dependency-audit|My Node project uses 400 packages and I have no idea if any are dangerous.|Before we release the clinic app, look at all the outside libraries we use.
security/two-factor-authentication|Someone learned my staff member's password and got straight into our payroll system.|For the bank app, typing only a password at login feels too weak.
security/passkey|Let customers of my ticket shop log in with just their fingerprint or face.|Our users keep typing their login on fake copies of our site, end that for good.
security/single-sign-on|Our teachers log in separately to the timetable, the grades and the library every morning.|When someone leaves the company, we must close their account in twelve different tools.
security/oauth|My running app should read users' Strava activities without asking for their Strava password.|Let my photo printing site take pictures from Google Photos, but nothing else.
security/role-based-access-control|In our clinic system, receptionists can open medical notes that only doctors should read.|I set rights for each of 200 warehouse workers one by one, find a better way.
security/encryption-at-rest|If a thief takes the disk from our office server, he can read all contracts.|Our medical backups lie in the cloud as normal readable files, change that.
security/encryption-in-transit|People on the cafe Wi-Fi can read what our waiter app sends to the kitchen.|Our sensors send patient readings to the server as plain text over the network.
security/end-to-end-encryption|Even we, who run the family messenger, should be unable to read the messages.|I am making a video call app for lawyers, and our servers must not see anything.
security/csrf|A user clicked a link on another website and it changed his email in our app.|Some strange page made my logged-in bank customers send transfers without knowing it.
security/ssrf|Our link preview tool was used to read pages from our private company network.|Users give my PDF service a web address, and someone got our cloud server's credentials.
security/path-traversal|Someone typed dots and slashes in the document link and got our server settings file.|My photo gallery opens any picture by name, but a visitor read system files with it.
security/insecure-direct-object-reference|I changed the number in the invoice link and saw another company's invoice.|Parents can open other children's school reports by editing the last digits of the address.
security/content-security-policy|Our checkout page should only run code from our own domain and from Stripe.|A bad browser script got on our news site, so have browsers block unknown sources.
security/brute-force-attack|The log of my WordPress login shows 40,000 failed tries from one address last night.|Our door app uses a four-digit PIN and lets people try as often as they like.
security/phishing|Two colleagues typed their bank login on a fake page after a text message.|Make a quiz where my grandparents learn to spot fake parcel delivery messages.
security/social-engineering|A man called reception, said he was from IT, and they gave him a password.|Write a scene where a thief talks his way into an office without any hacking.
security/zero-trust|Once somebody is on our office network, every internal system just lets them in.|Our hospital accepts any computer inside the building without checks, and I think that is dangerous.
security/attack-surface|Our server has old test pages, open ports and three admin panels nobody uses.|List every place where an outsider could touch our smart lock system, then cut it down.
security/penetration-test|We want to pay an outside expert to break into our web shop before launch.|Write an offer request for a firm that will legally attack our hospital network.
security/vulnerability|The scanner says our old router model has something called CVE, explain how bad it is.|Look through my login code and tell me about any holes a hacker could use.
security/security-header|A scanner gave my Nginx site grade F because the server responses lack some settings.|Other sites can show my bank page inside a frame, set my server to forbid it.
security/key-rotation|We have signed our login tokens with the same secret since 2019.|An employee who knew our payment service credentials left, and nothing was changed.
security/principle-of-defense-in-depth|Our whole school network relies on one single firewall, and that makes me nervous.|If someone gets past the login of my tax app, nothing else stops them.
security/personal-data|Our gym form asks for birth dates, addresses and health problems, check if that is legal.|A customer wrote that we must delete everything we store about him.
security/data-anonymization|I want to give our hospital records to students, but no patient may be recognised.|Developers test with a copy of real customers, change it so nobody can be identified.
security/honeypot|Add a hidden field to my contact form that only bots will fill in.|I want a fake server in our network that shows me when someone is snooping.
security/incident-response|Customer emails leaked from our shop this morning, tell me what to do hour by hour.|Nobody in our clinic knows who to call if the systems are broken into.
security/api-key|The weather service refuses my Python program and says it does not know who I am.|I want to use ChatGPT from my own app, tell me what OpenAI must give me.
security/firewall|My home server gets connections from all over the world, only let in my office.|The new accounting program cannot reach the internet, Windows seems to be stopping it.
security/malware|My dad's laptop shows ads everywhere and got very slow after a free game download.|Explain to pupils the difference between viruses, worms, trojans and spyware in one lesson.
security/ransomware|All documents on our office PC have strange endings and a note asks for Bitcoin.|Write a story about a hospital that must pay criminals to open its records.
security/password-manager|I use the same login for forty websites and keep it on a sticky note.|Our small office keeps all shared logins in one Excel file, suggest something better.
security/allowlist|Our kids' tablet should open only these ten websites and nothing else.|Only our three office addresses should be able to reach the admin page.
security/security-patch|News says hackers use a known hole in our WordPress version, and we did nothing yet.|Our hospital computers still run Windows without the fixes from the last two years.
security/captcha|Bots buy all the concert tickets in seconds, add a little test before the checkout.|My forum gets a hundred fake sign-ups a day, make visitors prove they are people.
security/denial-of-service-attack|Someone floods our game server with junk traffic every Friday and nobody can play.|A rival sent millions of fake requests to our ticket site and it went down.
security/man-in-the-middle-attack|I worry that someone at the airport Wi-Fi changes what my bank sends to my phone.|Explain with a postman who opens and rewrites letters how someone can spy on web traffic.
security/privilege-escalation|A normal student account in our school system could change its own type to teacher.|A guest user on my Linux server managed to run commands as root.
security/supply-chain-attack|A popular npm package was taken over by hackers and got into our build.|Hackers got into our bank through the update of a trusted accounting program.
security/zero-day|Hackers are using a browser hole today and the maker has no update yet.|Write a thriller plot about a spy selling a phone flaw that nobody knows about.
security/output-encoding|When a product is called <b>Lamp</b>, my shop page turns bold instead of showing it.|Forum posts with angle brackets break my page, just show them as they were typed.
security/command-injection|My ping tool passes the typed address to the shell, and someone deleted files with it.|Users name their video and my script puts that name into a terminal call.
security/digital-signature|The buyer must be able to check that nobody changed the PDF contract I approved.|Windows warns people that my program comes from an unknown publisher.
security/fail-closed|When the login service is down, our admin page just lets everybody in.|If the badge reader software crashes, the lab door should stay locked.
security/separation-of-duties|One accountant adds new suppliers and also pays them, and money has disappeared.|The same developer writes, approves and releases changes to our banking app alone.
security/public-key-cryptography|I want strangers to send me locked messages without us sharing a password first.|Teach my class why I can give away one half of my pair and stay safe.
cloud/container|My Python app needs exact versions of ten libraries, and each server has different ones.|Pack our invoice service with everything it needs so any colleague can start it.
cloud/docker-image|Write the file that builds my Flask app into something I can start on any server.|Every build of our Node service takes 2 GB on disk, make it smaller.
cloud/docker-compose|I start the database, the cache and the web app with three long commands every morning.|New developers need one file that brings up our whole shop with its database.
cloud/kubernetes|We have 60 containers on 12 servers and restart the broken ones by hand.|Our streaming platform needs something that places containers on machines and heals them itself.
cloud/serverless-function|I need a small piece of code that resizes a photo whenever one is uploaded.|My script runs ten seconds a day, and I pay for a whole machine all month.
cloud/virtual-machine|I have a Mac but need to run one old Windows program for my taxes.|I want to try Linux on my laptop without deleting or changing Windows.
cloud/platform-as-a-service|I have a Django app on GitHub and never want to touch Linux or updates.|Our two-person startup wants to push code and have somebody else care for the servers.
cloud/object-storage|Users upload thousands of videos to my app and the server disk is full.|Our school needs a cheap online place for millions of scanned documents used by our app.
cloud/cdn|Visitors from Australia wait eight seconds for the photos on my Prague travel blog.|Our game download of 5 GB is slow for players far from our server.
cloud/load-balancer|We have three web servers, but all the visitors end up on the first one.|One of our two ticket servers died and half of the buyers still got sent there.
cloud/autoscaling|Our pizza site is slow every Friday evening and almost empty on Monday.|I add servers by hand before each concert sale and forget to remove them later.
cloud/horizontal-scaling|Our chat server is already the biggest one we can buy, and it is still full.|Change my game backend so that five small computers can share the players.
cloud/vertical-scaling|Our database cannot be split, but it runs out of memory every afternoon.|My Minecraft server lags with 20 players, and I want to keep just one machine.
cloud/infrastructure-as-code|I clicked our whole AWS setup together by hand and could never build it again.|We need the same network and servers for a second country, without clicking everything again.
cloud/dns-record|I bought a web address, but it still shows the seller's page instead of my site.|Emails to my new company address never arrive at Google Workspace, tell me what to set.
cloud/reverse-proxy|My Node app runs on port 3000, but visitors should see it on the normal address.|Put something in front of my four home apps that handles HTTPS and passes requests on.
cloud/ssl-certificate|Chrome shows a "Not secure" warning next to the address of my bakery site.|Since midnight every visitor of our school portal sees a page saying the connection expired.
cloud/staging-environment|We try new checkout code directly on the live shop, and last week orders broke.|Our client wants to click through the new hotel site before the public sees it.
cloud/environment|My test emails went to real customers because everything runs with the same settings.|Keep the version I play with apart from the one our patients use every day.
cloud/zero-downtime-deployment|Every time we release our taxi app, drivers get errors for five minutes.|Our hospital booking system may not go dark, even while we install a new version.
cloud/region|German law says our patient records must stay in Germany, set up AWS that way.|Our players are all in Brazil, but the game server is in Ireland and feels slow.
cloud/cost-alert|I forgot a test server on AWS and found a 900 dollar bill at month's end.|Send me an email when our Google Cloud project has used up half its budget.
cloud/vendor-lock-in|Our whole app uses Amazon's own services, and moving elsewhere would take two years.|The booking tool raised its price by half and we cannot get our data out.
cloud/edge-computing|Users in Tokyo wait for our login check, which happens on a server in Paris.|Factory cameras send all video to a far data centre, and the robot reacts too late.
cloud/disaster-recovery|A flood destroyed our server room, get the clinic working again by Monday.|Our whole AWS account could vanish tomorrow, and nobody knows how we would come back.
cloud/deployment|My website works on my laptop, now get the new version onto our rented server.|Every Friday I copy the changed files of our shop to the server by hand.
cloud/localhost|The tutorial says my React site is running, but I have no address to open.|My script should talk to the database that runs on this same laptop.
cloud/port|I run two web servers on my computer, but the second one refuses to start.|My friends cannot join my Minecraft server at home, the router blocks something.
cloud/ssh|I rented a Linux machine, got only an IP address and cannot type any commands there.|My Raspberry Pi sits in the attic without a screen, and I need its command line.
cloud/uptime|Our hosting company promises 99.9 percent, tell me how many hours of failure that allows yearly.|Make a public page showing how reliably our payment service has worked this year.
cloud/domain-name|My cafe site has an ugly free address with the builder's brand in it.|I forgot to pay the yearly fee and somebody else now owns our club's web address.
cloud/vpn|I am at a hotel and need files that only open in our office network.|Connect our two shop branches so their computers act like one private network.
cloud/software-as-a-service|We sell our dental program on discs, but want customers to rent it in the browser.|Compare buying our own accounting program once with renting one online for every employee.
cloud/failover|When our main internet line dies, the shop tills should jump to the mobile one.|Our payment server crashed at night and somebody had to turn on the spare by hand.
cloud/single-point-of-failure|If the one old router in our warehouse breaks, nobody can ship anything.|Look at our server drawing and find the box that would take everything down with it.
cloud/persistent-volume|Each time I update my Postgres in Docker, all the customers are gone.|Uploaded photos in our Kubernetes app vanish whenever a pod gets replaced.
cloud/container-registry|I built our app with Docker on my laptop, now colleagues should download it from somewhere.|Our cluster says it cannot pull the private build of our billing service.
cloud/rolling-update|We have ten copies of our chat service and swap all ten at the same moment.|Change the version on our Kubernetes pods a few at a time, not all together.
cloud/egress-fee|Users download our 4 GB videos from Amazon, and the traffic costs more than the storage.|We want to move 80 TB from one cloud to another, tell me what leaving costs.
cloud/on-premises|Our bank forbids storing anything at Amazon, so the chat tool must sit in our basement.|The factory has poor internet, so its planning system should use machines we own there.
cloud/multi-tenancy|I install a separate copy of my booking app for each of my 50 hair salons.|One school saw another school's pupils in our shared grading system.
cloud/configuration-drift|Someone changed settings by hand on our servers, and now no two are the same.|Our Terraform files say one thing, but the real AWS network looks different.
cloud/gitops|When we merge a change in the settings repo, our Kubernetes cluster should follow by itself.|People change our cluster with manual commands and nobody can see who did what.
cloud/scale-to-zero|My demo app gets two visitors a week, but I pay for its server every hour.|Our test systems run all night and all weekend although nobody is working.
writing/target-audience|My article on pensions tries to speak to students, parents and bankers all at once.|The leaflet for our climbing gym sounds like it is meant for nobody.
writing/tone-of-voice|Our bank's chatbot jokes around, but its letters sound like a court.|I want all posts of my tea shop to sound calm, warm and a little funny.
writing/value-proposition|People read our meal box homepage and still ask why they should not just cook.|In one line, tell busy dentists what our scheduling app gives them that paper does not.
writing/hook-writing|People leave my YouTube video about black holes in the first five seconds.|My blog post on moving to Spain starts with three boring lines about the weather.
writing/executive-summary|The director has two minutes and will not read my 40-page study on new offices.|Put one page in front of our hospital plan so the board can decide quickly.
writing/active-voice|My safety manual is full of lines like "the valve must be closed by the worker".|My cover letter says "mistakes were found and sales were raised", but not who did it.
writing/copy-editing|Fix commas, spelling and mixed date styles in my novel, but leave my story alone.|Our museum guide writes "e-mail" and "email" on the same page and has small mistakes.
writing/search-intent|People who google "best running shoes" land on our history of shoes and leave.|My page for "fix dripping tap" sells taps, but visitors seem to want something else.
writing/a-b-test|Half of our visitors should see a green buy button, the other half an orange one.|We argue about two donation emails, let real readers decide which one brings more money.
writing/objection-handling|Buyers of my online piano course always say it is too expensive or they lack time.|Add answers to our solar panel page for people who worry about winter and repairs.
writing/headline|My news story about the flooded school is ready, but the line on top is dull.|Our magazine ad for hiking boots needs big words above the photo.
writing/outline|I have twenty notes for my thesis on bees and no idea what goes where.|Before you write my book about sourdough, show me the chapters and main points.
writing/call-out-quote|My magazine interview with a farmer is a wall of text, make his best sentence pop.|Put one strong line from the patient's story in big letters in the article's middle.
writing/plain-language|Tenants do not understand our letter about the new heating rules.|The leaflet for my grandmother's medicine reads like it was made for lawyers.
writing/jargon|Our IT team's email to the nurses is full of words like latency and endpoint.|My travel insurance page uses insider terms that only insurance people know.
writing/filler-words|My speech has "basically", "really" and "in order to" in nearly every line.|Cut the empty bits from my podcast text, I say "actually" and "kind of" constantly.
writing/transition|My essay goes from whales straight to taxes, and the reader gets lost between paragraphs.|The parts of my wedding speech are fine alone but do not flow into each other.
writing/parallel-structure|My CV says "managed a team, sales growth, and I was training new people".|The three promises on our gym poster each start in a different way and sound clumsy.
writing/metaphor|Describe loneliness in my poem by comparing it to something people can see.|Help ten-year-olds picture how the immune system works by using a castle or something.
writing/storytelling|Our charity report lists numbers about clean water, but nobody feels anything.|Show in my talk why safety matters through what happened to one worker that day.
writing/inverted-pyramid|My report about the bridge accident only says in the last paragraph that nobody was hurt.|Readers of our city news app stop after two lines and miss the main facts.
writing/aida|Write a flyer for my dance school that catches the eye and ends with a sign-up.|My radio ad for garden sheds should pull people in step by step until they call.
writing/social-proof|Our new dentist website says we are great, but shows nothing from real patients.|4,000 teachers use our quiz app, but visitors to the page never learn that.
writing/unique-selling-point|There are nine pizza places in my street, so tell people why to choose mine.|Our note app does the same as all the others except it works without internet.
writing/buyer-persona|Describe one made-up person who would order our vegan dog food, with job and worries.|Our marketing team talks about "women 20 to 60", but nobody can picture her.
writing/newsletter|My pottery studio wants to write to its fans every month about classes and new pots.|I have 300 people who gave me their email for bird news, plan something weekly.
writing/subject-line|Only 8 percent of our members open the invitation to the yearly meeting.|My job application mail is ready, but the field above the message is still empty.
writing/landing-page|People who click our ad for a free yoga trial get lost on our big homepage.|I need something simple online just to collect sign-ups for my marathon training plan.
writing/lead-magnet|Give visitors of my garden blog a free planting guide if they leave their email.|Our accounting firm wants emails of small shop owners, think of a small gift in return.
writing/meta-description|Under our hotel's link in Google there is just random text from the cookie notice.|Write the two grey lines people see below my guitar lesson page in search results.
writing/keyword|Find out what people type into Google when they need a plumber at night.|I write about baby sleep, but do not know which phrase each article should aim at.
writing/backlink|No other website mentions my beekeeping blog, so Google hardly notices it.|Ask local newspapers and hiking clubs to point from their pages to our mountain hut site.
writing/content-calendar|Our museum posts five things in one day and then nothing for three weeks.|Plan which blog post and video my bakery puts out on which day until Easter.
writing/repurposing|I have a one-hour podcast on sleep and want ten short posts from it.|My old blog posts about knitting could become a small book or some videos.
writing/press-release|Our town theatre reopens in May, and I want journalists to write about it.|Our startup got two million euros, write the official text we send to reporters.
writing/microcopy|The button in our bank app says "Execute", and the error only says "Invalid".|The empty cart in my toy shop shows a blank screen, add a few friendly words.
writing/ghostwriting|Write my grandfather's life story in his own voice, his name will be on the cover.|The mayor needs a newspaper column under her name, but she has no time for it.
writing/readability-score|Measure if a twelve-year-old could follow my science article, I want a number.|Our insurance letters must be simple by law, and we need a number to prove it.
writing/slogan|My bike repair shop needs a few words under the logo that people remember.|Our city's campaign against litter needs one short line for buses and posters.
writing/caption|The newspaper photo shows three people shaking hands, but readers do not know who they are.|My chart of rainfall in the report stands there without any words under it.
writing/hashtag|My Instagram photos of old trains reach only my friends, help train fans find them.|Guests will post pictures of our wedding, we want to find them all in one place.
writing/sales-copy|The page for my online cooking course is correct but nobody presses the buy button.|Write the text for a letter that gets homeowners to order our window cleaning.
writing/search-engine-optimization|Googling a vet in our town shows only our rivals, and ads cost too much.|Go through my whole recipe site and fix what keeps it on page five of Google.
writing/paraphrasing|My essay copies two sentences from a book, say the same thing in my own words.|The customer did not get my explanation of the contract, say it another way.
writing/clickbait|My video is called "You won't believe this", but it only shows me painting a fence.|Our news site gets angry comments because the titles promise shocking things that never come.
writing/clich|My love poem has hearts of gold and eyes like stars, find something fresher.|Our company page says we "think outside the box" and "go the extra mile".
writing/evergreen-content|Our travel blog only covers this week's events, so nobody reads old posts.|Give me video ideas for my guitar channel that people will still watch in five years.
writing/topic-sentence|In my history essay, readers must reach the end of each paragraph to learn its point.|Each block in my report on school lunches starts with details instead of the main idea.
writing/click-through-rate|Ten thousand people saw our banner for cat food, but only nine opened it.|Tell me which of my two YouTube thumbnails makes more viewers actually open the video.
writing/retargeting|Someone looked at our red sofa yesterday, show it to them again on other sites.|People start booking a cruise with us, leave, and never see our name again.
writing/brand-positioning|Everyone sees our watches as the cheap copy, we want to be the honest everyday choice.|Decide where our spa should stand in people's minds between the luxury and the budget ones.
writing/drip-campaign|After someone downloads my running plan, send tips on day one, day three and day seven.|New donors get one thank-you and then silence, plan automatic mails for their first two months.
writing/hedging|My research summary says "it might perhaps possibly suggest" in every second sentence.|My health article claims that coffee prevents cancer, make that sound less certain.
writing/pay-per-click|I have 200 euros for Google ads and want to spend only when somebody visits.|Each visit from our Facebook ad costs us three euros, and that is too much.
writing/engagement-rate|My account has 50,000 followers, but almost nobody likes or comments on my cake videos.|I want to hire an influencer with real, active fans, compare these five accounts.
writing/utm-parameter|I put one shop link in a flyer, an email and Instagram and cannot separate them.|Google Analytics shows our campaign visits as "direct", so change the links I send out.
writing/nominalization|My grant application says "the implementation of an improvement of the provision of care".|Turn "make a decision" and "carry out an inspection" in our police manual into simple verbs.
writing/structured-data|Other recipe sites show stars and cooking time in Google results, but mine shows only text.|Tell search engines which part of our concert page is the date, place and price.
writing/sitemap|My new shop has 3,000 products, but Google has found only 40 of them.|Give search engines one list of all the addresses on our library website.
writing/canonical-url|The same red shoe opens under five different links, and Google treats them as copies.|My article is on my blog and on Medium, and mine should count as the original.
analysis/pivot-table|I have 9,000 rows of cafe sales and need totals for each drink and month.|From our volunteer list, count the hours for each person and each event in Excel.
analysis/outlier|One house in my price list costs 90 million and ruins the whole picture.|My heart rate log has a single value of 400 between normal ones.
analysis/median|Two managers earn a fortune, so the usual pay in our firm looks far too high.|One huge villa makes homes in our village look expensive, show what a typical one costs.
analysis/correlation|Check in my survey if students who sleep longer also get better grades.|Check if ice cream sales and temperature in my table move together.
analysis/cohort-analysis|Find out if players who joined in January stay longer than those who joined in March.|Follow each month's new gym members separately and show how many still come later.
analysis/baseline|We start a new diet program for patients, tell me what to measure before day one.|My model is right about rain on 80 percent of days, but guessing might be too.
analysis/conversion-rate|5,000 people visited our camping site page last month and 60 booked a place.|Tell me how many of the people who try our language app end up paying.
analysis/funnel|Show at which step of our loan application people give up.|Show where we lose new scooter users between the app download and the first ride.
analysis/sample-size|I asked twelve neighbours about the new park and want to speak for the whole town.|Tell me how many patients our headache study needs before we can trust it.
analysis/sensitivity-analysis|My bakery plan works today, but flour prices or the rent could go up.|Our solar project pays back in nine years, find which of our guesses changes that most.
analysis/key-performance-indicator|Our support team wants to answer faster, pick the numbers we should watch each month.|Choose three figures that tell our library director if the yearly goals are on track.
analysis/vanity-metric|Our boss celebrates a million app downloads, but almost nobody opens the app.|My report brags about page views, although they never bring a single order.
analysis/north-star-metric|Our music app team follows thirty numbers, and every group pulls in another direction.|Pick one figure for our food bank that shows we are really helping people.
analysis/trend|My weight jumps every day, tell me if I am slowly losing or gaining over months.|Look at ten years of bird counts and tell me where the numbers are heading.
analysis/seasonality|Our garden shop sells almost nothing each winter, so do not treat that as a crisis.|Flu cases in my table jump every February, take that into account.
analysis/moving-average|Daily visits to our museum jump up and down, show a calm line over seven days.|My step counter graph looks like a saw, smooth it with the last few days.
analysis/year-over-year|Our hotel was fuller in July than in June, but July is always fuller.|Compare this December's toy sales fairly, not with November.
analysis/standard-deviation|Both buses take 20 minutes on average, but one is sometimes very late.|Our machine cuts bolts to 50 mm, tell me how much the lengths usually vary.
analysis/percentile|My baby weighs 7 kilos, tell me if she is heavier than most babies her age.|The average page load is fine, but I worry about our unluckiest users.
analysis/distribution|The average exam score is 60, but maybe half got 90 and half got 30.|Show me the ages of our club members, from the youngest to the oldest groups.
analysis/confidence-interval|A poll gives our mayor 52 percent, tell me how far off that could be.|We tested 40 batteries and they last 9 hours on average, give me a likely range.
analysis/statistical-significance|The new pill helped 14 of 20 people and the old one 11, maybe just luck.|Class A scored two points more than class B, tell me if that is only chance.
analysis/regression-analysis|Work out how much age, mileage and brand each add to a used car's price.|I have rain, sun and fertilizer numbers, tell me how each one changes my tomato harvest.
analysis/forecast|Tell me how many nurses our hospital will need each day next winter, from past years.|Use three years of bills to tell me what electricity will cost us next year.
analysis/segmentation|We send the same offer to students, families and pensioners in our cinema club.|Split our app's players into a few types by how often and how long they play.
analysis/sampling-bias|We asked people in the gym if the town exercises enough, and nearly all said yes.|Our online survey about internet access says that everybody has internet.
analysis/confounding-variable|Towns with more ice cream shops have more drownings, but maybe summer explains both.|Coffee drinkers in my study have more heart disease, but many of them also smoke.
analysis/missing-data|A third of patients left the income question blank, but I must still use the survey.|The weather station was broken in May, so my temperature table has holes.
analysis/data-cleaning|My member list has double names, three date styles and "Prague" spelled five ways.|The export from our old till is full of spaces, typos and test orders.
analysis/data-dictionary|Our hospital table has headings like "ST_CD2" and only one retired colleague knows them.|I share my bird research files online, and strangers must understand each field and its unit.
analysis/dashboard|Our cafe owner opens six reports every morning, put the key figures on one screen.|A TV in our factory hall should always show output, errors and delays at a glance.
analysis/bar-chart|Show which of our eight ice cream flavours sold most, so the ranking is clear.|I want a picture of how many medals each country won, side by side.
analysis/line-chart|Draw how my baby's weight went up from week to week.|Put the daily price of petrol since January in a picture for my article.
analysis/scatter-plot|I have the height and shoe size of 200 people, draw every person as a dot.|Show the size and price of each flat in one picture so I see any pattern.
analysis/heatmap|Color a week of hours to show when our swimming pool is most crowded.|Show which parts of our web page people click most by using warm and cold colors.
analysis/causal-inference|Pupils with tutors get better grades, find out if the tutors are really the reason.|The city lowered the speed limit and accidents fell, prove that the limit did it.
analysis/grain|Each line in this sales file could be an order, a product or a day.|After I joined orders with their items, every delivery fee was counted several times.
analysis/mean|Add up my ten bowling scores and tell me what I get per game.|Our class read 184 books and has 23 pupils, give me one figure for each child.
analysis/weighted-average|The final exam should count three times more than the homework in the school grade.|I bought shares at three prices in different amounts, tell me my real price for one.
analysis/percentage-point|My article says unemployment rose 2 percent, but it went from 4 to 6 percent.|My bank raised interest from 3 to 4 percent and calls it a 1 percent rise.
analysis/pie-chart|Show in one round picture how my 24 hours split into sleep, work and fun.|Our club has four income sources, draw how big a part of the total each is.
analysis/stacked-bar-chart|Show our yearly energy use, and in each column how much was coal, wind and sun.|For each school class, draw one column with the parts who walk, cycle or drive.
analysis/data-visualization|My table of 200 years of temperatures says nothing to people, turn it into a picture.|Our charity's yearly figures fill six pages of tables, make readers see the message.
analysis/drill-down|When I click France in the sales report, I want its cities and then its shops.|The hospital cost is 4 million, let me open it by ward and then by patient.
analysis/per-capita|China produces more waste than Denmark, but it also has far more people, compare fairly.|Our town has 90 crimes a year and the big city 9,000, show which is safer.
analysis/time-series|I have a temperature reading from my greenhouse every ten minutes since spring, find anything odd.|Work with the daily closing prices of this share and keep the order of the days.
analysis/normal-distribution|Most men in my list are near average height and few are very short or tall.|This test needs exam scores shaped like a bell, check if mine are.
analysis/exploratory-data-analysis|I just got a file of 50,000 bike rides and do not know where to begin.|Before we build any model from these hospital records, look around and see what is odd.
analysis/box-plot|Show the salaries of five departments with the middle, the usual range and the extremes.|Draw waiting times of our four clinics so I see the quarters and the odd cases.
analysis/logarithmic-scale|In my chart, a village of 200 people vanishes next to a city of 9 million.|The virus cases double every three days and the graph just shoots up like a wall.
analysis/waterfall-chart|Draw how we got from 100 employees in January to 130 through hires and leavers.|Show step by step how my gross salary shrinks to the money I really receive.
analysis/regression-to-the-mean|A striker scored in every game, got on a magazine cover, and then played like before.|We punished the pilots after their worst flights and they improved, maybe not because of us.
analysis/imputation|Some people did not give their age, put a sensible guess there so the model runs.|My sensor missed two hours last night, estimate those readings from the hours around them.
product/mvp|My dog walking app needs chat, maps, payments and reviews, all before the first user.|Tell me the least I can build to see if people would rent out their tools.
product/user-story|The task just says "dark mode", and nobody knows who wants it or why.|Write what a blind passenger needs from our train app, from her side.
product/specification|The developers built a different calendar than I imagined, because I only described it by phone.|Before anyone codes our parking app, write down exactly how it must behave in each case.
product/non-goal|Write in the plan for our chess app that we will not do video chat.|People keep expecting our budgeting tool to do taxes, say clearly that it never will.
product/prioritization|We have 80 requests for our farm app and only two developers.|The school wants a new roof, new laptops and a garden, but has money for one.
product/freemium|My photo editor costs nothing, but maybe the extra filters could be paid.|Our meditation app should stay free for most people and still earn from the keen ones.
product/churn|Every month 6 percent of our gym members cancel, and I want to know why.|Our streaming service gets many new subscribers, but just as many quit.
product/pre-mortem|Imagine our music festival was a disaster, and tell me what caused it.|Our restaurant opens in May, pretend it closed after one year and explain why.
product/standard-operating-procedure|Every nurse cleans the equipment in her own way, and the inspector was not happy.|When our only baker is sick, nobody else knows how to open and start the bakery.
product/stakeholder|We rebuilt the town square and forgot to ask the shop owners and the bus company.|List everybody we should talk to before we change the hospital's visiting system.
product/roadmap|Investors ask what our drone company will build this year and next year.|Show users of our note app which big things come in spring, summer and autumn.
product/backlog|Bug reports and wishes for our game are spread over emails, chats and sticky notes.|We have 300 old waiting tasks for the website, and nobody knows what is still valid.
product/sprint|Our app team never finishes anything, let us plan just the next two weeks.|Choose tasks from the list that four developers can finish by Friday of next week.
product/milestone|Our house build takes a year, choose the big moments when we stop and check.|The client pays in three parts, so mark the key points when each part is due.
product/critical-path|The kitchen for our new cafe may arrive late, tell me if the opening moves too.|Show which wedding preparations cannot slip by even one day without moving the date.
product/dependency|We cannot paint the walls until the electrician is done, show such links in my plan.|Our mobile team is stuck because the login service from another team is not ready.
product/scope-creep|The simple club website now also needs a shop, a forum and a mobile app.|My client keeps asking for extra rooms in the house design for the same price.
product/product-market-fit|A few friends use our recipe app, but nobody would miss it if it vanished.|Before we hire more people, find out if small farms would really miss our drone service.
product/hypothesis|I believe shorter forms bring more sign-ups, write it so that we can prove it wrong.|My science fair idea is that plants like music, turn it into something I can check.
product/customer-interview|I will meet five cafe owners to learn how they order milk, prepare my questions.|My questions to young parents about our stroller idea only get polite yes answers.
product/jobs-to-be-done|People buy our drill, but they really just want a shelf on the wall.|Commuters buy our milkshake at 8 in the morning, find out what it does for them.
product/pain-point|Find out what annoys truck drivers most when they park at night.|Read these 200 reviews of our washing machine and list what drives owners crazy.
product/customer-journey|Follow a guest from the first Google search to checkout and show where our hotel fails.|A patient sees our ad, calls, visits, gets a bill, so show all those moments together.
product/wireframe|Draw only boxes and lines for our pet adoption app, no colors or pictures yet.|The client argues about fonts, but first we must agree what goes where on the page.
product/prototype|Make something clickable for our museum guide app so that visitors can try it on Monday.|I have an idea for a folding chair, help me make a rough one from cardboard.
product/usability-test|I want to watch five older people try to buy a ticket on our machine.|Our designers say the new thermostat is simple, but nobody has seen a stranger use it.
product/business-model|We have a popular free map for hikers, but no idea who should pay for what.|Our toy company could sell toys, rent them, or charge parents every month, help me choose.
product/unit-economics|We sell each meal box for 12 euros, but after food and delivery nothing is left.|Our scooter firm grows fast, but maybe a single ride costs more than it brings in.
product/customer-acquisition-cost|We spent 9,000 euros on ads and flyers last month and got 60 new gym members.|Work out how much we pay on average to win one new reader of our magazine.
product/lifetime-value|A family stays with our dentist for eight years, tell me what it brings us altogether.|Coffee subscribers pay 20 euros monthly for 14 months, check if a 50-euro gift pays off.
product/retention|Many people install our language app, but after 30 days hardly anyone still opens it.|Tell me how many players of my puzzle game come back the next day and week.
product/activation|New users of our budget app never connect a bank account and see an empty screen.|People create an account in our design tool but leave before they make their first poster.
product/go-to-market-plan|Our smart bottle is ready in June, decide who buys first, where, and at what price.|We make school software in Poland and want to start selling it in Spain.
product/competitive-analysis|Look at the four other bike rental firms in town, their prices, and what they lack.|Put our note app next to Notion and Evernote and show me where we lose.
product/swot-analysis|List what our family hotel does well and badly, and what outside may help or hurt.|Make a four-box picture of our football club's good and bad sides, chances and dangers.
product/decision-log|Every few months our team argues again about why we chose this database.|The school board keeps forgetting what it agreed on and why, keep it somewhere.
product/raci-matrix|Three people think they approve the festival budget, and nobody actually orders the toilets.|For each office move task, show who works, who approves and who only gets told.
product/retrospective|Our team finished the app two weeks late, help us talk about it calmly.|The school fair is over, plan an hour where helpers say what to keep and change.
product/okr|Our charity wants one big aim for spring and three numbers that prove we reached it.|My sales team has a nice vision for the quarter, but nothing measurable under it.
product/deliverable|The agency's offer says "brand support", but not which files we will actually get.|My student project ends in June, list what exactly I must hand in to the professor.
product/pareto-principle|A few of our 500 customers seem to bring nearly all the money, find them.|I have one week for the Spanish exam, choose the few words that help most.
product/kanban-board|Our repair shop has bikes waiting, in work and ready, but nobody sees which is where.|Put our magazine articles on cards that move from idea to writing to printed.
product/gantt-chart|Draw our kitchen renovation week by week so I see which jobs overlap.|The museum wants to see all exhibition tasks as bars across the calendar.
product/stand-up|Every morning our five developers talk for an hour, and half of them fall asleep.|Our kitchen crew needs ten minutes before each shift to say what is blocked.
product/pilot-project|Before all 40 schools get the new tablets, use them in one class for a month.|We want robots in every warehouse, but the board first wants proof from a single one.
product/epic|"Online payments" sits on our board as one task, but it will take three months.|Group these twenty small tickets about user profiles under one big topic in Jira.
product/story-points|Our team guesses hours for tickets and is always wrong, compare them by size instead.|Decide if the login task is twice or five times as big as search.
product/definition-of-done|One developer says "ready" when the code works, another only after tests and documentation.|Our video team keeps calling clips complete when subtitles or music are still missing.
product/business-case|The hospital board asks why it should spend 200,000 euros on new beds.|Write a document showing that solar panels for our school will pay off.
product/risk-register|For our mountain race, list storms, injuries and lost runners, and who handles each.|The bridge project meets every week, and we need one table of possible troubles to update.
product/monthly-recurring-revenue|Our app has 400 people paying 9 euros and 30 firms paying 99, add that up.|One-time setup fees make our yoga app's March look great, show just the steady part.
product/network-effect|Our neighbour chat is useless with ten people, but would be great with a thousand.|Explain why everyone stays on WhatsApp although other messengers are better.
product/opportunity-cost|I may spend the summer renovating the flat instead of working, show what I give up.|Our two developers can build the shop or the app, show what we lose with each.
product/sunk-cost-fallacy|I hate my law studies, but after three years I feel I must finish.|The boss keeps feeding money into the broken machine because it was so expensive.
product/total-addressable-market|An investor asks how much money all the vets in Europe could spend on our software.|Imagine every dog owner in Canada bought our collar, and tell me our sales a year.
product/rice-score|Give our 25 app ideas a number from users reached, benefit, certainty and work needed.|Our team fights about features by feeling, I want a fair formula with effort in it.
product/kano-model|Hotel guests expect hot water but are thrilled by free cake, sort our services like that.|Tell me which parts of our car app are simply expected and which would surprise drivers.
office/cell-reference|When I drag my tax formula down, it should always use the rate in B1.|My travel budget sums the wrong boxes since I moved the formula two columns right.
office/lookup-formula|I have pupil numbers in one sheet and names in another, bring the names over.|When I type a part code in the order form, its description should appear by itself.
office/conditional-formatting|In my plant diary, show dry days in yellow and wet ones in blue automatically.|Any stock under ten pieces should jump out at me in our warehouse sheet.
office/data-validation|In the sign-up sheet, colleagues should only be able to choose yes, no or maybe.|Somebody typed "soon" as a delivery date, let Excel refuse such things.
office/named-range|My budget formula says B2:B57 everywhere, I want it to say Rent instead.|I always forget which block of cells holds the tax rates, let me call it something.
office/conditional-sum|From my spending list, add up just the food purchases.|Tell me how many hours Eva worked in May, according to our shift table.
office/macro|Each Monday I delete the same three columns and print, I want one button for it.|Record what I do to clean the bank sheet in Excel so it can be replayed.
office/data-import|I retype the numbers from our web shop into my spreadsheet every evening.|Get the exchange rates from this website into my Google Sheet without copying by hand.
office/mail-merge|I have 120 wedding guests in Excel and want each invitation to carry the right name.|Print certificates for all 60 runners from one Word design and my results list.
office/csv-file|Our old address program cannot read Excel, only simple text with commas.|I need my contacts in a simple format that both Gmail and our phone system accept.
office/workflow-automation|For each new employee I create a folder and send three mails by hand.|Answers from our customer form should go to the sheet, Slack and calendar without me.
office/trigger|My Zapier robot works, but I must start it myself after each new form answer.|The reminder should go out as soon as a new file lands in our shared folder.
office/approval-workflow|Staff buy laptops without asking, a manager should say yes before each order goes out.|Holiday requests get lost in emails, and nobody knows if the team leader has agreed.
office/meeting-agenda|Our parents' evening always runs late because nobody knows what we will talk about.|On Tuesday we have one hour with the architect and five things to settle, plan it.
office/meeting-minutes|Turn the recording of our housing board evening into a short record for absent members.|Two weeks after the council talked, nobody agrees on what was decided.
office/action-item|From this call transcript, pull out who promised to do what and by when.|Our team talks end with nice ideas, but nobody leaves with a job and a deadline.
office/checklist|I always forget something when I pack for camping with the kids.|Before each flight our drone pilot should go through the same points and mark them.
office/knowledge-base|New support colleagues ask the same fifty questions, and the answers are lost in old chats.|Customers of our printer shop should find help articles themselves instead of calling us.
office/slide-deck|I have ten minutes to present my research on wolves, prepare what people see on screen.|Make something in PowerPoint that our founder can show to investors on Thursday.
office/speaker-notes|My slides have only pictures, so I need hidden text telling me what to say.|Move the long paragraphs off my PowerPoint slides to where only I can read them.
office/eisenhower-matrix|Everything on my list feels urgent, show me what truly matters and what can wait.|Put my 20 school principal tasks into four boxes so I know what to hand over.
office/time-blocking|Emails eat my day, reserve fixed hours in my calendar for writing the thesis.|Plan my week so that studying, sport and calls each have their own slot.
office/version-control|Our folder has report_final, report_final2 and report_REALLY_final, and I want the old text back.|Four people change the same recipe book files, and we cannot see who changed what when.
office/naming-convention|Our photos are called IMG_001, party new and Copy of beach, agree on one system.|Everyone in the clinic saves scans under a different title, so nobody finds anything.
office/text-recognition|I photographed 30 pages of an old cookbook and want to search and edit them.|Our scanned contracts are just pictures, and I cannot copy a single sentence from them.
office/filter|In my table of 800 flats, let me see just those under 1,000 euros.|Hide everybody in the member list who has already paid.
office/freeze-panes|In my long class register the names slide away when I move right to June.|Row one of my stock table should stay on top while I go down to 900.
office/keyboard-shortcut|I reach for the mouse each time I paste in Word, show me a faster way.|My wrist hurts from clicking, teach me to switch windows and save without the mouse.
office/track-changes|My lawyer edited our Word contract, but I cannot see what she touched.|Three teachers fix the same school report, and I want to approve each edit myself.
office/table-of-contents|My 90-page thesis needs a page at the front with all chapters and where they start.|Our long staff handbook has 30 sections, let people jump to one from the first page.
office/number-format|Excel shows my date as 45291 and my prices without the euro sign.|Postcodes lose the first zero in my sheet, and big amounts have no spaces.
office/autofill|I need January to December across the top without writing every month.|My formula works in row 2, now get it into the other 700 rows quickly.
office/out-of-office-reply|I have surgery next week, and people who email me should know whom to contact instead.|Our school secretary is away until August, but parents keep writing and get no answer.
office/if-function|In my grade sheet, write "passed" next to everybody with at least 50 points.|If an order is over 100 euros, shipping should be 0, otherwise 5, in Excel.
office/helper-column|I want to sort my contacts by birthday month, but the sheet has only full dates.|My Excel bonus calculation does six things in one cell, split it into small steps.
office/slicer-spreadsheet|My boss wants big buttons beside the pivot table to pick a year or city.|People in the meeting should tap a product in Excel and see only its numbers.
office/text-to-columns|First and last names are together in one cell, and I need them apart.|I pasted a list and each cell holds street, city and postcode with commas between.
office/circular-reference|My total in B10 also includes B10, and Excel now shows zero.|The bonus depends on profit and profit depends on the bonus, and my sheet complains.
office/slide-master|I want our new logo on all 70 PowerPoint pages without pasting it 70 times.|Each new page in my presentation has its title in another font and place.
office/heading-styles|I made chapter titles big and bold by hand, and Word cannot list them automatically.|The navigation panel in my long Word report is empty although I have twenty sections.
office/wildcard|In Excel, count all products whose code starts with AB, whatever comes after.|Find both "Smith" and "Smyth" in my Word file with one search.
office/array-formula|List every unique city from my 500 rows by typing something in just one cell.|Multiply each price by its quantity and add it all up without an extra column.
office/goal-seek|How many tickets must we sell to end at exactly zero loss, let Excel find it.|I can pay 600 a month, let my sheet find the loan amount that gives that.
office/regular-expression|Pull every email address out of this 300-page text dump with one search.|Check that each licence plate in our form is three letters followed by four digits.
sales/lead|Forty people left a business card at our fair stand, tell me what to do next.|Someone filled in the contact form on our roofing site, but nobody has called him yet.
sales/lead-qualification|Half of the people who ask for our kitchens have no budget, sort them out early.|Write five questions that show if a school is really ready to buy our software.
sales/sales-pipeline|I sell boats and have 30 open talks, but cannot see which are close to signing.|Our agency needs a view of offers from first contact to signed contract.
sales/cold-email|I do translations and want to write to publishers who have never heard of me.|Nobody answers the messages I send to unknown restaurant owners about our cleaning service.
sales/elevator-pitch|I meet an investor for thirty seconds at a party, help me present my startup.|At a job fair I must introduce myself before the recruiter turns to somebody else.
sales/discovery-call|I phone a new gym owner tomorrow and want to understand his problems.|Our salesman shows the full product in the first ten minutes and never asks anything.
sales/follow-up|I sent an offer for the garden work two weeks ago and heard nothing.|I had a good job interview on Monday, write something I can send them now.
sales/upsell|Write a message that gets free users of my photo app onto the paid plan.|When guests book a basic hotel room, make them want the sea view one.
sales/cross-sell|When someone puts a tent in the basket, show other stuff they might want.|Our bank clients only have an account. Write an email about our insurance too.
sales/price-anchoring|People think 49 dollars for my online course is a lot. Change the page.|Arrange our wine menu so the 30 dollar bottle does not feel expensive.
sales/quote|A family wants their roof repaired. Write them what it will cost.|Turn my notes about painting the school gym into something the school can approve.
sales/request-for-proposal|Our city needs a new library website. Write something to send to ten agencies.|We want a new cleaning firm for our offices. Help us ask several firms properly.
sales/win-rate|We talked to 80 companies this spring and 12 signed. Tell me if that is okay.|Compare our two salespeople, Anna closes less but also talks to fewer companies.
sales/decision-maker|I keep talking to an assistant at the hospital, but she cannot approve anything.|Find out who at this hotel chain I should send my towel offer to.
sales/negotiation|Prepare me for tomorrow's talk with the landlord about the rent for our shop.|The supplier wants two years, I want six months. Help me with the meeting.
sales/batna|I am selling my car to one dealer. Help me know when to walk away.|Before I discuss my salary, tell me how strong my position is without this job.
sales/customer-onboarding|People buy our accounting app, log in once and never come back. Write some emails.|A dental clinic just signed for our booking system. Plan their first two weeks.
sales/support-ticket|People report problems with our app by chat, phone and email, and things get lost.|Turn this long angry phone call about a broken router into something our technicians can use.
sales/first-response-time|People who write to our travel agency wait a whole day before anyone says anything.|Make a chart that shows how long our chat visitors sit there before somebody writes back.
sales/canned-response|Forty people a day ask our museum about parking. Save my team some typing.|Write something my staff can paste when somebody asks where their package is.
sales/de-escalation|A guest is shouting at reception about his room. Tell my staff what to say.|This chat with a furious passenger is getting worse with every message. Help me.
sales/service-recovery|We delivered the wedding cake two hours late. Help me keep this couple as customers.|Our hotel lost a guest's booking last night. Tell me what to do for her now.
sales/net-promoter-score|Add one question to our gym app that shows if members would tell friends about us.|My boss wants one number for how loyal our phone customers are, from minus 100 up.
sales/case-study|A bakery saved ten hours a week with our app. Write a page about it.|Turn this interview with the factory manager into something our salespeople can show.
sales/referral|Our yoga members love us. Get them to bring their friends.|Half of my dental patients come through their neighbors. Write them a card.
sales/prospecting|I sell coffee machines to offices. Plan my Monday morning so I find companies to call.|Our web agency only waits for people to write to us. Change that.
sales/crm|Three of us sell solar panels and nobody knows who called which client last.|Our client notes are in five spreadsheets and old emails. Suggest a tool for us.
sales/sales-quota|Set a fair number of cars each of my four dealers must sell by June.|My team says the monthly target for new phone contracts is impossible. Check it.
sales/commission|My real estate agents get the same salary even if they sell nothing. Fix that.|Calculate what Eva gets on top of her salary for selling these 14 kitchens.
sales/troubleshooting|A client says the printer we sold him prints empty pages. Write what I should ask.|Our call center needs a guide for when somebody's home internet stops working.
sales/active-listening|My phone agents interrupt callers and offer solutions before the person has finished talking.|In client meetings I talk too much and miss what they need. Give me exercises.
sales/volume-discount|A school wants 300 T-shirts instead of 20. Make me a table for bigger orders.|Get cafes to order ten bags of our coffee at once, not one.
sales/ideal-customer-profile|We sell scheduling software to everybody and lose most deals. Find us a focus.|Look at our 20 best clients and describe the kind of firm we should look for.
sales/customer-satisfaction-score|After each repair, ask people how it went and give me one percentage per month.|Add a quick smiley question at the end of our support chat and count the results.
sales/ticket-triage|Monday brings 200 emails to our help desk, and the serious ones get lost.|Let AI look at each new message from tenants and decide who should handle it when.
sales/first-contact-resolution|People have to call our bank three times about the same card problem.|Our chat agents answer fast, but customers come back next day with the same question.
sales/sales-cadence|I email a hotel once and then forget it. Plan the next three weeks.|My team contacts new leads whenever they remember. Give them a plan with calls and LinkedIn.
sales/buying-signal|Read this chat with a kitchen client and tell me if I should send the contract.|In demo calls, teach my team to notice when people are getting serious about our software.
sales/battle-card|Clients always mention one cheaper rival of our payroll app. Give my team something for calls.|Our salespeople freeze when somebody says the other alarm company is better.
sales/proof-of-concept|The factory does not believe our camera can find bad parts. Plan something small for them.|Before the hospital buys our AI for all departments, let them try it on one.
sales/champion|The IT manager there loves our tool, but her bosses do not know us. Help her.|Our deal with the insurance company is stuck because nobody inside pushes for us.
sales/ticket-deflection|Most people write to us only to reset their password. Let them do it alone.|Build a help page for our e-bike shop so fewer people need to call us.
sales/spin-selling|I only show slides about our warehouse system. Get the client to talk about their problems.|Prepare my talk with a clinic so they say themselves why bad scheduling hurts them.
finance/cash-flow|My building firm has plenty of orders, but we cannot pay wages every March.|Make a table that shows when money arrives and leaves my toy shop each month.
finance/profit-margin|We sell a lamp for 80 dollars and pay 60 for it. It feels too little.|Our bakery sells more every year but keeps less from each dollar. Find out why.
finance/markup|I buy candles for 4 dollars. Tell me what to charge in my gift shop.|Make a sheet that turns the supplier's wine prices into our restaurant prices.
finance/break-even-point|Tell me how many tickets we must sell so the concert does not lose money.|I want to print my own board game. Work out how many copies cover the costs.
finance/fixed-costs|My dance studio was closed all August and I still paid 5,000 dollars. Show me why.|List what our dental office pays even when no patient comes.
finance/variable-costs|When we sew more bags, our spending grows too. Tell me which part of it.|Work out what my courier company spends on fuel and boxes for each extra delivery.
finance/budget|We are a family of four and money is gone by the 20th. Help us.|Our school play has 2,000 dollars. Tell us how to divide it.
finance/variance-analysis|We planned 40,000 for the trade fair and paid 55,000. Explain it to my boss.|Our hotel earned less in May than we expected. Go through the numbers line by line.
finance/balance-sheet|The bank wants to see what my carpentry firm has and what debts it has.|Check this page with our buildings, loans and stock for anything that looks wrong.
finance/income-statement|Turn this list of sales, wages and rent for 2025 into something my investors understand.|Show me on one page if my hair salon made or lost money last quarter.
finance/accounts-receivable|Eleven clients of my design studio still have not paid. Make me an overview.|Our wholesale business sells a lot, but the money from shops arrives months late.
finance/accounts-payable|We forgot to pay the flour supplier again. Bring order to the bills we get.|Go through this folder of supplier bills and tell me which to settle this week.
finance/depreciation|My studio bought a 9,000 dollar camera. Put it in my books over the years.|Our delivery trucks are worth less every year. Show that in the company accounts.
finance/vat|I sell handmade soap from Prague to Germany. Tell me what tax to put on it.|My web shop shows prices without tax and customers are surprised at checkout.
finance/invoice|I finished translating a book for a publisher. Write the document so they pay me.|Make a template my piano school can send to parents every month to get paid.
finance/payment-terms|Big shops pay for my honey after three months. Write something better into our agreement.|I am building a website for a client. Decide how much they pay first and when.
finance/reconciliation|Our cash register says 8,420 and the bank says 8,310. Find where they differ.|Compare our PayPal payments with the web shop orders and show what is missing.
finance/accrual|Our lawyer worked in June but will bill us in September. June looks too good.|Our supplier bonus for this year is paid next March. Put it in the right year.
finance/return-on-investment|We paid 6,000 for Facebook ads and got nine clients. My partner calls it a waste.|My boss asks what the company got back from the 20,000 dollar sales training.
finance/payback-period|A new heat pump saves us 900 dollars a year. Work out how long we wait.|We want a 12,000 dollar dishwasher for the restaurant. Find when it has earned that.
finance/net-present-value|A machine costs 50,000 today and brings 15,000 a year for five years. Decide for us.|Someone offers me 10,000 now or 2,500 a year for five years. Compare them fairly.
finance/compound-interest|Show my teenage son why he should start putting away 50 dollars a month now.|My credit card debt grows faster every month even though I buy nothing. Explain it.
finance/liquidity|We own three buildings but could not pay a 10,000 dollar repair last week.|All my savings are in a flat and old paintings, and I may need money fast.
finance/burn-rate|Our startup got two million in January and the account is shrinking. Show how fast.|Investors ask how much our game studio spends each month before we earn anything.
finance/diversification|All my savings are in shares of the company where I work. Help me fix that.|Our farm lives only from apples, and one bad spring could finish us.
finance/scenario-planning|We run a ski resort. Help us think about winters with lots of snow or none.|Our biggest client might leave, stay or double the order. Prepare us for each.
finance/revenue|Show how much our app brought in each month before we paid for anything.|I run two food trucks. Tell me which one takes in more from customers.
finance/net-income|My shop sold goods for 300,000. Show what I really keep after everything, even taxes.|Our company sells more than the rival, but in the end they keep more. Compare us.
finance/asset|I am getting divorced and need a list of everything valuable we own.|List the machines, patents and buildings of our brewery with what each is worth.
finance/purchase-order|Our school needs 25 laptops from the dealer. Write the official document for them.|Staff buy things from suppliers by phone, and later nobody knows what was agreed. Fix that.
finance/interest-rate|The bank offers me a mortgage at 5.2 percent. Tell me if I should wait.|I want to lend my brother 10,000. Suggest what he should fairly pay extra yearly.
finance/expense-report|I was at a conference in Vienna. List my hotel, train and lunch for my boss.|Our salespeople send photos of fuel bills in chat and wait weeks for their money.
finance/audit|Our charity's donors want somebody from outside to look at our books. Help us get ready.|Someone may be stealing from our club's account. Suggest how to have the records checked.
finance/sunk-cost|I am three years into a degree I hate and feel I cannot stop now.|We put 200,000 into an app nobody uses, so the boss refuses to stop.
finance/general-ledger|I need one place where every payment of our firm is recorded under the right account.|The tax adviser wants every booking from last year, sorted by account.
finance/double-entry-bookkeeping|I write my shop's money in one column and mistakes stay hidden. Teach me better.|I am building an app for company money. Design the tables so nothing can disappear.
finance/month-end-close|Our finance team needs 12 days before June's numbers are final. Make a checklist.|People still change March bookings in April, and the reports never match.
finance/working-capital|We make toys. Our money is stuck in stock and unpaid bills until Christmas.|My wholesale firm is growing, but I cannot buy goods while clients still owe me.
finance/ebitda|Two hotels have different loans and taxes. Compare how well the business itself runs.|A buyer offers six times our yearly operating profit before loans and write-offs. Work it out.
finance/capital-expenditure|Our hospital plans a new scanner and a new roof. Put them in a separate plan.|I bought a tractor and diesel for the farm. Separate the long-term spending from the rest.
finance/cost-of-goods-sold|I make candles and count office rent with the wax and jars. Separate it properly.|Work out what we paid to make the 40 sofas our furniture shop delivered in May.
finance/deferred-revenue|Our gym sold 200 yearly memberships in January and now January looks amazing. Correct the books.|People paid for our summer camp already in February. Show that money correctly until July.
finance/hedging-finance|We bake bread and are afraid wheat will be much more expensive in autumn.|My airline needs fuel for next winter, and oil jumps up and down every week.
finance/internal-rate-of-return|My rental flat brings a different sum each year. Give me one yearly percentage for it.|The board wants to compare a warehouse and a machine by yearly percent, not dollars.
finance/cost-basis|I bought shares in five parts over three years. Work out what I paid for tax.|I am selling some Bitcoin and need the original amount with all fees for each coin.
people/job-description|We need a warehouse manager, but nobody here agrees on what this person will do.|Our receptionist does everything from coffee to payroll. Put her role on paper.
people/structured-interview|Three of us meet each nurse candidate and every time we ask something different.|We hire the drivers we like most, not the best. Change our questions.
people/star-method|When recruiters ask about a difficult project, I talk for ten minutes without a point.|Turn my story about saving a late order into a good answer for Friday.
people/cover-letter|I am applying to a zoo with my CV. Write the text that goes with it.|My email to the architecture studio only says that my CV is attached. Improve it.
people/applicant-tracking-system|We got 400 CVs for one cashier job and they are all in my inbox.|I send my CV through big company websites and get an automatic no within minutes.
people/employee-onboarding|Our new cooks are lost for a month and some quit. Plan their start.|We hired a remote designer in Spain. Plan what she does at first.
people/performance-review|It is December and I must discuss the whole year with each of my six technicians.|Help me write how our accountant did in the last six months.
people/constructive-feedback|My designer's posters are too crowded. Write her a message that does not hurt.|A student teacher speaks too quietly in class. Help me tell her so she gets better.
people/one-on-one|I see my developer only in big team meetings and never know how he feels.|Give me questions for my weekly half hour with the new shop assistant.
people/delegation|I own a restaurant and still write every shift plan myself. Help me stop.|I asked Tom to run the trade fair, but he asks me about every detail.
people/conflict-mediation|Two nurses refuse to work the same shift. Prepare me to sit down with both.|The kitchen and the waiters blame each other every evening. Help me lead a talk.
people/exit-interview|Our best mechanic has his last day on Friday. Give me questions for him.|Developers quit and we never learn the true cause. Plan a last talk with each.
people/employee-turnover|Our call center hires 30 people a year just to stay at 40.|Compare how often waiters quit in our three restaurants and tell me where it is worst.
people/non-disclosure-agreement|I want to show my invention to a factory, but they could talk about it.|A freelancer will see our secret game before release. Write something for him to sign.
people/contract-clause|Our rental agreement says nothing about pets. Write the missing part.|Point 7.3 in my publishing deal looks strange. Rewrite it so I keep the film rights.
people/liability|A child fell in our climbing gym. Tell me if we are responsible for the injury.|My app gives diet tips. Tell me if I could be blamed when somebody gets sick.
people/termination-clause|My gym contract is for two years and I want to know how to leave earlier.|Write the part of our cleaning agreement about how either side can stop it.
people/terms-and-conditions|I am opening a web shop with plants. Write the rules for customers who order.|Our scooter app needs a page with rules that people accept before the first ride.
people/gdpr|My newsletter has 3,000 emails from people in Germany. Tell me what I must do.|A French customer wants us to delete everything we know about him. Help me answer.
people/legal-basis|We want to keep CVs of rejected people for two years. Find what allows that.|Our school app stores children's birthdays. Write for the privacy page why we are allowed to.
people/informed-consent|Patients sign our surgery form without reading it. Rewrite it so they know the risks.|I will test a sleep app on students. Write the page they sign before we start.
people/intellectual-property|A freelancer wrote our app and now says the code belongs to him.|I wrote a course while employed at a school. Tell me who can sell it.
people/compliance|Our small bank gets new rules every month and nobody checks if we follow them.|Make a checklist so our food factory meets every law before the inspectors come.
people/company-culture|In our office people are afraid to admit mistakes and stay late to look busy.|We grew from 8 to 60 people and it does not feel like us anymore.
people/probation-period|Our new driver started two months ago and I am not sure we should keep him.|Tell me how long I can test a new shop assistant before the job becomes permanent.
people/shortlist|We have 90 applications for the museum guide job, and the director will meet only five.|Twelve architects want our project. Help me get to three we will invite.
people/reference-check|The nanny we want seems great. Give me questions for the family she worked for before.|I will call the last manager of our future chef. Tell me what to find out.
people/full-time-equivalent|We have 14 cleaners, most work only mornings. Tell me how much staff that really is.|The ministry wants our teacher numbers, but half of them work two days a week.
people/mentoring|Our oldest engineer retires in two years. Let him pass his experience to a young one.|I am a young lawyer and want somebody senior to guide me through my first years.
people/severance-pay|We are closing the factory in May. Calculate what each of the 40 workers should get.|My position was cut after nine years. Tell me what money I can ask for.
people/trademark|Another bakery started using a name almost the same as ours. Help me stop them.|Before I print 5,000 bottles with my brand, check if somebody already owns the name.
people/power-of-attorney|My grandmother cannot go to the bank anymore. Write something so I can act for her.|I am abroad when my flat is sold. My sister must handle the papers for me.
people/breach-of-contract|The band took our money but never played at the wedding. Write them a serious letter.|Our software supplier stopped the updates we agreed on for three years. Tell me our options.
people/salary-band|Two accountants do the same job and one earns 900 dollars more. Create a system.|I must write how much we offer for a junior tester in the job ad.
people/360-degree-feedback|Only the director evaluates our head nurse, but her nurses and doctors know her best.|I want to know how I lead, from my boss, my team and our clients.
people/due-diligence|I want to buy a small hotel from its owner. List what to look into.|An investor wants to see all our papers before he puts money into our startup.
people/non-compete-clause|Our best hairdresser could open a salon across the street. Put something in her contract.|My old employer says I cannot start my own IT firm for a year.
people/force-majeure|A flood stopped our festival, and the stage company still wants full payment.|Our delivery contract says nothing about wars or epidemics. Add a part for that.
people/jurisdiction|I live in Spain and a Canadian shop cheated me. Find out which judges can decide.|Our contract with a Polish firm does not say which country handles a dispute.
people/statute-of-limitations|A builder damaged my house six years ago. Tell me if I can still sue him.|An old phone company suddenly wants money from 2012. Tell me if they still can.
people/indemnity|We print photos for clients. If one is stolen and we get sued, they should pay.|The venue wants us to cover all their losses if our guests cause damage.
people/data-processing-agreement|An outside firm will run our payroll and see staff details. Prepare the paper for that.|Our clinic will send patient newsletters with an American email tool. Write what they must sign.
people/span-of-control|Our factory boss leads 34 people alone and has no time for anyone.|We have a manager for every two people. Suggest a better structure for our agency.
teaching/learning-objective|My lesson is called Volcanoes, but I cannot say what pupils should manage afterwards.|Write what nurses will be able to do after our two-hour hygiene training.
teaching/lesson-plan|Tomorrow I have 45 minutes with 7th graders about photosynthesis and nothing ready.|A substitute will teach my guitar group on Friday. Write down for her what happens when.
teaching/prior-knowledge|My Excel course bores half the people because they can already do the first part.|Connect my lesson on electricity to things ten-year-olds have seen at home.
teaching/scaffolding-learning|My students cannot write a lab report alone yet. Help them, then slowly stop.|New cooks need my notes for every sauce. Get them to work without the notes slowly.
teaching/worked-example|My daughter does not get percentages. Show her one from start to finish.|Students see the formula for chemical equations but do not know how to begin one.
teaching/retrieval-practice|I read my biology notes five times and still remember nothing at the exam.|Start each history lesson so pupils bring back last week's facts without opening their books.
teaching/spaced-repetition|I learn all the bones in one night and forget them in a week.|My language app shows new Japanese signs once and never brings them back.
teaching/interleaving|My pupils do 20 fraction additions in a row, then fail when the test has everything.|I practice only one tennis stroke for an hour. In matches I choose the wrong one.
teaching/formative-assessment|I find out only at the final exam that nobody understood gravity.|Give me something short for the end of class that shows what to repeat tomorrow.
teaching/summative-assessment|The first aid course ends on Friday. Create something that decides who gets the certificate.|I need the final exam for a whole year of geography, with grades.
teaching/misconception|Many of my pupils think summer comes because the Earth is closer to the Sun.|New programmers in my course believe a variable is like a math equation. Fix it.
teaching/differentiation|In my reading group some children read novels and others still spell out words. Prepare Tuesday.|Make this worksheet on angles work for both my fastest and my slowest pupils.
teaching/socratic-questioning|When I ask AI about my philosophy essay, it gives me solutions. Make me think.|My son wants homework answers in physics. Talk to him so he finds them himself.
teaching/cognitive-load|My video about taxes shows text, charts and speech all together, and viewers give up.|New pilots get 30 buttons explained in ten minutes and remember none. Change my training.
teaching/bloom-s-taxonomy|My questions about Romeo and Juliet only ask for facts. I want harder kinds too.|Check if my nursing exam tests more than memory, and sort the tasks by level.
teaching/flashcard|Turn my list of 80 Italian verbs into something I can flip through on the bus.|I need to learn the capitals of Africa. Make small question and answer pairs to print.
teaching/mnemonic|My pupils always mix up the planets from the Sun outwards. Help them keep it.|I forget which way to turn a screw. Give me something funny that sticks.
teaching/distractor|In my chemistry quiz everybody sees the right answer because the other three are silly.|Options B, C and D in this driving theory question are too easy to rule out.
teaching/metacognition|My students study for hours but never notice that their way of studying does not work.|After each math test, get my class to notice how they solved it.
teaching/project-based-learning|My 8th graders are bored with ecology chapters. Give them a month with the local river.|I want my coding class to spend the term building an app for the school canteen.
teaching/microlearning|Our shop staff have five minutes between customers. Teach them the new products somehow.|Turn my three-hour safety video into something drivers can do on their phone at a stop.
teaching/curriculum|We are opening a cooking school. Decide what students learn in each of the two years.|Our language school has 40 good lessons, but nobody knows what belongs in which year.
teaching/transfer|My students solve book problems about speed but cannot work out a real train trip.|After our communication training, managers do well in exercises but nothing changes at their desks.
teaching/comprehensible-input|I am a beginner in German and every podcast is either too hard or for babies.|Rewrite this news article so my A2 class understands most of it and still learns something.
teaching/classroom-management|My 6th graders walk around, shout and start late every time. I am a new teacher.|In my art lessons handing out paint takes ten minutes and ends in chaos.
teaching/warm-up-activity|My English class comes in sleepy at 8 am. Give me five minutes before the grammar.|I need something short to get my drama group ready before we rehearse.
teaching/gap-fill-exercise|Take this song and remove some words so my students can write them in.|I want my class to practice past tense verbs inside a story about a lost dog.
teaching/multiple-choice-question|I have 200 students and need a geology exam that a computer can grade.|After each chapter of my safety course, let people click the right answer from four.
teaching/icebreaker|Twenty strangers come to my photography workshop on Saturday and it is always silent at first.|Our online team has six new people. Give me something for the first ten minutes.
teaching/role-play|My medical students must learn to tell bad news. Let them try it on each other.|I have a job interview in English. Pretend to be the boss and talk with me.
teaching/concept-map|My pupils know the words cell, energy and oxygen but not how they belong together.|Turn my French Revolution notes into one picture with arrows and short words on them.
teaching/think-pair-share|When I ask about a poem, only two hands go up. The shy ones say nothing.|In my big lecture, let students discuss the question with a neighbor before anyone answers.
teaching/learning-management-system|Our college sends homework by email and keeps marks in Excel. Find us something better.|I train 300 bank employees online and cannot see who finished which course.
teaching/diagnostic-assessment|New students join my French school in September. Find out which group fits each one.|Before I start teaching fractions, find out where each child in my class has holes.
teaching/peer-assessment|I have 90 essays and no time. Let the students comment on each other's texts.|In my design course, students should give marks to the posters of their classmates.
teaching/flipped-classroom|I talk for the whole physics lesson and there is no time left for solving problems.|My adult students could read the theory on the train, so we only practice together.
teaching/direct-instruction|My pupils tried to discover commas on their own and are now confused. Just show them.|Write a script for showing new lab workers the pipette, me first, then together.
teaching/wait-time|I ask my class something and after one second I answer it myself.|My AI tutor gives the hint right after its question, so children never think.
teaching/mastery-learning|Half my class does not know multiplication and we already started division. Reorganize it.|In my piano app people jump to song ten before they can play song one.
teaching/growth-mindset|My daughter says she is just not a math person and gives up.|Rewrite my comments on failed tests so pupils believe they can still get better.
teaching/zone-of-proximal-development|My chess student is bored by easy puzzles and lost in hard ones without me.|Pick reading texts that my pupil can manage only when I help her a little.
teaching/backward-design|I have lots of fun activities for my history course, but they lead nowhere.|Nurses must handle an emergency alone by June. Build the training starting from that.
teaching/universal-design-for-learning|My class has a deaf boy, a girl with dyslexia and two newcomers. Prepare one lesson.|My online course is only long text and one written exam, which shuts many people out.
research/literature-review|I am starting a thesis on bilingual children. Write the chapter about what others already found.|Before we study city bees, tell us what scientists have written about them so far.
research/abstract|My article on river pollution has 30 pages. Write the short part that goes first.|The conference wants 200 words about my study of dog behavior by Friday.
research/peer-review|A journal asked me to judge a colleague's article on vaccines. Help me write my comments.|Read my article on ancient coins like a strict expert the journal would choose.
research/control-group|We gave 50 pupils a math game and they improved. My boss says that proves nothing.|I put fertilizer on all my tomatoes and they grew well. Plan it better next year.
research/placebo|In our herbal tea study, the other people get nothing and know it.|Half the people testing our pain cream should get something that only looks the same.
research/research-question|My thesis is about social media and teenagers, and my teacher says that is too wide.|We have money for one study on school lunches but no clear idea what to ask.
research/research-gap|I read 60 articles about remote work. Tell me what nobody has looked at.|The grant form asks why another study on back pain is needed. Write that part.
research/primary-source|My essay on the 1918 flu uses only Wikipedia and modern books. Find something from then.|For my article on a local factory, I want letters and records from the workers themselves.
research/study-limitations|I asked only 23 students from one school. Write the honest part of my discussion.|The reviewers say my article on meditation sounds too sure of itself. Add a paragraph.
research/preprint|I want scientists to read my AI article now, not after a year at the journal.|This virus article is all over the news, but no journal has accepted it yet.
research/bibliography|My thesis on Roman roads uses 70 books, and the last pages are a mess.|Collect all works mentioned in my article on whales and put them in APA style.
research/doi|Half of the web links in my article's sources are dead after two years.|I published my data on bird songs. Tell me how others can point to it forever.
research/randomized-controlled-trial|People chose themselves if they wanted our diet program, and now nobody trusts the result.|We want to know if text reminders make patients take their pills. Plan the strongest study.
research/double-blind-study|Our doctors know who got the new allergy pill and it changes how they judge patients.|Test two wines so that neither the guests nor the waiters know which is which.
research/systematic-review|I picked ten articles on school uniforms that I liked. My professor wants something serious.|Our hospital needs to know everything published about hand washing, with clear steps for the search.
research/meta-analysis|Nine small studies on vitamin D give different numbers. Give me one overall answer.|Put the results of all these experiments about class size together with proper statistics.
research/effect-size|Our new lessons gave significantly better scores, but nobody can say if it is a lot.|With 50,000 users every small change in our app looks important. Show me which ones matter.
research/null-hypothesis|I will test if plants grow better with music. Write what I assume at the start.|Explain what exactly my statistics test rejected when I compared two teaching methods.
research/independent-variable|In my coffee experiment I changed the dose, time and cup, and now I am confused.|For the school science fair, tell my son what he should change in his paper planes.
research/primary-outcome|Our back pain study measures 15 things, and people argue about whether the treatment worked.|Before we test the new walking program, choose what will decide if it was a success.
research/longitudinal-study|Show how reading skills change in the same children from age 6 to 16.|We asked retired people about loneliness once. Plan how to follow them for ten years.
research/observational-study|We cannot tell people to smoke, but we want to know what smoking does to sleep.|I want to learn how children share toys on a playground without telling them anything.
research/qualitative-research|Our survey says 60 percent dislike the new hospital. I want to hear their stories.|I want to understand how refugees feel in their first year here, not count them.
research/inclusion-criteria|For our knee study, half of the people who came were too young or had surgery.|I am reviewing articles on online learning. Tell me which ones I should take in.
research/reproducibility|I ran my climate analysis again on a new laptop and got different numbers.|A reader asked for the code behind my article on housing prices. Get everything ready.
research/likert-scale|My office survey only has yes and no. I want to see how strongly people feel.|Write ten sentences about stress for nurses, with five boxes from no to yes for each.
research/statistical-power|We tested the new headache pill on 12 people and found nothing. Maybe we missed something.|My professor asks why I want 200 mice and not 20. Help me explain.
research/publication-bias|Every article I find says this supplement works. I wonder where the failed studies are.|My overview of brain training looks too positive because journals like good news. Check for that.
research/preregistration|People say we changed our goal after we saw the data. Avoid that next time.|Before the first person joins our memory experiment, put our plan online with a date.
research/p-hacking|My colleague tried 30 comparisons of the survey data and reported the one that worked.|I keep removing people from my data until the result looks good. My teacher is worried.
making/microcontroller|I want a plant pot that waters itself, but a whole computer inside seems too much.|Choose the small brain for my homemade weather station that runs on a battery.
making/breadboard|I want to try a small amplifier today and take it apart again tomorrow.|My students should build a blinking light in one lesson, with no hot tools.
making/resistor|My red light died after a second on the 9 volt battery. Save the next one.|Too much current goes into the base of my transistor. Tell me what to put there.
making/sensor|My greenhouse fan should start when it gets too hot, but it cannot know that now.|I want my trash can to open when a hand comes near it.
making/soldering|The wire fell off my headphone plug. Teach me to attach it so it stays.|My first homemade circuit board has ugly gray balls on the pins and does not work.
making/schematic|I built a door alarm and want to send others a clear drawing of it.|This photo of my guitar pedal's wires is a mess. Draw it so an engineer understands.
making/short-circuit|When I plug in my homemade lamp, the fuse goes off at once.|Water dropped on my toy's electronics, there was a spark and the battery got hot.
making/servo-motor|My robot arm should stop at exactly 45 degrees, but it just keeps spinning.|I want my model plane's tail flap to move a bit left and right.
making/filament|My 3D printer makes strings and popping sounds since the spool stood in a damp room.|I want to print a flexible phone case. Tell me what to load into the printer.
making/stringing|My printed dragon has a beard of fine hairs between its legs.|The two halves of my phone stand come out with cobwebs in the gap.
making/infill|My printed door stop is hollow and broke when somebody stepped on it.|My 3D printed chess pieces take nine hours and use lots of plastic on the inside.
making/layer-height|You can see steps like stairs on the face of my printed figure.|My printed flower pot takes 14 hours. It can look rough, just make it quicker.
making/bed-adhesion|The corners of my printed box lift up from the plate after an hour.|My printer makes a ball of plastic spaghetti because the first lines come loose.
making/support-structure|My printed dragon has open wings, and they come out as a mess of hanging threads.|I spend an hour cutting extra plastic off my printed helmet. Change the settings.
making/overhang|I am designing a printed wall shelf with a part that sticks out, and it droops.|Change my mushroom model so the wide cap prints without anything under it.
making/print-orientation|The plastic clip from my 3D machine snaps along the lines when I bend it.|Lay this vase stand on the machine's plate so its nice side stays smooth.
making/slicer|I downloaded a model of a cup, but my 3D printer cannot open the file.|I got a 3D printer. Suggest a program to use between the design and the machine.
making/clearance|I printed a hinge in one piece and it came out stuck solid.|The wooden drawer I made is exactly as wide as the hole and will not slide.
making/gear-ratio|My winch spins fast but cannot lift. I have wheels with 12 and 60 teeth.|My bike is too hard to pedal uphill. Tell me which chain wheels to change to.
making/torque|My robot's wheels stop turning when it goes up a ramp.|I always screw the bolts on my car wheel too tight. Give me a number.
making/parametric-model|I sell printed phone stands and must redraw everything for each new phone size.|Design a shelf bracket where I type the board thickness and the rest adjusts.
making/bill-of-materials|I want to build ten of these bird houses and always forget some screws.|Go through my drone design and give me a table I can send to the shop.
making/pull-up-resistor|My door switch works when closed, but when open the Arduino reads nonsense.|My reset pin hangs in the air and the board restarts when I touch the table.
making/pulse-width-modulation|My computer fan only knows on and off. Run it at half speed from the Arduino.|My LED strip should fade like breathing, but the pin gives only 0 or 5 volts.
making/common-ground|My LED strip has its own power supply and flickers wildly when the Arduino controls it.|Two boards send data to each other, each with its own battery, and only garbage arrives.
making/motor-driver|I connected a toy car's wheels directly to the Raspberry Pi and now it is dead.|My robot should go forward and backward, but the board's pins are too weak for that.
making/voltage-divider|I want to measure my 12 volt battery with an Arduino that takes only 5 volts.|My sensor sends 5 volts but the ESP32 allows 3.3. I have a box of resistors.
making/interrupt|My bike computer misses wheel turns while it is drawing on the display.|My board sits in a long delay and ignores the emergency stop.
making/decoupling-capacitor|My homemade board reads wrong values each time the radio module starts sending.|Check my circuit board design, the chips are far from the battery and behave strangely.
making/flyback-diode|Each time my Arduino turns off the relay, the board resets or something burns.|My board controls a water valve with a coil. Protect the electronics when it closes.
making/i2c-bus|I have a display, a clock and a thermometer but only two free pins.|Two identical temperature chips on the same two wires answer at once. Fix it.
interior/floor-plan|We are buying a flat and I cannot imagine the rooms. Draw it from my measurements.|I need a drawing of our office with doors and windows to show the movers.
interior/open-plan-layout|I cook alone behind a closed door while my family sits in the next room.|Our small dentist office has many tiny rooms and dark walls. Make it one bright space.
interior/task-lighting|My eyes hurt when I sew in the evening, though the ceiling lamp is on.|There is a shadow over my desk exactly where I write. Suggest something.
interior/dimmer|The lamp over our dining table is great for homework but too strong for dinner.|In my home cinema the lights are either on or off. I want something in between.
interior/load-bearing-wall|We want a wide opening between the hall and the kitchen. Check if that is dangerous.|The builder knocked out part of the ground floor and now there are cracks upstairs.
interior/drywall|I want to split the kids' room into two quickly, without bricks and wet work.|The door handle made a hole in my hollow office partition. Help me repair it.
interior/grout|The lines between my shower tiles are black and crumbling. Tell me what to do.|I laid new tiles in the hall yesterday. Tell me how to finish the gaps.
interior/baseboard|After we laid the new wooden floor, there is an ugly gap along all the walls.|The vacuum cleaner leaves black marks on the bottom of my white walls.
interior/primer|My new plaster soaks up the paint and the wall looks full of spots.|I want to paint shiny old kitchen doors, but the paint peels off after a week.
interior/accent-wall|My office is all white and boring in video calls. Change only the part behind me.|I bought two rolls of wild jungle paper. It is too much for the whole room.
interior/kitchen-island|The room where I cook is big and empty in the middle. Use that space.|I want to chop vegetables facing my family. We have lots of floor space.
interior/built-in-furniture|There is a strange space under our stairs where no normal closet fits.|My bedroom has a crooked wall and dust collects around the wardrobe. Find something that fits.
interior/backsplash|Oil from the pan leaves stains on the paint behind my stove.|The part between my worktop and the upper cabinets looks naked and gets dirty.
interior/ambient-lighting|My living room has only one reading lamp, and the rest is dark at night.|Our clinic waiting room has bright spots and dark corners. Make it even and soft.
interior/color-temperature|I bought new bulbs and my dining room now looks blue like a hospital.|The two lamps in my office look different, one is yellow and one is white.
interior/clearance-room|When someone sits at our dining table, nobody can get behind the chair.|I want a bigger bed, but the closet door may hit it. Check my measurements.
interior/traffic-flow|Everybody has to walk around the sofa and through the kitchen to reach the balcony.|In my small shop people bump into each other near the door. Move the shelves.
interior/zoning|My son sleeps, plays and does homework in one messy room. Organize it without walls.|I work, eat and sleep in the same 30 square meters and never feel off work.
interior/work-triangle|I walk across the whole room with wet vegetables to get to the stove.|Check my new kitchen drawing, the fridge is in the hall, far from the sink.
interior/veneer|The top of my old cabinet peels off like paper, and there is cheap board below.|I want doors that look like oak, but solid oak is too expensive.
interior/mdf|I am building painted cabinet doors with no wood grain showing. Suggest a board.|My painted bathroom shelf got wet and swelled up like bread. It is some pressed board.
interior/paint-sheen|My new black wall shines and shows every bump. I wanted it flat.|The kids touch the kitchen wall all day. It should wipe clean but not look plastic.
interior/60-30-10-rule|My living room has equal amounts of blue, orange and gray, and it looks restless.|I love bright yellow. Show how much to use beside white and gray.
interior/mid-century-modern|I inherited a teak sideboard with thin legs from the fifties. Design a room around it.|Make our hotel lobby look like an elegant American home from the early 1960s.
interior/scandinavian-style|My flat is dark and full of heavy furniture. I want it like homes in Denmark.|Design a small cafe with white walls, pale wood and wool blankets, nothing extra.
interior/punch-list|We get our new flat on Friday and I noticed scratches and a loose handle.|The renovation is almost done, but small things are wrong everywhere. I still owe them money.
interior/rough-in|The plumber comes before the bathroom walls are closed. Plan what he must do.|I want a socket and water for a future dishwasher. Plan when builders do it.
interior/color-rendering-index|My clothes look brown in the closet and dark blue outside. Suggest another bulb.|In my painting studio the reds look dull under the new LED lights.
interior/thermal-bridge|Mold keeps growing in one line where our balcony meets the living room wall.|We insulated the house, but the infrared camera shows a bright stripe around the windows.
interior/wainscoting|Chairs keep scratching the lower half of our dining room walls. I want something elegant there.|Give our plain bathroom an old English look with wood panels up to the waist.
cooking/simmer|My tomato sauce splashes all over the stove and burns at the bottom.|The chicken for my broth gets tough and the liquid cloudy because it bubbles so hard.
cooking/saut|My mushrooms end up gray and wet in the pan. I want them golden in minutes.|Write the first step of my risotto recipe, where onion and garlic go into the butter.
cooking/dice|The potatoes in my salad are all different sizes, some raw and some mushy.|Tell my kitchen helper how to cut the mango for the salsa so it looks neat.
cooking/marinade|I grill tofu tonight and it tastes like nothing inside. I have soy sauce and time.|Give me something to put the pork in overnight before the barbecue.
cooking/searing|My tuna is gray all through. I want a brown crust and a raw middle.|The beef for my stew looks pale. Do something before the liquid goes in.
cooking/al-dente|The rice noodles in my salad turn to mush. I want some bite left.|My lasagna sheets fall apart after baking. Tell me how long to boil them first.
cooking/seasoning|My lentil stew is healthy but tastes like water. I have a full spice shelf.|Tell me when and how much salt and pepper to add to homemade burgers.
cooking/internal-temperature|I am afraid my turkey is still raw in the center. The outside looks perfect.|My salmon is dry every time. Tell me the number when I should take it out.
cooking/kneading|My pizza dough tears when I stretch it. Maybe I did not work it enough.|My arms hurt after ten minutes with the bread dough. Tell me when I can stop.
cooking/ingredient-substitution|My guest cannot have milk, but the pancake recipe needs it.|The curry recipe wants fish sauce and lemongrass, and my village shop has neither.
cooking/yield|My cookie recipe does not say how many come out, and I need 60 for school.|My cafe needs to know how many bowls one pot of this soup gives.
cooking/batch-cooking|I have a baby coming and want the freezer full of dinners by next month.|I only have time in the kitchen on Sundays, and by Wednesday we order pizza.
cooking/mise-en-place|My stir-fry burns while I am still looking for the soy sauce and cutting peppers.|Write how my restaurant cooks should set up their stations before the first guests come.
cooking/blanching|I want to freeze beans from the garden, but last year they turned brown and soft.|Peeling 30 tomatoes for sauce takes forever with a knife. Use hot water somehow.
cooking/deglazing|After frying pork chops, brown stuff sticks to my pan and I just wash it away.|I have white wine and a pan with dark bits from the onions. Use both.
cooking/reduction|I have two liters of weak beef stock and want a strong, shiny sauce without flour.|My balsamic vinegar is thin and sharp. I want it like syrup for the strawberries.
cooking/roux|My mac and cheese sauce is thin like milk. I have butter and flour.|My gumbo is pale and watery. I want it dark, thick and nutty from the start.
cooking/folding|My sponge cake comes out flat because I stir the flour into the eggs too hard.|I beat the whipped cream into the mango puree and it lost all its fluff.
cooking/braising|I have lamb legs, some wine and a heavy pot with a lid. Plan the afternoon.|My beef cheeks were like rubber after 20 minutes in the pan.
cooking/sous-vide|My chicken breast is always dry, and I have a pot that holds exactly 62 degrees.|How do restaurants get twenty steaks pink inside at the same moment?
cooking/proofing|My cinnamon rolls go straight from shaping into the oven and come out like stones.|My kitchen is cold in winter and the pizza dough stays small.
cooking/resting|I cut my roast duck right from the oven and juice ran all over the board.|Plan the last 20 minutes before I slice a big roast beef, so it stays juicy.
cooking/julienne|My spring rolls look rough because the peppers and cucumber are in thick chunks.|The chef wants the vegetables for the garnish like matches, and mine look like fingers.
cooking/brine|My turkey breast is always like paper. I have a big bucket, salt and a day.|I want to make my own pickles, but not with vinegar. Give me the liquid.
cooking/caramelization|The sugar for my flan goes from white to black and bitter in seconds.|I want my roasted pears golden brown and sweet from their own sugar.
cooking/flavor-profile|I want to invent an ice cream that tastes like a Thai curry. Plan it.|Describe how our new coffee tastes and smells for the label on the bag.
cooking/maillard-reaction|My burgers come out gray and taste boiled. Explain what goes wrong in the pan.|Tell me why toast tastes so much better than bread, for my science blog.
cooking/emulsion|My homemade mayonnaise turned into yellow oil with lumps.|The hollandaise for my eggs split just before the guests arrived. Save it.
cooking/baker-s-percentage|Compare my sourdough recipe with three others that all use different amounts of flour.|My pizzeria makes a different amount of dough each day, and the salt is never right.
cooking/tempering|The chocolate on my strawberries stays soft and gets white spots.|I make pralines at home, and they do not snap or shine like in the shop.
cooking/carryover-cooking|My prime rib came out at the right number, but it was gray ten minutes later.|My scrambled eggs are perfect in the pan and dry on the plate.
fitness/sets-and-reps|My plan just says push-ups and squats, but not how many or how often.|Write my dumbbell workout so I know exactly what to count.
fitness/warm-up|I play football on Sunday mornings and pull a muscle in the first ten minutes.|I go straight from my office chair to heavy squats, and my knees feel stiff.
fitness/cool-down|After a hard run I stop at my door at once and feel dizzy.|My spinning class ends at full speed and everybody just leaves. Plan a better ending.
fitness/compound-exercise|I do curls, calf raises and leg extensions for two hours. Replace them with fewer moves.|I am a busy father with one barbell and 30 minutes. Pick moves that train everything.
fitness/bodyweight-training|I live in a hotel for a month and want to stay strong in my room.|Give our prison group strength exercises, we have no equipment at all.
fitness/range-of-motion|After my shoulder injury I cannot lift my arm above my head.|My friend does pull-ups only halfway and says he can do 20.
fitness/personal-best|My app should celebrate when somebody lifts more than they ever did before.|I ran 10 km in 52:10 last year. Help me beat that in May.
fitness/cadence|My knees hurt because I take long, slow, heavy steps when I run.|On my bike I push a hard gear slowly. Tell me how fast to pedal.
fitness/interval-training|I have 20 minutes on the rowing machine and always row at the same boring speed.|I want to swim faster, but I only do long slow lengths.
fitness/rest-interval|I look at my phone between bench press rounds and never know when to start again.|My gym app should tell me how long to sit before the next heavy deadlift.
fitness/training-split|I do chest every day and my legs never. Organize my four gym days.|I can lift only Monday, Wednesday and Friday. Tell me which muscles go on which day.
fitness/circuit-training|I have 12 kids and six stations in a hall. Keep everybody moving for 30 minutes.|I want to sweat at home for 25 minutes, going from one exercise to the next.
fitness/progressive-overload|I have lifted the same 40 kilos for a year and nothing changes.|My grandmother does ten chair squats a day easily now. Tell her what comes next.
fitness/one-rep-max|I can bench 80 kilos five times. Tell me the most I could do once.|My program says to lift 75 percent, but I do not know of what.
fitness/rpe|I slept badly and the weights in my plan feel much heavier today. Adjust it.|I have no watch. Let me note after each run how tough it was.
fitness/deload|After eight hard weeks of lifting, my joints ache and my numbers are falling.|Add an easy week to my powerlifting plan so I do not break down.
fitness/hypertrophy|My arms are strong but still thin. Change my gym plan so they get bigger.|I only lift very heavy singles and my chest does not grow.
fitness/superset|I waste time sitting between biceps and triceps exercises. Put them together somehow.|My lunch break is 30 minutes. Pair my rows with my bench press.
fitness/training-volume|I do 30 hard rounds for chest every week and it only gets more tired.|Compare how much work my legs and my back really get in this gym log.
fitness/heart-rate-zones|My watch shows 165 beats on easy jogs. Check if that is too much.|Tell me at what pulse to cycle on easy days and on hard days.
fitness/tempo-run|My half marathon plan has slow jogs and sprints, but nothing long and fairly fast.|I am fast over 5 km, but cannot hold a strong even speed for longer.
fitness/taper|My marathon is in two weeks and I still run 80 km a week.|I swim my hardest the day before a competition and arrive with heavy arms.
fitness/negative-split|I always start the 10 km too fast and walk at the end. Plan my kilometers.|I want to overtake people in the last half of the marathon, not be overtaken.
fitness/vo2-max|My watch says 38 and calls it poor. Tell me which training raises that number.|My lungs seem to be the limit when I climb hard on the bike.
fitness/doms|I did lunges on Monday, and on Wednesday I can hardly walk down the stairs.|New gym clients panic when they feel sore on the second day. Write them something.
fitness/active-recovery|The day after a hard football match I lie on the sofa and feel stiff.|Fill the easy minutes between my sprints with something better than standing still.
fitness/periodization|My judo championship is in October and I train the same way all year.|Our rowing team has nine months until the big race. Divide the time sensibly.
fitness/lactate-threshold|I cycle fine at 230 watts, but at 250 my legs burn and I soon stop.|Find the fastest speed I can hold for an hour, for my half marathon plan.
fitness/reps-in-reserve|I lift until I fail on every round and I am destroyed for days.|My coach says to stop before I have to, but I never know how early.
fitness/eccentric-phase|I pull myself up on the bar and then just drop down. Get more from it.|My Achilles tendon hurts, and the therapist wants me to lower my heel slowly.
`;
export const SITUATIONS = new Map(LINES.trim().split("\n").map((l) => { const [id, ...list] = l.split("|"); return [id, list]; }));

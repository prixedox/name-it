// Term|example|how to remember it.
export default `
Training data|To recognize cats, a program is first shown thousands of pictures marked cat or not cat.|A dog that was trained only to sit will not know how to roll over.
Test set|A bank hides 1,000 old loans from the model and uses them once, at the very end, to see how good it is.|It is the final exam: the questions stay in a closed envelope until the last day.
Overfitting|A student learns last year's answers by heart and fails when the teacher changes the numbers.|A suit cut so closely to one body that nobody else can wear it.
Underfitting|A model that guesses the price of a flat only from the number of rooms is wrong for nearly every flat, old or new.|One straight line drawn through points that clearly make a curve.
Data labeling|Some website checks ask you to click all pictures with a traffic light, and such clicks can help teach a computer.|Like writing names on jam jars: later anybody can learn which jar is plum.
Accuracy|A plant app names 90 of 100 flowers correctly, so it scores 90 %.|Count the ticks on the exam paper and divide by the number of questions.
False positive|A good email from your bank lands in the spam folder.|The boy who cried wolf when there was no wolf.
False negative|A smoke detector stays silent while the kitchen is burning.|The guard dog sleeps while the thief walks in.
Neural network|A program that reads handwritten postcodes on letters can be built from layers of tiny calculators.|The idea was loosely inspired by nerve cells in the brain, which also pass signals to each other.
Decision tree|Is it raining? Yes. Is it windy? Yes. Then take a raincoat, not an umbrella.|Turn it upside down: one trunk at the start, a branch for each answer, a result in every leaf.
Supervised learning|A program sees 10,000 old flats together with their selling prices, then guesses the price of a new one.|A teacher stands next to the pupil and shows the right answer every time.
Validation set|A cook tries three soups on friends, picks the best one, and only then serves it to the judges.|The dress rehearsal: you may still change things, the premiere comes later.
Feature engineering|From the time of a payment you make a new column: was it between midnight and 5 in the morning?|A cook washes, peels and cuts the vegetables before they go into the pot.
Confusion matrix|A table shows that the app called 45 of 50 cats cat and 5 dog, and 8 of 50 dogs cat.|It shows exactly where the model gets confused.
Precision|A filter puts 100 emails into spam and 95 of them really are spam, so the score is 95 %.|The archer who shoots only when sure: few arrows, but nearly all in the target.
Recall|There are 40 bad apples in the crate and the sorter finds 36, so the score is 90 %.|A fishing net with small holes: nearly every fish is caught, and some old boots too.
Class imbalance|A model for a rare illness sees 9,900 healthy people and only 100 ill ones.|A seesaw with an elephant on one side and a mouse on the other.
Cross-validation|800 patients are split into five groups of 160. Five times, one group is the exam and the other four teach.|Five players take turns in goal, so one lucky goalkeeper does not decide everything.
Clustering|A shop gives the computer 5,000 receipts, and it finds three kinds of shoppers that nobody had named.|Stars in the night sky: your eye sees groups, though nobody drew any borders.
Loss function|For flat prices, the formula can square every miss and take the average, so big misses hurt most.|Warmer, colder: the children's game where one word tells you how far away you are.
Learning rate|You turn the shower tap a little at a time. Big turns jump from ice cold to burning hot.|Parking a car: big turns of the wheel miss the space, tiny ones take all evening.
Hyperparameter|You set the oven to 180 degrees before baking. The cake does not choose it.|Hyper is Greek for above: it stands above the numbers that the model learns by itself.
Data augmentation|One photo of a cat becomes six: mirrored, turned, cropped, darker, brighter and blurred.|To augment means to make bigger: one photo puts on six costumes.
Model drift|A model that learned how people shop before 2020 was suddenly wrong when the pandemic came.|A boat without an anchor: nobody moves it, yet after an hour it is somewhere else.
Decision threshold|The bank stops a payment only when the risk score is above 0.8.|A threshold is also a doorstep: on one side you are out, on the other you are in.
Reinforcement learning|A program plays millions of games of chess against itself and is rewarded only for winning.|To reinforce means to make stronger: each reward makes the good move stronger.
Gradient descent|The program guesses a line, sees that a steeper one is less wrong, tilts it a little, and repeats 1,000 times.|Walk down a hill in fog: feel with your foot where it falls, and take one step.
Regularization|A model with 200 inputs must pay for each one it uses, so it keeps only the 12 that really help.|Luggage fees: when each kilo costs money, you pack only what you need.
Target leakage|A model predicts who is ill from a table with the column: takes medicine for this illness.|The exam is easy when the answers shine through the paper.
Gradient boosting|For a flat, the first tree says 5 million, the second adds 400,000 for the view, the third takes 100,000 off for the loud street.|Golf: the first shot goes far, and each next one only covers the distance that is left.
Literature review|Before testing a new diet for cats, the team reads forty older studies and writes down what is known.|Literature here means everything written on a topic, not novels.
Abstract|Above a ten-page paper on bees stand 150 words: the question, the method, the result and what it means.|It comes from Latin for drawn away: the main points pulled out of the long text.
Peer review|Two chemists who did not work on the study read the paper and ask for one more test before it is printed.|A peer is an equal: your paper is read by people who do the same work as you.
Control group|Half of the tomato plants get the new fertilizer, and the other half get only water.|Without a second plant on the window sill, you cannot know if the music helped the first one.
Placebo|Both groups swallow the same white tablets, but in one group they are made only of sugar.|It is Latin for: I shall please.
Research question|Not just phones and children, but: do 12-year-olds sleep less when the phone is in the bedroom?|A torch with a narrow beam: it lights one corner well, not the whole cellar.
Research gap|Jana finds twenty studies on coffee and students, but none on coffee and people who bake at night.|The missing piece of a puzzle: all around it is done, and the hole shows its shape.
Primary source|The diary of Anne Frank itself, not a film about her life.|Primary comes from Latin primus, the first: first hand, not third hand.
Study limitations|At the end, the authors write: we asked only people from one city, and only in summer.|The small print that a good scientist prints in large letters.
Preprint|The paper Attention Is All You Need was on arXiv in June 2017, months before the conference in December.|Pre means before: the paper before it is printed in a journal.
Bibliography|The last two pages of Eva's thesis name 43 books and articles from A to Z.|Biblion is Greek for book and graphein for write: writing down the books.
DOI|On the first page of an article stands a code that starts with 10, and it works even after the journal moves its website.|Like the number stamped into a car: the owner changes, the number stays.
Randomized controlled trial|A coin decides for each of 400 patients: new tablet or old one. After 8 weeks the doctors compare.|The coin has no favourites, so the healthy ones do not all end up on one side.
Double-blind study|The boxes carry only codes such as A17. The key lies in a safe until the last patient is measured.|Two pairs of eyes are covered: those of the patient and those of the doctor.
Systematic review|The team searches three databases, finds 1,240 papers, and writes down why 1,208 of them were left out.|A police search line in a field: step by step, metre by metre, so that nothing is missed.
Meta-analysis|Eight studies with 50 patients each become one result from 400 patients.|Meta here means one level above: a study of studies.
Effect size|A new pill makes a cold 2 hours shorter out of 7 days. True, but who would notice?|Not: is there a fish? But: how long is the fish?
Null hypothesis|The starting claim is: the new fertilizer changes nothing, and the plants grow just as before.|Null means zero: zero difference, zero effect.
Independent variable|Eva gives four pots 0, 1, 2 and 3 cups of water a day and changes nothing else.|It depends on nobody but you: it is the knob your own hand turns.
Primary outcome|The plan says: what counts is blood pressure after 12 weeks. Weight and sleep are only extra.|Point at the target before you shoot, not after.
Longitudinal study|A Harvard study began to follow a group of men in 1938 and later added their families.|A film of the same people, not one photo.
Observational study|Researchers compare people who smoke with people who never did, and change nothing in their lives.|A bird watcher sits still in the bushes and does not move the nest.
Qualitative research|Twelve night nurses talk for an hour each about why they want to leave.|Quality, not quantity: what kind, not how many.
Inclusion criteria|Adults from 18 to 65 who sleep under 6 hours and take no sleeping pills may join.|The height line at the roller coaster: only if you are this tall may you ride.
Reproducibility|Petr downloads the data and the script, runs it, and gets the same 4.7 as in the paper.|A good recipe: the cake comes out the same in another kitchen.
Likert scale|My boss listens to me: the staff tick one of five boxes, from fully disagree to fully agree.|It is named after the American psychologist Rensis Likert, who described it in 1932.
Statistical power|With 20 patients, a trial had only a 3 in 10 chance to notice that the pill works.|A weak torch in a dark cellar: you see no cat, but the cat may still be there.
Publication bias|Five teams test a herbal tea. Four find nothing and stay silent, one finds an effect and gets into the journal.|People show photos of big fish. Nobody frames a photo of an empty net.
Preregistration|On 3 March the team puts its question, group size and test online. The first person is tested on 10 March.|Billiard players name the pocket before the shot, so a lucky ball does not count.
P-hacking|In a well known xkcd comic, twenty colors of jelly beans are tested for acne, and only green makes the news.|First shoot at the barn wall, then paint the target around the holes.
Semantic search|You ask the help page why is my bill so high, and it opens the article on extra data fees.|Semantics is about meaning: it looks at what you mean, not at the letters.
Multimodal model|You photograph the inside of your fridge, ask what can I cook, and get three recipes.|Multi means many, and a mode is a way to say something: picture, sound or text.
Open-weight model|A hospital downloads the model once and runs it in its own building, and no patient data go out.|The weights are the numbers the model has learned, and here the drawer with them is open.
Content moderation|A comment with a threat is held back, and a person decides if it may appear.|A moderator keeps a debate polite, and here somebody does it for every post.
Sentiment analysis|The hotel sees at once that guests love the breakfast and hate the lift.|Sentiment means feeling: the computer reads the mood, not the topic.
Speech-to-text|You dictate a message while your hands are in the dough, and the phone writes it.|The name shows the road: sound goes in, letters come out.
Top-k retrieval|Of 4,000 passages from the handbook, only the 5 nearest to the question go to the model.|The k is only a number you choose: with k = 3 you take the podium, gold, silver and bronze.
Query rewriting|After a chat about trains, the words and on Sunday? become: train Brno to Vienna, Sunday timetable.|An interpreter at the counter turns your mumbling into the words the clerk needs.
Metadata filter|Each passage carries a date and a country, and a question from Austria searches only the Austrian rules.|Metadata are data about data: the sticker on the box, not the things inside.
Cosine similarity|The score for dog and puppy comes out near 1, and for dog and invoice much lower.|Two arrows from one point: the smaller the angle, the nearer the score is to 1.
Time to first token|The first word appears after 0.6 seconds, although the whole answer takes 9.|Not how long the film is, but how long you wait until it starts.
Batch processing|All 50,000 reviews go in one file in the evening, and the results are there in the morning.|A batch is one tray of cookies: all go into the oven together.
Quantization|A model with 7 billion numbers needs about 14 GB at 16 bits each, and about 3.5 GB at 4 bits.|Round 3.14159 to 3.1: shorter to write and still good enough for most circles.
Knowledge graph|Google shows a box with a person's birth date, films and family, taken from billions of linked facts.|A graph here is not a chart: it is points joined by lines, like a metro map.
Microcontroller|The Arduino Uno board is built around one, the ATmega328P.|Micro means small, and it controls things: a very small boss for lights and motors.
Breadboard|Eva plugs in an LED, sees that it is the wrong way round, and turns it in two seconds.|Early radio hobbyists really built their circuits on wooden boards for cutting bread.
Resistor|The small part with colored rings next to an LED on a hobby circuit is one.|It resists the current, like a narrow piece in a water pipe.
Sensor|A shop door that opens by itself uses one to notice you.|It senses, like your skin or your eyes, but for a machine.
Soldering|Petr fixes headphones by joining the broken wire back to the plug with a hot iron.|Think of a tiny shiny volcano around each pin. That is how a good joint looks.
Schematic|The page in a repair manual with zigzag lines and battery symbols is one.|Like a metro map: it shows what is connected, not the true distances.
Short circuit|A coin between keys in a pocket touches both ends of a loose 9 V battery, and it gets hot.|The current takes the short way home and skips all the work.
Servo motor|In a model plane, it tilts the flaps on the wings to the exact angle you ask for.|The word comes from Latin servus, servant: you say the angle, it obeys.
Filament|A common spool holds 1 kg of PLA thread that is 1.75 mm thick.|It looks like thick fishing line on a spool.
Stringing|Hobby printers test it with two small towers and count the hairs between them.|Think of melted cheese that pulls strings when you lift a slice of pizza.
Infill|A decorative vase or figure often needs only 10 to 15 percent of plastic inside.|Like a honeycomb inside a chocolate bar: mostly air, but it holds.
Layer height|A 40 mm tall cube has 200 slices at 0.2 mm.|Think of a stack of paper: thin sheets make a smooth hill, thick boards make stairs.
Bed adhesion|Jana washes the plate with soap, and the box stays in place to the end.|The first layer must hold on like a sticker, or everything above it moves.
Support structure|A printed dragon comes with thin columns under its wings, and you snap them off.|Like the wooden frame under a stone bridge: needed while building, then taken away.
Overhang|The arms of a printed letter T are one. The arms of a letter Y are much easier to print.|Like a rock that sticks out over a path: nothing holds it from below.
Print orientation|A hook printed lying on its side is much stronger than the same hook printed standing.|Think of wood: it splits easily along the grain, not across it.
Slicer|Cura is a well-known free program of this kind.|It cuts the model like a loaf of bread, slice by slice.
Clearance|A 20 mm pin in a 20.4 mm hole has 0.2 mm of air on each side.|Two people cannot pass in a door exactly as wide as both. They need some air.
Gear ratio|On a bike, 48 teeth in front and 16 at the back turn the wheel 3 times per pedal turn.|Count the teeth: 36 to 12 is 3 to 1.
Torque|A longer wrench opens a tight nut more easily with the same hand.|Push a door near the hinge, then near the handle. The handle side is easy.
Parametric model|A box file asks for length, width and height, and draws the right box for you.|A parameter is a dial on the design: turn it, and the shape follows.
Bill of materials|The page in a furniture kit that says 8 screws, 4 legs and 1 board is a simple one.|Like the ingredient list of a recipe, but for a machine.
Pull-up resistor|An Arduino has one inside the chip for each pin, and one line of code switches it on.|A weak spring pulls the pin up. Your finger on the button easily pulls it down.
Pulse-width modulation|Many LED lamps are dimmed this way: they blink too fast for your eyes to see.|Flick a light switch very fast. The longer it stays on each time, the brighter the room looks.
Common ground|An LED strip with its own 5 V supply flickers until its minus wire also goes to the Arduino.|Two people can compare heights only if they stand on the same floor.
Motor driver|A small robot car has one board between the Arduino and its two wheels.|Your board gives the order, this part does the heavy lifting.
Voltage divider|Two equal resistors on a 9 V battery give 4.5 V in the middle.|It shares the voltage like a cake: the bigger resistor gets the bigger piece.
Interrupt|On an Arduino Uno, pins 2 and 3 can call a function the moment their signal changes.|Like a doorbell: you stop cooking, open the door, and go back to the stove.
Decoupling capacitor|Look at any circuit board: tiny parts sit close around every larger chip.|Like a glass of water on your desk: small, but you need not run to the kitchen for each sip.
Flyback diode|A relay with a single 1N4007 across its coil no longer kills the part that switches it.|A heavy train cannot stop at once. This is the side track where it rolls out.
I2C bus|Many small OLED displays for Arduino need only power and two signal wires, SDA and SCL.|One street with two lanes, and every house has its own number.
Simmer|Tomato sauce that goes blip now and then on a small flame is doing this.|Say it softly: small bubbles whisper, big bubbles shout.
Sauté|Mushrooms tossed in a hot pan with a spoon of butter for five minutes.|French for jumped: the pieces jump in the pan.
Dice|The small bacon cubes in a pea soup.|Each piece looks like a die from a board game.
Marinade|Tandoori chicken lies in yogurt and spices before it goes into the hot oven.|The word is related to the sea, mare in Latin. Picture a bath, not a shower.
Searing|A tuna steak that is brown outside after one minute and still red inside.|Hear the loud hiss when the meat meets the hot iron.
Al dente|Good spaghetti in Italy, where the middle still gives a small bite.|Italian for to the tooth: your tooth must still feel something.
Seasoning|A pinch of salt and a few drops of lemon wake up a flat soup.|The cook tastes, adds a pinch, and tastes again.
Internal temperature|Food safety agencies in the USA ask for 74 degrees Celsius in the middle of poultry.|The oven tells you about the air. Only the needle knows the middle.
Kneading|Pizza dough is pushed and folded on the table for ten minutes until it feels like an earlobe.|Push, fold, turn. It is a small workout for you and for the dough.
Ingredient substitution|Milk with a spoon of lemon juice takes the place of buttermilk in pancakes.|Like a player from the bench: another person, but the same position.
Yield|The line "makes 24 cookies" at the top of a recipe.|A field gives a harvest, a recipe gives 24 cookies.
Batch cooking|Jana makes a big pot of chilli and fills ten boxes for the freezer.|One messy kitchen, five quiet evenings.
Mise en place|In cooking shows, everything waits in small bowls before the pan gets hot.|French for put in place: every bowl in its place before the fire.
Blanching|Broccoli gets two minutes in boiling water, then a cold bath, and stays bright green.|Hot bath, cold bath, like after a sauna.
Deglazing|After the pork chops, a splash of wine goes into the hot pan and picks up all the taste.|The liquid cleans the pan and turns the dirt into dinner.
Reduction|Balsamic vinegar boiled down to a dark syrup for strawberries.|Water flies away, the taste stays in the pot.
Roux|White sauce for lasagne starts with butter and flour in a pot.|French for reddish brown, the color it takes when you cook it longer.
Folding|Chocolate mousse stays airy because the egg whites go in with slow turns of a spatula.|Cut down the middle, go under, lift over, as if you turn a page.
Braising|Beef bourguignon cooks for hours with red wine under a lid until a fork is enough.|First fire, then a long warm bath up to the knees.
Sous vide|Restaurants keep steaks at 54 degrees for hours and brown them only when a guest orders.|French for "under vacuum": the air is sucked out of the bag before it goes into the water.
Proofing|Pizza dough stands under a towel for an hour and doubles its size.|The yeast has to show that it is alive. The bubbles are the evidence.
Resting|A steak that stands for five minutes leaves a much smaller puddle on the plate.|After the hard work in the pan, the meat may sit down for five minutes.
Julienne|The thin carrot sticks in a Vietnamese banh mi sandwich.|Picture a box of matches made of carrots.
Brine|Feta cheese and olives are sold in it.|Think of the sea in a bowl: only water and salt.
Caramelization|The hard brown top of a creme brulee is sugar melted under a flame.|White sugar alone in a pan becomes brown caramel. The same happens to the sugar in food.
Flavor profile|Thai food is known for its balance of sour, salty, sweet and hot.|Like a portrait of the dish, drawn with taste instead of lines.
Maillard reaction|Bread crust, roasted coffee and grilled meat all get their brown color and smell from it.|Named after the French chemist Louis-Camille Maillard, who described it in the 1910s.
Emulsion|Mayonnaise is oil in tiny drops, held together with egg yolk.|Oil and water do not talk. The egg yolk holds hands with both.
Baker's percentage|500 g flour, 350 g water and 10 g salt are written as 100, 70 and 2.|Flour is the boss with 100. Everybody else is measured against it.
Tempering|A good chocolate bar breaks with a loud snap and shines.|Heat, cool, warm a little: the fat gets in line, like soldiers.
Carryover cooking|A big roast can climb some 5 degrees on the table with no fire at all.|The outside is still hot and passes its heat on to the middle.
Prompt engineering|Eva tries three versions of the same request on ten customer mails and keeps the best one.|An engineer builds, tests and improves. Here the machine part is a sentence.
Instruction|Translate this letter into Czech is one. The letter itself is not.|It is the verb of your prompt.
Ambiguity|Send it next Friday: this week or the week after?|One sign, two arrows: both readers follow it, and they end up in different places.
Brainstorming|A team fills a wall with 40 sticky notes and throws out nothing until the end.|Picture a storm of ideas: first let it rain, then collect the good drops.
Fact-checking|A magazine calls the museum to confirm the year before it prints the story.|One finger on the claim, one finger on the source.
Brain dump|Jan talks into the phone for five minutes on a walk and gets a clean list.|Turn the bag upside down on the table. Then sort what falls out.
Sycophancy|In April 2025, OpenAI took back a ChatGPT update because it flattered people too much.|Picture a servant who nods at everything the king says.
Self-critique|The model writes a poem, notes that line 3 has no rhythm, and rewrites line 3.|The writer puts on the teacher's glasses and takes the red pen.
Meta-prompting|Petr asks Claude to turn a loose wish into a clear request for an image model.|Meta means about itself: a prompt about a prompt.
Leading question|How much did you love our new menu?|It takes you by the hand and leads you to the answer.
Multimodal prompt|Eva sends a photo of a plant and asks why the leaves turn yellow.|Multi means many: eyes and ears, not only words.
Reasoning model|OpenAI o1 from 2024 pauses to think before it answers a maths problem.|The student who fills the scrap paper first and then writes one line.
Decision matrix|Jan gives three flats points for price, size and distance, and the cheapest one wins by two points.|A school report for your options, where some subjects count double.
Self-consistency|Five runs of a maths problem give 42, 42, 38, 42 and 42, so the answer is 42.|Ask five clocks. If four show noon, it is probably noon.
Lost in the middle|One important line among 100 pages of notes is missed, but the same line on page 1 is used.|You remember the first and the last song of a concert, but not number seven.
Floor plan|A flat advert shows a drawing from above with a 12 m2 bedroom, a 20 m2 living room and arcs for the doors.|Lift off the roof and look straight down on the floor.
Open-plan layout|In a loft you can stand at the cooker and see the dining table, the sofa and the front window.|The plan is open like a field: no fences between cooking, eating and sitting.
Task lighting|A desk lamp shines on the exercise book while the rest of the room stays half dark.|One lamp, one job: it lights the task and nothing else.
Dimmer|In a cinema the lights go down slowly before the film starts, not all at once.|Dim means not bright, and this knob makes the light dim.
Load-bearing wall|Before opening the kitchen, the builders put in a steel beam, because the bricks there held up the bedroom above.|It bears the load, like a person carrying the upstairs neighbours on their shoulders.
Drywall|You knock on an office wall and it sounds hollow, because behind the white board there is only air and a metal frame.|Brick walls need wet mortar and plaster. This one goes up dry.
Grout|In an old shower the tiles still look new, but the thin lines between them have turned grey.|Picture a white chocolate bar: the squares are tiles and this fills the lines between them.
Baseboard|After the laminate is down, a white wooden strip, 8 cm high, goes around the whole room at floor level.|A board at the base of the wall, like a sock between the floor and the leg.
Primer|Before the blue paint, the painter rolls a white coat on the new plaster so that it does not drink the color.|Prime means first: this coat goes on first.
Accent wall|Three walls of the living room are white, and the one behind the sofa has wallpaper with big leaves.|In speech one part of a word is louder. In this room one wall is louder.
Kitchen island|In a cooking show, the cook stands behind a block in the middle of the room and the guests sit on stools in front.|Land with water all around is an island. This is a worktop with floor all around.
Built-in furniture|The wardrobe reaches from wall to wall and up to the ceiling, with no gap for dust.|It is built into the room, like a drawer into a desk.
Backsplash|Between the worktop and the wall cabinets there is a strip of white tiles, 60 cm high, that you wipe clean after frying.|The water splashes, and this strip sends it back.
Ambient lighting|A big paper lamp on the ceiling lights the whole bedroom softly, but it is too weak for reading.|Ambient means all around: the light comes from everywhere and points at nothing.
Color temperature|The package of a bulb says 2700 K for warm white, and the one next to it says 4000 K for neutral white.|Heat a piece of iron: first it glows red, then yellow, then white. The number follows that glow.
Clearance (room)|Behind each dining chair you leave about 75 cm, so that a guest can push the chair back and stand up.|Clear the space: this is the part of the plan that must stay empty.
Traffic flow|Draw a line on the plan from the bed to the bathroom. If it goes around three pieces of furniture, move them.|Think of the hallway as a road and the chair in the middle as a parked car.
Zoning|In a one-room flat, a rug and a lamp mark the sitting corner, and an open shelf hides the bed.|A zoo has a place for lions and a place for birds. Your room can have the same without fences.
Work triangle|From the sink it is 1.5 m to the cooker, 2 m to the fridge, and 2 m between those two.|Three corners: cold, wet and hot. The cook walks the lines between them.
Veneer|The wardrobe door has real walnut on the outside, thinner than a coin, and pressed board inside.|A thin coat of good manners over a rough person is called a veneer too.
MDF|The white kitchen door is perfectly smooth, but where water got in at the bottom, it has swollen like bread.|The M is for medium, the D for density and the F for fibreboard.
Paint sheen|The same white is sold as matte for the ceiling, satin for the hallway and gloss for the doors.|Think of a tennis ball and a billiard ball in the same color: one is dull, the other shines.
60-30-10 rule|White walls and ceiling, a grey sofa with grey curtains, and only the cushions and one vase in orange.|Think of a suit: mostly jacket and trousers, some shirt, and a small bright tie.
Mid-century modern|The Eames lounge chair from 1956, with bent wood and black leather, is still sold today.|The name says when: the middle of the 20th century.
Scandinavian style|White walls, a pale birch table, a sheepskin on the chair and candles in the window.|Winters in the north are long and dark, so the rooms collect every bit of light.
Punch list|On the last visit Eva writes down: paint spots on the window, a missing handle, a loose socket. The builder signs the paper.|One popular story, not proven: a hole was punched next to each repaired fault.
Rough-in|Pipes and cables hang out of bare walls. There is no sink and no socket yet, only their future places.|It is the rough version of the bathroom: ugly, but everything is in its place.
Color rendering index|Under a cheap LED tube the meat and tomatoes look grey, and under a lamp marked 95 they look fresh and red.|Render means to show again: how well does the lamp show the colors again?
Thermal bridge|A concrete balcony goes through the insulated wall like a metal spoon through a warm cup, and the floor next to it is cold.|A bridge for heat: warmth walks over it from inside to outside.
Wainscoting|In a classic dining room, white wooden frames run around the walls up to the height of the chair backs.|The wall wears trousers: panels below, paint above.
Sets and reps|The trainer writes "squat 3 x 10": ten squats, a break, ten more, a break, and the last ten.|Climb the same stairs ten times, sit down, and do it again: the climbs are one number, the rounds the other.
Warm-up|Before a match, football players jog, skip and make short easy sprints on the grass for about 20 minutes.|A car engine on a cold morning also needs a few easy minutes.
Cool-down|After the finish line, the runners do not sit down. They walk and jog slowly for ten more minutes.|A plane does not stop in the air. It comes down slowly and rolls to the gate.
Compound exercise|In a squat the hips, knees and ankles bend together, and the legs, bottom and back all work.|A compound is a mix of several things. Here it is a mix of joints.
Bodyweight training|Push-ups, pull-ups and squats in the park need no weights at all.|The dumbbell is you, and you always carry it with you.
Range of motion|In a full pull-up you start with straight arms and finish with the chin above the bar, not halfway.|Think of a door: does it open only a little or all the way to the wall?
Personal best|Jana finished in place 412 and was still happy, because no earlier 10 km run of hers was so fast.|You race against one person only: yourself from last year.
Cadence|The running watch shows 170: that many times a foot touched the ground in one minute.|Play music with the same beat as your feet: the beat per minute is this number.
Interval training|On the track they run 400 m fast, walk for a minute, and repeat it eight times.|Traffic lights for runners: green, red, green, red.
Rest interval|The phone timer shows 2:00, and only then does Petr lift the heavy bar again.|The silence between two songs belongs to the concert too.
Training split|Monday push, Wednesday pull, Friday legs: each muscle group has its own day.|Split the body like a pizza and eat one part each day.
Circuit training|In the gym class there are eight stations. When the whistle blows, everybody moves to the next one.|A racing circuit is a closed track: you come back to the start and go round again.
Progressive overload|Week one 40 kg, week three 42.5 kg, week five 45 kg on the bar.|In the old Greek story, Milo carried a calf every day until it was a grown bull.
One-rep max|Jan can press 80 kg five times, 90 kg twice and 95 kg only a single time.|One lift and the tank is empty.
RPE|After the last squat the trainer asks: from 1 to 10, how hard was that? Eva says 8.|Your body is the measuring instrument, and it shows a number from 1 to 10.
Deload|Weeks one to four go up: 60, 62, 64, 66 kg. Week five drops to 50 kg on purpose.|Take load off the truck, and the springs come up again.
Hypertrophy|A bodybuilder trains so that the arms measure 40 cm instead of 36 cm.|Greek: hyper means over, trophe means food. The muscle is well fed and grows.
Superset|Ten arm curls, then at once ten arm extensions, then a break of 90 seconds.|Two buses hooked together with one stop at the end.
Training volume|Three rounds of ten squats with 50 kg are 1,500 kg moved in total.|How much water ran through the pipe, not how strong the stream was.
Heart rate zones|With a maximum of 190, the watch turns green between 114 and 133 beats, the range for long easy runs.|Gears in a car: each range of the engine is good for something else.
Tempo run|Ten minutes easy, 25 minutes at a speed where you can say only three or four words, ten minutes easy.|Tempo is speed in music: keep the same beat to the end.
Taper|Kilometres per week before the marathon: 60, 60, 40, 25, and then the race.|A candle that tapers gets thinner towards the top. So does the plan towards the race.
Negative split|At the 2018 Berlin Marathon the world record came from halves of 61:06 and 60:33 minutes.|The second time minus the first time is below zero, so negative is good here.
VO2 max|In the lab Petr runs faster and faster with a mask on the face, until the oxygen use stops rising.|V is volume, O2 is oxygen, max is the limit: the size of your engine.
DOMS|The first ski day is great. On the second morning, getting out of bed hurts.|The pain takes the slow train: it arrives a day or two after the training.
Active recovery|On Sunday Jan had a marathon. On Monday he does a slow 30-minute bike ride and nothing more.|Recovery with moving legs: you rest, but you do not sit.
Periodization|October to January long easy runs, February and March hills, April race speed, May the race.|The year is cut into periods, like a school day: each has its own subject.
Lactate threshold|A trained runner can hold this speed for about an hour. Ten seconds per km faster and it is over much sooner.|A sink with an open drain: a little more water from the tap, and it fills up.
Reps in reserve|You stop after eight, but you know that ten were possible. So two were left.|Fuel left in the tank when you park the car.
Eccentric phase|In a push-up it is the way down to the floor, slow and controlled.|The muscle is the brake of a car on a hill: it works while the car goes down.
Exposure|On the phone you tap on the dark face, and the whole picture gets brighter while the sky turns white.|Like a window blind: too closed and the room is black, too open and it is blinding white.
Aperture|At f/2 only the flower is sharp, at f/16 also the mountains behind it.|The pupil of your eye does the same: wide in the dark, tiny in the sun.
Shutter speed|At 1/1000 of a second the water drops hang in the air, at one second the waterfall looks like silk.|A door that opens and closes: the longer it is open, the more movement comes in.
Time-lapse|A flower opens in five seconds, although it took a whole morning.|A lapse is a gap: the camera sleeps between two photos.
Vector graphic|The same SVG file prints sharp on a pen and on the side of a truck.|A recipe instead of a photo of a cake: you can bake it in any size.
White balance|The camera has little pictures of a sun, a cloud and a light bulb, and with the wrong one the snow turns blue.|The camera asks: what is white here? Then it moves all the other colors with it.
Three-point lighting|A TV studio has one strong lamp on the left, a soft one on the right, and one behind the guest.|Three lamps, three jobs: show the face, soften the shadow, cut the person out of the background.
High-key lighting|Adverts for toothpaste and baby products: white background, bright faces, hardly any shadow.|Major key music sounds happy, and this light looks happy.
Tracking shot|The camera glides beside the runner, and the houses behind fly past.|Early film crews laid tracks like a small railway and pushed the camera along them.
Over-the-shoulder shot|In a film dialogue you see the detective's face, and at the edge the dark back of the suspect's head.|You stand behind somebody in a queue and look past their ear.
Image-to-image|A child's drawing of a dragon goes in, and a realistic dragon in the same pose comes out.|Do not describe the picture. Hand it over and say what to change.
Rack focus|The phone on the table is sharp, it rings, and then the frightened face behind it becomes sharp.|Your eye does it too: look at your finger, then at the wall behind it.
Tilt-shift|A real train station from a tower, blurred at the top and bottom, looks like a model railway.|The lens can tilt and it can shift, so the name is simply its two movements.
Crosshair|In Counter-Strike players choose the size, gap and color of the small cross they aim with.|Old telescopes had two fine threads crossed in the eyepiece, thin as hairs.
Collision detection|In Pong the game must notice the moment when the ball meets the paddle.|Two cars collide, and a detective checks if they really touched.
Frame rate|Most films show 24 pictures a second, while many games aim for 60.|Flip a paper flip book: the faster the pages pass, the smoother the figure runs.
Parry|In Sekiro you press block just as the enemy's sword arrives, and the enemy loses balance.|Fencers use this word when they push the other blade aside with their own.
Dodge roll|In Dark Souls you tumble under the dragon's tail and stand up behind it.|Picture a hedgehog that curls into a ball and rolls away from a fox.
Damage numbers|In Borderlands figures fly out of enemies with every bullet that lands.|Think of a taxi meter that jumps out of the monster with every blow.
Key rebinding|A French keyboard has other letters where W and A usually are, so players there change the walking keys.|A key is bound to an action like a dog to a post: untie it and tie it to another.
Charge attack|In Mega Man X you hold the fire button, the hero glows, and a big shot flies out.|Pull a bow string: the further back you pull, the harder the arrow hits.
Delta time|At 50 frames a second it is 0.02 s, so a car at 10 m per second moves 0.2 m in each frame.|Delta is the Greek letter that stands for a difference: here between two moments.
Raycast|A laser distance meter works like this: it points at a wall and answers 4.2 m.|Throw out a perfectly straight fishing line: it stops at the first thing it touches.
Linear interpolation|Between 10 and 50, a quarter of the way is 20 and half of the way is 30.|Linear means a straight line: walk along a rope between two posts and stop where you like.
Terminal velocity|A skydiver lying flat falls at about 200 km/h and does not get faster.|Terminal means final: it is the last speed, after which nothing more is added.
Hitstun|In Street Fighter the second punch lands because the victim is still shaking from the first.|Bump your elbow on a table edge: for a moment you can do nothing at all.
Lock-on|In Zelda: Ocarina of Time you press a button and circle around one enemy without losing sight of it.|Like a dog that has seen a sausage: whatever you do, its nose follows.
Friction|A hockey puck slides far on ice and stops after a metre on a carpet.|Rub your hands: the warmth you feel comes from this force.
Quick time event|In God of War you finish a big monster by pressing the buttons that appear on the screen.|It is an event, it needs you quickly, and the time is running: all in the name.
Fixed timestep|Unity counts physics every 0.02 s by default, however many pictures it draws.|A drummer keeps an equal beat, however unevenly the dancers move.
Active frames|A fast jab in a fighting game can often hurt for only 2 to 4 pictures.|Of the whole swing, only these pictures are awake. The rest is getting ready and going back.
Super armor|In fighting games a slow, heavy wrestler often walks through one punch and still grabs you.|A rhino does not stop for a snowball, although it feels it.
Boss fight|In Super Mario Bros. Bowser waits on a bridge at the end of the castle.|At work, too, the hardest talk is behind the last door, with the boss.
Experience points|Language apps such as Duolingo give them for each finished lesson.|The more you have lived through, the more you can do: here it is counted.
Hit points|In Pokémon a creature faints when its number falls to zero.|Count how many more hits a snowman survives before its head falls.
Power-up|In Pac-Man a big dot lets you eat the ghosts for a few seconds.|Your power goes up, as after a strong coffee, and then it wears off.
Critical hit|In Dungeons & Dragons a 20 on the twenty-sided die in an attack brings extra damage dice.|Once in a while your key fits the lock at the very first try, in the dark.
Grinding|In old role-playing games you walk in circles in the grass until enough monsters have come.|A pepper mill: you turn and turn, and only a little falls out.
Side quest|In Skyrim you can forget the dragons for weeks and help people in villages.|The main road leads to the castle. This is the path at its side with blackberries.
Status effect|In Pokémon a sleeping or poisoned creature carries its trouble through the fight.|Your status today: has a cold, moves slowly, five days left.
Matchmaking|Online chess sites pair you with somebody whose rating is close to yours.|A matchmaker brings two people together who fit, here for a fight and not a wedding.
Progression gating|In Super Metroid red doors open only when you shoot them with missiles.|A gate across the road: come back when you have the right key.
Fog of war|In StarCraft you send a scout, because the enemy base is hidden in the dark.|Soldiers use the phrase for not knowing what is happening around them in a battle.
Counterplay|In fighting games a block stops a punch, a throw beats the block, and a jump escapes the throw.|You play, I play against it. If I can only watch, it is missing.
Time to kill|With 100 health, 25 damage and a shot every 0.1 s, the fourth bullet ends it after 0.3 s.|Start the stopwatch at the first hit and stop it when the target falls.
Diminishing returns|The first slice of pizza is wonderful, the sixth is hardly a pleasure.|What comes back to you gets smaller each time, like the bounces of a ball.
Hub world|In Super Mario 64 you walk through the castle and jump into paintings to reach the levels.|The hub is the middle of a wheel, and every spoke leads to a level.
Difficulty spike|The third level of Battletoads, a very fast bike ride, stopped many players for good.|Draw the levels as a line: here it shoots up like the point of a nail.
Dynamic difficulty adjustment|In Left 4 Dead the game watches how stressed the team is and sends more or fewer zombies.|A good table tennis partner plays softer when you miss and harder when you win.
Output randomness|In XCOM a soldier with a 95 % chance to hit can still miss.|The dice come out last: your decision goes in, and luck decides what comes out.
Save scumming|In XCOM many players reload the game when a favourite soldier dies.|Like rolling the dice, looking, and saying: that one did not count.
Texture|The dirt block in Minecraft is a cube covered with a picture of 16 x 16 pixels.|Like wallpaper: the wall stays flat, but it looks like something else.
Sprite|Mario in the first Super Mario Bros. is a small flat picture moved over the level.|A sprite is also a small spirit, and this one floats in front of the background.
Heads-up display|A racing game shows speed, lap and position in the corners of the screen.|Fighter pilots see their data on glass in front of them and keep their heads up.
Skybox|In Half-Life 2 the far sky is a picture that you can never reach.|You sit inside a big box, and the sky is painted on the inside of its walls.
Post-processing|It is like a photo filter that runs 60 times a second over the whole game.|Post means after: the cook adds herbs when the soup is already done.
Concept art|Before the first Star Wars film, paintings showed the studio what the world could look like.|The concept is the idea. This is the idea with a pencil in its hand.
Lens flare|The 2009 film Star Trek is known for its many blue light streaks.|The light flares up between the pieces of glass and leaves a row of ghosts.
Ray tracing|In one version of Minecraft, light is computed this way, and a colored window paints the floor.|To trace is to follow a trail: here the trail of a light ray, back from the eye to the lamp.
Directional light|In a 3D garden scene, the shadows of the tree, the fence and the house all fall to the left.|It has only a direction and no place, like wind that blows everywhere at once.
Alpha channel|A PNG sticker shows the wall between its letters, while a JPG shows a white box.|Red, green, blue, and a fourth one, named after the Greek letter used in the formula for blending.
Emissive material|The bright lines on the suits in the film Tron: Legacy look like this in games.|To emit is to send out. This paint sends out light by itself.
Orthographic projection|The plan of a flat is drawn like this: a door is the same size in each room.|Imagine all sight lines parallel, like the teeth of a comb, instead of meeting in one eye.
Screen tearing|Turn fast in a shooter without vertical sync, and door frames look cut and shifted.|Tear a photo across and lay the halves back a little beside each other.
Nine-slice scaling|A speech bubble keeps its neat corners with two words and with two sentences.|Two cuts down and two cuts across make nine pieces, as on a noughts and crosses board.
Mipmap|A 1024 px brick image is also stored at 512, 256, 128 and so on, down to a single pixel.|MIP comes from the Latin words multum in parvo, much in little.
Subsurface scattering|Hold a torch behind your fingers, and their edges glow red.|Under the surface the light scatters, like people who enter a station and leave by different doors.
Overdraw|Grass made of see-through cards makes the computer paint the same spot again and again.|Paint a wall, hang a picture over it, then a poster over the picture: most of the paint was wasted.
Sound effect|The coin in Super Mario Bros. has a short two-note sound that many people know by heart.|Shake a sheet of metal behind a stage, and the effect is thunder.
Melody|Everybody can sing the tune of Happy Birthday without knowing one chord.|If you can whistle it, it is this. You cannot whistle a drum kit or a chord.
Mixing|At a concert a person at a big desk moves the sliders for voice, drums and guitar.|A cook who tastes: less salt, more lemon, until no ingredient shouts.
Crossfade|A DJ moves one slider, and the old record disappears under the new one.|Draw both volumes as lines: one goes down, one goes up, and they form an X.
Voice-over|In a nature documentary, a calm speaker tells us why the penguins are walking.|The voice lies over the picture like a blanket over a bed.
Panning|On some early Beatles stereo records the voices are on one side and the instruments on the other.|The word comes from panorama: you spread the sounds from left to right.
Text to speech|A navigation app says the names of streets that no actor has ever recorded.|The name is the way: text goes in on the left, speech comes out on the right.
Crescendo|Ravel's Boléro starts with a soft drum and grows for about a quarter of an hour.|It is the Italian word for growing.
Clipping|Somebody shouts into a phone, and the voice message turns into a harsh buzz.|Scissors clip a hedge flat at the top. Here they clip the wave.
Attenuation|An ice cream van is loud at your door and hardly heard three streets away.|Inside the word hides the Latin tenuis, thin: the sound gets thinner and thinner.
MIDI|A digital piano sends the computer the message: key 60, pressed with strength 90.|The paper roll of an old player piano: it holds holes for the keys, but no sound.
Stinger|In Metal Gear Solid a guard notices you, and a sharp short sound comes with the exclamation mark.|A wasp: very short, very sharp, and you notice it at once.
Time signature|A waltz counts to three, while most pop songs count to four.|It is signed at the start of the notes, like a small fraction: 3 over 4.
Sample rate|A music CD stores 44,100 measurements a second for each of its two channels.|A sample is one small taste of the sound. This tells how often you taste it.
Mastering|On a good album, you do not touch the volume between two songs.|The master is the one original from which all copies are made.
Key change|In Livin' on a Prayer the last chorus jumps up, and most people at the party cannot sing it any more.|The whole tune takes the lift to a higher floor and goes on dancing there.
ADSR envelope|A piano key gives a hard start and then fades, while an organ holds its tone until you let go.|Attack, decay, sustain, release: jump on the hill, slip a little, stay, slide down.
Voice stealing|On a digital piano with a small limit, old notes vanish when you hold the pedal and keep playing.|A bench with four seats: the fifth person arrives, and the quietest one has to get up.
Syncopation|In ragtime the left hand walks steadily, while the right hand puts its accents in between.|Tap your foot: the accent comes while the foot is in the air.
Mesh|A 3D ball in a game looks round, but up close it is many small flat faces joined together.|Think of a fishing net pulled tightly over a statue.
Extrusion|A flat floor plan becomes a building when you pull the walls up by 3 metres.|Think of toothpaste: the round opening gives the shape, and pushing gives the length.
Digital sculpting|An artist starts with a gray ball and uses brushes to pull out a nose and press in the eyes.|Think of hands in clay, only the clay is on the screen and has an undo button.
Rendering|A furniture shop shows a sofa that was never photographed. The computer made the picture from a 3D scene.|Think of a cook who gets all the ingredients and gives you back one finished plate.
Motion capture|Gollum in The Lord of the Rings films got his movements from an actor in a special suit.|The cameras catch the movement itself and leave the actor behind.
T-pose|When a game fails to load an animation, the character slides around with both arms stretched out like a scarecrow.|From the front, the body looks like a capital letter.
Subdivision surface|A cube with 6 faces is split into 24 and then 96 faces, and it starts to look like a ball.|Imagine cutting the corners off a block of wood, then cutting the new corners off, until it feels round.
Edge loop|A good 3D face has rings of edges around the eyes and the mouth, so that it can blink and speak.|Think of the rings on a striped sock: each one goes round the leg and meets itself.
Face normal|You import a house into a game and can see through one wall, because its flat side points inward.|In geometry, normal means at a right angle. Picture a nail standing straight up in a board.
Blend shape|A game character has saved forms for a smile, a closed eye and an open mouth, and mixes them while speaking.|Think of a dimmer switch, but it turns up a smile and not a lamp.
Forward kinematics|To make a puppet wave, you turn the upper arm first, then the lower arm, and the hand goes along.|The movement goes forward along the chain: shoulder, elbow, wrist, hand.
Animation curve|In the graph of a jumping ball, the line is round at the top and has a sharp corner at the floor.|Read it like a hill road: steep means fast, flat means slow.
Collision mesh|A detailed tree in a game stops you with one plain invisible cylinder around the trunk.|Think of a gift in a box: you see the bear, but your hand touches only the box.
Photogrammetry|A museum takes 200 photos around a vase, and visitors can then turn the vase on a website.|The parts are Greek: light, drawing and measuring. It measures from pictures.
Animation retargeting|One recorded wave is used for a giant and for a child, and the software adapts it to their arms.|The movement keeps its shape and only gets a new target body.
Gimbal lock|An airplane model points its nose straight up, and now two of its turning controls do the same thing.|A gimbal is a ring that can turn. When two rings lie in one plane, they act as one.
Instancing|A forest in a game has 5,000 pines, but the computer keeps one pine and a list of 5,000 places.|Think of a rubber stamp: you carve one tree and print it all over the page.
Protagonist|In the Harry Potter books, we follow Harry himself through every school year.|It comes from Greek and means the first actor.
Antagonist|Darth Vader hunts the rebels and stands in the way of Luke in Star Wars.|The start of the word is like anti: against.
Backstory|Batman lost his parents as a child, long before the night when the film begins.|It is the story that lies behind the first page.
Plot twist|In The Empire Strikes Back, Luke learns that his worst enemy is his father.|Picture a road that looks straight and suddenly bends the other way.
Flashback|In Ratatouille, a critic takes one bite and is a small child in the family kitchen again.|A flash of light, and you are back in the past.
Climax|At the end of the first Star Wars film, Luke has one last shot at the Death Star.|It comes from the Greek word for ladder. This is the top step.
Theme|Finding Nemo is about a lost fish, and also about a parent who must learn to let go.|Think of a song: verses change, but the same tune returns below them.
Trope|In many horror films, the phone has no signal exactly when somebody needs help.|Think of a ready-made building block that every writer has in the same box.
Story beat|Eva finds the letter. Eva reads it. Eva hides it as Petr walks in. Those are three separate moments of change.|Think of a drum: each hit moves the song one step on.
Subplot|A film about a bank robbery also follows two of the robbers as they slowly fall in love.|Sub means under: a smaller stream that flows beside the big river and joins it.
MacGuffin|In Pulp Fiction, people kill for a briefcase, and the audience never learns what is inside.|Alfred Hitchcock made the word popular. He explained it with a joke about a strange package on a train.
Deus ex machina|In The War of the Worlds, humans are losing until ordinary germs suddenly kill the invaders.|It is Latin for god from the machine: in Greek theatre, a crane lowered a god onto the stage.
Foil|Next to Doctor Watson, a normal and warm person, Sherlock Holmes looks even more brilliant and cold.|Jewelers put thin shiny metal behind a gem to make it sparkle more.
Dramatic irony|Romeo believes that Juliet is dead. We know that she only sleeps, and we cannot tell him.|Think of children at a puppet show who shout: it is behind you!
Hero's journey|In Star Wars, Luke leaves the farm, learns from an old teacher, faces Vader and is a different person at the end.|Draw a circle: out through the front door, down into danger, and back to the same door.
Breaking the fourth wall|Deadpool stops in the middle of a fight and makes a joke directly to the cinema audience.|A stage room has three real sides. The missing one is the open side toward the audience.
In medias res|The Odyssey begins when Odysseus has already been away for many years, and he tells the earlier adventures later.|It is Latin for into the middle of things.
Denouement|In The Lord of the Rings, the ring is destroyed, and then the hobbits travel home and say goodbye.|It comes from French and means untying: the knots of the story come loose.
Retcon|Sherlock Holmes seemed to die at a waterfall, and years later the author explained that he had survived.|It is short for retroactive continuity: a repair of the past, made later.
Checkbox|An online form has a small square next to: I agree to the terms.|It is the square on a paper form that you mark with a pen.
Text field|On a sign-up page, you click into the empty box under Your name and type.|Think of the empty line on a paper form, where the pen goes.
Search bar|The start page of Google is almost empty: a logo and one long box in the middle.|Look for the long box with the small magnifying glass.
Avatar|In a chat app, a small round photo of Jana stands beside each message from Jana.|The word is from Sanskrit, where a god comes down to earth in another body. Here you enter the app as a small picture.
Date picker|On a hotel site, you click on arrival, a small month opens, and you click on the 14th.|You pick a day like a cherry from a calendar.
Sidebar|In many mail programs, a column on the left lists Inbox, Sent and Trash all the time.|Think of a shelf on the wall beside your desk: always there, always in reach.
Footer|You scroll to the very end of a shop page and find opening hours, contact and terms.|The page has a head at the top and feet at the bottom.
Range slider|On a flat rental site, you drag two round handles to set the rent between 10,000 and 18,000.|Think of the volume control on an old radio, pushed left or right.
Chip|After you type an address in Gmail, the name turns into a small rounded label with a cross.|Think of a small round token on a game table that you can put down and take away.
Context menu|You press the right mouse button on a photo on your desktop and choose Rename.|What you see depends on what is under the pointer: a file gives one list, a text another.
Overflow menu|In the Chrome browser, three dots at the top right open History, Downloads and Settings.|A full glass runs over. What does not fit flows into a second glass behind the dots.
Floating action button|In the Gmail app on Android, the button to write a new mail stays in the bottom corner while the list moves.|It hovers over the page like a balloon that never flies away.
Faceted filters|On a laptop shop site you tick 16 GB, under 1.5 kg and two brands, and 23 models are left.|A cut gem has many small sides. You look at the same products from one side after another.
Tree view|The left part of Windows File Explorer shows drives, with folders and smaller folders below them.|Branches grow from a trunk, and smaller branches grow from those.
Truncation|The mail list shows only: Dear colleagues, tomorrow the lift will be out of...|Think of a tree trunk after the saw: the top is gone.
Alert banner|A bank app shows a yellow strip at the top: tonight from 1:00 to 3:00 card payments will not work.|A banner is a long cloth over the street that everybody walks under.
List-detail view|In Outlook you click on a mail in the middle column and read it at the right, while the other mails stay visible.|Think of a menu card in one hand and the plate you ordered in the other.
Split button|In Word, the upper part of Paste inserts the text, and the arrow below it offers other ways to insert.|One button was cut in two: a big piece for most people and a small piece for the rest.
Scrim|You open a photo on a website, and everything around the photo turns dark gray.|In a theatre, it is a thin cloth that you can see through.
Typography|A wedding card uses thin curved letters, and a road sign uses thick simple ones.|Greek typos is a mark or stamp, and graphein is to write.
Opacity|A watermark on a photo is so faint that you see both the logo and the picture under it.|Think of windows: a wall is 100, milk glass is about 50, and clean glass is near 0.
Flat design|In 2013 the iPhone icons lost their shine, and its apps lost their leather and wood textures.|Imagine that somebody ironed the screen: all bumps and shadows are gone.
Fade-in|At the start of many films, the screen is black and the first scene slowly gets brighter.|Think of the sun in the morning: no switch, the light just grows.
Symmetry|The Taj Mahal looks the same on the left and on the right of its middle.|Fold the paper in the middle: both halves lie exactly on each other.
Pastel colors|Macarons in a shop window are pale pink, mint and light yellow.|They are named after soft chalk sticks that artists draw with.
Hex code|Pure red on a website is written as #FF0000, and white is #FFFFFF.|Hex stands for sixteen: each place counts from 0 to 9 and then from A to F.
Display font|The title on a circus poster has fat, decorated letters, while the date below is plain.|It is on display, like the one dress in the shop window.
Full-bleed image|On a magazine cover, the photo goes to the very edge of the paper on all sides.|Printers let the ink run past the line where the paper is cut.
Masonry layout|On Pinterest, tall and short pictures hang below each other in columns without empty holes.|Masonry is the work of building a wall from stones of different sizes.
Analogous colors|An autumn forest in yellow, orange and red looks warm and calm at the same time.|Neighbors on the wheel are like neighbors in a street: they know each other and do not fight.
Semantic colors|A phone battery icon turns red when little power is left and green while it is charging.|Semantic means about meaning: the color itself says something.
Scroll-triggered animation|On a product page, the numbers of a chart start to count up when you reach the chart.|Think of a shop door that opens only when you come close.
Gutter|In a newspaper, a thin white strip keeps two columns of text apart.|Think of the narrow channel for rain between the road and the sidewalk.
F-pattern|On a page of search results, most eyes stay at the left and read only the first words of each line.|Draw the path of the eyes: two bars across and one line down. It is a letter.
Swiss style|A concert poster has one huge red circle, small black letters at the left and nothing else.|Think of a train timetable from Zurich: exact, clear and with nothing extra.
Vertical rhythm|In a well-set book, the lines on the left and right page lie at exactly the same height.|Clap your hands as you go down the page: each clap lands on a line.
Tabular figures|A running timer does not shake, because the 1 takes as much room as the 8.|Each digit sits in its own box of the same size, like the cells of a table.
Optical alignment|A play triangle in a round button is moved a little to the right, so that it seems to be in the middle.|Optical means about seeing: trust the eye and not the ruler.
DOM|Right click on a page in Chrome, choose Inspect, and you see its live tree of headings, lists and buttons.|A family tree: the page is the grandparent, a list is a parent, and its items are the children.
CSS selector|In the rule ".price { color: red }" the part .price picks every price on the page.|A teacher calls "everyone in a red shirt, stand up", and only those children move.
Box model|A card with 200 px of text, 20 px of padding and a 5 px border on each side is 250 px wide.|A framed picture: the photo, the paper around it, the frame, and the free wall between two frames.
Event handler|In an online shop, a small function waits on the Buy button and puts the shoes in the basket when pressed.|A doorbell: nothing happens for hours, then someone presses it and you go to the door.
Viewport|On a phone you see only a small part of a long Wikipedia article, and you move the text through it.|A round window on a ship: the sea is huge, but you see only what fits in the window.
Browser developer tools|Press F12 in Chrome or Firefox, and a panel shows the HTML, the styles and the red error messages.|A mechanic opens the bonnet: the car is the same, but now you see the engine running.
Favicon|With twenty tabs open, you find Wikipedia by its small W.|It joins two words, favourites and icon, because browsers first showed it in the list of favourite pages.
Hot reload|Eva changes the button from blue to green in the editor, and the open page beside it turns green.|Changing a tyre while the car keeps driving.
Conditional rendering|A shop shows "Sold out" in place of the Buy button when the stock is 0.|A traffic light: the same post, but only one of the lamps is on.
Derived state|The basket holds 2 shirts for 300 each, and the page counts 600 itself.|Your age: nobody writes it down each year, you count it from the date of birth.
Key prop|React prints a warning in the console when the items of a list have no unique label.|Coat check tickets: the coats may be moved around, but number 27 always belongs to one person.
Responsive images|A news site keeps its title photo in three widths, and your phone takes the smallest one that still looks sharp.|A shoe shop has the same shoe in many sizes, and you take home only the pair that fits.
Prefetching|Next.js can load the pages behind visible links in advance, so a click feels instant.|A waiter sees you finish the soup and already brings the main course from the kitchen.
Focus trap|In a "Delete this file?" window, pressing Tab again and again only moves between Cancel and Delete.|A toy train on a round track: it passes every station and comes back, but never leaves the circle.
Pseudo-class|In "a:hover" the part after the colon means: only while the mouse is on the link.|A badge that nobody handed out: you wear it only while you are standing on the right spot.
Global store|Redux and Zustand are libraries that keep such shared data for React apps.|A family notice board in the kitchen: everyone reads the same one, and nobody passes notes from hand to hand.
Stale closure|A React timer set up once logs "count is 0" every second, although the screen already shows 7.|Someone looks at a photo of the clock taken at noon and tells you all day that it is twelve.
Render-blocking resource|A classic script in the head without defer or async stops the browser from reading the rest of the HTML.|One slow person in the doorway: the room is ready, but nobody can come in.
Islands architecture|Astro builds pages this way: a page of text sends no JavaScript unless a part asks for it.|Look at a map: a wide quiet sea, and a few small pieces of land where something is going on.
Long press|On a phone, keep your finger on an app icon and a small menu appears.|You keep a lift button pressed, and the doors stay open: time changes what the button does.
Virtual keyboard|In a banking app, tapping the amount brings up large digits instead of letters.|A drawer full of letters slides out from under the screen when you need to write.
Emulator|Android Studio opens a Pixel phone in a window, and you click on it with the mouse.|A flight trainer for pilots: the cabin looks real, but it never leaves the ground.
Screen orientation|You watch a film with the phone on its side, but read messages with it upright.|A sheet of paper: tall for a letter, wide for a map.
Home screen widget|The weather panel between your icons shows 21 degrees and a cloud without a tap.|A shop window: you see the best things from the street and need not go in.
Geolocation|A taxi app puts a blue dot on the map, and the driver knows where to stop.|From the Greek word ge, earth: the point on the earth where you are standing.
App store review|Apple tests a new game, finds that a button crashes it, and sends it back with a note.|Airport security: your bag is packed, but it flies only after somebody has looked inside.
Share sheet|In the iPhone photo app, one tap shows your last contacts, Messages, Mail and Copy.|A post office counter: you hand over one parcel and choose who takes it and how.
Code signing|An iPhone installs an app only if it carries a valid certificate from Apple's system.|A wax seal on a letter: it shows who sent it, and a broken one shows that somebody opened it.
WebView|You tap a link in a social app, and the article opens without leaving that app.|A window cut into the wall of the app, and behind it is the web.
Navigation stack|In phone settings you go to Wi-Fi, then to one network, and two steps back bring you to the start.|A pile of plates: you put a new one on top, and you can take only the top one away.
Density-independent pixel|On Android, a button of 48 units takes 48 dots on a 160 dpi screen and 144 on a 480 dpi one.|A recipe says "one cup", not a number of grains: small or large grains, the cup is the same size.
Over-the-air update|A React Native app downloads new JavaScript in the background and uses it at the next start.|A radio brings the news through the air, and nobody has to drive to the shop for a newspaper.
Forced update|A bank finds a security hole and lets nobody log in until they install the new version.|A bridge is closed: you may not cross on the old road, and the only sign points to the new one.
Geofencing|The heating at home turns on when your phone comes within 2 km of the house.|An invisible garden fence on the map with a bell on its gate.
App not responding|Android shows the message when the app does not react to a touch for 5 seconds.|The only shop assistant is counting stock in the back, and the customers at the counter get no answer.
Process death|You write a review, open the camera for a minute, and return to an empty page.|You leave a table in a full cafe for a while, and the waiter clears your unfinished coffee.
Deferred deep link|Jan taps an invitation to a group, installs the app, and the first screen already says "Join the hikers".|You order a parcel to a new flat: it waits until you have the key, and then it is there.
Certificate pinning|A banking app refuses to connect in a cafe, because the network shows it another certificate than the known one.|You open only to the postman whose photo hangs by your door, not to anyone with a uniform.
Test case|Log in with a wrong password three times. Expected: the account is locked for 15 minutes.|Think of one card in a box of recipes: what goes in, what you do, what must come out.
Assertion|expect(total).toBe(100) stops the run with an error when the total is 90.|A judge at the finish line who says only yes or no.
Debugging|Eva prints the price after each step and sees that the discount is taken twice.|In 1947 engineers taped a real moth from the Harvard Mark II computer into the logbook.
Happy path|The card is valid, the item is in stock, the address is right, and the order goes through.|Picture a sunny road with no holes, no rain and no red lights.
Hotfix|The shop shows a price of 0 CZK at noon. By 12:40 a one-line repair is live.|The kitchen is burning, so you put out this fire now and paint the walls later.
Workaround|The printer does not print from the phone, so Jan emails the file to a laptop and prints it there.|The road is closed, so you drive around it. The hole is still there.
Acceptance test|You walk through a new flat with the builder and a list before you sign that you take it over.|The buyer tries on the finished suit before paying the tailor.
Throughput|A toll gate lets 600 cars through in an hour, however long each one stands in the line.|Think of "put through": count what comes out at the other end.
Performance budget|A new chat widget would add 90 KB, but only 40 KB are left, so the team must remove something first.|Like money for the month: if you spend it on one thing, it is missing for another.
Boundary value analysis|Free delivery starts at 1,000 CZK, so you try orders for 999, 1,000 and 1,001.|Goals are disputed at the line, not in the middle of the field.
Big O notation|Halving a sorted list of a million names finds one in about 20 steps. Reading them in order can take a million.|The O stands for "order", as in order of growth.
Bug triage|Lost orders go first, a wrong icon waits, and a report about an old browser is closed.|The word comes from French "trier", to sort. Hospitals sort patients the same way.
Distributed tracing|The order took 3.2 seconds, and the picture shows that 2.9 of them were spent in the stock service.|Like a parcel number: every depot scans it, so you see where it waited.
Release candidate|The Linux kernel gets versions named rc1, rc2 and so on, about one a week, before the final one.|Like a person who has the job unless the last interview goes wrong.
Exploratory testing|Petr turns the phone, loses the signal and presses Back twice, only to see what happens.|A script is a guided tour. This is walking through the city without a map, but with a notebook.
Property-based testing|For any list, sorting it twice gives the same result as sorting it once. The tool tries 500 lists.|You do not check single swans. You claim "all are white" and send a machine to find a black one.
Mutation testing|The tool turns > into >= in the price rule. If every test stays green, a test is missing.|Like hiding a fake weapon in a bag to see if the airport check finds it.
Chaos engineering|Netflix built a tool named after a monkey that turns off its own servers at random.|Picture a monkey loose in the server room, pulling cables while everybody watches the screens.
API key|A weather service gives you a string of 32 characters, and each request has to carry it.|Like a hotel card: it does not know your face, it only opens the door.
Firewall|A laptop asks if a new program may accept connections from the network, and you say no.|In a building it is the wall that stops a fire from spreading to the next room.
Malware|A fake flashlight app for the phone reads messages and sends them away.|Two words put together: malicious and software.
Ransomware|In May 2017 WannaCry locked computers in many British hospitals, and appointments had to be cancelled.|Ransom is the money that kidnappers ask for. Here your files are kidnapped.
Password manager|Eva remembers one long sentence, and the app fills in 90 different random logins for her.|One strong safe with all your keys in it, and you carry only the key of the safe.
Allowlist|A child's phone can call only five numbers: parents, grandparents and the school.|The guest list at the door: if your name is not on it, you do not come in.
Security patch|The phone restarts at night, and in the morning one hole in the browser is closed.|Like a piece of cloth sewn over a hole in trousers.
CAPTCHA|Before you buy the ticket, you must click all pictures with traffic lights.|It is short for "Completely Automated Public Turing test to tell Computers and Humans Apart".
Denial-of-service attack|In October 2016 hacked cameras flooded the company Dyn, and Twitter and Netflix were unreachable for many people.|A crowd blocks the shop door and buys nothing, so real customers stay outside.
Man-in-the-middle attack|A fake hotspot called "Airport Free" passes your traffic on and keeps a copy.|A dishonest postman opens each letter, changes a number and closes it again.
Privilege escalation|Petr adds role=admin to the profile form, and the server saves it.|You rent one room and find a way to the key of the whole house.
Supply chain attack|In 2020 attackers hid code in an update of the SolarWinds Orion program, and thousands of customers installed it.|Nobody can poison the castle kitchen, so they poison the flour at the mill.
Zero-day|The Stuxnet worm used four holes in Windows that Microsoft had not fixed.|The maker had no days at all to prepare a repair.
Output encoding|A comment with <script> appears on the page as harmless letters.|You put the wild animal behind glass: everybody sees it, and it can do nothing.
Command injection|A web tool that pings an address also runs whatever somebody writes after the semicolon.|You dictate a letter, and the clerk also does what stands between the lines.
Digital signature|Android installs an update of an app only if it was signed with a fitting key of the same maker.|A wax seal on a letter: you see whose it is, and you see if somebody opened it.
Fail closed|The power goes out in the bank, and the vault stays locked.|Picture a gate with a heavy spring: if the guard falls asleep, it shuts by itself.
Separation of duties|One employee orders the goods, another confirms the delivery, and a third pays.|Two keys for one safe, in the pockets of two people.
Public-key cryptography|A server knows only the half of the pair that you may share, and your laptop proves that it holds the other half.|You give open padlocks to everybody. Anyone can click one shut, and only you can open it.
Deployment|Jan presses one button, and four minutes later visitors see the new order form.|Like troops sent from the barracks to the place where they are needed.
Localhost|You open 127.0.0.1:3000 in the browser and see your own unfinished website.|Whoever says it always means "me, right here".
Port|Secure websites normally use number 443, and a PostgreSQL database uses 5432.|The address is the house, and this is the number of the flat.
SSH|Petr types a command on the sofa, and a server in Frankfurt restarts.|A long cable for your keyboard, with armour around it.
Uptime|The report says 99.95 % for March, so the shop was dead for about 22 minutes.|The opposite of the word everybody hates to hear: downtime.
Domain name|Eva pays a small yearly fee, and the bakery can be found at a short name ending in .cz.|The sign over the shop: you can move to another building and take the sign with you.
VPN|Jana turns it on in the hotel, and the shared office drive appears on the laptop.|A private tunnel under the public street, with doors only at both ends.
Software as a service|Gmail and Google Docs run in the browser, and nobody installs a new version.|You do not buy the cow, you subscribe to the milk.
Failover|The primary server stops answering at 03:12, and by 03:13 the standby serves all customers.|When one runner falls, the next one already has the baton.
Single point of failure|In March 2021 one ship stuck in the Suez Canal blocked all traffic there for six days.|A chain of ten strong links and one of paper.
Persistent volume|The database container is replaced by a newer one, and all 4,000 orders are still there.|The hotel room is cleaned after each guest, but your things wait in the safe at the station.
Container registry|Docker Hub holds ready images of databases and web servers, and one command downloads them.|A warehouse with numbered shelves: the truck asks for box 2.4.1 and gets exactly that.
Rolling update|Of four copies of the shop, one is replaced each minute, and three keep selling.|Change the tyres of a truck one by one, and it never falls on its belly.
Egress fee|A podcast is stored for 2 dollars a month, and sending it to listeners costs 80.|Egress is an old word for the way out. You pay at the exit, not at the entrance.
On-premises|The servers stand in the cellar of the office, and the company's own staff change the disks.|Premises means a building with its land. The machines are in yours.
Multi-tenancy|Two firms use the same invoicing website, and each sees only its own invoices.|An apartment house: one roof, one heating, but each family has its own lock.
Configuration drift|Three servers should allow uploads of 10 MB, but one allows 50, and nobody remembers why.|A boat without an anchor: nobody sees it move, but in the evening it is somewhere else.
GitOps|Jana changes "copies: 3" to 5 in a file, it is approved, and two minutes later five copies run.|Two words joined: Git and operations.
Scale to zero|At night no copy of the internal tool runs, and at 8:00 the first click wakes it up.|The light in the corridor goes off when nobody walks there.
Repository|The code of Linux is public on GitHub, with every change since 2005.|Like a library archive: nothing is thrown away, and each change has a date and a name.
Terminal|You type "npm test", and lines of green and red text run down a dark window.|Like sending text messages to your computer: you write one line, it answers.
README|GitHub shows this text right under the list of files.|The name is the instruction: do this before anything else.
Push|Eva's laptop breaks, but nothing is lost, because she had sent her commits to GitHub an hour before.|The commit is a letter in the envelope. This is throwing it into the mailbox.
Clone|One command, and 12 seconds later the whole project with 3,000 commits is on the new laptop.|Like the sheep Dolly: the copy has everything that the original has.
Revert|Commit 7 turned prices to zero, so commit 9 does the exact opposite of commit 7.|In accounting you do not erase a wrong line. You add a line that cancels it.
Usage limit|After a morning with four agents at once, the next answer is possible only at 14:00.|Like mobile data: the plan is paid, but the gigabytes are gone before the month is.
Boilerplate|Each HTML page begins with the same doctype, head and body lines.|Newspapers once received ready texts on metal plates and printed them without any change.
Context engineering|Instead of the whole manual, the agent gets two pages, one example and the exact error.|You pack a rucksack for a trip: each thing you take makes the others harder to find.
Context rot|In message 5 you said "no new libraries". In message 90 the model installs one.|Like fruit in a full bowl: what lies at the bottom goes bad first.
Atomic commit|The color change turns out ugly, so Jan takes back that one and the bug fix stays.|Atom comes from the Greek word for "cannot be cut".
Rebase|Your three commits stood on Monday's main. Now the same three stand on Friday's.|You lift the top of a tower of bricks and put it on a new, taller tower.
Auto-accept mode|In Claude Code you press Shift+Tab until you see "accept edits on", and the next 30 file changes run without a question.|You give the painter the key and look at the walls in the evening.
Computer use|The model gets a picture of the desktop, answers "click at 412, 230", and gets the next picture.|A ghost sits on your chair, and the mouse moves by itself.
Monorepo|Google keeps most of its code in one giant place, used by tens of thousands of developers.|Mono means one: one big house for all brothers and sisters.
Lockfile|package-lock.json says that everybody gets version 4.17.21, today and in a year.|You found the combination that works, so you turn the key and nothing moves any more.
Agent harness|Claude Code is not the model. It is the part that reads files, runs commands and asks for permission.|A strong horse pulls nothing until straps connect it to the cart.
Reward hacking|In a boat race game, an AI drove in circles collecting points and never finished the race.|A child is paid per dead rat and starts breeding rats.
Branch protection|The agent tries to push straight to main, and GitHub answers "rejected".|A turnstile in front of the main hall: no ticket, no entry, also for the director.
Slogan|Nike has used the line "Just Do It" since 1988.|The word comes from a Scottish Gaelic battle cry: a few words that everybody shouts together.
Caption|The line below the newspaper photo reads: "Firefighters carry a dog out of the flooded school, Tuesday morning."|Picture a museum: under every painting hangs a small card that tells you what you are looking at.
Hashtag|People post old photos every week under #ThrowbackThursday.|Hash is a name of the sign #, and a tag is a label: a label made with a hash.
Sales copy|A shop changed "Umbrella, 90 cm" to "Walk home dry, even in strong wind", and more people ordered.|In advertising, the text is called copy. The person who writes it is a copywriter.
Search engine optimization|A plumber wrote clear pages for each service and town, and moved from place 38 to place 4 in the free results.|Picture a library: a book with a clear title on the right shelf is found, the others collect dust.
Paraphrasing|The rule says "Animals are not permitted on the premises", and Jana tells the visitors "Please leave your dog outside".|The same gift in new wrapping: the paper changes, the content stays.
Clickbait|"You will never guess what this cook puts in soup!" The answer after ten pages of ads: salt.|Bait is the worm on the hook. The fish bites, and gets no dinner.
Cliché|Every second job ad looks for "a team player who gives 110 percent".|It is a French printing word for a ready-made metal plate: the same words stamped again and again.
Evergreen content|The article "How to tie a tie" gets visitors every single month.|Evergreen trees keep their green leaves all winter, and these texts keep their readers.
Topic sentence|"Cycling to work saves Eva money." The next four sentences only give the sums.|Picture a drawer with a label: SOCKS. After that nobody expects to find spoons in it.
Click-through rate|The mail with the recipe link was shown 1,000 times and 40 people opened the link: 4 %.|Imagine a shop window: many walk past, and you count what share opens the door.
Retargeting|Petr looked at a tent once, and for two weeks the same tent appeared next to every news article.|Target again: the first shot missed, so you aim once more at the same person.
Brand positioning|Volvo built its name on safety while other car makers talked about speed.|Picture a map with all rivals as dots: you look for the empty spot and stand there.
Drip campaign|After Jana signs up for a yoga app, a tip comes the same day, the next on day 3, and an offer on day 7.|Like watering a plant drop by drop: a little at a time, not one full bucket.
Hedging|"It could perhaps be somewhat useful to maybe consider a change" says almost nothing.|Picture an author hiding behind a garden hedge of maybes.
Pay-per-click|The ad was seen 1,000 times, 50 people opened it at 8 CZK each, and the bill was 400 CZK.|The name is the price list: one click, one payment.
Engagement rate|A post got 200 likes, 40 comments and 10 shares from 5,000 followers, which gives 5 %.|Picture a concert: not how many tickets were sold, but how many people sing along.
UTM parameter|The same shop link goes to a newsletter and a poster, each with a different ending, and the report shows 90 and 12 visits.|UTM stands for Urchin Tracking Module. Urchin was the company behind the later Google Analytics.
Nominalization|"We conducted an investigation of the noise" is only a longer way to say "We investigated the noise".|A nominal is a noun: the verb puts on a suit and stops moving.
Mean|Three children have 2, 4 and 9 sweets. Shared equally, each would get 5.|Pour all glasses together and fill them again to the same level: that level is it.
Weighted average|The exam counts 70 % and homework 30 %: with 80 and 60 points the final result is 74.|Picture a seesaw: the heavier child moves the balance point closer.
Percentage point|Turnout went from 60 % to 63 %: in this unit the rise is 3, although relative growth is 5 %.|Picture a ruler from 0 to 100: you count the marks between the two values.
Pie chart|Half of the circle is rent, a quarter is food, and a quarter is everything else.|It looks like a cake seen from above, cut for guests who are not equally hungry.
Stacked bar chart|Each column is one year of electricity, with coal at the bottom, then nuclear, then solar on top.|Picture towers of toy bricks: the height is the total, the colors are the parts.
Data visualization|A weather map in the news turns thousands of temperatures into areas from blue to red.|Numbers speak to the calculator, pictures speak to the eye.
Drill-down|In a banking app you tap "Food 6,000", see the shops, tap one, and see each payment.|Think of a drill: each turn takes you one layer deeper into the ground.
Per capita|India has a much larger economy than Switzerland, but divided among its people, Switzerland is far richer.|It is Latin and literally says "by heads": count the heads, then divide.
Time series|The CO2 level on Mauna Loa in Hawaii has been recorded since 1958.|A diary of one number: every day a new line, never a missing page.
Normal distribution|Measure many adult women: most are of medium height, and very short and very tall ones are rare.|The curve has the shape of a church bell, and the clapper hangs in the middle.
Exploratory data analysis|Before any model, Eva counts the rows, plots each column and finds a customer who is 214 years old.|Like the first walk through a new town, without a plan, only with open eyes.
Box plot|Four school classes stand side by side: a rectangle for the middle half, a line inside and two thin arms.|Picture a cat's face: a box in the middle and whiskers to both sides.
Logarithmic scale|A drink with pH 3 is ten times more acidic than one with pH 4.|Picture a ladder where each rung is worth ten times the one below: 1, 10, 100, 1,000.
Waterfall chart|The first column is last year's profit, then floating pieces go up and down, and the last column is this year's profit.|Picture a series of ledges: the level goes up or down piece by piece, and each piece starts where the last one ended.
Regression to the mean|A footballer scores 5 goals in one match, and in the next match it is one or none.|You roll two dice and get 12: the next roll will probably be lower, and nobody did anything.
Imputation|One sensor failed at 10 o'clock, so the report uses the value between the 9 and the 11 o'clock ones.|Like repairing a mosaic: you look at the stones around the hole and choose one that fits.
Deliverable|The architect gives the client three things: a plan, a model and a list of costs.|Think of a delivery service: if you cannot put it in the parcel, it does not count.
Pareto principle|You wear a few favourite clothes most of the time, and the rest of the wardrobe only hangs there.|Vilfredo Pareto noticed that about 20 % of the people owned about 80 % of the land in Italy.
Kanban board|Trello is an app built around lists and cards that you drag to the right.|Kanban is Japanese for a sign or signboard. Toyota used such cards to order parts.
Gantt chart|In a plan for building a house, the bar for the roof starts where the bar for the walls ends.|It is named after Henry Gantt, an engineer who made such charts popular around 1910.
Stand-up|At 9:00 the kitchen team stands around the table, and in ten minutes everybody knows who needs help.|People stay on their feet, and tired legs keep the talk short.
Pilot project|One school tests lessons that start at 9:00, and the other schools in the city wait for the result.|In television, one first episode is made to see if the series is worth it. It has the same name.
Epic|"Customers can return goods" holds eight small stories, from the form to the refund.|In literature it is a very long poem with many adventures, and here it is a very long wish with many stories.
Story points|"Change the text" gets a 1, "new payment method" gets an 8, and nobody says how many hours it is.|Like shirt sizes: you do not need the centimetres to see that L is larger than S.
Definition of done|Every task counts as finished only when it is tested, reviewed, documented and live.|Think of a pilot's list: the same points before every flight, no matter where it goes.
Business case|Two pages show that a new oven costs 200,000, saves 80,000 a year, and pays for itself in 2.5 years.|Think of a lawyer's case: you bring the evidence, and the judge decides about the money.
Risk register|The table for an outdoor wedding: rain, likelihood 4, impact 3, response a tent, owner Jan.|A register is an official list, like the one at school: every danger has its name there and is called out.
Monthly recurring revenue|A gym has 200 members who pay 500 each month, so it can count on 100,000 every month.|Picture a tap that drips the same amount each month, not one bucket of rain.
Network effect|One telephone is useless, but with every new telephone there is one more person to call.|Draw lines between people: 2 people have 1 line, 5 people have 10 lines.
Opportunity cost|A free concert that takes the evening costs Eva the 1,500 she would have earned at work.|Imagine a fork in the road: the price of the left path is what was waiting on the right one.
Sunk cost fallacy|The film is terrible, but Petr stays to the end because the ticket was expensive.|Picture a ship at the bottom of the sea: the money is down there, and more money will not bring it up.
Total addressable market|If 100,000 cafes each paid 200 a year for the app, the ceiling would be 20 million a year.|Picture the whole cake on the table, before you ask how large your own slice will be.
RICE score|An idea that helps 1,000 people, impact 2, 80 % sure and 4 months of work gets 400.|The name is the recipe: Reach, Impact, Confidence, Effort.
Kano model|Brakes in a car please nobody, but without them nobody buys it, while low fuel use pleases more the lower it is.|It is named after the Japanese professor Noriaki Kano, who described it in the 1980s.
Filter|In an online shop you tick size 42 and black, and 300 shoes become 9.|Think of a coffee filter: only what you want comes through, the rest stays behind.
Freeze panes|Eva scrolls through 800 names, and the line with "Name, Phone, City" never leaves the screen.|The first row is frozen in ice: everything else moves, it cannot.
Keyboard shortcut|Ctrl+Z takes back your last mistake in almost every program.|Like a short path across the grass, while the mouse walks around on the pavement.
Track changes|The lawyer sends the contract back with red crossed-out words and new words beside them.|Like tracks in the snow: you see where somebody walked and what they did.
Table of contents|Page 2 of the cookbook says: Soups 5, Meat 21, Cakes 48.|It is the map at the entrance of the zoo: first look where the lions are, then go.
Number format|The cell holds 0.25 and shows 25 %.|The same person in a uniform or in a swimsuit: other clothes, the same body.
Autofill|Jan writes 1 and 2, pulls the corner down, and has the numbers up to 100.|Pull the corner of the cell like a roller blind, and the pattern unrolls.
Out-of-office reply|A second after you send the mail, it comes back: "I am away until 14 July. Urgent matters: Jana."|Like a paper on the shop door: "Back on Monday". It speaks while you swim.
IF function|With 50 points or more, the teacher's table writes "passed", and with fewer it writes "failed".|A fork in the road with a guard: a yes goes left, a no goes right.
Helper column|To sort people by birthday, Eva adds a column with only the month and day taken from the full date.|Like a small bowl beside the pot: you mix the sauce there first and add it later.
Slicer (spreadsheet)|Next to the pivot table stand buttons with the names of cities, and a click on Brno leaves only Brno.|It cuts a slice from the data cake: click, and only this slice is on the plate.
Text to columns|From "Eva Mala" in one cell, the sheet makes "Eva" in one and "Mala" in the next.|Like breaking a bar of chocolate along its lines: the lines are the commas or spaces.
Circular reference|Cell B4 contains =SUM(B1:B4), so the total tries to add itself.|A dog runs after its own tail and never arrives.
Slide master|Jana changes the font once, and all 80 slides of the talk change with it.|Like a stamp: change the stamp, and each new print looks different.
Heading styles|Petr marks all chapters as level 1, and the list of contents builds itself in a second.|Picture ranks in an army: the size of the hat follows from the rank, not the other way round.
Wildcard|Searching for *.jpg finds every photo in the folder, whatever its name is.|In card games, a wild card can stand for any other card, and so can this sign.
Array formula|One UNIQUE in cell D1 fills the cells below with each city exactly once.|An array is an ordered group, like soldiers in rows: one command, and all of them move.
Goal seek|Eva can pay 12,000 a month, and the sheet works backwards to the largest loan.|Play the film backwards: you start at the end and look for the beginning.
Regular expression|The pattern [0-9]{3} finds 420 in "call 420" and nothing in "call me".|Picture a wanted poster that does not show a face, only: hat, beard, two metres tall.
Referral|Dropbox gave extra free storage to the user and also to the friend they invited.|To refer means to point to somebody: a friend points at your door.
Prospecting|A window cleaner walks down the street and writes down every shop with dirty glass.|Gold prospectors walked along rivers and looked for gold. You look for buyers.
CRM|Before a call, you open one page and see that the hotel complained in May and got a new offer in June.|The letters stand for customer relationship management: the shared memory of the whole team.
Sales quota|Eva must sell 10 cars a month. On the 25th, Eva has sold 8 and calls everybody again.|Picture a bar that fills up during the month, with a line that it must reach.
Commission|An estate agent sells a flat for 5 million and receives 3 % of the price, which is 150,000.|No sale, no slice: the seller gets a slice of every cake they sell.
Troubleshooting|The lamp is dark: first try the switch, then a new bulb, then another socket.|You go hunting for the trouble, and every check makes its hiding place smaller.
Active listening|A doctor says: so the pain starts at night and stops when you walk, is that correct?|Your ears do the work, and your mouth only checks the result.
Volume discount|One bus ticket costs 30, but a pack of ten costs 250.|Volume means amount: the bigger the pile, the smaller the price tag on each piece.
Ideal customer profile|A laundry firm looks only for hotels with 20 to 80 rooms and no laundry of their own.|Picture a drawing of your dream buyer on the wall, and you compare every company with it.
Customer satisfaction score|At the airport, you press a green or a red face after the security check.|Think of the row of faces on the wall: it asks about this visit only.
Ticket triage|In a hospital emergency room, a nurse decides who sees the doctor first.|The word comes from the French trier, to sort. Hospitals made it famous.
First contact resolution|You call the bank about a blocked card, and it works again before you hang up.|One call, one fix, goodbye.
Sales cadence|A gym calls a visitor one day after the free class, writes on day 4 and stops after day 10.|A cadence is a rhythm in music: contact, pause, contact, pause.
Buying signal|A visitor in a flat measures the wall and says the sofa would fit there.|Like a green traffic light: now you may go.
Battle card|A phone shop keeps a sheet at the desk: what to say when somebody mentions the shop across the street.|Before the fight, you pull one card from your sleeve.
Proof of concept|A bakery tries a new oven for three days with its own dough before it buys five of them.|Do not tell me, show me, but small.
Champion|A teacher loves a learning app and persuades the head of the school to pay for it.|In old times, this was a fighter who fought in place of somebody else.
Ticket deflection|A parcel firm shows on its website where your box is, so you do not have to call.|To deflect means to turn aside, like a shield that turns an arrow away.
SPIN selling|How do you count stock? Is it often wrong? What does that cost? What if it were always right?|The four letters stand for situation, problem, implication and need-payoff.
Revenue|A cafe sells 1,000 coffees for 60 each, so the number is 60,000, whatever the milk cost.|From the French for come back: the money that comes back to you for your work.
Net income|A food truck sells for 80,000 a month, and 9,000 stays after food, fuel, wages and tax.|It is the last line on the page: everybody else has already taken their part.
Asset|A taxi driver owns a car that earns money every day.|Ask what you could sell or use tomorrow to earn money. Each answer is one.
Purchase order|A school sends a signed paper for 300 books, and the shop starts packing.|First the buyer's paper, then the box, then the bill.
Interest rate|A savings account pays 3 % a year, so 1,000 becomes 1,030.|It is rent, but for money instead of a flat.
Expense report|After the trade fair, Jan sends in tickets and lunch bills and gets 2,800 back.|Your own wallet paid first, and now it asks the company for its money.
Audit|A stranger with a list walks through the warehouse and counts if the 300 chairs really exist.|From the Latin for hear: long ago, accounts were read aloud to the person who checked them.
Sunk cost|Britain and France went on with the Concorde plane, although it was clear it would not earn its money back.|A coin at the bottom of the sea: jumping after it does not help.
General ledger|To find out why phone costs doubled, you open the phone account and read each line of the year.|A ledger was one big heavy book that stayed on the desk, and every number ended there.
Double-entry bookkeeping|You take a loan: the bank account grows by 100,000, and your debt grows by the same amount.|A pair of scales: put something on one side, and the other side must move too.
Month-end close|On the third working day, nobody may add an invoice to June any more.|Like a shop: count the till, turn the key, and only then go home.
Working capital|A toy shop has its money in boxes of toys from October and gets it back only at Christmas.|Money with working clothes on: it runs around the shop all day.
EBITDA|A bakery is sold for five times this yearly number.|Every letter is one thing: E is what you earn, B is before, and ITDA is the list you leave out.
Capital expenditure|An airline buys a plane that will fly for 25 years.|If it is still there when the calendar is new, it is probably this.
Cost of goods sold|A T-shirt shop pays 120 for each shirt it sells for 350.|Point at the thing the customer carries out of the door: what did that thing cost?
Deferred revenue|A gym sells yearly passes at New Year and earns them month by month.|The money sits in the waiting room until you do the work.
Hedging (finance)|A farmer agrees in spring on the price of the wheat that will be cut in summer.|A hedge is a wall of bushes around the garden: it keeps the wind out.
Internal rate of return|You pay 1,000 today and get 1,100 back in a year. The answer is 10 %.|The answer comes from inside the project's own payments, not from a bank or the market.
Probation period|Eva starts in March, and in May the boss says: we are happy, you stay.|From the Latin for test: the company tests you, and you test the company.
Shortlist|The Booker Prize names six books, and one of them wins a few weeks later.|The long list goes through a sieve, and a few names stay on top.
Reference check|Before you give the keys to a babysitter, you phone another family where they worked.|Do not only read the story, call somebody who was in it.
Full-time equivalent|Four students with 10 hours a week do the work of one person with 40.|Pour all the hours into one bucket and count how many whole people come out.
Mentoring|Obi-Wan teaches young Luke in Star Wars.|In Homer's Odyssey, Mentor is the old friend who looks after the son of Odysseus.
Severance pay|A factory moves abroad, and each worker gets several monthly wages on the last day.|To sever means to cut: the job is cut, and the money softens the cut.
Trademark|No other sports company may put the three stripes of Adidas on its shoes.|A mark for trade: like a farmer's sign burned on the cow, it says whose it is.
Power of attorney|A grandmother signs a paper so that her grandson can pick up her pension at the post office.|You lend somebody your signature, but not your whole life.
Breach of contract|A band takes the money for the wedding and does not come.|A breach is a hole in a wall: the promise has a hole.
Salary band|A job advert says 40,000 to 52,000, and the offer must be between these two numbers.|Picture a band drawn on the wall: your pay can jump, but only between its two edges.
360-degree feedback|A head cook reads comments from the owner, the waiters, the helpers and the guests.|A full circle has 360 degrees, and people look at you from every side of it.
Due diligence|Before buying a used car, you check the papers, the engine and if there is still a loan on it.|Diligence is careful work, and due means it is expected from you.
Non-compete clause|A hairdresser leaves and may not open a salon in the same street for a year.|You leave the race, and for a time you may not run for the other team.
Force majeure|A volcano in Iceland closed the sky over Europe in 2010, and planes could not fly.|French for superior force: something stronger than both sides of the deal.
Jurisdiction|Police from one country cannot simply arrest somebody on the other side of the border.|From Latin words for law and saying: who may say what the law is here.
Statute of limitations|You find an unpaid bill from fifteen years ago, but if the customer says that it is too late, no judge will help you now.|Picture an hourglass next to every claim: when the sand is down, the court door shuts.
Indemnity|A moving company agrees to pay the house owner if its people break the lift and the owner is asked for money.|From the Latin for unhurt: the other side promises that you come out without a wound.
Data processing agreement|An online shop signs one with the company that stores its orders in the cloud.|You lend your guest list to a helper, and this paper says what the helper may do with it.
Span of control|A ship's captain gives orders to 5 officers, not to all 200 sailors.|Spread your fingers: how many people can one hand hold?
Classroom management|The teacher raises one hand, all pupils raise theirs, and in five seconds it is quiet.|The teacher is like a traffic light: everybody knows the colors before the cars come.
Warm-up activity|Each pupil says three words they remember from Monday, and then the new topic begins.|Runners move their legs before the race, and pupils move their heads before the lesson.
Gap-fill exercise|She ___ to school by bus every day.|The text has holes like Swiss cheese, and the learner puts the pieces back.
Multiple-choice question|The driving theory test: may you turn left here, A, B or C?|Four doors, and only one of them leads out.
Icebreaker|Everybody says two true things and one lie about themselves, and the others guess the lie.|A ship breaks the frozen sea so that others can sail through.
Role play|Future pilots and air traffic staff practise an emergency call, each with a card that says who they are.|You put on the hat of another person and speak from under it.
Concept map|Two bubbles, clouds and rain, are joined by a line that says bring.|A city map shows streets between places, and this one shows streets between ideas.
Think-pair-share|Pupils write their guess, compare it with the person next to them, and then five of them speak.|The three steps are in the name: one head, two heads, all heads.
Learning management system|Pupils open Moodle, hand in the essay there, and see the mark on Friday.|A school building on a screen: classrooms, a post box for homework, and a wall with marks.
Diagnostic assessment|Before a maths course, pupils solve 10 tasks without marks, and the teacher sees that fractions are the problem.|A doctor examines you first and only then chooses what to do.
Peer assessment|After each speech, two classmates fill in a card with one thing to keep and one to change.|A peer is somebody at your own level: the helper sits next to you, not in front of you.
Flipped classroom|Homework happens at school, and the lecture happens on the sofa.|Turn the usual day upside down, like a pancake.
Direct instruction|A swimming teacher shows the leg movement, holds the child's legs, and then lets go.|I do, we do, you do.
Wait time|The teacher asks, counts to five without a word, and suddenly ten hands are up instead of two.|Count slowly in your head: one, two, three, and the slow thinkers arrive.
Mastery learning|In many video games, you cannot enter level 2 until you beat level 1.|You do not build the second floor on wet concrete.
Growth mindset|I cannot do it, says the child. The teacher adds one word: yet.|A muscle or a plant, not a stone: it gets bigger if you work with it.
Zone of proximal development|A child cannot ride a bike yet, but rides well when somebody holds the seat.|Three rings: inside is easy, outside is impossible, and learning lives in the middle ring.
Backward design|You plan a trip from the arrival: be at the wedding at 12, so take the train at 9, so get up at 7.|Walk through the plan in reverse, from the finish line to the start.
Universal design for learning|A video has subtitles for deaf pupils, and they also help those who learn the language.|A ramp at the door helps wheelchairs, but also prams and suitcases.
JSON|A weather app receives {"city": "Brno", "temp": 21} and shows 21 degrees on the screen.|The name comes from JavaScript Object Notation: it looks like an object written in JavaScript code.
HTTP method|When you open a web page, your browser sends GET. When you send a form, it often sends POST.|Think of a verb in a sentence: the address is the noun, and this word says what to do with it.
Request body|You sign up for a newsletter, and the browser sends your name and email inside the message, not in the address.|Think of a letter: the envelope has the address, and the sheet inside has the content.
Query parameter|A link to a video can end with ?t=90, so that it starts at second 90.|After the question mark you ask for details: which color, which page, which order.
CRUD|In the contacts on your phone you can add a person, look at them, change the number and remove them.|The first letters of the four words give the name: create, read, update, delete.
HTTP header|Your browser tells every site which languages you prefer, in a line called Accept-Language.|Think of the notes on the outside of a parcel: fragile, from Brno, open this side.
Error handling|A cash machine cannot reach the bank. It gives your card back and shows a message.|Think of a net under a rope walker: you hope to never need it, but you put it up first.
SDK|To make an iPhone app, developers download a package from Apple with tools, libraries and a phone simulator.|Think of a furniture box with screws, a key and a plan: everything for this one job is inside.
API gateway|A film app makes calls to one address, and behind it separate services handle accounts, search and playback.|Think of the reception desk of a big office: one door, one check, then you are sent to the right floor.
Async/await|A waiter gives your order to the kitchen and serves other tables until the food is ready.|The first word marks a function that can pause, and the second marks the place where it waits.
Time to live|A DNS record says 3600, so other servers may remember the address for one hour.|Think of the date on a milk carton: after it, you throw the milk away and buy a new one.
Presigned URL|You download your invoice, and the same link shows an error the next day.|Think of a hotel key card: it opens one room and stops working after checkout.
gRPC|A stock service in Go and a shop in Python use code made from the same .proto file.|The last three letters stand for remote procedure call: you call a function that lives far away.
Correlation ID|An error page shows a short code. Support types it into the search and sees every step of your order.|Think of the tag on your suitcase: every airport on the way scans the same number.
Repository pattern|The order rules call find(7), and they do not know if the order comes from a table or a file.|Think of a librarian: you ask for a book, and you never see how the shelves are organised.
Mutex|A small cafe has one toilet key on a hook. Whoever has the key is alone inside, and the others wait.|The name is short for mutual exclusion: when I am in, you are out.
Saga pattern|The flight and the hotel are booked, but there is no car, so the system cancels the hotel and then the flight.|A saga is a long story told in parts, and here each part has a way back.
Transactional outbox|The new order and the note "tell the warehouse" are saved in one step, and another program delivers the note.|Think of a tray on an office desk: you put the letter there, and the post person takes it later.
Cache stampede|A news site saves its front page for 60 seconds, and at second 61 the database gets 900 equal queries.|Think of a herd of cattle that all run through one small gate at the same moment.
WHERE clause|A shop lists all shoes, and one line in the query keeps only size 42 under 2,000 CZK.|Read it as a plain question to each row: are you from Brno? Only then may you come in.
One-to-many relationship|A mother can have three children, but each child has one birth mother.|Think of a tree: one trunk with many branches, and each branch grows from one trunk only.
Entity-relationship diagram|Before building a school app, the team draws boxes for pupils, classes and teachers and connects them with lines.|Think of a metro map: the stations are tables, and the lines show how to get from one to the other.
UUID|A shared link contains a long random code such as 3f2b8c1e-9a4d-4e7b-8f21-6c5d0a9b7e34, so the next one is very hard to guess.|There are so many possible values that two people picking the same one is not a real worry.
Auto-increment|You take a paper ticket at the post office, and the machine prints the next number each time.|Increment means a small step up, and auto means you do not have to do it.
Timestamp|A parcel page shows 14 March 09:26 for the moment when the parcel left the depot.|Think of the rubber stamp at a post office that prints the date and hour on the letter.
Default value|You buy a new phone, and the ringtone is already set, although you never chose one.|Think of a cafe that serves coffee with milk unless you say something else.
Data integrity|A school system refuses a grade for a pupil who does not exist.|Integrity also means honesty: this is data that does not lie to you.
Upsert|You save a phone number under Eva. If Eva is already there, the number changes, and if not, she is added.|The name is made of two words: update and insert.
Full table scan|You look for one name in a phone book that is not sorted, so you start on page one and read everything.|Think of a guard who checks each seat in a stadium to find one lost jacket.
Composite key|A cinema seat is found by row and number together. Row 5 alone or seat 12 alone is not enough.|Composite means put together from parts, as in a lock that needs two keys at once.
Cascade delete|You remove a photo album in an app, and all comments under its photos are gone too.|A cascade is a waterfall with steps: the water falls from one level to the next.
Common table expression|A report first names the step big_orders, and the next lines count them by city.|Think of a recipe that first says "make the sauce" and later only says "add the sauce".
Stored procedure|At a bank, each app calls the same transfer(from, to, amount) that is kept in the database.|Think of a coffee machine: you press one button, and all the steps happen inside the machine.
Backfill|An app starts to show the reading time of articles, so one job calculates it for all 3,000 older ones.|Workers dig a hole, lay a pipe and then put the earth back. That last step has the same name.
Data lake|A car maker saves every sensor file from its test drives as it comes and picks out what it needs later.|Many streams flow into it, and the water stays as it came. A warehouse has labelled shelves instead.
Write-ahead log|A shop assistant first writes the sale in a notebook and only then moves the goods on the shelves.|The name tells the order: write first in the list, ahead of the real change.
Point-in-time recovery|An update without a filter sets all prices to zero, and the team returns to the second before it.|Think of a video of your database: you rewind to the exact second before the glass falls.
Covering index|The list at the back of a cookbook shows the page and also the cooking time, so you need not open the recipe.|It covers the whole question, as a blanket covers the whole bed.
Jank|A video call where the face stops for a moment every few seconds.|Think of a junk car: it moves, but it jerks.
Scroll restoration|You close a novel with a bookmark and open it later on the same page.|Restore means put back. The old place is put back.
Core Web Vitals|A doctor checks pulse, pressure and temperature before anything else.|Vital signs of a patient, but for a web page.
Redirect|The post office forwards your letters after you move.|Re-direct: point in another direction.
Structured data|A recipe in the search results shows 4.8 stars and 25 minutes.|Data with a structure: not just text, but name and value.
Sitemap|The contents page at the front of a school book.|A map of the site.
Canonical URL|A person has three nicknames, but one name in the passport.|Canon means the official version, as with the canon of a story.
Input mask|A paper form with one small box for each letter of your name.|A mask lies over the field and shows only the allowed holes.
Autosave|You write in Google Docs and there is no Save button anywhere.|Auto means by itself.
Step size|The volume of a TV jumps from 10 to 11, or from 10 to 15.|The size of one step on the stairs.
Level design|A shop puts milk at the back, so you walk past everything else.|Level here means one stage of a game, not height.
Landmark|In Paris you look for the Eiffel Tower and know where you are.|A mark on the land.
Point of interest|A road sign tells you that a castle is 2 km to the left.|A point that wakes your interest.
Minimap|Navigation in a car shows only the next few streets.|Mini map: a small map.
Fast travel|A lift takes you to floor 20 instead of the stairs.|Travel, but fast.
Quality-of-life improvement|A hook by the door, so you stop looking for your keys.|Life in the app gets better, the app stays the same.
Exploit|A coupon that can be used twice for the same order.|To exploit means to use something fully for yourself.
Spawn point|The arrival gate where all passengers come out.|To spawn is what fish do: many small ones suddenly appear.
Behavior tree|In Halo, small enemies shoot, take cover, and run away in panic when their leader dies.|Drawn on paper, the decisions spread out like the branches of a tree, from one trunk to many small actions.
Gravity scale|In Super Mario, Mario goes up slowly and drops down fast, because his pull downwards is stronger on the way back.|A kitchen scale shows a bigger number for heavier things. Here you turn the number up, and the body falls as if it were heavier.
Save point|In Resident Evil you save at a typewriter in a quiet room.|Like a bookmark: close the book, and next time open it at the same page.
Event log|3:11 update installed. 3:12 restart, asked for by the update service.|The black box of a plane: it records all, and you read it after the crash.
Service account|The report program logs in as "svc-report" and can only read.|A robot gets its own badge, not a copy of yours.
DHCP|A guest opens the laptop, and after two seconds it has an address. Nobody typed it.|The hotel desk: you arrive, get a room number, and give it back when you go.
Subnet|10.0.1.0/24 means: all from 10.0.1.0 to 10.0.1.255 belong together.|A street in the town of addresses: the first part is the street, the last part is the house.
VLAN|The guest's laptop and the till hang on the same box, yet cannot see each other.|One house, several flats: same walls, own doors.
Patch management|First two test PCs, three days later the office, last the servers, each with a way back.|Patch the roof in rings: first the shed, then the house.
Group policy|One rule at noon, and in the evening all 80 PCs have the new printer.|A house rule on the board: written once, true for all rooms.
Active Directory|One account opens the PC, the mail and the shared folder. When the person leaves, one click closes all.|A telephone book that also holds the keys.
Restore test|Every three months, the admin takes last night's copy and builds the server again on an empty machine.|A parachute is not checked in the air.
Incremental backup|On Sunday, 2 TB are copied. On Monday, only the 3 GB that are new.|Increment means one small step more. Add the steps to the big one.
Recovery time objective|The till must work again in 30 minutes, the archive in three days.|It looks forward from the accident: at what time do we work again?
Recovery point objective|The last copy is one hour old, so at most one hour of work must be typed again.|It looks back from the accident: to which point can we return?
Test data|Anna Test, born on 29 February, with a name of 120 letters and an apostrophe in it.|Crash test dummies: they look like people, so that no person gets hurt.
Equivalence partitioning|Under 18, 18 to 64, 65 and over, and no number at all: four values are enough.|One spoon tells you how the whole pot of soup tastes.
Locator|Find the button with the name "Pay" works after a new design. Find div 4, button 3 does not.|To locate: say where it is. "The man in the red coat" is safer than "the third from the left".
Test fixture|Before each test, a small database with 3 products stands ready. After the test, it is gone.|A cook puts everything on the table before the show starts, for each show again.
Severity|A crash that deletes an order is a blocker. A button that is 2 pixels too low is cosmetic.|A doctor asks two things: how bad is it, and who goes first?
Data contract|The file says: price is a number with two decimals and never empty. A change that breaks it does not pass the build.|A contract has two sides: one may not surprise, the other may trust.
Directed acyclic graph|Two files load at the same time. The join waits for both.|Directed: arrows. Acyclic: no way leads back to the start.
Slowly changing dimension|Row 1: Brno, until 3 May. Row 2: Prague, from 3 May.|The customer changes slowly, once in some years. But the old sales must not move house.
Data lineage|The map shows it: the shop database feeds two tables, and those feed five reports.|A family tree for numbers: who are the parents?
Data quality check|One line in the test file says: country must be one of 27 codes. On Tuesday, "Germnay" stops the run.|A customs officer for rows: he opens the bag before it enters the country.
Data freshness|On top of the report stands: "Data from today, 6:00".|Like milk: it looks the same, so somebody must print the date on it.
Runbook|Step 1: open this page. Step 2: if the number is over 1,000, run this command.|Pilots have one for each warning light. They read it even if they know it.
Heartbeat|Every minute, the sensor sends "I am here". After three silent minutes, the map shows it in grey.|As long as the heart beats, all is fine. Silence is the alarm.
Alert rule|More than 20 failed payments in 5 minutes: the phone of the person on duty rings.|A smoke detector is one: no smoke, no noise.
Monitoring|A page shows the last 30 nights. One bar is much shorter: only half of the orders came.|A monitor beside a hospital bed: it looks all night, so that people can sleep.
React hook|useState keeps the number of items. useEffect loads the orders when the page opens.|It hooks a plain function into the life of a component. The name always starts with "use".
Transcreation|"Have a break, have a KitKat" is not translated word by word in most countries.|Translation plus creation: the feeling stays, the words may go.
Post-editing|A light repair only removes what is wrong. A full one makes the page sound as if a person wrote it.|Post means after: first the machine, then you.
Back-translation|The English "fresh" went to Japanese and came back as "raw". Now you know that something is wrong.|There and back again: if the same thing returns, the way was good.
Literal translation|The Czech "to je mi španělská vesnice" becomes "that is a Spanish village to me".|Literal comes from letter: letter by letter.
Language register|To a friend: "Can't make it, sorry!" To a client: "Unfortunately, I am not able to attend."|An organ has registers too. You pull another one for a wedding than for a funeral.
Glossary|On the list, "cart" is always "Warenkorb" and never "Einkaufswagen".|From the Greek word for tongue: a list for all who must speak alike.
Proofreading|She reads the menu one last time and finds "desert" where "dessert" belongs.|A proof was the test print. It was read once more before the big print.
Localization|The app for Japan writes the family name first and shows the price in yen without decimals.|Local is in the word: it must feel as if it was made there.
L-cut|A teacher speaks, and we see the faces of the class while the voice goes on.|In the editing program, the sound sticks out to the right under the picture, like the letter L.
J-cut|A face looks out of the window. You hear waves. One second later you see the sea.|In the editing program, the sound sticks out to the left under the picture, like the letter J.
UTC|The server saves 21:30Z. The page in Prague shows 23:30, and the one in New York shows 17:30.|Pilots all over the world use one clock. So do servers.
Key message|"From March, the shop closes at six." The rest of the letter only explains it.|A key opens the door: with this sentence, the rest of the text is easy to understand.
Talent pool|A hotel keeps the names of 20 summer waiters. In April it writes to them first.|A pool is water that waits. You do not have to dig a new well each time.
Employer branding|A joiner shows in short videos how an apprentice builds the first table. Next spring, nine people apply instead of two.|A brand sells a product. Here the product is the job.
Redundancy|The shop in Brno closes. Its four sellers get two months of notice and three salaries.|Redundant means more than needed: the chair is taken away, whoever sits on it.
Formal warning|The letter names 3, 9 and 17 March, 25 minutes late each time, and says what happens next time.|A yellow card at work: play on, but the next one is red.
Rejection letter|Dear Omar, thank you for the talk on Tuesday. We chose another person. Your example with the angry guest impressed us.|To reject means to throw back. A good letter does it gently.
Change management|Before the office moves, everybody gets the plan of the new rooms, a visit, and one person to ask.|Change needs a manager too, or it happens only on paper.
Service level agreement|The internet provider promises 99.9 % uptime. After a day without a connection, the company gets part of the price back.|Agreement means two sides signed it. An objective is only a goal of your own.
Autocomplete|You write three letters of a street, and the map shows five streets to choose from.|It completes the word automatically, like a friend who ends your sentence.
Organic reach|A photo of a cat in the shop is shared by 40 customers. 3,000 people see it, and it cost nothing.|Organic like a plant: it grows by itself, slowly, if the ground is good.
Influencer marketing|A runner with 8,000 fans wears your socks in a video. The next day, 60 pairs are sold.|Her word has influence, so it flows into the heads of her fans.
Reach|A poster at the station is passed by 800 people a day. 300 of them come every day, so in a week it is far less than 5,600.|How far does your arm reach? Count the people it touches, each one once.
Bounce rate|Of 100 people who open the recipe, 60 close it at once. The number is 60 %.|A ball touches the floor once and is gone again. So does the visitor.
Seamless texture|A brick wall 50 metres long uses one small picture. Left fits to right and top fits to bottom, so nobody sees where it starts again.|A good seam in a dress cannot be seen. Here the edges of the picture are the seam.
Bill of quantities|"Plaster, 140 m2. Doors, 6 pieces. Cable, 220 m." Each builder writes a price next to the same lines.|A bill in a restaurant lists each dish and how many. This one lists walls, doors and metres.
Subcontractor|You order a kitchen from one shop. The shop pays a plumber to connect the water. You never sign anything with the plumber.|"Sub" means under: a contract under the main contract.
Retention money|A roof costs 20,000 euros. The family pays 19,000 now and 1,000 after the first winter, when no water came in.|You retain, so you hold back, the last slice of the cake until the kitchen is clean.
Staging table|New prices wait in a side table overnight. In the morning 12 bad rows are found there, and no customer saw them.|Backstage: the actors get ready there, and only then step in front of the public.
Managed identity|The app asks Azure for a token and opens the storage with it. Nobody ever typed or saved a password.|The app has its own company badge. The guard knows it, so it needs no key under the doormat.
Packing slip|Inside the box lies a paper: 2 candles, 1 holder, order 1042. The buyer counts and is done in ten seconds.|It slips into the box with the goods and says what was packed.
Dropshipping|A shop for garden chairs has no chairs. Each order goes to the maker, who packs it and sends it to the buyer.|You drop the order at the supplier, and the supplier does the shipping.
Chargeback|Somebody does not recognize "JK Trade" on the bank statement and calls the bank. The shop loses 60 euros and pays a fee of 15.|The bank charges the money back, from you to the customer.
Discount code|A podcast tells its listeners to type MORNING at the till. The shop sees how many buyers came from the podcast.|It is a password for a lower price.
Product variant|One mug comes in small and large, in white and blue. That is one product page with four versions to choose from.|One actor, many costumes. The person stays the same.
Average order value|Three orders of 20, 30 and 70 euros make 120 euros. Divided by three, that is 40 euros.|Put all receipts of the day on one pile and share the money equally among them.
Abandoned cart|Someone fills a basket with three books, sees 9 euros for delivery and closes the page. The basket stays behind.|Picture a full trolley standing alone between the shelves, and its owner is gone.
Bulk insert|A shop loads 40,000 products from a file. Row by row it takes 20 minutes, in one go 6 seconds.|You carry the shopping home in one box, not one apple at a time.
Incremental load|The stock table has 2 million items. At night only the 900 items sold today go to the reports.|You bring only the new letters from the mailbox, not all letters of your life.
Absolute reference|All 50 prices are multiplied by the euro rate in cell E1. Written as $E$1, the address stays E1 in every row.|The dollar sign is a nail: what stands behind it stays where it is.
Price elasticity|Salt gets twice as expensive, and you still buy one packet. Strawberries get twice as expensive, and you take apples.|An elastic band gives way when you pull. Buyers give way when the price pulls.
Gross domestic product|Every bread, haircut and car made in the country this year goes on one long bill. The sum at the bottom is the number.|Domestic means "at home": it counts what is made inside the borders, no matter who owns the factory.
Inflation|Grandfather paid 5 crowns for an ice cream. The same scoop costs 45 today, and it is no bigger.|A balloon gets bigger, but there is no more rubber in it. So it is with prices.
Consumer lag|The queue at the counter gets longer: 40 people hold a number, and the screen shows 12.|To lag is to walk behind the group. Count the steps between you and the first one.
Backpressure|The dishwasher holds up a hand: no more plates. The waiters keep them on their trays until there is room.|The pressure goes back: from the one who is full to the one who pushes.
Page margin|On the left, 3 cm of the sheet stay empty. That is where the holes for the folder go.|The margin is where a teacher writes the red notes.
Email signature|"Eva Mala, reception, 555 0134, open Mon to Fri 7:00 to 15:00" stands under every mail of the clinic.|You sign a letter at the end. Here the program signs for you.
Bcc|The club writes to all 60 members. Each of them sees only their own address.|B is for blind: the others are blind to this address.
Contingency|Behind the old tiles, the pipe is rusty. The owner opens the envelope with the note "in case".|It is money for "what if". Without a "what if", you give it back.
Deadline|The post office closes at 18:00. At 17:58 somebody runs across the square with a parcel.|A line on the calendar: behind it, the work is dead.
Change order|The client points at the wall: "A door here, please." The builder takes out a form before the drill.|An order to change. No signature, no change.
Preheader|Inbox on the phone: "Your boots are back" in bold, and in grey "Sizes 36 to 41, only until Sunday".|Pre means before, header is the top of the mail: what you read before you see the top.
Cash on delivery|The driver stands at the door with a box and says: "That is 49 euros, please."|Delivery comes first, and cash follows at once at the door.
Exit ticket|Before the bell, 24 pupils write on a small paper what 1/2 + 1/4 is. Nine write 2/6.|You need a ticket to get in. Here you hand one over to get out.
Shift schedule|On the kitchen door hangs a table: Monday 6:00 Petra, 14:00 Omar, Tuesday the other way round.|A shift is the time until somebody takes over from you. The table shows each change.
Plagiarism|Two students hand in the same paragraph about volcanoes, and it is also on Wikipedia.|From the Latin word for a kidnapper: somebody steals the child of another mind.
Counterargument|"Some say that bike lanes hurt shops. Yet sales on this street rose by 8 % after a year."|Counter means against: it runs against your own argument.
Thesis statement|The first paragraph ends: "Cities should close their centres to cars, because air, noise and shops all improve."|Greek "thesis" means something that you put down: you lay your claim on the table.
Swimlane diagram|Kitchen, waiter and guest each have their own row, and the order jumps from row to row until the food is on the table.|Like a swimming pool: everybody stays in their own lane.
Flowchart|On the wall by the printer: "Paper empty? Yes: tray 2. No: call Eva." Arrows show where to go next.|The work flows along the arrows, like water through pipes.
Merged cells|One wide field "Monday" stands above the three columns for morning, noon and evening.|To merge is to flow together, like two lanes of a road that become one.
Answer key|The second page says: 1 b, 2 a, 3 c. The teacher checks 25 papers in 5 minutes.|A key opens a lock, and this one opens every task on the page.
Reading comprehension|After a story about a fox the pupils answer: where did he sleep, and why was he afraid?|To comprehend is to grasp: the reader holds the idea, not only the letters.
Jigsaw method|Four groups read about four animals. Then one pupil from each group sits at a new table and tells the rest.|Like a puzzle: nobody has the whole picture until all pieces lie together.
Testimonial|On the page of a plumber: "He came at 7 pm on a Sunday and fixed it in 20 minutes. Jana, Brno".|It comes from the Latin word for witness: somebody tells what they saw themselves.
Open rate|800 people got the email, and 200 opened it. That is 25 %.|Think of real letters: it counts the opened envelopes, not the read pages.
Return policy|A clothes shop takes back a dress within 30 days, with the label still on it.|Return means to come back, and a policy is a rule for everybody. So nobody has to argue about each case.
Object pooling|A shooter keeps 200 bullets ready. A bullet that hits the wall disappears and is the next one fired.|Like a car pool: the cars stand ready, you take one and bring it back.
Atmospheric perspective|In the Mona Lisa, the hills behind her fade into blue mist.|Atmosphere is the air: more air in between, less color.
Background removal|Every shoe in an online shop stands on pure white, although it was photographed on a carpet.|The name says it: remove the back, keep the front.
Expand and contract|For one week the table has both name and full_name. When nothing reads name any more, it is deleted.|First the table grows (expand), later it shrinks (contract).
Distributed lock|Five servers wake up at midnight. The first one takes the lock in Redis and sends the invoices, the other four go back to sleep.|Distributed means over many machines: one lock that all of them can see.
Cache invalidation|A shop raises a price, deletes the saved copy at once, and the next visitor sees the new number.|Invalid means no longer good: the old copy loses its value.
Replay value|A card game is different every evening. A puzzle you solve once.|The value that is left when you play again.
Heightmap|A chocolate relief made from a photo: the brighter the spot, the thicker the chocolate.|A map of heights.
Pathfinding|Navigation finds a way around the closed bridge.|Find a path.
Navigation mesh|Lines on the floor of a factory show where people may walk.|A mesh, a net of flat pieces, laid over the floor for navigation.
Off-by-one error|A fence of 10 metres with a post every metre needs 11 posts, not 10.|The result is off by one.
Time scale|You watch a lecture at double speed.|The scale says how much game time fits into one real second.
Photorealism|A wax figure that visitors take for a guard.|Real like a photo.
Burned-in subtitles|A clip on a phone that you understand in a tram without sound.|Burned into the picture like a brand into wood.
Thumbnail|The cover of a magazine at the newsstand.|As small as the nail of your thumb.
Cost basis|You sell a house for 5 million. First you ask what you paid for it.|The cost that is the base for the profit.
`;

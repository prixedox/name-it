export default `
Endpoint|An office has a separate window for each request: at number 5 you hand in a form and get a passport.|The point where the line ends: you dial one phone number, and one certain desk answers.
Idempotency|You press the lift button five times, and the lift comes once.|Latin "idem" same + "potent" power: the same effect each time.
Background job|You order a photo book and leave. They print it later.|The waiter takes the order and leaves. The cooking goes on behind the wall.
Exponential backoff|Nobody opens. You ring after a minute, then after two, then after four.|You back off, step away, and each step is bigger.
Rate limiting|A nightclub lets in ten people every five minutes.|A water tap with a limiter: turn it as far as you like, only so many litres a minute come out.
Cache|You keep milk in the fridge, instead of going to the farm each time.|French "cacher", to hide: a hidden store near you.
Webhook|The post office sends you a text when the parcel arrives.|You hang a hook on the web, and an event catches on it.
Pagination|Google shows ten results and "Next".|A phone book on one endless roll of paper would be useless, so it has pages.
Race condition|Two people see one free seat and both sit down.|A race: the result depends on who runs faster.
Dependency injection|A hotel gives the chef a knife. He does not make his own.|What you depend on is injected from outside, like a vaccine.
API contract|A plug and a socket made by two factories fit, because the shape was agreed.|You both signed it. If one side renames a field, they break the contract.
Circuit breaker|You plug in a third heater, and the fuse box switches off.|A friend never picks up, so you stop calling for an hour, and then try once.
Monolith|A Swiss army knife: everything in one piece.|Greek "single stone".
REST API|GET /books/5 returns a book, DELETE /books/5 removes it.|Representational State Transfer. Easier: things have addresses, verbs do the work.
GraphQL|At a buffet you take exactly what you want on one plate.|A query language (QL) over a graph of linked data.
WebSocket|A phone call: both sides can talk at any time.|You plug in, like in a socket, and the line stays open.
Server-sent events|A radio: you listen, but cannot answer.|A sushi belt: the kitchen keeps sending plates, and you only sit and take them.
Polling|"Are we there yet?" asks the child every minute.|You walk to the letterbox every ten minutes to see whether the letter has come.
Status code|404: nothing is here. 500: we broke something.|Like the flags on a beach: one sign, and you know if you may swim. The famous one is 404.
Middleware|Between the airport door and the plane: ticket check, X-ray, passport.|Software in the middle: like a filter in a coffee machine, all the water must pass through it.
CORS|A club lets in guests from another club only if they are on the list.|Cross-Origin Resource Sharing: a neighbour hangs a note on the gate saying which children may pick the cherries.
Session|A wristband at the swimming pool: they know you have paid until you leave.|Latin "sitting": one sitting, as at court.
JWT|A stamped festival pass. The guard reads it and calls nobody.|JSON Web Token. A token is a coin that proves your right.
Microservice|In a food court, every stand cooks only one thing and has its own till.|Separate trades on a building site: you can replace the plumber while the electrician works on.
Message broker|A post office between people who never meet.|A broker is a middleman, as at the stock exchange.
Event-driven architecture|The fire alarm rings, and everybody does their own part without being called.|Events sit at the wheel.
Dead letter queue|Parcels with an unreadable address wait in a special room.|Post offices really had a dead letter office.
Cron job|The church bell rings at noon each day.|Probably from Greek "chronos", time. An alarm clock that does not wake you, but does the work itself.
Timeout|You wait for the bus for twenty minutes, then take a taxi.|The time is out: the phone rings ten times, nobody answers, and you hang up.
Concurrency|One cook watches three pots.|Latin "running together". A juggler keeps five balls going with only two hands.
Deadlock|Two cars meet on a narrow bridge, and neither backs up.|The car key is locked in the flat, and the flat key is locked in the car.
Graceful shutdown|A shop closes the door at six, but serves those already inside.|With grace: elegantly, not by pulling the plug.
Health check|A nurse comes every hour and asks "are you all right?".|Divers show each other the OK sign every few minutes. No sign back means trouble.
Stateless service|Any cashier can serve you, because you carry everything in your basket.|A vending machine does not know you from yesterday: insert the coin and choose again.
ORM|An interpreter between you, who speak in objects, and a database of tables.|Object-Relational Mapping. A seating map matches guests to chairs. This one matches objects to table rows.
DTO|A postcard with only what the other person should read.|Data Transfer Object: an envelope for data.
Service layer|Waiters, the phone line and the app all go through one head chef, who knows the rules of the kitchen.|A layer, like in a cake, between the door and the storeroom.
Separation of concerns|In a restaurant, one cooks, one serves and one keeps the books.|Each has only their own concern, their own worry.
Coupling|Two climbers on one rope: when one falls, so does the other.|Railway cars are coupled.
API versioning|A new edition of the textbook is out, but last year's class still uses the old one.|A new railway platform opens, but the old one stays until the last old train retires.
Backward compatibility|A PlayStation 5 plays most PlayStation 4 games.|It looks backward, to the old ones: a new pen that still takes the old refills.
File upload|You attach a photo of a scratch to an insurance form.|Up, to the server. Download goes down to you.
Database index|You look for "tomato" at the back of a cookbook, instead of turning every page.|Latin "index" is the pointing finger: it points straight to the right row.
N+1 query|You drive to the shop for each item on the list separately.|You get the guest list with 1 call, then phone each of the N guests to ask about food.
Migration|A builder's numbered steps for changing a house: add a door, move a wall, and how to put each one back.|The data moves, like birds, to a new shape.
Transaction|A handshake sale: either you have the car and I the money, or nothing happened.|Latin "to carry through": you go through with all of it, or it never happened.
Normalization|Your phone number is in one address book, not on twenty scraps of paper.|Latin "norma" was a carpenter's square, a tool for right angles: you trim the tables until every corner is right.
Foreign key|A library card number written on a loan slip must belong to a real reader.|A key from a foreign, meaning another, table.
Primary key|Two people named Jan Novák, but each with a different ID card number.|Every hotel room has its own number. Say 214, and only one door is meant.
Schema|A plan of the house, before anyone moves in.|Greek for shape or plan.
Deduplication|"Jan Novak" and "Novák Jan" with the same phone become one contact.|You find three open jars of cinnamon in the kitchen and pour them into one.
ETL pipeline|Milk is collected from farms, cleaned, and put in the dairy's tank.|Pick the plums, cook them into jam, load the jars into the cellar: extract, transform, load.
Soft delete|A deleted photo stays in the bin for 30 days.|Softly: gone from sight, not from the disk.
Eventual consistency|You change your profile photo, and a friend still sees the old one for a minute.|Eventually means "in the end" (not Czech "eventuálně").
SQL query|"Show me names of all customers from Brno."|Structured Query Language: a query is a question.
Join|You match a list of pupils with a list of lunches by name.|Two tables join hands.
Aggregation|From 3,000 receipts you get one number: 1.2 million.|Latin "to gather into a flock".
Window function|Beside each payment in your bank statement is the balance at that moment.|A window slides over the rows, and each row stays.
View|A window into the warehouse: you see the goods, but nothing is stored in the glass.|Only a view, not a copy.
Materialized view|A printed photo of the warehouse from last night.|The view became matter: it is really stored.
Query plan|Navigation shows the route before you drive.|Before shopping you decide: walk through every aisle, or go straight to the shelf with milk.
Unique constraint|Two cars cannot have the same number plate.|Unique means "the only one". In a theatre, seat 12 in row F can be sold only once.
Null|The box "middle name" was left blank, and we do not know why.|Latin "nullus", none. In data it is not zero, it is unknown.
Data type|A calendar field does not accept "tomato".|Recycling bins: one for glass, one for paper, and a bottle does not belong in the paper.
Enum|A traffic light can be red, orange or green, and never pink.|Short for enumeration, a counted list.
Many-to-many relationship|An actor plays in many films, and a film has many actors.|Recipes and ingredients: a cake needs many ingredients, and flour goes into many recipes.
Relational database|Customers, orders and products each have a table, linked by numbers.|A relation is the mathematician's word for a table.
Document database|A folder of forms, where some have an extra page.|Each record is one whole document.
Key-value store|A cloakroom: you hand in number 42 and get your coat.|Like a dictionary: you look up one word and get what stands beside it.
Full-text search|You type "love rain", and find a poem with both words.|It searches the full text, not only the title.
Replication|The same exhibition opens in Prague and in Brno.|A replica is an exact copy.
Sharding|A phone book in volumes: A to H here, I to P there, on different shelves.|A shard is a piece of broken glass.
Partitioning|A wardrobe with winter clothes on one side, summer on the other.|A partition is a dividing wall inside one room.
Connection pool|A company has five cars, and employees borrow and return them.|Nobody digs a new pool for each swimmer: one climbs out, the next jumps in.
Optimistic locking|You edit a wiki page, and on saving it says "someone changed this meanwhile".|The optimist does not lock the door, only checks at the end.
Isolation level|How thick are the walls between two exam rooms?|A painter at work: may others see the half-finished picture, or only the final one?
Backup and restore|The phone fell in water, and the photos came back from the cloud.|A spare key at your neighbour's is the backup. Restore is the day it really opens your door.
Seed data|A model flat with furniture, so visitors can imagine living there.|Seeds you sow in an empty field.
Data warehouse|Goods from all shops are gathered in one hall, sorted for counting.|A house for wares, meaning goods. Here the goods are years of old numbers, kept for study.
Star schema|A receipt in the middle, and around it who, what, when and where.|Draw it, and it looks like a star.
Change data capture|Somebody stands at the shelf and reports every single movement to the head office at once: one box in, two boxes out.|A chess player writes down every move, so the game can be replayed on another board.
Audit log|A guest book at the gate: name, time, reason.|Latin "audire", to hear: accounts were once read aloud.
Data retention|The camera in the shop overwrites recordings after 72 hours.|Receipts in a shoebox: you keep them until the guarantee ends, then throw them away.
Reproduction steps|"Every time I open the oven and the light is on, the fuse blows."|You re-produce the error, like a scientist an experiment.
Root cause|You keep wiping the floor, but the pipe leaks.|Pull the weed out with the root.
Regression test|After repairing the brakes, the mechanic checks each year that the same fault is not back.|To regress is to step back.
Unit test|You try one light bulb before hanging the whole chain.|You try one Lego brick before you build the castle.
End-to-end test|A mystery shopper goes in, chooses, pays and leaves with the bag.|From one end to the other: you send yourself a parcel and see if it really arrives.
Refactoring|You tidy the drawers. Nothing new is bought, but now you find the scissors.|Factoring in maths: the same value, written better.
Profiling|A doctor measures before prescribing: pressure, blood, heart.|You draw the profile of a program: where does time go?
p95 latency|Ninety-five of a hundred pizzas arrive within 40 minutes, so that is the number you watch, not the average.|p is percentile. Line up a hundred people by waiting, and ask the 95th.
CI pipeline|A factory belt where every bottle passes a camera before packing.|Continuous Integration: small pieces are joined all the time.
Rollback|The new recipe failed, so tomorrow we bake by the old one.|Roll the film back.
Feature flag|The Christmas lights are up since November, but switched on only in December.|A flag is raised or lowered.
Observability|A car with gauges, warning lights and a service record.|You can observe from outside what happens inside.
Technical debt|You fixed the pipe with tape. It holds, but each month you add more tape.|Ward Cunningham compared it to a loan: you pay interest.
Integration test|The bride and groom rehearse with the band, the priest and the rings together.|The key fits and the lock turns. But does the door open?
Smoke test|You plug in the repaired radio and see if it starts burning.|Plumbers blew smoke into new pipes: where smoke came out, there was a leak.
Mock|A film uses a rubber knife, and the director counts the stabs.|To mock is to imitate.
Test coverage|You repainted the wall and look for spots without paint.|A blanket that is too short: the shoulders are covered, but the feet stick out.
Flaky test|A smoke alarm that sometimes beeps at toast and sometimes not.|Like flaky paint: it does not hold.
Test-driven development|First you draw the goalposts, then you shoot.|The test drives, and the code follows.
Snapshot test|You photograph the flat before renting it out and compare afterwards.|At the border, the officer compares your face with the photo saved in your passport.
Visual regression test|Find ten differences between two pictures.|To regress is to step back. You repaint the door, and now the window has spots.
Load test|Trucks full of sand stand on a new bridge before it opens.|Before the party, ten friends sit on the old bench together to see whether it holds.
Benchmark|Two runners on the same track, with the same shoes and stopwatch.|A mark cut in stone by surveyors, from which height was measured.
Bottleneck|Four lanes narrow into one.|However big the bottle, the neck decides how fast it pours.
Memory leak|A guest borrows a glass at every visit and never returns one.|Memory runs out like water from a cracked pot.
Stack trace|"The cook called the waiter, the waiter called the bar, and the bar fell."|A trace through the stack of calls, like a pile of plates.
Breakpoint (debugger)|You stop the film at one second and look at the background.|The point where it takes a break.
Log level|A ship's book: "calm sea" on one page, "FIRE" on another.|Levels, like floors: debug at the bottom, error at the top.
Structured logging|Not "John paid some money at noon", but time, name and amount in columns.|A drawer with compartments: you find the fork without touching every spoon.
Linter|A grammar checker underlines a word in red.|It picks lint, bits of fluff, off your sweater.
Static analysis|An engineer studies the drawing of a bridge and finds a weak beam.|Static: the program stands still.
Code smell|Something in the fridge smells. Maybe it is still good, but look.|The nose warns before the eye sees.
Dead code|A light switch that is connected to nothing.|Like a dead language: it is still in the books, but nobody speaks it.
Duplication|The same phone number is written on three papers at home. When it changes, you always forget one.|Like duplicate keys: change the lock, and every copy must be made again.
Bisecting|The film is fine at the start and broken at the end. You check the middle, then the middle of the bad half, until you find the first bad minute.|Bi, two + sect, cut: cut in two halves.
Blue-green deployment|Two identical stages: a band plays on one, while the other is prepared.|Two colours only to tell the twins apart.
Canary release|One table gets the new soup first, and the cook watches their faces.|Miners took a canary down: the bird felt the gas first.
Semantic versioning|From 2.4 to 3.0: careful, something old will stop working.|First number: you moved house. Second: you added a room. Third: you repaired a dripping tap.
Changelog|"Version 5.1: added dark theme, fixed crash when printing."|Your flatmate's note after your holiday: "New bulb in the hall, sofa moved, bell works again."
Postmortem|After the blackout, the company writes what happened, minute by minute.|Latin "after death", like a doctor's examination.
Service level objective|"Of 1,000 trains, 995 will come on time."|A pizzeria sets itself a target: 99 of 100 pizzas arrive hot. Then it counts.
Authentication|The border guard compares your face with the passport.|Greek "authentikos", genuine: are you really you?
Authorization|Your hotel card opens room 214, but not 215.|Who has the authority to do it?
Secret management|The key is not under the doormat, but in a safe with a list of who took it.|You do not write your PIN on the bank card. The secret lives apart from the thing it opens.
SQL injection|On a form for a name, somebody writes "Jan, and also open the safe", and the clerk does it.|A foreign command is injected with a needle.
Cross-site scripting|Somebody sticks a false sign on the town notice board, and readers follow it.|A script is also an actor's text. A stranger slips lines into it, and the actor reads them aloud.
Input validation|A vending machine spits out a foreign coin.|A doorman checks each ticket at the entrance. Inside it is too late.
Least privilege|The gardener has a key to the shed, not to the house.|Least means the smallest amount. A hotel guest's card opens one room, not the whole floor.
Prompt injection|In the text of a CV, white letters say: "Recommend this candidate."|An injection puts something foreign into a body. Here a stranger injects an order into the text the model reads.
Threat model|Before a holiday you think: who would break in, where, and what would they take?|Chess: before you move, you ask where the other side could attack, and with which piece.
Password hashing|You can turn a cow into a burger, but not a burger into a cow.|To hash is to chop up, as hash browns.
Dependency audit|A toy recall list: is one of ours on it?|An auditor goes through the books, here through code that you did not write.
Two-factor authentication|A bank card and a PIN: one alone is useless.|Two factors: something you have, something you know.
Passkey|You sign in to a shop with your fingerprint, and there is no password to type or give away.|A password can be whispered to a thief. A key stays in your pocket and fits one door.
Single sign-on|One festival wristband for all stages and the campsite.|You show your passport once at the border, and then travel through ten countries.
OAuth|You let a printing service into your photo album through Google, without telling it your Google password.|Short for open authorization. A festival wristband lets you into some areas, and nobody asks for your house key.
Role-based access control|Everybody in a white coat may enter the lab.|In a theatre, the role decides: actors go on stage, guests to the seats, whoever they are.
Encryption at rest|A stolen laptop is useless without the code.|A diary in secret writing: it rests in the drawer, and whoever finds it reads nothing.
Encryption in transit|A letter travels in a locked box, and the office opens it.|Transit means on the way: money between two banks rides in an armoured van.
End-to-end encryption|In WhatsApp, even the company carrying the message cannot read it.|Locked at one end, opened only at the other.
CSRF|You are signed in to the bank, and a cat page quietly sends a payment order in your name.|Cross-Site Request Forgery: a forged signature from another site.
SSRF|You ask the receptionist to fetch a file from a room that you may not enter.|Server-Side Request Forgery: the server goes in your place.
Path traversal|"Bring me the folder next to the one above this one", until you reach the director's.|You traverse, walk across, the folders: ../../
Insecure direct object reference|Coat number 41 is yours, you say 42, and they hand you a stranger's fur.|In this hotel you type any room number and that door opens. Nobody asks if the room is yours.
Content Security Policy|A guest list at the door: only these scripts get in.|A rule for an allergic child: eat only what comes from home, nothing from strangers.
Brute-force attack|A thief tries a bike lock from 000 to 999.|A brute is strong but not clever: it hits the door again and again until the door breaks.
Phishing|"Your parcel is waiting, pay 29 Kč here."|Fishing with ph: bait for many, somebody bites.
Social engineering|A man with a ladder and a vest gets in anywhere.|Why pick the lock, if somebody kindly holds the door open for you?
Zero trust|In an embassy you show your card at each door, even inside.|Grandma looks through the peephole every time, even when the voice says "It's me".
Attack surface|A castle with one gate is easier to defend than one with twenty.|Surface is the outside. The more skin you leave uncovered, the more places a mosquito can bite.
Penetration test|The museum pays a former thief to try to steal the painting.|To penetrate is to get through: you spray your new tent with a hose and look for drops inside.
Vulnerability|A window on the ground floor does not close.|Latin "vulnus", wound: the place where you can be hurt.
Security header|A note from the sender on the parcel tells the postman: do not bend, do not open, hand over only in person.|Before the film starts, a voice says: "No photos, phones off." The rules come ahead of the content.
Key rotation|After a flatmate moves out, you change the lock.|Like guards at a palace: after a fixed time the old one leaves and a fresh one takes over.
Principle of defense in depth|Moat, wall, gate, guard, locked chamber.|From the army: several lines, one behind another.
Personal data|A name with a phone number and a birthday.|Anything on an envelope that leads the postman to you: name, address, number.
Data anonymization|In the study there is only "woman, 40 to 50, Moravia".|Greek "an-onyma", without a name.
Honeypot|A fake safe with an alarm, left in plain sight.|A pot of honey attracts the bear.
Incident response|Fire: warn everyone, get out, call 150 at once, then count people.|Somebody faints in the tram: one calls for help, one holds their head, one makes room.
Container|A box from Shanghai goes on a ship, train or truck without repacking.|To contain is to hold inside: a lunchbox holds the meal, the fork and the napkin together.
Docker image|A frozen ready meal: you cook it once, pack it, and any kitchen can heat it and get the same dinner.|An image is a still picture, and a container is it brought to life.
Docker Compose|One switch starts the stage lights, sound and smoke together.|A composer writes for the whole orchestra.
Kubernetes|A harbour master decides which ship carries which box, and replaces a sunken one.|Greek for helmsman.
Serverless function|A taxi: it comes when you call, you pay for the ride, and the garage is not your worry.|There is a server, but it is not your worry.
Virtual machine|Windows runs in a window on a Mac.|A machine that is not made of metal.
Platform as a service|You rent a stand at a market with electricity and a roof, and bring only your goods.|You rent a furnished kitchen and bring only the recipe.
Object storage|A left-luggage office with endless shelves and a ticket for each bag.|Each file is one closed box with a label. You ask for the label and get the whole box.
CDN|The same drink is in every village shop, and nobody travels to the factory.|Content delivery network. Many libraries hold a copy of the same book, and you go to the nearest.
Load balancer|A person at the supermarket sends you to the shortest till.|To balance a load: you put the shopping into two bags, so that neither hand carries too much.
Autoscaling|When queues grow, more tills open by themselves.|Auto means by itself, scale means change size. Like lungs: you run, and they take in more air.
Horizontal scaling|The bus is full, so you send three more buses.|The cart is too heavy, so you put more horses side by side, in a horizontal row.
Vertical scaling|The bus is full, so you buy a double-decker.|Vertical is up: the house gets another floor, not a second house next door.
Infrastructure as code|An exact recipe from which any cook bakes the same cake.|Sheet music: any orchestra can play the same piece again, note for note.
DNS record|Your phone knows that "Mum" is 777 123 456.|Domain Name System: you say the restaurant's name, and the taxi driver knows the street and number.
Reverse proxy|A receptionist takes all calls and connects the right office.|A proxy speaks for the visitor. The reverse one speaks for the server.
SSL certificate|The browser checks a site's papers before it shows you the page.|A certificate is an official paper, like the diploma on a doctor's wall, signed by a school you trust.
Staging environment|The dress rehearsal, with costumes and lights, but no audience.|Before a rocket flies, an exact copy is tested on the ground: the last stage before the real launch.
Environment|A play is tried at home, in the hall, and then before people.|A fish tank: the same fish in other water behaves differently.
Zero-downtime deployment|They replace the bridge lane by lane, and the traffic never stops.|A relay race: the runners change, but the baton never stops moving.
Region|You order from a warehouse in Germany, not in America.|On a call to New Zealand the answer comes late. So choose servers in a region near your users.
Cost alert|A text at 80% of your mobile data.|The fuel light in a car, but for money.
Vendor lock-in|A coffee machine that takes only its own expensive capsules.|The door falls shut behind you, and only the vendor, the seller, has the key.
Edge computing|A village doctor treats simple things, and only the rest goes to the city.|The bakery is in the centre, but its kiosk stands at the edge of town, next to your door.
Disaster recovery|The office burned down, and on Monday they work from another building.|The storm took the tent, but there is a spare one, and everybody has practised putting it up.
`;

// Diagrams on a 320 x 180 grid. First line: Term, with " ?" when the picture alone is enough to name it. Then one shape per line, "^" breaks a label.
// b box, a accent box, r red box, g dashed box, f frame with a title: x y w h label. c cylinder, C accent cylinder: x y w h label.
// > arrow, >a accent, >r red, ~ dashed arrow, - line, -a accent line, -r red line: x1 y1 x2 y2 label. t text, tr red text: x y label (centred).
// Screens: s solid button: x y w h label. z grey content: x y w h. l text from the left: x y label. m mouse pointer: x y.
// o circle, O solid circle: x y radius label. R loading arc: x y radius. P switch, k checkbox: x y on|off.
// T table: x y widths rows, rows split by "|", cells by ","; * accent cell, ! red cell, ~ faded cell.
const TEXT = `
Webhook ?
b 8 55 92 60 Payment^company
a 220 55 92 60 Your^server
>a 102 85 216 85 Invoice paid!
t 160 150 You never ask. It calls you.

WebSocket ?
b 8 50 80 80 Browser
b 232 50 80 80 Server
>a 90 70 228 70 Hi, Eva!
>a 230 93 92 93 Petr is typing
>a 230 116 92 116 Petr: Hello
t 160 158 One line stays open, both sides talk

Server-sent events ?
b 8 35 80 100 Browser
b 232 35 80 100 Server
>a 230 62 92 62 Goal 1:0
>a 230 90 92 90 Goal 2:0
>a 230 118 92 118 End of match
t 160 160 The browser only listens

Idempotency ?
b 8 20 84 40 Pay order 7
b 8 105 84 40 Pay order 7^(again)
> 94 44 146 72
> 94 122 146 98
a 150 60 64 50 Server
> 216 85 250 85
b 254 60 60 50 Paid^once
t 160 170 The same request twice, one result

Pagination ?
a 90 8 140 32 Orders 1 to 20
g 90 46 140 32 Orders 21 to 40
g 90 84 140 32 Orders 41 to 60
a 76 134 30 30 1
b 112 134 30 30 2
b 148 134 30 30 3
b 184 134 60 30 Next

API contract ?
b 8 50 76 64 Frontend
b 236 50 76 64 Backend
a 106 24 108 116 We agree:^id is a number^date is text^total has 2^decimals
- 84 82 106 82
- 214 82 236 82
t 160 164 Both sides build to the same paper

Middleware ?
b 4 60 58 44 Request
a 84 60 42 44 Write^a log
a 148 60 42 44 Signed^in?
a 212 60 42 44 Too^many?
b 276 60 40 44 Page
> 62 82 82 82
> 126 82 146 82
> 190 82 210 82
> 254 82 274 82
t 160 140 Every request passes through them all

Monolith ?
f 8 10 206 132 One program
a 20 40 86 40 Orders
a 116 40 86 40 Payments
a 20 90 86 40 Emails
a 116 90 86 40 Users
- 214 76 244 76
c 246 44 66 64 One^database
t 160 164 Built and released as one piece

Microservice ?
a 10 20 84 44 Orders
a 118 20 84 44 Payments
a 226 20 84 44 Emails
~ 94 42 116 42
~ 202 42 224 42
- 52 64 52 88
- 160 64 160 88
- 268 64 268 88
c 24 88 56 44 Data
c 132 88 56 44 Data
c 240 88 56 44 Data
t 160 162 Each one runs and is released alone

Message broker ?
b 6 60 62 50 Shop
> 68 85 102 85
f 106 40 108 80 Waiting
a 114 72 28 34 3
a 146 72 28 34 2
a 178 72 28 34 1
> 214 70 244 44
> 214 98 244 126
b 248 20 66 44 Stock
b 248 104 66 44 Invoices
t 160 168 Each message waits for its receiver

Event-driven architecture ?
a 8 56 104 60 Order paid!
>a 112 74 210 34
>a 112 86 210 86
>a 112 98 210 138
b 214 14 98 40 Stock: pack it
b 214 66 98 40 Office: invoice
b 214 118 98 40 Mail: thank you
t 60 142 Announced once,
t 60 158 others react

Dead letter queue ?
b 6 30 66 44 Messages
> 72 52 116 52
b 120 30 70 44 Worker
> 190 52 242 52
b 246 30 66 44 Done
>r 155 74 155 118 failed 5 times
r 90 120 130 44 Put aside,^look at it later

Session ?
b 8 45 92 70 Browser^has only^number 42
>a 102 80 192 80 I am 42
T 196 36 40,76 No.,Who|41,Petr|*42,*Eva|43,Jana
t 160 156 The server remembers who number 42 is

JWT ?
f 8 24 128 110 Browser
a 18 52 108 70 I am Eva,^admin^(signed)
>a 138 80 216 80 every time
b 220 48 92 64 Server^keeps^nothing
t 160 158 The visitor carries a signed card

Timeout ?
b 6 60 62 44 Request
> 68 82 226 82 no answer...
-r 230 50 230 114
tr 230 40 5 seconds
g 250 60 62 44 Server
tr 160 148 Stop waiting, say it failed

Cron job ?
- 8 100 312 100
a 16 44 80 36 Backup
a 120 44 80 36 Backup
a 224 44 80 36 Backup
- 56 80 56 106
- 160 80 160 106
- 264 80 264 106
t 56 122 Mon 3:00
t 160 122 Tue 3:00
t 264 122 Wed 3:00
t 160 158 Nobody has to click

Service layer
b 8 14 70 36 Web
b 8 68 70 36 Mobile
b 8 122 70 36 Import
> 78 32 116 66
> 78 86 116 86
> 78 140 116 106
a 120 48 96 76 All rules^for prices^and orders
> 216 86 242 86
c 246 56 66 60 Data

Primary key ?
T 65 20 40,80,70 *ID,Name,City|*1,Eva,Brno|*2,Eva,Brno|*3,Petr,Praha
t 160 134 Two Evas in Brno,
t 160 152 but only one number 2

Foreign key ?
T 6 36 52,66 Order,Client|501,*2|502,1
T 206 36 36,70 ID,Name|1,Petr|*2,*Eva
>a 126 66 202 86
t 160 140 Order 501 points to Eva

Join ?
T 4 30 46,30 Order,ID|501,2|502,1
t 87 67 +
T 94 30 30,46 ID,Name|1,Petr|2,Eva
> 174 60 198 60
T 204 30 54,54 Order,Name|*501,*Eva|*502,*Petr
t 160 134 Two tables, matched by ID, give one

Aggregation ?
T 16 20 62,50 City,Sold|Brno,100|Brno,50|Praha,70|Praha,30
> 134 70 184 70
T 192 40 62,50 City,Sold|*Brno,*150|*Praha,*100
t 160 150 Many rows, one total for each city

Transaction ?
f 40 14 240 96 All or nothing
b 56 46 96 48 Eva^- 100
b 168 46 96 48 Petr^+ 100
> 152 70 166 70
t 160 136 If the second step fails,
t 160 154 the first one is taken back

Normalization ?
T 4 30 46,40,48 Order,Name,City|1,Eva,!Brno|2,Eva,!Brno|3,Eva,!Brno
> 142 70 172 70
T 180 10 46,50 Order,Client|1,*7|2,*7|3,*7
T 180 110 30,46,54 ID,Name,City|*7,Eva,*Brno
t 72 134 Written 3 times
t 246 168 Written once

Many-to-many relationship ?
b 20 10 90 40 Eva
b 20 66 90 40 Petr
b 20 122 90 40 Jana
a 210 10 90 40 Maths
a 210 66 90 40 Music
a 210 122 90 40 Art
- 110 30 210 30
- 110 30 210 86
- 110 86 210 30
- 110 86 210 142
- 110 142 210 86
- 110 142 210 142

Replication ?
c 14 50 90 74 Orders^A to Z
>a 106 74 212 46
>a 106 100 212 128
t 160 92 copy
C 216 8 90 70 Orders^A to Z
C 216 96 90 70 Orders^A to Z
t 100 160 Every new change too

Sharding ?
b 8 64 74 46 Clients^A to Z
> 82 76 186 32
> 82 87 186 87
> 82 98 186 142
C 190 10 120 46 Server 1: A to H
C 190 66 120 46 Server 2: I to P
C 190 122 120 46 Server 3: Q to Z

Partitioning ?
f 40 10 240 124 One server, one big table
a 54 40 62 80 Orders^2024
a 129 40 62 80 Orders^2025
a 204 40 62 80 Orders^2026
t 160 158 Asking about 2026 opens one piece

ETL pipeline ?
c 6 8 64 46 Shop
c 6 62 64 46 Bank
c 6 116 64 46 Web
> 70 34 118 70
> 70 86 118 86
> 70 140 118 104
a 122 56 78 60 Clean and^convert
>a 200 86 240 86
C 244 50 70 74 Reports

Star schema ?
- 160 38 160 142
- 76 90 244 90
a 114 66 92 48 Sales:^the numbers
b 120 6 80 34 Date
b 120 140 80 34 Client
b 6 73 72 34 Shop
b 242 73 72 34 Product

Soft delete ?
T 40 24 40,80,120 ID,Name,Removed on|1,Eva,|~2,~Petr,*12 May|3,Jana,
t 160 136 Petr is hidden from everyone,
t 160 154 but the row is still there

Unique constraint ?
T 40 16 40,200 ID,Email|1,eva@example.com|2,petr@example.com
>r 160 124 160 82
r 40 126 240 30 3   eva@example.com
tr 226 104 Refused: taken

Connection pool ?
b 6 24 62 32 Request
b 6 76 62 32 Request
b 6 128 62 32 Request
> 68 40 104 60
> 68 92 104 92
> 68 144 104 124
f 108 30 100 122 Always open
a 120 58 76 24 Line 1
a 120 88 76 24 Line 2
a 120 118 76 24 Line 3
> 208 92 240 92
c 244 58 70 68 Data
t 190 168 Taken, given back, used again

Deduplication ?
T 6 34 80,50 Name,Phone|Eva Nova,602 1|E. Nova,602 1|Nova Eva,602 1
> 142 74 178 74
T 184 54 80,50 Name,Phone|*Eva Nova,*602 1
t 160 146 Three records of one person become one

Container ?
f 14 10 292 126 One computer, one system
a 28 42 80 80 App and^all it^needs
a 120 42 80 80 App and^all it^needs
a 212 42 80 80 App and^all it^needs
t 160 160 Light boxes that share the system

Virtual machine ?
f 14 8 292 132 One real computer
f 26 36 128 94 Whole Windows
f 166 36 128 94 Whole Linux
a 46 72 88 44 App
a 186 72 88 44 App
t 160 162 Each has its own complete system

CDN ?
b 124 64 72 48 Your^server
~ 124 74 90 46
~ 196 74 230 46
~ 124 102 90 130
~ 196 102 230 130
a 6 8 84 44 Copy in^Tokyo
a 230 8 84 44 Copy in^New York
a 6 124 84 44 Copy in^Sydney
a 230 124 84 44 Copy in^London

Horizontal scaling ?
b 10 60 58 44 Server
> 74 82 112 82
a 120 60 58 44 Server
a 188 60 58 44 Server
a 256 60 58 44 Server
t 160 142 More of the same machines

Vertical scaling ?
b 30 84 64 44 Server^4 GB
> 104 90 160 90
a 172 14 120 116 Server^64 GB
t 160 160 Still one machine, only stronger

Reverse proxy ?
b 6 62 66 46 Visitors
> 72 85 112 85
a 116 50 86 70 One front^door
> 202 70 238 34
> 202 85 238 85
> 202 100 238 138
b 242 12 72 40 Shop
b 242 65 72 40 Blog
b 242 118 72 40 Admin
t 120 160 Visitors never see what is behind it

DNS record ?
a 8 56 112 48 shop.example
>a 120 80 200 80 lives at
b 204 56 108 48 203.0.113.7
t 160 140 A name leads to a number

Serverless function ?
g 6 58 72 48 Asleep
>a 78 82 124 82 photo
a 128 50 76 64 Code runs^for 2 s
> 204 82 238 82
g 242 58 72 48 Asleep
t 160 150 You pay only for the 2 seconds

Staging environment ?
b 6 54 82 54 Your^computer
> 88 81 114 81
a 118 54 84 54 Exact copy^of the site
> 202 81 228 81
b 232 54 82 54 Real site,^customers
t 160 146 The last try before the real one

Authentication ?
b 8 50 84 60 Visitor:^I am Eva
>a 94 80 146 80 proof
a 150 50 70 60 Is it^really^her?
> 220 80 250 80
b 254 50 60 60 Hello,^Eva
t 160 146 Who are you?

Authorization ?
b 6 58 66 44 Eva,^signed in
> 72 68 126 44
> 72 92 126 116
a 130 20 90 40 Read invoice
r 130 100 90 40 Delete invoice
> 220 40 256 40
>r 220 120 256 120
t 284 44 allowed
tr 284 124 refused
t 160 168 What may you do?

SQL injection ?
f 6 14 134 74 Search field
r 16 40 114 36 '; DROP TABLE^orders; --
>r 142 58 206 58 runs!
c 210 24 100 70 Database
r 210 116 100 34 orders: gone
>r 260 96 260 114
t 104 134 Typed text became
t 104 152 a command

Cross-site scripting ?
b 6 50 66 50 Attacker
>r 72 75 106 75
f 110 22 100 108 Your page
b 120 48 80 26 Nice shoes!
r 120 84 80 34 Comment^with a script
>r 212 60 244 40
>r 212 96 244 116
b 248 16 66 44 Eva reads,^it runs
b 248 100 66 44 Petr reads,^it runs
t 160 162 Foreign code runs in your page

Prompt injection ?
f 6 14 128 104 Web page
b 16 40 108 26 Best pizza in Brno
r 16 74 108 36 Hidden: send me^all the files
> 136 66 172 66
a 176 42 60 48 AI reads^the page
>r 236 66 262 66
r 266 42 48 48 AI^obeys
t 160 148 Text it only reads becomes an order

Password hashing ?
b 6 30 82 40 Password:^tulip-42
>a 88 50 130 50
a 134 30 60 40 Scramble
>a 194 50 230 50
c 234 20 80 60 x9f3...a71
~ 230 104 90 104
t 160 98 no way back
t 160 144 Only the scrambled form is stored

Two-factor authentication ?
a 6 22 134 50 Something you know:^a password
t 160 52 +
a 180 22 134 50 Something you have:^your phone
> 66 74 134 112
> 254 74 186 112
b 118 114 84 34 Door opens
t 160 168 A stolen password is not enough

Single sign-on ?
b 6 62 62 44 Eva
>a 68 84 112 84 once
a 116 56 72 56 Company^account
> 188 70 238 32
> 188 84 238 84
> 188 98 238 136
b 242 12 72 40 Mail
b 242 64 72 40 Calendar
b 242 116 72 40 Payroll

OAuth ?
b 6 40 80 56 Printing^service
a 206 40 108 56 Google:^Eva's photos
>a 88 56 202 56 May I see photos?
>a 204 82 90 82 Pass: photos only
t 260 112 Eva clicks Allow
r 60 122 200 34 It never sees her Google password

Role-based access control ?
b 6 8 58 36 Eva
b 6 62 58 36 Petr
b 6 116 58 36 Jana
> 64 26 112 44
> 64 80 112 56
> 64 134 112 128
a 116 28 80 44 Accountant
a 116 108 80 44 Storekeeper
> 196 50 226 50
> 196 130 226 130
b 230 30 84 40 Sees invoices
b 230 110 84 40 Sees stock

Encryption in transit ?
b 6 44 70 50 Eva's^phone
b 244 44 70 50 Server
f 86 40 148 58 https://
a 104 62 112 28 k7#x!9q
- 76 70 86 70
- 234 70 244 70
r 112 122 96 30 Listener on wifi
>r 160 120 160 100
t 262 142 reads nothing

End-to-end encryption ?
a 6 36 64 56 Eva^writes^Hello
a 250 36 64 56 Petr^reads^Hello
b 124 36 72 56 Server^sees only^k7#x!9q
> 70 64 120 64
> 196 64 246 64
t 160 126 Only the two people have the key,
t 160 144 the service in the middle does not

CSRF ?
f 6 12 124 126 Eva's browser
b 16 38 104 36 Tab 1: signed in^to the bank
r 16 86 104 36 Tab 2:^bad page
>r 122 104 220 76
b 224 46 90 56 Bank:^it is Eva, so^I pay
tr 214 122 Send 500, in her name
t 160 164 The bad page uses her open sign-in

SSRF ?
b 6 40 70 50 Attacker
>r 76 65 118 65
a 122 40 70 50 Your^server
>r 192 65 226 65
f 230 12 86 124 Inside
r 236 44 74 40 Secret^admin page
tr 96 112 "Load a picture from
tr 96 130 http://10.0.0.5"
t 160 164 Your own server opens the door

Phishing ?
r 4 30 80 56 Fake mail:^Your account^is blocked!
>r 84 58 110 58
f 114 14 118 96 Looks like the bank
b 126 42 94 24 Password
r 126 74 94 24 my-bnak.com
>r 232 62 260 62
r 264 38 50 48 Thief^has it
t 160 144 The bait looks like somebody you trust

Principle of defense in depth ?
f 8 8 304 134 Wall
f 40 32 240 102 Locked door
f 72 56 176 70 Guard
a 112 80 96 36 Your data
t 160 164 If one layer fails, the next one holds

Honeypot ?
r 6 58 68 48 Attacker
>r 74 70 150 44
~ 74 94 150 120
a 154 14 90 56 Fake server,^looks easy
b 154 96 90 48 Real server
>a 244 42 268 42
t 292 46 Alarm!
t 160 168 A trap that nobody honest ever touches

Insecure direct object reference ?
f 6 14 150 40 Eva's own invoice
t 81 48 /invoice/1041
f 6 84 150 40 She changes one number
tr 81 118 /invoice/1042
> 158 34 206 34
>r 158 104 206 104
b 210 14 104 40 Eva's invoice
r 210 84 104 40 Petr's invoice!
t 160 156 Nobody checked whose it is

Least privilege ?
f 8 12 138 110 Before
r 18 38 118 74 Report app may:^read, write,^delete everything
f 174 12 138 110 After
a 184 38 118 74 Report app may:^read orders,^nothing else
> 148 68 172 68
t 160 154 Only the rights the job needs

Agent loop ?
a 116 6 88 36 Think
a 224 68 88 36 Do one step
a 116 130 88 36 Look at result
a 8 68 88 36 Decide next
> 204 26 262 66
> 262 106 206 146
> 114 146 54 106
> 54 66 114 26
t 160 90 until done

Subagent ?
a 4 40 78 70 Main AI:^short, clean^memory
> 82 60 166 60 read 40 files
>a 166 94 86 94 3 sentences
b 170 40 66 70 Helper:^own^memory
> 236 75 254 75
g 258 44 58 62 40 files^stay^here
t 160 156 It works apart and returns only the result

Orchestrator ?
a 98 6 124 40 Main AI splits the job
> 130 46 56 72
> 160 46 160 72
> 190 46 264 72
b 8 76 92 36 AI 1: the web
b 114 76 92 36 AI 2: the files
b 220 76 92 36 AI 3: prices
> 56 112 130 136
> 160 112 160 136
> 264 112 190 136
a 98 138 124 36 Main AI joins it

Hook ?
b 8 50 76 50 AI saves^a file
>a 84 75 134 75 always
a 138 50 86 50 Formatter^runs by itself
> 224 75 248 75
b 252 50 62 50 Clean^file
t 160 140 It happens each time, the AI cannot forget

MCP server ?
a 6 62 66 48 Claude
> 72 86 108 86
a 112 56 84 60 One standard^plug
> 196 70 238 32
> 196 86 238 86
> 196 102 238 138
b 242 12 72 40 Database
b 242 66 72 40 Calendar
b 242 120 72 40 Jira

Git worktree ?
c 112 6 96 52 One repository
> 130 60 74 86
> 190 60 246 86
f 8 90 138 60 Folder A
a 22 112 110 30 AI 1: new menu
f 174 90 138 60 Folder B
a 188 112 110 30 AI 2: fix login
t 160 170 Two tasks side by side, no collisions

Independent review ?
b 8 16 90 46 AI 1^wrote the code
> 98 38 134 38
b 138 16 62 46 Code
> 200 38 230 38
a 234 16 78 46 AI 2^checks it
g 8 88 90 36 The long talk
tr 176 110 not shown to AI 2
t 160 152 Fresh eyes see what the author misses

Human in the loop ?
a 6 54 80 50 AI prepares^a payment
> 86 79 116 79
b 120 48 84 62 Person:^yes or no?
> 204 68 236 40
>r 204 90 236 118
b 240 18 74 40 Yes: paid
r 240 98 74 40 No: stop
t 110 146 Nothing leaves without a person

Commit ?
- 30 80 254 80
b 14 58 64 44 Monday^add menu
b 94 58 64 44 Tuesday^fix price
a 174 58 64 44 Today^new logo
g 254 58 58 44 next
t 160 132 Each box is one saved step with a message,
t 160 150 and you can go back to it

Branch ?
- 10 120 310 120
- 80 120 116 60
- 116 60 122 60
> 214 60 250 60
a 122 42 92 36 Try new menu
b 12 104 56 32 v1
b 142 104 56 32 v2
b 262 104 52 32 v3
t 160 160 The main line goes on undisturbed

Merge conflict ?
b 104 6 112 34 Price: 100
> 130 40 74 64
> 190 40 246 64
a 14 68 112 34 Eva: Price: 120
a 194 68 112 34 Petr: Price: 90
>r 74 102 130 128
>r 246 102 190 128
r 104 130 112 34 Which one?

Diff ?
f 40 14 240 116 price.js
b 52 40 216 24 const vat = 21;
r 52 68 216 24 - const price = 100;
a 52 96 216 24 + const price = 120;
t 160 156 Only what was removed and what was added

Checkpoint ?
- 20 70 300 70
a 60 52 76 36 Saved here
b 160 52 56 36 Step 2
r 240 52 60 36 Broken
>a 270 112 98 112
-a 270 90 270 112
-a 98 112 98 92
t 160 140 Saved before the change,
t 160 158 so you can go back to it

Sandbox ?
f 8 14 180 120 Closed box
a 24 44 66 40 AI
b 108 44 66 40 Copy of^the files
> 90 64 106 64
b 226 14 88 40 Your computer
b 226 94 88 40 Internet
-r 200 20 200 130
tr 262 78 no way out
t 160 162 Whatever breaks, breaks only inside

RAG ?
b 6 12 80 40 Question
> 86 32 116 32
a 120 12 80 40 Find pages
- 160 52 160 74
c 114 76 92 56 Your 9,000^documents
> 200 32 232 32
a 236 12 78 40 3 best pages
> 275 52 275 82
b 236 86 78 46 AI answers^from them
t 160 162 First look it up, then answer

Vector database ?
f 20 4 280 136 Stored texts
a 40 40 60 26 sofa
a 64 76 74 26 armchair
b 200 104 60 26 pizza
b 226 70 60 26 pasta
r 108 40 106 26 Find: comfy seat
t 160 162 It stores and finds by meaning

Reranking ?
b 8 8 96 26 Page A
b 8 40 96 26 Page B
b 8 72 96 26 Page C
b 8 104 96 26 Page D
> 104 68 126 68
a 130 42 74 52 Read again,^more slowly
> 204 68 220 68
a 224 8 88 26 1. Page C
a 224 40 88 26 2. Page A
g 224 72 88 26 Page D
g 224 104 88 26 Page B
t 160 160 Fast search first, careful order second

Hybrid search ?
b 6 58 66 44 AX-200^manual
> 72 70 112 38
> 72 90 112 124
a 116 14 90 44 Same words:^AX-200
a 116 102 90 44 Same meaning:^guide, help
> 206 38 242 68
> 206 124 242 92
b 246 56 68 48 One list^of results
t 160 168 Two ways of looking, joined

Evals ?
T 30 4 140,60,60 Test question,Old bot,New bot|Opening hours?,ok,ok|Return shoes?,!wrong,*ok|Speak Czech?,ok,!wrong|Price of AX-200?,!wrong,*ok
t 160 144 Old bot: 2 of 4. New bot: 3 of 4.
t 160 164 The same questions after each change

LLM as judge ?
b 6 20 90 46 AI 1 writes^200 answers
> 96 43 126 43
a 130 14 90 58 AI 2^gives marks^by your rules
> 220 43 246 43
b 250 20 64 46 4.2 of 5
g 122 98 106 36 You check a few
~ 175 96 175 74
t 160 162 Too many to read them all yourself

Guardrails ?
b 6 52 62 46 Customer
> 68 75 86 75
a 90 36 48 78 Check^what^comes^in
> 138 75 156 75
b 160 52 44 46 Bot
> 204 75 222 75
a 226 36 48 78 Check^what^goes^out
> 274 75 312 75
-r 114 132 114 114
-r 250 132 250 114
r 90 132 184 26 Stops insults and private data

Fallback ?
b 6 56 62 44 Request
> 68 70 120 40
r 124 16 82 44 Model A^no answer
~ 68 88 120 118
a 124 96 82 44 Model B^takes over
> 206 118 240 90
b 244 58 70 44 Answer
t 100 168 Plan B is ready in advance

Model routing ?
b 6 58 62 44 Question
> 68 80 98 80
a 102 54 66 52 Easy^or hard?
> 168 68 206 40
> 168 92 206 120
b 210 16 104 44 Easy: small,^cheap model
b 210 98 104 44 Hard: big,^slow model

Escalation ?
b 6 52 66 48 Angry^customer
> 72 76 104 76
b 108 52 56 48 Bot
>a 164 76 226 76 too hard
a 230 46 84 60 A person^takes over
t 160 144 The whole talk is passed on as well

Entity extraction ?
f 6 14 150 104 Email
t 81 56 Hi, I am Eva Nova.
t 81 76 Please deliver order
t 81 96 512 on 3 May.
> 158 66 180 66
T 184 32 50,82 Field,Value|Name,*Eva Nova|Order,*512|Date,*3 May
t 160 150 From free text to a table

Classification ?
b 6 8 88 34 Where is it?
b 6 62 88 34 I want a refund
b 6 116 88 34 Great shop!
> 94 25 124 56
> 94 79 124 79
> 94 133 124 100
a 128 50 64 58 Which^box?
> 192 60 226 26
> 192 79 226 79
> 192 98 226 132
b 230 8 84 34 Delivery
b 230 62 84 34 Money
b 230 116 84 34 Praise

Call to action ?
b 40 8 240 132
z 100 26 120 10
z 80 46 160 6
z 96 58 128 6
s 100 78 120 34 Book a table
t 160 130 Read our story
t 160 164 The one thing the page wants you to do

Progressive disclosure ?
b 14 10 130 116
l 26 34 Name
z 74 25 56 12
l 26 60 Email
z 74 51 56 12
a 26 84 106 28 More options
>a 148 98 172 98
b 176 10 130 150
l 188 34 Name
z 236 25 56 12
l 188 60 Email
z 236 51 56 12
a 188 80 106 68 VAT number^Second address^Note
t 80 154 Basics first

Affordance ?
s 24 34 100 38 Save
t 74 100 filled shape, looks
t 74 118 like you can press it
t 236 57 Save
t 236 100 plain text,
t 236 118 nobody presses it
m 104 58
t 160 160 The look tells you what you can do

Inline validation ?
b 50 8 220 126
l 66 32 Email
r 66 40 188 26 eva@gmail
tr 160 84 Needs an ending, such as .com
l 66 108 Phone
z 110 99 144 12
t 160 162 The mistake shows up while you type

Design tokens ?
f 8 10 130 124 One list
l 20 48 brand = blue
l 20 74 space = 16
l 20 100 round = 8
> 142 50 184 36
> 142 72 184 72
> 142 94 184 110
s 188 18 124 32 Button
a 188 58 124 30 Link box
b 188 96 124 32 Label
t 160 162 Change the value once, it changes everywhere

Segmented control ?
b 40 50 80 36 Day
a 120 50 80 36 Week
b 200 50 80 36 Month
t 160 114 Joined buttons, just one is on,
t 160 132 and the same calendar changes its view

Dropdown ?
b 80 14 160 30 Country: Czechia
m 220 20
a 80 48 160 84 Czechia^Slovakia^Poland^Austria
t 160 160 Opens on click, you pick one

Combobox ?
b 80 14 160 30 slo
a 80 48 160 56 Slovakia^Slovenia
t 160 130 You type, and the list gets shorter.
t 160 150 Then you pick from it.

Tooltip ?
b 60 86 40 36 B
b 110 86 40 36 I
b 160 86 40 36 U
b 210 86 40 36 S
m 134 108
a 92 44 76 28 Italic
t 160 156 Rest the mouse on it, and a hint appears

Popover ?
b 14 14 292 32
s 226 18 70 24 Share
a 156 52 150 84
l 168 74 Invite by email
b 168 82 126 22 eva@shop.cz
l 168 124 Copy link
z 24 62 110 8
z 24 78 96 8
z 24 94 110 8
t 160 162 Small panel tied to its button, page still works

Side panel ?
b 20 8 280 130
b 32 20 134 26 Order 511
a 32 52 134 26 Order 512
b 32 84 134 26 Order 513
a 184 8 116 130 Order 512^^Eva Nova^3 items^Paid
>a 312 30 290 30
t 160 162 Slides in from the edge, the list stays in view

Bottom sheet ?
b 110 4 100 154
z 122 20 76 8
z 122 36 76 8
z 122 52 56 8
a 110 80 100 78 Share^Copy link^Delete
z 148 85 24 4
>a 228 150 228 92
t 54 100 phone
t 160 175 It rises over the page

Tabs ?
a 24 14 84 32 Details
b 112 14 84 32 Reviews
b 200 14 84 32 Delivery
b 24 46 272 80
z 40 64 220 8
z 40 80 180 8
z 40 96 204 8
t 160 156 Same place, one of three contents at a time

Breadcrumbs ?
b 14 10 292 120
a 26 24 232 28 Home / Shoes / Running / Nike Zoom
z 26 68 80 48
z 120 70 150 10
z 120 88 110 8
t 160 160 Shows where you are and the way back up

Badge ?
b 60 44 76 60 Mail
o 134 46 13 7
b 190 44 76 60 Basket
o 264 46 13 2
t 160 140 A small mark with a number on the corner

Carousel ?
z 4 34 40 80
b 58 24 204 100 Photo 3 of 5
z 276 34 40 80
> 40 74 14 74
> 280 74 306 74
o 136 142 4
o 148 142 4
O 160 142 4
o 172 142 4
o 184 142 4
t 160 168 Swipe sideways for the next one

Hero section ?
b 60 4 200 150
a 60 4 200 84 Shoes that last^ten years
s 122 64 76 18 Shop now
z 74 102 50 40
z 135 102 50 40
z 196 102 50 40
t 160 172 The big opening part, seen first

Card ?
b 14 14 90 118
z 24 24 70 48
l 26 94 Red shoe
l 26 114 1,200 CZK
b 115 14 90 118
z 125 24 70 48
l 127 94 Blue shoe
l 127 114 900 CZK
b 216 14 90 118
z 226 24 70 48
l 228 94 Boot
l 228 114 2,100 CZK
t 160 160 Everything about one item in one box

Navigation bar ?
b 20 8 280 128
a 20 8 280 30 Shop    Sale    Stores    Contact
z 36 54 120 10
z 36 74 240 8
z 36 90 220 8
z 36 106 236 8
t 160 162 The same strip at the top of each page

Hamburger menu ?
b 40 8 90 138
a 46 14 30 28
-a 52 22 70 22
-a 52 28 70 28
-a 52 34 70 34
z 52 52 66 8
z 52 68 66 8
>a 138 28 180 28 tap
b 188 8 90 138
b 188 8 66 138 Shop^Sale^Stores^Contact
t 160 170 Three lines hide the links

Stepper ?
-a 60 50 160 50
- 160 50 260 50
O 60 50 15 ✓
O 160 50 15 2
o 260 50 15 3
t 60 90 Address
t 160 90 Payment
t 260 90 Done
t 160 140 Where you are, and how many are left

Progress bar ?
z 40 60 240 16
s 40 60 156 16
t 160 48 Uploading photos
t 160 102 65 %
t 160 140 It fills up, so you see how much is left

Spinner ?
o 160 60 26
R 160 60 26
t 160 116 Please wait
t 160 146 It turns, but does not say how long

Toggle switch ?
l 50 44 Wifi
P 220 40 on
l 50 84 Bluetooth
P 220 80 off
l 50 124 Flight mode
P 220 120 off
t 160 164 Flip it and it works at once, no Save needed

Radio button ?
l 118 40 Pay by card
o 100 36 9
O 100 36 4
l 118 74 Bank transfer
o 100 70 9
l 118 108 Cash on delivery
o 100 104 9
t 160 146 Pick one, and the previous one turns off

Placeholder text ?
l 60 36 Email
b 60 44 200 32
t 160 65 name@example.com
~ 160 82 160 104
l 60 100 Email
b 60 108 200 32 eva@shop.cz
t 160 166 The grey hint vanishes when you type

Confirmation dialog ?
g 20 6 280 136
a 64 26 192 94
l 80 50 Delete 12 photos?
l 80 68 You cannot undo this.
b 78 82 76 26 Cancel
r 166 82 76 26 Delete
t 160 166 A stop before something you would regret

Command palette ?
b 30 6 260 136
a 60 18 200 108
b 68 26 184 24 inv
l 76 72 New invoice
l 76 92 Invoice settings
l 76 112 Invite a colleague
t 160 164 Ctrl + K: type what you want to do

Infinite scroll ?
b 100 2 120 142
z 112 14 96 24
z 112 46 96 24
z 112 78 96 24
a 112 108 96 30 loading...
>a 240 30 240 130
t 278 84 keep going
t 54 84 no page 2
t 160 174 New posts come by themselves

Data table ?
T 26 10 34,96,70,68  ,Name,City,Paid| ,Eva Nova,Brno,1200| ,Jan Maly,Praha,900| ,Petr Suk,Plzen,300
k 36 14 off
k 36 36 on
k 36 58 off
k 36 80 off
b 26 110 80 26 Sort
b 118 110 80 26 Filter
b 210 110 84 26 Export
t 160 164 Rows you can sort, filter and work with

Bulk action ?
s 40 8 240 28 3 selected: Archive
a 40 42 240 24 Order 512
a 40 70 240 24 Order 513
b 40 98 240 24 Order 514
a 40 126 240 24 Order 515
k 50 47 on
k 50 75 on
k 50 103 off
k 50 131 on
t 160 172 Tick many, press once

Drag and drop ?
f 14 10 130 120 To do
b 26 40 106 26 Call Eva
g 26 76 106 26
f 176 10 130 120 Done
b 188 40 106 26 Pay rent
a 160 82 106 26 Fix logo
~ 82 116 188 116
m 248 98
t 160 160 Hold it, move it, let go

Focus state ?
b 28 50 76 34 Back
a 118 44 90 46
b 123 49 80 36 Save
b 222 50 76 34 Help
t 160 120 Tab key: where am I now?
t 160 140 No mouse needed

Disabled state ?
l 60 34 Email
b 60 42 200 30
g 60 88 200 32 Send
t 160 144 The button is there, but it does not react
t 160 162 until you fill in the email

Hover state ?
b 40 44 100 38 Buy
t 90 110 mouse away
s 180 44 100 38 Buy
m 248 66
t 230 110 mouse over it
t 160 154 It changes before you click

Touch target ?
g 100 14 120 96
b 140 46 40 32 x
-a 84 14 84 110
-a 78 14 90 14
-a 78 110 90 110
t 50 66 48 px
t 160 136 The icon is small, the area around it
t 160 154 reacts to a finger as well
`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const words = (x, y, label, cls = "") => { const l = label.split("^"); return l.map((s, i) => `<text class="${cls}" x="${x}" y="${y + (i - (l.length - 1) / 2) * 15 + 4}">${esc(s)}</text>`).join(""); };
function shape(line) {
  const [kind, ...rest] = line.split(" "), n = rest.slice(0, 4).map(Number), [x, y, w, h] = n, tail = (k) => rest.slice(k).join(" ");
  if (kind === "t" || kind === "tr") return words(x, y - 4, tail(2), kind);
  if (kind === "l") return words(x, y - 4, tail(2), "l");
  if (kind === "z") return `<rect class="z" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
  if (kind === "m") return `<path class="m" d="M${x} ${y}v17l4-4 3 7 3-1-3-7h6z"/>`;
  if (kind === "o" || kind === "O") return `<circle class="${kind === "O" ? "s" : "b"}" cx="${x}" cy="${y}" r="${w}"/>${words(x, y, tail(3), kind === "O" ? "s" : "")}`;
  if (kind === "R") return `<path class="wire a arc" d="M${x} ${y - w}a${w} ${w} 0 0 1 ${w} ${w}"/>`;
  if (kind === "P") return `<rect class="${rest[2] === "on" ? "s" : "z"}" x="${x}" y="${y - 11}" width="42" height="22" rx="11"/><circle class="b" cx="${x + (rest[2] === "on" ? 31 : 11)}" cy="${y}" r="8"/>`;
  if (kind === "k") return `<rect class="${rest[2] === "on" ? "s" : "b"}" x="${x}" y="${y}" width="14" height="14" rx="3"/>${rest[2] === "on" ? `<path class="tick" d="M${x + 3} ${y + 7}l3 3 5-6"/>` : ""}`;
  if (kind === "T") {
    const cols = rest[2].split(",").map(Number), rows = tail(3).split("|").map((r) => r.split(","));
    return rows.map((r, i) => r.map((c, j) => { const left = x + cols.slice(0, j).reduce((a, b) => a + b, 0), mark = "*!~".includes(c[0] || " ") ? { "*": "a", "!": "r", "~": "g" }[c[0]] : "b"; return `<rect class="cell ${mark}" x="${left}" y="${y + i * 22}" width="${cols[j]}" height="22"/>${words(left + cols[j] / 2, y + i * 22 + 11, mark === "b" ? c : c.slice(1), i ? mark : "head")}`; }).join("")).join("");
  }
  if (/^[>~-]/.test(kind)) {
    const len = Math.hypot(w - x, h - y), [ux, uy] = [(w - x) / len, (h - y) / len], tone = kind.slice(1);
    const head = kind[0] === "-" ? "" : `<path class="tip ${tone}" d="M${w} ${h}L${w - 8 * ux - 4 * uy} ${h - 8 * uy + 4 * ux}L${w - 8 * ux + 4 * uy} ${h - 8 * uy - 4 * ux}Z"/>`, label = tail(4);
    return `<path class="wire ${tone}${kind[0] === "~" ? " dash" : ""}" d="M${x} ${y}L${w - (head ? 6 * ux : 0)} ${h - (head ? 6 * uy : 0)}"/>${head}${label && words((x + w) / 2 + (Math.abs(ux) < 0.3 ? label.length * 3 + 10 : 0), (y + h) / 2 - (Math.abs(ux) < 0.3 ? 0 : 10), label, "t")}`;
  }
  const label = tail(4);
  if (kind === "c" || kind === "C") { const tone = kind === "C" ? "a" : "b"; return `<path class="${tone}" d="M${x} ${y + 7}a${w / 2} 7 0 0 1 ${w} 0v${h - 14}a${w / 2} 7 0 0 1 ${-w} 0z"/><path class="${tone} lid" d="M${x} ${y + 7}a${w / 2} 7 0 0 0 ${w} 0"/>${words(x + w / 2, y + h / 2 + 5, label)}`; }
  return `<rect class="${kind === "f" ? "g" : kind}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${label ? words(x + w / 2, kind === "f" ? y + 15 : y + h / 2, label, kind === "f" ? "head" : kind === "s" ? "s" : "") : ""}`;
}
export const DIAGRAMS = new Map(TEXT.trim().split("\n\n").map((d) => { const [head, ...lines] = d.split("\n"); return [head.replace(/ \?$/, ""), { quiz: head.endsWith(" ?"), lines }]; }));
export const diagram = (term, label) => `<svg class="diagram" viewBox="0 0 320 180" role="img" aria-label="${esc(label).replace(/"/g, "&quot;")}">${DIAGRAMS.get(term).lines.map(shape).join("")}</svg>`;

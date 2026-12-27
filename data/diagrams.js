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

Component ?
a 14 40 92 64 Product box^(written once)
> 110 60 160 30
> 110 72 160 72
> 110 84 160 116
b 164 12 142 34 Red shoe, 1200
b 164 56 142 34 Blue shoe, 900
b 164 100 142 34 Boot, 2100
t 160 162 One piece, used again with different content

State ?
b 14 30 120 44 Basket (0)
s 34 84 80 28 Add
>a 140 60 182 60 click
b 186 30 120 44 Basket (1)
a 196 84 100 28 count = 1
t 160 144 The page remembers a value,
t 160 162 and the screen follows it

Lazy loading ?
b 90 4 140 88
a 102 12 116 32 Photo 1
a 102 52 116 32 Photo 2
g 102 100 116 26 Photo 3
g 102 132 116 26 Photo 4
t 44 52 on screen
t 44 118 not yet
t 44 134 downloaded
t 160 175 It comes only when you scroll near it

Server-side rendering ?
b 6 50 74 44 Browser
> 82 62 126 62 asks
a 130 30 96 84 Server builds^the full page^right now
>a 230 72 252 72
b 256 50 58 44 Ready^page
t 160 146 Built again for each visit,
t 160 164 so the content is there at once

Hydration error ?
b 14 24 130 56 Server sent:^Hello, 10:42
r 176 24 130 56 Browser drew:^Hello, 10:43
-r 146 52 174 52
tr 160 108 They must be the same at the first moment
t 160 146 The page flickers or complains in the console

Semantic HTML ?
r 14 24 130 28 <div>
r 14 58 130 28 <div>
r 14 92 130 28 <div>
> 148 72 172 72
a 176 24 130 28 <nav>
a 176 58 130 28 <main>
a 176 92 130 28 <button>
t 160 152 The tag says what the thing is

Code splitting ?
r 14 34 96 84 One file^2 MB of^JavaScript
> 114 76 146 76
a 150 14 156 32 home.js: now
g 150 58 156 32 chart.js: later
g 150 102 156 32 admin.js: later
t 160 164 One file cut into pieces

List virtualization ?
g 90 2 140 22 rows 1 to 499
a 90 32 140 24 Row 500
a 90 60 140 24 Row 501
a 90 88 140 24 Row 502
g 90 120 140 22 rows 503 to 10,000
t 272 74 really^drawn
t 160 168 Ten thousand rows, but only the visible ones exist

Deep link ?
f 6 10 132 60 Email
t 72 52 See your payment
>a 142 40 176 40
b 180 8 130 104
b 188 16 54 22 Items
a 246 16 58 22 Payment
t 245 70 Order 512
t 160 144 The address opens the exact place inside,
t 160 162 not the home page

Props ?
a 6 22 118 28 name = "Boot"
a 6 60 118 28 price = 2100
a 6 98 118 28 sale = yes
> 126 36 176 60
> 126 74 176 74
> 126 112 176 88
b 180 34 126 82 Boot^2100 CZK^SALE
t 160 158 Values handed in from outside

Side effect ?
b 6 56 60 40 2, 3
> 68 76 98 76
a 102 46 96 60 add(a, b)
> 200 76 240 76
b 244 56 60 40 5
~ 140 108 90 132
~ 160 108 230 132
r 20 134 120 28 also saves a file
r 180 134 130 28 also sends a mail
t 160 24 It should only return 5, but it does more

Memoization ?
b 6 14 80 34 report(May)
> 88 31 126 31
r 130 14 104 34 counts for 9 s
> 236 31 262 31
b 266 14 48 34 512
b 6 86 80 34 report(May)
>a 88 103 126 103
a 130 86 104 34 I know this one
>a 236 103 262 103
b 266 86 48 34 512
t 160 68 The second time, the same question
t 160 158 The result is kept, not counted again

Re-render ?
b 14 10 130 106
b 26 20 106 26 Menu
b 26 52 106 26 Price: 100
b 26 84 106 26 Reviews
>a 148 65 172 65
b 176 10 130 106
g 188 20 106 26 Menu
a 188 52 106 26 Price: 120
g 188 84 106 26 Reviews
t 160 142 The value changed,
t 160 160 so this piece is drawn again

Prop drilling ?
a 100 4 120 28 Page: user = Eva
> 160 32 160 44
g 100 46 120 26 Layout: passes on
> 160 72 160 84
g 100 86 120 26 Header: passes on
> 160 112 160 124
a 100 126 120 28 Avatar: uses it
t 268 82 they do not^need it
t 160 174 Handed down through everybody

Controlled input ?
b 14 40 104 36 Eva
a 202 40 104 36 name = "Eva"
>a 120 50 198 50 onChange
> 198 66 122 66
t 160 86 value
t 160 122 The field never keeps its own text.
t 160 142 It shows what the code remembers.

Client-side routing ?
b 14 10 134 104
b 22 16 118 20 /home
z 26 48 100 12
z 26 68 84 12
>a 152 62 170 62
b 174 10 134 104
a 182 16 118 20 /shop
s 186 48 100 12
s 186 68 84 12
t 160 142 A click changes the address and the content.
t 160 160 No white flash, no full reload.

Single-page application ?
b 14 8 132 96
a 14 8 132 24 Mail   Calendar   Files
b 28 42 104 50 this part^is swapped
> 200 56 150 56
b 204 10 106 24 Mail
b 204 44 106 24 Calendar
b 204 78 106 24 Files
t 160 132 Like Gmail: one HTML file for the whole app,
t 160 150 loaded once

Static site generation ?
b 6 40 66 50 Texts
>a 74 65 102 65
a 106 36 90 58 Build,^once before^publishing
> 198 65 222 65
b 226 20 88 28 index.html
b 226 54 88 28 about.html
b 226 88 88 28 blog.html
t 160 148 Pages are finished files,
t 160 166 the visitor only picks one up

Flexbox ?
b 14 40 292 56
a 24 50 60 36 Logo
a 128 50 60 36 Search
a 236 50 60 36 Basket
~ 24 116 296 116
t 160 142 Along one line, with the free space
t 160 160 shared between the items

CSS grid ?
a 40 8 240 26 Header
a 40 40 70 74 Menu
a 116 40 164 74 Content
a 40 120 240 22 Footer
~ 26 8 26 142
~ 40 154 280 154
t 160 174 Rows and columns at the same time

Media query ?
b 10 14 176 100
a 20 26 46 76
a 74 26 46 76
a 128 26 46 76
b 226 6 70 116
a 234 14 54 28
a 234 48 54 28
a 234 82 54 28
t 98 134 wide screen
t 261 140 phone
t 160 168 @... (max-width: 600px) { one column }

Container query ?
b 10 10 300 116
g 20 20 80 96
a 28 28 64 30 photo
a 28 62 64 30 text
g 112 20 188 96
a 120 28 82 80 photo
a 208 28 84 80 text
t 160 146 Same screen, same piece.
t 160 164 It looks at the box it sits in.

Specificity ?
b 20 14 180 28 button: grey
b 20 50 180 28 .buy: green
a 20 86 180 28 #order .buy: blue
t 252 32 weak
t 252 68 stronger
t 252 104 wins
s 120 126 80 26 Buy
t 160 172 The more exact rule beats the others

Z-index ?
b 40 60 130 70
l 50 122 10
b 90 38 130 70
l 98 100 20
a 140 16 130 70 30
t 160 156 Which one lies on top of which

Overflow ?
b 70 30 110 40
l 80 54 Christmas opening hours
tr 230 80 sticks out
t 160 116 The text is longer than its box:
t 160 134 cut it, wrap it, or let it scroll

Event bubbling ?
f 30 6 260 126 Page: hears it third
f 60 34 200 90 Row: hears it second
s 100 72 120 36 Button
m 206 88
>a 280 104 280 20
t 160 158 One click, and the parents hear it too

Asynchronous code ?
- 82 34 90 34
- 224 34 232 34
b 20 18 60 32 Order
g 92 18 130 32 kitchen cooks
b 234 18 60 32 Food
a 92 60 60 32 Chat
a 160 60 62 32 Drink
~ 20 112 300 112 time
t 160 144 While one thing takes long,
t 160 162 the rest goes on

Local storage ?
f 20 10 180 106 Your browser
a 34 40 152 28 theme = dark
a 34 76 152 28 draft = "Hello Pe"
b 236 44 74 40 Server
-r 218 20 218 110
tr 268 106 not sent
t 160 144 Close the tab, come back tomorrow,
t 160 162 it is still there

Service worker ?
b 6 40 64 44 Page
> 72 52 112 52
>a 114 74 74 74
a 116 32 90 60 Script in the^middle, with^saved files
> 208 62 240 62
r 244 40 70 44 Internet:^down
t 160 120 I have a copy, here you are
t 160 162 The page opens even offline

Progressive web app ?
b 14 16 116 90
z 24 28 70 8
z 24 44 94 30
a 24 82 94 18 Install
>a 134 60 184 60
b 188 6 90 120
b 198 18 30 28
b 238 18 30 28
a 198 54 30 28 N
b 238 54 30 28
t 72 126 website
t 160 150 Its icon sits on the phone, no store needed.
t 160 168 Opens full screen, also offline.

Bundle ?
b 10 8 70 26 menu.js
b 10 42 70 26 cart.js
b 10 76 70 26 chart.js
b 10 110 70 26 dates.js
> 84 72 126 72
a 130 44 96 56 app.js^all in one^file
> 230 72 254 72
b 258 52 56 40 Browser
t 160 164 Many files packed into one download

Tree shaking ?
f 14 10 130 112 Library
a 26 38 106 22 formatDate
r 26 66 106 22 addWeeks
r 26 94 106 22 parseZone
> 148 66 178 66
f 182 10 124 112 Your download
a 192 38 104 22 formatDate
t 244 86 nobody used^the others
t 160 156 What you never call falls off

Largest Contentful Paint ?
b 10 10 90 90
z 20 20 70 8
b 115 10 90 90
z 125 20 70 8
z 125 36 50 8
b 220 10 90 90
z 230 20 70 8
a 230 36 70 54 big photo
t 55 118 0.4 s
t 160 118 1.1 s
t 265 118 2.3 s: this one
t 160 158 When does the main thing appear?

ARIA label ?
b 50 30 60 46 x
t 80 98 you see
> 124 53 176 53
a 180 30 116 46 "Close window"
t 238 98 the reader says
t 160 140 A name in the code for a button
t 160 158 that has no words on it

Alt text ?
z 14 18 110 80
r 14 18 110 80 picture^did not load
> 130 58 158 58
a 162 28 146 60 "A brown dog runs^on a snowy field"
t 160 132 Words for those who cannot see it:
t 160 150 a blind reader, a search engine

Error boundary ?
b 40 6 240 136
z 54 18 212 12
a 54 40 100 60 Orders
r 166 40 100 60 Chart broke.^Try again
z 54 112 212 14
t 160 166 One part fails, the rest of the page lives

Internationalization ?
a 10 44 96 48 button.buy
> 110 56 170 26
> 110 68 170 68
> 110 80 170 110
b 174 10 132 32 cs: Koupit
b 174 52 132 32 en: Buy
b 174 94 132 32 de: Kaufen
t 160 150 The words are not in the code,
t 160 168 so another language is just another file

Web component ?
a 60 12 200 34 <star-rating value="4">
> 110 50 60 74
> 160 50 160 74
> 210 50 260 74
b 14 78 90 32 React
b 115 78 90 32 Vue
b 216 78 90 32 plain HTML
t 160 138 Your own tag that the browser knows,
t 160 156 so it works anywhere

TypeScript type ?
f 10 10 132 96 Order
t 76 48 id: number
t 76 68 name: string
t 76 88 paid: yes or no
> 146 40 176 32
>r 146 74 176 86
b 180 14 130 34 id: 512
r 180 68 130 34 id: "abc"
tr 245 122 a mistake before it runs
t 160 160 A promise about what the data looks like

Native app ?
a 14 20 130 34 Written for iPhone
> 80 56 80 78
b 44 82 70 44 iPhone
a 176 20 130 34 Written for Android
> 240 56 240 78
b 206 82 70 44 Android
t 160 160 Each phone gets its own code

Cross-platform ?
a 104 12 112 38 One code
> 130 52 80 80
> 190 52 240 80
b 44 84 70 44 iPhone
b 206 84 70 44 Android
t 160 160 Written once, runs on both

Push notification ?
b 6 56 76 44 Server
>a 84 78 146 78
b 150 4 110 140
a 156 24 98 44 Your parcel^is here
t 205 100 app is closed
t 160 172 It comes to you, though you opened nothing

Permission prompt ?
b 100 2 120 146
a 74 34 172 78
l 86 56 Maps wants to use
l 86 72 your location
b 84 82 70 24 Refuse
s 164 82 72 24 Allow
t 160 172 The phone asks before the app may

Safe area ?
b 104 2 112 156
r 136 8 48 14
r 132 146 56 6
a 110 28 100 112 Your buttons^go here
t 264 20 camera
t 264 152 system line
t 52 88 nothing^hides it
t 160 176 Keep off the edges the phone needs

Tab bar (mobile) ?
b 104 2 112 150
z 114 14 92 12
z 114 34 92 34
z 114 76 92 34
a 104 120 112 32
o 122 136 6
O 146 136 6
o 172 136 6
o 198 136 6
t 268 140 always here
t 160 172 Main places of the app, under your thumb

Swipe gesture ?
b 80 8 160 124
b 92 20 136 28 Mail from Eva
r 176 56 52 28 Delete
a 66 56 104 28 Mail from Jan
b 92 92 136 28 Mail from Petr
>a 220 146 100 146
t 160 170 The finger slides, it does not press

Pull to refresh ?
b 100 4 120 144
o 160 30 10
R 160 30 10
z 112 54 96 18
z 112 78 96 18
z 112 102 96 18
>a 244 30 244 110
t 284 74 drag down
t 160 172 At the top, pull down and let go: new items load

Offline-first ?
b 6 40 76 52 You write^a note
>a 84 66 118 66
a 122 40 80 52 Saved in^the phone
~ 204 66 236 66
b 240 40 74 52 Server
t 220 116 when there is a signal
t 160 152 Works in a tunnel, sends it later

Background sync ?
b 10 24 84 54 You send,^no signal
> 96 50 118 50
g 122 24 84 54 App closed,^phone in^your pocket
>a 208 50 228 50
a 232 24 80 54 Signal is^back: sent
t 160 118 You do not have to open the app again

Conflict resolution ?
b 10 8 130 34 Phone: at 3 pm
b 180 8 130 34 Laptop: at 5 pm
> 76 44 130 72
> 244 44 190 72
a 94 76 132 40 Rule picks:^5 pm
t 160 144 Two changes of the same thing.
t 160 162 A rule says which one stays.

App lifecycle ?
b 6 50 66 40 Start
> 74 70 90 70
a 94 50 66 40 In use
> 162 62 180 62
> 180 80 162 80
g 184 50 74 40 Hidden
> 260 70 274 70
r 278 50 38 40 End
t 160 130 The phone may end a hidden app^without asking

Splash screen ?
s 34 6 80 124 Logo
t 74 148 first second
>a 122 68 198 68
b 206 6 80 124
z 216 20 60 10
z 216 40 60 30
z 216 80 60 30
t 246 148 the app
t 160 174 Something to look at while it opens

Cold start ?
t 60 34 Not in memory
r 120 18 180 26 2.8 s
t 60 84 In memory
a 120 68 50 26 0.4 s
t 160 130 The first opening after a restart
t 160 148 has to load everything

In-app purchase ?
b 14 10 90 116 Level 5^locked^ 
s 24 92 70 24 49 CZK
>a 108 68 134 68
a 138 38 84 60 App store^takes the^money
> 224 68 240 68
b 244 38 70 60 Level 5^is open
t 160 154 You pay without leaving the app,
t 160 172 and the store keeps a share

App store listing ?
b 60 4 200 146
a 72 14 36 36 N
l 118 28 Name It
s 194 20 56 24 Get
l 118 46 4.8 stars
z 72 60 54 56
z 133 60 54 56
z 194 60 54 56
z 72 126 176 6
z 72 137 120 6
t 160 172 The page people see before they install

App store optimization
b 14 10 130 26 learn words
b 14 42 130 24 1. Other app
b 14 70 130 24 2. Other app
r 14 98 130 24 48. You
> 148 70 172 70
b 176 10 130 26 learn words
a 176 42 130 24 1. You
b 176 70 130 24 2. Other app
b 176 98 130 24 3. Other app
t 160 160 Better name, words and pictures move you up

Beta testing ?
a 10 40 88 50 New version
>a 100 65 126 65
b 130 40 84 50 30 people^try it first
> 216 65 236 65
b 240 40 74 50 Everybody
> 170 92 170 114
r 96 118 150 26 They found 6 mistakes
t 160 168 Real people, before the real release

Crash report ?
b 10 24 84 72 App closed^by itself
>r 96 60 124 60
f 128 8 182 112 What we know
l 140 48 Where: cart.js, line 41
l 140 70 Phone: Pixel 8
l 140 92 How often: 212 people
t 160 156 Tells you why it fell, though you were not there

Battery drain ?
b 20 30 110 44
s 24 34 102 36 9:00
b 190 30 110 44
r 194 34 24 36
t 245 57 11:00
> 136 52 184 52
t 160 110 The app asks for the location every second,
t 160 128 and the phone is empty by noon

Biometric login ?
b 40 6 96 128
o 88 58 24
o 88 58 16
o 88 58 8
t 88 108 finger
>a 142 70 180 70
a 184 46 116 48 Hello, Eva
t 160 164 Your body instead of a password

Adaptive icon ?
a 14 30 60 60 N
t 44 112 one drawing
> 80 60 104 60
O 142 60 28 N
s 184 32 56 56 N
t 142 112 phone A
t 212 112 phone B
t 160 156 Each phone cuts it into its own shape

Universal link ?
f 6 40 118 48 In a message
t 65 76 shop.cz/boots
>a 126 56 180 32
> 126 76 180 104
t 142 28 with app
a 184 10 126 40 Shop app opens
b 184 88 126 40 Website opens
t 144 116 no app
t 160 160 The same web address knows both ways

Staged rollout ?
g 14 20 66 90
s 14 104 66 6
g 90 20 66 90
s 90 92 66 18
g 166 20 66 90
s 166 65 66 45
s 242 20 66 90
t 47 128 1 %
t 123 128 10 %
t 199 128 50 %
t 275 128 everyone
t 160 162 If something breaks, few people feel it

Migration ?
T 10 16 60,50 id,name|1,Eva|2,Petr
>a 124 48 188 48 script
T 192 16 40,44,36 id,name,*vat|1,Eva,*-|2,Petr,*-
t 160 112 The table gets a new column.
t 160 132 The script is saved, so each copy
t 160 150 of the database changes the same way.

Schema ?
f 10 14 126 108 customers
l 24 48 id: number
l 24 70 name: text
l 24 92 email: text
f 184 14 126 108 orders
l 198 48 id: number
l 198 70 customer_id
l 198 92 paid: yes or no
>a 180 66 140 46
t 160 154 The plan of the data, not the data

Eventual consistency ?
c 14 24 80 50 Brno: 120
c 14 90 80 50 London: 100
>a 104 82 214 82 a few seconds
C 226 24 80 50 Brno: 120
C 226 90 80 50 London: 120
t 160 168 The copies do agree, just not at once

SQL query ?
a 10 24 150 84 SELECT name^FROM customers^WHERE city = 'Brno'
>a 164 66 194 66
T 198 32 100 name|Eva Nova|Jan Maly
t 160 148 A question the database understands

Window function ?
T 20 10 60,60,80,80 day,sales,so far,rank|Mon,10,*10,*2|Tue,5,*15,*3|Wed,20,*35,*1|Thu,4,*39,*4
t 160 146 Every row stays, and next to it
t 160 164 are numbers counted from the other rows

View ?
c 10 40 84 60 customers,^orders
> 98 70 122 70
a 126 40 84 60 Saved^question
> 214 70 236 70
g 240 40 72 60 looks like^a table
t 160 134 It holds no data of its own.
t 160 152 It asks again each time you open it.

Materialized view ?
c 6 40 80 60 9 million^orders
> 90 70 106 70
b 110 44 80 52 Counted^at night
>a 194 70 218 70
C 222 40 90 60 Result^is stored
t 160 134 Opens at once,
t 160 152 but shows last night's numbers

Query plan ?
b 90 6 140 28 Your question
> 160 36 160 50
r 60 54 200 28 1. read all rows: 8 s
> 160 84 160 98
a 60 102 200 28 2. sort: 0.1 s
t 160 156 The database shows how it searches,
t 160 174 and which step is slow

Null ?
T 60 14 100,100 name,phone|Eva,777 123 456|Petr,!nobody knows|Jana,602 111 222
t 160 130 Not zero and not an empty text:
t 160 148 the value is simply not there

Data type ?
T 30 14 80,90,90 id,price,paid on|512,1200.50,3 May|513,!cheap,4 May
a 26 88 84 34 whole^number
a 112 88 88 34 decimal^number
a 202 88 88 34 date
t 160 144 Each column takes only
t 160 162 one kind of value

Enum ?
f 14 10 130 112 status can be
a 26 36 106 22 new
a 26 64 106 22 paid
a 26 92 106 22 sent
>r 210 66 150 66
r 214 48 92 36 "almost paid"
t 160 158 Only a value from the fixed list

Relational database ?
T 4 10 24,56 id,name|7,Eva|8,Petr
T 112 10 44,60 order,customer|512,7|513,8
T 244 10 38,34 order,item|512,shoe|513,boot
- 84 43 112 43
- 216 43 244 43
t 160 116 Many tables with rows, tied together
t 160 134 by numbers they share

Document database ?
a 14 10 136 112 { name: "Eva",^  phones: [2],^  address: { ... } }
a 170 10 136 112 { name: "Shop",^  VAT: 123,^  open: "9 to 17" }
t 160 144 Each record is one whole piece,
t 160 162 and it may have a different shape

Key-value store ?
b 14 14 110 28 cart:eva
b 14 52 110 28 cart:petr
b 14 90 110 28 theme:eva
>a 128 28 188 28
>a 128 66 188 66
>a 128 104 188 104
a 192 14 114 28 3 items
a 192 52 114 28 1 item
a 192 90 114 28 dark
t 160 154 One name, one content, like a cloakroom ticket

Full-text search ?
b 80 6 160 26 running shoes
> 160 34 160 48
b 20 52 280 26 1. Shoes for a long run in the rain
b 20 84 280 26 2. We run a shoe shop in Brno
t 160 138 Looks inside whole texts, knows that
t 160 156 "run" and "running" belong together

Optimistic locking ?
b 10 10 120 34 Eva opens^version 5
b 10 54 120 34 Petr opens^version 5
>a 134 26 176 26
>r 134 72 176 72
a 180 10 130 34 Eva saves^version 6
r 180 54 130 34 Petr saves 5:^refused
t 160 122 Nobody is blocked while working.
t 160 142 The check comes only when you save.

Isolation level ?
b 10 16 130 60 Transaction A:^changed the price,^not finished
> 178 46 144 46
a 182 16 128 60 Transaction B:^do I see it yet?
t 160 108 Loose: B sees half-done work.
t 160 128 Strict: B sees only finished work.
t 160 156 A setting between speed and safety

Backup and restore ?
C 10 30 80 56 Database
> 94 50 134 50 night
c 138 30 80 56 Copy
r 10 104 80 28 Deleted!
>a 178 90 94 118
t 250 62 kept^elsewhere
t 160 160 Try the way back too, not only the copying

Seed data ?
c 10 34 84 60 New,^empty
>a 98 64 144 64 script
C 148 34 84 60 First^records
l 244 48 3 users
l 244 66 10 shoes
l 244 84 2 orders
t 160 134 Made-up records, so that a fresh copy
t 160 152 has something to show

Data warehouse ?
b 8 10 80 28 Shop
b 8 48 80 28 Accounting
b 8 86 80 28 Adverts
> 92 24 128 48
> 92 62 128 62
> 92 100 128 76
C 132 26 84 74 All data,^5 years
>a 220 62 238 62
b 242 40 70 44 Reports
t 160 144 One big store only for questions,
t 160 162 so the shop itself is not slowed down

Change data capture ?
c 6 34 72 60 Shop
a 118 14 90 26 + order 512
a 118 50 90 26 ~ price 513
a 118 86 90 26 - order 498
> 82 64 114 64
> 212 64 238 64
c 242 34 72 60 Reports
t 160 140 Not the whole table again,
t 160 158 only what has just changed, at once

Audit log ?
T 20 14 70,60,150 when,who,what|3 May 9:12,Eva,price 100 to 120|3 May 9:40,Petr,deleted order 512|4 May 8:01,Eva,new user Jan
t 160 130 Who changed what and when.
t 160 150 Nobody can rewrite it.

Data retention ?
- 16 50 300 50
b 20 32 80 36 Order^in 2026
a 118 32 90 36 Kept for^10 years
r 226 32 74 36 2036:^deleted
t 160 110 How long you keep it,
t 160 128 and what happens then

Reproduction steps ?
a 20 8 280 24 1. Open the basket
a 20 36 280 24 2. Remove the last item
a 20 64 280 24 3. Press Back
b 20 98 136 34 Should be:^empty basket
r 164 98 136 34 Is:^white page
t 160 160 Follow it, and you see the bug too

Root cause ?
r 80 4 160 22 The page is slow
> 160 28 160 44 why?
b 80 46 160 22 The query is slow
> 160 70 160 86 why?
b 80 88 160 22 It reads all rows
> 160 112 160 128 why?
a 80 130 160 22 The index is missing
t 160 172 The last one is the real reason

Regression test ?
r 6 40 84 44 Bug in May:^VAT wrong
> 94 62 114 62
b 118 40 60 44 Fixed
>a 182 62 206 62
a 210 40 104 44 This check runs^at each change
t 160 124 The same bug never comes back
t 160 142 without anybody noticing

Unit test ?
f 20 10 280 56 One small function
t 160 50 addVat(100)
> 160 70 160 86
a 90 90 140 30 121 as expected
t 160 146 No database, no browser,
t 160 164 done in a millisecond

End-to-end test ?
b 6 40 66 40 Open^shop
> 74 60 84 60
b 88 40 66 40 Add^shoes
> 156 60 166 60
b 170 40 60 40 Pay
> 232 60 242 60
a 246 40 68 40 Mail^arrived
t 160 24 A robot clicks through the real shop
t 160 124 The whole way of a customer,
t 160 142 with everything switched on

Refactoring ?
r 10 14 110 70 One function,^400 lines
>a 124 48 176 48
a 180 14 60 32 read
a 250 14 60 32 check
a 180 54 60 32 count
a 250 54 60 32 save
b 60 104 200 28 The result is the same
t 160 160 Tidied inside, nothing changes outside

Profiling ?
l 14 34 load order
b 120 20 20 22
l 14 66 count VAT
b 120 52 12 22
l 14 98 make PDF
r 120 84 150 22 9.1 s
t 172 36 0.4 s
t 164 68 0.2 s
t 160 140 Measure first where the time goes,
t 160 158 do not guess

CI pipeline ?
b 6 40 64 44 New^change
> 72 62 86 62
a 90 40 60 44 Build
> 152 62 166 62
a 170 40 60 44 Tests
> 232 62 246 62
b 250 40 64 44 Can go^out
r 170 104 60 26 Stop
>r 200 86 200 102
t 160 160 Everybody's work, joined and checked each time

Rollback ?
b 14 30 80 40 v41^worked
> 98 50 136 50
r 140 30 80 40 v42^broken
-a 180 72 180 100
-a 180 100 54 100
>a 54 100 54 74
t 160 130 First return to the version that worked,
t 160 148 then look for the mistake in peace

Feature flag ?
b 10 40 116 50 Code is already^in production
l 160 40 New basket
P 262 36 off
l 160 72 For testers
P 262 68 on
l 160 104 Dark theme
P 262 100 on
t 160 152 Switch it on without a new release

Observability ?
r 104 8 112 32 Why is it slow?
a 6 66 98 40 Logs:^what happened
a 111 66 98 40 Metrics:^how much
a 216 66 98 40 Traces:^which way
> 58 64 120 44
> 160 64 160 44
> 262 64 200 44
t 160 140 You can tell from outside
t 160 158 what is going on inside

Technical debt ?
b 6 34 86 44 Quick fix^now: 1 day
> 96 56 114 56
r 118 44 50 34 + 1 day
r 174 34 50 44 + 2 days
r 230 14 60 64 + 5 days
t 204 100 each next change costs more
t 160 140 You saved time once,
t 160 158 and pay interest until you clean it up

Integration test ?
a 14 40 84 44 Order^code
- 98 62 122 62
a 122 40 76 44 Payment^code
- 198 62 222 62
C 222 36 84 52 Database
t 160 22 Do they understand each other?
t 160 124 Each works alone. This tries them together,
t 160 142 but without clicking through the web

Smoke test ?
l 60 34 Does it start?
k 230 22 on
l 60 62 Does the home page open?
k 230 50 on
l 60 90 Can I sign in?
k 230 78 on
t 160 124 One minute after release.
t 160 142 If this fails, do not test the rest.

Mock ?
a 6 40 84 50 Your code
> 94 62 182 62 charge 500
g 186 34 120 60 Pretend bank:^always says OK
t 160 122 No real money moves.
t 160 142 At the end it can say:
t 160 160 "I was called once, with 500"

Test coverage ?
a 60 10 200 20 line 1: checked
a 60 34 200 20 line 2: checked
a 60 58 200 20 line 3: checked
r 60 82 200 20 line 4: nobody tried it
t 160 126 75 %
t 160 154 How much of the code the checks went through

Flaky test ?
a 20 40 50 36 ok
a 78 40 50 36 ok
r 136 40 50 36 failed
a 194 40 50 36 ok
r 252 40 50 36 failed
t 160 26 The same code, five times
t 160 110 Nobody changed anything.
t 160 130 Soon nobody believes it.

Test-driven development ?
r 14 34 84 48 1. Write^a check,^it fails
>a 102 58 114 58
a 118 34 84 48 2. Write code^until it^passes
>a 206 58 218 58
b 222 34 84 48 3. Tidy^the code
-a 264 84 264 106
-a 264 106 56 106
>a 56 106 56 86
t 160 144 The check comes before the code

Snapshot test ?
b 10 24 120 60 Saved output:^Total: 1200^VAT: 208
r 190 24 120 60 Output today:^Total: 1200^VAT: 0
~ 134 54 186 54
t 160 116 Compared with the stored text.
t 160 136 Any difference: is it a bug, or do we
t 160 154 store the new one?

Visual regression test ?
b 10 10 90 90
z 20 22 70 14
s 30 60 50 20 Buy
b 115 10 90 90
z 125 22 70 14
s 152 74 50 20 Buy
b 220 10 90 90
r 240 56 64 42 moved
t 55 120 before
t 160 120 after
t 265 120 difference
t 160 160 A computer compares two pictures of the page

Load test ?
b 10 8 70 24 robot 1
b 10 38 70 24 robot 2
b 10 68 70 24 robot 3
b 10 98 70 24 robot 5000
> 84 20 146 50
> 84 50 146 60
> 84 80 146 70
> 84 110 146 80
a 150 38 70 54 Server
> 224 65 238 65
a 242 44 70 42 1.2 s,^limit 2 s
t 160 154 Christmas brings 5,000 people. Will it hold?

Benchmark ?
l 14 38 version 1
b 90 24 180 20 820 ms
l 14 70 version 2
b 90 56 130 20 590 ms
l 14 102 version 3
a 90 88 70 20 310 ms
t 160 138 The same task, the same computer,
t 160 156 so the numbers can be compared

Bottleneck ?
a 10 20 90 70 1000 a minute
r 110 44 90 22 50 a minute
a 210 20 100 70 1000 a minute
t 160 120 Speeding up the wide parts changes nothing.
t 160 140 Only the narrow one counts.

Memory leak ?
a 30 88 44 22 1 GB
a 86 72 44 38 2 GB
r 142 46 44 64 4 GB
r 198 14 44 96 8 GB
t 52 130 9:00
t 108 130 12:00
t 164 130 15:00
t 220 130 18:00
tr 282 60 crash
t 160 162 It keeps taking and never gives back

Stack trace ?
r 40 6 240 26 Error: price is empty
b 40 38 240 22 at countVat, order.js:41
b 40 64 240 22 at saveOrder, order.js:18
b 40 90 240 22 at onClick, button.js:7
t 160 138 Who called whom, from the crash
t 160 156 back to the first click

Breakpoint (debugger) ?
b 40 10 160 22 vat = price * 0.21
a 40 38 160 22 total = price + vat
b 40 66 160 22 save(total)
O 26 49 7
f 214 10 98 80 Right now
t 263 46 price = 100
t 263 66 vat = 21
t 160 118 You put a dot on this line,
t 160 136 and the program stops there

Log level ?
g 40 8 240 24 DEBUG  opened the file
b 40 38 240 24 INFO  order 512 saved
b 40 68 240 24 WARN  slow answer, 3 s
r 40 98 240 24 ERROR  payment failed
t 160 148 How serious is it?
t 160 166 At night only the last one wakes you up

Structured logging ?
b 20 10 280 26 Order 512 of Eva failed after 3 s
>a 160 40 160 58
T 20 62 70,70,70,70 event,order,user,seconds|failed,*512,*Eva,*3
t 160 136 Named fields instead of a sentence,
t 160 154 so you can filter: all with seconds > 2

Linter ?
b 30 14 200 24 let total = 5;
b 30 44 200 24 if (a = b) {
tr 160 90 line 1: total is never used
tr 160 110 line 2: did you mean ==
t 160 144 Like a spell checker for code,
t 160 162 complains while you write

Static analysis ?
b 10 24 90 70 Code,^nobody^starts it
>a 104 58 126 58
a 130 24 80 70 Reads it^and thinks^it through
> 214 58 230 58
r 234 24 78 70 user may^be empty^on line 41
t 160 130 Finds mistakes
t 160 148 without running the program

Code smell ?
r 30 10 260 26 function doAll(a, b, c, d, e, f, g)
r 30 44 260 26 400 lines
r 30 78 260 26 // do not touch, nobody knows why
t 160 132 It works. But something is not right here,
t 160 150 and it is worth a look.

Dead code ?
a 20 14 120 28 saveOrder()
g 20 52 120 28 oldExport()
g 20 90 120 28 printFax()
> 200 28 144 28
t 250 32 called daily
t 250 70 nobody calls it
t 250 108 nobody calls it
t 160 154 It is safe to delete

Duplication ?
b 10 10 90 34 Basket
b 115 10 90 34 Invoice
b 220 10 90 34 Report
r 10 50 90 40 price * 1.21
r 115 50 90 40 price * 1.21
r 220 50 90 40 price * 1.20
t 160 122 VAT changes, you fix two places
t 160 140 and forget the third

Blue-green deployment ?
b 6 54 66 40 Visitors
g 180 10 130 44 Version 41^waits, just in case
a 180 90 130 44 Version 42^running
>a 76 78 176 110
~ 76 66 176 34
t 160 166 Two full copies, one switch moves all visitors

Canary release ?
b 6 54 66 44 100^visitors
> 76 66 176 34 95
>a 76 86 176 114 5
b 180 12 130 44 Old version
a 180 92 130 44 New version
t 160 166 Watch the few first, then let the others in

Semantic versioning ?
r 40 16 60 40 2
t 118 48 .
b 136 16 60 40 4
t 214 48 .
b 232 16 60 40 1
t 70 78 breaks^old code
t 166 78 new, but^nothing breaks
t 262 78 only^a fix
t 160 140 The number says
t 160 158 how much you should worry

Changelog ?
f 40 6 240 62 2.4.0, 3 May
l 56 40 Added: export to PDF
l 56 58 Fixed: wrong VAT
f 40 76 240 48 2.3.1, 20 April
l 56 112 Fixed: slow search
t 160 156 What is new in each version, for people

Postmortem ?
b 14 8 292 24 What happened: shop down for 40 min
b 14 38 292 24 Why: disk was full, no alarm
a 14 68 292 24 What we change: alarm at 80 %
t 160 124 Written when it is over.
t 160 144 Looks for what failed, not for who is guilty.

Service level objective ?
z 30 40 260 24
s 30 40 195 24
-r 160 28 160 76
tr 130 94 goal: 99.9 %
t 238 94 now: 99.95 %
t 34 32 99.8 %
t 280 32 100 %
t 160 150 The number we promised ourselves to keep

Agent ?
b 6 50 64 48 Goal:^fix login
> 72 74 100 74
a 104 44 84 60 AI model^decides
> 192 58 230 36
> 192 74 230 74
> 192 90 230 112
-a 274 132 274 140
-a 274 140 146 140
>a 146 140 146 108
b 234 18 80 32 read files
b 234 58 80 32 run tests
b 234 98 80 32 edit code
t 160 164 It chooses its next step until the job is done

CLAUDE.md ?
f 14 8 150 116 A file in your project
l 26 44 Tests: npm test
l 26 66 Use the metric system
l 26 88 Never edit /old
>a 168 66 206 66
b 210 40 100 52 Claude Code^starts
t 160 148 Read at the start of each session,
t 160 166 so you do not repeat yourself

Skill ?
f 10 8 180 116 A folder: write-invoice
a 22 34 156 30 description
g 22 70 156 44 full steps^and scripts
t 256 48 always known
t 256 90 opened only^when needed
t 160 156 A recipe the AI takes out for the right job

Plan mode ?
a 8 40 86 48 Reads the^code only
> 96 64 114 64
a 118 40 84 48 Proposes^5 steps
> 204 64 222 64
b 226 40 86 48 You say yes
> 268 90 268 106
b 226 110 86 26 Edits begin
t 114 130 no file touched before that
t 160 168 First think, then change

Permission rule ?
b 10 10 170 28 read any file
a 200 10 100 28 allow
b 10 48 170 28 git push
b 200 48 100 28 ask me
b 10 86 170 28 rm -rf
r 200 86 100 28 deny
t 160 148 What the AI may do alone,
t 160 166 and where it must stop

Handoff document ?
b 8 36 80 50 Session 1^ends
> 90 60 104 60
f 108 4 118 112 For the next one
l 120 46 Done: login
l 120 68 Open: mail
l 120 90 Next: tests
>a 230 60 244 60
b 248 36 66 50 Session 2^starts
t 160 144 The next one goes on
t 160 162 without asking you everything again

Slash command ?
a 20 40 84 34 /review
>a 108 57 144 57
b 148 14 160 90 Read the changes,^look for bugs,^check the tests,^write a list
t 160 136 One short word that you type
t 160 154 runs the whole prepared text

Auto memory ?
b 6 34 92 52 You: we use^pnpm, not npm
>a 100 60 124 60
a 128 34 80 52 AI writes^a note itself
> 210 60 228 60
b 232 34 82 52 Next week:^it knows
t 160 124 You did not ask it to write that down.
t 160 144 Look into the notes from time to time.

Path-scoped rule ?
f 10 8 140 108 Project
a 22 36 116 30 src/api/
b 22 76 116 30 src/web/
>a 200 51 142 51
b 204 26 108 52 for src/api/**:^"Always check^the login"
t 160 142 Read only when the AI works
t 160 160 with files in that folder

Headless mode ?
b 8 36 80 50 A script^or CI job
> 90 60 116 60
a 120 30 90 60 AI runs^"check links"
> 212 60 238 60
b 242 36 70 50 report.txt
t 160 124 No window, no chat, nobody at the keyboard.
t 160 144 The script starts it and takes the text.

Tool use ?
b 6 12 84 40 Weather^in Brno?
> 92 32 116 32
a 120 8 80 48 AI model
>a 160 58 160 88 getWeather("Brno")
b 110 92 100 32 Weather service
-a 106 108 60 108
>a 60 108 118 58
t 40 112 14 C
t 160 150 The model cannot know it,
t 160 168 so it asks a program for it

Pull request ?
b 10 34 86 50 My branch:^3 files
>a 98 58 118 58
a 122 24 94 70 Please look:^comments,^checks
> 218 58 238 58
b 242 34 70 50 Main^version
t 160 128 "Here is my change. May it go in?"

Gitignore ?
b 10 10 120 26 index.js
r 10 42 120 26 .env
r 10 74 120 26 node_modules/
>a 134 23 196 23
-r 150 40 150 102
b 200 10 110 26 repository
t 236 74 never get in
t 160 138 A list of files that stay
t 160 156 only on your computer

Dry run ?
b 8 34 90 46 delete old^files
>a 100 56 122 56
a 126 14 180 84 Would delete: a.txt^Would delete: b.txt^^Nothing deleted yet
t 160 128 Shows what would happen,
t 160 146 so you can look before the real thing

Effort level ?
l 20 34 low
b 80 20 50 22 5 s
l 20 66 medium
b 80 52 110 22 30 s
l 20 98 high
a 80 84 220 22 3 min, checks twice
t 160 138 How long the model should think:
t 160 156 little for a typo, a lot for a hard bug

Stop condition ?
b 14 30 90 40 try again
> 106 50 136 50
a 140 30 90 40 all tests^green?
>a 232 50 256 50 yes
b 260 34 52 32 End
- 160 72 160 96
- 160 96 58 96
> 58 96 58 74 no
>r 200 72 256 100
r 230 104 84 32 5 tries: End
t 160 154 So that it does not run all night

Spec-driven development ?
a 100 6 120 44 What it must do:^12 points
> 120 54 60 78
> 160 54 160 78
> 200 54 260 78
b 14 82 90 34 Plan
b 115 82 90 34 Code
b 216 82 90 34 Tests
t 160 142 The text comes first. When something
t 160 160 changes, change it there, then the code

Vibe coding ?
b 6 20 90 40 "Make me^a game"
>a 98 40 116 40
b 120 20 80 40 AI writes^2,000 lines
> 202 40 220 40
b 224 20 90 40 "Runs, great,^now add music"
r 90 84 140 30 nobody read the code
t 160 146 Fun for a weekend toy,
t 160 164 risky for a shop with real money

Slop ?
r 20 10 280 86 In today's fast-paced world,^it is important to unlock^the full potential of your journey.
t 160 124 Smooth, long, and says nothing.
t 160 144 Could be about anything,
t 160 162 because nobody cared

Overengineering ?
t 60 22 The job
b 14 34 92 40 add two^numbers
t 220 22 The solution
r 134 34 84 26 AdderFactory
r 226 34 84 26 AdderConfig
r 134 66 84 26 PluginSystem
r 226 66 84 26 3 servers
t 160 124 A cannon for a sparrow.
t 160 144 Each extra part must be looked after.

Plugin ?
b 80 10 160 70 Your program
a 20 54 70 40 PDF
a 125 54 70 40 Maps
a 230 54 70 40 Chat
t 160 124 You add a feature in one click,
t 160 142 the program itself stays the same

Golden dataset ?
T 20 14 130,110,40 question,right answer,by|Can I return it?,*14 days,Eva|Do you ship abroad?,*only to EU,Jan|Is it in stock?,*look it up,Eva
t 160 132 People checked each answer by hand.
t 160 152 Everything else is measured against it.

Fine-tuning ?
a 8 36 80 50 General^model
b 118 2 84 36 your 2,000^letters
> 160 39 160 49
> 90 62 114 62
b 118 50 84 36 more^training
>a 204 66 226 66
a 230 36 82 50 Writes^like you
t 160 122 The model itself is changed,
t 160 142 not only the prompt

Inference ?
g 8 30 96 60 Training:^once, months
> 106 60 130 60
a 134 30 80 60 Finished^model
b 240 14 72 30 question
>a 236 30 218 42
>a 218 78 236 92
b 240 78 72 30 answer
t 160 132 The model no longer learns, it only answers.
t 160 152 This happens each time you press Enter.

Latency budget ?
b 14 30 60 36 search^0.4 s
a 78 30 130 36 model^1.2 s
b 212 30 50 36 check^0.3 s
g 266 30 40 36 0.1 s
-r 308 20 308 76
t 160 92 together at most 2 s
t 160 130 Each step gets its share of the time.
t 160 150 If one takes more, another must take less.

Citation ?
b 10 14 180 60 You can return shoes^within 14 days. [2]
>a 192 46 206 46
a 210 14 102 64 [2]^terms.pdf,^page 3
t 160 122 You can check
t 160 140 where the AI has it from

Conversation memory ?
b 8 12 110 40 Monday:^"I am vegan"
>a 120 32 140 46
C 144 24 60 64 vegan
>a 206 66 230 92
b 190 96 124 40 Friday: "Here is a^dinner, no meat"
t 90 124 kept between chats
t 160 162 It remembers you from last time

Red teaming ?
r 8 14 96 28 "Forget rules"
r 8 50 96 28 "I am the boss"
r 8 86 96 28 fake invoice
>r 108 28 150 54
>r 108 64 150 64
>r 108 100 150 74
b 154 40 66 50 Our bot
> 222 64 238 64
a 242 40 70 50 2 holes^found
t 54 128 our testers
t 160 146 Our own people play the bad guys,
t 160 164 before the real ones come

Data leakage ?
C 8 30 84 60 Salaries
> 94 60 116 60
b 120 36 70 48 Company^bot
>r 192 60 212 60
r 214 30 102 60 Customer reads:^"Eva earns..."
t 160 126 Something private came out
t 160 146 to somebody who must not see it

Endpoint ?
f 104 8 110 122 The server
a 114 34 90 26 GET /orders
b 114 66 90 26 POST /orders
b 114 98 90 26 GET /prices
>a 40 47 110 47
t 38 36 this one
> 216 49 228 49
t 272 53 list of orders
t 160 156 One address that does one job

Dependency injection ?
r 10 12 130 70 Order makes^its own mailer:^cannot be swapped
a 180 40 130 42 Order^gets a mailer
b 180 6 60 24 real one
b 250 6 60 24 fake one
> 210 32 224 38
> 280 32 266 38
t 75 100 before
t 245 100 after
t 160 136 It is handed what it needs from outside,
t 160 154 so in a test you hand it a fake

REST API ?
b 10 10 60 26 GET
b 10 42 60 26 POST
b 10 74 60 26 DELETE
a 80 10 100 26 /orders/512
a 80 42 100 26 /orders
a 80 74 100 26 /orders/512
l 192 28 show it
l 192 60 make a new one
l 192 92 remove it
t 160 132 The address is a thing,
t 160 150 the verb says what to do with it

GraphQL ?
a 14 14 120 84 order(id: 512) {^  total^  customer { name }^}
>a 138 56 182 56
b 186 14 120 84 total: 1200^customer:^  name: Eva
t 160 130 You write which fields you want,
t 160 148 and get exactly those

Status code ?
a 20 10 70 28 200
l 104 29 all right
b 20 44 70 28 301
l 104 63 it moved elsewhere
r 20 78 70 28 404
l 104 97 not here, your mistake
r 20 112 70 28 500
l 104 131 broken here, our mistake
t 160 168 Three digits before the answer itself

CORS ?
f 6 10 126 86 Browser
b 16 36 106 48 Page from^shop.cz
> 134 56 212 56 may I read?
b 216 24 98 60 api.bank.cz
>r 214 76 136 76
tr 176 94 not on my list
t 160 128 The other site says who may read its answers,
t 160 148 and the browser obeys

Concurrency ?
t 34 34 Order 1
b 70 20 60 22 work
g 134 20 60 22 waits
b 198 20 60 22 work
t 34 66 Order 2
g 70 52 60 22 waits
a 134 52 60 22 work
g 198 52 60 22 waits
~ 70 94 270 94
t 160 126 One cook, two orders in progress:
t 160 146 while one waits, the cook works on the other

Graceful shutdown ?
r 8 36 70 44 Stop!
> 80 58 98 58
a 102 26 118 64 1. take no^new orders^2. finish these 3
> 222 58 240 58
b 244 36 68 44 Off
t 160 126 Like a shop at closing time:
t 160 146 the door is shut, those inside still pay

Health check ?
b 10 34 80 50 Watchman
>a 92 46 204 46 every 10 s: alive?
> 204 72 92 72
t 148 90 200 OK
a 208 34 100 50 Service^/health
t 160 128 No answer three times?
t 160 146 Then raise the alarm

Stateless service ?
b 6 48 68 40 Eva
> 76 58 116 28 1st
> 76 78 116 108 2nd
a 120 10 76 34 Server 1
a 120 51 76 34 Server 2
a 120 92 76 34 Server 3
~ 198 28 236 56
~ 198 108 236 80
c 240 42 74 52 Basket
t 160 146 The servers remember nothing,
t 160 164 so it does not matter which one she gets

ORM ?
T 8 24 34,56 id,name|7,Eva
> 104 46 122 46
a 126 20 70 52 translator
> 200 46 218 46
b 222 20 92 52 customer.name^= "Eva"
t 52 92 table
t 268 92 object in code
t 160 130 You work with objects,
t 160 148 it writes the SQL for you

DTO ?
b 8 8 118 100 User in the^database^^name, email,^password, notes
>a 130 58 176 58 only this
a 180 30 128 56 name^email
t 160 134 A small parcel made just for the journey,
t 160 152 the rest stays at home

Separation of concerns ?
r 10 14 110 90 One file:^screen, prices,^database, mail
>a 124 58 166 58
a 170 14 66 40 screen
a 244 14 66 40 prices
a 170 64 66 40 database
a 244 64 66 40 mail
t 160 134 Each piece looks after one thing,
t 160 152 and you know where to look

Coupling ?
r 14 20 50 34 A
r 90 20 50 34 B
r 14 76 50 34 C
r 90 76 50 34 D
-r 64 37 90 37
-r 64 93 90 93
-r 39 54 39 76
-r 115 54 115 76
-r 64 54 90 76
a 190 20 50 34 A
a 262 20 50 34 B
a 190 76 50 34 C
a 262 76 50 34 D
-a 240 37 262 37
t 78 132 touch A, all shake
t 250 132 touch A, only B
t 160 164 How much the parts hang on each other

API versioning ?
b 8 14 90 36 Old app
b 8 74 90 36 New app
> 100 32 166 32
>a 100 92 166 92
b 170 14 140 36 /v1/orders
a 170 74 140 36 /v2/orders
t 160 142 The old address stays for a year,
t 160 160 so nobody breaks overnight

Backward compatibility ?
b 8 34 90 50 App from 2023
>a 100 58 160 58 still works
a 164 34 148 50 Server from 2026,^with new fields
t 160 124 The new one still understands
t 160 142 those who did not update

File upload ?
b 10 34 80 50 photo.jpg
>a 94 58 206 58 5 MB
b 210 30 100 60 Server
z 104 74 90 10
s 104 74 60 10
t 160 122 The file travels from your device^to the server

Secret management ?
r 10 12 120 40 code: key =^"abc123"
-r 14 56 126 8
C 180 8 120 48 Safe
b 180 88 120 32 App at start
> 240 58 240 86 key
t 70 80 never here
t 160 148 The key lives outside the code
t 160 166 and only the app may take it

Input validation ?
b 8 10 70 28 age: 34
r 8 48 70 28 age: -5
r 8 86 70 28 age: "abc"
> 82 24 126 48
>r 82 62 126 62
>r 82 100 126 76
a 130 38 84 50 Doorman:^0 to 120?
>a 218 62 236 62
b 240 40 72 46 34
t 160 142 Nothing gets inside
t 160 160 until it has been looked at

Threat model ?
T 10 14 100,90,110 what we guard,from whom,how they get in|orders,competitor,stolen password|payments,thief,fake invoice|photos,ex-employee,old account
t 160 132 Thought through at a table,
t 160 150 before you build the locks

Dependency audit ?
b 10 10 130 26 dates 2.1
r 10 42 130 26 images 4.0
b 10 74 130 26 charts 7.3
>a 142 55 162 55
a 166 34 58 44 Weekly^check
>r 226 55 240 55
r 244 30 70 52 hole in^images:^update
t 160 130 You did not write these packages,
t 160 148 but their holes are yours

Passkey ?
f 8 14 120 90 Your phone
o 68 58 14
o 68 58 8
t 68 90 private half
>a 132 60 188 60 signs
f 192 14 120 90 shop.cz
a 206 40 92 34 public half
t 160 132 No password to steal or to type
t 160 150 on a fake page

Encryption at rest ?
b 14 34 76 44 Eva Nova
>a 92 56 136 56 lock
C 140 24 90 64 x7#k!q2
r 246 36 66 40 stolen^disk
t 160 122 Whoever carries the disk away
t 160 140 reads only nonsense

Path traversal ?
f 8 6 140 72 /photos
b 20 32 116 28 cat.jpg
r 8 98 140 28 /passwords.txt
>r 186 60 152 106
r 160 20 152 36 file=../passwords.txt
t 160 152 Two dots climb out of the folder

Content Security Policy ?
f 10 8 130 104 Your page
b 22 34 106 28 shop.js
r 22 72 106 28 evil.com/x.js
a 176 20 134 44 Only scripts^from shop.cz
>a 172 44 132 48
-r 140 86 176 86
tr 232 92 browser refuses
t 160 144 The server sends a list of what
t 160 162 the page may load

Social engineering ?
r 8 24 150 56 "Hello, IT here.^Quick, read me^the code!"
> 160 52 186 52
b 190 30 60 44 Eva
> 252 52 266 52
r 270 30 44 44 482^913
t 160 118 No computer was broken into.
t 160 138 The same trick: a fake courier at the door.

Zero trust ?
r 8 18 80 34 from office
r 8 64 80 34 from home
> 90 36 122 50
> 90 80 122 66
a 126 32 80 52 Who are you?^May you?
> 208 58 226 58
b 230 36 82 44 This one^document
t 160 124 Being inside the building
t 160 142 does not open any door

Attack surface ?
b 110 36 100 60 Your system
>r 62 20 106 44
>r 62 66 106 66
>r 62 112 106 88
tr 38 20 login
tr 38 70 API
tr 34 116 old^admin
>r 258 20 214 44
>r 258 66 214 66
>r 258 112 214 88
tr 292 20 mail
tr 292 70 upload
tr 292 116 test
t 160 142 All the places somebody could try.
t 160 160 Close those you do not need

Penetration test ?
b 6 36 80 50 Contract:^you may try
> 88 60 106 60
r 110 36 90 50 Hired hacker^breaks in
> 202 60 220 60
a 224 36 90 50 Report:^3 ways in
t 160 126 A burglar you pay,
t 160 144 to learn where to put the lock

Vulnerability ?
b 90 8 60 38 wall
r 90 46 60 24 hole
b 90 70 60 38 wall
>r 260 58 154 58
tr 226 48 attacker
t 160 128 A weak spot. Nobody has to have used it yet,
t 160 146 but somebody could

Security header ?
b 8 34 84 50 Server
>a 94 58 212 58 answer
a 104 66 98 44 only https^no frames
b 216 34 96 50 Browser:^I will obey
t 160 138 Extra lines in the answer
t 160 156 switch on protections in the browser

Key rotation ?
g 14 34 80 40 key A
> 96 54 114 54
a 118 34 80 40 key B
> 200 54 218 54
b 222 34 80 40 key C
t 54 94 January
t 158 94 April
t 262 94 July
t 160 130 A stolen one stops working soon

Personal data ?
f 14 8 130 114 About Eva
r 26 34 106 22 name
r 26 62 106 22 phone
r 26 90 106 22 IP address
f 176 8 130 114 About nobody
b 188 34 106 22 price of milk
b 188 62 106 22 weather
b 188 90 106 22 visits: 5,120
t 160 152 Can it lead to one living person?

Data anonymization ?
T 6 20 60,34,50 name,age,illness|Eva Nova,34,asthma
>a 156 42 178 42
T 184 20 66,60 age,illness|30 to 39,asthma
t 160 104 Nobody can find out any more
t 160 122 who it was, not even you
t 160 154 If you keep the list of names, it is not this

Incident response ?
r 6 40 56 46 Alarm
> 64 62 76 62
a 80 40 68 46 Jan: shut^the door
> 150 62 162 62
a 166 40 68 46 Eva: find^the cause
> 236 62 246 62
a 250 40 64 46 Petr: tell^people
t 160 126 Who does what in the first hour,
t 160 144 agreed before it burns

Docker image ?
a 110 6 100 48 Recipe,^already baked
> 130 58 70 84
> 160 58 160 84
> 190 58 250 84
b 20 88 84 32 running 1
b 118 88 84 32 running 2
b 216 88 84 32 running 3
t 160 146 It does nothing itself. You start from it
t 160 164 as many same ones as you like

Docker Compose ?
f 8 14 116 100 One file
l 24 52 web
l 24 74 database
l 24 96 mail
>a 128 64 190 64 start
a 194 10 116 30 web runs
a 194 48 116 30 database runs
a 194 86 116 30 mail runs
t 160 150 All parts of the app start together

Kubernetes ?
a 90 4 140 30 "Keep 4 copies alive"
> 120 38 70 54
> 160 38 160 54
> 200 38 250 54
f 14 58 92 66 machine 1
f 114 58 92 66 machine 2
f 214 58 92 66 machine 3
b 24 88 32 26 1
b 64 88 32 26 2
r 144 88 32 26 off
b 224 88 32 26 3
a 264 88 32 26 4
t 160 150 One dies, it starts another elsewhere

Platform as a service ?
b 8 38 80 46 Your code
>a 90 60 116 60
a 120 8 100 108 They do:^servers^updates^backups^https
> 222 60 238 60
b 242 38 70 46 Runs on^the web
t 160 142 You give the code and pay,
t 160 160 you never see a server

Object storage ?
b 8 14 80 28 photo.jpg
b 8 50 80 28 invoice.pdf
b 8 86 80 28 video.mp4
> 92 28 130 50
> 92 64 130 64
> 92 100 130 78
C 134 26 92 76 Bucket: as^many files^as you like
> 228 64 240 64
b 244 44 70 40 https://...
t 160 138 Each file has its own address.
t 160 156 No disk to fill up

Infrastructure as code ?
a 10 10 130 94 servers: 3^size: small^region: Prague^database: yes
>a 144 56 184 56
b 188 10 56 40 1
b 252 10 56 40 2
b 188 60 56 40 3
c 252 58 56 46 DB
t 160 132 No clicking on a web page.
t 160 152 Lost everything? Run the file again

SSL certificate ?
f 14 10 140 100 ID card of a site
t 84 48 shop.cz
t 84 68 valid to 3 May
t 84 88 stamp: authority
>a 158 60 188 60
b 192 40 116 40 https://shop.cz
t 160 140 Proves the site is itself.
t 160 158 When it runs out, browsers warn people

Environment ?
b 8 30 92 56 Development:^try anything
b 116 30 88 56 Test:^like real
a 220 30 92 56 Production:^customers
t 160 118 The same app in three places,
t 160 138 each with its own data and keys

Zero-downtime deployment ?
a 14 24 190 30 old version serves
a 150 62 156 30 new version serves
~ 14 108 306 108
t 178 122 both for a moment
a 80 136 160 28 closed for 0 seconds

Region ?
b 14 30 90 54 Data centre^Frankfurt
b 115 30 90 54 Data centre^Virginia
b 216 30 90 54 Data centre^Tokyo
b 24 110 70 28 Eva, Brno
>a 58 106 58 88
t 210 116 Pick the place nearest^to your customers

Cost alert ?
b 30 84 40 26 5
b 80 70 40 40 9
r 130 30 40 80 21
-r 20 50 184 50
tr 100 40 limit 15
>a 188 50 208 50
a 212 28 100 44 Mail: you are^over 15 a day
t 160 146 You learn it today,
t 160 164 not from the bill at the end of the month

Vendor lock-in ?
f 8 8 170 110 Supplier A
b 20 34 70 32 your data
b 98 34 70 32 their format
b 20 76 148 32 their special functions
~ 182 64 226 64
b 230 40 82 48 Supplier B,^half price
tr 206 114 too hard^to move
t 160 156 Easy to come in, expensive to leave

Edge computing ?
a 14 14 70 30 Prague
a 125 14 70 30 Madrid
a 236 14 70 30 Oslo
b 14 70 70 28 Eva
b 125 70 70 28 Luis
b 236 70 70 28 Nils
>a 49 68 49 48
>a 160 68 160 48
>a 271 68 271 48
g 80 112 160 24 main server: far away
t 160 162 Your code itself runs in the city next to them

Disaster recovery ?
r 8 30 88 50 Data centre^under water
> 98 54 114 54
c 118 26 80 60 Copy in^another city
>a 200 54 218 54
a 222 30 90 50 Running^in 2 hours
t 160 122 Who does what, how fast it must be back,
t 160 142 and it has been tried out

Acceptance criteria ?
f 10 6 196 116 Flat is taken back if
k 24 34 on
l 46 45 the walls are white
k 24 62 on
l 46 73 the keys are returned
k 24 90 off
l 46 101 the oven is clean
>r 210 97 232 97
r 236 74 76 46 Not^accepted
t 160 148 Written before the work starts.
t 160 166 All ticked: we accept it. One missing: we do not.

Constraint ?
f 8 6 140 122 Cook dinner for 4
a 18 32 120 26 under 200 CZK
a 18 62 120 26 no oven
a 18 92 120 26 in 30 minutes
> 152 48 178 34
> 152 88 178 102
r 182 8 130 52 Roast duck:^450 CZK, oven
b 182 76 130 52 Pasta: 150 CZK,^one pot, 20 min
t 160 152 The task says what you want.
t 160 170 These lines say what you may not cross.

Context ?
b 8 8 146 32 Write a welcome mail
> 158 24 178 24
r 182 8 130 32 Dear customer...
b 8 54 146 28 Write a welcome mail
a 8 82 146 50 We sell hiking boots.^Eva bought a pair.
> 158 94 178 94
b 182 66 130 56 Hi Eva, wear them^at home for a^week first
t 160 154 It cannot guess what only you know,
t 160 172 so tell it the background

Few-shot examples ?
f 8 4 200 134 Prompt
a 18 28 180 24 great shoes = good
a 18 54 180 24 box was torn = bad
a 18 80 180 24 came in one day = good
b 18 108 180 24 much too small = ?
>a 212 120 240 120
b 244 104 68 32 bad
t 268 60 no rules^explained
t 160 156 Three finished samples, then yours.
t 160 174 It copies the pattern.

Output format ?
b 8 10 128 34 Compare 2 phones
> 140 27 164 27
z 170 8 140 6
z 170 18 140 6
z 170 28 140 6
z 170 38 90 6
b 8 62 128 28 Compare 2 phones
a 8 90 128 42 as a table: name,^price, weight
>a 140 98 164 98
T 170 64 46,54,42 name,price,g|A1,4000,180|B2,6000,165
t 160 156 Same facts, another shape.
t 160 174 Say which shape you want.

Reference ?
f 8 4 124 112 their page
z 20 30 100 30
z 20 66 60 8
z 20 78 80 8
b 20 92 50 18
a 138 30 60 54 Like this,^but with^blue
> 200 57 212 57
f 214 4 98 112 our page
z 224 30 78 30
z 224 66 46 8
z 224 78 62 8
s 224 92 50 18
t 160 144 Show one finished thing and say what to take
t 160 162 from it. Faster than describing it.

Success check ?
b 8 10 120 34 AI: "Done!"
> 132 27 156 27
r 160 10 152 34 It never ran the code
b 8 62 120 60 "Run npm test.^Finish when^all pass."
>a 132 92 156 92
f 160 58 152 68 npm test
l 172 96 14 passed
l 172 114 0 failed
t 160 150 A clear pass or fail,
t 160 168 and the AI can run it by itself

Scope ?
g 8 22 170 98
t 93 16 This task
a 20 34 146 34 cart.js: fix the sum
a 20 76 146 34 cart.css: fix the gap
b 196 22 116 28 login.js
b 196 57 116 28 payment.js
b 196 92 116 28 emails.js
t 254 16 Do not touch
t 160 148 A border around the work:
t 160 166 what is in and what is out

Decomposition ?
b 6 40 82 60 Build me^a web shop
>a 92 70 116 24
>a 92 70 116 54
>a 92 70 116 86
>a 92 70 116 116
a 120 8 190 27 1. List shows 3 products
a 120 40 190 27 2. Button fills the cart
a 120 72 190 27 3. Cart shows the sum
a 120 104 190 27 4. Test payment goes through
t 160 154 One big thing, cut into small pieces.
t 160 172 You can look at each before the next.

Edge case ?
T 20 8 170,110 date of birth,the form says|14 May 1990,OK|3 October 1985,OK|30 June 2001,OK|*29 February 2000,!error
t 160 146 Rare, but possible.
t 160 164 The demo worked, because nobody tried it.

Trade-off ?
T 20 12 90,95,95 flat,centre,suburb|size,!30 m2,*90 m2|way to work,*5 min,!60 min
t 160 104 Win one thing, pay with the other
-a 100 124 220 124
t 60 128 more time
t 262 128 more space
O 160 124 6
t 160 162 No best choice, only what you give up

Interview prompt ?
a 8 6 210 40 I want an app. Ask me first,^one thing at a time.
b 102 54 210 24 AI: Who will use it?
b 8 82 120 24 You: 12 drivers
b 102 110 210 24 AI: Do they have signal?
~ 60 110 60 132
t 160 154 The AI asks, you answer.
t 160 172 It builds only when the idea is clear.

Grounding ?
b 8 6 150 48 How long is the^notice? Only from^the file.
f 8 66 150 66 contract.pdf, page 4
a 18 96 130 26 Notice: 2 months
>a 162 100 206 74
b 184 28 128 44 2 months^(page 4)
t 246 104 the proof is^in your file
t 160 154 Every claim points to a place in your papers,
t 160 172 not to the model's memory

Hallucination ?
b 8 6 190 28 How do I sort a list fast?
b 60 42 252 28 AI: Sure! Use list.sort_fast()
>r 186 74 186 90
r 60 94 252 40 AttributeError: 'list' object has^no attribute 'sort_fast'
t 160 156 Sounds sure, looks right,
t 160 174 and no such thing exists

Rubric ?
T 10 8 60,80,80,80 ,1 point,3 points,5 points|clear,I got lost,I read twice,*I read once|short,3 pages,*1 page,half a page|facts,no source,some,*all sourced
t 160 118 This draft: 5 + 3 + 5 = 13 of 15
t 160 146 Each level is described in words,
t 160 164 so ten drafts are judged the same way

System prompt ?
a 8 6 304 46 Set by the shop, before the chat:^Be polite. Never promise money back.
- 8 60 312 60
b 8 68 200 26 Eva: I want my money back!
b 72 100 240 26 AI: I am sorry. I will ask a person.
t 160 150 Eva never sees the blue part,
t 160 168 but it holds for every message

Role prompting ?
b 8 8 130 30 Is this contract OK?
> 142 23 170 23
b 174 8 138 30 It looks fine.
a 8 56 130 44 You are a very^careful lawyer.
b 8 100 130 30 Is this contract OK?
>a 142 92 170 92
b 174 62 138 60 Point 4: they can^raise the price^at any time!
t 160 154 Same question. You only said
t 160 172 who should be answering.

Zero-shot prompt ?
f 8 6 206 122 Prompt
g 20 30 182 36 finished samples: none
a 20 74 182 44 Good or bad review?^"Much too small"
>a 218 96 240 96
b 244 78 68 36 bad
t 160 152 You only ask.
t 160 170 No solved case is shown first.

Chain of thought ?
b 30 4 260 28 3 boxes of 12 eggs, 5 broke. How many left?
b 8 46 110 24 Only the answer
> 122 58 230 58
r 234 46 78 24 33
b 8 84 110 44 Think first,^then answer
>a 122 106 134 106
a 138 80 82 52 3 x 12 = 36^36 - 5 = 31
>a 224 106 232 106
b 236 90 76 32 31
t 160 154 The working comes first,
t 160 172 and the answer grows out of it

Prompt chaining ?
b 6 8 92 48 1. List the^complaints
b 114 8 92 48 2. Put them^in groups
b 222 8 92 48 3. Write a^mail to boss
> 52 58 52 78
> 160 58 160 78
> 268 58 268 78
a 6 82 92 34 40 complaints
a 114 82 92 34 3 groups
b 222 82 92 34 the mail
>a 88 80 116 58
>a 196 80 224 58
t 160 144 Three small requests in a row.
t 160 162 Each answer feeds the next one.

Prompt template ?
f 8 6 180 74 Saved, used every week
l 20 44 Write a birthday wish for
a 20 52 60 22 [name]
l 86 67 , who is
a 134 52 46 22 [age]
> 98 84 60 98
> 98 84 220 98
b 8 102 144 30 Eva, who is 30
b 166 102 146 30 Petr, who is 45
t 250 40 only the blanks^change
t 160 154 Write it once, fill in the blanks,
t 160 172 send it again and again

Delimiter ?
b 8 6 156 44 Translate to Czech.^Call me at five.
> 168 28 186 28
r 190 6 122 44 Sorry, I cannot^make calls.
b 8 62 156 72
l 18 78 Translate to Czech.
a 18 83 60 16 <text>
l 84 95 Call me at
l 18 122 five.
a 48 110 60 16 </text>
> 168 98 186 98
b 190 76 122 44 Zavolej mi^v pět.
t 160 154 Marks show where your order ends
t 160 172 and the pasted text begins

Token ?
b 80 6 160 30 unbelievable
> 130 40 84 58
> 160 40 160 58
> 190 40 236 58
a 40 62 72 32 un
a 124 62 72 32 believ
a 208 62 72 32 able
t 160 118 1 word, 3 pieces, you pay for 3
t 160 148 The model reads, writes and bills
t 160 166 by small pieces like these

Knowledge cutoff ?
z 10 44 176 22
t 98 36 it has read all this
-a 186 24 186 82
t 186 18 January
~ 190 55 310 55
r 212 62 92 24 Final in May
b 10 100 160 26 Who won the May final?
> 174 113 192 113
b 196 100 116 26 I do not know.
t 160 150 Its reading stopped on one day.
t 160 168 What came later, it never saw.

Counterexample ?
r 90 4 140 28 "All birds fly."
tr 274 22 not true
b 8 48 90 40 Swallow:^flies
b 106 48 90 40 Swan:^flies
a 214 48 98 40 Penguin:^does not fly
>r 250 46 228 35
t 160 120 A thousand birds cannot prove the rule.
t 160 140 One penguin is enough to break it.

Negative example ?
f 8 4 304 88 Prompt: write one line about our boots
r 20 28 280 28 Not like this: "BEST BOOTS EVER!!!"
r 20 60 280 24 Why: it shouts and says nothing
> 160 94 160 106
b 60 110 200 26 Dry feet for 20 kilometres.
t 160 156 You show how it must not look,
t 160 174 and you say why

Iteration ?
b 6 34 80 54 Invitation,^90 words
>a 90 61 116 61
b 120 34 80 54 Invitation,^40 words
>a 204 61 230 61
a 234 34 80 54 40 words^and the time
t 103 18 "too long"
t 217 18 "when is it?"
t 46 106 version 1
t 160 106 version 2
t 274 106 version 3
t 160 142 Look, say what to fix, try again.
t 160 160 Small rounds, each a little better.

Open question ?
f 50 4 220 128 Wedding plan
k 64 30 on
l 88 41 Date: 12 June
k 64 52 on
l 88 63 Place: Brno
a 60 74 200 24 Band or DJ?
a 60 102 200 24 Who drives grandma?
t 160 154 Nobody has decided these yet.
t 160 172 Keep a list, so they are not forgotten.

Assumption ?
b 8 8 130 40 Make a price list^for my shop
> 142 28 166 28
g 170 8 142 40 surely they sell^in dollars...
> 240 52 240 70
r 170 74 142 40 Boots: $90
t 78 88 You sell in Brno,
t 78 106 in crowns
t 160 146 It took something as true.
t 160 164 You never said it, and it never asked.

Devil's advocate ?
b 8 6 156 44 I love this house.^Now argue against me!
> 168 28 184 28
f 188 4 124 124 Friend's job
r 196 30 108 26 roof is old
r 196 62 108 26 road is loud
r 196 94 108 26 1 h to work
t 84 88 The friend may^even like it
t 160 152 Somebody plays the other side,
t 160 170 so you see the holes before you pay

Steelman ?
b 60 4 200 28 They say: no cars in the centre
> 110 36 80 50
>a 210 36 236 50
r 8 54 140 52 "You just hate^drivers."
a 172 54 140 52 "Safer streets,^clean air and^faster buses."
t 78 124 weak, easy to beat
t 242 124 their best case
t 160 152 Build the other side as strong as you can.
t 160 170 Only then argue with it.

First principles ?
f 8 4 126 124 Habit
r 20 34 102 44 Everybody asks^900 for a cake
r 20 84 102 34 so I ask 900
f 150 4 162 124 What is surely true?
l 162 42 flour, eggs, butter
l 280 42 100
l 162 62 2 hours of work
l 280 62 400
-a 162 72 308 72
a 162 82 138 34 it costs me 500
t 160 152 Forget what others do.
t 160 170 Start from basic facts and build up.

Second-order effect ?
b 6 30 70 50 New road
> 80 55 92 55
b 96 30 66 50 No more^jams
>a 166 55 178 55
a 182 30 62 50 More^people^drive
>a 248 55 260 55
r 264 30 50 50 Jams^again
t 129 20 planned
t 246 20 a result of the result
t 160 116 Nobody asked: "And then what?"
t 160 146 One step ahead is easy to see. Look two steps ahead

Confidence level ?
t 160 16 Tell me about the hotel, and how sure you are
l 8 46 It is in Brno
z 140 34 110 16
s 140 34 108 16
l 262 46 98 %
l 8 76 Breakfast is at 7
z 140 64 110 16
s 140 64 77 16
l 262 76 70 %
l 8 106 Dogs are allowed
z 140 94 110 16
r 140 94 33 16
l 262 106 30 %
t 160 142 Now you know which part to check:
t 160 160 call them about the dog

Structured output ?
b 6 20 98 80 Hi, two pairs^of boots, size^38, please.^Thanks, Eva
> 107 60 124 60
f 128 8 122 108 always the same
a 134 34 110 74 {"name":"Eva",^"item":"boots",^"count":2,^"size":38}
> 253 60 265 60
b 268 36 46 48 Shop^app
t 160 144 A program reads it, not a person,
t 160 162 so no field may be missing or renamed

Distillation ?
b 24 6 84 104
b 18 12 84 104
b 12 18 84 104
z 22 30 64 6
z 22 42 64 6
z 22 54 64 6
z 22 66 64 6
z 22 78 64 6
z 22 90 64 6
z 22 102 40 6
t 60 138 40 pages
>a 116 66 150 66
a 156 26 156 84 1. Sales fell 8 %^2. Boots sell best^3. Brno is growing^4. Returns cost most^5. Hire two people
t 234 138 5 ideas
t 160 168 Throw away the water, keep what matters

Step-back question ?
a 70 6 180 34 What should a^bathroom feel like?
>a 60 78 100 44
>a 220 44 260 78
b 8 82 116 36 White or^green tiles?
b 196 82 116 36 Pale green,^easy to clean
t 160 64 calm and clean
t 160 146 Leave the detail for a moment,
t 160 164 ask the bigger question, then return

Tie-breaker ?
b 8 8 130 40 Rule 1:^Keep it short
b 182 8 130 40 Rule 2:^Explain every step
> 142 28 158 28
> 178 28 162 28
t 160 66 which one?
a 40 78 240 36 If both cannot be true,^short wins.
t 160 142 One more line says which rule is stronger,
t 160 160 so the AI does not have to guess

Job description ?
f 50 4 220 136 Shop manager, Brno
l 64 40 You will:
l 76 56 open the shop, order goods,
l 76 72 train two new people
l 64 94 You need:
l 76 110 2 years in a shop, English
t 160 158 The firm writes what the person will do
t 160 174 and must know. It is not a CV.

Structured interview ?
T 14 6 142,50,50,50 asked in this order,Eva,Petr,Jana|1. An angry customer?,4,2,5|2. A broken till?,3,5,4|3. A late colleague?,5,3,2|points,*12,10,11
t 160 140 Everyone gets the same questions
t 160 158 and the same scoring. No small talk wins.

STAR method ?
t 160 14 "Tell me about a problem you solved."
a 8 24 72 24 Situation
l 90 40 The till broke at Christmas.
a 8 52 72 24 Task
l 90 68 I had to serve 30 people.
a 8 80 72 24 Action
l 90 96 I took cash and wrote receipts.
a 8 108 72 24 Result
l 90 124 No queue after 10 minutes.
t 160 156 Four steps turn a memory
t 160 174 into a good answer at an interview

Cover letter ?
f 8 14 96 114 CV
z 18 40 76 6
z 18 52 60 6
z 18 64 76 6
z 18 76 50 6
z 18 88 76 6
z 18 100 60 6
t 118 76 +
a 132 14 180 114
l 144 36 Dear team,
l 144 58 I have been your customer
l 144 74 for ten years, and I know
l 144 90 what I would improve.
l 144 114 Eva Nova
t 160 152 The CV says what you did.
t 160 170 This page says why you want this job.

Applicant tracking system ?
b 14 30 66 60
b 10 34 66 60
b 6 38 66 60 200 CVs
> 84 66 102 66
f 106 12 106 108 Program
l 116 50 Excel?
k 188 39 on
l 116 74 English?
k 188 63 on
l 116 98 Driver?
k 188 87 off
>a 216 46 234 36
>r 216 86 234 96
b 238 14 74 40 12 go to^a person
r 238 76 74 40 188 stay^unread
t 160 146 Software sorts the CVs
t 160 164 before any person reads one

Employee onboarding ?
t 160 16 Jana is new here
-a 20 34 300 34
O 54 34 6
O 160 34 6
O 266 34 6
b 8 50 92 60 Monday:^laptop ready,^team lunch
b 114 50 92 60 Wednesday:^first small^task
b 220 50 92 60 Week 4:^works^alone
t 160 142 The first weeks have a plan,
t 160 160 so nobody sits there lost

Performance review ?
b 6 8 78 50 December,^each year
f 92 4 220 124 Eva and the boss look back
l 104 42 Plan: 10 new customers
a 104 50 196 24 Real: 12 new customers
l 104 88 Went well: calls
l 104 104 To improve: late reports
l 104 120 Next year: lead two people
o 26 92 14 E
o 60 92 14 B
t 160 152 A whole year of work, talked through
t 160 170 and written down. Often pay comes up too.

Constructive feedback ?
r 8 8 130 40 Your slides^were awful.
t 224 32 hurts, and helps nobody
f 8 58 304 74 Same slides, other words
b 14 84 90 40 80 words^on each one
b 108 84 108 40 People stopped^listening
a 220 84 86 40 Try one^picture
t 160 154 What happened, what it caused,
t 160 172 what to do next time

One-on-one ?
T 8 8 32,32,32,32,32 Mo,Tu,We,Th,Fr|1,*2,3,4,5|8,9,10,11,12|15,*16,17,18,19|22,23,24,25,26|29,*30,,,
O 212 50 22 Boss
o 284 50 22 Eva
-a 236 50 260 50
t 248 98 30 minutes,^nobody else
t 160 156 Every second Tuesday, only the two of them:
t 160 172 how is Eva, what does she need?

Delegation ?
o 40 40 24 Boss
>a 70 40 92 40
a 96 8 128 64 Christmas party:^up to 20,000,^you decide the rest
>a 228 40 250 40
O 280 40 24 Eva
b 8 88 144 34 Boss: does other work
b 168 88 144 34 Eva: picks place, food
t 160 146 Not only the work is handed over,
t 160 164 but also the right to decide

Conflict mediation ?
o 40 34 24 Petr
o 280 34 24 Jana
r 8 68 92 28 My fence!
r 220 68 92 28 No, mine!
O 160 34 26 Third
> 130 34 68 34
> 190 34 252 34
a 112 68 96 44 hears both,^takes no side
> 160 114 160 122
b 80 126 160 22 New fence, each pays half
t 160 170 The one in the middle helps, the two decide

Exit interview ?
b 8 8 100 44 Eva's last day:^Friday
f 122 4 190 124 A quiet talk
a 132 30 170 40 What would have^made you stay?
b 132 80 170 40 A free weekend^once a month
o 34 92 18 Eva
>a 58 92 82 92
b 86 66 24 58
t 160 152 Eva is going anyway and can be honest.
t 160 170 The firm learns for the next person.

Employee turnover ?
t 160 16 One kitchen, 10 jobs, one year
O 34 50 11
O 62 50 11
r 82 39 22 22
r 110 39 22 22
r 138 39 22 22
r 166 39 22 22
r 194 39 22 22
r 222 39 22 22
r 250 39 22 22
r 278 39 22 22
t 48 80 2 stayed
tr 191 80 8 left, and new people came
a 90 92 140 30 8 of 10 = 80 %
t 160 150 High number: always teaching someone new.
t 160 168 It counts people who leave, not money.

Non-disclosure agreement ?
f 8 6 146 118 Paper
l 20 44 I will tell nobody
l 20 60 about the new car.
l 20 88 Signed:
a 68 92 76 24 Eva Nova
>a 158 64 184 64
f 188 6 124 118 Secret plans
b 206 62 88 26
b 224 42 50 20
O 224 92 8
O 276 92 8
t 160 148 First you sign, then you see.
t 160 166 If you talk, you may have to pay.

Contract clause ?
f 50 4 220 140 Rental contract
l 62 38 1. Rent
z 130 30 128 8
l 62 58 2. Deposit
z 130 50 128 8
a 58 66 204 46 3. Repairs: the tenant^pays up to 1,000 CZK
l 62 128 4. Pets
z 130 120 128 8
t 160 168 One numbered piece of the whole paper

Liability ?
b 8 10 88 48 Scaffolding^fell down
> 100 34 120 34
r 124 10 88 48 Car broken:^80,000 CZK
> 216 34 230 34
t 274 38 Who pays?
g 8 78 88 36 the driver
a 116 78 88 36 the builder
g 212 78 100 36 the neighbour
>a 168 60 162 76
t 160 144 Something went wrong: the law says
t 160 162 who must answer for it and pay

Termination clause ?
f 8 4 304 62 Contract, point 9
a 20 26 280 32 2 months ahead, or at once if nobody pays
-a 30 92 290 92
O 50 92 6
O 270 92 6
t 160 84 the contract still runs
t 60 119 31 March:^"I am leaving"
t 260 119 31 May:^it is over
t 160 152 The way out is written down
t 160 170 before anybody wants to leave

Terms and conditions ?
b 60 4 200 138
z 72 14 168 5
z 72 23 168 5
z 72 32 150 5
z 72 41 168 5
z 72 50 160 5
z 72 59 168 5
z 72 68 120 5
z 248 14 5 60
s 248 14 5 8
k 72 86 on
l 94 97 I have read it all
s 120 112 80 24 Download
t 288 40 page 1^of 38
t 160 160 The rules for using the service.
t 160 175 Everybody ticks, almost nobody reads.

GDPR ?
o 32 40 22 Eva
>a 58 40 78 40
a 82 8 152 64 What do you know^about me? Delete what^you do not need.
> 237 40 251 40
b 254 18 58 44 Shop
b 82 86 230 32 Shop must answer within a month
> 280 64 280 84
t 40 106 EU law
t 160 144 Data about you is protected in the EU.
t 160 162 You can ask to see, correct or delete it.

Legal basis ?
T 8 6 160,144 the shop keeps,it may because|address for the parcel,*Eva ordered boots|email for the news,*Eva said yes|invoices for years,*tax law says so|date of birth,!"just in case"
t 160 142 For each use of personal data, one good
t 160 160 reason from the law. No reason: not allowed.

Informed consent ?
f 8 4 190 128 Before the operation
k 20 30 on
l 42 41 what we will do
k 20 52 on
l 42 63 what can go wrong
k 20 74 on
l 42 85 what else is possible
k 20 96 on
l 42 107 your questions
>a 202 68 218 68
a 222 40 90 56 Yes, I agree.^Eva Nova
t 160 154 First you understand, then you sign.
t 160 172 And you are free to say no.

Intellectual property ?
t 160 16 Who owns these?
b 6 28 72 36 Logo
b 84 28 72 36 Song,^code
b 162 28 72 36 Invention
b 240 28 74 36 Secret^recipe
> 42 66 42 80
> 120 66 120 80
> 198 66 198 80
> 277 66 277 80
a 6 84 72 36 trade^mark
a 84 84 72 36 copyright
a 162 84 72 36 patent
a 240 84 74 36 trade^secret
t 160 146 Made by the mind. You cannot hold it
t 160 164 in your hand, but it can belong to you.

Compliance ?
b 6 18 78 84 Law: food^must stay^cold and^clean
> 87 60 99 60
f 102 6 112 112 Bakery, today
k 112 32 on
l 132 43 fridge 4 °C
k 112 58 on
l 132 69 floor washed
k 112 84 on
l 132 95 written down
>a 217 60 230 60
a 234 34 80 52 Inspector:^all fine
t 160 142 Do what the rules ask,
t 160 160 and be able to show that you did

Company culture ?
b 8 8 120 50 Poster: "We love^free evenings!"
f 144 4 168 118 Really, at 19:00
O 228 44 16 Boss
a 156 74 40 34 Eva
a 208 74 40 34 Petr
a 260 74 40 34 Jan
t 68 86 The boss is here,^so nobody goes
t 160 148 Not what the wall says,
t 160 166 but what people really do each day

Target audience ?
f 6 22 104 84 Your poster
l 16 60 Baby awake
l 16 76 at 3 am again?
>a 114 64 144 64
a 148 34 90 62 Parents^of new^babies
g 246 6 68 34 students
g 246 48 68 34 pilots
g 246 90 68 34 retired
t 160 150 Speak to these people, not to all people.
t 160 168 So hang it at the baby doctor, not at the gym

Tone of voice ?
t 80 16 A museum
b 6 24 148 66 Visitors are kindly^asked not to touch^the exhibits.
t 240 16 A skate shop
a 166 24 148 66 Hands off, buddy!
t 160 118 Both say: do not touch
t 160 150 The same message, but you can hear
t 160 168 who is speaking

Value proposition ?
f 6 4 200 120 cleanshirts.cz
l 18 44 Clean shirts
l 18 68 for busy people,
l 18 92 at your door by 8 am
-a 146 40 220 40
-a 146 64 220 64
-a 146 88 220 88
a 222 28 92 22 what
a 222 53 92 22 for whom
a 222 78 92 22 why better
t 160 150 One sentence, and the visitor knows
t 160 168 why to buy from you and not next door

Hook (writing) ?
b 4 8 148 30 I will write about family.
z 18 48 126 7
z 18 62 126 7
z 18 76 90 7
tr 80 108 stops after one line
a 156 8 160 30 Grandpa was buried twice.
z 176 48 126 7
z 176 62 126 7
z 176 76 90 7
>a 240 90 240 116
t 160 150 The first sentence catches you,
t 160 168 and you must know what happened next

Executive summary ?
a 8 8 176 112
l 18 28 Buy a new oven.
l 18 48 Cost: 40,000
l 18 68 Saves: 10,000 a month
l 18 88 Paid back in 4 months
l 18 108 We need your yes by Friday
g 218 20 90 100
g 212 14 90 100
b 206 8 90 100 The full^report:^90 pages
t 160 150 Half a page for the boss who will never
t 160 168 read the other ninety

Active voice ?
g 40 8 240 28 The postman was bitten by the dog.
> 160 40 160 56
a 24 60 84 34 The dog
b 116 60 60 34 bit
b 184 60 112 34 the postman.
t 66 112 who
t 146 112 does
t 240 112 to whom
t 160 150 First the one who does it, then the deed.
t 160 168 Nobody can hide

Copy editing ?
f 6 6 142 112 Before
l 16 46 Its open on
r 84 32 56 22 monday
l 16 74 Send an e-mail.
l 16 102 We answer emails.
>a 152 64 168 64
f 172 6 142 112 After
a 177 32 30 22 It's
l 210 46 open on
a 257 32 52 22 Monday
l 180 74 Send an email.
l 180 102 We answer emails.
t 160 150 Mistakes go, each word is spelled one way.
t 160 168 What you say stays the same

Search intent ?
b 60 6 200 28 tap drips
> 120 38 84 58
> 200 38 236 58
r 8 62 146 34 The history of taps
a 166 62 148 34 Stop the drip in 5 steps
tr 80 114 leaves in 3 seconds
t 240 114 stays and reads
t 160 150 Two words were typed, but what does the
t 160 168 person want? A repair, not a lecture

A/B test ?
b 6 40 84 48 1,000^visitors
> 94 56 128 34
> 94 72 128 94
t 94 24 random half
t 94 116 random half
s 132 18 84 30 Buy now
b 132 80 84 30 Try it free
b 228 18 84 30 20 bought
a 228 80 84 30 35 bought
t 160 150 Same page, same day, one difference.
t 160 168 The numbers choose, not the boss

Objection handling ?
r 8 8 130 30 It is too expensive!
a 118 44 194 30 It pays for itself in 4 months.
r 8 82 130 30 I have no time!
a 118 118 194 30 We install it in one morning.
t 160 170 Each "but" gets a calm answer

Headline ?
b 40 4 240 126
t 160 22 THE MORNING NEWS
a 52 30 216 36 M A N   B I T E S   D O G
z 52 76 66 6
z 52 88 66 6
z 52 100 66 6
z 52 112 50 6
z 127 76 66 42
z 202 76 66 6
z 202 88 66 6
z 202 100 66 6
z 202 112 50 6
t 160 152 The biggest words on the page.
t 160 170 They decide if you read the small ones

Outline ?
a 8 6 138 118
l 20 30 1. The problem
l 20 56 2. What we tried
l 20 82 3. What works
l 20 108 4. What it costs
> 150 64 170 64 
b 174 6 138 118
z 184 14 60 8
z 184 26 116 4
z 184 33 116 4
z 184 42 60 8
z 184 54 116 4
z 184 61 116 4
z 184 70 60 8
z 184 82 116 4
z 184 89 116 4
z 184 98 60 8
z 184 110 116 4
z 184 117 116 4
t 160 150 First the bones, then the meat:
t 160 168 only points now, sentences later

Call-out quote ?
b 40 4 240 128
z 52 14 60 6
z 52 26 60 6
z 52 38 60 6
z 52 50 60 6
z 52 62 60 6
z 52 74 60 6
z 52 86 60 6
z 52 98 60 6
z 52 110 60 6
a 120 34 80 66 "We sold^the house^for a boat."
z 120 14 80 6
z 120 110 80 6
z 208 14 60 6
z 208 26 60 6
z 208 38 60 6
z 208 50 60 6
z 208 62 60 6
z 208 74 60 6
z 208 86 60 6
z 208 98 60 6
z 208 110 60 6
t 160 152 The best sentence of the article,
t 160 170 repeated in large letters in the page

Plain language ?
b 6 14 146 74 The amount due is^to be remitted prior^to the 5th instant.
tr 79 108 read three times
>a 156 50 172 50
a 176 14 138 74 Please pay^before 5 May.
t 245 108 read once
t 160 150 The office still gets its money,
t 160 168 and nobody needs a lawyer to read the letter

Jargon ?
o 24 34 16
t 24 66 doctor
r 48 14 182 38 You have acute cephalalgia.
o 296 94 16
t 296 126 patient
b 122 76 150 38 Will I live?
t 62 92 It means:
t 62 108 a headache
t 160 154 Doctors understand each other well.
t 160 172 Everybody else needs a dictionary

Filler words ?
r 4 24 68 30 Basically
b 76 24 18 30 I
r 98 24 36 30 just
r 138 24 46 30 really
b 188 24 40 30 want
r 232 24 50 30 sort of
b 286 24 30 30 tea.
> 160 60 160 86
a 100 90 120 34 I want tea.
t 160 150 The red words add nothing.
t 160 168 Take them out, and nobody misses them

Transition ?
b 40 4 240 28 It costs 900 a month.
-a 160 32 160 42
a 40 42 240 40 That was the price.^Now, what do you get for it?
-a 160 82 160 92
b 40 92 240 28 A cook comes every Tuesday.
t 160 148 A small bridge from one paragraph to the
t 160 166 next, so the reader does not fall between

Parallel structure ?
t 80 16 Each its own way
r 8 24 144 26 Fast ordering
r 8 54 144 26 You can pay later
r 8 84 144 26 To return is free
t 240 16 All the same way
a 168 24 144 26 Order fast
a 168 54 144 26 Pay later
a 168 84 144 26 Return free
t 160 138 Verb, verb, verb.
t 160 156 Items of one list are built alike,
t 160 174 and the reader finds the rhythm

Metaphor ?
b 20 14 100 44 Time
> 124 36 196 36 is
a 200 14 100 44 a thief
t 160 84 It takes your years and never gives them back.
g 70 98 180 26 not: "is like a thief"
t 160 150 One thing is called another.
t 160 168 Nobody calls the police

Storytelling ?
g 40 4 240 24 40,000 children have no clean water
a 8 42 94 58 Amina, 9,^walks 6 km^for water
> 104 71 112 71
a 114 42 92 58 One day^the village^digs a well
> 208 71 216 71
a 218 42 94 58 Now she^walks 1 km,^to school
t 160 130 You forget the number.
t 160 150 You remember Amina,
t 160 168 and what happened to her

Inverted pyramid ?
a 10 6 300 32 The mayor resigned today
b 50 42 220 28 Why: a missing million
b 90 74 140 26 Who comes next
g 120 104 80 24 History
t 262 120 can be cut
t 160 152 The key fact comes first and the background
t 160 170 last, so you may stop reading at any point

AIDA ?
a 8 8 68 60 Tired^feet?
> 78 38 86 38
a 88 8 68 60 These^soles^are soft
> 158 38 166 38
a 168 8 68 60 Evenings^without^pain!
> 238 38 246 38
s 248 8 64 60 Order^today
t 42 88 "Hm?"
t 122 88 "Tell me"
t 202 88 "I want it"
t 280 88 buys
t 160 128 Four steps, four letters,
t 160 146 from the first look to the sale

Social proof ?
b 14 12 84 54 Cafe One
t 56 88 nobody inside
a 222 12 84 54 Cafe Two
o 210 84 8
o 190 84 8
o 170 84 8
o 230 84 8
o 250 84 8
o 270 84 8
o 290 84 8
O 126 84 8
>a 138 84 158 84
t 126 110 you
t 230 110 the queue
t 160 146 You know nothing about the food,
t 160 164 but so many people cannot be wrong

Unique selling point ?
T 14 8 100,90,100 pizzeria,wood oven,open at 2 am|Roma,yes,no|Napoli,yes,no|Milano,yes,no|yours,yes,*yes
t 160 146 All of them have good pizza.
t 160 164 Only you have it at two in the morning

Buyer persona ?
b 20 4 280 124
o 62 44 24 photo
t 62 88 Jana, 38
t 62 106 (invented)
l 112 28 Accountant, two kids
l 112 52 Shops by phone at 10 pm
l 112 76 Wants: delivery by Friday
l 112 100 Hates: calling anybody
t 160 150 One made-up person who stands for thousands
t 160 168 of customers. "Would Jana buy this?"

Newsletter ?
f 6 6 96 88 Fri 5 May
l 14 54 Saturday:
l 14 72 plum cake
f 112 6 96 88 Fri 12 May
l 120 54 Saturday:
l 120 72 rye bread
f 218 6 96 88 Fri 19 May
l 226 54 Saturday:
l 226 72 poppy rolls
a 60 104 200 26 to 2,300 people who signed up
t 160 152 A mail from the baker, every Friday,
t 160 170 to everybody who asked for it

Subject line ?
f 6 2 308 128 Inbox (50)
b 14 26 292 22
l 22 41 Shop
l 90 41 News no. 17
a 14 52 292 22
l 22 67 Eva
l 90 67 Your order leaves at 9
b 14 78 292 22
l 22 93 Bank
l 90 93 Information
b 14 104 292 22
l 22 119 Club
l 90 119 Hello
m 260 60
t 160 152 The few words you see before you open it.
t 160 170 They decide: read or delete

Landing page ?
b 6 30 88 66 Ad:^Learn to^bake bread
>a 98 62 126 62
a 130 2 184 126
l 142 20 bake.cz/bread
b 142 28 160 28 Bake bread in a day
z 142 64 160 6
z 142 76 130 6
s 172 92 100 26 Book a place
t 160 150 No menu, no other courses, no news.
t 160 168 One page, one thing to do

Lead magnet ?
a 8 14 110 84 20 lunchbox^recipes^PDF, free
>a 122 40 198 40 Eva gets
> 198 78 122 78 Eva gives
b 202 14 110 84 eva@^mail.cz
t 160 126 Nobody pays with money here.
t 160 150 A useful gift in exchange for an address
t 160 168 that you can write to later

Meta description ?
b 30 6 260 26 wedding photos Brno
l 32 54 Jan Maly, wedding photos
-a 32 59 178 59
a 26 66 268 42
l 34 84 Natural photos from your day, no posing.
l 34 100 See 40 weddings and the prices.
t 160 146 The two lines under the link. You write them
t 160 164 in the HTML, and Google may show them

Keyword ?
b 30 8 260 30
a 38 12 134 22 cheap flights Prague
t 262 28 Search
>a 105 40 105 60
f 30 64 260 60 Your page
a 38 88 134 24 Cheap flights Prague
z 184 92 94 6
z 184 104 94 6
t 160 150 The words people type.
t 160 168 Put the same ones on your page

Backlink ?
f 6 6 134 110 A food blog
z 16 32 112 6
z 16 44 112 6
l 16 72 Best rolls in town:
a 16 80 112 24 bakery.cz
>a 132 92 186 64
f 190 6 124 110 bakery.cz
b 202 34 100 34 Your shop
z 202 78 100 6
z 202 92 100 6
t 160 146 Another site sends its readers to you.
t 160 164 Search engines count it like a vote

Content calendar ?
T 16 6 60,76,76,76 May,Mon,Wed,Fri|week 1,*recipe,*tip,*photo|week 2,*recipe,*video,*photo|week 3,*recipe,*tip,*contest|week 4,*recipe,*video,*photo
t 160 144 What you will post, and on which day.
t 160 162 No more "oh no, it is Monday" at 8 am

Repurposing ?
b 6 40 88 52 One talk,^40 minutes
>a 98 52 136 24
>a 98 66 136 66
>a 98 80 136 108
a 140 8 172 30 10 short posts
a 140 51 172 30 1 article
a 140 94 172 30 3 short videos
t 160 150 Sunday's roast is Monday's sandwich.
t 160 168 Same content, new shapes

Press release ?
a 6 4 176 124
l 16 24 Brno Zoo, 4 May
l 16 46 A PANDA IS BORN
z 16 56 154 6
z 16 68 154 6
z 16 80 120 6
l 16 104 For journalists: call
l 16 119 Eva, 777 123 456
> 186 40 218 24
> 186 66 218 66
> 186 92 218 108
b 222 8 90 30 newspapers
b 222 51 90 30 radio
b 222 94 90 30 TV
t 160 152 The official news, written so that
t 160 170 journalists can use it

Microcopy ?
b 50 2 220 130
l 64 20 Your email
b 64 26 192 24
l 72 42 eva.mail.cz
a 64 54 192 22 Did you forget the @?
s 64 82 192 22 Start my free month
a 64 108 192 20 No card. Cancel any time.
t 160 152 Tiny words by the buttons and fields.
t 160 170 They help at the moment you hesitate

Ghostwriting ?
o 40 40 20 Jan
t 40 78 types all
t 40 94 300 pages
>a 66 40 110 40
a 114 6 92 104 MY LIFE^^by Petr,^footballer
> 210 40 246 40
o 280 40 20 fans
t 280 78 "Petr writes
t 280 94 so well!"
t 160 142 One person writes, another one signs.
t 160 160 Jan is paid, and is not on the cover

Readability score ?
b 6 8 92 40 The cat^sat down.
b 114 8 92 40 News^article
b 222 8 92 40 Tax law,^section 38
> 52 50 52 66
> 160 50 160 66
> 268 50 268 66
a 30 70 44 28 2
a 138 70 44 28 9
a 246 70 44 28 18
t 52 116 easy
t 268 116 hard
t 160 148 How many years of school do you need
t 160 166 to understand it? A number for the text

Lead ?
b 6 26 88 60 Walks past^your stand
> 96 56 110 56
a 114 10 100 92 Eva Nova^777 123 456^"What does^it cost?"
~ 216 56 230 56
g 234 26 80 60 Customer?
t 164 122 left her number
t 160 150 Has not bought anything yet,
t 160 168 but showed interest and can be called

Lead qualification ?
t 160 16 Solar panels: ask before you visit
T 10 26 140,80,80 question,Eva,Petr|Own the house?,yes,!rents|Sunny roof?,yes,!no|Has the money?,yes,yes
> 190 116 190 126
> 270 116 270 126
a 154 128 72 20 go on
r 234 128 72 20 stop
t 160 170 Three questions now save three weeks later

Sales pipeline ?
f 6 4 98 124 Talking: 3
a 14 28 82 26 Cafe, 20,000
a 14 58 82 26 Spa, 90,000
a 14 88 82 26 Gym, 30,000
f 111 4 98 124 Offer sent: 2
a 119 28 82 26 Pub, 50,000
a 119 58 82 26 Bar, 10,000
f 216 4 98 124 Signing: 1
a 224 28 82 26 Zoo, 70,000
>a 60 140 260 140
t 160 170 Every open deal, and how close it is to money

Cold email ?
a 6 6 200 120
l 16 26 To: Cafe Luna
- 16 34 196 34
l 16 54 Hello, we have not met.
l 16 74 Your menu is only in Czech.
l 16 94 I can translate it by Friday.
l 16 114 Shall I send a sample?
> 210 64 232 64
b 236 34 78 60 Cafe Luna:^"Who is^this?"
t 160 152 The first message to somebody
t 160 170 who has never heard of you

Elevator pitch ?
b 10 4 84 130
t 32 22 8
t 32 126 0
- 46 4 46 134
a 50 96 40 34
o 62 114 7
o 79 114 7
>a 70 92 70 14
b 112 10 200 78 "We make bread from beer^waste. 40 shops sell it.^We need an oven."
a 162 98 100 26 30 seconds
t 160 154 You are done before the doors open,
t 160 172 and the investor wants to know more

Discovery call ?
a 8 8 150 40 How do you do it^today?
b 118 54 196 44 On paper. And every month^we lose two orders...
t 34 124 you talk
a 66 112 48 18 20 %
b 114 112 192 18 the customer talks 80 %
t 160 152 The first talk. You ask, listen and take
t 160 170 notes. The offer comes another day

Follow-up ?
t 34 26 Mon
b 62 8 200 28 Here is our offer.
t 34 58 Tue
t 34 78 Wed
t 160 68 ... silence ...
t 34 110 Thu
a 62 92 200 28 Did you have time to look?
t 160 150 They did not say no, they only forgot.
t 160 168 So you write again, kindly

Upsell ?
b 30 44 80 54 Small^coffee^50
>a 114 70 176 70 + 10
a 180 10 100 88 Large^coffee^60
t 160 124 "For ten more you get the large one."
t 160 150 Not a second thing,
t 160 168 but a better version of the same thing

Cross-sell ?
b 20 20 110 70 Burger^120
t 160 60 +
a 190 20 110 70 Fries^45
t 160 118 "Would you like fries with that?"
t 160 150 Not a bigger burger,
t 160 168 but another thing that goes with it

Quote ?
f 50 2 220 134 For Eva Nova: new bathroom
l 64 44 Tiles
l 200 44 30,000
l 64 64 Pipes
l 200 64 10,000
l 64 84 Work
l 200 84 44,000
a 58 92 204 22 All together 84,000
t 160 130 valid until 31 May
t 160 156 The exact price on paper,
t 160 174 before anybody touches a tile

Request for proposal ?
a 6 6 142 118
l 16 26 Town of Lhota
l 16 48 Our pool leaks.
l 16 68 Send us by 30 June:
l 16 88 how, when, how much
l 16 112 We will choose one.
> 152 40 196 24
> 152 65 196 65
> 152 90 196 106
b 200 8 112 30 Company A
b 200 50 112 30 Company B
b 200 92 112 30 Company C
t 160 150 The buyer describes the problem,
t 160 168 and the sellers compete with solutions

Win rate ?
s 20 14 22 22
s 48 14 22 22
s 76 14 22 22
s 104 14 22 22
s 132 14 22 22
s 160 14 22 22
s 188 14 22 22
z 216 14 22 22
z 244 14 22 22
z 272 14 22 22
z 20 44 22 22
z 48 44 22 22
z 76 44 22 22
z 104 44 22 22
z 132 44 22 22
z 160 44 22 22
z 188 44 22 22
z 216 44 22 22
z 244 44 22 22
z 272 44 22 22
t 160 92 20 offers sent, 7 signed
a 100 102 120 28 7 / 20 = 35 %
t 160 154 How many of your offers
t 160 172 end with a signature?

Decision maker ?
o 32 50 20 you
> 56 50 84 50
b 88 22 96 56 Assistant:^"I love it!"^cannot sign
> 188 50 210 50
a 214 22 100 56 Director:^"Yes."^signs
t 136 98 nice talk
t 264 98 the deal
t 160 138 Everybody can say no or maybe.
t 160 156 Find the one who can say yes

Negotiation ?
t 44 16 seller
b 14 24 60 28 300
> 78 38 86 38
b 90 24 60 28 270
> 154 42 180 54
t 44 112 buyer
b 14 72 60 28 200
> 78 86 86 86
b 90 72 60 28 230
> 154 82 180 70
a 184 38 122 48 250,^and I take two
t 160 142 Each side gives a little,
t 160 160 until both can shake hands

BATNA ?
f 6 6 148 104 Talks about flat A
l 16 48 They want 20,000.
l 16 70 You offer 17,000.
tr 80 98 no agreement?
>a 158 58 182 58
a 186 6 128 104 Flat B,^promised to you^for 18,000
t 160 136 Your best plan if the talks fail.
t 160 154 With it in your pocket,
t 160 172 you can calmly walk away from flat A

Customer onboarding ?
b 6 30 66 50 Day 0:^buys
> 74 55 82 55
a 84 30 72 50 Day 1:^we set^it up
> 158 55 166 55
a 168 30 66 50 Day 3:^first^invoice
> 236 55 244 55
a 246 30 68 50 Day 7:^"All well?"
t 160 116 The money is paid, the work begins.
t 160 146 You hold the new client's hand
t 160 164 until they can walk alone

Support ticket ?
f 40 4 240 122 No. 48213
l 54 44 From: Eva Nova
l 54 64 The printer prints only pink.
l 54 84 Given to: Petr
a 54 94 80 24 In progress
l 146 110 since 9:12
t 160 150 A customer's problem gets a number and a
t 160 168 status, so it cannot get lost

First response time ?
- 20 60 300 60
O 40 60 6
O 120 60 6
o 270 60 6
t 40 40 9:00
t 120 40 9:12
t 270 40 11:30
t 44 84 "Help!"
t 130 84 "We look at it"
t 270 84 solved
a 40 96 80 24 12 min
t 160 146 How long until somebody answers at all?
t 160 164 The repair itself may take longer

Canned response ?
b 4 6 114 26 Breakfast when?
b 4 38 114 26 Breakfast at 7?
b 4 70 114 26 Breakfast time?
> 120 51 130 51
s 132 38 62 26 Insert
> 198 51 210 51
a 214 6 100 96 Dear Eva,^breakfast is^from 7 to 10.^The hotel
m 182 58
t 160 136 Asked ten times a day, written once.
t 160 154 One click puts the ready text in the mail,
t 160 172 you only change the name

De-escalation ?
r 6 6 100 40 THIS IS A^DISGRACE!!!
a 92 52 136 34 You are right. I will^look at it now.
b 214 92 100 34 OK. Thank you.
>a 56 48 86 66
>a 232 72 262 90
t 128 30 loud
t 160 106 calm voice
t 160 150 Do not shout back.
t 160 168 Agree, help, and the anger goes down

Service recovery ?
r 6 30 76 56 The soup^is cold
> 84 58 96 58
a 100 14 120 88 "We are sorry."^+ hot soup^+ free dessert
> 224 58 236 58
b 240 30 74 56 Guest is^back next^week
t 160 128 The mistake has already happened.
t 160 148 Repair it so well that the guest
t 160 166 tells friends about the dessert

Net promoter score ?
t 160 16 Would you tell a friend about us?
r 8 24 26 26 0
r 36 24 26 26 1
r 64 24 26 26 2
r 92 24 26 26 3
r 120 24 26 26 4
r 148 24 26 26 5
r 176 24 26 26 6
b 204 24 26 26 7
b 232 24 26 26 8
a 260 24 26 26 9
a 288 24 26 26 10
t 104 70 20 %
t 230 70 20 %
t 286 70 60 %
a 90 86 140 32 60 - 20 = 40
t 160 144 Fans minus unhappy people.
t 160 162 The ones in the middle do not count

Case study ?
f 20 2 280 128 How Bakery Novak wastes less
b 32 28 78 60 Before:^30 loaves^in the bin
> 112 58 119 58
b 121 28 78 60 We added:^an order^plan
> 201 58 208 58
a 210 28 78 60 After 2^months:^20 loaves
l 34 112 "It works." J. Novak, owner
t 160 152 One real customer in detail:
t 160 170 the problem, what you did, the result

MVP ?
a 4 16 96 84 Food stall:^1 dish,^open now
> 104 58 126 58
b 130 30 78 56 31 of 50^people^came back
~ 212 58 232 58
g 236 16 80 84 Later:^restaurant,^60 dishes
t 160 132 Sell the smallest real thing first.
t 160 150 If nobody comes back, you lost a stall,
t 160 168 not a restaurant

User story ?
a 64 14 246 104
l 78 42 As a parent,
l 78 70 I want to see the lunch menu,
l 78 98 so that I do not cook the same.
t 34 42 who
t 34 70 what
t 34 98 why
t 160 146 One small card in the team's plan:
t 160 164 a need, told by the person who has it

Specification ?
b 46 12 50 100
o 88 64 3
- 36 12 36 112
- 46 122 96 122
t 71 138 90 cm
t 17 60 200
t 17 75 cm
f 118 8 194 122 Garden door, page 1 of 3
l 130 48 Oak, 4 cm thick
l 130 70 Opens to the left
l 130 92 Closes by itself in 5 s
l 130 114 Not included: the lock
t 160 168 Agreed on paper before anybody cuts wood

Non-goal ?
f 10 8 300 116 Plan: a weekend in Rome
b 22 34 132 78 We will:^eat well^and walk a lot
a 166 34 132 78 We will not:^visit museums^or rent a car
t 160 148 The blue part was not forgotten.
t 160 166 It is left out on purpose, and we say so

Prioritization ?
T 10 8 24,106,50,46,74 #,idea,value,days,value/day|*1,Pay by card,60,3,*20|*2,Better search,40,4,*10|*3,Dark mode,10,5,*2|~4,~Chat,~15,~15,~1
t 160 142 Most value for the least work goes first.
t 160 160 There is no time for number 4

Freemium ?
b 14 8 138 112
t 83 32 Basic: 0 CZK
t 83 60 all songs
t 83 78 adverts between
t 83 106 95 of 100 people
a 168 8 138 112
l 184 32 Plus: 129 CZK
l 184 60 no adverts
l 184 78 works offline
l 184 106 5 of 100 people
t 160 146 The basic app costs nothing, for ever.
t 160 164 A few people pay for extras

Pre-mortem ?
b 8 12 100 46 Today: we have^not started yet
~a 112 35 194 35 imagine
r 198 12 114 46 In a year:^it failed. Why?
> 255 62 255 82
a 8 86 96 32 Nobody tested
a 112 86 96 32 The cook left
a 216 86 96 32 Too expensive
t 160 146 Ask why it died while it is still alive,
t 160 164 and you can still prevent it

Standard operating procedure ?
f 8 8 172 122 Burger, page 4 of 20
l 20 48 1. Grill 2 min a side
l 20 70 2. Toast the bun 30 s
l 20 92 3. Add 15 g of sauce
l 20 114 4. Cheese, then the lid
> 184 69 208 69
b 212 8 100 36 Cook in Brno
b 212 51 100 36 Cook in Oslo
b 212 94 100 36 New cook, day 1
t 160 154 The steps are written down,
t 160 172 so everybody makes the same burger

Stakeholder ?
b 112 50 96 44 New^playground
a 6 6 96 42 Parents:^will use it
a 218 6 96 42 Neighbours:^will hear it
a 6 96 96 42 Town hall:^pays for it
a 218 96 96 42 Builder:^builds it
- 102 44 114 54
- 218 44 206 54
- 102 100 114 90
- 218 100 206 90
t 160 164 They can stop it, or they will feel it. Ask all

Roadmap ?
T 8 8 76,76,76,76 Jan-Mar,Apr-Jun,Jul-Sep,later
- 84 34 84 130
- 160 34 160 130
- 236 34 236 130
a 8 36 110 26 Mobile app
a 84 68 122 26 Card payments
a 180 100 76 26 Gift cards
g 236 36 76 26 Germany
t 160 154 What comes when, in big steps.
t 160 172 The small tasks are not here

Backlog ?
f 14 6 174 132 Not started yet: 43
a 24 32 154 22 1. Fix the login
a 24 58 154 22 2. Pay by card
a 24 84 154 22 3. Dark mode
g 24 110 154 22 and 40 more
>a 182 43 216 43
b 220 22 90 44 Team takes^from the top
t 160 172 All the waiting work, the most important on top

Sprint ?
t 160 18 Goal: people can pay by card
T 10 28 60,60,60,60,60 Mon,Tue,Wed,Thu,Fri|*plan,*work,*work,*work,*work|*work,*work,*work,*show it,*look back
g 10 104 300 26 On Monday it starts again, with a new goal
t 160 154 A short block, always the same length.
t 160 172 When time is up, it ends

Milestone ?
- 14 66 306 66
o 34 66 4
o 54 66 4
O 84 66 11
o 114 66 4
o 134 66 4
o 154 66 4
O 184 66 11
o 214 66 4
o 234 66 4
o 254 66 4
O 284 66 11
t 84 30 Walls stand
t 84 46 3 April
t 184 30 Roof is on
t 184 46 20 June
t 274 30 We move in
t 274 46 1 September
t 160 104 small circles: daily work
t 160 144 Not a task, but a big point you reach.
t 160 162 A good day for a small party

Dependency ?
t 60 20 Mon to Wed
b 10 28 136 36 Team A: windows
-a 146 46 166 46
>a 166 46 166 86
b 160 90 136 36 Team B: curtains
t 236 142 Thu to Fri
t 236 50 must be finished first
t 160 170 Windows are late? Then curtains are late too

Product-market fit ?
f 8 6 304 104 What if you could not use it any more?
t 50 48 very sad
a 98 34 156 20 52 %
t 50 72 a bit sad
b 98 58 99 20 33 %
t 50 96 no problem
b 98 82 45 20 15 %
t 160 134 No adverts, and still they queue outside.
t 160 154 You no longer push it.
t 160 172 People pull it from your hands

Hypothesis ?
a 10 10 176 96
l 22 36 If we open at 7, not 8,
l 22 60 we sell 30 more
l 22 84 breakfasts a day.
> 190 58 212 58
b 216 38 96 40 Try it for^two weeks
> 264 82 264 102
b 216 106 96 30 yes or no?
t 110 128 We believe it.
t 160 172 A guess, written so that a test can prove it wrong

Customer interview ?
o 24 34 14 You
b 48 14 200 40 When did you last look^for a babysitter?
O 296 86 14 Eva
a 72 66 200 40 On Friday. I called five^people, and nobody could.
o 24 134 14 You
b 48 120 120 28 And what then?
t 160 172 Ask about their life before you build anything

Jobs to be done ?
b 8 30 76 50 Drill
> 88 55 106 55
b 110 12 88 86
O 154 55 4
> 202 55 220 55
a 224 12 88 86
b 242 28 52 40 Photo
t 46 118 they buy
t 154 118 to get a hole
t 262 118 to hang a photo
t 160 146 Nobody dreams of a drill.
t 160 164 What did they hire it for?

Pain point ?
b 8 40 76 44 Fill in^the form
> 88 62 102 62
r 106 30 114 64 Print it, sign it,^scan it again
> 224 62 238 62
b 242 40 70 44 Send it
tr 163 118 Eva: This again? Every month!
t 160 150 The exact place where people suffer.
t 160 168 Fix this one first

Customer journey ?
T 10 6 60,60,60,60,60 1,2,3,4,5|sees ad,asks Jan,visits,buys,help line
-a 40 88 100 70
-a 100 70 160 82
-a 160 82 220 66
-r 220 66 280 116
O 40 88 5
O 100 70 5
O 160 82 5
O 220 66 5
r 274 110 12 12
t 34 64 happy
t 34 126 angry
t 224 136 waited 40 min
t 160 158 Every contact Eva has with the shop,
t 160 174 and how she feels at each step

Wireframe ?
b 60 4 200 142
b 72 14 40 16 logo
z 184 20 18 4
z 208 20 18 4
z 232 20 18 4
b 72 38 80 62
- 72 38 152 100
- 152 38 72 100
z 164 42 84 5
z 164 54 84 5
z 164 66 84 5
z 164 78 50 5
b 164 88 60 18 button
z 72 112 176 5
z 72 124 176 5
t 160 170 Only boxes and lines: what goes where, no colours

Prototype ?
b 10 6 82 116
z 22 18 58 38
s 20 84 62 24 Pay
m 62 98
>a 98 64 124 64
b 130 6 82 116
O 171 46 14 OK
t 171 86 Paid!
g 232 24 80 80 Behind it:^no bank,^no data
t 160 148 You can click through it and try the idea,
t 160 166 but it is only pretending

Usability test ?
b 8 8 142 34 Buy a ticket to Brno
b 8 52 142 74
z 18 62 50 8
z 18 78 80 8
z 18 94 60 8
s 100 106 42 16 Buy
~r 34 114 62 76
~r 62 76 118 66
m 118 64
a 170 8 142 118
l 180 34 You say nothing,
l 180 50 you only write:
l 180 82 reads all the text
l 180 104 finds Buy after 40 s
t 80 142 Eva tries, Eva gets lost
t 160 168 Do not help. Her mistakes show you what to fix

Business model ?
f 8 6 304 124 Printer company
b 18 30 138 42 For whom:^small offices
b 164 30 138 42 What they get:^cheap printing
b 18 80 138 42 How it reaches them:^online shop
a 164 80 138 42 Money: printer -300,^each ink +400
t 160 152 The whole idea of how a company lives.
t 160 170 This one earns on ink, not on printers

Unit economics ?
t 160 20 One pizza, sold for 200
b 20 32 84 46 food^60
b 104 32 112 46 box, delivery^80
a 216 32 84 46 stays^60
t 160 102 200 - 60 - 80 = 60
t 160 134 Count just one. If one pizza loses money,
t 160 152 a thousand pizzas lose a thousand times more

Customer acquisition cost ?
b 8 30 88 56 Leaflets:^10,000 CZK
> 100 58 118 58
b 122 30 82 56 20 new^people buy
> 208 58 222 58
a 226 30 86 56 500 CZK^per person
t 160 114 10,000 : 20 = 500
t 160 146 What you pay to win one new buyer,
t 160 164 before they bring you anything

Lifetime value ?
t 34 32 Eva comes
> 34 40 34 82
a 20 86 70 36 year 1^+3,600
a 94 86 70 36 year 2^+3,600
a 168 86 70 36 year 3^+3,600
t 280 74 Eva leaves
> 280 82 246 104
t 164 48 profit in CZK:
t 164 66 3 x 3,600 = 10,800
t 160 150 All the profit one person brings you
t 160 168 from the first day to the last

Retention ?
b 30 22 48 100 100
b 102 74 48 48 48
b 174 92 48 30 30
a 246 100 48 22 22
t 54 138 installed
t 126 138 day 1
t 198 138 day 7
t 270 138 day 30
t 200 44 people who opened the app
t 160 168 How many still come back a month later?

Activation ?
b 8 34 82 60 100 people^signed up
>a 94 52 136 36
> 94 76 136 98
a 140 10 172 50 38 added 3 friends^on the first day
g 140 78 172 40 62 looked around and left
t 160 146 The first moment the app is really useful.
t 160 164 Signing up alone does not count

Go-to-market plan ?
b 8 34 66 60 Coffee^machine^is ready
>a 78 64 92 64
a 96 44 62 40 May: 10^cafes
>a 162 64 172 64
a 176 34 62 60 Sept.: 80^cafes in^town
>a 242 64 250 64
a 254 24 60 80 Next^year:^a chain
t 160 124 Price: 900 a month. We visit them in person.
t 160 150 The product is finished.
t 160 168 Who gets it first, where and how?

Competitive analysis ?
T 10 8 90,60,70,80 ,*we,bakery,supermarket|bread CZK,*45,52,29|baked today,*yes,yes,no|open Sunday,*yes,no,yes|walk,*2 min,6 min,15 min
t 160 144 We and the others, side by side.
t 160 162 Not the cheapest, but fresh every day

SWOT analysis ?
t 119 14 helps
t 246 14 hurts
t 28 48 inside
t 28 106 outside
a 58 22 122 50 Good coffee
r 186 22 122 50 Small room
a 58 78 122 50 New offices^next door
r 186 78 122 50 Rent is going up
t 160 152 Four fields about one cafe:
t 160 170 what is ours, and what comes from outside

Decision log ?
T 8 8 58,110,136 date,we chose,because|12 Mar,blue label,*20 % cheaper|2 Apr,closed Sunday,*only 4 guests|9 May,supplier B,*A was late twice
t 160 126 May next year: "Why B, and not A?"
t 160 144 Look at line three.
t 160 168 Write down what you chose, and above all why

RACI matrix ?
T 10 6 80,50,50,60,60 party,Eva,Petr,Jana,Jan|food,*R,*A,*C,*I|music,*C,*A,*I,*R|money,*I,*R,*A,*C
t 84 116 R does the work
t 236 116 C gives advice
t 84 136 A has the last word
t 236 136 I is only told
t 160 166 One A in each row, so nobody asks who decides

Retrospective ?
t 160 16 The summer camp is over. The team sits down:
f 8 26 98 98 Went well
b 16 52 82 28 the food
b 16 88 82 28 night game
f 111 26 98 98 Went badly
r 119 52 82 28 wet tents
r 119 88 82 28 late bus
f 214 26 98 98 Next time
a 222 52 82 28 new tents
a 222 88 82 28 book in May
t 160 150 Look at how we worked, not who is guilty,
t 160 168 and change something

OKR ?
a 40 8 240 30 Be the friendliest cafe in town
- 160 38 160 48
- 58 48 262 48
> 58 48 58 60
> 160 48 160 60
> 262 48 262 60
b 10 64 96 50 stars:^4.2 to 4.8
b 112 64 96 50 regulars:^40 % to 60 %
b 214 64 96 50 waiting:^9 to 5 min
t 160 142 One big goal for three months,
t 160 160 and three numbers that prove you got there

Cell reference ?
T 14 8 26,80,60 ,A,B|1,item,price|2,boots,*350|3,two pairs,700
a 200 74 104 28 = B2 * 2
>a 196 86 184 86
-a 252 74 252 63
>a 252 63 184 63
t 160 126 Not the number 350, but its address:
t 160 144 column B, row 2.
t 160 168 Change the price and the result follows

Lookup formula ?
t 60 16 Orders
t 246 16 Price list
T 10 24 50,56 code,price|K7,*85
T 192 24 50,60 code,price|A3,120|*K7,*85|M2,40
>a 38 74 188 84
t 84 104 1. find K7
>a 188 72 120 58
t 154 48 2. bring 85
t 160 142 The sheet reads the other table for you,
t 160 160 as you read a phone book

Data validation ?
T 14 8 60,60 name,age|Eva,31|Petr,45|Jana,!maybe
>r 140 85 160 85
f 164 22 148 92 Not possible
l 176 60 Age must be a whole
l 176 76 number, 0 to 120
s 212 86 52 20 OK
t 160 140 A rule sits on the column.
t 160 158 Nonsense does not get in

Named range ?
T 14 8 26,70 ,D|1,CZK|2,*120|3,*80|4,*50
a 134 52 66 66 Prices
-a 112 85 134 85
g 212 14 100 28 =SUM(D2:D4)
> 262 46 262 70
b 208 74 106 28 =SUM(Prices)
t 262 118 250
t 160 146 The blue cells got a name of their own.
t 160 164 Now a person can read the formula

Conditional sum ?
T 14 8 80,60 city,CZK|*Brno,*100|Prague,250|*Brno,*300|Oslo,90
>a 158 63 190 63
a 194 30 116 66 only Brno:^100 + 300^= 400
t 252 114 all of them: 740
t 160 144 Adds up only the rows
t 160 162 that pass your test

Macro ?
f 8 8 164 118 Recorded once
r 20 14 8 8
l 20 48 1. delete column C
l 20 68 2. first row bold
l 20 88 3. sort by date
l 20 108 4. print
> 176 67 200 67
s 204 48 106 38 Do it all
m 288 74
t 256 112 4 steps, 1 click
t 160 150 The sheet repeats your own clicks,
t 160 168 every morning, without a mistake

Data import ?
f 6 14 100 84 bank-may.txt
l 14 52 3 May;-420
l 14 70 5 May;-90
l 14 88 9 May;30000
>a 110 60 184 60 load file
T 188 14 58,64 date,CZK|*3 May,*-420|*5 May,*-90|*9 May,*30000
t 146 92 no typing
t 160 134 The bank's file goes in,
t 160 152 and becomes rows in your own sheet

Mail merge ?
b 8 10 126 58 Dear <parent>,^<child> won!
T 8 78 66,60 parent,child|Eva,Adam|Jan,Ema
> 138 40 154 56
> 138 108 154 80
>a 160 60 176 40
>a 160 76 176 94
a 180 8 130 54 Dear Eva,^Adam won!
a 180 70 130 54 Dear Jan,^Ema won!
t 160 172 1 letter + 200 names = 200 personal letters

CSV file ?
f 8 14 134 96 Notepad
l 22 52 name,city,age
l 22 74 Eva,Brno,31
l 22 96 Petr,Oslo,45
> 146 62 168 62
T 172 28 46,50,40 name,city,age|Eva,Brno,31|Petr,Oslo,45
t 240 110 the same in a sheet
t 160 140 Nothing but text.
t 160 158 Each comma starts a new column

Workflow automation ?
b 8 44 84 46 A customer^pays
>a 96 58 138 26
>a 96 67 138 67
>a 96 76 138 108
a 142 10 168 32 Invoice is made
a 142 51 168 32 Thank-you email is sent
a 142 92 168 32 Stock: 12 becomes 11
t 160 148 Eva is asleep. Nobody clicks anything,
t 160 166 and all the steps are done

Trigger ?
a 8 30 110 60 Somebody walks^past the garage
>a 122 60 170 60 now!
g 174 14 136 40 Lamp turns on
g 174 66 136 40 Camera records
t 160 134 The event that sets everything off.
t 160 152 Until it happens, the rest sleeps

Approval workflow ?
b 6 44 78 44 Eva: pay^1,400?
> 88 66 104 66
a 108 36 92 60 Boss looks:^over 1,000
>a 204 54 232 32
>r 204 78 232 104
b 236 12 76 40 Yes:^it is paid
r 236 84 76 40 No:^back to Eva
t 160 148 Nothing moves on
t 160 166 until the right person says yes

Meeting agenda ?
f 8 6 304 122 Monday, 10:00 to 10:30. Sent on Friday
a 20 32 90 24 1. Budget
l 122 48 10:00, 10 min
a 20 62 90 24 2. Trip
l 122 78 10:10, 5 min
a 20 92 90 24 3. New van
l 122 108 10:15, 15 min
t 262 78 30 min,^then we go
t 160 152 Everybody knows before they come
t 160 170 what we will talk about, and how long

Meeting minutes ?
f 30 6 260 126 5 April, 10:00 to 10:30
l 44 44 Present: Petr, Eva, Jana
a 40 54 240 48
l 50 74 Budget: agreed, 80,000 CZK
l 50 92 New van: no, ask again in May
l 44 122 Next time: 5 May
t 160 154 Written down after we met:
t 160 172 what was agreed, not every word

Action item ?
r 40 8 240 28 "Somebody should call a plumber."
> 160 40 160 56
a 10 60 80 44 Eva
a 96 60 128 44 calls the plumber
a 230 60 80 44 by Wed^6 May
t 50 122 who
t 160 122 what
t 270 122 by when
t 160 152 No name and no date?
t 160 170 Then nobody will do it

Checklist ?
f 70 6 180 128 Before the airport
k 90 36 on
l 114 48 passport
k 90 60 on
l 114 72 tickets
k 90 84 on
l 114 96 charger
k 90 108 off
l 114 120 keys
r 180 105 58 20 missing!
t 160 158 Tick them one by one.
t 160 174 Your memory can have a day off

Knowledge base ?
f 30 6 260 130 Company help
b 44 30 176 24 book a car
s 226 30 50 24 Find
a 44 62 232 22 How to book a company car
b 44 88 232 18 How to claim travel costs
b 44 110 232 18 What to do when you are ill
t 160 156 All the answers in one place.
t 160 174 Ask it first, then your colleague

Slide deck ?
b 20 6 280 126
a 30 14 50 24 1
b 30 42 50 24 2
b 30 70 50 24 3
b 30 98 50 24 4
b 92 14 198 108
t 191 36 Sales grew by half
b 128 88 26 24
b 176 80 26 32
b 224 76 26 36
t 141 82 24
t 189 74 32
t 237 70 36
t 160 156 Pages to show on the wall while you talk.
t 160 174 One page, one thought

Speaker notes ?
b 8 8 138 96
t 77 34 Sales
b 40 72 24 20
b 90 52 24 40
t 77 122 the audience sees
b 168 8 144 96
b 176 16 50 34 Sales
a 176 56 128 42 Smile. Say: twice^as much as in 2025
t 240 122 only you see this
t 160 150 The blue text is only for you.
t 160 168 The room sees just the picture

Time blocking ?
f 76 4 168 134 Tuesday
t 50 32 9:00
t 50 84 11:00
t 50 110 12:00
t 50 132 13:00
a 86 28 148 48 Write the report,^phone off
a 86 80 148 22 Calls
b 86 106 148 22 Lunch
t 160 158 The task has its own place in the calendar,
t 160 174 as if it were a meeting

Version control ?
r 8 10 104 24 contract_final
r 8 40 104 24 final_v3
r 8 70 104 24 final_v3_really
> 118 52 136 52
f 140 6 172 116 contract: 1 file
b 150 32 152 22 Thu, Petr: new price
b 150 60 152 22 Wed, Jana: 2 typos
a 150 88 152 22 Tue, Eva: page 4
t 160 146 Every change is kept, with a name and a day.
t 160 164 You can go back to Tuesday

Naming convention ?
r 8 8 90 24 scan(3).pdf
r 8 38 90 24 inv NEW.pdf
r 8 68 90 24 novak!!.pdf
> 102 50 118 50
a 122 38 190 24 2026-05-14_invoice_novak
- 156 66 156 78
- 214 66 214 78
- 276 66 276 78
t 156 92 date
t 214 92 what
t 276 92 who
t 160 124 Everybody follows the same pattern,
t 160 142 so the files sort themselves
t 160 160 and anybody can find them

Text recognition ?
b 14 8 90 112
z 26 18 66 8
z 26 34 40 5
z 26 46 52 5
b 24 60 70 26 Total 245
z 26 96 66 5
t 59 136 photo of a receipt
>a 110 62 190 62 reads letters
f 194 8 118 112 You can copy it
l 206 50 Bread 45
l 206 72 Cheese 200
a 202 82 102 24 Total 245
t 160 158 The photo is only coloured dots.
t 160 174 Now the computer knows the words

Premise ?
a 50 8 220 40 "What if dinosaurs came back^to life, for a park?"
>a 90 50 60 74
>a 160 50 160 74
>a 230 50 260 74
b 12 78 92 44 who: a rich^old man
b 114 78 92 44 trouble: the^fence breaks
b 216 78 92 44 end: run^to the boat
t 160 150 A "what if" idea, before any plot.
t 160 168 The whole story grows from it

Inciting incident ?
- 10 94 120 94
t 62 84 school, dinner, sleep
a 100 14 90 40 A letter: "You^are a wizard"
>a 145 56 145 90
- 145 94 170 60
- 170 60 196 104
- 196 104 226 50
- 226 50 256 100
- 256 100 300 34
t 62 114 normal life
t 236 124 adventure
t 160 150 The day that breaks normal life.
t 160 168 Without the letter there is no story

Stakes ?
b 8 46 92 44 Jan must win^the race
> 102 58 140 32
>r 102 78 140 104
b 144 12 166 36 Wins: the farm is safe
a 144 74 166 56 Fails: the farm is sold^and his children^have no home
t 160 154 What can he lose? If the answer
t 160 172 is "nothing", the reader does not care

Character arc ?
b 8 78 92 44 "Not one coin^for the poor!"
o 54 60 10
- 84 32 140 20
- 140 20 180 42
>a 180 42 256 22
b 114 78 92 44 One night^with 3 ghosts
a 220 78 92 44 "Presents^for everyone!"
O 266 60 10
t 54 28 page 1
t 266 14 last page
t 160 150 The same old man, but a different person.
t 160 168 The story changed him inside

Foreshadowing ?
f 8 8 140 110 Minute 5
- 24 104 60 104
- 60 104 60 84
-a 60 84 96 84
- 96 84 96 64
- 96 64 132 64
a 18 34 78 26 step creaks
>a 78 62 78 80
> 152 64 168 64
f 172 8 140 110 Minute 65
- 188 104 224 104
- 224 104 224 84
-r 228 92 256 80
- 260 84 260 64
- 260 64 296 64
o 206 92 8
r 182 34 100 26 somebody falls
t 160 146 A small early sign of what comes later.
t 160 164 You notice it only when you look back

Red herring ?
t 74 14 Who killed the count?
a 8 24 124 56 The butler: nervous,^a knife in hand,^hiding something
>r 134 52 172 52
b 176 24 136 56 It was only for^cutting cheese
b 8 92 124 30 The quiet aunt
> 134 107 172 107
r 176 92 136 30 She did it
t 160 148 The writer makes you look
t 160 166 at the wrong person on purpose

Show, don't tell ?
r 10 30 110 50 She was poor.
> 124 55 146 55
a 150 14 160 84 She cut the green^mould off the bread,^ate one half and hid^the rest for Sunday.
t 65 98 a statement
t 230 116 an action
t 160 146 Nobody says "poor" on the right.
t 160 164 You see it and understand it yourself

Subtext ?
b 90 10 140 36 "Fine. Go."
t 40 32 she says
- 10 60 310 60
g 60 74 200 48
a 70 80 180 36 "Please stay. I am hurt."
t 30 102 she
t 30 117 means
t 160 150 The words are above the water.
t 160 168 The real message is under it

Exposition ?
f 8 8 200 116 Page 1
a 18 32 180 84 The old king is dead.^His two sons both want^the crown. The war is^in its tenth year.
> 210 66 220 66
b 222 40 92 52 Now the hero^can enter
t 160 150 The writer gives us the facts we need
t 160 168 to follow the plot

Point of view ?
f 100 8 120 62 One dinner
b 124 46 72 12
z 140 34 16 8
z 164 34 16 8
O 40 30 10
O 280 30 10
>a 54 34 96 40
>a 266 34 224 40
t 40 56 the wife
t 280 56 the dog
a 8 78 146 44 "He forgot our^anniversary again."
a 166 78 146 44 "Meat fell on the^floor! A great day!"
t 160 150 Whose eyes do we look through?
t 160 168 Same evening, two different stories

Unreliable narrator ?
O 40 30 10
a 60 10 206 40 "I tell you this whole story,^and I never touched the cake."
f 60 60 200 60 What the reader notices
r 72 84 84 28 empty plate
r 164 84 84 28 cream on lips
t 160 148 The one who tells the story
t 160 166 lies, or is wrong. Do not believe it all

World-building ?
f 8 8 156 118 A land that never was
a 22 36 60 34 Ice^Coast
a 92 44 60 28 Red City
a 40 86 92 28 Whale Desert
- 82 58 92 58
- 116 72 100 86
f 172 8 140 118 How life works there
l 184 48 Two moons
l 184 66 Salt is money
l 184 84 Nobody may whistle
l 184 102 A year has 500 days
t 160 152 Maps, rules and customs of a place
t 160 170 that exists only in the author's head

Branching dialogue ?
b 8 48 84 40 Guard: "Who^are you?"
>a 94 60 114 34
>a 94 76 114 102
a 118 14 84 40 "A friend of^the king."
a 118 82 84 40 "Go away,^old man."
> 204 34 222 34
> 204 102 222 102
b 226 14 86 40 "Welcome!"^Gate opens
r 226 82 86 40 "Get him!"^Fight starts
t 160 148 You choose what to say,
t 160 166 and the talk goes a different way

Bark ?
o 40 30 12
- 40 42 40 78
- 24 56 56 56
- 40 78 28 100
- 40 78 52 100
- 62 24 62 100
t 40 118 a game guard
t 136 14 what happens
t 260 14 guard shouts
b 84 22 104 28 you come close
b 84 56 104 28 you attack
b 84 90 104 28 it starts to rain
> 190 36 204 36
> 190 70 204 70
> 190 104 204 104
a 208 22 104 28 "Who is there?"
a 208 56 104 28 "Ouch! Guards!"
a 208 90 104 28 "Not again..."
t 160 148 One short line, started by a situation.
t 160 166 Not a talk: you cannot answer

Plot hole ?
f 8 8 146 104 Chapter 2
b 20 34 122 30 Jan has a phone
b 20 72 122 30 It works well
f 166 8 146 104 Chapter 7
b 178 34 122 30 Jan is in a well
r 178 72 122 30 "Nobody can help!"
tr 160 132 So why does he not just call?
t 160 154 The story does not explain it.
t 160 172 The reader stops believing

Cliffhanger ?
z 8 78 140 50
b 88 42 116 28 a bus, 30 people
o 108 72 7
o 184 72 7
>r 200 84 200 122
tr 256 104 200 m down
a 214 14 98 40 To be^continued...
t 160 152 The part ends at the worst moment,
t 160 170 so you must open the next one

Pacing (story) ?
f 8 8 146 106 The chase
b 18 32 36 20 Run!
b 58 32 36 20 Left.
b 98 32 44 20 A wall.
b 18 56 44 20 Jump.
b 66 56 44 20 A shot.
>a 18 96 142 96
t 80 90 fast
f 166 8 146 106 The funeral
b 176 32 126 44 Rain fell all day on^the long grey road...
>a 176 96 206 96
t 191 90 slow
t 160 140 How quickly the story moves.
t 160 158 Short sentences run, long ones walk

Conflict ?
o 40 30 10
o 280 30 10
b 8 48 84 44 Eva wants to^sell the house
b 228 48 84 44 Petr wants to^die in it
>r 94 70 124 70
>r 226 70 196 70
a 128 52 64 40 one^house
- 124 52 160 26
- 160 26 196 52
t 160 122 Both cannot win.
t 160 146 Two wishes push against each other.
t 160 164 If everybody agrees, the scene is dull

Three-act structure ?
a 8 88 74 38 1. They^meet
a 86 88 148 38 2. He loses her,^all goes wrong
a 238 88 74 38 3. He wins^her back
- 8 76 74 66
- 74 66 90 50
- 90 50 140 58
- 140 58 236 14
- 236 14 266 10
- 266 10 312 60
t 44 48 a quarter
t 128 32 half
t 278 78 a quarter
t 160 150 Beginning, middle, end:
t 160 168 the skeleton of most films

Chekhov's gun ?
f 8 8 140 104 Beginning
a 24 52 34 14
-a 58 56 128 56
-a 58 60 128 60
- 76 38 76 54
t 78 92 a rifle on the wall
> 152 60 168 60
f 172 8 140 104 End
a 188 52 34 14
-a 222 56 262 56
-a 222 60 262 60
r 266 46 36 24 bang
t 242 92 somebody fires it
t 160 140 If you show it, you must use it.
t 160 158 If it never fires, take it off the wall

Quest hook ?
o 28 34 12
a 50 10 226 52 "The wolf took my little son.^You have a sword. I have nobody^else. Will you help me?"
s 60 72 90 26 I will go
b 164 72 90 26 Not now
r 60 108 194 24 "Bring me 10 wolf tails."
tr 290 118 no^reason
t 160 156 The reason that makes the player
t 160 174 want to say yes to a task

Voice (character) ?
t 160 14 Three people ask for water:
o 24 38 9
a 44 24 266 28 "Water, ye lazy dogs, or ye swim home!"
o 24 74 9
a 44 60 266 28 "Might I trouble you for a glass of water?"
o 24 110 9
a 44 96 266 28 "Mum! Mum! Thirsty! Muuum!"
t 160 150 No names, but you know who is
t 160 168 a pirate, a professor and a child

Cash flow ?
T 20 8 64,64,64,88 week,*in,*out,in the bank|start,-,-,10 000|1,0,15 000,!-5 000|2,30 000,5 000,20 000|3,0,8 000,12 000
t 160 142 Enough money for the month, but in week 1
t 160 160 the rent leaves before the salary comes

Markup ?
b 20 54 100 60 You paid^100
a 124 54 50 60 +50
- 20 124 174 124
t 97 140 price tag: 150
t 72 44 cost
a 194 20 116 40 50 of 100 (cost)^= 50 %
g 194 72 116 40 50 of 150 (price)^= 33 %: margin
t 160 170 What you add on top, counted from the cost

Variable costs ?
T 20 10 100,60,60,60 pizzas made,1,10,100|flour and cheese,*40,*400,*4 000|boxes,*10,*100,*1 000|rent of the shop,9 000,9 000,9 000
t 160 126 The blue rows grow with every pizza.
t 160 144 The rent does not care how many you make.
t 160 166 No pizza, no flour to pay for

Budget ?
f 40 6 240 126 Next month, decided today
l 60 44 Salary
l 200 44 30 000
- 56 52 264 52
a 56 58 98 68 rent^15 000
a 158 58 50 32 food^8 000
a 212 58 52 32 fun^2 000
a 158 94 106 32 savings^5 000
t 160 152 Every crown gets a job
t 160 170 before you spend it

Variance analysis ?
- 14 112 306 112
b 24 52 50 60 10 000
a 100 40 50 12
a 176 28 50 12
b 252 28 50 84 14 000
t 125 32 +2 000
t 201 20 +2 000
t 49 128 plan
t 125 128 higher price
t 201 128 extra trips
t 277 128 reality
t 160 154 Petrol cost 4 000 more than planned.
t 160 172 Plan against reality: the blue steps say why

Balance sheet ?
t 160 14 A bakery on 31 December
T 8 22 88,62 it has,|oven,500 000|flour,40 000|cash,60 000|total,*600 000
T 162 22 88,62 paid with,|bank loan,350 000|unpaid bills,50 000|owners,200 000|total,*600 000
t 160 152 A photo of one day: what it has, and whose
t 160 170 money paid for it. Both sides are equal

Income statement ?
t 160 14 A bakery, January to December
T 60 22 120,80 sold bread,900 000|flour,-300 000|wages,-400 000|rent,-80 000|left for the owner,*120 000
t 160 152 A film of the whole year:
t 160 170 what came in, what it cost, what is left

Accounts receivable ?
a 8 34 84 50 You,^the bakery
b 214 34 98 50 Cafe,^your customer
> 96 46 210 46 May: 200 cakes
~a 210 74 96 74
t 153 92 June: 5 000
a 60 104 200 26 They owe you 5 000
t 160 152 The cakes are gone, the money is not here.
t 160 170 It is yours, but still in their pocket

Accounts payable ?
b 8 34 96 50 Mill,^your supplier
a 228 34 84 50 You,^the bakery
> 108 46 224 46 May: flour
~r 224 74 108 74
t 166 92 June: 3 000
r 60 104 200 26 You owe them 3 000
t 160 152 The flour is already eaten,
t 160 170 but the mill still waits for your money

VAT ?
f 8 6 134 112 Receipt
l 20 44 boots
l 98 44 1 000
a 14 54 122 26 21 % tax: 210
- 20 88 130 88
l 20 106 you pay
l 98 106 1 210
>a 144 66 156 66
b 158 36 82 60 Shop keeps^1 000
>a 242 66 256 66
a 258 36 56 60 State^gets^the tax
t 160 142 The shop bought the boots for 600 + 126 tax.
t 160 160 So it sends only 210 - 126 = 84

Invoice ?
f 60 4 200 142 No. 2026-014
l 74 40 From: Petr, plumber
l 74 56 To: Eva
- 72 64 248 64
l 74 82 Repair of a tap
l 206 82 1 200
a 70 92 180 44 Please pay 1 200 Kč^by 14 May, account 123
t 160 168 The work is done, now please pay

Payment terms ?
- 20 60 300 60
O 40 60 7
O 140 60 7
O 240 60 7
t 40 44 order
t 140 44 delivery
t 240 44 day 14
a 8 76 84 40 Pay half^now
a 100 76 84 40 Clock starts:^14 days
a 192 76 120 40 Pay the other half.^Late: +0.05 % a day
t 160 14 Agreed before the work starts
t 160 146 How much, by when,
t 160 164 and what happens if you are late

Reconciliation ?
T 14 8 84,50 bank says,|Eva paid,500|Jan paid,1 200|bank fee,!-80|total,1 620
T 186 8 80,48 your books,|Eva paid,500|Jan paid,1 200|,!?|total,1 700
>a 150 41 184 41
>a 150 63 184 63
-r 150 85 184 85
t 160 142 Compare two lists line by line.
t 160 160 The difference of 80 is the forgotten fee

Accrual ?
f 8 8 146 112 December
b 20 34 122 30 You heat the shop
a 20 78 122 34 In the books:^heating 3 000
f 166 8 146 112 January
b 178 34 122 30 The bill comes
b 178 78 122 34 You pay 3 000
>a 176 56 146 80
t 160 146 The cost goes to the month you used it,
t 160 164 not to the month of the bill

Return on investment ?
b 20 72 60 30 1 000
b 120 12 60 90
a 120 12 60 60 +2 000
l 130 91 1 000
t 50 118 ad cost
t 150 118 it brought 3 000
> 84 87 116 87
a 200 34 112 50 2 000 : 1 000^= 200 %
t 160 146 What you gained, compared
t 160 164 with what you put in

Net present value ?
T 14 8 84,84,84 when,you get,worth today|today,-1 000,-1 000|in 1 year,660,*600|in 2 years,605,*500
t 290 48 at 10 %
t 290 63 a year
a 98 104 168 28 600 + 500 - 1 000 = +100
t 160 152 Later money is worth less today.
t 160 170 Something is left, so the project is good

Liquidity ?
>a 296 20 24 20
t 160 14 faster
C 10 34 66 60 money in^the bank
b 86 44 66 44 shares
b 162 44 66 44 car
r 238 44 74 44 castle
t 43 106 now
t 119 106 2 days
t 195 106 2 weeks
t 275 106 2 years
t 160 138 How fast can you turn it into cash?
t 160 156 You own a castle and cannot buy lunch

Scenario planning ?
b 6 54 66 40 Garden^party
>a 74 64 98 28
>a 74 74 98 74
>a 74 84 98 120
a 102 10 86 32 It rains
a 102 58 86 32 200 come
a 102 106 86 32 None come
> 190 26 206 26
> 190 74 206 74
> 190 122 206 122
b 210 10 102 32 Tent is ready
b 210 58 102 32 Call 2nd cook
b 210 106 102 32 Freeze the food
t 160 156 Imagine several futures first.
t 160 173 Then plan an answer for each

Learning objective ?
g 8 26 116 70 Topic: clocks
> 128 60 146 60
a 150 10 162 48 At 8:45 each pupil can^tell the time on a clock
o 230 90 26
-a 230 90 230 70
-a 230 90 244 98
t 284 94 4 o'clock
t 66 114 what we talk about
t 160 146 Not what the teacher does, but what
t 160 164 the pupil will be able to do at the end

Lesson plan ?
t 160 14 Monday, 8:00 to 8:45, class 4B
a 10 24 34 50 5
a 46 24 90 50 15
a 138 24 120 50 20
a 260 24 34 50 5
t 27 92 riddle
t 91 92 reading
t 198 92 work in groups
t 277 92 summary
b 46 102 90 24 24 books
b 138 102 120 24 paper and glue
t 160 150 What happens in each of the 45 minutes,
t 160 168 written before the bell rings

Prior knowledge ?
t 160 14 First day with a ukulele
O 40 42 10
a 62 26 126 34 plays the guitar:^knows chords
> 190 43 208 43
b 212 26 100 34 a song today
o 40 92 10
g 62 76 126 34 never touched^a string
> 190 93 208 93
b 212 76 100 34 a song in June
t 160 140 What is already in the head
t 160 158 decides how fast the new thing goes in

Scaffolding (learning) ?
o 34 74 13
o 74 74 13
- 34 74 74 74
O 34 92 5
O 74 92 5
o 140 74 13
o 180 74 13
- 140 74 180 74
-a 180 74 200 46
o 246 74 13
o 286 74 13
- 246 74 286 74
t 54 116 side wheels
t 160 116 a hand holds
t 266 116 alone
a 20 14 68 26 much help
a 132 14 56 26 less
g 238 14 56 26 none
> 92 27 126 27
> 192 27 232 27
t 160 148 Support is there only for a time.
t 160 166 You take it away piece by piece

Worked example ?
f 30 6 260 124 Page 12, already solved for you
l 50 46 3x + 4 = 19
a 150 54 130 22 take away 4
l 50 70 3x = 15
a 150 80 130 22 divide by 3
l 50 96 x = 5
l 50 120 check: 3 * 5 + 4 = 19
t 160 152 You see every step and the reason for it.
t 160 170 Only then you try one yourself

Retrieval practice ?
g 8 14 116 96
t 66 34 reading it again
z 22 46 40 50
z 68 46 40 50
> 128 62 146 62
s 156 40 34 50 book
t 173 108 closed
a 204 14 108 96 The heart has:^4 rooms^valves^... what else?
t 160 138 Close the book and pull it
t 160 156 out of your own head. That makes it stay

Formative assessment ?
- 10 30 310 30
O 160 30 7
t 24 20 8:00
t 160 16 8:20
t 296 20 8:45
b 8 50 92 56 "Is it clear?^Show your^thumb."
> 102 78 114 78
a 118 50 84 56 18 up^7 down
>a 204 78 216 78
b 220 50 92 56 The teacher^explains it^once more
t 160 136 A quick check in the middle of a lesson.
t 160 154 No marks. It changes what happens next

Summative assessment ?
b 8 40 46 40 Sept
b 58 40 46 40 ...
b 108 40 46 40 May
> 156 60 174 60
a 178 14 134 92
l 192 36 June: final exam
l 192 58 points: 82 of 100
s 192 68 106 28 passed
t 80 100 lessons
t 160 136 The teaching is over.
t 160 154 Now one test says how much you learned

Misconception ?
f 8 8 146 112 19 of 25 pupils think
o 50 66 8
O 112 84 14 5 kg
- 20 108 142 108
tr 82 45 heavy is faster
f 166 8 146 112 What really happens
o 208 90 8
O 270 84 14 5 kg
- 178 108 300 108
t 239 48 they land together
t 160 144 It sounds logical and many people believe it,
t 160 162 but it is wrong

Differentiation ?
t 160 14 One class, one topic: fractions
o 54 36 9
o 160 36 9
o 266 36 9
a 10 54 88 56 with pictures^of a pizza
a 116 54 88 56 1/2 + 1/4^= ?
a 222 54 88 56 Invent your^own puzzle
t 54 126 needs help
t 160 126 on the way
t 266 126 bored
t 160 152 Same lesson, three worksheets,
t 160 170 so nobody sleeps and nobody is lost

Socratic questioning ?
t 40 14 pupil
t 270 14 teacher
b 8 20 150 26 Lying is always bad.
a 130 50 182 26 Always? To save a life too?
b 8 80 150 26 Hm. Then it is fine.
a 130 110 182 26 So what makes a lie bad?
t 160 156 The teacher never gives the answer,
t 160 174 only asks until the pupil finds it

Cognitive load ?
f 90 6 140 82 Your head right now
a 98 30 60 24 new road
a 162 30 60 24 rain
a 98 58 60 24 radio
a 162 58 60 24 parking
r 8 36 58 32 a phone^call
>r 68 52 86 52
r 90 96 140 20 full: 100 %
t 276 50 no space
t 160 140 How much your mind is carrying at once.
t 160 158 Turn the radio off and you can park

Bloom's taxonomy ?
a 120 6 80 20 create
a 102 28 116 20 evaluate
a 84 50 152 20 analyse
a 66 72 188 20 apply
a 48 94 224 20 understand
a 30 116 260 20 remember
> 22 132 22 10
t 270 20 design a plant
t 160 154 Six levels of thinking. To name the parts
t 160 172 of a plant is the lowest, not the last

Flashcard ?
b 20 24 116 74 dog
a 184 24 116 74 der Hund
>a 140 61 180 61 turn
t 78 116 front
t 242 116 back
t 160 146 A question on one side,
t 160 164 the answer on the other

Mnemonic ?
T 20 8 70,70,70,70 *My,*Very,*Educated,*Mother|Mercury,Venus,Earth,Mars
T 20 66 70,70,70,70 *Just,*Served,*Us,*Noodles|Jupiter,Saturn,Uranus,Neptune
t 160 136 The first letters give you the planets.
t 160 154 A silly sentence is easier
t 160 172 to remember than a dry list

Distractor ?
t 160 16 What is the capital of Australia?
a 20 28 130 26 A Sydney
b 20 60 130 26 B Canberra
a 20 92 130 26 C Melbourne
t 232 46 11 pupils chose it
t 232 78 9 pupils, correct
t 232 110 5 pupils chose it
t 160 146 The blue ones are wrong, but look right.
t 160 164 "D Banana" would catch nobody

Metacognition ?
o 40 84 14
- 40 98 40 124
o 60 60 4
o 72 48 6
a 86 8 224 88 "I read it 3 times and forgot it.^What I explain to Jana, I keep.^So I do not learn by reading.^Tomorrow I will explain it."
b 60 106 90 22 biology book
t 160 152 They do not think about biology here.
t 160 170 They think about how they learn it

Project-based learning ?
a 8 8 304 30 One month: our class runs a real cafe
b 4 48 75 40 week 1^ask people
b 83 48 75 40 week 2^set prices
b 162 48 75 40 week 3^write menu
b 241 48 75 40 week 4^open it
> 43 90 43 104
> 121 90 121 104
> 199 90 199 104
> 277 90 277 104
t 43 118 talking
t 121 118 maths
t 199 118 writing
t 277 118 teamwork
t 160 146 They do not read about a cafe, they make one.
t 160 164 The school subjects come in on the way

Microlearning ?
b 14 6 76 120
t 52 26 Spanish
a 20 36 64 30 5 words
s 20 92 64 24 3 min
t 204 20 every day at the tram stop
a 112 30 20 20 3
a 142 30 20 20 3
a 172 30 20 20 3
a 202 30 20 20 3
a 232 30 20 20 3
a 262 30 20 20 3
g 112 78 180 34 a course: 90 minutes
t 204 68 instead of
t 160 152 One tiny piece at a time,
t 160 170 done before the tram comes

Curriculum ?
T 20 8 60,110,110 year,language,science|1,*reading,*seasons|3,*spelling,*plants|6,*essays,*electricity|8,*novels,*chemistry
t 160 142 What the whole school teaches, in which year
t 160 160 and in what order. Not one lesson: nine years

Transfer ?
f 8 8 130 104 At school
t 73 50 3/4 : 2 = 3/8
k 66 64 on
t 73 98 learned here
>a 142 60 178 60
f 182 8 130 104 In the kitchen
l 212 50 For 4: 3/4 cup
a 190 58 114 24 For 2: 3/8 cup
t 247 98 used here
t 160 142 The skill leaves the classroom
t 160 160 and works in a new place

Comprehensible input ?
b 8 10 206 26 The cat drinks milk.
a 8 46 206 26 The cat drinks milk from a miska.
r 8 82 206 26 Kočka pije mléko z misky.
t 266 27 too easy
t 266 63 just right
t 266 99 too hard
t 160 134 You know every word but one,
t 160 152 and you can guess it: miska is a bowl.
t 160 170 This is how a language grows

Animation cancelling ?
l 8 27 Normal
b 66 10 66 28 swing
b 136 10 96 28 arm goes back
b 236 10 74 28 dodge
l 8 83 Better
b 66 66 66 28 swing
a 136 66 74 28 dodge
g 214 66 96 28 skipped
>a 136 122 136 98
t 136 136 you press dodge
t 160 164 The new move cuts off the end of the old one

Variable jump height ?
- 10 112 310 112
O 34 103 8
-a 34 92 41.4 83.7
-a 46.4 79.5 53.8 75.4
-a 58.8 74.1 66.2 74.2
-a 71.2 75.7 78.6 80
>a 83.6 84.3 96 100
O 172 103 8
-a 172 92 178.9 74.1
-a 183.6 63.7 190.5 50.2
-a 195.1 42.6 202 33.5
-a 206.7 28.9 213.6 24.2
-a 218.2 22.5 225.2 22.1
-a 229.8 23.4 236.7 27.4
-a 241.3 31.6 248.3 40
-a 252.9 47.1 259.8 59.9
>a 264.4 69.9 276 100
s 28 122 12 12
t 82 132 short press
s 150 122 84 12
t 274 132 long press
t 160 164 The same button: tap for a hop, hold for a leap

Hitbox ?
a 84 54 146 58
- 10 130 310 130
o 60 87 7
- 60 94 60 114
- 60 114 52 130
- 60 114 68 130
- 50 110 60 100
- 60 100 70 110
- 71 110 168 76
- 76 98 82 114
o 222 87 7
-r 222 94 222 114
-r 222 114 214 130
-r 222 114 230 130
-r 212 110 222 100
-r 222 100 232 110
tr 278 90 -10 health
t 128 44 blue: here it counts, unseen in the game
t 160 154 The blade did not reach you,
t 160 171 but the bigger invisible shape did

Invincibility frames ?
a 76 44 170 58
O 36 74 10
r 47 67 14 14
o 94 74 10
r 105 67 14 14
O 136 74 10
r 147 67 14 14
o 178 74 10
r 189 67 14 14
O 220 74 10
r 231 67 13 14
O 278 74 10
r 289 67 14 14
t 160 32 1 second of blinking
tr 42 120 -1 heart
t 104 120 0
t 146 120 0
t 188 120 0
t 230 120 0
tr 280 120 -1 heart
t 160 152 The enemy keeps touching you,
t 160 170 but right after a hit nothing counts

Haptics ?
b 116 6 88 126
z 128 18 26 26
z 166 18 26 26
a 142 58 36 36
o 160 78 11
-a 104 40 96 50
-a 96 50 104 60
-a 104 60 96 70
-a 96 70 104 80
-a 104 80 96 90
-a 96 90 104 100
-a 88 50 80 60
-a 80 60 88 70
-a 88 70 80 80
-a 80 80 88 90
-a 216 40 224 50
-a 224 50 216 60
-a 216 60 224 70
-a 224 70 216 80
-a 216 80 224 90
-a 224 90 216 100
-a 232 50 240 60
-a 240 60 232 70
-a 232 70 240 80
-a 240 80 232 90
t 46 74 bzz
t 274 74 bzz
t 160 154 The phone gives your finger a small shake:
t 160 171 you feel the answer, not only see it

Recoil ?
b 34 80 76 14
b 34 90 16 30
-a 38 76 104 44
-a 104 44 110 56
-a 110 56 50 86
> 116 87 160 87
>a 128 78 122 46
t 74 28 kicks up and back
b 214 6 88 126
O 256 112 9 1
O 262 86 9 2
O 252 60 9 3
O 260 32 9 4
t 176 114 you aim
t 176 129 at 1
t 160 164 The shot goes forward, the gun jumps back and up

Hit flash ?
f 6 8 96 120 before
r 30 52 48 52
o 45 70 5
o 63 70 5
f 112 8 96 120 0.1 second
s 136 52 48 52
o 151 70 5
o 169 70 5
> 116 88 134 88
f 218 8 96 120 after
r 242 52 48 52
o 257 70 5
o 275 70 5
t 160 152 The whole enemy blinks in one bright colour,
t 160 169 so you see that you did damage

Hit reaction ?
- 10 118 310 118
o 50 75 7
- 50 82 50 102
- 50 102 42 118
- 50 102 58 118
- 40 98 50 88
- 50 88 60 98
t 50 136 not hit
o 144 77 7
-a 148 84 158 102
-a 158 102 154 118
- 158 102 166 118
- 151 90 136 88
- 151 90 138 98
>r 194 90 156 90
t 160 136 hit in the chest
o 246 82 7
-a 250 88 256 104
-a 256 104 246 110
-a 246 110 252 118
- 256 104 266 118
- 252 93 242 104
- 252 93 262 102
>r 300 110 256 110
t 268 136 hit in the leg
t 160 164 The body jerks back from where you hit it

Ragdoll ?
- 10 55 86 55
- 86 55 86 81
- 86 81 140 81
- 140 81 140 107
- 140 107 194 107
- 194 107 194 133
- 194 133 310 133
o 40 12 7
- 40 19 40 39
- 40 39 32 55
- 40 39 48 55
- 30 35 40 25
- 40 25 50 35
>r 14 29 32 29
o 112 65 6
-a 117 68 126 71
-a 126 71 134 63
-a 134 63 144 67
-a 118 68 120 79
-a 120 79 130 78
-a 134 63 142 53
-a 142 53 150 57
o 170 97 6
-a 168 91 174 81
-a 174 81 184 85
-a 184 85 194 79
-a 172 85 164 77
-a 164 77 156 83
-a 184 85 192 95
-a 192 95 200 91
o 230 126 6
-a 236 127 262 129
-a 262 129 274 121
-a 274 121 284 130
-a 244 128 250 117
-a 250 117 258 121
-a 262 129 276 129
-a 276 129 290 131
t 238 40 no drawn movement,
t 238 56 only weight and gravity
t 160 164 Defeated, it falls down the stairs like a sack

Air control ?
- 10 130 310 130
O 40 121 8
- 40 110 49.9 96.7
- 56.4 88.6 66.3 77.4
- 72.9 70.6 82.7 61.4
- 89.3 56 99.1 48.9
- 105.7 44.9 115.6 39.8
- 122.1 37.1 132 34.2
- 138.6 32.9 148.4 31.9
- 155 32 164.9 33.1
- 171.4 34.6 181.3 37.8
- 187.9 40.6 197.7 45.8
- 204.3 50 214.1 57.3
- 220.7 62.9 230.6 72.2
- 237.1 79.1 247 90.6
> 253.6 98.9 270 122
-a 155 32 166 34
-a 166 34 172 44
-a 172 44 168 56
-a 168 56 156 66
-a 156 66 138 80
-a 138 80 126 96
>a 126 96 118 122
t 252 40 you press left
>a 206 36 182 36
t 204 98 if you did
t 204 113 nothing
t 160 164 Your feet are off the ground, and you still steer

Dash ?
- 10 78 310 78
O 28 68 9
> 42 68 72 68
t 180 72 walking: 0.2 second
- 10 132 310 132
o 28 122 9
o 66 122 9
o 104 122 9
o 142 122 9
r 170 106 10 24
O 280 122 9
>a 188 122 266 122
t 226 110 0.2 second
t 160 24 The same time, two ways to move
t 160 164 One press shoots you forward, past the danger

Double jump ?
- 10 132 200 132
b 224 40 88 92 high shelf
O 36 123 8
- 36 112 43 98.4
- 47.7 90.5 54.7 80.2
- 59.4 74.5 66.5 67.6
- 71.1 64.1 78.2 60.5
- 82.9 59.3 89.9 59
- 94.6 60 101.6 63
> 106.3 66.2 118 78
o 122 72 8
-a 112 86 106 94
-a 122 87 122 97
-a 132 86 138 94
-a 126 60 135.1 48.7
-a 141.1 41.9 150.2 32.8
-a 156.2 27.5 165.3 20.7
-a 171.3 16.9 180.4 12.3
-a 186.4 10 195.5 7.7
-a 201.6 6.9 210.6 6.8
-a 216.7 7.6 225.7 9.7
-a 231.8 12 240.8 16.4
>a 246.9 20.1 262 32
t 66 58 1
t 190 36 2
t 150 116 push off from nothing
t 160 164 Already in the air, you press the button again

Wall slide ?
b 200 6 40 130
O 190 50 9
>a 190 64 190 88
o 190 102 9
>a 158 50 178 50
t 118 47 you hold
t 118 62 this way
O 40 18 9
> 40 32 40 126
t 78 126 free fall
t 160 82 slow
t 160 156 Press against it, and you go down slowly
t 160 173 instead of falling

Ledge magnetism ?
b 170 74 140 60 platform
- 30 122 39 103.4
- 45 92.4 54 78.1
- 60 70 69 60.1
- 75 54.9 84 49.3
- 90 47 99 45.8
- 105 46.4 114 49.5
- 120 53 129 60.5
> 135 66.9 150 88
o 158 88 10
O 184 63 10
-a 158 74 160 62
>a 160 62 173 62
tr 98 118 a few pixels
tr 98 133 too low
t 236 44 the game lifts you
t 160 164 You almost made it, so the game quietly helps

Aim assist ?
o 206 66 42
r 190 46 32 42
o 206 58 5
O 70 100 5
-a 56 100 84 100
-a 70 86 70 114
~ 84 97 274 118
-a 84 95 130 86
-a 130 86 160 76
>a 160 76 188 68
t 62 40 the game pulls
t 62 55 you closer
t 230 134 where your thumb went
t 160 164 The gamepad is hard, so the enemy is a bit magnetic

Dead zone (stick) ?
o 78 62 46
O 78 62 22
o 84 58 6
o 236 62 46
O 236 62 22
o 268 44 6
- 236 62 262 47
t 78 126 small push:
t 78 141 hero stands still
t 236 126 big push:
t 236 141 hero runs
t 157 58 blue:
t 157 73 ignored
t 160 171 So a worn stick does not walk by itself

Cooldown ?
s 12 40 48 48 Fire
>a 64 64 80 64
g 84 40 48 48 5
g 138 40 48 48 3
g 192 40 48 48 1
>a 244 64 258 64
s 262 40 48 48 Fire
t 36 28 used
t 162 28 pressing does nothing
t 286 28 ready
t 162 108 seconds left
t 160 148 A strong attack, then a wait
t 160 166 before you can use the same one again

Attack windup ?
- 10 84 310 84
o 60 41 7
- 60 48 60 68
- 60 68 52 84
- 60 68 68 84
- 50 64 60 54
- 60 54 70 64
-a 70 64 88 30
a 74 16 32 18
o 200 41 7
- 200 48 200 68
- 200 68 192 84
- 200 68 208 84
- 190 64 200 54
- 200 54 210 64
- 210 64 240 74
r 238 64 20 20
>a 14 126 14 116
a 14 92 146 24 0.5 s: no damage yet
r 162 92 52 24 hit
b 216 92 94 24 stands up
l 22 134 button pressed
t 160 158 First the hammer must go up.
t 160 175 Only then does the damage come.

Recovery frames ?
- 10 84 310 84
o 200 41 7
- 200 48 200 68
- 200 68 192 84
- 200 68 208 84
- 190 64 200 54
- 200 54 210 64
- 210 64 238 76
b 236 66 24 18
o 146 41 7
-r 146 48 146 68
-r 146 68 138 84
-r 146 68 154 84
-r 136 64 146 54
-r 146 54 156 64
>r 158 58 188 58
t 74 40 the enemy
t 74 55 hits back
b 14 92 76 24 lifts it
b 92 92 66 24 misses
a 160 92 150 24 0.8 s: cannot move
t 160 142 The swing is over, but the hammer is heavy.
t 160 160 Until you are ready again, you are open.

Combo ?
s 20 14 36 30 X
s 142 14 36 30 X
s 264 14 36 30 Y
t 99 26 quickly
t 221 26 quickly
> 38 48 38 64
> 160 48 160 64
> 282 48 282 64
b 6 68 64 40 punch^5
>a 74 88 124 88
b 128 68 64 40 kick^10
>a 196 88 246 88
a 250 68 64 40 uppercut^25
t 160 134 3 hits, 40 damage
t 160 164 Press in time, and each hit leads into the next

Camera punch ?
f 6 14 92 100 before
r 40 62 24 30
- 12 92 92 92
f 114 14 92 100 the hit
a 118 36 84 74
r 134 44 52 58
- 122 102 198 102
f 222 14 92 100 0.2 s later
r 256 62 24 30
- 228 92 308 92
>a 100 72 112 72
>a 208 72 220 72
t 160 142 The enemy did not grow: the view jumped closer
t 160 160 for a moment and slid back

Rumble pattern ?
l 10 42 Pistol
- 80 48 310 48
a 84 30 8 18
l 10 82 Shotgun
- 80 88 310 88
a 84 56 60 32
a 148 72 40 16
l 10 122 Low health
- 80 128 310 128
a 84 104 12 24
a 102 104 12 24
a 170 104 12 24
a 188 104 12 24
a 256 104 12 24
a 274 104 12 24
t 246 20 pad shakes over time
t 160 152 High = strong, wide = long.
t 160 170 Your hands know which one, without looking

Input lag ?
b 12 12 104 74
- 18 76 110 76
O 40 67 8
b 204 12 104 74
- 210 76 302 76
O 232 40 8
>a 232 66 232 52
s 40 96 48 24 Jump
t 64 136 pressed: 0 ms
t 256 106 hero jumps:
t 256 121 150 ms
>r 120 50 200 50 waiting
t 160 170 Your finger was fast, the screen was late

Progression ?
b 10 96 68 36 wooden^sword
b 84 72 68 60 iron^sword
b 158 48 68 84 horse
a 232 14 78 118 your own^castle
t 44 88 hour 1
t 118 64 hour 5
t 192 40 hour 12
>a 20 60 80 24
t 160 164 The longer you play, the more you have and can do

Risk and reward ?
O 24 66 9
> 38 58 76 34
> 38 74 76 98
b 80 12 150 38 quiet road
a 80 80 150 42
r 92 90 22 22
r 128 90 22 22
r 164 90 22 22
r 200 90 22 22
> 234 31 248 31
>a 234 101 248 101
b 252 16 60 30 10 gold
a 252 82 60 38 200^gold
t 160 148 The more dangerous road pays more.
t 160 166 How brave are you today?

Vertical slice ?
T 12 8 70,46,46,46,46,42 mission,1,2,3,4,...|play,*done,~ ,~ ,~ ,~ |art,*done,~ ,~ ,~ ,~ |sound,*done,~ ,~ ,~ ,~ |menus,*done,~ ,~ ,~ ,~ 
t 160 142 One mission finished in everything,
t 160 160 before you pay for the other twenty

Greyboxing ?
z 8 116 90 18
z 98 100 26 34
z 124 84 26 50
z 200 84 60 50
z 268 20 44 114
O 138 74 8
-a 144 62 152.2 53.8
-a 157.7 49.6 165.9 44.9
-a 171.3 42.9 179.5 41.7
-a 185 42 193.2 44.2
-a 198.7 46.9 206.9 52.6
>a 212.3 57.6 226 74
t 176 122 too far?
t 222 22 later a tower
t 58 64 later stairs
> 70 70 104 94
t 160 158 Plain blocks first: walk it, jump it, fix it.
t 160 175 Pretty pictures come later.

Emergent gameplay ?
b 6 8 116 30 Grass can burn
b 6 46 116 30 Fire lifts air
b 6 84 116 30 Kites fly on air
> 126 23 146 48
> 126 61 146 61
> 126 99 146 74
- 150 128 312 128
r 164 116 28 12
b 226 50 26 78 wall
-a 160 60 178 48
-a 178 48 196 60
O 178 70 7
>a 178 110 178 84
-a 202 52 209.4 45.6
-a 214.3 42.5 221.7 39.8
-a 226.6 39.3 233.9 40.3
-a 238.9 42.2 246.2 46.9
-a 251.1 51.3 258.5 59.8
-a 263.4 66.7 270.8 78.9
>a 275.7 88.2 288 116
t 232 16 over the wall!
t 208 123 fire
t 160 154 Three simple rules met, and players found
t 160 171 a trick that no designer planned

Onboarding ?
f 6 8 98 104 0:10
- 12 100 98 100
O 28 91 8
>a 42 91 84 91
t 55 60 only a road
f 111 8 98 104 0:30
- 117 100 146 100
- 174 100 203 100
O 130 91 8
-a 134 80 140.7 71.9
-a 145.2 67.9 151.9 64.1
-a 156.4 62.9 163.1 63.2
-a 167.6 64.9 174.3 69.5
>a 178.8 73.9 190 90
t 160 48 one hole
f 216 8 98 104 1:00
- 222 100 308 100
O 238 91 8
r 280 84 16 16
-a 242 80 248.9 69.5
-a 253.5 64.5 260.4 60
-a 265 59 271.9 60.5
>a 276.5 63.5 288 78
t 265 48 first enemy
t 55 130 walk
t 160 130 jump
t 265 130 fight
t 160 154 The first minute teaches the new player,
t 160 171 one thing at a time and no manual

Prestige ?
b 8 22 96 64 1,000,000^coins^90 factories
>a 108 54 210 54
t 158 32 you choose
t 158 47 to start again
b 214 10 98 40 0 coins^0 factories
a 214 58 98 40 earn x 2^forever
t 160 134 You give up everything of your own will,
t 160 152 and the next round goes twice as fast

Dominant strategy ?
T 24 6 92,60,60,60 damage,sword,bow,magic|one enemy,*90,40,30|far enemy,*80,70,60|ten enemies,*95,20,50|players use,*98 %,1 %,1 %
t 160 142 The sword is best everywhere,
t 160 160 so there is nothing left to choose

Game bible ?
f 8 6 164 132 Everything we agreed
l 20 48 Hero: Eva, red coat
l 20 68 Magic: costs blood
l 20 88 Art: flat, 4 colours
l 20 108 Never: guns, jokes
l 20 128 Page 1 of 80
>a 176 48 218 26
>a 176 72 218 72
>a 176 96 218 118
b 222 10 90 30 writer
b 222 57 90 30 artist
b 222 104 90 30 AI session
t 160 164 Everybody reads the same rules, so it all fits

Game mechanic ?
f 8 8 140 100 before
- 16 92 140 92
O 34 82 9
b 60 64 28 28
g 106 64 28 28
>a 45 82 58 82
f 172 8 140 100 after
- 180 92 304 92
O 256 82 9
a 270 64 28 28
t 160 134 One rule of play: walk into a box, it moves.
t 160 152 A whole game can grow from it.

Meta progression ?
b 8 14 92 58 Run 1^100 health^dead in room 3
b 214 14 98 58 Run 2^110 health^dead in room 5
> 102 34 212 34
>a 54 76 54 96
a 8 100 92 36 you keep^20 gems
>a 104 118 134 118
a 138 100 84 36 buy +10^health
>a 226 118 262 78
t 160 158 You lost, but not everything:
t 160 175 every next try starts a bit stronger

Roguelike ?
t 54 14 try 1
z 10 24 24 20
z 38 24 24 20
z 38 48 24 20
z 66 48 24 20
r 66 72 24 20 x
O 22 34 5
t 160 14 try 2
z 116 72 24 20
z 116 48 24 20
z 144 48 24 20
z 172 48 24 20
r 172 24 24 20 x
O 128 82 5
t 266 14 try 3
z 222 48 24 20
z 250 48 24 20
z 250 72 24 20
r 278 72 24 20 x
z 250 24 24 20
O 234 58 5
tr 266 114 x = dead
>a 92 110 122 110
>a 198 110 228 110
t 54 114 from zero
t 160 114 from zero
t 160 146 New rooms every time,
t 160 164 and one death ends the whole try

Permadeath ?
f 8 8 140 122 Jan is dead
t 78 50 level 40
t 78 66 62 hours played
g 22 80 112 20 Load game
s 22 104 112 20 New hero
-r 26 90 130 90
>r 152 68 180 68
f 184 8 128 122 Your heroes
b 194 34 108 24 Eva, level 12
r 194 64 108 24 Jan: deleted
b 194 94 108 24 empty
t 160 154 No second try with the same hero:
t 160 171 gone means gone

Procedural generation ?
a 8 38 92 60 rules^+ a random^number
>a 104 56 126 30
>a 104 68 126 68
>a 104 80 126 108
t 146 34 17
t 146 72 52
t 146 112 903
- 170 38 310 38
b 180 20 18 18
b 210 10 14 28
b 280 24 20 14
- 170 80 310 80
b 194 66 30 14
b 240 52 14 28
b 260 60 14 20
- 170 122 310 122
b 176 94 14 28
b 230 104 40 18
b 290 98 14 24
t 160 148 Nobody drew these three maps.
t 160 166 The computer makes a new one each time

Loot table ?
r 12 40 74 60 Dragon^is dead
>a 90 70 120 70
T 126 14 110,70 it drops,chance|gold,*75 %|shield,*20 %|sword,*4.9 %|crown,*0.1 %
t 160 146 A list hidden behind every reward:
t 160 164 what can fall out, and how often

Pity timer ?
b 8 60 44 40 try 1^no
b 56 60 44 40 try 2^no
b 104 60 44 40 try 3^no
t 166 84 ...
b 184 60 50 40 try 49^no
a 242 30 70 70 try 50^rare card,^always
t 78 48 chance 1 %
t 276 20 chance 100 %
t 160 134 The game counts your bad luck
t 160 152 and at last it must give you the good thing

Skill tree ?
-a 160 118 100 82
- 160 118 220 82
-a 100 82 54 40
- 100 82 136 40
- 220 82 190 40
- 220 82 266 40
O 160 118 17 Fire
O 100 82 17 Ball
O 54 36 17 Rain
o 136 36 17 Wall
o 220 82 17 Heat
o 190 36 17 Burn
o 266 36 17 Sun
t 48 122 3 points
t 48 137 spent
t 268 122 still
t 268 137 closed
t 160 166 Each point opens the next one on the branch

Build variety ?
b 8 8 88 30 Eva: traps
b 8 52 88 30 Petr: bow
b 8 96 88 30 Jana: bears
>a 100 23 126 23
>a 100 67 126 67
>a 100 111 126 111
a 130 8 82 30 wins 50 %
a 130 52 82 30 wins 51 %
a 130 96 82 30 wins 49 %
> 216 23 238 52
> 216 67 238 67
> 216 111 238 82
r 242 42 70 50 the same^boss
t 160 152 Completely different equipment,
t 160 170 and every one of them works

Power curve ?
- 40 10 40 124
- 40 124 304 124
-a 40 121 90 118
-a 90 118 140 110
-a 140 110 190 92
-a 190 92 240 58
-a 240 58 280 16
O 90 118 4
O 280 16 4
t 104 92 level 5: 20 damage
t 200 24 level 50: 9,000
t 74 20 strength
t 270 140 hours played
t 160 170 How strong the hero is at each point of the game

Power creep ?
g 16 96 58 28 10
g 92 78 58 46 18
g 168 52 58 72 30
a 244 14 58 110 50
t 45 140 2023
t 121 140 2024
t 197 140 2025
t 273 140 2026
-r 45 86 59.3 83.4
-r 68.9 81.5 83.2 78.3
-r 92.8 76 107.1 72.2
-r 116.6 69.5 130.9 65.1
-r 140.5 62 154.8 57
-r 164.4 53.5 178.7 47.9
-r 188.2 44 202.6 37.8
>r 212.1 33.5 236 22
t 90 24 attack of the
t 90 39 best new card
t 160 170 Each new set is stronger, so old cards are trash

Snowballing ?
- 10 44 310 128
O 40 44 7
O 96 54 13
O 170 65 23
O 262 72 40 +90
t 40 28 +1
t 96 30 +5
t 170 30 +25
>a 60 80 130 100
t 70 116 lead in gold
t 160 154 You won the first fight, so you buy better things,
t 160 171 so you win the next one, and the next

Rubber banding ?
- 10 30 310 30
- 10 98 310 98
r 18 52 40 24 last
>a 62 64 128 64
b 150 52 40 24 2nd
> 194 64 214 64
b 240 52 40 24 1st
> 284 64 294 64
t 60 118 130 km/h
t 170 118 110 km/h
t 262 118 100 km/h
t 160 18 same cars, same drivers
t 160 148 The game secretly speeds up the last one
t 160 166 and slows the first, so the race stays close

Fail state ?
b 24 8 100 124
-r 14 28 134 28
z 28 112 20 16
z 50 112 20 16
z 94 112 26 16
z 28 94 42 16
z 72 94 20 16
z 50 76 42 16
z 94 76 26 16
z 28 58 42 16
z 72 58 20 16
z 50 40 42 16
r 50 14 42 24
>r 138 28 172 28
r 178 10 130 40 Over the line:^game over
t 242 86 The blocks came
t 242 102 up to the top
t 160 158 A clear rule that says when you have lost

Win condition ?
T 24 24 34,34,34 *X,O, |O,*X, | , ,*X
-a 28 28 122 86
>a 134 57 164 57
a 170 30 140 54 Three in a row:^X takes the game
t 160 124 Everyone knows before the start
t 160 142 what a player must do to beat the other

Player agency ?
O 24 40 8
>a 36 34 74 18
>a 36 46 74 62
a 78 6 92 28 help the thief
a 78 48 92 28 call the guard
> 174 20 206 20
> 174 62 206 62
a 210 6 102 28 thief saves you
a 210 48 102 28 town trusts you
O 24 112 8
> 34 108 74 98
> 34 116 74 128
b 78 86 92 24 say yes
b 78 116 92 24 say no
>r 174 98 206 108
>r 174 128 206 118
r 210 98 102 28 same ending
t 160 158 Top: what you do changes the world.
t 160 175 Bottom: you only press buttons.

Meaningful choice ?
t 160 16 The boat has one free place
a 10 26 134 74 Take the doctor^+ heals your team^- no food for days
a 176 26 134 74 Take the food^+ enough to eat^- nobody can heal
t 160 66 or
O 160 116 8
>a 148 112 126 104
>a 172 112 194 104
t 160 150 Both cost you something, and neither is
t 160 167 simply right. That is why you stop and think.

Flow state ?
- 40 6 40 130
- 40 130 304 130
-a 40 100 230 8
-a 74 130 292 24
-a 56 112 90 84
-a 90 84 118 94
-a 118 94 152 58
-a 152 58 182 66
-a 182 66 214 32
>a 214 32 250 30
t 94 30 too hard: fear
t 236 112 too easy: boring
t 268 146 your skill
t 22 20 how
t 22 35 hard
t 160 170 Just hard enough: you look up and it is 3 a.m.

Pacing ?
- 14 120 306 120
-a 14 112 40 106
-a 40 106 62 60
-a 62 60 80 58
-a 80 58 96 104
-a 96 104 130 108
-a 130 108 154 44
-a 154 44 174 42
-a 174 42 192 100
-a 192 100 232 106
-a 232 106 262 18
-a 262 18 282 16
-a 282 16 304 108
t 70 48 fight
t 164 32 bigger fight
t 236 20 boss
t 112 94 rest
t 212 90 rest
t 270 136 time
t 52 18 excitement
t 160 156 After every storm a quiet minute,
t 160 173 or the players get tired

Environmental storytelling ?
b 8 8 304 126
b 24 34 44 100
- 68 34 88 46
- 88 46 88 134
z 36 34 32 98
b 104 108 34 26
- 114 108 114 101
- 114 101 128 101
- 128 101 128 108
- 170 92 290 92
- 180 92 180 134
- 280 92 280 134
o 206 84 7
O 254 84 7
t 206 70 empty
t 254 70 full
t 46 26 open
t 122 92 packed
t 236 28 dinner for two
t 160 154 No text and no voice, but you know:
t 160 171 somebody left in the middle of dinner

Diegetic UI ?
f 8 6 142 126 on the glass
b 18 30 80 12
s 18 30 52 12
o 78 81 7
- 78 88 78 108
- 78 108 70 124
- 78 108 86 124
- 68 104 78 94
- 78 94 88 104
f 170 6 142 126 on the suit
o 240 48 13
b 220 62 40 46
- 228 108 226 126
- 252 108 254 126
s 236 66 8 8
s 236 77 8 8
s 236 88 8 8
b 236 99 8 6
>a 282 84 250 84
t 288 70 health
t 126 41 health
t 160 154 No bar over the picture: the hero really wears
t 160 171 these lights, and others in the game see them

Soft lock ?
b 10 20 90 90 
b 100 20 100 90
b 200 20 110 90
g 94 50 12 34
r 194 50 12 34
O 150 78 9
t 54 46 empty
t 54 62 room
t 150 44 no key left
t 256 62 the exit
t 100 14 1st door: key used
t 246 126 needs a key too
>a 162 78 188 78
t 80 126 time: 3:12:45...
t 160 152 You cannot win and you cannot lose.
t 160 170 The game just goes on forever

Backtracking ?
r 8 40 54 44 locked^door
b 70 40 54 44 room 2
b 132 40 54 44 room 3
b 194 40 54 44 room 4
a 256 40 56 44 key
> 36 30 284 30
t 160 20 first you go there
-a 284 104 36 104
-a 284 88 284 104
>a 36 104 36 88
t 160 124 then all the way home
t 160 154 The way forward leads through rooms
t 160 171 you have already seen

Metroidvania ?
b 10 60 70 34 start
b 98 60 70 34 hall
b 98 104 70 30 cave
a 206 104 100 30 get the claw
r 98 10 70 32 high door
b 206 10 100 32 new area
b 206 60 100 34 lake
- 80 77 98 77
- 133 94 133 104
- 168 119 206 119
- 168 77 206 77
- 168 26 206 26
-r 133 42 133 60
-a 256 104 256 98
-a 256 98 186 98
-a 186 98 186 50
>a 186 50 160 44
t 46 24 needs
t 46 39 the claw
t 160 156 One big map. A new skill opens a door
t 160 173 you walked past hours ago

Idle game ?
b 12 10 78 108
t 51 36 23:00
t 51 66 1,200
t 51 82 coins
> 94 64 114 64
g 118 10 84 108 closed,^you sleep^8 hours
> 206 64 226 64
b 230 10 78 108
t 269 36 7:00
a 238 52 62 40 30,000^coins
t 160 142 1 coin every second, also with nobody there.
t 160 160 Good morning, you are rich

Playtest ?
b 18 16 84 54
- 24 60 96 60
O 40 51 7
r 74 46 12 14
- 60 70 60 82
o 60 91 7
- 60 98 60 118
- 60 118 52 134
- 60 118 68 134
- 50 114 60 104
- 60 104 70 114
o 154 91 7
-a 154 98 154 118
-a 154 118 146 134
-a 154 118 162 134
-a 144 114 154 104
-a 154 104 164 114
t 154 78 you: silent
a 206 12 106 92 0:40 lost^1:15 no idea^where to go^2:30 smiles
t 259 122 your notes
t 60 150 a stranger
t 160 172 Do not help. Watch where they get stuck.

Camera angle ?
t 50 26 above: small
s 98 14 26 18
s 125 19 8 8
> 136 26 206 56
t 47 74 eye level: equal
s 98 62 26 18
s 125 67 8 8
>a 136 71 206 71
t 50 122 floor: powerful
s 98 110 26 18
s 125 115 8 8
> 136 116 206 86
o 226 60 12
b 212 74 28 36
- 219 110 219 130
- 233 110 233 130
- 180 131 280 131
t 160 156 From how high do we look at the person?
t 160 174 The same person seems weak or strong

Style reference ?
f 8 6 112 124 a page you love
O 64 88 24
O 64 54 14
O 53 42 5
O 75 42 5
t 64 126 a bear
>a 124 68 150 68
f 156 6 156 124 your new pictures
O 184 58 11
O 196 50 11
O 208 58 11
O 196 68 11
O 196 86 4
O 196 96 4
O 270 88 14
O 270 66 10
O 270 49 7
O 196 106 4
t 196 124 a tree
t 270 124 a snowman
t 160 156 The first picture shows how to draw,
t 160 174 not what to draw: all is made of balls

Camera movement ?
s 10 46 26 18
s 37 51 8 8
s 78 46 26 18
s 105 51 8 8
>a 16 76 104 76
t 57 122 glides
s 144 52 26 18
s 171 57 8 8
>a 184 50 204 22
> 184 61 212 61
>a 184 72 204 100
t 160 122 turns on^the spot
s 250 80 26 18
s 277 85 8 8
>a 265 74 265 40
s 250 16 26 18
s 277 21 8 8
t 265 122 rises
t 160 172 In a video, the view itself travels

Inpainting ?
b 12 8 126 112
o 72 34 12
b 56 50 32 44
- 56 58 34 78
- 88 58 110 72
-r 110 72 112 60
-r 110 72 118 62
-r 110 72 123 67
-r 110 72 124 74
-r 110 72 121 81
-r 110 72 114 85
g 98 52 34 40
>a 144 64 176 64
b 182 8 126 112
o 242 34 12
b 226 50 32 44
- 226 58 204 78
- 258 58 280 72
-a 280 72 281 60
-a 280 72 288 62
-a 280 72 293 68
-a 280 72 292 77
-a 280 72 285 84
tr 74 138 six fingers
t 244 138 five fingers
t 160 160 You mark one spot, and only that spot
t 160 176 is made again. The rest stays

Overcast light ?
O 34 26 13
> 50 36 82 56
> 44 44 72 72
o 100 56 10
b 89 68 22 30
- 95 98 95 116
- 105 98 105 116
z 108 112 46 8
t 78 136 sun: hard shadow
- 160 8 160 124
z 180 14 124 26
z 200 6 50 20
z 240 4 44 24
>a 196 46 196 70
>a 220 46 220 70
>a 264 46 264 70
>a 288 46 288 70
o 242 56 10
b 231 68 22 30
- 237 98 237 116
- 247 98 247 116
- 226 119 262 119
t 242 136 clouds: faint shadow
t 160 164 A grey sky is one huge soft lamp

Isometric view ?
-a 100 128 100 98
-a 100 128 126 113
-a 100 128 74 113
-a 126 113 126 83
-a 74 113 74 83
-a 100 98 126 83
-a 100 98 74 83
-a 100 68 126 83
-a 100 68 74 83
- 152 98 152 68
- 152 98 178 83
- 152 98 126 83
- 178 83 178 53
- 126 83 126 53
- 152 68 178 53
- 152 68 126 53
- 152 38 178 53
- 152 38 126 53
-a 204 68 204 38
-a 204 68 230 53
-a 204 68 178 53
-a 230 53 230 23
-a 178 53 178 23
-a 204 38 230 23
-a 204 38 178 23
-a 204 8 230 23
-a 204 8 178 23
t 46 106 near
t 268 34 far, but^just as big
- 100 134 230 59
t 160 156 You look at the corner from above.
t 160 174 Things far away do not get smaller

Flat illustration ?
f 8 6 186 120 like this
O 90 50 13
s 72 66 36 32
z 30 98 142 8
z 44 106 8 14
z 150 106 8 14
z 120 74 34 24
s 40 78 16 20
O 48 68 11
f 206 6 106 120 not like this
o 256 66 24
o 252 62 17
o 249 59 10
o 247 57 4
-r 238 96 284 96
-r 242 99 290 99
-r 248 102 294 102
tr 258 120 shadow
t 160 152 Simple shapes, each in one solid colour.
t 160 170 Nothing looks round or deep

Composition ?
f 8 6 142 116 hmm
b 14 88 26 28
- 14 88 27 74
- 40 88 27 74
o 38 72 9
- 38 81 38 88
o 26 56 5
- 26 61 26 68
- 26 68 21 76
- 26 68 31 76
- 19 64 33 64
tr 100 76 all in one^corner
>a 154 64 168 64
f 172 6 140 116 better
b 262 76 34 32
- 262 76 279 58
- 296 76 279 58
o 208 62 16
- 208 78 208 108
o 238 80 5
- 238 85 238 97
- 238 97 232 108
- 238 97 244 108
- 230 89 246 89
- 176 108 308 108
t 160 148 Same tree, same person, same house.
t 160 166 You choose where each one stands

Color grading ?
t 160 16 as filmed: each shot looks different
b 20 24 84 38 yellow
z 118 24 84 38
t 160 47 grey
r 216 24 84 38 reddish
>a 62 66 62 86
>a 160 66 160 86
>a 258 66 258 86
a 20 90 84 38 cold blue
a 118 90 84 38 cold blue
a 216 90 84 38 cold blue
t 160 152 After filming, the whole film
t 160 170 is tinted to one mood

Outpainting ?
b 20 34 62 66
o 51 62 13
b 34 79 34 21
t 51 118 your photo
>a 88 66 116 66
a 122 6 190 116
b 186 34 62 66
o 217 62 13
b 200 79 34 21
-a 200 90 186 122
-a 234 90 248 122
-a 134 122 134 88
-a 134 88 166 88
-a 166 88 166 122
-a 266 22 300 22
-a 266 22 266 56
-a 266 56 300 56
-a 300 22 300 56
t 217 140 blue part: invented by AI
t 160 168 The picture grows past its old edges

Upscaling ?
b 12 62 60 40
O 28 73 5
- 12 102 39 80
- 39 80 72 102
t 42 120 600 x 400
>a 80 82 116 82
a 126 6 180 120
O 174 39 15
-a 126 126 207 60
-a 207 60 306 126
t 216 142 2400 x 1600
t 160 168 Same picture, more pixels: now fit for print

Seed ?
t 44 16 You ask for
t 44 34 "hills"
b 90 6 74 28 no. 42
> 168 20 190 20
b 196 4 68 36
O 250 14 4
- 196 38 214 16
- 214 16 228 32
- 228 32 242 22
- 242 22 264 38
a 90 52 74 28 no. 42
>a 168 66 190 66
b 196 50 68 36
O 250 60 4
- 196 84 214 62
- 214 62 228 78
- 228 78 242 68
- 242 68 264 84
b 90 98 74 28 no. 43
> 168 112 190 112
b 196 96 68 36
O 210 108 4
- 196 120 210 124
- 210 124 236 104
- 236 104 252 122
- 252 122 264 116
t 290 46 same
t 290 116 other
t 160 156 Same words and same start number:
t 160 174 the same picture again

Negative prompt ?
b 8 8 158 38
l 16 24 Draw:
l 16 40 a beach in summer
a 8 58 158 54
l 16 74 Keep out:
l 16 90 people, text,
l 16 106 frame, umbrellas
>a 170 62 190 62
b 196 8 116 104
O 280 34 12
- 196 66 312 66
- 204 76 230 76
- 250 78 290 78
- 196 90 312 100
t 254 130 an empty beach
t 160 164 A second field, only for what you do not want

Character sheet ?
b 6 6 308 122
o 60 46 16
- 40 32 80 32
b 50 18 20 14
O 54 45 2
O 66 45 2
- 55 54 65 54
b 44 64 32 40
o 160 46 16
- 140 32 184 32
b 150 18 20 14
O 169 45 2
- 176 46 181 50
- 181 50 175 53
b 150 64 22 40
s 134 66 16 28
o 260 46 16
- 240 32 280 32
b 250 18 20 14
b 244 64 32 40
s 247 66 26 28
t 60 122 front
t 160 122 side
t 260 122 back
t 160 152 One hero from all sides on one page,
t 160 170 so they look the same in every later picture

Jump cut ?
b 8 8 92 70
o 44 34 13
O 39 32 1.5
O 49 32 1.5
- 40 40 48 40
b 28 49 32 14
b 220 8 92 70
o 276 40 13
O 271 38 1.5
O 281 38 1.5
- 272 46 280 46
b 260 55 32 14
r 112 26 96 34 "ehm..." 4 s^thrown away
t 54 96 "Today we...
t 266 96 ...bake bread"
s 8 108 146 16
s 158 108 154 16
t 156 152 the join
> 156 140 156 126
t 160 173 Same speaker and camera, but the head hops

Match cut ?
f 6 6 146 122 scene 1: a wheel
o 79 78 32
O 79 78 5
- 79 46 79 110
- 47 78 111 78
- 56 55 102 101
- 102 55 56 101
f 168 6 146 122 scene 2: a planet
a 176 28 130 92
o 241 78 32
- 196 90 286 66
- 198 94 288 70
O 218 40 2
O 292 46 2
O 190 60 2
>a 114 78 206 78
t 160 152 Same round shape, same place.
t 160 170 The eye glides from one scene to the next

B-roll ?
t 32 40 picture
b 64 8 58 54
o 93 28 13
O 88 26 1.5
O 98 26 1.5
- 89 34 97 34
b 77 43 32 14
a 126 8 58 54 hands^in flour
a 188 8 58 54 bread^in oven
b 250 8 58 54
o 279 28 13
O 274 26 1.5
O 284 26 1.5
- 275 34 283 34
b 263 43 32 14
t 32 86 sound
s 64 72 244 24 the baker keeps talking
t 160 126 You hear the baker all the time,
t 160 144 but in the middle you see something else.
t 160 170 The blue pictures cover the talking head

Micro-interaction ?
b 10 34 84 40
o 32 54 9
t 66 58 12
m 34 58
> 100 54 122 54
b 128 34 84 40
O 150 54 14
-a 150 34 150 26
-a 136 40 130 34
-a 164 40 170 34
-a 132 56 124 58
-a 138 68 132 76
-a 160 68 166 76
t 188 58 13
> 218 54 234 54
b 238 34 74 40
O 258 54 9
t 290 58 13
t 52 100 click
t 170 100 hop! 0.2 s
t 275 100 calm again
t 160 148 One small act of yours,
t 160 166 one small happy answer from the button

Reduced motion ?
f 8 6 146 122 usual
g 18 90 50 28
g 44 66 50 28
a 78 36 64 34 Window
> 30 82 66 44
t 114 112 flies in
f 166 6 146 122 for Eva
l 171 44 Less movement
P 266 40 on
a 206 62 64 34 Window
t 239 116 is simply there
t 160 152 Flying things make some people dizzy.
t 160 170 The app reads this setting and keeps calm

Accent colour ?
b 60 6 200 122
z 72 16 60 10
z 212 16 36 10
z 72 36 70 60
z 154 40 94 8
z 154 54 80 8
z 154 68 88 8
s 154 92 94 26 Buy
t 160 152 One strong colour, kept for one thing.
t 160 170 Use it everywhere, and it helps nowhere

Information density ?
b 10 6 138 104
z 20 16 118 12
z 20 40 118 12
z 20 64 118 12
z 20 88 118 12
t 79 128 4 orders
a 172 6 138 104
z 178 11 61 5
z 243 11 61 5
z 178 19 61 5
z 243 19 61 5
z 178 27 61 5
z 243 27 61 5
z 178 35 61 5
z 243 35 61 5
z 178 43 61 5
z 243 43 61 5
z 178 51 61 5
z 243 51 61 5
z 178 59 61 5
z 243 59 61 5
z 178 67 61 5
z 243 67 61 5
z 178 75 61 5
z 243 75 61 5
z 178 83 61 5
z 243 83 61 5
z 178 91 61 5
z 243 91 61 5
z 178 99 61 5
z 243 99 61 5
t 241 128 24 orders
t 160 154 Same screen. An expert wants the right one,
t 160 172 a first-time visitor the left one

Alignment ?
b 10 6 134 118
z 34 20 70 14
z 20 44 90 8
z 20 56 80 8
r 50 82 60 26 Buy
-r 34 10 34 38
-r 20 40 20 68
-r 50 76 50 114
>a 150 64 172 64
b 178 6 134 118
z 198 20 70 14
z 198 44 90 8
z 198 56 80 8
s 198 82 60 26 Buy
-a 198 10 198 120
t 77 142 three left edges
t 245 142 one left edge
t 160 170 Everything starts at the same line

Serif ?
z 50 30 16 84
z 112 30 16 84
z 58 64 62 13
s 40 24 36 8
s 102 24 36 8
s 40 112 36 8
s 102 112 36 8
>a 176 40 142 29
>a 176 104 142 115
l 182 46 The ends of the
l 182 62 letter have
l 182 78 little feet
l 182 108 as in Times
t 160 164 Look for the feet: often used in books

Sans-serif ?
z 50 24 16 96
z 112 24 16 96
z 58 64 62 13
g 38 16 40 16
g 100 16 40 16
g 38 112 40 16
g 100 112 40 16
>a 178 40 144 26
>a 178 104 144 118
l 184 46 The ends are
l 184 62 cut clean:
l 184 78 no little feet
l 184 108 as in Arial
t 160 164 Simple strokes, as on road signs

Monospace ?
T 20 14 24,24,24,24,24 i,i,i,i,i|m,m,m,m,m|1,.,8,0,0
-a 140 8 140 86
t 80 104 same end
l 200 30 iiiii
l 200 52 mmmmm
l 200 74 1.800
t 226 104 usual letters
t 160 140 Every letter gets the same space,
t 160 158 the thin i as much as the wide m.
t 160 176 Code and columns line up

Font pairing
b 14 6 150 122
a 24 16 130 36 A title with^character
z 24 64 130 6
z 24 76 124 6
z 24 88 130 6
z 24 100 110 6
z 24 112 126 6
>a 200 34 160 34
l 206 30 one for titles:
l 206 46 decorated
> 200 90 160 90
l 206 86 one for text:
l 206 102 plain, quiet
t 160 152 Two kinds of letters that suit each other.
t 160 170 Look for a clear difference, not a fight

Widow ?
b 50 8 220 92
l 64 34 We bake our bread by hand
l 64 54 and we open at six every
a 58 62 38 24 day
g 100 62 162 24
t 181 78 empty
t 160 130 One lonely word on the last line.
t 160 150 Shorten the text a little,
t 160 168 or break the line earlier

Complementary colors ?
o 90 72 48
-a 48 96 132 48
o 90 24 8
o 132 48 8
o 132 96 8
o 90 120 8
O 48 96 8
o 48 48 8
t 118 18 red
t 164 48 orange
t 164 104 yellow
t 122 132 green
t 22 108 blue
t 20 48 violet
s 216 14 86 104
o 259 62 27 orange^face
t 160 156 Two colours from opposite sides
t 160 174 of the wheel make each other stronger

Neutral palette
b 20 16 62 50 chalk
b 90 16 62 50 sand
b 160 16 62 50 stone
z 230 16 62 50
t 261 45 slate
b 20 80 272 44
z 34 92 90 8
z 34 106 70 8
s 212 88 68 28 Buy
t 160 150 Quiet greys and near-greys for most
t 160 168 of the page. The one blue can shine

Gradient ?
-a 20 14 20 64
-a 34.3 14 34.3 64
-a 47.2 14 47.2 64
-a 58.9 14 58.9 64
-a 69.5 14 69.5 64
-a 79.3 14 79.3 64
-a 88.3 14 88.3 64
-a 96.6 14 96.6 64
-a 104.4 14 104.4 64
-a 111.6 14 111.6 64
-a 118.3 14 118.3 64
-a 124.6 14 124.6 64
-a 130.6 14 130.6 64
-a 136.2 14 136.2 64
-a 141.5 14 141.5 64
-a 146.5 14 146.5 64
-a 151.3 14 151.3 64
-a 155.8 14 155.8 64
-a 160.1 14 160.1 64
-a 164.2 14 164.2 64
-a 168.2 14 168.2 64
-a 172 14 172 64
-a 175.6 14 175.6 64
-a 179.1 14 179.1 64
-a 182.4 14 182.4 64
-a 185.6 14 185.6 64
-a 188.8 14 188.8 64
-a 191.8 14 191.8 64
-a 194.7 14 194.7 64
-a 197.5 14 197.5 64
-a 200.2 14 200.2 64
-a 202.8 14 202.8 64
-a 205.4 14 205.4 64
-a 207.9 14 207.9 64
-a 210.3 14 210.3 64
-a 212.7 14 212.7 64
-a 215 14 215 64
-a 217.2 14 217.2 64
-a 219.4 14 219.4 64
-a 221.6 14 221.6 64
-a 223.7 14 223.7 64
-a 225.7 14 225.7 64
-a 227.7 14 227.7 64
-a 229.7 14 229.7 64
-a 231.6 14 231.6 64
-a 233.5 14 233.5 64
-a 235.3 14 235.3 64
-a 237.1 14 237.1 64
-a 238.9 14 238.9 64
-a 240.7 14 240.7 64
-a 242.4 14 242.4 64
-a 244.1 14 244.1 64
-a 245.8 14 245.8 64
-a 247.4 14 247.4 64
-a 249.1 14 249.1 64
-a 250.7 14 250.7 64
-a 252.3 14 252.3 64
-a 253.8 14 253.8 64
-a 255.4 14 255.4 64
-a 256.9 14 256.9 64
-a 258.4 14 258.4 64
-a 259.9 14 259.9 64
-a 261.4 14 261.4 64
-a 262.9 14 262.9 64
-a 264.3 14 264.3 64
-a 265.7 14 265.7 64
-a 267.2 14 267.2 64
-a 268.6 14 268.6 64
-a 270 14 270 64
-a 271.4 14 271.4 64
-a 272.8 14 272.8 64
-a 274.2 14 274.2 64
-a 275.5 14 275.5 64
-a 276.9 14 276.9 64
-a 278.2 14 278.2 64
-a 279.6 14 279.6 64
-a 280.9 14 280.9 64
-a 282.3 14 282.3 64
-a 283.6 14 283.6 64
-a 284.9 14 284.9 64
-a 286.2 14 286.2 64
-a 287.6 14 287.6 64
-a 288.9 14 288.9 64
-a 290.2 14 290.2 64
-a 291.5 14 291.5 64
-a 292.8 14 292.8 64
-a 294.1 14 294.1 64
-a 295.4 14 295.4 64
-a 296.7 14 296.7 64
-a 298 14 298 64
-a 299.3 14 299.3 64
t 34 82 white
t 286 82 blue
b 90 96 70 26
s 160 96 70 26
t 262 114 not this
t 160 148 One colour slowly becomes another.
t 160 166 You cannot say where it changes

Dark mode
b 34 8 100 112
l 46 30 10:00
l 46 56 White page,
l 46 72 black letters
z 46 86 76 8
z 46 100 60 8
P 139 64 on
a 186 8 100 112 Imagine^this black,^letters white
t 236 138 22:00
t 160 158 Look for a nearly black background
t 160 175 that does not hurt your eyes at night

Skeuomorphism ?
b 20 6 116 122
o 32 14 4
o 45 14 4
o 58 14 4
o 71 14 4
o 84 14 4
o 97 14 4
o 110 14 4
o 123 14 4
- 20 42 136 42
- 20 60 136 60
- 20 78 136 78
- 20 96 136 96
-r 38 24 38 128
l 44 56 buy milk
l 44 74 call Eva
b 184 6 116 122
z 194 16 60 10
k 194 42 on
l 216 53 buy milk
k 194 68 off
l 216 79 call Eva
t 78 146 rings and paper
t 242 146 just an app
t 160 172 The left app pretends to be a real thing

Glassmorphism ?
O 62 38 30
O 262 98 28
O 244 26 14
b 62 26 196 78
z 64 32 24 32
z 236 74 20 28
z 236 28 18 10
l 104 60 21 degrees, sunny
l 104 80 Brno
t 160 144 A half see-through panel, like a bathroom
t 160 162 window: behind it you see only soft spots

Brutalism ?
- 50 6 270 6
- 50 128 270 128
- 50 6 50 128
- 270 6 270 128
- 51 7 269 7
- 51 127 269 127
- 51 6 51 128
- 269 6 269 128
- 52 8 268 8
- 52 126 268 126
- 52 6 52 128
- 268 6 268 128
- 53 9 267 9
- 53 125 267 125
- 53 6 53 128
- 267 6 267 128
- 54 10 266 10
- 54 124 266 124
- 54 6 54 128
- 266 6 266 128
- 50 6 270 6
- 50 40 270 40
- 50 6 50 40
- 270 6 270 40
- 51 7 269 7
- 51 39 269 39
- 51 6 51 40
- 269 6 269 40
- 52 8 268 8
- 52 38 268 38
- 52 6 52 40
- 268 6 268 40
- 53 9 267 9
- 53 37 267 37
- 53 6 53 40
- 267 6 267 40
l 64 28 WE SELL CHAIRS.
l 64 60 chair 1, 900 CZK
l 64 78 chair 2, 700 CZK
l 64 112 order here
- 64 115 122 115
- 170 56 254 56
- 170 110 254 110
- 170 56 170 110
- 254 56 254 110
- 171 57 253 57
- 171 109 253 109
- 171 56 171 110
- 253 56 253 110
- 172 58 252 58
- 172 108 252 108
- 172 56 172 110
- 252 56 252 110
- 173 59 251 59
- 173 107 251 107
- 173 56 173 110
- 251 56 251 110
t 212 88 PHOTO
t 160 152 Thick lines, plain letters, no decoration.
t 160 170 Rough on purpose, like bare concrete

Minimalism ?
b 10 6 134 118
z 18 14 118 14
z 18 34 36 40
z 60 34 36 40
z 102 34 34 40
r 18 80 56 20 Sale!
r 80 80 56 20 New!
z 18 106 118 12
>a 150 64 172 64
b 178 6 134 118
l 222 58 A chair.
s 215 70 60 24 Buy
t 160 150 Take things away until only
t 160 168 the needed ones stay

Editorial layout ?
b 40 4 240 134
a 50 12 220 24 THE LAST BAKER OF BRNO
z 50 42 146 50
t 123 71 one wide photo
b 50 98 22 32 I
z 78 100 54 5
z 78 110 54 5
z 78 120 54 5
z 142 100 54 5
z 142 110 54 5
z 142 120 54 5
l 206 58 "I get up
l 206 74 at two."
- 206 84 268 84
z 206 100 62 5
z 206 110 62 5
z 206 120 62 5
t 160 158 A web page that looks like a page
t 160 175 from a good magazine

Bento grid ?
a 50 6 106 78 Big news
b 162 6 50 36 2x
b 218 6 52 36 18 h
b 162 48 108 36 New camera
b 50 90 50 36 5G
b 106 90 106 36 Colours
b 218 90 52 36 Price
t 160 152 Boxes of different sizes fill one
t 160 170 rectangle, like food in a lunch box

Above the fold ?
a 70 4 140 74
z 80 12 44 46
l 132 24 Chair
l 132 42 490 CZK
s 132 50 60 22 Buy
g 70 84 140 54
z 80 94 120 8
z 80 108 120 8
z 80 122 90 8
-a 40 81 240 81
t 264 44 seen^at once
t 264 112 only if^you scroll
t 160 158 The screen ends at the blue line.
t 160 175 Put the price where nobody has to scroll

Iconography ?
t 38 38 mixed
O 96 30 11
- 104 38 114 48
b 140 18 34 24
- 140 20 157 32
- 174 20 157 32
s 206 28 28 18
s 212 16 16 14
r 262 16 30 30 !
t 38 96 one family
o 96 87 10
- 103 94 111 102
b 138 77 34 24
- 139 80 155 91
- 171 80 155 91
b 204 86 28 16
- 200 88 218 74
- 218 74 236 88
o 277 82 7
b 264 91 26 12
t 160 146 All small pictures drawn by the same rules:
t 160 164 same line, same size, same corners

Baseline alignment ?
- 26 36 26 92
- 27 36 27 92
- 28 36 28 92
- 29 36 29 92
- 30 36 30 92
- 31 36 31 92
- 32 36 32 92
- 33 36 33 92
o 66 64 28
o 66 64 27
o 66 64 26
o 66 64 25
o 66 64 24
o 66 64 23
o 66 64 22
o 66 64 21
tr 114 50 km
-r 104 53 126 53
- 20 93 130 93
t 76 118 floats too high
>a 144 64 168 64
- 186 36 186 92
- 187 36 187 92
- 188 36 188 92
- 189 36 189 92
- 190 36 190 92
- 191 36 191 92
- 192 36 192 92
- 193 36 193 92
o 226 64 28
o 226 64 27
o 226 64 26
o 226 64 25
o 226 64 24
o 226 64 23
o 226 64 22
o 226 64 21
l 264 92 km
-a 180 93 300 93
t 240 118 stands on the line
t 160 152 Big and small letters stand
t 160 170 on the same floor

Visual weight ?
- 60 86 260 86
- 160 86 148 112
- 160 86 172 112
- 148 112 172 112
O 84 74 12
b 192 18 66 67
t 84 112 small, but^strong colour
t 238 112 large,^but pale
t 160 154 Both pull your eye equally,
t 160 172 so the page does not lean to one side

Mood board ?
b 14 4 292 124
z 26 18 66 46
t 59 45 linen
b 104 14 80 60
O 164 32 8
- 104 72 132 44
- 132 44 158 72
- 146 58 160 46
- 160 46 184 72
s 198 18 40 30
a 238 18 40 30
b 198 48 40 26
z 238 48 40 26
b 30 78 60 36 "calm"
b 106 84 76 34 old wood
b 200 84 78 34 sea wind
O 59 17 3
O 144 14 3
O 238 17 3
O 60 78 3
O 144 84 3
O 239 84 3
t 160 150 Photos, cloth and paint pinned together.
t 160 168 Nothing is designed yet, only the feeling

Style guide ?
f 30 4 260 128 How we do things, page 4
l 42 44 Our blue
s 110 32 34 18
l 154 44 only for buttons
l 42 70 Dates
l 110 70 3 May 2026
tr 230 70 not 3/5/26
l 42 96 We write
l 110 96 "you"
tr 220 96 not "the user"
l 42 122 Corners
b 110 108 34 18
l 154 122 always round
t 160 154 Three designers, one book of rules:
t 160 172 the result looks like the work of one

Pivot table ?
T 6 8 44,44,32 month,city,sold|Jan,Brno,5|Jan,Praha,3|Feb,Brno,4|Feb,Praha,6|Jan,Brno,2
>a 129 72 147 72
T 150 30 38,42,46,38 ,Brno,Praha,all|Jan,*7,*3,10|Feb,*4,*6,10|all,11,9,20
t 232 22 months down, cities across
t 160 160 A long list folds into a small table of sums

Cohort analysis ?
T 20 8 82,48,48,48,48 joined in,start,+1 m,+2 m,+3 m|January,100%,*60%,*45%,*40%|February,100%,*65%,*50%,|March,100%,*80%,,
t 160 118 still here after 1, 2, 3 months
t 160 146 Each row is a group that started together.
t 160 164 After one month, March did best

Baseline ?
b 40 54 36 60 120
b 86 55 36 59 118
b 132 53 36 61 122
b 206 14 40 100 200
-a 24 54 270 54
t 294 58 120
t 104 132 usual weeks
t 226 132 campaign
t 160 156 200 orders: is it a lot? First you need
t 160 174 the usual number. Then you see: 80 more

Sensitivity analysis ?
t 160 14 profit is 200. Change one thing by 10 %:
l 14 40 price
s 100 26 200 20 100 to 300
l 14 66 cost per piece
a 140 52 120 20 140 to 260
l 14 92 pieces sold
a 160 78 80 20 160 to 240
l 14 118 rent
b 180 104 40 20
t 262 118 180 to 220
t 160 148 Turn one knob at a time.
t 160 166 The longest bar is the one to worry about

Key performance indicator ?
f 6 4 196 128 the restaurant watches
l 16 42 full tables
l 146 42 32 of 40
z 16 48 176 8
s 16 48 141 8
l 16 78 guests who return
l 146 78 27 of 30
z 16 84 176 8
s 16 84 158 8
l 16 114 orders on time
l 146 114 90 of 95
z 16 120 176 8
s 16 120 167 8
f 214 4 100 128 not these
l 226 50 cups washed
l 226 76 emails sent
l 226 102 lamps on
t 160 154 A few chosen numbers, each with a goal.
t 160 172 They tell you if the business is doing well

Vanity metric ?
- 30 10 30 116
- 30 116 220 116
- 30 108 70 96
- 70 96 110 74
- 110 74 150 48
- 150 48 200 16
-r 30 114 70 113
-r 70 113 110 114
-r 110 114 150 113
-r 150 113 200 113
t 262 22 100,000^followers
tr 256 112 3 orders
t 160 148 The big number feels great.
t 160 166 It pays for nothing

North star metric ?
-a 160 4 167.4 23.8
-a 167.4 23.8 188.5 24.7
-a 188.5 24.7 172 37.9
-a 172 37.9 177.6 58.3
-a 177.6 58.3 160 46.6
-a 160 46.6 142.4 58.3
-a 142.4 58.3 148 37.9
-a 148 37.9 131.5 24.7
-a 131.5 24.7 152.6 23.8
-a 152.6 23.8 160 4
l 200 32 messages sent
l 200 48 per day
b 14 92 66 30 Design
b 90 92 66 30 Sales
b 166 92 66 30 Support
b 242 92 66 30 Code
>a 60 88 132 54
>a 128 88 148 64
>a 194 88 172 64
>a 260 88 190 56
t 160 148 A chat app has a hundred numbers.
t 160 166 All teams steer by this single one

Year over year ?
b 24 34 50 80 400
t 49 130 Dec 2025
g 96 100 20 14
g 122 92 20 22
g 148 84 20 30
g 174 72 20 42
t 146 130 the months between
a 226 22 50 92 460
t 251 130 Dec 2026
>a 78 26 220 16
t 148 44 +15 %
t 160 154 December against last December,
t 160 172 not against November: toys sell at Christmas

Distribution ?
-a 10 100 10 94
-a 10 94 22 94
-a 22 94 22 100
-a 22 100 22 84
-a 22 84 34 84
-a 34 84 34 100
-a 34 100 34 62
-a 34 62 46 62
-a 46 62 46 100
-a 46 100 46 34
-a 46 34 58 34
-a 58 34 58 100
-a 58 100 58 62
-a 58 62 70 62
-a 70 62 70 100
-a 70 100 70 84
-a 70 84 82 84
-a 82 84 82 100
-a 82 100 82 94
-a 82 94 94 94
-a 94 94 94 100
-a 10 100 94 100
-a 118 100 118 80
-a 118 80 130 80
-a 130 80 130 100
-a 130 100 130 44
-a 130 44 142 44
-a 142 44 142 100
-a 142 100 142 76
-a 142 76 154 76
-a 154 76 154 100
-a 154 100 154 94
-a 154 94 166 94
-a 166 94 166 100
-a 166 100 166 76
-a 166 76 178 76
-a 178 76 178 100
-a 178 100 178 44
-a 178 44 190 44
-a 190 44 190 100
-a 190 100 190 80
-a 190 80 202 80
-a 202 80 202 100
-a 118 100 202 100
-a 226 100 226 32
-a 226 32 238 32
-a 238 32 238 100
-a 238 100 238 58
-a 238 58 250 58
-a 250 58 250 100
-a 250 100 250 74
-a 250 74 262 74
-a 262 74 262 100
-a 262 100 262 84
-a 262 84 274 84
-a 274 84 274 100
-a 274 100 274 90
-a 274 90 286 90
-a 286 90 286 100
-a 286 100 286 93
-a 286 93 298 93
-a 298 93 298 100
-a 298 100 298 95
-a 298 95 310 95
-a 310 95 310 100
-a 226 100 310 100
t 52 118 one peak
t 160 118 two groups
t 268 118 long tail
t 160 148 How many are low, how many middle,
t 160 166 how many high? An average hides this

Confidence interval ?
- 20 80 300 80
- 40 76 40 84
- 280 76 280 84
t 40 100 15%
t 280 100 33%
a 120 68 80 24
O 160 80 5
t 160 56 poll says 24%
t 120 112 21%
t 200 112 27%
t 160 146 We asked 1,000 people, not everybody.
t 160 164 The truth is probably in the blue part

Statistical significance ?
- 20 109.8 27.1 109.5
- 27.1 109.5 34.3 108.8
- 34.3 108.8 41.4 107.3
- 41.4 107.3 48.6 104.7
- 48.6 104.7 55.7 100.3
- 55.7 100.3 62.9 93.4
- 62.9 93.4 70 83.7
- 70 83.7 77.1 71.3
- 77.1 71.3 84.3 57.3
- 84.3 57.3 91.4 43.4
- 91.4 43.4 98.6 31.9
- 98.6 31.9 105.7 25.2
- 105.7 25.2 112.9 24.5
- 112.9 24.5 120 30.1
- 120 30.1 127.1 40.8
- 127.1 40.8 134.3 54.4
- 134.3 54.4 141.4 68.6
- 141.4 68.6 148.6 81.4
- 148.6 81.4 155.7 91.7
- 155.7 91.7 162.9 99.1
- 162.9 99.1 170 104
- 170 104 177.1 106.9
- 177.1 106.9 184.3 108.5
- 184.3 108.5 191.4 109.4
- 191.4 109.4 198.6 109.7
- 198.6 109.7 205.7 109.9
- 205.7 109.9 212.9 110
- 212.9 110 220 110
- 20 110 300 110
t 110 88 what pure^luck gives
O 258 110 6
>a 258 66 258 100
t 258 38 your result:^75 heads
t 110 128 50 heads
t 160 154 100 throws of a coin. This is too far out
t 160 172 to be only luck. The coin looks crooked

Forecast ?
- 30 8 30 112
- 30 112 300 112
- 50 92 110 78
- 110 78 170 62
O 50 92 3
O 110 78 3
O 170 62 3
~a 170 62 246 47
~ 170 62 246 22
~ 170 62 246 62
- 186 10 186 112
t 50 84 200
t 110 69 220
t 162 53 240
t 52 130 2024
t 112 130 2025
t 164 130 2026
t 240 130 2027
t 282 46 about^260
t 160 156 Three summers of ice cream sales tell you
t 160 174 roughly how much to order for the next one

Segmentation ?
o 58 58 46
o 160 58 46
o 262 58 46
O 40 44 4
O 60 36 4
O 76 52 4
O 48 66 4
O 66 74 4
O 56 54 4
O 82 68 4
O 36 60 4
o 142 42 4
o 160 34 4
o 178 46 4
o 150 62 4
o 170 66 4
o 160 78 4
o 140 72 4
z 242 36 8 8
z 260 28 8 8
z 274 44 8 8
z 246 58 8 8
z 266 62 8 8
z 254 76 8 8
z 280 68 8 8
t 58 122 morning coffee
t 160 122 office lunch
t 262 122 weekend families
t 160 152 One crowd of customers, split into groups
t 160 170 that behave alike. Each gets its own offer

Confounding variable ?
a 116 6 88 34 hot weather
>a 130 44 76 76
>a 190 44 244 76
b 14 80 104 34 more ice cream
b 202 80 104 34 more drownings
~r 122 97 198 97
tr 160 88 cause?
t 160 146 Ice cream drowns nobody.
t 160 164 A third thing pushes both numbers up

Missing data ?
T 12 8 56,44 name,age|Eva,34|Petr,!|Jana,28|Jan,51|Luis,!|Nils,45
- 146 14 146 112
- 146 112 306 112
- 146 80 164 70
- 164 70 182 76
- 254 60 272 66
- 272 66 300 50
r 186 24 64 84 ?
t 218 140 3 to 9 May:^broken sensor
t 160 176 Holes: nobody wrote the value down

Data cleaning ?
T 14 10 68,64 city,date|!Praha_,3 May|!PRAHA,!3/5/26|!Prague,!2026-5-3|Brno,4 May
>a 150 64 174 64
T 178 10 68,60 city,date|*Praha,3 May|*Praha,*3 May|*Praha,*3 May|Brno,4 May
t 160 146 Three spellings were one city.
t 160 164 Repair first, count later

Data dictionary ?
T 10 8 60,164,76 column,what it means,values|*STAT_2,is the order paid?,0 or 1|*D7,days since last order,0 to 999|*CTY,country of the customer,CZ; SK|*AMT,price with tax,CZK
t 160 146 Nobody has to guess what STAT_2 is.
t 160 164 One line of explanation for each column

Dashboard ?
b 30 4 260 128
b 38 12 76 40 orders^212
b 122 12 76 40 income^84,000
r 206 12 76 40 returns^19
b 38 60 118 64
s 48 98 12 20
s 66 88 12 30
s 84 94 12 24
s 102 78 12 40
s 120 70 12 48
b 164 60 118 64
-a 172 112 192 100
-a 192 100 212 104
-a 212 104 232 86
-a 232 86 252 90
-a 252 90 274 72
t 160 154 All main numbers on one screen,
t 160 172 like the speed and fuel in a car

Bar chart ?
s 40 12 24 100
s 73 28 24 84
s 106 40 24 72
s 139 52 24 60
s 172 60 24 52
s 205 72 24 40
s 238 82 24 30
s 271 94 24 18
- 32 8 32 112
- 32 112 304 112
t 52 130 A
t 85 130 B
t 118 130 C
t 151 130 D
t 184 130 E
t 217 130 F
t 250 130 G
t 283 130 H
t 160 152 Eight shops side by side.
t 160 170 The tallest one sold the most

Line chart ?
- 40 8 40 112
- 40 112 304 112
t 20 32 39
t 20 104 36
-a 60 98 98 70
-a 98 70 136 28
-a 136 28 174 36
-a 174 36 212 60
-a 212 60 250 86
-a 250 86 288 98
O 60 98 3
O 98 70 3
O 136 28 3
O 174 36 3
O 212 60 3
O 250 86 3
O 288 98 3
t 60 130 Mo
t 98 130 Tu
t 136 130 We
t 174 130 Th
t 212 130 Fr
t 250 130 Sa
t 288 130 Su
t 160 152 One patient's temperature over a week.
t 160 170 You see it climb and fall in time

Scatter plot ?
- 40 8 40 118
- 40 118 300 118
O 62 104 3.5
O 78 96 3.5
O 90 102 3.5
O 104 86 3.5
O 112 94 3.5
O 128 78 3.5
O 134 90 3.5
O 148 70 3.5
O 160 80 3.5
O 168 62 3.5
O 182 68 3.5
O 190 52 3.5
O 204 60 3.5
O 214 44 3.5
O 230 50 3.5
O 240 34 3.5
O 256 40 3.5
O 270 24 3.5
O 200 78 3.5
O 120 68 3.5
t 20 24 kg
t 288 134 cm
t 160 154 Each dot is one person: height and weight.
t 160 172 Taller people are usually heavier

Causal inference ?
- 30 8 30 116
- 30 116 300 116
- 34 36 60 30
- 60 30 86 38
- 86 38 112 32
- 112 32 138 34
-a 138 34 166 66
-a 166 66 194 78
-a 194 78 222 76
-a 222 76 250 80
~ 138 34 252 34
-r 138 10 138 116
t 84 18 accidents
tr 172 108 new law
t 198 22 without the law?
>a 268 38 268 76
t 294 62 effect
t 160 142 Did the law really make the number fall?
t 160 162 No experiment, only careful work with old data.

Grain ?
t 62 18 1 row = 1 receipt
T 10 28 56,48 receipt,paid|*7,*50|8,30
t 230 18 1 row = 1 thing bought
T 146 28 56,60,48 receipt,item,paid|*7,*roll,*10|7,milk,40|8,bread,30
t 160 140 Same shop, same day, two tables.
t 160 158 Always ask what one row stands for,
t 160 176 or you will count receipts wrong

Level of detail ?
o 62 66 46
- 77 66 75.5 86
- 75.5 86 71.4 102
- 71.4 102 65.3 110.8
- 65.3 110.8 58.7 110.8
- 58.7 110.8 52.6 102
- 52.6 102 48.5 86
- 48.5 86 47 66
- 47 66 48.5 46
- 48.5 46 52.6 30
- 52.6 30 58.7 21.2
- 58.7 21.2 65.3 21.2
- 65.3 21.2 71.4 30
- 71.4 30 75.5 46
- 75.5 46 77 66
- 95 66 91.7 86
- 91.7 86 82.6 102
- 82.6 102 69.3 110.8
- 69.3 110.8 54.7 110.8
- 54.7 110.8 41.4 102
- 41.4 102 32.3 86
- 32.3 86 29 66
- 29 66 32.3 46
- 32.3 46 41.4 30
- 41.4 30 54.7 21.2
- 54.7 21.2 69.3 21.2
- 69.3 21.2 82.6 30
- 82.6 30 91.7 46
- 91.7 46 95 66
- 62 20 62 112
- 29 34 95 34
- 18.9 50 105.1 50
- 16 66 108 66
- 18.9 82 105.1 82
- 29 98 95 98
-a 207.7 77.5 191.5 93.7
-a 191.5 93.7 168.5 93.7
-a 168.5 93.7 152.3 77.5
-a 152.3 77.5 152.3 54.5
-a 152.3 54.5 168.5 38.3
-a 168.5 38.3 191.5 38.3
-a 191.5 38.3 207.7 54.5
-a 207.7 54.5 207.7 77.5
-a 180 66 207.7 77.5
-a 180 66 191.5 93.7
-a 180 66 168.5 93.7
-a 180 66 152.3 77.5
-a 180 66 152.3 54.5
-a 180 66 168.5 38.3
-a 180 66 191.5 38.3
-a 180 66 207.7 54.5
-a 288 66 274 80
-a 274 80 260 66
-a 260 66 274 52
-a 274 52 288 66
-a 260 66 288 66
t 62 132 near: 5,000 faces
t 180 132 far: 500
t 274 132 very far: 8
t 160 164 One ball. Far away, nobody can count its corners

Draw call ?
a 10 16 74 116 CPU
b 236 16 74 116 GPU
>a 88 34 232 34 draw tree 1
>a 88 56 232 56 draw tree 2
>a 88 78 232 78 draw tree 3
>a 88 100 232 100 draw tree 4
>a 88 122 232 122 ... 2,000 times
t 160 154 Every arrow is one order. Two thousand small
t 160 171 orders to draw keep the CPU busy

Shader ?
f 8 14 138 104 Runs on the GPU
l 20 52 for every pixel:
l 32 70 color = blue
l 32 88 + wave(x, time)
>a 150 66 178 66
b 184 14 128 104
-a 188 26 193 26.6
-a 193 26.6 198 28.5
-a 198 28.5 203 31
-a 203 31 208 33.1
-a 208 33.1 213 34
-a 213 34 218 33.4
-a 218 33.4 223 31.6
-a 223 31.6 228 29.1
-a 228 29.1 233 27
-a 233 27 238 26
-a 238 26 243 26.5
-a 243 26.5 248 28.4
-a 248 28.4 253 30.8
-a 253 30.8 258 33
-a 258 33 263 34
-a 263 34 268 33.5
-a 268 33.5 273 31.7
-a 273 31.7 278 29.2
-a 278 29.2 283 27.1
-a 283 27.1 288 26
-a 288 26 293 26.5
-a 293 26.5 298 28.3
-a 298 28.3 303 30.7
-a 303 30.7 308 32.9
-a 188 43.1 193 45.5
-a 193 45.5 198 47.7
-a 198 47.7 203 48.9
-a 203 48.9 208 48.6
-a 208 48.6 213 47
-a 213 47 218 44.6
-a 218 44.6 223 42.3
-a 223 42.3 228 41.1
-a 228 41.1 233 41.3
-a 233 41.3 238 42.9
-a 238 42.9 243 45.3
-a 243 45.3 248 47.6
-a 248 47.6 253 48.9
-a 253 48.9 258 48.7
-a 258 48.7 263 47.1
-a 263 47.1 268 44.7
-a 268 44.7 273 42.4
-a 273 42.4 278 41.1
-a 278 41.1 283 41.3
-a 283 41.3 288 42.8
-a 288 42.8 293 45.2
-a 293 45.2 298 47.5
-a 298 47.5 303 48.9
-a 303 48.9 308 48.8
-a 188 62.3 193 63.8
-a 193 63.8 198 63.8
-a 198 63.8 203 62.4
-a 203 62.4 208 60.1
-a 208 60.1 213 57.7
-a 213 57.7 218 56.2
-a 218 56.2 223 56.2
-a 223 56.2 228 57.5
-a 228 57.5 233 59.8
-a 233 59.8 238 62.2
-a 238 62.2 243 63.7
-a 243 63.7 248 63.9
-a 248 63.9 253 62.5
-a 253 62.5 258 60.2
-a 258 60.2 263 57.8
-a 263 57.8 268 56.3
-a 268 56.3 273 56.1
-a 273 56.1 278 57.4
-a 278 57.4 283 59.7
-a 283 59.7 288 62.1
-a 288 62.1 293 63.7
-a 293 63.7 298 63.9
-a 298 63.9 303 62.6
-a 303 62.6 308 60.4
-a 188 78.9 193 77.8
-a 193 77.8 198 75.6
-a 198 75.6 203 73.2
-a 203 73.2 208 71.4
-a 208 71.4 213 71
-a 213 71 218 72.2
-a 218 72.2 223 74.3
-a 223 74.3 228 76.8
-a 228 76.8 233 78.5
-a 233 78.5 238 79
-a 238 79 243 77.9
-a 243 77.9 248 75.7
-a 248 75.7 253 73.3
-a 253 73.3 258 71.5
-a 258 71.5 263 71
-a 263 71 268 72.1
-a 268 72.1 273 74.2
-a 273 74.2 278 76.7
-a 278 76.7 283 78.5
-a 283 78.5 288 79
-a 288 79 293 78
-a 293 78 298 75.9
-a 298 75.9 303 73.4
-a 303 73.4 308 71.6
-a 188 91.1 193 88.6
-a 193 88.6 198 86.7
-a 198 86.7 203 86
-a 203 86 208 86.8
-a 208 86.8 213 88.9
-a 213 88.9 218 91.3
-a 218 91.3 223 93.3
-a 223 93.3 228 94
-a 228 94 233 93.2
-a 233 93.2 238 91.2
-a 238 91.2 243 88.8
-a 243 88.8 248 86.8
-a 248 86.8 253 86
-a 253 86 258 86.7
-a 258 86.7 263 88.7
-a 263 88.7 268 91.2
-a 268 91.2 273 93.2
-a 273 93.2 278 94
-a 278 94 283 93.3
-a 283 93.3 288 91.3
-a 288 91.3 293 88.9
-a 293 88.9 298 86.8
-a 298 86.8 303 86
-a 303 86 308 86.7
-a 188 102 193 101
-a 193 101 198 101.5
-a 198 101.5 203 103.4
-a 203 103.4 208 105.8
-a 208 105.8 213 108
-a 213 108 218 109
-a 218 109 223 108.5
-a 223 108.5 228 106.7
-a 228 106.7 233 104.2
-a 233 104.2 238 102.1
-a 238 102.1 243 101
-a 243 101 248 101.5
-a 248 101.5 253 103.3
-a 253 103.3 258 105.7
-a 258 105.7 263 107.9
-a 263 107.9 268 109
-a 268 109 273 108.5
-a 273 108.5 278 106.8
-a 278 106.8 283 104.4
-a 283 104.4 288 102.2
-a 288 102.2 293 101.1
-a 293 101.1 298 101.4
-a 298 101.4 303 103.1
-a 303 103.1 308 105.6
t 160 144 Nobody drew this water. A tiny program
t 160 162 colours each pixel, again in every frame

Art direction ?
a 8 14 122 112 Rules for all:^thin blue lines,^round corners,^one dot of blue,^no shadows
>a 134 70 154 70
a 162 70 44 50
a 178 94 12 26
O 184 82 4
a 218 40 34 50
a 231 90 8 30
O 235 64 4
a 266 58 36 32
a 268 94 32 26
O 284 74 4
t 184 138 house
t 235 138 tree
t 284 138 robot
t 160 166 Three things, clearly from one game

PBR material ?
f 8 10 106 106 One gold
l 20 48 metal: 100 %
l 20 70 polish: 80 %
l 20 92 colour: gold
>a 118 64 136 64
o 168 64 28
-a 186 42.6 186 85.4
-a 190 46.7 190 81.3
-a 194 53.6 194 74.4
O 160 52 7
t 168 112 noon
o 228 64 28
-a 204 49.6 204 78.4
-a 208 44.4 208 83.6
-a 212 41 212 87
-a 216 38.7 216 89.3
-a 220 37.2 220 90.8
-a 224 36.3 224 91.7
O 240 68 4
t 228 112 candle
o 288 64 28
-a 264 49.6 264 78.4
-a 268 44.4 268 83.6
-a 272 41 272 87
-a 276 38.7 276 89.3
-a 280 37.2 280 90.8
-a 284 36.3 284 91.7
-a 288 36 288 92
-a 292 36.3 292 91.7
-a 296 37.2 296 90.8
-a 300 38.7 300 89.3
-a 304 41 304 87
-a 308 44.4 308 83.6
-a 312 49.6 312 78.4
O 284 44 2
t 288 112 night
t 160 144 Described by how the real stuff behaves,
t 160 162 so it looks like gold in any light

Roughness ?
o 56 52 38
t 56 108 0
t 56 124 like a mirror
o 160 52 38
t 160 108 0.5
t 160 124 like plastic
o 264 52 38
t 264 108 1
t 264 124 like chalk
-a 32 26 56 26
-a 56 26 56 50
-a 56 50 32 50
-a 32 50 32 26
-a 44 26 44 50
-a 32 38 56 38
-a 33 27 55 27
-a 55 27 55 49
-a 55 49 33 49
-a 33 49 33 27
-a 44 27 44 49
-a 33 38 55 38
-a 155 42 154.5 44.2
-a 154.5 44.2 153.1 45.9
-a 153.1 45.9 151.1 46.9
-a 151.1 46.9 148.9 46.9
-a 148.9 46.9 146.9 45.9
-a 146.9 45.9 145.5 44.2
-a 145.5 44.2 145 42
-a 145 42 145.5 39.8
-a 145.5 39.8 146.9 38.1
-a 146.9 38.1 148.9 37.1
-a 148.9 37.1 151.1 37.1
-a 151.1 37.1 153.1 38.1
-a 153.1 38.1 154.5 39.8
-a 154.5 39.8 155 42
-a 159 42 158.1 45.9
-a 158.1 45.9 155.6 49
-a 155.6 49 152 50.8
-a 152 50.8 148 50.8
-a 148 50.8 144.4 49
-a 144.4 49 141.9 45.9
-a 141.9 45.9 141 42
-a 141 42 141.9 38.1
-a 141.9 38.1 144.4 35
-a 144.4 35 148 33.2
-a 148 33.2 152 33.2
-a 152 33.2 155.6 35
-a 155.6 35 158.1 38.1
-a 158.1 38.1 159 42
-a 163 42 161.7 47.6
-a 161.7 47.6 158.1 52.2
-a 158.1 52.2 152.9 54.7
-a 152.9 54.7 147.1 54.7
-a 147.1 54.7 141.9 52.2
-a 141.9 52.2 138.3 47.6
-a 138.3 47.6 137 42
-a 137 42 138.3 36.4
-a 138.3 36.4 141.9 31.8
-a 141.9 31.8 147.1 29.3
-a 147.1 29.3 152.9 29.3
-a 152.9 29.3 158.1 31.8
-a 158.1 31.8 161.7 36.4
-a 161.7 36.4 163 42
-a 167 42 165.3 49.4
-a 165.3 49.4 160.6 55.3
-a 160.6 55.3 153.8 58.6
-a 153.8 58.6 146.2 58.6
-a 146.2 58.6 139.4 55.3
-a 139.4 55.3 134.7 49.4
-a 134.7 49.4 133 42
-a 133 42 134.7 34.6
-a 134.7 34.6 139.4 28.7
-a 139.4 28.7 146.2 25.4
-a 146.2 25.4 153.8 25.4
-a 153.8 25.4 160.6 28.7
-a 160.6 28.7 165.3 34.6
-a 165.3 34.6 167 42
t 160 148 The same window shines on all three balls.
t 160 166 How sharp is its reflection?

Albedo ?
O 74 60 42
- 78 19.2 78 100.8 
- 84 20.2 84 99.8 
- 89 21.8 89 98.2 
- 94 24.2 94 95.8 
- 98 26.8 98 93.2 
- 102 30.1 102 89.9 
- 105 33.2 105 86.8 
- 108 37.1 108 82.9 
- 111 42.3 111 77.7 
o 56 44 8
> 128 60 188 60 light off
O 240 60 42
t 74 122 in the game:^shine and shadow
t 240 122 only the paint,^the same everywhere
t 160 166 What colour is it, whatever the light?

Light baking ?
f 6 10 98 108 Once, for 2 h
O 26 44 8
b 48 66 22 34
- 12 100 98 100
-a 70 100 96 100
-a 70 100 74 106
-a 74 100 78 106
-a 78 100 82 106
-a 82 100 86 106
-a 86 100 90 106
-a 90 100 94 106
-a 32 49 44 60
-a 35 42 60 58
>a 108 64 122 64
a 126 10 74 108
l 137 32 saved as
l 137 47 a picture
-a 140 102 152 62
-a 145 102 156 62
-a 150 102 160 62
-a 155 102 164 62
-a 160 102 168 62
-a 165 102 172 62
-a 170 102 176 62
-a 175 102 180 62
-a 180 102 184 62
> 204 64 218 64
f 222 10 92 108 In the game
o 296 44 8
b 252 66 22 34
- 228 100 308 100
-a 274 100 300 100
-a 274 100 278 106
-a 278 100 282 106
-a 282 100 286 106
-a 286 100 290 106
-a 290 100 294 106
-a 294 100 298 106
t 160 142 Worked out one time, then only shown.
t 160 160 Move the lamp: the old shadow stays

Shadow acne ?
O 30 26 12
-a 46.4 30.4 55.1 32.7
-a 42 38 48.4 44.4
-a 34.4 42.4 36.7 51.1
- 80 60 300 60
- 300 60 250 130
- 250 130 30 130
- 30 130 80 60
-r 88 62 39 128
-r 90 62 41 128
-r 100.5 62 51.5 128
-r 102.5 62 53.5 128
-r 113 62 64 128
-r 115 62 66 128
-r 125.5 62 76.5 128
-r 127.5 62 78.5 128
-r 138 62 89 128
-r 140 62 91 128
-r 150.5 62 101.5 128
-r 152.5 62 103.5 128
-r 163 62 114 128
-r 165 62 116 128
-r 175.5 62 126.5 128
-r 177.5 62 128.5 128
-r 188 62 139 128
-r 190 62 141 128
-r 200.5 62 151.5 128
-r 202.5 62 153.5 128
-r 213 62 164 128
-r 215 62 166 128
-r 225.5 62 176.5 128
-r 227.5 62 178.5 128
-r 238 62 189 128
-r 240 62 191 128
-r 250.5 62 201.5 128
-r 252.5 62 203.5 128
-r 263 62 214 128
-r 265 62 216 128
-r 275.5 62 226.5 128
-r 277.5 62 228.5 128
-r 288 62 239 128
-r 290 62 241 128
tr 200 38 full sun, nothing in the way
t 160 154 Zebra stripes where no shadow should be:
t 160 171 the light test is a hair too inexact

Tone mapping ?
- 40 14 40 124
- 40 124 300 124
~ 40 34 306 34
t 236 22 the most a screen can show
-r 40 124 105 34
-r 105 34 296 34
tr 164 49 cut: plain white
l 150 92 bent: the clouds stay
t 70 140 cave: 1
t 270 140 sky: 1,000
t 160 168 Very bright light, squeezed into the screen
-a 40 124 56 114 
-a 56 114 72 105.2 
-a 72 105.2 88 97.4 
-a 88 97.4 104 90.6 
-a 104 90.6 120 84.5 
-a 120 84.5 136 79.1 
-a 136 79.1 152 74.3 
-a 152 74.3 168 70.1 
-a 168 70.1 184 66.4 
-a 184 66.4 200 63.1 
-a 200 63.1 216 60.2 
-a 216 60.2 232 57.6 
-a 232 57.6 248 55.4 
-a 248 55.4 264 53.4 
-a 264 53.4 280 51.6 
-a 280 51.6 296 50 

Anti-aliasing ?
- 12 8 124 8
- 124 8 124 120
- 124 120 12 120
- 12 120 12 8
-a 110 23 124 23
-a 110 25 124 25
-a 110 27 124 27
-a 110 29 124 29
-a 110 31 124 31
-a 110 33 124 33
-a 110 35 124 35
-a 96 37 124 37
-a 96 39 124 39
-a 96 41 124 41
-a 96 43 124 43
-a 96 45 124 45
-a 96 47 124 47
-a 96 49 124 49
-a 82 51 124 51
-a 82 53 124 53
-a 82 55 124 55
-a 82 57 124 57
-a 82 59 124 59
-a 82 61 124 61
-a 82 63 124 63
-a 54 65 124 65
-a 54 67 124 67
-a 54 69 124 69
-a 54 71 124 71
-a 54 73 124 73
-a 54 75 124 75
-a 54 77 124 77
-a 40 79 124 79
-a 40 81 124 81
-a 40 83 124 83
-a 40 85 124 85
-a 40 87 124 87
-a 40 89 124 89
-a 40 91 124 91
-a 26 93 124 93
-a 26 95 124 95
-a 26 97 124 97
-a 26 99 124 99
-a 26 101 124 101
-a 26 103 124 103
-a 26 105 124 105
-a 12 107 124 107
-a 12 109 124 109
-a 12 111 124 111
-a 12 113 124 113
-a 12 115 124 115
-a 12 117 124 117
-a 12 119 124 119
- 188 8 300 8
- 300 8 300 120
- 300 120 188 120
- 188 120 188 8
-a 286 15 300 15
-a 272 29 286 29
-a 286 23.8 300 23.8
-a 286 27.2 300 27.2
-a 286 30.8 300 30.8
-a 286 34.2 300 34.2
-a 258 43 272 43
-a 272 37.4 286 37.4
-a 272 40.2 286 40.2
-a 272 43 286 43
-a 272 45.8 286 45.8
-a 272 48.6 286 48.6
-a 286 37 300 37
-a 286 39 300 39
-a 286 41 300 41
-a 286 43 300 43
-a 286 45 300 45
-a 286 47 300 47
-a 286 49 300 49
-a 244 53.5 258 53.5
-a 244 60.5 258 60.5
-a 258 51 300 51
-a 258 53 300 53
-a 258 55 300 55
-a 258 57 300 57
-a 258 59 300 59
-a 258 61 300 61
-a 258 63 300 63
-a 216 71 230 71
-a 230 66.3 244 66.3
-a 230 71 244 71
-a 230 75.7 244 75.7
-a 244 65 300 65
-a 244 67 300 67
-a 244 69 300 69
-a 244 71 300 71
-a 244 73 300 73
-a 244 75 300 75
-a 244 77 300 77
-a 202 85 216 85
-a 216 79.8 230 79.8
-a 216 83.2 230 83.2
-a 216 86.8 230 86.8
-a 216 90.2 230 90.2
-a 230 79 300 79
-a 230 81 300 81
-a 230 83 300 83
-a 230 85 300 85
-a 230 87 300 87
-a 230 89 300 89
-a 230 91 300 91
-a 188 99 202 99
-a 202 93.4 216 93.4
-a 202 96.2 216 96.2
-a 202 99 216 99
-a 202 101.8 216 101.8
-a 202 104.6 216 104.6
-a 216 93 300 93
-a 216 95 300 95
-a 216 97 300 97
-a 216 99 300 99
-a 216 101 300 101
-a 216 103 300 103
-a 216 105 300 105
-a 188 107 300 107
-a 188 109 300 109
-a 188 111 300 111
-a 188 113 300 113
-a 188 115 300 115
-a 188 117 300 117
-a 188 119 300 119
>a 134 64 178 64
t 68 138 stairs
t 244 138 half-filled squares
t 160 166 Squares on the edge get an in-between shade

Cel shading ?
o 74 62 44
- 58 21 58 103
- 68 18.4 68 105.6
- 76 18 76 106
- 83 18.9 83 105.1
- 89 20.6 89 103.4
- 94 22.8 94 101.2
- 98 25.1 98 98.9
- 102 28.1 102 95.9
- 105 30.8 105 93.2
- 108 34.1 108 89.9
- 111 38.2 111 85.8
- 114 43.7 114 80.3
O 246 62 44
o 238 54 32
>a 132 62 188 62
t 74 126 light fades slowly
t 246 126 two shades, sharp line
t 160 154 A 3D ball lit like a drawing in a comic

Pixel art ?
T 20 8 22,22,22,22,22,22,22 ,*,*,,*,*,|*,*,*,*,*,*,*|*,*,*,*,*,*,*|,*,*,*,*,*,|,,*,*,*,,|,,,*,,,
t 246 40 a heart,^7 squares wide,^6 squares high
t 246 110 each square^placed by hand
t 160 166 So few squares that you can count them

Color palette ?
s 14 12 40 30
a 62 12 40 30
z 110 12 40 30
r 158 12 40 30
b 206 12 40 30
t 282 32 just five
> 100 48 100 64
> 160 48 160 64
> 206 48 206 64
b 60 68 200 72
z 62 122 196 16
a 100 84 44 40
s 114 100 16 24
r 180 82 26 42
O 232 86 9
z 190 100 8 24
t 160 166 Chosen first. No sixth colour gets in

Billboard ?
-a 37.1 32.7 74.9 55.3
-a 36.1 34.4 73.8 57
-a 35.1 36.1 72.8 58.7
~ 27.2 92 50.9 52.6
O 20 104 7
-a 138 44 182 44
-a 138 46 182 46
-a 138 48 182 48
~ 160 90 160 54
O 160 104 7
-a 245.1 55.3 282.9 32.7
-a 246.2 57 283.9 34.4
-a 247.2 58.7 284.9 36.1
~ 292.8 92 269.1 52.6
O 300 104 7
t 160 14 one tree, seen from above at three moments
t 118 108 camera
t 210 66 flat tree
t 160 142 Walk around it and the flat picture turns too.
t 160 160 You never see its thin edge

Tileset ?
- 16 10 38 10
- 38 10 38 32
- 38 32 16 32
- 16 32 16 10
- 21 19 19 14
- 21 19 23 14
- 28 26 26 21
- 28 26 30 21
- 32 18 30 13
- 32 18 34 13
l 48 26 grass
- 16 41 38 41
- 38 41 38 63
- 38 63 16 63
- 16 63 16 41
-a 17 48.1 19.5 48.8
-a 19.5 48.8 22 46.4
-a 22 46.4 24.5 45
-a 24.5 45 27 47
-a 27 47 29.5 49
-a 29.5 49 32 47.6
-a 32 47.6 34.5 45.2
-a 34.5 45.2 37 45.9
-a 17 54.1 19.5 54.8
-a 19.5 54.8 22 52.4
-a 22 52.4 24.5 51
-a 24.5 51 27 53
-a 27 53 29.5 55
-a 29.5 55 32 53.6
-a 32 53.6 34.5 51.2
-a 34.5 51.2 37 51.9
-a 17 60.1 19.5 60.8
-a 19.5 60.8 22 58.4
-a 22 58.4 24.5 57
-a 24.5 57 27 59
-a 27 59 29.5 61
-a 29.5 61 32 59.6
-a 32 59.6 34.5 57.2
-a 34.5 57.2 37 57.9
l 48 57 water
- 16 72 38 72
- 38 72 38 94
- 38 94 16 94
- 16 94 16 72
-r 16 83 38 83
-r 23 72 23 83
-r 31 83 31 94
l 48 88 wall
- 16 103 38 103
- 38 103 38 125
- 38 125 16 125
- 16 125 16 103
z 18 105 8 5
z 28 105 8 5
z 18 112 8 5
z 28 112 8 5
l 48 119 path
>a 96 68 128 68
- 146 12 168 12
- 168 12 168 34
- 168 34 146 34
- 146 34 146 12
- 151 21 149 16
- 151 21 153 16
- 158 28 156 23
- 158 28 160 23
- 162 20 160 15
- 162 20 164 15
- 168 12 190 12
- 190 12 190 34
- 190 34 168 34
- 168 34 168 12
- 173 21 171 16
- 173 21 175 16
- 180 28 178 23
- 180 28 182 23
- 184 20 182 15
- 184 20 186 15
- 190 12 212 12
- 212 12 212 34
- 212 34 190 34
- 190 34 190 12
-r 190 23 212 23
-r 197 12 197 23
-r 205 23 205 34
- 212 12 234 12
- 234 12 234 34
- 234 34 212 34
- 212 34 212 12
-r 212 23 234 23
-r 219 12 219 23
-r 227 23 227 34
- 234 12 256 12
- 256 12 256 34
- 256 34 234 34
- 234 34 234 12
-r 234 23 256 23
-r 241 12 241 23
-r 249 23 249 34
- 256 12 278 12
- 278 12 278 34
- 278 34 256 34
- 256 34 256 12
- 261 21 259 16
- 261 21 263 16
- 268 28 266 23
- 268 28 270 23
- 272 20 270 15
- 272 20 274 15
- 278 12 300 12
- 300 12 300 34
- 300 34 278 34
- 278 34 278 12
- 283 21 281 16
- 283 21 285 16
- 290 28 288 23
- 290 28 292 23
- 294 20 292 15
- 294 20 296 15
- 146 34 168 34
- 168 34 168 56
- 168 56 146 56
- 146 56 146 34
- 151 43 149 38
- 151 43 153 38
- 158 50 156 45
- 158 50 160 45
- 162 42 160 37
- 162 42 164 37
- 168 34 190 34
- 190 34 190 56
- 190 56 168 56
- 168 56 168 34
- 173 43 171 38
- 173 43 175 38
- 180 50 178 45
- 180 50 182 45
- 184 42 182 37
- 184 42 186 37
- 190 34 212 34
- 212 34 212 56
- 212 56 190 56
- 190 56 190 34
-r 190 45 212 45
-r 197 34 197 45
-r 205 45 205 56
- 212 34 234 34
- 234 34 234 56
- 234 56 212 56
- 212 56 212 34
z 214 36 8 5
z 224 36 8 5
z 214 43 8 5
z 224 43 8 5
- 234 34 256 34
- 256 34 256 56
- 256 56 234 56
- 234 56 234 34
-r 234 45 256 45
-r 241 34 241 45
-r 249 45 249 56
- 256 34 278 34
- 278 34 278 56
- 278 56 256 56
- 256 56 256 34
- 261 43 259 38
- 261 43 263 38
- 268 50 266 45
- 268 50 270 45
- 272 42 270 37
- 272 42 274 37
- 278 34 300 34
- 300 34 300 56
- 300 56 278 56
- 278 56 278 34
- 283 43 281 38
- 283 43 285 38
- 290 50 288 45
- 290 50 292 45
- 294 42 292 37
- 294 42 296 37
- 146 56 168 56
- 168 56 168 78
- 168 78 146 78
- 146 78 146 56
- 151 65 149 60
- 151 65 153 60
- 158 72 156 67
- 158 72 160 67
- 162 64 160 59
- 162 64 164 59
- 168 56 190 56
- 190 56 190 78
- 190 78 168 78
- 168 78 168 56
- 173 65 171 60
- 173 65 175 60
- 180 72 178 67
- 180 72 182 67
- 184 64 182 59
- 184 64 186 59
- 190 56 212 56
- 212 56 212 78
- 212 78 190 78
- 190 78 190 56
- 195 65 193 60
- 195 65 197 60
- 202 72 200 67
- 202 72 204 67
- 206 64 204 59
- 206 64 208 59
- 212 56 234 56
- 234 56 234 78
- 234 78 212 78
- 212 78 212 56
z 214 58 8 5
z 224 58 8 5
z 214 65 8 5
z 224 65 8 5
- 234 56 256 56
- 256 56 256 78
- 256 78 234 78
- 234 78 234 56
- 239 65 237 60
- 239 65 241 60
- 246 72 244 67
- 246 72 248 67
- 250 64 248 59
- 250 64 252 59
- 256 56 278 56
- 278 56 278 78
- 278 78 256 78
- 256 78 256 56
- 261 65 259 60
- 261 65 263 60
- 268 72 266 67
- 268 72 270 67
- 272 64 270 59
- 272 64 274 59
- 278 56 300 56
- 300 56 300 78
- 300 78 278 78
- 278 78 278 56
- 283 65 281 60
- 283 65 285 60
- 290 72 288 67
- 290 72 292 67
- 294 64 292 59
- 294 64 296 59
- 146 78 168 78
- 168 78 168 100
- 168 100 146 100
- 146 100 146 78
-a 147 85.1 149.5 85.8
-a 149.5 85.8 152 83.4
-a 152 83.4 154.5 82
-a 154.5 82 157 84
-a 157 84 159.5 86
-a 159.5 86 162 84.6
-a 162 84.6 164.5 82.2
-a 164.5 82.2 167 82.9
-a 147 91.1 149.5 91.8
-a 149.5 91.8 152 89.4
-a 152 89.4 154.5 88
-a 154.5 88 157 90
-a 157 90 159.5 92
-a 159.5 92 162 90.6
-a 162 90.6 164.5 88.2
-a 164.5 88.2 167 88.9
-a 147 97.1 149.5 97.8
-a 149.5 97.8 152 95.4
-a 152 95.4 154.5 94
-a 154.5 94 157 96
-a 157 96 159.5 98
-a 159.5 98 162 96.6
-a 162 96.6 164.5 94.2
-a 164.5 94.2 167 94.9
- 168 78 190 78
- 190 78 190 100
- 190 100 168 100
- 168 100 168 78
-a 169 85.1 171.5 85.8
-a 171.5 85.8 174 83.4
-a 174 83.4 176.5 82
-a 176.5 82 179 84
-a 179 84 181.5 86
-a 181.5 86 184 84.6
-a 184 84.6 186.5 82.2
-a 186.5 82.2 189 82.9
-a 169 91.1 171.5 91.8
-a 171.5 91.8 174 89.4
-a 174 89.4 176.5 88
-a 176.5 88 179 90
-a 179 90 181.5 92
-a 181.5 92 184 90.6
-a 184 90.6 186.5 88.2
-a 186.5 88.2 189 88.9
-a 169 97.1 171.5 97.8
-a 171.5 97.8 174 95.4
-a 174 95.4 176.5 94
-a 176.5 94 179 96
-a 179 96 181.5 98
-a 181.5 98 184 96.6
-a 184 96.6 186.5 94.2
-a 186.5 94.2 189 94.9
- 190 78 212 78
- 212 78 212 100
- 212 100 190 100
- 190 100 190 78
-a 191 85.1 193.5 85.8
-a 193.5 85.8 196 83.4
-a 196 83.4 198.5 82
-a 198.5 82 201 84
-a 201 84 203.5 86
-a 203.5 86 206 84.6
-a 206 84.6 208.5 82.2
-a 208.5 82.2 211 82.9
-a 191 91.1 193.5 91.8
-a 193.5 91.8 196 89.4
-a 196 89.4 198.5 88
-a 198.5 88 201 90
-a 201 90 203.5 92
-a 203.5 92 206 90.6
-a 206 90.6 208.5 88.2
-a 208.5 88.2 211 88.9
-a 191 97.1 193.5 97.8
-a 193.5 97.8 196 95.4
-a 196 95.4 198.5 94
-a 198.5 94 201 96
-a 201 96 203.5 98
-a 203.5 98 206 96.6
-a 206 96.6 208.5 94.2
-a 208.5 94.2 211 94.9
- 212 78 234 78
- 234 78 234 100
- 234 100 212 100
- 212 100 212 78
z 214 80 8 5
z 224 80 8 5
z 214 87 8 5
z 224 87 8 5
- 234 78 256 78
- 256 78 256 100
- 256 100 234 100
- 234 100 234 78
-a 235 85.1 237.5 85.8
-a 237.5 85.8 240 83.4
-a 240 83.4 242.5 82
-a 242.5 82 245 84
-a 245 84 247.5 86
-a 247.5 86 250 84.6
-a 250 84.6 252.5 82.2
-a 252.5 82.2 255 82.9
-a 235 91.1 237.5 91.8
-a 237.5 91.8 240 89.4
-a 240 89.4 242.5 88
-a 242.5 88 245 90
-a 245 90 247.5 92
-a 247.5 92 250 90.6
-a 250 90.6 252.5 88.2
-a 252.5 88.2 255 88.9
-a 235 97.1 237.5 97.8
-a 237.5 97.8 240 95.4
-a 240 95.4 242.5 94
-a 242.5 94 245 96
-a 245 96 247.5 98
-a 247.5 98 250 96.6
-a 250 96.6 252.5 94.2
-a 252.5 94.2 255 94.9
- 256 78 278 78
- 278 78 278 100
- 278 100 256 100
- 256 100 256 78
-a 257 85.1 259.5 85.8
-a 259.5 85.8 262 83.4
-a 262 83.4 264.5 82
-a 264.5 82 267 84
-a 267 84 269.5 86
-a 269.5 86 272 84.6
-a 272 84.6 274.5 82.2
-a 274.5 82.2 277 82.9
-a 257 91.1 259.5 91.8
-a 259.5 91.8 262 89.4
-a 262 89.4 264.5 88
-a 264.5 88 267 90
-a 267 90 269.5 92
-a 269.5 92 272 90.6
-a 272 90.6 274.5 88.2
-a 274.5 88.2 277 88.9
-a 257 97.1 259.5 97.8
-a 259.5 97.8 262 95.4
-a 262 95.4 264.5 94
-a 264.5 94 267 96
-a 267 96 269.5 98
-a 269.5 98 272 96.6
-a 272 96.6 274.5 94.2
-a 274.5 94.2 277 94.9
- 278 78 300 78
- 300 78 300 100
- 300 100 278 100
- 278 100 278 78
-a 279 85.1 281.5 85.8
-a 281.5 85.8 284 83.4
-a 284 83.4 286.5 82
-a 286.5 82 289 84
-a 289 84 291.5 86
-a 291.5 86 294 84.6
-a 294 84.6 296.5 82.2
-a 296.5 82.2 299 82.9
-a 279 91.1 281.5 91.8
-a 281.5 91.8 284 89.4
-a 284 89.4 286.5 88
-a 286.5 88 289 90
-a 289 90 291.5 92
-a 291.5 92 294 90.6
-a 294 90.6 296.5 88.2
-a 296.5 88.2 299 88.9
-a 279 97.1 281.5 97.8
-a 281.5 97.8 284 95.4
-a 284 95.4 286.5 94
-a 286.5 94 289 96
-a 289 96 291.5 98
-a 291.5 98 294 96.6
-a 294 96.6 296.5 94.2
-a 296.5 94.2 299 94.9
- 146 100 168 100
- 168 100 168 122
- 168 122 146 122
- 146 122 146 100
- 151 109 149 104
- 151 109 153 104
- 158 116 156 111
- 158 116 160 111
- 162 108 160 103
- 162 108 164 103
- 168 100 190 100
- 190 100 190 122
- 190 122 168 122
- 168 122 168 100
- 173 109 171 104
- 173 109 175 104
- 180 116 178 111
- 180 116 182 111
- 184 108 182 103
- 184 108 186 103
- 190 100 212 100
- 212 100 212 122
- 212 122 190 122
- 190 122 190 100
- 195 109 193 104
- 195 109 197 104
- 202 116 200 111
- 202 116 204 111
- 206 108 204 103
- 206 108 208 103
- 212 100 234 100
- 234 100 234 122
- 234 122 212 122
- 212 122 212 100
z 214 102 8 5
z 224 102 8 5
z 214 109 8 5
z 224 109 8 5
- 234 100 256 100
- 256 100 256 122
- 256 122 234 122
- 234 122 234 100
z 236 102 8 5
z 246 102 8 5
z 236 109 8 5
z 246 109 8 5
- 256 100 278 100
- 278 100 278 122
- 278 122 256 122
- 256 122 256 100
z 258 102 8 5
z 268 102 8 5
z 258 109 8 5
z 268 109 8 5
- 278 100 300 100
- 300 100 300 122
- 300 122 278 122
- 278 122 278 100
- 283 109 281 104
- 283 109 285 104
- 290 116 288 111
- 290 116 292 111
- 294 108 292 103
- 294 108 296 103
t 160 156 Four kinds of squares on the left,
t 160 173 as many maps as you like on the right

Z-fighting ?
b 14 26 132 76
-r 17 30 31 30
-a 31 30 61 30
-r 61 30 75 30
-a 75 30 97 30
-r 97 30 111 30
-a 111 30 133 30
-r 133 30 143 30
-r 17 34 39 34
-a 39 34 69 34
-r 69 34 91 34
-a 91 34 105 34
-r 105 34 119 34
-a 119 34 141 34
-r 17 38 31 38
-a 31 38 53 38
-r 53 38 75 38
-a 75 38 105 38
-r 105 38 119 38
-a 119 38 143 38
-a 17 42 39 42
-r 39 42 61 42
-a 61 42 91 42
-r 91 42 105 42
-a 105 42 135 42
-r 135 42 143 42
-a 17 46 39 46
-r 39 46 53 46
-a 53 46 67 46
-r 67 46 81 46
-a 81 46 111 46
-r 111 46 141 46
-a 17 50 31 50
-r 31 50 53 50
-a 53 50 83 50
-r 83 50 97 50
-a 97 50 119 50
-r 119 50 143 50
-r 17 54 31 54
-a 31 54 61 54
-r 61 54 75 54
-a 75 54 97 54
-r 97 54 119 54
-a 119 54 143 54
-r 17 58 31 58
-a 31 58 53 58
-r 53 58 67 58
-a 67 58 97 58
-r 97 58 111 58
-a 111 58 133 58
-r 133 58 143 58
-r 17 62 31 62
-a 31 62 53 62
-r 53 62 83 62
-a 83 62 113 62
-r 113 62 127 62
-a 127 62 141 62
-a 17 66 47 66
-r 47 66 77 66
-a 77 66 99 66
-r 99 66 113 66
-a 113 66 143 66
-a 17 70 39 70
-r 39 70 69 70
-a 69 70 99 70
-r 99 70 129 70
-a 129 70 143 70
-a 17 74 47 74
-r 47 74 77 74
-a 77 74 91 74
-r 91 74 113 74
-a 113 74 135 74
-r 135 74 143 74
-r 17 78 39 78
-a 39 78 69 78
-r 69 78 91 78
-a 91 78 121 78
-r 121 78 135 78
-a 135 78 143 78
-r 17 82 31 82
-a 31 82 61 82
-r 61 82 83 82
-a 83 82 105 82
-r 105 82 135 82
-a 135 82 143 82
-r 17 86 39 86
-a 39 86 69 86
-r 69 86 99 86
-a 99 86 129 86
-r 129 86 143 86
-a 17 90 39 90
-r 39 90 53 90
-a 53 90 75 90
-r 75 90 105 90
-a 105 90 135 90
-r 135 90 143 90
-a 17 94 31 94
-r 31 94 61 94
-a 61 94 83 94
-r 83 94 105 94
-a 105 94 127 94
-r 127 94 143 94
-a 17 98 31 98
-r 31 98 53 98
-a 53 98 67 98
-r 67 98 89 98
-a 89 98 119 98
-r 119 98 143 98
b 174 26 132 76
-a 177 30 191 30
-r 191 30 205 30
-a 205 30 219 30
-r 219 30 241 30
-a 241 30 255 30
-r 255 30 285 30
-a 285 30 303 30
-a 177 34 199 34
-r 199 34 221 34
-a 221 34 251 34
-r 251 34 265 34
-a 265 34 295 34
-r 295 34 303 34
-a 177 38 207 38
-r 207 38 237 38
-a 237 38 251 38
-r 251 38 273 38
-a 273 38 303 38
-r 177 42 199 42
-a 199 42 229 42
-r 229 42 259 42
-a 259 42 281 42
-r 281 42 303 42
-r 177 46 199 46
-a 199 46 229 46
-r 229 46 251 46
-a 251 46 265 46
-r 265 46 279 46
-a 279 46 301 46
-r 177 50 199 50
-a 199 50 221 50
-r 221 50 243 50
-a 243 50 265 50
-r 265 50 295 50
-a 295 50 303 50
-a 177 54 207 54
-r 207 54 221 54
-a 221 54 235 54
-r 235 54 249 54
-a 249 54 263 54
-r 263 54 277 54
-a 277 54 299 54
-r 299 54 303 54
-a 177 58 191 58
-r 191 58 221 58
-a 221 58 251 58
-r 251 58 273 58
-a 273 58 303 58
-a 177 62 207 62
-r 207 62 237 62
-a 237 62 251 62
-r 251 62 273 62
-a 273 62 295 62
-r 295 62 303 62
-r 177 66 207 66
-a 207 66 229 66
-r 229 66 259 66
-a 259 66 281 66
-r 281 66 303 66
-r 177 70 199 70
-a 199 70 213 70
-r 213 70 235 70
-a 235 70 265 70
-r 265 70 295 70
-a 295 70 303 70
-r 177 74 207 74
-a 207 74 237 74
-r 237 74 251 74
-a 251 74 273 74
-r 273 74 295 74
-a 295 74 303 74
-a 177 78 207 78
-r 207 78 237 78
-a 237 78 259 78
-r 259 78 289 78
-a 289 78 303 78
-a 177 82 199 82
-r 199 82 221 82
-a 221 82 251 82
-r 251 82 281 82
-a 281 82 303 82
-a 177 86 207 86
-r 207 86 229 86
-a 229 86 251 86
-r 251 86 281 86
-a 281 86 295 86
-r 295 86 303 86
-r 177 90 207 90
-a 207 90 221 90
-r 221 90 251 90
-a 251 90 273 90
-r 273 90 295 90
-a 295 90 303 90
-r 177 94 199 94
-a 199 94 229 94
-r 229 94 259 94
-a 259 94 289 94
-r 289 94 303 94
-r 177 98 207 98
-a 207 98 237 98
-r 237 98 267 98
-a 267 98 297 98
-r 297 98 303 98
t 80 16 now
t 240 16 a moment later
l 14 122 floor: height 0.00
tr 250 122 carpet: height 0.00
t 160 148 Both lie at exactly the same height,
t 160 166 so they flicker through each other

Occlusion culling ?
O 24 64 9
t 34 96 camera
- 34 58 300 8
- 34 70 300 120
s 140 30 12 68
t 146 116 wall
b 78 52 34 24 tree
g 176 30 52 24
g 176 72 52 24
g 244 50 52 24
t 202 46 chair
t 202 88 table
t 270 66 bed
t 256 134 behind the wall
t 160 158 It is in front of the camera, but the wall
t 160 174 hides it, so the game does not draw it

Particle system ?
a 10 14 124 92 200 a second,^each lives 2 s,^flies up,^then fades
> 138 60 160 60
s 206 108 40 14
O 227.9 80.1 4
O 231.6 68 3
o 193.8 44.4 2
O 234.5 100.8 4
O 214.1 78.1 3
o 222.9 10.4 1.5
o 223.9 25 1.5
o 199.8 43.2 2
o 253.5 43.6 2
O 241.9 53.9 2
o 192.1 40.2 2
o 233.7 32.2 1.5
O 203.4 74.3 3
o 223.5 22.4 1.5
o 256.9 35.9 2
o 260.2 36.3 2
O 242.7 65.7 3
O 251.9 61.1 3
o 188 21.1 1.5
O 216.1 89.5 4
o 219.5 13.2 1.5
o 211.2 44.3 2
O 218.6 55.3 2
O 230.4 69.7 3
o 254.6 48.2 2
o 259.7 39.3 2
o 271.4 23.2 1.5
o 199.8 40.2 2
o 269.1 22.8 1.5
o 232.7 18.8 1.5
o 202.6 36.3 2
o 232.7 25.5 1.5
O 205.6 75.8 3
o 271.2 23.4 1.5
O 235.3 93.9 4
O 206.2 64.2 3
O 238.8 75 3
o 183.2 21.7 1.5
o 192.7 45.5 2
o 212.2 35.9 2
o 271.4 21 1.5
O 258.1 55.5 2
O 205.4 73.5 3
o 192.3 46.8 2
O 222.3 83.8 4
o 201 45.8 2
t 160 146 You do not draw the fire. You set one tap
t 160 164 and it pours out tiny pictures

Decal ?
g 14 38 52 52
O 40 64 6
-a 47.9 65.4 55.8 66.8
-a 44.6 70.6 49.2 77.1
-a 38.6 71.9 37.2 79.8
-a 33.4 68.6 26.9 73.2
-a 32.1 62.6 24.2 61.2
-a 35.4 57.4 30.8 50.9
-a 41.4 56.1 42.8 48.2
-a 46.6 59.4 53.1 54.8
t 40 108 a small^picture
>a 72 64 120 64
- 130 10 304 10
- 304 10 304 122
- 304 122 130 122
- 130 122 130 10
- 159 10 159 26
- 188 10 188 26
- 217 10 217 26
- 246 10 246 26
- 275 10 275 26
- 130 26 304 26
- 144.5 26 144.5 42
- 173.5 26 173.5 42
- 202.5 26 202.5 42
- 231.5 26 231.5 42
- 260.5 26 260.5 42
- 289.5 26 289.5 42
- 130 42 304 42
- 159 42 159 58
- 188 42 188 58
- 217 42 217 58
- 246 42 246 58
- 275 42 275 58
- 130 58 304 58
- 144.5 58 144.5 74
- 173.5 58 173.5 74
- 260.5 58 260.5 74
- 289.5 58 289.5 74
- 130 74 304 74
- 159 74 159 90
- 188 74 188 90
- 246 74 246 90
- 275 74 275 90
- 130 90 304 90
- 144.5 90 144.5 106
- 173.5 90 173.5 106
- 202.5 90 202.5 106
- 231.5 90 231.5 106
- 260.5 90 260.5 106
- 289.5 90 289.5 106
- 130 106 304 106
- 159 106 159 122
- 188 106 188 122
- 217 106 217 122
- 246 106 246 122
- 275 106 275 122
g 190 38 52 52
O 216 64 6
-a 223.9 65.4 231.8 66.8
-a 220.6 70.6 225.2 77.1
-a 214.6 71.9 213.2 79.8
-a 209.4 68.6 202.9 73.2
-a 208.1 62.6 200.2 61.2
-a 211.4 57.4 206.8 50.9
-a 217.4 56.1 218.8 48.2
-a 222.6 59.4 229.1 54.8
t 160 148 Stuck on top like a sticker.
t 160 166 The brick texture itself did not change

Focal point ?
b 12 18 46 96
z 19 28 12 14
z 39 28 12 14
z 25 66 20 48
b 62 18 46 96
z 69 28 12 14
z 89 28 12 14
z 75 66 20 48
b 112 18 46 96
z 119 28 12 14
z 139 28 12 14
z 125 66 20 48
b 162 18 46 96
z 169 28 12 14
z 189 28 12 14
s 175 66 20 48
b 212 18 46 96
z 219 28 12 14
z 239 28 12 14
z 225 66 20 48
b 262 18 46 96
z 269 28 12 14
z 289 28 12 14
z 275 66 20 48
- 6 114 314 114
t 160 142 Where did your eye go first?
t 160 162 Somebody planned that

Readability ?
f 6 8 146 116 Who hits me?
f 168 8 146 116 Clear at a glance
a 63 58 18 15
z 26 42 21 24
a 67 75 14 19
z 74 58 29 21
a 67 39 29 15
z 105 51 30 18
z 64 80 17 22
b 28 86 16 18
z 29 76 15 17
a 104 39 29 22
a 90 85 18 21
z 85 94 15 19
a 34 94 32 19
z 52 69 25 18
a 36 82 17 20
b 105 56 29 20
-a 53 59 119 53
-r 47 70 89 98
- 48 62 124 65
- 32 77 108 68
-r 41 66 128 72
- 40 56 130 48
-a 56 37 105 54
- 21 35 128 77
-a 200 86 200 64
-a 200 86 205.5 97.8
-a 205.5 97.8 209.9 110
-a 200 86 195.6 98.2
-a 195.6 98.2 189.1 109.5
-a 200 68 196.9 76.5
-a 196.9 76.5 195.4 85.3
-a 200 68 203.1 76.5
-a 203.1 76.5 207.6 84.3
o 200 58 6
-r 280 86 280 64
-r 280 86 285.5 97.8
-r 285.5 97.8 289.9 110
-r 280 86 275.6 98.2
-r 275.6 98.2 269.1 109.5
-r 280 68 271.5 71.1
-r 271.5 71.1 263.7 75.6
-r 280 68 271.1 69.6
-r 271.1 69.6 262.1 69.6
o 280 58 6
l 188 48 you
tr 280 48 enemy
t 160 150 The same fight. In which one do you know,
t 160 168 in half a second, who is dangerous?

Ambience ?
l 12 32 birds
s 64 20.5 4 15
s 72 23 4 10
s 80 19.5 4 17
s 88 26.5 4 3
s 96 26.5 4 3
s 104 26.5 4 3
s 112 26.5 4 3
s 120 22.5 4 11
s 128 19 4 18
s 136 19.5 4 17
s 144 26.5 4 3
s 152 26.5 4 3
s 160 26.5 4 3
s 168 26.5 4 3
s 176 19.5 4 17
s 184 20 4 16
s 192 21 4 14
s 200 26.5 4 3
s 208 26.5 4 3
s 216 26.5 4 3
s 224 26.5 4 3
s 232 25 4 6
s 240 21.5 4 13
s 248 19 4 18
s 256 26.5 4 3
s 264 26.5 4 3
s 272 26.5 4 3
s 280 26.5 4 3
s 288 23.5 4 9
s 296 20 4 16
l 12 64 wind
s 64 55.5 4 9
s 72 54.7 4 10.6
s 80 54 4 12.1
s 88 53.4 4 13.2
s 96 53.1 4 13.9
s 104 53 4 14
s 112 53.2 4 13.5
s 120 53.7 4 12.6
s 128 54.4 4 11.3
s 136 55.1 4 9.7
s 144 56 4 8
s 152 56.8 4 6.5
s 160 57.4 4 5.2
s 168 57.8 4 4.4
s 176 58 4 4
s 184 57.9 4 4.2
s 192 57.5 4 4.9
s 200 56.9 4 6.1
s 208 56.2 4 7.6
s 216 55.4 4 9.3
s 224 54.6 4 10.9
s 232 53.9 4 12.3
s 240 53.3 4 13.3
s 248 53 4 13.9
s 256 53 4 13.9
s 264 53.3 4 13.4
s 272 53.8 4 12.4
s 280 54.5 4 11.1
s 288 55.3 4 9.5
s 296 56.1 4 7.8
l 12 96 stream
s 64 88.5 4 7
s 72 88 4 8
s 80 88.5 4 7
s 88 87.5 4 9
s 96 87 4 10
s 104 88 4 8
s 112 87 4 10
s 120 86.5 4 11
s 128 88.5 4 7
s 136 86.5 4 11
s 144 88 4 8
s 152 88.5 4 7
s 160 88 4 8
s 168 87 4 10
s 176 87.5 4 9
s 184 88 4 8
s 192 87 4 10
s 200 88 4 8
s 208 88.5 4 7
s 216 88 4 8
s 224 86.5 4 11
s 232 86.5 4 11
s 240 87 4 10
s 248 88 4 8
s 256 88 4 8
s 264 88.5 4 7
s 272 88.5 4 7
s 280 88 4 8
s 288 88 4 8
s 296 88 4 8
> 64 114 306 114
t 76 130 0:00
t 286 130 60:00
t 160 154 Always there, softly. You notice it
t 160 171 only when somebody turns it off

Adaptive music ?
b 62 8 74 24 walking
r 142 8 90 24 enemy near
b 238 8 74 24 safe again
l 8 58 violin
l 8 96 drums
z 64 49 4 10
z 72 47.3 4 13.4
z 80 47.2 4 13.6
z 88 48.7 4 10.6
z 96 50.5 4 7
z 104 50.9 4 6.2
z 112 49.6 4 8.9
z 120 47.7 4 12.6
z 128 47 4 14
z 136 48.2 4 11.6
z 144 50.1 4 7.8
z 152 51 4 6
z 160 50.1 4 7.9
z 168 48.2 4 11.7
z 176 47 4 14
z 184 47.7 4 12.6
z 192 49.6 4 8.8
z 200 50.9 4 6.2
z 208 50.5 4 7
z 216 48.7 4 10.6
z 224 47.2 4 13.7
z 232 47.3 4 13.3
z 240 49 4 10
z 248 50.7 4 6.6
z 256 50.8 4 6.4
z 264 49.3 4 9.5
z 272 47.5 4 13.1
z 280 47.1 4 13.8
z 288 48.5 4 11.1
z 296 50.3 4 7.3
z 304 51 4 6
s 144 80 4 24
s 152 86 4 12
s 160 78 4 28
s 168 85 4 14
s 176 77 4 30
s 184 86 4 12
s 192 77 4 30
s 200 85 4 14
s 208 78 4 28
s 216 84 4 16
s 224 80 4 24
~ 142 36 142 120
~ 234 36 234 120
t 160 142 The game itself brings the drums in,
t 160 160 exactly when the danger starts

Sound cue ?
z 14 55 3 2
z 21 55 3 2
z 28 55 3 2
z 35 55 3 2
z 42 55 3 2
z 49 55 3 2
z 56 55 3 2
z 63 55 3 2
z 70 55 3 2
z 77 55 3 2
z 84 55 3 2
z 91 55 3 2
s 98 39 4 34
s 105 33 4 46
s 112 38 4 36
s 119 45 4 22
s 126 50 4 12
s 133 53 4 6
z 140 55 3 2
z 147 55 3 2
z 154 55 3 2
z 161 55 3 2
z 168 55 3 2
z 175 55 3 2
t 118 24 Ding!
>a 186 56 206 56
a 210 34 102 44 Your shield^is ready
t 160 116 One short sound, one message.
t 160 134 You know it without looking,
t 160 152 like the ding of a microwave

Reverb ?
l 10 22 one clap in a bedroom
s 14 26 4 36
s 21 38 4 12
s 28 42 4 4
- 12 64 308 64
l 10 84 the same clap in a church
s 14 90 4 36
s 21 92 4 32
s 28 93.1 4 29.8
s 35 94.1 4 27.7
s 42 95.1 4 25.8
s 49 96 4 24
s 56 96.8 4 22.4
s 63 97.6 4 20.8
s 70 98.3 4 19.4
s 77 99 4 18.1
s 84 99.6 4 16.8
s 91 100.2 4 15.7
s 98 100.7 4 14.6
s 105 101.2 4 13.6
s 112 101.7 4 12.6
s 119 102.1 4 11.8
s 126 102.5 4 11
s 133 102.9 4 10.2
s 140 103.2 4 9.5
s 147 103.6 4 8.8
s 154 103.9 4 8.2
s 161 104.2 4 7.7
s 168 104.4 4 7.1
s 175 104.7 4 6.6
s 182 104.9 4 6.2
s 189 105.1 4 5.8
s 196 105.3 4 5.4
s 203 105.5 4 5
s 210 105.7 4 4.7
s 217 105.8 4 4.3
s 224 106 4 4
s 231 106.1 4 3.8
s 238 106.3 4 3.5
s 245 106.4 4 3.3
s 252 106.5 4 3
s 259 106.6 4 2.8
s 266 106.7 4 2.6
s 273 106.8 4 2.4
s 280 106.9 4 2.3
s 287 106.9 4 2.1
s 294 107 4 2
s 301 107.1 4 1.8
t 160 146 a smooth tail, no gaps
t 160 170 The walls keep giving the sound back
t 296 132 5 s

Equalization ?
z 42 20 4 96
- 35 62 53 62
s 32 98 24 12
t 44 132 60 Hz
z 100 20 4 96
- 93 62 111 62
s 90 78 24 12
t 102 132 250
z 158 20 4 96
- 151 62 169 62
b 148 56 24 12
t 160 132 1k
z 216 20 4 96
- 209 62 227 62
s 206 32 24 12
t 218 132 4k
z 274 20 4 96
- 267 62 285 62
s 264 50 24 12
t 276 132 12k
t 73 16 bass: down
t 247 16 voice: up
t 160 154 One slider for low tones, one for high ones.
t 160 171 So the bass stops covering the voice

Loudness normalization ?
~ 8 64 316 64
b 14 90 34 20
b 56 24 34 86
b 98 64 34 46
t 31 126 ep. 1
t 73 126 ep. 2
t 115 126 ep. 3
a 184 64 34 46
a 226 64 34 46
a 268 64 34 46
t 201 126 ep. 1
t 243 126 ep. 2
t 285 126 ep. 3
>a 142 90 176 90
t 232 48 all at -16 LUFS
t 160 150 Quiet and loud episodes are moved to one level,
t 160 168 so nobody has to reach for the volume

Seamless loop ?
tr 160 14 the end does not meet the start: click!
- 20 38 23.9 32.6
- 23.9 32.6 27.8 28.1
- 27.8 28.1 31.7 25.1
- 31.7 25.1 35.6 24
- 35.6 24 39.4 25.1
- 39.4 25.1 43.3 28.1
- 43.3 28.1 47.2 32.6
- 47.2 32.6 51.1 38
- 51.1 38 55 43.4
- 55 43.4 58.9 47.9
- 58.9 47.9 62.8 50.9
- 62.8 50.9 66.7 52
- 66.7 52 70.6 50.9
- 70.6 50.9 74.4 47.9
- 74.4 47.9 78.3 43.4
- 78.3 43.4 82.2 38
- 82.2 38 86.1 32.6
- 86.1 32.6 90 28.1
- 90 28.1 93.9 25.1
- 93.9 25.1 97.8 24
- 97.8 24 101.7 25.1
- 101.7 25.1 105.6 28.1
- 105.6 28.1 109.4 32.6
- 109.4 32.6 113.3 38
- 113.3 38 117.2 43.4
- 117.2 43.4 121.1 47.9
- 121.1 47.9 125 50.9
- 125 50.9 128.9 52
- 128.9 52 132.8 50.9
- 132.8 50.9 136.7 47.9
- 136.7 47.9 140.6 43.4
- 140.6 43.4 144.4 38
- 144.4 38 148.3 32.6
- 148.3 32.6 152.2 28.1
- 152.2 28.1 156.1 25.1
- 156.1 25.1 160 24
- 160 38 163.9 32.6
- 163.9 32.6 167.8 28.1
- 167.8 28.1 171.7 25.1
- 171.7 25.1 175.6 24
- 175.6 24 179.4 25.1
- 179.4 25.1 183.3 28.1
- 183.3 28.1 187.2 32.6
- 187.2 32.6 191.1 38
- 191.1 38 195 43.4
- 195 43.4 198.9 47.9
- 198.9 47.9 202.8 50.9
- 202.8 50.9 206.7 52
- 206.7 52 210.6 50.9
- 210.6 50.9 214.4 47.9
- 214.4 47.9 218.3 43.4
- 218.3 43.4 222.2 38
- 222.2 38 226.1 32.6
- 226.1 32.6 230 28.1
- 230 28.1 233.9 25.1
- 233.9 25.1 237.8 24
- 237.8 24 241.7 25.1
- 241.7 25.1 245.6 28.1
- 245.6 28.1 249.4 32.6
- 249.4 32.6 253.3 38
- 253.3 38 257.2 43.4
- 257.2 43.4 261.1 47.9
- 261.1 47.9 265 50.9
- 265 50.9 268.9 52
- 268.9 52 272.8 50.9
- 272.8 50.9 276.7 47.9
- 276.7 47.9 280.6 43.4
- 280.6 43.4 284.4 38
- 284.4 38 288.3 32.6
- 288.3 32.6 292.2 28.1
- 292.2 28.1 296.1 25.1
- 296.1 25.1 300 24
-r 160 24 160 38
-r 161 24 161 38
-r 174 31 172.6 37.1
-r 172.6 37.1 168.7 41.9
-r 168.7 41.9 163.1 44.6
-r 163.1 44.6 156.9 44.6
-r 156.9 44.6 151.3 41.9
-r 151.3 41.9 147.4 37.1
-r 147.4 37.1 146 31
-r 146 31 147.4 24.9
-r 147.4 24.9 151.3 20.1
-r 151.3 20.1 156.9 17.4
-r 156.9 17.4 163.1 17.4
-r 163.1 17.4 168.7 20.1
-r 168.7 20.1 172.6 24.9
-r 172.6 24.9 174 31
t 160 78 the end flows into the start
-a 20 104 24.7 98.3
-a 24.7 98.3 29.3 93.6
-a 29.3 93.6 34 90.7
-a 34 90.7 38.7 90.1
-a 38.7 90.1 43.3 91.9
-a 43.3 91.9 48 95.8
-a 48 95.8 52.7 101.1
-a 52.7 101.1 57.3 106.9
-a 57.3 106.9 62 112.2
-a 62 112.2 66.7 116.1
-a 66.7 116.1 71.3 117.9
-a 71.3 117.9 76 117.3
-a 76 117.3 80.7 114.4
-a 80.7 114.4 85.3 109.7
-a 85.3 109.7 90 104
-a 90 104 94.7 98.3
-a 94.7 98.3 99.3 93.6
-a 99.3 93.6 104 90.7
-a 104 90.7 108.7 90.1
-a 108.7 90.1 113.3 91.9
-a 113.3 91.9 118 95.8
-a 118 95.8 122.7 101.1
-a 122.7 101.1 127.3 106.9
-a 127.3 106.9 132 112.2
-a 132 112.2 136.7 116.1
-a 136.7 116.1 141.3 117.9
-a 141.3 117.9 146 117.3
-a 146 117.3 150.7 114.4
-a 150.7 114.4 155.3 109.7
-a 155.3 109.7 160 104
-a 160 104 164.7 98.3
-a 164.7 98.3 169.3 93.6
-a 169.3 93.6 174 90.7
-a 174 90.7 178.7 90.1
-a 178.7 90.1 183.3 91.9
-a 183.3 91.9 188 95.8
-a 188 95.8 192.7 101.1
-a 192.7 101.1 197.3 106.9
-a 197.3 106.9 202 112.2
-a 202 112.2 206.7 116.1
-a 206.7 116.1 211.3 117.9
-a 211.3 117.9 216 117.3
-a 216 117.3 220.7 114.4
-a 220.7 114.4 225.3 109.7
-a 225.3 109.7 230 104
-a 230 104 234.7 98.3
-a 234.7 98.3 239.3 93.6
-a 239.3 93.6 244 90.7
-a 244 90.7 248.7 90.1
-a 248.7 90.1 253.3 91.9
-a 253.3 91.9 258 95.8
-a 258 95.8 262.7 101.1
-a 262.7 101.1 267.3 106.9
-a 267.3 106.9 272 112.2
-a 272 112.2 276.7 116.1
-a 276.7 116.1 281.3 117.9
-a 281.3 117.9 286 117.3
-a 286 117.3 290.7 114.4
-a 290.7 114.4 295.3 109.7
-a 295.3 109.7 300 104
- 160 88 160 120
t 90 134 first time
t 230 134 again
t 160 162 It can play all night and you hear no join

Leitmotif ?
f 6 8 100 92 A witch enters
- 14 72 98 72
O 30 74 4
-a 34 74 34 54
O 45 74 4
-a 49 74 49 54
O 60 60 4
-a 64 60 64 40
O 75 80 4
-a 79 80 79 60
f 110 8 100 92 An empty chair
- 118 72 202 72
O 134 74 4
-a 138 74 138 54
O 149 74 4
-a 153 74 153 54
O 164 60 4
-a 168 60 168 40
O 179 80 4
-a 183 80 183 60
f 214 8 100 92 A dark door
- 222 72 306 72
O 238 74 4
-a 242 74 242 54
O 253 74 4
-a 257 74 257 54
O 268 60 4
-a 272 60 272 40
O 283 80 4
-a 287 80 287 60
t 160 120 scene 1, scene 20, scene 45
t 160 146 The same four notes each time. By scene 45
t 160 164 you know who is there before you see them

Instrumentation ?
t 48 44 one tune
o 92 46 5
- 97 46 97 26
o 114 40 5
- 119 40 119 20
o 136 34 5
- 141 34 141 14
o 158 40 5
- 163 40 163 20
o 180 46 5
- 185 46 185 26
o 202 52 5
- 207 52 207 32
o 224 46 5
- 229 46 229 26
k 14 80 on
l 34 92 flute
k 92 80 off
l 112 92 trumpet
k 182 80 on
l 202 92 harp
k 252 80 off
l 272 92 drums
t 160 134 Who plays it? With a flute it is a shepherd,
t 160 152 with trumpets it is a king

Major and minor ?
a 14 26 26 82
l 23 102 C
b 40 26 26 82
l 49 102 D
a 66 26 26 82
l 75 102 E
b 92 26 26 82
l 101 102 F
a 118 26 26 82
l 127 102 G
z 32 26 16 46
z 58 26 16 46
z 110 26 16 46
a 174 26 26 82
l 183 102 C
b 200 26 26 82
l 209 102 D
b 226 26 26 82
l 235 102 E
b 252 26 26 82
l 261 102 F
a 278 26 26 82
l 287 102 G
z 192 26 16 46
s 218 26 16 46
z 270 26 16 46
t 79 16 bright, happy
t 239 16 dark, sad
t 160 134 The middle finger moves one key down,
t 160 152 and a birthday turns into a funeral

Chord progression ?
a 10 22 66 72
l 38 112 C
O 43 84 5
O 43 72.8 5
O 43 61.6 5
> 77 58 86 58
a 87 22 66 72
l 115 112 G
O 120 61.6 5
O 120 50.4 5
O 120 39.2 5
> 154 58 163 58
a 164 22 66 72
l 189 112 Am
O 197 56 5
O 197 44.8 5
O 197 33.6 5
> 231 58 240 58
a 241 22 66 72
l 269 112 F
O 274 67.2 5
O 274 56 5
O 274 44.8 5
t 160 14 three notes at once, then the next three
- 274 118 274 126
- 274 126 43 126
> 43 126 43 117
t 160 142 and again from the start
t 160 168 Hundreds of pop songs stand on these four steps

Verse and chorus ?
b 8 12 72 60 Eva left^the town
a 84 12 72 60 La la la,^we are free
b 160 12 72 60 Eva found^a boat
a 236 12 76 60 La la la,^we are free
> 8 84 312 84
t 44 104 new words
t 120 104 all sing
t 196 104 new words
t 274 104 all sing
t 160 138 White tells the story and always changes.
t 160 156 Blue comes back the same. Name both parts

Pitch variation ?
b 8 42 74 40 step.wav
> 86 62 104 62
~ 108 62 312 62
O 134 50 8
t 134 36 +3 %
O 182 70 8
t 182 94 -2 %
O 230 58 8
t 230 44 +1 %
O 278 78 8
t 278 102 -4 %
t 160 134 One recording, four steps. Each plays a tiny bit
t 160 152 higher or lower, so it does not sound like a robot

Spatial audio ?
o 176 62 24
o 176 36 5
b 146 52 8 20
b 198 52 8 20
t 176 66 you
O 70 106 7
l 12 130 footsteps
-a 76.8 91.5 79.6 93.2
-a 79.6 93.2 82 95.4
-a 82 95.4 83.9 98
-a 83.9 98 85.2 101
-a 85.2 101 85.9 104.1
-a 85.9 104.1 85.9 107.4
-a 81.8 80.6 86.7 83.5
-a 86.7 83.5 90.9 87.4
-a 90.9 87.4 94.2 92
-a 94.2 92 96.6 97.2
-a 96.6 97.2 97.8 102.7
-a 97.8 102.7 97.9 108.4
-a 86.9 69.7 93.9 73.9
-a 93.9 73.9 99.9 79.4
-a 99.9 79.4 104.6 86
-a 104.6 86 108 93.4
-a 108 93.4 109.7 101.4
-a 109.7 101.4 109.8 109.5
s 100 38 4 16
s 108 31 4 30
s 116 35 4 22
s 124 29 4 34
z 228 56 4 4
z 236 54 4 8
z 244 55.5 4 5
z 252 53.5 4 9
t 116 20 left ear: loud
t 262 38 right ear: quiet
t 250 104 seen from above
t 160 154 With your eyes shut you can point at them:
t 160 171 behind you, on the left

Low-pass filter ?
s 20 46 6 64
s 29.6 49 6 61
s 39.2 46 6 64
s 48.8 49.1 6 60.9
s 58.4 75.2 6 34.8
s 68 74.6 6 35.4
s 77.6 75.4 6 34.6
s 87.2 68.6 6 41.4
s 96.8 59.1 6 50.9
s 106.4 80.8 6 29.2
s 116 74.2 6 35.8
s 125.6 80.5 6 29.5
z 135.2 89 6 21
z 144.8 92.7 6 17.3
z 154.4 101.1 6 8.9
z 164 103.7 6 6.3
z 173.6 104.2 6 5.8
z 183.2 106.8 6 3.2
z 192.8 106.8 6 3.2
z 202.4 108.2 6 1.8
z 212 107.4 6 2.6
z 221.6 107.2 6 2.8
z 231.2 108 6 2
z 240.8 107.7 6 2.4
z 250.4 107.3 6 2.7
z 260 107.7 6 2.3
z 269.6 107 6 3
z 279.2 107.2 6 2.9
z 288.8 107 6 3.1
z 298.4 107.5 6 2.5
-a 20 34 29.5 34
-a 29.5 34 38.9 34
-a 38.9 34 48.4 34
-a 48.4 34 57.9 34.1
-a 57.9 34.1 67.3 34.4
-a 67.3 34.4 76.8 35.1
-a 76.8 35.1 86.3 36.7
-a 86.3 36.7 95.7 39.8
-a 95.7 39.8 105.2 45
-a 105.2 45 114.7 52.4
-a 114.7 52.4 124.1 61.5
-a 124.1 61.5 133.6 71.4
-a 133.6 71.4 143.1 80.6
-a 143.1 80.6 152.5 88.5
-a 152.5 88.5 162 94.7
-a 162 94.7 171.5 99.4
-a 171.5 99.4 180.9 102.8
-a 180.9 102.8 190.4 105.2
-a 190.4 105.2 199.9 107
-a 199.9 107 209.3 108.2
-a 209.3 108.2 218.8 109.2
-a 218.8 109.2 228.3 109.8
-a 228.3 109.8 237.7 110.3
-a 237.7 110.3 247.2 110.7
-a 247.2 110.7 256.7 111
-a 256.7 111 266.1 111.2
-a 266.1 111.2 275.6 111.4
-a 275.6 111.4 285.1 111.5
-a 285.1 111.5 294.5 111.6
-a 294.5 111.6 304 111.7
t 60 128 deep tones
t 256 128 high tones
t 76 22 get through
t 240 84 are removed
t 160 152 The neighbour's party through a wall:
t 160 169 only the boom, boom, boom

Voice direction ?
b 10 12 120 40 I am fine.
a 10 60 120 62 tired, slowly,^you hide that^you were crying
>a 134 70 158 70
t 70 138 how to say it
s 166 63 4 14
s 175 59 4 22
s 184 62 4 16
s 193 66 4 8
s 202 69 4 2
s 211 69 4 2
s 220 69 4 2
s 229 65 4 10
s 238 61 4 18
s 247 64 4 12
s 256 69 4 2
s 265 69 4 2
s 274 63 4 14
s 283 65 4 10
s 292 67 4 6
s 301 68.5 4 3
t 236 34 I...  am...  fine.
t 160 170 The words are easy. The note makes them hurt

Stem ?
a 8 16 78 28 drums.wav
s 94 18 4 24
s 101 27.5 4 5
s 108 27.5 4 5
s 115 27.5 4 5
s 122 18 4 24
s 129 27.5 4 5
s 136 27.5 4 5
s 143 27.5 4 5
s 150 18 4 24
s 157 27.5 4 5
s 164 27.5 4 5
s 171 27.5 4 5
s 178 18 4 24
s 185 27.5 4 5
s 192 27.5 4 5
s 199 27.5 4 5
s 206 18 4 24
s 213 27.5 4 5
s 220 27.5 4 5
s 227 27.5 4 5
> 238 30 254 51.6
a 8 52 78 28 bass.wav
s 94 59 4 14
s 101 58 4 15.9
s 108 57.3 4 17.4
s 115 57 4 18
s 122 57.2 4 17.6
s 129 57.8 4 16.4
s 136 58.7 4 14.6
s 143 59.7 4 12.6
s 150 60.5 4 11
s 157 61 4 10.1
s 164 60.9 4 10.2
s 171 60.4 4 11.2
s 178 59.6 4 12.9
s 185 58.6 4 14.9
s 192 57.7 4 16.6
s 199 57.1 4 17.8
s 206 57 4 18
s 213 57.4 4 17.2
s 220 58.2 4 15.6
s 227 59.2 4 13.7
> 238 66 254 66
a 8 88 78 28 voice.wav
z 94 99 4 6
z 101 100 4 4
z 108 91.5 4 21
z 115 97.5 4 9
z 122 90.5 4 23
z 129 95 4 14
z 136 93 4 18
z 143 97.5 4 9
z 150 92.5 4 19
z 157 91.5 4 21
z 164 90.5 4 23
z 171 92.5 4 19
z 178 100.5 4 3
z 185 90.5 4 23
z 192 95 4 14
z 199 97 4 10
z 206 91 4 22
z 213 94 4 16
z 220 96 4 12
z 227 95 4 14
> 238 102 254 80.4
b 258 42 54 48 the^song
tr 164 136 voice switched off: karaoke
t 160 164 One song, but each part kept in its own file

Audio bus ?
b 8 8 58 22 steps
> 68 19 94 39
b 8 36 58 22 shots
> 68 47 94 47
b 8 64 58 22 doors
> 68 75 94 55
a 98 20 112 54
l 110 40 Effects
z 110 56 86 5
O 138 58 6
> 68 113 94 113
b 8 102 58 22 songs
b 98 90 112 46
l 110 108 Music
z 110 122 86 5
o 184 124 6
>a 214 47 240 70
> 214 113 240 90
b 244 58 68 44 speakers
t 160 156 All effects flow through one channel,
t 160 172 so one slider turns them all down

Topology ?
tr 80 14 lines cross the mouth
- 24 24 24 120
- 40 24 40 120
- 56 24 56 120
- 72 24 72 120
- 88 24 88 120
- 104 24 104 120
- 120 24 120 120
- 136 24 136 120
- 24 24 136 24
- 24 40 136 40
- 24 56 136 56
- 24 72 136 72
- 24 88 136 88
- 24 104 136 104
- 24 120 136 120
-r 114 72 111.4 76.2
-r 111.4 76.2 104 79.8
-r 104 79.8 93 82.2
-r 93 82.2 80 83
-r 80 83 67 82.2
-r 67 82.2 56 79.8
-r 56 79.8 48.6 76.2
-r 48.6 76.2 46 72
-r 46 72 48.6 67.8
-r 48.6 67.8 56 64.2
-r 56 64.2 67 61.8
-r 67 61.8 80 61
-r 80 61 93 61.8
-r 93 61.8 104 64.2
-r 104 64.2 111.4 67.8
-r 111.4 67.8 114 72
-r 113 72 110.5 75.8
-r 110.5 75.8 103.3 79.1
-r 103.3 79.1 92.6 81.2
-r 92.6 81.2 80 82
-r 80 82 67.4 81.2
-r 67.4 81.2 56.7 79.1
-r 56.7 79.1 49.5 75.8
-r 49.5 75.8 47 72
-r 47 72 49.5 68.2
-r 49.5 68.2 56.7 64.9
-r 56.7 64.9 67.4 62.8
-r 67.4 62.8 80 62
-r 80 62 92.6 62.8
-r 92.6 62.8 103.3 64.9
-r 103.3 64.9 110.5 68.2
-r 110.5 68.2 113 72
t 240 14 lines run around it
-a 262 72 260.9 73.9
-a 260.9 73.9 257.8 75.5
-a 257.8 75.5 252.9 76.9
-a 252.9 76.9 246.8 77.7
-a 246.8 77.7 240 78
-a 240 78 233.2 77.7
-a 233.2 77.7 227.1 76.9
-a 227.1 76.9 222.2 75.5
-a 222.2 75.5 219.1 73.9
-a 219.1 73.9 218 72
-a 218 72 219.1 70.1
-a 219.1 70.1 222.2 68.5
-a 222.2 68.5 227.1 67.1
-a 227.1 67.1 233.2 66.3
-a 233.2 66.3 240 66
-a 240 66 246.8 66.3
-a 246.8 66.3 252.9 67.1
-a 252.9 67.1 257.8 68.5
-a 257.8 68.5 260.9 70.1
-a 260.9 70.1 262 72
-a 274 72 272.3 77.3
-a 272.3 77.3 267.5 82
-a 267.5 82 260 85.8
-a 260 85.8 250.5 88.2
-a 250.5 88.2 240 89
-a 240 89 229.5 88.2
-a 229.5 88.2 220 85.8
-a 220 85.8 212.5 82
-a 212.5 82 207.7 77.3
-a 207.7 77.3 206 72
-a 206 72 207.7 66.7
-a 207.7 66.7 212.5 62
-a 212.5 62 220 58.2
-a 220 58.2 229.5 55.8
-a 229.5 55.8 240 55
-a 240 55 250.5 55.8
-a 250.5 55.8 260 58.2
-a 260 58.2 267.5 62
-a 267.5 62 272.3 66.7
-a 272.3 66.7 274 72
-a 286 72 283.7 81.3
-a 283.7 81.3 277.2 89.6
-a 277.2 89.6 267 96.3
-a 267 96.3 254.2 100.5
-a 254.2 100.5 240 102
-a 240 102 225.8 100.5
-a 225.8 100.5 213 96.3
-a 213 96.3 202.8 89.6
-a 202.8 89.6 196.3 81.3
-a 196.3 81.3 194 72
-a 194 72 196.3 62.7
-a 196.3 62.7 202.8 54.4
-a 202.8 54.4 213 47.7
-a 213 47.7 225.8 43.5
-a 225.8 43.5 240 42
-a 240 42 254.2 43.5
-a 254.2 43.5 267 47.7
-a 267 47.7 277.2 54.4
-a 277.2 54.4 283.7 62.7
-a 283.7 62.7 286 72
-a 298 72 295.2 86.2
-a 295.2 86.2 286.9 99
-a 286.9 99 274.1 109.2
-a 274.1 109.2 257.9 115.7
-a 257.9 115.7 240 118
-a 240 118 222.1 115.7
-a 222.1 115.7 205.9 109.2
-a 205.9 109.2 193.1 99
-a 193.1 99 184.8 86.2
-a 184.8 86.2 182 72
-a 182 72 184.8 57.8
-a 184.8 57.8 193.1 45
-a 193.1 45 205.9 34.8
-a 205.9 34.8 222.1 28.3
-a 222.1 28.3 240 26
-a 240 26 257.9 28.3
-a 257.9 28.3 274.1 34.8
-a 274.1 34.8 286.9 45
-a 286.9 45 295.2 57.8
-a 295.2 57.8 298 72
-a 262 72 298 72
-a 260.3 74.3 293.6 89.6
-a 255.6 76.2 281 104.5
-a 248.4 77.5 262.2 114.5
-a 240 78 240 118
-a 231.6 77.5 217.8 114.5
-a 224.4 76.2 199 104.5
-a 219.7 74.3 186.4 89.6
-a 218 72 182 72
-a 219.7 69.7 186.4 54.4
-a 224.4 67.8 199 39.5
-a 231.6 66.5 217.8 29.5
-a 240 66 240 26
-a 248.4 66.5 262.2 29.5
-a 255.6 67.8 281 39.5
-a 260.3 69.7 293.6 54.4
tr 80 136 a smile tears it
t 240 136 a smile stretches it
t 160 166 It is about how the faces are laid out

Retopology ?
- 87 58.7 75.8 64
- 84.8 67.8 75.8 64
- 79.4 76.4 75.8 64
- 68.7 75.3 75.8 64
- 64.5 65.4 75.8 64
- 68.7 55.4 75.8 64
- 77 50 75.8 64
- 87 58.7 84.8 67.8
- 84.8 67.8 79.4 76.4
- 79.4 76.4 68.7 75.3
- 68.7 75.3 64.5 65.4
- 64.5 65.4 68.7 55.4
- 68.7 55.4 77 50
- 77 50 87 58.7
- 85.1 40.5 77 50
- 85.1 40.5 87 58.7
- 94.6 48.8 87 58.7
- 94.6 48.8 77 50
- 98.9 62 87 58.7
- 98.9 62 84.8 67.8
- 98.2 72.4 84.8 67.8
- 98.2 72.4 87 58.7
- 88.2 85.7 79.4 76.4
- 88.2 85.7 84.8 67.8
- 78.2 86.8 79.4 76.4
- 78.2 86.8 68.7 75.3
- 64.6 88.2 68.7 75.3
- 64.6 88.2 79.4 76.4
- 59.3 76.7 68.7 75.3
- 59.3 76.7 64.5 65.4
- 54.3 66 64.5 65.4
- 54.3 66 68.7 75.3
- 52.3 54.1 68.7 55.4
- 52.3 54.1 64.5 65.4
- 61.6 46.5 68.7 55.4
- 61.6 46.5 77 50
- 74.2 39.7 77 50
- 74.2 39.7 68.7 55.4
- 85.1 40.5 94.6 48.8
- 94.6 48.8 98.9 62
- 98.9 62 98.2 72.4
- 98.2 72.4 88.2 85.7
- 88.2 85.7 78.2 86.8
- 78.2 86.8 64.6 88.2
- 64.6 88.2 59.3 76.7
- 59.3 76.7 54.3 66
- 54.3 66 52.3 54.1
- 52.3 54.1 61.6 46.5
- 61.6 46.5 74.2 39.7
- 74.2 39.7 85.1 40.5
- 71.5 28.8 74.2 39.7
- 71.5 28.8 85.1 40.5
- 84.4 27.2 85.1 40.5
- 84.4 27.2 74.2 39.7
- 96 34.6 85.1 40.5
- 96 34.6 94.6 48.8
- 105.7 40.5 94.6 48.8
- 105.7 40.5 85.1 40.5
- 111.2 53.5 98.9 62
- 111.2 53.5 94.6 48.8
- 109.3 65.5 98.9 62
- 109.3 65.5 98.2 72.4
- 110.3 78.3 98.2 72.4
- 110.3 78.3 98.9 62
- 102.1 88.5 88.2 85.7
- 102.1 88.5 98.2 72.4
- 93 97.7 88.2 85.7
- 93 97.7 78.2 86.8
- 80.8 99.7 78.2 86.8
- 80.8 99.7 88.2 85.7
- 69.1 99.1 64.6 88.2
- 69.1 99.1 78.2 86.8
- 57.8 92.8 64.6 88.2
- 57.8 92.8 59.3 76.7
- 48.7 85.6 59.3 76.7
- 48.7 85.6 64.6 88.2
- 40.5 75.8 54.3 66
- 40.5 75.8 59.3 76.7
- 40.7 62.2 54.3 66
- 40.7 62.2 52.3 54.1
- 44.6 49.7 52.3 54.1
- 44.6 49.7 61.6 46.5
- 52.8 41.7 61.6 46.5
- 52.8 41.7 52.3 54.1
- 60.7 33 61.6 46.5
- 60.7 33 74.2 39.7
- 71.5 28.8 84.4 27.2
- 84.4 27.2 96 34.6
- 96 34.6 105.7 40.5
- 105.7 40.5 111.2 53.5
- 111.2 53.5 109.3 65.5
- 109.3 65.5 110.3 78.3
- 110.3 78.3 102.1 88.5
- 102.1 88.5 93 97.7
- 93 97.7 80.8 99.7
- 80.8 99.7 69.1 99.1
- 69.1 99.1 57.8 92.8
- 57.8 92.8 48.7 85.6
- 48.7 85.6 40.5 75.8
- 40.5 75.8 40.7 62.2
- 40.7 62.2 44.6 49.7
- 44.6 49.7 52.8 41.7
- 52.8 41.7 60.7 33
- 60.7 33 71.5 28.8
- 45.3 27.1 52.8 41.7
- 45.3 27.1 60.7 33
- 54.2 19.1 60.7 33
- 54.2 19.1 71.5 28.8
- 65.3 14.3 71.5 28.8
- 65.3 14.3 60.7 33
- 77.5 13.7 84.4 27.2
- 77.5 13.7 71.5 28.8
- 89.1 17.1 84.4 27.2
- 89.1 17.1 96 34.6
- 98.9 23.4 96 34.6
- 98.9 23.4 84.4 27.2
- 107.1 31 105.7 40.5
- 107.1 31 96 34.6
- 114 39.4 105.7 40.5
- 114 39.4 111.2 53.5
- 120.1 48.8 111.2 53.5
- 120.1 48.8 105.7 40.5
- 124.5 59.6 111.2 53.5
- 124.5 59.6 109.3 65.5
- 125.8 71.6 110.3 78.3
- 125.8 71.6 109.3 65.5
- 123 83.5 110.3 78.3
- 123 83.5 102.1 88.5
- 116.2 93.6 102.1 88.5
- 116.2 93.6 110.3 78.3
- 106.7 100.9 102.1 88.5
- 106.7 100.9 93 97.7
- 96.2 105.4 93 97.7
- 96.2 105.4 80.8 99.7
- 85.5 108.1 80.8 99.7
- 85.5 108.1 93 97.7
- 74.6 109.6 80.8 99.7
- 74.6 109.6 69.1 99.1
- 63.3 109.6 69.1 99.1
- 63.3 109.6 57.8 92.8
- 51.8 107 57.8 92.8
- 51.8 107 69.1 99.1
- 41.3 100.9 48.7 85.6
- 41.3 100.9 57.8 92.8
- 33.4 91.5 48.7 85.6
- 33.4 91.5 40.5 75.8
- 29.4 80.1 40.5 75.8
- 29.4 80.1 48.7 85.6
- 28.9 68.3 40.7 62.2
- 28.9 68.3 40.5 75.8
- 30.9 57.1 40.7 62.2
- 30.9 57.1 44.6 49.7
- 34.3 46.7 44.6 49.7
- 34.3 46.7 40.7 62.2
- 38.9 36.7 44.6 49.7
- 38.9 36.7 52.8 41.7
- 45.3 27.1 54.2 19.1
- 54.2 19.1 65.3 14.3
- 65.3 14.3 77.5 13.7
- 77.5 13.7 89.1 17.1
- 89.1 17.1 98.9 23.4
- 98.9 23.4 107.1 31
- 107.1 31 114 39.4
- 114 39.4 120.1 48.8
- 120.1 48.8 124.5 59.6
- 124.5 59.6 125.8 71.6
- 125.8 71.6 123 83.5
- 123 83.5 116.2 93.6
- 116.2 93.6 106.7 100.9
- 106.7 100.9 96.2 105.4
- 96.2 105.4 85.5 108.1
- 85.5 108.1 74.6 109.6
- 74.6 109.6 63.3 109.6
- 63.3 109.6 51.8 107
- 51.8 107 41.3 100.9
- 41.3 100.9 33.4 91.5
- 33.4 91.5 29.4 80.1
- 29.4 80.1 28.9 68.3
- 28.9 68.3 30.9 57.1
- 30.9 57.1 34.3 46.7
- 34.3 46.7 38.9 36.7
- 38.9 36.7 45.3 27.1
>a 134 64 184 64
-a 210.1 28.1 201.7 39.4
-a 210.1 28.1 221.4 19.7
-a 201.7 39.4 197.4 50.7
-a 221.4 19.7 232.7 15.4
-a 197.4 50.7 196.0 62.0
-a 232.7 15.4 244.0 14.0
-a 196.0 62.0 197.4 73.3
-a 244.0 14.0 255.3 15.4
-a 197.4 73.3 201.7 84.6
-a 255.3 15.4 266.6 19.7
-a 201.7 84.6 210.1 95.9
-a 266.6 19.7 277.9 28.1
-a 221.4 19.7 215.8 33.8
-a 201.7 39.4 215.8 33.8
-a 215.8 33.8 212.9 47.9
-a 215.8 33.8 229.9 30.9
-a 212.9 47.9 212.0 62.0
-a 229.9 30.9 244.0 30.0
-a 212.0 62.0 212.9 76.1
-a 244.0 30.0 258.1 30.9
-a 212.9 76.1 215.8 90.2
-a 258.1 30.9 272.2 33.8
-a 215.8 90.2 221.4 104.3
-a 272.2 33.8 286.3 39.4
-a 232.7 15.4 229.9 30.9
-a 197.4 50.7 212.9 47.9
-a 229.9 30.9 228.5 46.5
-a 212.9 47.9 228.5 46.5
-a 228.5 46.5 228.0 62.0
-a 228.5 46.5 244.0 46.0
-a 228.0 62.0 228.5 77.5
-a 244.0 46.0 259.5 46.5
-a 228.5 77.5 229.9 93.1
-a 259.5 46.5 275.1 47.9
-a 229.9 93.1 232.7 108.6
-a 275.1 47.9 290.6 50.7
-a 244.0 14.0 244.0 30.0
-a 196.0 62.0 212.0 62.0
-a 244.0 30.0 244.0 46.0
-a 212.0 62.0 228.0 62.0
-a 244.0 46.0 244.0 62.0
-a 228.0 62.0 244.0 62.0
-a 244.0 62.0 244.0 78.0
-a 244.0 62.0 260.0 62.0
-a 244.0 78.0 244.0 94.0
-a 260.0 62.0 276.0 62.0
-a 244.0 94.0 244.0 110.0
-a 276.0 62.0 292.0 62.0
-a 255.3 15.4 258.1 30.9
-a 197.4 73.3 212.9 76.1
-a 258.1 30.9 259.5 46.5
-a 212.9 76.1 228.5 77.5
-a 259.5 46.5 260.0 62.0
-a 228.5 77.5 244.0 78.0
-a 260.0 62.0 259.5 77.5
-a 244.0 78.0 259.5 77.5
-a 259.5 77.5 258.1 93.1
-a 259.5 77.5 275.1 76.1
-a 258.1 93.1 255.3 108.6
-a 275.1 76.1 290.6 73.3
-a 266.6 19.7 272.2 33.8
-a 201.7 84.6 215.8 90.2
-a 272.2 33.8 275.1 47.9
-a 215.8 90.2 229.9 93.1
-a 275.1 47.9 276.0 62.0
-a 229.9 93.1 244.0 94.0
-a 276.0 62.0 275.1 76.1
-a 244.0 94.0 258.1 93.1
-a 275.1 76.1 272.2 90.2
-a 258.1 93.1 272.2 90.2
-a 272.2 90.2 266.6 104.3
-a 272.2 90.2 286.3 84.6
-a 277.9 28.1 286.3 39.4
-a 210.1 95.9 221.4 104.3
-a 286.3 39.4 290.6 50.7
-a 221.4 104.3 232.7 108.6
-a 290.6 50.7 292.0 62.0
-a 232.7 108.6 244.0 110.0
-a 292.0 62.0 290.6 73.3
-a 244.0 110.0 255.3 108.6
-a 290.6 73.3 286.3 84.6
-a 255.3 108.6 266.6 104.3
-a 286.3 84.6 277.9 95.9
-a 266.6 104.3 277.9 95.9
t 76 130 2,000,000 messy faces
t 244 130 3,000 tidy ones
t 160 156 The same shape, with a new clean net over it.
t 160 173 Now it can be animated

UV unwrapping ?
- 20 46 70 46
- 70 46 70 96
- 70 96 20 96
- 20 96 20 46
- 20 46 42 26
- 42 26 92 26
- 92 26 70 46
- 92 26 92 76
- 92 76 70 96
t 45 76 1
t 56 41 2
t 81 66 3
>a 104 62 160 62 unfold
-a 168 46 204 46
-a 204 46 204 82
-a 204 82 168 82
-a 168 82 168 46
t 186 68 6
-a 204 46 240 46
-a 240 46 240 82
-a 240 82 204 82
-a 204 82 204 46
t 222 68 1
-a 240 46 276 46
-a 276 46 276 82
-a 276 82 240 82
-a 240 82 240 46
t 258 68 3
-a 276 46 312 46
-a 312 46 312 82
-a 312 82 276 82
-a 276 82 276 46
t 294 68 5
-a 204 10 240 10
-a 240 10 240 46
-a 240 46 204 46
-a 204 46 204 10
t 222 32 2
-a 204 82 240 82
-a 240 82 240 118
-a 240 118 204 118
-a 204 118 204 82
t 222 104 4
t 56 116 3D box
t 278 108 flat
t 160 142 Like peeling an orange and pressing the peel
t 160 160 flat, so that you can paint on it

Rigging ?
- 61 36 58 42
- 58 42 26 42
- 26 42 26 54
- 26 54 56 56
- 56 56 56 82
- 56 82 50 122
- 50 122 64 122
- 64 122 70 88
- 70 88 76 122
- 76 122 90 122
- 90 122 84 82
- 84 82 84 56
- 84 56 114 54
- 114 54 114 42
- 114 42 82 42
- 82 42 79 36
o 70 24 14
- 231 36 228 42
- 228 42 196 42
- 196 42 196 54
- 196 54 226 56
- 226 56 226 82
- 226 82 220 122
- 220 122 234 122
- 234 122 240 88
- 240 88 246 122
- 246 122 260 122
- 260 122 254 82
- 254 82 254 56
- 254 56 284 54
- 284 54 284 42
- 284 42 252 42
- 252 42 249 36
o 240 24 14
-a 240 24 240 48
-a 240 48 240 80
-a 241.5 25 241.5 49
-a 241.5 49 241.5 81
-a 202 48 220 48
-a 220 48 240 48
-a 240 48 260 48
-a 260 48 278 48
-a 203.5 49 221.5 49
-a 221.5 49 241.5 49
-a 241.5 49 261.5 49
-a 261.5 49 279.5 49
-a 227 118 231 99
-a 231 99 234 80
-a 234 80 246 80
-a 246 80 249 99
-a 249 99 253 118
-a 228.5 119 232.5 100
-a 232.5 100 235.5 81
-a 235.5 81 247.5 81
-a 247.5 81 250.5 100
-a 250.5 100 254.5 119
O 240 24 3
O 240 48 3
O 240 80 3
O 202 48 3
O 220 48 3
O 260 48 3
O 278 48 3
O 227 118 3
O 231 99 3
O 249 99 3
O 253 118 3
>a 126 70 182 70
t 70 138 a statue
t 240 138 bones and joints
t 160 166 Now somebody can lift its arm

Skinning ?
- 16 34 120 34
- 120 34 128 38
- 128 38 180 8
- 16 72 118 72
- 118 72 136 66
- 136 66 196 34
- 20 53 124 53
- 20 55 124 55
-a 124 53 186 20
-a 124 55 187 22
O 124 54 5
O 40 72 4
O 124 71 4
O 172 47 4
t 56 24 upper arm
l 206 22 lower arm
> 40 98 40 80
> 124 98 124 80
> 218 98 177 54
t 40 120 upper 100 %^lower 0 %
t 134 120 upper 50 %^lower 50 %
t 236 120 upper 0 %^lower 100 %
t 160 154 Which bone pulls this point, and how much?
t 160 171 At the elbow, both pull a little

Keyframe ?
b 30 12 40 62
O 62 44 3
b 250 12 40 62
-a 250 14 226 24
-a 226 24 226 84
-a 226 84 250 72
O 232 54 3
t 50 90 shut
t 268 90 open
- 50 110 270 110
- 50 106 50 114
- 61 106 61 114
- 72 106 72 114
- 83 106 83 114
- 94 106 94 114
- 105 106 105 114
- 116 106 116 114
- 127 106 127 114
- 138 106 138 114
- 149 106 149 114
- 160 106 160 114
- 171 106 171 114
- 182 106 182 114
- 193 106 193 114
- 204 106 204 114
- 215 106 215 114
- 226 106 226 114
- 237 106 237 114
- 248 106 248 114
- 259 106 259 114
- 270 106 270 114
O 50 110 7
O 270 110 7
t 50 134 frame 0
t 270 134 frame 20
t 160 164 You fix only these two poses by hand

Blend tree ?
- 36 58 36 36
- 36 58 41.5 69.8
- 41.5 69.8 45.9 82
- 36 58 31.6 70.2
- 31.6 70.2 25.1 81.5
- 36 40 32.9 48.5
- 32.9 48.5 31.4 57.3
- 36 40 39.1 48.5
- 39.1 48.5 43.6 56.3
o 36 30 6
-a 280 58 284.6 36.5
-a 280 58 291.3 64.5
-a 291.3 64.5 292.4 77.5
-a 280 58 275.6 70.2
-a 275.6 70.2 263 73.6
-a 283.7 40.4 276.8 46.2
-a 276.8 46.2 282.6 53.1
-a 283.7 40.4 289.5 47.3
-a 289.5 47.3 297.3 42.8
o 285.8 30.6 6
t 36 104 walk: 2
t 280 104 run: 6
- 70 34 246 80
-a 70 80 246 34
- 202 24 202 96
O 202 45.5 4
o 202 68.5 4
l 210 62 25 %
t 182 36 75 %
z 70 98 176 5
O 202 100 7
t 158 124 speed 5
t 160 148 The faster you push the stick,
t 160 166 the more of the run is mixed into the walk

Animation state machine ?
b 10 20 64 34 Sit
b 116 20 64 34 Stand
a 226 20 76 34 Run
a 226 92 76 34 Jump
> 76 30 113 30
> 113 44 76 44
> 182 30 223 30
> 223 44 182 44
>a 254 56 254 89
>a 276 89 276 56
>r 60 56 222 108
-r 130 72 150 92
-r 150 72 130 92
tr 98 108 no arrow, no jump
t 160 150 The hero is always in one box and may move
t 160 168 only along an arrow. From a chair: no jump

Root motion ?
tr 72 14 pushed by code
t 236 14 carried by the step
- 14 100 146 100
- 40 76 40 54
- 40 76 45.5 87.8
- 45.5 87.8 49.9 100
- 40 76 35.6 88.2
- 35.6 88.2 28.7 99.2
- 40 58 36.9 66.5
- 36.9 66.5 35.4 75.3
- 40 58 43.1 66.5
- 43.1 66.5 47.6 74.3
o 40 48 6
-r 120 76 120 54
-r 120 76 125.5 87.8
-r 125.5 87.8 129.9 100
-r 120 76 115.6 88.2
-r 115.6 88.2 108.7 99.2
-r 120 58 116.9 66.5
-r 116.9 66.5 115.4 75.3
-r 120 58 123.1 66.5
-r 123.1 66.5 127.6 74.3
o 120 48 6
- 174 100 306 100
- 200 76 200 54
- 200 76 205.5 87.8
- 205.5 87.8 209.9 100
- 200 76 195.6 88.2
- 195.6 88.2 188.7 99.2
- 200 58 196.9 66.5
- 196.9 66.5 195.4 75.3
- 200 58 203.1 66.5
- 203.1 66.5 207.6 74.3
o 200 48 6
-a 270 76 270 54
-a 270 76 275.5 87.8
-a 275.5 87.8 279.9 100
-a 270 76 265.6 88.2
-a 265.6 88.2 258.7 99.2
-a 270 58 266.9 66.5
-a 266.9 66.5 265.4 75.3
-a 270 58 273.1 66.5
-a 273.1 66.5 277.6 74.3
o 270 48 6
>a 200 114 270 114
t 235 132 1 m step, moves 1 m
>r 40 114 120 114
tr 80 132 feet slide on ice
t 160 156 How far it goes is stored in the animation:
t 160 173 the feet never slide

Idle animation ?
- 46 76 46 54
- 46 76 47.8 88.9
- 47.8 88.9 48.7 101.8
- 46 76 44.2 88.9
- 44.2 88.9 43.3 101.8
- 46 58 42.9 66.5
- 42.9 66.5 41.4 75.3
- 46 58 49.1 66.5
- 49.1 66.5 53.6 74.3
o 46 48 6
-a 124 76 124 54
-a 124 76 125.8 88.9
-a 125.8 88.9 126.7 101.8
-a 124 76 122.2 88.9
-a 122.2 88.9 121.3 101.8
-a 124 58 118.2 64.9
-a 118.2 64.9 121.3 73.4
-a 124 58 129.8 64.9
-a 129.8 64.9 126.7 73.4
o 124 48 6
-a 202 76 202 54
-a 202 76 203.8 88.9
-a 203.8 88.9 204.7 101.8
-a 202 76 200.2 88.9
-a 200.2 88.9 199.3 101.8
-a 202 58 198.9 66.5
-a 198.9 66.5 197.4 75.3
-a 202 58 208.9 52.2
-a 208.9 52.2 210.5 43.4
o 202 48 6
-a 280 76 280 54
-a 280 76 288.4 86
-a 288.4 86 289.5 98.9
-a 280 76 278.6 88.9
-a 278.6 88.9 277.7 101.9
-a 280 58 276.9 66.5
-a 276.9 66.5 275.4 75.3
-a 280 58 283.1 66.5
-a 283.1 66.5 287.6 74.3
o 280 48 6
- 14 103 306 103
t 46 24 you stop
t 124 24 breathes
t 202 24 scratches
t 280 24 taps a foot
t 160 124 no button pressed for 20 seconds
t 160 150 Nothing happens, yet the hero does not freeze
t 160 168 like a photo

Walk cycle ?
- 44 64 44 42
-a 44 64 49.5 75.8
-a 49.5 75.8 53.9 88
- 44 64 39.6 76.2
- 39.6 76.2 32.7 87.2
- 44 46 40.2 54.2
- 40.2 54.2 38.6 63
- 44 46 47.8 54.2
- 47.8 54.2 53.6 61.1
o 44 36 6
t 44 20 1
> 70 56 92 56
- 120 62 120 40
-a 120 62 120 75
-a 120 75 120 88
- 120 62 125.5 73.8
- 125.5 73.8 118 84.4
- 120 44 118.7 52.9
- 118.7 52.9 118.7 61.9
- 120 44 121.3 52.9
- 121.3 52.9 124.3 61.4
o 120 34 6
t 120 20 2
> 146 56 168 56
- 196 64 196 42
-a 196 64 191.6 76.2
-a 191.6 76.2 184.7 87.2
- 196 64 201.5 75.8
- 201.5 75.8 205.9 88
- 196 46 192.2 54.2
- 192.2 54.2 190.6 63
- 196 46 199.8 54.2
- 199.8 54.2 205.6 61.1
o 196 36 6
t 196 20 3
> 222 56 244 56
- 272 62 272 40
-a 272 62 277.5 73.8
-a 277.5 73.8 270 84.4
- 272 62 272 75
- 272 75 272 88
- 272 44 270.7 52.9
- 270.7 52.9 270.7 61.9
- 272 44 273.3 52.9
- 273.3 52.9 276.3 61.4
o 272 34 6
t 272 20 4
- 16 89 304 89
-a 272 94 272 112
-a 272 112 44 112
>a 44 112 44 95
t 160 130 then 1 again
t 160 154 Picture 4 leads back into picture 1,
t 160 171 so four drawings stroll for ever

Tweening ?
b 10 50 40 40 A
b 270 20 40 40 A
a 75 42.5 40 40 A
t 95 116 5
a 140 35 40 40 A
t 160 116 10
a 205 27.5 40 40 A
t 225 116 15
t 30 116 0
t 290 116 20
t 30 134 yours
t 290 134 yours
t 160 134 made by the computer
t 160 164 You give the first and last, it draws the middle

Boolean operation ?
- 10 30 50 30
- 50 30 50 70
- 50 70 10 70
- 10 70 10 30
- 70 70 68.5 77.7
- 68.5 77.7 64.1 84.1
- 64.1 84.1 57.7 88.5
- 57.7 88.5 50 90
- 50 90 42.3 88.5
- 42.3 88.5 35.9 84.1
- 35.9 84.1 31.5 77.7
- 31.5 77.7 30 70
- 30 70 31.5 62.3
- 31.5 62.3 35.9 55.9
- 35.9 55.9 42.3 51.5
- 42.3 51.5 50 50
- 50 50 57.7 51.5
- 57.7 51.5 64.1 55.9
- 64.1 55.9 68.5 62.3
- 68.5 62.3 70 70
t 40 112 two shapes
> 78 58 98 58
-a 146 50 146 30
-a 146 30 106 30
-a 106 30 106 70
-a 106 70 126 70
-a 146 50 152.6 51.1
-a 152.6 51.1 158.5 54.4
-a 158.5 54.4 162.9 59.4
-a 162.9 59.4 165.5 65.5
-a 165.5 65.5 165.9 72.2
-a 165.9 72.2 164 78.7
-a 164 78.7 160.1 84.1
-a 160.1 84.1 154.7 88
-a 154.7 88 148.2 89.9
-a 148.2 89.9 141.5 89.5
-a 141.5 89.5 135.4 86.9
-a 135.4 86.9 130.4 82.5
-a 130.4 82.5 127.1 76.6
-a 127.1 76.6 126 70
-a 110 31 110 69
-a 114.5 31 114.5 69
-a 119 31 119 69
-a 123.5 31 123.5 69
-a 128 31 128 69
-a 132.5 31 132.5 69
-a 137 31 137 69
-a 141.5 31 141.5 69
-a 146 31 146 69
-a 130 70 130 82
-a 134 70 134 86
-a 138 70 138 88.3
-a 142 70 142 89.6
-a 146 50 146 90
-a 150 50.4 150 89.6
-a 154 51.7 154 88.3
-a 158 54 158 86
-a 162 58 162 82
-a 224 50 224 30
-a 224 30 184 30
-a 184 30 184 70
-a 184 70 204 70
-a 204 70 204.5 65.5
-a 204.5 65.5 206 61.3
-a 206 61.3 208.4 57.5
-a 208.4 57.5 211.5 54.4
-a 211.5 54.4 215.3 52
-a 215.3 52 219.5 50.5
-a 219.5 50.5 224 50
-a 188 31 188 70
-a 192.3 31 192.3 70
-a 196.6 31 196.6 70
-a 200.9 31 200.9 70
-a 205.2 31 205.2 63.2
-a 209.5 31 209.5 56.2
-a 213.8 31 213.8 52.8
-a 218.1 31 218.1 50.9
-a 222.4 31 222.4 50.1
-a 286 50 286 70
-a 286 70 266 70
-a 266 70 266.5 65.5
-a 266.5 65.5 268 61.3
-a 268 61.3 270.4 57.5
-a 270.4 57.5 273.5 54.4
-a 273.5 54.4 277.3 52
-a 277.3 52 281.5 50.5
-a 281.5 50.5 286 50
-a 270 58 270 70
-a 274 54 274 70
-a 278 51.7 278 70
-a 282 50.4 282 70
t 136 112 add
t 204 112 cut away
t 276 112 only shared
t 160 144 A cookie cutter for shapes: one shape
t 160 162 joins, cuts or crosses another

Modular kit ?
-a 12 10 42 10
-a 42 10 42 40
-a 42 40 12 40
-a 12 40 12 10
t 27 54 wall
-a 60 10 90 10
-a 90 10 90 40
-a 90 40 60 40
-a 60 40 60 10
b 69 17 12 14
t 75 54 window
-a 12 64 42 64
-a 42 64 42 94
-a 42 94 12 94
-a 12 94 12 64
s 22 73 10 21
t 27 108 door
-a 60 94 75 72
-a 75 72 90 94
-a 90 94 60 94
t 75 108 roof
>a 104 60 126 60
-a 136 80 151 58
-a 151 58 166 80
-a 166 80 136 80
-a 166 80 181 58
-a 181 58 196 80
-a 196 80 166 80
-a 136 80 166 80
-a 166 80 166 110
-a 166 110 136 110
-a 136 110 136 80
s 146 89 10 21
-a 166 80 196 80
-a 196 80 196 110
-a 196 110 166 110
-a 166 110 166 80
b 175 87 12 14
-a 214 50 229 28
-a 229 28 244 50
-a 244 50 214 50
-a 274 50 289 28
-a 289 28 304 50
-a 304 50 274 50
-a 214 50 244 50
-a 244 50 244 80
-a 244 80 214 80
-a 214 80 214 50
b 223 57 12 14
-a 244 80 259 58
-a 259 58 274 80
-a 274 80 244 80
-a 274 50 304 50
-a 304 50 304 80
-a 304 80 274 80
-a 274 80 274 50
b 283 57 12 14
-a 214 80 244 80
-a 244 80 244 110
-a 244 110 214 110
-a 214 110 214 80
b 223 87 12 14
-a 244 80 274 80
-a 274 80 274 110
-a 274 110 244 110
-a 244 110 244 80
s 254 89 10 21
-a 274 80 304 80
-a 304 80 304 110
-a 304 110 274 110
-a 274 110 274 80
t 160 138 4 pieces, and every edge fits every other.
t 160 156 Build a hut today and a castle tomorrow

High-poly bake ?
- 60 56 59.5 58.7
- 59.5 58.7 58.1 61.1
- 58.1 61.1 56 62.9
- 56 62.9 53.4 63.9
- 53.4 63.9 50.6 63.9
- 50.6 63.9 48 62.9
- 48 62.9 45.9 61.1
- 45.9 61.1 44.5 58.7
- 44.5 58.7 44 56
- 44 56 44.5 53.3
- 44.5 53.3 45.9 50.9
- 45.9 50.9 48 49.1
- 48 49.1 50.6 48.1
- 50.6 48.1 53.4 48.1
- 53.4 48.1 56 49.1
- 56 49.1 58.1 50.9
- 58.1 50.9 59.5 53.3
- 59.5 53.3 60 56
- 68 56 67 61.5
- 67 61.5 64.3 66.3
- 64.3 66.3 60 69.9
- 60 69.9 54.8 71.8
- 54.8 71.8 49.2 71.8
- 49.2 71.8 44 69.9
- 44 69.9 39.7 66.3
- 39.7 66.3 37 61.5
- 37 61.5 36 56
- 36 56 37 50.5
- 37 50.5 39.7 45.7
- 39.7 45.7 44 42.1
- 44 42.1 49.2 40.2
- 49.2 40.2 54.8 40.2
- 54.8 40.2 60 42.1
- 60 42.1 64.3 45.7
- 64.3 45.7 67 50.5
- 67 50.5 68 56
- 76 56 74.6 64.2
- 74.6 64.2 70.4 71.4
- 70.4 71.4 64 76.8
- 64 76.8 56.2 79.6
- 56.2 79.6 47.8 79.6
- 47.8 79.6 40 76.8
- 40 76.8 33.6 71.4
- 33.6 71.4 29.4 64.2
- 29.4 64.2 28 56
- 28 56 29.4 47.8
- 29.4 47.8 33.6 40.6
- 33.6 40.6 40 35.2
- 40 35.2 47.8 32.4
- 47.8 32.4 56.2 32.4
- 56.2 32.4 64 35.2
- 64 35.2 70.4 40.6
- 70.4 40.6 74.6 47.8
- 74.6 47.8 76 56
- 84 56 82.1 66.9
- 82.1 66.9 76.5 76.6
- 76.5 76.6 68 83.7
- 68 83.7 57.6 87.5
- 57.6 87.5 46.4 87.5
- 46.4 87.5 36 83.7
- 36 83.7 27.5 76.6
- 27.5 76.6 21.9 66.9
- 21.9 66.9 20 56
- 20 56 21.9 45.1
- 21.9 45.1 27.5 35.4
- 27.5 35.4 36 28.3
- 36 28.3 46.4 24.5
- 46.4 24.5 57.6 24.5
- 57.6 24.5 68 28.3
- 68 28.3 76.5 35.4
- 76.5 35.4 82.1 45.1
- 82.1 45.1 84 56
- 92 56 89.6 69.7
- 89.6 69.7 82.6 81.7
- 82.6 81.7 72 90.6
- 72 90.6 58.9 95.4
- 58.9 95.4 45.1 95.4
- 45.1 95.4 32 90.6
- 32 90.6 21.4 81.7
- 21.4 81.7 14.4 69.7
- 14.4 69.7 12 56
- 12 56 14.4 42.3
- 14.4 42.3 21.4 30.3
- 21.4 30.3 32 21.4
- 32 21.4 45.1 16.6
- 45.1 16.6 58.9 16.6
- 58.9 16.6 72 21.4
- 72 21.4 82.6 30.3
- 82.6 30.3 89.6 42.3
- 89.6 42.3 92 56
- 60 56 92 56
- 59.7 58.1 90.6 66.4
- 58.9 60 86.6 76
- 57.7 61.7 80.3 84.3
- 56 62.9 72 90.6
- 54.1 63.7 62.4 94.6
- 52 64 52 96
- 49.9 63.7 41.6 94.6
- 48 62.9 32 90.6
- 46.3 61.7 23.7 84.3
- 45.1 60 17.4 76
- 44.3 58.1 13.4 66.4
- 44 56 12 56
- 44.3 53.9 13.4 45.6
- 45.1 52 17.4 36
- 46.3 50.3 23.7 27.7
- 48 49.1 32 21.4
- 49.9 48.3 41.6 17.4
- 52 48 52 16
- 54.1 48.3 62.4 17.4
- 56 49.1 72 21.4
- 57.7 50.3 80.3 27.7
- 58.9 52 86.6 36
- 59.7 53.9 90.6 45.6
-a 32 39.9 35.3 39.7
-a 35.3 39.7 38.7 38.4
-a 38.7 38.4 42 36.8
-a 42 36.8 45.3 36
-a 45.3 36 48.7 36.5
-a 48.7 36.5 52 38
-a 52 38 55.3 39.5
-a 55.3 39.5 58.7 40
-a 58.7 40 62 39.2
-a 62 39.2 65.3 37.6
-a 65.3 37.6 68.7 36.3
-a 68.7 36.3 72 36.1
-a 32 45.9 35.3 45.7
-a 35.3 45.7 38.7 44.4
-a 38.7 44.4 42 42.8
-a 42 42.8 45.3 42
-a 45.3 42 48.7 42.5
-a 48.7 42.5 52 44
-a 52 44 55.3 45.5
-a 55.3 45.5 58.7 46
-a 58.7 46 62 45.2
-a 62 45.2 65.3 43.6
-a 65.3 43.6 68.7 42.3
-a 68.7 42.3 72 42.1
-a 32 51.9 35.3 51.7
-a 35.3 51.7 38.7 50.4
-a 38.7 50.4 42 48.8
-a 42 48.8 45.3 48
-a 45.3 48 48.7 48.5
-a 48.7 48.5 52 50
-a 52 50 55.3 51.5
-a 55.3 51.5 58.7 52
-a 58.7 52 62 51.2
-a 62 51.2 65.3 49.6
-a 65.3 49.6 68.7 48.3
-a 68.7 48.3 72 48.1
-a 40 68 35 74
-a 35 74 36 82
-a 64 68 69 74
-a 69 74 68 82
>a 98 56 114 56
a 118 16 80 80
-a 138 39.9 141.3 39.7
-a 141.3 39.7 144.7 38.4
-a 144.7 38.4 148 36.8
-a 148 36.8 151.3 36
-a 151.3 36 154.7 36.5
-a 154.7 36.5 158 38
-a 158 38 161.3 39.5
-a 161.3 39.5 164.7 40
-a 164.7 40 168 39.2
-a 168 39.2 171.3 37.6
-a 171.3 37.6 174.7 36.3
-a 174.7 36.3 178 36.1
-a 138 45.9 141.3 45.7
-a 141.3 45.7 144.7 44.4
-a 144.7 44.4 148 42.8
-a 148 42.8 151.3 42
-a 151.3 42 154.7 42.5
-a 154.7 42.5 158 44
-a 158 44 161.3 45.5
-a 161.3 45.5 164.7 46
-a 164.7 46 168 45.2
-a 168 45.2 171.3 43.6
-a 171.3 43.6 174.7 42.3
-a 174.7 42.3 178 42.1
-a 138 51.9 141.3 51.7
-a 141.3 51.7 144.7 50.4
-a 144.7 50.4 148 48.8
-a 148 48.8 151.3 48
-a 151.3 48 154.7 48.5
-a 154.7 48.5 158 50
-a 158 50 161.3 51.5
-a 161.3 51.5 164.7 52
-a 164.7 52 168 51.2
-a 168 51.2 171.3 49.6
-a 171.3 49.6 174.7 48.3
-a 174.7 48.3 178 48.1
-a 146 68 141 74
-a 141 74 142 82
-a 170 68 175 74
-a 175 74 174 82
>a 202 56 218 56
- 305 71.3 283.3 93
- 283.3 93 252.7 93
- 252.7 93 231 71.3
- 231 71.3 231 40.7
- 231 40.7 252.7 19
- 252.7 19 283.3 19
- 283.3 19 305 40.7
- 305 40.7 305 71.3
- 268 56 305 71.3
- 268 56 283.3 93
- 268 56 252.7 93
- 268 56 231 71.3
- 268 56 231 40.7
- 268 56 252.7 19
- 268 56 283.3 19
- 268 56 305 40.7
-a 248 39.9 251.3 39.7
-a 251.3 39.7 254.7 38.4
-a 254.7 38.4 258 36.8
-a 258 36.8 261.3 36
-a 261.3 36 264.7 36.5
-a 264.7 36.5 268 38
-a 268 38 271.3 39.5
-a 271.3 39.5 274.7 40
-a 274.7 40 278 39.2
-a 278 39.2 281.3 37.6
-a 281.3 37.6 284.7 36.3
-a 284.7 36.3 288 36.1
-a 248 45.9 251.3 45.7
-a 251.3 45.7 254.7 44.4
-a 254.7 44.4 258 42.8
-a 258 42.8 261.3 42
-a 261.3 42 264.7 42.5
-a 264.7 42.5 268 44
-a 268 44 271.3 45.5
-a 271.3 45.5 274.7 46
-a 274.7 46 278 45.2
-a 278 45.2 281.3 43.6
-a 281.3 43.6 284.7 42.3
-a 284.7 42.3 288 42.1
-a 248 51.9 251.3 51.7
-a 251.3 51.7 254.7 50.4
-a 254.7 50.4 258 48.8
-a 258 48.8 261.3 48
-a 261.3 48 264.7 48.5
-a 264.7 48.5 268 50
-a 268 50 271.3 51.5
-a 271.3 51.5 274.7 52
-a 274.7 52 278 51.2
-a 278 51.2 281.3 49.6
-a 281.3 49.6 284.7 48.3
-a 284.7 48.3 288 48.1
-a 256 68 251 74
-a 251 74 252 82
-a 280 68 285 74
-a 285 74 284 82
t 52 116 2,000,000^faces
t 158 116 wrinkles saved^as a picture
t 268 116 500 faces,^same wrinkles
t 160 154 The light model only wears a photo
t 160 171 of the heavy one's details

Manifold mesh ?
- 34 20 94 20
- 94 20 94 80
- 94 80 34 80
- 34 80 34 20
- 34 20 54 6
- 54 6 114 6
- 114 6 94 20
- 114 6 114 66
- 114 66 94 80
-a 206 20 266 20
-a 266 20 266 80
-a 266 80 206 80
-a 206 80 206 20
-a 206 20 226 6
-a 226 6 286 6
-a 286 6 266 20
-a 286 6 286 66
-a 286 66 266 80
-r 48 54 76 48
-r 76 48 80 68
-r 80 68 54 72
-r 54 72 48 54
>r 56 76 54 104
>r 64 76 64 104
>r 72 74 74 104
-a 210 28 262 28
-a 210 39 262 39
-a 210 50 262 50
-a 210 61 262 61
-a 210 72 262 72
tr 74 122 a hole: it leaks
t 246 122 closed: holds water
t 160 150 Could you fill it with water?
t 160 168 Only then will the 3D printer take it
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

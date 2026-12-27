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

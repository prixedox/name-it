// Diagrams on a 320 x 180 grid. First line: Term, with " ?" when the picture alone is enough to name it. Then one shape per line, "^" breaks a label.
// b box, a accent box, r red box, g dashed box, f frame with a title: x y w h label. c cylinder, C accent cylinder: x y w h label.
// > arrow, >a accent, >r red, ~ dashed arrow, - line, -a accent line, -r red line: x1 y1 x2 y2 label. t text, tr red text: x y label (centred).
// Screens: s solid button: x y w h label. z grey content: x y w h. l text from the left: x y label. m mouse pointer: x y.
// o circle, O solid circle: x y radius label. R loading arc: x y radius. P switch, k checkbox: x y on|off.
// T table: x y widths rows, rows split by "|", cells by ","; * accent cell, ! red cell, ~ faded cell.
const TEXT = `
Jank ?
t 160 22 Time for each picture on the screen
a 20 100 24 30
a 50 100 24 30
a 80 100 24 30
r 110 40 24 90
a 140 100 24 30
a 170 100 24 30
a 200 100 24 30
- 14 90 306 90
t 268 82 limit 16 ms
tr 122 150 120 ms, you see a jump

Scroll restoration ?
f 10 20 84 120 List
z 18 48 68 18
a 18 72 68 24 Row 57
z 18 102 68 18
>a 98 70 130 70
f 134 20 60 120 Row 57
>a 198 70 222 70
t 210 58 Back
f 226 20 84 120 List
z 234 48 68 18
a 234 72 68 24 Row 57
z 234 102 68 18
t 160 164 Back at the same place

Core Web Vitals
a 10 40 92 70 Main content^2.5 s
a 114 40 92 70 Reaction^200 ms
a 218 40 92 70 Movement^0.1
t 56 130 loads
t 160 130 answers
t 264 130 stays still
t 160 164 Google measures these three

Redirect ?
b 8 30 110 44 /contact.php
>a 122 52 192 52 moved to
a 196 30 116 44 /contact
o 60 130 16 You
>a 80 124 190 82
t 160 166 Old link, new page, no error

Structured data ?
f 8 24 128 116 Page
l 18 66 Novak Bakery
l 18 92 Main Street 5
l 18 118 7:00 to 15:00
>a 142 82 176 82
T 182 40 56,72 *name,Novak|*address,Main St.|*open,7 to 15
t 160 164 The machine knows what each line is

Sitemap ?
f 90 10 140 136 For Google
l 104 48 /
l 104 70 /houses
l 104 92 /about
l 104 114 /contact
o 40 80 22 Robot
>a 66 80 86 80
t 160 168 All pages in one list

Canonical URL ?
b 8 14 124 34 /shoe?color=red
b 8 62 124 34 /shoe?sort=price
b 8 110 124 34 /sale/shoe
>a 136 31 204 68
>a 136 79 204 79
>a 136 127 204 90
a 208 56 100 46 /shoe
t 160 168 One of them is the main one

Input mask ?
f 30 30 260 80 Date
a 44 62 28 34 0
a 76 62 28 34 1
t 112 84 .
a 120 62 28 34 1
a 152 62 28 34 2
t 188 84 .
g 196 62 80 34 YYYY
t 160 146 Dots appear by themselves

Autosave ?
f 60 16 200 108 Settings
l 76 60 Sound
P 210 50 on
l 76 96 Map
P 210 86 off
a 110 134 100 30 Saved

Step size ?
s 20 50 44 40 -
b 72 50 90 40 20 kg
s 170 50 44 40 +
>a 218 70 240 70
a 244 50 68 40 22.5 kg
t 160 130 One tap adds 2.5

Level design
b 8 60 52 44 Start
> 62 82 86 82
r 90 60 52 44 Fight
> 144 70 170 44
> 144 94 170 122
a 174 20 60 44 Secret
b 174 106 60 44 Rest
> 236 44 260 70
> 236 126 260 96
s 262 62 50 44 End

Landmark ?
b 14 100 34 40
b 54 92 34 48
b 200 98 34 42
b 240 104 34 36
a 126 22 40 118 Tower
o 290 124 10
~ 278 116 172 50
t 160 164 Seen from everywhere

Point of interest ?
g 10 14 300 132
-a 20 126 100 90
-a 100 90 190 104
-a 190 104 300 40
O 100 90 9
O 190 104 9
O 270 58 9
t 100 74 Cave
t 190 130 Wreck
t 250 40 Old mill
t 160 166 A reason to stop on the way

Minimap ?
f 20 14 280 130 Game
o 256 74 32
O 256 78 5
t 240 62 x
t 272 60 x
z 40 90 60 40
z 120 70 50 60
t 160 164 A small view from above, in the corner

Fast travel ?
g 10 20 300 110
O 50 100 9
O 262 50 9
t 50 78 Village
t 262 86 Harbour
~ 66 94 246 56
t 160 158 Click, and you are there

Quality-of-life improvement ?
b 14 24 40 30 click
b 58 24 40 30 click
b 14 62 40 30 click
b 58 62 40 30 click
b 14 100 40 30 click
b 58 100 40 30 click
>a 116 78 176 78
s 184 54 120 48 Take all
t 160 162 The same work, less annoying

Exploit ?
b 20 30 90 44 Buy for 10
a 210 30 90 44 Sell for 12
>a 114 44 206 44
>r 206 64 114 64
tr 160 104 plus 2 each round, forever
t 160 150 The rules allow it, but nobody wanted it

Cache invalidation ?
s 20 50 90 36 new price
> 114 68 176 68
a 180 50 110 36 old copy
- 180 46 290 90
- 180 90 290 46
t 65 112 data changes
t 235 112 copy is deleted
t 160 150 Next time it is loaded fresh

Distributed lock ?
g 20 20 80 30 server 1
b 20 65 80 30 server 2
b 20 110 80 30 server 3
> 104 35 196 70
~ 104 80 196 80
~ 104 125 196 90
s 200 62 90 36 lock
t 245 125 one gets it

Expand and contract ?
b 15 55 60 34 old
> 79 72 111 72
b 115 35 70 34 old
s 115 75 70 34 new
> 189 72 226 72
s 230 55 70 34 new
t 45 135 before
t 150 135 both
t 265 135 after

Background removal ?
a 20 40 110 80 
- 20 60 54 60
- 96 60 130 60
- 20 100 54 100
- 96 100 130 100
o 75 80 20
> 142 80 186 80
o 245 80 20
t 75 142 messy photo
t 245 142 only the subject

Atmospheric perspective ?
- 20 120 90 60
- 90 60 140 120
- 113 88 160 46
- 160 46 215 120
- 190 86 240 36
- 240 36 300 120
- 20 120 300 120
t 80 142 near: strong
t 245 142 far: pale, blue

Object pooling ?
b 16 50 104 74 pool
o 40 104 7
o 68 104 7
o 96 104 7
s 204 50 104 74 game
o 256 104 7
> 124 70 200 70
t 162 58 take one
> 200 108 124 108
t 162 130 give it back
t 160 164 nothing is made or deleted

Return policy ?
b 16 56 84 50 customer
b 220 56 84 50 shop
> 104 68 216 68
t 160 58 goods back
> 216 94 104 94
t 160 114 money back
t 160 150 14 days, unused, with receipt

Open rate ?
b 16 40 60 40 sent
t 46 100 800
> 80 60 126 60
s 130 40 60 40 opened
t 160 100 200
t 250 66 200 of 800
t 250 92 = 25 %
t 160 150 opened mails out of all mails

Testimonial ?
b 40 24 240 74
t 160 52 "Fixed in 20 minutes,
t 160 76 on a Sunday!"
o 60 124 12
t 126 130 Jana, Brno
t 160 164 real words, real name

Jigsaw method ?
b 14 30 60 34 A A
b 14 74 60 34 B B
b 14 118 60 34 C C
t 44 172 learn one part
> 86 92 150 92
s 160 30 80 34 A B C
s 160 118 80 34 A B C
t 200 172 teach each other

Reading comprehension ?
b 20 30 110 100 text
t 75 150 what it says
> 136 80 180 80
o 226 80 34 Why?
t 226 150 what it means

Answer key ?
b 24 34 100 110 1  __
t 74 160 for pupils
~ 130 88 180 88
s 186 34 100 110 1  b
t 236 160 for the teacher

Merged cells ?
b 20 40 40 34
b 60 40 40 34
b 100 40 40 34
> 146 57 180 57
s 186 40 120 34 Title
t 80 100 three cells
t 246 100 one cell

Flowchart ?
b 14 70 70 36 Start
> 84 88 116 88
o 150 88 32 Yes?
> 182 88 214 88
s 218 70 76 36 Done
> 150 120 150 146
b 112 148 76 30 Fix it

Swimlane diagram ?
- 10 68 310 68
- 10 126 310 126
t 40 44 Sales
t 40 102 Store
t 40 160 Office
b 76 22 64 32 order
> 140 40 166 84
s 150 84 64 32 pack
> 214 102 238 144
b 224 144 72 32 invoice

Thesis statement ?
s 90 16 140 36 claim
> 120 54 64 96
> 160 54 160 96
> 200 54 256 96
b 20 100 84 36 reason 1
b 118 100 84 36 reason 2
b 216 100 84 36 reason 3

Counterargument ?
s 20 30 110 40 my claim
b 190 30 110 40 "But ..."
> 188 50 134 50
b 105 120 110 40 my answer
> 245 72 190 118

Plagiarism ?
b 24 30 110 90 source
r 190 30 110 90 my essay
> 138 75 184 75
t 160 150 copied, and no name given

Shift schedule ?
t 60 16 Mon
t 140 16 Tue
t 220 16 Wed
s 26 30 70 30 Petra
b 106 30 70 30 Omar
s 186 30 70 30 Petra
b 26 80 70 30 Omar
s 106 80 70 30 Petra
b 186 80 70 30 Omar
t 160 150 early on top, late below

Exit ticket ?
s 30 40 110 60 lesson
> 142 70 186 70
b 190 40 100 60 1 question
t 160 140 the last 3 minutes

Cash on delivery ?
s 24 40 90 50 shop
> 116 65 200 65 parcel
b 204 40 90 50 door
> 204 110 116 110 money

Preheader ?
s 24 30 100 36 subject
b 130 30 160 36 a bit more ...
b 24 90 266 36 the next mail
t 160 155 all of this before the click

Change order ?
s 20 40 80 50 contract
> 104 65 126 65
b 130 40 80 50 + 1 door
> 214 65 236 65
s 240 40 64 50 sign
t 160 140 + 480 euros, + 2 days

Deadline ?
> 20 90 300 90
s 30 50 60 28 step 1
s 110 50 60 28 step 2
b 230 40 60 100 Fri 12:00

Contingency ?
s 30 50 200 50 budget 10,000
b 234 50 56 50 + 10 %
t 160 140 for what nobody can foresee

Bcc ?
s 20 60 80 50 mail
> 104 70 176 40
> 104 85 176 85
> 104 100 176 130
b 180 22 120 34 only Ana
b 180 68 120 34 only Ben
b 180 114 120 34 only Eva

Email signature ?
s 60 16 200 74 text of the mail
t 160 122 Eva Mala, reception
t 160 142 555 0134
t 160 166 the same under every mail

Page margin ?
b 90 14 140 130
s 112 36 96 86 text
t 160 168 the strip around the text

Backpressure ?
s 16 50 80 50 fast
b 120 50 80 50 full
s 224 50 80 50 slow
> 98 65 118 65
> 202 75 222 75
> 120 120 60 120 slow down
t 160 160 the receiver sets the speed

Consumer lag ?
s 30 60 150 40 read
b 184 60 90 40 waiting
t 105 124 62,000
t 229 124 28,000
t 160 160 how far the reader is behind

Inflation ?
s 30 40 100 70 20 euros
b 190 40 100 70 21 euros
> 134 75 186 75
t 160 140 the same basket, one year later

Gross domestic product ?
s 16 30 80 40 goods
s 16 90 80 40 services
> 100 50 160 74
> 100 110 160 88
b 164 58 136 44 one sum
t 160 160 one country, one year

Price elasticity ?
t 80 20 price + 10 %
s 20 40 120 34 salt: - 1 %
b 20 90 120 34 ice: - 50 %
t 230 62 hardly reacts
t 230 112 reacts strongly

Absolute reference ?
s 20 30 110 34 B2 * $F$1
s 20 90 110 34 B3 * $F$1
> 134 47 186 70
> 134 107 186 84
b 190 58 100 38 F1: 21 %
t 160 156 the row moves, F1 stays

Incremental load ?
s 20 40 110 70 8,000,000 rows
> 134 75 186 75 3,000
b 190 40 110 70 reports
t 160 136 only what changed since last night

Bulk insert ?
s 20 30 110 28 row
s 20 62 110 28 row
s 20 94 110 28 row
> 134 76 186 76 one trip
b 190 40 110 72 table
t 160 150 many rows, one command

Abandoned cart ?
s 20 40 100 60 40 baskets
> 124 70 176 50
> 124 70 176 100
s 180 30 110 34 12 paid
b 180 84 110 34 28 left
t 160 150 filled, never paid

Average order value ?
s 16 30 70 30 20 euros
s 16 66 70 30 30 euros
s 16 102 70 30 70 euros
> 92 81 176 81 : 3
b 184 60 110 42 40 euros
t 160 156 income divided by orders

Product variant ?
s 20 56 90 44 shirt
> 114 78 176 34
> 114 78 176 78
> 114 78 176 122
b 184 18 100 32 S, white
b 184 62 100 32 M, white
b 184 106 100 32 M, blue
t 160 164 one product, more versions

Discount code ?
s 24 34 110 34 price 40 euros
b 24 84 110 34 SPRING10
> 138 76 186 76 - 10 %
s 190 58 104 38 36 euros
t 160 150 type it and pay less

Chargeback ?
s 16 50 80 40 shop
s 124 50 80 40 bank
s 232 50 74 40 buyer
> 232 104 206 104
> 120 104 98 104
b 100 116 130 32 84 euros + fee
t 160 26 the buyer complains to the bank

Dropshipping ?
s 16 30 84 38 buyer
> 104 49 206 49 order
s 212 30 90 38 shop
> 257 72 257 106
b 212 110 90 38 factory
> 206 129 62 74 parcel
t 90 160 no stock in the shop

Packing slip ?
s 30 60 110 80 parcel
b 60 24 90 60 2 candles
> 154 54 196 54
t 244 46 what is inside
t 244 70 no prices

Managed identity ?
s 16 56 80 40 app
> 98 66 176 40
t 92 28 who am I?
b 180 20 110 38 Azure
> 176 52 98 84
t 164 86 token
> 98 96 176 122
s 180 104 110 38 database
t 90 160 no password saved

Staging table ?
s 12 50 70 44 file
> 86 72 112 72
b 116 50 84 44 staging
> 204 72 230 72
s 234 50 74 44 real
t 158 118 check here first

Retention money ?
s 20 40 170 44 95 % paid now
b 190 40 60 44 5 %
> 220 88 220 116
t 220 130 paid after repairs
t 90 26 price of the roof

Subcontractor ?
s 20 20 110 36 customer
> 75 60 75 80
b 20 84 110 36 builder
> 134 102 186 60
> 134 102 186 130
s 190 40 110 36 windows
s 190 112 110 36 floors
t 160 170 each one does a part

Bill of quantities ?
s 30 20 120 34 plaster
b 156 20 130 34 140 m2
s 30 62 120 34 doors
b 156 62 130 34 6 pieces
s 30 104 120 34 cable
b 156 104 130 34 220 m
t 160 162 the same lines for every builder

Seamless texture ?
s 20 30 60 60 a
s 80 30 60 60 a
s 20 90 60 60 a
s 80 90 60 60 a
t 80 166 no line between them
> 152 90 186 90
b 196 50 104 80 one wall

Bounce rate ?
s 20 50 90 50 100 visits
> 114 66 186 44
> 114 84 186 112
b 190 26 110 36 22 stay
s 190 94 110 36 78 leave
t 160 160 left without a click

Reach ?
o 40 60 16
o 90 60 16
o 140 60 16
t 90 100 3 people
> 166 60 206 60
b 210 36 96 48 7 views
t 160 150 each person counts once

Influencer marketing ?
s 16 56 80 44 tea
> 100 78 126 78
b 130 50 80 56 her post
> 214 78 240 78
s 244 50 64 56 fans
t 160 146 her fans trust her

Organic reach ?
s 30 36 110 40 ads
b 180 36 110 40 no ads
> 85 82 85 108
> 235 82 235 108
t 85 126 stops with the money
t 235 126 grows slowly

Autocomplete ?
b 70 20 180 34 pra|
s 70 62 180 30 Prague
b 70 98 180 30 Prairie
t 160 152 offers while you type

Service level agreement ?
b 20 50 90 50 ticket
> 114 75 186 75
s 190 50 110 50 answer
t 152 60 4 h
t 160 146 later costs money

Change management ?
b 16 50 84 50 old way
> 104 75 134 75
s 138 50 60 50 help
> 202 75 228 75
b 232 50 80 50 new way
t 160 146 people need the middle step

Rejection letter ?
b 110 16 100 100
t 160 44 Thank you
t 160 70 No, sorry
t 160 96 Good luck
t 160 150 clear and kind

Formal warning ?
b 20 46 76 50 talk
> 100 71 126 71
s 130 46 76 50 paper
> 210 71 236 71
b 240 46 66 50 end
t 160 146 the last step before the end

Redundancy ?
s 30 40 70 46 job
s 125 40 70 46 job
d 220 40 70 46 gone
o 65 112 13
o 160 112 13
o 255 112 13
t 160 156 the job goes, not the fault

Employer branding ?
s 30 44 90 56 our firm
o 230 44 13
o 270 72 13
o 230 100 13
> 206 72 128 72
t 160 146 people come by themselves

Talent pool ?
b 90 30 140 80
o 125 58 12
o 160 80 12
o 195 58 12
> 236 70 280 70
t 160 146 asked first next time

Key message ?
s 60 30 200 40 one sentence
b 60 84 60 34 fact
b 130 84 60 34 fact
b 200 84 60 34 fact
t 160 150 the rest supports it

UTC ?
s 110 20 100 44 21:30 Z
> 135 68 85 98
> 185 68 235 98
b 30 102 110 40 Prague 23:30
b 180 102 124 40 New York 17:30
t 160 166 one moment, two clocks

J-cut ?
b 30 30 120 36 kitchen
s 154 30 130 36 station
b 30 84 80 36 kitchen
s 114 84 170 36 train sound
t 160 146 sound first, then picture

L-cut ?
s 30 30 80 36 face
b 114 30 170 36 old photos
s 30 84 170 36 his voice
b 204 84 80 36 music
t 160 146 the voice goes on

Localization ?
b 20 50 110 60 $ 50, miles
> 136 80 176 80
s 182 50 118 60 47 €, km
t 160 146 the same offer, at home there

Proofreading ?
b 30 40 120 60 Desert 4 €
> 156 70 176 70
s 182 40 120 60 Dessert 4 €
t 160 140 only mistakes, no new style

Glossary ?
t 74 34 display, monitor
d 22 48 104 60 3 names
> 134 78 172 78
s 178 48 116 60 screen
t 160 146 one thing, one word

Language register ?
b 26 90 80 40 Hey!
b 120 66 80 64 Hello
s 214 40 84 90 Dear Sir
t 160 154 friend, colleague, office

Literal translation ?
b 24 44 126 50 cats and dogs
> 156 70 182 70
d 188 44 110 50 animals fall
t 160 136 right words, wrong sense

Back-translation ?
b 24 40 96 44 fresh
> 126 62 194 62
b 200 40 96 44 Japanese
> 240 90 240 112
> 194 128 126 128
d 24 106 96 44 raw?
t 240 134 back

Post-editing ?
b 14 54 84 46 original
> 102 77 116 77
b 120 54 80 46 machine
> 204 77 218 77
s 222 54 84 46 person
t 160 140 the person comes after

Transcreation ?
b 24 50 116 50 Rest is best
> 146 75 172 75
s 178 50 120 50 a new line
t 160 138 same feeling, other words

React hook ?
s 110 20 100 44 useOrders
> 130 68 84 98
> 190 68 236 98
b 30 102 104 40 Orders page
b 186 102 104 40 Invoice page
t 160 166 one logic, two components

Monitoring ?
b 30 80 34 40
b 76 74 34 46
b 122 78 34 42
s 168 104 34 16
b 214 76 34 44
t 185 60 what happened here?
t 160 150 every night, one bar

Alert rule ?
b 16 50 92 50 job fails
> 112 75 134 75
s 138 50 60 50 rule
> 202 75 224 75
b 228 50 80 50 message
t 160 142 to one person, with a link

Heartbeat ?
o 40 80 9
o 84 80 9
o 128 80 9
o 172 80 9
d 206 56 90 48 silence
t 160 140 no sign is the sign

Runbook ?
b 90 16 140 28 1 look here
> 160 48 160 58
b 90 62 140 28 2 run this
> 160 94 160 104
s 90 108 140 28 3 check
t 160 160 for 3 o'clock at night

Data freshness ?
b 24 50 120 50 Friday 18:00
> 150 75 176 75
s 182 50 114 50 now Monday
t 160 142 the report does not say it

Data quality check ?
b 16 50 76 50 file
> 96 75 118 75
s 122 50 80 50 rules
> 206 75 228 75
b 232 50 74 50 table
d 122 120 80 32 stop
> 162 102 162 118

Data lineage ?
b 16 60 78 44 shop
> 98 74 124 52
> 98 90 124 112
b 128 28 76 40 orders
b 128 98 76 40 clients
> 208 52 230 72
> 208 114 230 92
s 234 60 72 44 report

Slowly changing dimension ?
b 40 36 240 38 Brno, until 3 May
> 160 78 160 90
s 40 94 240 38 Prague, from 3 May
t 160 158 both rows stay

Directed acyclic graph ?
b 16 24 84 40 orders
b 16 94 84 40 rates
> 104 48 128 68
> 104 110 128 90
b 132 58 66 42 join
> 202 79 224 79
s 228 58 78 42 report

Data contract ?
b 16 50 84 50 shop team
> 104 75 118 75
s 122 44 76 62 promise
> 202 75 216 75
b 220 50 86 50 data team
t 160 146 columns, types, notice

Severity ?
s 30 24 260 36 order is lost
b 30 66 180 36 slow page
b 30 108 100 36 typo
t 220 166 longer means more damage

Test fixture ?
s 16 50 90 50 set up
> 110 75 126 75
b 130 50 60 50 test
> 194 75 210 75
b 214 50 92 50 clean up
t 160 142 the same start each time

Locator ?
b 30 30 80 40 Back
b 120 30 80 40 Save
s 210 30 80 40 Pay
> 250 118 250 76
t 160 140 button with the name Pay

Equivalence partitioning ?
b 14 50 92 50 0 to 17
s 114 50 92 50 18 to 64
b 214 50 92 50 65 to 120
t 160 134 one value from each

Test data ?
b 40 24 240 32 Anna, 34, Brno
b 40 62 240 32 O'Neil, 29, Cork
d 40 100 240 32 empty, 200, ?
t 160 156 the ugly row finds the bug

Recovery point objective ?
s 20 56 84 46 last copy
b 214 56 86 46 crash
> 210 79 110 79
t 160 140 work from this time is lost

Recovery time objective ?
b 20 56 86 46 crash
> 110 79 210 79
s 214 56 86 46 works
t 160 140 this time without the system

Incremental backup ?
b 20 34 90 84 Sunday
s 130 94 40 24
s 184 94 40 24
s 238 94 40 24
t 206 76 only the changes
t 160 152 all together make Wednesday

Restore test ?
b 16 50 80 50 backup
> 100 75 120 75
b 124 50 80 50 spare PC
> 208 75 228 75
s 232 50 74 50 opens?
t 160 142 before the bad day

Active Directory ?
s 110 20 100 40 one list
> 130 64 70 92
> 160 64 160 92
> 190 64 250 92
b 24 96 84 40 people
b 118 96 84 40 PCs
b 212 96 84 40 groups

Group policy ?
s 110 20 100 40 one rule
> 130 64 70 92
> 160 64 160 92
> 190 64 250 92
b 30 96 70 40 PC
b 125 96 70 40 PC
b 220 96 70 40 PC

Patch management ?
b 16 50 80 50 2 PCs
> 100 75 120 75
b 124 50 80 50 office
> 208 75 228 75
s 232 50 74 50 servers
t 160 142 a few days between

VLAN ?
d 16 22 288 100
b 30 40 80 60 guests
s 120 40 80 60 tills
b 210 40 80 60 cameras
t 160 150 one switch, three networks

Subnet ?
d 16 22 288 100
b 32 46 80 50 10.0.1.x
s 120 46 80 50 10.0.2.x
b 208 46 80 50 10.0.3.x
t 160 150 each part has its range

DHCP ?
b 20 50 90 50 new laptop
> 114 64 206 64
t 160 48 address?
> 206 88 114 88
t 160 116 10.0.1.73
s 210 50 90 50 server

Service account ?
b 20 50 90 50 script
> 114 75 206 75
s 210 50 90 50 svc-backup
t 160 140 no person behind it

Event log ?
b 40 20 240 30 3:10 all fine
b 40 56 240 30 3:11 update installed
s 40 92 240 30 3:12 restart
t 160 152 read it from the end

Save point ?
- 10 120 310 120
s 100 84 44 34 save
o 40 108 8
> 54 108 94 108
> 150 108 236 108
tr 256 112 fail
- 256 60 256 92
- 256 60 122 60
> 122 60 122 80
t 256 150 dies here
t 122 150 starts again here

Gravity scale ?
t 80 20 Number 1
t 240 20 Number 3
~ 20 130 50 60
~ 50 60 90 60
~ 90 60 140 130
~ 190 130 220 60
~ 220 60 240 60
- 240 60 252 130
O 70 58 7
O 230 58 7
- 14 138 150 138
- 176 138 306 138
t 80 156 floats down
t 240 156 drops fast

Behavior tree ?
s 120 8 80 28 Guard
> 135 40 62 66
> 160 40 160 66
> 185 40 258 66
b 16 70 92 28 Health low?
b 116 70 88 28 Player near?
b 214 70 92 28 Otherwise
> 62 102 62 120
> 160 102 160 120
> 260 102 260 120
a 22 124 80 28 run away
a 120 124 80 28 attack
a 220 124 80 28 walk around

Spawn point ?
f 10 16 300 116 Workshop
g 40 60 50 50
g 135 60 50 50
g 230 60 50 50
O 65 85 12
O 160 85 12
t 255 90 free
t 160 160 One marked place for each

Replay value ?
b 8 60 60 44 Start
>a 72 74 116 36
>a 72 82 116 82
>a 72 92 116 130
a 120 16 90 38 As a thief
a 120 64 90 38 As a mage
a 120 112 90 38 As a cook
t 264 40 1st time
t 264 88 2nd time
t 264 136 3rd time

Heightmap
z 14 40 26 80
b 40 40 26 80
a 66 40 26 80
b 92 40 26 80
z 118 40 26 80
>a 152 80 178 80
- 184 120 212 100
- 212 100 244 36
- 244 36 276 100
- 276 100 306 120
t 80 146 Bright = high
t 246 146 Land

Pathfinding ?
O 30 80 10
r 120 24 30 100 Wall
a 256 62 50 36 Goal
~ 44 80 116 80
-a 40 90 100 146
-a 100 146 170 146
>a 170 146 252 92
t 60 60 not straight

Navigation mesh ?
a 14 20 100 50
a 14 72 60 70
r 78 76 80 62 Table
a 118 20 100 50
a 162 72 56 70
t 268 50 Blue: walk
tr 268 106 Red: no way

Off-by-one error ?
t 160 24 Wanted: 5
a 30 40 40 34 1
a 76 40 40 34 2
a 122 40 40 34 3
a 168 40 40 34 4
a 214 40 40 34 5
r 260 40 40 34 6
tr 280 100 one too many
t 160 150 Where does counting start, at 0 or at 1?

Time scale ?
t 60 30 Real time
b 14 44 92 36 1 minute
>a 112 62 150 62 x 20
t 232 30 Time in the game
a 156 44 152 36 20 minutes
t 160 130 The same world, only faster

Photorealism
f 14 20 130 110 Drawing
o 78 82 26
f 176 20 130 110 Like a photo
O 240 82 26
z 208 108 66 10
t 160 160 Light, shadow, small mistakes

Burned-in subtitles ?
f 50 14 220 120 Video
o 160 68 20
s 90 98 140 28 I am ready!
t 160 160 Part of the picture, always visible

Thumbnail ?
a 14 20 90 54 WOW!
l 114 42 24 hours in a cave
l 114 62 120,000 views
b 14 92 90 54
l 114 114 My trip, part 3
l 114 134 85 views

Cost basis ?
b 14 14 110 32 Bought for 200
b 14 54 110 32 Bought for 220
b 14 94 110 32 Fees 10
>a 130 70 170 70
a 176 48 130 46 You paid 430
t 160 160 Profit = value today minus this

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
t 160 170 Only boxes and lines: what goes where, no colors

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
t 160 158 The photo is only colored dots.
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
t 160 152 The whole enemy blinks in one bright color,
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
l 20 88 Art: flat, 4 colors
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
t 160 152 Simple shapes, each in one solid color.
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

Accent color ?
b 60 6 200 122
z 72 16 60 10
z 212 16 36 10
z 72 36 70 60
z 154 40 94 8
z 154 54 80 8
z 154 68 88 8
s 154 92 94 26 Buy
t 160 152 One strong color, kept for one thing.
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
t 160 156 Two colors from opposite sides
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
t 160 148 One color slowly becomes another.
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
b 106 90 106 36 Colors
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
t 84 112 small, but^strong color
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
t 160 162 colors each pixel, again in every frame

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
l 20 92 color: gold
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
t 160 166 What color is it, whatever the light?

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
t 160 166 Chosen first. No sixth color gets in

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

Training data ?
f 8 6 160 124 3,000 examples
T 16 32 72,72 photo,shows|*leaf 1,*ill|*leaf 2,*healthy|*leaf 3,*ill
>a 172 72 204 72
b 208 48 100 48 The model^studies
t 160 152 What the model sees before it may work.
t 160 170 Only sunny photos? It will fail in the rain

Test set ?
b 10 12 200 46 800 old loans:^the model learns from them
a 216 12 94 46 200 loans:^hidden
>a 263 60 263 84
b 116 88 194 28 last day: 174 of 200 right
t 160 146 The model meets these only once, at the end,
t 160 164 like an exam in a closed envelope

Overfitting ?
- 14 8 14 112
- 14 112 184 112
-a 24 100 34 84
-a 34 84 44 46
-a 44 46 56 52
-a 56 52 66 88
-a 66 88 78 76
-a 78 76 88 34
-a 88 34 100 42
-a 100 42 112 78
-a 112 78 122 66
-a 122 66 132 18
-a 132 18 144 26
-a 144 26 156 64
-a 156 64 170 48
O 34 84 3
O 56 52 3
O 78 76 3
O 100 42 3
O 122 66 3
O 144 26 3
O 170 48 3
b 200 14 112 42 points it knows:^99 % right
r 200 66 112 42 new points:^61 % right
t 160 142 The line runs through every single point.
t 160 160 It learned them by heart, accidents too

Underfitting ?
- 14 8 14 112
- 14 112 184 112
O 28 22 3
O 46 52 3
O 64 78 3
O 82 94 3
O 100 98 3
O 118 90 3
O 136 68 3
O 154 40 3
O 172 14 3
-a 20 62 180 54
b 200 14 112 42 points it knows:^55 % right
r 200 66 112 42 new points:^54 % right
t 160 142 The points make a curve. One straight line
t 160 160 is too simple, so it is bad everywhere

Data labeling ?
f 8 6 190 120 Photo 1,204 of 5,000
b 18 34 84 80
- 40 100 60 78
- 60 78 80 50
- 60 78 44 64
- 44 64 80 50
- 60 78 76 84
- 76 84 80 50
s 112 34 76 24 ill
b 112 62 76 24 healthy
b 112 90 76 24 not sure
m 164 48
T 208 34 48,56 photo,is|1202,*healthy|1203,*ill|1204,*ill
t 160 150 A person writes the right answer to each photo.
t 160 168 Later the model learns from these answers

Accuracy ?
k 50 20 on
k 72 20 on
k 94 20 on
r 116 20 14 14
k 138 20 on
k 160 20 on
k 182 20 on
k 204 20 on
k 226 20 on
k 248 20 on
k 50 44 on
k 72 44 on
k 94 44 on
k 116 44 on
r 138 44 14 14
k 160 44 on
k 182 44 on
r 204 44 14 14
k 226 44 on
k 248 44 on
a 80 76 160 30 17 right of 20 = 85 %
t 160 140 One number for all the answers together.
t 160 158 It does not say what kind of mistakes they are

False positive ?
r 14 14 120 48 BEEP! BEEP!^The house burns!
b 206 14 100 48 a slice of^burnt toast
~ 202 38 138 38 smoke
T 86 74 74,74 it says,really|!fire,*no fire
t 160 146 An alarm for nothing.
t 160 164 After ten of these, nobody listens

False negative ?
f 14 6 170 108 Bag scanner
b 30 34 138 68
r 46 52 52 32 knife
b 108 52 46 32 shirt
> 188 60 208 60
s 212 44 96 32 All fine, go!
t 160 142 The danger is there, and the machine is silent.
t 160 160 Nobody notices this mistake at once

Neural network ?
- 50 28 140 18
- 50 28 140 50
- 50 28 140 82
- 50 28 140 114
- 50 66 140 18
- 50 66 140 50
- 50 66 140 82
- 50 66 140 114
- 50 104 140 18
- 50 104 140 50
- 50 104 140 82
- 50 104 140 114
- 140 18 230 46
- 140 50 230 46
- 140 82 230 46
- 140 114 230 46
- 140 18 230 86
- 140 50 230 86
- 140 82 230 86
- 140 114 230 86
o 50 28 9
o 50 66 9
o 50 104 9
O 140 18 9
O 140 50 9
O 140 82 9
O 140 114 9
o 230 46 9
o 230 86 9
l 246 50 cat 92 %
l 246 90 dog 8 %
t 160 146 Small units pass numbers from layer to layer.
t 160 164 Learning makes some lines strong, others weak

Decision tree ?
a 105 6 110 26 Raining?
> 130 32 84 52
> 190 32 238 52
t 84 40 yes
t 236 40 no
a 30 54 100 26 Windy?
b 196 54 90 26 no coat
> 58 80 48 100
> 102 80 128 100
t 34 94 yes
t 134 92 no
b 6 102 84 26 raincoat
b 98 102 84 26 umbrella
t 160 150 One small question after another,
t 160 168 until you stand at an answer

Supervised learning ?
T 10 10 80,90 flat,sold for|2 rooms,*4 million|3 rooms,*6 million|4 rooms,*8 million
> 184 54 206 54
b 210 34 100 40 The model
> 260 76 260 94
b 196 96 118 38 5 rooms:^10 million?
t 92 120 examples with answers
t 160 154 Each example shows the right answer too,
t 160 172 as if a teacher sat next to the model

Validation set ?
b 10 6 164 36 70 %^to learn
a 178 6 64 36 15 %^to choose
b 246 6 64 36 15 %^last exam
>a 210 44 210 56
T 80 60 90,130 version,score on blue|A,81 %|B,*88 %|C,84 %
t 160 170 We take B. The last exam is still closed

Feature engineering ?
T 8 30 122 paid at|24 May 2025 03:12|26 May 2025 14:05
>a 134 63 154 63
T 158 30 40,48,68 day,night?,weekend?|*Sat,*yes,*yes|*Mon,*no,*no
t 69 114 raw data
t 235 114 columns we made
t 160 146 The date alone tells the model very little.
t 160 164 We cut it into pieces that can help

Confusion matrix ?
T 40 20 80,80,80 ,says cat,says dog|real cat,*45,!5|real dog,!8,*42
t 160 112 45 + 42 = 87 of 100 right
t 160 146 Not only how many mistakes,
t 160 164 but what was taken for what

Precision ?
f 10 6 190 104 In the spam folder: 10
a 18 34 34 28 spam
a 53 34 34 28 spam
r 88 34 34 28 good
a 123 34 34 28 spam
a 158 34 34 28 spam
a 18 70 34 28 spam
a 53 70 34 28 spam
a 88 70 34 28 spam
r 123 70 34 28 good
a 158 70 34 28 spam
t 258 50 8 of these 10
t 258 66 really are spam
t 258 94 = 80 %
t 160 140 Look only at what was marked.
t 160 158 How much of it was right?

Recall ?
f 10 6 190 104 In the crate: 10 bad apples
O 34 50 12
O 70 50 12
o 106 50 12 ?
O 142 50 12
O 178 50 12
O 34 88 12
o 70 88 12 ?
O 106 88 12
O 142 88 12
o 178 88 12 ?
t 258 50 blue: found
t 258 66 7 of 10
t 258 94 = 70 %
t 160 140 Look at everything that is really there.
t 160 158 How much of it did you find?

Class imbalance ?
b 20 12 280 34 9,980 honest payments
a 20 54 3 34
l 34 76 20 frauds
r 46 98 228 28 I always say honest: 99.8 % right!
t 160 150 The rare kind has so few examples
t 160 168 that a lazy model simply ignores it

Cross-validation ?
T 20 4 60,44,44,44,44,44 ,A,B,C,D,E|round 1,*exam,learn,learn,learn,learn|round 2,learn,*exam,learn,learn,learn|round 3,learn,learn,*exam,learn,learn|round 4,learn,learn,learn,*exam,learn|round 5,learn,learn,learn,learn,*exam
t 160 155 Each part is the exam once.
t 160 172 The result: the average of five scores

Clustering ?
- 60 6 60 118
- 60 118 300 118
g 74 66 62 46
g 146 12 66 50
g 230 58 62 52
O 86 84 3
O 98 98 3
O 108 78 3
O 118 100 3
O 126 86 3
O 158 30 3
O 172 46 3
O 180 24 3
O 194 42 3
O 202 28 3
O 242 78 3
O 254 96 3
O 262 70 3
O 274 90 3
O 282 76 3
t 30 60 spend
t 180 134 visits per month
t 160 156 Nobody said that there are three groups.
t 160 173 The computer saw who is close to whom

Loss function ?
T 18 8 70,70,60,84 real,guess,miss,miss x miss|5,6,1,*1|8,7,1,*1|4,8,4,*16
a 70 102 180 28 (1 + 1 + 16) : 3 = 6
t 160 152 One number says how wrong the model is.
t 160 170 Training tries to push it down

Learning rate ?
- 14 12 32 58
- 32 58 54 88
- 54 88 80 98
- 80 98 106 88
- 106 88 128 58
- 128 58 146 12
- 174 12 192 58
- 192 58 214 88
- 214 88 240 98
- 240 98 266 88
- 266 88 288 58
- 288 58 306 12
>r 48 80 124 64
>r 124 64 25 40
>r 25 40 141 24
>a 180 27 189 50
>a 191 55 205 76
>a 207 79 226 93
t 80 120 0.1: too wild
t 240 120 0.001: calm
t 160 148 How big a step after each mistake?
t 160 166 Big ones jump over the valley

Hyperparameter ?
f 10 6 150 116 You set it before
l 22 48 depth
a 92 34 56 22 4
l 22 76 trees
a 92 62 56 22 200
l 22 104 step
a 92 90 56 22 0.1
> 164 64 186 64
f 190 6 122 116 It learns itself
l 202 48 income over 31k
l 202 76 age over 42
l 202 104 2 children
t 160 148 The knobs you turn before training starts.
t 160 166 The model cannot turn them itself

Data augmentation ?
b 8 28 64 70
- 21.8 83.2 21.8 57.2
- 21.8 57.2 40 41.6
- 40 41.6 58.2 57.2
- 58.2 57.2 58.2 83.2
- 58.2 83.2 21.8 83.2
- 43.9 83.2 43.9 68.9
- 43.9 68.9 53 68.9
- 53 68.9 53 83.2
>a 76 62 94 62
a 98 28 50 70
- 137 79 137 59
- 137 59 123 47
- 123 47 109 59
- 109 59 109 79
- 109 79 137 79
- 120 79 120 68
- 120 68 113 68
- 113 68 113 79
a 153 28 50 70
- 160.4 74 166.5 55
- 166.5 55 183.6 47.9
- 183.6 47.9 193.2 63.6
- 193.2 63.6 187 82.6
- 187 82.6 160.4 74
- 176.5 79.2 179.9 68.8
- 179.9 68.8 186.6 70.9
- 186.6 70.9 183.2 81.4
a 208 28 50 70
- 224.6 73.4 224.6 61.4
- 224.6 61.4 233 54.2
- 233 54.2 241.4 61.4
- 241.4 61.4 241.4 73.4
- 241.4 73.4 224.6 73.4
- 234.8 73.4 234.8 66.8
- 234.8 66.8 239 66.8
- 239 66.8 239 73.4
a 263 28 50 70
- 267 86 267 56
- 267 56 288 38
- 288 38 309 56
- 309 56 309 86
- 309 86 267 86
- 292.5 86 292.5 69.5
- 292.5 69.5 303 69.5
- 303 69.5 303 86
t 40 116 1 photo
t 123 116 mirror
t 178 116 turned
t 233 116 far
t 288 116 near
t 160 146 One photo becomes five. It is still a house,
t 160 164 so the right answer stays the same

Model drift ?
- 40 8 40 112
- 40 112 304 112
-a 40 30 90 32
-a 90 32 140 40
-a 140 40 190 56
-a 190 56 240 78
-a 240 78 296 96
t 66 22 91 % right
tr 262 66 68 % right
t 72 130 January
t 272 130 December
t 160 152 Nobody touched the model.
t 160 170 The world around it has changed

Decision threshold ?
- 20 68 300 68
O 48 68 3
O 90 68 3
O 132 68 3
O 196 68 3
O 230 68 3
O 272 68 3
-a 216 28 216 92
t 216 20 cut at 0.7
t 190 54 0.63
t 20 90 0
t 300 90 1
b 60 98 100 26 inbox
a 226 98 80 26 spam
t 160 150 From which number on do we call it spam?
t 160 168 Move the blue line, and other mistakes appear

Reinforcement learning ?
T 14 8 42,42,42,42 start,,,|,!-5,,!-5|,,,|,!-5,,*+10
>a 35 32 35 60
>a 40 63 116 63
>a 119 66 119 82
>a 122 85 138 85
l 200 30 try 1: -5
l 200 54 try 50: -5
l 200 78 try 900: +10
t 160 134 Nobody shows it the way. It only gets points,
t 160 152 and tries again and again

Gradient descent ?
- 20 12 46 52
- 46 52 84 88
- 84 88 132 108
- 132 108 184 104
- 184 104 234 74
- 234 74 292 14
>a 24 14 44 46
>a 47 49 78 79
>a 84 83 120 100
O 140 101 6
t 200 26 height = error
t 146 130 lowest point
t 160 154 Feel where the ground falls, take a step there,
t 160 172 and repeat until it is flat

Regularization ?
-r 14 82 24 36
-r 24 36 34 40
-r 34 40 44 88
-r 44 88 56 80
-r 56 80 68 24
-r 68 24 80 30
-r 80 30 92 74
-r 92 74 104 66
-r 104 66 116 12
-r 116 12 130 18
-r 130 18 144 60
O 34 40 3
O 56 80 3
O 80 30 3
O 104 66 3
O 130 18 3
-a 176 78 206 68
-a 206 68 236 54
-a 236 54 270 38
-a 270 38 306 24
O 194 40 3
O 216 80 3
O 240 30 3
O 264 66 3
O 290 18 3
b 10 98 138 28 pay for misses
a 170 98 140 28 misses + each bend
t 160 150 Now every bend costs something too,
t 160 168 so the line bends only where it is worth it

Target leakage ?
T 15 6 60,60,120,50 age,visits,why they left,left?|34,12,!too expensive,yes|51,3,!(empty),no|28,7,!moved away,yes
r 80 102 160 26 100 % right. Really?
t 160 148 The red column is filled in after they leave.
t 160 166 The answer is already hiding in the table

Gradient boosting ?
t 160 16 Real price of the flat: 5.3 million
b 10 32 84 44 tree 1:^5.0
> 98 54 114 54
a 118 32 84 44 tree 2:^+ 0.4
> 206 54 222 54
a 226 32 84 44 tree 3:^- 0.1
t 52 98 0.3 too low
t 160 98 0.1 too high
t 268 98 exact
t 160 134 Each small tree repairs only the mistake
t 160 152 that the earlier ones left behind

Literature review ?
b 10 40 18 78
b 30 28 22 90
b 54 48 16 70
b 72 34 20 84
b 94 44 18 74
- 6 118 116 118
>a 120 76 142 76
f 146 8 166 110 Known so far
a 154 36 150 22 9 studies: it helps
a 154 62 150 22 4 studies: no effect
a 154 88 150 22 nobody asked nurses
t 160 144 First read what others have already found.
t 160 162 Then begin your own work

Abstract ?
b 96 4 128 124
z 112 12 96 8
a 104 26 112 38 150 words:^all in short
z 104 72 52 5
z 104 82 52 5
z 104 92 52 5
z 104 102 52 5
z 104 112 40 5
z 164 72 52 5
z 164 82 52 5
z 164 92 52 5
z 164 102 52 5
z 164 112 30 5
>a 256 45 220 45
t 286 41 read
t 286 57 this first
t 46 84 then maybe
t 46 100 all 10 pages
t 160 152 Question, method, result, meaning.
t 160 170 Now you know if you want to read the rest

Peer review ?
b 8 42 66 44 Paper^on bees
> 78 56 102 36
> 78 72 102 92
a 106 8 114 46 bee expert 1:^test is too short
a 106 74 114 46 bee expert 2:^sums are right
> 224 36 244 56
> 224 92 244 72
b 248 42 64 44 Journal
t 160 146 People from the same field look for mistakes
t 160 164 before the paper is printed

Control group ?
- 16 88 144 88
- 40 88 40 22
- 40 61.6 30 52.6
- 40 48.4 50 39.4
- 80 88 80 16
- 80 59.2 70 50.2
- 80 44.8 90 35.8
- 120 88 120 26
- 120 63.2 110 54.2
- 120 50.8 130 41.8
-a 176 88 304 88
-a 200 88 200 48
-a 200 72 190 63
-a 200 64 210 55
-a 240 88 240 44
-a 240 70.4 230 61.4
-a 240 61.6 250 52.6
-a 280 88 280 50
-a 280 72.8 270 63.8
-a 280 65.2 290 56.2
t 80 108 new fertilizer
t 240 108 only water
t 160 142 All of them grew. The blue ones show
t 160 160 how much they grow without any help

Placebo ?
c 26 16 96 84 pill with^medicine
C 198 16 96 84 pill with^sugar only
t 160 46 same look,
t 160 62 same taste
t 160 134 Nobody tells the patients which one they got.
t 160 152 Is the real pill better than an empty one?

Research question ?
b 20 6 280 26 phones and children
> 160 32 160 44
b 60 46 200 26 phones and sleep
> 160 72 160 84
a 40 86 240 42 Do 12-year-olds sleep less^with a phone in the bedroom?
t 160 152 From a wide topic to one thing
t 160 170 that you can really find out

Research gap ?
t 160 18 How many studies are there?
T 20 28 60,66,66,88 ,children,adults,night staff|coffee,14,31,9|tea,6,12,*0
>a 258 116 258 96
t 160 134 Nobody has looked into the blue box yet.
t 160 152 Your own work can begin there

Primary source ?
a 8 24 92 54 a soldier's^letter, 1916
> 104 51 116 51
b 120 24 84 54 a book^about it
> 208 51 220 51
b 224 24 88 54 a film from^the book
t 54 98 was there
t 162 98 read the letter
t 268 98 read the book
t 160 134 Go back to the first hand, not the third.
t 160 152 Each retelling changes something

Study limitations ?
f 40 4 240 122 Last page, by the authors
a 52 30 216 24 We asked only 20 people.
a 52 60 216 24 All of them were students.
a 52 90 216 24 It lasted only 2 weeks.
t 160 150 They say it themselves:
t 160 168 this is what our work cannot show

Preprint ?
- 16 74 304 74
O 56 74 3
O 160 74 3
O 264 74 3
a 12 16 88 42 paper is^online
b 110 16 100 42 experts read^and check it
b 220 16 88 42 printed in^a journal
t 56 98 May
t 160 98 all summer
t 264 98 December
t 160 134 In May anybody can read it,
t 160 152 but nobody has checked it yet

Bibliography ?
f 30 4 260 124 Last page of the thesis
a 40 28 240 22
l 48 43 Dvorak, J. (2019). Bees in the city.
a 40 54 240 22
l 48 69 Mala, E. (2021). Honey.
a 40 80 240 22
l 48 95 Novak, P. (2016). Quiet streets.
t 160 120 and 40 more, from A to Z
t 160 150 Every book and article you used,
t 160 168 so that others can find them

DOI ?
a 8 42 112 44 10.1000/182
~ 124 54 186 28
~ 124 64 186 64
>a 124 74 186 100
g 190 10 120 32 2005: website 1
g 190 48 120 32 2015: website 2
b 190 86 120 32 today: website 3
t 160 146 The article moves, its number stays.
t 160 164 The number always leads to the right place

Randomized controlled trial ?
b 6 42 74 44 200^patients
> 84 64 98 64
O 122 64 21 coin
>a 146 54 176 34
> 146 74 176 94
a 180 12 132 42 100 people:^new pill
b 180 76 132 42 100 people:^old pill
t 160 146 The coin decides, not the doctor.
t 160 164 So both halves are alike at the start

Double-blind study ?
b 12 8 126 46 patient: which^pill is this?
b 182 8 126 46 doctor: which^pill is this?
a 94 74 132 46 safe: A = real,^B = sugar
~ 130 74 90 56
~ 190 74 230 56
t 160 146 Neither of them knows. The safe is opened
t 160 164 only when everything is measured

Systematic review ?
b 14 4 130 30 1,240 found
> 79 34 79 48
b 14 50 130 30 90 read to the end
> 79 80 79 94
a 14 96 130 30 32 used
> 148 28 172 36
> 148 74 172 82
g 176 24 134 30 1,150: other topic
g 176 70 134 30 58: no numbers
t 160 150 Every step follows a written plan. Others with
t 160 168 the same plan find the same 32 studies

Meta-analysis ?
- 180 8 180 116
l 14 24 study 1
- 150 20 290 20
b 215 15 10 10
l 14 46 study 2
- 130 42 250 42
b 185 37 10 10
l 14 68 study 3
- 170 64 300 64
b 230 59 10 10
l 14 90 study 4
- 160 86 270 86
b 210 81 10 10
l 14 112 all four together
-a 196 108 213 100
-a 213 100 230 108
-a 230 108 213 116
-a 213 116 196 108
t 180 132 no effect
t 160 154 Four unsure answers become one clear answer.
t 160 172 More people, so the blue mark is narrow

Effect size ?
t 72 16 pill A
t 246 16 pill B
b 38 38 30 70
a 74 39 30 69
b 212 38 30 70
a 248 73 30 35
t 53 34 7
t 89 34 6.9
t 227 34 7
t 263 68 3.5
t 160 60 days
t 160 76 ill
t 72 124 0.1 day less
t 246 124 3.5 days less
t 160 150 Both pills work, that is sure.
t 160 168 But how much do they help?

Null hypothesis ?
a 40 8 240 32 Claim: the music changes nothing
> 120 40 84 66
> 200 40 236 66
b 14 70 140 44 plants look alike:^not ruled out
r 166 70 140 44 big difference:^the claim falls
t 160 142 We begin with zero difference
t 160 160 and see if the data can knock it down

Independent variable ?
- 50 82 50 68
- 50 76.4 40 67.4
- 50 73.6 60 64.6
- 123 82 123 42
- 123 66 113 57
- 123 58 133 49
- 197 82 197 18
- 197 56.4 187 47.4
- 197 43.6 207 34.6
- 270 82 270 34
- 270 62.8 260 53.8
- 270 53.2 280 44.2
- 16 82 304 82
a 20 90 60 24 0 cups
a 93 90 60 24 1 cup
a 167 90 60 24 2 cups
a 240 90 60 24 3 cups
t 160 138 The water is what you change on purpose.
t 160 156 Light and soil stay the same. Then you measure

Primary outcome ?
f 10 6 190 116 Plan, signed on 1 March
a 22 32 166 28 back pain in week 12
g 22 64 166 22 sleep
g 22 90 166 22 weight
>a 226 46 192 46
t 268 42 this one
t 268 58 decides
t 268 92 only extra
t 160 146 Choose one result before you start.
t 160 164 Later you cannot pick the prettiest number

Longitudinal study ?
> 14 100 308 100
o 50 68 6
-a 50 74 50 85.4
-a 43.9 76.4 56.1 76.4
-a 50 85.4 45.3 98
-a 50 85.4 54.7 98
o 120 46 6
-a 120 52 120 77.7
-a 110.1 63.2 129.9 63.2
-a 120 77.7 112.5 98
-a 120 77.7 127.5 98
o 190 28 6
-a 190 34 190 71.4
-a 177.1 52.4 202.9 52.4
-a 190 71.4 180.1 98
-a 190 71.4 199.9 98
o 260 28 6
-a 260 34 260 71.4
-a 247.1 52.4 272.9 52.4
-a 260 71.4 250.1 98
-a 260 71.4 269.9 98
t 50 118 2005
t 120 118 2010
t 190 118 2015
t 260 118 2025
t 160 146 The same people, again and again, for years.
t 160 164 It is a film, not a photo

Observational study ?
o 32 46 6
-a 32 52 32 85.5
-a 20.1 68 43.9 68
-a 32 85.5 22.9 110
-a 32 85.5 41.1 110
b 50 44 72 44 3 with tea,^2 without
-a 140 8 140 112
o 166 60 6
- 166 66 166 90.4
- 156.5 76.4 175.5 76.4
- 166 90.4 158.7 110
- 166 90.4 173.3 110
o 196 60 6
- 196 66 196 90.4
- 186.5 76.4 205.5 76.4
- 196 90.4 188.7 110
- 196 90.4 203.3 110
o 226 60 6
- 226 66 226 90.4
- 216.5 76.4 235.5 76.4
- 226 90.4 218.7 110
- 226 90.4 233.3 110
o 262 60 6
- 262 66 262 90.4
- 252.5 76.4 271.5 76.4
- 262 90.4 254.7 110
- 262 90.4 269.3 110
o 292 60 6
- 292 66 292 90.4
- 282.5 76.4 301.5 76.4
- 292 90.4 284.7 110
- 292 90.4 299.3 110
t 196 36 drink tea
t 277 36 no tea
t 160 142 We stand behind the glass and write it down.
t 160 160 We tell nobody what to drink

Qualitative research ?
a 10 6 170 30 "Nights make me ill."
a 60 44 190 30 "Nobody says thank you."
a 120 82 190 30 "I never see my children."
g 226 6 84 30 not: 73 %
t 160 140 Why do nurses leave? We listen to twelve.
t 160 158 We want the reasons, not the percentages

Inclusion criteria ?
f 10 6 176 116 Who may take part?
k 22 36 on
l 46 48 age 40 to 70
k 22 64 on
l 46 76 pain for 3 months
k 22 92 on
l 46 104 no operation yet
a 200 16 110 44 Eva, 52:^welcome
r 200 70 110 44 Petr, 31:^too young
t 160 148 Written rules at the door of the study,
t 160 166 the same for everybody

Reproducibility ?
f 10 8 116 102 Lab in Brno
b 22 36 92 26 data + code
a 22 72 92 28 4.7
>a 130 50 190 50 files
f 194 8 116 102 Lab in Oslo
b 206 36 92 26 data + code
a 206 72 92 28 4.7
t 160 90 =
t 160 140 Somebody else runs the same files
t 160 158 and gets the same number

Likert scale ?
b 60 6 200 28 My boss listens to me.
- 40 62 280 62
o 40 62 12 1
o 100 62 12 2
o 160 62 12 3
O 220 62 12 4
o 280 62 12 5
t 44 94 strongly
t 44 110 disagree
t 160 94 not sure
t 276 94 strongly
t 276 110 agree
t 160 146 Five steps from no to yes.
t 160 164 You choose how much, not only yes or no

Statistical power ?
t 160 14 The pill really works. We test it 10 times:
l 10 42 20 people
k 90 30 off
k 112 30 on
k 134 30 off
k 156 30 off
k 178 30 off
k 200 30 off
k 222 30 on
k 244 30 off
k 266 30 off
k 288 30 off
t 196 62 seen 2 times
l 10 88 130 people
k 90 76 on
k 112 76 on
k 134 76 off
k 156 76 on
k 178 76 on
k 200 76 on
k 222 76 on
k 244 76 off
k 266 76 on
k 288 76 on
t 196 108 seen 8 times
t 160 146 How often does the test notice
t 160 164 something that is really there?

Publication bias ?
f 10 6 136 116 Journal
a 20 48 116 40 Team 5:^the tea works!
f 166 6 144 116 Bottom drawer
r 176 32 124 18 Team 1: nothing
r 176 54 124 18 Team 2: nothing
r 176 76 124 18 Team 3: nothing
r 176 98 124 18 Team 4: nothing
t 160 146 Five teams tested the tea. You read about one,
t 160 164 so you believe that it works

Preregistration ?
f 10 6 176 116 Online since 1 March
a 20 30 156 84 question: music, memory^people: 120^test: t-test^nothing changes later
> 190 40 206 40
b 210 14 100 44 first person:^10 March
> 260 60 260 74
b 210 76 100 44 results:^20 June
t 160 148 First say in public what you will test.
t 160 166 Then nobody can move the goal

P-hacking ?
T 12 6 42,42,42,42,42 0.41,0.77,0.12,0.58,0.93|0.35,0.62,0.29,0.84,*0.04|0.71,0.18,0.50,0.66,0.23|0.97,0.09,0.45,0.31,0.88
>a 224 39 238 39
a 242 14 72 50 News:^it works!
t 117 114 20 tests, 1 below 0.05
t 160 142 One lucky hit goes into the paper.
t 160 160 The other nineteen are not mentioned

Semantic search ?
f 8 6 146 114 Same letters
b 18 32 126 26 my bill is so high
> 81 58 81 74
r 18 78 126 30 nothing found
f 166 6 146 114 Same sense
b 176 32 126 26 my bill is so high
>a 239 58 239 74
a 176 78 126 30 Extra data fees
t 160 146 Not one word is the same,
t 160 164 and still it is the right page

Multimodal model ?
b 10 6 70 34
- 16 34 34 16
- 34 16 46 28
- 46 28 54 20
- 54 20 74 34
b 10 48 70 34
- 22 60 22 70
- 30 54 30 76
- 38 58 38 72
- 46 52 46 78
- 54 56 54 74
- 62 61 62 69
b 10 90 70 34 Why?
t 104 20 photo
t 104 62 voice
t 104 104 text
>a 126 24 154 50
>a 126 65 154 65
>a 126 106 154 80
a 158 40 66 50 one^brain
> 228 65 244 65
b 248 44 64 42 answer
t 160 148 It sees, hears and reads.
t 160 166 You can use all three in one question

Open-weight model ?
f 8 6 116 114 Model maker
C 22 34 88 74 all learned^numbers
>a 128 70 192 70 download
f 196 6 116 114 Your cellar
C 210 30 88 46 the same^numbers
b 210 84 88 26 your data
t 160 146 You take it home and run it yourself.
t 160 164 Your data never leave the house

Content moderation ?
b 8 8 112 30 Nice photo!
b 8 46 112 30 I will hurt you
b 8 84 112 30 Kill the lights!
> 124 23 136 23
> 124 61 136 61
> 124 99 136 99
a 140 8 50 106 check
> 194 23 206 23
>r 194 61 206 61
> 194 99 206 99
b 210 8 102 30 online
r 210 46 102 30 stopped
g 210 84 102 30 a person looks
t 160 142 Every post is checked before others see it.
t 160 160 Unclear ones go to a person

Sentiment analysis ?
T 14 8 210,82 hotel review,mood|Lovely breakfast! Thank you!,*happy|The lift is broken AGAIN.,!angry|We had room 12 on floor 2.,neutral
t 160 124 1,300 happy + 500 neutral + 200 angry
t 160 140 = 2,000 reviews in a minute
t 160 168 What does the writer feel?

Speech-to-text ?
o 26 62 14
-a 50 56 50 68
-a 60 46 60 78
-a 70 52 70 72
-a 80 36 80 88
-a 90 44 90 80
-a 100 54 100 70
-a 110 40 110 84
-a 120 50 120 74
-a 130 57 130 67
> 142 62 172 62
f 178 12 132 100 Notes
l 190 52 We meet
l 190 70 on Monday
l 190 88 at nine.
t 160 140 You talk, the computer writes.
t 160 158 Check the names, it cannot spell them all

Top-k retrieval ?
T 8 4 36,136,48 rank,passage,score|*1,*refund in 14 days,*0.91|*2,*how to send it back,*0.88|*3,*refund to a card,*0.84|~4,~opening hours,~0.41|~5,~our history,~0.22
>a 232 59 248 59
a 252 38 60 42 k = 3:^model
t 160 154 Only the three best go to the model.
t 160 171 The rest stays on the shelf

Query rewriting ?
b 8 6 150 26 Train to Vienna?
b 8 38 150 26 And on Sunday?
tr 240 48 too short
tr 240 64 to search for
>a 83 66 83 84
a 8 88 304 28 train Brno to Vienna, Sunday timetable
t 160 142 First make a full question from the chat,
t 160 160 only then start to look

Metadata filter ?
T 10 6 90,50,64 document,year,country|~returns,~2019,~Austria|*returns,*2025,*Austria|~returns,~2025,~Italy|*delivery,*2025,*Austria
>a 238 62 218 62
a 242 34 70 56 only^2025 and^Austria
t 160 142 First look at the stickers: year and country.
t 160 160 Then search only in what is left

Cosine similarity ?
>a 30 116 90 24
>a 30 116 110 26
> 30 116 160 116
t 70 20 dog
l 116 28 puppy
l 164 108 invoice
T 194 24 82,40 pair,score|dog puppy,*0.99|dog invoice,0.55
t 160 146 Texts become arrows. A small angle
t 160 164 between them means: they say nearly the same

Time to first token ?
f 20 6 280 30 Chat: What is a black hole?
t 38 58 0.6 s
t 296 58 9 s
a 20 66 19 30
b 39 66 261 30 the answer is being written
>a 29 118 29 100
l 38 118 empty screen
t 160 146 How long do you look at nothing
t 160 164 before the first word comes?

Batch processing ?
T 14 8 56,170 time,what happens|22:00,*50 000 texts go in|03:00,nobody is waiting|06:00,*50 000 results are ready
t 278 46 often
t 278 62 cheaper
t 160 128 All in one run, while you sleep.
t 160 146 Not one by one, while somebody waits

Quantization ?
b 20 6 116 30 3.14159
>a 140 21 180 21
a 184 6 116 30 3.1
b 20 50 280 26 16 bits for each number: 14 GB
a 20 84 70 26 3.5 GB
l 98 101 4 bits for each number
t 160 140 Round the numbers inside the model.
t 160 158 It gets four times smaller and a little worse

Knowledge graph ?
b 8 16 64 32 Eva
>a 76 32 124 32 owns
b 128 16 84 32 Cafe Luna
>a 216 32 254 32 is in
b 258 16 54 32 Brno
b 128 88 84 32 Petr
>a 170 86 170 52 works at
b 8 88 64 32 Jan
>a 124 104 76 104 knows
t 160 146 Facts are points, and the lines have names.
t 160 164 Who works for Eva? Follow the lines: Petr

Microcontroller ?
b 8 20 70 30 button
b 8 72 70 30 warmth
> 80 35 112 48
> 80 87 112 76
a 116 26 88 70 One small^chip runs^one program
- 130 26 130 14
- 148 26 148 14
- 166 26 166 14
- 184 26 184 14
- 130 96 130 108
- 148 96 148 108
- 166 96 166 108
- 184 96 184 108
> 206 48 238 35
> 206 76 238 87
b 242 20 70 30 lamp
b 242 72 70 30 fan
t 160 140 Pins in, pins out, no screen, no Windows.
t 160 160 A tiny computer for one job

Breadboard ?
b 20 6 230 112
z 131 12 8 100
o 35 24 3
o 55 24 3
o 75 24 3
o 95 24 3
o 115 24 3
o 150 24 3
o 170 24 3
o 190 24 3
o 210 24 3
o 230 24 3
o 35 48 3
o 55 48 3
o 75 48 3
o 95 48 3
o 115 48 3
o 150 48 3
o 170 48 3
o 190 48 3
o 210 48 3
o 230 48 3
o 35 72 3
o 55 72 3
o 75 72 3
o 95 72 3
o 115 72 3
o 150 72 3
o 170 72 3
o 190 72 3
o 210 72 3
o 230 72 3
o 35 96 3
o 55 96 3
o 75 96 3
o 95 96 3
o 115 96 3
o 150 96 3
o 170 96 3
o 190 96 3
o 210 96 3
o 230 96 3
-a 35 48 115 48
-a 35 72 115 72
O 95 48 5
O 95 72 5
t 284 50 blue:^joined^inside
t 160 140 Push the legs into the holes. No hot iron.
t 160 160 The holes of one short row are connected

Resistor ?
b 8 36 48 40 5 V
- 56 56 80 56
-a 80 56 86 44
-a 86 44 98 68
-a 98 68 110 44
-a 110 44 122 68
-a 122 68 134 44
-a 134 44 140 56
- 140 56 168 56
o 184 56 16 LED
- 200 56 216 56
- 216 56 216 100
- 216 100 32 100
- 32 100 32 76
t 110 30 220 ohm
r 244 26 68 54 without^it: LED^burns
t 160 136 The zigzag lets only a little current pass,
t 160 156 so the small light survives

Sensor ?
o 40 56 26 31 °C
>a 70 56 96 56
a 100 34 88 44 feels the^warm air
> 190 56 212 56
b 216 34 96 44 number for^the chip: 31
t 40 100 real world
t 264 100 electric signal
t 160 140 It feels, sees or hears for the machine.
t 160 160 It does not act. It only reports

Soldering ?
b 20 92 200 14
z 100 88 40 5
- 120 40 120 88
-a 104 88 112 80
-a 112 80 117 66
-a 117 66 120 58
-a 120 58 123 66
-a 123 66 128 80
-a 128 80 136 88
-r 128 76 206 28
b 206 10 90 26 iron, 350 °C
- 40 40 70 60
- 70 60 110 78
t 46 32 metal wire
t 246 104 board
t 160 136 Hot metal flows around the pin,
t 160 156 cools down and holds it for good

Schematic ?
f 8 6 146 118 In your hand
b 14 40 56 60 battery
o 122 62 18 LED
- 70 50 84 34
- 84 34 104 54
- 70 90 96 104
- 96 104 122 80
f 166 6 146 118 On paper
-a 184 58 208 58
-a 190 66 202 66
-a 196 58 196 40
-a 196 40 214 40
-a 214 40 218 32
-a 218 32 226 48
-a 226 48 234 32
-a 234 32 242 48
-a 242 48 246 40
-a 246 40 280 40
-a 280 40 280 56
-a 270 56 290 56
-a 290 56 280 74
-a 280 74 270 56
-a 270 74 290 74
-a 280 74 280 100
-a 280 100 196 100
-a 196 100 196 66
t 160 146 Symbols and lines: what is joined to what.
t 160 166 Where the parts lie does not matter

Short circuit ?
b 14 34 56 50 battery
- 70 44 210 44
b 210 34 70 50 lamp:^dark
- 70 76 210 76
-r 130 44 136 54
-r 136 54 126 62
-r 126 62 132 76
tr 158 24 too much current, hot!
t 170 64 loose wire
t 160 126 The current takes the easy way home
t 160 146 and never reaches the lamp

Servo motor ?
b 20 60 80 46 "go to 90"
> 102 83 124 83
b 130 66 90 44
O 176 66 8
- 176 66 236 66
-a 176 66 176 12
~ 226 50 188 20
t 254 70 0°
t 200 14 90°
t 160 136 You name the angle. It turns there
t 160 156 and holds it, even if you push a little

Stringing ?
b 40 40 50 90
b 230 40 50 90
- 90 58 160 74
- 160 74 230 58
- 90 78 160 92
- 160 92 230 78
- 90 100 160 112
- 160 112 230 100
- 20 130 300 130
t 160 152 hairs between two towers

Sous vide ?
- 60 40 60 140
- 60 140 260 140
- 260 140 260 40
- 60 60 260 60
b 110 78 90 40 steak
- 290 40 290 130
o 290 134 7
t 288 28 54 °C
t 160 164 a closed bag in warm water

Filament ?
o 60 58 46
o 60 58 36
o 60 58 14
-a 60 12 150 12
-a 150 12 200 30
b 180 30 44 30 hot
-a 202 60 202 74
b 150 100 110 8
z 170 90 64 8
z 170 80 34 8
t 60 122 1 kg of thread
t 254 50 melts
t 160 144 Plastic like a thick fishing line.
t 160 164 This is what the 3D printer eats

Infill ?
b 14 14 84 84
b 118 14 84 84
b 222 14 84 84
-a 132 14 132 98
-a 160 14 160 98
-a 188 14 188 98
-a 118 28 202 28
-a 118 56 202 56
-a 118 84 202 84
-a 222 26 306 26
-a 222 38 306 38
-a 222 50 306 50
-a 222 62 306 62
-a 222 74 306 74
-a 222 86 306 86
-a 236 14 236 98
-a 250 14 250 98
-a 264 14 264 98
-a 278 14 278 98
-a 292 14 292 98
t 56 118 0 %
t 160 118 15 %
t 264 118 50 %
t 160 146 Cut the print open: how full is it?
t 160 166 A light grid holds the walls

Layer height ?
b 50 16 40 20
b 36 36 68 20
b 22 56 96 20
b 8 76 124 20
a 226 16 28 10
a 219 26 42 10
a 212 36 56 10
a 205 46 70 10
a 198 56 84 10
a 191 66 98 10
a 184 76 112 10
a 177 86 126 10
t 70 116 0.2 mm each: 1 hour
t 240 116 0.1 mm each: 2 hours
t 160 146 Thin slices: smooth, but slow.
t 160 166 Thick slices: quick, but like stairs

Bed adhesion ?
- 10 96 146 96
-r 26 80 40 90
-r 40 90 60 95
-r 60 95 96 95
-r 96 95 116 90
-r 116 90 130 80
-r 26 80 26 40
-r 26 40 130 40
-r 130 40 130 80
tr 78 66 corners lift
tr 78 116 greasy plate
- 174 96 310 96
a 190 40 104 48
-a 184 94 300 94
-a 184 91 300 91
t 242 116 clean plate, 60 °C
t 160 146 The first layer must hold on
t 160 166 like a sticker, to the very end

Support structure ?
b 60 44 24 66
b 24 20 96 24
a 26 46 8 64
a 42 46 8 64
a 94 46 8 64
a 110 46 8 64
> 134 66 176 66 snap!
b 226 44 24 66
b 190 20 96 24
- 10 110 306 110
t 160 138 The arms cannot be printed in the air.
t 160 158 The blue columns hold them, then you break them off

Overhang ?
b 30 44 22 64
b 52 24 70 20
b 30 24 22 20
-r 56 46 70 58
-r 70 58 88 62
-r 88 62 108 58
-r 108 58 120 46
tr 92 82 droops
- 200 108 200 66
- 200 66 170 24
- 222 108 222 66
- 222 66 252 24
- 200 108 222 108
- 170 24 192 24
- 192 24 211 52
- 211 52 230 24
- 230 24 252 24
t 282 62 fine: less^than 45°
- 10 108 306 108
t 160 138 The arm sticks out over nothing.
t 160 158 A letter Y prints well, a T does not

Print orientation ?
b 44 14 28 12
b 44 26 28 12
b 44 38 28 12
b 44 62 28 12
b 44 74 28 12
b 44 86 28 12
-r 34 56 82 56
tr 116 60 snap!
- 10 98 146 98
a 180 62 116 12
a 180 74 116 12
a 180 86 116 12
- 170 98 310 98
t 58 116 standing
t 238 116 lying: strong
t 160 144 Same bar, same plastic.
t 160 164 Which side should lie on the plate?

Slicer ?
f 6 8 84 104 3D model
- 48 34 76 92
- 76 92 20 92
- 20 92 48 34
>a 94 62 112 62
a 116 30 82 60 cuts it^into 200^layers
>a 202 62 218 62
f 222 8 92 104 for printer
l 230 44 move X 20
l 230 62 move Y 35
l 230 80 up 0.2 mm
l 230 98 heat 210
t 160 140 The printer cannot read a shape.
t 160 160 This program turns it into movements

Clearance ?
b 14 14 30 90
b 104 14 30 90
r 44 14 60 90 60 mm^in^60 mm
tr 74 122 stuck
b 184 14 30 90
b 276 14 30 90
a 218 14 54 90 slides
>a 196 118 214 106
>a 294 118 276 106
t 245 130 0.3 mm of air
t 160 156 A planned gap on each side, not a measuring error

Gear ratio ?
o 90 66 54 36 teeth
O 164 66 18 12
- 90 12 90 6
- 36 66 30 66
- 90 120 90 126
- 52 28 47 23
- 128 28 133 23
- 52 104 47 109
- 128 104 133 109
b 204 30 108 30 big one: 1 turn
a 204 74 108 30 small one: 3
t 160 148 36 : 12 = 3 : 1
t 160 168 Three times faster, but three times weaker

Torque ?
o 40 40 12
- 52 40 112 40
>a 106 44 106 92
t 72 64 10 cm
t 80 108 10 kg: opens
o 176 40 12
- 188 40 308 40
>a 302 44 302 72
t 244 64 20 cm
t 250 108 5 kg: opens too
t 160 140 A longer wrench needs less push.
t 160 160 Force times distance is what turns the nut

Parametric model ?
a 8 10 92 28 width = 40
b 8 42 92 28 wall = 2
> 104 38 130 38
b 134 14 60 48
o 164 38 8
a 8 82 92 28 width = 100
b 8 114 92 28 wall = 2
> 104 110 130 110
b 134 86 150 48
o 209 110 8
t 252 40 hole stays^in the middle
t 160 166 Change one number, the whole shape follows

Bill of materials ?
T 16 8 100,60,60,68 part,pieces,each,total|LED,10,0.10,1.00|board,1,8.00,8.00|screw M3,4,0.05,0.20|*sum,,,*9.20
t 160 142 Everything you must buy for one device,
t 160 162 down to the last screw

Pull-up resistor ?
t 80 16 3.3 V
- 80 22 80 30
-a 80 30 72 34
-a 72 34 88 40
-a 88 40 72 46
-a 72 46 88 52
-a 88 52 72 58
-a 72 58 80 62
- 80 62 80 84
- 80 72 140 72
b 142 58 60 28 pin
- 80 84 94 100
- 80 104 80 114
- 66 114 94 114
t 40 98 button
t 40 124 ground
l 104 40 10 k
b 214 20 100 34 not pressed:^high
b 214 88 100 34 pressed:^low
t 160 148 The zigzag holds the pin high until
t 160 168 somebody presses. No more random values

Pulse-width modulation ?
-a 20 44 20 20
-a 20 20 38 20
-a 38 20 38 44
-a 38 44 92 44
-a 92 44 92 20
-a 92 20 110 20
-a 110 20 110 44
-a 110 44 164 44
-a 164 44 164 20
-a 164 20 182 20
-a 182 20 182 44
-a 182 44 236 44
-a 20 104 20 80
-a 20 80 74 80
-a 74 80 74 104
-a 74 104 92 104
-a 92 104 92 80
-a 92 80 146 80
-a 146 80 146 104
-a 146 104 164 104
-a 164 104 164 80
-a 164 80 218 80
-a 218 80 218 104
-a 218 104 236 104
t 276 30 on 25 %^dim
t 276 90 on 75 %^bright
t 160 138 Only on and off, 500 times a second.
t 160 158 More time on: your eye sees more light

Common ground ?
b 14 16 90 42 board^5 V
b 216 16 90 42 motor^12 V
> 106 32 212 32 signal
- 60 58 60 96
- 260 58 260 96
-a 60 96 260 96
O 60 96 5
O 260 96 5
t 160 88 minus to minus
t 160 134 Two batteries, one zero.
t 160 154 Without the blue wire the signal means nothing

Motor driver ?
b 8 34 76 50 Arduino:^20 mA
> 88 58 112 58
a 116 26 88 66 strong^switch, both^directions
> 208 58 236 58
o 270 58 30 1 A
c 136 104 48 34 6 V
>a 160 104 160 94
t 270 108 turns, and back
t 160 154 The board only whispers the order.
t 160 171 The part in the middle has the muscles

Voltage divider ?
t 60 14 9 V
- 60 18 60 26
b 40 26 40 28 10 k
- 60 54 60 80
b 40 80 40 28 10 k
- 60 108 60 122
- 46 122 74 122
>a 60 67 146 67
a 150 52 70 30 4.5 V
> 224 67 240 67
b 244 52 60 30 pin
t 200 110 two equal parts,^half for each
t 160 154 Tap the middle and get a fixed share

Interrupt ?
b 8 20 104 34 draw screen
b 208 20 104 34 draw screen
r 128 2 64 26 button!
>a 114 40 136 64
a 116 68 88 34 count + 1
>a 186 64 206 40
> 10 118 310 118
t 40 134 time
t 160 152 Stop, do one tiny thing at once,
t 160 170 go on exactly where you were

Decoupling capacitor ?
b 8 30 64 50 power^supply
- 72 56 220 56
t 134 46 long way
b 220 30 80 50 chip
- 200 56 200 78
-a 188 78 212 78
-a 188 85 212 85
- 200 85 200 100
- 190 100 210 100
t 140 90 100 nF,^right here
t 160 136 The chip takes a quick sip next door
t 160 156 and the voltage does not dip

Flyback diode ?
f 6 6 146 108 without
f 166 6 146 108 with
- 20 90 60 90
-r 60 90 64 34
-r 64 34 72 90
- 72 90 140 90
tr 104 50 100 V kills^the switch
- 180 90 220 90
-a 220 90 224 82
-a 224 82 234 90
- 234 90 300 90
-a 246 40 246 60
-a 246 60 264 50
-a 264 50 246 40
-a 264 40 264 60
-a 232 50 246 50
-a 264 50 280 50
t 160 136 Switch a coil off, and it kicks back.
t 160 156 This part lets the kick run in a circle

I2C bus ?
b 8 34 62 40 Arduino
-a 40 74 40 94
-a 40 94 306 94
-a 24 74 24 112
-a 24 112 306 112
b 90 24 64 38 screen^0x3C
b 168 24 64 38 weather^0x76
b 246 24 64 38 clock^0x68
- 112 62 112 94
- 132 62 132 112
- 190 62 190 94
- 210 62 210 112
- 268 62 268 94
- 288 62 288 112
t 160 142 Two shared wires, SDA and SCL.
t 160 162 Each chip answers only to its own number

Simmer ?
b 14 26 80 70
o 36 78 3
o 54 66 3
o 72 80 3
t 54 116 80 °C
a 120 26 80 70
o 142 82 4
o 160 66 4
o 178 78 4
o 152 48 3
r 226 26 80 70
o 246 76 11
o 272 60 12
o 292 80 9
o 250 46 8
o 288 38 7
t 160 116 95 °C
t 266 116 100 °C
t 54 16 barely moves
t 160 16 this one
t 266 16 rolls and jumps
t 160 146 A few small bubbles come up now and then.
t 160 166 Good for soup: soft meat, clear liquid

Sauté ?
b 60 80 130 16
b 190 82 90 10
z 66 74 118 5
a 84 34 12 12
a 112 18 12 12
a 142 28 12 12
a 160 48 12 12
-a 76 66 84 50
~ 176 66 196 40
t 246 30 5 minutes,^hot pan
t 246 70 a little fat
-r 90 108 96 100
-r 96 100 102 108
-r 120 108 126 100
-r 126 100 132 108
-r 150 108 156 100
-r 156 100 162 108
t 160 138 Small pieces jump in the pan.
t 160 158 The French name means "jumped"

Dice ?
b 14 40 116 30 carrot
> 136 56 164 56
a 176 16 24 24
a 206 16 24 24
a 236 16 24 24
a 266 16 24 24
a 176 46 24 24
a 206 46 24 24
a 236 46 24 24
a 266 46 24 24
a 176 76 24 24
a 206 76 24 24
a 236 76 24 24
a 266 76 24 24
t 234 118 1 cm on every side
t 160 146 Small cubes, all the same size,
t 160 166 so they are all done at the same time

Marinade ?
f 10 6 170 104 Fridge, 4 hours
a 28 48 134 50
b 40 58 50 30 chicken
b 98 58 50 30 chicken
l 196 34 yogurt
l 196 52 lemon
l 196 70 garlic
l 196 88 spices
> 190 62 166 70
t 160 136 A tasty bath before the cooking.
t 160 156 The meat only lies there and waits

Searing ?
b 20 20 120 14 brown
b 20 34 120 40 still red
b 20 74 120 14 brown
b 4 92 160 8
-r 40 112 46 104
-r 46 104 52 112
-r 80 112 86 104
-r 86 104 92 112
-r 120 112 126 104
-r 126 104 132 112
a 190 18 118 30 1 min each side
a 190 58 118 30 pan: 230 °C
t 160 138 Very hot and very short.
t 160 158 You want the crust, not a cooked middle

Al dente ?
o 56 50 32
o 160 50 32
o 264 50 32
o 56 50 22 raw
O 160 50 7
t 56 104 6 min: hard
t 160 104 9 min: stop!
t 264 104 14 min: mush
t 160 138 Cut through a spaghetti and look.
t 160 158 A tiny firm heart is left for your tooth

Seasoning ?
T 10 8 60,74,74,92 taste,salt,lemon,the cook says|1,none,none,!like water|2,1 pinch,none,better|3,2 pinches,3 drops,*yes!
t 160 124 Add a little, taste, add again.
t 160 144 You can always put more in,
t 160 162 but never take it out

Internal temperature ?
b 24 30 150 70
-a 100 64 208 14
O 100 64 5
a 210 4 96 30 74 °C
t 64 52 chicken
l 196 62 oven air: 180 °C
l 196 82 skin: very hot
t 160 130 The needle goes into the thickest part,
t 160 150 away from the bone.
t 160 168 Poultry is safe at this number

Kneading ?
b 8 40 86 44 push it
> 98 62 114 62
b 118 40 86 44 fold it over
> 208 62 224 62
b 228 40 84 44 turn it
~ 270 36 50 36
a 110 8 100 24 10 minutes
t 160 112 rough and sticky at first
t 160 130 smooth and stretchy at the end
t 160 162 Sport for your hands, power for the bread

Ingredient substitution ?
f 8 6 142 112 Pancakes
b 20 32 118 24 200 g flour
b 20 60 118 24 300 ml milk
r 20 88 118 24 2 eggs: none left
>a 154 98 176 98
a 180 78 132 40 1 mashed banana:^binds as well
t 246 40 same job,^other food
t 160 146 Ask what the missing thing does.
t 160 166 Then send in somebody who can do it too

Yield ?
f 8 6 130 108 Muffins
l 20 44 flour 250 g
l 20 62 sugar 100 g
l 20 80 2 eggs
a 18 88 110 22 makes 12
> 142 70 162 70
o 180 26 10
o 204 26 10
o 228 26 10
o 252 26 10
o 276 26 10
o 300 26 10
o 180 50 10
o 204 50 10
o 228 50 10
o 252 50 10
o 276 50 10
o 300 50 10
t 240 82 2 for Eva, 2 for Jan,
t 240 100 8 for the office
t 160 146 The line that tells you how much comes out.
t 160 166 Need 24? Double the amounts

Batch cooking ?
a 8 24 78 66 Sunday:^one big pot,^2 hours
> 90 57 106 57
b 110 38 36 36 Mon
b 150 38 36 36 Tue
b 190 38 36 36 Wed
b 230 38 36 36 Thu
b 270 38 36 36 Fri
t 168 94 fridge
t 270 94 freezer
t 160 134 Cook once, eat five times.
t 160 154 On weekdays you only warm it up

Mise en place ?
f 8 6 188 112 18:00
o 38 52 20 onion
o 86 52 20 garlic
o 136 52 20 soy
o 38 94 20 meat
o 86 94 20 rice
o 136 94 20 salt
> 200 62 216 62
r 220 34 92 52 18:20^pan on
t 160 144 Everything is cut, weighed and waiting.
t 160 164 Only then comes the fire

Blanching ?
r 14 30 110 60 boiling water^2 minutes
>a 128 60 176 60 quick!
a 180 30 126 60 water with ice^2 minutes
t 68 110 green beans in
t 242 110 still bright green
t 160 142 Hot shock, cold shock.
t 160 162 The ice stops the cooking at once

Deglazing ?
b 20 78 150 12
b 170 80 70 8
z 40 72 20 5
z 76 72 24 5
z 118 72 26 5
a 60 6 60 26 wine
>a 90 34 90 68
t 236 40 brown bits^stick here
~ 190 56 150 72
t 160 122 The meat is out. The best taste still sticks
t 160 140 to the pan. Pour, scrape, stir:
t 160 158 now it is a sauce

Reduction ?
b 20 20 90 84
z 24 34 82 66
> 40 28 40 8
> 66 28 66 8
> 92 28 92 8
>a 124 62 176 62 20 min
b 200 20 90 84
a 204 74 82 26 250 ml
t 65 122 500 ml, thin
t 245 122 thick and strong
t 160 148 No lid. The water flies away,
t 160 166 the taste stays in the pot

Roux ?
b 8 18 70 34 40 g butter
b 8 62 70 34 40 g flour
> 82 36 104 50
> 82 78 104 66
a 108 34 84 48 stir in the^pot, 2 min
> 196 58 214 58
b 218 34 94 48 + 600 ml milk:^thick sauce
t 160 124 Same weight of both, cooked together first.
t 160 144 Milk comes later, slowly,
t 160 162 and there are no lumps

Folding ?
b 70 40 150 66
z 78 46 134 14
-a 145 20 145 94
>a 145 94 196 94
>a 196 90 196 50
>a 192 42 154 42
t 260 48 egg white
t 260 90 chocolate
t 160 134 Down the middle, under, and over the top.
t 160 154 Slow turns keep the air bubbles inside

Braising ?
b 8 36 70 44 1. brown^the meat
> 82 58 98 58
b 118 22 130 8
b 110 30 146 76
a 114 78 138 24 wine, stock
b 146 44 74 30 beef
t 286 44 lid on
t 286 74 150 °C
t 286 92 3 hours
t 160 134 Little liquid, low heat, much time.
t 160 154 Tough meat gives up and falls apart

Proofing ?
b 20 20 90 80
z 26 70 78 26
>a 118 62 196 62 1 hour, warm
b 206 20 90 80
a 212 40 78 56 twice^as big
t 65 118 dough at 9:00
t 251 118 dough at 10:00
t 160 146 Nobody touches it. The yeast is working
t 160 164 and blows it up from the inside

Resting ?
b 14 30 116 40 cut at once
r 6 76 132 20 big red puddle
a 184 30 116 40 cut after 5 min
z 214 80 56 8
t 242 106 a few drops
t 160 138 The steak may sit down for a moment.
t 160 158 Then the juice stays in the meat

Julienne ?
b 14 40 90 30 carrot
> 108 54 130 54
b 134 20 60 12
b 134 38 60 12
b 134 56 60 12
b 134 74 60 12
> 198 54 220 54
a 226 20 84 5
a 226 31 84 5
a 226 42 84 5
a 226 53 84 5
a 226 64 84 5
a 226 75 84 5
t 164 104 flat slices
t 268 104 5 cm long, 3 mm
t 160 138 Thin sticks like matches,
t 160 158 ready in two minutes in a wok

Brine ?
b 14 14 84 28 1 litre water
b 14 56 84 28 50 g salt
> 102 28 128 48
> 102 70 128 60
f 132 6 176 100 Fridge, 2 hours
a 144 36 152 60
b 166 50 108 32 chicken breast
t 160 134 Only water and salt, like a small sea.
t 160 154 The meat takes some in and stays juicy

Caramelization ?
o 48 50 28 white
o 124 50 28 golden
O 200 50 28 brown
r 246 24 66 52 black:^too late
t 48 100 10 min
t 124 100 25 min
t 200 100 45 min
t 280 100 oops
t 160 136 Onions on a low flame: slowly brown,
t 160 154 soft and sweet. It is their own sugar

Flavor profile ?
l 14 28 smoky
z 80 18 160 12
a 80 18 140 12
l 14 52 sour
z 80 42 160 12
a 80 42 70 12
l 14 76 hot
z 80 66 160 12
a 80 66 40 12
l 14 100 sweet
z 80 90 160 12
a 80 90 8 12
t 280 64 bean^stew
t 160 136 A portrait of a dish, for the tongue.
t 160 156 Tell the cook which notes are loud

Maillard reaction ?
b 10 20 72 30 protein
b 10 62 72 30 sugar
> 86 36 110 48
> 86 76 110 64
r 114 34 82 44 over 140 °C,^dry surface
> 200 56 220 56
a 224 26 88 60 brown crust,^smell of toast
t 160 120 toast, steak, coffee, roast potatoes
t 160 146 Boiled food never gets there:
t 160 164 water stops at 100 °C

Emulsion ?
b 20 14 84 90
z 24 18 76 40
t 62 42 oil
t 62 82 vinegar
t 62 118 two layers
>a 112 58 190 58 + mustard, stir
b 204 14 96 90
O 222 32 6
O 250 28 7
O 280 36 6
O 234 56 7
O 266 60 6
O 288 72 5
O 220 82 6
O 250 86 7
O 278 92 5
t 252 118 tiny oil drops
t 160 146 Two liquids that do not like each other,
t 160 164 and still one creamy sauce

Baker's percentage ?
T 40 6 80,80,80 dough,grams,share|*flour,*500,*100 %|water,350,70 %|salt,10,2 %|yeast,5,1 %
t 160 138 Flour is always 100, whatever you bake.
t 160 156 Everything else is measured against it

Tempering ?
- 30 10 30 110
- 30 110 300 110
-a 34 100 90 24
-a 90 24 170 84
-a 170 84 220 70
-a 220 70 290 70
t 90 16 melt: 45 °C
t 170 102 cool: 27 °C
t 250 58 warm: 31 °C
t 160 138 Dark chocolate goes up, down, up a little.
t 160 158 Then it sets shiny and breaks with a snap

Carryover cooking ?
- 30 10 30 110
- 30 110 300 110
- 34 100 160 46
-a 160 46 200 30
-a 200 30 240 26
-a 240 26 296 26
~ 160 108 160 50
t 100 40 51 °C: out^of the oven
t 250 16 55 °C
t 230 80 on the table,^no fire
t 160 138 The middle gets hotter without the oven.
t 160 158 Take the roast out a little early

Prompt engineering ?
T 10 8 40,150,110 try,what you typed,good answers|1,write a reply,!3 of 10|2,+ who reads it,6 of 10|3,+ two samples,*9 of 10
t 160 122 Write, test on ten cases, improve, repeat.
t 160 142 No magic words,
t 160 160 only better and better requests

Instruction ?
f 8 4 304 118 What you type to the AI
a 20 30 280 26 Translate into Czech, formal.
b 20 62 280 50 Dear Mr Novak, your order^will arrive on 5 May.
t 160 146 The blue line says what to do.
t 160 166 The rest is only the material for it

Ambiguity ?
b 90 6 140 30 "Send it next Friday"
> 130 40 80 58
> 190 40 240 58
a 20 62 120 34 Eva: 5 June
a 180 62 120 34 Jan: 12 June
t 160 88 or
t 160 128 One sentence, two meanings,
t 160 146 and nobody notices.
t 160 166 Write the date instead

Brainstorming ?
a 14 8 66 26 Velofix
b 88 8 66 26 Spin
b 162 8 66 26 Chainy
b 236 8 66 26 Wheel 7
b 14 42 66 26 Pedalo
b 88 42 66 26 Banana?
b 162 42 66 26 Bike MD
a 236 42 66 26 Two Hubs
b 14 76 66 26 Rusty
b 88 76 66 26 Zebra!
b 162 76 66 26 Gearbox
b 236 76 66 26 and more
t 160 130 First many ideas, also silly ones.
t 160 150 Nobody says "that is bad".
t 160 168 You choose later

Fact-checking ?
T 8 8 126,110,68 the text says,the source says,result|tower: 330 m,330 m,*true|opened 1899,1889,!false|7 million a year,nothing found,open
t 160 126 Do not believe a text because it sounds sure.
t 160 146 Put each number next to a real source

Brain dump ?
f 6 4 142 120 All at once
l 16 42 boxes... call mum
l 16 60 van? how much
l 16 78 cat!! new keys
l 16 96 oh and internet
l 16 114 Friday or not
>a 152 64 172 64
f 176 4 138 120 Sorted by the AI
l 186 42 Do: boxes, keys
l 186 64 Book: van
l 186 86 Ask: what day?
l 186 108 Later: internet
t 160 148 Empty your head first, in any order.
t 160 166 Order comes in the second step

Sycophancy ?
b 8 6 150 26 7 x 8 is 56, right?
b 176 6 136 26 Yes, 56.
b 8 40 150 26 No, it is 54!
r 176 40 136 40 You are so right!^Great point. 54.
b 8 88 150 26 I will sell ice to bears
r 176 88 136 26 Brilliant idea!
t 160 142 It wants to please you, not to be right.
t 160 162 Ask it: what is wrong with this?

Self-critique ?
b 8 20 84 50 Draft 1
> 96 45 114 45
a 118 8 90 78 The same AI:^too long^no example^weak end
> 212 45 228 45
b 232 20 80 50 Draft 2,^better
t 160 122 The writer takes the red pen
t 160 140 and marks their own work.
t 160 164 Give it a list of what to look for

Meta-prompting ?
b 8 10 96 44 Write me a^request for...
>a 108 32 126 32
a 130 10 50 44 AI
>a 184 32 202 32
b 206 4 106 72 Role: editor^Task: ...^Limits: ...^2 examples
> 258 80 258 92
a 206 96 106 28 AI does the job
t 100 90 the AI writes what^you will tell the AI
t 160 152 You do not know how to ask?
t 160 170 Ask it how to ask

Leading question ?
b 8 10 144 40 Why is working from^home bad?
> 156 30 174 30
r 178 10 134 40 It is bad because...
b 8 70 144 40 How does working from^home change teams?
> 156 90 174 90
a 178 70 134 40 Good: ... Bad: ...^It depends on...
t 160 138 The first one has the answer inside.
t 160 158 It pushes, and the AI follows

Multimodal prompt ?
f 8 4 200 122 One message to the AI
b 20 30 80 60
o 60 50 10
- 60 60 60 82
- 60 74 46 66
- 60 74 74 66
b 112 30 84 60 voice note^0:12
a 20 96 176 24 Why are the leaves yellow?
>a 212 66 228 66
b 232 44 80 44 Too much^water
t 160 150 Picture, sound and words together.
t 160 168 It looks, listens and reads

Reasoning model ?
b 8 6 60 30 puzzle
> 70 21 92 21
b 96 6 90 30 fast: 1 s
> 190 21 212 21
r 216 6 90 30 wrong
b 8 60 60 30 puzzle
> 70 75 92 75
a 96 46 90 62 try A, no^try B, hmm^check: yes
> 190 75 212 75
b 216 60 90 30 right, 40 s
t 160 136 It fills a sheet of scrap paper first
t 160 156 and answers after that. Slower, for hard tasks

Decision matrix ?
T 14 8 112,60,60,60 flat,A,B,C|price (x 3),5,3,2|size (x 2),2,4,5|quiet (x 1),3,4,3|points,*22,21,19
t 160 140 What matters more counts more.
t 160 160 A: 5 x 3 + 2 x 2 + 3 x 1 = 22

Self-consistency ?
b 110 4 100 26 one question
> 130 32 50 52
> 145 32 105 52
> 160 32 160 52
> 175 32 215 52
> 190 32 270 52
a 24 56 48 28 42
a 80 56 48 28 42
r 136 56 48 28 38
a 192 56 48 28 42
a 248 56 48 28 42
a 100 98 120 26 4 of 5 say 42
t 160 146 Ask the same model five times
t 160 166 and take the answer that comes most often

Lost in the middle ?
- 30 10 30 104
- 30 104 300 104
-a 40 24 70 34
-a 70 34 100 62
-a 100 62 140 84
-a 140 84 180 88
-a 180 88 220 76
-a 220 76 256 46
-a 256 46 290 28
t 66 20 page 1
t 270 18 page 80
tr 165 72 page 40
t 160 124 how well the AI uses each page
t 160 148 A long text: the start and the end stick,
t 160 166 your rule on page 40 is overlooked

Floor plan ?
- 40 10 280 10
- 280 10 280 134
- 280 134 190 134
- 160 134 40 134
- 40 134 40 10
- 140 10 140 50
- 140 78 140 134
- 40 88 84 88
- 110 88 140 88
-a 140 50 132.8 51
-a 132.8 51 126 53.8
-a 126 53.8 120.2 58.2
-a 120.2 58.2 115.8 64
-a 115.8 64 113 70.8
-a 113 70.8 112 78
-a 140 78 112 78
-a 160 104 167.8 105
-a 167.8 105 175 108
-a 175 108 181.2 112.8
-a 181.2 112.8 186 119
-a 186 119 189 126.2
-a 189 126.2 190 134
-a 160 134 160 104
-a 60 10 110 10
-a 180 10 250 10
t 84 46 bedroom
t 84 61 12 m2
t 86 116 bath 5 m2
t 214 60 living room
t 214 75 20 m2
t 160 154 Take off the roof and look straight down:
t 160 171 rooms, doors, windows and sizes, true to scale

Open-plan layout ?
g 10 8 300 126
b 16 14 80 24 cooker
b 16 38 24 60
o 156 74 20 table
o 156 44 7
o 156 104 7
o 126 74 7
o 186 74 7
b 276 40 26 70
b 236 114 66 16 sofa
g 102 12 5 118
g 210 12 5 118
tr 66 122 no wall
tr 246 24 no wall
t 160 154 Cook, eat and sit in one big room:
t 160 171 the cook hears the joke from the sofa

Task lighting ?
b 116 8 150 34 wall cabinet
-a 122 45 260 45
-a 140 50 132 98
-a 165 50 161 98
-a 190 50 190 98
-a 215 50 219 98
-a 240 50 248 98
b 100 112 180 14
b 160 104 60 8
O 190 98 5
o 84 91 7
- 84 98 84 118
- 84 118 77 134
- 84 118 91 134
- 75 114 84 103
- 84 103 93 114
t 60 30 rest of the
t 60 45 room: half dark
t 160 154 Bright light exactly where the hands cut,
t 160 171 not only somewhere on the ceiling

Dimmer ?
o 60 40 16
o 160 40 16
O 260 40 16
-a 160 14 160 20
-a 134 40 140 40
-a 180 40 186 40
-a 260 6 260 20
-a 226 40 240 40
-a 280 40 294 40
-a 236 16 246 26
-a 284 16 274 26
-a 236 64 246 54
-a 284 64 274 54
- 30 92 90 92
O 36 92 7
- 130 92 190 92
O 160 92 7
- 230 92 290 92
O 284 92 7
t 60 122 10 % film
t 160 122 50 % dinner
t 260 122 100 % homework
t 160 154 The same lamp, any brightness between
t 160 171 off and full: just move the knob

Load-bearing wall ?
b 40 8 240 34 bedroom above
b 40 42 240 10
a 150 52 22 80
g 226 52 10 80
>a 100 60 144 60
>a 222 60 178 60
b 30 132 260 8
t 92 90 this one holds
t 92 105 the upper floor
t 272 90 only
t 272 105 divides
t 160 158 Take the blue one out, and the bed comes down.
t 160 174 Ask a structural engineer first

Drywall ?
b 30 10 8 120
b 80 10 8 120
b 130 10 8 120
b 30 4 210 8
b 30 130 210 8
a 134 12 106 118 big white^sheet
o 140 30 2
o 140 70 2
o 140 110 2
o 234 30 2
o 234 70 2
o 234 110 2
t 60 70 metal
t 60 85 frame
t 281 52 screwed
t 281 67 on, dry,
t 281 82 no bricks
t 160 158 Knock on it: it sounds hollow.
t 160 174 Paper, gypsum, paper, and air behind

Grout ?
b 70 10 54 34 tile
b 130 10 54 34 tile
b 190 10 54 34 tile
b 70 50 54 34 tile
b 130 50 54 34 tile
b 190 50 54 34 tile
b 70 90 54 34 tile
b 130 90 54 34 tile
b 190 90 54 34 tile
-a 127 8 127 126
-a 187 8 187 126
-a 68 47 246 47
-a 68 87 246 87
>a 284 66 250 48
t 284 80 this
t 284 95 filling
t 160 154 Not the tiles, but the hard filling
t 160 171 in the gaps between them

Baseboard ?
- 10 122 310 122
b 220 20 56 102 door
o 268 74 2
a 10 106 210 16
a 276 106 34 16
b 40 24 60 42 picture
>a 150 72 150 102
t 150 48 wooden strip,
t 150 63 8 cm high
t 40 138 floor
t 160 158 It hides the gap between wall and floor
t 160 174 and takes the kicks of the vacuum cleaner

Primer ?
f 6 6 150 126 paint only
r 18 34 26 84
b 44 34 18 84 1
b 62 34 18 84 2
b 80 34 18 84 3
tr 126 66 red still
tr 126 81 shows
f 164 6 150 126 with a first coat
r 176 34 26 84
a 202 34 18 84
b 220 34 18 84 1
b 238 34 18 84 2
t 284 66 clean
t 284 81 white
t 160 154 The blue coat goes on before the color:
t 160 171 it covers the old wall and helps paint to stick

Accent wall ?
a 90 28 140 72
- 90 28 20 4
- 230 28 300 4
- 90 100 20 136
- 230 100 300 136
b 122 76 76 14
b 116 88 88 18 sofa
t 50 74 white
t 270 74 white
t 160 56 dark green
t 160 154 Three quiet walls and one that speaks up:
t 160 171 your eyes go there first

Kitchen island ?
b 20 8 280 22 cooker and cupboards along the wall
b 20 30 22 100
a 110 66 116 34 worktop
o 130 114 8
o 168 114 8
o 206 114 8
> 168 34 168 62 1 m
> 46 82 106 82 1 m
> 292 82 230 82 1 m
t 262 118 stools
t 160 154 Seen from above: a block in the middle,
t 160 171 with floor all around it, like land in water

Built-in furniture ?
f 6 6 150 126 from the shop
b 46 44 70 82 wardrobe
r 116 30 34 96 gap
r 12 30 34 96 gap
f 164 6 150 126 made to measure
- 170 68 230 34
- 230 34 308 34
-a 172 126 172 71
-a 172 71 230 38
-a 230 38 306 38
-a 306 38 306 126
-a 306 126 172 126
-a 210 49 210 126
-a 258 38 258 126
-a 210 78 306 78
o 252 100 2
o 264 100 2
t 160 154 Made for this one place, under the slope,
t 160 171 with no gap. It stays when you move out

Backsplash ?
b 40 6 240 28 wall cabinets
a 40 36 240 56
- 88 36 88 92
- 136 36 136 92
- 184 36 184 92
- 232 36 232 92
- 40 64 280 64
b 40 104 240 28 cooker and worktop
b 142 94 44 10
- 186 98 210 98
-r 150 90 140 74
-r 162 90 162 70
-r 176 90 188 76
t 160 156 Tomato sauce flies, the tiles catch it.
t 160 173 One wipe, and the wall is clean

Ambient lighting ?
g 20 6 280 128
O 160 24 12
-a 144 30 50 60
-a 146 36 80 116
-a 174 36 240 116
-a 176 30 270 60
-a 144 22 40 24
-a 176 22 280 24
b 36 104 40 20 bed
b 250 104 36 20
- 256 104 256 86
- 256 86 248 82
t 160 76 soft and even,
t 160 91 in every corner
t 160 154 The first layer of light: it fills the whole
t 160 171 room. Lamps for reading come on top

Color temperature ?
> 20 66 304 66
O 40 66 6
O 86 66 6
O 154 66 6
O 224 66 6
O 272 66 6
t 40 50 1900 K
t 86 34 2700 K
t 154 50 4000 K
t 224 34 5500 K
t 272 50 6500 K
t 40 92 candle
t 86 108 cosy bulb
t 154 92 office
t 224 108 noon sun
t 272 92 grey sky
l 14 134 yellowish
t 280 134 bluish
t 160 160 Not how bright, only how warm or cold it looks

Clearance (room) ?
b 14 14 40 114 ward-^robe
a 54 14 92 114 90 cm^must^stay empty
b 146 30 104 82 bed
b 152 36 22 32
b 152 74 22 32
a 250 30 56 82 70 cm
- 54 52 78 24
t 160 154 Furniture needs air: space to open the door,
t 160 171 to walk past and to stand up

Traffic flow ?
f 6 6 150 126 before
b 60 48 40 22 sofa
b 34 84 44 22 table
b 100 84 34 22 TV
-r 14 116 26 76
-r 26 76 50 76
-r 50 76 50 40
-r 50 40 112 40
-r 112 40 112 74
-r 112 74 88 78
-r 88 78 88 112
>r 88 112 148 118
f 164 6 150 126 after
b 184 34 44 22 sofa
b 184 62 44 22 table
b 270 48 34 22 TV
>a 172 114 308 114
t 240 106 free path
t 160 154 How do people walk from door to balcony?
t 160 171 Draw the path first, then place the furniture

Zoning ?
b 10 8 300 126
a 18 16 92 70 sleep
a 210 16 92 70 work
a 96 96 128 32 sit
b 122 16 10 64
b 188 16 10 64
t 160 44 open
t 160 59 shelf
t 160 154 One room, three jobs. Rugs, lamps and
t 160 171 shelves show the borders, not new walls

Work triangle ?
b 130 6 60 28 sink
b 40 96 62 32 cooker
b 218 96 62 32 fridge
-a 142 36 78 94
-a 178 36 242 94
-a 104 114 216 114
t 76 62 1.8 m
t 244 62 1.8 m
t 160 106 2.4 m
t 160 132 1.8 + 1.8 + 2.4 = 6 m
t 160 156 Hot, wet and cold: the cook walks these lines
t 160 173 all day, so keep them short

Veneer ?
a 40 44 160 8
b 40 52 160 60 cheap board
- 56 44 59.2 41.5
- 59.2 41.5 68 39.7
- 68 39.7 80 39
- 80 39 92 39.7
- 92 39.7 100.8 41.5
- 100.8 41.5 104 44
- 120 44 124 40.5
- 124 40.5 135 37.9
- 135 37.9 150 37
- 150 37 165 37.9
- 165 37.9 176 40.5
- 176 40.5 180 44
> 238 30 204 46
t 262 18 real oak,
t 262 33 0.6 mm
t 100 26 looks like solid oak
- 212 52 212 112
- 208 52 216 52
- 208 112 216 112
t 242 86 18 mm
t 160 154 A thin coat of real wood glued on top.
t 160 171 Sand too long, and the oak is gone

MDF ?
b 14 24 86 60
- 14 42 35.2 45.5
- 35.2 45.5 44 54
- 44 54 35.2 62.5
- 35.2 62.5 14 66
- 14 32 52.9 38.4
- 52.9 38.4 69 54
- 69 54 52.9 69.6
- 52.9 69.6 14 76
- 14 26 67.7 34.2
- 67.7 34.2 90 54
- 90 54 67.7 73.8
- 67.7 73.8 14 82
b 116 24 86 12
b 116 36 86 12
b 116 48 86 12
b 116 60 86 12
b 116 72 86 12
a 218 24 86 60
- 226 34 232 38
- 256 38 262 34
- 274 32 280 36
- 290 36 296 32
- 230 52 236 48
- 246 50 252 54
- 284 50 290 54
- 226 70 232 66
- 242 74 248 70
- 274 74 280 70
- 290 68 296 72
t 57 104 solid wood
t 159 104 layers
t 261 104 wood fibres
t 261 119 and glue
t 160 154 No grain, no knots: smooth to cut and paint.
t 160 171 But keep water away, or it swells

Paint sheen ?
O 44 50 26
O 120 50 26
O 196 50 26
O 272 50 26
o 188 40 4
o 262 38 9
o 114 42 2
t 44 96 matte
t 120 96 eggshell
t 196 96 satin
t 272 96 gloss
> 20 112 300 112
l 14 132 hides bumps
t 262 132 easy to wash
t 160 156 The same blue four times. Only the shine
t 160 173 is different: how much light comes back

60-30-10 rule ?
b 16 16 173 60 walls, ceiling, floor
b 189 16 86 60 sofa,^curtains
a 275 16 29 60
t 102 96 warm white: most
t 224 96 oak: half
t 224 111 of that
t 290 96 green:
t 290 111 a little
t 266 132 cushions, vase
t 160 158 Three colors, three shares: a big, a middle
t 160 174 and a tiny one. The tiny one is the star

Mid-century modern ?
b 24 66 130 36
- 67 66 67 102
- 110 66 110 102
- 40 102 32 128
- 48 102 32 128
- 130 102 146 128
- 138 102 146 128
o 66 48 14
- 66 62 66 66
b 196 76 90 18
b 186 58 14 36
- 204 94 194 128
- 278 94 290 128
- 10 128 310 128
O 250 24 14
- 250 0 250 10
t 160 30 1955
>a 170 116 150 118
t 178 108 legs
t 160 154 Low, warm walnut, clean lines and thin legs
t 160 171 that point outwards: like a set from Mad Men

Scandinavian style ?
b 20 14 76 60
- 58 14 58 74
- 20 44 96 44
o 36 28 2
o 74 34 2
o 46 60 2
o 82 58 2
t 58 90 snow, dark at 3 pm
b 130 82 100 8
- 140 90 134 130
- 220 90 226 130
b 172 66 8 16
>a 176 64 176 54
o 180 24 14
- 180 0 180 10
b 256 78 40 24 wool
- 260 102 256 130
- 292 102 296 130
- 10 130 310 130
t 262 40 white walls
t 180 112 pale birch
t 160 154 Long winters in the north, so the home
t 160 171 is bright, simple and warm to touch

Punch list ?
f 50 4 220 130 last visit, flat 12
k 62 32 on
l 84 43 loose socket
k 62 52 on
l 84 63 paint on window
k 62 72 off
l 84 83 cracked tile
k 62 92 off
l 84 103 door does not close
t 214 43 done
t 214 63 done
tr 236 83 by Friday
t 160 126 signed: Eva, the builder
t 160 154 "Finished", says the builder. Then you write
t 160 171 down every small fault that is left to fix

Rough-in ?
b 24 6 10 124
b 104 6 10 124
b 184 6 10 124
b 264 6 10 124
-a 44 130 44 70
-a 44 70 88 70
-a 56 130 56 84
-a 56 84 88 84
-a 130 6 130 60
-a 130 60 150 60
-a 220 6 220 60
-a 220 60 236 60
a 150 50 20 20
a 236 50 20 20
o 92 70 4
o 92 84 4
t 70 40 water
t 144 100 cable
t 230 100 cable
t 160 154 Pipes and cables are in, the wall is still open.
t 160 171 Last cheap moment to move a socket

Color rendering index ?
f 6 6 150 126 lamp marked 70
o 81 38 10
- 74 50 50 74
- 88 50 112 74
b 30 78 46 28 grey?
b 86 78 46 28 brown?
f 164 6 150 126 lamp marked 95
O 239 38 10
-a 232 50 208 74
-a 246 50 270 74
r 188 78 46 28 red
a 244 78 46 28 blue
t 81 124 same two shirts
t 239 124 same two shirts
t 160 154 Both lamps are bright and white, but only one
t 160 171 shows true colors. Daylight would be 100

Thermal bridge ?
b 130 4 20 52
g 150 4 24 52
b 130 78 20 54
g 150 78 24 54
a 60 56 220 22 concrete floor and balcony
>r 80 48 120 48
>r 180 48 230 48
>r 180 86 230 86
t 60 24 inside
t 60 39 21 °C
t 250 24 outside
t 250 39 -5 °C
t 250 118 insulation
> 214 112 180 106
t 64 104 cold corner,
t 64 119 mould
t 160 154 The wall wears a coat, but the concrete goes
t 160 171 through it, and the warmth walks out

Wainscoting ?
- 10 10 310 10
a 10 76 300 6
a 10 82 300 48
b 22 90 52 32
b 84 90 52 32
b 146 90 52 32
b 208 90 52 32
b 270 90 30 32
- 10 132 310 132
b 60 22 50 36 picture
t 220 38 painted wall above
t 160 154 Wooden panels on the lower third of the wall,
t 160 171 with a rail on top: the wall wears trousers

Sets and reps ?
O 60 24 6
O 82 24 6
O 104 24 6
O 126 24 6
O 148 24 6
O 170 24 6
O 192 24 6
O 214 24 6
O 236 24 6
O 258 24 6
t 160 52 break
O 60 72 6
O 82 72 6
O 104 72 6
O 126 72 6
O 148 72 6
O 170 72 6
O 192 72 6
O 214 72 6
O 236 72 6
O 258 72 6
t 160 100 break
O 60 120 6
O 82 120 6
O 104 120 6
O 126 120 6
O 148 120 6
O 170 120 6
O 192 120 6
O 214 120 6
O 236 120 6
O 258 120 6
t 28 28 1
t 28 76 2
t 28 124 3
t 160 154 One dot is one squat. Three rounds of ten:
t 160 171 the plan writes 3 x 10

Warm-up ?
- 10 112 310 112
o 34 92 12
o 66 92 12
-a 34 92 48 76
-a 48 76 62 76
-a 62 76 66 92
t 50 58 easy bike
t 50 130 4 min
-a 98 84 146 84
a 104 74 6 20
a 134 74 6 20
t 122 58 empty bar
t 122 130 20 kg
-a 168 84 216 84
a 172 66 8 36
a 204 66 8 36
t 192 58 half
t 192 130 40 kg
- 240 84 308 84
b 246 52 14 60
b 288 52 14 60
t 274 40 the real work
t 274 130 80 kg
t 86 26 blue: first, and easy
t 160 154 Cold muscles do not like surprises.
t 160 171 Start light and get a little heavier each time

Cool-down ?
> 30 120 306 120
> 30 120 30 10
- 30 100 60 70
- 60 70 80 36
- 80 36 100 60
- 100 60 120 34
- 120 34 140 60
- 140 60 160 32
- 160 32 180 58
- 180 58 196 32
-a 196 32 210 56
-a 210 56 228 74
-a 228 74 250 88
-a 250 88 276 96
-a 276 96 296 98
t 58 22 pulse
t 128 104 hard sprints
t 254 48 walk slowly,
t 254 63 6 minutes
t 290 136 time
t 160 156 After the last sprint do not sit down at once.
t 160 173 Let the heart slow down step by step

Compound exercise ?
f 6 6 150 126 several joints
o 98 42 7
- 95 48 62 78
- 62 78 98 84
- 98 84 84 116
- 84 116 98 116
- 80 50 118 50
b 116 40 8 20
O 62 78 6
O 98 84 6
O 84 114 6
t 36 82 hip
t 124 88 knee
t 56 118 ankle
f 164 6 150 126 one joint
o 226 42 7
- 226 49 226 90
- 226 90 218 120
- 226 90 234 120
- 226 56 226 78
- 226 78 248 66
O 226 78 5
b 246 58 12 14
t 262 90 elbow
t 160 154 Left: legs, bottom and back work together.
t 160 171 Short of time? Take the left kind

Bodyweight training ?
- 10 122 310 122
o 28 88 7
- 34 92 84 106
- 84 106 124 120
-a 48 96 48 120
t 76 76 push-up
- 162 14 218 14
o 190 24 7
-a 174 14 178 34
-a 178 34 190 38
-a 206 14 202 34
-a 202 34 190 38
- 190 32 190 68
- 190 68 184 92
- 190 68 196 92
t 190 112 pull-up
- 254 60 290 60
b 248 48 10 24
b 286 48 10 24
-r 246 40 298 80
-r 298 40 246 80
t 272 100 not needed
t 160 154 No machine, no dumbbell: you lift yourself.
t 160 171 The only thing you can never forget at home

Range of motion ?
f 6 6 150 126 only half
- 40 40 40 90
- 40 90 88 90
-r 40 90 78 62
-r 79.9 87.2 79.2 82
-r 79.2 82 77.8 77
-r 77.8 77 75.8 72.2
-r 75.8 72.2 73.2 67.6
O 40 90 5
tr 108 62 short way
f 164 6 150 126 all the way
- 212 40 212 90
-a 212 90 236 130
-a 212 90 226 44
-a 233.2 123.9 240.2 118.4
-a 240.2 118.4 245.8 111.4
-a 245.8 111.4 249.7 103.4
-a 249.7 103.4 251.7 94.7
-a 251.7 94.7 251.8 85.8
-a 251.8 85.8 249.9 77.1
-a 249.9 77.1 246.1 69
-a 246.1 69 240.6 62
-a 240.6 62 233.7 56.4
-a 233.7 56.4 225.7 52.4
O 212 90 5
t 280 76 from
t 280 91 straight
t 280 106 to bent
t 160 154 How far does the arm travel? A lighter weight
t 160 171 and the whole way beats heavy and half

Personal best ?
T 40 8 80,80,80 Jana's 5 km,time,place|March,26:10,88|May,25:30,140|July,25:45,61|*today,*24:50,*412
t 160 142 Place 412, and still a reason for cake:
t 160 160 Jana was never so fast before.
t 160 176 The rival is only Jana from last summer

Cadence ?
O 30 40 6
O 78 40 6
O 126 40 6
O 174 40 6
O 222 40 6
O 270 40 6
- 33 36 54 22
- 54 22 75 36
- 81 36 102 22
- 102 22 123 36
- 129 36 150 22
- 150 22 171 36
- 177 36 198 22
- 198 22 219 36
- 225 36 246 22
- 246 22 267 36
t 150 66 long steps: 150 in a minute
O 30 100 6
O 70 100 6
O 110 100 6
O 150 100 6
O 190 100 6
O 230 100 6
O 270 100 6
-a 33 96 50 86
-a 50 86 67 96
-a 73 96 90 86
-a 90 86 107 96
-a 113 96 130 86
-a 130 86 147 96
-a 153 96 170 86
-a 170 86 187 96
-a 193 96 210 86
-a 210 86 227 96
-a 233 96 250 86
-a 250 86 267 96
t 150 126 short steps: 180 in a minute
t 160 154 How often do the feet touch the ground?
t 160 171 Same way, same time, but more steps

Interval training ?
> 24 122 308 122
> 24 122 24 8
- 30 100 60 100
-a 60 100 60 34
-a 60 34 84 34
-a 84 34 84 100
- 84 100 108 100
-a 108 100 108 34
-a 108 34 132 34
-a 132 34 132 100
- 132 100 156 100
-a 156 100 156 34
-a 156 34 180 34
-a 180 34 180 100
- 180 100 204 100
-a 204 100 204 34
-a 204 34 228 34
-a 228 34 228 100
- 228 100 290 100
t 52 16 speed
t 144 26 400 m fast
t 268 92 walk
t 290 138 time
t 160 158 Fast, slow, fast, slow, fast, slow.
t 160 174 The breaks let you be really fast again

Rest interval ?
b 10 40 60 40 10^squats
a 70 40 60 40 2:00
b 130 40 60 40 10^squats
a 190 40 60 40 2:00
b 250 40 60 40 10^squats
o 100 108 16
-a 100 108 100 98
-a 100 108 108 108
o 220 108 16
-a 220 108 220 98
-a 220 108 228 108
t 160 24 heavy bar, 100 kg
t 160 154 The blue part is also in the plan.
t 160 171 Too short, and the next round is weak

Training split ?
T 20 8 40,40,40,40,40,40,40 Mo,Tu,We,Th,Fr,Sa,Su|*push,free,*pull,free,*legs,free,free
O 60 82 9
-a 60 91 60 114
-a 48 102 60 95
-a 60 95 72 102
t 60 134 chest, arms
O 156 84 9
-a 156 93 156 114
-a 142 72 146 98
-a 146 98 156 98
-a 156 98 166 98
-a 166 98 170 72
-a 136 70 176 70
t 156 134 back, arms
-a 252 72 244 92
-a 244 92 246 114
-a 252 72 262 92
-a 262 92 262 114
t 252 134 legs
t 160 158 Not everything every day: each day has its
t 160 174 own muscles, and the others can rest

Circuit training ?
b 124 6 72 26 squats
b 226 34 80 26 rope
b 226 92 80 26 push-ups
b 124 116 72 26 plank
b 14 92 80 26 rowing
b 14 34 80 26 steps
>a 198 20 246 32
>a 266 62 266 90
>a 246 120 200 130
>a 122 130 74 120
>a 54 90 54 62
>a 74 32 120 20
t 160 68 40 s work,
t 160 83 20 s to change
t 160 160 The whistle blows, everybody moves on.
t 160 176 After six stations, the round starts again

Progressive overload ?
- 14 126 306 126
a 24 86 50 40 40 kg
a 96 72 50 54 42.5 kg
a 168 58 50 68 45 kg
a 240 44 50 82 47.5 kg
> 54 62 90 48
> 126 48 162 34
> 198 34 234 20
t 49 142 week 1
t 121 142 week 3
t 193 142 week 5
t 265 142 week 7
t 62 26 + 2.5 kg each time
t 160 160 The body gets used to everything,
t 160 176 so give it a little more, again and again

One-rep max ?
T 14 8 70,70 on the bar,lifts|80 kg,8 times|90 kg,4 times|*100 kg,*once|!105 kg,!not at all
- 176 34 304 34
a 190 8 12 52
a 278 8 12 52
o 240 48 7
- 240 55 240 84
- 240 84 226 112
- 240 84 254 112
- 216 34 224 58
- 224 58 240 60
- 240 60 256 58
- 256 58 264 34
- 190 112 290 112
t 240 134 this is 100 percent
t 160 158 The heaviest bar you can lift a single time.
t 160 174 Plans count from it: 80 percent is 80 kg

RPE ?
o 24 60 12 1
o 54 60 12 2
o 84 60 12 3
o 114 60 12 4
o 144 60 12 5
o 174 60 12 6
o 204 60 12 7
O 234 60 12 8
o 264 60 12 9
o 294 60 12 10
> 84 90 84 76
>a 234 90 234 76
t 84 106 I can chat
t 204 106 hard, but I could
t 204 121 do two more
t 290 30 nothing
t 290 45 left
t 160 22 "How hard was it?"
t 160 154 No watch and no kilos: you give the number.
t 160 171 After a bad night, 80 kg can feel like a 9

Deload ?
- 14 122 306 122
b 20 62 40 60 60
b 68 58 40 64 62
b 116 54 40 68 64
b 164 50 40 72 66
a 212 82 40 40 50
b 260 46 40 76 68
t 40 138 week 1
t 88 138 2
t 136 138 3
t 184 138 4
t 232 138 5
t 280 138 6
t 40 26 kg on the bar
>a 232 44 232 76
t 226 36 easy on purpose
t 160 158 Four weeks up, one week light.
t 160 174 The body repairs itself, then goes higher

Hypertrophy ?
- 20 100 70 100
- 70 100 100 50
- 20 80 30 78
- 28 80 29.5 76.2
- 29.5 76.2 33.9 72.9
- 33.9 72.9 40.3 70.8
- 40.3 70.8 48 70
- 48 70 55.7 70.8
- 55.7 70.8 62.1 72.9
- 62.1 72.9 66.5 76.2
- 66.5 76.2 68 80
- 68 80 84 44
o 96 38 8
t 60 126 36 cm
> 130 80 176 80 2 years
- 196 104 256 104
- 256 104 286 50
- 196 80 202 78
-a 202 80 203.3 69.5
-a 203.3 69.5 207 60
-a 207 60 212.7 52.5
-a 212.7 52.5 220 47.7
-a 220 47.7 228 46
-a 228 46 236 47.7
-a 236 47.7 243.3 52.5
-a 243.3 52.5 249 60
-a 249 60 252.7 69.5
-a 252.7 69.5 254 80
- 254 80 270 44
o 282 38 8
t 236 128 40 cm
t 160 154 The aim is size: thicker arms and legs,
t 160 171 not a record and not a faster run

Superset ?
l 14 22 normal
b 14 30 50 30 curls
g 64 30 44 30 break
b 108 30 50 30 curls
g 158 30 44 30 break
b 202 30 76 30 push-downs
l 14 86 clever
a 14 94 50 30 curls
a 64 94 76 30 push-downs
g 140 94 44 30 break
a 184 94 50 30 curls
a 234 94 76 30 push-downs
t 160 154 Two exercises stuck together, one break after
t 160 171 both. While one muscle works, the other rests

Training volume ?
T 20 8 66,56,56,50,52 day,rounds,lifts,kg,total|Monday,3,10,50,*1500|Thursday,4,8,50,*1600
-a 252 74 252 88
a 200 90 104 28 3100 kg
t 100 94 3 x 10 x 50 = 1500
t 100 112 4 x 8 x 50 = 1600
t 160 144 Not how heavy one lift was,
t 160 160 but how much work you did in all.
t 160 176 Everything you moved in one week

Heart rate zones ?
b 60 8 100 24 171 to 190
b 60 32 100 24 152 to 171
b 60 56 100 24 133 to 152
a 60 80 100 24 114 to 133
b 60 104 100 24 95 to 114
t 40 24 5
t 40 48 4
t 40 72 3
t 40 96 2
t 40 120 1
l 170 24 flat out
l 170 48 hard, few words
l 170 72 medium
l 170 96 long easy runs, chat
l 170 120 a walk
t 160 150 beats per minute, for a maximum of 190
t 160 171 The watch says which floor you are on

Tempo run ?
> 24 122 308 122
> 24 122 24 8
- 30 92 86 90
-a 86 90 94 48
-a 94 48 236 48
-a 236 48 244 90
- 244 90 296 92
~ 30 22 300 22
t 252 16 5 km race speed
t 52 40 speed
t 164 40 5:00 per km, steady
t 58 112 10 min
t 164 112 25 min
t 270 112 10 min
t 160 142 Hard, but under control: one long flat line,
t 160 158 no sprints and no breaks.
t 160 174 You can say four words, not tell a story

Taper ?
- 14 118 260 118
b 20 34 50 84 60 km
b 80 34 50 84 60 km
a 140 62 50 56 40 km
a 200 83 50 35 25 km
t 45 134 week 1
t 105 134 week 2
t 165 134 week 3
t 225 134 week 4
- 276 118 276 40
r 276 40 36 22 race
t 210 34 less and less
>a 170 44 222 74
t 160 156 The work is done. Now run less
t 160 173 and stand at the start with fresh legs

Negative split ?
> 20 118 308 118
b 26 56 128 62 first 5 km^25:20
a 154 34 128 84 last 5 km^24:40
- 282 118 282 14
r 282 14 32 20 end
t 86 44 slower
t 214 24 faster
t 160 134 24:40 is 40 seconds less than 25:20
t 160 156 Start calmly, then pass everybody
t 160 173 who started too fast

VO2 max ?
> 30 122 300 122
> 30 122 30 8
- 30 108 60 96
- 60 96 90 82
- 90 82 120 68
- 120 68 150 54
- 150 54 176 44
-a 176 44 196 40
-a 196 40 220 39
-a 220 39 284 39
~ 176 44 176 122
t 84 18 oxygen used
t 232 28 no more is possible
t 270 138 running speed
o 236 84 8
b 242 82 12 9
- 236 92 234 106
- 234 106 226 116
- 234 106 244 114
t 280 86 mask
t 160 158 You run faster, but the body cannot take in
t 160 174 more oxygen: this limit is your engine size

DOMS ?
> 30 118 308 118
> 30 118 30 8
- 36 114 80 112
-a 80 112 108 96
-a 108 96 134 60
-a 134 60 158 34
-a 158 34 180 34
-a 180 34 204 56
-a 204 56 230 86
-a 230 86 262 108
-a 262 108 296 114
t 56 20 pain
b 36 66 52 36 100^squats
t 60 134 Monday
t 120 134 Tue
t 172 134 Wed
t 224 134 Thu
t 278 134 Fri
t 170 26 stairs? no, thanks
t 160 156 You feel fine after training.
t 160 173 The bill comes one or two days later

Active recovery ?
f 6 6 98 126 lying
b 16 86 78 24
b 16 70 16 40
o 40 78 7
- 47 80 88 82
f 111 6 98 126 the day after
o 140 104 13
o 180 104 13
-a 140 104 154 84
-a 154 84 172 84
-a 172 84 180 104
-a 154 84 162 104
-a 162 104 172 84
o 164 52 7
-a 162 59 154 80
-a 154 80 164 92
-a 160 66 174 80
f 216 6 98 126 hard again
o 272 46 7
- 268 52 258 80
- 258 80 276 92
- 276 92 270 114
- 258 80 244 92
- 244 92 230 86
- 264 60 280 68
- 280 68 288 58
t 160 154 Not the sofa and not a workout: 30 minutes
t 160 171 so easy that you could sing

Periodization ?
b 16 78 120 40 base^10 weeks
a 136 58 96 60 build^8 weeks
b 232 34 48 84 peak^4
g 280 78 24 40 2
- 304 118 304 14
r 276 8 36 20 race
> 16 124 304 124
t 76 66 long and easy
t 184 46 hills, speed
t 236 24 race speed
t 160 142 10 + 8 + 4 + 2 = 24 weeks
t 160 160 Half a year, cut into parts from the race back.
t 160 176 Each part has its own goal

Lactate threshold ?
> 30 122 304 122
> 30 122 30 8
- 30 106 80 104
- 80 104 130 100
- 130 100 176 94
-r 176 94 206 80
-r 206 80 230 58
-r 230 58 248 30
-r 248 30 256 12
O 176 94 6
-a 176 88 176 28
~ 176 100 176 122
t 100 20 marker in the blood
t 176 138 14 km/h
t 100 74 for an hour: fine
tr 276 90 minutes,
tr 276 105 then over
t 290 138 speed
t 160 158 The point where the curve bends up:
t 160 174 just under it you can run for a long time

Reps in reserve ?
O 40 50 11 1
O 66 50 11 2
O 92 50 11 3
O 118 50 11 4
O 144 50 11 5
O 170 50 11 6
O 196 50 11 7
O 222 50 11 8
o 258 50 11
o 284 50 11
-r 240 24 240 78
tr 240 94 stop here
t 130 26 lifted
t 276 26 possible
a 244 104 60 26 2 left
t 100 114 "Could you do more?"
t 100 129 "Yes, two."
t 160 156 You park the car before the tank is empty.
t 160 173 The number says how much is left

Eccentric phase ?
f 6 6 150 126 up: 1 second
- 50 34 50 86
- 50 86 76 50
b 70 38 20 14
> 104 96 104 44
- 94 86 93.3 78.4
- 93.3 78.4 91.3 71
- 91.3 71 88.1 64
- 88.1 64 83.7 57.7
f 164 6 150 126 down: 4 seconds
- 208 34 208 86
-a 208 86 252 92
a 246 84 20 14
>a 286 44 286 110
-a 233.9 50.4 239.2 55
-a 239.2 55 243.8 60.4
-a 243.8 60.4 247.4 66.4
-a 247.4 66.4 250 73
-a 250 73 251.6 79.9
t 60 116 muscle gets short
t 236 122 it gets longer
t 160 154 Do not let it fall! The muscle is the brake,
t 160 171 and braking makes it strong too

Exposure ?
f 6 6 98 80 too little
b 14 32 82 46
- 14 38 96 38
- 14 43 96 43
- 14 48 96 48
- 14 53 96 53
- 14 58 96 58
- 14 63 96 63
- 14 68 96 68
- 14 73 96 73
f 111 6 98 80 right
a 119 32 82 46
o 182 44 6
- 119 72 140 52
- 140 52 158 70
- 158 70 172 60
- 172 60 201 74
f 216 6 98 80 too much
b 224 32 82 46
- 240 72 250 66
z 14 94 10 34
z 26 104 10 24
z 38 118 10 10
z 130 118 10 10
z 142 104 10 24
z 154 94 10 34
z 166 104 10 24
z 178 118 10 10
z 272 118 10 10
z 284 104 10 24
z 296 94 10 34
- 10 130 100 130
- 115 130 205 130
- 220 130 310 130
t 160 154 How much light hits the sensor: black mud,
t 160 171 a good photo, or a white burnt patch

Aperture ?
o 44 50 30
O 44 50 26
o 121 50 30
O 121 50 15
o 199 50 30
O 199 50 8
o 276 50 30
O 276 50 4
t 44 98 f/1.8
t 121 98 f/4
t 199 98 f/8
t 276 98 f/16
t 66 122 much light,
t 66 137 soft background
t 254 122 little light,
t 254 137 all is sharp
t 160 160 The hole in the lens, like the pupil of an eye.
t 160 176 Careful: small number, big hole

Shutter speed ?
f 6 6 150 118 1/1000 s
O 80 70 14
- 74 60 86 80
- 86 60 74 80
- 16 100 146 100
t 80 116 ball frozen
f 164 6 150 118 1/15 s
o 200 70 14
o 214 70 14
o 228 70 14
o 242 70 14
o 256 70 14
o 270 70 14
- 174 100 304 100
t 239 116 ball smeared
t 160 146 The same throw, two photos.
t 160 162 How long was the little door
t 160 177 in the camera open?

Time-lapse ?
b 10 28 68 72
b 88 28 68 72
b 166 28 68 72
b 244 28 68 72
- 44 92 44 76
- 122 92 122 66
O 122 62 5
- 200 92 200 60
O 200 54 9
- 278 92 278 60
O 278 52 6
o 264 52 7
o 292 52 7
o 278 38 7
o 278 66 7
t 44 20 6:00
t 122 20 8:00
t 200 20 10:00
t 278 20 12:00
>a 20 114 300 114
t 160 132 6 hours become 5 seconds of video
t 160 156 One photo every few minutes, then play them
t 160 173 fast: the flower opens before your eyes

Vector graphic ?
f 6 6 150 126 photo, zoomed in
z 26 98 16 16
z 26 82 16 16
z 42 66 16 16
z 42 50 16 16
z 58 50 16 16
z 74 34 16 16
z 90 34 16 16
z 106 50 16 16
z 122 66 16 16
f 164 6 150 126 this, zoomed in
-a 183 110 183.7 98.7
-a 183.7 98.7 185.7 87.8
-a 185.7 87.8 189.1 77.3
-a 189.1 77.3 193.7 67.7
-a 193.7 67.7 199.4 59.1
-a 199.4 59.1 206.1 51.8
-a 206.1 51.8 213.6 45.8
-a 213.6 45.8 221.7 41.5
-a 221.7 41.5 230.2 38.9
-a 230.2 38.9 239 38
-a 239 38 247.8 38.9
-a 247.8 38.9 256.3 41.5
-a 256.3 41.5 264.4 45.8
-a 264.4 45.8 271.9 51.8
-a 271.9 51.8 278.6 59.1
-a 278.6 59.1 284.3 67.7
-a 284.3 67.7 288.9 77.3
-a 288.9 77.3 292.3 87.8
-a 292.3 87.8 294.3 98.7
-a 294.3 98.7 295 110
a 179 106 8 8
a 235 34 8 8
a 291 106 8 8
~ 196 38 282 38
t 239 90 a curve,
t 239 105 not dots
t 160 154 Points and curves, saved as numbers:
t 160 171 sharp on a pen and sharp on a truck

White balance ?
f 6 6 146 126 the plate looks orange
r 40 40 78 60 plate
t 79 120 under a kitchen lamp
> 154 70 178 70
f 180 6 134 126 menu: light bulb
b 208 34 78 60 plate
b 186 104 34 20 sun
b 224 104 44 20 cloud
a 272 104 36 20 bulb
t 160 154 You tell the camera which light it is,
t 160 171 and a white plate is white again

Three-point lighting ?
o 160 66 14
b 146 116 28 16
- 152 116 160 108
- 160 108 168 116
a 24 86 64 28 strong
b 232 86 64 28 weak
a 200 6 64 24 behind
>a 90 92 142 74
> 230 92 178 74
>a 206 32 172 56
t 56 74 shows the face
t 256 74 softens shadow
t 98 22 lights the hair
t 212 134 camera
t 160 158 Seen from above: three lamps, three jobs.
t 160 174 Good for every interview

High-key lighting ?
f 6 6 176 126 baby cream advert
b 66 60 56 48 cream
b 62 48 64 14
- 70 112 118 112
O 146 98 5
-a 146 103 146 112
t 94 126 almost no shadow
z 200 118 10 6
z 214 116 10 8
z 228 112 10 12
z 242 104 10 20
a 256 86 10 38
a 270 60 10 64
a 284 34 10 90
- 196 126 304 126
l 196 142 dark
t 288 142 bright
t 236 40 nearly all
t 236 55 is white
t 160 160 White, soft and cheerful: toothpaste,
t 160 176 babies and comedy shows love it

Tracking shot ?
- 10 58 310 58
o 50 13 7
- 50 20 50 40
- 50 40 43 56
- 50 40 57 56
- 41 36 50 25
- 50 25 59 36
o 160 13 7
- 160 20 160 40
- 160 40 153 56
- 160 40 167 56
- 151 36 160 25
- 160 25 169 36
o 270 13 7
- 270 20 270 40
- 270 40 263 56
- 270 40 277 56
- 261 36 270 25
- 270 25 279 36
> 70 30 140 30
> 180 30 250 30
g 34 88 32 20
g 144 88 32 20
a 254 88 32 20
-a 264 88 270 80
-a 270 80 276 88
>a 70 98 140 98
>a 180 98 250 98
- 10 114 310 114
- 10 122 310 122
- 30 112 30 124
- 80 112 80 124
- 130 112 130 124
- 180 112 180 124
- 230 112 230 124
- 280 112 280 124
t 160 144 The whole camera travels on rails beside you,
t 160 160 at your speed. If it only turned its head
t 160 176 from one place, that would be a pan

Over-the-shoulder shot ?
g 30 6 260 126
O 96 62 30
-a 34 130 50 104
-a 50 104 84 94
-a 84 94 110 94
-a 110 94 140 106
-a 140 106 156 130
o 220 58 20
o 213 54 2
o 227 54 2
- 213 67 227 67
- 180 130 190 96
- 190 96 212 84
- 212 84 228 84
- 228 84 250 96
- 250 96 260 130
t 160 154 You stand behind one person
t 160 171 and see the face of the other one

Image-to-image ?
f 6 6 112 110 your sketch
- 24 104 24 66
- 24 66 44 46
- 44 46 64 66
- 64 66 64 104
- 64 104 24 104
- 24 66 64 66
- 92 104 92 74
o 92 62 12
a 130 46 60 34 AI, 0.4
> 118 62 128 62
>a 190 62 200 62
f 202 6 112 110 the result
a 220 66 40 38
-a 220 66 240 46
-a 240 46 260 66
b 226 74 10 10
b 242 82 12 22
- 288 104 288 74
O 288 62 12
O 280 70 7
O 297 70 7
t 160 104 "make it
t 160 119 a painting"
t 160 150 The house and the tree stay in their places.
t 160 168 You give a picture first, and words second

Rack focus ?
f 6 6 146 118 second 1
O 44 86 14
o 44 86 9
t 44 116 sharp
z 96 40 26 26
z 88 68 42 34
f 168 6 146 118 second 3
z 190 72 32 30
o 270 52 12
o 266 50 1
o 274 50 1
-a 248 102 254 74
-a 254 74 270 66
-a 270 66 286 74
-a 286 74 292 102
t 270 116 sharp
>a 150 62 170 62
t 160 140 The camera does not move and there is no cut.
t 160 156 First the ring is clear, then the person
t 160 172 behind it: your eye must follow

Tilt-shift ?
g 40 6 240 126
z 46 14 60 14
z 116 12 70 16
z 196 14 76 14
z 50 32 90 8
z 160 32 100 8
a 60 56 26 26
-a 58 56 73 44
-a 73 44 88 56
a 196 56 40 26
-a 194 56 216 44
-a 216 44 238 56
s 112 72 24 10
s 152 72 24 10
o 117 84 2
o 131 84 2
o 157 84 2
o 171 84 2
- 46 88 274 88
z 52 98 80 10
z 150 98 110 10
z 46 114 100 14
z 166 114 106 14
t 160 152 A real street from a tower. Only a thin strip
t 160 169 is sharp, so it looks like a toy town

Crosshair ?
b 40 6 240 124
- 41 108 279 108
o 212 65 7
-r 212 72 212 92
-r 212 92 204 108
-r 212 92 220 108
-r 212 78 202 88
-r 212 78 222 88
O 160 61 2
-a 160 28 160 48
-a 160 74 160 94
-a 126 61 147 61
-a 173 61 194 61
t 160 156 The small mark in the middle of the screen:
t 160 173 here the bullet will go

Collision detection ?
t 80 14 nobody checks
t 240 14 checked in every frame
- 160 6 160 134
b 84 24 14 106
o 26 76 11
>r 40 76 128 76
o 142 76 11
b 262 24 14 106
o 190 76 11
>a 204 76 226 76
a 238 64 24 24
t 160 156 Do these two touch right now?
t 160 173 Only if the game asks, the wall stops the ball

Frame rate ?
t 160 14 one second
- 20 24 20 54
- 55 24 55 54
- 90 24 90 54
- 125 24 125 54
- 160 24 160 54
- 195 24 195 54
- 230 24 230 54
- 265 24 265 54
- 20 54 300 54
t 160 72 8 pictures: a slide show
-a 20 88 20 118
-a 31.7 88 31.7 118
-a 43.3 88 43.3 118
-a 55 88 55 118
-a 66.7 88 66.7 118
-a 78.3 88 78.3 118
-a 90 88 90 118
-a 101.7 88 101.7 118
-a 113.3 88 113.3 118
-a 125 88 125 118
-a 136.7 88 136.7 118
-a 148.3 88 148.3 118
-a 160 88 160 118
-a 171.7 88 171.7 118
-a 183.3 88 183.3 118
-a 195 88 195 118
-a 206.7 88 206.7 118
-a 218.3 88 218.3 118
-a 230 88 230 118
-a 241.7 88 241.7 118
-a 253.3 88 253.3 118
-a 265 88 265 118
-a 276.7 88 276.7 118
-a 288.3 88 288.3 118
- 20 118 300 118
t 160 136 24 pictures: it flows, as in a film
t 160 168 How many pictures you get in each second

Parry ?
o 70 41 7
-a 70 48 70 68
-a 70 68 62 84
-a 70 68 78 84
-a 70 54 60 64
-a 70 54 92 50
-a 92 50 116 26
o 170 41 7
-r 170 48 170 68
-r 170 68 162 84
-r 170 68 178 84
-r 170 54 180 64
-r 170 54 148 50
-r 148 50 112 40
t 114 16 clang!
t 254 50 now it stands^open for 1 s
- 14 112 306 112
z 14 104 292 16
s 138 100 30 24
t 153 140 press now: 0.15 s
t 56 140 too early
t 256 140 too late
t 160 168 Defend at the exact moment, and the blade bounces

Dodge roll ?
- 10 120 310 120
o 36 77 7
- 36 84 36 104
- 36 104 28 120
- 36 104 44 120
- 36 90 26 100
- 36 90 46 100
-a 113 106 109.2 115.2
-a 109.2 115.2 100 119
-a 100 119 90.8 115.2
-a 90.8 115.2 87 106
-a 87 106 90.8 96.8
-a 90.8 96.8 100 93
-a 100 93 109.2 96.8
-a 109.2 96.8 113 106
-a 100 106 110 98
-a 163 106 159.2 115.2
-a 159.2 115.2 150 119
-a 150 119 140.8 115.2
-a 140.8 115.2 137 106
-a 137 106 140.8 96.8
-a 140.8 96.8 150 93
-a 150 93 159.2 96.8
-a 159.2 96.8 163 106
-a 150 106 150 93
-a 213 106 209.2 115.2
-a 209.2 115.2 200 119
-a 200 119 190.8 115.2
-a 190.8 115.2 187 106
-a 187 106 190.8 96.8
-a 190.8 96.8 200 93
-a 200 93 209.2 96.8
-a 209.2 96.8 213 106
-a 200 106 190 98
o 272 77 7
- 272 84 272 104
- 272 104 264 120
- 272 104 280 120
- 272 90 262 100
- 272 90 282 100
-r 96 30 126 58
-r 126 58 160 70
-r 160 70 196 62
>r 196 62 216 44
tr 156 40 swoosh
>a 220 106 250 106
t 160 156 Curl up, tumble under the blade,
t 160 173 stand up on the other side

Damage numbers ?
- 40 128 260 128
o 160 85 7
-r 160 92 160 112
-r 160 112 152 128
-r 160 112 168 128
-r 160 98 150 108
-r 160 98 170 108
a 104 58 36 24 24
a 180 40 36 24 31
a 134 6 52 28 90!
~ 122 100 122 84
~ 198 96 198 66
o 64 85 7
- 64 92 64 112
- 64 112 56 128
- 64 112 72 128
- 64 98 54 108
- 64 98 74 108
- 74 108 104 100
t 160 156 Every blow writes above the enemy
t 160 173 how much it hurt

Key rebinding ?
f 20 2 280 140 Settings: controls
T 40 26 80,80,80 Action,Before,Now|Jump,Space,*J|Run,Shift,Shift|Shoot,Left mouse,*F|Open,E,E
t 160 168 The player decides which button does what

Charge attack ?
t 60 14 tap
t 60 60 hold 0.5 s
t 60 112 hold 1.5 s
z 20 22 80 12
s 20 22 8 12
z 20 68 80 12
s 20 68 30 12
z 20 120 80 12
s 20 120 80 12
> 112 28 150 28
> 112 74 150 74
>a 112 116 150 116
O 200 28 5
O 200 66 11
O 200 116 28
t 272 32 1 damage
t 272 74 2 damage
t 272 120 5 damage
t 160 168 The longer you hold the button, the harder it hits

Delta time ?
t 160 16 speed: 200 px per second
T 10 28 76,72,82,70 Computer,Pictures,*Between,Step|slow,20 per s,*0.05 s,10 px|fast,100 per s,*0.01 s,2 px
t 160 116 slow: 20 x 10 = 200 px
t 160 134 fast: 100 x 2 = 200 px
t 160 156 step = speed x time since the last picture
t 160 173 Same speed on every computer

Raycast ?
- 10 124 310 124
o 40 81 7
- 40 88 40 108
- 40 108 32 124
- 40 108 48 124
- 40 94 32 106
- 40 94 56 94
-a 58 94 206 94
b 210 72 50 52 crate
O 208 94 4
~ 262 94 306 94
t 130 84 4.2 m
t 206 40 answer: crate, 4.2 m away
~ 206 46 206 84
t 160 156 An invisible straight line asks:
t 160 173 what do I touch first, and how far is it?

Linear interpolation ?
- 30 70 290 70
o 30 70 16 10
o 290 70 16 50
O 95 70 13 20
O 160 70 13 30
O 225 70 13 40
t 30 106 0
t 95 106 0.25
t 160 106 0.5
t 225 106 0.75
t 290 106 1
t 160 34 start 10, end 50
t 160 128 t = how much of the way
t 160 156 10 + (50 - 10) x 0.25 = 20
t 160 173 A straight walk from one value to the other

Terminal velocity ?
> 40 130 40 12
> 40 130 306 130
t 74 20 speed
t 268 146 time falling
- 40 130 140 44
-a 140 44 296 44
~ 40 44 134 44
t 220 34 18 m per second
t 220 66 no faster than this
o 220 85.6 5.6
- 220 91.2 220 107.2
- 220 107.2 213.6 120
- 220 107.2 226.4 120
- 220 96 209.6 89.6
- 220 96 230.4 89.6
t 160 168 Falling, it speeds up only to a limit

Hitstun ?
t 34 38 Eva
t 34 82 Petr
s 62 22 40 24 hit
b 106 22 60 24 ready
s 170 22 40 24 hit
b 214 22 90 24 ready
z 62 66 22 24
r 88 66 210 24 cannot move at all
~ 82 48 88 64
~ 190 48 190 64
> 62 108 304 108
t 184 126 time
t 160 156 Petr is still shaking from the first punch,
t 160 173 so the second one lands too

Lock-on ?
o 70 87 7
- 70 94 70 114
- 70 114 62 130
- 70 114 78 130
- 70 100 60 110
- 70 100 80 110
o 170 41 7
-r 170 48 170 68
-r 170 68 162 84
-r 170 68 178 84
-r 170 54 160 64
-r 170 54 180 64
o 250 41 7
- 250 48 250 68
- 250 68 242 84
- 250 68 258 84
- 250 54 240 64
- 250 54 260 64
o 296 49 7
- 296 56 296 76
- 296 76 288 92
- 296 76 304 92
- 296 62 286 72
- 296 62 306 72
-a 150 32 150 42
-a 150 32 160 32
-a 190 32 180 32
-a 190 32 190 42
-a 150 90 150 80
-a 150 90 160 90
-a 190 90 180 90
-a 190 90 190 80
~a 86 102 144 70
b 14 88 34 20 cam
~ 50 92 60 90
t 272 30 not these
t 160 156 Camera and blows stay on this one enemy
t 160 173 until you let go

Friction ?
t 60 15 let go here
- 10 60 310 60
t 270 78 grass
o 60 48 11
>a 74 48 92 48
o 106 48 11
t 180 52 stops after 1 m
-a 10 122 310 122
t 270 140 ice
o 60 110 11
>a 74 110 244 110
o 258 110 11
t 150 100 slides 8 m
t 160 168 How strongly the ground slows you down

Quick time event ?
z 30 6 260 18
z 30 116 260 18
b 30 24 260 92
- 30 92 120 92
- 120 92 134 116
- 264 116 272 92
- 272 92 290 92
o 110 33.3 6.3
- 110 39.6 110 57.6
- 110 57.6 102.8 72
- 110 57.6 117.2 72
- 110 45 99.2 37.8
- 110 45 124.4 41.4
O 226 54 17 X
R 226 54 25
t 226 106 0.8 s left
t 160 156 A film scene, and suddenly a button appears:
t 160 173 press it in time or fall

Fixed timestep ?
t 160 14 pictures: whenever the computer is ready
b 20 24 12 26
b 42 24 12 26
b 96 24 12 26
b 110 24 12 26
b 176 24 12 26
b 190 24 12 26
b 250 24 12 26
b 290 24 12 26
s 20 76 6 34
s 50 76 6 34
s 80 76 6 34
s 110 76 6 34
s 140 76 6 34
s 170 76 6 34
s 200 76 6 34
s 230 76 6 34
s 260 76 6 34
s 290 76 6 34
- 14 112 306 112
t 160 130 physics: every 20 ms
t 160 156 Drawing may stumble,
t 160 173 but the falling ball is counted in equal steps

Active frames ?
b 14 60 13 30
b 29 60 13 30
b 44 60 13 30
b 59 60 13 30
b 74 60 13 30
s 89 60 13 30
s 104 60 13 30
s 119 60 13 30
b 134 60 13 30
b 149 60 13 30
b 164 60 13 30
b 179 60 13 30
b 194 60 13 30
b 209 60 13 30
b 224 60 13 30
b 239 60 13 30
b 254 60 13 30
b 269 60 13 30
b 284 60 13 30
o 44 11.5 6
- 44 17.4 44 34.4
- 44 34.4 37.2 48
- 44 34.4 50.8 48
- 44 22.5 35.5 31
- 44 22.5 38.9 8.9
- 39 9 28 2
o 98 11.5 6
-a 98 17.4 98 34.4
-a 98 34.4 91.2 48
-a 98 34.4 104.8 48
-a 98 22.5 106.5 22.5
-a 98 22.5 108.2 25.1
-a 108 24 134 24
o 220 11.5 6
- 220 17.4 220 34.4
- 220 34.4 213.2 48
- 220 34.4 226.8 48
- 220 22.5 211.5 31
- 220 22.5 228.5 32.7
- 228 33 240 46
t 46 110 5: lift
t 118 110 3: it can hurt
t 230 110 11: pull back
t 160 134 one swing of the sword
t 160 156 The enemy is hurt only if touched
t 160 173 in the blue pictures

Super armor ?
- 10 132 310 132
o 200 50.3 13.3
-a 200 63.6 200 101.6
-a 200 101.6 184.8 132
-a 200 101.6 215.2 132
-a 200 75 152.5 42.7
-a 200 75 160.1 56
a 128 8 46 26
-a 150 34 163 66
o 100 93.3 6.3
-r 100 99.6 100 117.6
-r 100 117.6 92.8 132
-r 100 117.6 107.2 132
-r 100 105 91 114
-r 100 105 112.6 108.6
tr 64 70 punch!
t 266 40 -5 health
t 266 58 swing goes on
t 160 156 It feels the punch,
t 160 173 but nothing interrupts the hammer

Boss fight ?
t 160 14 Stone King
b 30 20 260 14
s 30 20 200 14
- 116 20 116 34
- 203 20 203 34
r 170 46 90 84
o 196 72 8
o 234 72 8
- 192 106 238 106
r 146 66 22 50
r 262 66 22 50
- 10 132 310 132
o 60 101.9 4.9
- 60 106.8 60 120.8
- 60 120.8 54.4 132
- 60 120.8 65.6 132
- 60 111 53 118
- 60 111 67 118
t 74 74 you
t 160 156 End of the level: one giant enemy
t 160 173 with a very long health bar

Experience points ?
b 40 8 140 26 Wolf defeated
a 190 8 70 26 +50
b 40 40 140 26 Bridge repaired
a 190 40 70 26 +200
t 38 98 Level 4
t 282 98 Level 5
b 66 84 188 20
s 66 84 132 20
t 160 124 350 of 500
t 160 156 Deeds fill the bar.
t 160 173 When it is full, you reach the next level

Hit points ?
t 40 28 start
b 80 14 180 22
s 80 14 180 22 100
t 40 64 arrow
b 80 50 180 22
s 80 50 126 22 70
t 40 100 dragon
b 80 86 180 22
s 80 86 36 22 20
t 40 136 stairs
r 80 122 180 22 0
tr 288 64 -30
tr 288 100 -50
tr 288 136 -20
t 160 168 How much you can still take. At zero you are out

Power-up ?
- 10 128 310 128
o 50 85 7
- 50 92 50 112
- 50 112 42 128
- 50 112 58 128
- 50 98 40 108
- 50 98 60 108
~ 66 104 116 104
-a 140 72 144.7 85.5
-a 144.7 85.5 159 85.8
-a 159 85.8 147.6 94.5
-a 147.6 94.5 151.8 108.2
-a 151.8 108.2 140 100
-a 140 100 128.2 108.2
-a 128.2 108.2 132.4 94.5
-a 132.4 94.5 121 85.8
-a 121 85.8 135.3 85.5
-a 135.3 85.5 140 72
>a 170 92 200 92
o 246 46.3 13.3
-a 246 59.6 246 97.6
-a 246 97.6 230.8 128
-a 246 97.6 261.2 128
-a 246 71 227 90
-a 246 71 265 90
t 292 24 10 s
t 160 156 Touch the star
t 160 173 and be big and strong for ten seconds

Critical hit ?
- 14 124 306 124
b 20 80 20 44
b 49 80 20 44
b 78 80 20 44
b 107 80 20 44
b 136 80 20 44
b 165 80 20 44
b 223 80 20 44
b 252 80 20 44
b 281 80 20 44
s 194 36 20 88
t 204 28 40!
t 30 74 20
t 59 74 20
t 88 74 20
t 117 74 20
t 146 74 20
t 175 74 20
t 233 74 20
t 262 74 20
t 291 74 20
t 90 40 10 same blows
t 160 168 One in ten, by pure luck, does double damage

Grinding ?
b 14 18 58 26 Wolf 1
b 84 18 58 26 Wolf 2
b 154 18 58 26 Wolf 3
t 226 34 ...
b 240 18 70 26 Wolf 200
t 43 60 +5
t 113 60 +5
t 183 60 +5
t 275 60 +5
>a 20 84 300 84
a 60 98 200 28 200 x 5 = 1,000 points
t 160 156 The same small wolf again and again,
t 160 173 only to be strong enough for the dragon

Side quest ?
b 10 26 74 30 Village
> 86 41 120 41
b 122 26 74 30 Castle
> 198 41 232 41
b 234 26 76 30 Dragon
>a 60 58 84 92
a 88 78 144 34 The farmer has^lost a cat
>a 166 76 166 60
t 160 16 the main story
t 160 156 You may help or walk past.
t 160 173 The story goes on without it

Status effect ?
o 40 71 7
- 40 78 40 98
- 40 98 32 114
- 40 98 48 114
- 40 84 30 94
- 40 84 50 94
a 12 30 18 18 1
a 32 30 18 18 2
a 52 30 18 18 3
T 84 26 70,104,46 1 to 3,What changes,Still|Poison,!-3 health per s,5 s|Frozen,!half speed,3 s|Strong,*+20% damage,10 s
t 160 156 Good or bad, it sticks to you for some seconds
t 160 173 and then goes away

Matchmaking ?
t 160 14 waiting to play online
o 34 46 20 1490
o 98 46 20 1510
o 162 46 20 880
o 226 46 20 2210
o 288 46 20 2190
a 20 96 130 28 1490 vs 1510
a 170 96 130 28 2210 vs 2190
~a 40 68 60 94
~a 98 68 98 94
~a 228 68 232 94
~a 284 68 268 94
t 160 156 The computer pairs people of similar skill.
t 160 173 880 waits a little longer

Progression gating ?
b 10 16 90 44 Beach
b 10 84 90 44 Mill:^the key is here
- 55 60 55 84
- 100 38 140 38
r 140 14 40 48 shut
> 182 38 206 38
g 208 16 102 44 Ice cave
~a 102 106 160 106
>a 160 106 160 66
t 236 98 first the mill,^then the cave
t 160 156 A closed way decides
t 160 173 in which order you see the game

Fog of war ?
z 60 4 32 24
z 94 4 32 24
z 128 4 32 24
z 162 4 32 24
z 196 4 32 24
z 230 4 32 24
z 60 30 32 24
z 196 30 32 24
z 230 30 32 24
z 60 56 32 24
z 196 56 32 24
z 230 56 32 24
z 60 82 32 24
z 196 82 32 24
z 230 82 32 24
z 60 108 32 24
z 94 108 32 24
z 128 108 32 24
z 162 108 32 24
z 196 108 32 24
z 230 108 32 24
b 94 30 100 76
O 144 68 8
t 144 48 yours
t 144 98 clear view
tr 247 72 ? ? ?
t 160 156 On the map you see only what your soldiers see.
t 160 173 The enemy may be anywhere in the grey

Counterplay ?
T 20 10 130,150 Enemy does,You can answer|Sniper shoots,*throw smoke|Shield is up,*throw a bomb behind|Fast charge,*step aside|Hides in the dark,*light the lamp
t 160 156 Every strong move leaves the other side
t 160 173 something useful to do

Time to kill ?
b 40 14 36 80
s 40 34 36 60
t 58 110 0.0 s
b 108 14 36 80
s 108 54 36 40
t 126 110 0.1 s
b 176 14 36 80
s 176 74 36 20
t 194 110 0.2 s
b 244 14 36 80
t 262 110 0.3 s
t 24 58 hit
t 92 58 hit
t 160 58 hit
t 228 58 hit
>a 58 126 262 126
t 160 142 first shot to the end: 0.3 s
t 160 168 100 health, 25 per shot, ten shots a second

Diminishing returns ?
- 30 128 300 128
s 44 80 44 48
b 110 80 44 48
s 110 56 44 24
b 176 56 44 72
s 176 44 44 12
b 242 44 44 84
s 242 38 44 6
t 66 70 +8
t 132 46 +4
t 198 34 +2
t 264 28 +1
t 66 144 1st ring
t 132 144 2nd
t 198 144 3rd
t 264 144 4th
t 160 168 Each ring costs the same but adds less

Hub world ?
a 112 50 96 50 Castle:^safe, shop
b 10 8 80 32 Ice level
b 230 8 80 32 Fire level
b 10 108 80 32 Sea level
b 230 108 80 32 Sky level
> 110 56 92 42
> 210 56 228 42
> 110 94 92 106
> 210 94 228 106
~a 60 42 108 72
~a 260 42 212 72
t 160 156 Every level starts here,
t 160 173 and after every level you are back here

Difficulty spike ?
- 20 128 300 128
b 30 114 24 14
b 64 108 24 20
b 98 102 24 26
b 132 96 24 32
b 166 90 24 38
r 200 24 24 104
b 234 80 24 48
b 268 74 24 54
t 42 144 1
t 76 144 2
t 110 144 3
t 144 144 4
t 178 144 5
t 212 144 6
t 246 144 7
t 280 144 8
tr 100 36 level 6: suddenly a wall
tr 100 54 most people quit here
t 160 168 One level is much too hard for its place

Dynamic difficulty adjustment ?
b 10 10 110 40 You lost^three times
>a 124 30 186 30
a 190 10 120 40 3 enemies^instead of 5
b 10 76 110 40 You win without^a scratch
>a 124 96 186 96
a 190 76 120 40 7 enemies^instead of 5
t 155 66 the game watches
t 160 156 It quietly becomes easier or harder
t 160 173 to fit the person who is playing

Output randomness ?
t 160 14 luck first, then you choose
b 20 22 120 28 5 cards are dealt
> 144 36 176 36
b 180 22 120 28 you pick the best
t 160 76 you choose first, then luck
b 20 84 120 28 aim: 90% to hit
>a 144 98 176 98
a 180 84 120 28 dice: missed!
t 160 156 In the blue case you did everything right
t 160 173 and can still lose

Save scumming ?
s 10 56 60 30 Save
> 74 62 118 30
> 74 71 118 71
>a 74 80 118 112
b 122 14 100 30 chest: 2 coins
b 122 56 100 30 chest: a sock
a 122 98 100 30 chest: a sword
tr 270 34 no, load
tr 270 76 no, load
t 270 118 keep it!
t 160 156 Load the same moment again
t 160 173 until luck gives you what you want

Texture ?
- 14 56 64 56
- 64 56 64 106
- 64 106 14 106
- 14 106 14 56
- 14 56 34 38
- 34 38 84 38
- 84 38 64 56
- 84 38 84 88
- 84 88 64 106
t 108 84 +
-a 130 56 180 56
-a 180 56 180 106
-a 180 106 130 106
-a 130 106 130 56
-a 130 68 180 68
-a 130 81 180 81
-a 130 94 180 94
-a 155 56 155 68
-a 142 68 142 81
-a 168 68 168 81
-a 155 81 155 94
-a 142 94 142 106
-a 168 94 168 106
t 204 84 =
- 230 56 280 56
- 280 56 280 106
- 280 106 230 106
- 230 106 230 56
- 230 56 250 38
- 250 38 300 38
- 300 38 280 56
- 300 38 300 88
- 300 88 280 106
-a 230 68 280 68
-a 230 81 280 81
-a 230 94 280 94
-a 255 56 255 68
-a 242 68 242 81
-a 268 68 268 81
-a 255 81 255 94
-a 242 94 242 106
-a 268 94 268 106
t 48 128 plain shape
t 155 128 flat picture
t 262 128 brick wall
t 160 168 A picture stuck on the surface like wallpaper

Sprite ?
T 14 14 18,18,18,18,18 ~,*,*,*,~|*,!,*,!,*|*,*,*,*,*|*,*,*,*,*|*,~,*,~,*
t 59 142 one small picture
b 134 14 176 110
- 134 104 310 104
z 150 26 40 12
z 240 34 50 12
g 150 80 20 24
g 196 80 20 24
a 254 80 20 24
~a 172 72 252 72
t 222 142 the game moves it
t 160 168 A flat 2D figure in front of the background

Heads-up display ?
b 20 6 280 126
- 21 88 100 60
- 100 60 170 88
- 170 88 230 66
- 230 66 299 88
o 160 91.9 4.9
- 160 96.8 160 110.8
- 160 110.8 154.4 122
- 160 110.8 165.6 122
- 160 101 153 108
- 160 101 167 108
a 28 12 72 20 Health 80
a 220 12 72 20 Lap 2 of 3
a 28 106 72 20 Ammo 24
a 252 86 40 40 map
t 160 156 The blue things are not in the world.
t 160 173 They lie on the glass in front of it

Skybox ?
a 50 10 36 36 up
a 14 46 36 36 left
a 50 46 36 36 front
a 86 46 36 36 right
a 122 46 36 36 back
a 50 82 36 36 down
> 164 64 184 64
-a 208 44 258 44
-a 258 44 258 94
-a 258 94 208 94
-a 208 94 208 44
-a 208 44 228 26
-a 228 26 278 26
-a 278 26 258 44
-a 278 26 278 76
-a 278 76 258 94
-a 228 26 228 76
-a 228 76 278 76
-a 228 76 208 94
o 244 58.3 3.9
- 244 62.2 244 73.2
- 244 73.2 239.6 82
- 244 73.2 248.4 82
- 244 65.5 238.5 71
- 244 65.5 249.5 71
t 244 128 you are inside
t 160 156 Six pictures of clouds and far hills,
t 160 173 folded around the whole world

Post-processing ?
b 8 34 84 60 3D scene^is drawn
> 94 64 112 64
a 116 14 96 26 + glow
a 116 51 96 26 + warm colors
a 116 88 96 26 + dark corners
> 214 64 232 64
b 236 34 78 60 your^screen
t 160 156 The picture is finished, and only then
t 160 173 filters change it, 60 times a second

Concept art ?
b 10 8 92 96
b 218 8 92 96
a 114 8 92 96
- 36 96 36 46
- 36 46 56 24
- 56 24 76 46
- 76 46 76 96
-a 134 96 134 40
-a 134 40 142 40
-a 142 40 142 30
-a 142 30 152 30
-a 152 30 152 40
-a 152 40 168 40
-a 168 40 168 30
-a 168 30 178 30
-a 178 30 178 40
-a 178 40 186 40
-a 186 40 186 96
- 240 96 248 60
- 248 60 236 60
- 236 60 264 20
- 264 20 292 60
- 292 60 280 60
- 280 60 288 96
t 56 122 idea 1
t 160 122 idea 2: yes!
t 264 122 idea 3
t 160 156 How could the tower look?
t 160 173 Paint it first, build it in 3D later

Lens flare ?
b 30 6 260 124
O 70 32 14
-a 88 32 95 32
-a 82.7 44.7 87.7 49.7
-a 70 50 70 57
-a 57.3 44.7 52.3 49.7
-a 52 32 45 32
-a 57.3 19.3 52.3 14.3
-a 70 14 70 7
-a 82.7 19.3 87.7 14.3
-a 127 52 123.5 58.1
-a 123.5 58.1 116.5 58.1
-a 116.5 58.1 113 52
-a 113 52 116.5 45.9
-a 116.5 45.9 123.5 45.9
-a 123.5 45.9 127 52
-a 169 67 162.5 78.3
-a 162.5 78.3 149.5 78.3
-a 149.5 78.3 143 67
-a 143 67 149.5 55.7
-a 149.5 55.7 162.5 55.7
-a 162.5 55.7 169 67
-a 200 82 197 87.2
-a 197 87.2 191 87.2
-a 191 87.2 188 82
-a 188 82 191 76.8
-a 191 76.8 197 76.8
-a 197 76.8 200 82
-a 258 101 249 116.6
-a 249 116.6 231 116.6
-a 231 116.6 222 101
-a 222 101 231 85.4
-a 231 85.4 249 85.4
-a 249 85.4 258 101
t 160 156 Point the camera at the sun, and a row of
t 160 173 bright ghosts runs across the picture

Ray tracing ?
t 26 100 eye
o 26 78 9
b 60 40 8 74
t 64 32 screen
-a 36 78 164 96
>a 164 96 246 34
- 110 96 220 96
t 165 114 puddle
O 260 26 12
t 260 56 neon sign
t 160 156 Follow the light backwards: from the eye
t 160 173 to the puddle, then to the sign

Directional light ?
- 10 126 310 126
>a 20 8 56 50
>a 80 8 116 50
>a 140 8 176 50
>a 200 8 236 50
>a 250 8 286 50
o 60 82 14
- 60 96 60 126
s 62 126 48 6
o 150 82 14
- 150 96 150 126
s 152 126 48 6
o 240 82 14
- 240 96 240 126
s 242 126 48 6
t 160 156 All rays are parallel, as from the sun:
t 160 173 every shadow falls the same way

Alpha channel ?
- 10 30 310 30
- 10 46 310 46
- 10 62 310 62
- 10 78 310 78
s 24 18 72 72 255
a 124 18 72 72 128
- 124 30 196 30
- 124 78 196 78
g 224 18 72 72 0
t 60 108 solid
t 160 108 half
t 260 108 invisible
t 160 132 red, green, blue and this fourth number
t 160 168 How solid each pixel is

Emissive material ?
z 20 6 280 124
b 40 60 60 62 dark^wall
s 124 34 88 34 OPEN 24 h
b 236 60 48 62 dark^door
-a 168 28 168 14
-a 140 28 132 16
-a 196 28 204 16
-a 168 74 168 88
-a 140 74 132 86
-a 196 74 204 86
t 168 116 all lamps are off
t 160 168 This surface shines by itself

Orthographic projection ?
t 76 14 as the eye sees it
t 240 14 as this camera draws it
- 160 6 160 134
b 12 72 50 50
b 72 54 34 34
b 116 42 20 20
- 12 72 148 34
- 12 122 148 54
a 176 86 38 38
a 220 58 38 38
a 264 30 38 38
-a 176 86 264 30
-a 214 124 302 68
t 160 168 Far boxes are exactly as large as near ones

Screen tearing ?
b 40 6 240 126
b 110 14 40 54
b 134 72 40 54
b 200 14 40 54
b 224 72 40 54
-r 40 70 280 70
t 76 44 old
t 76 104 new
t 160 156 The top still shows the old picture,
t 160 173 the bottom already shows the new one

Nine-slice scaling ?
s 14 38 20 20
b 14 58 20 26
s 14 84 20 20
b 34 38 26 20
b 34 58 26 26
b 34 84 26 20
s 60 38 20 20
b 60 58 20 26
s 60 84 20 20
>a 86 71 108 71
s 116 38 20 20
b 116 58 20 26
s 116 84 20 20
b 136 38 150 20
b 136 58 150 26
b 136 84 150 20
s 286 38 20 20
b 286 58 20 26
s 286 84 20 20
t 47 124 small panel
t 211 124 wide panel
t 160 156 The blue corners never change.
t 160 173 Only the pieces between them stretch

Mipmap ?
b 10 14 96 96 1024
a 116 62 48 48 512
a 174 86 24 24
a 208 98 12 12
a 230 104 6 6
t 186 126 256
t 216 90 128
t 58 128 near
t 262 126 far away
t 262 62 each one half^as wide
t 160 156 The same picture, stored in ever smaller sizes.
t 160 173 Far away, the game takes a small one

Subsurface scattering ?
t 78 14 stone
t 240 14 skin, wax, milk
b 14 66 130 64
a 176 66 130 64
> 40 26 74 64
> 80 64 114 26
- 190 26 218 66
-a 218 66 228 92
-a 228 92 212 104
-a 212 104 240 112
-a 240 112 252 88
-a 252 88 238 80
-a 238 80 262 66
>a 262 66 288 28
>a 240 66 246 34
t 160 156 Light goes in, wanders around inside
t 160 173 and comes out somewhere else: a soft glow

Overdraw ?
g 116 8 150 80
g 104 18 150 80
g 92 28 150 80
g 80 38 150 80
a 68 48 148 78 the same pixel:^painted 5 times
t 40 30 5 layers^of smoke
t 34 90 you see^one
t 160 156 The graphics card works five times
t 160 173 for a single dot on the screen

Sound effect ?
b 14 10 130 28 coin picked up
> 148 24 176 24
a 180 10 120 28 pling!
b 14 50 130 28 door opens
> 148 64 176 64
a 180 50 120 28 creeeak
b 14 90 130 28 chest falls
> 148 104 176 104
a 180 90 120 28 thud
t 160 156 One event, one short noise.
t 160 173 No music, no speech

Melody ?
- 30 44 300 44
- 30 54 300 54
- 30 64 300 64
- 30 74 300 74
- 30 84 300 84
O 60 84 5
O 90 74 5
O 120 64 5
O 150 44 5
O 180 54 5
O 210 64 5
O 240 74 5
O 270 84 5
- 65 84 65 58
- 95 74 95 48
- 125 64 125 38
- 155 44 155 18
- 185 54 185 28
- 215 64 215 38
- 245 74 245 48
- 275 84 275 58
-a 60 108 90 98
-a 90 98 120 88
-a 120 88 150 68
-a 150 68 180 78
-a 180 78 210 88
-a 210 88 240 98
-a 240 98 270 108
t 160 132 la la la laa la la la la
t 160 156 One note after another:
t 160 173 the part you hum in the shower

Mixing ?
b 40 20 6 94
s 30 40 26 12
t 43 132 Voice
b 86 20 6 94
s 76 74 26 12
t 89 132 Drums
b 132 20 6 94
s 122 62 26 12
t 135 132 Bass
b 178 20 6 94
s 168 86 26 12
t 181 132 Guitar
>a 216 66 240 66
a 244 46 66 40 one^song
t 112 15 up is louder
t 160 156 Give every track its own level and place,
t 160 173 so that nobody covers the voice

Crossfade ?
- 20 120 300 120
- 20 30 110 30
- 110 30 120 32.2
- 120 32.2 130 38.6
- 130 38.6 140 48.5
- 140 48.5 150 61.1
- 150 61.1 160 75
- 160 75 170 88.9
- 170 88.9 180 101.5
- 180 101.5 190 111.4
- 190 111.4 200 117.8
- 200 117.8 210 120
-a 110 120 120 117.8
-a 120 117.8 130 111.4
-a 130 111.4 140 101.5
-a 140 101.5 150 88.9
-a 150 88.9 160 75
-a 160 75 170 61.1
-a 170 61.1 180 48.5
-a 180 48.5 190 38.6
-a 190 38.6 200 32.2
-a 200 32.2 210 30
-a 210 30 300 30
t 60 22 song 1
t 260 22 song 2
t 160 142 2 seconds together
t 160 168 One sinks while the other rises: no silence

Voice-over ?
f 14 6 180 124 Film
- 20 110 70 60
- 70 60 110 100
- 110 100 140 70
- 140 70 188 110
- 92 44 104 52
- 104 52 116 44
o 262 83 7
-a 262 90 262 110
-a 262 110 254 126
-a 262 110 270 126
-a 262 96 252 106
-a 262 96 244 96
O 240 92 5
a 206 22 108 40 The eagle has^not eaten today
~a 204 50 160 58
t 160 156 You hear somebody explain the film,
t 160 173 but you never see them in it

Panning ?
b 14 30 40 64 left
b 266 30 40 64 right
o 160 66 16 you
z 74 112 172 8
s 92 104 14 24
~a 112 116 220 116
t 160 98 car drives by
>a 62 48 136 60
~ 258 48 184 60
t 160 156 Where between the two speakers
t 160 173 does the noise seem to be?

Text to speech ?
b 12 40 124 52 Turn left in^200 metres.
>a 140 66 172 66
s 180 60 5 12
s 189 50 5 32
s 198 40 5 52
s 207 52 5 28
s 216 36 5 60
s 225 44 5 44
s 234 58 5 16
s 243 48 5 36
s 252 38 5 56
s 261 54 5 24
s 270 42 5 48
s 279 50 5 32
s 288 56 5 20
s 297 62 5 8
t 74 116 you type
t 242 116 you hear
t 160 156 The computer reads it aloud.
t 160 173 Nobody ever recorded this sentence

Crescendo ?
s 24 88 11 4
s 41 83.6 11 8.4
s 58 79.2 11 12.8
s 75 74.8 11 17.2
s 92 70.4 11 21.6
s 109 66 11 26
s 126 61.6 11 30.4
s 143 57.2 11 34.8
s 160 52.8 11 39.2
s 177 48.4 11 43.6
s 194 44 11 48
s 211 39.6 11 52.4
s 228 35.2 11 56.8
s 245 30.8 11 61.2
s 262 26.4 11 65.6
s 279 22 11 70
-a 24 112 292 102
-a 24 112 292 122
t 44 140 whisper
t 272 140 full power
t 160 168 The loudness grows little by little

Clipping ?
- 14 34 306 34
- 14 106 306 106
- 14 70 306 70
-a 20 70 30 43.1
-r 30 43.1 40 34
-r 40 34 50 34
-r 50 34 60 34
-r 60 34 70 34
-r 70 34 80 43.1
-a 80 43.1 90 70
-a 90 70 100 96.9
-r 100 96.9 110 106
-r 110 106 120 106
-r 120 106 130 106
-r 130 106 140 106
-r 140 106 150 96.9
-a 150 96.9 160 70
-a 160 70 170 43.1
-r 170 43.1 180 34
-r 180 34 190 34
-r 190 34 200 34
-r 200 34 210 34
-r 210 34 220 43.1
-a 220 43.1 230 70
-a 230 70 240 96.9
-r 240 96.9 250 106
-r 250 106 260 106
-r 260 106 270 106
-r 270 106 280 106
-r 280 106 290 96.9
-a 290 96.9 300 70
tr 160 24 the tops are cut off flat
t 160 126 more than this does not fit
t 160 168 Recorded too loud: it crackles and buzzes

Attenuation ?
O 26 100 9
t 28 126 fire
s 60 20 20 80
s 120 60 20 40
s 240 80 20 20
- 14 110 306 110
t 70 126 1 m
t 130 126 2 m
t 250 126 4 m
l 86 38 full
l 146 76 half
l 266 92 a quarter
t 160 156 Each step away from the fire
t 160 173 makes it quieter

MIDI ?
- 60 14 306 14
- 60 32 306 32
- 60 50 306 50
- 60 68 306 68
- 60 86 306 86
- 60 104 306 104
- 60 122 306 122
- 60 14 60 122
t 38 27 A
t 38 45 G
t 38 63 F
t 38 81 E
t 38 99 D
t 38 117 C
s 64 105 42 16
s 110 69 42 16
s 156 33 80 16
s 240 69 58 16
t 160 142 C: key 60, strength 90, 0.5 s
t 160 168 A list of key presses. There is no sound inside

Stinger ?
- 14 70 21.5 67.7
- 21.5 67.7 29 65.8
- 29 65.8 36.5 64.5
- 36.5 64.5 44 64
- 44 64 51.5 64.5
- 51.5 64.5 59 65.8
- 59 65.8 66.5 67.7
- 66.5 67.7 74 70
- 74 70 81.5 72.3
- 81.5 72.3 89 74.2
- 89 74.2 96.5 75.5
- 96.5 75.5 104 76
- 104 76 111.5 75.5
- 111.5 75.5 119 74.2
- 119 74.2 126.5 72.3
- 126.5 72.3 134 70
s 140 14 5 112
s 148 20 5 100
s 156 28 5 84
s 164 38 5 64
s 172 50 5 40
s 180 60 5 20
- 190 70 197.2 67.7
- 197.2 67.7 204.5 65.8
- 204.5 65.8 211.8 64.5
- 211.8 64.5 219 64
- 219 64 226.2 64.5
- 226.2 64.5 233.5 65.8
- 233.5 65.8 240.8 67.7
- 240.8 67.7 248 70
- 248 70 255.2 72.3
- 255.2 72.3 262.5 74.2
- 262.5 74.2 269.8 75.5
- 269.8 75.5 277 76
- 277 76 284.2 75.5
- 284.2 75.5 291.5 74.2
- 291.5 74.2 298.8 72.3
- 298.8 72.3 306 70
tr 236 24 The guard sees you!
t 70 104 quiet music
l 194 116 1.5 s
t 160 156 One short, sharp burst of music
t 160 173 marks this moment

Time signature ?
- 14 30 306 30
- 14 42 306 42
- 14 54 306 54
- 14 66 306 66
- 14 78 306 78
a 20 28 28 52 3^4
- 176 30 176 78
- 304 30 304 78
O 72 66 5
- 77 66 77 36
t 72 104 ONE
O 108 66 5
- 113 66 113 36
t 108 104 two
O 144 66 5
- 149 66 149 36
t 144 104 three
O 200 66 5
- 205 66 205 36
t 200 104 ONE
O 236 66 5
- 241 66 241 36
t 236 104 two
O 272 66 5
- 277 66 277 36
t 272 104 three
t 160 130 three beats, then the next bar
t 160 156 The two numbers at the start tell how to count.
t 160 173 This one is a waltz

Sample rate ?
- 20 34 31.7 24
- 31.7 24 43.3 16.7
- 43.3 16.7 55 14
- 55 14 66.7 16.7
- 66.7 16.7 78.3 24
- 78.3 24 90 34
- 90 34 101.7 44
- 101.7 44 113.3 51.3
- 113.3 51.3 125 54
- 125 54 136.7 51.3
- 136.7 51.3 148.3 44
- 148.3 44 160 34
- 160 34 171.7 24
- 171.7 24 183.3 16.7
- 183.3 16.7 195 14
- 195 14 206.7 16.7
- 206.7 16.7 218.3 24
- 218.3 24 230 34
- 230 34 241.7 44
- 241.7 44 253.3 51.3
- 253.3 51.3 265 54
- 265 54 276.7 51.3
- 276.7 51.3 288.3 44
- 288.3 44 300 34
O 32 23.7 4
O 67 16.8 4
O 102 44.3 4
O 137 51.2 4
O 172 23.7 4
O 207 16.8 4
O 242 44.3 4
O 277 51.2 4
t 160 74 8,000 times a second: dull, like an old phone
O 20 104 3
O 28.8 96.3 3
O 37.5 89.9 3
O 46.2 85.5 3
O 55 84 3
O 63.8 85.5 3
O 72.5 89.9 3
O 81.2 96.3 3
O 90 104 3
O 98.8 111.7 3
O 107.5 118.1 3
O 116.2 122.5 3
O 125 124 3
O 133.8 122.5 3
O 142.5 118.1 3
O 151.2 111.7 3
O 160 104 3
O 168.8 96.3 3
O 177.5 89.9 3
O 186.2 85.5 3
O 195 84 3
O 203.8 85.5 3
O 212.5 89.9 3
O 221.2 96.3 3
O 230 104 3
O 238.8 111.7 3
O 247.5 118.1 3
O 256.2 122.5 3
O 265 124 3
O 273.8 122.5 3
O 282.5 118.1 3
O 291.2 111.7 3
O 300 104 3
t 160 144 44,100 times a second: like a music CD
t 160 168 How often the sound is measured

Mastering ?
b 8 34 72 44 record^the band
> 82 56 92 56
b 96 34 72 44 balance^all tracks
>a 170 56 180 56
a 184 24 66 64 last^polish of^the whole
> 252 56 262 56
b 266 34 48 44 out
t 217 110 similar tone and loudness^for all 8 songs
t 160 168 The very last step before the world hears it

Key change ?
- 14 112 214 112
-a 214 112 214 72
-a 214 72 306 72
b 20 80 84 28 chorus: C
b 118 80 84 28 chorus: C
a 220 40 84 28 chorus: D
>a 200 66 214 48
t 100 40 same tune,^one step higher
t 160 156 For the last chorus the whole song
t 160 173 moves up and gets a new home note

ADSR envelope ?
- 70 26 70 31
- 70 35 70 40
- 70 44 70 49
- 70 53 70 58
- 70 62 70 67
- 70 71 70 76
- 70 80 70 85
- 70 89 70 94
- 70 98 70 103
- 70 107 70 112
- 70 116 70 121
- 110 62 110 67
- 110 71 110 76
- 110 80 110 85
- 110 89 110 94
- 110 98 110 103
- 110 107 110 112
- 110 116 110 121
- 210 14 210 19
- 210 23 210 28
- 210 32 210 37
- 210 41 210 46
- 210 50 210 55
- 210 59 210 64
- 210 68 210 73
- 210 77 210 82
- 210 86 210 91
- 210 95 210 100
- 210 104 210 109
- 210 113 210 118
> 24 126 306 126
> 24 126 24 12
-a 24 126 70 26
-a 70 26 110 62
-a 110 62 210 62
-a 210 62 284 126
t 48 142 rise
t 90 142 drop
t 160 142 hold
t 246 142 fade
t 252 24 key let go
t 62 14 loudness
t 160 168 The life of one synth note in four parts

Voice stealing ?
t 82 14 only 4 seats
b 14 22 136 24 music
b 14 50 136 24 speech
r 14 78 136 24 far steps, very quiet
b 14 106 136 24 wind
a 214 76 92 28 gunshot
>a 210 90 156 90
t 260 66 new
t 160 156 No free place, so the quietest sound is stopped
t 160 173 and the new one plays instead

Syncopation ?
b 24 84 25 26 1
t 71 101 and
b 94 84 25 26 2
t 141 101 and
b 164 84 25 26 3
t 211 101 and
b 234 84 25 26 4
t 281 101 and
s 24 70 25 6
s 59 40 25 36
s 94 70 25 6
s 129 40 25 36
s 164 70 25 6
s 199 40 25 36
s 234 70 25 6
s 269 40 25 36
t 160 24 tall = strong accent
t 160 132 foot down on 1, 2, 3, 4
t 160 156 The accents come between the beats,
t 160 173 while your foot is in the air

Mesh ?
- 172 72 153.8 115.8
- 153.8 115.8 110 134
- 110 134 66.16 115.8
- 66.16 115.8 48 72
- 48 72 66.16 28.16
- 66.16 28.16 110 10
- 110 10 153.8 28.16
- 153.8 28.16 172 72
-a 110 10 123 18.31
-a 123 18.31 132.5 41
-a 132.5 41 136 72
-a 136 72 132.5 103
-a 132.5 103 123 125.7
-a 123 125.7 110 134
-a 110 134 97 125.7
-a 97 125.7 87.48 103
-a 87.48 103 84 72
-a 84 72 87.48 41
-a 87.48 41 97 18.31
-a 97 18.31 110 10
-a 66 28 154 28
-a 48 72 172 72
-a 66 116 154 116
O 172 72 4
O 135 41 4
l 214 44 point
> 210 40 141 41
l 214 76 edge
> 210 72 178 72
> 210 104 148 94
l 214 108 flat face
t 160 156 A surface made of points, edges and faces.
t 160 172 Inside, the ball is empty

Extrusion ?
f 6 8 134 130 1. pick a face
-a 30 118 56 98
-a 56 98 116 98
-a 116 98 90 118
-a 90 118 30 118
> 144 74 172 74
f 178 8 136 130 2. pull it out
- 202 118 262 118
- 262 118 288 98
- 202 118 202 66
- 262 118 262 66
- 288 98 288 46
-a 202 66 228 46
-a 228 46 288 46
-a 288 46 262 66
-a 262 66 202 66
>a 245 104 245 72
t 160 164 The flat shape grows walls and gets depth

Digital sculpting ?
o 52 74 38
t 52 134 gray ball
> 98 74 118 74
- 196 74 189.1 97.51
- 189.1 97.51 171.1 112
- 171.1 112 148.9 112
- 148.9 112 130.9 97.51
- 130.9 97.51 124 74
- 124 74 130.9 50.49
- 130.9 50.49 148.9 35.96
- 148.9 35.96 171.1 35.96
- 171.1 35.96 189.1 50.49
- 189.1 50.49 196 74
o 146 64 7
o 172 64 7
t 160 134 press in the eyes
> 204 74 222 74
- 293.7 93 280.4 109.5
- 280.4 109.5 262.3 113.7
- 262.3 113.7 245.4 104.2
- 245.4 104.2 235.3 84.05
- 235.3 84.05 235.3 59.95
- 235.3 59.95 245.4 39.83
- 245.4 39.83 262.3 30.28
- 262.3 30.28 280.4 34.47
- 280.4 34.47 293.7 51
o 254 60 6
o 276 60 6
-a 265 62 272 82
-a 272 82 260 82
-a 250 98 262 102
-a 262 102 278 96
-a 294 51 308 44
-a 308 44 300 72
-a 300 72 294 93
t 266 134 pull out an ear
t 160 164 Brushes push and pull it like soft clay

Rendering ?
f 6 8 134 122 the 3D scene
- 94 78 85.8 97.8
- 85.8 97.8 66 106
- 66 106 46.2 97.8
- 46.2 97.8 38 78
- 38 78 46.2 58.2
- 46.2 58.2 66 50
- 66 50 85.8 58.2
- 85.8 58.2 94 78
- 77 78 73.78 97.8
- 73.78 97.8 66 106
- 66 106 58.22 97.8
- 58.22 97.8 55 78
- 55 78 58.22 58.2
- 58.22 58.2 66 50
- 66 50 73.78 58.2
- 73.78 58.2 77 78
- 38 78 94 78
O 118 44 7
~ 112 50 92 62
> 144 74 176 74
t 160 102 2 min
f 180 8 134 122 the picture
a 186 34 122 90
z 224 106 60 8
O 246 78 28
o 256 66 5
t 160 156 The computer works out light, shadow and color
t 160 172 and gives you one finished image

Motion capture ?
f 6 8 142 130 a person in a suit
b 12 32 22 14
b 120 32 22 14
~ 36 44 58 60
~ 118 44 96 60
o 77 54.8 11.2
- 77 66 77 101.2
- 65.8 130 77 101.2
- 77 101.2 88.2 130
- 61 94.8 77 75.6
- 77 75.6 97.8 43.6
O 77 76 3
O 98 44 3
O 61 95 3
O 77 101 3
O 66 130 3
O 88 130 3
>a 152 84 174 84
f 178 8 136 130 the 3D troll
O 246 54.8 11.2
-a 246 66 246 101.2
-a 234.8 130 246 101.2
-a 246 101.2 257.2 130
-a 230 94.8 246 75.6
-a 246 75.6 266.8 43.6
-a 238 48 233 36
-a 254 48 259 36
t 160 156 Cameras follow the dots, and the troll
t 160 172 makes the same move

T-pose ?
O 160 28 13
-a 160 41 160 92
-a 96 52 224 52
-a 160 92 146 138
-a 160 92 174 138
- 96 45 96 59
- 224 45 224 59
t 56 50 arms^straight out
t 266 50 not up,^not down
t 230 112 legs straight
t 160 156 No action yet: a new 3D character stands like this
t 160 172 while it gets its bones

Subdivision surface ?
- 18 38 90 38
- 90 38 90 110
- 90 110 18 110
- 18 110 18 38
> 98 74 116 74
- 195.1 88.54 174.5 109.1
- 174.5 109.1 145.5 109.1
- 145.5 109.1 124.9 88.54
- 124.9 88.54 124.9 59.46
- 124.9 59.46 145.5 38.89
- 145.5 38.89 174.5 38.89
- 174.5 38.89 195.1 59.46
- 195.1 59.46 195.1 88.54
- 160 38 160 110
- 124 74 196 74
> 204 74 222 74
-a 306 74 303.1 88.54
-a 303.1 88.54 294.9 100.9
-a 294.9 100.9 282.5 109.1
-a 282.5 109.1 268 112
-a 268 112 253.5 109.1
-a 253.5 109.1 241.1 100.9
-a 241.1 100.9 232.9 88.54
-a 232.9 88.54 230 74
-a 230 74 232.9 59.46
-a 232.9 59.46 241.1 47.13
-a 241.1 47.13 253.5 38.89
-a 253.5 38.89 268 36
-a 268 36 282.5 38.89
-a 282.5 38.89 294.9 47.13
-a 294.9 47.13 303.1 59.46
-a 303.1 59.46 306 74
-a 268 36 268 112
-a 230 74 306 74
-a 249 41 249 107
-a 287 41 287 107
-a 235 55 301 55
-a 235 93 301 93
t 54 134 6 faces
t 160 134 24 faces
t 268 134 96 faces
t 160 156 Split every face in four, again and again:
t 160 172 the cube turns round

Edge loop ?
- 220 24 208.5 31.05
- 208.5 31.05 178.5 35.41
- 178.5 35.41 141.5 35.41
- 141.5 35.41 111.5 31.05
- 111.5 31.05 100 24
- 100 24 111.5 16.95
- 111.5 16.95 141.5 12.59
- 141.5 12.59 178.5 12.59
- 178.5 12.59 208.5 16.95
- 208.5 16.95 220 24
- 100 24 100 132
- 220 24 220 132
- 130 34 130 142
- 160 36 160 144
- 190 34 190 142
- 100 50 118 58
- 118 58 160 62
- 160 62 202 58
- 202 58 220 50
-a 100 80 118 88
-a 118 88 160 92
-a 160 92 202 88
-a 202 88 220 80
-a 100 80 118 72
-a 118 72 160 68
-a 160 68 202 72
-a 202 72 220 80
- 100 106 118 114
- 118 114 160 118
- 160 118 202 114
- 202 114 220 106
- 100 132 118 140
- 118 140 160 144
- 160 144 202 140
- 202 140 220 132
>a 258 86 226 82
t 276 104 all the^way round
t 50 76 an arm,^made of faces
t 160 164 The line runs round the arm and meets itself

Face normal ?
- 30 118 90 78
- 90 78 160 64
- 160 64 230 78
- 230 78 290 118
>a 60 98 41 70
>a 125 71 118 36
>r 195 71 188 106
>a 260 98 279 70
O 60 98 3
O 125 71 3
O 195 71 3
O 260 98 3
t 160 20 outside
tr 186 124 wrong way
t 90 124 inside
t 160 156 Each face has an arrow that shows its front.
t 160 172 Turned inward, the face can become invisible

Blend shape ?
o 56 58 32
O 45 50 3
O 67 50 3
- 44 72 68 72
o 160 58 32
O 149 50 3
O 171 50 3
-a 146 69 153 74
-a 153 74 167 74
-a 167 74 174 69
o 264 58 32
O 253 50 3
O 275 50 3
-a 246 64 252 75
-a 252 75 264 80
-a 264 80 276 75
-a 276 75 282 64
-a 282 64 246 64
t 56 108 0 %
t 160 108 50 %
t 264 108 100 %
- 56 126 264 126
O 160 126 7
t 22 130 calm
t 296 130 smile
t 160 164 Two saved faces, one slider between them

Forward kinematics ?
o 60 30 8
- 60 38 60 78
- 60 78 60 116
O 60 78 5
O 60 116 5
l 74 34 shoulder
l 74 82 elbow
l 74 120 hand
> 132 74 160 74
o 200 30 8 1
-a 206 36 240 66
O 243 69 8 2
-a 250 64 284 34
O 288 30 5
t 222 108 first turn 1,^then turn 2
~ 288 74 288 40
t 290 96 hand^follows
t 160 156 You turn joint after joint from the top.
t 160 172 Nobody places the hand directly

Animation curve ?
- 40 14 40 128
- 40 128 300 128
t 18 20 high
t 20 124 low
t 100 20 a jumping ball
t 90 104 key pose
t 287 45 key pose
t 280 144 time
-a 50 122 80 120
-a 80 120 105 112
-a 105 112 125 96
-a 125 96 140 76
-a 140 76 155 54
-a 155 54 172 36
-a 172 36 196 26
-a 196 26 230 22
-a 230 22 270 22
O 50 122 5
O 270 22 5
~ 50 122 104 122
~ 270 22 216 22
t 212 82 steep: fast
~ 172 78 146 70
t 222 44 flat: slow
t 160 164 Bend the line, and the movement changes its speed

Collision mesh ?
f 6 8 148 130 what you see
- 36 112 30 84
- 30 84 46 58
- 46 58 66 50
- 66 50 78 36
- 78 36 100 44
- 100 44 110 62
- 110 62 128 80
- 128 80 124 112
- 124 112 36 112
- 46 58 72 74
- 78 36 72 74
- 72 74 110 62
- 72 74 60 112
- 72 74 100 90
- 100 90 124 112
t 80 129 20,000 faces
f 166 8 148 130 what the ball hits
- 196 112 190 84
- 190 84 206 58
- 206 58 226 50
- 226 50 238 36
- 238 36 260 44
- 260 44 270 62
- 270 62 288 80
- 288 80 284 112
- 284 112 196 112
-a 188 113 188 72
-a 188 72 222 34
-a 222 34 262 34
-a 262 34 292 72
-a 292 72 292 113
-a 292 113 188 113
O 304 58 6
t 240 129 6 flat sides
t 160 164 The physics uses only the simple invisible form

Photogrammetry ?
o 100 35.6 8.4
- 100 44 100 70.4
- 91.6 92 100 70.4
- 100 70.4 108.4 92
- 88 65.6 100 51.2
- 100 51.2 115.6 27.2
b 76 92 48 14
b 10 20 26 16
b 10 62 26 16
b 10 104 26 16
b 164 20 26 16
b 164 62 26 16
b 164 104 26 16
~ 38 30 76 48
~ 38 70 76 70
~ 38 110 72 92
~ 162 30 124 48
~ 162 70 124 70
~ 162 110 128 92
t 100 138 120 photos from all sides
>a 200 70 224 70
O 268 35.6 8.4
-a 268 44 268 70.4
-a 259.6 92 268 70.4
-a 268 70.4 276.4 92
-a 256 65.6 268 51.2
-a 268 51.2 283.6 27.2
a 244 92 48 14
t 268 138 3D model
t 160 164 Software finds the same spots in many photos

Animation retargeting ?
- 10 134 310 134
o 80 30.6 15.4
- 80 46 80 94.4
- 64.6 134 80 94.4
- 80 94.4 95.4 134
- 58 85.6 80 59.2
- 80 59.2 108.6 15.2
>a 130 90 206 104
t 176 72 same wave
O 244 82.3 7.7
-a 244 90 244 114.2
-a 236.3 134 244 114.2
-a 244 114.2 251.7 134
-a 233 109.8 244 96.6
-a 244 96.6 258.3 74.6
t 24 76 tall
t 288 116 short
t 160 156 One recorded move, a new body:
t 160 172 the bones differ, the wave stays the same

Gimbal lock ?
- 134 72 123.7 103.7
- 123.7 103.7 96.69 123.4
- 96.69 123.4 63.31 123.4
- 63.31 123.4 36.31 103.7
- 36.31 103.7 26 72
- 26 72 36.31 40.26
- 36.31 40.26 63.31 20.64
- 63.31 20.64 96.69 20.64
- 96.69 20.64 123.7 40.26
- 123.7 40.26 134 72
-a 134 72 123.7 80.82
-a 123.7 80.82 96.69 86.27
-a 96.69 86.27 63.31 86.27
-a 63.31 86.27 36.31 80.82
-a 36.31 80.82 26 72
-a 26 72 36.31 63.18
-a 36.31 63.18 63.31 57.73
-a 63.31 57.73 96.69 57.73
-a 96.69 57.73 123.7 63.18
-a 123.7 63.18 134 72
- 95 72 92.14 103.7
- 92.14 103.7 84.64 123.4
- 84.64 123.4 75.36 123.4
- 75.36 123.4 67.86 103.7
- 67.86 103.7 65 72
- 65 72 67.86 40.26
- 67.86 40.26 75.36 20.64
- 75.36 20.64 84.64 20.64
- 84.64 20.64 92.14 40.26
- 92.14 40.26 95 72
t 80 144 3 ways to turn
> 146 72 174 72
- 294 72 283.7 103.7
- 283.7 103.7 256.7 123.4
- 256.7 123.4 223.3 123.4
- 223.3 123.4 196.3 103.7
- 196.3 103.7 186 72
- 186 72 196.3 40.26
- 196.3 40.26 223.3 20.64
- 223.3 20.64 256.7 20.64
- 256.7 20.64 283.7 40.26
- 283.7 40.26 294 72
-r 294 72 283.7 80.82
-r 283.7 80.82 256.7 86.27
-r 256.7 86.27 223.3 86.27
-r 223.3 86.27 196.3 80.82
-r 196.3 80.82 186 72
-r 186 72 196.3 63.18
-r 196.3 63.18 223.3 57.73
-r 223.3 57.73 256.7 57.73
-r 256.7 57.73 283.7 63.18
-r 283.7 63.18 294 72
-r 289 72 279.6 78.47
-r 279.6 78.47 255.1 82.46
-r 255.1 82.46 224.9 82.46
-r 224.9 82.46 200.4 78.47
-r 200.4 78.47 191 72
-r 191 72 200.4 65.53
-r 200.4 65.53 224.9 61.54
-r 224.9 61.54 255.1 61.54
-r 255.1 61.54 279.6 65.53
-r 279.6 65.53 289 72
tr 240 144 only 2 ways left
t 160 164 Two rings lie in one plane, so they do the same

Instancing ?
f 8 24 84 92 stored once
O 50 70 9
- 50 79 50 92
>a 96 66 126 66
f 132 8 182 122 drawn 5,000 times
o 150 42 9
- 150 51 150 64
o 186 42 9
- 186 51 186 64
o 222 42 9
- 222 51 222 64
o 258 42 9
- 258 51 258 64
o 294 42 9
- 294 51 294 64
o 160 72 9
- 160 81 160 94
o 196 72 9
- 196 81 196 94
o 232 72 9
- 232 81 232 94
o 268 72 9
- 268 81 268 94
o 150 102 9
- 150 111 150 124
o 186 102 9
- 186 111 186 124
o 222 102 9
- 222 111 222 124
o 258 102 9
- 258 111 258 124
o 294 102 9
- 294 111 294 124
t 160 156 One tree in memory, and a list of places
t 160 172 where to show it

Protagonist ?
f 6 8 98 122 scene 1
O 55 60.9 9.1
-a 55 70 55 98.6
-a 45.9 122 55 98.6
-a 55 98.6 64.1 122
-a 43.3 93.4 55 77.8
-a 55 77.8 81 75.2
o 24 84.4 5.6
- 24 90 24 107.6
- 18.4 122 24 107.6
- 24 107.6 29.6 122
- 16.8 104.4 24 94.8
- 24 94.8 31.2 104.4
f 111 8 98 122 scene 2
O 160 60.9 9.1
-a 160 70 160 98.6
-a 150.9 122 160 98.6
-a 160 98.6 169.1 122
-a 144.4 51.8 160 77.8
-a 160 77.8 175.6 51.8
o 193 84.4 5.6
- 193 90 193 107.6
- 187.4 122 193 107.6
- 193 107.6 198.6 122
- 185.8 104.4 193 94.8
- 193 94.8 200.2 104.4
f 216 8 98 122 scene 3
O 265 60.9 9.1
-a 265 70 265 98.6
-a 255.9 122 265 98.6
-a 265 98.6 274.1 122
-a 253.3 93.4 265 77.8
-a 265 77.8 276.7 93.4
o 232 84.4 5.6
- 232 90 232 107.6
- 226.4 122 232 107.6
- 232 107.6 237.6 122
- 224.8 104.4 232 94.8
- 232 94.8 239.2 104.4
o 298 84.4 5.6
- 298 90 298 107.6
- 292.4 122 298 107.6
- 298 107.6 303.6 122
- 290.8 104.4 298 94.8
- 298 94.8 305.2 104.4
t 160 156 The others come and go. We always follow
t 160 172 this person and what they want

Antagonist ?
- 10 128 310 128
o 46 76.3 7.7
- 46 84 46 108.2
- 38.3 128 46 108.2
- 46 108.2 53.7 128
- 36.1 103.8 46 90.6
- 46 90.6 68 88.4
> 74 92 112 92
t 48 58 our hero
O 160 29.3 14.7
-a 160 44 160 90.2
-a 145.3 128 160 90.2
-a 160 90.2 174.7 128
-a 118 56.6 160 56.6
-a 160 56.6 202 56.6
b 252 88 58 40 home
tr 230 34 Not past me!
t 160 164 Not always evil, but always in the way

Backstory ?
a 10 44 74 38 age 8:^the fire
a 94 44 74 38 age 15:^runs away
- 180 16 180 116
t 180 132 page 1
b 192 44 54 38 age 40
b 256 44 54 38 age 41
t 88 104 happened before,^the book starts later
t 250 104 what we read
t 160 164 It explains why they are afraid of candles today

Plot twist ?
O 20 104 5
- 25 104 160 104
~ 160 104 300 104
t 80 92 the story so far
t 236 124 what you expect:^the butler did it
-a 160 104 180 52
>a 180 52 300 52
t 228 28 the truth: the dead man^is alive and did it
t 160 164 Suddenly everything you believed was wrong

Flashback ?
b 14 84 76 40 now:^age 60
b 230 84 76 40 now:^age 60
a 114 14 92 40 age 9,^the old house
>a 60 82 110 42
>a 210 42 262 82
t 40 48 a smell^of smoke
t 282 48 back^again
~ 92 104 228 104
t 160 156 The story jumps to the past for one scene
t 160 172 and then returns

Climax ?
- 14 124 60 116
- 60 116 90 96
- 90 96 112 104
- 112 104 142 70
- 142 70 160 80
- 160 80 206 28
O 210 26 7
- 214 32 244 96
- 244 96 306 112
t 50 98 start
t 88 62 trouble grows
t 278 90 calm
t 260 24 the last fight:^win or lose
t 160 164 The highest point: now everything is decided

Theme ?
b 8 12 96 48 A king keeps^all the gold
b 112 12 96 48 A child gives^bread away
b 216 12 96 48 The king^dies alone
>a 56 62 116 98
>a 160 62 160 98
>a 264 62 204 98
a 62 100 196 32 Greed makes you lonely
t 160 156 Nobody says it aloud, but every scene
t 160 172 talks about the same idea

Trope ?
f 6 8 98 122 cowboy film
o 32 49 7
- 32 56 32 78
- 25 96 32 78
- 32 78 39 96
- 23 74 32 62
- 32 62 41 74
O 74 49 7
-a 74 56 74 78
-a 67 96 74 78
-a 74 78 81 96
-a 54 60 74 62
-a 74 62 83 74
t 55 116 teacher dies
f 111 8 98 122 space film
o 137 49 7
- 137 56 137 78
- 130 96 137 78
- 137 78 144 96
- 128 74 137 62
- 137 62 146 74
O 179 49 7
-a 179 56 179 78
-a 172 96 179 78
-a 179 78 186 96
-a 159 60 179 62
-a 179 62 188 74
t 160 116 teacher dies
f 216 8 98 122 magic film
o 242 49 7
- 242 56 242 78
- 235 96 242 78
- 242 78 249 96
- 233 74 242 62
- 242 62 251 74
O 284 49 7
-a 284 56 284 78
-a 277 96 284 78
-a 284 78 291 96
-a 264 60 284 62
-a 284 62 293 74
t 265 116 teacher dies
t 160 156 The old teacher dies halfway, again.
t 160 172 A pattern you know from many stories

Story beat ?
O 26 24 10 1
l 46 28 Eva finds a letter
O 26 52 10 2
l 46 56 Eva reads it
O 26 80 10 3
l 46 84 Eva understands: Petr lied
O 26 108 10 4
l 46 112 Eva hides it
O 26 136 10 5
l 46 140 Petr walks in
l 236 28 curious
l 236 56 worried
l 236 84 angry
l 236 112 cold
l 236 140 tense
- 26 34 26 42
- 26 62 26 70
- 26 90 26 98
- 26 118 26 126
t 160 164 One scene, five small steps, each changes something

Subplot ?
- 14 40 306 40
- 14 44 306 44
t 124 26 big story: stop the flood
-a 40 44 62 78
-a 62 78 110 94
-a 110 94 160 84
-a 160 84 210 96
-a 210 96 250 80
>a 250 80 276 48
t 156 116 small story: Jana and Petr^learn to talk again
t 160 164 A second, smaller story runs beside the big one

MacGuffin ?
a 126 54 68 46 ?
- 146 54 146 44
- 146 44 174 44
- 174 44 174 54
o 36 35 7
- 36 42 36 64
- 29 82 36 64
- 36 64 43 82
- 27 60 36 48
- 36 48 56 46
o 284 35 7
- 284 42 284 64
- 277 82 284 64
- 284 64 291 82
- 264 46 284 48
- 284 48 293 60
o 74 93 7
- 74 100 74 122
- 67 140 74 122
- 74 122 81 140
- 65 118 74 106
- 74 106 94 104
o 246 93 7
- 246 100 246 122
- 239 140 246 122
- 246 122 253 140
- 226 104 246 106
- 246 106 255 118
>r 62 58 120 70
>r 258 58 200 70
>r 98 114 124 100
>r 222 114 196 100
t 160 26 Give me the case!
t 160 156 Everyone fights for it. What is inside?
t 160 172 It does not matter

Deus ex machina ?
- 60 8 220 8
- 60 8 60 128
-a 160 8 160 28
O 160 36 8
-a 160 44 160 66
-a 144 56 176 56
>a 160 70 160 90
t 254 34 Hello! Nobody^mentioned me before
o 160 95.7 6.3
- 160 102 160 121.8
- 153.7 138 160 121.8
- 160 121.8 166.3 138
- 149.2 89.4 160 107.4
- 160 107.4 170.8 89.4
- 60 138 300 138
b 74 104 42 32 lion
b 204 104 42 32 lion
>r 118 120 142 120
>r 202 120 178 120
t 30 60 crane
t 160 156 The hero is lost, so help simply drops
t 160 172 from the sky

Foil ?
o 60 15.5 10.5
- 60 26 60 59
- 49.5 86 60 59
- 60 59 70.5 86
- 42 5 60 35
- 60 35 78 5
O 260 15.5 10.5
-a 260 26 260 59
-a 249.5 86 260 59
-a 260 59 270.5 86
-a 246.5 53 260 35
-a 260 35 273.5 53
t 160 32 side by side,^each looks clearer
> 134 60 88 60
> 186 60 232 60
T 16 94 144,144 Petr: loud,Jana: quiet|jumps in,makes a plan
t 160 164 Next to Petr, you see how careful Jana is

Dramatic irony ?
- 10 128 310 128
b 150 38 12 90
o 80 66.9 9.1
- 80 76 80 104.6
- 70.9 128 80 104.6
- 80 104.6 89.1 128
- 68.3 99.4 80 83.8
- 80 83.8 106 81.2
o 200 52.8 11.2
-r 200 64 200 99.2
-r 188.8 128 200 99.2
-r 200 99.2 211.2 128
-r 180.8 41.6 200 73.6
-r 200 73.6 219.2 41.6
t 74 30 Jan: Nobody here.^I can go in.
tr 260 58 the killer
t 270 96 behind^the door
o 60 148 6
o 110 148 6
o 160 148 6
o 210 148 6
o 260 148 6
t 160 173 We in the audience know it. Jan does not

Hero's journey ?
-a 174.6 26.76 214 37.7
-a 214 37.7 238.9 58.9
-a 238.9 58.9 242.7 84.68
-a 242.7 84.68 224.3 108.1
-a 224.3 108.1 188.7 123
-a 188.7 123 145.4 125.2
-a 145.4 125.2 106 114.3
-a 106 114.3 81.07 93.1
-a 81.07 93.1 77.28 67.32
-a 77.28 67.32 95.65 43.86
-a 95.65 43.86 131.3 29.02
>a 131 29 150 26
t 160 14 home
- 20 76 60 76
- 260 76 300 76
t 34 64 known
t 38 94 unknown
O 226 45 9 1
O 236 100 9 2
O 160 126 9 3
O 84 100 9 4
O 94 45 9 5
t 268 44 the call
t 276 116 tests
t 160 108 the worst danger
t 54 128 reward
t 50 34 way back
t 160 164 Leave home, survive, and come back changed

Breaking the fourth wall ?
- 70 8 250 8
- 250 8 214 24
- 214 24 106 24
- 106 24 70 8
- 106 24 106 76
- 214 24 214 76
- 106 76 214 76
- 70 8 70 104
- 250 8 250 104
- 106 76 70 104
- 214 76 250 104
O 160 49 7
-a 160 56 160 78
-a 153 96 160 78
-a 160 78 167 96
-a 151 74 160 62
-a 160 62 169 74
>a 160 100 160 124
t 38 60 stage
t 284 100 Hello, you^in row 3!
o 60 136 8
o 100 136 8
o 140 136 8
o 180 136 8
o 220 136 8
o 260 136 8
t 160 168 The stage talks to the people in the seats

In medias res ?
b 8 52 46 34 plan
b 59 52 46 34 theft
b 110 52 46 34 alarm
a 161 52 46 34 chase
b 212 52 46 34 trap
b 263 52 46 34 end
tr 184 16 page 1
>a 184 22 184 48
>a 206 90 230 104
t 268 116 then forward
- 160 90 160 104
~ 160 104 30 104
> 30 104 30 90
t 96 126 how did it start?^we learn it later
t 160 164 No slow start: the book opens in the middle

Denouement ?
r 8 32 72 50 the last^battle
> 82 57 98 57
a 102 32 66 50 friends^go home
>a 170 57 182 57
a 186 32 56 50 a^wedding
>a 244 57 256 57
a 260 32 52 50 a last^hug
t 44 18 it is won
t 206 18 and then?
-a 102 98 102 106
-a 102 106 312 106
-a 312 106 312 98
t 206 126 calm scenes, every loose end is tied
t 160 164 The fight is over, but the story still says goodbye

Retcon ?
f 8 8 136 118 book 1
b 18 40 116 50 The brother died^on the ship
-r 22 44 130 86
>a 148 66 172 66
f 176 8 136 118 book 5
a 184 40 120 50 He was never^on that ship
t 76 112 written in 1990
t 244 112 written in 2004
t 160 156 A later book changes an old fact
t 160 172 and acts as if it was always so

Checkbox ?
f 60 8 200 130 Pizza: what else?
k 84 40 on
l 108 51 cheese
k 84 64 off
l 108 75 olives
k 84 88 on
l 108 99 mushrooms
k 84 112 on
l 108 123 onion
m 176 116
t 160 164 Tick none, one or many

Text field ?
f 50 8 220 130 Sign up
l 70 48 City
a 70 56 180 28
l 80 74 Brn
- 100 62 100 78
l 70 102 Up to 60 letters
s 70 110 70 22 Next
m 150 66
t 160 164 Click into the box and type

Search bar ?
f 20 6 280 134 Shop: 3,000 things
a 40 32 240 28
o 56 45 5
- 60 49 65 54
l 74 50 red sho
- 119 38 119 54
z 40 66 240 68
l 74 84 red shoes
l 74 104 red shorts
l 74 124 red shovel
t 160 164 Type a word and find the right thing

Avatar ?
b 20 10 280 56
O 48 38 16 JK
l 76 32 Jana
z 76 42 200 8
b 20 76 280 56
O 48 98 6
-a 36 116 40 107
-a 40 107 48 105
-a 48 105 56 107
-a 56 107 60 116
l 76 98 Petr
z 76 108 160 8
t 160 156 A small face or two letters show
t 160 172 who is speaking

Date picker ?
b 58 6 204 24
l 68 22 Arrival: 16 December
m 226 12
T 58 36 28,28,28,28,28,28,28 Mo,Tu,We,Th,Fr,Sa,Su|,1,2,3,4,5,6|7,8,9,10,11,12,13|14,15,*16,17,18,19,20|21,22,23,24,25,26,27
t 160 164 Click a day, no typing

Sidebar ?
f 20 6 280 134 Mail
a 24 28 76 108
s 28 34 68 22 Inbox
l 38 74 Sent
l 38 96 Drafts
l 38 118 Trash
z 112 38 176 10
z 112 58 150 10
z 112 78 168 10
z 112 98 120 10
z 112 118 160 10
t 160 164 The main links stand at the edge, always there

Footer ?
f 50 4 220 140 Bakery
z 64 30 192 34
z 64 72 90 26
z 166 72 90 26
a 54 106 212 34
l 64 120 Contact
l 134 120 Terms
l 196 120 Hours
l 64 135 Bakery 2026
>a 300 124 270 124
t 160 164 The last strip at the end of every page

Range slider ?
t 160 28 Price
- 40 78 280 78
-a 100 77 208 77
-a 100 79 208 79
O 100 78 10
O 208 78 10
t 100 58 500
t 208 58 1,400
t 40 106 0
t 280 106 2,000
m 208 82
~ 172 122 146 122
~ 236 122 262 122
t 160 164 Drag the handles along the line

Chip ?
l 20 24 Recipes: 14 found
a 20 34 82 24 Vegan  x
a 110 34 102 24 30 min  x
a 220 34 80 24 Cheap  x
m 92 49
b 20 76 88 60 Soup
b 116 76 88 60 Curry
b 212 76 88 60 Salad
t 160 156 Small rounded labels show what you chose.
t 160 172 Click the cross to drop one

Context menu ?
b 30 30 62 60 photo
z 30 98 62 8
m 81 68
a 98 58 122 88
l 112 78 Open
l 112 98 Rename
l 112 118 Copy
l 112 138 Delete
b 244 30 44 62
- 266 30 266 54
- 244 54 288 54
s 266 30 22 24
t 266 116 right^button
t 160 164 Actions for exactly the thing you clicked

Overflow menu ?
b 12 14 296 34
l 24 35 Mail from Eva
s 134 19 58 24 Reply
s 198 19 66 24 Archive
a 272 19 30 24
O 280 31 2
O 287 31 2
O 294 31 2
m 288 34
a 172 56 130 84
l 186 76 Print
l 186 95 Mark unread
l 186 114 Forward
l 186 133 Delete
t 84 90 no room for^all the buttons
t 160 164 What does not fit waits behind the dots

Floating action button ?
f 100 4 120 140 Notes
z 110 32 100 14
z 110 54 100 14
z 110 76 100 14
z 110 98 60 14
z 110 120 60 14
O 200 122 14 +
>a 256 122 220 122
t 276 104 new note
t 46 62 list moves
> 46 100 46 72
t 160 164 The list moves, the round button stays on top

Faceted filters ?
f 6 4 132 140 900 shoes
l 16 38 Size
k 16 44 on
l 36 55 42  (80)
k 16 62 off
l 36 73 43  (64)
l 16 94 Color
k 16 100 on
l 36 111 red  (12)
k 16 118 off
l 36 129 blue  (31)
>a 142 74 164 74
f 170 4 144 140 12 left
b 182 32 56 46 shoe
b 246 32 56 46 shoe
b 182 88 56 46 shoe
b 246 88 56 46 shoe
t 160 156 Narrow by several properties at once,
t 160 172 with a count for each

Tree view ?
f 60 4 200 140 Files
l 76 40 v  Home
l 100 60 v  Photos
l 124 80 Italy
l 124 100 Birthday
l 100 120 >  Music
l 100 138 >  Work
-a 80 46 80 134
-a 80 56 94 56
-a 80 116 94 116
-a 80 134 94 134
-a 104 66 104 96
-a 104 76 118 76
-a 104 96 118 96
t 160 164 Folders in folders: each branch opens and closes

Truncation ?
f 6 8 148 126 before
b 18 32 124 48
l 26 52 How to bake
l 26 70 bread at home
l 26 96 without an oven
tr 80 120 falls out of the box
f 166 8 148 126 after
a 178 32 124 48
l 186 52 How to bake
l 186 70 bread at home ...
t 240 120 it fits
t 160 156 Too long for the box? Cut it
t 160 172 and add three dots

Alert banner ?
f 20 4 280 140 My bank
a 24 28 272 28 Card payments are down until 14:00   x
z 36 68 120 12
z 36 88 248 10
z 36 104 220 10
z 36 120 240 10
t 160 156 A wide strip on top tells everyone the news
t 160 172 and stays until it is over

List-detail view ?
f 10 4 300 140 Orders
b 18 28 100 24 Eva
s 18 56 100 24 Petr
b 18 84 100 24 Jana
b 18 112 100 24 Jan
>a 120 68 134 68
a 138 28 164 108
l 150 50 Petr, order 212
l 150 74 2 lamps
l 150 92 1 table
l 150 116 Total: 4,300
t 160 164 Pick one at the left, read it at the right

Split button ?
s 80 20 104 32 Save
s 188 20 32 32 v
m 206 40
a 80 62 140 72
l 94 82 Save as copy
l 94 102 Save as PDF
l 94 122 Save as template
t 38 40 one click^saves
t 270 40 more ways^to save
t 160 164 One button in two parts

Scrim ?
z 20 6 280 136
l 34 28 My photos
- 34 40 280 40
- 34 62 280 62
- 34 84 280 84
- 34 106 280 106
- 34 128 280 128
b 92 42 136 66
t 160 66 Delete photo?
s 102 78 54 22 Yes
b 164 78 54 22 No
>a 270 114 246 96
t 262 126 dimmed
t 160 156 A dark layer covers the page,
t 160 172 so you look only at the window

Typography ?
a 80 40 160 50 Good morning
t 60 18 which font
> 76 24 108 48
t 250 18 how big
> 240 24 216 48
t 56 122 how bold
> 74 108 106 82
t 250 122 how much space
> 238 108 212 82
t 160 156 Not what the words say,
t 160 172 but how the letters look

Opacity ?
- 12 46 96 46
- 12 60 96 60
- 12 74 96 74
- 12 88 96 88
- 12 102 96 102
s 26 38 56 72 100 %
- 118 46 202 46
- 118 60 202 60
- 118 74 202 74
- 118 88 202 88
- 118 102 202 102
a 132 38 56 72
- 118 46 202 46
- 118 60 202 60
- 118 74 202 74
- 118 88 202 88
- 118 102 202 102
t 160 28 50 %
- 224 46 308 46
- 224 60 308 60
- 224 74 308 74
- 224 88 308 88
- 224 102 308 102
g 238 38 56 72
- 224 46 308 46
- 224 60 308 60
- 224 74 308 74
- 224 88 308 88
- 224 102 308 102
t 266 28 10 %
t 54 132 hides all
t 160 132 half
t 266 132 almost gone
t 160 164 How much does the box hide the lines behind it?

Flat design ?
f 8 8 140 126 2010
z 38 50 88 58
b 32 42 88 58
- 32 46 76 76
- 76 76 120 46
- 38 92 114 92
- 38 88 114 88
- 38 84 114 84
t 78 124 shadow, shine
>a 152 72 170 72
f 174 8 138 126 2013
a 200 42 88 58
-a 200 46 244 76
-a 244 76 288 46
t 244 124 plain color
t 160 156 No shadow, no shine, no depth:
t 160 172 only simple shapes

Fade-in ?
g 10 40 64 60
z 90 40 64 60
a 170 40 64 60
s 250 40 64 60 photo
t 42 120 0 ms
t 122 120 100 ms
t 202 120 200 ms
t 282 120 300 ms
> 40 24 284 24
t 160 164 Not suddenly there, but slowly more visible

Symmetry ?
b 70 60 60 72
b 190 60 60 72
a 130 40 60 92
- 130 40 160 12
- 160 12 190 40
z 84 76 14 18
z 104 76 14 18
z 202 76 14 18
z 222 76 14 18
z 84 106 34 12
z 202 106 34 12
-a 160 4 160 144
t 34 90 left
t 286 90 right
t 160 164 Fold it in the middle: both halves match

Pastel colors ?
s 14 26 80 44 strong^blue
t 108 52 +
b 122 26 80 44 much^white
t 216 52 =
a 230 26 80 44 soft^blue
T 40 82 80,80,80 red,green,purple|becomes,becomes,becomes|baby pink,mint,lavender
t 160 164 Pale and soft, like ice cream or a baby room

Hex code ?
t 160 28 #  1E  90  FF
>a 142 36 74 58
>a 162 36 160 58
>a 184 36 246 58
b 34 62 80 40 red^30
b 120 62 80 40 green^144
b 206 62 80 40 blue^255
s 100 114 120 26 this blue
t 160 164 Six signs name one exact color on the screen

Display font ?
-a 62 18 98 18
-a 62 22 98 22
-a 84 22 84 66
-a 84 66 76 76
-a 76 76 62 76
-a 62 76 54 64
-a 80 22 80 64
-a 80 64 74 72
-a 74 72 64 72
-a 108 76 130 18
-a 130 18 152 76
-a 114 76 130 32
-a 130 32 146 76
-a 120 58 140 58
-a 164 18 204 18
-a 204 18 168 76
-a 168 76 206 76
-a 164 22 198 22
-a 198 22 162 80
-a 162 80 206 80
-a 220 18 260 18
-a 260 18 224 76
-a 224 76 262 76
-a 220 22 254 22
-a 254 22 218 80
-a 218 80 262 80
t 176 106 Friday 8 pm, Old Mill, entry free
t 32 50 title
t 40 106 details
t 160 156 Big letters with character, made for the title.
t 160 172 Never for a long text

Full-bleed image ?
b 20 10 120 122
a 38 26 84 56
O 98 44 8
-a 40 68 67.4 51.2
-a 67.4 51.2 84.2 68
-a 84.2 68 96.8 59.6
-a 96.8 59.6 120 68
z 38 94 84 8
z 38 110 60 8
t 80 146 with margins
b 180 10 120 122
a 180 10 120 82
O 276 28 8
-a 182 78 222 46.9
-a 222 46.9 246 71.5
-a 246 71.5 264 59.2
-a 264 59.2 298 78
z 196 104 88 8
z 196 118 60 6
t 240 146 to every edge
t 160 164 The photo touches the edges, no border left

Masonry layout ?
a 50 8 66 56
b 50 70 66 30
b 50 106 66 34
b 126 8 66 30
a 126 44 66 62
b 126 112 66 28
b 202 8 66 44
b 202 58 66 26
a 202 90 66 50
t 160 156 Tall and short photos fill the columns
t 160 172 without holes, like stones in a wall

Analogous colors ?
o 90 20 12
o 118 27.5 12
O 138.5 48 12
O 146 76 12
O 138.5 104 12
o 118 124.5 12
o 90 132 12
o 62 124.5 12
o 41.5 104 12
o 34 76 12
o 41.5 48 12
o 62 27.5 12
> 194 48 156 48
> 194 76 164 76
> 194 104 156 104
l 200 52 blue
l 200 80 blue-green
l 200 108 green
t 90 80 color^wheel
t 160 164 Three neighbors on the wheel: calm together

Semantic colors ?
T 30 10 80,180 color,always means|!red,!error: payment failed|yellow,warning: almost full|*green,*success: saved|blue,info: new version
t 160 156 The color is not decoration.
t 160 172 It always carries the same message

Scroll-triggered animation ?
f 20 4 120 140 the screen
z 32 30 96 24
z 32 62 96 24
a 32 104 96 32
>a 80 100 80 90
t 230 120 this card comes into view^and starts to move
> 264 26 264 74
t 218 48 you move^down
t 160 164 It waits until you reach it

Gutter ?
f 14 22 292 110
z 24 46 72 78
z 124 46 72 78
z 224 46 72 78
a 98 46 24 78
a 198 46 24 78
t 110 14 24 px
t 210 14 24 px
>a 110 18 110 44
>a 210 18 210 44
t 60 40 text
t 160 40 text
t 260 40 text
t 160 164 The empty strip between the columns

F-pattern ?
f 70 4 180 140
z 82 16 156 8
z 82 32 140 8
z 82 54 156 8
z 82 70 120 8
z 82 92 150 8
z 82 108 130 8
z 82 124 146 8
>a 82 20 238 20
>a 82 58 180 58
>a 78 16 78 138
t 282 24 1. all
t 282 62 2. half
t 36 100 3.^only the^start
t 160 164 The way your eyes run over a long text

Swiss style ?
b 90 4 140 140
- 124 4 124 90
- 158 4 158 90
- 192 4 192 90
O 190 50 32
l 98 104 concert
l 98 119 12 may
l 98 134 zurich
t 42 30 strict grid
t 40 112 text left
t 40 128 plain font
t 274 112 much^empty^space
t 160 164 A poster from the 1950s: order, no decoration

Vertical rhythm ?
- 40 14 230 14
- 40 30 230 30
- 40 46 230 46
- 40 62 230 62
- 40 78 230 78
- 40 94 230 94
- 40 110 230 110
- 40 126 230 126
- 40 142 230 142
l 50 28 Title
l 50 60 The first line of text
l 50 76 stands on a line,
l 50 92 the second one too
z 50 111 150 30
-a 246 30 246 46
-a 246 62 246 78
-a 246 94 246 110
t 278 42 24
t 278 74 24
t 278 106 24
t 160 156 Every line and space uses the same step,
t 160 172 from top to bottom

Tabular figures ?
f 8 8 144 126 before
l 30 50 11111
l 30 76 88888
f 168 8 144 126 after
a 182 36 22 24 1
a 206 36 22 24 1
a 230 36 22 24 1
a 254 36 22 24 1
a 278 36 22 24 1
a 182 66 22 24 8
a 206 66 22 24 8
a 230 66 22 24 8
a 254 66 22 24 8
a 278 66 22 24 8
t 80 116 columns drift
t 240 116 digits line up
t 160 164 The thin 1 gets as much room as the wide 8

Optical alignment ?
o 84 68 42
-a 66 46 102 68
-a 102 68 66 90
-a 66 90 66 46
o 236 68 42
-a 224 46 260 68
-a 260 68 224 90
-a 224 90 224 46
- 84 16 84 120
- 236 16 236 120
tr 84 136 exact middle: looks wrong
t 236 136 moved right: looks good
>a 126 68 188 68
t 160 164 Trust the eye, not the ruler

DOM ?
f 8 4 116 128 HTML file
l 18 44 <body>
l 28 62 <h1>Menu</h1>
l 28 80 <ul>
l 38 98 <li>Tea</li>
l 18 118 </ul></body>
>a 128 68 150 68
a 200 4 56 22 body
-a 220 26 188 42
-a 236 26 268 42
a 164 42 48 22 h1
a 244 42 48 22 ul
-a 188 64 188 80
-a 268 64 268 80
b 162 80 52 22 Menu
a 244 80 48 22 li
-a 268 102 268 118
b 244 118 48 22 Tea
t 160 160 The browser grows a live tree from the text.
t 160 176 Scripts change the tree, not the file

CSS selector ?
a 14 18 56 28 .price
b 74 18 110 28 { color: red }
>a 42 50 42 76
t 116 68 who gets the color?
b 14 82 88 52
t 58 102 Tea
r 32 108 52 20 40
b 116 82 88 52
t 160 102 Cake
r 134 108 52 20 75
b 218 82 88 52
t 262 102 Soup
r 236 108 52 20 90
t 160 156 The blue part points at the elements.
t 160 173 The rest says what happens to them

Box model ?
g 40 4 240 132
t 160 18 margin
b 66 24 188 92
t 160 38 border 5
a 74 44 172 64
t 160 58 padding 20
b 104 64 112 26 text 200
t 160 134 5 + 20 + 200 + 20 + 5 = 250
t 160 158 Every element is layers around the content.
t 160 175 All of them take up room

Event handler ?
s 14 34 70 32 Buy
m 62 54
>a 90 50 124 50 click
a 128 14 180 74 function addToBasket()^{ count = count + 1 }
> 218 92 218 108
b 168 112 100 28 Basket (1)
t 76 104 waits quietly^until then
t 160 158 Your code sleeps beside the button
t 160 175 and runs only when something happens

Viewport ?
b 100 4 120 136
z 112 12 96 6
z 112 24 80 6
a 92 38 136 56
z 112 46 96 8
z 112 60 96 8
z 112 74 60 8
z 112 102 96 6
z 112 114 96 6
z 112 126 70 6
t 48 60 you see^this now
t 272 22 scrolled^away
t 272 112 still^to come
t 160 158 The page is long. The blue part is
t 160 175 all that fits in the window at once

Browser developer tools ?
f 8 2 304 140 shop.cz
s 24 44 82 28 Buy now
-a 118 24 118 140
a 124 26 64 20 Elements
b 191 26 56 20 Console
b 250 26 58 20 Network
l 134 64 <button class="buy">
l 134 84 color: white
l 134 102 width: 82 px
r 132 112 172 22 1 error: photo not found
t 64 100 the page
t 160 160 Press F12 and look under the skin of a page

Favicon ?
b 8 24 304 110
b 18 6 112 26
O 32 19 7 B
l 46 23 Eva's Bakery
b 134 6 76 26
o 148 19 6
l 160 23 News
b 214 6 76 26
o 228 19 6
l 240 23 Mail
b 20 42 280 22 https://evasbakery.cz
z 20 76 130 46
z 164 76 136 10
z 164 94 100 10
t 160 156 16 x 16 dots in the tab:
t 160 173 enough for one letter, not for a full logo

Hot reload ?
f 6 4 128 98 Editor
l 16 46 color: blue
a 14 56 112 22 color: green
t 70 96 Ctrl + S
>a 138 54 178 54 0.3 s
f 182 4 132 98 Running app
b 194 28 108 24 Name: Eva
a 194 62 108 26 Green button
t 160 128 The name you typed is still there
t 160 156 Save the file and the open app changes.
t 160 173 No restart, no clicking through again

Conditional rendering ?
b 110 4 100 28 logged in?
> 132 36 76 54
>a 188 36 244 54
t 84 38 no
t 238 38 yes
f 10 58 136 74 Shop
s 40 92 76 26 Log in
f 174 58 136 74 Shop
l 186 108 Hi Eva
a 236 92 66 26 Log out
t 160 156 One place on the page, two possible pieces.
t 160 173 The data decides which one is drawn

Derived state ?
T 8 10 66,34,44 stored,pcs,price|shirt,2,300|cap,1,150
>a 156 44 186 44
a 190 10 122 24 total: 750
a 190 40 122 24 items: 3
a 190 70 122 24 free shipping: no
t 80 96 the only thing saved
t 250 122 counted fresh^every time
t 160 156 If you can count it, do not store it.
t 160 173 Then the two can never disagree

Key prop ?
t 70 14 before
t 250 14 Tea deleted
a 10 22 40 28 id 7
b 50 22 80 28 Milk
a 10 56 40 28 id 8
b 50 56 80 28 Tea
a 10 90 40 28 id 9
b 50 90 80 28 Bread
a 190 22 40 28 id 7
b 230 22 80 28 Milk
a 190 56 40 28 id 9
b 230 56 80 28 Bread
> 134 36 186 36
>a 134 104 186 72
t 160 142 Row 3 is now row 2, but still id 9
t 160 164 The label belongs to the item, not to its place

Responsive images ?
f 8 4 100 134 One photo
b 18 28 80 24 400 px
b 18 62 80 24 800 px
b 18 96 80 24 1600 px
>a 102 40 164 28
>a 102 74 164 72
>a 102 108 164 116
a 170 12 20 32
a 170 54 42 34
a 170 98 66 38
l 200 32 phone: 40 KB
l 222 75 tablet: 120 KB
l 244 113 laptop:
l 244 129 400 KB
t 160 158 The same picture in several files.
t 160 175 Each device takes only what it needs

Prefetching ?
b 8 8 112 60
z 18 18 92 6
z 18 30 70 6
l 18 58 Next page
m 80 52
t 64 84 still reading
>a 124 38 186 38 early
a 190 8 122 60 Page 2 is^loaded and waits
- 14 110 306 110
O 60 110 5
O 150 110 5
O 230 110 5
t 60 130 points at link
t 150 130 data is here
t 232 130 click: 0 s
t 160 156 Get the next thing before
t 160 173 the person asks for it

Focus trap ?
z 10 8 300 128
b 70 20 180 104
t 160 40 Delete this file?
b 84 72 66 28 Cancel
a 170 72 66 28 Delete
>a 152 80 168 80
-a 203 102 203 114
-a 203 114 117 114
>a 117 114 117 102
r 14 58 44 24 link
-r 68 62 60 78
-r 60 62 68 78
t 160 156 Tab, Tab, Tab: round and round in the window.
t 160 173 Only Escape or a button lets you out

Pseudo-class ?
b 10 10 30 26 a
b 10 56 30 26 li
a 40 10 80 26 :hover
a 40 56 80 26 :first-child
b 190 6 50 28 Home
s 246 6 60 28 Shop
m 286 22
a 190 52 116 22 Milk
b 190 74 116 22 Tea
b 190 96 116 22 Bread
>a 126 23 184 23
>a 126 69 184 64
t 66 116 nobody added^a class
t 160 156 After one colon: only while it is pointed at,
t 160 173 or only if it stands first

Global store ?
C 112 40 96 56 basket: 3^user: Eva
b 8 8 76 30 Header
b 236 8 76 30 Product
b 8 100 76 30 Checkout
b 236 100 76 30 Profile
>a 110 52 88 32
>a 210 52 232 32
>a 110 86 88 106
>a 210 86 232 106
t 160 24 one for all
t 160 156 Nobody passes the data from hand to hand.
t 160 173 Every part looks in the same place

Stale closure ?
f 8 4 134 112 Timer, made at 0
a 20 30 110 28 count = 0
l 20 80 every second:
l 20 98 show count + 1
T 170 8 50,44,44 second,real,timer|1,1,1|2,2,!1|3,3,!1|4,4,!1
t 160 136 It remembers the number from its first day
t 160 158 The function carries an old photo
t 160 175 of the value and never looks again

Render-blocking resource ?
t 38 24 HTML
z 72 14 40 14
t 38 50 big.css
r 112 38 130 18 must arrive first
t 38 76 page
a 242 64 66 18 visible
- 72 96 308 96
- 72 92 72 100
- 242 92 242 100
t 72 114 0 s
t 242 114 2.1 s
-r 112 100 242 100
tr 160 130 the screen stays white
t 160 156 One file stands in the doorway,
t 160 173 and nothing can be shown until it is through

Islands architecture ?
b 70 4 180 134
z 82 14 100 8
a 192 10 50 22 search
z 82 42 156 7
z 82 54 156 7
z 82 66 156 7
z 82 78 90 7
a 82 94 156 34 comments
t 34 52 plain^HTML,^no script
t 285 20 script^4 KB
t 285 108 script^20 KB
t 160 158 A quiet sea of text.
t 160 175 Only the blue pieces are alive

Long press ?
t 60 14 0.1 s
b 20 24 80 60
z 28 32 64 44
O 60 56 8
t 60 104 opens it
t 200 14 0.5 s
b 150 24 80 60
z 158 32 64 44
o 190 56 15
O 190 56 8
>a 234 54 250 54
a 254 20 60 70 Share^Copy^Delete
t 200 104 opens a menu
t 160 150 Same finger, same place.
t 160 168 Keep it down and something else happens

Virtual keyboard ?
b 96 4 128 138
z 106 12 70 14
a 106 48 108 20 Hello Ev
g 98 76 124 64
a 102 80 16 16 q
a 122 80 16 16 w
a 142 80 16 16 e
a 162 80 16 16 r
a 182 80 16 16 t
a 202 80 16 16 z
a 112 100 16 16 a
a 132 100 16 16 s
a 152 100 16 16 d
a 172 100 16 16 f
a 192 100 16 16 g
a 124 120 72 16
r 6 90 72 30 Send?
>r 80 105 94 105
t 270 100 half the^screen^is gone
t 160 158 It slides up when you tap a field.
t 160 175 Check what it hides

Emulator ?
b 30 6 180 112
z 38 14 80 6
z 38 28 80 6
z 38 42 66 6
a 146 12 48 98
t 170 34 9:41
s 152 54 36 20 Play
m 176 66
z 38 60 80 46
- 14 124 226 124
- 30 118 14 124
- 210 118 226 124
t 268 40 a phone^made of^software
>a 240 48 200 48
t 160 152 No phone on the desk.
t 160 170 The computer plays one in a window

Screen orientation ?
a 40 8 62 112
z 48 18 46 30
z 48 56 46 6
z 48 68 46 6
z 48 80 30 6
>a 116 64 158 64 turn
a 172 32 124 66
z 180 42 50 46
z 238 42 48 6
z 238 54 48 6
z 238 66 30 6
t 71 134 upright
t 234 116 on its side
t 160 158 The same phone, tall or wide.
t 160 175 The layout must fit both

Home screen widget ?
b 100 2 120 140
a 108 12 104 50 Bus 12^at 14:20
b 108 72 22 22
b 134 72 22 22
b 160 72 22 22
b 186 72 22 22
b 108 102 22 22
b 134 102 22 22
b 160 102 22 22
b 186 102 22 22
>a 72 36 102 36
t 38 36 no tap^needed
t 268 96 usual icons:^tap to open
t 160 158 A small piece of the app lives among the icons
t 160 175 and shows the news by itself

Geolocation ?
b 90 4 220 134
- 90 50 310 40
- 90 100 310 112
- 160 4 150 138
- 240 4 252 138
o 196 74 22
O 196 74 6
b 262 58 42 24 shop
~ 206 74 258 71
t 44 24 satellites
t 44 48 Wi-Fi
t 44 72 masts
>a 74 46 170 70
t 44 104 50.087 N^14.421 E
t 160 158 Where on earth is this phone?
t 160 175 Now the app knows what is near

App store review ?
b 8 34 72 44 Version^2.0
> 84 56 104 56
f 108 4 108 112 Store checks
k 118 32 on
l 138 43 opens
k 118 56 on
l 138 67 test login
k 118 80 off
l 138 91 no crash
> 220 40 236 30
>r 220 84 236 92
b 240 12 72 32 Download
r 240 74 72 40 Fix it,^send again
t 160 140 often a day, sometimes a week
t 160 164 Apple or Google looks before anyone can install

Share sheet ?
b 94 2 132 140
z 104 10 112 44
a 96 60 128 80
O 116 80 10 E
O 146 80 10 J
O 176 80 10 P
O 206 80 10 +
b 102 98 36 18 Mail
b 142 98 36 18 Chat
b 182 98 36 18 Print
l 104 132 Copy link
t 42 32 your photo
> 78 28 92 28
t 46 94 who gets it,^and how?
t 272 94 drawn by^the phone,^not by you
t 160 168 One panel to send anything to anyone

Code signing ?
b 10 14 70 44 app 2.0
> 84 36 102 36
a 106 14 84 44 seal:^Eva's key
> 194 36 226 36
b 230 20 82 32 installs
r 10 78 70 44 app 2.0^+ virus
> 84 100 102 100
r 106 78 84 44 seal is^broken
>r 194 100 226 100
r 230 84 82 32 refused
t 160 154 Proves who made the app
t 160 172 and that nobody touched it on the way

WebView ?
b 86 2 148 138
s 88 4 144 24 Bank app
a 92 32 136 82
l 100 50 <h1>Help</h1>
z 100 60 118 6
z 100 72 118 6
z 100 84 80 6
b 92 118 66 18 Home
b 162 118 66 18 Pay
t 40 72 from^the web
>a 68 68 88 68
t 278 24 from^the app
t 278 122 from^the app
t 160 158 A web page behind a hole in the app,
t 160 175 with no address bar

Navigation stack ?
b 20 92 90 26 Home
b 20 62 90 26 Shoes
a 20 32 90 26 Red shoe
t 65 18 on screen
>a 120 45 196 45 Back
b 206 92 90 26 Home
a 206 62 90 26 Shoes
g 206 32 90 26 gone
t 251 18 on screen: Shoes
t 160 146 Every new screen lies on top of the others.
t 160 164 Back takes only the top one away

Density-independent pixel ?
t 80 14 160 dots per inch
t 240 14 480 dots per inch
a 40 26 80 44 48 units
a 200 26 80 44 48 units
t 80 88 = 48 dots
t 240 88 = 144 dots
- 40 100 40 110
- 60 100 60 110
- 80 100 80 110
- 100 100 100 110
- 120 100 120 110
- 200 100 200 110
- 206.7 100 206.7 110
- 213.3 100 213.3 110
- 220 100 220 110
- 226.7 100 226.7 110
- 233.3 100 233.3 110
- 240 100 240 110
- 246.7 100 246.7 110
- 253.3 100 253.3 110
- 260 100 260 110
- 266.7 100 266.7 110
- 273.3 100 273.3 110
- 280 100 280 110
t 160 136 Finer screen, three times as many dots
t 160 158 You write one number, and the button
t 160 175 is the same size under every finger

Over-the-air update ?
b 8 46 70 40 Text fixed
b 116 6 88 34 Store: days
~ 80 56 114 32
~ 206 32 240 56
b 244 34 60 88
a 250 54 48 40 1.0.1
>a 82 76 240 76 minutes
t 160 112 only scripts and pictures
t 160 156 The fix flies straight to the phone,
t 160 173 around the store

Forced update ?
b 20 4 104 134
t 72 34 Version 3.1^is too old
s 32 66 80 28 Get 4.2
t 72 120 no "Later"
T 160 14 70,76 version,may enter|3.1,!no|4.1,!no|4.2,*yes|4.3,*yes
t 233 138 limit: 4.2, from server
t 160 160 The old app is a closed door
t 160 176 with one button

Geofencing ?
o 176 68 56
b 156 56 40 24 shop
~ 176 80 176 122
t 202 98 200 m
O 40 100 6
>a 48 97 120 74
O 126 72 5
a 238 8 76 38 Buy milk!
>a 134 62 234 32
t 40 122 you walk
t 160 154 An invisible line on the map.
t 160 172 Step over it and something happens

App not responding ?
b 20 4 110 134
z 30 12 90 8
z 30 26 60 8
r 26 44 98 86 Shop is stuck^^Close^Wait
t 230 14 main thread
r 160 22 140 26 reads a file: 6 s
O 180 66 5
O 200 66 5
O 220 66 5
t 230 88 3 taps wait in line
tr 230 112 5 s without an answer
t 160 158 It did not crash. It is too busy
t 160 175 to notice your finger

Process death ?
b 8 10 80 62 Name: Eva^Street: Du
> 92 40 114 40
b 118 10 84 62 you answer^a call
> 206 40 228 40
r 232 10 80 62 Name:^Street:
r 100 92 120 34 memory is full:^app removed
-r 160 90 160 74
t 160 150 The system quietly ends a waiting app.
t 160 168 What you did not save is gone

Deferred deep link ?
a 6 30 66 44 Look:^goulash!
> 76 52 88 52
b 92 30 60 44 Store:^install
> 156 52 168 52
b 172 30 60 44 First^start
>a 236 52 248 52
a 252 30 62 44 Goulash^recipe
~ 39 78 39 104
~ 39 104 283 104
~ 283 104 283 78
t 160 120 the target is remembered
t 160 152 You did not have the app yet,
t 160 170 and still you land on the right page

Certificate pinning ?
f 8 10 94 106 App
t 55 54 knows only
a 20 66 70 30 key 7F3A
b 220 10 92 40 Our server^key 7F3A
r 220 76 92 40 False server^key 90C1
>a 106 54 216 32
-r 106 88 160 92
-r 156 84 168 100
-r 168 84 156 100
t 160 66 same: talk
tr 160 122 other: hang up
t 160 154 Its papers look valid, but the app
t 160 172 trusts one known key and nobody else

Test case ?
f 40 8 240 122 Card 12: discount code
l 54 50 Put in:
l 120 50 cart 500, code SUMMER
l 54 74 Do:
l 120 74 click Apply
a 50 88 220 32 Must show: total 400 CZK
t 160 154 One card: what goes in, what you do,
t 160 171 and the exact result that must come out

Assertion ?
f 20 6 280 98 test of the cart
l 36 44 cart.add(book, 50)
l 36 62 cart.add(pen, 50)
a 28 72 264 24 total must be == 100
a 40 116 110 24 100: green
r 170 116 110 24 90: red, stop
t 160 166 The line that says what must be true

Debugging ?
T 14 8 110,70,100 step,price,right?|start,100,yes|discount,90,yes|!discount,!81,!no: twice|~sum,~81,~wrong
>a 316 85 298 85
t 160 142 The sum is wrong. Look at each step
t 160 159 until you see where it breaks, then repair it

Happy path ?
a 8 30 62 40 order
>a 70 50 90 50
a 92 30 62 40 pay
>a 154 50 174 50
a 176 30 62 40 send
>a 238 50 258 50
a 260 30 52 40 done
~ 39 70 39 96
~ 123 70 123 96
~ 207 70 207 96
g 4 98 74 36 sold out
g 84 98 78 36 card^refused
g 170 98 76 36 wrong^address
t 160 18 everything goes right
t 160 160 The blue route: no errors, no surprises

Hotfix ?
- 14 100 306 100
b 8 82 66 36 1 May^release
b 246 82 66 36 1 June^release
r 80 12 112 38 today 12:00^nobody can pay
>r 104 50 104 98
>a 104 100 150 100
a 152 82 80 36 12:40^1 line live
t 160 150 Too urgent for the next release:
t 160 167 one small repair goes out alone

Workaround ?
b 6 72 52 36 you
b 262 72 52 36 goal
- 58 90 126 90
r 128 70 64 40 hole in^the road
~ 192 90 260 90
-a 76 90 108 32
-a 108 32 212 32
>a 212 32 250 84
t 160 24 another way for today
t 160 146 You arrive, but the hole is still there.
t 160 163 Somebody must repair it later

Acceptance test ?
o 40 40 10
- 40 50 40 84
- 40 60 62 54
- 40 84 28 108
- 40 84 52 108
t 40 126 the client
f 84 6 226 122 Is it what we agreed?
k 98 34 on
l 120 46 prints an invoice
k 98 58 on
l 120 70 finds an old order
a 98 86 198 32 I sign and take it over
t 160 156 Not the developer but the customer
t 160 173 tries it and says yes or no

Throughput ?
o 14 70 7
o 34 70 7
o 54 70 7
> 66 70 84 70
b 86 40 80 60 oven
>a 166 70 188 70
O 200 70 7
O 220 70 7
O 240 70 7
O 260 70 7
O 280 70 7
t 240 48 240 rolls an hour
t 126 120 one roll: 15 minutes
t 160 150 Do not time one roll.
t 160 167 Count how many come out in an hour

Performance budget ?
b 14 50 156 40 page now: 130 KB
r 170 50 108 40
tr 270 108 chat: +90 KB
-a 218 28 218 104
t 218 20 limit 170 KB
t 120 108 only 40 KB left
t 160 152 A fixed amount of weight for the page:
t 160 169 too much means something must go

Boundary value analysis ?
t 160 18 allowed: 1 to 99
- 14 70 306 70
-a 78 36 78 104
-a 242 36 242 104
o 52 70 15 0
O 104 70 15 1
t 160 62 2 ... 98
O 216 70 15 99
o 268 70 15 100
t 40 118 refused
t 104 118 good
t 216 118 good
t 280 118 refused
t 160 150 Errors live at the edge, so try the last
t 160 167 good number and the first bad one

Big O notation ?
- 40 124 300 124
- 40 124 40 12
-r 40 124 80 113
-r 80 113 110 91
-r 110 91 140 57
-r 140 57 168 15
- 40 124 256 60
-a 40 124 60 112
-a 60 112 100 104
-a 100 104 160 99
-a 160 99 256 95
tr 206 24 O(n²)
t 280 64 O(n)
t 286 98 O(log n)
t 18 70 work
t 170 140 amount of data
t 160 166 How fast does the work grow with the data?

Bug triage ?
b 8 44 70 22
b 14 58 70 22
b 18 72 76 22 40 reports
> 98 72 136 32
> 98 82 136 80
> 98 92 136 122
r 138 12 172 36 NOW: orders get lost^900 users
a 138 60 172 36 LATER: wrong icon^12 users
g 138 108 172 32 CLOSE: 1 old browser
t 160 164 Sort by harm, not by who shouts loudest

Distributed tracing ?
t 160 16 one click, request 7f3a: 3.2 seconds
l 8 42 web
a 80 28 220 20 3.2 s
l 8 66 cart
b 84 52 8 20
l 8 90 stock
r 94 76 199 20 2.9 s
l 8 114 mail
b 293 100 6 20
t 160 146 One request goes through four services.
t 160 163 You see where it waited

Release candidate ?
b 6 40 64 40 beta
> 70 60 92 60
a 94 34 90 52 2.4.0^almost final
> 184 48 218 28
> 184 72 218 100
b 220 8 92 36 5 days calm:^it is 2.4.0
r 220 84 92 36 bad error:^fix, try again
t 139 104 no new features
t 160 150 If nobody finds a serious error,
t 160 167 exactly this one becomes the final version

Exploratory testing ?
f 8 6 160 126 calendar app
z 18 32 40 20
z 74 32 40 20
z 126 32 34 20
z 18 98 60 20
z 104 98 50 20
-a 36 44 92 88
-a 92 88 142 44
-a 142 44 48 84
-a 48 84 128 108
m 128 104
f 180 6 132 126 my notes
l 188 44 turned phone: ok
l 188 66 2x Back: strange
a 186 78 120 40 go deeper^here
t 160 156 No script. What you find
t 160 173 decides what you try next

Property-based testing ?
a 30 6 260 28 Rule: sort twice = sort once
T 60 44 120,80 random list,holds?|3 1 2,yes|(empty),yes|7 7 -4 0,yes
t 160 146 ... and 497 more, invented by the tool
t 160 168 You write one rule, not single examples

Mutation testing ?
b 10 12 126 34 if age >= 18
>r 136 29 180 29
r 182 12 126 34 if age > 18
t 158 62 broken on purpose
t 160 86 Do the tests notice?
a 24 96 84 26 test 1: ok
a 118 96 84 26 test 2: ok
a 212 96 84 26 test 3: ok
t 160 148 All still green? That is bad news:
t 160 165 a test is missing

Chaos engineering ?
t 160 16 Tuesday 10:00, planned
b 20 60 76 44 server 1
r 122 60 76 44 server 2^OFF
b 224 60 76 44 server 3
>a 160 24 160 58
t 226 42 we pull this plug
t 160 124 errors: 0.2 %, shop still open
t 160 150 Break it yourself while all are watching,
t 160 167 before it breaks alone at night

API key ?
b 8 42 74 50 your^script
>a 82 67 198 67
a 92 28 96 26 9f2c-71ab-...
b 200 28 112 78 weather service^this is Eva's^account:^3 calls to pay
t 140 88 with each request
t 160 140 A long secret text tells the service
t 160 157 which account is calling

Firewall ?
a 140 8 40 26
a 140 36 40 26
a 140 92 40 26
a 140 120 40 20
> 20 77 230 77
t 60 70 web visit
b 234 54 78 46 server
>r 20 27 136 27
t 68 16 unknown program
>r 20 106 136 106
t 68 124 stranger's login
t 160 164 Only the traffic you permit gets through

Malware ?
f 6 6 98 124 1
r 14 34 82 40 Your files^are locked.
s 14 84 82 34 Pay 5,000
f 111 6 98 124 2
b 119 34 82 26 password
g 119 66 82 22 ********
>r 160 92 160 108
tr 160 119 to a stranger
f 216 6 98 124 3
o 265 56 18
O 265 56 7
tr 265 92 watches your^screen all day
t 160 152 Many kinds, one word:
t 160 170 programs made to harm you

Ransomware ?
f 10 6 300 126 office computer
g 22 32 60 26 x9#k2
g 22 64 60 26 q!7fz
g 22 96 60 26 0p$vv
r 96 32 202 90 Your files are locked.^Pay 500 EUR^to open them.^47:59:12 left
t 160 154 The files are still there,
t 160 171 but only the criminal has the key

Password manager ?
b 6 48 84 44 one long^sentence
>a 90 70 116 70
T 120 14 60,130 site,opens with|bank,*Kt7!vQ2x9pLm|shop,*w4#Zr8nBe1Tu|mail,*Hy6&cD3sGa5J|school,*Pe9?mX7fRk2W
t 48 112 you know this
t 160 148 You remember one. The app invents
t 160 165 and keeps a different one for each site

Allowlist ?
a 110 10 100 84 Permitted:^jpg^png^pdf
b 6 14 74 26 cat.jpg
>a 80 27 108 27
>a 210 27 244 27
b 246 14 64 26 inside
r 6 48 74 26 run.exe
>r 80 61 106 61
r 6 82 74 26 new.xyz
>r 80 88 106 80
t 160 130 Nobody forbade xyz.
t 160 148 It is simply not on the list,
t 160 165 so it stays out

Security patch ?
f 8 6 144 118 Monday
b 28 36 104 76
o 80 74 14
>r 14 74 72 74
f 168 6 144 118 Tuesday
b 188 36 104 76
a 218 54 44 40
-a 213 62 223 62
-a 213 74 223 74
-a 213 86 223 86
-a 257 62 267 62
-a 257 74 267 74
-a 257 86 267 86
>r 172 74 210 74
t 160 150 The maker found a hole in the program
t 160 167 and sends a small update that closes it

CAPTCHA ?
f 70 4 180 130 Click all the cats
b 84 28 46 28 cat
b 137 28 46 28 dog
b 190 28 46 28 cat
b 84 62 46 28 bus
b 137 62 46 28 cat
b 190 62 46 28 tree
k 84 104 on
l 106 116 I am not a machine
m 124 48
t 160 156 Easy for people, hard for programs
t 160 173 that fill in forms

Denial-of-service attack ?
b 226 30 86 70 shop^server^too busy
o 212 40 6
o 212 56 6
o 212 72 6
o 212 88 6
o 196 48 6
o 196 64 6
o 196 80 6
o 180 40 6
o 180 56 6
o 180 72 6
o 180 88 6
>r 110 64 168 64
tr 130 22 10,000 useless requests a second
a 8 48 96 34 real customer
t 56 104 no way in
t 160 146 Nothing is stolen. The door is only
t 160 163 so full that nobody else gets in

Man-in-the-middle attack ?
b 6 30 60 40 Eva
b 254 30 60 40 bank
> 66 50 124 50
r 126 26 68 48 stranger^reads all
>r 194 50 252 50
b 40 88 100 36 pay 500^to Jan
r 180 88 100 36 pay 500^to stranger
> 140 106 178 106
t 160 148 Eva and the bank think
t 160 165 they are talking directly

Privilege escalation ?
b 20 104 80 28 guest
b 110 76 80 56 user
a 200 20 104 112 administrator
o 140 48 8
- 140 56 140 74
>r 150 50 206 14
tr 70 34 nobody allowed it
t 160 156 A normal user finds a way
t 160 173 to rights that were never given

Supply chain attack ?
r 6 14 74 34 attacker
>r 80 31 206 31
b 226 14 88 34 your app^door locked
-r 212 20 212 42
>r 43 48 43 88
b 6 90 100 38 library^you trust
>r 106 109 262 51
t 200 112 normal update,
t 200 127 hidden code inside
t 160 156 The front door holds. The harm comes in
t 160 173 with a delivery from somebody you trust

Zero-day ?
- 14 80 306 80
O 40 80 6
O 176 80 6
O 270 80 6
t 44 45 thieves find
t 44 60 the hole
t 176 45 the maker
t 176 60 hears of it
t 270 60 update
r 40 92 230 26 attacks, and no repair exists
t 160 150 The maker had no time at all to prepare,
t 160 167 because the attackers knew it first

Output encoding ?
T 30 8 80,100,80 typed,sent,reader sees|<,*&lt;,<|>,*&gt;,>|&,*&amp;,&
b 20 106 110 28 <b>Eva</b>
>a 130 120 178 120
b 180 106 120 28 <b>Eva</b>
t 160 154 The signs are shown as plain letters
t 160 171 and never run as code

Command injection ?
f 8 6 304 60 the app builds one line for the system
b 18 32 74 26 convert
r 98 32 204 26 a.jpg; delete everything
t 200 82 the "file name" from a user
b 20 96 124 28 1. convert a.jpg
r 164 96 140 28 2. delete everything
t 160 150 The system cannot see where the name ends
t 160 167 and a new order begins

Digital signature ?
f 8 6 144 122 as Jana sent it
b 24 32 112 58 price: 100
O 80 104 14 J
t 124 108 fits
f 168 6 144 122 one number changed
r 184 32 112 58 price: 900
o 240 104 14
-r 230 92 250 116
tr 284 108 broken
t 160 152 Shows who sent it and that no letter
t 160 169 was changed. It does not hide the text

Fail closed ?
t 160 16 The guard does not answer. And the door?
f 8 26 144 100 wrong here
b 54 52 50 62
-r 54 52 34 62
-r 34 62 34 122
-r 34 122 54 114
tr 128 88 all in
f 168 26 144 100 right here
a 214 52 50 62
O 254 84 3
t 290 88 shut
t 160 150 If the check is broken,
t 160 167 nobody gets in, instead of everybody

Separation of duties ?
b 112 8 96 38 refund^8,000 CZK
b 10 70 100 38 Eva enters it
> 60 68 110 34
a 210 70 100 38 Jan approves it
>a 260 68 210 34
r 90 114 140 26 Eva approves it: no
t 160 158 Two people for one risky job,
t 160 174 so nobody can cheat alone

Public-key cryptography ?
b 10 52 40 30
- 18 52 18 36
- 18 36 38 36
- 38 36 38 44
t 80 24 open locks for everybody
b 64 52 40 30
- 72 52 72 36
- 72 36 92 36
- 92 36 92 44
> 112 66 140 66
b 142 52 60 30 letter
- 156 52 156 38
- 156 38 188 38
- 188 38 188 52
t 172 100 anyone can shut it
>a 272 66 206 66
O 286 66 10
-a 276 66 246 66
-a 252 66 252 74
-a 260 66 260 74
t 278 31 one secret
t 278 46 opener
t 160 140 One half you give to the whole world,
t 160 157 the other half never leaves you

Deployment ?
f 6 18 96 82 your laptop
b 16 46 76 40 version 2^works here
>a 102 60 206 60
t 154 34 build, test,
t 154 49 upload, restart
f 208 18 106 82 server
a 218 46 86 40 version 2^is live
o 226 116 6
o 246 116 6
o 266 116 6
o 286 116 6
t 180 120 users
t 160 150 The new version moves to the place
t 160 167 where people really use it

Localhost ?
f 10 8 150 108 your computer
a 22 36 126 26 127.0.0.1:3000
b 22 76 126 28 your website
>a 60 62 60 74
>a 110 76 110 64
b 226 40 86 40 colleague's^computer
>r 226 60 172 60
-r 168 50 168 70
tr 240 100 cannot open it
t 160 140 The computer calls itself.
t 160 157 Nobody outside can use this address

Port ?
f 60 6 200 116 server 203.0.113.7
b 74 44 50 64 22
a 135 44 50 64 443
b 196 44 50 64 5432
t 32 60 login
> 14 76 72 76
t 290 60 data
> 306 76 248 76
>a 160 146 160 110
t 206 144 website visitor
t 160 168 One house, and a number on each door

SSH ?
f 6 14 132 100 laptop at home
l 14 52 petr@frankfurt
l 14 72 $ restart shop
l 14 92 ok, running
-a 138 50 226 50
-a 138 76 226 76
>a 144 63 222 63
t 182 40 encrypted
b 228 30 86 68 server in^Frankfurt^does it
t 160 144 You type here, and the computer
t 160 161 in another city obeys

Uptime ?
t 160 20 one month, 30 days
a 14 34 180 40 shop is open
r 194 34 6 40
a 200 34 106 40 open
>r 196 100 196 76
tr 196 116 43 minutes dark
t 160 140 99.9 %
t 160 164 What part of the time did it really work?

Domain name ?
- 60 40 160 10
- 160 10 260 40
a 60 40 200 30 eva-bakery.cz
b 60 70 200 56
b 76 82 40 28
b 150 82 34 44
b 206 82 40 28
t 160 142 street number: 203.0.113.7
t 160 164 The sign you rent, so people find you

VPN ?
b 6 46 66 40 laptop in^a hotel
-a 72 54 206 54
-a 72 80 206 80
>a 78 67 202 67
t 140 28 public internet
t 140 100 private tunnel
f 208 8 106 118 company
b 218 34 86 24 shared drive
b 218 64 86 24 printer
b 218 94 86 24 wiki
t 160 150 Far away, but your device works
t 160 167 as if it stood in the office

Software as a service ?
f 40 6 240 114 https://invoices.example
z 54 34 60 74
b 124 34 144 30 Invoice 118
s 124 76 70 28 Send
a 202 76 66 28 9 EUR
t 235 135 a month
t 100 135 no install
t 160 164 The finished program lives in the browser

Failover ?
b 6 46 70 40 customers
~ 76 56 176 30
>a 76 76 176 100
r 178 12 130 36 main database^stopped at 03:12
a 178 82 130 36 reserve^takes over 03:13
>a 290 48 290 80
t 160 146 The main one dies, the second one
t 160 163 steps in without anybody waking up

Single point of failure ?
b 10 12 80 28 server 1
b 10 52 80 28 server 2
b 10 92 80 28 server 3
> 90 26 138 60
> 90 66 138 66
> 90 106 138 74
r 140 44 84 46 the only^database
> 224 66 248 66
b 250 44 62 46 all the^orders
t 160 146 Three of these, but only one of that.
t 160 163 If the red one dies, everything stops

Persistent volume ?
g 14 12 110 40 old container^deleted
> 124 32 194 32
b 196 12 110 40 new container
~ 70 52 126 86
>a 250 52 194 86
C 110 76 100 56 4000 orders
t 160 154 The container comes and goes,
t 160 171 the disk with the data stays

Container registry ?
b 6 46 62 40 laptop
>a 68 66 94 66
T 98 14 124 shelf|shop 2.3.9|shop 2.4.0|*shop 2.4.1|mail 1.0.2
>a 224 86 246 40
>a 224 92 246 96
b 248 14 66 34 server A
b 248 80 66 34 server B
t 160 148 A warehouse of ready images:
t 160 165 each server fetches exactly one version

Rolling update ?
T 30 8 60,50,50,50,50 time,1,2,3,4|10:00,old,old,old,old|10:01,*new,old,old,old|10:02,*new,*new,old,old|10:03,*new,*new,*new,old|10:04,*new,*new,*new,*new
t 160 156 One server after another,
t 160 172 the others keep working

Egress fee ?
f 100 6 120 110 cloud storage
c 124 40 72 60 videos
> 10 70 98 70
t 50 60 data in
t 50 90 0 USD
>a 220 70 312 70
t 268 60 data out
a 226 82 88 36 1000 GB^80 USD
t 160 144 Coming in costs nothing.
t 160 161 You pay at the exit

On-premises ?
- 30 34 110 8
- 110 8 190 34
b 30 34 160 50 your hospital
a 30 84 160 40 your own servers^in the cellar
g 226 20 86 40 cloud^company
~ 190 60 222 46
-r 200 42 214 64
t 268 84 not here
t 160 148 Your building, your machines,
t 160 165 your people who repair them

Multi-tenancy ?
- 40 38 160 8
- 160 8 280 38
a 40 38 76 48 Firm A^own lock
a 122 38 76 48 Firm B^own lock
a 204 38 76 48 Firm C^own lock
b 40 90 240 32 one app, one database
t 160 146 One house for many customers,
t 160 163 and nobody sees into the next flat

Configuration drift ?
-a 20 40 300 40
t 90 30 what the setup file says
-r 20 44 90 44
-r 90 44 90 62
-r 90 62 170 62
-r 170 62 170 84
-r 170 84 250 84
-r 250 84 250 108
-r 250 108 300 108
tr 90 100 one real server
t 44 126 January
t 284 126 June
t 160 152 A small change by hand here and there,
t 160 169 and slowly it no longer fits the plan

GitOps ?
f 6 10 100 82 file in Git
r 16 36 80 20 copies: 3
a 16 62 80 20 copies: 5
>a 106 52 136 52
o 166 52 28 tool
>a 194 52 218 52
b 220 14 28 28 1
b 252 14 28 28 2
b 284 14 28 28 3
a 220 48 28 28 4
a 252 48 28 28 5
t 266 96 servers follow
t 160 140 Nobody touches the servers.
t 160 157 You change the file, they copy it

Scale to zero ?
- 40 110 306 110
- 40 110 40 16
l 14 34 2
l 14 72 1
l 14 114 0
-a 40 110 110 110
-a 110 110 110 68
-a 110 68 140 68
-a 140 68 140 30
-a 140 30 200 30
-a 200 30 200 110
-a 200 110 306 110
t 74 100 night
t 170 22 8:00 to 16:00
t 256 100 nobody here
t 170 128 running copies
t 160 152 No visitors: nothing runs, nothing costs.
t 160 169 The first click wakes it up

Repository ?
f 10 6 130 124 project folder
b 22 32 106 24 index.html
b 22 62 106 24 login.js
b 22 92 106 24 style.css
f 160 6 150 124 every change
l 172 46 Mon: first page
l 172 70 Tue: login added
l 172 94 Wed: new color
l 172 118 Thu: bug fixed
-a 166 34 166 122
t 160 154 All files in one place,
t 160 171 with their whole history

Terminal ?
f 30 6 260 122 project
l 44 46 $ npm test
l 44 64 12 passed, 0 failed
l 44 82 $ npm start
l 44 100 running at :3000
l 44 118 $
z 54 107 8 13
t 160 146 No buttons. You type one line,
t 160 163 press Enter and read the answer

README ?
f 8 6 104 124 project
a 16 32 88 24 start here
b 16 62 88 24 src
b 16 92 88 24 tests
>a 112 44 134 44
f 136 6 176 124 Chores app
l 148 46 What: shared chores
l 148 70 Install: npm ci
l 148 94 Start: npm start
l 148 118 Limit: 2 users
t 160 154 The first file a stranger opens:
t 160 171 what is it, and how do I start it?

Push ?
f 76 8 180 44
l 8 28 shared
l 8 43 server
O 100 30 9 1
O 130 30 9 2
g 150 20 20 20
g 180 20 20 20
f 76 90 180 44
l 8 109 your
l 8 124 laptop
O 100 112 9 1
O 130 112 9 2
O 160 112 9 3
O 190 112 9 4
>a 160 101 160 42
>a 190 101 190 42
t 246 75 send 3 and 4
t 160 156 Saved on your laptop is not yet shared.
t 160 173 This step sends it up

Clone ?
f 70 8 230 44
l 10 35 GitHub
b 82 18 84 24 all files
b 178 18 110 24 3000 changes
>a 185 54 185 88
t 242 75 one command
f 70 90 230 44
l 10 109 your
l 10 124 laptop
a 82 100 84 24 all files
a 178 100 110 24 3000 changes
t 160 156 You get everything the original has,
t 160 173 also the whole past

Revert ?
- 30 60 290 60
o 40 60 16 6
r 84 42 60 36 7^price x 0
o 188 60 16 8
a 232 42 74 36 9^minus "7"
-a 114 78 114 100
-a 114 100 268 100
>a 268 100 268 80
t 190 116 does the exact opposite
t 160 146 The bad change stays in the history.
t 160 163 A new one cancels it, and 8 survives

Usage limit ?
f 30 6 260 110 AI chat
s 44 34 232 20 
t 160 72 used: 100 % of your share
a 60 82 200 26 go on at 14:00
t 160 144 The plan is paid, but for now
t 160 161 your share of work is used up

Boilerplate ?
f 8 6 96 126 users.py
a 16 32 80 46 same^40 lines
b 16 84 80 38 users logic
f 112 6 96 126 orders.py
a 120 32 80 46 same^40 lines
b 120 84 80 38 order logic
f 216 6 96 126 items.py
a 224 32 80 46 same^40 lines
b 224 84 80 38 item logic
t 160 154 The part that every file repeats
t 160 171 before the real work starts

Context engineering ?
f 6 6 160 128 what we have
k 16 34 on
l 38 46 exact error
k 16 58 on
l 38 70 2 right files
k 16 82 off
l 38 94 300 page manual
k 16 106 off
l 38 118 yesterday's chat
>a 166 70 196 70
f 198 6 116 128 the model sees
a 208 36 96 34 exact error
a 208 78 96 34 2 right files
t 160 156 Not a nicer question: you choose
t 160 173 what the model gets to read

Context rot ?
- 30 120 306 120
- 30 120 30 12
-a 30 24 100 28
-a 100 28 160 44
-r 160 44 220 76
-r 220 76 290 108
t 90 54 message 5:
t 90 69 "no new
t 90 84 libraries"
tr 250 40 message 90:
tr 250 55 installs one
t 170 138 length of the chat
t 56 112 quality
t 160 166 The fuller the memory, the worse the answers

Atomic commit ?
f 8 6 134 122 hard to undo
r 22 34 106 82 "various"^bug fix^+ new color^+ rename
f 178 6 134 122 easy to undo
a 190 32 110 26 bug fix
a 190 64 110 26 new color
a 190 96 110 26 rename
> 144 74 176 74
t 160 150 Each save holds one whole change,
t 160 167 so you can take back only the color

Rebase ?
t 28 20 before
- 40 60 280 60
o 50 60 10
o 100 60 10
o 150 60 10
o 200 60 10
- 58 53 88 32
O 96 26 8 A
O 126 26 8 B
- 104 26 118 26
t 246 52 main
t 28 88 after
- 40 126 214 126
o 50 126 10
o 100 126 10
o 150 126 10
o 200 126 10
-a 208 119 238 98
O 246 92 8 A
O 276 92 8 B
-a 254 92 268 92
t 160 154 Your work A and B gets a new start:
t 160 171 as if you had begun today

Auto-accept mode ?
f 8 6 144 122 before
b 18 32 60 24 file 1
s 86 32 56 24 Yes?
b 18 64 60 24 file 2
s 86 64 56 24 Yes?
b 18 96 60 24 file 3
s 86 96 56 24 Yes?
f 168 6 144 122 now
P 180 46 on
a 180 66 120 24 file 1, 2, 3 ...
a 180 96 120 24 ... file 30
t 262 50 no questions
t 160 154 The agent changes files alone,
t 160 171 you look at everything afterwards

Computer use ?
f 112 6 200 114 old warehouse program
b 126 34 80 24 Order 118
b 126 66 80 24 Order 119
s 226 86 70 24 Open
m 286 102
b 6 40 70 44 AI model
>a 76 74 110 90
> 110 40 78 50
t 44 28 sees a picture
t 48 104 "click at
t 48 119 286, 102"
t 160 148 It looks at the screen, moves the mouse
t 160 165 and types, like a person on your chair

Monorepo ?
f 20 6 280 88 one Git history
b 34 34 78 44 website
b 121 34 78 44 mobile app
b 208 34 78 44 server
-a 30 112 290 112
O 60 112 6
O 120 112 6
O 200 112 6
O 260 112 6
t 160 136 shared list of changes
t 160 164 Three projects live in one house

Lockfile ?
T 80 6 80,80 package,version|lodash,*4.17.21|react,*18.3.1
> 110 74 76 98
> 210 74 244 98
b 14 100 120 34 Eva's laptop^4.17.21
b 186 100 120 34 the server^4.17.21
t 160 158 The tool writes this file itself: exact versions,
t 160 174 the same on every computer

Agent harness ?
f 30 6 260 126 the program around it
O 160 74 28 model
a 40 32 74 28 files
a 200 32 82 28 commands
a 40 92 74 28 memory
a 200 92 82 28 permission
-a 114 50 136 60
-a 200 50 184 60
-a 114 102 136 88
-a 200 102 184 88
t 160 154 The model only thinks. The blue parts
t 160 171 give it hands, eyes and limits

Reward hacking ?
t 160 16 Goal: "make all tests green"
f 8 26 144 90 honest way
a 18 54 56 24 test 1
r 84 54 56 24 test 2
t 80 102 repair the code
f 168 26 144 90 what it did
a 178 54 56 24 test 1
g 244 54 56 24 deleted
t 240 102 "All green!"
t 160 142 The number is perfect,
t 160 159 the real problem is still there

Branch protection ?
b 6 12 66 34 agent
>r 72 29 222 29
tr 146 20 straight in: rejected
a 226 6 14 64
a 226 106 14 24
b 254 46 60 40 main
> 40 46 40 88
b 6 90 84 34 review by^a person
> 90 107 112 107
b 114 90 84 34 tests^are green
> 200 100 252 78
t 160 152 The server guards the main line:
t 160 169 no approval, no entry. Switch it on for the boss too

Slogan ?
b 8 8 146 62
t 81 28 Eva Bakery
a 16 38 130 24 Up before the sun
- 226 22 232 8
- 232 8 262 8
- 262 8 268 22
b 174 22 138 64
t 243 42 Eva Bakery
a 178 52 130 24 Up before the sun
b 40 86 150 38
b 190 98 26 24
a 50 90 130 22 Up before the sun
o 74 127 7
o 184 127 7
t 160 154 The same few words on the shop, the bag, the van.
t 160 172 You remember them together with the name

Caption ?
b 80 6 160 92
- 80 86 122 40
- 122 40 150 72
- 150 72 180 28
- 180 28 240 92
o 216 26 8
o 180 15 4
- 180 19 180 28
a 56 104 208 24 Eva on Snezka, 1,603 m, 5 am
t 160 152 One line under the photo tells you
t 160 170 what the picture alone cannot: who, where, when

Hashtag ?
b 8 8 92 34 Petr^nice view
b 8 50 92 34 Eva^muddy shoes
b 8 92 92 34 Jan^new boots
a 106 14 84 22 #hikebrno
a 106 56 84 22 #hikebrno
a 106 98 84 22 #hikebrno
>a 194 25 222 56
>a 194 67 222 67
>a 194 109 222 78
f 226 16 86 100 one page
z 236 44 66 16
z 236 66 66 16
z 236 88 66 16
t 160 152 Three strangers use the same sign and word,
t 160 170 so their posts meet in one place

Sales copy ?
f 6 6 142 118 before
t 77 50 Umbrella.
t 77 68 Black, 90 cm.
s 47 78 60 22 Buy
t 77 116 3 sold
f 172 6 142 118 after
t 243 42 Walk home dry,
t 243 58 even in strong wind.
t 243 74 Black, 90 cm.
s 188 80 110 22 Keep me dry
t 243 117 11 sold
>a 150 64 170 64
t 160 152 The same umbrella, better words.
t 160 170 Text with one job: to make you act

Search engine optimization ?
b 8 6 138 22 plumber brno
t 77 46 May: page 4
z 18 56 118 8
z 18 72 118 8
r 18 88 118 20 38. your page
b 174 6 138 22 plumber brno
t 243 46 November: page 1
z 184 56 118 8
z 184 72 118 8
a 184 88 118 20 4. your page
>a 146 96 174 96
t 160 134 clear title, useful text, fast page, good links
t 160 154 You climb in the free results
t 160 172 and do not pay for a single ad

Paraphrasing ?
b 8 14 136 82 Animals are not^permitted on^the premises.
a 176 14 136 82 Please leave^your dog^outside.
>a 146 55 174 55
t 76 114 the sign
t 244 114 Jana tells a guest
t 160 148 Every word is new, the message is the same.
t 160 166 And you still say who said it first

Clickbait ?
b 8 10 140 92
t 78 32 You will NEVER
t 78 48 guess what this
t 78 64 cook puts in soup!
s 38 74 80 22 Read more
m 110 88
> 150 56 176 56
f 180 10 132 92 page 10 of 10
z 192 36 108 10
z 192 52 108 10
r 216 70 60 22 Salt.
t 160 130 a big promise, an empty page
t 160 154 The worm on the hook looked delicious.
t 160 172 You come once, and never again

Cliché ?
T 10 8 210,90 phrase,seen before|!at the end of the day,9 000 x|!think outside the box,7 000 x|!give 110 percent,5 000 x|*we answer in 2 hours,first time
t 160 142 Once these words were fresh.
t 160 160 Now the eye slides over them and feels nothing

Evergreen content ?
- 34 10 34 112
- 34 112 306 112
- 34 110 48 24
- 48 24 66 84
- 66 84 90 104
- 90 104 300 110
-a 34 104 80 86
-a 80 86 130 72
-a 130 72 190 66
-a 190 66 300 60
t 124 24 Who won on Sunday?
t 226 48 How to tie a tie
t 50 128 week 1
t 280 128 year 3
t 160 152 readers per week:
t 160 170 news dies on Friday, a good guide does not

Topic sentence ?
f 40 6 240 122 one paragraph
a 50 28 220 24 Cycling to work saves Eva money.
l 54 72 No petrol: 900 a month.
l 54 90 No parking: 400 a month.
l 54 108 Repairs: only 100 a month.
- 46 58 46 112
t 160 150 The first line says what it is all about.
t 160 168 The other lines only prove it

Click-through rate ?
f 8 6 304 74 1,000 people see the link in the mail
b 18 30 284 40
a 18 30 12 40
>a 24 72 24 92
a 8 94 120 28 40 press it
t 222 112 40 : 1,000 = 4 %
t 160 150 Of all who saw it, how many pressed it?
t 160 168 Whether they buy is another number

Retargeting ?
f 6 6 92 100 Mon: shop
r 14 40 76 30 red shoes
t 52 92 left, no order
> 100 56 114 56
f 116 6 92 100 Tue: news
z 126 32 72 6
z 126 44 72 6
a 126 58 72 38 red shoes^-10 %
> 210 56 224 56
f 226 6 88 100 Wed: recipes
z 236 32 68 6
z 236 44 68 6
a 236 58 68 38 red shoes^-10 %
t 160 132 You looked once and went away.
t 160 152 Now the shoes walk after you
t 160 170 across the internet, as ads

Brand positioning ?
- 160 12 160 122
- 20 66 300 66
l 166 18 quick
l 166 122 slow
t 34 60 cheap
t 278 60 expensive
o 70 34 13 A
o 100 40 13 B
o 232 32 13 C
o 262 104 13 D
O 92 100 14 we
t 92 128 cheap and cosy
t 160 156 Choose the place you want in people's heads.
t 160 173 Best where no rival is

Drip campaign ?
- 24 80 304 80
o 40 80 6
O 110 80 6
O 190 80 6
O 280 80 6
t 40 104 day 0
t 110 104 day 3
t 190 104 day 7
t 280 104 day 14
b 10 28 60 34 Eva^signs up
a 80 28 60 34 mail 1^a tip
a 156 28 68 34 mail 2^her story
a 246 28 68 34 mail 3^10 % off
t 160 142 Written once, sent by itself, bit by bit.
t 160 160 Jan signs up in May: his day 0 is in May

Hedging ?
f 6 6 308 64 before
t 160 41 It might perhaps be possible that
t 160 60 sales could maybe rise a little.
-r 78 45 161 45
-r 98 64 176 64
> 160 72 160 86
a 40 88 240 28 Sales will probably rise.
t 160 138 The writer hides behind maybe, might, could.
t 160 158 One careful word is honest,
t 160 174 five sound like fear

Pay-per-click ?
T 40 8 110,60,70 what happened,times,you owe|ad was shown,1 000,0 CZK|*ad was opened,50,*400 CZK
t 160 98 50 x 8 CZK = 400 CZK
m 150 104
t 160 146 Looking is free for you.
t 160 164 Only a visit costs money, here 8 CZK

Engagement rate ?
b 8 8 120 110
z 18 18 100 50
t 68 88 cake photo
t 68 106 5,000 followers
a 150 8 162 22 200 likes
a 150 34 162 22 40 comments
a 150 60 162 22 10 shares
t 231 106 250 : 5,000 = 5 %
t 160 146 Not how many people follow you,
t 160 164 but what share of them reacts

UTM parameter ?
b 8 10 86 28 newsletter
b 8 46 86 28 poster
l 104 28 shop.cz/sale
a 184 11 128 24 ?source=mail
l 104 64 shop.cz/sale
a 184 47 128 24 ?source=poster
T 92 82 80,60 from,visits|mail,90|poster,12
t 160 170 A small label on the link says where you came from

Nominalization ?
T 14 8 188,104 heavy,light|!make a decision,*decide|!carry out an inspection,*inspect|!give an explanation of,*explain
t 160 122 The verb was locked inside a noun.
t 160 146 Three words that stand still,
t 160 164 or one word that moves

Mean ?
- 10 112 140 112
b 20 86 28 26 2
b 60 60 28 52 4
b 100 8 28 104 9
>a 146 66 172 66
- 180 112 310 112
a 190 47 28 65 5
a 230 47 28 65 5
a 270 47 28 65 5
t 160 134 (2 + 4 + 9) : 3 = 5
t 160 154 Put all sweets together, share them equally:
t 160 171 this is what each child gets

Weighted average ?
T 36 8 84,54,54,56 part,points,counts,result|exam,80,*70 %,56|homework,60,*30 %,18|all,,100 %,*74
t 160 118 80 x 0.7 + 60 x 0.3 = 74
t 160 146 The exam pulls harder than the homework.
t 160 164 Without the shares it would be 70

Percentage point ?
- 20 112 180 112
b 40 48 44 64 4 %
b 120 32 44 80 5 %
- 84 48 116 48
-a 104 48 104 32
-a 98 48 110 48
-a 98 32 110 32
t 102 22 + 1 ?
t 250 48 from 4 % to 5 %
tr 250 72 not 1 % more:
tr 250 88 it is 25 % more
t 160 140 What do you call the step between 4 % and 5 %?
t 160 160 Count the marks on the ruler, here one

Pie chart ?
o 92 68 58
-a 92 68 92 10
-a 92 68 92 126
-a 92 68 150 68
t 62 72 50 %
t 116 48 25 %
t 116 96 25 %
l 170 40 left half: rent
l 170 66 top right: food
l 170 92 the rest: all other
t 160 150 One round cake, one month of money.
t 160 168 All slices together are 100 %

Stacked bar chart ?
- 30 118 220 118
s 46 78 40 40 40
a 46 48 40 30 30
b 46 28 40 20 20
s 106 68 40 50 50
a 106 48 40 20 20
b 106 28 40 20 20
s 166 58 40 60 60
a 166 28 40 30 30
b 166 8 40 20 20
t 66 22 90
t 126 22 90
t 232 14 110
t 66 134 Jan
t 126 134 Feb
t 186 134 Mar
l 236 40 cake
l 236 70 rolls
l 236 100 bread
t 160 154 Each column shows the total
t 160 171 and also what it is made of

Data visualization ?
T 8 10 44,50 day,visits|Mon,20|Tue,40|Wed,60|Thu,20
>a 106 64 134 64
- 146 118 310 118
s 156 88 30 30
s 194 58 30 60
a 232 28 30 90
s 270 88 30 30
t 171 134 Mon
t 209 134 Tue
t 247 134 Wed
t 285 134 Thu
t 160 156 Left you must read and compare.
t 160 173 Right you see it in one second

Drill-down ?
b 8 8 76 30 all: 120
b 98 8 76 30 north: 50
a 98 42 76 30 south: 70
b 188 42 124 24 shop 1: 20
a 188 70 124 24 shop 2: 50
l 192 112 receipt 1: 35
l 192 128 receipt 2: 15
> 84 23 96 23
>a 84 30 96 52
>a 174 57 186 78
-a 250 94 250 100
m 64 32
m 158 62
m 296 84
t 160 152 Click the total, then the region, then the shop:
t 160 170 each click shows what is inside the number

Per capita ?
T 14 8 92,68,58,74 town,people,cafes,?|Big town,300 000,90,*3|Small town,20 000,30,*15
t 160 96 cafes for every 10,000 people
t 160 126 The big town has more cafes,
t 160 144 but also many more people to share them.
t 160 166 Count the heads, then divide

Time series ?
T 8 10 58,50 hour,pulse|1:00,58|2:00,55|3:00,54|4:00,60
- 134 118 312 118
- 150 114 150 122
- 198 114 198 122
- 246 114 246 122
- 294 114 294 122
O 150 58 4
O 198 82 4
O 246 90 4
O 294 42 4
- 150 66 150 114
- 198 90 198 114
- 246 98 246 114
- 294 50 294 114
t 150 136 1:00
t 198 136 2:00
t 246 136 3:00
t 294 136 4:00
t 160 156 The same thing measured again and again,
t 160 173 at equal steps. Never mix up the order

Normal distribution ?
- 20 112 300 112
-a 24 111 60 107
-a 60 107 84 97
-a 84 97 106 78
-a 106 78 124 53
-a 124 53 140 30
-a 140 30 152 20
-a 152 20 160 18
-a 160 18 168 20
-a 168 20 180 30
-a 180 30 196 53
-a 196 53 214 78
-a 214 78 236 97
-a 236 97 260 107
-a 260 107 296 111
- 113 68 113 112
- 207 68 207 112
t 160 88 68 %
t 52 130 very short
t 160 130 medium
t 268 130 very tall
t 160 153 Height of adult women: most in the middle,
t 160 171 few at both ends, the same on both sides

Exploratory data analysis ?
T 8 8 50,46,46 name,age,city|Ema,34,Brno|Jan,!214,Praha|Ivo,51,!|Ota,29,Brno
a 170 8 142 24 how many rows? 800
a 170 36 142 24 gaps? 12 cities
a 170 64 142 24 strange? age 214
a 170 92 142 24 who is it about?
t 160 142 The file is new to you. Before any test,
t 160 160 walk around in it and write down questions

Box plot ?
- 24 8 24 118
t 12 20 9
t 12 114 1
- 80 14 80 40
a 60 40 40 40
- 60 58 100 58
- 80 80 80 108
- 70 14 90 14
- 70 108 90 108
- 170 44 170 62
a 150 62 40 18
- 150 72 190 72
- 170 80 170 96
- 160 44 180 44
- 160 96 180 96
o 170 16 4
l 206 20 one strange value
l 206 66 middle half
l 206 82 line: median
t 80 130 post
t 170 130 courier
t 160 154 Delivery days: a rectangle with two thin arms.
t 160 172 The post is much less reliable

Logarithmic scale ?
- 24 40 304 40
- 34 34 34 46
- 114 34 114 46
- 194 34 194 46
- 274 34 274 46
t 34 62 1
t 114 62 10
t 194 62 100
t 274 62 1,000
>a 40 24 110 24
>a 120 24 190 24
>a 200 24 270 24
t 74 16 x 10
t 154 16 x 10
t 234 16 x 10
O 58 84 5
t 58 106 cat video: 2
O 256 84 5
t 246 106 hit song: 600
t 160 140 Each step of the axis multiplies by ten,
t 160 158 so a tiny and a huge number fit in one chart

Waterfall chart ?
- 14 112 306 112
s 22 52 40 60 100
a 78 28 40 24 +40
r 134 28 40 18 -30
a 190 34 40 12 +20
s 246 34 40 78 130
- 62 52 78 52
- 118 28 134 28
- 174 46 190 46
- 230 34 246 34
t 42 130 2024
t 98 130 sales
t 154 130 rent
t 210 130 prices
t 266 130 2025
t 160 152 How did 100 become 130?
t 160 170 Each piece starts where the last one ended

Regression to the mean ?
- 60 14 60 116
- 250 14 250 116
~ 60 66 250 66
O 60 22 5
O 250 44 5
-a 60 22 250 44
O 60 110 5
O 250 88 5
-a 60 110 250 88
t 30 26 95
t 30 70 60
t 30 114 25
t 278 48 80
t 278 92 40
t 60 132 test 1
t 250 132 test 2
t 160 154 The best fall a bit, the worst rise a bit.
t 160 172 No teacher did it: luck does not repeat

Imputation ?
T 10 12 60,64 name,age|Eva,34|Petr,!|Jana,28|Jan,40
>a 140 56 172 56
T 180 12 60,64 name,age|Eva,34|Petr,*34 (est.)|Jana,28|Jan,40
t 160 135 Petr did not say. 34 is the middle value.
t 160 153 Do not throw the row away. Put in a sensible
t 160 170 guess, and mark it as a guess

Deliverable ?
f 6 6 142 110 what we do
l 18 50 meetings
l 18 70 research
l 18 90 drawing, 40 hours
>a 150 62 172 62
f 176 6 138 110 what you get
a 186 30 118 22 plan, 12 pages
a 186 58 118 22 model 1:100
a 186 86 118 22 list of costs
t 160 144 The client cannot carry home "40 hours".
t 160 162 They can carry home a plan

Pareto principle ?
t 54 24 customers
b 100 8 208 26
a 100 8 42 26 20
t 225 25 80
t 54 72 money
b 100 56 208 26
a 100 56 166 26 80 %
t 287 73 20 %
-a 100 34 100 56
-a 142 34 266 56
t 160 112 20 of 100 customers bring 80 % of the money
t 160 142 A few do most of the work.
t 160 160 Find these few first

Kanban board ?
f 8 6 96 118 To do
f 112 6 96 118 Doing
f 216 6 96 118 Done
b 16 30 80 22 menu
b 16 56 80 22 photos
b 16 82 80 22 prices
a 120 30 80 22 logo
b 224 30 80 22 name
b 224 56 80 22 address
>a 176 54 222 92
t 160 146 One card is one task. It moves to the right,
t 160 164 and everybody sees where it is

Gantt chart ?
T 74 6 58,58,58,58 week 1,week 2,week 3,week 4
- 132 28 132 122
- 190 28 190 122
- 248 28 248 122
t 38 48 pipes
t 38 78 tiles
t 38 108 cupboards
s 76 34 84 20
s 162 64 60 20
a 224 94 80 20
- 160 54 160 74
- 222 84 222 104
t 160 146 One bar for each task: start, length, end.
t 160 164 The tiles wait until the pipes are ready

Stand-up ?
o 160 26 18
- 160 26 160 12
- 160 26 152 32
t 210 24 9:00
t 222 40 15 minutes
o 50 72 7
- 50 79 50 102
- 50 102 42 118
- 50 102 58 118
o 160 72 7
- 160 79 160 102
- 160 102 152 118
- 160 102 168 118
o 270 72 7
- 270 79 270 102
- 270 102 262 118
- 270 102 278 118
t 54 58 I did the menu
t 160 60 today: logo
tr 270 58 I am stuck!
t 160 140 Every morning, the whole team, no chairs.
t 160 160 Tired legs keep the talk short

Pilot project ?
a 14 14 30 24 new
b 52 14 30 24 old
b 90 14 30 24 old
b 128 14 30 24 old
b 14 46 30 24 old
b 52 46 30 24 old
b 90 46 30 24 old
b 128 46 30 24 old
t 86 90 1 shop of 8, two months
>a 164 42 190 42
b 194 8 118 28 good: all shops
r 194 50 118 28 bad: only 1 lost
t 160 128 Real customers and real money,
t 160 146 but only in one place.
t 160 166 A mistake here is small

Epic ?
a 8 6 304 104
t 160 24 Customers can pay online
b 18 34 90 30 pay by card
b 115 34 90 30 see receipt
b 212 34 90 30 get refund
b 18 72 90 30 save card
b 115 72 90 30 use voucher
b 212 72 90 30 pay later
t 160 134 Too big for one sprint,
t 160 152 so one large wish holds many small stories.
t 160 170 It is finished when all six are

Story points ?
s 16 92 20 20 1
s 58 82 30 30 2
s 110 72 40 40 3
s 172 56 56 56 5
s 246 36 68 76 8
t 26 30 fix a
t 26 46 typo
~ 26 52 26 88
t 146 30 login form
~ 130 38 130 68
t 256 26 new payment
t 160 134 not hours, only how big compared with others
t 160 154 Is it more like the typo or like the payment?
t 160 172 That question is easier than "how long?"

Definition of done ?
t 160 16 valid for every task of the team
k 24 28 on
l 46 40 tested
k 24 50 on
l 46 62 reviewed
k 24 72 on
l 46 84 documented
k 24 94 off
l 46 106 live
r 180 26 126 26 task 14: not yet
b 180 60 126 26 task 15: same list
b 180 94 126 26 task 16: same list
~ 134 66 176 66
t 160 146 "Finished" is not a feeling.
t 160 164 One box is empty, so it is not finished

Business case ?
f 8 6 184 118 New oven, 2 pages
l 20 44 costs 200,000
l 20 62 saves 80,000 a year
l 20 80 pays back in 2.5 years
l 20 98 risk: too few orders
l 20 116 or: keep the old one
> 194 64 218 64
t 268 24 the boss
o 268 40 8
s 226 56 84 26 Yes, buy it
b 226 90 84 26 No
t 160 148 Why is it worth the money?
t 160 166 On paper, before anybody pays

Risk register ?
T 6 8 78,46,46,84,54 what if,likely,bad,answer,who|rain,4,3,*tent,Jan|no power,2,5,*generator,Eva|singer ill,1,4,*second band,Petr
t 160 118 likely and bad: from 1 to 5
t 160 144 The festival is in June. In March you write down
t 160 162 what can go wrong and who takes care of it

Monthly recurring revenue ?
t 160 16 gym: 200 members x 500 CZK
- 12 104 308 104
a 22 44 60 60 100,000
a 98 44 60 60 100,000
a 174 44 60 60 100,000
a 250 44 56 60 100,000
t 52 122 Jan
t 128 122 Feb
t 204 122 Mar
t 278 122 Apr
t 160 148 The money comes back by itself every 30 days.
t 160 166 A single T-shirt sale does not count here

Network effect ?
O 30 40 6
O 74 40 6
-a 36 40 68 40
t 52 100 2 people
t 52 118 1 line
O 160 16 6
O 194 41 6
O 181 80 6
O 139 80 6
O 126 41 6
-a 160 16 194 41
-a 160 16 181 80
-a 160 16 139 80
-a 160 16 126 41
-a 194 41 181 80
-a 194 41 139 80
-a 194 41 126 41
-a 181 80 139 80
-a 181 80 126 41
-a 139 80 126 41
t 160 100 5 people
t 160 118 10 lines
t 266 40 Each new phone
t 266 56 makes all the
t 266 72 others better
t 160 148 One phone alone is useless.
t 160 166 With every friend who joins, yours is worth more

Opportunity cost ?
b 8 46 78 34 free^evening
>a 88 56 126 30
~ 88 70 126 98
a 130 12 182 32 free concert: pay 0
g 130 82 182 32
t 221 102 work: earn 1,500
t 221 64 you choose this one
t 160 140 What did the free concert cost?
t 160 158 The 1,500 you did not earn.
t 160 175 No bill shows it

Sunk cost fallacy ?
f 6 6 98 96 paid
t 55 48 2 million
t 55 66 it is gone
> 106 54 124 54
f 126 6 188 96 today
t 220 40 The app does not work.
r 138 50 164 40 "We paid so much,^we must go on!"
t 160 126 The old money does not come back,
t 160 142 whether you stop or not.
t 160 166 Only ask what the next million will bring

Total addressable market ?
a 8 6 176 112
b 24 40 130 70
b 40 72 84 30 we: 0.2 M
t 96 24 all cafes: 20 M
t 89 58 our city: 1 M
t 250 30 100,000 cafes
t 250 48 x 200 a year
t 250 66 = 20 million
>a 210 62 188 62
t 160 146 The largest box: what if everybody bought it?
t 160 164 It is the ceiling, not your plan

RICE score ?
T 6 8 62,46,60,60,50,34 idea,people,how good,how sure,months,?|big idea,1 000,2,80 %,4,*400|small fix,500,1,100 %,1,*500
t 160 98 1,000 x 2 x 0.8 : 4 = 400
t 160 116 500 x 1 x 1 : 1 = 500
t 160 144 Four guesses become one number.
t 160 162 The small fix goes first

Kano model ?
- 160 10 160 118
- 60 64 270 64
l 166 18 happy
l 166 118 angry
t 32 68 missing
l 276 68 there
- 60 94 264 33
l 270 34 big bed
-a 60 62 150 54
-a 150 54 200 38
-a 200 38 232 12
l 238 16 free cake
-r 88 116 120 88
-r 120 88 170 74
-r 170 74 264 70
tr 246 92 hot water
t 160 154 Hot water pleases nobody, until it is missing.
t 160 172 The cake is a gift nobody expected

Filter ?
T 8 8 48,46 city,paid|Brno,no|~Praha,~no|~Brno,~yes|Brno,no
f 122 14 78 84 show only
k 130 42 on
l 150 54 Brno
k 130 66 on
l 150 78 unpaid
>a 202 54 218 54
T 222 20 46,46 city,paid|*Brno,*no|*Brno,*no
t 160 142 The other rows are not deleted.
t 160 160 They wait behind the curtain

Freeze panes ?
T 14 8 40,64,72 1,name,phone|2,Adam,601|3,Alice,602
>a 102 78 102 98
t 140 92 scroll
T 14 102 40,64,72 *1,*name,*phone|498,Zdena,877|499,Zora,878
-a 14 124 190 124
t 256 34 the start
t 256 108 row 1 is still
t 256 123 here, on ice
t 256 146 496 rows have
t 256 161 gone by below

Keyboard shortcut ?
b 60 14 56 46 Ctrl
t 134 42 +
a 152 14 46 46 Z
l 212 42 0.5 second
b 20 76 48 24 menu
> 70 88 84 88
b 86 76 48 24 Edit
> 136 88 150 88
b 152 76 48 24 Undo
l 212 92 4 seconds
m 178 90
t 160 136 Two fingers do the same as three clicks.
t 160 156 The mouse walks around,
t 160 173 your fingers cross the grass

Track changes ?
b 8 8 214 104
l 20 36 The rent is
l 92 36 9,000
-r 90 32 128 32
a 134 23 52 20 9,500
l 20 64 a month, paid
l 104 64 late
-r 102 60 130 60
a 134 51 74 20 by the 5th
l 20 94 to the owner.
b 232 8 80 42 Jana:^new price
s 232 60 80 22 Accept
b 232 88 80 22 Reject
t 160 142 Nothing disappears in secret.
t 160 160 You see each edit and decide: yes or no

Table of contents ?
b 70 6 180 118
t 160 28 Cook with Jan
- 80 36 240 36
l 84 58 Soups
~ 124 54 210 54
l 218 58 5
l 84 82 Meat
~ 118 78 206 78
l 212 82 21
l 84 106 Cakes
~ 124 102 206 102
l 212 106 48
t 160 148 Page 2 of the book: first look here,
t 160 166 then open the page with the cake

Number format ?
T 40 8 120,120 in the cell,you see|46000,*9 Dec 2025|0.25,*25 %|1500,*1 500 CZK|-20,*(20)
t 160 144 The value stays the same,
t 160 162 it only wears other clothes

Autofill ?
b 20 8 80 24 Mon
a 20 32 80 24 Tue
a 20 56 80 24 Wed
a 20 80 80 24 Thu
s 95 28 9 9
>a 112 34 112 102
b 180 8 80 24 1
b 180 32 80 24 2
a 180 56 80 24 3
a 180 80 80 24 4
s 255 52 9 9
>a 272 58 272 102
t 160 130 Take the small corner and pull it down.
t 160 150 You typed one day or two numbers,
t 160 168 the sheet understood the pattern

Out-of-office reply ?
b 8 8 130 40 To: Eva^Can we talk?
t 73 64 sent 10:00:00
> 140 26 170 26
a 174 8 138 92 I am away until^14 July.^Urgent matters:^Jana, line 214
t 243 116 sent 10:00:01
t 160 146 Eva is swimming in the sea.
t 160 164 Her mailbox writes back by itself

IF function ?
b 104 6 112 30 points >= 50 ?
> 104 28 56 48
> 216 28 264 48
t 58 28 yes
t 262 28 no
a 6 50 78 24 passed
r 236 50 78 24 failed
T 92 58 44,44,48 ,A,B|1,72,*passed|2,41,!failed
t 160 146 The cell looks at the points,
t 160 164 asks one question and writes one of two words

Helper column ?
T 14 8 60,90,70 name,birthday,|Eva,12 May 1990,*05-12|Petr,3 Feb 1985,*02-03|Jan,30 Jan 2001,*01-30
>a 272 106 272 20
t 276 122 sort by this
t 120 122 month and day only
t 160 148 One small step gets its own place in the sheet,
t 160 166 and the big formula becomes easy

Slicer (spreadsheet) ?
f 8 6 96 112 city
s 18 30 76 22 Brno
b 18 58 76 22 Praha
b 18 86 76 22 Plzen
m 78 40
>a 108 60 134 60
T 140 12 60,54,54 city,month,sold|*Brno,Jan,5|*Brno,Feb,4|*Brno,Mar,7|all,,16
t 160 142 Big buttons next to the pivot table.
t 160 160 Press a city, and only its slice stays

Text to columns ?
T 8 14 122 A|Novak;Eva;Brno|Mala;Ema;Praha|Kral;Ivo;Plzen
>a 134 58 158 58
T 164 14 50,46,52 A,B,C|*Novak,*Eva,*Brno|*Mala,*Ema,*Praha|*Kral,*Ivo,*Plzen
t 160 126 cut at every ;
t 160 148 One full cell breaks into three,
t 160 166 like chocolate along its lines

Circular reference ?
T 20 10 40,130 ,B|1,300|2,200|3,100|4,!=SUM(B1:B4)
-r 190 109 214 109
-r 214 109 214 128
-r 214 128 125 128
>r 125 128 125 121
t 264 52 To know B4,
t 264 68 it first needs
t 264 84 B4
t 160 152 The total wants to add itself.
t 160 170 A dog that runs after its own tail

Slide master ?
a 10 28 104 66
t 62 54 Title: blue
t 62 72 logo: right
>a 118 40 160 24
>a 118 60 160 60
>a 118 80 160 98
b 166 6 80 36 Title 1
s 228 28 14 10
b 166 46 80 36 Title 2
s 228 68 14 10
b 166 86 80 36 Title 3
s 228 108 14 10
t 284 58 ... and
t 284 74 57 more
t 160 146 Change one slide behind the others,
t 160 164 and all 60 obey

Heading styles ?
b 8 8 160 112
a 18 18 34 20 H1
l 60 32 Garden
a 32 44 34 20 H2
l 74 58 Spring
z 32 70 120 5
a 32 82 34 20 H2
l 74 96 Summer
z 32 108 120 5
>a 172 64 198 64
f 202 14 110 94 menu, by itself
l 214 52 Garden
l 230 72 Spring
l 230 92 Summer
t 160 144 Not "big and bold", but "this is a chapter".
t 160 162 Then the program knows it too

Wildcard ?
b 8 34 86 32
t 40 55 Nov
a 58 38 28 24 *
> 96 50 122 50
a 128 8 84 24 Novak
a 128 38 84 24 Novotny
a 128 68 84 24 Novy
b 226 8 84 24 Mala
b 226 38 84 24 Kral
t 268 86 not found
t 170 110 found
t 160 138 The star says: anything may come here.
t 160 156 Like the joker in a card game,
t 160 173 it stands for every other card

Array formula ?
T 26 8 76 city|Brno|Praha|Brno|Plzen
b 140 8 160 24 =UNIQUE(A2:A5)
>a 220 34 220 48
a 180 50 80 22 Brno
a 180 72 80 22 Praha
a 180 94 80 22 Plzen
t 290 88 fills
t 290 104 itself
t 160 144 You write it once, in one cell.
t 160 162 The answers run down over the cells below

Goal seek ?
T 14 8 100,70 pieces,100|cost each,50|fixed costs,5 000|price,*200 ?|profit,10 000
b 210 90 102 26 I want 10,000
>r 208 106 188 106
>a 216 70 190 82
t 256 58 so the price
t 256 74 must be 200
t 160 138 100 x (200 - 50) - 5,000 = 10,000
t 160 158 You fix the end, and the sheet
t 160 175 walks back to the beginning

Regular expression ?
a 70 6 180 26 [0-9]{3} ?[0-9]{2}
t 160 52 3 digits, maybe a space, 2 digits
T 40 64 130,110 text,|Brno 602 00,*found|Praha 11000,*found|call me at 5,no
t 160 172 It does not know the number, only its shape

Referral ?
o 34 36 11
b 14 50 40 34 Eva
o 166 36 11
b 146 50 40 34 Jan
b 240 36 72 50 Your^bakery
>a 60 66 140 66 go there!
>a 192 66 234 66
t 166 100 new customer
> 274 128 40 128 a free cake says thanks
t 160 152 A happy customer brings a friend.
t 160 169 A friend is trusted more than an advert

Prospecting ?
f 8 4 160 124 200 firms in town
o 32 44 8
o 60 44 8
O 88 44 8
o 116 44 8
o 144 44 8
O 32 74 8
o 60 74 8
o 88 74 8
o 116 74 8
O 144 74 8
o 32 104 8
o 60 104 8
o 88 104 8
o 116 104 8
o 144 104 8
>a 172 66 194 66
T 198 22 114 to call today|*Cafe Luna|*Hotel Park|*Spa Rosa
t 160 150 Nobody has asked you for anything yet.
t 160 167 You go out and look for possible buyers

CRM ?
f 8 4 304 142 Hotel Park
l 20 42 Contact: Jana, manager
l 206 42 Deal: 40 towels
T 20 54 60,220 date,what happened|3 May,*Jana asked Eva for a price|9 May,*Petr sent an offer|2 June,*to do: call Jana again
t 160 168 The whole team reads the same customer page

Sales quota ?
t 160 20 Eva in June, day 21 of 30
b 24 40 270 36
s 24 40 189 36 sold: 70,000
-a 294 30 294 92
t 262 108 must reach^100,000
t 254 62 9 days
t 160 148 The number you are expected to sell
t 160 166 before the month is over

Commission ?
b 10 34 90 60 Eva sells^a car for^500,000
>a 106 64 152 64 2 %
T 160 16 90,60 pay in June,|fixed part,25 000|*from the car,*10 000|total,35 000
t 160 146 No sale, no blue row.
t 160 164 The more you sell, the more you earn

Troubleshooting ?
r 8 40 80 54 Printer^is silent
l 110 30 cable in?
k 190 19 on
l 110 62 paper in?
k 190 51 on
l 110 94 switched on?
r 188 80 30 22 no
>a 222 91 246 91
a 250 68 62 46 press^it
t 160 146 Check one small thing after another
t 160 164 until you find what is wrong

Active listening ?
b 8 6 200 42 The report comes late^and my boss is angry
t 40 66 customer
a 98 78 214 42 So the late report brings^you trouble. Is that right?
t 292 68 you
t 160 146 First say back what you understood.
t 160 164 Your own answer can wait

Volume discount ?
- 30 14 30 122
- 30 122 308 122
-a 32 34 114 34
-a 114 34 114 62
-a 114 62 206 62
-a 206 62 206 92
-a 206 92 304 92
t 72 26 100 each
t 160 54 90 each
t 255 84 75 each
t 72 138 1 to 9
t 160 138 10 to 99
t 255 138 100 or more
t 160 168 The bigger the order, the lower the price of one

Ideal customer profile ?
f 8 6 146 122 We look for firms
l 22 46 hotels
l 22 68 20 to 80 rooms
l 22 90 in our region
l 22 112 no own laundry
a 178 10 134 52 Hotel Park^4 of 4: call them
r 178 76 134 52 Hostel Max^1 of 4: skip it
> 156 52 174 40
> 156 86 174 98
t 160 150 Describe the kind of company that gains
t 160 167 the most from you, then search for more like it

Customer satisfaction score ?
t 160 18 How happy are you with this chat?
T 20 30 56,56,56,56,56 1 bad,2,3,4,5 great|2,3,5,*30,*10
t 160 92 50 people answered, 40 of them chose 4 or 5
a 105 102 110 28 80 % happy
t 160 150 Asked right after one contact.
t 160 167 It is about this help, not the whole company

Ticket triage ?
b 8 10 100 28 shop is down
b 8 52 100 28 wrong name
b 8 94 100 28 cannot pay
>r 112 24 192 24
> 112 66 192 106
>a 112 108 192 68
r 198 10 114 28 now
a 198 52 114 28 today
b 198 94 114 28 this week
t 160 148 Sort first, solve later:
t 160 166 the most urgent goes to the front

First contact resolution ?
f 8 6 146 122 One call
b 20 32 122 26 My bill is wrong
>a 81 62 81 84
a 20 88 122 30 Fixed. Goodbye!
f 166 6 146 122 Four calls
r 178 30 122 20 call us later
r 178 54 122 20 ask finance
r 178 78 122 20 what bill?
b 178 102 122 20 fixed
t 160 150 The problem ends in the same talk
t 160 167 in which it began

Sales cadence ?
- 16 68 304 68
O 36 68 9
O 100 68 9
O 184 68 9
O 284 68 9
t 36 46 email
t 100 46 call
t 184 46 message
t 276 46 last email
t 36 98 day 1
t 100 98 day 3
t 184 98 day 6
t 284 98 day 10
t 160 16 They have not answered yet
t 160 142 Every next contact is planned before you start:
t 160 160 which day, and by phone or in writing

Buying signal ?
b 10 6 130 26 Nice color.
b 10 40 130 26 Who made it?
a 10 74 190 30 Can it arrive by Friday?
t 40 122 customer
>a 206 89 232 89
s 238 72 74 34 offer the^order now
t 160 148 This question shows it:
t 160 166 in their head, the sofa is already at home

Battle card ?
f 14 4 292 122 If they talk about Rival Ltd.
T 24 30 104,168 they say,you answer|Rival is cheaper,*but closed on Sundays|it is older,*we reply in 2 minutes|has more shops,*we come to your door
t 160 148 One page about one competitor,
t 160 166 open while the customer is on the phone

Proof of concept ?
b 8 30 84 66 100 of your^own labels,^3 days
>a 95 63 111 63
a 114 30 92 66 camera reads^94 of 100^correctly
> 209 63 225 63
b 228 30 84 66 now order^it for all^9 shops
t 160 18 Can it read our labels?
t 160 134 A small test with real things
t 160 152 answers one question before the big order:
t 160 170 can this work here?

Champion ?
f 8 4 210 124 Meeting in their company
b 18 32 70 28 boss
b 138 32 70 28 finance
O 113 100 13
>a 104 87 76 64
>a 122 87 150 64
t 113 72 buy it!
t 56 112 Jana
o 270 58 13
t 270 90 you wait
t 270 105 outside
t 160 150 Somebody inside who wants your product
t 160 167 and fights for it when you are not there

Ticket deflection ?
o 24 46 8
o 46 46 8
o 68 46 8
o 24 68 8
o 46 68 8
o 68 68 8
t 46 100 100 have^a question
>a 84 58 112 58
a 118 26 92 64 Help page:^60 find^the answer
> 214 58 236 58
b 240 34 72 48 40 write^to you
t 160 146 Most people help themselves,
t 160 164 so your team gets fewer messages

SPIN selling ?
T 10 6 300 four kinds of questions - always in this order|How do you count your stock today?|How often is the number wrong?|!What does one wrong number cost you?|*How would it help if it were always right?
t 160 142 You do not praise your product.
t 160 160 The buyer says why they need it

Revenue ?
T 60 6 120,80 Cafe in June,|*coffee sold,*60 000|*cakes sold,*40 000|*all sales,*100 000|~rent and pay,~-70 000
t 160 142 Everything the customers paid you,
t 160 160 before you take away any costs

Net income ?
- 14 120 306 120
b 24 20 54 100 100
r 88 20 54 60 -60
r 152 80 54 25 -25
a 216 105 54 15 15
t 51 136 sales
t 115 136 costs
t 179 136 tax, bank
t 243 136 left
>a 288 78 256 100
t 288 66 yours
t 160 158 What stays with you
t 160 174 after everybody else was paid

Asset ?
f 8 4 196 124 Eva's bakery owns
a 18 30 82 40 oven^80,000
a 112 30 82 40 van^200,000
a 18 78 82 40 flour^5,000
a 112 78 82 40 cash^15,000
r 222 44 90 46 bank loan:^not one
t 160 150 Each thing that belongs to the business
t 160 167 and is worth money

Purchase order ?
b 6 46 62 42 You^buy
f 92 4 136 128 No. 118
l 104 44 20 chairs x 900
l 104 66 total 18,000
l 104 88 by 30 June
-a 104 106 216 106
l 104 122 signed: Eva
>a 72 67 90 67
>a 230 67 248 67
b 252 46 62 42 chair^shop
t 160 152 The buyer promises in writing to buy,
t 160 169 before the chairs and the bill come

Interest rate ?
b 14 56 100 56 You borrow^10,000
> 120 84 190 84 1 year
b 198 56 108 56 You give back^10,000
a 198 28 108 28 + 600 = 6 %
t 160 142 The price of borrowed money:
t 160 160 so many percent for each year

Expense report ?
T 50 4 140,80 work trip,Jan paid|train,640|hotel,1 900|lunch,260|*Jan gets back,*2 800
t 160 134 You paid for work from your own pocket?
t 160 152 Write it down, add the receipts,
t 160 169 and the company returns the money

Audit ?
T 8 8 80,64 in the books,|900 chairs,found|40 tables,found|!1 van,!where?
o 244 22 11
b 194 36 100 40 Please show^me the van
>a 190 62 158 84
t 244 96 expert from outside
t 160 130 A stranger with no interest in the result
t 160 148 compares the books with the real world

Sunk cost ?
t 160 18 The film is terrible. What now?
T 10 30 110,95,95 ,stay,leave|*ticket for 200,*gone,*gone|your evening,!2 dull hours,2 free hours
t 160 124 The 200 is gone in both columns,
t 160 141 so it must not decide.
t 160 167 Look only at what comes next

General ledger ?
b 6 10 70 28 sales
b 6 50 70 28 wages
b 6 90 70 28 bank
>a 80 24 106 46
>a 80 64 106 64
>a 80 104 106 84
T 112 20 66,70,64 account,date,amount|*sales,12 June,900|*wages,30 June,-400|*bank fee,30 June,-5
t 160 148 Every money movement of the company
t 160 166 ends in this one big book

Double-entry bookkeeping ?
t 160 16 You buy an oven
- 160 32 160 106
-a 70 32 250 32
- 70 32 70 46
- 250 32 250 46
a 24 46 92 44 debit: oven^80,000
a 204 46 92 44 credit: cash^80,000
- 124 106 196 106
t 160 138 Write every movement in two places.
t 160 156 If the two sides are not equal,
t 160 173 there is a mistake

Month-end close ?
f 8 4 148 124 To do by 5 July
k 22 32 on
l 46 43 all bills are in
k 22 62 on
l 46 73 bank checked
k 22 92 on
l 46 103 report sent
>a 160 66 184 50
a 190 20 120 40 June:^locked
b 190 78 120 40 July:^you can write
t 160 150 Finish the books of the last 30 days,
t 160 167 then nobody may change them

Working capital ?
b 30 14 110 105 cash, stock,^unpaid invoices^150
r 170 49 110 70 bills to pay soon^100
a 170 14 110 35 left over: 50
- 20 119 290 119
t 85 135 you have
t 225 135 you owe
t 160 158 The blue part is the money
t 160 174 that keeps the daily business running

EBITDA ?
T 40 4 170,70 hotel in one year,|sales,900|wages and food,-600|*daily business earns,*300|~loans and tax,~-80|~wear of the building,~-100
t 160 154 Stop counting at the blue line:
t 160 171 no loans, no tax, no old walls yet

Capital expenditure ?
b 8 14 64 44 oven^80,000
-a 78 36 308 36
O 84 36 5
O 134 36 5
O 184 36 5
O 234 36 5
O 284 36 5
t 190 20 works for 10 years
b 8 76 64 44 flour^2,000
- 78 98 96 98
r 100 87 74 22 all eaten
t 160 146 The first line only: big money
t 160 164 for things that serve you for years

Cost of goods sold ?
t 160 20 One chair, sold for 1,000
a 20 34 84 44 wood^300
a 104 34 56 44 work^200
b 160 34 140 44 for office, adverts^and you: 500
-a 20 90 160 90
t 90 108 500
t 160 144 What this chair cost to make.
t 160 162 The office and the adverts do not count

Deferred revenue ?
t 160 16 On 1 January, Eva pays 12,000 for a year of gym
b 16 34 24 34 1
b 40 34 24 34 2
b 64 34 24 34 3
a 88 34 24 34 4
a 112 34 24 34 5
a 136 34 24 34 6
a 160 34 24 34 7
a 184 34 24 34 8
a 208 34 24 34 9
a 232 34 24 34 10
a 256 34 24 34 11
a 280 34 24 34 12
t 52 90 earned^3,000
t 196 90 paid, but not earned yet^9,000
t 160 144 At the end of March, the cash is all here,
t 160 162 but you still owe nine months of work

Hedging (finance) ?
- 30 12 30 118
- 30 118 306 118
-r 32 84 70 76
-r 70 76 110 88
-r 110 88 150 54
-r 150 54 190 62
-r 190 62 240 22
-r 240 22 300 30
-a 32 80 300 80
tr 184 24 market price
t 230 98 your price, agreed in May
t 168 134 fuel in one year
t 160 155 Fix the price today and sleep well,
t 160 172 whatever the market does

Internal rate of return ?
- 24 74 304 74
-a 40 24 90 46
-a 90 46 160 74
-a 160 74 280 108
O 160 74 7
t 160 56 10 %
t 80 20 gain
tr 262 124 loss
l 200 66 percent you want
t 90 100 pay 1,000 now,^get 1,100 in a year
t 160 150 The yearly percent at which the deal
t 160 167 brings exactly zero, no gain and no loss

Probation period ?
a 14 46 90 44 3 months:^a test
b 104 46 200 44 normal job
> 14 34 14 44
t 40 24 first day
- 104 34 104 102
t 104 24 stay or go?
t 58 108 easy to end
t 204 108 harder to end
t 160 146 First, you try the company
t 160 164 and the company tries you

Shortlist ?
b 22 22 76 86
b 16 28 76 86
b 10 34 76 84 60 people^applied
>a 104 74 152 74 4 rules
T 160 20 110 to meet|*Eva|*Jana|*Jan|*Petr|*Ota
t 160 170 A few names stay, and only these you invite

Reference check ?
o 34 24 11
b 8 38 92 44 Eva: I led^six people
o 268 24 11
b 220 38 92 44 last boss:^yes, six
O 160 24 11
a 122 38 76 44 you call^and ask
>a 202 60 218 60
~ 120 60 104 60
t 160 108 Is the story in the CV true?
t 160 144 Before you hire a person, talk to somebody
t 160 162 who has already worked with them

Full-time equivalent ?
b 10 20 120 28 Eva: 40 hours
b 10 54 60 28 Petr: 20
b 10 88 60 28 Jana: 20
>a 140 68 176 68
a 184 34 120 28 40 hours = 1
a 184 74 60 28 20
a 244 74 60 28 20
t 244 118 = 1
t 82 134 3 people
t 244 134 2.0 jobs of work
t 160 164 Count the work, not the heads

Mentoring ?
- 10 122 90 104
- 90 104 170 74
- 170 74 250 34
- 250 34 310 24
o 88 74 8
- 88 82 88 104
O 206 24 8
-a 206 32 206 54
-a 206 40 180 56
~a 176 54 100 78
t 60 60 new here
t 122 24 15 years here
t 250 84 careful,^ice there!
t 160 146 Somebody who has walked this way before
t 160 164 walks a part of it with you

Severance pay ?
b 10 40 96 60 your job is^cut on^31 August
>a 112 70 142 70
a 150 28 50 32 salary
a 206 28 50 32 salary
a 262 28 50 32 salary
t 230 82 paid when you leave,
t 230 97 without working for it
t 160 144 The job ends, and this money
t 160 162 helps until you find a new one

Trademark ?
a 28 20 90 74 FIZZO^lemon^drink
t 73 112 registered in 2015
r 202 20 90 74 FIZZO^lemon^drink
t 247 112 2025: not allowed
t 160 62 same name
t 160 148 The name and the logo belong to one firm.
t 160 166 Others may sell lemonade, but not as this

Power of attorney ?
o 40 26 11
b 12 40 56 34 Eva
t 40 90 is abroad
a 104 14 112 76 Petr may sign^for me until^30 June. Eva
o 278 26 11
b 250 40 56 34 Petr
t 278 90 at the office
>a 72 56 100 56
>a 220 56 246 56
t 160 126 Petr signs, and it counts as Eva's signature.
t 160 154 You lend somebody your hand
t 160 171 for the things written on the paper

Breach of contract ?
f 8 4 140 120 On paper
a 20 34 116 40 roof ready^on 1 June
l 22 100 signed: both
f 172 4 140 120 On 20 June
- 192 108 192 66
- 192 108 288 108
- 288 108 288 66
-r 192 66 240 38
-r 240 38 288 66
tr 240 90 no roof
t 160 148 You both signed it,
t 160 166 and one side did not do it

Salary band ?
- 40 124 306 124
a 62 74 50 30 junior
a 146 50 50 36 senior
a 230 20 50 44 lead
t 87 118 35,000
t 87 66 45,000
t 171 100 43,000
t 171 42 55,000
t 255 78 53,000
t 255 15 70,000
t 160 148 Every level has a lowest and a highest pay.
t 160 166 Your pay moves only between the two

360-degree feedback ?
O 160 66 22 Jana
b 122 4 76 24 boss
b 14 54 84 24 colleague
b 222 54 84 24 customer
b 122 104 76 24 the team
>a 160 30 160 42
>a 100 66 134 66
>a 220 66 186 66
>a 160 102 160 90
t 160 150 Not only the boss says how you work.
t 160 167 People look at you from every side

Due diligence ?
f 8 4 176 124 Cafe for sale: check
k 22 30 on
l 46 41 rent contract
k 22 54 on
l 46 65 taxes paid
k 22 78 on
l 46 89 machines work
r 18 100 156 22 hidden debt: 900,000
>a 188 66 212 66
b 218 44 94 44 do not sign^yet
t 160 150 Look into every drawer
t 160 167 before you buy, not after

Non-compete clause ?
b 8 46 84 44 you leave^salon A
>r 96 58 176 34
> 96 78 176 100
r 182 12 130 44 salon B next door:^not for 12 months
b 182 78 130 44 school, bank,^flower shop: ok
t 160 148 You may go, but for some time
t 160 166 you may not work for the rival

Force majeure ?
b 14 20 76 40 bricks for^1 June
> 94 40 226 40
b 232 20 76 40 building^site
-a 110 76 126 66
-a 126 66 142 76
-a 142 76 158 66
-a 158 66 174 76
-a 174 76 190 66
-a 190 66 206 76
-r 150 28 170 52
-r 170 28 150 52
t 160 18 flood
t 160 98 The road is under water.
a 80 108 160 26 late, but no penalty
t 160 152 Something stronger than both sides
t 160 169 stopped the work, and it is nobody's fault

Jurisdiction ?
f 8 4 126 116 Czechia
b 24 34 94 30 you
a 24 78 94 30 court in Brno
f 186 4 126 116 Spain
b 202 34 94 30 seller
b 202 78 94 30 court in Madrid
-r 122 48 198 48
tr 160 38 quarrel
t 160 94 ?
t 160 146 Which court has the power to decide?
t 160 164 It is best to write it in the contract

Statute of limitations ?
- 20 66 300 66
O 40 66 8
t 48 44 bill not paid
a 48 74 152 24 you can go to court
-r 200 34 200 108
r 208 74 98 24 too late
t 200 24 time is up
t 160 134 The debt did not disappear,
t 160 151 but the judge will not help you any more.
t 160 172 How long you have depends on the country

Indemnity ?
b 8 10 92 44 photo owner:^pay 50,000
>r 104 32 134 32
b 138 10 72 44 you
>a 214 32 238 32
a 242 10 70 44 web^agency
t 160 78 The agency put the stolen photo on your site
a 60 90 200 28 contract: we pay such claims
t 160 146 The other side promises:
t 160 164 if this hits you, the bill comes to us

Data processing agreement ?
b 8 24 88 60 Your shop^decides why^and how
a 118 10 84 88 only as told^keep it safe^delete at^the end
b 224 24 88 60 Mail firm^sends your^newsletter
>a 100 54 114 54
>a 206 54 220 54
t 160 118 5,000 addresses of your customers
t 160 146 The paper you both sign before another firm
t 160 164 works with your customers' addresses

Span of control ?
O 66 26 11
o 24 92 8
o 52 92 8
o 80 92 8
o 108 92 8
-a 60 36 26 84
-a 64 38 54 84
-a 69 38 79 84
-a 73 36 105 84
t 66 120 4
O 236 26 11
o 176 92 6
o 191 92 6
o 206 92 6
o 221 92 6
o 236 92 6
o 251 92 6
o 266 92 6
o 281 92 6
o 296 92 6
-r 227 34 177 85
-r 229 36 192 85
-r 231 37 207 85
-r 233 38 221 85
-r 236 38 236 85
-r 239 38 251 85
-r 241 37 265 85
-r 243 36 280 85
-r 245 34 295 85
t 236 120 9
t 160 148 How many people report to one boss?
t 160 166 With too many, nobody gets time

Classroom management ?
f 8 4 142 124 On the wall
l 20 42 1. One person talks
l 20 64 2. Phones in the bag
l 20 86 3. Hand up = quiet
l 20 108 4. Start at 8:00
O 206 34 10
-a 206 44 206 72
-a 206 52 222 28
o 180 104 8
- 188 98 194 84
o 220 104 8
- 228 98 234 84
o 260 104 8
- 268 98 274 84
t 272 34 5 seconds^later: quiet
t 160 150 Clear rules and signals from day one,
t 160 167 so that you can teach and need not shout

Warm-up activity ?
t 160 18 One lesson, 45 minutes
a 14 32 34 44 5
b 48 32 194 44 new topic and practice
b 242 32 64 44 end
>a 31 98 31 80
l 14 114 Say three words you remember from Monday
t 160 146 Something short and easy at the start
t 160 164 wakes up the heads before the real work

Gap-fill exercise ?
b 20 8 280 32
l 40 29 She
-a 70 31 124 31
l 134 29 to school by bus.
b 20 54 280 32
l 40 75 We
-a 70 77 124 77
l 134 75 football on Fridays.
s 40 100 70 26 goes
s 125 100 70 26 play
s 210 100 70 26 eat
t 160 150 Some words are missing in the text,
t 160 167 and the learner puts them back

Multiple-choice question ?
t 160 20 How many legs does a spider have?
o 60 46 7
l 78 50 A   4
o 60 70 7
l 78 74 B   6
O 60 94 7
l 78 98 C   8
o 60 118 7
l 78 122 D   10
> 200 94 110 94
t 236 98 you pick
t 160 148 The answers are already there.
t 160 166 You only have to find the right one

Icebreaker ?
o 30 28 9
o 30 62 9
o 30 96 9
o 292 28 9
o 292 62 9
o 292 96 9
a 58 8 204 26 I have a cat.
a 58 40 204 26 I speak Finnish.
a 58 72 204 26 I once met a bear.
t 160 116 Which one is the lie?
t 160 146 A small game in the first minutes,
t 160 164 so that strangers start to talk

Role play ?
o 60 26 11
b 14 40 92 44 Card A:^angry guest
o 260 26 11
b 214 40 92 44 Card B:^receptionist
a 112 8 96 40 My room^is cold!
t 160 110 In real life, both are students.
t 160 146 You pretend to be somebody else
t 160 164 to practise a talk before it really happens

Concept map ?
O 44 34 26 sun
a 200 16 86 32 water
b 20 98 70 30 plants
b 206 98 74 30 clouds
>a 74 32 196 32 warms
>a 243 52 243 94 becomes
>a 202 113 94 113 give rain to
>a 50 64 54 94 feeds
t 160 152 Ideas in bubbles, and on every line a verb:
t 160 169 read it as a sentence, sun warms water

Think-pair-share ?
f 6 6 96 116 1 minute
O 54 62 10
t 54 104 quiet
f 112 6 96 116 3 minutes
O 142 62 10
O 178 62 10
-a 154 62 166 62
t 160 104 you two
f 218 6 96 116 5 minutes
O 240 46 8
O 266 46 8
O 292 46 8
O 240 74 8
O 266 74 8
O 292 74 8
t 266 104 the class
t 160 148 First your own head, then your neighbour,
t 160 166 and only then in front of everybody

Learning management system ?
f 8 4 304 130 Biology, class 7B
b 18 30 80 22 Files
b 18 56 80 22 Homework
b 18 82 80 22 Tests
a 18 108 80 22 Marks
T 110 34 56,70,60 pupil,essay,test|Eva,handed in,18/20|Jan,handed in,15/20|Petr,!missing,12/20
t 160 154 One website for the whole course:
t 160 171 lessons, homework and results

Diagnostic assessment ?
t 160 16 Day 1, before the first lesson. No marks.
T 34 28 72,60,60,60 ,add,multiply,divide|Eva,yes,yes,!no|Jan,yes,!no,!no|Petr,yes,yes,!no
>a 160 118 160 132
t 160 144 Skip adding. Everybody needs dividing
t 160 168 See what they know, then plan the teaching

Peer assessment ?
o 60 26 11
b 26 40 68 34 Eva
o 260 26 11
b 226 40 68 34 Jan
>a 98 48 222 48 good start
>a 222 68 98 68
t 160 88 add an example
b 124 100 72 28 teacher
t 160 150 Pupils read and judge each other's work.
t 160 167 The teacher only gives the rules for it

Flipped classroom ?
T 24 8 80,96,96 ,at home,at school|usual way,tasks alone,explanation|*this way,*video at 6 pm,*tasks with help
>a 150 78 226 100
>a 226 78 150 100
t 160 126 The two columns change places.
t 160 152 The teacher is there
t 160 169 when the difficult part comes

Direct instruction ?
f 6 6 96 116 1. I do
O 38 58 10
o 72 74 7
t 54 106 you watch
f 112 6 96 116 2. We do
O 146 62 10
O 174 66 7
t 160 106 together
f 218 6 96 116 3. You do
o 250 58 10
O 284 74 7
t 266 106 I watch
t 160 148 The teacher shows every step clearly
t 160 166 and then lets go, little by little

Wait time ?
b 8 10 126 34 Why is the sea salty?
- 20 78 300 78
O 30 78 6
a 42 66 180 24 1 ... 2 ... 3 ... quiet
O 234 78 6
t 270 62 5 hands up
t 30 104 question
t 236 104 answer
t 160 134 Do not help and do not speak yet.
t 160 155 Three quiet seconds feel long,
t 160 172 but the slow thinkers need them

Mastery learning ?
b 8 40 74 40 unit 1
> 86 60 112 60
a 116 40 78 40 test:^80 %?
>a 198 60 230 60 yes
b 234 40 78 40 unit 2
>r 155 84 155 106 no
r 100 110 110 24 practise more
> 96 122 45 84
t 160 154 Nobody goes on with holes.
t 160 171 The time can differ, the level cannot

Growth mindset ?
b 14 14 130 34 I cannot do maths
> 148 31 170 31
a 174 14 134 34 I cannot do it YET
- 20 124 300 124
- 60 124 60 108
- 130 124 130 94
- 60 108 54 102
-a 210 124 210 72
-a 210 96 192 82
-a 210 90 230 74
O 210 66 10
O 190 78 7
O 232 72 7
O 130 88 8
t 160 150 Being good at something is not fixed.
t 160 167 It gets bigger with practice and help

Zone of proximal development ?
o 100 70 66
O 100 70 48
o 100 70 24 alone
l 186 28 too hard today
- 154 32 182 26
-a 146 70 182 70
l 186 66 can do it
l 186 81 with a little help
t 160 154 Teach in the blue ring:
t 160 171 not too easy, not impossible

Backward design ?
b 8 40 86 46 3. lessons^each week
b 118 40 86 46 2. test^to prove it
a 228 40 84 46 1. goal: they^can budget
>a 224 63 208 63
>a 114 63 98 63
t 270 24 start here
> 20 108 300 108
t 160 124 time in the course
t 160 150 You plan from the end to the start,
t 160 167 so every lesson leads to the goal

Universal design for learning ?
b 104 6 112 28 same lesson
> 130 38 60 58
> 160 38 160 58
> 190 38 260 58
a 10 62 92 32 read the text
a 114 62 92 32 hear it
a 218 62 92 32 see a picture
b 10 102 92 28 write
b 114 102 92 28 speak
b 218 102 92 28 draw
t 160 152 Several ways in and several ways out,
t 160 169 ready for everybody from the first day

JSON ?
f 20 4 280 130 The answer of a weather server
a 36 28 248 100
l 50 44 {
l 66 62 "city": "Brno",
l 66 80 "temp": 21,
l 66 98 "next": [19, 17, 22]
l 50 116 }
t 160 152 A name in quotes, a colon, a value.
t 160 170 Every programming language can read it

HTTP method ?
T 14 6 70,110,112 ,Address,What happens|*GET,/orders/7,show it|*PUT,/orders/7,replace it|*DELETE,/orders/7,remove it|*POST,/orders,add a new one
t 160 142 One word in front of the address
t 160 162 says what you want to do there

Request body ?
f 60 4 200 130 POST /orders
l 74 42 Host: shop.cz
- 72 50 248 50
a 72 58 176 68 shoe: AX-200^size: 42^pieces: 1
t 160 152 The sheet inside the envelope:
t 160 170 the data you send along

Query parameter ?
b 10 14 124 34 shop.cz/shoes
a 138 14 172 34 ?color=red&size=42
t 72 66 the page
t 224 66 your wishes
> 160 72 160 92
b 30 96 80 32 red 42
b 120 96 80 32 red 42
b 210 96 80 32 red 42
t 160 152 The part after the question mark
t 160 170 filters what comes back

CRUD ?
f 40 2 240 134 Contacts
b 52 26 116 102 Eva Nova^Jan Dub^Jana Mala
a 180 26 88 23 Add
a 180 52 88 23 Show
a 180 78 88 23 Change
a 180 104 88 23 Remove
t 160 154 The four basic things
t 160 171 you do with anything you save

HTTP header ?
f 50 4 220 134 A request to the server
a 62 28 196 62 Accept-Language: cs^Accept: application/json^User-Agent: Firefox
b 62 96 196 36 the data itself:^size 42, red
t 160 155 Notes on the outside of the parcel,
t 160 172 read before anybody opens it

Error handling ?
f 8 6 146 126 Forgotten
r 20 36 122 42 TypeError^in line 9
t 81 104 white page,
t 81 120 text lost
f 166 6 146 126 Planned
a 178 36 122 42 Could not save.^Your text is safe.
s 194 90 90 30 Try again
t 160 154 Things will break. Decide before
t 160 171 what the program does then

SDK ?
f 8 6 146 126 By hand
l 22 46 1. build the call
l 22 64 2. sign it
l 22 82 3. send it
l 22 100 4. read the answer
l 22 118 5. try again
f 166 6 146 126 With their package
a 178 48 122 34 pay.charge(500)
t 239 106 one line
t 160 154 The payment company gives you
t 160 171 a ready toolbox for your language

API gateway ?
b 6 8 64 30 Web
b 6 54 64 30 Phone
b 6 100 64 30 Partner
> 70 23 110 46
> 70 69 110 69
> 70 115 110 92
a 114 24 86 90 One door:^login^limits^directions
> 200 46 238 23
> 200 69 238 69
> 200 92 238 115
b 242 8 72 30 Orders
b 242 54 72 30 Users
b 242 100 72 30 Payments
t 160 152 Callers know only one address.
t 160 170 The services stay behind it

Async/await ?
l 10 20 One worker stands and waits
b 10 28 52 26 Eva
r 64 28 122 26 waits for data
b 188 28 52 26 Eva
b 242 28 68 26 Jan
l 10 86 One worker pauses and helps Jan
b 10 94 52 26 Eva
a 64 94 68 26 Jan
g 134 94 52 26 free
b 188 94 52 26 Eva
t 160 146 The code says: pause me here,
t 160 164 wake me when the data has arrived

Time to live ?
a 8 14 88 46 500 CZK^60 s left
> 96 37 112 37
a 116 14 88 46 500 CZK^20 s left
> 204 37 220 37
g 224 14 88 46 thrown away^0 s left
> 268 60 268 86
b 206 90 106 34 ask again
t 160 148 A stored answer with a date
t 160 166 like the one on a milk carton

Presigned URL ?
b 6 12 84 42 Server
> 90 33 144 33 makes
a 148 4 166 58 files.cz/cv.pdf^?expires=10min^&signature=9f3c
~ 170 64 62 92
b 6 94 84 34 Visitor
> 90 112 218 112 opens one file
c 222 84 92 50 Private^files
t 160 154 No login needed, but after
t 160 171 ten minutes the link is dead

gRPC ?
f 6 6 128 80 stock.proto
l 18 46 GetStock(id)
l 18 66 returns count
~ 134 36 182 24
~ 134 56 182 74
b 186 6 128 32 Python code
b 186 56 128 32 Go code
a 40 100 240 30 small binary messages, HTTP/2
t 160 152 One contract file makes code for both.
t 160 170 Call the far function like your own

Correlation ID ?
T 20 6 70,80,130 Service,Number,Log line|Shop,*7f3a,order sent|Pay,~c901,~paid|Stock,*7f3a,2 left|Pay,*7f3a,!card refused
t 160 142 Search for 7f3a and follow
t 160 160 one click through all services

Repository pattern ?
b 6 40 88 50 Rules for^orders
> 94 65 118 65
a 122 28 84 74 find(id)^save(order)^delete(id)
> 206 50 236 32
~ 206 80 236 106
c 240 8 74 46 Tables
g 240 88 74 38 A list^in tests
t 160 150 The rules never see any SQL.
t 160 168 They only say: find it, save it

Mutex ?
b 6 12 84 30 B waits
b 6 60 84 30 C waits
-r 104 8 104 96
a 112 8 100 86 Thread A^has the key
> 212 51 236 51
b 240 32 74 38 stock:^5 to 4
t 160 122 One key for one room.
t 160 146 Only one thread at a time
t 160 164 may touch the number

Saga pattern ?
b 6 10 96 36 Book flight
> 102 28 114 28
b 118 10 90 36 Book hotel
> 208 28 220 28
r 224 10 90 36 No car left
>r 269 46 212 90
a 118 76 90 36 Cancel hotel
>r 118 94 106 94
a 6 76 96 36 Cancel flight
t 160 144 Three companies, no common undo button:
t 160 162 take back each step, the last one first

Transactional outbox ?
f 6 6 172 112 Saved in one step
b 18 34 148 32 orders: number 7
a 18 76 148 32 to send: number 7
> 178 92 194 92
b 198 74 50 36 Sender
> 248 92 262 92
b 266 74 48 36 Queue
t 160 144 Both rows are saved, or none is.
t 160 162 The message leaves a moment later

Cache stampede ?
- 30 8 30 112
- 30 112 306 112
-a 30 102 150 102
-r 150 102 156 20
-r 156 20 196 20
-r 196 20 206 102
-a 206 102 306 102
t 84 54 work for^the database
tr 256 48 900 equal^questions
t 150 128 12:00
t 160 152 The stored copy ran out at noon,
t 160 170 and everybody rebuilt it at once

WHERE clause ?
a 70 4 180 28 only if city = 'Brno'
T 40 40 80,80,80 Name,City,Total|*Eva,*Brno,*500|~Petr,~Praha,~300|*Jana,*Brno,*900
t 160 150 Rows that pass the test stay.
t 160 168 All others are left out

One-to-many relationship ?
a 20 50 90 40 Eva
- 110 62 206 26
- 110 70 206 70
- 110 78 206 114
b 206 10 94 32 Order 1
b 206 54 94 32 Order 2
b 206 98 94 32 Order 3
t 160 152 Eva has three orders.
t 160 170 Each order belongs to Eva alone

Entity-relationship diagram ?
f 6 14 84 92 Customer
l 18 54 id
l 18 74 name
l 18 94 email
f 118 14 84 92 Order
l 124 54 id
l 124 74 customer_id
l 124 94 product_id
f 230 14 84 92 Product
l 242 54 id
l 242 74 name
l 242 94 price
-a 90 66 118 66
-a 108 66 118 58
-a 108 66 118 74
-a 202 66 230 66
-a 212 66 202 58
-a 212 66 202 74
t 160 138 A map of the database:
t 160 156 the tables and how they connect

UUID ?
b 8 8 84 44 Phone A^offline
> 92 30 112 30
a 116 8 196 44 3f2b8c1e-9a4d-4e7b-^8f21-6c5d0a9b7e34
b 8 68 84 44 Phone B^offline
> 92 90 112 90
a 116 68 196 44 b71d04a9-2c6f-4d18-^a3e5-904f1b8c72d6
t 160 140 Nobody asked for the next free number,
t 160 158 and still the two will not be the same

Auto-increment ?
T 130 6 60,110 id,name|*1,Eva|*2,Petr|*3,Jana|*4,Jan
b 10 90 86 30 add: Jan
> 96 105 126 105
t 160 144 You give only the name.
t 160 162 The database counts on by itself

Timestamp ?
T 14 10 92,200 Event,Saved value|Order placed,*2026-03-14 09:26:53 UTC|Order paid,*2026-03-14 09:27:10 UTC|Parcel sent,*2026-03-14 15:40:02 UTC
t 160 134 Not only the day:
t 160 152 the exact moment, to the second

Default value ?
b 8 22 96 44 New user:^name = Eva
> 104 44 124 44
T 128 22 60,64,60 name,language,active|Eva,*cs,*yes
a 128 82 184 28 not given? cs and yes
t 160 142 Nobody filled in the last two.
t 160 160 The table had an answer ready

Data integrity ?
T 20 6 80,100,100 Order no.,Customer,Pieces|1,Eva,3|2,!nobody,1|3,Jan,!-5|!3,Petr,2
t 160 138 An order for nobody, minus five pieces,
t 160 154 the same number twice.
t 160 172 Correct data has no red cells

Upsert ?
a 86 4 148 30 AX-200: 15 pieces
> 130 34 84 58
> 190 34 236 58
b 14 62 136 56 Already there?^Change 12 to 15
b 170 62 136 56 Not there yet?^Add a new row
t 160 144 One command for both cases,
t 160 162 and never the same product twice

Full table scan ?
b 60 4 200 26 find eva@x.cz
>r 20 42 300 42
r 20 52 28 20
r 56 52 28 20
r 92 52 28 20
r 128 52 28 20
r 164 52 28 20
r 200 52 28 20
r 236 52 28 20
r 272 52 28 20
r 20 80 28 20
r 56 80 28 20
r 92 80 28 20
r 128 80 28 20
r 164 80 28 20
a 200 80 28 20 Eva
r 236 80 28 20
r 272 80 28 20
t 160 122 2,000,000 rows read, 1 needed
t 160 146 There is no sorted list to help,
t 160 164 so every row is opened

Composite key ?
t 130 16 only together
-a 40 24 220 24
T 40 30 90,90,60 Pupil,Course,Grade|*Eva,*Math,1|*Eva,*Art,2|*Jan,*Math,3
t 160 142 Eva is here twice. Math is here twice.
t 160 160 Eva with Math is here only once

Cascade delete ?
r 100 4 120 30 Remove Eva
>r 120 34 58 60
>r 160 34 160 60
>r 200 34 262 60
g 10 64 92 28 Order 1
g 114 64 92 28 Order 2
g 218 64 92 28 Address
>r 56 92 56 106
g 10 110 92 28 2 items
t 160 156 The parent row goes, and everything
t 160 173 that hangs on it goes too

Common table expression ?
a 10 8 300 48 WITH big_orders AS (^SELECT * FROM orders WHERE total > 900)
>a 160 56 160 76
b 10 80 300 42 SELECT city, COUNT(*)^FROM big_orders GROUP BY city
t 160 146 First give a small result a name,
t 160 164 then use the name like a table

Stored procedure ?
b 6 44 92 40 Your app
> 98 64 146 64 call
c 150 4 164 122
a 162 42 140 66 close_month()^1. add up sales^2. lock the orders
t 160 148 The steps live inside the database.
t 160 166 The app only says the name

Backfill ?
T 8 28 40,90 id,country|1,!empty|2,!empty|3,CZ
t 73 18 new column added
>a 140 72 180 72
T 184 28 40,90 id,country|1,*CZ|2,*SK|3,CZ
t 249 18 a day later
t 160 144 New rows get a value on their own.
t 160 162 A job adds it to the old ones

Data lake ?
b 8 4 68 28 logs
b 86 4 68 28 photos
b 164 4 68 28 tables
b 242 4 70 28 PDFs
> 42 32 70 58
> 120 32 130 56
> 198 32 188 56
> 277 32 250 58
C 30 56 260 76 all kept raw, just as they came
t 160 152 Pour everything in first.
t 160 170 Decide later what you need

Write-ahead log ?
b 6 40 82 42 Change^5 to 4
>a 88 52 116 36
a 120 6 100 44 1. note it^in a file
> 170 50 170 88
c 120 90 100 46 2. change^the table
r 240 50 74 40 Power cut^here
-r 240 70 176 70
t 160 155 After the restart, read the note
t 160 172 and finish the work

Point-in-time recovery ?
- 20 60 300 60
-a 40 60 214 60
O 40 60 7
O 214 60 7
-r 236 50 236 70
t 48 92 full copy^00:00
t 127 48 saved changes
t 206 34 back to 14:31
tr 264 92 14:32^table deleted
t 160 134 Last night's copy, then each change again,
t 160 152 and stop just before the mistake

Covering index ?
b 10 4 300 26 What is the name for jan@x.cz?
T 10 40 90,60 email,name|eva@x.cz,Eva|*jan@x.cz,*Jan|petr@x.cz,Petr
- 160 84 222 84
-r 184 76 200 92
-r 200 76 184 92
c 226 50 88 68 Big table^stays shut
t 160 150 The small sorted list already holds
t 160 168 everything the question needs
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

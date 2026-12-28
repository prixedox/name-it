// Everyday words for the search. Each line: words that people use for the same thing.
export const SAME = `
picture photo image foto pic
error mistake bug wrong fail failure problem
fast quick speed
slow lag wait delay late
begin start first
end finish last stop
big large huge
small tiny little mini short
bad worse poor
undo revert rollback restore
deploy deployment release publish
delete remove erase
buy purchase order shop
money cash cost price pay
worker employee staff colleague
boss manager
customer client buyer
website site page web
phone mobile
app program software application
again repeat retry twice second
write text type
talk speak say chat conversation
teacher lecturer
pupil student learner child
sound noise audio
music song
loud volume
robot bot ai model
password login sign
steal hacker attacker thief
break crash
copy duplicate same
change edit modify
hide secret invisible
show display appear
box frame rectangle
colour color shade
jump hop
hit punch attack strike
enemy monster
hero character player
shake tremble vibrate
smooth gentle soft
blurry blur unsharp fuzzy
dark black shadow
light bright lamp
list table
job work task
guess predict prediction
check test verify exam
story plot tale
old previous
new fresh
split divide cut separate part
join connect combine merge together
near close
far distance
empty blank nothing
question ask
answer reply response
meeting call
sick ill
allow permit permission may access
cook boil
meat steak chicken
train practise practice exercise workout
muscle strength strong
rest pause break
rule law
agreement contract deal
company firm business
server computer machine
save store keep
button click tap press
letter character
number figure value amount
average mean
middle center centre
corner edge
fake false invented invent
real true
cheap save
user visitor
teach explain
remember memory
goal aim target
hire recruit candidate applicant
quit leave resign
`.trim().split("\n").map((l) => l.split(" "));
/** Irregular forms, form:base. */
export const FORMS = new Map("bought:buy sold:sell paid:pay sent:send wrote:write written:write broke:break broken:break fell:fall hidden:hide hid:hide shown:show lost:lose left:leave leaves:leave kept:keep told:tell said:say ran:run stole:steal stolen:steal grew:grow worse:bad men:man women:woman children:child kids:child kid:child feet:foot taught:teach thought:think found:find knew:know known:know spent:spend built:build stuck:stick forgot:forget forgotten:forget came:come drew:draw drawn:draw chose:choose chosen:choose began:begin spoke:speak spoken:speak heard:hear held:hold won:win cheaper:cheap dying:die".split(" ").map((x) => x.split(":")));

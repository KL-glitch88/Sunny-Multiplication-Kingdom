function scene(t){
 if(t===2)return '<div class="meadow"><img class="friend" src="art/bunny.webp" alt="Twin Bunny waving in the meadow"></div>'
 return guardianScene(t)
}
// x, y, width, height on the transparent 2172 × 724 sheet.
const stages=[
 [36,485,206,211,'Egg'],
 [310,390,247,300,'Hatchling'],
 [625,202,320,491,'Explorer'],
 [996,53,401,645,'Guardian'],
 [1410,0,750,700,'Legendary']
]

const seaStars=[
 [47,339,244,272],[325,292,330,319],[686,195,420,404],
 [1118,144,469,465],[1588,56,584,562]
]
const robots=[
 [15,315,287,329],[318,202,312,441],[665,129,398,518],
 [1073,76,463,572],[1539,10,633,644]
]
function growth(r){
 return r.days>=3?4:r.days>=2?3:r.right?2:r.done?1:0
}
function creature(table,stage){
 const [frames,file]=({2:[stages,"stages"],3:[dragons,"pip"],4:[foxes,"frost"],5:[seaStars,"starry"],10:[robots,"decabot"]})[table]
 const [x,y,w,h]=frames[stage]
 return `<svg class="sprite" style="aspect-ratio:${w} / ${h}" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${stages[stage][4]}" preserveAspectRatio="xMidYMax meet">
 <svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden"><image x="-${x}" y="-${y}" href="art/${file}.webp" width="2172" height="724"/></svg></svg>`
}
function guardianScene(table,extra=''){
 return `<div class="meadow ${table===4?'cavern':table===3?'orchard':table===5?'beach':'city'} ${extra}"><div class="friend">${creature(table,3)}</div></div>`
}
const dragons=[
 [9,310,297,308],[340,253,313,363],[695,127,341,486],
 [1081,89,462,529],[1552,44,619,579]
]
const foxes=[
 [13,340,234,281],[266,265,315,356],[608,164,417,461],
 [1043,97,505,528],[1558,12,603,633]
]

function scene(t){
 if(t===2)return '<div class="meadow"><img class="friend" src="art/bunny.webp" alt="Twin Bunny waving in the meadow"></div>'
 if(t===5)return beachScene()
 const [sky,land,fur]=['#978dee','#716dbe','#77e8db']
 const shape='<path d="M150 70V43M90 119H73m137 0h18"/><circle cx="150" cy="38" r="10" fill="#ffdd63"/><rect x="110" y="124" width="80" height="55" rx="17"/><rect x="88" y="65" width="124" height="85" rx="25"/><rect x="102" y="82" width="96" height="55" rx="17" fill="#f5ffff"/><path d="M135 164h30" stroke="#463465" stroke-linecap="round"/>'
 return `<svg viewBox="0 0 300 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="300" height="210" fill="${sky}"/><circle cx="247" cy="47" r="30" fill="#fff1b1"/>
 <path fill="#fff" opacity=".7" d="M0 63Q15 32 34 48Q55 10 73 51Q96 47 97 63ZM201 80Q213 60 236 68Q253 40 274 66Q292 62 300 80Z"/>
 <path fill="${land}" d="M0 154Q57 57 142 140Q240 70 300 131V210H0Z"/>
 ${t===10?Array.from({length:10},(_,i)=>`<rect x="${i*31}" y="${94+i%3*21}" width="26" height="94" rx="5" fill="#483f8d"/><rect x="${i*31+5}" y="${101+i%3*21}" width="15" height="6" fill="#ffe78d"/>`).join(''):''}
 <path fill="${t===2?'#c3ef89':t===5?'#ffe69f':'#ccbaff'}" d="M0 177Q142 130 300 177V210H0Z"/>
 <ellipse cx="150" cy="179" rx="67" ry="10" fill="#352055" opacity=".18"/>
 <g class="friend"><g stroke="#49325a" stroke-width="4.5" fill="${fur}" stroke-linejoin="round">${shape}</g>
 <g fill="#392b51"><ellipse cx="130" cy="108" rx="6" ry="9"/><ellipse cx="170" cy="108" rx="6" ry="9"/></g>
 <path d="M142 119q8 11 16 0" fill="none" stroke="#392b51" stroke-width="4" stroke-linecap="round"/>
 <path d="M116 121h7m54 0h7" stroke="#ff8695" stroke-width="7" stroke-linecap="round"/></g>
 <path fill="white" d="M52 91l4 12 11 4-11 4-4 12-4-12-11-4 11-4ZM251 130l4 12 11 4-11 4-4 12-4-12-11-4 11-4Z"/>
 </svg>`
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
function growth(r){
 return r.days>=3?4:r.days>=2?3:r.right?2:r.done?1:0
}
function creature(table,stage){
 const beach=table===5
 const [x,y,w,h]=(beach?seaStars:stages)[stage]
 return `<svg class="sprite" style="aspect-ratio:${w} / ${h}" viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${stages[stage][4]}" preserveAspectRatio="xMidYMax meet">
 <svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden"><image x="-${x}" y="-${y}" href="art/${beach?'starry':'stages'}.webp" width="2172" height="724"/></svg></svg>`
}
function beachScene(extra=''){
 return `<div class="meadow beach ${extra}"><div class="friend">${creature(5,3)}</div></div>`
}

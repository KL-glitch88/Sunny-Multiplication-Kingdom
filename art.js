// Original vector guardians. Keep the 300 by 210 frame for replacement art.
function scene(t){
 const [sky,land,fur]=({2:['#83dfeb','#82cd75','#fff4e1'],5:['#ffb098','#2ccad6','#ff975d'],10:['#978dee','#716dbe','#77e8db']})[t]
 const shape=t===2?
 '<ellipse cx="128" cy="68" rx="15" ry="42" transform="rotate(-16 128 68)"/><ellipse cx="172" cy="68" rx="15" ry="42" transform="rotate(16 172 68)"/><path stroke="#ffaba8" stroke-linecap="round" stroke-width="10" d="M122 47l8 29m48-29-8 29"/><ellipse cx="150" cy="139" rx="41" ry="37"/><ellipse cx="150" cy="111" rx="54" ry="43"/><path fill="#ffaf50" d="M117 147l54-8-21 31Z"/><path fill="#89d860" d="M169 140q22-36 16-4 28 6-16 4Z"/>':
 t===5?'<path d="M139 49Q150 25 161 49L179 85 221 92Q246 97 225 114L195 139 201 174Q204 195 183 184L150 166 114 184Q94 194 99 171L105 139 74 112Q56 95 81 92L121 85Z"/><circle cx="147" cy="69" r="5" fill="#ffe787" stroke="none"/>':
 '<path d="M150 70V43M90 119H73m137 0h18"/><circle cx="150" cy="38" r="10" fill="#ffdd63"/><rect x="110" y="124" width="80" height="55" rx="17"/><rect x="88" y="65" width="124" height="85" rx="25"/><rect x="102" y="82" width="96" height="55" rx="17" fill="#f5ffff"/><path d="M135 164h30" stroke="#463465" stroke-linecap="round"/>'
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

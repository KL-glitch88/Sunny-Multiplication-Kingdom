const $=id=>document.getElementById(id)
const worlds={
 2:['Bunny Meadow','Twin Bunny','🐰','🥕','Give each bunny 2 carrots.'],
 3:['Dragon Orchard','Pip','🐲','🍓','Give each dragon 3 strawberries.'],
 4:['Crystal Cavern','Frost','🦊','💎','Give each fox 4 crystals.'],
 5:['Starfish Beach','Starry','⭐','🐚','Give each starfish 5 shells.'],
 10:['Robot City','Decabot','🤖','🔋','Give each robot 10 batteries.']
}
const tables=[2,3,4,5,10], numbers=Array.from({length:10},(_,i)=>i+1)
const key='sunny.kingdom.v1'
let save={stars:0,facts:{}},offline=false
try{save=JSON.parse(localStorage.getItem(key))||save}catch{offline=true}
function persist(){
 try{localStorage.setItem(key,JSON.stringify(save))}catch{offline=true}
}
const date=()=>Math.floor((Date.now()+28800000)/86400000)
const fact=(t,n)=>save.facts[t+'-'+n]||{tries:0,right:0,days:0,due:0}
const count=t=>numbers.filter(n=>fact(t,n).done).length
let t,n,round,queue,answer,helped,entry,ink=false,missed
function show(html){
 $('stars').textContent='⭐ '+save.stars
 $('stage').innerHTML=html+(offline?'<p>Progress is temporary. Storage is unavailable.</p>':'')
 window.scrollTo(0,0)
}
function home(){
 show(`<small>Sunny’s adventure</small><h1>Multiplication Kingdom</h1>
 <p>Pick an island. Hatch ten eggs to wake its guardian!</p>
 <div class="worlds">${tables.map(x=>`<button onclick="start(${x})">${scene(x)}
 <section>${worlds[x][0]}<span>× ${x} &nbsp; · &nbsp; ${count(x)} / 10 eggs</span>
 <div class="track"><i style="width:${count(x)*10}%"></i></div>
 ${count(x)===10?'Play again':'Explore →'}</section></button>`).join('')}</div>
 <button onclick="album(false)">🥚 My hatchery</button> <div class="bonus"><button class="quiet" onclick="picnic()">🍓 Dragon Picnic</button> <button class="quiet" onclick="doubleGems()">💎 Crystal Doubles</button> <button class="quiet" onclick="shellRun()">🐚 Shell Trail</button> <button class="quiet" onclick="powerUp()">⚡ Power Up</button></div>`)
}
function dayMeter(r){
 const wins=Math.max(0,Math.min(3,r.days||0))
 return `<span class="days" aria-label="${wins} of 3 days won">${'●'.repeat(wins)}${'○'.repeat(3-wins)}</span>`
}
function album(parent){
 show(`<div class="panel"><h2>${parent?'Parent Corner':'My hatchery'}</h2>
 <p>${parent?'Independent scores count first attempts without help. Guided rounds are excluded. Progress stays in this browser.':'Hatch an egg, solve it on your own. Each dot is a day won without help. Three dots unlock Legendary. Tap a tile to practise.'}</p>
 ${tables.map(x=>`<small>${worlds[x][0]} · × ${x}</small>
 ${count(x)===10?`<div class="hero">${scene(x)}</div>${worlds[x][1]} is awake!`:''}
 ${parent?`<table><tr><th>Fact</th><th>Independent</th><th>Guided</th><th>Days won</th></tr>${numbers.map(i=>{
 const r=fact(x,i)
 return `<tr><td>${i} × ${x}</td><td>${r.right} / ${r.tries}</td><td>${r.guided||0}</td><td>${r.days}</td></tr>`
 }).join('')}</table><br>`:`<div class="grid">${numbers.map(i=>`<button onclick="start(${x},${i})"><strong>${creature(x,growth(fact(x,i)))}</strong>${i} × ${x}${dayMeter(fact(x,i))}</button>`).join('')}</div>`}`).join('')}
 <button onclick="home()">Islands</button></div>`)
}
// Revisit weak facts, introduce new groups, then review due facts.
function start(x,focus){
 t=x
 const priority=i=>{
 const r=fact(t,i)
 if(!r.done)return 1+i/100
 if(!r.right)return 0.5+Math.random()*.2
 return (r.due<=date()?0:2)+Math.random()*.4
 }
 const sorted=numbers.map(i=>[i,priority(i)]).sort((a,b)=>a[1]-b[1]).map(a=>a[0])
 const fresh=numbers.find(i=>!fact(t,i).done)
 queue=[...new Set([focus,fresh,...sorted].filter(Boolean))].slice(0,4)
 round=0
 next()
}
function next(){
 if(round===queue.length){
 show(`<div class="panel"><small>Mission complete</small><div class="hero">${scene(t)}</div>
 <h2>${count(t)===10?worlds[t][1]+' is awake!':'Four stars for you!'}</h2>
 <p>${count(t)} of 10 eggs hatched in ${worlds[t][0]}.</p>
 ${t===3?'<p><button onclick="picnic()">🍓 Play Dragon Picnic</button></p>':''}
 ${t===4?'<p><button onclick="doubleGems()">💎 Play Crystal Doubles</button></p>':''}
 ${t===5?'<p><button onclick="shellRun()">🐚 Play Shell Trail</button></p>':''}
 ${t===10?'<p><button onclick="powerUp()">⚡ Play Power Up</button></p>':''}
 <button onclick="start(t)">Play again</button> <button class="quiet" onclick="album(false)">My hatchery</button></div>`)
 return
 }
 n=queue[round]
 missed=false
 helped=false
 if(!fact(t,n).done)build()
 else ask()
}
function heading(){
 return `<small>${worlds[t][0]} · ${round+1} of 4</small>`
}
function objects(){
 return '<b style="--n:'+(t===4?2:Math.min(t,5))+'">'+('<span>'+worlds[t][3]+'</span>').repeat(t)+'</b>'
}
let filled
function build(){
 helped=true
 filled=0
 show(`<div class="panel">${heading()}<h2>${worlds[t][4]}</h2>
 ${t===2?'<div class="lesson meadow"><img src="art/bunny.webp" alt=""></div>':guardianScene(t,'lesson')}<p>Tap each friend to fill a group.</p><div class="groups">
 ${Array.from({length:n},(_,i)=>`<button aria-label="Fill group ${i+1}" onclick="fillGroup(this)">${t===2?worlds[t][2]:creature(t,1)}</button>`).join('')}
 </div><h2 id="tally" aria-live="polite">0</h2><div id="go"></div></div>`)
}
function fillGroup(el){
 if(el.disabled)return
 el.disabled=true
 el.style.opacity=1
 el.innerHTML=objects()
 filled++
 $('tally').textContent=numbers.slice(0,filled).map(i=>i*t).join(' → ')
 if(filled===n)$('go').innerHTML=`${t===4?'<p>Two pairs per fox! Double '+(n*2)+' to get '+(n*4)+'.</p>':''}<p>${Array(n).fill(t).join(' + ')} = ${n*t}</p><button onclick="ask()">Try it from memory →</button>`
}
function ask(){
 entry=''
 answer=n*t
 show(`<div class="panel">${heading()}<p>${n} groups of ${t}. How many altogether?</p>
 <h1>${n} × ${t} = <span id="answer">?</span></h1>
 <div id="feedback" role="status"></div>
 <div id="input"></div>
 <button class="quiet" onclick="build()">Show groups</button>
 <button class="quiet" id="mode" onclick="ink=!ink;controls()"></button></div>`)
 controls()
}
function controls(){
 entry=''
 $('answer').textContent='?'
 $('mode').textContent=ink?'Use keypad':'✎ Write digits'
 if(!ink){
 $('input').innerHTML='<div class="keys">'+[1,2,3,4,5,6,7,8,9,'⌫',0,'Go'].map(k=>`<button onclick="press('${k}')">${k}</button>`).join('')+'</div>'
 return
 }
 $('input').innerHTML='<p>Write one digit per box. Check what I read.</p>'+('<canvas width="180" height="210"></canvas>').repeat(3)+'<p><button class="quiet" onclick="controls()">Clear</button> <button onclick="check()">Go</button></p>'
 const boxes=[...document.querySelectorAll('canvas')]
 boxes.forEach(c=>{
 const ctx=c.getContext('2d')
 ctx.lineWidth=15
 ctx.lineCap='round'
 ctx.strokeStyle='#332965'
 function point(e){
 const b=c.getBoundingClientRect()
 return [(e.clientX-b.left)*180/b.width,(e.clientY-b.top)*210/b.height]
 }
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);ctx.beginPath();ctx.moveTo(...point(e))}
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){ctx.lineTo(...point(e));ctx.stroke()}}
 c.onpointerup=()=>{
 entry=boxes.map(box=>inkPredict(inkSample(box))?.digit??'').join('')
 $('answer').textContent=entry||'?'
 }
 })
}
function press(k){
 if(k==='Go')return check()
 if(k==='⌫')entry=entry.slice(0,-1)
 else if(entry.length<3)entry+=k
 $('answer').textContent=entry||'?'
}
document.addEventListener('keydown',e=>{
 if(!$('answer')||ink||e.altKey||e.ctrlKey||e.metaKey)return
 if(/^([0-9]|Backspace|Enter)$/.test(e.key)){
 e.preventDefault()
 press(e.key==='Enter'?'Go':e.key==='Backspace'?'⌫':e.key)
 }
})
function check(){
 if(!entry||!$('answer'))return
 const r=fact(t,n)
 save.facts[t+'-'+n]=r
 const ok=Number(entry)===answer
 if(!missed&&!helped){
 r.tries++
 if(ok){
 r.right++
 if(r.last!==date()){
 r.last=date()
 r.days++
 r.due=date()+[1,3,7,14,30][Math.min(4,r.days-1)]
 }
 }else r.due=0
 }
 if(!ok){
 missed=true
 persist()
 controls()
 $('feedback').textContent='Try again or tap Show groups.'
 return
 }
 if(helped)r.guided=(r.guided||0)+1
 const first=!r.done
 r.done=true
 save.stars++
 round++
 persist()
 show(`<div class="panel"><small>+1 star</small><h1>${first?'It hatched!':'You got it!'}</h1>
 <div class="reward ${t===4?'cavern':t===3?'orchard':t===5?'beach':t===10?'city':''}">${creature(t,growth(r))}</div><small>${stages[growth(r)][4]}</small>${dayMeter(r)}
 <h2>${n} × ${t} = ${answer}</h2><p>Turn it around! ${t} × ${n} = ${answer}</p>
 <button onclick="next()">${round===4?'See reward':'Next friend'} →</button></div>`)
}
home()

// Bonus practice is separate from first-try scores and daily evolution.
function shellRun(){
 const shells=numbers.map(i=>i*5)
 for(let i=shells.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[shells[i],shells[j]]=[shells[j],shells[i]]
 }
 show(`<div class="panel"><small>Starfish Beach</small><h2>Shell Trail</h2>
 ${guardianScene(5,'lesson')}
 <p>Count by fives. Start at 5 and reach 50!</p>
 <div class="grid trail">${shells.map(v=>`<button value="${v}">🐚<br>${v}</button>`).join('')}</div>
 <div id="trailStatus" role="status">Find the first shell.</div>
 <p><button class="quiet" onclick="start(5)">Practise ×5</button></p></div>`)
 let total=0
 const output=$('trailStatus')
 for(const el of document.querySelectorAll('.trail button')){
  el.onclick=()=>{
   if(+el.value!==total+5){
    output.textContent='Try adding 5 to '+total+'.'
    return
   }
   total+=5
   el.disabled=true
   el.innerHTML='✓<br>'+total
   output.textContent=(total/5)+' × 5 = '+total
   if(total===50){
    output.innerHTML='All ten shells! 10 × 5 = 50.<p><button onclick="shellRun()">Shuffle and play again</button></p>'
   }
  }
 }
}

// Each selected pack contains ten lights. No changes to mastery or stars.
function powerUp(){
 const targets=numbers.slice()
 for(let i=targets.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[targets[i],targets[j]]=[targets[j],targets[i]]
 }
 let station=0
 function loadStation(){
  const goal=targets[station]
  show(`<div class="panel"><small>Robot City · Station ${station+1} of 5</small>
  <h2>Light up ${goal*10} windows!</h2>
  ${guardianScene(10,'lesson')}
  <p>Tap a building to switch its 10 lights on or off.</p>
  <div class="grid towers">${numbers.map(i=>`<button aria-label="Building ${i}" aria-pressed="false">${'<i></i>'.repeat(10)}</button>`).join('')}</div>
  <h2 id="lights" aria-live="polite">0 × 10 = 0</h2>
  <div id="tip" role="status"></div>
  <button id="power">Check lights</button></div>`)
  const blocks=[...document.querySelectorAll('.towers button')]
  let on=0
  blocks.forEach(block=>block.onclick=()=>{
   const active=block.getAttribute('aria-pressed')==='true'
   block.setAttribute('aria-pressed',String(!active))
   on+=active?-1:1
   $('lights').textContent=on+' × 10 = '+on*10
   $('tip').textContent=''
  })
  $('power').onclick=()=>{
   if(on!==goal){
    $('tip').textContent=on<goal?'More lights needed!':'Too bright! Switch some off.'
    return
   }
   blocks.forEach(block=>block.disabled=true)
   station++
   $('tip').textContent=station===5?'All five stations powered!':'Station powered!'
   $('power').textContent=station===5?'Back to Robot City':'Next station →'
   $('power').onclick=station===5?()=>start(10):loadStation
  }
 }
 loadStation()
}

// Work backwards from the total to the number of groups.
function picnic(){
 const pool=numbers.slice()
 function serve(){
  const groups=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  const total=groups*3
  show(`<div class="panel"><small>Dragon Picnic · ${10-pool.length} of 5</small>
  <h2>Pip picked ${total} strawberries!</h2>
  ${guardianScene(3,'lesson')}
  <p>Each dragon eats 3 berries. How many dragons can Pip feed with no berries left?</p>
  <div id="berries" aria-label="${groups} groups of three">${'<span>🍓🍓🍓</span>'.repeat(groups)}</div>
  <div class="grid guests">${numbers.map(i=>`<button value="${i}">${i}</button>`).join('')}</div>
  <div role="status" id="picnicTip">Choose the number of dragons.</div>
  <div id="continue"></div></div>`)
  const choices=document.querySelectorAll('.guests button')
  choices.forEach(btn=>btn.onclick=()=>{
   const guess=Number(btn.value)
   const tip=$('picnicTip')
   document.querySelectorAll('#berries span').forEach((el,i)=>el.classList.toggle('served',i<guess))
   if(guess!==groups){
    tip.textContent=guess<groups?`${guess} × 3 = ${guess*3}. You still have ${total-guess*3} berries!`:`${guess} × 3 = ${guess*3}. Try fewer dragons.`
    return
   }
   choices.forEach(el=>el.disabled=true)
   btn.classList.add('correct')
   const done=pool.length===5
   tip.textContent=`${groups} × 3 = ${total}. ${done?'Picnic complete!':'Just enough for everyone!'}`
   $('continue').innerHTML=done?'<p><button onclick="picnic()">Play again</button> <button class="quiet" onclick="start(3)">Practise ×3</button></p>':'<p><button>Next picnic →</button></p>'
   if(!done)$('continue').querySelector('button').onclick=serve
  })
 }
 serve()
}

// Each fox starts with one pair. Mirror the pairs to connect ×2 with ×4.
function doubleGems(){
 const pool=numbers.slice()
 function play(){
  const foxCount=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  const pairs=foxCount*2
  show(`<div class="panel"><small>Crystal Doubles · ${10-pool.length} of 5</small>
   <h2 id="challenge"></h2>
   ${guardianScene(4,'lesson')}
   <div id="gems" aria-hidden="true">${'<span>💎💎<br><i>💎💎</i></span>'.repeat(foxCount)}</div>
   <p id="clue"></p><div id="picks"></div><p role="status" id="gemTip"></p>
   <div id="gemNext"></div></div>`)
  function choose(doubled){
   const target=doubled?pairs*2:pairs
   $('challenge').textContent=foxCount+' × '+(doubled?4:2)+' = ?'
   $('clue').textContent=doubled?
    `Frost added another pair to every group. What is ${pairs} + ${pairs}?`:
    'Count the bright crystals. Each group has 2.'
   $('gems').classList.toggle('lit',doubled)
   const tip=$('gemTip')
   tip.textContent=''
   const options=[target,target+2,target>2?target-2:target+4]
   for(let i=2;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[options[i],options[j]]=[options[j],options[i]]
   }
   $('picks').innerHTML=options.map(v=>`<button value="${v}">${v}</button>`).join('')
   $('picks').querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
    if(+btn.value!==target){
     tip.textContent=doubled?'Count the top row, then add the bottom row.':'Count in twos. Skip the dim crystals.'
     return
    }
    if(!doubled)return choose(true)
    $('picks').replaceChildren()
    $('challenge').textContent=foxCount+' × 4 = '+target
    $('clue').textContent=`${pairs} + ${pairs} = ${target}`
    const done=pool.length===5
    tip.textContent=done?'All five caves are sparkling!':'You doubled it!'
    $('gemNext').innerHTML=done?'<button onclick="doubleGems()">Play again</button> <button class="quiet" onclick="start(4)">Practise ×4</button>':'<button>Next cave →</button>'
    if(!done)$('gemNext').firstElementChild.onclick=play
   })
  }
  choose(false)
 }
 play()
}

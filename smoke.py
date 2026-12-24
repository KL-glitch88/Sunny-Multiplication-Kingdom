from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM'))
 a=b.new_page(viewport={'width':360,'height':780})
 errors=[]
 a.on('pageerror',lambda e: errors.append(str(e)))
 a.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 a.set_default_timeout(2000)
 for j in range(5):
  a.locator('.worlds button').nth(j).click()
  for k in range(4):
   for x in a.locator('.groups button').all():x.click()
   a.locator('#go button').click()
   if k==0:
    a.locator('#mode').click()
    a.locator('canvas').first.evaluate("""c=>{let g=c.getContext('2d');g.lineWidth=15;g.beginPath();g.ellipse(90,110,45,75,0,0,Math.PI*2);g.stroke();c.onpointerup()}""")
    print('ink',a.locator('#answer').inner_text())
    a.locator('#mode').click()
    a.keyboard.type('0')
    a.keyboard.press('Enter')
    assert 'again' in a.locator('#feedback').inner_text()
   a.keyboard.type(str((k+1)*[2,3,4,5,10][j]))
   a.keyboard.press('Enter')
   a.locator('.panel button').click()
  a.reload()
  assert a.locator('#stars').inner_text().endswith(str(4*(j+1)))
 a.locator('.worlds button').first.click()
 a.evaluate("""()=>{for(let i=0;i<4;i++){if(document.querySelector('.groups')){document.querySelectorAll('.groups button').forEach(b=>b.click());ask()}entry=String(answer);check();next()}}""")
 a.get_by_text('Parents',exact=True).click()
 assert a.evaluate('Object.values(save.facts).filter(r=>r.right===1 && r.guided===1).length')==3
 assert a.evaluate('document.body.scrollWidth')<=360
 print(errors)
 assert not errors
 # Shell Trail is a free practice round and never changes scores.
 before=a.evaluate('JSON.stringify(save)')
 a.evaluate('shellRun()')
 a.locator('.trail [value="10"]').click()
 assert a.locator('.trail :disabled').count()==0
 for value in range(5,51,5):
  a.locator(f'.trail [value="{value}"]').click()
 assert 'All ten' in a.locator('#trailStatus').inner_text()
 assert a.evaluate('JSON.stringify(save)')==before
 # Simulate new Perth days with the same fact in a disposable profile.
 a.evaluate('window.testTime=Date.now(); Date.now=()=>window.testTime')
 for day in [1,1,2,3]:
  a.evaluate('start(5,1)')
  a.keyboard.type('5')
  a.keyboard.press('Enter')
  assert a.evaluate('fact(5,1).days')==day
  if day==1 and a.evaluate('window.repeated!==true'):
   a.evaluate('window.repeated=true')
  else:
   a.evaluate('window.testTime+=86400000')
 assert a.locator('.reward svg.sprite').get_attribute('aria-label')=='Legendary'
 assert not errors
 # Five different targets, ten windows per building, and no score changes.
 before=a.evaluate('JSON.stringify(save)')
 a.evaluate('powerUp()')
 seen=set()
 for station in range(5):
  goal=int(a.locator('h2').first.inner_text().split()[2])
  assert goal in range(10,101,10) and goal not in seen
  seen.add(goal)
  blocks=a.locator('.towers button')
  blocks.first.click()
  blocks.first.click()
  a.locator('#power').click()
  assert 'More' in a.locator('#tip').inner_text()
  for i in range(goal//10):
   blocks.nth(i).click()
  assert a.locator('.towers [aria-pressed=true] i').count()==goal
  a.locator('#power').click()
  assert 'powered' in a.locator('#tip').inner_text()
  a.locator('#power').click()
 assert a.evaluate('JSON.stringify(save)')==before
 a.evaluate('start(10,10)')
 for block in a.locator('.groups button').all():block.click()
 assert a.locator('.groups b span').count()==100
 a.locator('#go button').click()
 a.keyboard.type('100')
 a.keyboard.press('Enter')
 assert '10 × 10 = 100' in a.locator('h2').inner_text()
 a.reload()
 assert a.evaluate('fact(10,10).done')
 assert not errors
 a.evaluate('home()')
 before=a.evaluate('JSON.stringify(save)')
 a.locator('.bonus button').first.click()
 seen=set()
 for i in range(5):
  groups=a.locator('#berries span').count()
  assert groups not in seen
  seen.add(groups)
  a.locator(f'.guests button[value="{groups%10+1}"]').click()
  assert not a.locator('#continue button').count()
  a.locator(f'.guests button[value="{groups}"]').click()
  assert a.locator('#berries .served').count()==groups
  if i<4:a.locator('#continue button').click()
 assert 'Picnic complete' in a.locator('#picnicTip').inner_text()
 assert a.evaluate('JSON.stringify(save)')==before
 assert not errors
 a.evaluate('home()')
 a.get_by_text('Crystal Doubles',exact=False).first.click()
 seen=set()
 for i in range(5):
  groups=a.locator('#gems span').count()
  assert groups not in seen
  seen.add(groups)
  for multiplier in [2,4]:
   goal=groups*multiplier
   assert a.locator('#challenge').inner_text()==f'{groups} × {multiplier} = ?'
   a.locator(f'#picks button:not([value="{goal}"])').first.click()
   assert a.locator('#gemTip').inner_text()
   a.locator(f'#picks button[value="{goal}"]').click()
  assert a.locator('#challenge').inner_text()==f'{groups} × 4 = {groups*4}'
  if i<4:a.locator('#gemNext button').click()
 assert 'five caves' in a.locator('#gemTip').inner_text()
 assert a.evaluate('JSON.stringify(save)')==before
 assert not errors,errors

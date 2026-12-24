from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM'))
 a=b.new_page(viewport={'width':360,'height':780})
 errors=[]
 a.on('pageerror',lambda e: errors.append(str(e)))
 a.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 a.set_default_timeout(2000)
 for j in range(3):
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
   a.keyboard.type(str((k+1)*[2,5,10][j]))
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

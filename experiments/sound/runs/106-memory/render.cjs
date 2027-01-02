const pp=require('puppeteer'),fs=require('fs'),path=require('path')
const tmp='../../../../tmp/k106/'
const {pathToFileURL}=require('url')
;(async()=>{
 const b=await pp.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']})
 try{
 const page=await b.newPage()
 await page.setRequestInterception(true)
 page.on('request',r=>/^(file|data):/.test(r.url())?r.continue():r.abort())
 page.on('pageerror',e=>console.error(e))
 await page.goto(pathToFileURL(path.resolve('index.html')).href)
 await page.evaluate(()=>ready)
 await page.click('#start')
 const test=(async()=>{
  await page.waitForSelector('#seed',{visible:true,timeout:40000})
  await page.click('#seed')
  await page.waitForFunction(()=>document.querySelector('[role=status]').textContent.includes('月白'))
  console.log(await page.evaluate(()=>[intro.ended,dew.ended,seed.hidden]))
  await page.click('#mute');await page.click('#start')
  console.log(await page.evaluate(()=>[intro.muted,dew.muted,seed.hidden,dew.currentTime]))
 })()
 const p=await b.newPage()
 await p.setContent('<canvas width="1672" height="941"></canvas><button id="start"></button><button id="seed"></button><button id="mute"></button>')
 const src=fs.readFileSync('scene.js','utf8').replace("art+(key==='logo'?'103':'100')+'-mac/'+key+'.png'",'assets[key]')
 const assets={}
 for(const k of ['spring','summer','autumn','winter','moon','logo'])
   assets[k]='data:image/png;base64,'+fs.readFileSync('../../../design/runs/'+(k==='logo'?103:100)+'-mac/'+k+'.png','base64')
 await p.evaluate(a=>window.assets=a,assets)
 await p.addScriptTag({content:src});await p.evaluate(()=>ready)
 for(let i=0;i<408;i++){
  const jpg=await p.evaluate(i=>{draw(i/24);return canvas.toDataURL('image/jpeg',.96).split(',')[1]},i)
  fs.writeFileSync(tmp+i+'.jpg',Buffer.from(jpg,'base64'))
 }
 await test
 }finally{await b.close()}
})()

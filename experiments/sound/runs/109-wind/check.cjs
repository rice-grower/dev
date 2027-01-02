const pp=require('puppeteer'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict')
const tmp=path.resolve('../../../../tmp/komachi109')
;(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--disable-background-networking','--mute-audio']})
 try{
  const p=await browser.newPage(),errors=[]
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,80))})
  await p.setRequestInterception(true)
  p.on('request',r=>/^(file|data|blob):/.test(r.url())?r.continue():r.abort())
  const cdp=await p.createCDPSession()
  await cdp.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:tmp})
  await p.setViewport({width:1280,height:860})
  await p.goto(require('url').pathToFileURL(path.resolve('index.html')).href)
  await p.screenshot({path:tmp+'/desk.png',fullPage:true})
  await p.click('#export')
  await p.click('#near')
  await p.waitForFunction(()=>document.querySelector('#phase').textContent.includes('刈り取り'),{timeout:3500})
  const before=await p.evaluate(()=>origin)
  for(let j=0;j<5;j++) {
   await p.focus('#r'+j);await p.keyboard.press('ArrowRight')
  }
  await p.waitForFunction(()=>!editing)
  console.log(await p.evaluate(()=>[index,playing,origin,sets[index]]),before)
  await p.click('#save')
  await p.click('#reset')
  await p.click('#load')
  assert.deepEqual(await p.evaluate(()=>sets[index]),[101,101,66,.05,.7])
  await p.click('#all')
  for(let n=0;n<7;n++){
   await p.waitForFunction(i=>index===i&&playing,{timeout:3000},n)
   await p.evaluate(()=>{origin=ac.currentTime-8.01})
  }
  await p.waitForFunction(()=>!playing,{timeout:3000})
  await p.click('#loop');await p.click('nav button:nth-child(6)')
  await p.evaluate(()=>{origin=ac.currentTime-8.01})
  await p.waitForFunction(()=>index===5&&playing&&ac.currentTime-origin<1,{timeout:3000})
  await p.click('#stop')
  await p.setViewport({width:390,height:844})
  await p.screenshot({path:tmp+'/mobile.png',fullPage:true})
  assert.equal(await p.evaluate(()=>document.body.scrollWidth),390)
  assert.deepEqual(errors,[])
  console.log('ok')
 }finally{await browser.close()}
})()

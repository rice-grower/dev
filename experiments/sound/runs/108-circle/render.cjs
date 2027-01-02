const pp=require('puppeteer'),fs=require('fs'),path=require('path')
const {pathToFileURL}=require('url')
const dir='../../../../tmp/k108/'
;(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']})
 try{
 const page=await browser.newPage()
 await page.setViewport({width:1600,height:1067})
 await page.setRequestInterception(true)
 page.on('request',r=>/^(file|data):/.test(r.url())?r.continue():r.abort())
 page.on('pageerror',err=>console.error(err))
 await page.goto(pathToFileURL(path.resolve('index.html')).href)
 await page.evaluate(()=>document.fonts.ready)
 const main=await page.$('main')
 for(const i of [0,...Array.from({length:24},(_,j)=>j+1)]){
  await page.evaluate(i=>draw(i/60),i)
  await main.screenshot({path:dir+i+'.png'})
 }
 for(const k of ['B','G','BG']){
  await page.click('[data-key="'+k+'"]')
  await page.waitForFunction(()=>statusText.classList.contains('done'),{timeout:4500})
  console.log(k,await page.evaluate(()=>[active.id,active.currentTime,statusText.textContent]))
  if(k==='BG'){
   await page.waitForFunction(()=>active.currentTime>3.51&&!statusText.classList.contains('done'))
   await page.waitForFunction(()=>active.currentTime>4.75&&statusText.classList.contains('done'))
  }
  await page.click('#reset')
 }
 }finally{await browser.close()}
})()

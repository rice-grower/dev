const pp=require('puppeteer'),path=require('path'),tmp='../../../../tmp/k113/',fs=require('fs')
;(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--disable-background-networking','--mute-audio']})
 try{
 const p=await browser.newPage()
 await p.setRequestInterception(true)
 p.on('request',r=>/^(file|data):/.test(r.url())?r.continue():r.abort())
 p.on('pageerror',e=>console.error(e.message))
 await p.goto(require('url').pathToFileURL(path.resolve('index.html')).href)
 await p.evaluate(()=>prepared)
 for(let i=0;i<900;i++){
 const b=await p.evaluate(i=>{const t=i/30;frame(t,t-22,t>=22?'take':'');return c.canvas.toDataURL('image/jpeg',.95).split(',')[1]},i)
 fs.writeFileSync(tmp+i+'.jpg',Buffer.from(b,'base64'))
 }
 }finally{await browser.close()}
})()

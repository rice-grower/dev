const pp=require('puppeteer'),path=require('path')
;(async()=>{
 const b=await pp.launch({headless:'shell',args:['--disable-background-networking','--mute-audio']})
 try{
 const p=await b.newPage()
 await p.setRequestInterception(true)
 p.on('request',r=>r.url().startsWith('file:')?r.continue():r.abort())
 p.on('pageerror',e=>console.error(e.message))
 await p.setViewport({width:1200,height:840})
 await p.goto(require('url').pathToFileURL(path.resolve('index.html')).href)
 await p.waitForSelector('button[data-k]:enabled',{timeout:5000})
 for(const k of ['F','G','FG']){
 await p.click('[data-k="'+k+'"]')
 await p.waitForFunction(()=>current.currentTime>.18,{timeout:3000})
 console.log(await p.evaluate(()=>[current.id,current.duration]))
 }
 await p.waitForFunction(()=>current.ended,{timeout:11000})
 await p.screenshot({path:'../../../../tmp/k110/site.png'})
 await p.click('#loop');await p.click('canvas')
 await p.evaluate(()=>{current.currentTime=7.85})
 await p.waitForFunction(()=>current.currentTime<1&&!current.paused,{timeout:3000})
 await p.click('#stop')
 console.log(await p.evaluate(()=>current===null))
 }finally{await b.close()}
})()

const pp=require('puppeteer'),fs=require('fs')
const tmp='../../../../tmp/k110/'
;(async()=>{
 const b=await pp.launch({headless:'shell',args:['--disable-background-networking']})
 try{
 const p=await b.newPage()
 await p.setContent('<canvas width="1672" height="941"></canvas>')
 await p.evaluate(a=>window.urls=a,['../../../design/runs/100-mac/autumn.png','after.png'].map(s=>'data:image/png;base64,'+fs.readFileSync(s).toString('base64')))
 await p.addScriptTag({path:'scene.js'})
 await p.evaluate(()=>ready)
 for(let i=0;i<240;i++){
 const jpg=await p.evaluate(n=>{draw(n/30);return c.canvas.toDataURL('image/jpeg',.97).split(',')[1]},i)
 fs.writeFileSync(tmp+i+'.jpg',Buffer.from(jpg,'base64'))
 }
 }finally{await b.close()}
})()

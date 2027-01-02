const pp=require('puppeteer'),assert=require('node:assert/strict');
(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--disable-background-networking','--mute-audio']});
 try{
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.setViewport({width:1440,height:1050});
 await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'index.html')).href);
 const ready=()=>p.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()))});
 await ready();
 await p.addStyleTag({content:'main{max-width:none;padding:0}header,#logos,#note{display:none}#sheet{gap:10px;padding:10px}#sheet button{font-size:20px}#sheet button:first-child{grid-column:1/-1}'});
 await p.evaluate(()=>toggle.click());await ready();
 await p.screenshot({path:'seven.jpg',type:'jpeg',quality:94,fullPage:true});
 await p.evaluate(()=>toggle.click());
 await p.setViewport({width:1672,height:941});
 for(const s of ['moon','spring','summer','autumn','winter']){
 for(const k of 'ABCDEFG'){
 await p.evaluate((s,k)=>{document.querySelector('[data-s='+s+']').click();document.querySelector('[data-k='+k+']').click()},s,k);
 await ready();assert.equal(new URL(p.url()).hash,'#'+k+'/'+s);
 if(k==='G')await p.screenshot({path:s+'.jpg',type:'jpeg',quality:96});
 }}
 await p.setViewport({width:1200,height:400});
 await p.evaluate(()=>{
   document.querySelector('main').innerHTML=['moon','spring','summer','autumn','winter'].map(s=>{
    scene=s;return frame('G');
   }).join('');
 });
 await p.addStyleTag({content:'main{display:grid;grid-template-columns:1fr 1fr;gap:5px}figure:first-child{grid-column:1/-1}'});
 await ready();
 await p.screenshot({path:'five.jpg',type:'jpeg',quality:95,fullPage:true});
 assert.deepEqual(errors,[]);console.log('35 OK');
 }finally{await browser.close()}
})()

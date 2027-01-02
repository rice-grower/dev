const pp=require('puppeteer'),assert=require('node:assert/strict');
(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
 try{
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>errors.push(r.url()));
 const base=require('url').pathToFileURL(__dirname+'/').href;
 await p.setViewport({width:1024,height:1024});
 for(const k of [...'ABCDEFG','G2']){
 await p.goto(base+k+'.svg');
 await p.screenshot({path:k+'.png'});
 }
 await p.setViewport({width:1280,height:1350});
 await p.goto(base+'index.html');
 const ready=()=>p.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()))});
 await ready();
 await (await p.$('#plate')).screenshot({path:'seven.png'});
 for(const w of [1280,390]){
 await p.setViewport({width:w,height:920});
 for(const k of 'ABCDEFG'){
 await p.click('button[value='+k+']');await ready();
 assert.equal(new URL(p.url()).hash,'#'+k);
 assert.equal(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),true);
 assert.deepEqual(await p.evaluate(()=>Array.from(document.querySelectorAll('.tray img'),i=>i.width)),[48,60,76]);
 }
 if(w===1280)await (await p.$('#sample')).screenshot({path:'sample.png'});
 }
 await p.setViewport({width:920,height:720});
 await p.goto(base+'compare.html');await ready();
 await (await p.$('main')).screenshot({path:'compare.png'});
 assert.deepEqual(errors,[]);console.log('7 icons, 2 viewport widths, 3 sample sizes OK');
 }finally{await browser.close()}
})()

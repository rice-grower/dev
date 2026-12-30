// 閲覧は index.html 単体で可。検査と紙見本の出力には Puppeteer と日本語フォントを使用。
const puppeteer=require('puppeteer'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {frame,pad}=require('./season.js');
const root=name=>path.resolve(__dirname,name);
const temp=process.argv[2];
const flow=process.argv.includes('--flow');
const preview=process.argv.includes('--preview');
(async()=>{
 const browser=await puppeteer.launch({headless:'shell',args:['--disable-background-networking']});
 try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
  await page.setOfflineMode(true);
  await page.setViewport({width:1320,height:920});
  await page.goto(pathToFileURL(root(flow?'passage.html':'index.html')).href);
  if(flow)await page.waitForSelector('body.flow input');
  await page.evaluate(()=>document.fonts.ready);
  assert.deepEqual(errors,[]);
  const key=async s=>page.keyboard.press(s);
  const week=()=>page.$eval('input',s=>+s.value);
  assert.equal(await week(),1);
  await page.click('#prev');assert.equal(await week(),48);
  await page.click('#next');assert.equal(await week(),1);
  await page.click('[data-w="33"]');assert.equal(await week(),33);
  await key('ArrowRight');assert.equal(await week(),34);
  await page.focus('input');await key('ArrowLeft');assert.equal(await week(),33);
  await page.select('select','650');
  await page.click('#play');
  await page.waitForFunction(()=>document.querySelector('input').value==='34',{timeout:4000});
  await page.click('#play');
  await new Promise(r=>setTimeout(r,740));assert.equal(await week(),34);
  await page.select('select','1500');
  for(const width of [320,390,768,1024,1320]){
    await page.setViewport({width,height:920});
    if(flow){
      await page.evaluate(()=>show74(38));
      const gap=await page.$eval('.scene',e=>e.clientHeight-e.querySelector('canvas').clientHeight);
      assert.ok(gap<=1,width+'px: '+gap+'px gap under scene');
      await page.evaluate(()=>show74(33));
    }
    const spills=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert.ok(spills<=1,'width '+width+' overflow '+spills);
  }
  await page.mouse.move(0,0);
  await page.evaluate(()=>{document.activeElement.blur();show74(33)});
  if(flow){
    await page.click('#swap');
    assert.equal(await week(),33);assert.equal((await page.$$('article')).length,2);
    await page.click('#swap');
    assert.equal(await week(),33);assert.equal((await page.$$('article')).length,1);
    await page.mouse.move(0,0);
    await page.evaluate(()=>scrollTo(0,0));
  }
  if(!preview&&!flow)await page.screenshot({path:root('images/harvest.jpg'),quality:96});
  await page.addStyleTag({content:'.controls,footer{display:none} section{margin-top:24px}'});
  await page.setViewport({width:flow?1240:1320,height:flow?740:820});
  const boxes=await page.$$eval('article',els=>els.map(el=>{
    const {x,y,width,height}=el.getBoundingClientRect();
    return {x,y,width,height};
  }));
  for(const w of preview?[33,35,37,45]:Array.from({length:48},(_,i)=>i+1)){
    const [time,n]=await page.evaluate(w=>{
      show74(w);
      return [document.querySelector('time').textContent,document.querySelectorAll('.ear:not([hidden]) use').length];
    },w);
    assert.equal(time,frame('A',w).time);
    assert.equal(n,w>=27&&w<=38?(flow?84:168):0);
    await page.screenshot({path:path.join(temp,pad(w)+'.jpg'),quality:96});
  }
  assert.deepEqual(errors,[]);
  if(!preview&&!flow){
    for(const skin of ['pair','A','C']){
      const sample=skin==='pair'?[1,7,13,21,29,33,38,45]:Array.from({length:48},(_,i)=>i+1);
      const cols=skin==='pair'?2:6;
      const width=skin==='pair'?520:390;
      const height=width*.6;
      const slots=sample.flatMap(w=>(skin==='pair'?['A','C']:[skin]).map(k=>{
        const f=frame(k,w);
        return {k,box:boxes[Number(k==='C')],src:pathToFileURL(path.join(temp,pad(w)+'.jpg')).href,
         label:k+' × '+k+'　　 第'+pad(w)+'週　'+f.season+'　 '+f.time,txt:f.tone.text,bg:f.tone.paper};
      }));
      await page.setViewport({width:cols*(width+12)+36,height:(height+56)*slots.length/cols+36});
      await page.evaluate(async({width,height,slots,cols})=>{
        document.body.style='margin:0;padding:24px;display:grid;gap:12px;grid-template-columns:repeat('+cols+',1fr)';
        document.body.replaceChildren();
        for(const s of slots){
          const img=new Image();img.src=s.src;await img.decode();
          const slot=document.createElement('div');
          slot.style='background:'+s.bg+';color:'+s.txt;
          const c=document.createElement('canvas');
          c.width=width;c.height=height;
          const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
          ctx.drawImage(img,s.box.x,s.box.y+48,s.box.width,s.box.width*.6,0,0,width,height);
          const label=document.createElement('div');label.textContent=s.label;
          label.style='font:600 17px/44px serif;text-align:center;letter-spacing:1px';
          slot.append(c,label);document.body.append(slot);
        }
      },{width,height,slots,cols});
      await page.screenshot({path:root('images/'+skin+'.jpg'),quality:94,fullPage:true});
    }
  }
  assert.deepEqual(errors,[]);
  console.log('OK',boxes);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

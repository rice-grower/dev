// node render.cjs で全景、線画、各場面と12枚を再出力。Chromium と日本語フォントを使用。
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const local=f=>path.join(__dirname,f);
const scenes=['ear','study','saved'];
async function verify(p){
  const samples=await p.evaluate(()=>{
    const paths=sel=>Array.from(document.querySelectorAll(sel),el=>el.getAttribute('d'));
    const tips=Array.from(document.querySelectorAll('[data-row="0"] svg'),svg=>
      Array.from(svg.querySelectorAll('use'),u=>u.getAttribute('transform')));
    const shape=s=>[0,1,2,3].map(c=>paths(s(c)));
    return {tips,hulls:shape(c=>'#tip71'+'ABCD'[c]+' path'),
      full:shape(c=>'[data-row="1"][data-col="'+c+'"] g[transform^=rotate] path'),
      mark:shape(c=>'[data-row="2"][data-col="'+c+'"] g[transform^=rotate] path')};
  });
  for(const t of samples.tips){
    assert.equal(t.length,85); // 84粒＋虫眼鏡
    assert.deepEqual(t,samples.tips[0]);
  }
  for(const [a,b,c,d] of [samples.hulls,samples.full,samples.mark]){
    assert.equal(a[0],c[0]);assert.equal(b[0],d[0]);assert.notEqual(a[0],b[0]);
    assert.deepEqual(a.slice(1),b.slice(1));assert.deepEqual(c.slice(1),d.slice(1));
    assert.notDeepEqual(a.slice(1),c.slice(1));
  }
  const labels=()=>p.$$eval('.key',els=>els.map(e=>e.textContent));
  const keys=()=>p.$$eval('[data-row="0"] use:last-of-type',els=>els.map(el=>el.getAttribute('href')));
  const original=await labels();
  await p.click('#blind71');
  const shuffled=await keys();
  assert(!(await labels()).join('').includes('今の一粒'));
  await p.click('#blind71');assert.deepEqual(await keys(),shuffled);
  await p.click('#blind71');assert.deepEqual(await labels(),original);
  await p.click('.cell');await p.keyboard.press('ArrowLeft');await p.keyboard.press('ArrowDown');
  assert.equal(await p.$eval('#caption',e=>e.innerText[0]),'D');
  assert.equal(await p.$eval('#scenes [aria-pressed=true]',e=>e.innerText),'拡大標本');
  await p.click('#next');await p.click('#scenes button:last-child');
  assert.equal(await p.$eval('#caption',e=>e.innerText[0]),'A');
  assert(await p.$('#detail .grain71'));await p.keyboard.press('Escape');
  assert.equal(await p.$('dialog[open]'),null);
  for(const width of [320,390,760,768,1024,1280,1512]){
    await p.setViewport({width,height:1000});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width));
  }
}
async function run(){
  const browser=await require('puppeteer').launch({headless:'shell',args:['--disable-background-networking']});
  try{
    const p=await browser.newPage(),errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('requestfailed',r=>errors.push(r.url()));
    await p.setOfflineMode(true);
    // 320 logical units per panel. Two pixels per unit for the comparison sheets.
    await p.setViewport({width:1483,height:1100,deviceScaleFactor:2});
    await p.goto(pathToFileURL(local('index.html')).href);
    await p.evaluate(()=>document.fonts.ready);
    assert.equal((await p.$$('.cell')).length,12);
    fs.mkdirSync(local('images'),{recursive:true});
    const save=(name,clip)=>p.screenshot({path:local('images/'+name+'.png'),clip});
    const main=await (await p.$('main')).boundingBox();
    await save('sheet',main);
    for(const [r,scene] of scenes.entries()){
      const cells=await p.$$('[data-row="'+r+'"]');
      const first=await cells[0].boundingBox();
      const head=await (await p.$('.key')).boundingBox();
      const left=await (await p.$('.legend')).boundingBox();
      const last=await cells[3].boundingBox();
      // 撮影のため、他の行をレイアウトから外し、見出しを一緒に残す。
      for(const [i,el] of cells.entries())await save(scene+'-'+'ABCD'[i],await el.boundingBox());
      await p.evaluate(r=>{
        const grid=document.querySelector('#grid');
        [...grid.children].forEach((el,i)=>{if(i>=5 && Math.floor(i/5)!==r+1)el.style.display='none'});
      },r);
      await save(scene,{x:left.x,y:head.y,width:last.x+last.width-left.x,height:head.height+1+first.height});
      await p.evaluate(()=>document.querySelectorAll('#grid>*').forEach(e=>e.style.removeProperty('display')));
    }
    await p.click('#ink71');await save('ink',main);await p.click('#ink71');
    await verify(p);
    assert.deepEqual(errors,[]);console.log('OK: 12 cells, 84 hulls + loupe, independent contours and seams, controls, 7 widths');
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});

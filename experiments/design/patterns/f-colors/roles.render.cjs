// Puppeteer と日本語フォントのある環境で、見本の動作を確認して保存。
const puppeteer=require('puppeteer');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {resolve}=require('./roles.js');
const local=name=>path.join(__dirname,name);
(async()=>{
  const browser=await puppeteer.launch({headless:'shell',args:['--disable-background-networking']});
  try{
    const page=await browser.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('requestfailed',r=>errors.push(r.url()));
    await page.setOfflineMode(true);
    const resize=width=>page.setViewport({width,height:1120});
    await resize(1280);
    await page.goto(pathToFileURL(local('roles.html')).href);
    assert.deepEqual(errors,[]);
    const pair=()=>page.$eval('#pair',e=>e.textContent);
    assert.equal(await pair(),'挿絵 B　×　操作系 B');
    const shot=async name=>{
      await page.evaluate(()=>document.fonts.ready);
      await page.screenshot({path:local('images/roles-'+name+'.png'),fullPage:true});
    };
    const pick=async(a,u)=>{
      await page.select('#art',a);await page.select('#ui',u);
      await page.evaluate(async()=>{
        document.activeElement.blur();
        await document.querySelector('.picture img').decode();
      });
      assert.equal(await pair(),'挿絵 '+a+'　×　操作系 '+u);
    };
    for(const u of 'ABCD'){
      await pick(u,u);
      await shot(u);
    }
    await pick('B','B');
    await page.click('#gray');
    assert.equal(await page.$eval('#book',b=>getComputedStyle(b).filter),'grayscale(1)');
    await page.evaluate(()=>document.activeElement.blur());
    await page.mouse.move(0,0);
    await shot('mono');
    await page.click('#reset');
    await page.hover('#badges button:last-child');
    assert.match(await page.$eval('#hint',e=>e.textContent),/盟約の契り.*手掛かり/);
    await page.mouse.move(0,0);
    assert.equal(await page.$eval('#hint',e=>e.textContent),'実際の継承');
    await page.click('#tabs button:nth-child(2)');
    await page.click('#badges button:first-child');
    for(const a of 'ABCD')for(const u of 'ABCD'){
      await pick(a,u);
      const {roles}=resolve(a,u);
      assert.deepEqual(await page.$eval('#book',(el,keys)=>Object.fromEntries(keys.map(k=>
        [k,getComputedStyle(el).getPropertyValue('--rg-'+k)])),Object.keys(roles)),roles);
      assert.equal(await page.$eval('#tabs [aria-pressed=true]',e=>e.textContent),'米粒');
      assert.equal(await page.$eval('#badges [aria-pressed=true]',e=>e.dataset.key),'pride');
      for(const s of ['idle','review','busy','failed','done']){
        await page.select('#phase',s);
        const stroke=await page.$eval('#seed',el=>{
          const path=el.querySelector('.ring');
          return path?getComputedStyle(path).stroke:null;
        });
        const rgb=h=>'rgb('+h.slice(1).match(/../g).map(x=>parseInt(x,16)).join(', ')+')';
        assert.equal(stroke,s==='idle'?null:rgb(s==='done'?roles.saved:roles.pencil));
      }
    }
    await page.click('#reset');
    assert.equal(await pair(),'挿絵 B　×　操作系 B');
    await page.focus('#phase');await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.textContent),'食味');
    await page.keyboard.press('Space');
    assert.equal(await page.$eval('#tabs [aria-pressed=true]',e=>e.textContent),'食味');
    await page.keyboard.press('Tab');await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.dataset.key),'pride');
    await page.keyboard.press('Enter');
    assert.equal(await page.$$eval('#badges [aria-pressed=true]',els=>els.length),0);
    await page.click('summary');
    assert.equal(await page.$$eval('#swatches>div',els=>els.length),Object.keys(resolve().roles).length);
    for(const w of [1280,1120,981,980,768,390,320]){
      await resize(w);
      const offset=await page.$eval('.plot',el=>Math.abs(el.children[0].getBoundingClientRect().right-el.children[1].getBoundingClientRect().left));
      assert.ok(offset<0.1,'同値の印がずれた');
      const spills=await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('section,nav,.row,.trace,#tabs,.special-crests')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className||el.tagName));
      assert.deepEqual(spills,[],w+'px '+spills.join(','));
    }
    assert.deepEqual(errors,[]);
    console.log('16 pairs × 5 states, controls, pin, keyboard, widths and 5 snapshots OK');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

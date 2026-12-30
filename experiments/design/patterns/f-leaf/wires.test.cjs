// node --test wires.test.cjs（作図の検査には Puppeteer を使用）
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const patterns=path.resolve(__dirname,'..');

test('共通作図の入口で、稲より先に葉を読み込む',()=>{
  for(const file of fs.readdirSync(patterns,{recursive:true}).filter(f=>f.endsWith('.html'))){
    const html=fs.readFileSync(path.join(patterns,file),'utf8');
    const scripts=Array.from(html.matchAll(/<script src="([^"]+)"/g),m=>path.resolve(patterns,path.dirname(file),m[1]));
    const base=scripts.indexOf(path.join(patterns,'base.js'));
    if(base>=0)assert.equal(scripts.slice(0,base).filter(s=>s===path.join(__dirname,'blade.js')).length,1,file);
  }
});

test('山霞の初期色Bは採用したEの手帳と同じ',()=>{
  assert.ok(fs.readFileSync(path.join(patterns,'f-colors/images/first-B.jpg'))
    .equals(fs.readFileSync(path.join(__dirname,'images/book-E.jpg'))));
});

test('第1稿・第9回の四株・仕上げ版で同じ葉を使い、稲華の照りと二枚の緑を保つ',async t=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  t.after(()=>browser.close());
  const page=await browser.newPage();
  await page.setOfflineMode(true);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const open=async(file,suffix='')=>page.goto(pathToFileURL(path.resolve(patterns,file)).href+suffix);
  await open('f-ranks/density.html','?arch&wrap#four');
  const expected=await page.evaluate(()=>riceLeafGeometry('E'));
  assert.equal(expected.maxWidth,39.49);
  assert.deepEqual(expected.tip,[394.69,84.82]);
  const check=()=>page.evaluate(({outline,veins,shine})=>{
    const paths=[...document.querySelectorAll('path')].map(p=>p.getAttribute('d'));
    return [outline,veins,shine].map(d=>paths.filter(p=>p===d).length);
  },expected);
  assert.deepEqual(await check(),[4,4,1]);
  assert.deepEqual(await page.$$eval('[data-density] section',sections=>sections.map(s=>
    ['use','use[href^="#ripe"]','.jade'].map(q=>s.querySelectorAll(q).length))),
    [[84,0,0],[101,66,0],[105,89,0],[109,93,2]]);
  await open('../../../docs/visuals/mac-01/index.html','?export=0');
  assert.deepEqual(await check(),[1,1,0]);
  await open('f-instrument/sample.html','?gold&special=4#mix');
  assert.deepEqual(await check(),[1,1,1]);
  assert.deepEqual(errors,[]);
});

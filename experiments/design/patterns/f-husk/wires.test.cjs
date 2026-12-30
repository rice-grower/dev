// node --test wires.test.cjs で各ワイヤーと比較案10の対応を検査。
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
const first='../../../docs/visuals/mac-01/index.html';

test('第1稿と共通作図を使う全入口が先に籾を一度だけ読み込む',()=>{
  const pages=fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.html'));
  for(const file of [...pages,first]){
    const html=fs.readFileSync(path.resolve(root,file),'utf8');
    const src=Array.from(html.matchAll(/<script src="([^"]+)"/g),
      m=>path.resolve(root,path.dirname(file),m[1]));
    const base=src.indexOf(path.join(root,'base.js'));
    if(base<0 && file!==first)continue;
    const target=path.join(__dirname,'grain.js');
    assert.equal(src.filter(s=>s===target).length,1,file);
    if(base>=0)assert.ok(src.indexOf(target)<base,file);
  }
});

test('Dの輪郭と線を、穂先・拡大標本・採取印で照合する',async t=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  t.after(()=>browser.close());
  const p=await browser.newPage(),errors=[];
  await p.setOfflineMode(true);
  p.on('pageerror',e=>errors.push(e.message));
  const open=(file,query='')=>p.goto(pathToFileURL(path.resolve(root,file)).href+query);
  await open('f-husk/index.html');
  const shapes=async selectors=>p.evaluate(selectors=>selectors.map(s=>
    Array.from(document.querySelector(s).children,el=>el.getAttribute('d'))),selectors);
  const expected=await shapes(['#tip71D',...[1,2].map(row=>
    '[data-row="'+row+'"][data-col="3"] g[transform^="rotate"]')]);
  assert.deepEqual(expected.map(s=>s.length),[3,5,3]);
  assert.notDeepEqual(expected[0],(await shapes(['#tip71A']))[0]);
  await open(first,'?export=3');
  assert.deepEqual(await shapes(['#hull','g[transform="rotate(34) scale(1.09)"]','g[transform="rotate(34) scale(0.27)"]']),expected);
  await open('f-ranks/density.html','?arch&wrap#four');
  for(const tip of await shapes(['#hull','#ripe0','#ripe1','#ripe2']))assert.deepEqual(tip,expected[0]);
  await open('f-harvest/sample.html','?cover=B&collect=D&boundary=D');
  assert.deepEqual(await shapes(['#cover-hull g','#cover-small g']),expected.slice(1));
  await open('f-ledger/index.html','?covers');
  assert.deepEqual((await shapes(['.sample70 .study g[transform^="rotate"]']))[0],expected[1]);
  await open('f-seed/index.html','?release=first#C-compare');
  assert.deepEqual((await shapes(['.circle g[transform^="rotate"]']))[0],expected[2]);
  assert.deepEqual(errors,[]);
});

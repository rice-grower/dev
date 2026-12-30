// node --test words.test.cjs （オフライン、Puppeteer がある環境）
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const fs=require('node:fs');
const url=pathToFileURL(resolve(__dirname,'index.html'));

test('第76回　同じ一手で何が変わるか',async t=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  t.after(()=>browser.close());
  const p=await browser.newPage(), errors=[];
  await p.setOfflineMode(true);
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  await p.setViewport({width:1200,height:800});
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url.href);
  const {rows,choices}=await p.evaluate(()=>({rows:lines,choices:decisions}));
  assert.equal(rows.length,90);
  assert.equal(Object.keys(choices).length,44);
  for(const r of rows){
    const decision=choices[r.id];
    assert.equal(!!r.to,!!decision,r.id);
    for(const asset of [r.img,decision?.img,r.url]){
      if(asset)assert.ok(fs.existsSync(new URL('../'+asset,url)),asset);
    }
    if(!decision)continue;
    assert.equal(decision.kind==='維持',decision.final===r.from,r.id);
    assert.equal(decision.kind==='採用',decision.final===r.to,r.id);
    assert.equal(!!decision.img,decision.final!==r.from,r.id);
  }
  const open=id=>p.goto(new URL('../'+rows.find(r=>r.id===id).url,url).href);
  await open('43');
  const search=p.frames()[1];
  const submit='#lookup button.primary';
  await search.waitForSelector(submit);
  await search.type('#lookup input[name=q]','存在しない品種');
  assert.equal(await search.$eval(submit,e=>e.disabled),true);
  await search.click('[data-act="clearForm"]');
  assert.equal(await search.$eval(submit,e=>e.textContent),'該当する8件を見る');

  await p.goto('about:blank');
  await open('29');
  const parents=p.frames()[1];
  for(const side of [0,1]){
    await parents.click('[data-do="side'+side+'"]');
    const label=await parents.$eval('[data-do="list"]',e=>e.textContent.trim());
    assert.equal(label,['基幹親','提供親'][side]+'を一粒ずつ');
  }

  await open('year03');
  const go=async(...ids)=>{
    for(const id of ids)await p.click(id==='form'?'#new-farm .next':'[data-go="'+id+'"]');
  };
  const text=selector=>p.$eval(selector,e=>e.innerText);
  await go('new','start','form','variety:2');
  assert.match(await text('dialog'),/一粒を迎える/);
  await go('welcome','spring','train');
  assert.equal(await p.$('[data-go^="travel:"]'),null);
  assert.ok((await text('#book')).includes(choices.year08.final));
  await go('sow','close','sow','plant','train','travel:61');
  assert.match(await text('dialog'),/第33週/);
  await go('wait');
  assert.ok((await text('#book')).includes(choices.year10.final));
  await go('train','travel:61');
  assert.match(await text('#book'),/第39週/);
  await go('field','train','travel:61');
  assert.match(await text('header'),/2年目.*第13週/s);
  await go('pause','title','new','start');
  assert.ok((await text('dialog')).includes(choices.year03.final));
  await go('intro','form','variety:2');
  assert.ok((await text('dialog')).includes(choices.year04.final));
  await open('day29');
  assert.equal(await text('.rail p'),choices.day29.final);
  assert.deepEqual(errors,[]);
});

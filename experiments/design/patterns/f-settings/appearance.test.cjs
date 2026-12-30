// node --test appearance.test.cjs （Puppeteer がある環境。閲覧には不要）
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {resolve} = require('node:path');
const url = pathToFileURL(resolve(__dirname, 'index.html')).href;

test('第77回　初期は季節連動。試す週と今の週、固定色、音は独立', async t => {
  const browser = await require('puppeteer').launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  t.after(() => browser.close());
  const p = await browser.newPage();
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.setOfflineMode(true);
  await p.setViewport({width:1280, height:800});
  await p.goto(url);
  const pair = () => p.$eval('.notebook', n => n.dataset.art + n.dataset.ui);
  const way = () => p.$eval('.notebook', n => n.dataset.appearance);
  const week = () => p.$eval('#spectrum input', el => +el.value);
  const manual = '[data-way="manual"]';
  const seasonal = '[data-way="season"]';
  const audio = () => p.evaluate(() => [
    document.querySelector('[data-skin][aria-checked=true]').dataset.skin,
    document.querySelector('[data-mode][aria-pressed=true]').dataset.mode,
    document.querySelector('[data-volume="0"]').getAttribute('aria-valuetext'),
    document.querySelector('[data-eq="0"]').value
  ]);
  assert.equal(await way(), 'season');
  assert.deepEqual(await audio(), ['D','0','60%','0']);
  await p.click('#openAppearance');
  assert.equal(await week(), 33);
  assert.equal(await p.$eval('#ways [aria-pressed=true]', el => el.dataset.way), 'season');
  await p.click('[data-week="45"]');
  assert.equal(await p.$eval('#almanac time', el => el.textContent), '22:20');
  assert.match(await p.$eval('#almanac figcaption', el => el.textContent), /田は眠る。星は巡る。/);
  await p.focus('#spectrum input');
  await p.keyboard.press('End');
  await p.click('[data-step="1"]');
  assert.equal(await week(), 1);
  await p.click('[data-step="-1"]');
  assert.equal(await week(), 48);
  await p.evaluate(() => {
    const slider = document.querySelector('#spectrum input');
    for(let w=1;w<=48;w++){
      slider.value=w;
      slider.dispatchEvent(new Event('input'));
      if(document.querySelector('#almanac time').textContent!==passage74(w).time ||
         document.querySelector('#almanac .ear').hidden!==(w<27||w>38))throw Error('week '+w);
    }
  });
  await p.click('#usePair');
  await p.reload();
  assert.match(await p.$eval('.macbar', el => el.textContent), /第33週/);
  assert.equal(await way(), 'season');
  assert.equal(await p.$eval('.notebook', n => n.dataset.ui), 'AC');
  // 再読込後、音の設定は見本の初期値。ここからは外観だけを変える。
  await p.click('[data-mode="1"]');
  await p.focus('[data-volume="0"]');
  await p.keyboard.press('ArrowUp');
  await p.focus('[data-eq="0"]');
  await p.keyboard.press('ArrowUp');
  await p.click('#openAppearance');
  assert.equal(await week(), 33);
  await p.click(manual);
  await p.click('#overview');
  for (const scene of ['first','rich','tree']) {
    await p.click('[data-scene="'+scene+'"]');
    const cells = await p.$$eval('[data-pair]', cells => cells.map(b =>
      [b.dataset.pair, ...Array.from(b.children, img => img.getAttribute('src').split('/').pop())]));
    assert.equal(new Set(cells.map(c => c[0])).size, 16);
    for (const [[art,ui], base, left] of cells) {
      assert.equal(base, scene+'-'+ui+'.jpg');
      assert.equal(left, scene+'-'+art+'.jpg');
    }
  }
  await p.click('[data-pair="CA"]');
  assert.equal(await way(), 'season');
  await p.keyboard.press('Escape');
  assert.equal(await p.evaluate(() => document.activeElement.id), 'openAppearance');
  await p.click('#openAppearance');
  await p.click(manual);
  await p.click('#usePair');
  assert.equal(await pair(),'BB');
  for (const art of 'ABCD') for (const ui of 'ABCD') {
    await p.click('#openAppearance');
    await p.click('[data-side="0"][data-key="'+art+'"]');
    await p.click('[data-side="1"][data-key="'+ui+'"]');
    assert.deepEqual(await p.$$eval('#single img', imgs => imgs.map(i => i.src.split('/').pop())),
      ['tree-'+ui+'.jpg','tree-'+art+'.jpg']);
    await p.click('#usePair');
    assert.equal(await pair(), art+ui);
    assert.deepEqual(await audio(), ['D','1','61%','1']);
  }
  await p.click('#openAppearance');
  await p.click('#defaults');
  await p.click('#cancelPair');
  await p.reload();
  assert.equal(await pair(), 'DD');
  for (const key of 'AFD') {
    await p.click('#skinToggle');
    await p.click('[data-skin="'+key+'"]');
    assert.equal((await audio())[0], key);
    assert.equal(await pair(), 'DD');
  }
  await p.click('#openAppearance');
  await p.click(seasonal);
  await p.click('#usePair');
  await p.reload();
  assert.equal(await way(),'season');
  await p.click('#openAppearance');
  await p.click(manual);
  await p.click('#usePair');
  assert.equal(await pair(),'DD');
  await p.click('.bottom [data-act=reset]');
  await p.reload();
  assert.equal(await way(), 'season');
  await p.evaluate(() => {
    localStorage.removeItem('rice-grower.wire77.appearance');
    localStorage.setItem('rice-grower.wire67.appearance','DA');
  });
  await p.reload();
  assert.equal(await pair(),'DA');
  await p.evaluate(() => localStorage.setItem('rice-grower.wire67.appearance','?D'));
  await p.reload();
  assert.equal(await way(), 'season');
  await p.evaluateOnNewDocument(() => Object.defineProperty(window,'localStorage',{get(){throw Error('denied')}}));
  await p.reload();
  await p.click('#openAppearance');
  await p.click(manual);
  await p.click('#overview');
  await p.click('[data-pair="CD"]');
  await p.click('#usePair');
  assert.equal(await pair(), 'CD');
  assert.match(await p.$eval('.bottom .push', n => n.textContent), /保存できない/);
  await p.goto(url+'?classic');
  assert.equal(await p.$('#openAppearance'), null);
  assert.match(await p.$eval('#skinToggle', n => n.textContent), /スキンを選ぶ/);
  await p.goto(url+'#grid');
  assert.equal(await p.$$eval('.sound47', nodes => nodes.length), 4);
  assert.deepEqual(errors, []);
});

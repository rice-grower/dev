const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {stops, main, branches, walks, destination} = require('./routes.js');
const destinations = id => stops[id].exits.map(([key]) => destination(key));

test('12領域を収録し、全地点にタイトルから行けて手帳の周回へ戻れる', () => {
  assert.deepEqual(new Set(Object.values(stops).map(s=>s.area)),new Set(Array.from({length:12},(_,i)=>i+1)));
  const seen = new Set(['title']);
  for (const id of seen) {
    for (const dest of destinations(id)) {
      assert.ok(Object.hasOwn(stops,dest), id+' → '+dest);
      seen.add(dest);
    }
  }
  assert.deepEqual(seen, new Set(Object.keys(stops)));
  for (const start of seen) {
    const reachable = new Set([start]);
    for (const id of reachable) for (const dest of destinations(id)) reachable.add(dest);
    assert.ok(reachable.has('field'),start);
  }
});

test('一作の周回と案内の各一歩が、詳細欄の行き先にある', () => {
  for (const [name, ids] of [['一年',main.concat('field')], ...walks]) {
    ids.slice(1).forEach((to,i)=>assert.ok(destinations(ids[i]).includes(to), name+' '+ids[i]+' → '+to));
  }
  for(const [,ids] of branches) for(const id of ids.split(' ')) assert.ok(stops[id],id);
});

test('画像、操作見本、各回の試作記録が手元にある', () => {
  for(const s of Object.values(stops)) {
    const record = '../runs/'+String(s.run).padStart(2,'0')+'-mac/README.md';
    for(const f of [s.img,s.url.split(/[?#]/)[0],record])assert.ok(fs.statSync(path.resolve(__dirname,f)).isFile(),f);
  }
});

test('翌春は在庫に加えず、種籾帳・収穫履歴・期限確認から同じ結果を開く', () => {
  for(const id of ['collect','harvest']){
    assert.ok(destinations(id).includes('calendar'));
  }
  for(const id of ['empty','history','due','ledger']){
    assert.ok(destinations(id).includes('harvest'));
    assert.ok(!destinations(id).includes('collect'));
    assert.ok(!destinations(id).includes('seed'));
  }
  assert.deepEqual(destinations('expired'),['history','visit']);
  assert.deepEqual(walks[4][1],['harvest','calendar','empty','harvest']);
});

test('二枠の確認を別々に開けて、確定前にも戻れる。別の作付には二通りの結末がある', () => {
  for(const [slot,done] of [['waiting','cancelled'],['paired','abandoned']]){
    assert.ok(destinations('field').includes(slot));
    assert.ok(destinations(slot).includes('field'));
    assert.ok(destinations(slot).includes(done));
    assert.deepEqual(destinations(done),['field']);
  }
  for(const id of ['last','kept']){
    assert.ok(destinations('choice').includes(id));
    assert.ok(destinations(id).includes('pick'));
    assert.ok(destinations(id).includes('grow'));
  }
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {traits, first, rich, comparisons, trails, hints, difference} = require('./samples.js');

test('山霞の初作は第1世代の導入種籾と比較する。前年は欠測', () => {
  assert.equal(first.primary.stage, '導入時');
  assert.equal(first.primary.generation, 1);
  assert.equal(first.generation, 2);
  assert.equal(first.previous, null);
  assert.equal(difference(first, 'sweet', 'previous'), null);
  assert.equal(difference(first, 'sticky'), 4.2);
  assert.deepEqual(traits.map(t => first.readings[t.id].score),
    [79.5,75,62,79.2,50,55,55,36.5,60,70,35,0]);
  assert.equal(Object.keys(trails.first).length, 4);
  for (const [child, source] of Object.values(trails.first)) {
    assert.equal(source.record, first.primary);
    assert.equal(source.factor.id, child.factor.id);
  }
});

test('01・02 初霜の偏愛の一項は比較相手を替えても標準比＋2.1', () => {
  assert.deepEqual([rich.brand,rich.variety,rich.name,rich.rank], ['稲光こまちの初恋','初恋','初霜','稲華']);
  assert.equal(rich.readings[rich.favorite].score, 77.1);
  assert.deepEqual(['standard','primary','previous','donor'].map(k => difference(rich, 'aroma', k)),
    [2.1,5.1,-0.9,null]);
  assert.equal(difference(rich, rich.favorite), 2.1);
  assert.notEqual(rich.previous.id, rich.primary.id);
  assert.deepEqual(Object.keys(hints.rich), rich.theories);
});

test('01・03 採取は一作ごと。作付と成長週数から収穫可能期間を確認', () => {
  for (const [item, quantity, start] of [[first,35,33],[rich,37,32]]) {
    assert.equal(item.readings.yield.score, quantity);
    assert.equal(item.timing.plant + item.timing.weeks, start);
    assert.deepEqual(item.timing.window, [start, start + 5]);
    assert.ok(item.timing.harvest >= start && item.timing.harvest <= start + 5);
    assert.deepEqual(item.collection, {status:'未採取', initial:1, saved:0, max:4,
      deadline:{year:item.year + 1, week:16}});
    assert.equal(item.collection.max - 2, 2);
    assert.ok(Object.isFrozen(item.collection));
  }
  assert.notEqual(first.collection, rich.collection);
});

test('04〜07 第13回の三組はすべて甘み50。因子なしと未発現を区別する', () => {
  for (const [key, counts] of [['basic',[6,0]],['latent',[6,1]],['zero',[0,1]]]) {
    const current = comparisons[key], previous = current.previous;
    const [a,b] = [current.readings.sweet, previous.readings.sweet];
    assert.deepEqual([a.count,b.count], counts);
    assert.deepEqual([a.score,b.score], [50,50]);
    for (const t of traits.slice(0,6)) assert.equal(difference(current, t.id, 'previous'), 0);
    if (b.count) {
      assert.equal(b.state, '保有・未発現');
      assert.equal(b.factors[0].transmission, 100);
    } else assert.equal(b.state, '因子なし');
  }
});

test('06・08 山霞①は月の宴で未発現、採取で昇格。②の親は白露', () => {
  const one = trails.rich['sweet-y1'], two = trails.rich['sweet-y2'];
  assert.equal(one[1].record, rich.primary);
  assert.equal(two[1].record, rich.donor);
  assert.equal(one[2].record.name, '月の宴');
  assert.equal(one[2].factor.expression, 0);
  assert.equal(one[2].factor.kind, '通常');
  assert.equal(one[2].promotedAtCollection, '稲華');
  assert.equal(one[1].factor.grade, '稲華');
  assert.equal(two[0].factor.kind, '通常');
  assert.equal(one[3].record, two[2].partner);
  assert.notEqual(two[2].record, two[2].partner);
  assert.equal(two[3].record.name, '春の音');
  for (const [id, track] of Object.entries(trails.rich)) {
    assert.equal(track[0].record, rich);
    assert.equal(track[0].factor, rich.readings.sweet.factors.find(f => f.id === id));
    assert.equal(track.length, 4);
    for (const step of track) assert.equal(step.factor.id, id);
  }
});

test('全標本で一作内の因子IDは一意。しおりは同じ一粒に戻る', () => {
  const crops = [first, rich, ...Object.values(comparisons)].flatMap(c => c.previous ? [c,c.previous] : [c]);
  assert.equal(new Set(crops.map(c => c.id)).size, crops.length);
  for (const item of crops) {
    const rows = Object.values(item.readings).flatMap(r => r.factors);
    assert.equal(new Set(rows.map(f => f.id)).size, rows.length);
    for (const [id, [child]] of Object.entries(trails[item.id] ?? {})) {
      assert.equal(child.record, item);
      assert.equal(child.factor, rows.find(f => f.id === id));
    }
  }
  assert.deepEqual([rich.readings.sweet.plus, rich.readings.sweet.minus], [2.5,-2.5]);
  assert.equal(rich.readings.sweet.factors.filter(f => f.kind === '黄金').length, 3);
});

// 比較元の公開関数を別の環境で呼ぶ。旧見本やその表示状態は変更しない。
for (const [key, current, previous] of [
  ['通常', comparisons.basic, comparisons.basic.previous], ['稲華', rich, rich.previous]
]) {
  test(key + 'の二作を旧見本と照合。12項目の収穫値・方向別の量・全因子', () => {
    const code = fs.readFileSync(path.join(__dirname, '../f-factors/traits.js'), 'utf8');
    const legacy = vm.runInNewContext(code + '\nfactorExamples', {
      document:{querySelector:() => true}, location:{search:key === '稲華' ? '?gold' : ''},
      window:{rankStudy:true}, URLSearchParams
    });
    assert.equal(traits.length, legacy.choices.length);
    for (const [i, trait] of traits.entries()) {
      const reference = legacy.read(i, false);
      assert.equal(reference.name, trait.name);
      for (const [year, item] of [current,previous].entries()) {
        const row = item.readings[trait.id], old = reference.crops[year];
        assert.equal(row.score, old.score, trait.name);
        assert.equal(row.count, old.count);
        assert.deepEqual([row.plus,-row.minus || 0], Array.from(old.amounts));
        for (const [k, group] of old.groups.entries()) {
          const matches = row.factors.filter(f => f.sign === (k ? -1 : 1));
          assert.equal(matches.length, group.length);
          for (const [j, [origin,e,t,rank]] of group.entries()) {
            const f = matches[j];
            assert.deepEqual([f.origin,f.expression,f.transmission,f.grade],
              [origin,e,t,[null,'白銀','白輝','稲華'][rank || 0]]);
          }
        }
      }
    }
  });
}

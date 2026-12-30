'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const Y=require('./year.js');
const sample=require('../f-notebook/samples.js').first;
const start=Y.first('畦の向こう');
const spring=Y.advance(start,13);
const planted=Y.plant(spring,'first');
const autumn=Y.advance(planted,61);
const crop=Y.reap(autumn);

test('一粒を迎えても、植えるまでは空にならない',()=>{
  assert.equal(Y.stock(start),1);
  assert.equal(Y.plant(start,'first'),start);
  assert.equal(Y.advance(start,61).t,13);
  assert.equal(Y.stock(spring),1);
  assert.equal(Y.stock(planted),0);
  assert.equal(Y.plant(planted,'first'),planted);
  assert.equal(Y.reap(planted),planted);
});

test('翌春行きでも第33週で一度止まる。週送りと一括で同じ稲になる',()=>{
  assert.equal(autumn.t,33);
  assert.equal(autumn.target,61);
  assert.equal(Y.advance(autumn,61),autumn);
  assert.equal(crop.harvest,33);
  for(const choice of ['wait','last']){
    const held=Y.decide(autumn,choice);
    assert.equal(held.t,33);
    const automatic=Y.advance(held,61);
    assert.deepEqual([automatic.harvest,automatic.t,automatic.target],[38,39,61]);
    let one=held;
    for(let t=34;t<=38;t++)one=Y.advance(one,t);
    assert.equal(one.harvest,0);
    assert.equal(Y.reap(one).harvest,38);
    assert.equal(Y.advance(one,39).harvest,38);
    assert.equal(Y.advance(automatic,61).t,61);
  }
});

test('採取できるのは一作につき一度。1～4単位、同じ袋に三因子の仮例',()=>{
  for(const q of [0,1.5,5])assert.equal(Y.collect(crop,q),crop);
  assert.equal(Y.collect(autumn,1),autumn);
  for(let q=1;q<=4;q++){
    const taken=Y.collect(crop,q);
    assert.equal(Y.stock(taken),q);
    assert.equal(Y.collect(taken,4),taken);
    assert.equal(Y.plant(taken,'child'),taken);
    const next=Y.plant(Y.advance(taken,61),'child');
    assert.equal(Y.remaining(next),q-1);
    assert.equal(Y.plant(next,'child'),next);
    assert.equal(Y.advance(next,62),next);
  }
  assert.deepEqual(Y.inherited(sample.primary.factors).map(f=>f.trait),['sweet','sticky','aroma']);
  assert.equal(sample.primary.factors.length,4);
});

test('翌春、在庫ゼロでも昨年の一作を開ける。採取日で期限を延ばさない',()=>{
  const next=Y.advance(crop,61);
  assert.equal(Y.date(next.t),'2年目 第13週');
  assert.deepEqual(Y.sources(next),[]);
  assert.ok(Y.available(next));
  assert.equal(Y.plant(next,'child'),next);
  const last=Y.advance(next,65);
  assert.equal(last.t,64);
  const taken=Y.collect(last,2);
  assert.equal(taken.taken,64);
  assert.equal(taken.harvest,33);
  assert.equal(Y.plant(taken,'child').second,'child');
  for(const state of [last,taken,Y.welcomeAgain(last)]){
    assert.ok(Y.due(state));
    assert.equal(Y.advance(state,65),state);
    const expired=Y.advance(state,65,true);
    assert.equal(Y.stock(expired),0);
    assert.equal(expired.harvest,33);
    assert.equal(Y.collect(expired,4),expired);
    assert.equal(Y.welcomeAgain(expired),expired);
  }
});

test('迎え直した一粒と去年の種籾のどちらを植えたかが残る',()=>{
  const s=Y.welcomeAgain(Y.advance(Y.collect(crop,2),61));
  assert.deepEqual(Y.sources(s),['child','fresh']);
  assert.equal(Y.welcomeAgain(s),s);
  for(const id of Y.sources(s)){
    const next=Y.plant(s,id);
    assert.equal(next.second,id);
    assert.equal(Y.stock(next),2);
    assert.equal(Y.fresh(next),Number(id==='child'));
  }
});

test('途中下車の切符は一枚。別の予定への変更と取消で採取記録を動かさない',()=>{
  const auto=Y.advance(Y.decide(autumn,'last'),61);
  assert.deepEqual([auto.origin,auto.target,auto.target-auto.t],[13,61,22]);
  const taken=Y.collect(auto,3);
  const cancelled=Y.cancelPlan(taken);
  assert.deepEqual([cancelled.t,cancelled.quantity,cancelled.origin,cancelled.target],[39,3,0,0]);
  assert.equal(Y.advance(taken,61).target,0);
  const changed=Y.advance(Y.decide(autumn,'wait'),45);
  assert.deepEqual([changed.origin,changed.target],[33,45]);
});

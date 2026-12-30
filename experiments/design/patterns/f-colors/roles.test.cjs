const test=require('node:test');
const assert=require('node:assert/strict');
const {resolve,checks,contrast,theories}=require('./roles.js');
const keys=[...'ABCD'];
test('既定はB×B、挿絵と操作系を独立に選べる',()=>{
  assert.deepEqual(resolve(),resolve('B','B'));
  assert.throws(()=>resolve('X'),RangeError);
  assert.throws(()=>resolve('A','X'),RangeError);
  for(const art of keys) for(const ui of keys){
    const pair=resolve(art,ui);
    assert.deepEqual(pair.art,resolve(art,'B').art);
    assert.deepEqual(pair.roles,resolve('B',ui).roles);
  }
});
test('相対輝度比と検査対象',()=>{
  assert.equal(contrast('#000000','#ffffff'),21);
  assert.equal(contrast('#eeeeee','#eeeeee'),1);
  assert.equal(new Set(checks.map(([a,b])=>a+'/'+b)).size,54);
});
for(const ui of keys)test(ui+' 操作色・記号と下地',()=>{
  const {roles:r}=resolve('B',ui);
  assert.deepEqual(Object.keys(r),Object.keys(resolve().roles));
  for(const hex of Object.values(r))assert.match(hex,/^#[a-f0-9]{6}$/i);
  for(const role of ['action','current','pencil','warning','error',...theories.map(t=>t[0])])
    assert.notEqual(r.saved,r[role],role);
  for(const [a,b] of [['origin','peer'],['plus','minus']])assert.notEqual(r[a],r[b]);
  const results=checks.map(([bg,fg,min])=>{
    const ratio=contrast(r[bg],r[fg]);
    assert.ok(ratio>=min,ui+' '+bg+'/'+fg+' '+ratio+' < '+min);
    return {pair:bg+'/'+fg,ratio};
  });
  const worst=results.sort((a,b)=>a.ratio-b.ratio)[0];
  console.log(ui,results.length,worst.pair,worst.ratio.toFixed(3));
});

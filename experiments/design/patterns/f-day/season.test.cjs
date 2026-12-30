const {test}=require('node:test'),assert=require('node:assert/strict');
const {frame,minutes}=require('./season.js');
const {contrast,checks}=require('../f-colors/roles.js');
const weeks=Array.from({length:48},(_,i)=>i+1);
test('夜明けから24時間、33週は16:45、38週は17:45',()=>{
  const times=weeks.map(minutes);
  assert.equal(times[0],300);
  for(let j=1;j<48;j++)assert.ok(times[j-1]<times[j]);
  assert.deepEqual([1,7,13,21,29,33,37,38,43,48].map(w=>frame('A',w).time),
   ['05:00','07:00','10:00','13:00','16:00','16:45','17:30','17:45','19:00','03:20']);
  assert.equal(times[47]+100-times[0],1440);
});
test('両面で同じ一作を追う。13週作付、33〜38週収穫可能',()=>{
  for(const w of weeks){
    const a=frame('A',w),c=frame('C',w);
    for(const field of ['time','season','state','title','minute'])assert.equal(a[field],c[field]);
    assert.notEqual(a.tone.paper,c.tone.paper);
    assert.equal(a.state,w<13?'作付前':w===13?'作付':w<33?'生育中':w<=38?'収穫期':'収穫後');
  }
  assert.throws(()=>frame('C',49),RangeError);
});
for(const key of 'AC')test(key+' 全48週、空と紙の推移・第73回の明暗差',()=>{
  const all=weeks.map(w=>frame(key,w));
  for(const f of ['top','sky','field'])assert.equal(new Set(all.map(v=>v[f])).size,48);
  for(const f of ['paper','face'])assert.equal(new Set(all.map(v=>v.tone[f])).size,48);
  for(const {w,tone} of all)for(const [bg,fg,min] of checks)
    assert.ok(contrast(tone[bg],tone[fg])>=min,[key,w,bg,fg].join(' '));
});
const passage=require('./passage.js');
test('一冊の色。朝はA、収穫初日は半々、冬はC',()=>{
  let ink=0;
  for(const w of weeks){
    const f=passage(w);
    assert.ok(f.ink>=ink&&f.ink<=1);
    ink=f.ink;
    assert.equal(f.time,frame('A',w).time);
    if(w===33)assert.equal(ink,.5);
    if(w===1||w>=43){
      const key=w===1?'A':'C';
      assert.equal(ink,w===1?0:1);
      const original=frame(key,w);
      for(const k of Object.keys(original))assert.deepEqual(f[k],original[k]);
    }
    const colors={...f.tone,desk:f.desk,outside:f.outside,button:f.button};
    for(const [bg,role] of [['desk','outside'],['outside','button'],['paper','text'],['paper','sub'],
      ...['face','body'].flatMap(b=>['reading','unit','measure'].map(k=>[b,k]))])
      assert.ok(contrast(colors[bg],colors[role])>=4.5,w+' '+bg+' '+role);
  }
});

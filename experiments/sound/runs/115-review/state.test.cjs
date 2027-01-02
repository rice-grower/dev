const assert=require('node:assert/strict')
const {record,season}=require('./state.js')
for(const extra of [0,1]){
 for(const choice of ['take','skip']){
  const yes=choice==='take'
  assert.equal(record(choice,.32).units,0)
  for(const t of [1,10,22,999]){
   const r=record(choice,t)
   assert.equal(r.units,yes?2:0)
   assert.equal(r.mark,yes)
   assert.equal(r.bag,yes&&t===10)
   assert.equal(r.note,record('skip',22).note)
  }
  assert.equal(season(10,extra),'冬')
  assert.equal(season(15.2,extra),extra?'冬':'春')
  assert.equal(season(22+extra,extra),'春')
 }
}
assert.equal(record('',0).mark,false)

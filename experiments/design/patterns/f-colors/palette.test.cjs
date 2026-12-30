'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {colors66,scenes66}=require('./colors.js');
const fs=require('node:fs'),path=require('node:path');
function luminance(hex){
  assert.match(hex,/^#[0-9a-f]{6}$/i);
  return hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255)
    .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
    .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
}
function ratio(a,b){
  const x=luminance(a)+.05,y=luminance(b)+.05;
  return Math.max(x,y)/Math.min(x,y);
}
// 面の代表色を比べる。絵の上の細い線や紙目を含む画素の判定は別に行う。
const pairs=['paper text','paper sub','cta ctaInk','nav navInk','face ink','face muted','face fresh','lit selected','high fresh','high muted','high ink'];
for(const [name,c] of Object.entries(colors66)){
  test(name+'　'+c.title+'　主要な文字と面の明暗差',t=>{
    const values=pairs.map(pair=>ratio(...pair.split(' ').map(k=>c[k])));
    const min=Math.min(...values);
    t.diagnostic(pairs[values.indexOf(min)]+' '+min.toFixed(2));
    assert.ok(min>=4.5);
  });
}
test('三画面の各四案と四枚の比較画像がある',()=>{
  const names=['grid'];
  for(const page of Object.keys(scenes66))names.push(page,...Object.keys(colors66).map(k=>page+'-'+k));
  assert.equal(names.length,16);
  for(const name of names){
    const data=fs.readFileSync(path.join(__dirname,'images',name+'.jpg'));
    assert.equal(data.readUInt16BE(0),0xffd8);
    assert.equal(data.readUInt16BE(data.length-2),0xffd9);
  }
});

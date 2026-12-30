// node --test wires.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const sheets=require('./serve.cjs');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');

test('食べ比べの四形式でDを使い、一膳にしても盛り方を変えない',()=>{
  const ctx=vm.createContext({document:{body:{dataset:{}}}});
  for(const f of ['rice.js','../f-select/selection.js','../f-select/covers.js'])vm.runInContext(read(f),ctx);
  const {covers,study,reference}=vm.runInContext(`({
    covers:harvestCovers,study:selectionStudy(),
    reference:harvestCovers.breakfast(cookedRice72.paint('D')).dish
  })`,ctx);
  for(const key of 'ABCD'){
    const pair=covers.render(key,study);
    const single=covers.render(key,{...study,s:{...study.s,other:null}});
    const n=key==='B'?268:206;
    for(const [html,count] of [[pair,2],[single,1]]){
      assert.equal(html.split('fill="#81552d"').length-1,n*count);
      for(const [,id] of html.matchAll(/url\(#(pearl\w+)\)/g))assert(html.includes('id="'+id+'"'));
      if(key==='D')assert.equal(html.replaceAll('#pearlD','#pearl').split(reference).length-1,count);
    }
  }
});
test('ヨリの飯碗と水彩用の重ね絵を共通のDから再出力できる',()=>{
  for(const [name,svg] of Object.entries(sheets())){
    assert(svg===read('art/'+name+'.svg'),name);
    assert.equal(svg.split('fill="#81552d"').length-1,name==='breakfast'?145:118);
    if(name!=='breakfast')assert.equal(svg.split('<use href="'+(name==='slips'?'#y4grains':'#serving')+'"').length-1,6);
  }
});
test('四つの入口で共通作図を表紙より先に読み込む',()=>{
  for(const page of ['index.html','../f-select/index.html','../f-finish/bowl.html','../f-album/f-select-index.html']){
    const scripts=[...read(page).matchAll(/<script src="([^"]+)"/g)].map(m=>path.join(__dirname,path.dirname(page),m[1]));
    const rice=scripts.indexOf(path.join(__dirname,'rice.js'));
    assert(rice>=0 && rice<scripts.indexOf(path.join(__dirname,'../f-select/covers.js')),page);
  }
});

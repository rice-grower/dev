// 第70回。手帳の各入口をオフラインで検査。--write で個別の見本を更新する。
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
async function check(p,write=false){
  const root=path.resolve(__dirname,'..');
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.setOfflineMode(true);
  const size=(width,height)=>p.setViewport({width,height});
  const wait=()=>p.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode()));
  });
  const go=async(folder,suffix='',file='index.html')=>{
    await p.goto('about:blank');
    await p.goto(pathToFileURL(path.join(root,'f-'+folder,file)).href+suffix);
    await wait();
  };
  const click=async q=>{await p.click(q);await wait()};
  const shot=async(name,sel,pad=false)=>{
    if(!write)return;
    await p.mouse.move(0,0);await wait();
    const el=await p.$(sel);
    const out={path:path.join(root,'f-'+name),...(name.endsWith('.jpg')?{quality:95}:{})};
    if(pad){
      const r=await el.boundingBox();
      return p.screenshot({...out,clip:{x:r.x-12,y:0,width:r.width+24,height:r.height+16}});
    }
    return el.screenshot(out);
  };
  const checkPage=async(level=0,n=1)=>{
    await wait();
    const samples=await p.$$eval('.sample70',nodes=>nodes.map(el=>{
      const rect=s=>el.querySelector(s).getBoundingClientRect();
      const box=el.getBoundingClientRect(),photo=rect('.print70'),line=rect('.study svg'),foot=rect('.study b');
      return [el.querySelector('.print70 img').src.split('/').pop(),
        el.querySelector('.rank70').textContent,photo.top>rect('.bookline').bottom,
        photo.bottom<line.top+line.height*.08,line.bottom<=foot.top+1,foot.bottom<=box.bottom,
        foot.width>=el.querySelector('.study b').scrollWidth*box.width/el.offsetWidth-1];
    }));
    assert.equal(samples.length,n);
    for(const s of samples)assert.deepEqual(s,[level+'.jpg',['通常','白銀','白輝','稲華'][level],true,true,true,true,true],p.url()+' '+s);
  };
  const zoom=async()=>{
    await click('.print70');
    assert.equal(await p.$eval('#loupe70[open] img',i=>i.naturalWidth),2000);
    await p.keyboard.press('Escape');await wait();
    assert.equal(await p.$('#loupe70[open]'),null);
    assert.ok(await p.$('.print70:focus'));
  };
  await size(2500,1800);
  for(const key of ['A','B','C','D','full','grid']){
    await go('ledger','?export#'+key);
    if(key!=='grid')await checkPage(3,key==='full'?4:1);
    await shot('ledger/images/'+key+'.png','#board',true);
  }
  for(const [release,key,file] of [['first','A','first'],['first','C','first-expiry'],['all','A','all']]){
    await go('ledger','?export&release='+release+'#'+key);
    await checkPage(3);
    await shot('ledger/images/icons-'+file+'.png','#board',true);
  }
  for(const [hash,name] of [['#grid','grid'],['#full','full'],['#D','spring'],['','switch']]){
    await go('ledger','?covers&export'+hash);
    if(name!=='grid')await checkPage(3,name==='full'?4:1);
    await shot('ledger/images/cover-'+name+'.png','#board');
  }
  await size(1320,1000);
  await go('ledger','?covers');
  await zoom();
  await click('[data-grain-mode]');assert.ok(await p.$('.rice70 .plate'));
  await shot('handful/images/rice70.jpg','.notebook');
  await click('[data-grain-mode]');await checkPage(3);
  await click('[data-pick=rain]');await checkPage();
  await shot('handful/images/adopt70.jpg','.notebook');
  for(const k of 'ABCD'){await click('[data-cover='+k+']');await checkPage()}
  for(const k of 'AC'){await click('[data-format='+k+']');await checkPage()}
  await click('[data-detail]');await p.keyboard.press('Escape');await wait();
  await click('[data-format=A]');
  await click('[data-fold=all]');
  if(await p.$('[data-split]'))await click('[data-split]');
  const ids=await p.$$eval('[data-pick]',els=>els.map(e=>e.dataset.pick));
  assert.equal(new Set(ids).size,16);
  for(const id of ids){
    await p.$eval('[data-pick="'+id+'"]',e=>e.click());
    await checkPage(id==='mist'?3:0);
    const [name,label]=await p.evaluate(()=>[document.querySelector('[data-pick][aria-pressed=true] strong').textContent,document.querySelector('.bookline strong').textContent]);
    assert.equal(name,label);
  }
  await go('ledger','?covers&sky=night#A');assert.ok(await p.$('.painted .rice70 .plate'));
  await click('[data-grain-mode]');await checkPage(3);
  await go('week','#D-week');await click('[data-do=work]');await checkPage();await zoom();
  await shot('handful/images/week70.jpg','.notebook');
  await go('return','#A');await checkPage();await zoom();
  await shot('return/images/A.jpg','.frame');
  await size(1824,1450);await go('return','#grid');
  await shot('return/images/grid.jpg','main');
  await size(1280,1020);
  await go('visit','#ledger');
  for(const [i,file] of ['ledger','home','twice'].entries()){
    if(i){
      if(i===2)await click('[data-bag="1"]');
      await click('[data-trip=visit]');await click('[data-welcome]');await p.keyboard.press('Escape');await wait();
      await click('.back57');
    }
    await checkPage();
    assert.equal(await p.$eval('.shelf57 [aria-pressed=true]',e=>e.dataset.bag),i===2?'1':'0');
    await shot('visit/images/'+file+'.jpg','.frame');
    await zoom();
  }
  await size(1200,800);
  await go('year');
  for(const q of ['[data-go=new]','[data-go=start]','#new-farm button.next','[data-go="variety:2"]','[data-go=welcome]','[data-go=ledger]'])await click(q);
  await checkPage();await zoom();await checkPage();
  for(const t of ['intro','empty','taken','expired']){
    await p.evaluate(t=>{
      const s=year65.first('第一圃場');
      if(t!=='intro')Object.assign(s,{t:37,planted:true,harvest:37});
      if(t==='taken'||t==='expired')Object.assign(s,{taken:37,quantity:2});
      if(t==='expired')s.t=year65.last+1;
      document.querySelector('#book').innerHTML=book65.draw(s,{page:'ledger'});
    },t);
    const hasStock=t==='intro'||t==='taken';
    await checkPage(0,hasStock?1:0);
    if(t==='taken'){await shot('handful/images/year70.jpg','#book');await zoom()}
  }
  assert.deepEqual(errors,[]);
  console.log('OK: 16 bags, covers, stock, sky, week, shop, year, zoom');
}
module.exports=check;
if(require.main===module)(async()=>{
  const browser=await require('puppeteer').launch({headless:'shell',args:['--disable-background-networking','--mute-audio']});
  try{await check(await browser.newPage(),process.argv.includes('--write'))}finally{await browser.close()}
})();

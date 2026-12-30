// node render.cjs  (Puppeteer と日本語フォントがある環境。閲覧には不要)
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {colors66,scenes66}=require('./colors.js');
const landscape=require('./landscape.js');
const local=f=>path.resolve(__dirname,f);
const read=f=>fs.readFileSync(local(f),'utf8');
const frame=read('../f-instrument/assets/mix-panel.svg');
const svgUrl=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")';
const noise=svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>');
function vars(c){
  const palette={'#1a343b':c.high,'#10252b':c.face,'#0b1d23':c.body,'#07191f':c.grid,'#425a5c':c.grid,
    '#829690':c.metal,'#475f60':c.grid,'#233e44':c.body,'#526665':c.grid};
  const rim=frame.replace(/#[0-9a-f]{6}/g,v=>palette[v]||v);
  return {...Object.fromEntries(Object.entries(c).filter(([k,x])=>typeof x==='string'&&x[0]==='#')),
    'ink-on':c.ink,leafEdge:c.leaf[2],leafShine:c.leaf[0],rim:svgUrl(rim),fiber:noise};
}
const urlFor=f=>new URL(f,pathToFileURL(local('../f-album/index.html'))).href;
async function prepare(p,page,key){
  const c=colors66[key];
  await p.setViewport({width:1200,height:800,deviceScaleFactor:1});
  await p.goto('about:blank');
  await p.goto(urlFor(scenes66[page][2]));
  await p.evaluate(()=>document.fonts.ready);
  await p.waitForSelector(page==='tree'?'.finish-art[data-art="41"]':'.radar');
  await p.addStyleTag({content:read('proof.css')});
  const signature=await p.evaluate(({key,variables,c,svg})=>{
    document.body.dataset.theme=key;
    for(const [name,v] of Object.entries(variables))document.body.style.setProperty('--'+name,v);
    const plate=document.querySelector('.plate');
    plate.insertAdjacentHTML('beforebegin',svg);
    const gradient=(name,stops,x=1,y=0)=>'<linearGradient id="'+name+'" x2="'+x+'" y2="'+y+'">'+stops.map((color,i)=>'<stop offset="'+i/(stops.length-1)+'" stop-color="'+color+'"/>').join('')+'</linearGradient>';
    const [light,mid,dark]=c.leaf;
    const grain=c.grain;
    const hull=document.querySelector('#hull');
    hull.parentNode.insertAdjacentHTML('beforeend',gradient('blade66',[light,mid,dark],.35,1)+gradient('stalk66',[c.stem,light,mid,dark],.65,.3)+gradient('rice66',grain,.95,.24));
    hull.firstElementChild.setAttribute('fill','url(#rice66)');
    hull.firstElementChild.setAttribute('stroke',key==='C'?'#384e76':grain[4]);
    hull.children[1].setAttribute('stroke',key==='C'?'#597495':grain[0]);
    hull.children[1].setAttribute('opacity','.8');
    hull.children[2].setAttribute('stroke',grain[2]);
    if(document.querySelectorAll('.valley').length!==1||document.querySelectorAll('#rice66').length!==1)throw Error('配色の重複');
    const article=document.querySelector('.window');
    return JSON.stringify([article.innerText,Array.from(article.querySelectorAll('.plate use,.radar polygon,.trace .kin,.trace .wire'),e=>e.outerHTML),
      Array.from(article.querySelectorAll('main,.rail,.plate,.panel,.waypoint,.trace,.entry,footer'),e=>e.getBoundingClientRect().toJSON())]);
  },{key,c,svg:landscape(key,c),variables:vars(c)});
  await p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
  return signature;
}
async function proof(p,page,key){
  const signature=await prepare(p,page,key);
  await p.screenshot({path:local('images/'+page+'-'+key+'.jpg'),type:'jpeg',quality:96});
  return signature;
}
async function render(p,subset){
  await p.setOfflineMode(true);
  for(const page of Object.keys(scenes66)){
    let previous;
    for(const key of Object.keys(colors66)){
      if(subset&&!subset.includes(page+'-'+key))continue;
      const signature=await proof(p,page,key);
      if(previous&&previous!==signature)throw Error('数値・図形・配置の差 '+page+key);
      previous=signature;
    }
  }
}
module.exports=render;
module.exports.prepare=prepare;
if(require.main===module)(async()=>{
 const browser=await require('puppeteer').launch({headless:'shell'});
 try{const page=await browser.newPage();await render(page);await sheets(page)}finally{await browser.close()}
})();

async function sheets(p){
  await p.goto(pathToFileURL(local('index.html')).href);
  await p.evaluate(()=>document.body.classList.add('print'));
  for(const [view,width] of [['all',3296],['first',2524],['rich',2524],['tree',2524]]){
    await p.setViewport({width,height:900});
    await p.evaluate(v=>{location.hash=v;grid()},view);
    await p.evaluate(async()=>{
      await document.fonts.ready;
      await Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(i=>i.decode()));
    });
    await p.screenshot({path:local('images/'+(view==='all'?'grid':view)+'.jpg'),quality:95,fullPage:true});
  }
}
module.exports.sheets=sheets;

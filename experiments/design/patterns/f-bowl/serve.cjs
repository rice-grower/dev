'use strict';
// node serve.cjs で器用の作図を出力。受領時の二つのSVGと水彩の原画は変更しない。
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {paint,pearl}=require('./rice.js');
const grain=paint();
const source=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const tones=['#efe2c5','#fff8e8','#fffdf5','#f9f1db','#fffbed'];
function serve(file,small){
  const svg=source(file);
  let count=0;
  // 元の器の座標・重なり・回転を使い、米粒を示すグループだけを差し替える。
  const result=svg.replace(/(<g transform="translate\([\d.]+ ([\d.]+)\) rotate\(([-\d.]+)\)[^"]*"[^>]*>)([^]*?)<\/g>/g,
    (all,start,y,angle,inside)=>{
      if(!inside.includes(small?'url(#y4rice)':'url(#bowl-grain'))return all;
      const i=count++,py=small?(y-20)*1.25-32:(y-54)*.75-32;
      const rice=grain({i,py,angleDeg:Number(angle),color:tones[i*3%5]})
        .replace(/\d+\.\d{4,}/g,n=>String(+Number(n).toFixed(3)));
      return start+(small?'<g transform="scale(.56 .65)">'+rice+'</g>':rice)+'</g>';
    });
  assert.equal(count,small?118:145);
  return result.replace('<defs>','<defs>'+pearl);
}
function sheets(){
  const breakfast=serve('f-finish/assets/02-bowl.svg',false);
  const slips=serve('f-spring/assets/08-bowls.svg',true);
  // 水彩は器ごとに模様が違う。縁の内側に収まる一盛りだけを六か所で参照。
  const from=slips.indexOf('<g id="y4grains">'), to=slips.indexOf('</defs>',from);
  assert(from>0 && to>from);
  const watercolor=`<svg xmlns="http://www.w3.org/2000/svg" width="630" height="420" viewBox="0 0 630 420">
<defs>${pearl}${slips.slice(from,to)}
<clipPath id="lip"><path d="M29 71Q105 -26 181 71Q158 90 105 90T29 71"/></clipPath>
<g id="serving" clip-path="url(#lip)"><use href="#y4grains" transform="translate(16 -4) scale(1.59 1.82)"/></g></defs>
${Array.from({length:6},(_,i)=>`<use href="#serving" x="${210*(i%3)}" y="${210*Math.floor(i/3)}"/>`).join('\n')}
</svg>\n`;
  return {breakfast,slips,watercolor};
}
if(require.main===module){
  const dir=path.join(__dirname,'art');
  fs.mkdirSync(dir,{recursive:true});
  for(const [name,data] of Object.entries(sheets()))fs.writeFileSync(path.join(dir,name+'.svg'),data);
}
module.exports=sheets;

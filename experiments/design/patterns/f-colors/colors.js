// 第66回。UIの意味と図形は固定し、役割ごとに色を差し替える。
const colors66 = {
 A:{
  title:'和紙と墨', motif:'藍の目盛り、朱のひと押し',
  paper:'#f7f1df',text:'#282a2c',sub:'#5d5346',edge:'#bbaf93',card:'#fffaf0',nav:'#263f57',navInk:'#fff8e7',cta:'#993723',ctaInk:'#fffaf1',
  face:'#f6edd7',body:'#e7dbc0',high:'#fffdf1',grid:'#aa9d7d',ink:'#242e38',muted:'#554d42',fresh:'#1a506c',metal:'#9f3c24',lit:'#f2d1ae',selected:'#742409',
  sky:['#f9f4e4','#fffaf0','#f1dfbe'],sun:'#c66345',hill:['#cec7b4','#a5aca5','#72878a','#415665'],field:['#ece0bf','#beaa79','#9b8861'],leaf:['#a99956','#606e4f','#374f48'],grain:['#a07340','#f7dfa0','#fff7d6','#c29954','#71512f'],stem:'#775332'
 },
 B:{
  title:'田園と科学',motif:'風の通る青、測る青緑',
  paper:'#eff4ed',text:'#142f33',sub:'#445f5e',edge:'#a6bfba',card:'#fbfff9',nav:'#10494d',navInk:'#effff6',cta:'#146958',ctaInk:'#ffffff',
  face:'#123b40',body:'#071f27',high:'#23525a',grid:'#477275',ink:'#f1fcf7',muted:'#b1d1ce',fresh:'#75eed0',metal:'#ffc76f',lit:'#473821',selected:'#ffe4ad',
  sky:['#95d6e1','#d6f4ee','#fff2bb'],sun:'#fffee0',hill:['#9dcaca','#74aeac','#448684','#265953'],field:['#ffec9b','#d2ae44','#8b8c3d'],leaf:['#c6d764','#649a42','#25653e'],grain:['#96612b','#edc577','#fffbe0','#e2b867','#865426'],stem:'#6b5622'
 },
 C:{
  title:'星霜の夜',motif:'月白の穂、淡い金の記録',
  paper:'#141f39',text:'#f5f2e9',sub:'#b8c8e4',edge:'#435574',card:'#202e4d',nav:'#cfdef9',navInk:'#142543',cta:'#f0d295',ctaInk:'#1f2942',
  face:'#192c50',body:'#0b142d',high:'#243f66',grid:'#43618b',ink:'#f2f4ff',muted:'#b9cde9',fresh:'#f7d893',metal:'#9dcfff',lit:'#253f6b',selected:'#dcedff',
  sky:['#15203d','#234778','#94bcca'],sun:'#fff4ca',hill:['#7393b3','#446489','#294468','#132848'],field:['#496589','#243f65','#162d50'],leaf:['#9ecdc5','#469498','#235369'],grain:['#7489a8','#ccdfeb','#fffce7','#a6c7d9','#6d87a6'],stem:'#d2dfca'
 },
 D:{
  title:'日本画と精密機器',motif:'群青の山、金泥の縁、緑青の針',
  paper:'#f5e7c9',text:'#342123',sub:'#6b4a3a',edge:'#c9a66b',card:'#fff4d8',nav:'#153854',navInk:'#fff1c3',cta:'#a63424',ctaInk:'#fff7df',
  face:'#173955',body:'#0f2038',high:'#204c60',grid:'#6c7168',ink:'#fff4d4',muted:'#e0cfaf',fresh:'#88e1c6',metal:'#f5c36d',lit:'#5a342a',selected:'#ffe2a4',
  sky:['#f1d090','#f9e7be','#ffe9a8'],sun:'#cf4725',hill:['#c6b16a','#68a19a','#287777','#123857'],field:['#f4d77c','#c3a14f','#396567'],leaf:['#91bc81','#20796b','#0c4751'],grain:['#945532','#ecbb63','#fff5c5','#d18b38','#76401d'],stem:'#734524'
 }
};
const scenes66 = {
 first:['山霞の初収穫','山霞　／　第2世代','../f-instrument/sample.html#mix'],
 rich:['稲華の収穫結果','初霜　／　第12世代','../f-instrument/sample.html?gold&special=4#mix'],
 tree:['因子の継承元','甘み＋①　／　山霞由来','f-lineage-index.html?plate=41#D']
};
if(typeof module!=='undefined')module.exports={colors66,scenes66};

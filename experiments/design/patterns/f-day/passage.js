// 第74回 追試。時計を共有する二つの外観の間を一度だけ辿る。
'use strict';
const passage74=(()=>{
  const {frame,mix,minutes}=typeof day74==='undefined'?require('./season.js'):day74;
  const {contrast}=typeof colorRoles73==='undefined'?require('../f-colors/roles.js'):colorRoles73;
  // 昼の間は紙の白を保ち、夕暮れに藍が深まる。年末はCのまま。
  const stops=[[300,0],[600,.06],[780,.12],[960,.30],[1005,.50],[1050,.79],[1080,.92],[1140,1]];
  function weight(w){
    const time=minutes(w),i=stops.findIndex(([m])=>m>time);
    if(i<0)return 1;
    const [a,t]=stops[i-1],[b,u]=stops[i];
    return t+(u-t)*(time-a)/(b-a);
  }
  function passage(w){
    const a=frame('A',w),c=frame('C',w),ink=weight(w);
    const desk=ink<=.5?mix('#eeeae0','#d4b8a0',ink*2):mix('#d4b8a0','#141c32',(ink-.5)*2);
    const outside=['#19232d','#faf7eb','#000000','#ffffff'].find(color=>contrast(desk,color)>=4.5);
    const button=contrast(outside,'#1a2540')>=4.5?'#1a2540':'#fef9ea';
    const f={...(ink===1?c:a),ink,desk,outside,button};
    if(ink===0||ink===1)return f;
    f.key='AC';
    for(const k of ['top','sky','haze','far','near','field','shade','sun'])f[k]=mix(a[k],c[k],ink);
    // 紙の途中に夕映えを挟む。中間色の紙で文字まで灰色になるのを避ける。
    const tone=f.tone={};
    for(const k of ['paper','face','body','rule','grid']){
      const tint=mix(a.tone[k],c.tone[k],ink);
      const reflected=k==='paper'?'#ffd394':'#994967';
      tone[k]=mix(tint,reflected,.52*Math.sin(Math.PI*ink)**2);
    }
    // 紙と計器で別々に、読める側のインクを選ぶ。必要なときだけ濃淡を補う。
    tone.body=mix(tone.body,tone.face,Math.sin(Math.PI*ink)**4);
    function print(backgrounds,keys){
      const score=hex=>Math.min(...backgrounds.map(bg=>contrast(tone[bg],hex)));
      const day=score('#000000')>=score('#ffffff');
      const base=day?a:c;
      for(const k of keys){
        let color=base.tone[k];
        for(let i=1;score(color)<4.5&&i<=32;i++)
          color=mix(base.tone[k],day?'#000000':'#ffffff',i/32);
        tone[k]=color;
      }
    }
    print(['paper'],['text','sub']);
    print(['face','body'],['reading','unit','measure']);
    return f;
  }
  return passage;
})();
if(typeof module!=='undefined')module.exports=passage74;

// 第74回の山霞。色の時計を渡し、画面ごとに独立した穂と空を描く。
'use strict';
const landscape74=(()=>{
  const {mix}=day74;
  const verses=[[3,'星の残る、水の朝。'],[7,'ひと足先に、山桜。'],[12,'田に、空を一枚。'],[13,'山霞を、ひと粒。'],
    [17,'風が、列を覚える。'],[21,'雲の背が伸びる。'],[26,'青田を渡る、ひと両。'],[28,'穂先に、秋の気配。'],
    [32,'重みを知って、穂が垂れる。'],[33,'今日から、穫れる。'],[36,'西日が、籾を透かす。'],[38,'山の端に、最後の光。'],
    [41,'刈り跡に、灯がともる。'],[46,'田は眠る。星は巡る。'],[48,'まもなく、春。']];
  const verse=w=>verses.find(([end])=>w<=end)[1];
  function mount(el,key){
    const q=s=>el.querySelector(s);
    const canvas=q('canvas');
    // 第68回のEの葉と第71回のDの籾を同じ株に。絵ごとにグラデーションを独立させる。
    const id='grain74'+key,blade='blade74'+key;
    const grad=(name,n)=>'<linearGradient id="'+name+'" x2=".94" y2=".32">'+
      series(n,i=>'<stop offset="'+i/(n-1)+'"/>')+'</linearGradient>';
    const ear=q('.ear');
    ear.innerHTML='<svg viewBox="0 0 464 668" aria-hidden="true"><defs>'+grad(id,5)+grad(blade,3)+
      hull.replace('id="hull"','id="tip74'+key+'"').replace('fill="#fff"','fill="url(#'+id+')"').replace('#222','var(--rim)').replace('#666','var(--line)').replace('white','var(--glint)')+
      '</defs>'+panicle({layered:true,nextHull:()=>'tip74'+key})+'</svg>';
    ear.style.setProperty('--blade','url(#'+blade+')');
    return f=>{
      const {w}=f, ink=f.ink??Number(f.key==='C');
      canvas.setAttribute('aria-label',f.season+'の田、'+f.time+'の光');
      valley74(canvas,f);
      ear.hidden=w<27||w>38;
      if(!ear.hidden){
        const gain=Math.min(1,(w-26)/6);
        const rim=mix('#71421e','#422c49',ink);
        const lit=mix('#fff8d7',f.sun,.28);
        const mid=mix(f.field,mix('#f9d87c','#f5cc8f',ink),.5);
        const grain=[mix(rim,mid,.38),mid,lit,mid,rim];
        const leaf=[mix(f.field,'#e1df8a',.35),mix(f.shade,'#66743a',.56),mix(f.near,'#1a422f',.32)];
        const leafStops=el.querySelectorAll('#'+blade+' stop');
        const seedStops=el.querySelectorAll('#'+id+' stop');
        grain.forEach((v,i)=>seedStops[i].setAttribute('stop-color',mix(leaf[i%3],v,gain)));
        leaf.forEach((v,i)=>leafStops[i].setAttribute('stop-color',v));
        const vars={rim,line:mix(rim,mid,.42),glint:lit,leafLight:leaf[0],leafEdge:leaf[2],stem:mix(f.shade,rim,.5)};
        for(const [k,v] of Object.entries(vars))ear.style.setProperty('--'+k,v);
        ear.style.transform='scale('+(.49+gain*.51)+')';
      }
    };
  }
  return {verse,mount};
})();

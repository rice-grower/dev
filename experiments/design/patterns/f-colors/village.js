'use strict';
// 第86回。月と二本の道は第41回の操作位置に固定。記録と検索は元の手帳で扱う。
window.villageSeason=(()=>{
  const {mix}=day74;
  const lights={8:'春の朝',21:'夏の昼',33:'秋の西日',45:'星霜の夜'};
  let week=Number(new URLSearchParams(location.search).get('light'))||8;
  if(!lights[week])week=8;
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const dice=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const dot=(x,y,r,c,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
  const shape=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const line=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" opacity="${o}"/>`;
  const group=(t,art)=>`<g transform="${t}">${art}</g>`;
  const grad=(id,colors,radial=false)=>{
    const tag=radial?'radialGradient':'linearGradient';
    return `<${tag} id="${id}" ${radial?'':'x2="0" y2="1"'}>`+
      many(colors.length,i=>`<stop offset="${i/(colors.length-1)}" stop-color="${colors[i]}"/>`)+`</${tag}>`;
  };
  function paint(board){
    const f=passage74(week),t=f.tone,deep=f.ink>=.5;
    const dark=colorRoles73.contrast(t.paper,'#ffffff')>colorRoles73.contrast(t.paper,'#000000');
    const a=colors66[dark?'C':'A'],c=colors66[deep?'C':'A'];
    const base=deep?'#151731':'#fff9e8';
    const body=mix(t.body,base,deep ? .75:.55),face=mix(t.face,base,deep ? .54:.42);
    const palette={
      moon:views[week].moon,ring:views[week].ring,slip:views[week].slip,
      memory:deep?'#ffe1a4':'#703920',
      paper:t.paper,text:t.text,sub:t.sub,card:mix(t.paper,a.card,.62),edge:mix(t.paper,t.text,.32),
      nav:a.nav,onNav:a.navInk,body,face,ink:c.ink,unit:c.muted,grid:mix(body,c.ink,.52),
      accent:deep?'#ffdfa0':c.nav,stem:a.stem,grain:a.grain[2],
      gold:mix(a.grain[1],views[week].water[1],.17),husk:a.grain[0]
    };
    for(const [key,value] of Object.entries(palette))document.body.style.setProperty('--'+key,value);
    for(const bar of board.querySelectorAll('.macbar .push'))
      bar.insertAdjacentHTML('beforebegin',`<span class="hour86">光の見本　${lights[week]}　${f.time}</span>`);
    for(const b of document.querySelectorAll('[data-light]'))b.setAttribute('aria-pressed',Number(b.dataset.light)===week);
  }
  function setup(redraw){
    document.querySelector('#sliver').parentNode.insertAdjacentHTML('beforeend',
      grad('husk86',['var(--husk)','var(--gold)','var(--husk)','var(--grain)']));
    for(const b of document.querySelectorAll('[data-light]'))b.onclick=()=>{
      week=Number(b.dataset.light);
      const url=new URL(location.href);
      url.searchParams.set('light',week);
      history.replaceState(null,'',url);
      redraw();
    };
  }
  const views={
    8:{sky:['#818fba','#e9bdca','#ffcdac','#ffedbe'],moon:'#fff6e6',ring:'#fffbe1',slip:'#42354b',water:['#ffedc2','#f0aca2','#796089'],bank:'#715466',sun:'#fff4bd'},
    21:{sky:['#055697','#238fd3','#6ed4f6','#fffdeb'],moon:'#e0f7ff',ring:'#eefbff',slip:'#14394a',water:['#e1f9ff','#60bfdf','#2378a5'],bank:'#225840',sun:'#d2fcff'},
    33:{sky:['#362451','#a94e57','#ff894d','#ffe083'],moon:'#fff3ba',ring:'#ffe29a',slip:'#462139',water:['#ffefb9','#ff9950','#864566'],bank:'#7c3829',sun:'#ffbd4f'},
    45:{sky:['#020920','#101c49','#223d73','#767fa3'],moon:'#fff8d7',ring:'#f7d994',slip:'#0d1b39',water:['#fff2c5','#6386c0','#182d59'],bank:'#112041',sun:'#ffe8ab'}
  };
  const oval=(x,y,rx,ry,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  function sky(s){
    const r=dice(8641);
    let a=shape('M0 0H564V226H0Z','url(#sky86)');
    if(week===45){
      a+=many(330,i=>{
        const x=r()*564,y=r()*151,z=r();
        if(Math.hypot(x-282,y-89)<73)return '';
        return i%28?dot(x,y,.22+z*.81,s.moon,.28+z*.68):
          group('translate('+x+' '+y+')',shape('M0 -4L.9 -1L3 0L.9 1L0 4L-.9 1L-3 0L-.9 -1Z',s.moon,.78));
      });
    }
    if(week===21){
      for(const [x,y,k] of [[6,126,1.13],[142,133,.61],[554,121,.96],[446,126,.64],[378,153,.28]]){
        a+=group(`translate(${x} ${y})scale(${k})`,
          shape('M-123 4Q-115 -22 -93 -19Q-92 -42 -65 -44Q-67 -70 -36 -71C-29 -115 25 -116 34 -78Q56 -79 61 -53Q93 -51 91 -27Q119 -32 131 1Z','url(#cumulus86)')+
          shape('M-72 -19Q-67 -48 -33 -51Q-26 -75 12 -68Q-7 -61 -3 -39Q26 -43 32 -21Q67 -36 83 -5L-76 -3Z','url(#cumulus86)')+
          oval(22,-6,88,5,'#eeffff',.56));
      }
    }
    a+=many(18,i=>{
      const x=i%2?r()*165:402+r()*162;
      return oval(x,40+r()*101,12+r()*62,.5+r()*1.7,s.moon,week===45 ? .055:.31);
    });
    if(week===33)a+=many(6,i=>group('translate('+(88+i*16)+' '+(44+Math.abs(i-2)*5+r()*7)+')scale('+(.45+r()*.55)+')',
      line('M-9 -3Q-2 -3 0 1Q3 -4 8 -5',s.slip,1.75)));
    // 薄い雲を月の片側にだけ残す。両親を指す線はこの上に通す。
    if(week===8||week===21){
      const offset=week===8?0:146;
      a+=group('translate('+offset+' 0)',shape('M132 65Q173 60 196 61Q210 56 233 62L282 65Q232 69 132 65Z',s.moon,.56)+
        oval(193,70,48,1.1,s.moon,.49)+oval(222,75,19,.7,s.moon,.44));
    }
    // 月そのものは押せる一作。ここでは空に広がる光だけを描く。
    return a+dot(282,89,week===45?139:125,'url(#breath86)',week===21 ? .48:.93);
  }
  function mountains(f,s){
    const r=dice(752),night=week===45;
    const peaks=[
      [[0,129],[38,116],[71,91],[110,117],[143,113],[193,148],[219,138],[276,167],[333,154],[375,130],[400,141],[469,91],[486,102],[507,83],[564,121]],
      [[0,108],[32,124],[66,120],[147,165],[195,155],[236,166],[281,187],[331,165],[358,170],[450,129],[483,139],[564,108]],
      [[0,147],[60,154],[146,186],[214,177],[280,202],[356,181],[404,182],[520,154],[564,138]]
    ];
    let a=peaks.map((points,i)=>{
      const d=points.map(([x,y],j)=>{
        if(!j)return 'M'+x+' '+y;
        const [u,v]=points[j-1];
        return many(9,b=>{
          const k=(b+1)/9;
          return 'L'+(u+(x-u)*k).toFixed(1)+' '+(v+(y-v)*k+r()*2.5).toFixed(1);
        });
      }).join('');
      return shape(d+'V216H0Z',mix(f.far,f.near,.41*i))+
        (night?line(d,'#b2c9ee',2.4-i*.55,.7):'')+
        (i===0?shape('M35 118L71 91L95 108L74 103L79 109L65 101L54 111L60 102ZM429 120L469 91L486 102L507 83L537 104L513 97L519 104L505 94L494 109L468 99L473 106L456 104Z',s.moon,night ? .7:.26):'');
    }).join('');
    a+=many(143,i=>{
      const x=i*4,y=205-40*((x-282)/282)**2-r()*16;
      return group('translate('+x+' '+y+')',shape('M0 0L-5 12H-3L-9 23H-6L-11 38H12L6 22H8L3 10H4Z',mix(f.near,s.bank,r()*.58)));
    });
    a+=shape('M0 125H564V217H0Z','url(#mist86)');
    if(week===8)a+=many(14,()=>oval(r()*564,140+r()*64,33+r()*104,1+r()*3,'#fff4ea',.31));
    return a;
  }
  function basin(f,s){
    const r=dice(875),night=week===45,summer=week===21,fall=week===33;
    let a=shape('M0 209H564V310H0Z','url(#terrace86)');
    // 両側の段々田、村を抜ける川、屋根は全季節で同じ位置。
    for(const side of [0,1]){
      a+=group(side?'translate(564 0)scale(-1 1)':'translate(0 0)',many(10,i=>{
        const y=212+i*7+i*i*.6;
        const d=`M-3 ${y}Q${80+i*11} ${y+19+i*2} 293 ${y-i*4}`;
        return line(d,s.bank,2.5+i*.42,.96)+line(d,night?'#c7dcfa':s.sun,1.1,.73);
      }));
    }
    if(summer||fall)a+=many(940,()=>line('M'+r()*564+' '+(216+r()*95)+'l2 -3',r()>.46?s.sun:f.shade,1.07,.6));
    if(week===8)a+=many(105,i=>{
      const x=(i%21)*29+r()*5,y=225+Math.floor(i/21)*15+Math.sin(x*.012)*7;
      return group('translate('+x+' '+y+')',shape('M0 0L-3 -5L0 -2L3 -8L1 0Z','#507a51'));
    });
    const river='M275 204C196 225 369 219 262 238S83 271 187 319H366C161 258 438 244 317 218Q240 208 300 204Z';
    a+='<defs><clipPath id="river86">'+shape(river,'white')+'</clipPath></defs>'+shape(river,'url(#water86)');
    a+='<g clip-path="url(#river86)">'+many(142,()=>{
      const x=124+r()*212,y=218+r()*92;
      return oval(x,y,r()*32,.35+r()*.56,r()>.45?s.moon:s.water[2],r()*.43);
    })+'</g>';
    a+=many(69,()=>{
      const x=253+r()*56,y=209+r()*34;
      return oval(x,y,r()*21,.41+r()*.59,s.moon,.23+r()*.69);
    });
    // 第63回のヨリの里。札の内側に屋根が覗くよう、仕上げ版の寸法を維持。
    const filter=night?'hue-rotate(10deg) saturate(.82)':summer?'brightness(1.45) saturate(.62)':fall?'none':'brightness(1.37) sepia(.23)';
    a+='<image href="../f-album/assets/42-village.svg" x="112" y="165" width="340" height="72" style="filter:'+filter+'"/>';
    if(summer||week===8)a+=shape('M108 186H456V222H108Z','url(#mist86)',summer ? .46:.65);
    for(const [x,y,k] of [[12,205,.64],[41,208,.87],[73,214,.62],[112,206,.82],[458,213,.69],[481,206,.82],[517,208,.6],[551,210,.92]]){
      a+=group(`translate(${x} ${y})scale(${k})`,
        shape('M-16 1V-13H16V1Z',night?s.bank:mix(s.moon,f.near,.48))+
        shape('M-21 -12L-11 -24H10L23 -12Z',s.slip)+line('M-21 -12L-11 -24H10L23 -12',night?'#c8ddff':s.sun,night?3:1)+
        many(3,i=>shape('M'+(-11+i*8)+' -10h5v6h-5Z',fall?'#ffca73':s.bank)));
    }
    return a;
  }

  function foreground(f,s){
    const r=dice(867),winter=week===45,spring=week===8,fall=week===33;
    let a=shape('M0 252Q101 268 209 309H0ZM564 245Q453 267 367 309H564Z',s.bank);
    if(winter)a+=shape('M0 243Q112 264 210 310Q111 277 0 282ZM564 237Q460 259 364 310Q452 272 564 287Z','#bcd5ed');
    for(const flip of [false,true]){
      const shoots=many(spring?13:winter?12:23,i=>{
        const x=5+r()*154,y=(winter?224:215)+r()*29+x*.21;
        if(spring){
          const buds=many(6,j=>{
            const u=16*r()-8,v=r()*29-14;
            return group(`translate(${u} ${v})scale(${.42+r()*.75})`,many(5,b=>group('rotate('+72*b+')',oval(0,-4,2.6,4.3,j%2?'#fff8e8':'#ffbfd2')))+dot(0,0,1.9,'#dc8a58'));
          });
          return line(`M${x-61} 316Q${x-34} ${y+4} ${x} ${y}`,s.slip,1.7)+
            group(`translate(${x} ${y})`,line('M-30 21L-16 17L-7 6M-21 12L-18 -2M-10 4L7 9M-3 1L2 -12',s.slip,1.4)+
              shape('M-24 16Q-14 8 -5 14Q-15 19 -24 16M-20 3Q-30 5 -32 -8Q-24 -6 -20 3','#727a51')+buds);
        }
        const green=i%2?'#69b84a':'#23815b';
        if(week===21)return group(`translate(${x} 311)rotate(${r()*30-20})scale(${.52+r()*.64})`,
          shape('M0 0Q-9 -73 19 -100Q-3 -64 4 0M-1 0Q0 -54 -32 -83Q-9 -58 4 0',green)+
          shape('M0 0Q7 -52 52 -62Q20 -44 4 0',s.bank)+line('M1 0Q-5 -67 19 -100','#cdf575',.8));
        const stem=winter?'#304261':i%3?'#ffce60':'#d48532';
        return group(`translate(${x} ${y})scale(${.62+r()*.45})`,
          line('M-26 158Q-26 -39 12 3Q26 10 32 42',stem,winter?1.3:1.9)+
          (winter?line('M-16 11Q-7 -7 10 2','#e4effa',2):
          shape('M-24 122Q-24 46 14 31Q-13 56 -19 116M-22 104Q-38 43 -64 37Q-32 57 -21 120',s.slip))+
          many(winter?5:10,j=>group(`translate(${10+2.4*j} ${2+j*.86+j*j*.39})rotate(${j*3-40})`,
            winter?oval(0,0,1.8,4,'#53668a'):many(3,k=>oval(k%2?1:-1,k*5,1.85,3.8,k===0?'#ffe299':stem)))));
      });
      a+=group(flip?'translate(564 0)scale(-1 1)':'translate(0 0)',shoots);
    }
    if(spring)a+=many(16,i=>group('translate('+(r()*564)+' '+(178+r()*111)+')rotate('+(r()*180)+')',oval(0,0,1.54,3.4,'#ffebee',.82)));
    if(winter||fall)a+=many(winter?46:14,()=>{
      const x=r()*564,y=120+r()*179;
      return dot(x,y,.6+r()*1.2,s.moon,.35+r()*.6);
    });
    return a;
  }
  const scenes=new Map();
  function landscape(){
    if(!scenes.has(week)){
      const s=views[week],f=passage74(week);
      const defs=grad('sky86',s.sky)+grad('breath86',[s.sun+'ee',s.sun+'61',s.sun+'00'],true)+
        grad('cumulus86',['#fffefa','#fafefe','#b6e8fa'])+grad('water86',s.water)+
        grad('mist86',[f.haze+'00',f.haze+(week===8?'c5':'4f')])+
        grad('terrace86',[mix(f.field,s.sun,.22),f.field,f.shade]);
      scenes.set(week,'<g class="village86 light'+week+'"><defs>'+defs+'</defs>'+
        sky(s)+mountains(f,s)+basin(f,s)+foreground(f,s)+'</g>');
    }
    return scenes.get(week);
  }
  return {paint,setup,landscape,get week(){return week},get namingURL(){return "inscription.html?light="+week+"#D-late"}};
})();

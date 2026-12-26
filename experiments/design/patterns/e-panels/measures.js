'use strict';
const metrics = s => s.tab===0 ? taste : grain;
const num = x => x.toFixed(1);

// E-2: change only the measuring axis. ±5 contains all the fixed differences.
function differences(s) {
  const rows = metrics(s);
  const limit = Math.max(5,...rows.map(([,x,y])=>Math.ceil(Math.abs(x-y))));
  const template = document.createElement('template');
  template.innerHTML = comparisonRows(s);
  const plot = template.content.firstElementChild;
  plot.classList.add('diverging');
  plot.querySelector('.legend').innerHTML = `<span>${reference(s)}との差</span>
    <span class="key-minus">低い</span><span class="key-plus">高い</span><span class="push mono">±${limit}.0</span>`;
  plot.querySelector('.scale').innerHTML = [-limit,-limit/2,0,limit/2,limit]
    .map(v=>`<span>${v===0?'0':v<0?'−'+Math.abs(v):'+'+v}</span>`).join('');
  plot.querySelectorAll('.band').forEach((band,i)=>{
    const [,x,y] = rows[i];
    const d = x-y;
    band.innerHTML = `<i class="offset ${d===0?'zero':d<0?'minus':'plus'}" style="width:${Math.abs(d)*50/limit}%"></i>`;
  });
  return plot.outerHTML;
}

function legend(s) {
  return `<div class="row legend">
    <button data-only="crop"><span>●</span>今回の収穫</button>
    <button data-only="base"><span>○</span>${reference(s)}</button>
    <span class="push mono">0 — 100</span>
  </div>`;
}

function listRows(s) {
  return `<div class="readings">
    <div class="entry heading"><span>項目</span><span>収穫</span><span>${s.compareParent?'親':'標準'}</span><span>差</span></div>
    ${metrics(s).map(([name,x,y],i)=>`<button class="entry" data-action="item${i}" aria-pressed="${s.item===i}">
      <span>${name}</span>${s.advanced||s.item===i ?
      `<b>${num(x)}</b><span>${num(y)}</span><span>${delta(x,y)}</span>` :
      '<span class="inspect">値を見る　＋</span>'}
    </button>`).join('')}
  </div>`;
}

// E-3: plot both contours on the same 0–100 scale. The table follows clockwise.
function radar(s) {
  const rows = metrics(s), n = rows.length;
  const pt = (i,r) => {
    const a = i*2*Math.PI/n;
    return [128+Math.sin(a)*r,134-Math.cos(a)*r];
  };
  const polygon = values => values.map((v,i)=>pt(i,v*.92).join(',')).join(' ');
  const trace = (col,kind) => `<g class="${kind}">
    <polygon points="${polygon(rows.map(row=>row[col]))}"/>
    ${rows.map((row,i)=>{
      const [x,y] = pt(i,row[col]*.92);
      return `<circle cx="${x}" cy="${y}" r="${col===1?4:7}"/>`;
    }).join('')}
  </g>`;
  const labels = n===6 ? [[128,16],[224,72],[224,196],[128,248],[32,196],[48,64]]
                       : [[128,16],[232,134],[128,248],[24,134]];
  return `<div class="plot bench">${legend(s)}
    <div class="split">
      <div class="radar">
        <svg viewBox="0 0 256 264" role="img" aria-label="収穫と${reference(s)}を重ねたレーダーチャート。中心が0、外周が100。">
          <g stroke="#676767" fill="none">
            ${series(5,i=>`<polygon points="${polygon(rows.map(()=>20*(i+1)))}"/>`)}
            ${series(n,i=>`<path d="M128 134L${pt(i,92)}"/>`)}
          </g>
          <path d="M128 134L${pt(s.item,92)}" stroke="white" stroke-width="1.5"/>
          ${trace(2,'base')}${trace(1,'crop')}
        </svg>
        ${rows.map(([key],i)=>`<button class="axis" data-action="item${i}" aria-pressed="${s.item===i}" style="left:${labels[i][0]}px;top:${labels[i][1]}px">${key}</button>`).join('')}
      </div>
      ${listRows(s)}
    </div>
  </div>`;
}

// E-4: detailed readout for one item with all other metrics still selectable.
function focusReading(s) {
  const [name,x,y] = metrics(s)[s.item];
  return `<div class="plot bench">${legend(s)}
    <div class="split">
      <div class="focus-readout">
        <div class="focus-name">${name}<span class="mono">0${s.item+1} / 0${metrics(s).length}</span></div>
        <div class="focus-value">${num(x)}</div>
        <svg class="rule-meter" viewBox="0 0 224 60" aria-hidden="true">
          <path stroke="#808080" d="M12 26H212 ${series(51,i=>`M${12+4*i} 26v${i%5===0?-12:-5}`)}"/>
          <g class="base"><path d="M${12+2*y} 8V34" stroke="white" stroke-dasharray="2 2"/>
            <circle cx="${12+2*y}" cy="26" r="6" fill="#252525" stroke="white" stroke-width="2"/></g>
          <g class="crop"><path stroke="white" stroke-width="2" d="M12 26H${12+2*x}"/>
            <circle cx="${12+2*x}" cy="26" r="4" fill="white" stroke="#252525"/></g>
          ${[0,25,50,75,100].map(v=>`<text x="${12+v*2}" y="48" text-anchor="middle">${v}</text>`).join('')}
        </svg>
        <div class="focus-pair"><span>${reference(s)}<b>${num(y)}</b></span><span>差<b>${delta(x,y)}</b></span></div>
      </div>
      ${listRows(s)}
    </div>
  </div>`;
}

const measures = [comparisonRows,differences,radar,focusReading];

document.addEventListener('pointerdown',e=>{
  const button=e.target.closest('[data-only]');
  if (!button) return;
  const pair=button.closest('.pair');
  const plots=pair ? pair.querySelectorAll('.plot') : [button.closest('.plot')];
  for (const plot of plots) plot.dataset.only=button.dataset.only;
});
function release(){document.querySelectorAll('.plot[data-only]').forEach(plot=>delete plot.dataset.only)}
for (const event of ['pointerup','pointercancel','blur']) window.addEventListener(event,release);

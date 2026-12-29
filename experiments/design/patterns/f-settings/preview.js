'use strict';
// 試聴用の音だけ。稲穂に抜ける風、虫の短い声、水滴をその場で合成する。
function sample47(channel,rate){
  const field=channel===0;
  const data=new Float32Array(Math.round(rate*(field?8:.65)));
  let seed=47,low=0,mid=0,air=0;
  for(let i=0;i<data.length;i++){
    const t=i/rate,noise=(seed=seed*16807%2147483647)/1073741824-1;
    if(field){
      low+=.025*(noise-low);
      mid+=.18*(noise-mid);
      air+=.48*(noise-air);
      const gust=.6+.2*Math.sin(2.9*t)+.2*Math.sin(5*t);
      const u=(t+.18)%2.3,chirp=u%.096;
      const insects=u<.48?.04*Math.sin(Math.PI*chirp/.096)**4*Math.sin(2*Math.PI*3100*t):0;
      data[i]=Math.min(1,t*4,(8-t)*2)*(gust*(low+.25*(mid-low)+.15*gust*(air-mid))+insects);
    }else{
      const phase=2*Math.PI*(940*t-32*(1-Math.exp(-17*t)));
      data[i]=Math.min(1,t*350)*(.42*Math.sin(phase)*Math.exp(-14*t)+.16*noise*Math.exp(-60*t));
    }
  }
  return data;
}

// 田んぼの試聴だけを通す。音量や効果音の経路はそのまま。
function fieldEQ47(context,source,levels){
  let tail=source;
  const filters=[['lowshelf',250],['peaking',1000],['highshelf',3000]].map(([type,hz],i)=>{
    const filter=context.createBiquadFilter();
    filter.type=type;
    filter.frequency.value=hz;
    filter.gain.value=levels[i];
    tail=tail.connect(filter);
    return filter;
  });
  return filters;
}

function preview47(change){
  let context,meter,bins;
  const playing=new Map(),buffers=[];
  const tone=[0,0,0];
  function tune(i,db){
    tone[i]=db;
    const field=playing.get(0);
    if(field)field.filters[i].gain.setTargetAtTime(db,context.currentTime,.015);
  }
  // コンポの表示用。音量を反映した環境音だけを低い方から読む。
  function spectrum(){
    if(!playing.has(0))return null;
    meter.getByteFrequencyData(bins);
    return Array.from({length:28},(_,i)=>{
      const edge=n=>Math.round(55*240**(n/28)*meter.fftSize/context.sampleRate);
      const a=edge(i),b=Math.max(a+1,edge(i+1));
      return Math.max(0,...bins.subarray(a,b))/255;
    });
  }
  function stop(channel){
    const clip=playing.get(channel);
    if(!clip)return;
    playing.delete(channel);
    const now=context.currentTime;
    clip.amp.gain.setTargetAtTime(0,now,.008);
    clip.source.stop(now+.05);
    change();
  }
  function adjust(channel,volume){
    if(!volume)return stop(channel);
    const clip=playing.get(channel);
    if(clip)clip.amp.gain.setTargetAtTime(volume/100,context.currentTime,.012);
  }
  async function play(channel,volume){
    if(playing.has(channel))return stop(channel);
    context??=new AudioContext();
    const source=context.createBufferSource(),amp=context.createGain();
    if(!buffers[channel]){
      const wave=sample47(channel,context.sampleRate);
      buffers[channel]=context.createBuffer(1,wave.length,context.sampleRate);
      buffers[channel].copyToChannel(wave,0);
    }
    source.buffer=buffers[channel];
    const filters=channel===0?fieldEQ47(context,source,tone):[];
    (filters.at(-1)??source).connect(amp);
    if(channel===0){
      if(!meter){
        meter=context.createAnalyser();
        meter.fftSize=2048;
        meter.minDecibels=-84;
        meter.maxDecibels=-43;
        bins=new Uint8Array(meter.frequencyBinCount);
        meter.connect(context.destination);
      }
      amp.connect(meter);
    }else amp.connect(context.destination);
    amp.gain.value=volume/100;
    source.onended=()=>{
      source.disconnect();filters.forEach(filter=>filter.disconnect());amp.disconnect();
      if(playing.get(channel)?.source===source){playing.delete(channel);change();}
    };
    playing.set(channel,{source,amp,filters});
    source.start();
    change();
    try{await context.resume();}catch(error){stop(channel);throw error;}
  }
  const silence=()=>[0,1].forEach(stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)silence();});
  window.addEventListener('pagehide',silence);
  return {play,adjust,silence,tone,tune,spectrum,active:i=>playing.has(i)};
}

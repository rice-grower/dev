const pp=require('puppeteer'), assert=require('node:assert/strict'),{spawn}=require('node:child_process'),{once}=require('node:events');
const narrator=process.argv.includes('--narrator');
const summer=narrator||process.argv.includes('--summer');
const quiet=summer||process.argv.includes('--quiet');
const windCut=quiet||process.argv.includes('--wind');
const mist=process.argv.includes('--mist');
const soft=windCut||mist||process.argv.includes('--soft');
const short=soft||process.argv.includes('--short');
const file=require('node:url').pathToFileURL(__dirname+'/').href;
(async()=>{
 const browser=await pp.launch({headless:'shell',args:['--disable-background-networking','--mute-audio']});
 try{
 const page=await browser.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('requestfailed',r=>errors.push(r.url()));
 await page.setViewport({width:1672,height:941});
 if(!short){
 await page.goto(file+'../101-mac/index.html#G/moon');
 await page.addStyleTag({content:'body,figure{background:transparent!important;margin:0!important}main{max-width:none!important;padding:0!important}header,nav,p,img{display:none!important}'});
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'logo.png',omitBackground:true});
 }
 await page.goto(file+'index.html?capture');
 await page.evaluate(()=>window.ready);
 assert.deepEqual(errors,[]);
 // Embed just the six local inputs for canvas export from a file URL.
 const input=['spring','summer','autumn','moon','winter'].map(k=>'../100-mac/'+k+'.png').concat('logo.png');
 await page.evaluate(async data=>{
   const images=await Promise.all(data.map(load));art=images.slice(0,5);logo=images[5];
   canvas.width=1664;layer.width=W;
 },input.map(name=>'data:image/png;base64,'+require('node:fs').readFileSync(name,'base64')));
 // Short cut uses the same paintings, with a separate clock for moving details.
 if(short)await page.addScriptTag({path:__dirname+'/short.js'});
 if(windCut)await page.addScriptTag({path:__dirname+'/wind.js'});
 else if(mist)await page.addScriptTag({path:__dirname+'/mist.js'});
 if(quiet)await page.evaluate(hold=>{window.quietFinale=true;window.summerCopy=hold},summer);
 if(narrator)await page.evaluate(()=>{window.narratorCopy=true});
 const frame=(t,q)=>page.evaluate(({t,q,short,soft})=>{if(short)opening(t,soft);else paint(t);return canvas.toDataURL('image/jpeg',q).split(',')[1]},{t,q,short,soft});
 if(short){
  await page.evaluate(({soft,mist,windCut,quiet,summer})=>{
   const board=document.createElement('div');board.id='board';board.style='display:grid;grid-template-columns:repeat(2,490px);gap:4px;width:984px';
   for(const t of summer?[12.5,14,16.8,18.9,20.65,21.5,22.45,29.95]:quiet?[2.96,7.6,25.5,26.35,27,27.45,28.1,29.95]:windCut?[1.65,2.38,2.96,4.25,6.98,7.6,8.4,29.9]:mist?[9.9,10.99,11.47,11.98,12.4,12.92,13.5,14.3]:soft?[0,5,12.5,20,28.5,36,39.5,44.96]:[0,2.95,6.6,9.3,12.5,15.7,17.5,19.95]){
    opening(t,soft);const c=document.createElement('canvas');c.width=490;c.height=276;
    if(!summer&&(mist||windCut))c.getContext('2d').drawImage(canvas,756,0,850,479,0,0,490,276);else c.getContext('2d').drawImage(canvas,0,0,490,276);board.append(c);
   }
   document.body.append(board);
  },{soft,mist,windCut,quiet,summer});
  await (await page.$('#board')).screenshot({path:narrator?'narrator.jpg':summer?'summer.jpg':quiet?'quiet.jpg':windCut?'wind.jpg':mist?'mist.jpg':soft?'soft.jpg':'short.jpg',quality:95});
 }else{
 assert.equal(await frame(0,.9),await frame(72,.9));
 for(const t of [8,27,46,55,65]){
 await page.click('[data-at="'+t+'"]');
 assert.equal(await page.evaluate(()=>time),t);
 }
 await page.click('#play');await page.waitForFunction(()=>time>65.05);await page.click('#play');
 assert.equal(await page.evaluate(()=>playing),false);
 await page.evaluate(()=>{const s=$('seek');s.value=48;s.dispatchEvent(new Event('input'))});
 assert.match(await page.$eval('#clock',n=>n.textContent),/33週.*16:45/);
 await page.evaluate(async()=>{
 const board=document.createElement('div');board.id='board';board.style='display:grid;grid-template-columns:1fr 1fr;gap:6px;width:1400px';
 for(const t of [3,9,17,27,37,46,51,55,65,70]){
  paint(t);const im=new Image();im.style.width='697px';im.src=canvas.toDataURL();await im.decode();board.append(im)
 }
 document.body.append(board);
 });
 await (await page.$('#board')).screenshot({path:'frames.jpg',quality:94});
 await page.evaluate(()=>document.getElementById('board').remove());
 assert.deepEqual(errors,[]);console.log('controls, loop, week 33 OK');
 }
 if(process.argv.includes('--proof'))return;
 const fps=24,name=narrator?'narrator':summer?'summer':quiet?'quiet':windCut?'wind':mist?'mist':soft?'soft':short?'opening':'year';
 const enc=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','-','-an','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',name+'.next.mp4'],{stdio:['pipe','ignore','inherit']});
 const done=once(enc,'close');
 try{
 for(let i=0;i<(windCut?30:soft?45:short?20:72)*fps;i++){
  const data=Buffer.from(await frame(i/fps,.965),'base64');
  if(!enc.stdin.write(data))await once(enc.stdin,'drain');
  if(i%(fps*12)===0)console.log(i/fps,'s');
 }
 }finally{enc.stdin.end()}
 assert.equal((await done)[0],0);assert.deepEqual(errors,[]);
 require('node:fs').renameSync(name+'.next.mp4',name+'.mp4');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

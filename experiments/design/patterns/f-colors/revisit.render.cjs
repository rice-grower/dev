// 第80回。四枚の食味面を同じ寸法で出し、元の作業へ戻れるかも確かめる。
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const puppeteer=require('puppeteer');
const url=pathToFileURL(path.join(__dirname,'harvest.html')).href;
const output=name=>path.join(__dirname,'images',name+'80.jpg');
(async()=>{
  const browser=await puppeteer.launch({headless:'shell',args:['--mute-audio','--disable-background-networking']});
  try{
    const p=await browser.newPage();
    await p.setOfflineMode(true);
    p.setDefaultTimeout(4000);
    await p.setViewport({width:1280,height:1000});
    const errors=[];
    p.on('pageerror',err=>{console.error(err);errors.push(err.message)});
    p.on('requestfailed',r=>errors.push(r.url()));
    const click=async s=>{await p.click(s);await p.mouse.move(1,1)};
    const act=k=>click('[data-action="'+k+'"]');
    const read=s=>p.$eval(s,el=>el.innerText);
    let sunset;
    for(const visit of ['spring','archive']){
      let text,controls,scene;
      for(const plan of ['A','B']){
        const link=url+'?visit='+visit+'&plan='+plan;
        await p.goto(link);
        await p.evaluate(()=>document.fonts.ready);
        await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
        assert.deepEqual(errors,[]);
        const clip=await (await p.$('#stage')).boundingBox();
        assert.deepEqual([clip.width,clip.height],[1200,800]);
        await p.screenshot({clip,path:output(visit+'-'+plan),quality:95});
        const content=await read('#stage');
        assert.doesNotMatch(content,/今回の収穫/);
        assert.match(content,visit==='archive'?/0064-09/:/2年目.*第13週/);
        if(visit==='archive')assert.doesNotMatch(content,/2年目|未採取/);
        assert.ok(await p.evaluate(()=>[...stage.querySelectorAll('.memory')].every(m=>
          m.getBoundingClientRect().bottom<=stage.querySelector('footer').getBoundingClientRect().top)));
        const offset=await p.$eval('.motif',el=>el.offsetWidth);
        const right=await p.screenshot({clip:{...clip,x:clip.x+offset,width:clip.width-offset}});
        const sky=await p.$eval('.motif canvas',c=>c.toDataURL());
        if(plan==='A'){text=content;controls=right;scene=sky}
        else{
          assert.equal(content,text);
          assert.ok(Buffer.from(controls).equals(Buffer.from(right)),'計器と操作領域は同じ');
          assert.ok(scene!==sky);
          if(sunset)assert.ok(sunset===sky);
          sunset=sky;
        }
      }
    }
    for(const visit of ['spring','archive']){
      for(const plan of ['A','B']){
        const link=url+'?visit='+visit+'&plan='+plan+'&start';
        await p.goto(link);
        assert.deepEqual(errors,[]);
        if(visit==='archive')await click('summary');
        assert.ok(await p.evaluate(()=>{
          const header=getComputedStyle(document.querySelector('.shelf80 header'));
          const hex=key=>stage.style.getPropertyValue('--'+key);
          const rgb=key=>'rgb('+hex(key).slice(1).match(/../g).map(s=>parseInt(s,16)).join(', ')+')';
          return header.backgroundColor===rgb('card')&&header.color===rgb('text')&&
            colorRoles73.contrast(hex('card'),hex('text'))>=4.5;
        }));
        await click('[data-open80]');
        for(const n of [1,2,3,0]){
          await act('tab'+n);
          if(visit==='archive')assert.doesNotMatch(await read('#stage'),/2年目|未採取|今回の収穫/);
        }
        await click('.waypoint[data-shelf]');
        assert.ok(await p.evaluate(()=>document.activeElement.matches('[data-open80]')));
        if(visit==='archive')assert.ok(await p.$('details[open]'));
        await click('[data-open80]');
        if(visit==='archive'){
          assert.equal(await p.$('[data-action=quantity]:enabled'),null);
          await click('footer [data-shelf]');
          assert.match(await read('.list80'),/0036-21/);
        }else{
          await click('footer [data-action=quantity]');
          await act('plus');
          await p.keyboard.press('Escape');
          assert.match(await read('.take-state'),/未採取/);
          await act('quantity');
          await act('take');
          await p.waitForSelector('.kernel.saved');
          await click('footer [data-shelf]');
          assert.match(await read('.list80'),/採取済み/);
        }
        assert.deepEqual(errors,[]);
        console.log(visit,plan,'OK');
      }
    }
    for(const query of ['','?gold&special=4']){
      await p.goto(url+query);
      assert.ok(await p.$('.frontispiece'));
      await act('tab0');
      assert.match(await read('.readings'),query?/77\.1/:/79\.5/);
    }
    await p.setViewport({width:2520,height:1000});
    await p.goto(new URL('revisit.html',url).href);
    await p.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())));
    assert.equal(await p.$$eval('figure img',imgs=>imgs.filter(i=>i.naturalWidth===1200&&i.width===1200).length),4);
    for(const id of ['spring','archive']){
      const clip=await (await p.$('#'+id)).boundingBox();
      await p.screenshot({clip,path:output(id+'-pair'),quality:94});
    }
    await p.screenshot({fullPage:true,path:output('revisit'),quality:94});
    for(const width of [1280,390]){
      await p.setViewport({width,height:850});
      assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
    }
    assert.deepEqual(errors,[]);
    console.log('四枚と比較ページ OK');
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

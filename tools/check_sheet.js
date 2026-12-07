// node tools/check_sheet.js [URL] — スマホ幅でマップの施設シートを開閉し、つまみ・写真上の余白・開閉アニメを検査
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const U=process.argv[2]||'http://localhost:8831/app/';
(async()=>{const b=await chromium.launch({channel:'chrome'});require('fs').mkdirSync('shots/sheet',{recursive:true});
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U+'#map');await p.waitForTimeout(3500);const r=[];
 const ty=()=>p.evaluate(()=>{const i=document.querySelector('#mshi');return{on:document.querySelector('#msh').classList.contains('on'),t:getComputedStyle(i).transform}});
 await p.click('.mc.on');await p.waitForTimeout(120);const mid=await ty();await p.screenshot({path:'shots/sheet/1-opening.jpg',quality:70});
 if(!mid.t.includes('matrix'))r.push('開くアニメなし '+mid.t);
 await p.waitForTimeout(600);await p.screenshot({path:'shots/sheet/2-open.jpg',quality:70});
 const g=await p.evaluate(()=>{const i=document.querySelector('#mshi').getBoundingClientRect(),ph=document.querySelector('#mshi .ph').getBoundingClientRect(),g=document.querySelector('#mshi .msx span');
  return{gap:ph.top-i.top,grip:!!g&&g.getBoundingClientRect().width>0,x:/×/.test(document.querySelector('#mshi').innerHTML.slice(0,300))}});
 if(g.gap>1)r.push('写真の上に余白 '+g.gap+'px');if(!g.grip)r.push('つまみなし');if(g.x)r.push('×が残る');
 const c=await p.evaluate(async()=>{document.querySelector('#mshi .msx').click();const o=[];for(let i=0;i<4;i++){await new Promise(r=>setTimeout(r,40));o.push(getComputedStyle(document.querySelector('#mshi')).transform)}const m=o.find(x=>x!=='none'&&!/, 0, 0\)$/.test(x));return{on:document.querySelector('#msh').classList.contains('on'),t:m||o.join('|')}});await p.screenshot({path:'shots/sheet/3-closing.jpg',quality:70});
 if(!c.t.includes('matrix')||/, 0, 0\)$/.test(c.t))r.push('閉じるアニメなし '+c.t);
 await p.waitForTimeout(300);const e=await ty();await p.screenshot({path:'shots/sheet/4-closed.jpg',quality:70});if(e.on)r.push('閉じない');
 if(errs.length)r.push('JS:'+errs);console.log(r.length?'❌ '+r.join(' / '):`✅ 開く途中${mid.t} / 写真上の余白${g.gap}px / つまみあり / 閉じる途中${c.t} / 閉じた`);
 await b.close();process.exit(r.length?1:0)})();

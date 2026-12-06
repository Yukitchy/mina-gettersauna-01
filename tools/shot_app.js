// node tools/shot_app.js [URL]  既定 http://localhost:8831/app/ 。5タブ×PC/スマホを撮り、はみ出し・12px未満・JSエラー・壊れ画像を検査
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const U=process.argv[2]||'http://localhost:8831/app/';
(async()=>{const b=await chromium.launch({channel:'chrome'});let bad=0;require('fs').mkdirSync('shots/app',{recursive:true});
for(const tab of ['news','map','plan','cal','area','set'])for(const [w,h,tag] of [[1440,900,'pc'],[390,844,'sp']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U+'#'+tab);await p.waitForTimeout(800);await p.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await p.waitForTimeout(2500);
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)});await p.waitForTimeout(800);
 const g=await p.evaluate(()=>({ov:document.documentElement.scrollWidth>innerWidth,H:document.documentElement.scrollHeight,
  img:[...document.querySelectorAll('section.on img')].filter(i=>i.src&&(!i.complete||!i.naturalWidth)).map(i=>i.src.split('/').pop()),
  small:[...document.querySelectorAll('body *')].filter(e=>e.offsetParent!==null&&!e.closest('svg,.leaflet-control-attribution')&&[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<12).map(e=>e.textContent.trim().slice(0,10))}));
 const r=[g.ov?'横はみ出し':'',g.small.length?'12px未満:'+g.small:'',g.img.length?'壊れ画像:'+g.img:'',errs.length?'JS:'+errs:''].filter(Boolean);if(r.length)bad++;
 console.log(`${r.length?'❌':'✅'} ${tab} ${tag} 高さ${g.H} ${r.join(' ')}`);
 await p.screenshot({path:`shots/app/${tab}-${tag}.jpg`,quality:70,fullPage:true,clip:{x:0,y:0,width:w,height:Math.min(g.H,tag==='sp'?3200:2000)}});
 await p.close()}
await b.close();process.exit(bad?1:0)})();

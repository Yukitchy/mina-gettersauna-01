// node tools/check_detail.js [BASE] [施設ID]  各案で施設詳細シートを開き、情報エリアを撮影＋はみ出し/JSエラー検査
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const B=process.argv[2]||'http://localhost:8852/detail/',ID=process.argv[3]||'edoyu';
(async()=>{const br=await chromium.launch({channel:'chrome'});let bad=0;require('fs').mkdirSync('shots/detail',{recursive:true});
for(const n of [1,2,3,4,5]){const p=await br.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B+n+'/?s='+ID+'#map');await p.waitForSelector('#msh.on [class^=v]',{timeout:8000}).catch(()=>bad++);await p.waitForTimeout(800);
 await p.screenshot({path:`shots/detail/${n}-${ID}-a.png`});
 const r=await p.evaluate(()=>{const m=document.querySelector('#mshi'),v=m.querySelector('[class^=v]');m.scrollTop+=v.getBoundingClientRect().top-m.getBoundingClientRect().top-90;
  const W=m.getBoundingClientRect().right;return {ov:[...v.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>W+1&&e.offsetParent).map(e=>e.className||e.tagName).slice(0,5),h:Math.round(v.getBoundingClientRect().height)}});
 await p.waitForTimeout(300);await p.screenshot({path:`shots/detail/${n}-${ID}-b.png`});
 if(r.ov.length||errs.length)bad++;console.log(`案${n} 高さ${r.h}px ${r.ov.length?'❌はみ出し '+r.ov:'✅'} ${errs.length?'JS:'+errs:''}`);await p.close()}
await br.close();process.exit(bad?1:0)})();

// node tools/check_slide.js [BASE]  各案でタブを押し、途中フレームの横位置で向きを検査＋撮影
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const B=process.argv[2]||'http://localhost:8841/slide/';
(async()=>{const br=await chromium.launch({channel:'chrome'});let bad=0;require('fs').mkdirSync('shots/slide',{recursive:true});
for(const n of [1,2,3,4,5]){const p=await br.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(B+n+'/#news');await p.waitForTimeout(2000);const out=[];
 for(const [to,want] of [['plan','r'],['cal','r'],['news','l'],['map','r'],['area','r'],['plan','l']]){
  await p.tap(`#bn [data-go=${to}]`);await p.waitForTimeout(70);
  const g=await p.evaluate(()=>{const e=document.querySelector('section.enter');if(!e)return null;const t=e.dataset.tab==='map'?e.querySelector('.mstage'):(e.querySelector('[data-st]')||e);return {dir:document.body.dataset.dir,x:Math.round(new DOMMatrix(getComputedStyle(t).transform).m41)}});
  if(to==='map'||to==='plan')await p.screenshot({path:`shots/slide/${n}-${to}.jpg`,quality:60});
  const ok=g&&g.dir===want&&(want==='r'?g.x>0:g.x<0);if(!ok)bad++;out.push(`${ok?'✅':'❌'}${to}(${g&&g.x})`);await p.waitForTimeout(800)}
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(`案${n} ${out.join(' ')} ${ov?'❌横はみ出し':''} ${errs.length?'JS:'+errs:''}`);await p.close()}
await br.close();process.exit(bad?1:0)})();

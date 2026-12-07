// node tools/check_app_detail.js [BASE]  本番 /app/ を390pxで開き、全施設の詳細シートで3タブを切り替えて撮影＋はみ出し/JSエラー検査
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const B=process.argv[2]||'http://localhost:8853/app/';
(async()=>{const br=await chromium.launch({channel:'chrome'});let bad=0;require('fs').mkdirSync('shots/appdetail',{recursive:true});
const p=await br.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'#map');await p.waitForFunction(()=>typeof S!=='undefined'&&S&&document.body.classList.contains('mapmode')&&typeof map!=='undefined'&&map,{timeout:15000});
const ids=await p.evaluate(()=>S.saunas?S.saunas.map(x=>x.id):S.map(x=>x.id));
for(const id of ids){await p.evaluate(id=>{try{pick(id)}catch(e){}sheet(id)},id);await p.waitForSelector('#msh.on .v4');await p.waitForTimeout(500);
 const out=[];for(const t of [0,1,2]){
  const r=await p.evaluate(t=>{const m=document.querySelector('#mshi'),v=m.querySelector('.v4');v.querySelectorAll('label')[t].click();
   m.scrollTop+=v.getBoundingClientRect().top-m.getBoundingClientRect().top-120;
   const W=v.getBoundingClientRect().right,pn=[...v.querySelectorAll('.pn')].filter(e=>getComputedStyle(e).display!=='none');
   return {vis:pn.length,idx:[...v.querySelectorAll('.pn')].indexOf(pn[0]),txt:(pn[0]?.innerText||'').replace(/\s+/g,' ').slice(0,60),
    ov:[...v.querySelectorAll('*')].filter(e=>e.offsetParent&&e.getBoundingClientRect().right>W+1).map(e=>e.className||e.tagName).slice(0,4)}},t);
  await p.waitForTimeout(150);await p.screenshot({path:`shots/appdetail/${id}-${t}.png`});
  const ok=r.vis===1&&r.idx===t&&!r.ov.length&&r.txt.length>0;if(!ok)bad++;out.push(`${ok?'✅':'❌'}${t}「${r.txt}」${r.ov.length?' はみ出し'+r.ov:''}`)}
 console.log(id.padEnd(10),out.join(' | '))}
const gear=await p.evaluate(()=>{const g=document.querySelector('.hb');return g?getComputedStyle(g).overflow+' '+getComputedStyle(g).height:'none'});
console.log('歯車.hb',gear,'JS',errs.length?errs:'なし');await br.close();process.exit(bad||errs.length?1:0)})();

// node tools/shot.js [番号...]  :8831 で配信中に。PC/スマホを撮り、はみ出し・12px未満・JSエラーを検査
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const ns=process.argv.slice(2).length?process.argv.slice(2):['1','2','3','4','5'];
(async()=>{const b=await chromium.launch({channel:'chrome'});let bad=0;
for(const n of ns)for(const [w,h,tag] of [[1440,900,'pc'],[390,844,'sp']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://localhost:8831/${n}/`);await p.waitForTimeout(1200);await p.addStyleTag({content:'.fix{position:static!important}'});
 const g=await p.evaluate(()=>({ov:document.documentElement.scrollWidth>innerWidth,H:document.documentElement.scrollHeight,
  small:[...document.querySelectorAll('body *')].filter(e=>e.offsetParent!==null&&!e.closest('svg')&&[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<12).map(e=>e.textContent.trim().slice(0,10))}));
 const r=[g.ov?'横はみ出し':'',g.small.length?'12px未満:'+g.small:'',errs.length?'JS:'+errs:''].filter(Boolean);if(r.length)bad++;
 console.log(`${r.length?'❌':'✅'} 案${n} ${tag} 高さ${g.H} ${r.join(' ')}`);
 await p.screenshot({path:`shots/${n}-${tag}.png`,fullPage:tag==='sp',clip:tag==='sp'?{x:0,y:0,width:w,height:Math.min(g.H,2600)}:undefined});
 await p.close()}
await b.close();process.exit(bad?1:0)})();

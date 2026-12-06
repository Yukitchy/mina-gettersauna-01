// node tools/shot_map.js [URL] — マップタブ（全画面）をPC/スマホで撮り、ピン・カード連動とはみ出しを検査
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const U=process.argv[2]||'http://localhost:8831/app/',T=(process.argv[3]||'1').split(',');
(async()=>{const b=await chromium.launch({channel:'chrome'});let bad=0;require('fs').mkdirSync('shots/map',{recursive:true});
for(const t of T)for(const [w,h,tag] of [[1440,900,'pc'],[390,844,'sp']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2,isMobile:tag==='sp',hasTouch:tag==='sp'});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U+'?tile='+t+'#map');await p.waitForTimeout(3500);
 const g=await p.evaluate(()=>{const r=e=>document.querySelector(e).getBoundingClientRect();return{ov:document.documentElement.scrollWidth>innerWidth,
  stage:[r('.hero').bottom,r('#mstage').top,r('#mstage').bottom,innerHeight,getComputedStyle(document.querySelector('#bn')).display!=='none'?r('#bn').top:innerHeight],
  pins:document.querySelectorAll('.pin').length,cards:document.querySelectorAll('.mc').length,sel:document.querySelectorAll('.pin.sel').length,on:document.querySelector('.mc.on')?.dataset.mc,nx:getComputedStyle(document.querySelector('#nx')).display,rk:!!document.querySelector('#rk,.cd')}});
 const r=[g.ov?'横はみ出し':'',g.pins<10?'ピン不足':'',g.cards!==g.pins?'カード数不一致':'',g.sel!==1?'選択ピン'+g.sel:'',g.rk?'バッジ残存':'',Math.abs(g.stage[0]-g.stage[1])>1||Math.abs(g.stage[2]-g.stage[4])>1?'余白あり '+g.stage:'',errs.length?'JS:'+errs:''].filter(Boolean);
 await p.screenshot({path:`shots/map/t${t}-${tag}-0.jpg`,quality:70});
 // カードを1枚スワイプ → 選択が移るか
 await p.evaluate(()=>{const c=document.querySelector('#mcr');c.scrollTo({left:c.children[3].offsetLeft-(c.clientWidth-c.children[3].offsetWidth)/2})});await p.waitForTimeout(1500);
 const g2=await p.evaluate(()=>({on:document.querySelector('.mc.on')?.dataset.mc,pin:document.querySelector('.pin.sel span')?.textContent}));
 if(g2.on===g.on)r.push('スワイプで選択が動かない');
 await p.screenshot({path:`shots/map/t${t}-${tag}-1.jpg`,quality:70});
 await p.click('.mc.on');await p.waitForTimeout(600);await p.screenshot({path:`shots/map/t${t}-${tag}-2.jpg`,quality:70});
 if(r.length)bad++;console.log(`${r.length?'❌':'✅'} tile${t} ${tag} pins${g.pins} sel=${g.on}→${g2.on}(${g2.pin}) ${r.join(' ')}`);
 await p.close()}
await b.close();process.exit(bad?1:0)})();

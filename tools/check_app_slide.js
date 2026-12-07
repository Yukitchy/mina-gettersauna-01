// node tools/check_app_slide.js [BASE]  本番app: 390pxで全タブ切替。途中フレームの向き・下線位置・青帯/下メニュー不動を検査＋撮影
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const B=process.argv[2]||'http://localhost:8842/app/';
(async()=>{const br=await chromium.launch({channel:'chrome'});let bad=0;require('fs').mkdirSync('shots/appslide',{recursive:true});
const p=await br.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(B+'#news');await p.waitForTimeout(2500);
const fix=()=>p.evaluate(()=>{const r=s=>{const e=document.querySelector(s);return e?Math.round(e.getBoundingClientRect().top):null};return r('.hero')+','+r('#bn')});
const T=['news','map','plan','cal','area','set'];let prev='news';
for(const to of ['map','plan','cal','area','set','area','cal','plan','map','news','set','news']){
 const want=T.indexOf(to)>T.indexOf(prev)?'r':'l';const f0=await fix();
 if(to==='set')await p.tap('#gear');else await p.tap(`#bn [data-go=${to}]`);await p.waitForTimeout(60);
 const g=await p.evaluate(()=>{const e=document.querySelector('section.enter');if(!e)return null;const t=e.dataset.tab==='map'?e.querySelector('.mstage'):e.querySelector('[data-st]');return {dir:document.body.dataset.dir,x:t?Math.round(new DOMMatrix(getComputedStyle(t).transform).m41):null,n:e.querySelectorAll('[data-st]').length}});
 await p.screenshot({path:`shots/appslide/${prev}-${to}-mid.jpg`,quality:60});
 await p.waitForTimeout(900);const f1=await fix();
 const ind=await p.evaluate(()=>{const c=document.querySelector('#bn [aria-current]'),x=document.getElementById('ind');if(!c)return 'none:'+x.style.opacity;const r=c.getBoundingClientRect();return Math.abs(x.getBoundingClientRect().left-(r.left+r.width/2-14))<2?'ok':'off'});
 const on=await p.evaluate(()=>document.querySelector('section.on')?.dataset.tab);
 await p.screenshot({path:`shots/appslide/${to}.jpg`,quality:60});
 const ok=g&&g.dir===want&&(want==='r'?g.x>0:g.x<0)&&on===to&&f0===f1&&(ind==='ok'||ind.startsWith('none'));if(!ok)bad++;
 console.log(`${ok?'✅':'❌'} ${prev}→${to} 向き${g&&g.dir}/x=${g&&g.x} 部品${g&&g.n} 下線${ind} 帯/下メニュー${f0}→${f1}`);prev=to}
console.log('横はみ出し',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'JS',errs);
await br.close();process.exit(bad?1:0)})();

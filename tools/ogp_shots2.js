const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const U='https://yukitchy.github.io/mina-gettersauna-01/app/';
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [tab,w,h,s,tag,sel] of [['map',390,844,3,'sp','section.on h2'],['area',390,844,3,'sp','section.on .c'],['map',1440,900,2,'pc','section.on h2']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});
 await p.goto(U+'#'+tab);await p.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await p.waitForTimeout(3000);
 await p.evaluate(q=>{const e=document.querySelector(q);if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth<500?70:20))},sel);await p.waitForTimeout(2500);
 await p.screenshot({path:`ogp/src/${tab}-${tag}-s.png`});await p.close()}
await b.close()})();

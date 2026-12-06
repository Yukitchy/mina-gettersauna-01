// node tools/ogp_shots.js [URL]  本番アプリの実画面をOGP素材として撮る（スマホ3x・PC2x）
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');
const U=process.argv[2]||'https://yukitchy.github.io/mina-gettersauna-01/app/';
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const [tab,w,h,s,tag] of [['news',390,844,3,'sp'],['map',390,844,3,'sp'],['cal',390,844,3,'sp'],['news',1440,900,2,'pc'],['map',1440,900,2,'pc']]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});
 await p.goto(U+'#'+tab);await p.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await p.waitForTimeout(4000);
 await p.screenshot({path:`ogp/src/${tab}-${tag}.png`});await p.close()}
await b.close()})();

// node tools/ogp_render.js  ogp/o1..o5.html → ogp/o1..o5.png (1200x630)
const {chromium}=require(process.env.HOME+'/.dev-browser/node_modules/playwright-core');const D=require('path').resolve(__dirname,'../ogp');
(async()=>{const b=await chromium.launch({channel:'chrome'});const p=await b.newPage({viewport:{width:1200,height:630}});
for(let i=1;i<=5;i++){await p.goto('file://'+D+`/o${i}.html`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);await p.screenshot({path:D+`/o${i}.png`})}
await b.close()})();

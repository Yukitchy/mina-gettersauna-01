// node tools/gen_cgpt.mjs <out.png> <ref.png> <prompt.txt> : ふだんのChromeのChatGPTタブ(AppleScript経由JS)に参照画像つきで描かせて保存
import fs from 'fs'; import {execFileSync} from 'child_process';
const [out, ref, pf] = process.argv.slice(2); const P = fs.readFileSync(pf, 'utf8').trim();
const AS = process.env.HOME + '/mina-gettersauna-logo-01/tools/web/cgpt.applescript';
const ev = x => execFileSync('osascript', [AS, `(()=>{try{return String(${x})}catch(e){return 'ERR '+e}})()`], {maxBuffer: 1 << 28}).toString().trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
ev(`location.href='https://chatgpt.com/'`); await sleep(8000);
if (ev(`!!document.querySelector('.ProseMirror')`) !== 'true') { console.log('NOLOGIN'); process.exit(2); }
// 参照画像を input[type=file] へ流し込む
const b = fs.readFileSync(ref).toString('base64'); ev(`window.__r=''`);
for (let i = 0; i < b.length; i += 300000) ev(`(window.__r+=${JSON.stringify(b.slice(i, i + 300000))}).length`);
ev(`(()=>{const s=atob(window.__r),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const dt=new DataTransfer();dt.items.add(new File([u],'reference.png',{type:'image/png'}));const inp=[...document.querySelectorAll('input[type=file]')].find(e=>(e.accept||'').includes('image'))||document.querySelector('input[type=file]');inp.files=dt.files;inp.dispatchEvent(new Event('change',{bubbles:true}));return 1})()`);
await sleep(9000);
ev(`(()=>{const e=document.querySelector('.ProseMirror');e.focus();document.execCommand('selectAll');document.execCommand('delete');document.execCommand('insertText',false,${JSON.stringify(P)});return 1})()`); await sleep(1500);
if (ev(`document.querySelector('.ProseMirror').innerText.replace(/\\s+/g,'')`) !== P.replace(/\s+/g,'')) { console.log('COMPOSER_MISMATCH'); process.exit(3); }
let sent = false; for (let t = 0; t < 20 && !sent; t++) { sent = ev(`(()=>{const b=document.querySelector('button[aria-label="Send prompt"],button[aria-label="Send"],#composer-submit-button');if(b&&!b.disabled){b.click();return 1}return 0})()`) === '1'; if (!sent) await sleep(2000); }
if (!sent) { console.log('SEND_FAIL'); process.exit(4); }
let ok = false, last = '', same = 0;
for (let t = 0; t < 72 && !ok; t++) { await sleep(5000); const s = ev(`[...document.querySelectorAll('img[alt^="Generated image"]')].pop()?.src||''`); same = s && s === last ? same + 1 : 0; last = s; ok = same >= 4; }
if (!ok) { console.log('TIMEOUT', ev(`document.querySelector('main')?.innerText.slice(-300)`)); process.exit(5); }
ev(`(window.__b=null,(async()=>{const im=[...document.querySelectorAll('img[alt^="Generated image"]')].pop();const u=new Uint8Array(await (await fetch(im.src)).arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));window.__b=btoa(s)})(),1)`);
let len = 0; for (let t = 0; t < 30 && !len; t++) { await sleep(1000); len = +ev(`window.__b?window.__b.length:0`); }
let o = ''; for (let i = 0; i < len; i += 400000) o += ev(`window.__b.slice(${i},${i + 400000})`);
fs.writeFileSync(out, Buffer.from(o, 'base64')); console.log('saved', out, len, ev('location.href'));

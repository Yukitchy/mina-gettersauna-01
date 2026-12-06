// ゲッターザウナ 5案共通のサンプルデータと地図。数値はサンプル（本実装で各施設の公式から取る）
window.GS=(()=>{
const S=[
 {id:'kogane',name:'黄金湯',area:'錦糸町',lat:35.6985,lng:139.8160,done:1,price:'¥1,000',hours:'6:00–24:00',st:102,wt:16,out:'屋上',loyly:'オート',want:[],lb:'b'},
 {id:'spajapo',name:'スパジアムジャポン',short:'スパジャポ',area:'東久留米',lat:35.7465,lng:139.5050,done:1,price:'¥1,650',hours:'10:00–翌9:00',st:90,wt:15,out:'露天',loyly:'アウフグース',want:[],lb:'r'},
 {id:'matsumoto',name:'松本湯',area:'中野',lat:35.7120,lng:139.6760,done:1,price:'¥1,000',hours:'14:00–翌1:00',st:105,wt:14,out:'ととのい椅子',loyly:'セルフ',want:[],lb:'l'},
 {id:'hokuo',name:'サウナ北欧',short:'北欧',area:'上野',lat:35.7125,lng:139.7770,done:0,price:'¥2,000',hours:'24時間',st:100,wt:15,out:'屋外',loyly:'オート',want:['y','m'],lb:'l'},
 {id:'karumaru',name:'かるまる池袋',short:'かるまる',area:'池袋',lat:35.7330,lng:139.7080,done:0,price:'¥2,980',hours:'24時間',st:110,wt:9,out:'露天',loyly:'セルフ',want:['y','m'],lb:'r'},
 {id:'skyspa',name:'スカイスパYOKOHAMA',short:'スカイスパ',area:'横浜',lat:35.4655,lng:139.6225,done:0,price:'¥2,750',hours:'10:00–翌10:00',st:92,wt:16,out:'展望',loyly:'アウフグース',want:['y','m'],lb:'r'},
 {id:'kairyo',name:'改良湯',area:'渋谷',lat:35.6530,lng:139.7090,done:0,price:'¥1,100',hours:'13:00–24:00',st:108,wt:14,out:'中庭',loyly:'オート',want:['y'],lb:'r'},
 {id:'bunka',name:'文化浴泉',area:'中目黒',lat:35.6400,lng:139.6905,done:0,price:'¥1,000',hours:'15:30–24:00',st:96,wt:17,out:'なし',loyly:'なし',want:['m'],lb:'l'},
 {id:'center',name:'サウナセンター',short:'サウナC',area:'鶯谷',lat:35.7225,lng:139.7800,done:0,price:'¥2,200',hours:'24時間',st:104,wt:13,out:'屋上',loyly:'セルフ',want:['m'],lb:'r'},
];
S.forEach(s=>{s.short=s.short||s.name;s.oracle=s.want.length===2});
const NEXT={date:'12月14日',dow:'日',time:'13:00',id:'hokuo',meet:'上野駅 不忍口',left:8,yes:['ユウキ','めしあぴ']};
const LOG=[
 {date:'11/22',id:'matsumoto',y:5,m:4,memo:'105℃のセルフロウリュで2人とも無言になった'},
 {date:'10/19',id:'spajapo',y:4,m:5,memo:'アウフグースの風で、めしあぴが覚醒'},
 {date:'09/28',id:'kogane',y:5,m:5,memo:'屋上の外気浴。最初の巡礼地'},
];
const by=id=>S.find(s=>s.id===id);
const done=S.filter(s=>s.done),todo=S.filter(s=>!s.done),oracle=S.filter(s=>s.oracle);
const RANK={n:done.length,title:'第三位階',name:'蒸気の巡礼者',next:5};
// 地図: 緯度経度をそのまま投影（東京湾岸・隅田川・多摩川は概形）
const W=320,H=330,LNG0=139.47,LNG1=139.86,LAT0=35.43,LAT1=35.77;
const P=(lng,lat)=>[((lng-LNG0)/(LNG1-LNG0)*W).toFixed(1),((LAT1-lat)/(LAT1-LAT0)*H).toFixed(1)];
const line=a=>a.map((p,i)=>(i?'L':'M')+P(p[0],p[1]).join(' ')).join('');
const COAST=[[139.86,35.66],[139.83,35.645],[139.80,35.635],[139.775,35.625],[139.755,35.61],[139.745,35.585],[139.75,35.555],[139.73,35.535],[139.70,35.52],[139.68,35.50],[139.655,35.48],[139.635,35.46],[139.64,35.43]];
const SEA=line(COAST)+'L'+P(139.86,35.43).join(' ')+'Z';
const RIV=[line([[139.80,35.77],[139.795,35.73],[139.80,35.70],[139.79,35.67],[139.78,35.64]]),line([[139.47,35.665],[139.55,35.64],[139.62,35.615],[139.67,35.585],[139.71,35.555],[139.75,35.53]])];
function map(o){o=Object.assign({land:'#eee',sea:'#ccd',river:'#ccd',grid:'',done:'#000',todo:'#888',oracle:'#f00',label:'#000',halo:'#fff',font:'inherit',labels:1,seaText:''},o);
 const g=o.grid?Array.from({length:7},(_,i)=>`<path d="M${i*W/6} 0V${H}M0 ${i*H/6}H${W}" stroke="${o.grid}" stroke-width=".6"/>`).join(''):'';
 const pin=s=>{const[x,y]=P(s.lng,s.lat),c=s.done?o.done:s.oracle?o.oracle:o.todo;
  const m=s.done?`<circle cx="${x}" cy="${y}" r="6" fill="${c}"/><path d="M${x-2.6} ${y}l1.8 1.9 3.4-3.6" stroke="${o.halo}" stroke-width="1.6" fill="none"/>`
   :s.oracle?`<path d="M${x} ${+y-8}L${+x+8} ${y}L${x} ${+y+8}L${x-8} ${y}Z" fill="${c}"/><circle cx="${x}" cy="${y}" r="2.2" fill="${o.halo}"/>`
   :`<circle cx="${x}" cy="${y}" r="5" fill="${o.halo}" stroke="${c}" stroke-width="2.2"/>`;
  const l=o.labels?`<text x="${s.lb==='l'?x-11:s.lb==='b'?x:+x+11}" y="${s.lb==='b'?+y+22:+y+4}" text-anchor="${s.lb==='l'?'end':s.lb==='b'?'middle':'start'}" font-size="12" font-weight="700" fill="${o.label}" stroke="${o.halo}" stroke-width="3" paint-order="stroke" font-family="${o.font}">${s.short}</text>`:'';
  return `<g data-pin="${s.id}">${m}${l}</g>`};
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="サウナ地図" style="display:block;width:100%;height:auto"><rect width="${W}" height="${H}" fill="${o.land}"/>${g}<path d="${SEA}" fill="${o.sea}"/>${RIV.map(d=>`<path d="${d}" stroke="${o.river}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join('')}${o.seaText?`<text x="${W-14}" y="${H-16}" text-anchor="end" font-size="12" fill="${o.seaText}" font-family="${o.font}" letter-spacing=".2em">東京湾</text>`:''}${S.filter(s=>!s.done&&!s.oracle).map(pin).join('')}${S.filter(s=>s.oracle).map(pin).join('')}${done.map(pin).join('')}</svg>`}
const star=(n,on='★',off='☆')=>on.repeat(n)+off.repeat(5-n);
const who=s=>s.want.length===2?'2人':s.want[0]==='y'?'ユウキ':'めしあぴ';
return {S,NEXT,LOG,by,done,todo,oracle,RANK,map,star,who};
})();

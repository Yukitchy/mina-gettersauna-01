/* 施設詳細の情報エリア（料金/営業時間/サウナ/水風呂/外気浴/ロウリュ）を案ごとに組み替える。本番 card() の dl.sp をこの SPEC(s) に差し替えて使う */
const SP={
 cut:x=>(x||'').replace(/^[\s（(、・]+|[）)\s、・]+$/g,''),
 temps(s){return(s||'').split(/\s*[\/／]\s*/).map(x=>{const m=x.match(/^(.*?)\s*約?\s*(\d+)\s*[℃°]/);return m?{n:SP.cut(m[1])||'サウナ',t:+m[2],r:SP.cut(x.slice(m.index+m[0].length))}:{n:SP.cut(x),t:null,r:''}}).filter(x=>x.n||x.t!=null)},
 price(s){const[a,...b]=(s||'').split('。'),rows=a.split(/\s*[／\/、]\s*/).filter(Boolean).map(x=>{const m=x.match(/^(.*?)\s*(¥[\d,]+|[\d,]+円)(.*)$/);return m?{k:SP.cut(m[1])||'料金',y:m[2].replace(/^¥(.*)$/,'$1円'),r:SP.cut(m[3])}:{k:'',y:'',r:x}});return{rows,note:b.join('。').trim()}},
 hours(s){if(/24時間/.test(s||''))return{o:0,c:1440,all:1};const m=(s||'').match(/(\d{1,2}):(\d\d)\s*[〜~–-]\s*(翌)?(\d{1,2}):(\d\d)/);if(!m)return null;const o=m[1]*60+ +m[2];let c=m[4]*60+ +m[5];if(m[3]||c<=o)c+=1440;return{o,c,a:`${m[1]}:${m[2]}`,b:`${m[3]?'翌':''}${m[4]}:${m[5]}`}},
 loyly(s){const m=(s||'').match(/毎時\d+回|1日\d+回|\d+分おき/);return m?m[0]:/なし/.test(s||'')?'なし':s?'あり':'–'},
 out(s){const f=(s||'').split(/[（(。]/)[0];return /なし/.test(f)?'なし':/あり|露天|外気|ととのい/.test(f)?'あり':s?'あり':'–'},
 v:x=>x==null||x===''?'<span class="na">未確認</span>':esc(x),
 ic:{price:'<path d="M6 4l6 7 6-7M12 11v9M7.5 12.5h9M7.5 16.5h9"/>',hours:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  sauna:'<path d="M8 19c-1.6-2 1.6-3.6 0-5.6S9.6 9.8 8 7.8M12 19c-1.6-2 1.6-3.6 0-5.6s1.6-3.6 0-5.6M16 19c-1.6-2 1.6-3.6 0-5.6s1.6-3.6 0-5.6"/>',
  water:'<path d="M12 3.5c3 4.3 6 7.4 6 10.8a6 6 0 0 1-12 0c0-3.4 3-6.5 6-10.8z"/>',
  out:'<path d="M3 8.5h10.5a2.8 2.8 0 1 0-2.8-2.8M3 12.5h15a2.8 2.8 0 1 1-2.8 2.8M3 16.5h7"/>',
  loyly:'<path d="M4 19.5h16M6.5 19.5c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5M9.5 11.5c-1-1.3 1-2.3 0-3.6M14.5 11.5c-1-1.3 1-2.3 0-3.6"/>'},
 i:k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${SP.ic[k]}</svg>`,
 hrs(s){return s.hours+(s.closed?'（'+s.closed+'）':'')},
 bar(h){if(!h)return'';const L=x=>((x-360+1440)%1440)/14.4; /* 朝6時始まりの24時間 */const a=h.all?0:Math.max(0,(h.o-360)/14.4),w=h.all?100:Math.min(100-a,(h.c-h.o)/14.4);
  const x=!h.all&&h.c>1800?`<i style="left:0;width:${(h.c-1800)/14.4}%"></i>`:'';return`<div class="hb"><i style="left:${a}%;width:${w}%"></i>${x}</div><div class="ht"><span>6</span><span>12</span><span>18</span><span>24</span><span>翌6</span></div>`}
};
const SPECS={
/* 1 温度が主役 */
1:s=>{const T=SP.temps(s.sauna),P=SP.price(s.price),h=SP.hours(s.hours),ws=s.water&&s.water!==s.water_min+'℃'?s.water:'';
 return`<div class="v1"><div class="tw">
 <div class="hot"><p class="k">サウナ</p><p class="big">${s.sauna_max??'–'}<small>°</small></p><ul>${T.map(t=>`<li><span>${esc(t.n)}${t.r?`<em>${esc(t.r)}</em>`:''}</span><b>${t.t!=null?t.t+'°':'–'}</b></li>`).join('')}</ul></div>
 <div class="cold"><p class="k">水風呂</p><p class="big">${s.water_min??'–'}<small>°</small></p>${ws?`<p class="sub">${esc(ws)}</p>`:''}</div>
 <div class="wb"><p class="k">${SP.i('out')}外気浴</p><p class="m">${esc(SP.out(s.outdoor))}</p><p class="sub">${SP.v(s.outdoor)}</p></div></div>
 <div class="pair"><div class="wb"><p class="k">${SP.i('loyly')}ロウリュ</p><p class="m">${esc(SP.loyly(s.loyly))}</p><p class="sub">${SP.v(s.loyly)}</p></div>
 <div class="wb"><p class="k">${SP.i('hours')}営業時間</p><p class="m">${h&&!h.all?`${h.a}<small>から</small><br>${h.b}`:'24時間'}</p><p class="sub">${esc(h&&!h.all?s.closed||'':SP.hrs(s))}</p></div></div>
 <div class="wb pr"><p class="k">${SP.i('price')}料金</p><table>${P.rows.map(r=>`<tr><th>${esc(r.k)}${r.r?`<small>${esc(r.r)}</small>`:''}</th><td>${esc(r.y)}</td></tr>`).join('')}</table>${P.note?`<p class="sub">${esc(P.note)}</p>`:''}</div></div>`},
/* 2 アイコン＋数値のタイル */
2:s=>{const P=SP.price(s.price),h=SP.hours(s.hours),T=SP.temps(s.sauna),top=P.rows[0]||{};
 const t=(k,l,big,sub)=>`<div class="tl"><p class="k">${SP.i(k)}${l}</p><p class="big">${big}</p><p class="sub">${sub}</p></div>`;
 return`<div class="v2">${
 t('price','料金',esc(top.y||'–'),esc([top.k,top.r].filter(Boolean).join(' ')))+
 t('hours','営業時間',h&&!h.all?`${h.a}<small>〜${h.b}</small>`:'24<small>時間</small>',esc(s.closed||''))+
 t('sauna','サウナ',s.sauna_max!=null?`${s.sauna_max}°`:'–',`${T.length}室${T.length>1&&T.some(x=>x.t)?'・'+T.filter(x=>x.t).map(x=>x.t+'°').join(' / '):''}`)+
 t('water','水風呂',s.water_min!=null?`${s.water_min}°`:'–',SP.v(s.water))+
 t('out','外気浴',esc(SP.out(s.outdoor)),SP.v(s.outdoor))+
 t('loyly','ロウリュ',esc(SP.loyly(s.loyly)),SP.v(s.loyly))}
 <details class="more"><summary>料金の内訳をすべて見る</summary><p>${SP.v(s.price)}</p><p>${SP.v(SP.hrs(s))}</p><p>${SP.v(s.sauna)}</p></details></div>`},
/* 3 料金表＋時間の帯＋温度の物差し */
3:s=>{const P=SP.price(s.price),h=SP.hours(s.hours),T=SP.temps(s.sauna),W=s.water_min;
 return`<div class="v3">
 <h4>${SP.i('price')}料金</h4><table>${P.rows.map(r=>`<tr><th>${esc(r.k)}${r.r?`<small>${esc(r.r)}</small>`:''}</th><td>${esc(r.y)}</td></tr>`).join('')}</table>${P.note?`<p class="sub">${esc(P.note)}</p>`:''}
 <h4>${SP.i('hours')}営業時間<span>${esc(h&&!h.all?h.a+' 〜 '+h.b:s.hours)}</span></h4>${SP.bar(h)}<p class="sub">${esc(s.closed||'')}</p>
 <h4>${SP.i('sauna')}温度<span>0〜100°</span></h4><ul class="th">${T.map(t=>`<li><span>${esc(t.n)}${t.r?`<em>${esc(t.r)}</em>`:''}</span><i class="hs" style="--w:${t.t??0}%"></i><b>${t.t!=null?t.t+'°':'–'}</b></li>`).join('')}
 <li class="w"><span>水風呂</span><i class="cw" style="--w:${W??0}%"></i><b>${W!=null?W+'°':'–'}</b></li></ul>
 <div class="two"><div><h4>${SP.i('out')}外気浴</h4><p>${SP.v(s.outdoor)}</p></div><div><h4>${SP.i('loyly')}ロウリュ</h4><p>${SP.v(s.loyly)}</p></div></div></div>`},
/* 4 タブで3つに分ける */
4:s=>{const P=SP.price(s.price),h=SP.hours(s.hours),T=SP.temps(s.sauna),n='t'+s.id+Math.random().toString(36).slice(2,6);
 const tab=(i,l)=>`<input type="radio" name="${n}" id="${n}${i}" ${i===0?'checked':''}><label for="${n}${i}">${l}</label>`;
 return`<div class="v4">${tab(0,'料金・時間')}${tab(1,'サウナ')}${tab(2,'水と外気')}
 <div class="pn"><div class="row">${P.rows.map(r=>`<div class="pc"><p class="k">${esc(r.k)}</p><p class="big">${esc(r.y)}</p>${r.r?`<p class="sub">${esc(r.r)}</p>`:''}</div>`).join('')}</div>${P.note?`<p class="sub nt">${esc(P.note)}</p>`:''}
  <div class="hr"><p class="k">${SP.i('hours')}営業時間</p><p class="m">${esc(h&&!h.all?h.a+' 〜 '+h.b:s.hours)}</p>${SP.bar(h)}<p class="sub">${esc(s.closed||'')}</p></div></div>
 <div class="pn">${T.map(t=>`<div class="sr"><b>${t.t!=null?t.t+'°':'–'}</b><span>${esc(t.n)}${t.r?`<em>${esc(t.r)}</em>`:''}</span></div>`).join('')}<div class="hr"><p class="k">${SP.i('loyly')}ロウリュ</p><p>${SP.v(s.loyly)}</p></div></div>
 <div class="pn"><div class="sr cw"><b>${s.water_min!=null?s.water_min+'°':'–'}</b><span>水風呂<em>${SP.v(s.water)}</em></span></div><div class="hr"><p class="k">${SP.i('out')}外気浴</p><p>${SP.v(s.outdoor)}</p></div></div></div>`},
/* 5 温冷の物差し＋たたみ見出し */
5:s=>{const P=SP.price(s.price),h=SP.hours(s.hours),T=SP.temps(s.sauna).filter(t=>t.t!=null),W=s.water_min,top=P.rows[0]||{};
 const row=(k,l,val,body,open)=>`<details ${open?'open':''}><summary>${SP.i(k)}<span class="l">${l}</span><span class="val">${val}</span></summary><div class="bd">${body}</div></details>`;
 return`<div class="v5"><div class="sc"><div class="ax">${T.map(t=>`<span class="pin hs" style="left:${t.t}%"><b>${t.t}°</b></span>`).join('')}${W!=null?`<span class="pin cw" style="left:${W}%"><b>${W}°</b></span>`:''}${W!=null&&s.sauna_max!=null?`<i class="gap" style="left:${W}%;width:${s.sauna_max-W}%"></i>`:''}</div>
 <div class="lgd"><span><i class="cw"></i>水風呂</span><span>${W!=null&&s.sauna_max!=null?`温度差 <b>${s.sauna_max-W}°</b>`:''}</span><span><i class="hs"></i>サウナ</span></div></div>
 ${row('price','料金',esc(top.y?top.y+'〜':'–'),`<table>${P.rows.map(r=>`<tr><th>${esc(r.k)}</th><td>${esc(r.y)}${r.r?` <small>${esc(r.r)}</small>`:''}</td></tr>`).join('')}</table>${P.note?`<p class="sub">${esc(P.note)}</p>`:''}`)}
 ${row('hours','営業時間',esc(h&&!h.all?h.a+'〜'+h.b:'24時間'),`${SP.bar(h)}<p class="sub">${esc(SP.hrs(s))}</p>`)}
 ${row('sauna','サウナ',`${SP.temps(s.sauna).length}室`,`<ul>${SP.temps(s.sauna).map(t=>`<li><b>${t.t!=null?t.t+'°':'–'}</b>${esc(t.n)}${t.r?`<small>${esc(t.r)}</small>`:''}</li>`).join('')}</ul>`)}
 ${row('water','水風呂',W!=null?W+'°':'–',`<p>${SP.v(s.water)}</p>`)}
 ${row('out','外気浴',esc(SP.out(s.outdoor)),`<p>${SP.v(s.outdoor)}</p>`)}
 ${row('loyly','ロウリュ',esc(SP.loyly(s.loyly)),`<p>${SP.v(s.loyly)}</p>`)}</div>`}
};
const SPEC=s=>SPECS[window.VN](s);
/* 開いたら江戸遊の詳細をそのまま出す（?s=施設ID で切替） */
{const id=new URLSearchParams(location.search).get('s')||'edoyu';const t=setInterval(()=>{if(typeof S!=='undefined'&&S&&document.body.classList.contains('mapmode')&&typeof map!=='undefined'&&map&&by(id)){clearInterval(t);try{pick(id)}catch(e){}sheet(id)}},150)}

# 本番 app/index.html を土台に、案ごとの動きだけ差し込んだ N/index.html を作る。本番を直したら再実行で追従
import pathlib,re
H=pathlib.Path(__file__).parent;src=(H.parent/'app/index.html').read_text()
I='section.enter:not([data-tab=map]),.enter .mstage'   # 入ってくる画面
O='section.leave:not([data-tab=map]),.leave .mstage'   # 出ていく画面
V={
1:('画面ごと押し出し',f'''{I}{{animation:in .34s cubic-bezier(.4,0,.2,1) both}}{O}{{animation:out .34s cubic-bezier(.4,0,.2,1) both}}
@keyframes in{{from{{transform:translateX(calc(var(--d)*100%))}}}}@keyframes out{{to{{transform:translateX(calc(var(--d)*-100%))}}}}'''),
2:('ずれて重なる',f'''{I}{{animation:in .42s cubic-bezier(.2,.8,.2,1) both}}{O}{{animation:out .42s cubic-bezier(.2,.8,.2,1) both}}
body[data-dir=l] section.leave{{z-index:2}}
body[data-dir=r] section.enter:not([data-tab=map]),body[data-dir=r] .enter .mstage,body[data-dir=l] section.leave:not([data-tab=map]),body[data-dir=l] .leave .mstage{{box-shadow:0 0 28px rgba(0,15,46,.28)}}
@keyframes in{{from{{transform:translateX(calc(var(--d)*65% + 35%));filter:brightness(1)}}}}
@keyframes out{{to{{transform:translateX(calc(var(--d)*-65% + 35%))}}}}
body[data-dir=l] section.enter:not([data-tab=map]),body[data-dir=l] .enter .mstage{{animation-name:in,dim}}body[data-dir=r] section.leave:not([data-tab=map]),body[data-dir=r] .leave .mstage{{animation-name:out,dimout}}
@keyframes dim{{from{{filter:brightness(.82)}}}}@keyframes dimout{{to{{filter:brightness(.82)}}}}'''),
3:('速く少しだけ',f'''{I}{{animation:in .2s cubic-bezier(0,0,.2,1) .06s both}}{O}{{animation:out .12s cubic-bezier(.4,0,1,1) both}}
@keyframes in{{from{{opacity:0;transform:translateX(calc(var(--d)*56px))}}}}@keyframes out{{to{{opacity:0;transform:translateX(calc(var(--d)*-56px))}}}}'''),
4:('行き過ぎて戻る',f'''{I}{{animation:in .52s cubic-bezier(.3,1.3,.5,1) both}}{O}{{animation:out .3s cubic-bezier(.5,0,.9,.6) both}}
@keyframes in{{from{{transform:translateX(calc(var(--d)*100%))}}}}@keyframes out{{to{{transform:translateX(calc(var(--d)*-100%))}}}}'''),
5:('部品が順に流れる＋下線',f'''.enter [data-st],.enter .mstage{{animation:in .38s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*45ms)}}{O}{{animation:out .16s ease-in both}}
@keyframes in{{from{{opacity:0;transform:translateX(calc(var(--d)*72px))}}}}@keyframes out{{to{{opacity:0;transform:translateX(calc(var(--d)*-32px))}}}}
#ind{{position:fixed;z-index:41;bottom:calc(3px + env(safe-area-inset-bottom));height:3px;width:28px;border-radius:2px;background:var(--ye);transition:left .38s cubic-bezier(.2,.8,.2,1),width .38s;pointer-events:none}}
@media(min-width:960px){{#ind{{display:none}}}}''','''<script>/* 中身の部品に順番(--i)を振る＋下メニューの下線を押したタブへ滑らせる */
window.onSlide=s=>{[...s.querySelectorAll(':scope>h2,:scope>.lead,:scope>.chipsel,.feed>*,#areas>*,.plan>*>*,.split>div>*,.split>.side,#setv>*')].filter(e=>e.offsetParent).slice(0,9).forEach((e,i)=>{e.dataset.st='';e.style.setProperty('--i',i)});ind()};
const ind=()=>{const c=document.querySelector('#bn [aria-current]'),x=document.getElementById('ind');if(!x)return;if(!c){x.style.opacity=0;return}const r=c.getBoundingClientRect();x.style.opacity=1;x.style.left=(r.left+r.width/2-14)+'px'};
document.body.insertAdjacentHTML('beforeend','<i id="ind"></i>');setTimeout(()=>{document.getElementById('ind').style.transition='none';ind();requestAnimationFrame(()=>document.getElementById('ind').style.transition='')},900);addEventListener('resize',ind);</script>'''),
}
for n,(name,css,*js) in V.items():
  h=src.replace('<head>','<head><base href="../../app/"><script src="../slide/store.js"></script>',1)
  h=re.sub(r'<title>.*?</title>',f'<title>案{n} {name}｜ゲッターザウナ 下メニュー切替</title><meta name="robots" content="noindex">',h,1)
  h=re.sub(r'<meta property="og:[^>]*>','',h)
  h=h.replace('</head>',f'<link rel="stylesheet" href="../slide/common.css"><style>/* 案{n} {name} */\n{css}\n</style></head>',1)
  h=h.replace('</body>','<script src="../slide/anim.js"></script>'+(js[0] if js else '')+'</body>',1)
  (H/str(n)).mkdir(exist_ok=True);(H/str(n)/'index.html').write_text(h)
print('ok',len(V))

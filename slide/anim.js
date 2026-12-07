/* 本番index.htmlは無改造。hashchangeで「前の画面(.leave)」と「次の画面(.enter)」に印を付け、向きを body[data-dir]（r=右のタブへ／l=左のタブへ）と --d(1/-1) で渡す */
(()=>{const T=['news','map','plan','cal','area','set'],b=document.body,sec=k=>document.querySelector(`section[data-tab="${k}"]`);
let prev=(location.hash||'#news').slice(1),tm;
const clear=()=>{document.querySelectorAll('section.leave,section.enter').forEach(s=>s.classList.remove('leave','enter'));b.classList.remove('sw')};
addEventListener('hashchange',()=>{const k=(location.hash||'#news').slice(1);if(k===prev||!T.includes(k)||!T.includes(prev)){prev=k;return}
 clear();const d=T.indexOf(k)>T.indexOf(prev)?1:-1;b.dataset.dir=d>0?'r':'l';b.style.setProperty('--d',d);
 sec(prev).classList.add('leave');void b.offsetWidth;sec(k).classList.add('enter');b.classList.add('sw');
 window.onSlide&&onSlide(sec(k),d);prev=k;clearTimeout(tm);tm=setTimeout(clear,800)});})();

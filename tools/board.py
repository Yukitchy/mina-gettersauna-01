# 見比べボードを作る。python3 tools/board.py
import html
U='https://yukitchy.github.io/mina-gettersauna-01/'
E=html.escape
A=[
(1,'灼熱の石室','#fc5000','Caldera（火床の石灰）','石灰の地に、熾火のオレンジを1色だけ置く。日付と温度は縦長の極太数字で大きく見せ、サウナと水風呂の温度は熱の棒と紫の冷の棒で比べる。カードは黒枠の石板を横に送る。','サウナの熱さ。厨二っぽさは「NEXT RITUAL」や神託のオレンジ札に出す','PCは左に次の神託と石板、右に聖地図を固定'),
(2,'タイルの神殿','#fa4028','Jasper（パステルのタイル）','銭湯の目地タイルを地に敷き、ミント・水色・桃色・クリームの四角い札を弁当箱のように並べる。見出しは明朝。「神託」は朱の小さな札にする。','銭湯の明るさとオサレ。厨二っぽさは控えめで、位階の札（えんじ）だけに出す','PCは4列のタイル。札の大小で情報の重さを分ける'),
(3,'冷水の聖泉','#0067e5','Dopper（クリームの湖と青い流れ）','上を青い水面にして、波の線でクリームの地に切り替える。サウナを水風呂の冷たい順に並べ、青い水路の脇に温度の丸を打つ。神託は黄色いカード。','水風呂と外気浴の気持ちよさ。いちばん明るく軽い','PCは左にマップ・行きたい・記録、右に水路の2段組み'),
(4,'森の聖典','#bead89','Haley Park（深緑の羊皮紙の写本）','深緑の森の上に羊皮紙の本を開く。I〜Vの章立て、ラテン語の小見出し、イタリックの数字。神託は深緑の帯で、店の一覧は点線でつないだ目録にする。','厨二感がいちばん強い。ヴィヒタの森と白樺。黒でなく深緑','PCは見開き2ページ。下に聖地目録が全幅で続く'),
(5,'ととのいの薄明','#ff5a5a','Recess（プールに沈む夕焼け）','夕焼けの空と水面のグラデーションに湯気をぼかして重ね、すりガラスの札を浮かべる。カードはサウナ温度が高いほど赤く、評価は2人それぞれの輪で見せる。','ととのった後の、ぼんやりした多幸感。アプリっぽさがいちばん強い','PCは3列のダッシュボード。スマホは下に浮いたタブ'),
]
cards=''.join(f'''<article><div class="tx"><div class="h"><b style="color:{c}">{n}</b><h2>{E(t)}</h2></div><p class="ref">手本: Refero「{E(r)}」</p><p>{E(d)}</p>
<dl><dt>空気</dt><dd>{E(k)}</dd><dt>PC</dt><dd>{E(pc)}</dd></dl>
<a class="op" href="{n}/" target="_blank" rel="noopener">案{n}を開く →</a></div>
<div class="im"><a class="sp" href="{n}/" target="_blank" rel="noopener"><img src="shots/{n}-sp.jpg" alt="案{n} スマホ表示" loading="lazy"></a><a class="pc" href="{n}/" target="_blank" rel="noopener"><img src="shots/{n}-pc.jpg" alt="案{n} PC表示" loading="lazy"></a></div></article>''' for n,t,c,r,d,k,pc in A)
open('index.html','w').write(f'''<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>ゲッターザウナ 見た目5案 | 見比べボード</title>
<meta name="description" content="ユウキとめしあぴの2人で使うサウナ情報まとめ「ゲッターザウナ」の見た目を5通り比べる。">
<meta property="og:title" content="ゲッターザウナ（Göttersauna）見た目5案"><meta property="og:description" content="未踏サウナの聖地図・サウナカード・神託（2人とも行きたい所）・サ活記録。見た目を5通り比べる。">
<meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:image" content="{U}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%23151413'/%3E%3Cpath d='M4 12c0-3 2-3 2-6M8 12c0-3 2-3 2-6M12 12c0-3 2-3 2-6' stroke='%23fc5000' stroke-width='1.6' fill='none'/%3E%3C/svg%3E">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>*{{box-sizing:border-box}}body{{margin:0;background:#F3F1EC;color:#151413;font:15px/1.7 "Noto Sans JP",sans-serif}}
.w{{max-width:1360px;margin:0 auto;padding:0 20px}}
header{{display:grid;grid-template-columns:150px 1fr;gap:26px;align-items:end;padding:30px 0 22px;border-bottom:4px solid #151413}}
header img{{width:150px;display:block}}.tag{{display:inline-block;background:#151413;color:#fff;font:700 12px/1 "Noto Sans JP";padding:6px 9px;letter-spacing:.06em}}
h1{{font:900 clamp(26px,4.4vw,40px)/1.2 "Noto Sans JP";margin:10px 0 12px}}
.say{{background:#fff;border:2px solid #151413;padding:14px 18px;max-width:880px;position:relative;margin:0}}
.say::before{{content:"";position:absolute;left:-12px;bottom:22px;border:10px solid transparent;border-right-color:#151413;border-left:0}}
.brief{{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid #151413}}.brief div{{padding:14px 16px 14px 0}}.brief b{{display:block;font:700 12px "Noto Sans JP";color:#77716A;letter-spacing:.08em}}
article{{display:grid;grid-template-columns:360px 1fr;gap:36px;padding:40px 0;border-bottom:1px solid #151413}}
.h{{display:flex;gap:14px;align-items:flex-end;margin-bottom:6px}}.h b{{font:900 72px/.8 Archivo;font-stretch:62%}}
h2{{font:900 24px/1.3 "Noto Sans JP";margin:0}}.tx>p{{margin:0 0 14px;font-size:14px}}.tx .ref{{font-size:12px;font-weight:700;color:#6E695F;margin-bottom:10px}}
dl{{display:grid;grid-template-columns:40px 1fr;gap:6px 12px;margin:0 0 16px;font-size:14px;border-top:2px solid #151413;padding-top:12px}}dt{{font-weight:700}}dd{{margin:0}}
.op{{display:block;text-align:center;background:#151413;color:#fff;text-decoration:none;font-weight:700;padding:14px}}.op:hover{{background:#fc5000}}
.im{{display:grid;grid-template-columns:230px 1fr;gap:16px;align-items:start}}
.pc,.sp{{display:block;border:2px solid #151413;overflow:hidden;background:#fff}}.pc img,.sp img{{width:100%;display:block}}.sp{{border-radius:18px;max-height:560px}}
.notes{{padding:24px 0 60px;font-size:14px}}.notes h3{{font:900 16px "Noto Sans JP";margin:0 0 8px}}.notes ul{{margin:0;padding-left:1.2em}}
@media(max-width:960px){{article{{grid-template-columns:1fr}}header{{display:block}}header img{{width:84px;float:left;margin:0 14px 6px 0}}.say{{clear:both;margin-top:14px}}.say::before{{display:none}}.brief{{grid-template-columns:1fr 1fr}}.im{{grid-template-columns:1fr 1fr}}.sp{{max-height:420px}}}}
</style></head><body><div class="w">
<header><img src="mina.webp" alt="赤瀬ミナ"><div><span class="tag">デザインコンサル 赤瀬ミナ</span><h1>ゲッターザウナ 見た目 5案</h1>
<p class="say">ユウキさんとめしあぴさんの2人で使うサウナまとめ「ゲッターザウナ（Göttersauna＝神々のサウナ）」の見た目を、5通り作りました。どの案にも聖地図・サウナカード・神託（2人とも行きたい所）・次のサ活と記録の4つが入っています。黒一色で済ませた案はありません。熱、タイル、水、森、湯気と、それぞれ別のサウナの質感から組みました。手本はReferoに載っている実在サイトです。触ってから番号を教えてください。</p></div></header>
<div class="brief"><div><b>使う人</b>ユウキとめしあぴの2人</div><div><b>4つの柱</b>聖地図／サウナカード／行きたい・神託／サ活の予定と記録</div><div><b>主な画面</b>スマホ。PCでも崩れない形まで作った</div><div><b>本実装</b>番号が決まってから</div></div>
<main>{cards}</main>
<div class="notes"><h3>5案に共通の決まりごと</h3><ul><li>巡礼済は黄金湯・スパジアムジャポン・松本湯の3つ。未踏は都内と横浜の6つ。料金・営業時間・温度は仮の数字で、本実装で各施設の公式サイトの値に差し替えます。</li><li>地図は緯度経度から描いた概略図で、海岸線と川はおおまかな形です。本実装では地図タイルに載せ替えるか、この概略図のまま磨くかを選べます。</li><li>「神託」はユウキとめしあぴの2人とも行きたい所です。片方だけの所は「行きたい」に名前つきで並びます。</li><li>位階は巡礼した数で上がります（3か所で第三位階「蒸気の巡礼者」）。名前は本実装の時に2人で決め直せます。</li><li>タブやボタンはまだ飾りで、押しても画面は切り替わりません。</li></ul></div>
</div></body></html>''')
print('ok')

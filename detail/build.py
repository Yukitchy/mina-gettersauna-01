# 本番 app/index.html を土台に、施設詳細の情報エリア(dl.sp)だけを案ごとの SPEC(s) に差し替えた N/index.html を作る。本番を直したら再実行で追従
import pathlib,re
H=pathlib.Path(__file__).parent;src=(H.parent/'app/index.html').read_text()
DL=re.search(r'<dl class="sp">.*?</dl>',src).group(0)
N={1:'温度が主役',2:'アイコンと数字のタイル',3:'料金表と時間の帯',4:'タブで3つに分ける',5:'温冷の物差しとたたみ見出し'}
for n,name in N.items():
  h=src.replace(DL,'${SPEC(s)}',1)
  h=h.replace('<head>',f'<head><base href="../../app/"><script src="../slide/store.js"></script><script>window.VN={n}</script><script src="../detail/spec.js"></script>',1)
  h=re.sub(r'<title>.*?</title>',f'<title>案{n} {name}｜ゲッターザウナ 施設詳細</title><meta name="robots" content="noindex">',h,1)
  h=re.sub(r'<meta property="og:[^>]*>','',h)
  h=h.replace('</head>','<link rel="stylesheet" href="../detail/spec.css"></head>',1)
  (H/str(n)).mkdir(exist_ok=True);(H/str(n)/'index.html').write_text(h)
print('ok',len(N))

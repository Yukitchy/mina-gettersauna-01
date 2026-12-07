# タイプロゴ2の上下入れ替え版（上=カタカナ主役 / 下=Göttersauna）→ app/img/logo-t2k.png
# python3 tools/typelogo_k.py [font_path] [kata_h_ratio]
import sys;from PIL import Image,ImageDraw,ImageFont;import numpy as np
src=Image.open('app/img/logo-t2.png').convert('RGBA')
bl=src.crop((0,0,src.width,257));bl=bl.crop(bl.getbbox())          # ドイツ語ブラックレター（雫ごと）
FONT=sys.argv[1] if len(sys.argv)>1 else '/System/Library/AssetsV2/com_apple_MobileAsset_Font8/c6dd5dda81ed310c2248630a4e62f4fd71316d91.asset/AssetData/ToppanBunkyuMidashiGothicStdN-ExtraBold.otf'
INK=(0,8,28,255);TXT='ゲッターザウナ'
f=ImageFont.truetype(FONT,400)
# 1文字ずつ描いて字間を詰めて並べる（光学的に均す）
gl=[]
for ch in TXT:
    c=Image.new('RGBA',(520,520),(0,0,0,0));ImageDraw.Draw(c).text((40,20),ch,font=f,fill=INK);gl.append(c.crop(c.getbbox()))
H=max(g.height for g in gl);gap=int(400*float(sys.argv[3]) if len(sys.argv)>3 else 400*0.06)
W=sum(g.width for g in gl)+gap*(len(gl)-1)
kt=Image.new('RGBA',(W,H+40),(0,0,0,0));x=0;base=H+20
top=min(ImageDraw.Draw(Image.new('L',(1,1))).textbbox((0,0),ch,font=f)[1] for ch in 'ゲタナ')
for ch,g in zip(TXT,gl):
    bb=ImageDraw.Draw(Image.new('L',(1,1))).textbbox((0,0),ch,font=f)
    kt.alpha_composite(g,(x,bb[1]-top));x+=g.width+gap
kt=kt.crop(kt.getbbox())
# 下段=ブラックレターをカタカナ幅に合わせる（両端そろえのロックアップ）
r=float(sys.argv[2]) if len(sys.argv)>2 else 0.55
bw=int(kt.width*r);blr=bl.resize((bw,int(bl.height*bw/bl.width)),Image.LANCZOS)
gapv=int(kt.height*0.18);pad=8
out=Image.new('RGBA',(max(kt.width,bw)+pad*2,kt.height+gapv+blr.height+pad*2),(0,0,0,0))
out.alpha_composite(kt,(pad+(out.width-2*pad-kt.width)//2,pad));out.alpha_composite(blr,(pad+(out.width-2*pad-bw)//2,pad+kt.height+gapv))
out.save('app/img/logo-t2k.png',optimize=True);print(out.size,kt.size,blr.size)

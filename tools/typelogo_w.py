# ChatGPT生成の2段ロゴ(gen/t2k2-a.png)のカタカナ行だけ字間を均して英語行と左右端を一致させる → app/img/logo-t2w.png
# 字形は触らない（列ごとの塊を横に平行移動するだけ）
from PIL import Image;import numpy as np
im=Image.open('gen/t2k2-a.png').convert('RGBA');A=np.array(im);A[A[:,:,3]<=24]=0;a=A[:,:,3]>40
r=a.any(1);ys=np.where(r)[0];gap=next(y for y in range(ys.min(),ys.max()) if not r[y])
K,E=A[:gap].copy(),A[gap:]
ka,ea=K[:,:,3]>40,E[:,:,3]>40
kx=np.where(ka.any(0))[0];ex=np.where(ea.any(0))[0]
# カタカナ行の塊（空き列15px以上で区切る）
col=ka.any(0);segs=[];s=None;run=0
for x in range(len(col)):
    if col[x]:
        if s is None:s=x
        last=x
    elif s is not None and x-last>15:segs.append((s,last));s=None
if s is not None:segs.append((s,last))
k0,k1,e0,e1=kx.min(),kx.max(),ex.min(),ex.max()
out=np.zeros_like(K)
for s0,s1 in segs:
    c=(s0+s1)/2;t=(c-k0)/(k1-k0);dx=round((e0-k0)*(1-t)+(e1-k1)*t)
    out[:,s0+dx:s1+1+dx]=K[:,s0:s1+1]
res=Image.fromarray(np.vstack([out,E]));res=res.crop(res.getbbox())
p=8;fin=Image.new('RGBA',(res.width+2*p,res.height+2*p),(0,0,0,0));fin.alpha_composite(res,(p,p))
fin.save('app/img/logo-t2w.png',optimize=True)
b=np.array(fin)[:,:,3]>40;h=b.shape[0];g=np.where(~b.any(1)[h//4:h*3//4])[0]+h//4
print('segs',len(segs),'size',fin.size,'kata x',np.where(b[:g.min()].any(0))[0][[0,-1]],'eng x',np.where(b[g.max():].any(0))[0][[0,-1]],'corners',[fin.getpixel(q)[3] for q in [(0,0),(fin.width-1,0),(0,fin.height-1),(fin.width-1,fin.height-1)]])

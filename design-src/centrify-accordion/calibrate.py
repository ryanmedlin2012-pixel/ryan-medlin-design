"""Each text's ink in the render vs its ink in the comp (its PSD bbox); update offsets.json."""
import json, os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))
boxes=json.load(open(f'{H}/boxes.json')); off=json.load(open(f'{H}/offsets.json')) if os.path.exists(f'{H}/offsets.json') else {}
def ink(px,b,thr,W,Hh):
    pts=[(x,y) for x in range(max(0,b[0]),min(W,b[2])) for y in range(max(0,b[1]),min(Hh,b[3])) if sum(px[x,y])<thr]
    return (min(p[0] for p in pts),min(p[1] for p in pts)) if pts else None
worst=0
for n,bx in boxes.items():
    if not os.path.exists(f'{H}/r_panel{n}.png'): continue
    im=Image.open(f'{H}/r_panel{n}.png').convert('RGB'); R=im.load(); o=off.setdefault(n,{})
    for k,(l,t,r,b,tx,ty) in bx.items():
        ri=ink(R,(int(l),int(t),int(r)+1,int(b)+1),650,*im.size)
        if not ri: print('  no ink',n,k); continue
        d=[tx-ri[0],ty-ri[1]]; cur=o.get(k,[0,0]); o[k]=[cur[0]+d[0],cur[1]+d[1]]
        worst=max(worst,abs(d[0]),abs(d[1]))
json.dump(off,open(f'{H}/offsets.json','w'))
print('largest correction:',worst)

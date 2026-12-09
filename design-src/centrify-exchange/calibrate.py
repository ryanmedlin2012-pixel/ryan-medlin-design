"""Each text's ink in the render vs its target ink position in the comp; update offsets.json."""
import json, os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))
boxes=json.load(open(f'{H}/boxes.json')); tg=json.load(open(f'{H}/targets.json'))
off=json.load(open(f'{H}/offsets.json')) if os.path.exists(f'{H}/offsets.json') else {}
TABX=[123,290,457,624,788]
def ink(px,b,thr):
    pts=[(x,y) for x in range(max(0,b[0]),min(906,b[2])) for y in range(max(0,b[1]),min(653,b[3])) if sum(px[x,y])<thr]
    return (min(p[0] for p in pts),min(p[1] for p in pts)) if pts else None
worst=0
for tab,bx in boxes.items():
    R=Image.open(f'{H}/r_{tab}.png').convert('RGB').load(); C=Image.open(f'{H}/comps/{tab}.png').convert('RGB').load()
    o=off.setdefault(tab,{})
    for k,(l,t,r,b) in bx.items():
        thr=700 if k in('b5','b6','g7','g8') or k.startswith('tab') else 600
        ri=ink(R,(int(l),int(t),int(r)+1,int(b)+1),thr)
        if k.startswith('tab'):
            i=int(k[3:]); target=ink(C,(TABX[i]+4,244,TABX[i+1]-3,276),thr)
        else: target=tg[tab][k]
        if not ri: print('  no ink',tab,k); continue
        d=[target[0]-ri[0],target[1]-ri[1]]
        cur=o.get(k,[0,0]); o[k]=[cur[0]+d[0],cur[1]+d[1]]
        worst=max(worst,abs(d[0]),abs(d[1]))
        if d!=[0,0]: print(f'  {tab} {k}: {d}')
json.dump(off,open(f'{H}/offsets.json','w'))
print('largest correction:',worst)

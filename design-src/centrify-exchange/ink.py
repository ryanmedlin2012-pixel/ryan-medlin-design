"""Ink mass of each text style, render vs comp, over all tabs."""
import json, sys
from PIL import Image
import numpy as np
boxes=json.load(open('boxes.json')); cls={}
def style(k):
    if k=='head': return 'head'
    if k=='enable': return 'bold'
    if k.startswith('tab'): return 'tab'
    if k=='yes' or k.startswith('v'): return 'value'
    return 'label'
tot={}
for tab,bx in boxes.items():
    R=np.asarray(Image.open(f'r_{tab}.png').convert('L'),dtype=float); C=np.asarray(Image.open(f'comps/{tab}.png').convert('L'),dtype=float)
    for k,(l,t,r,b) in bx.items():
        if k in ('b5','b6','g7','g8'): continue
        y0,y1,x0,x1=int(t)-1,int(b)+1,int(l)-1,int(r)+1
        rr=(255-R[y0:y1,x0:x1]).sum(); cc=(255-C[y0:y1,x0:x1]).sum()
        st=style(k); a=tot.setdefault(st,[0,0]); a[0]+=rr; a[1]+=cc
print({k:round(v[0]/v[1],3) for k,v in tot.items()})

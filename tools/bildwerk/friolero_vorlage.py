from vorlage import *
from friolero_figur import figur
D='/tmp/bildwerk/friolero'; ID=json.load(open(D+'/ids.json')); raw=np.round(lies(D,'ids.png')*32).astype(int); M={n:raw==ID.get(n,99) for n in 'kap schirm schirm2 stange glas stoff stoff2 rohr holz haut haar hemd hemd2 stroh band wasser'.split()}; f={}
nimm=lambda k,*a,**b:f.__setitem__(k,pfad(*a,**b)[0])
# Aus der Szene: Kap, Schirm, die beiden anderen
nimm('kap',M['kap'],1.0,20); nimm('schirm',M['schirm']|M['schirm2'],.8,8); nimm('bahn',M['schirm2'],.8,8); nimm('stange',M['stange'],.6,3); nimm('glas',M['glas'],.5,3)
nimm('stoff',M['stoff']|M['stoff2'],.7,8); nimm('streif',M['stoff2'],.7,8); nimm('rohr',M['rohr']|M['holz'],.6,3)
nimm('leute',M['haut']|M['haar']|M['hemd']|M['hemd2'],.45,8); nimm('stroh',M['stroh'],.6,4); nimm('band',M['band'],.6,4)
# Aus dem Bild: die Frierende samt Stuhl
B,LB=figur(); eps=dict(becher=.3,hand=.3,bommel=.4,rohr=.45)
for n in B: nimm({'stoff':'fstoff','streif':'fstreif','rohr':'frohr'}.get(n,n),B[n],eps.get(n,.55),3 if n in('hand','becher') else 300 if n=='schal' else 6,0,12 if n in('hand','becher') else 60)
g=G(LB,1.0); tal=cv2.morphologyEx(g,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))-g; innen=lambda m,k:cv2.erode(m.astype(np.uint8),np.ones((k,k),np.uint8))>0
nimm('finger',(tal>.10)&innen(B['hand'],3),.25,1.5,.5); nimm('naht',(tal>.13)&innen(B['jacke'],9),.45,5,.9)  # Nähte und Falten: Täler im Licht
L=lies(D,'licht.png'); da=(raw>0)&~M['wasser']&~M['kap']
schreibe(D,f,{'licht':netz(L,da),'fein':netz(LB,np.any(list(B.values()),0),(206,42,82,90,1),5)})

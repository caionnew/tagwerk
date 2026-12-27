from vorlage import *
from friolero_figur import figur, paar
D='/tmp/bildwerk/friolero'; ID=json.load(open(D+'/ids.json')); raw=np.round(lies(D,'ids.png')*32).astype(int); M={n:raw==ID.get(n,99) for n in 'kap schirm schirm2 stange wasser'.split()}; f={}
nimm=lambda k,*a,**b:f.__setitem__(k,pfad(*a,**b)[0])
# Aus der Szene: Kap, Schirm, Licht auf dem Sand
nimm('kap',M['kap'],1.0,20); nimm('schirm',M['schirm']|M['schirm2'],.8,8); nimm('bahn',M['schirm2'],.8,8); nimm('stange',M['stange'],.6,8)
# Aus den Bildern: b das Paar, a die Frierende, jeweils samt Stuhl. Hände, Becher und Glas genauer als der Rest
eps=dict(becher=.3,hand=.3,glas=.3,tee=.3,halm=.25,bommel=.4,rohr=.45,band=.4,kleid=.45); g=lambda a:G(a,1.0); innen=lambda m,k:cv2.erode(m.astype(np.uint8),np.ones((k,k),np.uint8))>0
tal=lambda l:cv2.morphologyEx(g(l),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))-g(l)   # Nähte, Falten, Finger: Täler im Licht
def leute(B,p): [nimm(p+n,m,eps.get(n,.55),3 if n in('hand','becher','glas','tee','halm') else 20 if n=='kleid' else 90,0,12 if n in('hand','becher') else 60) for n,m in B.items()]
A,LA=figur(); leute(A,'a_'); T=tal(LA); nimm('a_finger',(T>.10)&innen(A['hand'],3),.25,1.5,.5); nimm('a_naht',(T>.13)&innen(A['jacke'],9),.45,5,.9)
P,LP=paar(); leute(P,'b_'); T=tal(LP); nimm('b_finger',(T>.20)&innen(P['hand'],3),.25,1.5,.5); nimm('b_naht',(T>.13)&innen(P['hemd'],9),.45,6,.9)
L=lies(D,'licht.png'); da=(raw>0)&~M['wasser']&~M['kap']; alle=lambda B:np.any(list(B.values()),0)
schreibe(D,f,{'licht':netz(L,da),'fein':netz(LA,alle(A),(206,42,82,90,1),5),'paar':netz(LP,alle(P),(8,46,140,84,1),5)})

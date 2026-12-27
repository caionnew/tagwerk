from vorlage import *
from sobremesa_figur import tisch, kellner
D='/tmp/bildwerk/sobremesa'; ID=json.load(open(D+'/ids.json')); raw=np.round(lies(D,'ids.png')*32).astype(int); M={n:raw==i for n,i in ID.items()}; f={}; L=lies(D,'licht.png')
nimm=lambda k,*a,**b:f.__setitem__(k,pfad(*a,**b)[0])
nimm('stuhl',M['stuhl'],.6,4,0,4); nimm('tisch',M['tisch'],.5,6,0,4); nimm('lampe',M['lampe']|M['birne'],.4,8); nimm('schein',(M['lampe']|M['birne'])&(L>.6),.3,8,1.5)
g=lambda a:G(a,1.0); innen=lambda m,k:cv2.erode(m.astype(np.uint8),np.ones((k,k),np.uint8))>0
tal=lambda l,k:cv2.morphologyEx(g(l),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))-g(l)
eps=dict(haut=.35,grau=.4,braun=.4,haar=.4,tasse=.35,stiel=.3); fein=('haut','tasse','grau','braun','haar')
def leute(B,p): [nimm(p+n,m,eps.get(n,.5),4 if n in fein else 10,0,8 if n in ('stuhl','hose','haut') else 30) for n,m in B.items()]
A,LA=tisch(); leute(A,'t_'); T=tal(LA,11); nimm('t_zug',(T>.18)&innen(A['haut'],3),.3,1.6,.6); T=tal(LA,17); nimm('t_naht',(T>.19)&innen(A['blau']|A['orange']|A['oliv']|A['bord'],7),.6,7,1.1)
B,LB=kellner(); leute(B,'k_'); T=tal(LB,11); nimm('k_zug',(T>.16)&innen(B['haut'],3),.25,1.2,.5); nimm('k_naht',(T>.20)&innen(B['hemd']|B['schuerze'],5),.5,5,.9)
alle=lambda B:np.any(list(B.values()),0)
schreibe(D,f,{'licht':netz(np.clip(L/.55,0,1),(raw>0)&~M['nacht']),'fein':netz(LA,alle(A),(42,58,150,92,1),5),'kellner':netz(LB,alle(B),(228,34,44,100,1),5)})

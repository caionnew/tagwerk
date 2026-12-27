from vorlage import *
D='/tmp/bildwerk/merendar'; ID=kennungen(D); raw=flaechen(D); M={n:raw==i for n,i in ID.items()}; f={}
nimm=lambda k,*a,**b:f.__setitem__(k,pfad(*a,**b)[0])
nimm('alles',raw>0,.9,40); nimm('schnitt',M['schnitt'],.8,30,1.6); nimm('krume',M['krume']|M['schoko']|M['fuge'],.8,30,.8); nimm('schoko',M['schoko']|M['fuge'],.7,30); 
k=(cv2.erode(M['schoko'].astype(np.uint8),np.ones((5,5),np.uint8))); nimm('stueck',k>0,.8,30)
schreibe(D,f,{'licht':netz(np.clip(lies(D,'licht.png')*1.05,0,1),raw>0)})

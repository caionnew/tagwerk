from vorlage import *
D='/tmp/bildwerk/friolero'; ID=json.load(open(D+'/ids.json')); raw=np.round(lies(D,'ids.png')*32).astype(int); M={n:raw==i for n,i in ID.items()}; f={}
nimm=lambda k,*a,**b:f.__setitem__(k,pfad(*a,**b)[0])
leute=M['haut']|M['haar']|M['hemd']|M['hemd2']; warm=M['jacke']|M['schal']|M['muetze']|M['bommel']|M['becher']|M['hand']
nimm('kap',M['kap']|warm&(np.arange(W)>W*.6)&(np.arange(H)[:,None]<H*.56),1.0,20)
nimm('schirm',M['schirm']|M['schirm2'],.8,8); nimm('bahn',M['schirm2'],.8,8); nimm('stange',M['stange'],.6,3); nimm('glas',M['glas'],.5,3)
nimm('stoff',M['stoff']|M['stoff2']|M['stofff']|M['stofff2'],.7,8); nimm('streif',M['stoff2']|M['stofff2'],.7,8)
nimm('leute',leute,.45,8); nimm('stroh',M['stroh'],.6,4); nimm('band',M['band'],.6,4)
nimm('jacke',M['jacke'],.6,14); nimm('muetze',M['muetze'],.6,6); nimm('bommel',M['bommel'],.5,4); nimm('schal',M['schal'],.5,3,0,300)
nimm('becher',M['becher'],.35,4); nimm('hand',M['hand'],.35,4); nimm('rohr',M['rohr']|M['holz'],.6,3)
L=lies(D,'licht.png'); g=G(L,1.2); tal=cv2.morphologyEx(g,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(19,19)))-g; innen=cv2.erode((M['jacke']|M['hand']).astype(np.uint8),np.ones((5,5),np.uint8))>0
nimm('naht',(tal>.055*G(g,12)+.0015)&innen,.45,5,1.0)  # Steppnähte: Täler im Licht
da=(raw>0)&~M['wasser']&~M['kap']
schreibe(D,f,{'licht':netz(L,da),'fein':netz(L,warm,(196,52,104,108,1),5)}); np.save(D+'/licht.npy',L)

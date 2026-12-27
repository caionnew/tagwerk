from vorlage import *
D='/tmp/bildwerk/mangata'; ID=kennungen(D); raw=flaechen(D); sp=flaechen(D,'spiegel.png'); M={n:raw==i for n,i in ID.items()}; was=M['wasser']
e3=np.ones((3,3),np.uint8); holz=(M['holz']|M['holz2'])&(np.arange(H)[:,None]>H*.62)
f={}
nimm=lambda k,*a,**b:f.__setitem__(k,pfad(*a,**b)[0])
land=M['wald']|M['fels']|M['dach']|M['stein']
nimm('land',land|M['rot']|M['weiss']|M['glas'],1.15); nimm('fels',M['fels'],1.0,30)
nimm('rot',M['rot'],.6,3); nimm('weiss',M['weiss'],.5,2); nimm('glas',M['glas'],.4,1); nimm('dach',M['dach']|M['stein'],.6,3)
dunkel=np.isin(sp,[ID[k] for k in ('wald','fels','dach','stein','boot','bootinnen','holz','holz2')])&was
nimm('spD',dunkel,1.25,16,1.5,16); nimm('spR',(sp==ID['rot'])&was,1.0,7,1.3,7); nimm('spG',np.isin(sp,[ID['glas'],ID['weiss']])&was,1.0,6,1.2,6)
nimm('holz',holz,.7); fuge=(cv2.dilate(M['holz'].astype(np.uint8),e3)&cv2.dilate(M['holz2'].astype(np.uint8),e3))>0; nimm('fuge',G(fuge,.9)>.33,1.0,5)
nimm('boot',M['boot']|M['bootinnen']|M['bootkante'],.6,8); nimm('innen',M['bootinnen'],.6,5); nimm('kante',M['bootkante'],.5,3)
schreibe(D,f,{'mond':netz(lies(D,'mond.png'),(raw!=ID['wasser'])&(raw>0)&~M['wald']),'licht':netz(lies(D,'licht.png'),M['fels']|M['rot']|M['weiss']|M['dach'])})

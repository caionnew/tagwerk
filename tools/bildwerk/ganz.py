# Ein ganzes erzeugtes Bild wird zur Vorlage: Himmel weg (den druckt die App selbst), der Rest in Druckfarben, Punkte und Umrisslinien zerlegt.
# Aufruf aus einer Datei je Bild (merendar_bild.py). Ergebnis: /tmp/bildwerk/<id>/vorlage.json für eintragen.py
import cv2,numpy as np,re,math,json,os,warnings; warnings.filterwarnings('ignore')
from skimage.color import rgb2lab
from skimage.morphology import remove_small_objects
from scipy.ndimage import distance_transform_edt
from vorlage import pfad,W,H
HIER=os.path.dirname(os.path.abspath(__file__)); K=W//320
rgb=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)])/255
INK={k:rgb(v) for k,v in re.findall(r"(\w+):'(#\w{6})'",re.search(r"light:\{(.*?)\}",open(HIER+'/../../src/data/bilder.js').read()).group(1))}
# Welche Punkte auf welcher Farbe gut aussehen. Alles andere wird im Druck schmutzig
PAAR=dict(tief='nacht blau kaffee',nacht='tief blau himmel lila',blau='nacht himmel tief',himmel='blau creme nacht grau lila',gelb='creme glut kruste',glut='gelb rot kruste lila braun',rot='glut braun kaffee lila',braun='kruste kaffee glut haut lila',kruste='braun gelb creme glut lila',haut='braun creme kruste lila',creme='gelb himmel grau haut kruste lila',gruen='laub tief',laub='gruen creme gelb',lila='nacht glut creme himmel braun',grau='creme himmel blech',blech='nacht grau himmel',kaffee='tief braun lila')
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); inv=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
G=lambda a,k:cv2.GaussianBlur(a.astype(np.float32),(0,0),k)
stufe=lambda v:np.clip(v,0,1)**2*(3-2*np.clip(v,0,1))
# Himmel: von Saatpunkten aus füllen, bis eine Umrisslinie kommt. Was nicht zum Hauptteil gehört (Mond, Sterne, Dampf), ist auch Himmel
def himmel(im,saat,tol=5,mind=5000):
    g=cv2.bilateralFilter(im,7,18,4); h,w=g.shape[:2]; M=np.zeros((h+2,w+2),np.uint8)
    for p in saat: cv2.floodFill(g.copy(),M,p,0,(tol,)*3,(tol,)*3,4|(255<<8)|cv2.FLOODFILL_MASK_ONLY)
    v=cv2.morphologyEx((M[1:-1,1:-1]==0).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3)))
    n,l,st,_=cv2.connectedComponentsWithStats(v); return np.isin(l,[i for i in range(1,n) if st[i,4]>mind]).astype(np.uint8)
# saat: Punkte im Himmel; fest, weg: Flächen, die sicher dazugehören oder nicht; licht(f,X,Y,maske): Licht nachstellen, Farben 0 bis 1,
# X Y in Pixeln der Quelle; linien: feine Züge von Hand (Augen); tol, mind: wie weit der
# Himmel um sich greift und ab wie vielen Pixeln ein Teil zählt; ohne: Farben, die nicht vorkommen sollen,
# nicht: das nur in einer Fläche (Farben, Umriss); g: Punktabstand
def drucke(id,bild,schnitt,saat,fest=(),weg=(),licht=None,linien=(),ohne='',nicht=(),g=1.7,satt=1.2,kontrast=1.1,linie=26,klein=40,eps=.8,tol=5,mind=5000):
    ohne=ohne.split(); paar={k:[x for x in v.split() if x not in ohne] for k,v in PAAR.items() if k not in ohne}; namen=list(paar); n=len(namen)
    x0,y0,w=schnitt; s=W/w; M=np.float32([[s,0,-x0*s],[0,s,-y0*s]]); q=cv2.imread(os.path.join(HIER,bild)); v0=himmel(q,saat,tol,mind)
    for p in fest: cv2.fillPoly(v0,[np.int32(p)],1)
    for p in weg: cv2.fillPoly(v0,[np.int32(p)],0)
    warp=lambda a,f:cv2.warpAffine(a,M,(W,H),flags=f,borderMode=cv2.BORDER_REPLICATE)
    V=G(warp(v0.astype(np.float32),cv2.INTER_LINEAR),1.6)>.5
    roh=np.clip(warp(cv2.cvtColor(q,cv2.COLOR_BGR2RGB),cv2.INTER_LANCZOS4),0,255).astype(np.uint8); f=cv2.bilateralFilter(roh,9,22,5).astype(np.float32)/255
    m=f.mean(2,keepdims=True); f=f*(1+.7*np.exp(-(m/.22)**2)); m=f.mean(2,keepdims=True); f=np.clip(m+(f-m)*satt,0,1); f=np.clip((f-.5)*kontrast+.5,0,1)
    if licht:
        Y,X=np.mgrid[0:H,0:W].astype(np.float32); mal=lambda p:G(cv2.fillPoly(np.zeros((H,W),np.uint8),[np.int32((np.array(p)-[x0,y0])*s)],1),2)
        f=np.clip(licht(f,X/s+x0,Y/s+y0,V,mal),0,1)
    f=f.astype(np.float32)
    # Tabelle: jede Farbe auf das beste Paar aus Grund und Punkten; viele Punkte kosten, damit die Fläche selbst schon stimmt
    N=28; ax=(np.arange(N)+.5)/N; GL=rgb2lab(np.stack(np.meshgrid(ax,ax,ax,indexing='ij'),-1).reshape(-1,3)[None])[0].astype(np.float32)
    PL=lin(np.array([INK[k] for k in namen])); T=np.linspace(0,.6,11); cost=np.full((N**3,n,n),1e6,np.float32); ton=np.zeros((N**3,n,n),np.float32)
    for b in range(n):
        for d in range(n):
            if d!=b and namen[d] not in paar[namen[b]]: continue
            t=T if d!=b else T[:1]; mix=rgb2lab(inv(PL[b]*(1-t[:,None])+PL[d]*t[:,None])[None])[0].astype(np.float32); e=((GL[:,None]-mix[None])**2).sum(2)+160*t**2; k=e.argmin(1); cost[:,b,d]=e[np.arange(len(e)),k]; ton[:,b,d]=t[k]
    z=np.clip((f*N).astype(int),0,N-1); idx=z[...,0]*N*N+z[...,1]*N+z[...,2]; C=cost.min(2)[idx].astype(np.float32)
    for a,p in nicht: C[cv2.fillPoly(np.zeros((H,W),np.uint8),[np.int32((np.array(p)-[x0,y0])*s)],1)>0]+=np.float32([1e4 if k in a.split() else 0 for k in namen])
    L=np.stack([cv2.ximgproc.guidedFilter(f,C[...,i],4,1e-4) for i in range(n)],-1).argmin(2); raus=~V
    for i in range(n): a=(L==i)&V; raus|=a&~remove_small_objects(a,klein)
    ii=distance_transform_edt(raus,return_distances=False,return_indices=True); L=np.where(V,L[ii[0],ii[1]],-1)
    # Umrisslinien: schmale dunkle Züge und der Rand zum Himmel
    hell=G(cv2.cvtColor(roh,cv2.COLOR_RGB2LAB)[...,0],1.1); Z=(cv2.morphologyEx(hell,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(17,17)))-hell>linie)&(hell<120)&V
    Z=remove_small_objects(Z,50)|(V&~cv2.erode(V.astype(np.uint8),np.ones((3,3)),iterations=2).astype(bool)); Z=Z.astype(np.uint8)
    for a in linien:
        if not isinstance(a[1],tuple): cv2.ellipse(Z,(tuple(((np.array(a[:2])-[x0,y0])*s).tolist()),(2*a[2]*s,2*a[3]*s),0),1,-1)
        else: cv2.polylines(Z,[np.int32((np.array(a[1:])-[x0,y0])*s)],False,1,max(1,round(a[0]*s)))
    F={}; P={}; punkte=0; dy=g*.866
    for i in np.argsort([-(L==i).sum() for i in range(n)]):
        m=(L==i).astype(np.float32); 
        if m.sum()<klein: continue
        F[namen[i]]=pfad(m>0,eps,3,1.2,3)[0]; ds=[d for d in range(n) if d!=i and namen[d] in paar[namen[i]]][:5]; r=g*K*.4; mg=G(m,r)
        cs=np.stack([G(cost[:,i,d][idx]*m,r*2) for d in ds],-1); ts=[G(ton[:,i,d][idx]*m,r) for d in ds]; o=[]
        for b in range(int(160/dy)+1):
            for a in range(int(320/g)+2):
                px,py=min(W-1,int((a*g+(g/2 if b&1 else 0))*K)),min(H-1,int(b*dy*K)); t=0
                if mg[py,px]>=.1: k=int(cs[py,px].argmin()); t=min(7,round(ts[k][py,px]/mg[py,px]/.6*7))
                o.append(0 if not t else 1+k*7+t-1); punkte+=t>0
        # Zeichen 0 bis 9, A bis Z: Punktfarbe und Größe; dahinter die Anzahl als 26er-Zahl
        t='';a=0
        while a<len(o):
            b=a
            while b<len(o) and o[b]==o[a]: b+=1
            c='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'[o[a]]; k=b-a; t+=c*k if k<3 else c+''.join(chr(97+int(q,26)) for q in np.base_repr(k,26)); a=b
        P[namen[i]]=' '.join([namen[d] for d in ds]+[t])
    F['zug']=pfad(Z>0,eps,2,1.2,2)[0]; d=f'/tmp/bildwerk/{id}'; os.makedirs(d,exist_ok=True); json.dump({'f':F,'t':P},open(d+'/vorlage.json','w'))
    print({k:len(v) for k,v in F.items()},'Umrisse',sum(map(len,F.values())),'Punkte',punkte,sum(map(len,P.values())),'Zeichen')

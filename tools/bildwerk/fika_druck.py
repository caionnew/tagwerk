from auto import *
im=cv2.imread('fika-id.png',cv2.IMREAD_UNCHANGED).astype(np.float32)/65535; ding=np.round(im[...,2]*200).astype(int); far=np.round(im[...,1]*20).astype(int)-1; N=json.load(open('fika-farben.json'))
Lum=lab(cv2.resize(cv2.bilateralFilter(cv2.bilateralFilter(cv2.imread('fika-roh.png'),9,20,7),9,20,7),(W,H),interpolation=cv2.INTER_CUBIC))[...,0]; Lum=cv2.GaussianBlur(Lum,(0,0),2)
TINTE=dict(ti='gelb',w='creme',b='blau',k='kaffee',t='kruste',z='braun',r='rot',d='tief',g='tief'); DU=dict(gelb='braun',creme='grau',blau='tief',kaffee='tief',kruste='braun',braun='kaffee',rot='kaffee',tief='tief'); HE=dict(gelb=None,rot='glut',kruste='gelb',kaffee='braun',blau='himmel',braun=None); TI=dict(gelb=.6,creme=.78,blau=.7,kaffee=.35,kruste=.72,braun=.5,rot=.8)
def bild(art):
    B=Bogen(ALL[art]); g=2.6
    for i,n in enumerate(N):
        m=far==i
        if not m.any(): continue
        k=TINTE[n]; B.fill(m,k); hi,lo=np.percentile(Lum[m],[84,3]); st=min(1,(hi-lo)/22); t=st*TI.get(k,.5)*np.clip((hi-3-Lum)/max(6,hi-3-lo),0,1)**.85; B.dots(np.where(t>.04,t,0),DU[k],g,m)
        if HE.get(k): B.dots(.8*sm((Lum-hi-1)/12),HE[k],g,m)
    # Kontur, wo zwei Dinge derselben Druckfarbe aneinanderstoßen (Tasse auf Untertasse)
    klein=np.isin(ding,[d for d in np.unique(ding) if (ding==d).sum()<900]); f2=far
    for dx,dy in ((3,0),(0,3)):
        a,b=np.roll(ding,dx,1) if dx else np.roll(ding,dy,0),ding; fa=np.roll(f2,dx,1) if dx else np.roll(f2,dy,0); e=(a!=b)&(fa==f2)&~klein
        K=e if dx else K|e
    B.fill(np.clip(cv2.GaussianBlur(K.astype(np.float32),(0,0),1.3)*1.7,0,1),'tief',.85)
    rand=lambda x,y:np.where(1-np.maximum.reduce([(y-138)/22,(18-x)/18,(x-302)/18])>=1,1.0,.95*(1-sm(np.maximum.reduce([(y-138)/22,(18-x)/18,(x-302)/18]))))
    a=rand(XX,YY); k=raster(a.astype(np.float32),4); k=np.where(a>=1,1,k)[...,None]; B.x=B.x*k+B.C['papier']*(1-k)
    return cv2.resize(B.x,(960,480),interpolation=cv2.INTER_AREA)
L,D=bild('light'),bild('dark'); cv2.imwrite('fika3d-hell.png',L); cv2.imwrite('fika3d-dunkel.png',D); cv2.imwrite('fika3d.png',np.hstack([L,D]))

# Druck aus einem beliebigen Bild: nächste Druckfarbe je Fläche, Helligkeit darin als Punkte einer dunkleren oder helleren Farbe
from druck import *
import druck
ALL={'light':dict(papier='#FFFFFF',tief='#1C2742',blau='#2F74B5',himmel='#5F86C9',creme='#FFF6E0',rot='#CC4335',gelb='#E9A52B',grau='#9AA5C6',kruste='#D8923C',braun='#7A4526',kaffee='#3E2318',glut='#EB7A3E'),
     'dark':dict(papier='#19211E',tief='#0C1213',blau='#69ADEA',himmel='#5C86C6',creme='#F6EAD0',rot='#DB5142',gelb='#F1B449',grau='#66718F',kruste='#D8923C',braun='#A0623A',kaffee='#3E2318',glut='#EE824A')}
def lab(bgr): return cv2.cvtColor((np.asarray(bgr,np.float32)/255).reshape(-1,1,3) if np.ndim(bgr)<3 else np.asarray(bgr,np.float32)/255,cv2.COLOR_BGR2LAB)
def drucke(datei,art,flaechen,dunkel,hell,g=2.6,aus=None,nur={},tief={}):
    C=ALL[art]; B=Bogen(C); im=cv2.imread(datei); im=cv2.resize(im,(960,480),interpolation=cv2.INTER_AREA)
    q=im
    for _ in range(4): q=cv2.bilateralFilter(q,9,22,7)
    A=lab(q); ref=ALL['light']; P={k:lab(hexc(ref[k])[None])[0,0] for k in ref}
    # Fläche: Buntton zählt mehr als Helligkeit, damit Schatten dieselbe Fläche bleiben; dunkle Fassung jeder Farbe zählt mit
    D=[]
    for k in flaechen:
        L,a,b=P[k]; d=np.full(A.shape[:2],1e9,np.float32)
        for f in (1.08,1,.85,.7,.55,.42): d=np.minimum(d,np.sqrt((.55*(A[...,0]-L*f))**2+(1.25*(A[...,1]-a*f))**2+(1.25*(A[...,2]-b*f))**2)+(3 if f<.6 else 0))
        if k in nur: x0,y0,x1,y1=[int(3*v) for v in nur[k]]; e=np.full_like(d,40); e[y0:y1,x0:x1]=0; d=d+e
        D.append(cv2.blur(d,(3,3)))
    F=np.argmin(D,0).astype(np.uint8)
    for _ in range(3): F=cv2.medianBlur(F,7)
    # Zu kleine Inseln gehören zur Umgebung
    for i in range(len(flaechen)):
        n,lb,st,_=cv2.connectedComponentsWithStats((F==i).astype(np.uint8))
        for j in range(1,n):
            if st[j,4]<60: m=lb==j; ring=cv2.dilate(m.astype(np.uint8),np.ones((5,5)))>0; v=F[ring&~m]; F[m]=np.bincount(v).argmax() if len(v) else i
    big=lambda a,ip=cv2.INTER_CUBIC: cv2.resize(a.astype(np.float32),(W,H),interpolation=ip); Lum=big(cv2.GaussianBlur(A[...,0],(0,0),1.1))
    for i,k in enumerate(flaechen):
        m=big(cv2.GaussianBlur((F==i).astype(np.float32),(0,0),1.3))>.5
        if not m.any(): continue
        B.fill(m,k); hi=np.percentile(Lum[m],82); ld=P[dunkel[k]][0]
        lo=np.percentile(Lum[m],3); st=min(1,(hi-lo)/22); t=np.clip((hi-3-Lum)/max(6,hi-3-lo),0,1); t=st*tief.get(k,.72)*t**.85; B.dots(np.where(t>.04,t,0),dunkel[k],g,m)
        if hell.get(k): B.dots(.85*sm((Lum-hi-3)/14),hell[k],g,m)
    if aus: a=aus(XX,YY); k=raster(a.astype(np.float32),4); k=np.where(a>=1,1,k)[...,None]; B.x=B.x*k+B.C['papier']*(1-k)
    return cv2.resize(B.x,(960,480),interpolation=cv2.INTER_AREA)
if __name__=='__main__':
    rand=lambda x,y:np.where(1-np.maximum.reduce([(y-138)/22,(18-x)/18,(x-302)/18])>=1,1.0,.95*(1-sm(np.maximum.reduce([(y-138)/22,(18-x)/18,(x-302)/18]))))
    a=dict(flaechen=['gelb','creme','rot','blau','kruste','kaffee','tief'],dunkel=dict(gelb='braun',creme='grau',rot='kaffee',blau='tief',kruste='braun',kaffee='tief',tief='tief'),hell=dict(gelb='creme',rot='glut',kruste='gelb',kaffee='braun',blau='himmel'),aus=rand,nur=dict(kruste=(172,68,276,140),kaffee=(50,58,240,130)),tief=dict(gelb=.62,creme=.80,kruste=.7,kaffee=.4,rot=.8))
    L,D=drucke('fika-roh.png','light',**a),drucke('fika-roh.png','dark',**a); cv2.imwrite('fika-hell.png',L); cv2.imwrite('fika-dunkel.png',D); cv2.imwrite('fika-neu.png',np.hstack([L,D]))

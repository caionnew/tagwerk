from druck import *
import math
ID=json.load(open('ids.json')); raw=np.round(cv2.imread('ids.png',cv2.IMREAD_UNCHANGED)[:,:,0]/65535*20).astype(int); sp=np.round(cv2.imread('spiegel.png',cv2.IMREAD_UNCHANGED)[:,:,0]/65535*20).astype(int)
M={n:(raw==i) for n,i in ID.items()}; himmel=(raw==0); wasser=M['wasser']
G=lambda a,k:cv2.GaussianBlur(a.astype(np.float32),(0,0),k)
def ruhig(f,k=5): a=rd(f); a=np.minimum(a,np.percentile(a,99.8)); return cv2.medianBlur((np.clip(a,0,1)*255).astype(np.uint8),k).astype(np.float32)/255
mond=ruhig('mond.png'); licht=ruhig('licht.png',7); str_=G(rd('strasse.png'),1.6)
HZ,MX,MY,MR=76,204,36,24; r=np.random.RandomState(7)
def strasse(B):
    # Lichtstriche wie bisher in der App (dort bewegt), beginnen am Horizont
    q=np.random.RandomState(12); y=HZ+1.2; k=np.zeros((H,W),np.float32)
    while y<158:
        f=(y-HZ)/80; w=4+f*36
        for _ in range(2+int(q.rand()*(1.6+f*2.8))):
            c=MX+(q.rand()+q.rand()-1)*w*1.05; l=(2.4+q.rand()*8)*(.55+f*1.6); h=.45+f*1.15; t=np.linspace(-1,1,25); o=h*.5*(1-t*t)
            cv2.fillPoly(k,[np.round(np.concatenate([np.stack([c+t*l,y-o],1),np.stack([c+t[::-1]*l,y+o],1)])*S*16).astype(np.int32)],1.0,cv2.LINE_AA,4)
        y+=1.5+f*2.9
    B.fill(k*wasser,'creme')
def bild(art):
    B=Bogen(INK[art]); d=np.hypot(XX-MX,YY-MY)/MR
    B.fill(np.ones((H,W)),'nacht')
    # Himmel: zum Horizont heller, Hof um den Mond
    B.dots(np.where(YY<HZ,.62*np.clip(YY/HZ,0,1)**2.4*(.45+.55*np.exp(-((XX-MX)/95)**2)),0),'himmel')
    B.dots(np.where((YY<HZ)&(d>1.04),.36*np.exp(-(d-1)/.42),0),'creme')
    st=np.zeros((H,W),np.float32)
    for _ in range(46):
        a,b,q=r.rand()*320,r.rand()**1.3*58,r.rand()
        if np.hypot(a-MX,b-MY)>50: cv2.circle(st,(int(a*S),int(b*S)),max(2,int((.35+.75*q**3)*S)),float(.6+.4*q),-1)
    B.fill(st*himmel,'creme')
    # Mond: Meere an ihren echten Orten, feines Raster in derselben Richtung wie alles andere
    B.fill(d<1,'creme'); u,v=(XX-MX)/MR,(YY-MY)/MR; mar=[(-.30,-.40,.27,.26),(.13,-.38,.20,.18),(.33,-.13,.24,.20),(.63,-.24,.13,.16),(.52,.10,.16,.20),(-.58,.02,.26,.44),(-.24,.36,.20,.16),(-.50,.36,.13,.13),(.40,.22,.14,.13)]
    t=np.zeros((H,W),np.float32)
    for a,b,w,z in mar: t=np.maximum(t,np.exp(-(((u-a)/w)**2+((v-b)/z)**2)**1.4))
    B.dots(np.where(d<.97,.40*t,0),'himmel',2.4)
    # Wasser: Schein, Spiegelung als klare Streifen, Mondstraße
    B.dots(np.where(YY>HZ,.30*np.exp(-((XX-MX)/(12+np.maximum(YY-HZ,0)*.75))**2),0),'himmel')
    f=np.isin(sp,[ID[k] for k in ('wald','fels','dach','stein','boot','bootinnen','holz','holz2')])&wasser; B.fill(G(f,1.2)>.5,'tief')
    B.fill((G((sp==ID['rot'])&wasser,1.2)>.5),'rot',.75 if 0 else 1); B.fill((G(np.isin(sp,[ID['glas'],ID['weiss']])&wasser,1.2)>.45),'gelb')
    fel=cv2.dilate((M['fels']).astype(np.uint8),np.ones((3,3))); strasse(B)
    # Dinge: Grundfarbe, Schatten und Licht je in Punkten
    m=np.clip((mond-.10)/.75,0,1); l=np.clip(licht*1.1,0,1)
    B.fill(M['wald'],'tief'); B.dots(np.where(M['wald'],.55*sm((G(mond*M['wald'],7)/(G(M['wald'],7)+.01)-.13)/.22),0),'nacht',2.6,M['wald']); B.dots(np.where(M['wald'],.6*sm((l-.18)/.5),0),'gelb',2.6,M['wald'])
    B.fill(M['fels'],'tief'); B.dots(.75*sm((m-.20)/.6),'himmel',3,M['fels']); B.dots(.85*sm(l*1.3),'gelb',3,M['fels'])
    hs=M['rot']|M['weiss']; dunkel=np.clip(.62-.95*l,0,1)
    B.fill(M['rot'],'rot'); B.dots(dunkel,'tief',2.6,M['rot']); B.fill(M['weiss'],'creme'); B.dots(.8*dunkel,'grau',2.2,M['weiss'])
    B.fill(M['dach']|M['stein'],'tief'); B.dots(.9*sm((m-.06)/.5),'himmel',2.6,M['dach']|M['stein']); B.fill(M['glas'],'gelb')
    holz=M['holz']|M['holz2']; far=sm((YY-98)/40); e=np.ones((3,3),np.uint8); fuge=(cv2.dilate(M['holz'].astype(np.uint8),e)&cv2.dilate(M['holz2'].astype(np.uint8),e))>0
    B.fill(holz,'himmel'); B.dots(sm((.62-m)/.62),'tief',2.6,holz); B.dots(.8*sm((m-.42)/.4)*(1-.75*far),'creme',2.6,holz); B.fill(G(fuge,.9)>.33,'tief')
    B.fill(M['boot'],'grau'); B.dots(.10+.42*sm((.40-m)/.4)*(.35+.65*sm((YY-124)/18)),'tief',2.4,M['boot']); B.fill(M['bootinnen'],'himmel'); B.dots(.30+.65*sm((.55-m)/.5),'tief',2.4,M['bootinnen'])
    B.fill(M['bootkante'],'creme'); B.fill(G(cv2.morphologyEx(M['bootkante'].astype(np.uint8),cv2.MORPH_GRADIENT,np.ones((3,3),np.uint8))&(M['boot']|M['bootkante']),.8)>.5,'tief',.55)
    # Unten in Punkte auflösen
    a=np.where(YY<136,1,.95*(1-sm((YY-136)/24))); k=raster(a.astype(np.float32),4); k=np.where(YY<134,1,k)[...,None]; B.x=B.x*k+B.C['papier']*(1-k)
    return cv2.resize(B.x,(960,480),interpolation=cv2.INTER_AREA)
if __name__=='__main__':
    L,D=bild('light'),bild('dark'); cv2.imwrite('mangata-neu.png',np.hstack([L,np.full((480,20,3),128,np.float32),D])); cv2.imwrite('mangata-hell.png',L); cv2.imwrite('mangata-dunkel.png',D)

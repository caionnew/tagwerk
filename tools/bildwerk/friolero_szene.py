# Friolero als 3D-Szene: Strandstühle von hinten in der tiefen Sonne, zwei Leute unterm Sonnenschirm, eine in Daunenjacke. Ausgabe: ids.png (Flächen), licht.png (Licht auf mattem Weiß)
import bpy, math, random, sys, json, addon_utils
import numpy as np
from mathutils import Vector
from skimage.measure import marching_cubes
addon_utils.enable('cycles')
OUT='/tmp/bildwerk/friolero/'; W=int(sys.argv[1]) if len(sys.argv)>1 else 640; SPP=int(sys.argv[2]) if len(sys.argv)>2 else 32
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'
sc.render.resolution_x=W; sc.render.resolution_y=W//2; sc.view_settings.view_transform='Raw'
R=random.Random(7); MAT={}
def mat(n):
    if n not in MAT: MAT[n]=bpy.data.materials.new(n); MAT[n].use_nodes=True
    return MAT[n]
def obj(vs,fs,m,smooth=True):
    me=bpy.data.meshes.new('o'); me.from_pydata([tuple(map(float,v)) for v in vs],[],[tuple(map(int,f)) for f in fs]); me.update(); o=bpy.data.objects.new('o',me); sc.collection.objects.link(o)
    ms=m if isinstance(m,list) else [m]
    for k in ms: me.materials.append(mat(k))
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
# --- weiche Körper: Abstandsfunktionen auf einem Gitter, Oberfläche per Marching Cubes
def rausch(P,f,seed):
    r=np.random.default_rng(seed); s=0
    for _ in range(7): d=r.normal(size=3); d/=np.linalg.norm(d); s=s+np.sin((P@d)*f*r.uniform(.7,1.4)+r.uniform(0,6.3))
    return s/7
def kapsel(P,a,b,r0,r1=None,quer=None):
    a,b=np.array(a,float),np.array(b,float); r1=r0 if r1 is None else r1; d=b-a; h=np.clip(((P-a)@d)/(d@d),0,1); q=P-a-h[...,None]*d
    if quer is not None: q=q/np.array(quer)
    return np.sqrt((q**2).sum(-1))-(r0+(r1-r0)*h),h
def ell(P,c,r): q=(P-np.array(c))/np.array(r); k=np.sqrt((q**2).sum(-1)); return (k-1)*min(r)
def weich(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def koerper(f,lo,hi,m,at,rot,st=.008,farbe=None):
    ax=[np.arange(l,h,st) for l,h in zip(lo,hi)]; P=np.stack(np.meshgrid(*ax,indexing='ij'),-1); d=f(P); v,t,_,_=marching_cubes(d,0,spacing=(st,)*3); v=v+np.array(lo)
    c,s=math.cos(rot),math.sin(rot); w=np.stack([at[0]+v[:,0]*c-v[:,1]*s,at[1]+v[:,0]*s+v[:,1]*c,v[:,2]+(at[2] if len(at)>2 else 0)],1); o=obj(w,t[:,::-1],m)
    if farbe is not None: o.data.polygons.foreach_set('material_index',farbe(v[t].mean(1)).astype(int).tolist())
    return o
def rohr(pts,r,m,n=10,zu=False):
    p=[Vector(q) for q in pts]; vs=[]; fs=[]; N=len(p); u=None
    for i,q in enumerate(p):
        d=(p[(i+1)%N if zu else min(i+1,N-1)]-p[(i-1)%N if zu else max(i-1,0)]).normalized(); u=(Vector((0,0,1)) if abs(d.z)<.9 else Vector((1,0,0))) if u is None else u; u=(u-d*u.dot(d)).normalized(); v=d.cross(u)
        vs+=[q+u*r*math.cos(k*6.2832/n)+v*r*math.sin(k*6.2832/n) for k in range(n)]
    for i in range(N if zu else N-1):
        for k in range(n): j=(i+1)%N; fs.append((i*n+k,i*n+(k+1)%n,j*n+(k+1)%n,j*n+k))
    return obj(vs,fs,m)
def kurve(pts,n=8):
    p=[np.array(q,float) for q in pts]; p=[2*p[0]-p[1]]+p+[2*p[-1]-p[-2]]; o=[]
    for i in range(1,len(p)-2):
        for k in range(n): t=k/n; o.append(.5*(2*p[i]+(p[i+1]-p[i-1])*t+(2*p[i-1]-5*p[i]+4*p[i+1]-p[i+2])*t*t+(3*p[i]-p[i-1]-3*p[i+1]+p[i+2])*t**3))
    return o+[p[-2]]
VOR=lambda at,rot,d:(at[0]-d*math.sin(rot),at[1]+d*math.cos(rot))
def dreh(P,at,rot): c,s=math.cos(rot),math.sin(rot); return [(at[0]+x*c-y*s,at[1]+x*s+y*c,z+(at[2] if len(at)>2 else 0)) for x,y,z in P]
# --- niedriger Strandstuhl von hinten: Rohrrahmen, durchhängender Stoff in Bahnen. Blick geht nach +y, die Lehne steht hinten
def stuhl(at,rot,sf,bauch=.05):
    w=.285; T=lambda L:dreh(L,at,rot)
    for s in (-1,1):
        rohr(T(kurve([(s*w,.36,0),(s*w,.02,.20),(s*w,-.13,.36),(s*w*.99,-.27,.72),(s*w*.93,-.292,.775),(s*w*.8,-.298,.79)])),.0125,'rohr'); rohr(T(kurve([(s*(w+.03),-.36,0),(s*(w+.03),-.2,.2),(s*(w+.03),.0,.41),(s*(w+.03),.05,.43),(s*(w+.03),.3,.43),(s*(w+.03),.36,.39),(s*(w+.03),.37,0)])),.0125,'rohr')
        vs=[]; [vs.append((s*(w+.03)+a,b,c)) for b in (.0,.33) for a in (-.028,.028) for c in (.44,.465)]; obj(T(vs),[(0,1,3,2),(4,6,7,5),(0,2,6,4),(1,5,7,3),(1,3,7,5),(0,4,6,2)],'holz',False)
    rohr(T([(-w*.82,-.298,.79),(w*.82,-.298,.79)]),.0125,'rohr'); rohr(T([(-w-.03,-.36,.012),(w+.03,-.36,.012)]),.0125,'rohr')
    N,M=26,30; vs=[]; fs=[]; col=[]
    for j in range(M+1):
        t=j/M; z=.24+t*.535; y=-.045-(z-.24)*.46
        for i in range(N+1):
            u=2*i/N-1; b=(1-u*u)*(bauch*math.sin(math.pi*min(1,t*.9+.12))+.012); f=.006*math.sin(u*9+t*5)*(1-abs(u)); vs.append((u*w*.985,y-b-f,z-(1-u*u)*.012*(t>.97)))
    for j in range(M):
        for i in range(N): a=j*(N+1)+i; fs.append((a,a+1,a+N+2,a+N+1)); col.append(int((i*7//N)%2))
    o=obj(T(vs),fs,[sf,sf+'2']); o.data.polygons.foreach_set('material_index',col)
# --- Leute von hinten. Maße in Metern, Sitz bei z .24
def kopf(P,h,neig=0): return weich(ell(P,(neig,-.06,h),(.076,.098,.108)),ell(P,(neig,-.035,h-.055),(.062,.085,.075)),.03)
def mensch(at,rot,h=1.02,breit=.19,m=('haut','hemd'),armr=((.34,-.02,.50),(.33,.27,.485)),arml=((-.34,-.02,.50),(-.33,.27,.485)),neig=0,haar='kurz'):
    sh=h-.255
    def k(P):
        d,_=kapsel(P,(0,-.05,.34),(0,-.16,sh-.10),.135,.15,(1.12,.74,1)); s,_=kapsel(P,(-breit,-.165,sh-.028),(breit,-.165,sh-.028),.054); d=weich(d,s,.10); n,_=kapsel(P,(0,-.155,sh-.03),(neig*.8,-.09,h-.05),.055,.049); tr,_=kapsel(P,(-.11,-.165,sh+.0),(.11,-.165,sh+.0),.045); d=weich(d,tr,.06); d=weich(d,n,.05); d=weich(d,kopf(P,h,neig),.018)
        for a in (armr,arml):
            sg=1 if a[0][0]>0 else -1; o,_=kapsel(P,(sg*breit,-.16,sh-.035),a[0],.052,.040); u,_=kapsel(P,a[0],a[1],.040,.028); hd,_=kapsel(P,a[1],np.array(a[1])+(np.array(a[1])-np.array(a[0]))*.28,.036,.026,(1,1,.7)); d=weich(d,weich(weich(o,u,.02),hd,.02),.035)
        for s in (-1,1): d=weich(d,ell(P,(neig+s*.079,-.055,h-.02),(.012,.022,.032)),.006)
        return d
    koerper(k,(-.62,-.42,.2),(.62,.55,h+.16),[m[0],m[1]],at,rot,.009,lambda c:((c[:,2]<sh+.012-.5*np.maximum(0,np.abs(c[:,0])-.1)*0)&(np.abs(c[:,0])<breit+.075)&(c[:,2]<sh+.03-np.abs(c[:,0])*.05)&(c[:,2]>.0)&~((np.abs(c[:,0])>breit+.02)&(c[:,2]<sh-.13))))
    if haar=='kurz': koerper(lambda P:np.maximum(ell(P,(neig,-.066,h+.012),(.086,.106,.112))+.004*rausch(P,120,3),-(P[...,2]-(h-.05)-(P[...,1]+.06)*.7)),(neig-.12,-.2,h-.12),(neig+.12,.08,h+.16),'haar',at,rot,.005)
    if haar=='dutt': koerper(lambda P:weich(np.maximum(ell(P,(neig,-.066,h+.01),(.086,.108,.114))+.003*np.sin(P[...,0]*160),-(P[...,2]-(h-.06)-(P[...,1]+.06)*.7)),ell(P,(neig,-.165,h-.035),(.044,.036,.04))+.003*rausch(P,130,8),.012),(neig-.12,-.24,h-.12),(neig+.12,.08,h+.16),'haar',at,rot,.005)
def strohhut(at,rot,h,neig=0,r=.215):
    vs=[];fs=[];n=72; prof=[(0,.115),(.05,.112),(.082,.095),(.094,.05),(.097,.0),(.13,-.004),(.17,-.012),(r,-.03),(r-.002,-.035),(.17,-.018),(.098,-.006)]
    for a,(q,z) in enumerate(prof):
        for k in range(n): w=k*6.2832/n; x,y=q*math.cos(w),q*1.12*math.sin(w); zz=z+(.022*math.cos(2*w+.6)+.010*math.sin(3*w))*max(0,(q-.10)/.115); vs.append((neig+x,-.06+y-zz*.18,h+.055+zz+y*-.12))
    for a in range(len(prof)-1):
        for k in range(n): fs.append((a*n+k,a*n+(k+1)%n,(a+1)*n+(k+1)%n,(a+1)*n+k))
    o=obj(dreh(vs,at,rot),fs,['stroh','band']); o.data.polygons.foreach_set('material_index',[1 if i//n==3 else 0 for i in range(len(fs))])
# Die Frierende: Daunenjacke, Schal, Strickmütze mit Bommel, Becher
def frierende(at,rot,h=1.0):
    sh=h-.235
    def puff(s,l,t): q=np.abs(np.sin(np.pi*(s/l+.10*np.sin(s*23)))); return t*(q**.42)
    def jacke(P):
        r=rausch(P,26,5)*.009+rausch(P,70,6)*.005; d,hh=kapsel(P,(0,-.05,.30),(0,-.15,sh-.07),.185,.175,(1.18,.80,1)); d=d-puff(P[...,2]-.03,.105,.026); s,_=kapsel(P,(-.17,-.155,sh-.045),(.17,-.155,sh-.045),.088); d=weich(d,s,.07)
        for sg in (-1,1):
            A=np.array((sg*.205,-.15,sh-.065)); B=np.array((sg*.375,-.02,.545)) if sg>0 else np.array((-.375,.0,.515)); C=np.array((sg*.17,.25,.60)) if sg>0 else np.array((-.435,.17,.80)); o,ho=kapsel(P,A,B,.088,.080); o=o-puff(ho*np.linalg.norm(B-A)+.03,.112,.019); u,hu=kapsel(P,B,C,.076,.052); u=u-puff(hu*np.linalg.norm(C-B)+.055,.118,.017); d=weich(d,weich(o,u,.03),.022)
        return d-r
    koerper(jacke,(-.70,-.46,.12),(.62,.5,max(sh+.16,.95)),'jacke',at,rot,.007)
    def schal(P):
        d=9
        for z,a,b,k in ((sh+.045,.130,.132,.056),(sh+.112,.112,.120,.052)):
            w=np.arctan2(P[...,1]+.12,P[...,0]); q=np.sqrt((P[...,0]/a)**2+((P[...,1]+.12)/b)**2); zz=z+.012*np.sin(w+1.2)-.05*(P[...,1]+.12); d1=np.sqrt(((q-1)*.115)**2+((P[...,2]-zz)*.92)**2)-k-.006*np.sin(w*5+P[...,2]*50); d=np.minimum(d,d1) if np.ndim(d)==0 else weich(d,d1,.008)
        return d-.005*rausch(P,55,9)
    koerper(schal,(-.26,-.32,sh-.08),(.26,.1,sh+.2),'schal',at,rot,.006)
    # Becher in der linken Hand: Der Henkel zeigt nach außen zur Faust, der Becher zum Körper. Die Fingerspitzen kommen innen durch den Henkel,
    # der Daumen liegt oben auf dem Henkel und zeigt zum Becher
    n=36; vs=[];fs=[]; pr=[(0,.862),(.050,.862),(.055,.876),(.060,1.012),(.055,1.012),(.050,.89),(0,.89)]; hx,by=-.446,.205; bx=hx+.138
    for q,z in pr: vs+=[(bx+q*math.cos(k*6.2832/n),by+q*math.sin(k*6.2832/n),z) for k in range(n)]
    for a in range(len(pr)-1): fs+=[(a*n+k,a*n+(k+1)%n,(a+1)*n+(k+1)%n,(a+1)*n+k) for k in range(n)]
    obj(dreh(vs,at,rot),fs,'becher'); rohr(dreh(kurve([(bx-.052,by,.988),(bx-.095,by,.990),(hx+.006,by,.973),(hx,by,.935),(hx+.008,by,.900),(bx-.095,by,.884),(bx-.050,by,.888)],6),at,rot),.0095,'becher')
    def hand(P):
        d=9
        for k in range(4): f=ell(P,(hx+.006+.003*k,by-.012,.961-.0195*k),(.036-.002*k,.040,.0120)); d=f if k==0 else weich(d,f,.008)
        d=weich(d,ell(P,(hx-.012,by-.010,.932),(.030,.038,.044)),.012); d=weich(d,kapsel(P,(-.434,.172,.815),(hx-.010,by-.012,.910),.040,.033)[0],.018)
        d=weich(d,kapsel(P,(hx-.022,by-.022,.950),(hx-.004,by-.018,.992),.016,.0145)[0],.012)
        return weich(d,kapsel(P,(hx-.004,by-.018,.994),(hx+.048,by-.008,1.006),.0140,.0115)[0],.006)
    koerper(hand,(-.56,.06,.75),(-.32,.32,1.05),'hand',at,rot,.004)
    # Schalende über der Lehne, Fransen
    N=30; vs=[]; fs=[]; bahn=kurve([(-.17,sh+.10),(-.30,sh+.085),(-.40,.818),(-.442,.76),(-.440,.66),(-.425,.55),(-.415,.45)],5)
    for i in range(N+1):
        t=i/N; y,z=bahn[min(len(bahn)-1,round(t*(len(bahn)-1)))]; x0=.055+.02*math.sin(t*4)
        for k in range(9): u=k/8-.5; vs.append((x0+u*.12+.02*t,y-.014*math.cos(u*7+t*4)*min(1,t*3),z+.012*math.sin(u*3)))
    for i in range(N):
        for k in range(8): a=i*9+k; fs.append((a,a+1,a+10,a+9))
    o=obj(dreh(vs,at,rot),fs,'schal'); mo=o.modifiers.new('d','SOLIDIFY'); mo.thickness=.02
    for k in range(9): x,y,z=vs[N*9+k]; rohr(dreh(kurve([(x,y,z),(x+R.uniform(-.006,.006),y+.004,z-.03),(x+R.uniform(-.012,.012),y+.002,z-.06)],4),at,rot),.0042,'schal',6)
    def muetze(P):
        w=np.arctan2(P[...,1]+.06,P[...,0]); d=ell(P,(0,-.066,h+.028),(.099,.118,.128))-.0045*np.abs(np.sin(w*15))-.003*np.sin(P[...,2]*190)*0; b=np.maximum(ell(P,(0,-.066,h+.0),(.112,.130,.140)),np.abs(P[...,2]-(h+.012)+(P[...,1]+.06)*.12)-.034)-.005*np.abs(np.sin(w*17)); d=np.maximum(d,-(P[...,2]-(h-.01))); return weich(d,b,.012)
    koerper(muetze,(-.16,-.24,h-.06),(.16,.11,h+.2),'muetze',at,rot,.0045)
    koerper(lambda P:ell(P,(0,-.07,h+.195),(.056,.056,.052))+.011*rausch(P,150,2)+.007*rausch(P,300,4),(-.09,-.16,h+.11),(.09,.02,h+.28),'bommel',at,rot,.004)
    koerper(lambda P:kopf(P,h),(-.12,-.2,h-.16),(.12,.1,h+.13),'haut',at,rot,.008)
# --- Sonnenschirm: acht Bahnen, hängen zwischen den Streben durch, Volant
def schirm(at,neig,r=1.28,hz=2.12):
    n=96; ringe=14; vs=[]; fs=[]; col=[]
    def pkt(q,w,z): v=Vector((q*math.cos(w),q*math.sin(w),z)); v.rotate(__import__('mathutils').Euler(neig)); return (at[0]+v.x,at[1]+v.y,at[2]+hz+v.z)
    for i in range(ringe+1):
        f=i/ringe
        for k in range(n): w=k*6.2832/n; a=abs(math.sin(w*4)); q=r*f*(1-.035*a*f); vs.append(pkt(q,w,.42*(1-f**1.55)-.045*a*f*f))
    for g,(dz,dq) in enumerate(((-.10,.004),(-.135,.006))):
        for k in range(n): w=k*6.2832/n; a=abs(math.sin(w*4)); q=r*(1-.035*a)+dq; vs.append(pkt(q,w,-.045*a+dz-(.045*abs(math.sin(w*12)) if g else 0)+.012*math.sin(w*9)))
    for i in range(ringe+2):
        for k in range(n): fs.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k)); col.append(int(k*8//n)%2)
    o=obj(vs,fs,['schirm','schirm2']); o.data.polygons.foreach_set('material_index',col)
    rohr([pkt(0,0,.5),pkt(0,0,-hz-.1)],.021,'stange')
    for k in range(8): w=k*6.2832/8; rohr([pkt(0,0,.1),pkt(r*.55,w,.42*(1-.55**1.55)-.012)],.006,'stange',6); rohr([pkt(r*q,w,.42*(1-q**1.55)-.01) for q in (0,.25,.5,.75,1)],.006,'stange',6)
# --- Sand: flache Wellen, Spuren; vorn trocken, am Wasser glatt
def sand():
    nx,ny=300,200; X=np.linspace(-7,7,nx); Y=np.linspace(-4.2,4.6,ny); XX,YY=np.meshgrid(X,Y); P=np.stack([XX,YY,0*XX],-1); t=np.clip((3.4-YY)/2.4,0,1); Z=(.030*rausch(P,3.2,1)+.016*rausch(P,9,2)+.007*rausch(P,24,3))*t-.05*np.clip((YY-3.0)/1.6,0,1); r=np.random.default_rng(3)
    for _ in range(170): x,y=r.uniform(-5,5),r.uniform(-3.6,2.6); d=((XX-x)/.05)**2+((YY-y)/.10)**2; Z=Z-.022*np.exp(-d)+.010*np.exp(-(np.sqrt(d)-1.6)**2*3)
    vs=np.stack([XX,YY,Z],-1).reshape(-1,3); fs=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]; obj(vs,fs,'sand')
sand()
PA=(-1.44,.10); PB=(-.68,.24); PF=(.98,-.10)
stuhl(PA,.10,'stoff'); mensch(VOR(PA,.10,.085),.10,1.03,.195,arml=((-.36,-.02,.50),(-.33,.25,.485)),haar='kurz',neig=.012)
stuhl(PB,-.06,'stoff'); mensch(VOR(PB,-.06,.085),-.06,.985,.165,m=('haut','hemd2'),armr=((.35,.0,.52),(.40,.22,.72)),haar='dutt',neig=-.022); strohhut(VOR(PB,-.06,.085),-.06,.985,-.022)
stuhl(PF,.13,'stofff',.085); frierende(VOR(PF,.13,.10),.13,1.0)
# Glas mit Halm in ihrer Hand
g=dreh([(.415,.275,.70)],VOR(PB,-.06,.085),-.06)[0]; rohr([(g[0],g[1],g[2]),(g[0]+.004,g[1],g[2]+.07),(g[0]+.008,g[1],g[2]+.13)],.034,'glas',16); rohr([(g[0],g[1],g[2]+.05),(g[0]+.05,g[1],g[2]+.21)],.005,'stange',6)
schirm((-1.34,.66,0),(.07,-.10,.2))
wa=obj([(-900,3.55,-.035),(900,3.55,-.035),(900,4000,-.035),(-900,4000,-.035)],[(0,1,2,3)],'wasser',False)
# Kap in der Ferne
nk=160; vs=[]; fs=[]
for i in range(nk+1): x=210+i*3.6; e=i/nk; hh=54*(1-(1-e)**2.2)*(1+.10*math.sin(e*21)+.06*math.sin(e*47+1)+.03*math.sin(e*113)); vs+=[(x,1400,-3),(x,1400,hh)]
for i in range(nk): fs.append((2*i,2*i+2,2*i+3,2*i+1))
obj(vs,fs,'kap',False)
# --- Kamera
HZY=float(sys.argv[3]) if len(sys.argv)>3 else 84
cam=bpy.data.cameras.new('k'); co=bpy.data.objects.new('k',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(-.12,-4.15,.90); cam.sensor_width=36; cam.lens=39; co.rotation_euler=(math.radians(90),0,0); cam.shift_y=(HZY-80)/320; cam.clip_end=9000
names=sorted(MAT)
def flach(n,v):
    nt=MAT[n].node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(v,v,v,1); o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],o.inputs[0])
def welt(farbe=None,verlauf=None):
    w=bpy.data.worlds.get('w') or bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; nt.nodes.clear(); b=nt.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(farbe,)*3+(1,); o=nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(b.outputs[0],o.inputs[0])
def render(f,spp,rausfrei=False):
    sc.cycles.samples=spp; sc.cycles.use_denoising=rausfrei; s=sc.render.image_settings; s.file_format='PNG'; s.color_depth='16'; s.color_mode='RGB'; sc.render.filepath=OUT+f; bpy.ops.render.render(write_still=True)
json.dump({n:i+1 for i,n in enumerate(names)},open(OUT+'ids.json','w')); print(names)
welt(0); [flach(n,(i+1)/32) for i,n in enumerate(names)]; sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; render('ids.png',1)
STOFF={'stoff','stoff2','stofff','stofff2','schirm','schirm2','stroh'}
for n in names:
    nt=MAT[n].node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); d=nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.8,.8,.8,1)
    if n in STOFF: t=nt.nodes.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value=(.8,.8,.8,1); mi=nt.nodes.new('ShaderNodeMixShader'); mi.inputs[0].default_value=.45; nt.links.new(d.outputs[0],mi.inputs[1]); nt.links.new(t.outputs[0],mi.inputs[2]); nt.links.new(mi.outputs[0],o.inputs[0])
    else: nt.links.new(d.outputs[0],o.inputs[0])
flach('wasser',.35); flach('kap',0)
sc.cycles.pixel_filter_type='BLACKMAN_HARRIS'; sc.cycles.filter_width=1.5
L=bpy.data.lights.new('sonne','SUN'); L.energy=3.4; L.angle=math.radians(1.5); lo=bpy.data.objects.new('sonne',L); sc.collection.objects.link(lo); d=Vector((.09,1,.27)).normalized(); lo.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
# Himmel hinter der Kamera schwach, vorn (zur Sonne) hell
A=bpy.data.lights.new('h','AREA'); A.shape='RECTANGLE'; A.size=16; A.size_y=7; A.energy=520; ao=bpy.data.objects.new('h',A); ao.location=(.5,9,4.6); ao.rotation_euler=(Vector((.5,9,4.6))-Vector((0,0,.6))).to_track_quat('Z','Y').to_euler(); sc.collection.objects.link(ao); ao.visible_camera=False
welt(.10); render('licht.png',SPP,True)

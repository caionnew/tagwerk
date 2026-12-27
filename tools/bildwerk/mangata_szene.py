# Mångata als 3D-Szene: Steg, Kahn, Haus, Fichten, Schären. Ausgabe: ids.png (Flächen), mond.png (Mondlicht), licht.png (Fensterlicht)
import bpy, math, random, sys, addon_utils
from mathutils import Vector, noise
addon_utils.enable('cycles')
HZY=76; OUT='/tmp/bildwerk/'; W=int(sys.argv[1]) if len(sys.argv)>1 else 640; SPP=int(sys.argv[2]) if len(sys.argv)>2 else 32
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=SPP
sc.render.resolution_x=W; sc.render.resolution_y=W//2; sc.view_settings.view_transform='Standard'
R=random.Random(4)
MAT={}
def mat(name):
    if name not in MAT:
        m=bpy.data.materials.new(name); m.use_nodes=True; MAT[name]=m
    return MAT[name]
def obj(name,vs,fs,m,smooth=False):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in vs],[],fs); me.validate(); me.update()
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); me.materials.append(mat(m))
    if smooth:
        for p in me.polygons: p.use_smooth=True
    return o
def box(x0,x1,y0,y1,z0,z1,m,rot=0,at=(0,0)):
    c,s=math.cos(rot),math.sin(rot); P=[]
    for z in (z0,z1):
        for x,y in ((x0,y0),(x1,y0),(x1,y1),(x0,y1)): P.append((at[0]+x*c-y*s,at[1]+x*s+y*c,z))
    return obj('b',P,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
# --- Schären: flache Felsrücken
def rock(cx,cy,rx,ry,h,seed,m='fels'):
    n=90; vs=[]; fs=[]
    for i in range(n+1):
        for j in range(n+1):
            u,v=2*i/n-1,2*j/n-1; d=math.hypot(u,v)
            q=noise.noise(Vector((u*1.7+seed,v*1.7,seed)))*0.45+noise.noise(Vector((u*4+seed,v*4,1)))*0.13
            z=h*(max(0,1-d**2.2)**0.8*(1+q))-0.25*max(0,d-.9)*8
            vs.append((cx+u*rx,cy+v*ry,z-0.04))
    for i in range(n):
        for j in range(n): a=i*(n+1)+j; fs.append((a,a+n+1,a+n+2,a+1))
    return obj('fels',vs,fs,m,True), lambda x,y:max(0,h*(max(0,1-math.hypot((x-cx)/rx,(y-cy)/ry)**2.2)**0.8*(1+noise.noise(Vector(((x-cx)/rx*1.7+seed,(y-cy)/ry*1.7,seed)))*0.45))-0.04)
def fir(x,y,z,h):
    vs=[];fs=[];tiers=int(9+h*1.1);r0=h*0.17
    for t in range(tiers):
        f=t/(tiers-1); zz=z+h*(0.10+0.86*f); rr=r0*(1-f)**0.85+0.05*h*0.2; drop=h*0.085*(1-0.5*f); nb=13
        a0=R.random()*6.28; top=len(vs); vs.append((x,y,zz+h*0.06))
        for b in range(nb*2):
            a=a0+b*math.pi/nb; k=rr*(R.uniform(.82,1.2) if b%2==0 else R.uniform(.42,.6)); vs.append((x+k*math.cos(a),y+k*math.sin(a),zz-(drop if b%2==0 else drop*.35)))
        for b in range(nb*2): fs.append((top,top+1+b,top+1+(b+1)%(nb*2)))
    obj('fichte',vs,fs,'wald'); box(-.012*h,.012*h,-.012*h,.012*h,z-.3,z+h*.2,'wald',0,(x,y))
r1,h1=rock(-15.5,30,13.5,7,1.9,3.1); r2,h2=rock(27.5,46,11.5,6,1.7,8.4); r3,h3=rock(-46,95,34,9,3.0,5.2); r4,h4=rock(64,120,34,9,2.6,1.2)
for x,y,h in [(-27,31,8.2),(-25,33.5,9.6),(-23.2,30.6,7.2),(-21.6,34,9.9),(-19.9,31.8,7.6),(-18.4,34.4,8.6),(-10.6,33.2,6.6),(-9.2,32,4.6),(-29,33,9),(-7.6,31.6,3.0),(-20.9,29.2,3.2)]: fir(x,y,h1(x,y)-.1,h)
for x,y,h in [(21,46,3.6),(22.6,47,5.4),(24.4,46,7.8),(26.4,47.5,9.8),(28.4,46,7.4),(30.2,47,9.0),(32,46,8.0)]: fir(x,y,h2(x,y)-.1,h)
for i in range(46): x=-74+i*1.35+R.random(); fir(x,95+R.random()*4,h3(x,96)-.2,R.uniform(4.5,8.5))
for i in range(36): x=36+i*1.5+R.random(); fir(x,120+R.random()*4,h4(x,121)-.2,R.uniform(5,9))
# --- Haus: Falunrot, weiße Ecken, Veranda, Schornstein
def haus(cx,cy,z,rot):
    w,d,hh,g=2.7,1.9,2.25,1.75; A=(cx,cy)
    def P(x,y,zz): c,s=math.cos(rot),math.sin(rot); return (cx+x*c-y*s,cy+x*s+y*c,z+zz)
    box(-w-.05,w+.05,-d-.05,d+.05,z-1,z+.25,'fels',rot,A)
    obj('wand',[P(-w,-d,.2),P(w,-d,.2),P(w,d,.2),P(-w,d,.2),P(-w,-d,hh),P(w,-d,hh),P(w,d,hh),P(-w,d,hh),P(-w,0,hh+g),P(w,0,hh+g)],[(0,1,5,4),(2,3,7,6),(1,2,6,9,5),(3,0,4,8,7)],'rot')
    e=.38; o=.28; k=g/d
    for s in (-1,1):
        a=[P(-w-o,0,hh+g+.1),P(w+o,0,hh+g+.1),P(w+o,s*(d+e),hh-k*e+.1),P(-w-o,s*(d+e),hh-k*e+.1)]; b=[(q[0],q[1],q[2]+.16) for q in a]
        obj('dach',a+b,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],'dach')
    for x in (-w,w):
        for y in (-d,d): box(x-.11,x+.11,y-.11,y+.11,z+.2,z+hh,'weiss',rot,A)
        # Giebelbretter
        for s in (-1,1): obj('brett',[P(x*1.055,0,hh+g+.08),P(x*1.055,s*(d+e),hh-k*e+.08),P(x*1.055,s*(d+e),hh-k*e-.14),P(x*1.055,0,hh+g-.16)],[(0,1,2,3)],'weiss')
    def fen(x,y,zz,ww,hz,face):
        if face=='v':
            box(x-ww-.1,x+ww+.1,y-.06,y,z+zz-.1,z+zz+hz+.1,'weiss',rot,A)
            for i in (0,1):
                for j in (0,1): box(x-ww+i*ww+.03,x-ww+(i+1)*ww-.03,y-.09,y-.05,z+zz+j*hz/2+.03,z+zz+(j+1)*hz/2-.03,'glas',rot,A)
        else:
            box(x,x+.06,y-ww-.1,y+ww+.1,z+zz-.1,z+zz+hz+.1,'weiss',rot,A)
            for i in (0,1):
                for j in (0,1): box(x+.05,x+.09,y-ww+i*ww+.03,y-ww+(i+1)*ww-.03,z+zz+j*hz/2+.03,z+zz+(j+1)*hz/2-.03,'glas',rot,A)
    fen(-1.55,-d,.95,.42,.95,'v'); fen(1.55,-d,.95,.42,.95,'v'); fen(w,0,1.0,.42,.95,'g'); fen(w,0,2.6,.28,.5,'g')
    box(-.42,.42,-d-.07,-d,z+.2,z+1.95,'weiss',rot,A); box(-.33,.33,-d-.1,-d-.05,z+.25,z+1.85,'dach',rot,A)
    # Veranda
    box(-1.0,1.0,-d-1.1,-d,z+.02,z+.18,'holz',rot,A)
    for x in (-.92,.92): box(x-.05,x+.05,-d-1.05,-d-.95,z+.1,z+2.05,'weiss',rot,A)
    a=[P(-1.15,-d,2.45),P(1.15,-d,2.45),P(1.15,-d-1.25,2.0),P(-1.15,-d-1.25,2.0)]; b=[(q[0],q[1],q[2]+.1) for q in a]; obj('vd',a+b,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],'dach')
    box(-1.2,-.7,-.3,.2,z+hh+.9,z+hh+g+.75,'stein',rot,A); box(-1.27,-.63,-.37,.27,z+hh+g+.7,z+hh+g+.85,'stein',rot,A)
    return P
HZ=h1(-14.2,28.6); PH=haus(-14.2,28.6,HZ+.05,math.radians(-24))
# --- Steg: läuft vom Betrachter aufs Mondlicht zu
JX,JD=1.15,math.radians(-7.5)
def J(x,y): c,s=math.cos(JD),math.sin(JD); return (JX+x*c-y*s,-6+x*s+y*c)
y=-3.5; pk=0
while y<12.6:
    w=R.uniform(.27,.31); e=R.uniform(-.05,.05); a=[J(-.95+e,y),J(.95+e*.6,y),J(.95+e*.6,y+w),J(-.95+e,y+w)]; t=R.uniform(-.012,.012)
    obj('planke',[(q[0],q[1],.62+t) for q in a]+[(q[0],q[1],.69+t) for q in a],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'holz' if pk%2 else 'holz2'); pk+=1; y+=w+.035
for s in (-.78,.78):
    a=[J(s-.07,-3.5),J(s+.07,-3.5),J(s+.07,12.6),J(s-.07,12.6)]; obj('balken',[(q[0],q[1],.42) for q in a]+[(q[0],q[1],.61) for q in a],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'holz')
def pfahl(x,y,r,z1,m='holz'):
    q=J(x,y); n=14; vs=[(q[0]+r*math.cos(i*6.2832/n),q[1]+r*math.sin(i*6.2832/n),z) for z in (-1,z1) for i in range(n)]; obj('pf',vs,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]+[tuple(range(n,2*n))],m)
for yy in (2.2,5.6,9.0,12.4):
    for s in (-1.04,1.04): pfahl(s,yy,.095,1.0 if yy>12 else .74)
# --- Kahn (eka): spitzer Bug, breiter Spiegel, Duchten, Ruder eingelegt
def boot(cx,cy,rot,L=4.3,B=.78,H=.62):
    N,M=28,11; c,s=math.cos(rot),math.sin(rot)
    T=lambda x,y,z:(cx+x*c-y*s,cy+x*s+y*c,z)
    def half(f): return B*(1-max(0,(f-.42)/.58)**2.3)*(.80+.20*min(1,f/.35))
    def sheer(f): return H*(.92+.10*(1-f)**2+.42*max(0,f-.35)**1.8)
    def keel(f): return -.10+.30*max(0,(f-.72)/.28)**2.0
    def hull(inn,m):
        vs=[];fs=[]
        for i in range(N+1):
            f=i/N; b=max(.012,half(f)-inn); k=keel(f)+inn*1.2; zt=sheer(f)
            for j in range(M+1):
                u=2*j/M-1; a=abs(u); yy=math.copysign(b*min(1,(a**.62)),u) if a>0 else 0; zz=k+(zt-k)*a**2.4; vs.append(T(f*L-L/2,yy,zz))
        for i in range(N):
            for j in range(M): q=i*(M+1)+j; fs.append((q,q+M+1,q+M+2,q+1))
        return obj('rumpf',vs,fs,m,True)
    hull(0,'boot'); hull(.045,'bootinnen')
    b0=[T(-L/2,half(0)*math.copysign(min(1,abs(2*j/M-1)**.62),2*j/M-1),keel(0)+(sheer(0)-keel(0))*abs(2*j/M-1)**2.4) for j in range(M+1)]; obj('spiegel',b0,[tuple(range(M+1))],'boot')
    # Dollbord
    for sg in (-1,1):
        vs=[];fs=[]
        for i in range(N+1):
            f=i/N; h=max(.0,half(f)); z=sheer(f); vs+= [T(f*L-L/2,sg*(h+.035),z-.02),T(f*L-L/2,sg*(h+.035),z+.045),T(f*L-L/2,sg*max(0,h-.075),z+.045),T(f*L-L/2,sg*max(0,h-.075),z-.02)]
        for i in range(N):
            for k in range(4): a=i*4+k; bb=i*4+(k+1)%4; fs.append((a,bb,bb+4,a+4))
        obj('dollbord',vs,fs,'bootkante')
    for f in (.10,.40,.68):
        h=half(f)-.03; z=sheer(f)-.17; x=f*L-L/2; a=[T(x-.13,-h,z),T(x+.13,-h,z),T(x+.13,h,z),T(x-.13,h,z)]; obj('ducht',a+[(q[0],q[1],q[2]+.045) for q in a],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],'bootkante')
    # Ruder: liegen auf den Duchten, Blatt nach hinten über den Spiegel hinaus
    for sg,dy in ((-1,.20),(1,.17)):
        p0=Vector(T(1.25,sg*dy*.6,.66)); p1=Vector(T(-2.75,sg*dy*1.5,.74)); d=(p1-p0).normalized(); u=d.cross(Vector((0,0,1))).normalized(); v=u.cross(d); n=8
        vs=[tuple(p+u*.028*math.cos(i*6.2832/n)+v*.028*math.sin(i*6.2832/n)) for p in (p0,p1) for i in range(n)]; obj('ruder',vs,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],'bootkante')
        q0=p1-d*.75; obj('blatt',[tuple(q0+u*.03+v*.01),tuple(q0-u*.03+v*.01),tuple(p1-u*.085+v*.01),tuple(p1+d*.05-u*.07+v*.01),tuple(p1+d*.05+u*.07+v*.01),tuple(p1+u*.085+v*.01)],[(0,1,2,3,4,5)],'bootkante')
    return T
BT=boot(-2.75,4.3,math.radians(64),4.6,.86,.66)
# Leine vom Bug zum Pfahl
bug=Vector(BT(2.15,0,.86)); pf=J(-1.04,9.0); pf=Vector((pf[0],pf[1],.72)); vs=[];n=6
for i in range(17):
    f=i/16; p=bug.lerp(pf,f)-Vector((0,0,.32*math.sin(math.pi*f))); vs+=[tuple(p+Vector((.018*math.cos(k*6.2832/n),0,.018*math.sin(k*6.2832/n)))) for k in range(n)]
obj('leine',vs,[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(16) for k in range(n)],'bootkante')
# --- Wasser
wa=obj('wasser',[(-400,-20,0),(400,-20,0),(400,900,0),(-400,900,0)],[(0,1,2,3)],'wasser')
# --- Kamera: Horizont auf y=89 von 160
cam=bpy.data.cameras.new('k'); co=bpy.data.objects.new('k',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(0,-9.6,3.1); cam.sensor_width=36; cam.lens=30; co.rotation_euler=(math.radians(90),0,0); cam.shift_y=(HZY-80)/320; cam.clip_end=2000
# --- Durchgänge
def flach(name,rgb):
    m=MAT[name]; nt=m.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*rgb,1); o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],o.inputs[0])
names=sorted(MAT); print(names)
def welt(v):
    w=bpy.data.worlds.get('w') or bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; nt.nodes.clear(); b=nt.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(v,v,v,1); o=nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(b.outputs[0],o.inputs[0])
def render(f,spp):
    sc.cycles.samples=spp; sc.cycles.use_denoising=False; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_depth='16'; sc.render.image_settings.color_mode='RGB'; sc.render.filepath=OUT+f; bpy.ops.render.render(write_still=True)
sc.view_settings.view_transform='Raw'
# 1 Kennzahlen je Fläche, jede Farbe ein Grauwert; Wasser spiegelt sie (eigener Durchgang)
col={n:(i+1)/20 for i,n in enumerate(names)}
import json; json.dump({n:round(col[n]*20) for n in names},open(OUT+'ids.json','w'))
welt(0)
for n in names: flach(n,(col[n],)*3)
sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; render('ids.png',1)
# Spiegelung: Wasser als leicht bewegter Spiegel
m=MAT['wasser']; nt=m.node_tree; nt.nodes.clear(); g=nt.nodes.new('ShaderNodeBsdfGlossy'); g.inputs['Color'].default_value=(1,1,1,1); g.inputs['Roughness'].default_value=0; o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(g.outputs[0],o.inputs[0])
tx=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.55,1.5,1); no=nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=1.0; no.inputs['Detail'].default_value=2; bu=nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.10; bu.inputs['Distance'].default_value=.5
nt.links.new(tx.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],no.inputs['Vector']); nt.links.new(no.outputs['Fac' if 'Fac' in no.outputs else 0],bu.inputs['Height']); nt.links.new(bu.outputs[0],g.inputs['Normal'])
render('spiegel.png',1)
# Mondstraße: helle Scheibe, im bewegten Wasser gespiegelt
md=Vector((204-160,0,0)); 
def scheibe():
    D=900; px=D*36/30/320; me=bpy.data.meshes.new('m'); cx,cz,rr=(204-160)*px,(HZY-36)*px+3.1,24*px; n=64
    me.from_pydata([(cx+rr*math.cos(i*6.2832/n),D-9.6,cz+rr*math.sin(i*6.2832/n)) for i in range(n)],[],[tuple(range(n))]); o=bpy.data.objects.new('m',me); sc.collection.objects.link(o); me.materials.append(mat('mondscheibe')); flach('mondscheibe',(1,1,1)); return o
mo=scheibe(); cam.clip_end=5000
for n in names:
    if n!='wasser': flach(n,(0,0,0))
bu.inputs['Strength'].default_value=.55; mp.inputs['Scale'].default_value=(.5,1.25,1); no.inputs['Detail'].default_value=3
sc.cycles.pixel_filter_type='BLACKMAN_HARRIS'; sc.cycles.filter_width=1.2; render('strasse.png',48)
bpy.data.objects.remove(mo)
# 2 Licht auf mattem Weiß
def weiss(n):
    m=MAT[n]; nt=m.node_tree; nt.nodes.clear(); d=nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.8,.8,.8,1); o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(d.outputs[0],o.inputs[0])
for n in names: weiss(n)
flach('wasser',(0,0,0)); flach('glas',(0,0,0))
sc.cycles.pixel_filter_type='BLACKMAN_HARRIS'; sc.cycles.filter_width=1.5
L=bpy.data.lights.new('mond','SUN'); L.energy=3.2; L.angle=math.radians(1.2); lo=bpy.data.objects.new('mond',L); sc.collection.objects.link(lo); d=Vector((.17,1,.40)).normalized(); lo.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
welt(.16); render('mond.png',SPP)
welt(0); L.energy=0
for p,e in (((-1.55,-2.6,1.4),26),((1.55,-2.6,1.4),26),((3.4,0,1.5),22)):
    a=bpy.data.lights.new('f','POINT'); a.energy=e*5; a.shadow_soft_size=.3; ao=bpy.data.objects.new('f',a); ao.location=PH(*p); sc.collection.objects.link(ao)
render('licht.png',SPP)

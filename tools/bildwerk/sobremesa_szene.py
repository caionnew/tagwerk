# Sobremesa als 3D-Szene: Lokal nach Feierabend, Stühle auf den Tischen, eine Lampe. Die Leute kommen aus Bildern (sobremesa_figur.py), hier werfen sie nur Schatten
import bpy, math, sys, json, addon_utils
import numpy as np
from mathutils import Vector
addon_utils.enable('cycles')
OUT='/tmp/bildwerk/sobremesa/'; W=int(sys.argv[1]) if len(sys.argv)>1 else 640; SPP=int(sys.argv[2]) if len(sys.argv)>2 else 32
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'
sc.render.resolution_x=W; sc.render.resolution_y=W//2; sc.view_settings.view_transform='Raw'
MAT={}
def mat(n):
    if n not in MAT: MAT[n]=bpy.data.materials.new(n); MAT[n].use_nodes=True
    return MAT[n]
def obj(vs,fs,m,glatt=False):
    me=bpy.data.meshes.new('o'); me.from_pydata([tuple(map(float,v)) for v in vs],[],fs); me.update(); o=bpy.data.objects.new('o',me); sc.collection.objects.link(o); me.materials.append(mat(m))
    if glatt: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def quader(x0,x1,y0,y1,z0,z1,m,T=lambda v:v): return obj([T((x,y,z)) for x in (x0,x1) for y in (y0,y1) for z in (z0,z1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m)
def kurve(pts,n=8):
    p=[np.array(q,float) for q in pts]; p=[2*p[0]-p[1]]+p+[2*p[-1]-p[-2]]; o=[]
    for i in range(1,len(p)-2):
        for k in range(n): t=k/n; o.append(.5*(2*p[i]+(p[i+1]-p[i-1])*t+(2*p[i-1]-5*p[i]+4*p[i+1]-p[i+2])*t*t+(3*p[i]-p[i-1]-3*p[i+1]+p[i+2])*t**3))
    return o+[p[-2]]
def rohr(pts,r,m,T=lambda v:v,n=10,zu=False):
    p=[Vector(T(tuple(q))) for q in pts]; N=len(p); vs=[]; fs=[]; u=None; r=r if hasattr(r,'__len__') else [r]*N
    for i,q in enumerate(p):
        d=(p[(i+1)%N if zu else min(i+1,N-1)]-p[(i-1)%N if zu else max(i-1,0)]).normalized(); u=(Vector((0,0,1)) if abs(d.z)<.9 else Vector((1,0,0))) if u is None else u; u=(u-d*u.dot(d)).normalized(); v=d.cross(u)
        vs+=[q+u*r[i]*math.cos(k*6.2832/n)+v*r[i]*math.sin(k*6.2832/n) for k in range(n)]
    for i in range(N if zu else N-1):
        for k in range(n): j=(i+1)%N; fs.append((i*n+k,i*n+(k+1)%n,j*n+(k+1)%n,j*n+k))
    return obj(vs,fs,m,True)
def dreher(prof,at,m,n=48):
    vs=[(at[0]+r*math.cos(k*6.2832/n),at[1]+r*math.sin(k*6.2832/n),at[2]+z) for r,z in prof for k in range(n)]; return obj(vs,[(a*n+k,a*n+(k+1)%n,(a+1)*n+(k+1)%n,(a+1)*n+k) for a in range(len(prof)-1) for k in range(n)],m,True)
# Bistrostuhl aus gebogenem Holz: Sitz bei .46, Lehne nach -y. T setzt ihn, auch kopfüber
def stuhl(T):
    n=28; vs=[T((.205*math.cos(k*6.2832/n),.205*math.sin(k*6.2832/n),z)) for z in (.445,.475) for k in range(n)]; obj(vs,[tuple(range(n)),tuple(range(n,2*n))]+[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)],'stuhl')
    for s in (-1,1): rohr(kurve([(s*.15,.15,.45),(s*.165,.18,.25),(s*.185,.215,0)],5),[.016-.0004*i for i in range(11)],'stuhl',T)
    rohr(kurve([(-.205,-.20,0),(-.18,-.185,.25),(-.17,-.17,.46),(-.185,-.215,.70),(-.13,-.25,.87),(0,-.262,.92),(.13,-.25,.87),(.185,-.215,.70),(.17,-.17,.46),(.18,-.185,.25),(.205,-.20,0)]),.0145,'stuhl',T)
    rohr(kurve([(-.105,-.19,.46),(-.115,-.22,.66),(-.07,-.24,.79),(0,-.248,.82),(.07,-.24,.79),(.115,-.22,.66),(.105,-.19,.46)]),.010,'stuhl',T)
    rohr([(.155*math.cos(k*6.2832/24),.155*math.sin(k*6.2832/24),.24) for k in range(24)],.009,'stuhl',T,8,True)
def tisch(x,y,rot,wer=(0,1,2)):
    c,s=math.cos(rot),math.sin(rot); T=lambda v:(x+v[0]*c-v[1]*s,y+v[0]*s+v[1]*c,v[2]); quader(-.38,.38,-.38,.38,.715,.75,'tisch',T)
    for a in (-.33,.33):
        for b in (-.33,.33): rohr([(a,b,.72),(a*1.04,b*1.04,0)],[.024,.017],'tisch',T)
    quader(-.34,.34,-.34,-.32,.64,.715,'tisch',T); quader(-.34,.34,.32,.34,.64,.715,'tisch',T); quader(-.34,-.32,-.34,.34,.64,.715,'tisch',T); quader(.32,.34,-.34,.34,.64,.715,'tisch',T)
    # Stühle kopfüber, Sitz auf der Platte, Lehne hängt außen herunter. w: Seite, an der die Lehne hängt
    for w in wer:
        dw=w*1.5708+(.12 if w%2 else -.08); cw,sw=math.cos(dw),math.sin(dw)
        def K(v,cw=cw,sw=sw): a,b,z=-v[0],v[1]-.205,.75+.476-v[2]; return T((a*cw-b*sw,a*sw+b*cw,z))
        stuhl(K)
ort=lambda x,D:((x-160)/308*D,D)
tisch(*ort(19,5.6),.10,(1,3)); tisch(*ort(212,6.7),-.10,(1,3)); tisch(*ort(300,6.0),.16,(1,3))
# Raum: Boden, Rückwand mit Fliesensockel, Fenster zur Nacht
YW=8.0; quader(-9,9,-1,YW,-.02,0,'boden'); quader(-9,9,YW,YW+.1,.74,4,'wand'); quader(-9,9,YW-.02,YW+.1,0,.68,'fliesen'); quader(-9,9,YW-.05,YW+.1,0.68,.74,'leiste')
fx,_=ort(262,YW); quader(fx-.62,fx+.62,YW-.012,YW,1.42,2.72,'nacht')
for a,b,c,d in ((-.68,-.60,1.36,2.78),(.60,.68,1.36,2.78),(-.02,.02,1.42,2.72)): quader(fx+a,fx+b,YW-.06,YW,c,d,'rahmen')
for c,d in ((1.34,1.42),(2.72,2.79),(2.16,2.20)): quader(fx-.68,fx+.68,YW-.06,YW,c,d,'rahmen')
# Lampe über dem Tisch der vier
lx,ly=ort(118,4.55); LZ=1.86; dreher([(.026,.25),(.034,.20)]+[(float(a),float(b)) for a,b in kurve([(.045,.188),(.10,.168),(.16,.125),(.205,.065),(.236,0)],5)]+[(.230,0),(.199,.064),(.155,.12),(.10,.158),(0,.17)],(lx,ly,LZ),'lampe'); rohr([(lx,ly,LZ+.24),(lx,ly,4)],.007,'kabel',n=6); dreher([(0,.075),(.045,.06),(.058,.02),(.045,-.02),(0,-.036)],(lx,ly,LZ+.03),'birne',24)
# Schattenwerfer: Tisch, vier Leute, Kellner; die Kamera sieht sie nicht
vor=set(sc.collection.objects); tx,ty=lx,4.75; quader(tx-.62,tx+.62,ty-.36,ty+.36,.50,.76,'boden')
for a,b in ((-.56,-.3),(.56,-.3),(-.56,.3),(.56,.3)): rohr([(tx+a,ty+b,.7),(tx+a,ty+b,0)],.025,'boden')
for a,b in ((-.95,0),(.95,0),(-.28,.62),(.3,.62)): dreher([(0,1.32),(.10,1.24),(.09,1.08),(.21,.98),(.20,.5),(.24,.42),(.10,.1),(.0,0)],(tx+a,ty+b,0),'boden',20)
kx,ky=ort(252,5.66); dreher([(0,1.78),(.10,1.7),(.08,1.52),(.22,1.42),(.18,.95),(.17,.4),(.10,.05),(0,0)],(kx,ky,0),'boden',20)
for o in set(sc.collection.objects)-vor: o.visible_camera=False
cam=bpy.data.cameras.new('k'); co=bpy.data.objects.new('k',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(0,0,1.2); cam.sensor_width=36; cam.lens=36*308/320; co.rotation_euler=(math.radians(90),0,0); cam.shift_y=(66-80)/320; cam.clip_end=100
names=sorted(MAT)
def flach(n,v):
    nt=MAT[n].node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(v,v,v,1); o=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],o.inputs[0])
def welt(f):
    w=bpy.data.worlds.get('w') or bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; nt.nodes.clear(); b=nt.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(f,f,f,1); o=nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(b.outputs[0],o.inputs[0])
def render(f,spp,rausch=False):
    sc.cycles.samples=spp; sc.cycles.use_denoising=rausch; s=sc.render.image_settings; s.file_format='PNG'; s.color_depth='16'; s.color_mode='RGB'; sc.render.filepath=OUT+f; bpy.ops.render.render(write_still=True)
json.dump({n:i+1 for i,n in enumerate(names)},open(OUT+'ids.json','w')); print(names)
welt(0); [flach(n,(i+1)/32) for i,n in enumerate(names)]; sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; render('ids.png',1)
for n in names:
    nt=MAT[n].node_tree; nt.nodes.clear(); o=nt.nodes.new('ShaderNodeOutputMaterial'); d=nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.8,.8,.8,1); nt.links.new(d.outputs[0],o.inputs[0])
flach('nacht',0); flach('birne',1)
sc.cycles.pixel_filter_type='BLACKMAN_HARRIS'; sc.cycles.filter_width=1.5
L=bpy.data.lights.new('l','POINT'); L.energy=95; L.shadow_soft_size=.05; lo=bpy.data.objects.new('l',L); lo.location=(lx,ly,LZ-.05); sc.collection.objects.link(lo)
welt(.018); render('licht.png',SPP,True)

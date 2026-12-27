# Fika als gewöhnliches farbiges Bild (keine Kennzahlen): Prüfstein für den automatischen Druck
import bpy,math,random,sys,addon_utils
from mathutils import Vector
addon_utils.enable('cycles'); bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.samples=int(sys.argv[2]); sc.cycles.use_denoising=False; W=int(sys.argv[1]); sc.render.resolution_x=W; sc.render.resolution_y=W//2; sc.view_settings.view_transform='Standard'; R=random.Random(3)
def mat(n,c,rough=.6,emi=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*[int(c[i:i+2],16)/255 for i in (1,3,5)],1); b.inputs['Base Color'].default_value=tuple([v**2.2 for v in b.inputs['Base Color'].default_value[:3]])+(1,); b.inputs['Roughness'].default_value=rough; return m
WE=mat('w','#FFF6E0',.25); BL=mat('b','#2F74B5',.3); KA=mat('k','#3E2318',.1); TE=mat('t','#D8923C',.6); ZI=mat('z','#7A4526',.6); TI=mat('ti','#E9A52B',.7); RO=mat('r','#CC4335',.25); DU=mat('d','#1C2742',.4); GR=mat('g','#4C8257',.6)
def obj(vs,fs,m,sm=True,at=(0,0,0)):
    me=bpy.data.meshes.new('o'); me.from_pydata([tuple(v) for v in vs],[],fs); me.validate(); o=bpy.data.objects.new('o',me); sc.collection.objects.link(o); me.materials.append(m); o.location=at
    if sm:
        for p in me.polygons: p.use_smooth=True
    return o
def dreh(pr,m,at,n=96):
    vs=[(r*math.cos(i*6.28318/n),r*math.sin(i*6.28318/n),z) for r,z in pr for i in range(n)]; k=len(pr)
    return obj(vs,[(a*n+i,a*n+(i+1)%n,(a+1)*n+(i+1)%n,(a+1)*n+i) for a in range(k-1) for i in range(n)],m,True,at)
def rohr(pts,r,m,at=(0,0,0),n=14,fl=1):
    P=[Vector(p) for p in pts]; vs=[]
    for i,p in enumerate(P):
        d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized(); u=d.cross(Vector((0,0,1)));u=u.normalized() if u.length>1e-3 else Vector((1,0,0)); v=u.cross(d); rr=r(i/(len(P)-1)) if callable(r) else r
        vs+=[p+u*rr*math.cos(k*6.28318/n)+v*rr*fl*math.sin(k*6.28318/n) for k in range(n)]
    return obj(vs,[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(P)-1) for k in range(n)]+[tuple(range(n)),tuple(range((len(P)-1)*n,len(P)*n))],m,True,at)
obj([(-60,-30,0),(60,-30,0),(60,60,0),(-60,60,0)],[(0,1,2,3)],TI,False)
def tasse(x,y,a):
    dreh([(0,.10),(1.9,.10),(2.9,.32),(3.15,.50),(3.2,.44),(2.9,.24),(1.9,.02),(0,.02)],WE,(x,y,0)); dreh([(2.86,.335),(3.06,.455)],BL,(x,y,.012))
    dreh([(0,.14),(1.0,.14),(1.05,.30),(1.55,.75),(1.86,1.45),(1.98,2.15),(1.92,2.17),(1.80,1.45),(1.48,.8),(1.0,.42),(0,.42)],WE,(x,y,0)); dreh([(1.935,1.78),(1.985,2.06)],BL,(x,y,0)).scale=(1.006,1.006,1); dreh([(0,1.80),(1.84,1.80)],KA,(x,y,0))
    rohr([(x+math.cos(a)*(1.82+1.05*math.sin(t)),y+math.sin(a)*(1.82+1.05*math.sin(t)),1.95-1.35*(1-math.cos(t))/2) for t in [math.pi*i/20 for i in range(21)]],.15,WE)
tasse(-5.0,.2,math.radians(200))
# Teller mit Zimtschnecke
dreh([(0,.10),(3.0,.10),(4.3,.42),(4.35,.36),(3.0,.02),(0,.02)],WE,(3.1,-.6,0)); dreh([(3.75,.295),(4.05,.37)],BL,(3.1,-.6,.012))
def schnecke(x,y,z,s,a0=0):
    N=260; w=2.6*2*math.pi; pts=[];
    for i in range(N+1): t=i/N; r=.22+2.05*t; pts.append((x+s*r*math.cos(a0+w*t),y+s*r*math.sin(a0+w*t),z+s*(.62+.42*(1-t)**1.4)))
    rohr(pts,lambda t:s*(.46*min(1,.55+t*2)*min(1,.12+(1.0-t)*9)),TE,(0,0,0),16,1.5)
    rohr([(p[0],p[1],p[2]+s*.18) for p in [(x+s*(.22+2.05*t-.40)*math.cos(a0+w*t),y+s*(.22+2.05*t-.40)*math.sin(a0+w*t),z+s*(.80+.40*(1-t)**1.4)) for t in [.2+.8*i/N for i in range(N+1)]]],s*.19,ZI,(0,0,0),10)
    for _ in range(46):
        t=R.random()**.6; r=.22+2.05*t; a=a0+w*t; q=.09*s*R.uniform(.7,1.3); h=z+s*(.62+.42*(1-t)**1.4)+s*.62; px,py=x+s*r*math.cos(a)+R.uniform(-.12,.12),y+s*r*math.sin(a)+R.uniform(-.12,.12)
        obj([(px+q*a_,py+q*b_,h+q*c_) for a_,b_,c_ in ((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1))],[(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)],WE,False)
schnecke(3.1,-.6,.12,1.12,.6)
# Emaillekanne
K=(-.4,6.2,0); dreh([(0,.05),(2.2,.05),(2.35,.3),(2.25,2.2),(1.75,4.2),(1.45,4.9),(1.55,5.05)],RO,K); dreh([(1.58,5.02),(1.5,5.12),(.9,5.55),(.25,5.75),(0,5.78)],RO,K); dreh([(1.45,4.93),(1.62,5.06),(1.45,5.12)],DU,K); dreh([(0,6.25),(.22,6.15),(.28,5.95),(.12,5.75)],DU,K)
rohr([(K[0]+2.0+.15*0+t*1.75,K[1],2.0+3.0*t**1.25) for t in [i/16 for i in range(17)]],lambda t:.52-.27*t,RO); rohr([(K[0]-1.75-1.35*math.sin(math.pi*t),K[1],4.6-3.3*t) for t in [i/20 for i in range(21)]],.17,DU)
cam=bpy.data.cameras.new('k'); co=bpy.data.objects.new('k',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(-.6,-15.5,12.2); d=Vector((-.75,1.75,1.1))-co.location; co.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); cam.lens=36.5
L=bpy.data.lights.new('s','SUN'); L.energy=4.2; L.angle=math.radians(1.0); lo=bpy.data.objects.new('s',L); sc.collection.objects.link(lo); lo.rotation_euler=(-Vector((-1,.62,.72))).to_track_quat('-Z','Y').to_euler()
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.68,.95,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
# Fensterkreuz wirft Schatten
Q=Vector((-1,.62,.72)).normalized(); ce=Q*30
u=Q.cross(Vector((0,0,1))).normalized(); v=u.cross(Q)
for a0,a1,b0,b1 in ((-60,-10.5,-60,60),(10.5,60,-60,60),(-10.5,10.5,8.2,60),(-10.5,10.5,-60,-7.5),(-.45,.45,-60,60),(-10.5,10.5,1.2,2.0)): obj([ce+u*a+v*b for a,b in ((a0,b0),(a1,b0),(a1,b1),(a0,b1))],[(0,1,2,3)],DU,False)
sc.render.image_settings.file_format='PNG'; sc.render.filepath='/tmp/bildwerk/fika-roh.png'; bpy.ops.render.render(write_still=True)
# Kennzahl je Ding und je Farbe, für klare Flächen und Konturen
import json
sc.view_settings.view_transform='Raw'; sc.cycles.samples=1; sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; sc.render.resolution_x=1920; sc.render.resolution_y=960; sc.render.image_settings.color_depth='16'
for l in list(bpy.data.lights): l.energy=0
w.node_tree.nodes['Background'].inputs[1].default_value=0
dinge=[o for o in sc.objects if o.type=='MESH']; farben=['d','k','b','w','t','z','ti','r','g']; tab={}
for i,o in enumerate(dinge):
    f=farben.index(o.data.materials[0].name); m=bpy.data.materials.new('id%d'%i); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=((i+1)/200,(f+1)/20,0,1); q=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],q.inputs[0]); o.data.materials[0]=m
json.dump(farben,open('/tmp/bildwerk/fika-farben.json','w')); sc.render.filepath='/tmp/bildwerk/fika-id.png'; bpy.ops.render.render(write_still=True)

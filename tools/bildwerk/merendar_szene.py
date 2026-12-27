# Schokoladenbrot von vorn: Kruste mit Einschnitten, aufgeklappt, dazwischen eine Tafel Schokolade. Eine Einheit = eine Bildeinheit (320 × 160)
import bpy,math,random,sys,json,addon_utils
from mathutils import Vector,noise,Matrix
addon_utils.enable('cycles'); OUT='/tmp/bildwerk/merendar/'; bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.render.resolution_x=1920; sc.render.resolution_y=960; sc.cycles.use_denoising=False; sc.view_settings.view_transform='Raw'; R=random.Random(5)
N=['kruste','schnitt','krume','schoko','fuge']; MAT={n:bpy.data.materials.new(n) for n in N}
for m in MAT.values(): m.use_nodes=True
def obj(vs,fs,ms,wahl=None,sm=True,M=Matrix()):
    me=bpy.data.meshes.new('o'); me.from_pydata([tuple(M@Vector(v)) for v in vs],[],fs); me.update(); o=bpy.data.objects.new('o',me); sc.collection.objects.link(o)
    for n in ms: me.materials.append(MAT[n])
    for i,p in enumerate(me.polygons):
        p.use_smooth=sm
        if wahl: p.material_index=wahl[i]
    return o
Lh=98
def halb(x):  # halbe Breite entlang des Brots: stumpfe Enden, leicht unregelmäßig
    f=abs(x)/Lh; return max(0,1-f**5.2)**.5*(1+.035*noise.noise(Vector((x*.035,3.1,0))))
CUT=[(-66,.0),(-37,.1),(-7,-.05),(23,.05),(53,.0)]
def oben():
    nx,ny=760,150; vs=[];fs=[];w=[]; B,H=25,28
    def schnitt(x,a):  # a: Winkel um das Brot, 0 vorn unten, pi/2 oben. Schräge Augenform; >0 innen
        b=0
        for cx,q in CUT:
            u=(a-.92-q*.3)/.62; v=(x-cx-15*(a-.92)/.62)/ (6.4*max(.05,1-u*u)**.75+.01); 
            if abs(u)<1: b=max(b,1-abs(v))
        return b
    S=[]
    for i in range(nx+1):
        x=-Lh+2*Lh*i/nx; h=halb(x)
        for j in range(ny+1):
            a=math.pi*j/ny; y=-B*h*math.copysign(abs(math.cos(a))**.8,math.cos(a)); z=H*h*abs(math.sin(a))**.86*(1-.10*(x/Lh)**2)
            g=noise.fractal(Vector((x*.045,a*1.5,1.7)),1,2,4)*1.0+noise.noise(Vector((x*.4,a*7,9)))*.28; k=schnitt(x,a); S.append(k)
            d=g+(-1.5*min(1,k*2.2)+.7*noise.noise(Vector((x*.55,a*9,4))) if k>0 else 0)
            # Aufgeworfene Kante neben dem Schnitt
            for cx,q in CUT:
                u=(a-.92-q*.3)/.62
                if abs(u)<1: e=6.4*(1-u*u)**.75; v=x-cx-15*(a-.92)/.62-e-1.6; d+=1.5*math.exp(-(v/1.7)**2)*(1-u*u)
            f=1+d/26; vs.append((x,y*f,z*f))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j; fs.append((a,a+ny+1,a+ny+2,a+1)); w.append(1 if (S[a]+S[a+ny+2])/2>.10 else 0)
    M=Matrix.Translation((0,-24,-7.2))@Matrix.Rotation(math.radians(-13),4,'X')@Matrix.Translation((0,24,0))
    obj(vs,fs,['kruste','schnitt'],w,True,M)
    # Schnittfläche unten: Krume
    vs=[];fs=[];nx=420;ny=40
    for i in range(nx+1):
        x=-Lh+2*Lh*i/nx; h=halb(x)
        for j in range(ny+1): v=2*j/ny-1; vs.append((x,v*B*h*.99,.2+1.1*noise.noise(Vector((x*.16,v*3,6)))+.8*noise.noise(Vector((x*.5,v*8,2)))))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j; fs.append((a+1,a+ny+2,a+ny+1,a))
    obj(vs,fs,['krume'],None,True,M)
def unten():
    nx,ny=560,70; vs=[];fs=[]; B,H=25,13.5
    for i in range(nx+1):
        x=-Lh+2*Lh*i/nx; h=halb(x)
        for j in range(ny+1):
            a=math.pi*j/ny; g=noise.fractal(Vector((x*.04,a*1.5,5.7)),1,2,4)*.8; f=1+g/26; vs.append((x,-B*h*math.copysign(abs(math.cos(a))**.7,math.cos(a))*f,-H*h**.5*abs(math.sin(a))**.62*f))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j; fs.append((a+1,a+ny+2,a+ny+1,a))
    M=Matrix.Translation((0,0,-15.5)); obj(vs,fs,['kruste'],None,True,M); vs=[];fs=[];nx=420;ny=40
    for i in range(nx+1):
        x=-Lh+2*Lh*i/nx; h=halb(x)
        for j in range(ny+1): v=2*j/ny-1; vs.append((x,v*B*h*1.01,1.9-2.2*max(0,abs(v)-.8)*5*.5+1.0*noise.noise(Vector((x*.14,v*3,8)))))
    for i in range(nx):
        for j in range(ny): a=i*(ny+1)+j; fs.append((a,a+ny+1,a+ny+2,a+1))
    obj(vs,fs,['krume'],None,True,M)
def schoko():
    x=-86
    while x<84:
        b=18.6; c=1.7; y0,y1=-27.2,10; z0,z1=-14.2,-7.0+R.uniform(-.25,.25); P=[(x,y0,z0),(x+b,y0,z0),(x+b,y1,z0),(x,y1,z0),(x+c,y0+c*.7,z1),(x+b-c,y0+c*.7,z1),(x+b-c,y1,z1),(x+c,y1,z1)]
        obj(P,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],['schoko'],None,False); x+=b+.35
    obj([(-86,-25.2,-14),(84.5,-25.2,-14),(84.5,10,-14),(-86,10,-14),(-86,-25.2,-10.2),(84.5,-25.2,-10.2),(84.5,10,-10.2),(-86,10,-10.2)],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],['fuge'],None,False)
oben(); unten(); schoko()
cam=bpy.data.cameras.new('k'); cam.type='ORTHO'; cam.ortho_scale=320; co=bpy.data.objects.new('k',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(0,-300,0); co.rotation_euler=(math.radians(90),0,0); cam.clip_end=900
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; bg=W.node_tree.nodes['Background']
def welt(v): bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=v
def set_(n,art,v):
    nt=MAT[n].node_tree; nt.nodes.clear(); e=nt.nodes.new('ShaderNodeEmission' if art=='E' else 'ShaderNodeBsdfDiffuse'); e.inputs[0].default_value=(v,v,v,1); q=nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0],q.inputs[0])
def render(f,n): sc.cycles.samples=n; s=sc.render.image_settings; s.file_format='PNG'; s.color_depth='16'; s.color_mode='RGB'; sc.render.filepath=OUT+f; bpy.ops.render.render(write_still=True)
for i,n in enumerate(N): set_(n,'E',(i+1)/20)
json.dump({n:i+1 for i,n in enumerate(N)},open(OUT+'ids.json','w')); welt(0); sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; render('ids.png',1)
for n in N: set_(n,'D',.8)
sc.cycles.pixel_filter_type='BLACKMAN_HARRIS'; sc.cycles.filter_width=1.5; welt(.30)
L=bpy.data.lights.new('s','SUN'); L.energy=2.3; L.angle=math.radians(6); lo=bpy.data.objects.new('s',L); sc.collection.objects.link(lo); lo.rotation_euler=(-Vector((-.62,-.50,.95))).to_track_quat('-Z','Y').to_euler(); render('licht.png',64)

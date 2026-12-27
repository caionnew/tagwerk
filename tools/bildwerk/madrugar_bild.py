# madrugar: so früh auf, dass sogar der Hahn noch schläft. Frau, Laterne, Hahn und Fass aus einem erzeugten Bild (madrugar_bild.jpg), die
# Nacht dahinter kommt aus bilder.js. Breiter als die Vorlage (1500 statt 1344), damit die Füße über dem Punktrand am unteren Ende bleiben
import numpy as np
from ganz import drucke,stufe,G,INK
def licht(f,X,Y,V,mal):
    # Haut fast glatt, sonst gehen Augen und Mund in den Punkten unter; dazu das Weiß der Augen
    o,u=f.max(2),f.min(2); sa=(o-u)/np.maximum(o,.01); gr=(f[...,1]-u)/np.maximum(o-u,.01); wo=np.zeros_like(X,bool)
    for a,b,c,d in [(415,125,515,250),(205,390,265,455),(545,280,630,330),(235,610,330,715),(430,605,530,705)]: wo|=(X>a)&(X<c)&(Y>b)&(Y<d)
    h=stufe((G(wo&(o>.6)&(sa>.28)&(sa<.8)&(gr>.12)&(gr<.62)&(f[...,0]>=o-.01),1.5)-.35)/.3)[...,None]; hell=(.55+.55*np.clip(o,0,1))[...,None]
    f=f*(1-h)+h*(INK['haut']*hell*.9+f*.1)
    a=np.maximum(mal([(450,182),(454,177),(460,174),(466,177),(468,183),(464,189),(456,188)]),mal([(485,183),(490,179),(496,182),(496,188),(491,192),(486,189)]))[...,None]; f=f*(1-a)+a*INK['creme']
    # Schwanz und die Schattenseite vom Fass heben sich sonst nicht vom Hügel ab
    t=mal([(1080,215),(1290,215),(1290,460),(1150,470),(1080,330)])[...,None]; b=mal([(1175,480),(1262,480),(1300,620),(1290,756),(1140,756)])[...,None]*stufe((X-1140)/130)[...,None]
    return f*(1+.5*t)*(1-b)+b*(f*1.25+np.float32([.02,.05,.13]))
drucke('madrugar','madrugar_bild.jpg',(-110,50,1500),tol=4,mind=3000,eps=1,satt=1.25,kontrast=1.12,licht=licht,
    saat=[(60,60),(500,60),(60,300),(560,250),(60,340),(60,480),(400,600),(700,700),(60,700),(720,300),(700,200),(740,500),(1300,300),(1000,100),(860,200),(1010,200),(1150,150),(1300,600),(600,310),(620,330),(560,400)],
    weg=[[(300,655),(440,655),(470,690),(520,700),(520,725),(260,725),(312,700)],[(0,300),(60,300),(60,700),(0,700)]],
    nicht=[('gruen laub',[(200,200),(645,200),(645,720),(200,720)])],
    linien=[(4,(449,168),(455,164.5),(462,162.8),(474,162.4)),(4,(490,164.5),(495,166.3),(501,169.5)),(3.4,(450,181),(454,177),(459,174.8),(464,175.5),(467,179)),(3.4,(485.5,182),(490,178.6),(496,181.7)),
        (462.5,184,3.4,4.2),(491,186.4,3.1,4.2),(2.6,(485,193.3),(489.2,201),(486,206.7),(480.5,208.3)),(475.5,219.5,4.4,2.2)])

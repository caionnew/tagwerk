# merendar: das belegte Brot als Brücke vom Mittagstopf zum Abendtopf, ganz aus einem erzeugten Bild (merendar_bild.jpg, Prompt in LIESMICH.md)
import numpy as np
from ganz import drucke,stufe,G,INK
topf=[(1028,318),(1040,296),(1080,278),(1125,272),(1125,255),(1150,247),(1172,255),(1172,272),(1220,280),(1255,298),(1262,318),(1275,330),(1290,322),(1307,335),(1303,355),(1288,372),(1283,385),(1280,430),(1255,475),(1215,500),(1150,508),(1080,500),(1040,475),(1015,430),(1008,390),(1010,372),(992,352),(990,332),(998,322),(1016,335)]
boden=[(1000,432),(1050,436),(1344,418),(1344,756),(832,756),(846,706),(868,668),(890,640),(884,606),(894,582),(890,560),(1030,540),(1050,500),(1040,440)]
ende=[(940,380),(1000,398),(1038,420),(1057,450),(1050,474),(1074,488),(1074,506),(1050,522),(1055,540),(1035,562),(1000,572),(940,578)]
def licht(f,X,Y,V,mal):
    f0=f; e=mal(ende); t=mal(topf)*(1-e); b=mal(boden)*(1-mal(topf))*(1-e); brot=V*(1-np.maximum(t,b))
    # Im gemalten Bild ist das Brot überall gleich hell. Nach rechts läuft es jetzt in den Abend, die Kinder nur ein wenig; oben liegt Mondlicht
    a=(stufe((X-600)/420)*brot*(.3+.7*stufe((Y-378)/16)))[...,None]; f=f*(1-a)+f*np.float32([.60,.53,.70])*a
    innen=G(np.roll(np.roll(brot,-6,1),8,0),1.6); rand=np.clip(brot-innen,0,1)*stufe((X-780)/160)*stufe((Y-384)/10); f=f+rand[...,None]*np.float32([.22,.26,.50])
    # Haut fast ohne Punkte, sonst gehen Augen und Mund darin unter
    o,u=f0.max(2),f0.min(2); gr=(f0[...,1]-u)/np.maximum(o-u,.01); haut=G((Y<np.where(X>800,330,385))&(X>400)&(X<960)&(brot>.5)&(o>np.where(X>800,.55,.68))&((o-u)/np.maximum(o,.01)<np.where(X>800,.9,.72))&((o-u)/np.maximum(o,.01)>.33)&(gr>.24)&(gr<.6)&(f0[...,0]>=o-.01),1.5)
    haut=stufe((haut-.35)/.3)[...,None]; f=f*(1-haut)+haut*(INK['haut']*(1.04-.16*stufe((X-600)/300)[...,None])*.9+f*.1)
    # Topf und Boden sind im Bild fast gleich dunkel
    return f*(1+.18*t-.25*b)[...,None]
kruste=[(280,408),(1066,408),(1062,462),(850,470),(500,474),(275,474)]
drucke('merendar','merendar_bild.jpg',(0,46,1344),ohne='gruen laub grau',licht=licht,nicht=[('rot lila',kruste)],eps=1,
    saat=[(120,100),(400,60),(560,60),(700,60),(850,200),(1200,60),(980,260),(660,680),(450,360),(480,380),(640,360),(680,362),(860,370),(560,280),(780,300),(30,380),(1320,380),(400,300),(60,350)],
    fest=[topf,boden],weg=[[(170,80),(255,80),(250,276),(190,280)],[(1000,50),(1140,50),(1140,195),(1000,195)]],
    linien=[(497,191,2,3.1),(692.5,189,2,2.2),(707.5,191.5,1.8,2),(903,190.5,2,3.1),(1.6,(492,186),(495,184),(499,184)),(1.6,(688,183),(692,181.5),(696,182)),(1.6,(898,185),(901,183),(905,183))])

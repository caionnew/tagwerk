# Aus gerechneten Durchgängen wird eine Vorlage für die App: Umrisse als Pfade (Einheit 1/4), Licht als grobes Netz (alle 2 Einheiten, 0 bis 9)
import cv2,numpy as np,json
W,H=1920,960; F=W/1280  # 1280 = 320 mal 4
lies=lambda d,f:cv2.imread(f'{d}/{f}',cv2.IMREAD_UNCHANGED)[:,:,0].astype(np.float32)/65535
flaechen=lambda d,f='ids.png':np.round(lies(d,f)*20).astype(int)
kennungen=lambda d:json.load(open(f'{d}/ids.json'))
G=lambda a,k:cv2.GaussianBlur(a.astype(np.float32),(0,0),k)
# eps: wie genau der Umriss folgt, flaeche und loch: kleinste Insel und kleinstes Loch, glatt: Zacken vorher weichzeichnen
def pfad(m,eps,flaeche=6,glatt=0,loch=6):
    m=(m if not glatt else G(m,glatt)>.5).astype(np.uint8); cs,hi=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); o=[];n=0
    for c,h in zip(cs,hi[0] if hi is not None else []):
        if cv2.contourArea(c)<(flaeche if h[3]<0 else loch)*F*F: continue
        q=np.round((cv2.approxPolyDP(c,eps*F,True)[:,0]+.5)/F).astype(int); q=q[np.r_[True,np.any(np.diff(q,axis=0)!=0,1)]]
        if len(q)<3: continue
        n+=len(q); s=f'M{q[0][0]} {q[0][1]}l'; t=[]
        for a,b in np.diff(q,axis=0): t.append(f'{a}{b}' if b<0 else f'{a} {b}')
        for i,x in enumerate(t): s+=x if i==0 or x[0]=='-' else ' '+x
        o.append(s+'z')
    return ''.join(o),n
# kasten: feineres Netz für einen Ausschnitt, x y Breite Höhe und Schritt in Bildeinheiten; auf volle Helligkeit gestreckt; ohne ihn das ganze Bild alle zwei Einheiten
def netz(a,wo,kasten=(0,0,320,160,2),glatt=7):
    x0,y0,bw,bh,st=kasten; k=W//320; a=a[y0*k:(y0+bh)*k,x0*k:(x0+bw)*k]; wo=wo[y0*k:(y0+bh)*k,x0*k:(x0+bw)*k]; gr=(int(bw/st),int(bh/st))
    o1=np.percentile(a[wo],99.6); a=np.minimum(a,o1); a=a if kasten[4]==2 else a/o1; a=cv2.medianBlur((np.clip(a,0,1)*255).astype(np.uint8),glatt).astype(np.float32)/255; w=wo.astype(np.float32)
    s=cv2.resize(a*w,gr,interpolation=cv2.INTER_AREA); g=cv2.resize(w,gr,interpolation=cv2.INTER_AREA); v=np.where(g>.02,s/np.maximum(g,.02),0); z=np.clip(np.round(v*9),0,9).astype(int).ravel()
    o='';i=0
    while i<len(z):
        j=i
        while j<len(z) and z[j]==z[i]: j+=1
        n=j-i; o+=str(z[i])*n if n<3 else str(z[i])+(lambda n:''.join(chr(97+int(c,26)) for c in np.base_repr(n,26)))(n); i=j
    return o
def schreibe(d,f,t): json.dump({'f':f,'t':t},open(f'{d}/vorlage.json','w')); print({k:len(v) for k,v in f.items()},'Zeichen gesamt',sum(map(len,f.values()))+sum(map(len,t.values())))

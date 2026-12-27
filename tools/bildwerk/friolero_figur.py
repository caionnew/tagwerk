# Die Frierende aus einem Bild (friolero_figur.jpg, vom Nutzer mit einem Bildmodell erzeugt, Prompt in LIESMICH.md): Flächen nach Farbe trennen, Becher und Stoffbahn
# als Vieleck von Hand, weil sie sich vom Hintergrund kaum abheben. figur() gibt Masken und Licht in der Größe der Szene (1920 × 960) zurück
import cv2, os, numpy as np
HIER=os.path.dirname(os.path.abspath(__file__)); K=.118; X0,Y0=250-512*K,148.6-962*K   # Pixel der Vorlage in Bildeinheiten, Lage am Strand
def figur(zeigen=None):
    a=cv2.imread(HIER+'/friolero_figur.jpg'); h=cv2.cvtColor(cv2.bilateralFilter(a,7,28,5),cv2.COLOR_BGR2HSV).astype(int); H,S,V=h[...,0],h[...,1],h[...,2]; Y,X=np.mgrid[:1024,:1024]
    poly=lambda *p:cv2.fillPoly(np.zeros((1024,1024),np.uint8),[np.round(np.array(p)*16).astype(np.int32)],1,cv2.LINE_8,4)>0
    zu=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))>0
    auf=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)))>0
    b=lambda *p:[(200+x/5,225+y/5) for x,y in p]
    becher=poly(*b((400,108),(430,94),(600,86),(770,94),(803,108),(800,250),(793,370),(778,480),(757,545),(740,562),(690,571),(530,571),(487,562),(465,540),(445,490),(425,400),(410,280),(403,200)))|poly(*b((355,169),(405,169),(405,248),(384,226),(358,204)))|poly(*b((326,399),(362,408),(410,433),(434,428),(450,498),(420,487),(372,461),(322,424)))
    M={'becher':becher}
    M['hand']=zu((H<20)&(S>42)&(X>205)&(X<279)&(Y>244)&(Y<352)&~becher,5)&~((H<6)&(S>150))
    rot=((H<9)|(H>170))&(S>118)&(V>35); rahmen=(V<112)&(S<115)&~rot&(Y>440)
    M['muetze']=zu(rot&(Y<291)&(X>415)&(X<612),9); M['bommel']=(auf((np.hypot(X-517,Y-110)<46)&(S>20),3)|(np.hypot((X-517)/39,(Y-109)/33.5)<1))&~(M['muetze']&(Y>138))
    M['schal']=zu(auf((H>9)&(H<27)&(S>22)&(S<130)&(X>352)&(X<642)&(Y>276)&(Y<676)&~M['muetze'],5)|poly((438,292),(470,284),(585,284),(606,298),(618,318),(634,344),(630,360),(560,375),(455,374),(400,330)),13)&~M['muetze']
    bahn=poly((303,508),(720,508),(714,640),(710,754),(515,758),(316,752),(308,640))
    M['rohr']=(auf(zu(rahmen,5),3)|((Y>748)&(Y<806)&(X>330)&(X<692)&~rot))&~M['schal']; M['stoff']=bahn&~M['schal']&~M['rohr']&~(rot&(Y>748)); M['streif']=M['stoff']&~zu((H>98)&(H<125)&(S>75),5)
    M['jacke']=zu(rot&(Y>=291)|rot&(X<400),7)&~M['muetze']&~M['schal']&~M['rohr']&~M['stoff']&~M['hand']
    # Was übrig ist (Glanz, Schatten, Säume), gehört zur nächsten Fläche; dann Kanten glätten
    rest=zu(((S>24)|(V<150))&((Y<822)|(V<118))|np.any(list(M.values()),0),7)&~((Y>960)|(X<158)|(X>822)|((X>262)&(X<285)&(Y>262)&(Y<306)&(S<24))); namen=[n for n in M if n!='streif']; dist=np.stack([cv2.distanceTransform((~M[n]).astype(np.uint8),cv2.DIST_L2,5) for n in namen]); dist[namen.index('stoff')][~bahn]=99; dist[namen.index('jacke')][(X<310)&(Y>600)]=99; nah=dist.argmin(0); ok=rest&(dist.min(0)<26)
    glatt={n:cv2.GaussianBlur(((nah==i)&ok).astype(np.float32),(0,0),1.6 if n in('becher','hand') else 2.6) for i,n in enumerate(namen)}; hoch=np.stack([glatt[n] for n in namen]); da=hoch.sum(0)>.5; best=hoch.argmax(0)
    streif=cv2.GaussianBlur(M['streif'].astype(np.float32),(0,0),4)>.5; M={n:(best==i)&da for i,n in enumerate(namen)}; M['becher']|=becher; M['hand']&=~becher; M['streif']=streif&M['stoff']&(Y<748)
    # Licht: Helligkeit je Fläche für sich gestreckt, Falten betont
    L=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; aus=np.zeros_like(L)
    for n,m in M.items():
        if m.sum()<50 or n=='streif': continue
        q=L[m]; u,o=np.percentile(q,3),np.percentile(q,97); aus[m]=np.clip((q-u)/(o-u),0,1)
    # Stoff: Die Sonne steht dahinter, der Rücken wirft Schatten hinein, hell bleiben die Ränder
    ruecken=cv2.GaussianBlur(poly((372,440),(655,440),(668,600),(650,730),(385,730),(362,600)).astype(np.float32),(0,0),17); st=M['stoff']; aus[st]=np.clip(1.0-.92*ruecken[st],0,1)
    s=6*K; A=np.array([[s,0,X0*6],[0,s,Y0*6]],np.float32); gross=lambda m:cv2.warpAffine(cv2.GaussianBlur(m.astype(np.float32),(0,0),.8),A,(1920,960),flags=cv2.INTER_AREA)
    ME={n:gross(m)>.5 for n,m in M.items()}; alle=np.any(list(M.values()),0).astype(np.float32); w=gross(alle); LE=np.where(w>.02,gross(aus*alle)/np.maximum(w,.02),0)
    if zeigen:
        r=np.random.default_rng(5).integers(60,255,(20,3)); c=np.full((1024,1024,3),20,np.uint8)
        for i,(n,m) in enumerate(M.items()): c[m]=r[i]
        cv2.imwrite(zeigen,np.hstack([c,cv2.cvtColor((aus*255).astype(np.uint8),cv2.COLOR_GRAY2BGR)]))
    return ME,LE
if __name__=='__main__': m,l=figur('/tmp/t/fig/m.png'); print({k:int(v.sum()) for k,v in m.items()})

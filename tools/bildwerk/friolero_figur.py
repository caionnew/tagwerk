# Die Leute am Strand aus zwei Bildern (friolero_figur.jpg, friolero_paar.jpg, vom Nutzer mit einem Bildmodell erzeugt, Prompts in LIESMICH.md): Flächen
# nach Farbe trennen; Becher, Glas und Stoffbahnen als Vieleck von Hand, weil sie sich vom Hintergrund kaum abheben. figur() und paar() geben Masken und
# Licht in der Größe der Szene (1920 × 960) zurück
import cv2, os, numpy as np
HIER=os.path.dirname(os.path.abspath(__file__))
K,KP=.118,.146; LAGE,LAGEP=(250-512*K,148.6-962*K),(-14,148.6-782*KP)   # ein Pixel der Vorlage in Bildeinheiten, Lage am Strand
ei=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)); zu=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,ei(k))>0; auf=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,ei(k))>0
def lade(f): a=cv2.imread(HIER+'/'+f); h=cv2.cvtColor(cv2.bilateralFilter(a,7,28,5),cv2.COLOR_BGR2HSV).astype(int); return a,h[...,0],h[...,1],h[...,2],*np.mgrid[:a.shape[0],:a.shape[1]]
def vieleck(form,*p): return cv2.fillPoly(np.zeros(form,np.uint8),[np.round(np.array(p)*16).astype(np.int32)],1,cv2.LINE_8,4)>0
# Licht: Helligkeit je Fläche für sich gestreckt, damit in jeder die Falten zu sehen sind
def licht(a,M,ohne=()):
    L=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; aus=np.zeros_like(L)
    for n,m in M.items():
        if m.sum()<50 or n in ohne: continue
        u,o=np.percentile(L[m],3),np.percentile(L[m],97); aus[m]=np.clip((L[m]-u)/(o-u),0,1)
    return aus
def setze(M,aus,k,lage):
    A=np.array([[6*k,0,lage[0]*6],[0,6*k,lage[1]*6]],np.float32); g=lambda m:cv2.warpAffine(cv2.GaussianBlur(m.astype(np.float32),(0,0),.8 if k<.13 else .6),A,(1920,960),flags=cv2.INTER_AREA)
    alle=np.any(list(M.values()),0).astype(np.float32); w=g(alle); return {n:g(m)>.5 for n,m in M.items()},np.where(w>.02,g(aus*alle)/np.maximum(w,.02),0)
def zeige(f,M,aus):
    r=np.random.default_rng(5).integers(60,255,(24,3)); c=np.full((*aus.shape,3),20,np.uint8)
    for i,(n,m) in enumerate(M.items()): c[m]=r[i]
    cv2.imwrite(f,np.hstack([c,cv2.cvtColor((aus*255).astype(np.uint8),cv2.COLOR_GRAY2BGR)]))
def figur(zeigen=None):
    a,H,S,V,Y,X=lade('friolero_figur.jpg'); poly=lambda *p:vieleck((1024,1024),*p)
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
    aus=licht(a,M,('streif',))
    # Stoff: Die Sonne steht dahinter, der Rücken wirft Schatten hinein, hell bleiben die Ränder
    ruecken=cv2.GaussianBlur(poly((372,440),(655,440),(668,600),(650,730),(385,730),(362,600)).astype(np.float32),(0,0),17); st=M['stoff']; aus[st]=np.clip(1.0-.92*ruecken[st],0,1)
    if zeigen: zeige(zeigen,M,aus)
    return setze(M,aus,K,LAGE)
def paar(zeigen=None):
    a,H,S,V,Y,X=lade('friolero_paar.jpg'); poly=lambda *p:vieleck(a.shape[:2],*p); g=lambda *p:[(1010+x/6,170+y/6) for x,y in p]
    glas=poly(*g((130,222),(300,250),(487,230),(468,480),(440,900),(330,917),(235,915),(150,895))); halm=poly(*g((476,48),(499,56),(428,325),(398,318))); tee0=poly(*g((132,322),(478,328),(468,560),(445,858),(150,852)))
    st=lambda d:poly((209+d,411),(547+d,411),(545+d,520),(543+d,609),(380+d,613),(218+d,609),(212+d,520)); bahn=st(0)|st(492); M={}
    haut=(H<18)&(S>62)&(S<205)&(V>95)&~bahn; rahmen=(V<112)&(S<110)&(Y>362)&~((H>22)&(H<60)&(S>42))
    M['hand']=auf(haut&(X>1028)&(Y>240)&(Y<350)&~(tee0&(S>138)),3); M['glas']=(glas|halm)&~M['hand']; M['tee']=tee0&~M['hand']
    M['band']=poly((798,168),(803,178),(830,195),(870,202),(910,196),(933,179),(936,198),(912,217),(870,224),(828,215),(800,193))
    M['stroh']=zu(((np.hypot((X-867)/134,(Y-218)/65)<1)|(np.hypot((X-868)/66,(Y-165)/64)<1)&(Y<190))&((S>22)|(V<150))|(X>722)&(X<1012)&(Y>96)&(Y<240)&(S>26),9)&~M['band']
    M['haar']=(zu((V<150)&(S>30)&(X>314)&(X<450)&(Y>90)&(Y<232),9)|zu((V<100)&(X>330)&(X<436)&(Y>225)&(Y<256),5)|poly((783,262),(953,262),(955,300),(938,322),(912,338),(880,344),(845,338),(822,318),(800,312),(782,300)))&~M['stroh']&~((H<14)&(S>90)&(V>110)&(Y>186)&(Y<232)&((X<334)|(X>431)))
    M['hemd']=zu((H>19)&(H<62)&(S>38)&(X<592)&((Y>280)&(Y<466)|(Y>606)&(X>252)&(X<512))&~bahn&~M['haar'],7); M['kleid']=zu((H>84)&(H<101)&(S>70)&(X>640)&~bahn&((Y>600)|(Y<368)),5)
    M['haut']=zu(haut&~M['haar']&~M['stroh']&~M['hemd']&~M['kleid']&~M['tee']&(Y<530)&~((X>722)&(X<1012)&(Y<262)),7)&~M['hand']&~M['glas']
    M['rohr']=(auf(zu(rahmen,5),3)|((Y>606)&(Y<664)&(((X>232)&(X<534))|((X>716)&(X<1022)))&~(M['hemd']|M['kleid'])))&~bahn&~M['haar']; M['stoff']=bahn&~M['rohr']
    streif=M['stoff']&~zu((H>98)&(H<125)&(S>75),5)
    namen=list(M); alle=np.any(list(M.values()),0); rest=zu((((S>26)|(V<140))&(Y<664))|alle,5)&(X>158)&(X<1110); dist=np.stack([cv2.distanceTransform((~M[n]).astype(np.uint8),cv2.DIST_L2,5) for n in namen])
    for n in ('glas','tee','band','hand'): dist[namen.index(n)][~M[n]]=99
    dist[namen.index('stoff')][~bahn]=99; dist[namen.index('hemd')][Y>664]=99; dist[namen.index('haut')][(X>722)&(X<1012)&(Y<255)]=99; nah=dist.argmin(0); ok=rest&(dist.min(0)<16)
    hoch=np.stack([cv2.GaussianBlur(((nah==i)&ok).astype(np.float32),(0,0),1.1 if n in('hand','glas','tee','band') else 2) for i,n in enumerate(namen)]); da=hoch.sum(0)>.5; best=hoch.argmax(0); M={n:(best==i)&da for i,n in enumerate(namen)}
    M['tee']=tee0&~M['hand']; M['glas']=glas&~M['hand']; M['halm']=halm; M['streif']=(cv2.GaussianBlur(streif.astype(np.float32),(0,0),3.5)>.5)&M['stoff']; aus=licht(a,M,('streif','glas','halm'))
    # Am Strand steht die Sonne rechts von ihnen, im Bild kam das Licht von links: links abdunkeln, rechts einen Lichtsaum setzen
    lauf=np.where(X<630,(X-165)/440,(X-657)/445); koerper=np.any([M[n] for n in ('haar','hemd','kleid','haut','stroh','hand')],0); saum=koerper&~np.roll(koerper|M['glas']|M['stoff']|M['rohr'],-9,1); aus=np.where(koerper,aus*np.clip(.45+.65*lauf,.4,1.05),aus); aus=np.where(koerper,np.maximum(np.clip(aus,0,1),.95*np.clip(cv2.GaussianBlur(saum.astype(np.float32),(0,0),2.2)*1.7,0,1)),aus)
    ruecken=sum(cv2.GaussianBlur(poly((262+d,350),(498+d,350),(510+d,490),(494+d,594),(276+d,594),(252+d,490)).astype(np.float32),(0,0),14) for d in (0,492)); aus[M['stoff']]=np.clip(1-.92*ruecken[M['stoff']],0,1)
    if zeigen: zeige(zeigen,M,aus)
    return setze(M,aus,KP,LAGEP)
if __name__=='__main__': figur('/tmp/t/fig/m.png'); m,l=paar('/tmp/t/fig/p.png'); print({k:int(v.sum()) for k,v in m.items()})

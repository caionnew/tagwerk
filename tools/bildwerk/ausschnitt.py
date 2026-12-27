# Figuren aus erzeugten Bildern: gemeinsame Handgriffe zum Trennen nach Farbe, für das Licht und zum Einsetzen in die Szene (LIESMICH.md, „Menschen aus einem Bildmodell“)
import cv2, os, numpy as np
ei=lambda k:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)); zu=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,ei(k))>0; auf=lambda m,k:cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,ei(k))>0
HIER=os.path.dirname(os.path.abspath(__file__))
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
# Vordergrund vom Hintergrund trennen. sicher: Rechtecke x0 y0 x1 y1, die ganz in den Figuren liegen; wohl: grober Umriss; nie: Rechtecke Hintergrund
def freistellen(a,wohl,sicher,nie=(),runden=6):
    m=np.full(a.shape[:2],cv2.GC_PR_BGD,np.uint8); [cv2.fillPoly(m,[np.array(p,np.int32)],cv2.GC_PR_FGD) for p in wohl]
    for x0,y0,x1,y1 in sicher: m[y0:y1,x0:x1]=cv2.GC_FGD
    for x0,y0,x1,y1 in nie: m[y0:y1,x0:x1]=cv2.GC_BGD
    b,f=np.zeros((1,65)),np.zeros((1,65)); cv2.grabCut(a,m,None,b,f,runden,cv2.GC_INIT_WITH_MASK); return (m==1)|(m==3)
# Jeder Punkt des Vordergrunds gehört zur nächsten Fläche, danach Kanten glätten. weit: so weit darf eine Fläche reichen
def zuordnen(M,vorn,weit=60,glatt=1.5):
    namen=list(M); d=np.stack([cv2.distanceTransform((~M[n]).astype(np.uint8),cv2.DIST_L2,5) for n in namen]); nah=d.argmin(0); ok=vorn&(d.min(0)<weit)
    h=np.stack([cv2.GaussianBlur(((nah==i)&ok).astype(np.float32),(0,0),glatt) for i in range(len(namen))]); da=h.sum(0)>.5; best=h.argmax(0); return {n:(best==i)&da for i,n in enumerate(namen)}

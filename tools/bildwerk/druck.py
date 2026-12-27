# Druck: Flächen (Kennzahlen) und Licht in die Druckfarben der App übersetzen, Töne als Punkte
import cv2,numpy as np,json,sys
INK={'light':dict(papier='#FFFFFF',tief='#1C2742',nacht='#2B3B77',himmel='#5F86C9',creme='#FFF6E0',rot='#CC4335',gelb='#E9A52B',grau='#9AA5C6'),
     'dark':dict(papier='#19211E',tief='#0C1213',nacht='#2C3C78',himmel='#5C86C6',creme='#F6EAD0',rot='#DB5142',gelb='#F1B449',grau='#66718F')}
hexc=lambda h:np.array([int(h[i:i+2],16) for i in (5,3,1)],np.float32)
S=6; W,H=320*S,160*S
YY,XX=np.mgrid[0:H,0:W].astype(np.float32)/S
sm=lambda v:(lambda t:t*t*(3-2*t))(np.clip(v,0,1))
class Bogen:
    def __init__(s,C): s.C={k:hexc(v) for k,v in C.items()}; s.x=np.empty((H,W,3),np.float32); s.x[:]=s.C['papier']
    def fill(s,mask,c,a=1): m=(mask.astype(np.float32)*a)[...,None]; s.x=s.x*(1-m)+s.C[c]*m
    def dots(s,tone,c,g=4,mask=None): s.fill(raster(tone,g) if mask is None else raster(tone,g)*mask,c)
def raster(tone,g):
    dy=g*.866; j=np.round(YY/dy); out=np.zeros((H,W),np.float32); best=np.full((H,W),9e9,np.float32); T=cv2.blur(tone.astype(np.float32),(int(g*S*.7)|1,)*2)
    for dj in (-1,0,1):
        jj=np.floor(YY/dy)+dj+(1 if dj<0 else 0); off=np.where(jj%2==1,g/2,0); 
        for di in (0,1):
            i=np.floor((XX-off)/g)+di; cx,cy=i*g+off,jj*dy; t=T[np.clip((cy*S).astype(int),0,H-1),np.clip((cx*S).astype(int),0,W-1)]
            r=g*np.where(t<.88,.53*np.sqrt(np.maximum(t,0)),.497+(np.minimum(1,t)-.88)*.8); r=np.where(t<.015,0,r)
            out=np.maximum(out,np.clip((r-np.hypot(XX-cx,YY-cy))*S+.5,0,1)*(r>0))
    return out
def rd(f): return cv2.resize(cv2.imread(f,cv2.IMREAD_UNCHANGED)[:,:,0].astype(np.float32)/65535,(W,H),interpolation=cv2.INTER_AREA)

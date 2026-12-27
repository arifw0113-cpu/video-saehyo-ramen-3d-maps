# campuran suara: radio (Supertonic) + musik dan efek buatan sendiri. python3 alat/suara.py
import numpy as np,soundfile as sf,re,json,glob
from scipy.signal import butter,sosfilt,resample_poly
R=48000;D=64;N=R*D;rg=np.random.default_rng(7);T=np.arange(N)/R
def bp(x,a,b=None,o=2):
    s=butter(o,[a,b],'band',fs=R,output='sos') if a and b else butter(o,a or b,'high' if a else 'low',fs=R,output='sos');return sosfilt(s,x)
def env(*k):return np.interp(T,[a for a,_ in k],[b for _,b in k])
out=np.zeros((N,2));musik=np.zeros((N,2));vo=np.zeros(N)
def taruh(buf,t,x,g=1,pan=0):
    i=int(t*R);x=x[:max(0,N-i)]*g
    if x.ndim==1 and buf.ndim==2:x=np.stack([x*np.sqrt((1-pan)/2),x*np.sqrt((1+pan)/2)],1)*1.2
    buf[i:i+len(x)]+=x
nz=lambda n:rg.standard_normal(n)
# angin, hujan
for c in(0,1):
    w=bp(nz(N),None,520)*2.6;w*=env((0,.0),(.3,.55),(2,.6),(5.3,.42),(7,.05),(14,.05),(20,.12),(22.5,.35),(26.5,.08),(31,.12),(34,.38),(39,.30),(47,.2),(51,.05),(52.4,.25),(54.4,.06),(64,.04))
    h=bp(nz(N),1400,9000)*.10+bp(nz(N),250,900)*.10;h*=env((0,0),(5,0),(6.6,1),(14.35,1),(14.8,.0),(19,.0),(19.6,1),(21,.8),(23,.3),(26,.95),(31,.9),(35,.3),(38,0),(52.5,0),(54.5,.85),(60,.6),(64,0))
    out[:,c]+=w*.42+h*.62
# tetes acak
for t in rg.uniform(6,62,500):
    if 14.5<t<19.3 or 35<t<54:continue
    n=int(.03*R);x=np.sin(2*np.pi*rg.uniform(1800,5200)*np.arange(n)/R)*np.exp(-np.arange(n)/R*180);taruh(out,t,x,.018,rg.uniform(-.8,.8))
def wus(t,d=1.2,g=.4,p0=-.7,p1=.7):
    n=int(d*R);u=np.arange(n)/n;x=nz(n);y=np.zeros(n);B=24
    for i in range(B):
        a,b=i*n//B,(i+1)*n//B;f=250+2600*np.sin(np.pi*(i+.5)/B)**2;aa=max(0,a-600);y[a:b]=bp(x[aa:b],f*.6,f*1.5)[a-aa:]
    y=y*np.sin(np.pi*u)**2;p=p0+(p1-p0)*u;taruh(out,t-d/2,np.stack([y*np.sqrt((1-p)/2),y*np.sqrt((1+p)/2)],1),g*1.5)
for a in[(1.1,1.6,.5),(5.6,1.5,.55),(12.7,1.1,.5),(20.1,1.4,.6),(23.2,1.8,.4),(25.6,1.3,.45),(31.5,1.0,.4),(34,1.8,.5),(37,2,.4),(53.2,2.2,.6)]:wus(*a,p0=rg.choice([-.7,.7]),p1=0)
def dentum(t,g=.7,f=46,d=1.6):
    n=int(d*R);s=np.arange(n)/R;taruh(out,t,np.sin(2*np.pi*(f*s+ (40/14)*(1-np.exp(-14*s))))*np.exp(-s*3.2),g)
for t,g in((1.6,.5),(14.45,.75),(19.35,.6),(40.9,.7),(44.6,.6),(48,.75),(51.75,.55),(55.55,.85)):dentum(t,g)
# bip HUD
def bip(t,f=1760,g=.07,d=.06):
    n=int(d*R);s=np.arange(n)/R;taruh(out,t,np.sin(2*np.pi*f*s)*np.minimum(1,s*900)*np.exp(-s*34),g)
for t in(7.7,8.4,9.1,9.8,10.5,11.2,15.2,16,16.8,17.6,27.4):bip(t);bip(t+.09,1320)
# waktu berhenti: dengung + detak
fz=env((0,0),(14.4,0),(14.8,1),(19,1),(19.5,0),(64,0))
for c,f in((0,110),(1,110.7)):out[:,c]+=fz*(np.sin(2*np.pi*f*T)*.05+np.sin(2*np.pi*f*3.01*T)*.012+bp(nz(N),3800,4600)*.02)
for i in range(5):
    n=int(.05*R);taruh(out,14.9+i*.9,bp(nz(n),1800,4200)*np.exp(-np.arange(n)/R*120),.30,(-1)**i*.4)
# kereta
kr=env((0,0),(26.5,0),(28.5,.5),(31,1),(32.3,.7),(34,0),(64,0))
for c in(0,1):out[:,c]+=bp(nz(N),40,170)*kr*1.0
t=28.9
while t<33.2:
    for d in(0,.13):n=int(.12*R);taruh(out,t+d,bp(nz(n),180,900)*np.exp(-np.arange(n)/R*38),.42*np.interp(t,[28.9,31,33.2],[.4,1,.3]))
    t+=np.interp(t,[28.9,31,33],[.75,.42,.36])
for f in(370,466,554):
    n=int(1.1*R);s=np.arange(n)/R;taruh(out,28.55,sum(np.sin(2*np.pi*f*k*s)/k for k in(1,2,3))*np.minimum(1,s*14)*np.minimum(1,(1.1-s)*8),.028,-.2)
# pindai kota
n=int(4.2*R);s=np.arange(n)/R;f=180*(9**(s/4.2));x=np.sin(2*np.pi*np.cumsum(f)/R)*(.6+.4*np.sin(2*np.pi*11*s))*np.sin(np.pi*s/4.2)**.6;taruh(out,40.9,x,.075)
for i in range(46):bip(41+i*.075,2200+30*i,.028,.03)
sh=env((0,0),(44.5,0),(45.2,1),(46.9,1),(47.7,0),(64,0))
for c in(0,1):out[:,c]+=sh*sum(np.sin(2*np.pi*q*(1+.0015*c)*T+c)*(.5+.5*np.sin(2*np.pi*(.7+j*.23)*T+j)) for j,q in enumerate((440,554.4,659.3,830.6)))*.020
# lampu padam
for i,t in enumerate(48+3.6*(np.arange(13)/12)**.8):
    n=int(.35*R);s=np.arange(n)/R;taruh(out,t,bp(nz(n),120,1500)*np.exp(-s*36)*.6+np.sin(2*np.pi*(95-i*3)*s)*np.exp(-s*14),.42,(-1)**i*.5)
n=int(3.4*R);s=np.arange(n)/R;taruh(out,48.1,np.sin(2*np.pi*np.cumsum(230*np.exp(-s*.6))/R)*np.sin(np.pi*s/3.4),.06)
# musik: 96 bpm
bt=60/96;m=lambda k:440*2**((k-69)/12)
def petik(t,k,g=.12,pan=0,d=.7):
    n=int(d*R);s=np.arange(n)/R;f=m(k);taruh(musik,t,(np.sin(2*np.pi*f*s)+.35*np.sin(4*np.pi*f*s)*np.exp(-s*7)+.12*np.sin(6*np.pi*f*s)*np.exp(-s*12))*np.exp(-s*5.5)*np.minimum(1,s*400),g,pan)
def bas(t,k,g=.2,d=.55):
    n=int(d*R);s=np.arange(n)/R;f=m(k);x=sum(np.sin(2*np.pi*f*q*s)/q for q in range(1,7));taruh(musik,t,bp(x,None,420)*np.minimum(1,s*200)*np.exp(-s*3.5),g)
def pad(t,ks,d,g=.03):
    n=int(d*R);s=np.arange(n)/R;e=np.minimum(1,s/1.0)*np.minimum(1,(d-s)/1.0)
    for i,k in enumerate(ks):
        for c in(-1,1):x=sum(np.sin(2*np.pi*m(k)*(1+c*.0025)*q*s+i)/q**1.5 for q in(1,2,3,4));taruh(musik,t,bp(x,None,1500)*e,g,c*.6)
def tok(t,g=.16,hi=True):
    n=int(.06*R);s=np.arange(n)/R;taruh(musik,t,bp(nz(n),6000 if hi else 900,None)*np.exp(-s*(90 if hi else 60)),g*.35,.25 if hi else -.1)
def kik(t,g=.5):
    n=int(.28*R);s=np.arange(n)/R;taruh(musik,t,np.sin(2*np.pi*(48*s+3.2*(1-np.exp(-32*s))))*np.exp(-s*11),g)
A=[([57,60,64,67],33),([53,57,60,64],29),([60,64,67,71],36),([55,59,62,66],31)]
def bagian(t0,t1,kuat,arp=True,dr=True):
    i=0;t=t0
    while t<t1-.05:
        ks,b=A[int((t-t0)/(bt*8))%4];j=i%16
        if j==0:pad(t,ks,min(bt*8,t1-t+.8)+.4,.022*kuat)
        if arp and j%2==0 or arp and j in(3,11):petik(t,ks[(j*3//2)%4]+12,.085*kuat,.5*(-1)**i)
        if j in(0,3,6,10):bas(t,b,.20*kuat)
        if dr:
            if j%4==0:kik(t,.40*kuat)
            if j%2:tok(t,.16*kuat)
            if j in(4,12):tok(t,.30*kuat,False)
        i+=1;t+=bt/2
pad(0,[45,52,57,60],5.8,.04);
for i in range(9):petik(1.6+i*bt*.75,[57,64,69,72,76][i%5]+12*(i>5),.06,.4*(-1)**i)
bagian(5.6,14.4,1);bagian(19.45,27,1);bagian(27,31,.8,True,False);bagian(31,40.6,1.15);pad(40.8,[45,52,57,59],4,.035)
pad(44.6,[53,57,60,64],3.6,.04)
B=[([60,64,67,71],36),([65,69,72,76],29),([57,60,64,67],33),([67,71,74,78],31)];A=B
bagian(55.6,62.4,.95,True,True);pad(62.0,[48,55,60,64,67],2.0,.05);petik(62.4,72,.12,0,1.6);petik(62.4,79,.09,.3,1.6);petik(62.55,84,.08,-.3,1.4)
pad(51.7,[60,67],4.2,.022)
petik(55.58,84,.14,0,1.2);petik(55.72,91,.12,.2,1.2)
# radio
src=open('src/jalur.js').read();L=re.findall(r"\[(\d+(?:\.\d+)?),'([^']+\.)'\]",src[src.index('export const RADIO'):src.index('export const FASE')])
dur=[]
for i,(a,x) in enumerate(L):
    w,sr=sf.read(f'audio/vo/{i:02}.wav');w=resample_poly(w,160,147) if sr==44100 else w
    w=bp(bp(w,320,3600,4),None,3600);w/=np.abs(w).max();w=np.tanh(w*2.4)*.8;n=len(w);dur.append(round(n/R,3));t=float(a)
    w+=bp(nz(n),700,3000)*.022
    k=int(.07*R);taruh(vo,t-.09,bp(nz(k),900,3200)*np.hanning(k),.30);taruh(vo,t,w,.62);q=int(.12*R);taruh(vo,t+n/R+.02,bp(nz(q),900,3400)*np.exp(-np.arange(q)/R*22),.32)
    nk=len(x);
    for c in range(0,nk,2):kk=int(.012*R);taruh(out,t+c/nk*n/R*.92,bp(nz(kk),2500,6000)*np.exp(-np.arange(kk)/R*400),.05)
json.dump(dur,open('src/vo.json','w'))
sd=np.convolve(np.abs(vo),np.ones(4800)/4800,'same');sd=np.clip(sd/.10,0,1);sd=np.convolve(sd,np.ones(7200)/7200,'same')
musik*=env((0,.8),(14.35,1),(14.5,0),(19.4,0),(19.5,1),(62,1),(64,.0))[:,None]
mx=out*(1-.38*sd)[:,None]*.95+musik*(1-.45*sd)[:,None]*1.25+vo[:,None]*1.05
mx*=env((0,0),(.15,1),(63.2,1),(64,0))[:,None]
mx=np.tanh(mx*1.1)/1.1;mx*=.9/np.abs(mx).max();sf.write('audio/campur.wav',mx,R,subtype='PCM_24');print(dur)
for a in range(0,64,4):print(a,round(20*np.log10(np.sqrt((mx[a*R:(a+4)*R]**2).mean())+1e-9),1),end=' | ')

import React from 'react';
import {AbsoluteFill,OffthreadVideo,Img,Audio,staticFile,useCurrentFrame,continueRender,delayRender} from 'remotion';
import * as J from './jalur.js';import VO from './vo.json';
const O='#FF4B2E',P='#F3F1EA',CY='#46E0DE',B='rgba(243,241,234,.80)';
const h=delayRender('font');Promise.all([500,700].map(w=>new FontFace('JB',`url(${staticFile(`font/jetbrains-mono-latin-${w}-normal.woff2`)})`,{weight:String(w)}).load().then(f=>document.fonts.add(f)))).then(()=>continueRender(h));
const ss=J.ss,ang=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.'),dd=n=>String(n).padStart(2,'0');
const Kotak=({x,y,s,c=P,n,l,k=1,o=1,tebal=2})=>{const r=s*(1+(1-k)*.7),q=Math.max(9,r*.42);const g=[[0,0,1,1],[1,0,-1,1],[0,1,1,-1],[1,1,-1,-1]];
 return <div style={{position:'absolute',left:x-r,top:y-r,width:2*r,height:2*r,opacity:o*k}}>
  <svg width={2*r} height={2*r} style={{overflow:'visible',position:'absolute',filter:'drop-shadow(0 0 3px rgba(0,0,0,.75))'}}>{g.map(([a,b,i,j],m)=><path key={m} d={`M${a*2*r+i*q} ${b*2*r}H${a*2*r}V${b*2*r+j*q}`} fill="none" stroke={c} strokeWidth={tebal}/>)}</svg>
  <div style={{position:'absolute',left:2*r+12,top:-3,whiteSpace:'nowrap',fontSize:19,fontWeight:700,lineHeight:'25px'}}><span style={{background:'rgba(8,10,18,.72)',padding:'2px 8px',color:P}}>{n}</span><br/><span style={{background:c===P?'rgba(8,10,18,.72)':c,color:c===P?B:'#0a0b10',padding:'2px 8px',fontSize:16}}>{l}</span></div></div>};
const Batang=({v,c=O,w=300})=><div style={{width:w,height:5,background:'rgba(243,241,234,.18)',marginTop:10,marginLeft:'auto'}}><div style={{width:w*Math.min(1,Math.max(0,v)),height:5,background:c}}/></div>;
export const Misi=()=>{const f=useCurrentFrame(),t=f/30;const k=J.kunci(t),beku=J.beku(t),akhir=ss(60.6,61.4,t);
 const w=20*3600+41*60+7+J.dunia(t)*1.0,jam=`${dd(w/3600|0)}:${dd((w/60|0)%60)}:${dd((w|0)%60)}`;
 const lat=7.4779+k[2]/110574,lon=112.42178+k[0]/110370;const az=(Math.atan2(k[3]-k[0],-(k[5]-k[2]))*180/Math.PI+360)%360;
 const ph=[...J.FASE].reverse().find(q=>t>=q[0])[1];const hud=ss(.2,.9,t);
 const ri=J.RADIO.findIndex(([a],i)=>t>=a-.1&&t<a+VO[i]+1.35),rd=ri>=0?J.RADIO[ri]:null;
 const huruf=rd?Math.max(0,Math.min(rd[1].length,Math.floor((t-rd[0])/(VO[ri]*.92)*rd[1].length))):0,bicara=rd&&t>rd[0]&&t<rd[0]+VO[ri];
 const tags=J.TAG.map((g,i)=>{if(t<g.a||t>g.b)return null;const s=J.layar(t,g.p);if(!s||s.z>g.maks||s.z<2.2||s.x<70||s.x>1760||s.y<150||s.y>900)return null;const f0=1080/2/Math.tan(k[6]*Math.PI/360);const r=g.r*f0/s.z;if(r>330)return null;
   const o=ss(g.maks,g.maks*.86,s.z)*ss(2.2,3.6,s.z)*ss(g.a,g.a+.25,t)*(1-ss(g.b-.25,g.b,t));return{i,s,r,o,n:g.n,l:g.l||'BUKAN INI',z:s.z}}).filter(Boolean).sort((a,b)=>a.z-b.z);
 const pakai=[],box=[];for(const a of tags){const L=[a.s.x-a.r,a.s.y-a.r,a.s.x+a.r+175,a.s.y+a.r];if(box.some(q=>L[0]<q[2]+8&&L[2]>q[0]-8&&L[1]<q[3]+8&&L[3]>q[1]-8))continue;box.push(L);pakai.push(a);if(pakai.length>=4)break}
 // penghitung
 let c;const nG=J.TAG.filter(g=>g.a===7.6).length,nT=J.TAG.filter(g=>g.a===14.2).length;
 if(t<6.2)c=['BANGUNAN TERPETAKAN',ang(J.JML*ss(1,5.9,t)),ss(1,5.9,t)];
 else if(t<13)c=['GEROBAK DICEK',`${Math.floor(nG*Math.min(1,Math.max(0,(t-7.6)/4)))} / ${nG}`,(t-7.6)/4];
 else if(t<22)c=['WARUNG DICEK',`${Math.floor(nT*Math.min(1,Math.max(0,(t-14.4)/5)))} / ${nT}`,(t-14.4)/5];
 else if(t<34)c=['PENUMPANG DITANYA',t<28.3?'0 / 1':'1 / 1',ss(27,28.3,t)];
 else if(t<40.6)c=['JARAK KE CINDE BARU',ang(Math.hypot(k[0],k[2]))+' M',1-Math.hypot(k[0],k[2])/1000];
 else if(t<44.5)c=['BANGUNAN TERPINDAI',ang(J.JML*ss(40.9,44.3,t)),ss(40.9,44.3,t),CY];
 else if(t<47.7)c=['AROMA KUAH','MELACAK',ss(44.5,47,t),'#F4D85A'];
 else {const u=ss(47.9,51.6,t);const v=t>=51.6?1:Math.max(1,Math.round(J.JML*Math.pow(1/J.JML,u)));c=['LAMPU MENYALA',ang(v),Math.max(.004,v/J.JML)]}
 const kun=ss(55.5,55.95,t),kd=J.layar(Math.max(55,t),J.lokal(0,2.6,.4));
 const putar=az;const garis=[];for(let d=-60;d<=60;d+=5){const a=Math.round((putar+d)/5)*5,x=(a-putar)*7;if(Math.abs(x)>300)continue;const m=(a+360)%360,na={0:'U',45:'TL',90:'T',135:'TG',180:'S',225:'BD',270:'B',315:'BL'}[m];garis.push([x,na||(m%15===0?dd(m):null),!!na,m])}
 
 return <AbsoluteFill style={{background:'#05060c',fontFamily:'JB',color:P,fontWeight:500,textShadow:'0 0 4px rgba(4,6,14,.95),0 1px 10px rgba(4,6,14,.75)'}}>
 <OffthreadVideo src={staticFile('latar.mp4')} muted/><Audio src={staticFile('campur.wav')}/>
 <AbsoluteFill style={{background:'linear-gradient(180deg,rgba(4,6,14,.55),transparent 17%,transparent 80%,rgba(4,6,14,.68))',opacity:hud}}/>
 <AbsoluteFill style={{background:'linear-gradient(180deg,transparent 62%,rgba(4,6,14,.82))',opacity:ss(44.5,45.1,t)*(1-ss(47.2,47.8,t))}}/>
 {beku&&<AbsoluteFill style={{boxShadow:`inset 0 0 0 3px ${O}`,opacity:.75}}/>}
 {/* label peta */}
 {J.PETA.map(([n,m,p,a,b])=>{if(t<a||t>b)return null;const s=J.layar(t,p);if(!s||s.x<60||s.x>1640||s.y<130||s.y>940)return null;const o=ss(a,a+.35,t)*(1-ss(b-.35,b,t));return <div key={n} style={{position:'absolute',left:s.x,top:s.y,opacity:o}}><div style={{position:'absolute',width:1.5,height:62,background:P,bottom:0,left:0}}/><div style={{position:'absolute',left:-4,top:-4,width:9,height:9,background:O}}/><div style={{position:'absolute',bottom:44,left:12,whiteSpace:'nowrap',fontSize:22,fontWeight:700,textShadow:'0 0 8px #000,0 0 3px #000'}}>{n}{m?<span style={{color:B,fontWeight:500}}>{'  '+m}</span>:null}</div></div>})}
 {pakai.map(a=><Kotak key={a.i} x={a.s.x} y={a.s.y} s={a.r} n={a.n} l={a.l} o={a.o}/>)}
 {/* kunci sasaran */}
 {t>51.7&&t<55.4&&(()=>{const s=J.layar(t,J.lokal(0,2.6,.4));return s?<Kotak x={s.x} y={s.y} s={Math.min(330,Math.max(34,5.6*1080/2/Math.tan(k[6]*Math.PI/360)/s.z))} c={O} n="SUMBER CAHAYA" l="1 TERSISA" k={ss(51.7,52.1,t)} o={1-ss(54.6,55.2,t)}/>:null})()}
 {kun>0&&kd&&(()=>{const q=1+(1-kun)*.25,ww=1010*q,hh=700*q,cx=880,cy=520;return <div style={{position:'absolute',left:cx-ww/2,top:cy-hh/2,width:ww,height:hh,opacity:kun*(1-akhir)}}><svg width={ww} height={hh} style={{overflow:'visible'}}>{[[0,0,1,1],[1,0,-1,1],[0,1,1,-1],[1,1,-1,-1]].map(([a,b,i,j],m)=><path key={m} d={`M${a*ww+i*78} ${b*hh}H${a*ww}V${b*hh+j*78}`} fill="none" stroke={O} strokeWidth={6}/>)}</svg>
  <div style={{position:'absolute',left:-3,top:-58,background:O,color:'#fff',fontWeight:700,fontSize:32,padding:'5px 16px',whiteSpace:'nowrap',opacity:t%.24<.12&&t<56.3?.35:1}}>KETEMU: SAEHYO RAMEN</div></div>})()}
 {/* pojok kiri atas */}
 <div style={{position:'absolute',left:60,top:48,opacity:hud}}><div style={{display:'flex',alignItems:'center',gap:14,fontSize:30,fontWeight:700}}><div style={{width:20,height:20,background:O}}/>MOJOKERTO</div><div style={{fontSize:20,color:beku?O:B,marginTop:8}}>{ph}</div></div>
 {/* kompas */}
 <div style={{position:'absolute',left:660,width:600,top:46,height:56,opacity:hud*.95*(1-akhir),overflow:'hidden',WebkitMaskImage:'linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)'}}>{garis.map(([x,n,b,m])=><div key={m} style={{position:'absolute',left:300+x}}><div style={{width:1.5,height:b?14:8,background:P,opacity:b?1:.6}}/>{n&&<div style={{position:'absolute',top:19,left:-30,width:60,textAlign:'center',fontSize:b?21:15,fontWeight:b?700:500,color:b?P:B}}>{n}</div>}</div>)}</div><div style={{position:'absolute',left:954,top:32,opacity:hud*(1-akhir),borderLeft:'6px solid transparent',borderRight:'6px solid transparent',borderTop:`10px solid ${O}`}}/>
 {/* kanan atas */}
 <div style={{position:'absolute',right:60,top:44,textAlign:'right',opacity:hud*(1-akhir)}}><div style={{fontSize:34,fontWeight:700,color:beku?O:P}}>{beku?'❚❚ ':''}{jam} WIB</div><div style={{fontSize:19,color:B,marginTop:4,lineHeight:'28px'}}>{lat.toFixed(5).replace('.',',')} LS  {lon.toFixed(5).replace('.',',')} BT<br/>KETINGGIAN {ang(Math.max(1,k[1]))} M</div></div>
 {/* daftar */}
 <div style={{position:'absolute',left:60,bottom:54,fontSize:21,opacity:hud*ss(5.4,6.2,t)*(1-akhir)}}>{J.DAFTAR.map(([n,a,b],i)=>{const st=t<a?'TUNGGU':t<b?(i<3?'CEK':t<44.5?'PINDAI':'CARI'):i<3?'BERSIH':'KETEMU',on=t>=a&&t<b,ok=st==='KETEMU';return <div key={n} style={{display:'flex',alignItems:'center',height:33,color:on||ok?P:B,fontWeight:on||ok?700:500}}><div style={{width:12,height:12,marginRight:14,border:`2px solid ${on||ok?O:B}`,background:ok||(on&&t%.6<.3)?O:st==='BERSIH'?B:'transparent'}}/><div style={{width:210}}>{n}</div><div style={{color:on||ok?O:B}}>{st}</div></div>})}</div>
 {/* radio */}
 {rd&&<div style={{position:'absolute',left:460,width:1000,bottom:66,textAlign:'center',opacity:(1-ss(rd[0]+VO[ri]+1.05,rd[0]+VO[ri]+1.35,t))}}><div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:12,fontSize:18,color:B,height:26}}>RADIO<div style={{display:'flex',gap:3,alignItems:'center'}}>{Array.from({length:17},(_,i)=><div key={i} style={{width:3,height:bicara?4+18*Math.abs(Math.sin(f*.9+i*1.7)*Math.sin(f*.37+i*.6)):3,background:O}}/>)}</div></div><div style={{fontSize:41,fontWeight:700,marginTop:8,whiteSpace:'nowrap',textShadow:'0 2px 14px rgba(0,0,0,.9),0 0 4px rgba(0,0,0,.8)'}}>{rd[1].slice(0,huruf)}<span style={{display:'inline-block',width:20,height:36,background:O,marginLeft:7,verticalAlign:-5,opacity:huruf<rd[1].length||t%.5<.28?1:0}}/></div></div>}
 {/* penghitung */}
 <div style={{position:'absolute',right:60,bottom:58,textAlign:'right',opacity:hud*(1-akhir)}}>{t>=44.5&&t<47.8&&<div style={{marginBottom:20,opacity:ss(44.6,45.1,t)*(1-ss(47.2,47.7,t)),fontSize:18}}><div style={{fontWeight:700,marginBottom:8,fontSize:21}}>PETA AROMA KUAH</div><div style={{width:300,height:12,marginLeft:'auto',background:'linear-gradient(90deg,#2a0d3a,#8d2a8f,#e04fb0,#f7e07a)'}}/><div style={{display:'flex',justifyContent:'space-between',width:300,marginLeft:'auto',color:B,marginTop:5}}><span>TIPIS</span><span>PEKAT</span></div></div>}
 <div style={{fontSize:19,color:B}}>{c[0]}</div><div style={{fontSize:46,fontWeight:700,lineHeight:'54px',color:c[0]==='LAMPU MENYALA'&&t>51.6?O:P}}>{c[1]}</div><Batang v={c[2]} c={c[3]}/></div>
 {/* kartu akhir */}
 {akhir>0&&<AbsoluteFill style={{opacity:akhir}}><AbsoluteFill style={{background:'linear-gradient(90deg,rgba(6,7,13,0) 46%,rgba(6,7,13,.84) 62%,rgba(6,7,13,.94))'}}/><div style={{position:'absolute',right:70,top:215,width:760,transform:`translateX(${(1-akhir)*50}px)`}}>
  <Img src={staticFile('menu/curry.webp')} style={{width:430,display:'block',margin:'0 auto 6px 90px',transform:`rotate(${(1-akhir)*-10}deg)`}}/>
  <div style={{background:O,display:'inline-block',color:'#fff',fontSize:24,fontWeight:700,padding:'5px 14px'}}>KETEMU</div><div style={{fontSize:86,fontWeight:700,lineHeight:'100px',whiteSpace:'nowrap',letterSpacing:-3}}>SAEHYO RAMEN</div>
  <div style={{fontSize:27,lineHeight:'42px',color:P,marginTop:8}}>Jl. Cinde Baru Tengah, Prajurit Kulon<br/>Kota Mojokerto<br/><b>Selasa-Minggu 12.00-22.00</b><span style={{color:B}}>  Senin libur</span></div><div style={{fontSize:32,fontWeight:700,color:'#FF7A5E',marginTop:10}}>@saehyoramen_</div></div></AbsoluteFill>}
 <div style={{position:'absolute',left:60,bottom:24,fontSize:16,color:B,opacity:ss(57,58,t)}}>Data peta © kontributor OpenStreetMap. Suara dibuat dengan AI.</div>
 <AbsoluteFill style={{background:'#05060c',opacity:1-ss(0,.25,t)}}/>
 </AbsoluteFill>};

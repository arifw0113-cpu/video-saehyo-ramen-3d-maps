import * as THREE from 'three';
import {Tukang,kanvas,gambar,motor,pohon} from './tukang.js';
import {lantaiBasah} from './tempat.js';
import {KED} from './jalur.js';
import {matGambar} from './bahan.js';
// huruf papan nama dijiplak dari papan asli kedai (koordinat potongan foto 1500x569)
const HB=[[36,[[338,250],[236,250],[216,270],[216,326]],[[196,322],[300,312],[318,326],[318,392],[300,408],[194,408]]],
[36,[[364,242],[502,242]],[[396,250],[396,372],[368,414]],[[484,242],[484,414]],[[400,333],[484,333]]],
[36,[[530,244],[668,244]],[[552,232],[552,386],[574,409],[668,409]],[[552,334],[668,334]]],
[36,[[750,238],[750,428]],[[842,238],[842,430]],[[722,339],[842,339]]],
[36,[[902,244],[902,318],[920,336],[1026,336]],[[1008,244],[1008,404],[986,426],[904,426]]],
[36,[[1066,280],[1086,262],[1148,262],[1167,280],[1167,404],[1148,424],[1086,424],[1066,404],[1066,270]]]];
const HK=[[15,[[527,458],[527,536]],[[516,464],[572,464],[572,494],[530,498]],[[545,498],[580,532]]],[15,[[588,464],[636,464]],[[600,466],[600,508],[586,534]],[[630,460],[630,536]],[[602,504],[630,504]]],
[15,[[652,536],[652,464],[674,500],[698,464],[698,538]]],[15,[[716,464],[768,464]],[[727,458],[727,530],[770,530]],[[727,498],[766,498]]],[15,[[788,536],[788,464],[834,520]],[[834,460],[834,522],[822,538]]]];
function huruf(g,x,y,k,warna,dy=0){g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle=warna;g.lineJoin='miter';g.lineCap='butt';for(const[set,o]of[[HB,0],[HK,dy]])for(const[w,...ls]of set){g.lineWidth=w;for(const l of ls){g.beginPath();l.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]+o));g.stroke()}}g.restore()}
export function buatKedai(T){ // T: {genin,curry,logo} gambar
 const G=new THREE.Group(),L=[];const c=new THREE.Vector3();const K=1.15;G.position.set(...KED.p);G.rotation.y=KED.ry;G.scale.setScalar(K);G.updateMatrixWorld(true);
 const lamp=(x,y,z,col,k,r)=>{c.set(x,y,z).applyMatrix4(G.matrixWorld);L.push({p:c.toArray(),c:col,k,r,kedai:1})};
 const t=new Tukang(),F=.5,kayu='#8a4a22',kg='#7a3413',tb='#cfc5b0';
 // halaman, teras, tangga
 G.add(lantaiBasah(13.5,7.2,1.6,6.1,0,.09,1.8,'vec3(.20,.19,.17)'));
 t.box(.1,F/2,1.2,8.5,F,2.6,'#8b867c');t.box(.1,F/2-.09,2.75,8.5,F-.18,.55,'#9a958a');t.box(.1,.08,3.25,8.5,.16,.55,'#a39e92');
 t.box(6,.2,-1,4,.4,6.5,'#7f7a70');t.box(6,.1,2.6,4,.2,.7,'#969185');
 // dinding depan (dengan lubang): potongan kotak
 const D=(x0,x1,y0,y1,col=tb,z=0,d=.2)=>t.box((x0+x1)/2,F+(y0+y1)/2,z-d/2,x1-x0,y1-y0,d,col);
 D(-3.9,-2.42,0,2.9);D(-2.42,-1.43,0,1.12);D(-1.43,-.88,0,2.9);D(-.88,1.27,0,1.12);D(1.27,1.84,0,2.9);D(2.94,4.05,0,2.9);D(-2.42,-1.43,2.58,2.9);D(-.88,1.27,2.34,2.9);D(1.84,2.94,2.62,2.9);
 // lengkung pojok jendela kiri & pintu
 const leng=(x0,x1,yb,yt)=>{const w=(x1-x0)/2,cx=(x0+x1)/2,s=new THREE.Shape();s.moveTo(-w,0);s.lineTo(-w,w+.02);s.lineTo(w,w+.02);s.lineTo(w,0);s.absarc(0,0,w,0,Math.PI,false);const g=new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false,curveSegments:20});t.add(g,t.mat(cx,F+yt-w,-.2),tb);
   const f=new THREE.TorusGeometry(w-.03,.045,8,24,Math.PI);t.add(f,t.mat(cx,F+yt-w,.02),kayu);for(const x of[x0+.03,x1-.03])t.box(x,F+(yb+yt-w)/2,.02,.09,yt-w-yb,.09,kayu)};
 leng(-2.42,-1.43,1.12,2.6);leng(1.84,2.94,0,2.64);t.box(-1.92,F+1.12,.03,1.1,.09,.14,kayu);
 for(const y of[1.45,1.78,2.11])t.box(-1.92,F+y,0,.96,.03,.05,kayu);t.box(-1.92,F+1.62,0,.03,1,.05,kayu);
 // jendela besar + kisi
 t.box(.2,F+1.12,.03,2.25,.09,.16,kayu);t.box(.2,F+2.03,.02,2.2,.07,.09,kayu);for(const x of[-.86,1.26])t.box(x,F+1.7,.02,.09,1.2,.1,kayu);for(const y of[1.35,1.58,1.81])t.box(.2,F+y,0,2.1,.03,.05,kayu);for(const x of[-.33,.2,.73])t.box(x,F+1.72,0,.03,1.2,.05,kayu);t.batang([-.86,F+2.03,.03],[-.5,F+2.34,.03],.04,kayu);t.batang([1.26,F+2.03,.03],[.9,F+2.34,.03],.04,kayu);
 // papan kayu bawah
 for(let x=-1.5;x<1.84;x+=.128)t.box(x+.064,F+.55,.035,.118,1.1,.07,Math.round(x*50)%3?'#9c4a1c':'#8a4018');t.box(.17,F+1.1,.05,3.4,.05,.12,kg);
 // interior
 const dalam=kanvas(1024,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ffeccb');q.addColorStop(1,'#c99a62');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#7d9aa5';g.fillRect(560,120,330,392);g.fillStyle='#e9e2d0';for(let i=0;i<3;i++)g.fillRect(585+i*100,150,80,110);
  const wr=['#f08a9b','#e4d34a','#8dcf6a','#f2a24d','#f6f0dc'];for(let i=0;i<33;i++){g.fillStyle=wr[i*7%5];g.fillRect(290+(i%11)*23,215+(i/11|0)*26,20,21)}
  g.fillStyle='#6b3a1b';for(let y=0;y<4;y++)g.fillRect(20,130+y*74,220,9);let r=3;for(let y=0;y<4;y++)for(let x=26;x<232;){r=r*16807%2147483647;const a=7+r%9;g.fillStyle=`hsl(${r%360},45%,${28+r%35}%)`;g.fillRect(x,74+y*74,a,55-r%14);x+=a+1}
  g.fillStyle='#fffbe9';for(const x of[330,520,760]){g.beginPath();g.arc(x,46,20,0,7);g.fill()}});
 const dl=gambar(dalam,5.3,2.65,.15,F+1.45,-1.9,0,.50);G.add(dl);t.box(0,F+2.95,-1,8,.1,2,'#efe6d2');t.box(-3.8,F+1.4,-1,.1,2.8,2,tb);t.box(1.62,F+1.4,-1,.08,2.8,1.9,tb);t.box(3.2,F+1.4,-1.2,.08,2.8,2.2,'#b8bfc0');t.box(2.4,F+1.4,-2.2,1.6,2.8,.05,'#c4cccc',{glow:.18});t.box(2.4,F+.02,-1,1.5,.04,2.2,'#8f8a80');
 t.box(2.6,F+.85,-2.1,.34,.16,.3,'#fbfbf6',{glow:.25});t.add(new THREE.TorusGeometry(.17,.03,6,18),t.mat(2.6,F+1.45,-2.14),'#fff',.3);t.box(2.05,F+.55,-1.4,.5,1.1,.6,kayu);
 // koki di balik jendela ditaruh orang.js
 // teras atas: atap seng gelombang
 for(let i=0;i<56;i++)t.cyl(-4.05+i*.147,F+2.98,.66,.076,1.75,i%2?'#23262b':'#2d3136',{rx:Math.PI/2+.17,seg:6});t.box(0,F+2.84,1.52,8.3,.09,.06,'#c8371f');for(const x of[-3.2,-1.3,.4,2.1,3.7])t.box(x,F+2.86,.7,.05,.06,1.6,'#3b2a20',{rx:.17});
 // fasad atas hijau
 t.box(.05,F+4.85,-.35,8.1,3.7,.3,'#4d5a34');t.box(.05,F+6.74,-.3,8.3,.12,.5,'#23281d');t.box(3.98,F+2.0,.65,.34,5.0,1.9,'#a9a697');t.box(-3.95,F+2.0,.65,.3,5.0,1.9,'#a9a697');t.box(.05,F+1.5,-3.6,8.1,9,.2,'#555');t.box(-4,F+3,-2,.15,7,3.4,'#6a6a60');t.box(4.05,F+3,-2,.15,7,3.4,'#6a6a60');
 // papan nama
 const pn=kanvas(1500,620,(g,w,h)=>{g.fillStyle='#d6ab12';g.fillRect(0,0,w,h);g.fillStyle='#20271c';g.fillRect(58,52,w-116,h-104);huruf(g,-55+(1500-1380)/2,-70+20,1.0+.06,'#f1f3cf',4)});
 const P=gambar(pn,2.75,1.137,.1,F+4.35,.03,0,.52);G.add(P);t.box(.1,F+4.35,-.06,2.82,1.2,.14,'#a88208');
 for(const x of[-.9,1.1]){t.batang([x,F+5.25,-.2],[x,F+5.35,.55],.02,'#222');t.cyl(x,F+5.3,.6,.09,.14,'#2a2a2a',{r2:.05});t.cyl(x,F+5.22,.6,.075,.02,'#ffffd8',{glow:14});lamp(x,F+5.05,.75,[.95,1,.55],3.0,6.5)}
 // spanduk genin
 const sp=kanvas(1400,250,(g,w,h)=>{g.fillStyle='#e6d6b4';g.fillRect(0,0,w,h);g.fillStyle='#3a2a22';g.beginPath();g.moveTo(560,0);g.lineTo(930,0);for(let i=0;i<=10;i++)g.lineTo(925+(i%2?38:-10),i*25);g.lineTo(520,250);g.fill();g.drawImage(T.genin.image,610,4,250,243);g.textBaseline='middle';g.fillStyle='#2b2320';g.font='92px Gasoek';g.textAlign='left';g.fillText('GENIN',60,72);g.fillText('RAMEN',60,168);g.fillStyle='#d1331f';g.font='46px Anton';g.fillText('MULAI DARI',985,58);g.font='138px Anton';g.fillText('15.000',975,158)});
 G.add(gambar(sp,2.9,.518,.2,F+2.60,.16,0,.12));
 // kanji 信 愛
 for(const[k,x]of[['信',-1.16],['愛',1.55]]){t.box(x,F+1.62,.05,.5,.5,.08,'#8f3d16');G.add(gambar(kanvas(256,256,g=>{g.fillStyle='#a34a1c';g.fillRect(0,0,256,256);g.fillStyle='#fbf6e8';g.font='190px ZenBlack';g.textAlign='center';g.textBaseline='middle';g.fillText(k,128,134)}),.44,.44,x,F+1.62,.1,0,.07))}
 G.add(gambar(kanvas(256,110,g=>{g.fillStyle='#f5f0e2';g.fillRect(0,0,256,110);g.fillStyle='#1d1d1d';g.font='72px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('OPEN',128,60)}),.32,.14,1.56,F+1.99,.12,0,.12));
 // noren
 const nr=kanvas(560,300,g=>{g.fillStyle='#d2281f';g.fillRect(0,0,560,300);g.clearRect(276,40,8,260);g.fillStyle='#fff6ea';g.font='118px ZenBlack';g.textAlign='center';g.textBaseline='middle';['よ','う','こ','そ'].forEach((c,i)=>g.fillText(c,[82,205,352,478][i],160))});G.add(gambar(nr,1.06,.568,2.39,F+2.08,.04,0,.22));
 // lampion
 const lp=kanvas(256,256,g=>{g.fillStyle='#e8301f';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=17){g.fillStyle='rgba(90,0,0,.5)';g.fillRect(0,y,256,3)}g.fillStyle='#1b0a08';g.font='88px ZenBlack';g.textAlign='center';for(const x of[64,192]){g.fillText('拉',x,108);g.fillText('麺',x,204)}});const lm=matGambar(lp,1.05);
 const lampion=(x,y,z,s=1,k=1.6)=>{const g=new THREE.LatheGeometry([0,.1,.25,.5,.75,.9,1].map(v=>new THREE.Vector2(.13*s*Math.pow(Math.sin(Math.PI*(.12+v*.76)),.55),(v-.5)*.52*s)),20);const m=new THREE.Mesh(g,lm);m.position.set(x,y,z);m.rotation.y=.9;G.add(m);t.cyl(x,y+.28*s,z,.07*s,.05*s,'#111');t.cyl(x,y-.28*s,z,.07*s,.05*s,'#111');t.cyl(x,y+.5*s,z,.006,.4*s,'#222');if(k)lamp(x,y,z+.12,[1,.22,.12],k,4)};
 lampion(-1.42,F+2.42,.42,1.12);lampion(1.76,F+2.42,.42,1.12);
 for(const x of[-1.42,1.76]){t.cyl(x,F+2.83,.62,.06,.1,'#ddd');t.cyl(x,F+2.77,.62,.05,.03,'#fff6da',{glow:18});lamp(x,F+2.55,1.0,[1,.80,.52],2.9,8.5)}
 lamp(-.4,F+2.1,-.9,[1,.84,.58],1.2,4.5);lamp(2.4,F+2.3,-.8,[.95,.95,.9],1.2,4);
 for(const[x,y]of[[-3.95,1.5],[3.97,1.5]]){t.box(x,F+y,1.65,.1,.24,.1,'#1a1a1a');t.box(x,F+y+.13,1.66,.08,.02,.07,'#fff0cc',{glow:14});lamp(x*.97,F+y+.35,1.85,[1,.86,.6],1.5,3.4)}
 // menu di dinding + tablet
 t.box(-1.22,F+1.02,.1,.42,.22,.04,'#1c2ea8',{glow:.8});
 // gang samping: tembok, tiang, lampu gantung, bendera
 t.box(8.2,1.9,-.6,.2,3.8,7.4,'#77746b');t.box(6.1,1.9,-4,4.2,3.8,.2,'#7f7d74');for(const x of[4.9,7.6])for(const z of[-3.2,1.6])t.box(x,1.6,z,.08,2.8,.08,kayu);t.box(6.25,3.02,1.6,2.8,.08,.08,kayu);t.box(6.25,3.02,-3.2,2.8,.08,.08,kayu);t.box(6.2,3.14,-.8,3,.05,5.2,'#7c5a3c',{rz:.05});
 for(let i=0;i<9;i++){const z=1.5-i*.55,y=2.75-.12*Math.sin(i*1.05);t.bola(5.0,y,z,.045,'#ffe7b0',{glow:13});if(i%3==0)lamp(5.2,y-.1,z,[1,.76,.42],2,5)}
 lampion(5.35,2.45,1.35,.95,1);lampion(5.75,2.5,.6,.9,0);lampion(5.35,2.45,-.4,.9,1);
 const bd=kanvas(700,560,g=>{g.fillStyle='#cf2422';g.fillRect(0,0,700,560);g.save();g.translate(0,0);huruf(g,-40,30,.56,'#fbf3e6',0);g.restore()});
 const bg=new THREE.PlaneGeometry(1.62,1.3,18,10),ba=bg.attributes.position;for(let i=0;i<ba.count;i++)ba.setZ(i,.05*Math.sin(ba.getX(i)*5+ba.getY(i)*2));bg.computeVertexNormals();const bm=new THREE.Mesh(bg,matGambar(bd,.16));bm.position.set(6.85,2.28,1.68);G.add(bm);
 lamp(6.6,3.0,2.8,[1,.80,.55],2.2,6);
 // meja kursi
 const meja=(x,y,z,ry=0)=>{const s=t.dasar;t.dasar=t.mat(x,y,z,ry);t.box(0,.73,0,1.15,.045,.7,'#a8743c');for(const a of[-.5,.5])for(const b of[-.28,.28])t.box(a,.36,b,.055,.72,.055,'#8f5f2e');t.dasar=s},kursi=(x,y,z,ry=0)=>{const s=t.dasar;t.dasar=t.mat(x,y,z,ry);t.box(0,.45,0,.44,.04,.42,'#b9854a');for(const a of[-.19,.19]){t.box(a,.22,.18,.045,.44,.045,'#94672f');t.box(a,.47,-.19,.045,.94,.045,'#94672f')}for(const h of[.62,.75,.88])t.box(0,h,-.19,.42,.075,.022,'#b9854a');t.dasar=s};
 meja(-2.45,F,1.2);meja(.3,F,1.2);meja(5.9,.4,-1);meja(6.3,.4,.8);
 for(const mx of[-2.45,.3]){kursi(mx-.9,F,1.2,Math.PI/2);kursi(mx+.9,F,1.2,-Math.PI/2);kursi(mx,F,1.95,Math.PI)}for(const[a,b]of[[5.1,-1],[6.7,-1],[5.5,.8],[7.1,.8]])kursi(a,.4,b,a<6?Math.PI/2:-Math.PI/2);
 // mangkuk + gelas di meja
 const mk=(x,y,z)=>{const g=new THREE.LatheGeometry([[0,0],[.05,0],[.06,.012],[.10,.045],[.125,.085],[.13,.09],[.12,.082],[.0,.07]].map(p=>new THREE.Vector2(...p)),28);t.add(g,t.mat(x,y,z),'#17181c');t.cyl(x,y+.071,z,.112,.004,'#c98a3a',{seg:24});for(let i=0;i<9;i++)t.torus(x+.03*Math.cos(i*2.4),y+.075,z+.03*Math.sin(i*2.4),.03+.006*(i%5),.0045,'#f0d9a0',{rx:Math.PI/2,seg:14});t.bola(x+.05,y+.082,z+.05,.026,'#fff4e0',{sy:.5});t.bola(x+.05,y+.09,z+.05,.014,'#f09a1c',{sy:.5});t.box(x-.06,y+.10,z-.05,.07,.08,.006,'#142015',{rx:-.4,ry:.6});for(let i=0;i<8;i++)t.box(x-.01+.018*Math.cos(i),y+.084,z-.02+.018*Math.sin(i*2),.012,.005,.006,'#5fae3c',{ry:i});t.batang([x-.02,y+.095,z+.16],[x+.05,y+.10,z-.16],.004,'#6b2d14')},gl=(x,y,z,c)=>{t.cyl(x,y+.07,z,.034,.14,c,{r2:.04,glow:.12})};
 for(const[mx,my,mz]of[[-2.45,F,1.2],[.3,F,1.2],[5.9,.4,-1],[6.3,.4,.8]]){mk(mx-.3,my+.753,mz);mk(mx+.3,my+.753,mz+.05);gl(mx-.08,my+.753,mz-.2,'#c9a52a');gl(mx+.5,my+.753,mz-.2,'#b4562a');t.cyl(mx,my+.83,mz,.03,.15,'#c22f22')}
 // pot tanaman
 for(const[x,z]of[[3.5,1.9],[4.55,2.2]]){t.cyl(x,(x<4?F:.2)+.16,z,.15,.32,'#2b2d30',{r2:.19});for(let i=0;i<14;i++){const a=i*2.4,h=.45+.35*((i*7)%5)/5;t.batang([x,(x<4?F:.2)+.3,z],[x+Math.cos(a)*.22,(x<4?F:.2)+.3+h,z+Math.sin(a)*.22],.012,i%3?'#6f9a2f':'#c6c23a')}}
 G.add(t.mesh());
 // motor parkir
 const mt=(col,h,ls)=>G.add(motor(col,h).inst(ls.map(([x,z,ry])=>new Tukang().mat(x,.1,z,ry))));mt('#14161b','#0e0f12',[[-3.6,5.0,1.9],[3.25,5.0,1.25]]);mt('#6d7278','#1a1b1f',[[-2.45,5.1,1.75]]);mt('#7c1717','#e9e4d8',[[4.4,5.15,1.4]]);
 return{G,L};
}

import * as THREE from 'three';
export const NL=12;
export const U={uT:{value:0},uW:{value:0},uFog:{value:new THREE.Color(.0125,.0165,.031)},uFogD:{value:.00016},uLP:{value:Array.from({length:NL},()=>new THREE.Vector4())},uLC:{value:Array.from({length:NL},()=>new THREE.Vector3())},
 uBangun:{value:1e5},uPindai:{value:0},uPK:{value:0},uAroma:{value:0},uMati:{value:1e5},uRef:{value:null},uRes:{value:new THREE.Vector2(1920,1080)},uRefOn:{value:0},uAmb:{value:1},uBor:{value:0}};
export const GL=/*glsl*/`
uniform float uT,uW,uFogD,uBangun,uPindai,uPK,uAroma,uMati,uRefOn,uAmb,uBor;uniform vec3 uFog;uniform vec4 uLP[${NL}];uniform vec3 uLC[${NL}];uniform sampler2D uRef;uniform vec2 uRes;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .5*ns(p)+.27*ns(p*2.1+7.)+.14*ns(p*4.3+3.)+.09*ns(p*8.7);}
float nyala(vec2 c){float d=length(c);return step(d*(.75+.5*h2(floor(c))),uMati);}
float terpindai(vec2 c){float d=length(c-vec2(-60.,120.));return smoothstep(0.,30.,uPindai-d);}
vec3 ramp(float h){return h<.5?mix(vec3(.10,.03,.42),vec3(.86,.08,.52),h*2.):mix(vec3(.86,.08,.52),vec3(1.,.78,.22),h*2.-1.);}
float bau(vec2 c){float d=length(c);return clamp(exp(-d*d/90000.)*.62+exp(-d/420.)*.45+.28*exp(-d/1500.)*ns(c*.008)+.16*ns(c*.02+9.),0.,1.);}
vec3 cahaya(vec3 p,vec3 n){vec3 s=mix(vec3(.010,.012,.020),vec3(.022,.029,.058),n.y*.5+.5)*uAmb;
 for(int i=0;i<${NL};i++){vec3 d=uLP[i].xyz-p;float r2=dot(d,d),R=uLP[i].w;float w=clamp(1.-r2/(R*R),0.,1.);float nl=max(dot(n,d)/sqrt(r2+.01),0.)*.8+.2;s+=uLC[i]*w*w*nl/(r2+1.2);}return s;}
vec3 kabut(vec3 c,vec3 p){float d=length(p-cameraPosition);float f=1.-exp(-d*uFogD);return mix(c,uFog*(1.+.12*smoothstep(400.,0.,p.y)),f);}
`;
export const VS=/*glsl*/`varying vec3 vP,vN;varying vec2 vUv;\n`;
const mk=(o)=>{const m=new THREE.ShaderMaterial({uniforms:{...U,...(o.uniforms||{})},vertexShader:GL.replace(/vec3 cahaya[\s\S]*$/,'')+VS+o.vs,fragmentShader:GL+VS+o.fs,side:o.side??THREE.FrontSide,transparent:!!o.transparent,depthWrite:o.depthWrite??true,blending:o.blending??THREE.NormalBlending,vertexColors:!!o.vertexColors,defines:o.defines||{}});return m};
export const shader=mk;
// benda berwarna per titik (kotak dll): color=albedo, glow=pancaran sendiri
export const matBenda=()=>mk({vertexColors:true,vs:`attribute float glow;varying vec3 vC;varying float vG;void main(){vC=color;vG=glow;vec4 w=modelMatrix*vec4(position,1.);
#ifdef USE_INSTANCING
w=modelMatrix*instanceMatrix*vec4(position,1.);vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
#else
vN=normalize(mat3(modelMatrix)*normal);
#endif
vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fs:`varying vec3 vC;varying float vG;void main(){vec3 n=normalize(gl_FrontFacing?vN:-vN);vec3 v=normalize(cameraPosition-vP);float on=nyala(vP.xz);vec3 al=vC*(.72+.34*ns(vec2(vP.x+vP.z,vP.y*1.3)*1.1)+.16*ns(vec2(vP.x-vP.z,vP.y)*7.));vec3 c=al*cahaya(vP,n);
 for(int i=0;i<4;i++){vec3 l=normalize(uLP[i].xyz-vP);float r=length(uLP[i].xyz-vP);c+=uLC[i]*pow(max(dot(n,normalize(l+v)),0.),40.)*.12/(r*r+2.)*step(r,uLP[i].w);}
 c+=vC*vG*on;gl_FragColor=vec4(kabut(c,vP),1.);}`,side:THREE.DoubleSide});
// bidang bergambar; pancar = seberapa terang gambarnya menyala sendiri
export const matGambar=(map,pancar=0,o={})=>mk({uniforms:{map:{value:map},uE:{value:pancar}},vs:`void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fs:`uniform sampler2D map;uniform float uE;void main(){vec4 t=texture2D(map,vUv);if(t.a<.4)discard;vec3 n=normalize(gl_FrontFacing?vN:-vN);gl_FragColor=vec4(kabut(t.rgb*(cahaya(vP,n)+uE*nyala(vP.xz)),vP),1.);}`,side:THREE.DoubleSide,...o});
export const matOrang=(map)=>mk({uniforms:{map:{value:map}},vs:`#include <common>
#include <skinning_pars_vertex>
void main(){vUv=uv;vec3 objectNormal=normal;
#include <skinbase_vertex>
#include <skinnormal_vertex>
vec3 transformed=position;
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);gl_Position=projectionMatrix*viewMatrix*w;}`,
 fs:`uniform sampler2D map;void main(){vec4 t=texture2D(map,vUv);if(t.a<.45)discard;vec3 n=normalize(gl_FrontFacing?vN:-vN);vec3 v=normalize(cameraPosition-vP);vec3 c=t.rgb*(cahaya(vP,n)*1.15);c+=vec3(.02,.03,.06)*pow(1.-max(dot(n,v),0.),3.);gl_FragColor=vec4(kabut(c,vP),1.);}`,side:THREE.DoubleSide});
// tanah basah memantulkan: dipakai jalan, lapangan, halaman
export const PANTUL=/*glsl*/`
vec3 pantul(vec3 p,float basah,vec3 c){vec3 v=cameraPosition-p;float fr=.05+.95*pow(1.-clamp(v.y/length(v),0.,1.),4.);
 float g=fbm(p.xz*.35);float gen=smoothstep(.47,.60,g);vec2 rip=(vec2(ns(p.xz*9.+uW*2.),ns(p.zx*9.-uW*2.))-.5)*.010;
 vec2 s=gl_FragCoord.xy/uRes;s+=rip*(1.+gen);vec3 r=vec3(0.);float sp=mix(.050,.008,gen);
 for(int i=0;i<6;i++){float k=(float(i)-2.5)/2.5;r+=min(texture2D(uRef,vec2(s.x+k*sp*.12*(h2(gl_FragCoord.xy+float(i))-.5)*2.,s.y+k*sp)).rgb,vec3(6.));}r/=6.;
 return c*(1.-.35*gen*basah)+r*uRefOn*basah*clamp(fr*mix(.75,1.5,gen),0.,.9);}
`;

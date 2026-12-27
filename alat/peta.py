import osmium,glob,json,math,random
S='/tmp/claude-0/s/334733864941/scratchpad/osm/'
LA0,LO0=-7.4779,112.42178
kx=111320*math.cos(math.radians(LA0));ky=110574
def xy(lo,la): return [round((lo-LO0)*kx,1),round(-(la-LA0)*ky,1)]   # x timur, z selatan
nodes={};ways={};pois=[]
class N(osmium.SimpleHandler):
    def node(s,n):
        nodes[n.id]=(n.location.lon,n.location.lat)
        if 'name' in n.tags and any(k in n.tags for k in('amenity','shop','tourism','historic','railway','leisure','office')): pois.append((n.tags['name'],dict(n.tags),xy(n.location.lon,n.location.lat)))
class W(osmium.SimpleHandler):
    def way(s,w): ways[w.id]=([n.ref for n in w.nodes],dict(w.tags))
for f in sorted(glob.glob(S+'t_*_*.osm')):
    N().apply_file(f);W().apply_file(f)
B=[];R=[];A=[];named=[]
for i,(ns,t) in ways.items():
    p=[xy(*nodes[n]) for n in ns if n in nodes]
    if len(p)<2: continue
    if t.get('name') and 'highway' not in t: named.append((t['name'],{k:v for k,v in t.items() if k!='name'},p[0]))
    if 'building' in t and len(p)>3:
        lv=t.get('building:levels'); 
        try:h=float(lv)*3.2
        except:h=None
        a=abs(sum(p[j][0]*p[(j+1)%len(p)][1]-p[(j+1)%len(p)][0]*p[j][1] for j in range(len(p))))/2
        rnd=random.Random(i)
        if h is None: h=3+rnd.random()*1.6 if a<150 else 4+rnd.random()*4 if a<900 else 6+rnd.random()*5
        B.append([i,round(h,1),round(a),t.get('name',''),p[:-1]])
    elif 'highway' in t: R.append([t['highway'],t.get('name',''),p])
    elif t.get('railway')=='rail': R.append(['rail',t.get('name',''),p])
    elif t.get('waterway') or t.get('natural')=='water' or t.get('landuse') in('farmland','grass','cemetery','recreation_ground') or t.get('leisure'):
        A.append([t.get('waterway') or t.get('natural') or t.get('landuse') or t.get('leisure'),t.get('name',''),p])
json.dump(dict(B=B,R=R,A=A),open(S+'kota.json','w'),separators=(',',':'))
json.dump(dict(pois=pois,named=named),open(S+'nama.json','w'),ensure_ascii=False)
print('bangunan',len(B),'jalan',len(R),'area',len(A))
import re
pat=re.compile(r'alun|stasiun|masjid agung|pasar|jembatan|gajah|brantas|ramen|saehyo|rusunawa|sunrise|taman|terminal|museum|tugu|tribuana|rail|station',re.I)
for n,t,p in pois+named:
    if pat.search(n) : print(n,p,{k:t[k] for k in list(t)[:3]})

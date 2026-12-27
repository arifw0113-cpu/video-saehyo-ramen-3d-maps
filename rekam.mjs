// node rekam.mjs diam 1920 out.jpg-dir t1,t2,...   |  node rekam.mjs urut <awal> <akhir> <langkah> <sisa>
import {createRequire} from 'module';import http from 'http';import fs from 'fs';import path from 'path';
const {chromium}=createRequire(process.cwd()+'/')('/opt/node-tools/node_modules/playwright');
const sv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=u==='/'?null:path.join(process.cwd(),u);if(!f){r.setHeader('content-type','text/html');return r.end('<body><script src="/build/h.js"></script>')}fs.readFile(f,(e,b)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',{'.js':'text/javascript','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png'}[path.extname(f)]||'application/octet-stream');r.end(b)})}).listen(0);
const port=sv.address().port,[mode,...a]=process.argv.slice(2);const w=mode==='diam'?+a[0]:+(process.env.LEBAR||1920),h=Math.round(w*9/16);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('console',m=>/404/.test(m.text())?0:console.log(m.text().slice(0,900)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://localhost:${port}/?w=${w}&h=${h}`);await p.waitForFunction('window.siap',{timeout:110000,polling:300});if(await p.evaluate('siap')<0)process.exit(1);
const simpan=async(t,f)=>{const r=await p.evaluate(t=>gambar(t),t);fs.writeFileSync(f,Buffer.from(r.u.split(',')[1],'base64'));return r};
if(mode==='diam'){fs.mkdirSync(a[1],{recursive:true});for(const t of a[2].split(',')){const r=await simpan(+t,`${a[1]}/${String(t).padStart(5,'0')}.jpg`);console.log(t,r.ms+'ms',r.tri,r.calls)}}
else{const[s,e,l,o]=a.map(Number);fs.mkdirSync('hasil/f',{recursive:true});for(let f=s+o;f<e;f+=l){const n=`hasil/f/${String(f).padStart(5,'0')}.jpg`;if(fs.existsSync(n)&&!process.env.ULANG)continue;const r=await simpan(f/30,n+'.tmp');fs.renameSync(n+'.tmp',n);if((f-s-o)/l%10===0)console.log(f,r.ms)}}
await b.close();sv.close();

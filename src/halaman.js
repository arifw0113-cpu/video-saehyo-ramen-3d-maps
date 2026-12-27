import {buatDunia} from './dunia.js';
import {DUR,FPS} from './jalur.js';
const q=new URLSearchParams(location.search);
(async()=>{try{const a=await(await fetch('/public/orang/daftar.json')).json();window.D=await buatDunia({url:u=>'/public/'+u,w:+q.get('w')||1920,h:+q.get('h')||1080,avatar:a,log:s=>console.log('·',s,performance.now()|0)});
window.gambar=(t,f='image/jpeg')=>{const a=performance.now();const i=D.render(t);const u=D.R.domElement.toDataURL(f,.96);return{u,ms:performance.now()-a|0,...i}};window.siap=1}catch(e){console.log('GAGAL',e.stack||e);window.siap=-1}})();

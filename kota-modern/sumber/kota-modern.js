/* ===== kota-modern.js — KOTA MODERN Rowan (dipakai ulang di banyak cerita) =====
   Butuh: .claude/skills/di-kota-ini/lingkungan/kota-kit.js, data tanam('kota-modern/model'),
   const TEMPAT (tempat.json) dan const KOTA_DATA (kota.json) — disisipkan rakit.py.
   const KMOD=kotaModern([6000,0,0]);   // jangan pakai nama KM/KK (pembuat keyframe kamera)
   KMOD.grup (tersembunyi bawaan: tampilkan per bidikan), KMOD.nyalakan(x,z,k), isiWargaDekat(KMOD,daftar,t,x,z)
   Semua koordinat TEMPAT/KOTA_DATA dalam meter kota; di adegan x3 (satuan). Taruh kota jauh dari dunia contoh (x 6000; di x 2000 bukit contoh masih terlihat). */
function gabungKotak(daftar){let n=0;const p=[],nr=[],ix=[];daftar.forEach(g=>{const P=g.attributes.position,N=g.attributes.normal,I=g.index;
  for(let i=0;i<P.count;i++){p.push(P.getX(i),P.getY(i),P.getZ(i));nr.push(N.getX(i),N.getY(i),N.getZ(i));}for(let i=0;i<I.count;i++)ix.push(I.getX(i)+n);n+=P.count;});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nr,3));
  g.setIndex(n>65535?new THREE.Uint32BufferAttribute(ix,1):new THREE.Uint16BufferAttribute(ix,1));return g;}
function kotaModern(asal,op={}){const K=kotaKit(asal,Object.assign({maksLampu:6},op));
  const lin=h=>new THREE.Color(h).convertSRGBToLinear(),mat=h=>new THREE.MeshStandardMaterial({color:lin(h),roughness:1});
  const datar=(w,d,x,z,y,h)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(h));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;K.isi.add(m);return m;};
  const B=KOTA_DATA.batas,[k0,k1]=KOTA_DATA.kota;
  K.rumput=datar(1800,1800,0,0,-.16,'#6FA45C');                                   // rumput (perumahan + luar kota)
  K.beton=datar(k1-k0,B[3]-B[1],(k0+k1)/2,(B[1]+B[3])/2,-.13,'#8e8c86');          // pelataran beton distrik kota
  (KOTA_DATA.rumput||[]).forEach(([x0,z0,x1,z1])=>datar(x1-x0,z1-z0,(x0+x1)/2,(z0+z1)/2,-.1,'#6FA45C'));   // petak rumput di distrik kota (taman rumah sakit)
  const tr=gabungKotak(KOTA_DATA.trotoar.map(([x0,z0,x1,z1])=>{const b=new THREE.BoxGeometry(x1-x0,.14,z1-z0);b.translate((x0+x1)/2,.04,(z0+z1)/2);return b;}));
  K.trotoar=new THREE.Mesh(tr,mat('#cfccc4'));K.trotoar.receiveShadow=true;K.isi.add(K.trotoar);
  return K;}
const tp=(n,dx=0,dz=0)=>{const T=TEMPAT[n];return [(T.x+dx)*3,(T.z+dz)*3];};

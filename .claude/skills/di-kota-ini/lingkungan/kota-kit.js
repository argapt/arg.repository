/* ===== kota-kit.js — kota/desa utuh dari kit Polyfork (skill di-kota-ini) =====
   Butuh: THREE r128 + GLTFLoader, data dari kit_tanam.py (KIT_DATA, KIT_LAYOUT, KIT_ORANG, KIT_LAMPU),
   helper kepala index.html: scene, taruh, napas (opsional). Sisipkan sesudah PF_DATA/GLTFLoader, sebelum tengah.js.
   Skala: kit dalam meter, kita 1 m = 3 unit -> grup diskalakan 3.
   Grup tersembunyi bawaan (visible=false) seperti grp(): tampilkan per bidikan, atau beri op.tampak=true.
   Pakai:
     const KOTAK=kotaKit([400,0,0],{redup:{'street-tile|spoil':.72}});  // KOTAK.grup, KOTAK.lampu[] (jangan beri nama KK: sudah dipakai kepala)
     // di update(t): KOTAK.nyalakan(xKamera,zKamera,senja?1.6:0)  (meter kit);  sesudah kamera(): KOTAK.saring(cam);  isiWarga(KOTAK,daftarTokoh,t);
*/
function gabungStatis(daftar){const kel={};const _m=new THREE.Matrix4(),_n=new THREE.Matrix3(),v=new THREE.Vector3();
  daftar.forEach(([scn,M,tint])=>{scn.updateMatrixWorld(true);scn.traverse(o=>{if(!o.isMesh)return;const mt=o.material,k=[mt.transparent,mt.opacity,mt.side,mt.roughness].join('|');
    const K=kel[k]||(kel[k]={mt,p:[],n:[],c:[],i:[],nv:0});_m.multiplyMatrices(M,o.matrixWorld);_n.getNormalMatrix(_m);const g=o.geometry,P=g.attributes.position,N=g.attributes.normal,Cc=g.attributes.color;
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(_m);K.p.push(v.x,v.y,v.z);
      if(N){v.fromBufferAttribute(N,i).applyMatrix3(_n).normalize();K.n.push(v.x,v.y,v.z);}else K.n.push(0,1,0);
      if(Cc)K.c.push(Cc.getX(i)*tint,Cc.getY(i)*tint,Cc.getZ(i)*tint);else{const c=mt.color||{r:1,g:1,b:1};K.c.push(c.r*tint,c.g*tint,c.b*tint);}}
    const I=g.index;if(I)for(let i=0;i<I.count;i++)K.i.push(I.getX(i)+K.nv);else for(let i=0;i<P.count;i++)K.i.push(i+K.nv);K.nv+=P.count;});});
  return Object.values(kel).map(K=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(K.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(K.n,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(K.c,3));g.setIndex(K.nv>65535?new THREE.Uint32BufferAttribute(K.i,1):new THREE.Uint16BufferAttribute(K.i,1));
    const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:K.mt.roughness,metalness:0,transparent:K.mt.transparent,opacity:K.mt.opacity,side:K.mt.side});
    const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.castShadow=true;return o;});}

function kotaKit(asal,op={}){const sk=op.skala||3,redup=op.redup||{},D=Math.PI/180;
  const grup=new THREE.Group();grup.position.set(...asal);grup.visible=op.tampak!==undefined?op.tampak:false;scene.add(grup);const isi=new THREE.Group();isi.scale.setScalar(sk);grup.add(isi);const M={};
  window.PF_SIAP=Promise.all([window.PF_SIAP,...Object.entries(KIT_DATA).map(([k,b])=>new Promise((ok,no)=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));
    new THREE.GLTFLoader().parse(u.buffer,'',g=>{M[k]=g.scene;ok();},no);}))]).then(()=>{const kel={};
    /* OPTIMASI RENDER: gabung per petak (op.petak meter, bawaan 64) supaya petak di luar pandangan kamera tidak digambar (frustum culling),
       dan pisahkan benda kecil (ukuran < 9 m, bukan ubin datar) supaya saring(kamera) bisa menyembunyikannya bila jauh. */
    const PT=op.petak||64,kecil={};for(const k in M){const b=new THREE.Box3().setFromObject(M[k]),v=b.getSize(new THREE.Vector3());kecil[k]=k!=='terrain'&&Math.max(v.x,v.z)<9&&v.y>=.3;}
    KIT_LAYOUT.forEach(p=>{const t=p.part==='_terrain';const key=t?'terrain':p.part;if(!M[key]||(op.buang&&op.buang.test(p.part)))return;
      /* terrain.glb sudah membawa matriks node sendiri: pakai identitas */
      const mx=t?new THREE.Matrix4():new THREE.Matrix4().compose(new THREE.Vector3(p.x,p.y||0,p.z),new THREE.Quaternion().setFromEuler(new THREE.Euler((p.rx||0)*D,(p.ry||0)*D,(p.rz||0)*D,'XYZ')),(Array.isArray(p.s)?new THREE.Vector3(...p.s):new THREE.Vector3().setScalar(p.s||1)));/* s bisa angka atau [x,y,z] */
      let tint=1;for(const r in redup)if(new RegExp(r).test(p.part))tint=redup[r];
      const g=t?'T':Math.floor(p.x/PT)+','+Math.floor(p.z/PT)+(kecil[key]?',k':'');(kel[g]||(kel[g]=[])).push([M[key],mx,tint]);});
    for(const g in kel)gabungStatis(kel[g]).forEach(o=>{o.userData.kecil=g.endsWith(',k');o.geometry.computeBoundingSphere();isi.add(o);if(o.userData.kecil)KECIL.push(o);});
    window.KOTA_DRAW=isi.children.length;});
  const KECIL=[],_c=new THREE.Vector3();
  /* panggil tiap frame sesudah kamera diatur: benda kecil lebih jauh dari r meter (bawaan op.radiusKecil 80) tidak digambar */
  const saring=(kam,r=op.radiusKecil||80)=>{KECIL.forEach(o=>{_c.copy(o.geometry.boundingSphere.center).multiplyScalar(sk).add(grup.position);
    o.visible=_c.distanceTo(kam.position)-o.geometry.boundingSphere.radius*sk<r*sk;});};
  /* lampu titik dibatasi (maksLampu, bawaan 4): terlalu banyak PointLight membuat shader gagal dan bingkai hitam.
     nyalakan(x,z,k): pindahkan lampu ke tiang lampu kit terdekat dari titik (meter kit) lalu nyalakan; k=0 memadamkan. */
  const _L=op.lampu===false?[]:KIT_LAMPU,_n=Math.min(op.maksLampu||4,_L.length);
  const lampu=Array.from({length:_n},()=>{const L=new THREE.PointLight(new THREE.Color(op.warnaLampu||'#ffb060'),0,40,1.5);grup.add(L);return L;});
  const nyalakan=(x,z,k=1.6)=>{const d=_L.slice().sort((a,b)=>Math.hypot(a[0]-x,a[2]-z)-Math.hypot(b[0]-x,b[2]-z));
    lampu.forEach((L,i)=>{const p=d[i];L.intensity=p?k:0;if(p)L.position.set(p[0]*sk,(p[1]+(op.tinggiLampu||3.05))*sk,p[2]*sk);});};
  nyalakan(0,0,0);
  return {grup,isi,lampu,nyalakan,saring,asal,sk,titik:KIT_ORANG.slice()};}

/* Warga kita di titik orang kit. titik: KK.titik (boleh disaring/ditambah, meter kit [x,y,z,ryDerajat]).
   ek: fungsi(i)->nama wajah atau string; lewat: indeks yang dilewati (tokoh sedang dipakai di adegan). */
function isiWarga(KK,daftar,t,ek='netral',lewat=[],titik=KK.titik){const [ax,ay,az]=KK.asal,s=KK.sk;
  titik.forEach(([x,y,z,r],i)=>{const tk=daftar[i];if(!tk||lewat.includes(i))return;
    taruh(tk,ax+x*s,ay+y*s,az+z*s,r*Math.PI/180,typeof ek==='function'?ek(i):ek);if(typeof napas==='function')napas(tk,t,i);});}
/* indeks titik orang dalam radius r (meter kit) dari (x,z): berikan ke `lewat` supaya warga tidak menghalangi kamera */
const titikDekat=(KK,x,z,r=3)=>KK.titik.map((p,i)=>Math.hypot(p[0]-x,p[2]-z)<r?i:-1).filter(i=>i>=0);
/* isi warga di titik orang TERDEKAT dari (x,z) meter kit (biasanya posisi kamera/sasaran bidikan): kota besar punya
   ratusan titik, tokoh kita terbatas, jadi taruh mereka di tempat yang terlihat kamera. lewat = indeks daftar yang dilewati. */
function isiWargaDekat(KK,daftar,t,x,z,ek='netral',lewat=[],rmin=0){const urut=KK.titik.map((p,i)=>[Math.hypot(p[0]-x,p[2]-z),i]).filter(a=>a[0]>=rmin).sort((a,b)=>a[0]-b[0]);
  const [ax,ay,az]=KK.asal,s=KK.sk;daftar.forEach((tk,j)=>{if(lewat.includes(j)||!urut[j])return;const [px,py,pz,r]=KK.titik[urut[j][1]];
    taruh(tk,ax+px*s,ay+py*s,az+pz*s,r*Math.PI/180,typeof ek==='function'?ek(j):ek);if(typeof napas==='function')napas(tk,t,j);});}

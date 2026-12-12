/* ================= CUACA & LINGKUNGAN (gaya 11) =================
   Sisipkan SESUDAH dunia proyek (tengah.js), sebelum ekor.js. Semua dihitung dari t (deterministik).
   Panggil cuacaReset() di awal render(t), lalu di fungsi bidikan:
     hujan(t, pusat, k)        butir hujan di kotak sekitar pusat [x,y,z] dunia (k 0..1 = kerapatan)
     salju(t, pusat, k)        butir salju melayang
     debu(t, pusat, k)         badai debu/pasir bertiup ke +x
     petir(t, [detik,...])     kilat (layar + cahaya); mengembalikan kekuatan 0..1 untuk lampu lain
     basah(grup, k)            semua permukaan grup lebih gelap & mengilap (jalan basah)
     lapisSalju(grup, k)       semua permukaan grup memutih (salju menutup kota)
     goyang(obj, t, k, fase)   pohon/kain bergoyang tertiup angin
     suasanaAntara(a, b, u)    transisi halus antar MODE (mis. 'sore' → 'malam') di dalam satu bidikan
   MODE baru: 'hujan' (malam hujan), 'salju' (pagi bersalju), 'badai' (badai debu). */
MODE.hujan={l:['#070a12','#222c3a'],kb:'#1e2630',hs:'#7a8aa4',hg:'#121418',hi:.46,sc:'#9aaac4',si:.22,ar:[-6,16,8],ex:1.15};
MODE.salju={l:['#8e9cae','#e6eaf0'],kb:'#d8dee6',hs:'#f2f6fc',hg:'#8a8e96',hi:.95,sc:'#fff2e6',si:.6,ar:[-10,10,12],ex:1.05};
MODE.badai={l:['#6a5236','#caa070'],kb:'#b4905e',hs:'#f0d8b0',hg:'#5a4632',hi:.8,sc:'#ffd8a0',si:.5,ar:[-12,10,8],ex:1.05};
['hujan','salju','badai'].forEach(k=>MODE[k].tex=texLangit(MODE[k].l[0],MODE[k].l[1],false));
const CUACA_N=6000,_cm=new THREE.Matrix4(),_cq=new THREE.Quaternion(),_cs=new THREE.Vector3(),_cp=new THREE.Vector3(),_ce=new THREE.Euler();
const partikel=(geo,warna,op)=>{const m=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:C(warna),transparent:true,opacity:op,toneMapped:false,depthWrite:false}),CUACA_N);
  m.frustumCulled=false;m.visible=false;scene.add(m);return m;};
const HUJAN=partikel(new THREE.BoxGeometry(.025,1.3,.025),'#b8cce6',.38),SALJU=partikel(new THREE.IcosahedronGeometry(.11,0),'#ffffff',.92),
  DEBU=partikel(new THREE.BoxGeometry(.12,.06,.06),'#d8b886',.7);
function _isi(M,n,fn){M.visible=true;M.count=n;for(let i=0;i<n;i++){fn(i);_cm.compose(_cp,_cq,_cs);M.setMatrixAt(i,_cm);}M.instanceMatrix.needsUpdate=true;}
/* pusat = titik dunia di sekitar pandangan kamera; uk = [lebar, tinggi, dalam] kotak partikel */
function hujan(t,pusat,k=1,uk=[44,30,44],miring=.12){const [W,H,D]=uk;_ce.set(0,0,miring);_cq.setFromEuler(_ce);_cs.set(1,1,1);
  _isi(HUJAN,Math.floor(CUACA_N*k),i=>{const y=H-((t*28+hash(i*3.91)*H)%H);_cp.set(pusat[0]+(hash(i*1.37)-.5)*W-y*miring,pusat[1]-4+y,pusat[2]+(hash(i*2.71)-.5)*D);});}
function salju(t,pusat,k=1,uk=[40,26,40]){const [W,H,D]=uk;_cq.identity();
  _isi(SALJU,Math.floor(CUACA_N*.6*k),i=>{const y=H-((t*1.7+hash(i*3.91)*H)%H),f=hash(i*5.3)*7;_cs.setScalar(.6+hash(i*7.7)*.9);
    _cp.set(pusat[0]+(hash(i*1.37)-.5)*W+.7*Math.sin(t*.9+f),pusat[1]-3+y,pusat[2]+(hash(i*2.71)-.5)*D+.5*Math.cos(t*.7+f));});}
function debu(t,pusat,k=1,uk=[50,14,40]){const [W,H,D]=uk;_cq.identity();
  _isi(DEBU,Math.floor(CUACA_N*.7*k),i=>{const x=((t*16+hash(i*3.91)*W)%W)-W/2,f=hash(i*5.3)*7;_cs.setScalar(.6+hash(i*7.7)*1.4);
    _cp.set(pusat[0]+x,pusat[1]-2+hash(i*1.37)*H+.6*Math.sin(t*3+f),pusat[2]+(hash(i*2.71)-.5)*D);});}
/* kilat: dua kedip cepat per sambaran; layar putih kebiruan + cahaya ambien */
const KILAT=document.createElement('div');KILAT.style.cssText='position:absolute;inset:0;background:#dfe8ff;opacity:0;pointer-events:none';$('#hitam').after(KILAT);
const LKILAT=new THREE.AmbientLight(C('#cfdcff'),0);scene.add(LKILAT);
function petir(t,waktu){let k=0;waktu.forEach(s=>{const d=t-s;if(d>=0&&d<.7)k=Math.max(k,Math.exp(-d*14)+(d>.16?.7*Math.exp(-(d-.16)*9):0));});
  k=Math.min(1,k);KILAT.style.opacity=(k*.42).toFixed(3);LKILAT.intensity=k*2.2;return k;}
/* ubah warna/kilap material satu grup; material asli dipulihkan cuacaReset() */
const _matDisentuh=new Set();
function _ubahMat(grup,fn){grup.traverse(o=>{if(!o.isMesh||!o.material||o.material.isMeshBasicMaterial)return;const m=o.material;
  if(!m.userData.asli){m.userData.asli={c:m.color.clone(),r:m.roughness,mt:m.metalness};}_matDisentuh.add(m);fn(m,m.userData.asli);});}
const PUTIH=new THREE.Color(1,1,1);
function basah(grup,k=1){_ubahMat(grup,(m,a)=>{m.color.copy(a.c).multiplyScalar(1-.3*k);m.roughness=a.r+(.22-a.r)*k;m.metalness=a.mt+(.25-a.mt)*k;});}
function lapisSalju(grup,k=1){_ubahMat(grup,(m,a)=>{m.color.copy(a.c).lerp(PUTIH,.62*k);m.roughness=a.r;m.metalness=a.mt;});}
const goyang=(o,t,k=1,f=0)=>{o.rotation.z=k*.045*Math.sin(t*1.6+f)+k*.02*Math.sin(t*3.7+f*2);o.rotation.x=k*.03*Math.sin(t*1.3+f+1);};
/* transisi antar MODE di dalam bidikan (u 0..1): cahaya, kabut, langit, eksposur */
const _tl=kanvasTeks(64,512,()=>{}),_c1=new THREE.Color(),_c2=new THREE.Color();
function suasanaAntara(a,b,u){const A=MODE[a],B=MODE[b],cl2=(x,y)=>'#'+_c1.set(x).lerp(_c2.set(y),u).getHexString();
  const g=_tl.image.getContext('2d'),gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,cl2(A.l[0],B.l[0]));gr.addColorStop(1,cl2(A.l[1],B.l[1]));g.fillStyle=gr;g.fillRect(0,0,64,512);
  if(B.b&&u>.5)for(let i=0;i<90;i++){g.fillStyle=`rgba(220,230,255,${((.25+hash(i*9.1)*.5)*(u-.5)*2).toFixed(2)})`;g.fillRect(hash(i*3.3)*64,hash(i*7.7)*512*.55,.6,1);}
  _tl.needsUpdate=true;scene.background=_tl;scene.fog.color.set(cl2(A.kb,B.kb));hemi.color.set(cl2(A.hs,B.hs));hemi.groundColor.set(cl2(A.hg,B.hg));
  hemi.intensity=lerp(A.hi,B.hi,u);sun.color.set(cl2(A.sc,B.sc));sun.intensity=lerp(A.si,B.si,u);ARAH.set(lerp(A.ar[0],B.ar[0],u),lerp(A.ar[1],B.ar[1],u),lerp(A.ar[2],B.ar[2],u)).normalize();
  const d=sun.position.distanceTo(sun.target.position);sun.position.copy(ARAH).multiplyScalar(d).add(sun.target.position);
  renderer.toneMappingExposure=lerp(A.ex,B.ex,u);modeAktif='';}
function cuacaReset(){HUJAN.visible=SALJU.visible=DEBU.visible=false;KILAT.style.opacity=0;LKILAT.intensity=0;
  _matDisentuh.forEach(m=>{const a=m.userData.asli;m.color.copy(a.c);m.roughness=a.r;m.metalness=a.mt;});_matDisentuh.clear();}

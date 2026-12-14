/* ================= THE PRICE OF NOTHING · dunia: KOTA MODERN Rowan (kota-modern/, dipasang di kota-baru.js)
   + properti cerita (Polyfork, CC BY 4.0): toko roti, tempat cuci piring diner, lapak tanpa harga, tangga, alat kebun.
   Tokoh = tokoh() kita sendiri. Semua koordinat cerita dalam METER kota (grup GC diskala x3, di asal kota). ================= */
MODE.mendung={l:['#59636d','#aab2b6'],kb:'#9ca4a8',hs:'#cfd6dc',hg:'#4c4a44',hi:.78,sc:'#e8eef4',si:.8,ar:[-8,16,14],ex:1};
MODE.pagi={l:['#7e8a98','#d6d2c6'],kb:'#c2c4c0',hs:'#dfe6ee',hg:'#5a564c',hi:.74,sc:'#ffe4c0',si:.85,ar:[-14,8,10],ex:1};
MODE.ramai={l:['#5f86b4','#d8c8a8'],kb:'#c8c0b0',hs:'#f0ece4',hg:'#6a5e4c',hi:.8,sc:'#ffe8c8',si:1.15,ar:[-10,14,12],ex:1};
['mendung','pagi','ramai'].forEach(k=>MODE[k].tex=texLangit(MODE[k].l[0],MODE[k].l[1],false));
const PI=Math.PI;
const KB=b=>(p0,p1,l0,l1,fov,g)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov,g]);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const BTK=(w1,l,kerah)=>Object.assign({j:'polos',w1,lengan:l},kerah?{kerah}:{});
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const pada=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const hadap=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);   // ry agar tokoh di (x,z) menghadap (tx,tz)

/* ---------- Polyfork: antrean model (dimuat sesudah semua dunia dibuat, lihat akhir berkas) ---------- */
const PFQ=[];const pf=(id,par,x,z,ry=0,s=3,y=0,cb)=>PFQ.push([id,par,x,y,z,ry,s,cb]);
const MOD={roti:'bread-loaf-0e0ab5',konter:'cafe-counter-d8b226',bak:'sink-unit-with-drying-c5d11a',keranjang:'basket-of-produce-7420cf',
  siram:'watering-can-b22758',cangkul:'garden-hoe-3974ad',palu:'hammer-fa3e51',tangga:'rustic-wooden-ladder-a40b5f',bedeng:'flower-bed-708e73',
  kotakAlat:'site-tool-vault-200e38',bakul:'woven-storage-basket-983d80'};

/* grup cerita: asal kota (x 6000), skala 3 → anaknya memakai METER kota */
const GC=new THREE.Group();GC.position.set(6000,0,0);GC.scale.setScalar(3);scene.add(GC);
const mtr=(h,o={})=>mat(h,Object.assign({roughness:.85},o));
const kotakM=(w,h,d,m,x,y,z,par=GC)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y+h/2,z,par);

/* ---------- tekstur papan ---------- */
const tPapanRoti=kanvasTeks(1024,256,(g,w,h)=>{g.fillStyle='#7a3b1e';g.fillRect(0,0,w,h);g.strokeStyle='#f3dcae';g.lineWidth=10;g.strokeRect(14,14,w-28,h-28);
  g.fillStyle='#f7e6c0';g.textAlign='center';g.textBaseline='middle';g.font='900 128px Georgia,serif';g.fillText('BAKERY',w/2,h/2+6);});
const tLabel=(atas,bawah)=>kanvasTeks(256,192,(g,w,h)=>{g.fillStyle='#fbf7ea';g.fillRect(0,0,w,h);g.strokeStyle='#2a2a2a';g.lineWidth=6;g.strokeRect(6,6,w-12,h-12);
  g.fillStyle='#2a2a2a';g.textAlign='center';g.font='700 40px Arimo,Arial';g.fillText(atas,w/2,58);g.fillRect(40,128,w-80,6);g.font='900 60px Arimo,Arial';if(bawah)g.fillText(bawah,w/2,120);});
const T_LABEL=[tLabel('PRICE',''),tLabel('PRICE','?'),tLabel('APPLES',''),tLabel('PRICE','')];

/* ---------- TOKO ROTI di toko pojok (-12,12) yang menghadap +x: konter di trotoar, papan BAKERY di atas tenda ---------- */
const ROTI_X=-5.6,ROTI_Z=12.8;
pf(MOD.konter,GC,ROTI_X,ROTI_Z,PI/2,1);
[-.45,0,.45].forEach((dz,i)=>pf(MOD.roti,GC,ROTI_X-.1,ROTI_Z+dz,PI/2+i*.3,1.6,1.08));
{const p=mesh(new THREE.PlaneGeometry(3.6,.9),new THREE.MeshStandardMaterial({map:tPapanRoti,roughness:.7,emissive:C('#ffffff'),emissiveIntensity:.12,emissiveMap:tPapanRoti}),-7.05,4.2,12,GC,false);p.rotation.y=PI/2;}
/* ---------- DINER (2,34) menghadap -z: bak cuci di plaza, menghadap +x; tumpukan piring ---------- */
const BAK_X=-5.0,BAK_Z=33.6;
pf(MOD.bak,GC,BAK_X,BAK_Z,PI/2,1);
const M_PIRING=mtr('#f4f2ec',{roughness:.4});
const piring=(par,n,x,y,z)=>{for(let k=0;k<n;k++)mesh(new THREE.CylinderGeometry(.13,.1,.025,14),M_PIRING,x,y+k*.03,z,par,false);};
piring(GC,8,BAK_X+.1,.93,BAK_Z+.85);piring(GC,6,BAK_X+.1,.93,BAK_Z-.85);
/* ---------- LAPAK TANPA HARGA di trotoar jalan z=0 (45,6.3): meja, tiga keranjang, label harga kosong ---------- */
const LAPAK=[45,6.3];
{const g=new THREE.Group();g.position.set(LAPAK[0],0,LAPAK[1]);GC.add(g);const mk=mtr('#8a5a34');
  kotakM(2.4,.08,1,mk,0,.86,0,g);[[-1.1,-.42],[1.1,-.42],[-1.1,.42],[1.1,.42]].forEach(([x,z])=>kotakM(.08,.86,.08,mk,x,0,z,g));
  kotakM(2.6,.05,1.3,mtr('#c8423a'),0,2.2,.05,g);[[-1.25,-.55],[1.25,-.55],[-1.25,.6],[1.25,.6]].forEach(([x,z])=>kotakM(.06,2.2,.06,mtr('#e8e2d0'),x,0,z,g));
  [-.75,0,.75].forEach((x,i)=>{pf(MOD.keranjang,g,x,.05,i*.6,1.3,.94);
    const st=kotakM(.02,.32,.02,mtr('#6a4a2a'),x+.22,.94,-.36,g);
    const lb=mesh(new THREE.PlaneGeometry(.3,.22),new THREE.MeshStandardMaterial({map:T_LABEL[i],roughness:.8,emissive:C('#ffffff'),emissiveIntensity:.15,emissiveMap:T_LABEL[i]}),x+.22,1.36,-.37,g,false);lb.rotation.y=PI;});}
/* ---------- rumah si pria: pondok beranda (-161,15) menghadap -z (utara), pintu ±(-161,11) ---------- */
const PRIA_RUMAH=[-161,15],PINTU=[-161,10.6];
const LTERAS=new THREE.PointLight(C('#ffcf8a'),0,30,1.6);LTERAS.position.set(-161,2.7,10.75);GC.add(LTERAS);   // lampu beranda (malam)
const ANAK_TANGGA=kotakM(1.6,.42,.7,mtr('#9a8a76'),-161,0,10.35);   // anak tangga depan untuk duduk
/* kilas balik: tangga di dinding rumah tetangga (-177,15), bedeng bunga di halaman belakang pondok (-227,15) */
let TANGGA=null;pf(MOD.tangga,GC,-174.2,10.4,0,1,0,o=>{o.rotation.x=.2;TANGGA=o;o.visible=false;});
const BEDENG=[[-228.6,21.4],[-225.4,21.4]];BEDENG.forEach(([x,z])=>pf(MOD.bedeng,GC,x,z,0,1.3));
pf(MOD.kotakAlat,GC,-231,21.6,PI/2,1);

/* ---------- TOKOH ---------- */
const PRIA=tokoh({baju:BTK('#6e5a44','panjang','kemeja'),celana:'#3a3430',kulit:'#d0a070',rambut:['pendek','#6e665c',81],kumis:'#5e564c'});
const TETANGGA=tokoh({baju:BTK('#3f6a8e','panjang'),celana:'#2e2c2a',kulit:'#e8bf94',rambut:['klimis','#2a1e16',82]});
const TK_ROTI=tokoh({baju:{j:'polos',w1:'#f1eee6'},celana:'#3b3b44',kulit:'#e0ad78',rambut:['pendek','#1b1410',83],topi:true,celemek:true});
const IBU=tokoh({baju:BTK('#b85a6a','panjang'),celana:'#3a2e3a',kulit:'#f0cfae',rambut:['panjang','#3a2414',84]});
const BOCAH=tokoh({baju:{j:'polos',w1:'#3f7ac0'},celana:'#c9b48a',kulit:'#f0cfae',rambut:['acak','#5a3a22',85]});
const KECIL=[tokoh({baju:{j:'polos',w1:'#e8b923'},celana:'#7a2e3a',rambut:['panjang','#1b1410',86]}),tokoh({baju:{j:'polos',w1:'#4aa05a'},celana:'#2d4a8a',rambut:['acak','#2b1d14',87]})];
[BOCAH,...KECIL].forEach(b=>b.T.scale.setScalar(.68));
/* delapan warga bernama untuk peran (pelanggan diner, keluarga pasien, pembisik, antrean tetangga) */
const WARGA=[['#3a3a40','pendek','#5a3a22','#d9a878','#4a2e1a'],['#7a6a4a','klimis','#1a1512','#c99063',''],['#4a6a5e','panjang','#3a2414','#e8c4a0',''],['#2a3038','uban','#a8a8a0','#d8a874','#a0a09a'],
  ['#8a3a3a','pendek','#2a1e16','#8a5a3a',''],['#5a4a7a','panjang','#7a4a2a','#f0c8a0',''],['#2a5a6a','klimis','#3a2a1a','#e0ad78','#3a2a1a'],['#6a5a36','pendek','#1b1410','#b07a4e','']]
  .map(([b,g,w,k,km],i)=>tokoh(Object.assign({baju:BTK(b,'panjang',i%3===0?'kemeja':undefined),celana:'#2a2622',kulit:k,rambut:[g,w,90+i]},km?{kumis:km}:{})));

/* properti di tangan (model Polyfork, skala x3 = meter; tangan ada di satuan tokoh) */
const TANGAN={};
const diTangan=(nama,id,tk,i,s,x=0,y=-.35,z=.3,rx=0,ry=0)=>pf(id,tk.lengan[i].tangan,x,z,ry,s,y,o=>{o.rotation.x=rx;o.visible=false;TANGAN[nama]=o;});
diTangan('rotiT',MOD.roti,TK_ROTI,1,5,0,-.35,.35,-1.3);
diTangan('rotiB',MOD.roti,BOCAH,1,5,0,-.35,.35,-1.3);
diTangan('rotiB2',MOD.roti,BOCAH,0,5,0,-.35,.35,-1.3);
diTangan('siram',MOD.siram,WARGA[2],0,3.2,0,-.5,.1,0,PI);
diTangan('cangkulW',MOD.cangkul,WARGA[3],0,3,0,-.4,.2,1.2);
diTangan('cangkul',MOD.cangkul,PRIA,0,3,0,-.4,.2,1.2);
diTangan('palu',MOD.palu,PRIA,0,3.2,0,-.3,.15,1.3);
diTangan('keranjang',MOD.keranjang,PRIA,1,3,0,-.75,.25);
diTangan('bakulA',MOD.bakul,WARGA[4],1,3,0,-.7,.2);
diTangan('bakulB',MOD.keranjang,WARGA[5],0,3,0,-.75,.25);
diTangan('bakulQ1',MOD.bakul,WARGA[0],1,3,0,-.7,.2);
diTangan('bakulQ2',MOD.bakul,WARGA[1],1,3,0,-.7,.2);
const PIRING_T=[WARGA[6],WARGA[7]].map(tk=>{const g=new THREE.Group();tk.lengan[1].tangan.add(g);g.position.set(0,-.35,.35);
  mesh(new THREE.CylinderGeometry(.42,.32,.06,16),M_PIRING,0,0,0,g,false);g.visible=false;return g;});
const sembunyikanTangan=()=>{for(const k in TANGAN)TANGAN[k].visible=false;PIRING_T.forEach(g=>g.visible=false);};
const pegang=(...n)=>n.forEach(k=>{if(TANGAN[k])TANGAN[k].visible=true;});

POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));

/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'').replace(/\.\.\.$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(money|price|anything|selfish|refused|too|much|himself|debt|record|sacrificed|most|giving|long|never|perfect)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

/* ================= MUAT MODEL POLYFORK (GLB base64 dari rakit.py) lalu klon ke dunia ================= */
const PF_MODEL={};
window.PF_SIAP=Promise.all(Object.entries(PF_DATA).map(([k,b])=>new Promise((ok,no)=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));
  new THREE.GLTFLoader().parse(u.buffer,'',g=>{g.scene.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});PF_MODEL[k]=g.scene;ok();},no);}))).then(()=>{
  PFQ.forEach(([k,par,x,y,z,ry,s,cb])=>{const o=PF_MODEL[k].clone();o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);par.add(o);if(cb)cb(o);});});

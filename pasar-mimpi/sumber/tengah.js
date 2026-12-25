/* ================= PASAR MIMPI · dunia: KOTA MODERN Rowan (kota-modern/, dipasang di kota-baru.js)
   + properti cerita (prosedural): botol mimpi bercahaya, lapak pasar di trotoar z≈6.6 (x 32..52), papan PASAR MIMPI,
   kabut ungu mimpi buruk, kamar tidur (grup terpisah di x 9000), toko kecil anak (x 24) dengan papan bolak-balik.
   Semua koordinat cerita dalam METER kota (grup GC diskala x3, di asal kota). ================= */
MODE.mendung={l:['#59636d','#aab2b6'],kb:'#9ca4a8',hs:'#cfd6dc',hg:'#4c4a44',hi:.78,sc:'#e8eef4',si:.8,ar:[-8,16,14],ex:1};
MODE.pagi={l:['#7e8a98','#ffd2a8'],kb:'#e8c8b0',hs:'#ffe8d6',hg:'#5a564c',hi:.74,sc:'#ffd0a0',si:1.05,ar:[-16,6,10],ex:1};
MODE.ungu={l:['#07030f','#3a1450'],kb:'#2a1038',hs:'#8a5ac0',hg:'#0a0610',hi:.42,sc:'#c08aff',si:.38,ar:[8,16,-5],ex:1.05};
MODE.pasar={l:['#0a0a22','#4a2a5a'],kb:'#2a2040',hs:'#8a88c8',hg:'#141018',hi:.5,sc:'#b0a8ff',si:.35,ar:[8,16,-5],ex:1.05};
['mendung','pagi','ungu','pasar'].forEach(k=>MODE[k].tex=texLangit(MODE[k].l[0],MODE[k].l[1],k!=='mendung'&&k!=='pagi'));
const PI=Math.PI;
const KB=b=>(p0,p1,l0,l1,fov,g)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov,g]);
const BASIC=(c,o={})=>new THREE.MeshBasicMaterial(Object.assign({color:C(c),toneMapped:false},o));
const BTK=(w1,l,kerah)=>Object.assign({j:'polos',w1,lengan:l},kerah?{kerah}:{});
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const pada=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const hadap=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
/* Polyfork: tidak dipakai di cerita ini (antrean kosong; pemuat tetap ada untuk kontrak PF_SIAP) */
const PFQ=[];

const GC=new THREE.Group();GC.position.set(6000,0,0);GC.scale.setScalar(3);scene.add(GC);
const mtr=(h,o={})=>mat(h,Object.assign({roughness:.85},o));
const kotakM=(w,h,d,m,x,y,z,par=GC)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y+h/2,z,par);

/* ---------- BOTOL MIMPI (meter): kaca tembus + inti bercahaya yang berdenyut ---------- */
const INTI=[];   // [mesh inti, fase, kuat] untuk denyut()
const G_BADAN=new THREE.CylinderGeometry(.06,.062,.16,16),G_BAHU=new THREE.SphereGeometry(.06,16,8,0,PI*2,0,PI/2),G_LEHER=new THREE.CylinderGeometry(.022,.024,.07,12),
  G_GABUS=new THREE.CylinderGeometry(.026,.022,.035,10),G_INTI=new THREE.SphereGeometry(.042,14,10);
const M_GABUS=mtr('#a87a4a');
function botol(par,warna,x,y,z,s=1,kaca){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);par.add(g);
  const mk=new THREE.MeshStandardMaterial({color:C(kaca||warna),transparent:true,opacity:.42,roughness:.08,metalness:.1,emissive:C(warna),emissiveIntensity:.35,depthWrite:false});
  mesh(G_BADAN,mk,0,.08,0,g,false);mesh(G_BAHU,mk,0,.16,0,g,false);mesh(G_LEHER,mk,0,.245,0,g,false);mesh(G_GABUS,M_GABUS,0,.29,0,g,false);
  const i=mesh(G_INTI,BASIC(warna,{transparent:true,opacity:.95}),0,.085,0,g,false);INTI.push([i,x*7.3+z*3.1,1]);g.inti=i;return g;}
const denyut=t=>INTI.forEach(([m,f,k])=>{const s=1+.14*k*Math.sin(t*2.6+f);m.scale.set(s,s*1.15,s);});
const WBM={terbang:'#7fd6ff',cinta:'#ff7fbf',buruk:'#ff1838',hangat:'#ffc35a',hijau:'#7affb0',ungu:'#b67aff',emas:'#ffe27a'};
const ACAK_W=[WBM.terbang,WBM.cinta,WBM.hangat,WBM.hijau,WBM.ungu,WBM.emas];

/* ---------- label & papan ---------- */
const tLabel=(atas,bawah,merah)=>kanvasTeks(256,160,(g,w,h)=>{g.fillStyle='#fbf3dc';g.fillRect(0,0,w,h);g.strokeStyle=merah?'#c0182a':'#3a2a1a';g.lineWidth=8;g.strokeRect(6,6,w-12,h-12);
  g.fillStyle='#3a2a1a';g.textAlign='center';g.font='700 34px Arimo,Arial';g.fillText(atas,w/2,48);g.fillStyle=merah?'#c0182a':'#2a2a2a';g.font='900 50px Arimo,Arial';g.fillText(bawah,w/2,118);});
const label=(par,tex,x,y,z,w=.16,ry=PI)=>{const p=mesh(new THREE.PlaneGeometry(w,w*.625),new THREE.MeshStandardMaterial({map:tex,roughness:.8,emissive:C('#ffffff'),emissiveIntensity:.25,emissiveMap:tex,side:THREE.DoubleSide}),x,y,z,par,false);p.rotation.y=ry;return p;};
const tPapanM=(teks,bg,fg,font=120)=>kanvasTeks(1024,224,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(16,16,w-32,h-32);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=`900 ${font}px Georgia,serif`;g.fillText(teks,w/2,h/2+6);});

/* ---------- LAPAK: meja + rak dua tingkat + tenda, menghadap -z (ke jalan z=0); penjual berdiri di z+0.95 ---------- */
const LAPAK_Z=6.6,LAPAK_X=[34,38,42,46,50];
const TENDA=['#5a2a7a','#2a4a8a','#8a2a4a','#2a6a6a','#6a3a2a'];
function lapak(x,z,warna,isi){const g=new THREE.Group();g.position.set(x,0,z);GC.add(g);const mk=mtr('#6a4428');
  kotakM(2.3,.07,.9,mk,0,.86,0,g);[[-1.08,-.38],[1.08,-.38],[-1.08,.38],[1.08,.38]].forEach(([a,b])=>kotakM(.07,.86,.07,mk,a,0,b,g));
  kotakM(2.3,.05,.3,mk,0,1.25,.35,g);kotakM(2.3,.05,.3,mk,0,1.6,.4,g);kotakM(2.3,.9,.04,mtr('#3a2418'),0,.93,.52,g);
  const kain=kotakM(2.5,.05,1.5,mtr(warna),0,2.3,.1,g);kain.rotation.x=-.12;
  [[-1.2,-.6],[1.2,-.6],[-1.2,.6],[1.2,.6]].forEach(([a,b])=>kotakM(.06,2.3,.06,mtr('#d8cfc0'),a,0,b,g));
  mesh(new THREE.BoxGeometry(2.4,.22,.03),mtr(warna),0,2.12,-.66,g,false);   // rumbai depan
  if(isi!==false){for(let i=0;i<8;i++)botol(g,ACAK_W[(i+Math.round(x))%6],-.95+i*.27,.93,-.2+((i%2)*.18),1);
    for(let i=0;i<7;i++)botol(g,ACAK_W[(i*2+Math.round(x))%6],-.85+i*.28,1.28,.35,.9);for(let i=0;i<7;i++)botol(g,ACAK_W[(i*5+1)%6],-.8+i*.27,1.63,.4,.85);}
  return g;}
const LAPAKS=LAPAK_X.map((x,i)=>lapak(x,LAPAK_Z,TENDA[i]));
/* papan PASAR MIMPI di atas lapak tengah, untaian lampu bohlam di antara tenda */
const tPasar=tPapanM('PASAR MIMPI','#2a1240','#ffd77a',132);
{const p=mesh(new THREE.PlaneGeometry(4.2,.92),new THREE.MeshStandardMaterial({map:tPasar,roughness:.6,emissive:C('#ffffff'),emissiveIntensity:.55,emissiveMap:tPasar}),42,3.05,LAPAK_Z-.7,GC,false);p.rotation.y=PI;
  kotakM(.08,3.4,.08,mtr('#3a2a1a'),39.8,0,LAPAK_Z-.72);kotakM(.08,3.4,.08,mtr('#3a2a1a'),44.2,0,LAPAK_Z-.72);}
const BOHLAM_P=[];{const gb=new THREE.SphereGeometry(.05,8,6);for(let i=0;i<=40;i++){const x=32.8+i*.45,u=(i%9)/9;
  BOHLAM_P.push(mesh(gb,BASIC(['#ffd27a','#ff9ad0','#9ad8ff'][i%3]),x,2.55-.28*Math.sin(u*PI),LAPAK_Z-.75,GC,false));}}
const LPASAR=[34,42,50].map(x=>{const l=new THREE.PointLight(C('#ffb87a'),0,22,1.6);l.position.set(x,2.0,LAPAK_Z-1.5);GC.add(l);return l;});
/* ETALASE hook: 5 botol berjajar terang → gelap di meja lapak 1 (x 34), label harga naik */
const ETAL=[['#bff0ff','Rp 5 RIBU'],['#7fd6ff','Rp 80 RIBU'],['#b67aff','Rp 2 JUTA'],['#a01040','Rp 90 JUTA'],['#ff1030','Rp 1 MILIAR']];
const ETALASE=new THREE.Group();ETALASE.position.set(34,0,LAPAK_Z-.25);GC.add(ETALASE);
ETAL.forEach(([w,h],i)=>{const x=.9-i*.45,gelap=i>=3;const b=botol(ETALASE,w,x,.93,0,1.5+i*.12,gelap?'#12060a':undefined);if(gelap)b.inti.scale.setScalar(.8);
  label(ETALASE,tLabel('HARGA',h,i===4),x,.97,-.2,.26);});
/* botol mimpi buruk istimewa di lapak 5 (x 50) di atas bantal beludru */
const BURUK=new THREE.Group();BURUK.position.set(50,0,LAPAK_Z-.2);GC.add(BURUK);
kotakM(.5,.08,.4,mtr('#5a0a1a',{roughness:1}),0,.93,0,BURUK);botol(BURUK,WBM.buruk,0,1.01,0,2.2,'#0a0306');label(BURUK,tLabel('MIMPI BURUK','Rp 500 JT',true),.42,1.0,-.15,.26,PI+.25);
const LBURUK=new THREE.PointLight(C('#ff2040'),0,8,2);LBURUK.position.set(50,1.6,LAPAK_Z-.7);GC.add(LBURUK);

/* ---------- TOKO KECIL anak di x 24 (pagi): meja, tenda kuning, papan gantung bolak-balik TIDAK DIJUAL / GRATIS ---------- */
const TOKO_X=24;const TOKO=lapak(TOKO_X,LAPAK_Z,'#e0a030',false);
const BOTOL_TOKO=[];for(let i=0;i<9;i++)BOTOL_TOKO.push(botol(TOKO,i%3===1?WBM.emas:WBM.hangat,-.95+i*.24,.93,-.15+(i%2)*.16,1));
for(let i=0;i<7;i++)botol(TOKO,ACAK_W[(i*3)%6],-.8+i*.27,1.28,.35,.9);
const tPapanA=kanvasTeks(512,256,(g,w,h)=>{g.fillStyle='#f6ecd2';g.fillRect(0,0,w,h);g.strokeStyle='#4a2a1a';g.lineWidth=12;g.strokeRect(8,8,w-16,h-16);
  g.fillStyle='#4a2a1a';g.textAlign='center';g.font='900 96px Arimo,Arial';g.fillText('DIJUAL',w/2,150);g.strokeStyle='#d0182a';g.lineWidth=18;g.beginPath();g.moveTo(60,40);g.lineTo(w-60,h-40);g.stroke();});
const tPapanB=kanvasTeks(512,256,(g,w,h)=>{g.fillStyle='#fff3c8';g.fillRect(0,0,w,h);g.strokeStyle='#d08a10';g.lineWidth=12;g.strokeRect(8,8,w-16,h-16);
  g.fillStyle='#b8320a';g.textAlign='center';g.font='900 112px Arimo,Arial';g.fillText('GRATIS',w/2,140);g.font='700 36px Arimo,Arial';g.fillStyle='#4a2a1a';g.fillText('ambil satu mimpi',w/2,206);});
const PAPAN_TOKO=new THREE.Group();PAPAN_TOKO.position.set(0,1.85,-.7);TOKO.add(PAPAN_TOKO);
{const mA=new THREE.MeshStandardMaterial({map:tPapanA,roughness:.8,emissive:C('#ffffff'),emissiveIntensity:.15,emissiveMap:tPapanA}),
  mB=new THREE.MeshStandardMaterial({map:tPapanB,roughness:.8,emissive:C('#ffffff'),emissiveIntensity:.2,emissiveMap:tPapanB});
  const a=mesh(new THREE.PlaneGeometry(1,.5),mA,0,-.28,-.01,PAPAN_TOKO,false);a.rotation.y=PI;mesh(new THREE.PlaneGeometry(1,.5),mB,0,-.28,.01,PAPAN_TOKO,false);
  [-.4,.4].forEach(x=>mesh(new THREE.BoxGeometry(.01,.06,.01),mtr('#2a2a2a'),x,0,0,PAPAN_TOKO,false));}
const tToko=tPapanM('TOKO MIMPI','#7a3a10','#ffe6a8',128);
{const p=mesh(new THREE.PlaneGeometry(2.4,.5),new THREE.MeshStandardMaterial({map:tToko,roughness:.7,emissive:C('#ffffff'),emissiveIntensity:.2,emissiveMap:tToko}),0,2.55,-.62,TOKO,false);p.rotation.y=PI;}

/* ---------- KABUT UNGU mimpi buruk: sprite berdenyut, dikumpulkan di sekitar pusat (meter) ---------- */
const tKabut=kanvasTeks(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,'rgba(190,110,255,.9)');r.addColorStop(.45,'rgba(120,40,190,.45)');r.addColorStop(1,'rgba(40,0,70,0)');g.fillStyle=r;g.fillRect(0,0,w,h);});
const M_KABUT=new THREE.SpriteMaterial({map:tKabut,transparent:true,opacity:.5,depthWrite:false,toneMapped:false,fog:false});
const KABUT=[];for(let i=0;i<70;i++){const s=new THREE.Sprite(M_KABUT);s.visible=false;GC.add(s);KABUT.push(s);}
function kabut(t,cx,cz,r,k,y=1,sz=6,naik=0){M_KABUT.opacity=.55*k;KABUT.forEach((s,i)=>{const a=hash(i*1.3)*PI*2,d=Math.sqrt(hash(i*2.7+.4))*r,v=.3+hash(i*5.1)*.6;
  s.visible=k>0;s.position.set(cx+d*Math.cos(a)+Math.sin(t*v+i)*1.2,y+hash(i*3.3)*naik+.4*Math.sin(t*.8+i),cz+d*Math.sin(a)+Math.cos(t*v*.8+i)*1.2);
  const q=sz*(.6+hash(i*4.4)*.8)*(1+.08*Math.sin(t*1.5+i));s.scale.set(q,q*.7,1);});}
const kabutMati=()=>KABUT.forEach(s=>s.visible=false);

/* ---------- KAMAR TIDUR (grup sendiri di x 9000, meter): dinding 3 sisi, jendela malam, ranjang, meja lampu ---------- */
const KMR_O=[9000,0,0];
const KMR=new THREE.Group();KMR.position.set(...KMR_O);KMR.scale.setScalar(3);scene.add(KMR);
const tJendela=kanvasTeks(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#050a1e');gr.addColorStop(1,'#1c2a5a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<40;i++){g.fillStyle='rgba(255,255,255,'+(.4+hash(i)*.6)+')';g.fillRect(hash(i*3.1)*w,hash(i*7.7)*h*.7,2,2);}g.fillStyle='#f4f0d8';g.beginPath();g.arc(180,70,26,0,7);g.fill();
  g.fillStyle='#0a0e1c';[[0,190,60,66],[60,170,50,86],[110,200,70,56],[180,160,76,96]].forEach(([x,y,a,b])=>g.fillRect(x,y,a,b));});
const M_JENDELA=new THREE.MeshBasicMaterial({map:tJendela,toneMapped:false});
{const dn=mtr('#5a6a8a'),lt=mtr('#6a4a34');kotakM(4.6,.05,4.2,lt,0,-.05,-.1,KMR);
  kotakM(4.6,2.9,.1,dn,0,0,-2.2,KMR);kotakM(.1,2.9,4.2,dn,-2.3,0,-.1,KMR);kotakM(.1,2.9,4.2,dn,2.3,0,-.1,KMR);
  mesh(new THREE.PlaneGeometry(1.2,1.0),M_JENDELA,.8,1.75,-2.14,KMR,false);
  [[0,.52],[0,-.52]].forEach(([x,y])=>kotakM(1.3,.07,.08,mtr('#e8e0d0'),.8+x,1.71+y,-2.12,KMR));[-.62,.62,0].forEach(x=>kotakM(.07,1.04,.08,mtr('#e8e0d0'),.8+x,1.23,-2.12,KMR));
  /* ranjang: kepala ranjang di dinding belakang, kasur sampai z 0.1 */
  kotakM(1.2,.32,2.1,mtr('#7a5034'),-.9,.0,-1.05,KMR);kotakM(1.12,.2,2.0,mtr('#f0ece2'),-.9,.32,-1.05,KMR);kotakM(1.2,.9,.08,mtr('#7a5034'),-.9,0,-2.1,KMR);
  const bantal=kotakM(.7,.12,.38,mtr('#ffffff'),-.9,.52,-1.78,KMR);
  kotakM(.6,.55,.5,mtr('#8a6a4a'),.25,0,-1.8,KMR);mesh(new THREE.CylinderGeometry(.1,.14,.25,14),mtr('#f2e2b0',{emissive:C('#ffcf80'),emissiveIntensity:.6}),.25,.7,-1.8,KMR,false);}
const SELIMUT=kotakM(1.18,.14,1.3,mtr('#3a5a9a'),-.9,.5,-.55,KMR);   // menutup badan tokoh yang berbaring
const LKMR=new THREE.PointLight(C('#ffcf8a'),0,14,1.8);LKMR.position.set(.3,1.1,-1.5);KMR.add(LKMR);
const LBULAN=new THREE.PointLight(C('#7a8aff'),0,16,1.5);LBULAN.position.set(.8,2.0,-1.2);KMR.add(LBULAN);

/* ---------- TOKOH ---------- */
const BOCAH=tokoh({baju:{j:'polos',w1:'#3f7ac0'},celana:'#c9b48a',kulit:'#f0cfae',rambut:['acak','#5a3a22',85]});
const IBU=tokoh({baju:BTK('#b85a6a','panjang'),celana:'#3a2e3a',kulit:'#f0cfae',rambut:['panjang','#3a2414',84]});
const PENJUAL=tokoh({baju:BTK('#4a2a6a','panjang','kemeja'),celana:'#2a2230',kulit:'#d8a878',rambut:['uban','#d8d4cc',81],kumis:'#cfcac0'});
const PENJUAL2=tokoh({baju:BTK('#2a5a6a','panjang'),celana:'#2a2622',kulit:'#e8bf94',rambut:['panjang','#1b1410',82],celemek:true});
const KAKEK=tokoh({baju:BTK('#6a6a62','panjang','kemeja'),celana:'#3a3632',kulit:'#d0a070',rambut:['uban','#bdbab2',83],kumis:'#b0ada6'});
const PEMBELI=tokoh({baju:BTK('#e8b923','panjang'),celana:'#2d4a8a',kulit:'#f0c8a0',rambut:['panjang','#7a4a2a',86]});
const WARGA=[['#3a3a40','pendek','#5a3a22','#d9a878','#4a2e1a'],['#7a6a4a','klimis','#1a1512','#c99063',''],['#4a6a5e','panjang','#3a2414','#e8c4a0',''],['#2a3038','uban','#a8a8a0','#d8a874','#a0a09a'],
  ['#8a3a3a','pendek','#2a1e16','#8a5a3a',''],['#5a4a7a','panjang','#7a4a2a','#f0c8a0',''],['#2a5a6a','klimis','#3a2a1a','#e0ad78','#3a2a1a'],['#6a5a36','pendek','#1b1410','#b07a4e','']]
  .map(([b,g,w,k,km],i)=>tokoh(Object.assign({baju:BTK(b,'panjang',i%3===0?'kemeja':undefined),celana:'#2a2622',kulit:k,rambut:[g,w,90+i]},km?{kumis:km}:{})));

/* benda di tangan (satuan tokoh): botol (skala 3 = meter) dan koin */
const TANGAN={};
const botolTangan=(nama,tk,i,warna,rx=0,s=3)=>{const g=new THREE.Group();tk.lengan[i].tangan.add(g);g.position.set(0,-.3,.25);g.rotation.x=rx;
  const b=botol(g,warna,0,-.12,0,s);g.visible=false;TANGAN[nama]=g;return g;};
botolTangan('bocah',BOCAH,1,WBM.terbang,1.4);botolTangan('bocah2',BOCAH,1,WBM.hangat,1.4);botolTangan('pembeli',PEMBELI,1,WBM.terbang,PI,3.4);
botolTangan('kakek',KAKEK,1,WBM.cinta,1.3);botolTangan('penjual',PENJUAL,0,WBM.cinta,1.3);botolTangan('w0',WARGA[2],1,WBM.hangat,1.3);botolTangan('w1',WARGA[4],1,WBM.hangat,1.3);
botolTangan('w5',WARGA[5],1,WBM.hangat,1.3,3.6);
{const g=new THREE.Group();PENJUAL.lengan[1].tangan.add(g);g.position.set(0,-.35,.3);const mk=mtr('#ffcf3a',{metalness:.8,roughness:.3,emissive:C('#8a6a10'),emissiveIntensity:.4});
  for(let k=0;k<4;k++)mesh(new THREE.CylinderGeometry(.18,.18,.05,16),mk,(k%2)*.08,k*.06,0,g,false);g.visible=false;TANGAN.koin=g;}
const sembunyikanTangan=()=>{for(const k in TANGAN)TANGAN[k].visible=false;};
const pegang=(...n)=>n.forEach(k=>{if(TANGAN[k])TANGAN[k].visible=true;});

POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));

/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/\.\.\.$/,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(kaya|mengerikan|mahal|aneh|buruk|tinggi|tersenyum|dicuri|terjaga|membagikan|berharga|hidup)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

/* ================= MUAT MODEL POLYFORK (kosong di cerita ini) ================= */
const PF_MODEL={};
window.PF_SIAP=Promise.all(Object.entries(PF_DATA).map(([k,b])=>new Promise((ok,no)=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));
  new THREE.GLTFLoader().parse(u.buffer,'',g=>{PF_MODEL[k]=g.scene;ok();},no);}))).then(()=>{
  PFQ.forEach(([k,par,x,y,z,ry,s,cb])=>{const o=PF_MODEL[k].clone();o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);par.add(o);if(cb)cb(o);});});

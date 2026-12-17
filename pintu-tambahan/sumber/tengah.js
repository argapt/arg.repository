/* ================= PINTU TAMBAHAN · dunia: KOTA MODERN Rowan (kota-modern/, dipasang di kota-baru.js)
   + properti cerita (prosedural): pintu tambahan di setiap rumah perumahan (dengan rune bercahaya, celah cahaya,
   bidang "dunia" di baliknya), bengkel tukang pintu (grup terpisah di x 9000) dengan PINTU POLOS tanpa gagang,
   portal cermin (render ke tekstur dari kota "seberang"), papan silang untuk menutup pintu.
   Semua koordinat cerita dalam METER kota (grup GC diskala x3, di asal kota). ================= */
MODE.pagi={l:['#7e8a98','#ffd2a8'],kb:'#e8c8b0',hs:'#ffe8d6',hg:'#5a564c',hi:.74,sc:'#ffd0a0',si:1.05,ar:[-16,6,10],ex:1};
MODE.ajaib={l:['#120a2a','#7a4a8a'],kb:'#4a3a62',hs:'#9a8ad0',hg:'#241a2a',hi:.5,sc:'#ff9a7a',si:.5,ar:[-16,5,8],ex:1.05};
MODE.bengkel={l:['#1a120c','#3a2a1c'],kb:'#2a2018',hs:'#ffd8a8',hg:'#3a2a1a',hi:.55,sc:'#ffc890',si:.35,ar:[-8,16,14],ex:1};
MODE.seberang={l:['#5a6a66','#c8cfc0'],kb:'#a9b2a6',hs:'#d6e0d0',hg:'#4a4e44',hi:.72,sc:'#e8f0e0',si:.55,ar:[-8,16,14],ex:.95};
['pagi','ajaib','bengkel','seberang'].forEach(k=>MODE[k].tex=texLangit(MODE[k].l[0],MODE[k].l[1],k==='ajaib'));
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

/* ---------- tekstur DUNIA di balik pintu (kanvas 256x512, digambar seperti jendela ke tempat lain) ---------- */
const langitG=(g,w,h,a,b,y1)=>{const gr=g.createLinearGradient(0,0,0,h*y1);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h*y1);};
const DUNIA={
 pantai:kanvasTeks(256,512,(g,w,h)=>{langitG(g,w,h,'#3a9ae8','#bfe8ff',.55);g.fillStyle='#fff6c0';g.beginPath();g.arc(190,90,30,0,7);g.fill();
   g.fillStyle='#ffffff';[[40,120,50],[120,70,36]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*.4,0,0,7);g.fill();});
   const s=g.createLinearGradient(0,h*.55,0,h*.72);s.addColorStop(0,'#1a6ab8');s.addColorStop(1,'#3ac0d0');g.fillStyle=s;g.fillRect(0,h*.55,w,h*.17);
   g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<5;i++)g.fillRect(0,h*(.6+i*.025),w,2);g.fillStyle='#f2d898';g.fillRect(0,h*.72,w,h*.28);
   g.fillStyle='#5a3a1a';g.fillRect(36,h*.45,10,h*.3);g.fillStyle='#2a8a3a';for(let a=0;a<6;a++){g.save();g.translate(41,h*.45);g.rotate(a*1.05);g.fillRect(0,-5,46,10);g.restore();}}),
 salju:kanvasTeks(256,512,(g,w,h)=>{langitG(g,w,h,'#6a8ab8','#e6eef8',.7);g.fillStyle='#8a9ab8';g.beginPath();g.moveTo(-20,330);g.lineTo(90,120);g.lineTo(200,330);g.fill();
   g.fillStyle='#a8b6d0';g.beginPath();g.moveTo(80,340);g.lineTo(190,90);g.lineTo(300,340);g.fill();g.fillStyle='#ffffff';
   g.beginPath();g.moveTo(190,90);g.lineTo(160,160);g.lineTo(180,150);g.lineTo(195,170);g.lineTo(220,150);g.fill();g.beginPath();g.moveTo(90,120);g.lineTo(68,165);g.lineTo(100,160);g.lineTo(112,165);g.fill();
   g.fillStyle='#f4f8ff';g.fillRect(0,330,w,h-330);g.fillStyle='#2a4a3a';[[30,380],[220,400],[120,420]].forEach(([x,y])=>{g.beginPath();g.moveTo(x,y-70);g.lineTo(x-26,y);g.lineTo(x+26,y);g.fill();});
   g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<70;i++)g.fillRect(hash(i)*w,hash(i*3.7)*h,3,3);}),
 hutan:kanvasTeks(256,512,(g,w,h)=>{g.fillStyle='#0a2a1a';g.fillRect(0,0,w,h);const r=g.createRadialGradient(128,300,10,128,300,220);r.addColorStop(0,'rgba(120,255,180,.55)');r.addColorStop(1,'rgba(0,40,20,0)');g.fillStyle=r;g.fillRect(0,0,w,h);
   g.fillStyle='#062014';[[10,40],[90,30],[180,46],[230,36]].forEach(([x,b])=>{g.fillRect(x,0,b,h);});g.fillStyle='#1a4a2a';for(let i=0;i<9;i++){g.beginPath();g.arc(hash(i*2.1)*w,hash(i*4.3)*200,60,0,7);g.fill();}
   g.fillStyle='#2a5a2a';g.fillRect(0,440,w,72);for(let i=0;i<40;i++){const x=hash(i*1.7)*w,y=120+hash(i*5.3)*320,s=2+hash(i*9.1)*5;g.fillStyle=['#ffe27a','#9affd0','#ffb0f0'][i%3];g.globalAlpha=.9;g.beginPath();g.arc(x,y,s,0,7);g.fill();
     g.globalAlpha=.25;g.beginPath();g.arc(x,y,s*3.5,0,7);g.fill();g.globalAlpha=1;}}),
 kerajaan:kanvasTeks(256,512,(g,w,h)=>{langitG(g,w,h,'#f08a5a','#ffd8a0',.65);g.fillStyle='#ffe8a0';g.beginPath();g.arc(70,120,26,0,7);g.fill();
   g.fillStyle='#8a7a9a';g.fillRect(50,230,156,160);[[40,180,40],[108,150,40],[176,180,40]].forEach(([x,y,b])=>{g.fillRect(x,y,b,210);g.fillStyle='#5a2a6a';g.beginPath();g.moveTo(x-6,y);g.lineTo(x+b/2,y-50);g.lineTo(x+b+6,y);g.fill();g.fillStyle='#8a7a9a';});
   g.fillStyle='#d02a3a';[[60,130],[128,100],[196,130]].forEach(([x,y])=>{g.fillRect(x,y-30,2,30);g.fillRect(x+2,y-30,16,9);});g.fillStyle='#3a2a2a';g.fillRect(112,320,32,70);
   g.fillStyle='#ffe07a';[[58,220],[126,190],[194,220],[80,280],[170,280]].forEach(([x,y])=>g.fillRect(x,y,8,12));g.fillStyle='#5a8a3a';g.fillRect(0,390,w,h-390);g.fillStyle='#c8b080';g.fillRect(112,390,32,h-390);}),
 cahaya:kanvasTeks(64,128,(g,w,h)=>{const r=g.createRadialGradient(32,64,4,32,64,80);r.addColorStop(0,'#ffffff');r.addColorStop(.5,'#eaf4ff');r.addColorStop(1,'#a8c8ff');g.fillStyle=r;g.fillRect(0,0,w,h);})};
/* rune bintang di ambang pintu tambahan */
const tRune=kanvasTeks(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#ffe6a0';g.lineWidth=7;g.beginPath();g.arc(64,64,48,0,7);g.stroke();
  g.fillStyle='#fff2c0';g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?16:40;g.lineTo(64+r*Math.cos(a),64+r*Math.sin(a));}g.fill();});
const M_RUNE=new THREE.MeshBasicMaterial({map:tRune,transparent:true,toneMapped:false,depthWrite:false});
const M_CELAH=BASIC('#ffe9b8',{transparent:true,opacity:0});

/* ---------- PINTU (meter): kusen + daun berengsel (engsel di sisi -x lokal) + bidang dunia di belakang daun. Menghadap +z lokal ---------- */
const PX_SEMUA=[];
function pintuX(par,x,z,ry,o={}){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;par.add(g);
  const mk=mtr(o.kusen||'#3a2a22'),md=mtr(o.warna||'#5a3a8a',{roughness:.6});
  kotakM(.12,2.3,.16,mk,-.56,0,0,g);kotakM(.12,2.3,.16,mk,.56,0,0,g);kotakM(1.24,.14,.16,mk,0,2.2,0,g);
  const engsel=new THREE.Group();engsel.position.set(-.5,0,0);g.add(engsel);
  kotakM(1.0,2.16,.07,md,.5,.02,0,engsel);
  if(!o.polos){const mp=mtr(o.panel||'#7a5aaa',{roughness:.55});kotakM(.66,.78,.02,mp,.5,1.18,.045,engsel);kotakM(.66,.7,.02,mp,.5,.26,.045,engsel);
    mesh(new THREE.SphereGeometry(.045,12,8),mtr('#d8b040',{metalness:.8,roughness:.3}),.86,1.02,.07,engsel,false);}
  const celah=[[.03,2.1,-.47,1.07],[.03,2.1,.47,1.07],[.94,.03,0,2.12],[.94,.03,0,.04]].map(([w,h,cx,cy])=>mesh(new THREE.PlaneGeometry(w,h),M_CELAH,cx,cy,.03,g,false));
  const mDun=new THREE.MeshBasicMaterial({map:DUNIA[o.dunia||'cahaya'],toneMapped:false});
  const portal=mesh(new THREE.PlaneGeometry(1.0,2.16),mDun,0,1.1,-.04,g,false);portal.visible=false;
  let rune=null;if(!o.polos){rune=mesh(new THREE.PlaneGeometry(.3,.3),M_RUNE,0,2.47,.04,g,false);}
  /* papan silang (malam: pintu dipaku) */
  const papan=new THREE.Group();g.add(papan);const mpp=mtr('#8a6a44');
  [[.4,1],[-.4,1]].forEach(([r,s])=>{const p=kotakM(1.5,.16,.05,mpp,0,-.08,.11,papan);p.position.y=1.1;p.rotation.z=r;});kotakM(1.3,.16,.05,mpp,0,1.5,.12,papan);papan.visible=false;
  const P={g,engsel,celah,portal,rune,papan,mDun,dunia:o.dunia};PX_SEMUA.push(P);return P;}
/* buka 0..1 (daun berayun ke depan), celah 0..1, dunia (nama tekstur) */
function pintuSet(P,buka=0,celah=0,dunia){P.engsel.rotation.y=-1.75*buka;P.portal.visible=buka>.01;if(dunia)P.mDun.map=DUNIA[dunia];else if(P.dunia)P.mDun.map=DUNIA[P.dunia];
  P.celah.forEach(c=>c.visible=celah>0);if(celah>0)M_CELAH.opacity=Math.min(1,celah);}

/* pintu tambahan di rumah-rumah perumahan. Baris utara (rumah z 15, muka z≈11, menghadap -z), baris selatan (rumah z -15, muka z≈-11, menghadap +z) */
const RUMAH_PX=[[-177,12,1],[-161,8,1],[-131,8,1],[-117,12,1],[-83,8,1],[-67,12,1],[-179,8,-1],[-167,8,-1],[-83,8,-1],[-71,8,-1]];
const WARNA_PX=[['#5a3a8a','#7a5aaa'],['#2a5a7a','#3a7a9a'],['#7a2a3a','#9a4a5a'],['#2a6a4a','#3a8a6a'],['#6a4a1a','#8a6a3a']];
const DUNIA_PX=['hutan','salju','cahaya','cahaya','kerajaan','pantai','pantai','hutan','kerajaan','salju'];
const MUKA_Z={'-177':10.95,'-161':10.95,'-131':10.95,'-117':10.95,'-83':10.95,'-67':10.95};
const PXR=RUMAH_PX.map(([cx,w,s],i)=>{const x=cx+s*(w/2-2.5),z=s>0?(MUKA_Z[cx]||10.95):-10.95,[wa,pa]=WARNA_PX[i%5];
  const P=pintuX(GC,x,z,s>0?PI:0,{warna:wa,panel:pa,dunia:DUNIA_PX[i]});P.x=x;P.z=z;P.s=s;P.cx=cx;return P;});
const PXD=cx=>PXR.find(P=>P.cx===cx&&P.s>0);   // pintu tambahan baris utara milik rumah cx
const LPX=new THREE.PointLight(C('#ffe0b0'),0,16,1.6);GC.add(LPX);   // cahaya dari pintu yang terbuka

/* ---------- BENGKEL TUKANG PINTU (grup sendiri di x 9000, meter): lantai papan, 3 dinding, meja kerja, pintu-pintu jadi bersandar ---------- */
const BKL_O=[9000,0,0];
const BKL=new THREE.Group();BKL.position.set(...BKL_O);BKL.scale.setScalar(3);scene.add(BKL);
{const dn=mtr('#6a4a34'),lt=mtr('#8a6a4a');kotakM(8,.05,8,lt,0,-.05,0,BKL);
  kotakM(8,3.4,.12,dn,0,0,-3.6,BKL);kotakM(.12,3.4,8,dn,-3.9,0,0,BKL);kotakM(.12,3.4,8,dn,3.9,0,0,BKL);
  [-2.6,-.9,.9,2.6].forEach(x=>kotakM(.18,3.4,.14,mtr('#4a3022'),x,0,-3.5,BKL));kotakM(8,.2,.2,mtr('#4a3022'),0,3.2,-3.5,BKL);
  /* meja kerja kanan + perkakas di dinding */
  kotakM(.9,.08,2.4,mtr('#7a5034'),3.3,.9,-1.2,BKL);[[-.35,-1],[.35,-1],[-.35,1],[.35,1]].forEach(([a,b])=>kotakM(.08,.9,.08,mtr('#5a3a24'),3.3+a,0,-1.2+b,BKL));
  kotakM(.04,1.0,2.2,mtr('#9a7a5a'),3.82,1.4,-1.2,BKL);
  [[-2.0,'#888888',.5,.08],[-1.5,'#6a4a2a',.08,.5],[-.9,'#aaaaaa',.6,.12],[-.4,'#6a4a2a',.08,.45]].forEach(([z,c,h,d])=>kotakM(.05,h,d,mtr(c,{metalness:.5,roughness:.5}),3.76,1.6,z,BKL));
  kotakM(.4,.25,.3,mtr('#3a5a8a'),3.2,.98,-.4,BKL);kotakM(.6,.04,.12,mtr('#c8a878'),3.25,.98,-1.8,BKL);
  /* lampu gantung */
  mesh(new THREE.CylinderGeometry(.01,.01,1.0,6),mtr('#222'),.4,2.9,.6,BKL,false);mesh(new THREE.ConeGeometry(.28,.22,16,1,true),mtr('#2a3a2a',{side:THREE.DoubleSide}),.4,2.35,.6,BKL,false);
  mesh(new THREE.SphereGeometry(.07,10,8),BASIC('#ffe0a0'),.4,2.27,.6,BKL,false);
  /* serutan kayu di lantai */
  for(let i=0;i<24;i++)kotakM(.12+hash(i)*.1,.01,.04,mtr('#d8b888'),-1.5+hash(i*2.3)*3,0,-.2+hash(i*4.1)*2.4,BKL).rotation.y=hash(i*7)*3;}
/* pintu ajaib jadi, bersandar di dinding kiri & belakang */
[[-3.7,-2.4,PI/2,0],[-3.7,-.9,PI/2,1],[-3.7,.6,PI/2,3],[-2.4,-3.45,0,4],[2.4,-3.45,0,2]].forEach(([x,z,ry,i])=>{const P=pintuX(BKL,x,z,ry,{warna:WARNA_PX[i][0],panel:WARNA_PX[i][1]});
  P.g.rotation.z=ry?0:0;P.g.rotation.x=ry?0:-.06;if(ry)P.g.rotation.z=.06;});
/* PINTU POLOS: tanpa gagang, lubang kunci, ukiran; berdiri bebas di tengah di atas alas kayu */
kotakM(1.7,.12,.7,mtr('#5a3a24'),0,0,-.5,BKL);
const POLOS=pintuX(BKL,0,-.5,0,{polos:true,warna:'#d8d6d0',kusen:'#b8b4aa'});POLOS.g.position.y=.12;
kotakM(.1,.5,.5,mtr('#b8b4aa'),-.56,.12,-.75,BKL);kotakM(.1,.5,.5,mtr('#b8b4aa'),.56,.12,-.75,BKL);   // penopang kusen
const LBKL=new THREE.PointLight(C('#ffc890'),0,26,1.5);LBKL.position.set(.4,2.2,.6);BKL.add(LBKL);
const LPORTAL=new THREE.PointLight(C('#dce8ff'),0,22,1.4);LPORTAL.position.set(0,1.3,.4);BKL.add(LPORTAL);
const BANGKU=kotakM(.45,.42,.45,mtr('#6a4a2a'),-1.2,0,.3,BKL);BANGKU.visible=false;

/* ---------- PORTAL CERMIN: pintu polos yang terbuka memperlihatkan kota "seberang" (render ke tekstur dari kamera kedua) ---------- */
const CERMIN_RT=new THREE.WebGLRenderTarget(400,864);CERMIN_RT.texture.encoding=THREE.sRGBEncoding;
const CERMIN_CAM=new THREE.PerspectiveCamera(58,1/2.16,1,3000);
const M_CERMIN=new THREE.MeshBasicMaterial({map:CERMIN_RT.texture,toneMapped:false});
/* bingkai pintu polos di kota (bidikan menembus pintu ke kota seberang) */
const BINGKAI=new THREE.Group();GC.add(BINGKAI);{const mk=mtr('#b8b4aa');kotakM(.14,2.4,.18,mk,-.6,0,0,BINGKAI);kotakM(.14,2.4,.18,mk,.6,0,0,BINGKAI);kotakM(1.34,.16,.18,mk,0,2.3,0,BINGKAI);
  const d=new THREE.Group();d.position.set(-.53,0,0);BINGKAI.add(d);kotakM(1.0,2.2,.07,mtr('#d8d6d0'),.5,.05,0,d);d.rotation.y=-1.9;}
BINGKAI.visible=false;

/* ---------- TOKOH ---------- */
const TUKANG=tokoh({baju:BTK('#6a5a44','panjang','kemeja'),celana:'#3a3028',kulit:'#d8a878',rambut:['uban','#d8d4cc',81],kumis:'#cfcac0',celemek:true});
const ANAK=tokoh({baju:{j:'polos',w1:'#e8b923'},celana:'#3a5a8a',kulit:'#f0cfae',rambut:['pendek','#4a2a16',85]});
const WARGA=[['#3a3a40','pendek','#5a3a22','#d9a878','#4a2e1a'],['#7a6a4a','klimis','#1a1512','#c99063',''],['#4a6a5e','panjang','#3a2414','#e8c4a0',''],['#2a3038','uban','#a8a8a0','#d8a874','#a0a09a'],
  ['#8a3a3a','pendek','#2a1e16','#8a5a3a',''],['#5a4a7a','panjang','#7a4a2a','#f0c8a0',''],['#2a5a6a','klimis','#3a2a1a','#e0ad78','#3a2a1a'],['#6a5a36','pendek','#1b1410','#b07a4e','']]
  .map(([b,g,w,k,km],i)=>tokoh(Object.assign({baju:BTK(b,'panjang',i%3===0?'kemeja':undefined),celana:'#2a2622',kulit:k,rambut:[g,w,90+i]},km?{kumis:km}:{})));
/* palu di tangan kanan tukang & warga (satuan tokoh) */
const TANGAN={};
const paluTangan=(nama,tk,i)=>{const g=new THREE.Group();tk.lengan[i].tangan.add(g);g.position.set(0,-.35,.2);g.rotation.x=1.3;
  mesh(new THREE.BoxGeometry(.12,1.3,.12),mtr('#8a5a2a'),0,0,0,g,false);mesh(new THREE.BoxGeometry(.55,.22,.22),mtr('#555',{metalness:.7,roughness:.4}),0,.65,0,g,false);g.visible=false;TANGAN[nama]=g;};
paluTangan('tukang',TUKANG,1);paluTangan('w2',WARGA[2],1);
const sembunyikanTangan=()=>{for(const k in TANGAN)TANGAN[k].visible=false;};
const pegang=(...n)=>n.forEach(k=>{if(TANGAN[k])TANGAN[k].visible=true;});

POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));

/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/\.\.\.$/,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(tambahan|mana|saja|berbeda|anehnya|mengetuk|ketukan|menunggu|kota|perbedaan|membukanya|berani|mereka)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

/* ================= MUAT MODEL POLYFORK (kosong di cerita ini) ================= */
const PF_MODEL={};
window.PF_SIAP=Promise.all(Object.entries(PF_DATA).map(([k,b])=>new Promise((ok,no)=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));
  new THREE.GLTFLoader().parse(u.buffer,'',g=>{PF_MODEL[k]=g.scene;ok();},no);}))).then(()=>{
  PFQ.forEach(([k,par,x,y,z,ry,s,cb])=>{const o=PF_MODEL[k].clone();o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);par.add(o);if(cb)cb(o);});});

/* ---------- AWAN: bentuk acak lembut (kanvas diburamkan) sebagai sprite jauh di langit, warna mengikuti suasana, hanyut pelan ---------- */
const T_AWAN=[0,1,2,3,4].map(v=>kanvasTeks(512,256,(g,w,h)=>{g.globalCompositeOperation='source-over';g.filter='none';g.clearRect(0,0,w,h);g.filter='blur(16px)';
  const n=7+Math.floor(hash(v*7.7)*6);for(let k=0;k<n;k++){const x=70+hash(v*13+k*3.3)*(w-140),y=h*.55+(hash(v*5+k*9.1)-.5)*h*.35,rx=30+hash(v+k*2.9)*70,ry=rx*(.45+hash(k*4.1+v)*.35);
    g.fillStyle='rgba(255,255,255,'+(.55+hash(v*3+k)*.4)+')';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();}
  g.filter='blur(6px)';g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,h*.78,w,h*.22);g.globalCompositeOperation='source-over';g.filter='none';}));
const M_AWAN=T_AWAN.map(t=>new THREE.SpriteMaterial({map:t,transparent:true,opacity:.85,depthWrite:false,fog:false,toneMapped:false}));
const AWAN=new THREE.Group();GC.add(AWAN);const AWAN_L=[];
for(let i=0;i<100;i++){const a=hash(i*3.1)*PI*2,r=110+hash(i*5.7)*170,sp=new THREE.Sprite(M_AWAN[i%5]);
  sp.position.set(-120+r*Math.cos(a),28+hash(i*7.3)*40,r*Math.sin(a));const w=45+hash(i*9.9)*60;sp.scale.set(w,w*(.35+hash(i*2.2)*.2),1);
  AWAN.add(sp);AWAN_L.push([sp,sp.position.x]);}
const WARNA_AWAN={siang:["#ffffff",.95],pagi:['#fff0e0',.8],ajaib:['#c8a0d8',.55],senja:['#f4b8a8',.6],seberang:['#e4e8e0',.6],malam:['#46507a',.45],mendung:['#c0c4c8',.7]};
function awan(t,mode){const w=WARNA_AWAN[mode];AWAN.visible=!!w;if(!w)return;M_AWAN.forEach(m=>{m.color.set(w[0]);m.opacity=w[1];});
  AWAN_L.forEach(([g,x0],i)=>g.position.x=x0+t*(.25+hash(i)*.2));}

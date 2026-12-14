/* ================= BIDIKAN Pasar Mimpi — KOTA MODERN (meter kota) + KAMAR (x 9000); KMK/KRK/O/OK mengubah ke satuan x3 ================= */
const m3=a=>a.map(v=>v*3);const KMK=(p0,p1,l0,l1,f,g)=>KOK(m3(p0),m3(p1),m3(l0),m3(l1),f,g);
const KRK=(p0,p1,l0,l1,f,g)=>KB(KMR_O)(m3(p0),m3(p1),m3(l0),m3(l1),f,g);
const CO=(x=0,z=0,s=40)=>[[KMO[0]+x*3,3,KMO[2]+z*3],s,[300,1500]];
const CK=[[KMR_O[0],3,0],14,[300,1500]];
const O=(tk,x,z,ry,ek)=>T3O(tk,x*3,z*3,ry,ek);
const OK=(tk,x,z,ry,ek)=>taruh(tk,KMR_O[0]+x*3,0,z*3,ry,ek);
const JL=(tk,x0,z0,x1,z1,t0,t,ek,mode='jalan')=>tempuh(tk,T3O,x0*3,z0*3,x1*3,z1*3,t0,t,mode,ek);
const Oh=(tk,x,z,tx,tz,ek)=>O(tk,x,z,hadap(x,z,tx,tz),ek);
const [RX,RZ]=[-131,9.5];   // pintu rumah besar (rumahRowan di kota-modern dipinjam sebagai rumah ibu)
const BX=34+.9-1.8,BZ=LAPAK_Z-.25;   // botol termahal di etalase
/* berbaring telentang di kasur kamar, kepala di bantal (z -1.75 m), mata ke atas */
const baring=(tk,ek)=>{const h=5.3*tk.T.scale.x/3;OK(tk,-.9,-1.72+h,0,ek);tk.T.rotation.x=-PI/2;tk.T.position.y=.52*3+.5*tk.T.scale.x;};
const pasarMalam=(k=1)=>{LPASAR.forEach(l=>l.intensity=1.3*k);KMOD.nyalakan(42,4,.8);};
const lesuDiri=(tk,t,s)=>{napasG(tk,t,s,'lelah');tk.B.rotation.x=.14;tk.L.rotation.x=.32;};
const BIDIKAN=[
 /* 1a Di kota ini... mimpi burukmu — botol gelap berdenyut merah, dorong kilat */
 {t:0,mode:'pasar',ex:.85,by:false,c:CO(34,6,12),k:KMK([BX+.3,1.45,3.6],[BX+.05,1.3,5.15],[BX,1.2,BZ],[BX,1.22,BZ],42,{g:'sentak',a:.08}),f:t=>{pasarMalam();}},
 /* 1b ...bisa membuatmu KAYA — label Rp 1 MILIAR */
 {t:A[1]+2.25,mode:'pasar',ex:.85,c:CO(34,6,12),k:KMK([BX-.5,1.25,5.0],[BX-.1,1.1,5.6],[BX,1.0,BZ-.2],[BX,.98,BZ-.2],40,'sentak'),f:t=>{pasarMalam();}},
 /* 2 Semakin mengerikan mimpimu... semakin mahal — kamera menyusuri deret terang → gelap */
 {t:A[2]-.2,mode:'pasar',ex:.85,c:CO(34,6,12),k:KMK([35.5,1.35,5.0],[33.3,1.3,5.0],[35.1,1.1,BZ],[33.1,1.15,BZ],46,'dorong'),f:t=>{pasarMalam();}},
 /* 3 Aku pernah mengunjungi... pasar paling aneh — Rowan masuk pasar, papan PASAR MIMPI */
 {t:A[3]-.25,mode:'pasar',ex:.9,by:false,c:CO(38,5,16),k:KMK([41.25,1.72,2.75],[40.25,1.72,3],[33,1.6,5],[35,1.6,5],50,{g:'dorong',ikut:ROWAN,y:1.4}),f:t=>{pasarMalam();ramai(t,40,4);
   JL(ROWAN,30.5,4.7,36.4,4.6,A[3]-.25,t,'melongo','ragu');O(PENJUAL,35.4,5.7,PI,'senyum');napas(PENJUAL,t,1);}},
 /* 4 Di sana, mimpi disimpan dalam botol kaca — rak bercahaya */
 {t:A[4]-.25,mode:'pasar',ex:.9,c:CO(38,6,10),k:KMK([38.7,1.55,4.0],[38.35,1.5,5.0],[38,1.4,6.9],[38,1.4,6.9],44,'cepat'),f:t=>{pasarMalam();}},
 /* 5 Mimpi tentang terbang — pembeli mengangkat botol biru tinggi-tinggi */
 {t:A[5]-.25,mode:'pasar',ex:.9,c:CO(37,5,12),k:KMK([37.4,1.48,0.05],[37.1,1.48,0.65],[36.5,1.85,5],[36.5,1.85,5],52,'dorong'),f:t=>{pasarMalam();
   O(PEMBELI,36.5,5.0,PI,'tertawa');napasG(PEMBELI,t,1,'riang');const k=tempo(t,A[5]+.4,.6,'pantul');kasi(PEMBELI,1,-2.9*k,0);PEMBELI.lengan[0].rotation.z=-.9*k;pegang('pembeli');}},
 /* 6 Mimpi tentang cinta — kakek kesepian menatap botol merah muda */
 {t:A[6]-.25,mode:'pasar',ex:.9,c:CO(43,5,12),k:KMK([41.8,1.6,0.52],[42.2,1.55,1.32],[43.4,1.2,5],[43.4,1.2,5],46,'pelan'),f:t=>{pasarMalam();
   O(KAKEK,43.4,5.0,PI+.1,t<A[6]+2?'sedih':'senyum');napasG(KAKEK,t,2,'lelah');kasi(KAKEK,1,-1.1,-.3);pegang('kakek');KAKEK.L.rotation.x=.15;}},
 /* 7 Bahkan mimpi buruk pun... harga tinggi — botol hitam di bantal beludru, penjual menyeringai */
 {t:A[7]-.25,mode:'pasar',ex:.8,c:CO(50,6,12),k:KMK([51.17,1.64,2.5],[50.52,1.42,4.06],[50,1.25,6.4],[50,1.25,6.4],44,'tegang'),f:t=>{pasarMalam(.5);LBURUK.intensity=1.2+.6*Math.sin(t*2.6);
   O(PENJUAL,51.5,5.7,PI-.5,'seringai');napas(PENJUAL,t,2);}},
 /* 8 Seorang anak laki-laki datang ke pasar itu setiap hari — siang */
 {t:A[8]-.25,mode:'siang',by:true,c:CO(30,5,14),k:KMK([34.0,1.3,3.5],[33.6,1.3,3.6],[27,1.2,4.8],[29,1.2,4.8],48,{g:'dorong',ikut:BOCAH,y:.9}),f:t=>{ramai(t,36,4);
   if(JL(BOCAH,24.5,4.8,31.0,4.8,A[8]-.25,t,'senyum','riang'))napasG(BOCAH,t,0,'riang');O(PENJUAL,35.4,5.7,PI,'senyum');}},
 /* 9 Ia menjual satu demi satu mimpinya — botol ditukar koin, cepat */
 {t:A[9]-.25,mode:'siang',by:true,c:CO(42,5,10),k:KMK([42.12,1.83,0.35],[42.05,1.83,0.5],[42.05,1,5],[42.05,1,5],56,'diam'),f:t=>{
   Oh(BOCAH,41.5,5.0,42.6,4.3,'senyum');Oh(PENJUAL,42.6,5.0,41.5,4.3,'senyum');napas(PENJUAL,t,1);const t0=A[9];
   const b1=tempo(t,t0+.0,.25,'out')-tempo(t,t0+.7,.25,'io'),b2=tempo(t,t0+1.3,.25,'out')-tempo(t,t0+2.0,.25,'io');kasi(BOCAH,1,-1.4*Math.max(b1,b2),-.1);if(Math.max(b1,b2)>.3)pegang('bocah');
   const c1=tempo(t,t0+.45,.25,'pantul')-tempo(t,t0+.95,.3,'io'),c2=tempo(t,t0+1.75,.25,'pantul')-tempo(t,t0+2.25,.3,'io');kasi(PENJUAL,1,-1.3*Math.max(c1,c2),-.2);if(Math.max(c1,c2)>.3)pegang('koin');}},
 /* 10 ia membeli rumah besar untuk ibunya — rumah dua lantai, ibu tertawa */
 {t:A[10]-.25,mode:'sore',by:true,c:CO(-131,10,18),k:KMK([-129.08,1.0,-0.88],[-130.04,1.48,1.8],[-131,5.5,14],[-131,1.6,9],56,'cepat'),f:t=>{
   O(IBU,-130.3,8.8,PI-.2,'tertawa');napasG(IBU,t,1,'riang');kasi(IBU,0,-1.1,-1.3);kasi(IBU,1,-1.1,-1.3);
   O(BOCAH,-131.7,8.5,PI+.2,'senyum');napasG(BOCAH,t,2,'riang');}},
 /* 11 tidak pernah tidur sambil tersenyum lagi — kamar malam, anak terjaga */
 {t:A[11]-.25,mode:'malam',ex:.75,kamar:true,c:CK,k:KRK([0.14,2.42,0.72],[-0.18,2.09,-0.17],[-0.9,0.6,-1.55],[-0.9,0.6,-1.6],50,'pelan'),f:t=>{LBULAN.intensity=1.1;LKMR.intensity=.3;
   baring(BOCAH,'kosong');}},
 /* 12 Aku bertanya mengapa — Rowan bertanya kepada anak di lapak 4, sore */
 {t:A[12]-.25,mode:'sore',by:true,c:CO(46,5,12),k:KMK([46.54,1.76,-0.66],[46.54,1.69,0.04],[46.4,1.2,4.8],[46.4,1.2,4.8],52,'dorong'),f:t=>{
   O(BOCAH,45.6,5.0,PI-.5,'netral');napas(BOCAH,t,1);kasi(BOCAH,1,-.6,-.6);pegang('bocah');
   Oh(ROWAN,47.0,4.5,45.6,5.0,'bingung');napas(ROWAN,t,2);}},
 /* 13 "Karena Ibu selalu bilang..." — anak menjawab */
 {t:A[13]-.25,mode:'sore',by:true,c:CO(46,5,12),k:KMK([44.41,1.3,1.26],[44.58,1.3,1.6],[45.6,1.05,5],[45.6,1.05,5],42,'diam'),f:t=>{
   O(BOCAH,45.6,5.0,PI-.4,'sedih');napas(BOCAH,t,1);kasi(BOCAH,1,-.6,-.6);pegang('bocah');mulut(BOCAH,t,'lain','sedih');
   Oh(ROWAN,47.0,4.5,45.6,5.0,'sedih');napas(ROWAN,t,2);}},
 /* 14 Beberapa tahun kemudian, mimpi buruk menyebar — kabut ungu di atas kota */
 {t:A[14]-.25,mode:'ungu',ex:.8,besar:true,c:CO(),k:KMK([-62,72,112],[-55,64,100],[30,0,-10],[30,0,-12],50,'dorong'),f:t=>{
   kabut(t,20,0,85,tempo(t,A[14],3.2,'io'),3,30,18);}},
 /* 15 Orang-orang terbangun ketakutan — warga duduk tegak di ranjang */
 {t:A[15]-.2,mode:'ungu',ex:.75,besar:true,kamar:true,c:CK,k:KRK([0.99,1.86,2.92],[0.72,1.72,2.1],[-0.9,1.25,-1],[-0.9,1.25,-1],50,'sentak'),f:t=>{LBULAN.intensity=1.4;LBULAN.color.set('#b070ff');
   OK(WARGA[1],-.9,-1.45,0,'ngeri');duduk(WARGA[1],.62*3);const k=tempo(t,A[15]-.1,.3,'out5');WARGA[1].B.rotation.x=-.55+.6*k;WARGA[1].L.rotation.x=-.2*k;
   kasi(WARGA[1],0,-.5-.9*k,-.6);kasi(WARGA[1],1,-.5-.9*k,-.6);}},
 /* 16 kehilangan keberanian, harapan — jalan mendung, warga lesu */
 {t:A[16]-.25,mode:'mendung',ex:.85,besar:true,c:CO(-151,6,14),k:KMK([-149.96,1.65,-1],[-150.44,1.6,-0.1],[-150.8,1.3,6],[-151,1.25,6.2],46,'pelan'),f:t=>{
   kabut(t,-151,6,10,.45,.6,4,1);O(WARGA[0],-151.4,5.8,PI-.4,'kosong');lesuDiri(WARGA[0],t,1);O(WARGA[6],-149.8,6.4,PI+.5,'lelah');lesuDiri(WARGA[6],t,2);
   JL(WARGA[3],-146.5,4.6,-152.5,4.9,A[16]-.25,t,'lelah','lesu');}},
 /* 17 Tetapi anak itu tidak terpengaruh — anak (lebih besar) berjalan tenang menembus kabut */
 {t:A[17]-.25,mode:'ungu',ex:.8,besar:true,c:CO(8,0,14),k:KMK([12.54,1.49,1.04],[11.68,1.49,0.91],[5,1.1,0],[7,1.1,0],48,{g:'dorong',ikut:BOCAH,y:1.0}),f:t=>{
   kabut(t,1.5,-1.6,4,.4,.5,3,1);JL(BOCAH,2.5,.1,7.6,.1,A[17]-.25,t,'netral');}},
 /* 18 Ia tidak memiliki mimpi lagi... untuk dicuri — kabut melintas di depan wajahnya */
 {t:A[18]-.25,mode:'ungu',ex:.8,besar:true,c:CO(8,0,10),k:KMK([11.9,1.4,1.0],[11.6,1.38,.85],[8.6,1.15,0],[8.6,1.15,0],42,'diam'),f:t=>{
   kabut(t,7.4,-.8,2.2,.4,.6,2.2,1.4);O(BOCAH,8.6,0,PI/2+.3,'netral');napas(BOCAH,t,1);}},
 /* 19 hanya dia yang tetap terjaga — kamera mundur ke udara */
 {t:A[19]-.25,mode:'ungu',ex:.8,besar:true,c:CO(8,0,40),k:KMK([13.4,1.74,1.6],[44,46,34],[8.6,1.1,0],[8.6,0,0],46,'akhir'),f:t=>{
   kabut(t,8,0,70,.85,2,22,12);O(BOCAH,8.6,0,PI/2+.3,'netral');napas(BOCAH,t,1);}},
 /* 20 Pagi itu, ia membuka toko kecil */
 {t:A[20]-.25,mode:'pagi',by:true,besar:true,c:CO(24,6,12),k:KMK([24.88,1.62,1.12],[24.32,1.55,1.96],[23.2,1.2,5.6],[23.2,1.2,5.6],52,'cepat'),f:t=>{
   O(BOCAH,22.65,5.4,PI/2+.7,'senyum');napas(BOCAH,t,1);const k=tempo(t,A[20]+.4,.5,'out');kasi(BOCAH,1,-1.3*k,-.2);if(k>.2&&k<.98)pegang('bocah2');}},
 /* 21 Bukan untuk menjual mimpi — papan berputar: DIJUAL dicoret → GRATIS */
 {t:A[21]-.2,mode:'pagi',besar:true,c:CO(24,6,8),k:KMK([24.3,1.75,4.4],[24.15,1.7,4.7],[24,1.57,5.9],[24,1.57,5.9],44,'diam'),f:t=>{
   PAPAN_TOKO.rotation.y=PI*tempo(t,A[21]+1.1,.55,'pantul');}},
 /* 22 membagikan mimpi-mimpi yang pernah ia beli kembali — antrean warga menerima botol */
 {t:A[22]-.25,mode:'pagi',by:true,besar:true,c:CO(24,5,12),k:KMK([23.8,1.8,-0.2],[23.35,1.73,0.25],[22.3,1.2,4.9],[22.3,1.2,4.9],54,'dorong'),f:t=>{PAPAN_TOKO.rotation.y=PI;
   O(BOCAH,22.9,5.3,hadap(22.9,5.3,21.7,4.6),'senyum');napas(BOCAH,t,1);const k=tempo(t,A[22]+.3,.5,'out')-tempo(t,A[22]+2.2,.5,'io');kasi(BOCAH,1,-1.3*k,-.2);if(k>.3)pegang('bocah2');
   O(WARGA[2],21.7,4.6,hadap(21.7,4.6,22.8,5.2),'senyum');kasi(WARGA[2],1,-1.2*tempo(t,A[22]+.7,.4,'out'),-.2);if(t>A[22]+2.2)pegang('w0');
   O(WARGA[4],20.8,4.1,hadap(20.8,4.1,22.8,5.2),'lega');kasi(WARGA[4],1,-.9,-.8);pegang('w1');napas(WARGA[4],t,2);
   O(WARGA[5],20.0,3.6,hadap(20.0,3.6,22.8,5.2),'senyum');napas(WARGA[5],t,3);}},
 /* 23 Karena ternyata... — botol hangat di tangan */
 {t:A[23]-.2,mode:'pagi',besar:true,c:CO(22,4,8),k:KMK([22.27,1.5,1.09],[22.18,1.45,1.36],[22.2,1.05,3.7],[22.2,1.07,3.7],46,'diam'),f:t=>{PAPAN_TOKO.rotation.y=PI;
   O(WARGA[5],22.45,4.1,PI,'lega');napas(WARGA[5],t,3);kasi(WARGA[5],1,-1.3,-.15);pegang('w5');WARGA[5].L.rotation.x=.18;}},
 /* 24 mimpi yang paling berharga — Rowan melihat dari seberang jalan */
 {t:A[24]-.2,mode:'pagi',by:true,besar:true,c:CO(25,-3,14),k:KMK([26.4,1.65,1.3],[26.6,1.65,1.5],[28.2,1.45,4.4],[28.2,1.45,4.4],46,'pelan'),f:t=>{PAPAN_TOKO.rotation.y=PI;
   Oh(ROWAN,28.2,4.4,25.0,5.0,'senyum');napas(ROWAN,t);}},
 /* 25 ingin terus hidup — kamera naik ke langit pagi */
 {t:A[25]-.25,mode:'pagi',by:true,besar:true,c:CO(24,6,30),k:KMK([21.6,2.35,-0.9],[-30,62,92],[24,1.3,6],[30,4,-20],50,'akhir'),f:t=>{PAPAN_TOKO.rotation.y=PI;
   O(BOCAH,22.8,5.2,PI-.6,'senyum');napas(BOCAH,t,1);O(WARGA[2],22.0,4.5,PI-.3,'senyum');pegang('w0');O(WARGA[4],21.2,4.0,PI-.2,'lega');pegang('w1');}},
 {t:TH,mode:'malam',hitam:true,c:CO(),k:KMK([0,5,18],[0,5,18],[0,3,0],[0,3,0],50),f:t=>{}},
];
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  sembunyikanTangan();kabutMati();LPASAR.forEach(l=>l.intensity=0);LBURUK.intensity=0;LKMR.intensity=0;LBULAN.intensity=0;LBULAN.color.set('#7a8aff');PAPAN_TOKO.rotation.y=0;
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  BOCAH.T.scale.setScalar(S.besar?.84:.68);
  GKOTA2.visible=!S.kamar;GC.visible=!S.kamar;KMR.visible=!!S.kamar;lampu(null,t);KMOD.nyalakan(0,0,0);
  renderer.toneMappingExposure=S.ex||MODE[S.mode].ex;
  S.f(t,u);denyut(t);kamera(S.k,u,t);cam.updateMatrixWorld();KMOD.saring(cam);
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

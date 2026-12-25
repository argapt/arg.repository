/* ================= BIDIKAN The Price of Nothing — semua di KOTA MODERN (meter kota; KMK/O mengubah ke satuan x3) ================= */
const m3=a=>a.map(v=>v*3);const KMK=(p0,p1,l0,l1,f,g)=>KOK(m3(p0),m3(p1),m3(l0),m3(l1),f,g);
const CO=(x=0,z=0,s=40)=>[[KMO[0]+x*3,3,KMO[2]+z*3],s,[300,1500]];   // pusat bayangan di tempat bidikan
const O=(tk,x,z,ry,ek)=>T3O(tk,x*3,z*3,ry,ek);
const JL=(tk,x0,z0,x1,z1,t0,t,ek,mode='jalan')=>tempuh(tk,T3O,x0*3,z0*3,x1*3,z1*3,t0,t,mode,ek);
const naik=(tk,m)=>{tk.T.position.y+=m*3;};
const Oh=(tk,x,z,tx,tz,ek)=>O(tk,x,z,hadap(x,z,tx,tz),ek);
const [PX,PZ]=PINTU;   // pintu rumah si pria
const malam=()=>{KMOD.nyalakan(-161,6,.6);LTERAS.intensity=.9;};
/* pose kecil */
const geleng=(tk,t,k=1)=>{tk.L.rotation.y=.32*k*Math.sin(t*9);};
const bisik=(tk,arah)=>{tk.B.rotation.z=.12*arah;tk.L.rotation.z=.18*arah;tk.L.rotation.x=.12;};
const membungkuk=(tk,b=.35)=>{tk.B.rotation.x=b;tk.L.rotation.x=.25;};
const jongkok=tk=>{tk.T.position.y-=1.3;tk.kaki.forEach(k=>k.rotation.x=-1.25);tk.B.rotation.x=.25;};
const batuk=(tk,t,t0)=>{const d=((t-t0)%1.7);if(d<.5){const k=Math.sin(d/.5*PI);tk.B.rotation.x+=.22*k;tk.L.rotation.x+=.15*k;}};
/* duduk di anak tangga depan rumah si pria (tinggi .42 m) */
const dudukTangga=(tk,ek)=>{ANAK_TANGGA.visible=true;O(tk,PX,PZ-.3,PI,ek);duduk(tk,.42*3);tk.L.rotation.x=.3;tk.B.rotation.x=.12;};
/* tukang roti di balik konter, anak di depan konter */
function tokoRoti(t,u,serah){O(TK_ROTI,ROTI_X-.95,ROTI_Z,PI/2,'senyum');napas(TK_ROTI,t,1);
  if(serah!==undefined){const k=cl(serah);kasi(TK_ROTI,1,-1.35*k,-.2*k);if(k<.85)pegang('rotiT');}}
const BIDIKAN=[
 /* 1 In this town, nobody uses money. — kota dari udara */
 {t:0,mode:'siang',c:CO(),k:KMK([-62,72,112],[-55,66,104],[30,0,-10],[30,0,-12],50,'dorong'),f:t=>{ramai(t,0,0);}},
 /* 2 never known the price — lapak: label harga kosong */
 {t:A[2]-.25,mode:'siang',by:true,c:CO(45,6,16),k:KMK([45.5,1.6,2.0],[45.3,1.55,2.9],[45.1,1.15,6.3],[45.1,1.18,6.3],44,'cepat'),f:t=>{ramai(t,40,6);O(WARGA[1],46.7,7.4,PI,'senyum');napas(WARGA[1],t,1);}},
 /* 3a When I first arrived — Rowan berjalan ke toko roti */
 {t:A[3]-.25,mode:'siang',by:true,c:CO(-5,10,16),k:KMK([-3.6,1.6,12.2],[-3.7,1.6,11.8],[-5.0,1.45,7.5],[-5.0,1.45,7.8],46,{g:'dorong',ikut:ROWAN,y:1.3}),f:t=>{ramai(t,-2,0);
   JL(ROWAN,-5.1,4.8,-4.8,8.4,A[3]-.25,t,'senyum');tokoRoti(t);}},
 /* 3b baker hands a loaf to a little boy */
 {t:A[3]+1.75,mode:'siang',by:true,c:CO(-5.6,12.8,12),k:KMK([-5.5,1.6,7.0],[-5.55,1.55,7.6],[-5.6,1.2,12.8],[-5.6,1.2,12.8],50,'diam'),f:(t,u)=>{
   const t0=A[3]+1.75,s=t<t0+1.5?tempo(t,t0+.35,.55,'pantul'):1-tempo(t,t0+1.5,.5,'io');tokoRoti(t,u,s);
   O(BOCAH,ROTI_X+1.0,ROTI_Z-.2,-PI/2,'senyum');napasG(BOCAH,t,2,'riang');const kb=tempo(t,A[3]+2.45,.4,'out');kasi(BOCAH,1,-1.3*kb+.5*tempo(t,A[3]+3.2,.35,'pantul'),-.2);if(kb>.7)pegang('rotiB');}},
 /* 4 The boy didn't pay. Instead, his mother helped clean the shop. */
 {t:A[4]-.25,mode:'siang',by:true,c:CO(-5.5,10,14),k:KMK([-2.6,1.5,6.8],[-2.9,1.5,7.4],[-6,1.1,11.2],[-6.1,1.1,10.8],50,'dorong'),f:t=>{tokoRoti(t);
   if(JL(BOCAH,ROTI_X+1.0,ROTI_Z-.4,-4.7,9.8,A[4]+.15,t,'tertawa','riang'))napasG(BOCAH,t,2,'riang');kasi(BOCAH,1,-1.1,-.9);pegang('rotiB');
   O(IBU,-6.5,10.0,PI/2,'senyum');menyapu(IBU,t,0,1.3);}},
 /* 5 At the diner, customers washed the dishes after they ate. */
 {t:A[5]-.25,mode:'siang',by:true,c:CO(-4.5,32,14),k:KMK([-5.2,1.7,29.4],[-5.1,1.65,29.8],[-4.3,1.2,33.4],[-4.3,1.2,33.4],50,'dorong'),f:t=>{
   O(WARGA[6],BAK_X+.85,BAK_Z-.1,-PI/2,'senyum');membungkuk(WARGA[6],.18);const g=Math.sin(t*7);kasi(WARGA[6],0,-1.0+.12*g,-.7);kasi(WARGA[6],1,-1.0-.12*g,-.7);
   Oh(WARGA[7],BAK_X+1.6,BAK_Z+.9,-3.7,29.4,'tertawa');napasG(WARGA[7],t,3,'riang');kasi(WARGA[7],1,-1.1,-.5);kasi(WARGA[7],0,-.9+.25*Math.sin(t*6),-.9);PIRING_T[1].visible=true;}},
 /* 6 At the hospital, patients' families tended the garden. */
 {t:A[6]-.25,mode:'pagi',by:true,c:CO(-24,64,20),k:KMK([-24,1.7,54.4],[-24,2.0,55.6],[-23.5,2.4,66],[-23.5,2.6,66],54,'dorong'),f:t=>{
   O(WARGA[2],-26.5,63.4,PI,'senyum');membungkuk(WARGA[2],.2);kasi(WARGA[2],0,-.95,-.2);pegang('siram');
   O(WARGA[3],-21.5,68.5,PI,'senyum');const h=2*hantam(t,1.1)-1;kasi(WARGA[3],0,-1.0-.6*h,-.3);kasi(WARGA[3],1,-.9-.6*h,-.4);membungkuk(WARGA[3],.22-.12*h);pegang('cangkulW');
   O(WARGA[5],-15,62.5,PI,'senyum');jongkok(WARGA[5]);kasi(WARGA[5],0,-.7,-.4);kasi(WARGA[5],1,-.6,-.5);
   O(EKSTRA[0],-30.5,58.6,hadap(-30.5,58.6,-26.5,63),'senyum');napas(EKSTRA[0],t,4);}},
 /* 7 Everyone gave something, and everyone got something back. */
 {t:A[7]-.25,mode:'siang',by:true,c:CO(33,6,14),k:KMK([27.2,1.6,4.5],[27.6,1.6,4.6],[31,1.3,6.1],[31,1.3,6.1],50,'diam'),f:(t,u)=>{ramai(t,40,4);
   O(WARGA[4],31,5.3,0,'senyum');O(WARGA[5],31,6.5,PI,'tertawa');napasG(WARGA[4],t,1,'riang');napasG(WARGA[5],t,2,'riang');
   const k=KURVA.pantul(sm(.12,.3,u)),k2=KURVA.pantul(sm(.52,.7,u));kasi(WARGA[4],1,-1.2*k,-.2);if(u<.3)pegang('bakulA');kasi(WARGA[5],0,-1.2*k2,-.2);pegang('bakulB');}},
 /* 8 I thought this town had found the perfect way to live. */
 {t:A[8]-.25,mode:'sore',by:true,c:CO(30,6,14),k:KMK([30.3,1.6,0.4],[30.3,1.62,1.2],[30,1.45,5.6],[30,1.47,5.6],44,'pelan'),f:t=>{ramai(t,33,6);
   O(ROWAN,30,5.6,PI,'senyum');napas(ROWAN,t);}},
 /* 9a a man who refused to give his food to his neighbor — di pintu rumahnya */
 {t:A[9]-.25,mode:'sore',by:true,c:CO(-160,9,14),k:KMK([-164.8,1.7,5.8],[-164.5,1.7,6.2],[-161,1.35,9.4],[-161,1.35,9.4],48,'dorong'),f:t=>{
   O(TETANGGA,PX,PZ-2.1,0,'senyum');napas(TETANGGA,t,1);kasi(TETANGGA,0,-.7,-.4);
   O(PRIA,PX,PZ-.1,PI,'tegang');kasi(PRIA,1,-.7,-.9);pegang('keranjang');napasG(PRIA,t,2,'cemas');
   }},
 /* 9b menggeleng */
 {t:A[9]+2.3,mode:'sore',by:true,c:CO(-161,9,12),k:KMK([-162.9,1.6,7.4],[-162.7,1.6,7.7],[-161,1.5,10.4],[-161,1.5,10.4],44,'sentak'),f:t=>{
   O(TETANGGA,PX,PZ-2.1,0,'bingung');kasi(TETANGGA,0,-.7,-.4);
   O(PRIA,PX,PZ-.1,PI,'tegang');kasi(PRIA,1,-.7,-.9);pegang('keranjang');geleng(PRIA,t,Math.max(.25,1-tempo(t,A[9]+3.2,1.2,'out')));}},
 /* 10 People called him selfish. — warga berbisik di trotoar */
 {t:A[10]-.25,mode:'sore',by:true,c:CO(-151,6,14),k:KMK([-150.4,1.55,1.0],[-150.6,1.55,1.6],[-150.6,1.4,6.0],[-150.8,1.4,6.2],44,'tegang'),f:t=>{
   O(WARGA[0],-151.3,5.8,PI-.6,'sinis');bisik(WARGA[0],1);O(WARGA[1],-150.3,5.8,PI+.6,'curiga');napasG(WARGA[1],t,1,'cemas');
   O(WARGA[3],-152.5,6.6,PI+.9,'curiga');napas(WARGA[3],t,2);kasi(WARGA[3],0,-1.2,-.1);
   O(PRIA,PX,PZ-.1,PI,'lelah');napasG(PRIA,t,4,'lelah');}},
 /* 11a But when I asked him why — Rowan di beranda */
 {t:A[11]-.25,mode:'sore',by:true,c:CO(-161,9.5,12),k:KMK([-155.9,1.6,9.6],[-156.2,1.6,9.7],[-161,1.4,9.85],[-161,1.4,9.85],50,{g:'dorong',ikut:ROWAN,y:1.35}),f:t=>{
   JL(ROWAN,PX,7.6,PX,PZ-1.3,A[11]-.25,t,'bingung','ragu');O(PRIA,PX,PZ-.1,PI,'lelah');napasG(PRIA,t,2,'lelah');}},
 /* 11b "Because I've already given too much." */
 {t:A[11]+2.4,mode:'sore',by:true,c:CO(-161,9.5,12),k:KMK([-158.4,1.62,9.0],[-158.6,1.62,9.1],[-161,1.55,10.4],[-161,1.55,10.4],42,{g:'akhir',e:'io',a:.45}),f:t=>{
   O(ROWAN,PX,PZ-1.3,0,'bingung');O(PRIA,PX,PZ-.1,PI,'lelah');napasG(PRIA,t,2,'lelah');mulut(PRIA,t,'lain','lelah');}},
 /* 12a So I started digging. For years, */
 {t:A[12]-.25,mode:'sore',by:true,c:CO(-146,6,14),k:KMK([-140.6,1.6,5.3],[-141.2,1.6,5.4],[-147,1.5,5.8],[-147,1.5,5.8],44,{g:'cepat',b:.6,ikut:ROWAN,y:1.35}),f:t=>{
   JL(ROWAN,-151,5.9,-145.6,5.9,A[12]-.25,t,'curiga','bergegas');}},
 /* 12b that man had fixed people's houses — kilas balik: tangga di rumah tetangga */
 {t:A[12]+2.8,mode:'pagi',by:true,c:CO(-174,10,12),k:KMK([-169.0,2.4,7.4],[-169.3,2.4,7.7],[-174,2.4,10.4],[-174,2.5,10.4],50,'cepat'),f:t=>{TANGGA.visible=true;
   O(PRIA,-174.2,10.32,0,'netral');naik(PRIA,1.2);kasi(PRIA,1,-2.6,-.3);kasi(PRIA,0,-2.0-.75*hantam(t,1.8),-.5);pegang('palu');PRIA.kaki[0].rotation.x=-.5;}},
 /* 12c looked after his neighbors' children — taman bermain */
 {t:A[12]+4.6,mode:'pagi',by:true,c:CO(-113,-29,14),k:KMK([-113,1.4,-34.4],[-113.3,1.4,-34.0],[-113,1.0,-28],[-113,1.0,-28],48,'cepat'),f:t=>{
   O(PRIA,-113.4,-27.4,PI,'senyum');napas(PRIA,t);kasi(PRIA,0,-.5,-.2);
   O(KECIL[0],-112.4,-28.0,PI+.3,'tertawa');kasi(KECIL[0],1,-.5,-.2);KECIL[0].B.position.y=.4*Math.abs(Math.sin(t*6.5));
   const a=t*2.3;O(KECIL[1],-115.2+1.1*Math.cos(a),-29.8+1.1*Math.sin(a),PI/2-a,'tertawa');gerakPose(KECIL[1],'lari',t*13);}},
 /* 12d and worked in other people's gardens — halaman belakang tetangga */
 {t:A[12]+6.35,mode:'pagi',by:true,c:CO(-227,22,12),k:KMK([-227,1.6,19.4],[-227.2,1.65,19.6],[-227,1.0,23],[-227,1.0,23],60,'dorong'),f:t=>{
   O(PRIA,-227,22.9,PI,'senyum');const h=2*hantam(t,1.2,.3)-1;kasi(PRIA,0,-1.0-.6*h,-.3);kasi(PRIA,1,-.9-.6*h,-.4);membungkuk(PRIA,.27-.12*h);pegang('cangkul');}},
 /* 13 Without ever asking for help when he needed it himself. — malam, sendirian */
 {t:A[13]-.25,mode:'malam',ex:.6,by:true,c:CO(-161,9,12),k:KMK([-159.6,1.25,6.0],[-159.9,1.2,6.6],[-161,1.0,10.2],[-161,1.0,10.2],46,'pelan'),f:t=>{malam();
   dudukTangga(PRIA,'sedih');batuk(PRIA,t,A[13]);}},
 /* 14 no money. No debt. No record of who gave more. — lapak tanpa harga, senja */
 {t:A[14]-.25,mode:'senja',ex:.9,by:true,c:CO(45,6,16),k:KMK([45.9,1.6,1.6],[45.3,1.45,3.8],[45.1,1.15,6.3],[45.1,1.2,6.3],44,'pelan'),f:t=>{KMOD.nyalakan(45,6,.9);ramai(t,38,4);}},
 /* 15 People only remember who has never said no to them. — antrean di pintunya */
 {t:A[15]-.25,mode:'sore',by:true,c:CO(-161,8,14),k:KMK([-163.6,1.7,10.3],[-163.4,1.7,10.1],[-160.8,1.3,7.2],[-160.8,1.3,7.2],52,'dorong'),f:t=>{
   O(PRIA,PX,PZ-.1,PI,'lelah');napasG(PRIA,t,0,'lelah');
   O(TETANGGA,PX,PZ-1.6,0,'senyum');kasi(TETANGGA,0,-.8,-.4);napas(TETANGGA,t,1);
   O(WARGA[0],PX+.4,PZ-2.9,0,'senyum');kasi(WARGA[0],1,-.6,-.6);pegang('bakulQ1');napas(WARGA[0],t,2);
   O(WARGA[1],PX+.8,PZ-4.1,0,'netral');kasi(WARGA[1],1,-.6,-.6);pegang('bakulQ2');napas(WARGA[1],t,3);}},
 /* 16 I finally understood. — wajah Rowan, senja */
 {t:A[16]-.25,mode:'senja',ex:.9,by:true,c:CO(-151,6,12),k:KMK([-154.3,1.62,4.9],[-154.1,1.62,5.0],[-151,1.5,6.0],[-151,1.5,6.0],44,{g:'sentak',a:.15,b:.32}),f:t=>{KMOD.nyalakan(-152,5,.8);
   Oh(ROWAN,-151,6.0,PX,PZ,'sedih');napas(ROWAN,t);}},
 /* 17 who had sacrificed the most. — pria sendirian di tangga, lampu tetangga menyala */
 {t:A[17]-.25,mode:'senja',ex:.9,by:true,c:CO(-161,8,16),k:KMK([-166.4,4.2,1.2],[-165.4,3.6,2.4],[-161,1.2,10.4],[-161,1.1,10.4],46,'dorong'),f:t=>{KMOD.nyalakan(-161,5,.8);LTERAS.intensity=.8;
   dudukTangga(PRIA,'kosong');}},
 /* 18a And sometimes... the person who looks the most selfish */
 {t:A[18]-.25,mode:'malam',ex:.6,by:true,c:CO(-161,9,12),k:KMK([-159.8,1.25,7.0],[-159.9,1.25,7.4],[-161,1.1,10.3],[-161,1.1,10.3],42,'diam'),f:t=>{malam();
   dudukTangga(PRIA,'lelah');}},
 /* 18b is the one who has been giving for far too long. — kamera naik menjauh */
 {t:A[18]+2.45,mode:'malam',ex:.6,by:true,c:CO(-161,6,30),k:KMK([-160.4,1.6,7.6],[-157,24,-16],[-161,1,10.2],[-161,0,14],46,'akhir'),f:t=>{malam();
   dudukTangga(PRIA,'lelah');}},
 {t:TH,mode:'malam',hitam:true,c:CO(),k:KMK([0,5,18],[0,5,18],[0,3,0],[0,3,0],50),f:t=>{}},
];
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  sembunyikanTangan();if(TANGGA)TANGGA.visible=false;ANAK_TANGGA.visible=false;LTERAS.intensity=0;
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  GKOTA2.visible=true;lampu(null,t);KMOD.nyalakan(0,0,0);
  renderer.toneMappingExposure=S.ex||MODE[S.mode].ex;
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();KMOD.saring(cam);
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

/* ================= BIDIKAN Pintu Tambahan — KOTA MODERN (meter kota) + BENGKEL (x 9000); KMK/KRK/O/OK mengubah ke satuan x3 ================= */
const m3=a=>a.map(v=>v*3);const KMK=(p0,p1,l0,l1,f,g)=>KOK(m3(p0),m3(p1),m3(l0),m3(l1),f,g);
const KRK=(p0,p1,l0,l1,f,g)=>KB(BKL_O)(m3(p0),m3(p1),m3(l0),m3(l1),f,g);
const CO=(x=0,z=0,s=40)=>[[KMO[0]+x*3,3,KMO[2]+z*3],s,[300,1500]];
const CK=[[BKL_O[0],3,0],14,[300,1500]];
const O=(tk,x,z,ry,ek)=>T3O(tk,x*3,z*3,ry,ek);
const OK=(tk,x,z,ry,ek)=>taruh(tk,BKL_O[0]+x*3,0,z*3,ry,ek);
const OKh=(tk,x,z,tx,tz,ek)=>OK(tk,x,z,hadap(x,z,tx,tz),ek);
const JL=(tk,x0,z0,x1,z1,t0,t,ek,mode='jalan')=>tempuh(tk,T3O,x0*3,z0*3,x1*3,z1*3,t0,t,mode,ek);
const JLK=(tk,x0,z0,x1,z1,t0,t,ek,mode='jalan')=>tempuh(tk,(k,x,z,ry,e)=>taruh(k,BKL_O[0]+x,0,z,ry,e),x0*3,z0*3,x1*3,z1*3,t0,t,mode,ek);
const Oh=(tk,x,z,tx,tz,ek)=>O(tk,x,z,hadap(x,z,tx,tz),ek);
const RRW=PXD(-117),R2=PXD(-67),RSJ=PXD(-161),RHT=PXD(-177),RKJ=PXD(-83);   // pintu tambahan: rumah Rowan, tetangga, dst.
const KETUK=[63.4,64.1,64.8],BALAS=[68.9,69.6,70.3],BALAS2=[126.5,127.2,127.9];
const ketukK=(t,L)=>L.reduce((m,a)=>Math.max(m,Math.exp(-Math.max(0,t-a)*9)*(t>=a?1:0)),0);   // 1 tepat saat ketukan, meluruh
const semuaPintu=(buka=0,celah=0,papan=false)=>PXR.forEach(P=>{pintuSet(P,buka,celah);P.papan.visible=papan;});
const runeDenyut=(t,k=1)=>{M_RUNE.opacity=k*(.75+.25*Math.sin(t*2.4));};
/* dunia di balik pintu: warga membuka pintu tambahannya, berdiri di samping, menghadap kamera */
const bukaDunia=(P,tk,t,t0,ek,warga=true)=>{const k=tempo(t,t0,1.0,'out');pintuSet(P,.95*k,0);LPX.position.set(P.x,1.4,P.z-1.4*P.s);LPX.intensity=1.2*k;
  if(warga){const wx=P.x+1.25*P.s,wz=P.z-.75*P.s;O(tk,wx,wz,hadap(wx,wz,P.x+3.4*P.s,P.z-6*P.s),k<.5?'melongo':ek);napasG(tk,t,1,'riang');kasi(tk,0,-1.2*(1-k)-.4,-.3);}};
/* portal cermin: kamera kedua di kota seberang, dirender ke tekstur di pintu polos */
const PCAM_P=[-124.5*3+KMO[0],1.7*3,-2.5*3],PCAM_L=[-130*3+KMO[0],2.2*3,11*3];
function renderCermin(S,t){suasana('seberang');cahaya(...CO(-128,6,30));GC.visible=GKOTA2.visible=true;BKL.visible=false;semuaPintu(0,0);awan(t,'seberang');
  CERMIN_CAM.position.set(...PCAM_P);CERMIN_CAM.lookAt(...PCAM_L);CERMIN_CAM.updateMatrixWorld();KMOD.saring(CERMIN_CAM);renderer.toneMappingExposure=MODE.seberang.ex;
  renderer.setRenderTarget(CERMIN_RT);renderer.render(scene,CERMIN_CAM);renderer.setRenderTarget(null);
  suasana(S.mode);cahaya(...S.c);GC.visible=GKOTA2.visible=false;BKL.visible=true;renderer.toneMappingExposure=S.ex||MODE[S.mode].ex;}
/* penduduk seberang berdiri di depan pintu tambahan masing-masing (baris utara) */
const PENDUDUK=[[-131,0],[-117,1],[-161,2],[-177,3],[-83,4],[-67,5]];
const berdiriDiPintu=(t,menghadap)=>PENDUDUK.forEach(([cx,i])=>{const P=PXD(cx);if(!P)return;const z=P.z-1.3;O(WARGA[i],P.x,z,menghadap?PI:0,'kosong');napas(WARGA[i],t,i);});
const BIDIKAN=[
 /* 1a Di kota ini... — deret rumah senja, setiap rumah punya pintu kedua yang berpendar, dorong kilat */
 {t:0,mode:'ajaib',ex:1.2,c:CO(-112,6,30),k:KMK([-102.0,1.3,-.5],[-104.5,1.45,.3],[-119,1.9,11],[-119,1.9,11],50,{g:'sentak',a:.04}),f:t=>{runeDenyut(t);semuaPintu(0,.55);KMOD.nyalakan(-112,4,1.4);}},
 /* 1b ...pintu TAMBAHAN — pintu tambahan rumah, rune menyala */
 {t:A[1]+2.15,mode:'ajaib',ex:1.1,c:CO(-113,8,14),k:KMK([-111.4,1.5,5.6],[-112.2,1.4,6.8],[-113.5,1.4,10.9],[-113.5,1.35,10.9],44,'sentak'),f:t=>{runeDenyut(t);semuaPintu(0,.6);KMOD.nyalakan(-113,6,1.2);}},
 /* 2 Tak ada yang tahu... ke MANA SAJA — celah cahaya menguat, daun terbuka sedikit */
 {t:A[2]-.25,mode:'ajaib',ex:1.05,c:CO(-113,8,14),k:KMK([-109.8,1.25,5.4],[-110.9,1.3,6.8],[-113.4,1.3,10.9],[-113.5,1.25,10.9],46,'tegang'),f:t=>{runeDenyut(t);semuaPintu(0,.5);KMOD.nyalakan(-113,6,1.2);
   const k=tempo(t,A[2]+3.9,.7,'out');pintuSet(RRW,.12*k,.6+.4*k,'cahaya');LPX.position.set(RRW.x,1.3,RRW.z-1);LPX.intensity=2.5*k;}},
 /* 3 Aku pernah mengunjungi kota... — Rowan berjalan di trotoar perumahan, kamera di depannya */
 {t:A[3]-.25,mode:'siang',by:true,c:CO(-114,6,16),k:KMK([-121.5,1.5,3.0],[-120.8,1.5,3.4],[-111,1.5,6.8],[-113,1.5,6.8],50,{g:'dorong',ikut:ROWAN,y:1.45}),f:t=>{runeDenyut(t,.6);semuaPintu();
   JL(ROWAN,-110.0,6.9,-115.2,6.9,A[3]-.25,t,'melongo','santai');ROWAN.L.rotation.y=.5;}},
 /* 4 Seseorang... pantai — warga membuka pintu: pantai */
 {t:A[4]-.25,mode:'siang',by:true,c:CO(-64,8,14),k:KMK([-67.4,1.55,4.6],[-67.0,1.5,5.4],[-63.2,1.4,10.6],[-63.4,1.35,10.6],48,'cepat'),f:t=>{runeDenyut(t,.6);semuaPintu();
   pintuSet(R2,0,0,'pantai');bukaDunia(R2,WARGA[5],t,A[4]+.2,'tertawa');}},
 /* 5a gunung bersalju */
 {t:A[5]-.25,mode:'siang',by:true,c:CO(-158,8,14),k:KMK([-162.2,1.55,5.2],[-161.8,1.5,5.8],[-159.2,1.35,10.6],[-159.3,1.3,10.6],48,'cepat'),f:t=>{runeDenyut(t,.6);semuaPintu();
   pintuSet(RSJ,0,0,'salju');bukaDunia(RSJ,WARGA[1],t,A[5]-.2,'tertawa');}},
 /* 5b hutan penuh peri */
 {t:A[5]+2.3,mode:'siang',by:true,c:CO(-172,8,14),k:KMK([-176.2,1.55,5.3],[-175.8,1.5,5.9],[-173.2,1.35,10.6],[-173.3,1.3,10.6],48,'cepat'),f:t=>{runeDenyut(t,.6);semuaPintu();
   pintuSet(RHT,0,0,'hutan');bukaDunia(RHT,WARGA[2],t,A[5]+2.15,'senyum');}},
 /* 5c kerajaan yang tidak tercatat */
 {t:A[5]+3.95,mode:'siang',by:true,c:CO(-80,8,14),k:KMK([-84.4,1.55,5.2],[-84.0,1.5,5.8],[-81.2,1.35,10.6],[-81.3,1.3,10.6],48,'cepat'),f:t=>{runeDenyut(t,.6);semuaPintu();
   pintuSet(RKJ,0,0,'kerajaan');bukaDunia(RKJ,WARGA[4],t,A[5]+3.8,'tertawa');}},
 /* 6 Tidak ada yang perlu bepergian jauh lagi — jalan perumahan dari atas, pintu-pintu terbuka ke banyak dunia */
 {t:A[6]-.2,mode:'siang',by:true,c:CO(-128,4,40),k:KMK([-150,15,-12],[-146,12.5,-9.5],[-128,1,9],[-127,1,9],46,'pelan'),f:t=>{runeDenyut(t,.6);semuaPintu();
   PXR.forEach((P,i)=>{if(i%2===0||P===R2)pintuSet(P,.95,0);});ramai(t,-128,4);}},
 /* 7 Sampai suatu hari, seorang tukang pintu menemukan pintu yang berbeda — bengkel */
 {t:A[7]-.3,mode:'bengkel',ex:1,kamar:true,c:CK,k:KRK([2.6,1.75,3.6],[1.9,1.6,2.7],[0,1.3,-.5],[-.2,1.25,-.5],50,'dorong'),f:t=>{LBKL.intensity=1.5;
   OKh(TUKANG,1.05,-.15,0,.7,t<A[7]+3?'bingung':'curiga');napasG(TUKANG,t,1,'lelah');}},
 /* 8 tanpa gagang, lubang kunci, ukiran — pintu polos dari dekat, menyusur */
 {t:A[8]-.25,mode:'bengkel',ex:1,kamar:true,c:CK,k:KRK([1.0,1.55,2.9],[-.5,1.35,2.6],[.05,1.3,-.5],[-.05,1.15,-.5],42,'pelan'),f:t=>{LBKL.intensity=1.5;}},
 /* 9 tidak ada seorang pun yang bisa membukanya — dua warga mendorong sekuat tenaga */
 {t:A[9]-.25,mode:'bengkel',ex:1,kamar:true,c:CK,k:KRK([2.7,1.5,.9],[2.45,1.45,.6],[0,1.15,-.2],[0,1.15,-.2],50,'tegang'),f:t=>{LBKL.intensity=1.5;
   [[WARGA[1],-.25,0],[WARGA[3],.3,1]].forEach(([tk,x,s])=>{OK(tk,x,.05,PI,'marah');const g=.04*Math.sin(t*23+s*2);tk.B.rotation.x=.3+g;kasi(tk,0,-1.55,-.25);kasi(tk,1,-1.55,-.25);});
   OKh(TUKANG,-1.5,.9,2.4,1.2,'curiga');napas(TUKANG,t,2);}},
 /* 10a Ia mencoba berbagai cara — palu */
 {t:A[10]-.25,mode:'bengkel',ex:1,kamar:true,c:CK,k:KRK([1.55,1.5,2.5],[1.3,1.45,2.1],[-.45,1.3,-.3],[-.45,1.3,-.3],48,'diam'),f:t=>{LBKL.intensity=1.5;
   OKh(TUKANG,-.95,.1,-.1,-.45,'marah');const h=hantam(t,1.6);kasi(TUKANG,1,-1.1-1.4*h,-.3);pegang('tukang');TUKANG.B.rotation.x=.08;}},
 /* 10b ...selama bertahun-tahun — malam, tukang duduk lelah di samping pintu */
 {t:A[10]+1.75,mode:'bengkel',ex:.85,kamar:true,c:CK,k:KRK([-.1,1.4,3.3],[-.3,1.35,3.0],[-1.2,.95,.3],[-1.2,.95,.3],46,'pelan'),f:t=>{LBKL.intensity=.8;LBKL.color.set('#ffb070');BANGKU.visible=true;
   OK(TUKANG,-1.2,.3,hadap(-1.2,.3,.1,2.6),'lelah');duduk(TUKANG,.42*3);napasG(TUKANG,t,1,'lelah');TUKANG.L.rotation.x=.25;}},
 /* 11 seorang anak kecil datang dan bertanya — anak masuk, lalu bertanya */
 {t:A[11]-.25,mode:'bengkel',ex:1,kamar:true,c:CK,k:KRK([-1.9,1.25,1.7],[-1.65,1.2,1.5],[.9,1.0,.7],[.9,1.0,.7],46,{g:'dorong',ikut:ANAK,y:.95}),f:t=>{LBKL.intensity=1.5;
   if(JLK(ANAK,2.7,.95,.85,.7,A[11]-.25,t,'senyum','santai'))OKh(ANAK,.85,.7,-1.0,.6,t>53.6?'bingung':'senyum');napas(ANAK,t,1);if(t>53.6)mulut(ANAK,t,'lain','bingung');
   OKh(TUKANG,-1.0,.25,.85,.7,'lelah');napasG(TUKANG,t,2,'lelah');}},
 /* 12 Sang tukang pintu tertawa kecil */
 {t:A[12]-.2,mode:'bengkel',ex:1,kamar:true,c:CK,k:KRK([2.0,1.5,3.0],[1.85,1.48,2.75],[-.8,1.35,.5],[-.8,1.35,.5],44,'diam'),f:t=>{LBKL.intensity=1.5;
   OKh(TUKANG,-1.0,.45,.75,.75,'tertawa');TUKANG.B.position.y=.06*Math.abs(Math.sin(t*9));TUKANG.L.rotation.x=-.12;
   OKh(ANAK,.75,.75,-1.0,.45,'bingung');napas(ANAK,t,1);}},
 /* 13a Namun, ketika anak itu mengetuknya tiga kali... — anak di depan pintu, dari samping */
 {t:A[13]-.25,mode:'bengkel',ex:.95,kamar:true,c:CK,k:KRK([-2.4,1.3,-1.5],[-2.2,1.28,-1.35],[.4,1.05,.5],[.4,1.05,.5],50,'tegang'),f:t=>{LBKL.intensity=1.2;
   JLK(ANAK,.75,.75,.15,.05,A[13]-.25,t,'netral','ragu');if(t>A[13]+1.6)OK(ANAK,.15,.05,PI,'tegang');OKh(TUKANG,-1.0,.6,.15,0,'netral');napas(TUKANG,t,2);
   OKh(ROWAN,1.45,.9,.1,-.4,'tegang');napas(ROWAN,t,3);}},
 /* 13b tiga ketukan — tangan anak dan pintu dari dekat */
 {t:63.0,mode:'bengkel',ex:.95,kamar:true,c:CK,k:KRK([1.35,1.15,1.7],[1.25,1.12,1.55],[.1,1.0,-.35],[.1,1.0,-.35],46,'diam'),f:t=>{LBKL.intensity=1.2;
   OK(ANAK,.15,.05,PI,'tegang');const k=ketukK(t,KETUK);kasi(ANAK,1,-2.0+.5*k,-.9-.5*(1-k));}},
 /* 14a Terdengar ketukan dari sisi seberang — pintu bergetar pada tiap ketukan balasan */
 {t:A[14]-.2,mode:'bengkel',ex:.85,kamar:true,c:CK,k:KRK([.35,1.4,3.1],[.25,1.35,2.5],[0,1.2,-.5],[0,1.2,-.5],44,'tegang'),f:t=>{LBKL.intensity=.9;
   const k=ketukK(t,BALAS);POLOS.engsel.rotation.y=.012*k*Math.sin(t*80);pintuSet(POLOS,0,.25*k);POLOS.engsel.rotation.y=.012*k*Math.sin(t*80);}},
 /* 14b semua terdiam — dari balik pintu ke arah anak, tukang, Rowan */
 {t:69.75,mode:'bengkel',ex:.9,kamar:true,c:CK,k:KRK([-1.9,1.45,-1.7],[-1.8,1.43,-1.55],[.4,1.15,1.0],[.4,1.15,1.0],54,'diam'),f:t=>{LBKL.intensity=1.3;
   const k=ketukK(t,BALAS);POLOS.engsel.rotation.y=.012*k*Math.sin(t*80);
   OKh(ANAK,.35,.55,0,-.5,'takut');ANAK.B.rotation.x=-.08;OKh(TUKANG,-.75,.75,0,-.5,'kaget');OKh(ROWAN,1.45,.9,0,-.5,'kaget');napasG(ROWAN,t,1,'cemas');}},
 /* 15 Lalu sebuah suara berkata... — dorong sangat pelan ke pintu, cahaya merembes dari celah */
 {t:A[15]-.25,mode:'bengkel',ex:.8,kamar:true,c:CK,k:KRK([.05,1.4,3.6],[0,1.3,2.4],[0,1.2,-.5],[0,1.2,-.5],44,'tegang'),f:t=>{LBKL.intensity=.6;
   pintuSet(POLOS,0,tempo(t,A[15],4,'in'));LPORTAL.intensity=.6*tempo(t,A[15]+1,4,'in');}},
 /* 16 Pintu itu akhirnya terbuka — daun berayun, cahaya putih membanjir */
 {t:A[16]-.6,mode:'bengkel',ex:.95,kamar:true,c:CK,k:KRK([2.1,1.4,2.7],[1.7,1.35,2.2],[0,1.2,-.5],[0,1.2,-.5],48,'cepat'),f:t=>{LBKL.intensity=.6;
   const k=tempo(t,A[16]-.35,1.3,'out');pintuSet(POLOS,.9*k,1-k,'cahaya');LPORTAL.intensity=.6+3*k;
   OKh(ANAK,.2,.55,0,-.5,'melongo');OKh(TUKANG,-.75,.75,0,-.5,'melongo');OKh(ROWAN,1.6,.2,0,-.5,'melongo');}},
 /* 17 tidak ada pantai, gunung, atau kerajaan — wajah-wajah diterangi cahaya, dari balik pintu */
 {t:A[17]-.25,mode:'bengkel',ex:.95,kamar:true,c:CK,k:KRK([1.95,1.4,-1.85],[1.85,1.38,-1.7],[-.1,1.15,1.0],[-.1,1.15,1.0],52,'pelan'),f:t=>{LBKL.intensity=.6;LPORTAL.intensity=2.6;LPORTAL.position.set(0,1.3,1.2);
   pintuSet(POLOS,.9,0,'cahaya');OKh(ANAK,.2,.55,0,-.5,'bingung');OKh(TUKANG,-.75,.75,0,-.5,'bingung');OKh(ROWAN,1.45,.9,0,-.5,'melongo');napas(ROWAN,t,1);napas(TUKANG,t,2);}},
 /* 18 Yang terlihat hanyalah sebuah kota — kamera masuk ke ambang, di dalamnya kota (render cermin) */
 {t:A[18]-.25,mode:'bengkel',ex:.95,kamar:true,cermin:true,c:CK,k:KRK([.0,1.45,3.4],[0,1.35,1.9],[0,1.3,-.5],[0,1.28,-.5],46,'dorong'),f:t=>{LBKL.intensity=.7;LPORTAL.intensity=1.2;
   pintuSet(POLOS,.9,0);POLOS.portal.material=M_CERMIN;OKh(ANAK,-.75,.35,0,-.5,'melongo');OKh(TUKANG,.85,.55,0,-.5,'melongo');}},
 /* 19 Sebuah kota yang sama persis — menembus bingkai pintu ke kota seberang */
 {t:A[19]-.25,mode:'seberang',ex:.95,c:CO(-128,6,30),k:KMK([-123.7,1.7,-4.1],[-125.15,1.7,-.65],[-130,2.0,11],[-130,2.0,11],58,'dorong'),f:t=>{BINGKAI.visible=true;BINGKAI.position.set(-124.5,0,-2.2);BINGKAI.rotation.y=hadap(-124.5,-2.2,-130,11);semuaPintu();}},
 /* 20 Dengan satu perbedaan — diam, pintu tambahan rumah di seberang */
 {t:A[20]-.2,mode:'seberang',ex:.95,c:CO(-113,8,14),k:KMK([-111.6,1.45,5.4],[-112.1,1.42,6.0],[-113.5,1.35,10.9],[-113.5,1.35,10.9],46,'tegang'),f:t=>{semuaPintu();M_RUNE.opacity=.9;}},
 /* 21 Di seberang sana, setiap rumah memiliki pintu tambahan yang sama — deret rumah */
 {t:A[21]-.25,mode:'seberang',ex:.95,c:CO(-138,6,30),k:KMK([-150.5,1.4,1.6],[-148.5,1.45,2.6],[-124,2.0,11],[-124,2.0,11],48,'pelan'),f:t=>{semuaPintu();M_RUNE.opacity=.9;}},
 /* 22a seluruh penduduknya berdiri di depan pintu masing-masing — membelakangi jalan, menatap pintu */
 {t:A[22]-.25,mode:'seberang',ex:.9,c:CO(-138,6,30),k:KMK([-103.5,1.4,2.0],[-105.5,1.45,2.6],[-119.5,1.5,9.8],[-119.5,1.5,9.8],54,'tegang'),f:t=>{semuaPintu();M_RUNE.opacity=.9;berdiriDiPintu(t,false);}},
 /* 22b ...menunggu seseorang dari sisi lain — mereka berbalik menatap kita */
 {t:A[22]+3.55,mode:'seberang',ex:.9,c:CO(-113,8,14),k:KMK([-110.2,1.5,4.0],[-110.7,1.5,4.6],[-113.4,1.4,9.6],[-113.4,1.4,9.6],50,'tegang'),f:t=>{semuaPintu();M_RUNE.opacity=.9;
   berdiriDiPintu(t,true);const k=tempo(t,A[22]+3.7,.8,'io');[0,1].forEach(i=>{WARGA[i].T.rotation.y=lerp(0,PI,k);});}},
 /* 23 Sejak hari itu, tak seorang pun berani membuka... — malam, warga memaku papan di pintu tambahan */
 {t:A[23]-.25,mode:'malam',ex:1.05,c:CO(-113,8,16),k:KMK([-109.4,1.5,5.8],[-109.9,1.5,6.4],[-113.6,1.4,10.6],[-113.6,1.4,10.6],48,'pelan'),f:t=>{semuaPintu(0,0,true);M_RUNE.opacity=.35;KMOD.nyalakan(-113,4,1.4);
   RRW.papan.visible=t>A[23]+1.2;Oh(WARGA[2],-114.95,10.0,-113.6,10.9,'tegang');const h=hantam(t,1.4);kasi(WARGA[2],1,-1.4-1.2*h,-.3);pegang('w2');}},
 /* 24 Sebab mereka baru menyadari sesuatu — Rowan di trotoar, menatap pintu yang dipaku */
 {t:A[24]-.25,mode:'malam',ex:1.05,c:CO(-113,7,16),k:KMK([-109.2,1.55,3.5],[-109.6,1.55,4.1],[-112.3,1.45,7.7],[-112.3,1.45,7.7],48,'dorong'),f:t=>{semuaPintu(0,0,true);M_RUNE.opacity=.35;KMOD.nyalakan(-113,4,1.4);
   Oh(ROWAN,-112.3,7.7,-110.2,3.6,'tegang');ROWAN.L.rotation.y=-.6*tempo(t,A[24]+.6,.8,'io');napasG(ROWAN,t,1,'cemas');}},
 /* 25 bukan mereka yang sedang bepergian ke dunia lain — kota sepi dari udara, semua pintu dipaku */
 {t:A[25]-.25,mode:'malam',ex:1.05,c:CO(-128,4,50),k:KMK([-148,10,-10],[-150,16,-15],[-128,1,10],[-128,1,10],46,'pelan'),f:t=>{semuaPintu(0,0,true);M_RUNE.opacity=.35;KMOD.nyalakan(-128,4,1.4);}},
 /* 26 Mungkin ada dunia lain... — pintu tambahan rumah Rowan, cahaya di celah, lalu diketuk dari dalam */
 {t:A[26]-.25,mode:'malam',ex:1,c:CO(-113,8,14),k:KMK([-111.6,1.35,5.6],[-112.5,1.3,7.2],[-113.5,1.2,10.9],[-113.5,1.2,10.9],44,'tegang'),f:t=>{semuaPintu(0,0,true);M_RUNE.opacity=.25;KMOD.nyalakan(-113,6,1.0);
   const k=ketukK(t,BALAS2);pintuSet(RRW,0,.25+.2*Math.sin(t*3)+.6*k);RRW.engsel.rotation.y=.015*k*Math.sin(t*80);RRW.papan.rotation.z=.01*k*Math.sin(t*60);
   LPX.position.set(RRW.x,.3,RRW.z-.6);LPX.intensity=.5+2.5*k;}},
 {t:TH,mode:'malam',hitam:true,c:CO(),k:KMK([0,5,18],[0,5,18],[0,3,0],[0,3,0],50),f:t=>{}},
];
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
const M_POLOS_PORTAL=POLOS.portal.material;
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  sembunyikanTangan();LPX.intensity=0;LBKL.intensity=0;LBKL.color.set('#ffc890');LPORTAL.intensity=0;LPORTAL.position.set(0,1.3,.4);BANGKU.visible=false;BINGKAI.visible=false;
  POLOS.portal.material=M_POLOS_PORTAL;pintuSet(POLOS,0,0);RRW.papan.rotation.z=0;M_RUNE.opacity=1;semuaPintu();
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  ANAK.T.scale.setScalar(.68);
  GKOTA2.visible=!S.kamar;GC.visible=!S.kamar;BKL.visible=!!S.kamar;lampu(null,t);KMOD.nyalakan(0,0,0);
  renderer.toneMappingExposure=S.ex||MODE[S.mode].ex;
  awan(t,S.mode);S.f(t,u);
  if(S.cermin){const lp=LPX.intensity;renderCermin(S,t);LPX.intensity=lp;}
  kamera(S.k,u,t);cam.updateMatrixWorld();if(!S.kamar)KMOD.saring(cam);
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

const CW=[[WB0[0],3,WB0[2]],14,[40,200]],CA=[[AB0[0],3,AB0[2]],10,[30,160]],CL=[[LB0[0],3,LB0[2]-8],10,[30,160]],CD=[[DB0[0],3,DB0[2]],12,[30,160]],
  CO=[[OB0[0],4,OB0[2]-10],30,[120,520]],CK=[[KB2[0],3,KB2[2]],14,[60,260]];
/* sisipan dokumen dekat di ruang arsip (bidang SISIP menghadap -z di z 13) */
function sisip(tx,lebar){SISIP.material.map=tx;SISIP.scale.set(lebar?.62*8/6:.62,lebar?.62*6/8:.62,1);}
const KSIS=(z0,z1)=>KA([0,5,z0-1.4],[0,5,z1-1.4],[0,5,13],[0,5,13],46);
const bangsalMalam=t=>{BG.MON.forEach((g,i)=>ekg(g,t,i*.37));};
/* pasien tertidur semua kecuali yang disebut (indeks SELURUH) duduk */
function bangsalIsi(t,duduk={},ekTidur='lelah'){SELURUH.forEach((tk,i)=>{const [s,k]=TEMPAT6[i];if(duduk[i])bangun(tk,WB0,s,k,duduk[i],t,i);else baring(tk,null,WB0,s,k,ekTidur);});bangsalMalam(t);}
/* Mara duduk di meja arsip menghadap +z, tangan di meja */
function maraMeja(t,ek){A3(MARA,0,-4.0,0,ek);duduk(MARA,AB0[1]+1.55);napas(MARA,t,1);kasi(MARA,0,-1.25,-.45);kasi(MARA,1,-1.25,-.45);MARA.L.rotation.x=.35;}
const maraB=ek=>{D3(MARA,3.4,.6,-.3,ek);MARA.L.rotation.y=-.15;};
const PJ=[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2]].map(([s,k])=>[s*8.6,3.6,ZB[k]]);

const BIDIKAN=[
 /* 1 · enam pasien di satu kamar; penyakit dan latar berbeda, tanpa hubungan */
 {t:0,mode:'malam',loc:'O',c:CO,k:KO([0,7,62],[0,8,48],[0,13,-20],[0,14,-20],58),f:t=>{}},
 {t:A[1]+2.96,mode:'rs',loc:'W',c:CW,k:KW([-1.2,9.1,11.4],[-1.8,8.9,10.2],[-9.4,2.6,-2.0],[-9.6,2.6,-2.2],56),f:t=>{bangsalIsi(t);}},
 {t:A[1]+5.2,mode:'rs',loc:'W',c:CW,k:KW([-4.2,5.8,3.4],[-4.6,5.7,2.8],[-11.2,4.9,-.5],[-11.2,4.9,-.5],46),f:t=>{bangsalIsi(t,{2:'curiga'});ROWAN.L.rotation.y=-.25;}},
 /* 2 · setiap malam mereka meminta perawat yang sama menyampaikan pesan kepada Dr. Adrian */
 {t:A[2],mode:'rs',loc:'W',c:CW,k:KW([-.4,6.8,3.4],[-1.0,6.6,2.6],[-9.2,4.4,-6.8],[-9.2,4.4,-6.8],50),f:t=>{bangsalIsi(t,{0:'sedih'});maraKlip(t,W3,-6.4,-7.9,-.8,'netral');SELURUH[0].L.rotation.y=.25;}},
 {t:A[2]+2.56,mode:'rs',loc:'W',c:CW,k:KW([-11.4,6.9,-8.6],[-11.2,6.8,-8.3],[-6.2,4.8,-3.9],[-6.2,4.8,-3.9],46),f:t=>{bangsalIsi(t,{0:'sedih'});maraKlip(t,W3,-6.2,-3.9,-2.1,'bingung');}},
 {t:A[2]+4.08,mode:'rs',loc:'W',c:CW,k:KW([0,4,-5.4],[0,4,-5.9],[0,4,-9.8],[0,4,-9.8],46),f:t=>{PESANBESAR.visible=true;}},
 /* 3 · Mara, perawat jaga, mulai penasaran */
 {t:A[3],mode:'rs',loc:'W',c:CW,k:KW([0,5.6,9.6],[0,5.4,8.4],[0,4.4,-.5],[0,4.4,-.5],46),f:(t,u)=>{bangsalIsi(t,{0:'kosong',1:'kosong',3:'kosong',4:'kosong',5:'kosong'});
   W3(MARA,0,lerp(-2.4,-.8,u),0,'curiga');langkah(MARA,t*3,.25);kasi(MARA,0,-1.1,-.9);KLIP.visible=true;}},
 /* 4 · satu pasien minta maaf kepada putrinya; satu lagi memohon disampaikan ke istrinya */
 {t:A[4],mode:'rs',loc:'W',c:CW,k:KW([-4.0,5.6,-2.6],[-4.4,5.5,-3.0],[-11,4.8,-6],[-11,4.8,-6],46),f:t=>{bangsalIsi(t,{0:'sedih'});SELURUH[0].L.rotation.y=-.3;kasi(SELURUH[0],0,-.9,-.9);}},
 {t:A[4]+3.4,mode:'rs',loc:'W',c:CW,k:KW([4.0,5.6,-2.6],[4.4,5.5,-3.0],[11,4.8,-6],[11,4.8,-6],46),f:t=>{bangsalIsi(t,{1:'menangis'});const P=SELURUH[1];
   kasi(P,0,-1.35,-1.3);kasi(P,1,-1.35,-1.3);P.lengan[0].rotation.z=.45;P.lengan[1].rotation.z=-.45;P.L.rotation.y=.3;}},
 /* 5 · yang paling aneh hanya berkata, "Tell him I'm still waiting." (mulut bergerak) */
 {t:A[5],mode:'rs',loc:'W',c:CW,k:KW([4.4,5.6,3.0],[5.0,5.4,2.4],[11.2,5.0,-.5],[11.2,5.0,-.5],44),f:t=>{bangsalIsi(t,{3:'kosong'});mulut(SELURUH[3],t,'lain','kosong');SELURUH[3].L.rotation.y=.35;}},
 /* 6 · Mara memeriksa arsip: Dr. Adrian wafat dua belas tahun lalu; pelopor perawatan ajaib */
 {t:A[6],mode:'arsip',loc:'A',c:CA,k:KA([2.6,6.8,6.4],[2.1,6.4,5.2],[0,3.8,-2.2],[0,3.8,-2.2],48),f:t=>{maraMeja(t,'curiga');}},
 {t:A[6]+1.84,mode:'arsip',loc:'A',c:CA,k:KSIS(4.4,5.6),f:t=>{sisip(tKoran);}},
 {t:A[6]+5.2,mode:'kenang',loc:'K',c:CK,k:KK([0,5.6,10.4],[0,5.4,9.2],[0,4.4,1.2],[0,4.4,1.2],46),f:t=>{K3(ADRIAN_M,0,1.6,0,'senyum');napas(ADRIAN_M,t,0);kasi(ADRIAN_M,0,-1.1,-.9);
   SELURUH.forEach((tk,i)=>{const [s,k]=TEMPAT6[i];baring(tk,null,KB2,s,k,'lelah');});}},
 /* 7 · ada yang janggal: keenam pasien dirawat Adrian sesaat sebelum ia meninggal */
 {t:A[7],mode:'arsip',loc:'A',c:CA,k:KA([-3.2,5.8,4.8],[-2.8,5.6,4.2],[0,4.2,-3.4],[0,4.2,-3.4],48),f:t=>{maraMeja(t,'bingung');}},
 {t:A[7]+1.84,mode:'arsip',loc:'A',c:CA,k:KSIS(4.0,5.0),f:t=>{sisip(tEnam,true);}},
 {t:A[7]+3.7,mode:'kenang',loc:'K',c:CK,k:KK([-1.2,6.4,7.6],[-1.8,6.2,6.8],[-8.4,4.2,-3.6],[-8.4,4.2,-3.6],52),f:t=>{K3(ADRIAN_M,-6.0,-3.4,-.7,'senyum');napas(ADRIAN_M,t,0);kasi(ADRIAN_M,0,-1.1,-.9);
   SELURUH.forEach((tk,i)=>{const [s,k]=TEMPAT6[i];bangun(tk,KB2,s,k,'lelah',t,i);});}},
 /* 8 · rekam medis: semuanya penyakit terminal; namun keenamnya sembuh */
 {t:A[8],mode:'arsip',loc:'A',c:CA,k:KA([0,6.4,3.8],[0,6.2,3.2],[0,3.8,-2.6],[0,3.8,-2.6],48),f:t=>{maraMeja(t,'curiga');}},
 {t:A[8]+4.2,mode:'arsip',loc:'A',c:CA,k:KSIS(4.4,5.0),f:t=>{sisip(T_REK);}},
 {t:A[8]+5.6,mode:'arsip',loc:'A',c:CA,k:KSIS(5.0,5.6),f:t=>{sisip(T_REK2);}},
 /* 9 · ruang bawah tanah terlarang; di balik pintu terkunci, seorang pria tersambung ke puluhan mesin */
 {t:A[9],mode:'bawah',loc:'L',c:CL,k:KL([1.2,5.6,-21.6],[1.0,5.5,-20.8],[0,4.2,-6],[0,4.2,-6],48),f:(t,u)=>{L3(MARA,0,lerp(-6,-13,u),Math.PI,'takut');langkah(MARA,t*2.6,.3);kedip(t);}},
 {t:A[9]+2.88,mode:'bawah',loc:'L',c:CL,k:KL([3.0,5.6,-11.6],[2.4,5.4,-13],[0,4,-24],[0,4,-24],50),f:(t,u)=>{L3(MARA,-.4,-20.6,Math.PI-.2,'takut');kasi(MARA,0,-1.5,-.3);kedip(t);
   const k=cl((u-.35)/.6);PINTU.rotation.y=-1.3*ease(k);LBALIK.intensity=1.6*k;LKEY.material.color.set(C(k>0?'#3aff6a':'#ff2a1a'));}},
 {t:A[9]+4.24,mode:'bawah',loc:'D',c:CD,k:KD([0,7.8,15],[0,7.2,12],[0,3.6,-3],[0,3.6,-3],56),f:t=>{adrianRanjang(t,'lelah');D3(MARA,-1.8,9.2,Math.PI+.15,'ngeri');denyut(t,.4);}},
 /* 10 · tubuhnya nyaris tak dikenali; lalu kartu identitas: Dr. Adrian */
 {t:A[10],mode:'bawah',loc:'D',c:CD,k:KD([.6,6.6,5.8],[.4,6.4,5.0],[0,4.4,-2.6],[0,4.4,-2.6],44),f:t=>{adrianRanjang(t,'lelah');denyut(t,.4);}},
 {t:A[10]+2.56,mode:'bawah',loc:'D',c:CD,k:KD([5.4,5.6,7.0],[5.0,5.5,6.4],[2.4,4.6,.2],[2.4,4.6,.2],46),f:t=>{adrianRanjang(t,'lelah');maraB('curiga');MARA.L.rotation.x=.2;denyut(t,.4);}},
 {t:A[10]+3.44,mode:'bawah',loc:'D',c:CD,k:KD([4.4,2.9,-.4],[4.0,2.85,-.4],[1.45,2.6,-.4],[1.45,2.6,-.4],40),f:t=>{adrianRanjang(t,'lelah');}},
 {t:A[10]+5.2,mode:'bawah',loc:'D',c:CD,k:KD([5.4,5.6,7.0],[5.0,5.5,6.4],[2.4,4.6,.2],[2.4,4.6,.2],46),f:t=>{adrianRanjang(t,'lelah');maraB('ngeri');denyut(t,.4);}},
 /* 11 · ia tiba-tiba membuka mata: "Did they finally get better?" (mulut bergerak) */
 {t:A[11],mode:'bawah',loc:'D',c:CD,k:KD([.4,6.2,4.4],[.3,6.1,3.8],[0,4.6,-2.6],[0,4.6,-2.6],42),f:(t,u)=>{adrianRanjang(t,u<.25?'lelah':'melongo');denyut(t,.4);}},
 {t:A[11]+1.9,mode:'bawah',loc:'D',c:CD,k:KD([-.6,6.4,7.2],[-.4,6.2,6.4],[1.4,4.4,-1.2],[1.4,4.4,-1.2],50),f:t=>{adrianRanjang(t,'lelah');mulut(ADRIAN,t,'lain','lelah');ADRIAN.L.rotation.y=.45;
   maraB('takut');denyut(t,.4);}},
 /* 12 · Mara membeku; kebenarannya mengerikan: Adrian tidak pernah mati */
 {t:A[12],mode:'bawah',loc:'D',c:CD,k:KD([5.4,5.6,7.0],[5.0,5.5,6.4],[2.4,4.6,.2],[2.4,4.6,.2],46),f:t=>{adrianRanjang(t,'lelah');maraB('ngeri');denyut(t,.4);}},
 {t:A[12]+1.52,mode:'bawah',loc:'D',c:CD,k:KD([-6,8,11],[-5,7.4,9.6],[1,3.6,-2],[1,3.6,-2],54),f:t=>{adrianRanjang(t,'kosong');maraB('ngeri');denyut(t,.5);}},
 {t:A[12]+3.52,mode:'bawah',loc:'D',c:CD,k:KD([0,6.2,5.0],[0,6.1,4.4],[0,4.5,-2.6],[0,4.5,-2.6],44),f:t=>{adrianRanjang(t,'sedih');denyut(t,.5);}},
 /* 13 · orang pertama yang dipakai menerima penyakit yang dipindahkan dari pasien lain */
 {t:A[13],mode:'bawah',loc:'D',c:CD,k:KD([-6.4,3.2,7.2],[-5.4,3.4,6.2],[0,6,-3],[0,6,-3],56),f:t=>{adrianRanjang(t,'kosong');denyut(t,1);}},
 {t:A[13]+2.3,mode:'bawah',loc:'D',c:CD,k:KD([3.8,6.2,4.4],[3.4,6.0,3.8],[0,4.4,-2.6],[0,4.4,-2.6],48),f:t=>{adrianRanjang(t,'takut',.6);denyut(t,1);asapMasuk(t,.6);}},
 /* 14 · rumah sakit menyatakannya mati, menjaga kesadarannya tetap hidup, resipien permanen eksperimen */
 {t:A[14],mode:'arsip',loc:'A',c:CA,k:KSIS(4.4,5.4),f:t=>{sisip(tMati);}},
 {t:A[14]+1.92,mode:'bawah',loc:'D',c:CD,k:KD([5.2,6.4,2.0],[4.8,6.3,1.6],[1.2,5,-3.8],[1.2,5,-3.8],48),f:t=>{adrianRanjang(t,'kosong');ekg(MONAD,t);denyut(t,.5);}},
 {t:A[14]+3.68,mode:'bawah',loc:'D',c:CD,k:KD([0,9.4,13],[0,8.8,10.6],[0,2.6,-1.6],[0,2.6,-1.6],54),f:t=>{adrianRanjang(t,'kosong');denyut(t,.8);}},
 /* 15 · keenam pasien sembuh karena penyakit mereka dipindahkan ke tubuhnya */
 {t:A[15],mode:'rs',loc:'W',c:CW,k:KW([1.2,9.1,11.4],[1.8,8.9,10.2],[9.4,3.2,-2.0],[9.6,3.2,-2.2],56),f:t=>{bangsalIsi(t);asapNaik(WARD,PJ,t,1);}},
 {t:A[15]+2.2,mode:'bawah',loc:'D',c:CD,k:KD([0,6.8,7.4],[0,6.5,6.2],[0,4.2,-2.6],[0,4.2,-2.6],50),f:t=>{adrianRanjang(t,'ngeri',1);denyut(t,1);asapMasuk(t,1);}},
 /* 16 · pesan-pesan itu adalah permintaan maaf kepada pria yang menderita menggantikan mereka */
 {t:A[16],mode:'rs',loc:'W',c:CW,k:KW([-4.0,5.6,-2.6],[-4.3,5.5,-2.9],[-11,4.8,-6],[-11,4.8,-6],46),f:t=>{bangsalIsi(t,{0:'menangis'});SELURUH[0].L.rotation.y=-.3;}},
 {t:A[16]+1.36,mode:'rs',loc:'W',c:CW,k:KW([-4.4,5.7,2.6],[-4.8,5.6,2.2],[-11.2,5,-.5],[-11.2,5,-.5],46),f:t=>{bangsalIsi(t,{2:'sedih'});ROWAN.L.rotation.y=-.2;ROWAN.L.rotation.x=.15;}},
 {t:A[16]+2.48,mode:'bawah',loc:'D',c:CD,k:KD([0,6.2,4.8],[0,6.1,4.2],[0,4.5,-2.6],[0,4.5,-2.6],44),f:t=>{adrianRanjang(t,'menangis');denyut(t,.5);}},
 /* 17 · Adrian menatap Mara: "Please... don't let them bring another patient here." (mulut bergerak) */
 {t:A[17],mode:'bawah',loc:'D',c:CD,k:KD([-1.0,6.6,7.4],[-.8,6.4,6.6],[1.6,4.4,-1.2],[1.6,4.4,-1.2],50),f:t=>{adrianRanjang(t,'lelah');ADRIAN.L.rotation.y=.5;maraB('menangis');denyut(t,.5);}},
 {t:A[17]+2.0,mode:'bawah',loc:'D',c:CD,k:KD([2.4,6.1,3.8],[2.2,6.0,3.4],[0,4.6,-2.4],[0,4.6,-2.4],42),f:t=>{adrianRanjang(t,'lelah');mulut(ADRIAN,t,'lain','lelah');ADRIAN.L.rotation.y=.4;denyut(t,.5);}},
 /* 18 · pengumuman dari pengeras suara: "Dr. Adrian's condition is stable. Prepare the next recipient." */
 {t:A[18],mode:'bawah',loc:'D',c:CD,k:KD([-6.6,7.0,-6.4],[-6.9,7.2,-6.7],[-9.6,8.2,-9.6],[-9.6,8.2,-9.6],44),f:t=>{LSPK.material.color.set(C(Math.sin(t*8)>0?'#ff2a1a':'#3a0a0a'));}},
 {t:A[18]+2.96,mode:'bawah',loc:'D',c:CD,k:KD([-1.2,5.8,6.8],[-.8,5.7,6.2],[2.6,4.8,.8],[2.6,4.8,.8],46),f:t=>{adrianRanjang(t,'kosong');maraB('takut');MARA.L.rotation.x=-.3;MARA.L.rotation.y=-.3;denyut(t,.5);}},
 {t:A[18]+5.2,mode:'bawah',loc:'D',c:CD,k:KD([2.2,5.8,14],[3.0,5.2,12.4],[7.6,2.6,6],[7.6,2.6,6],50),f:t=>{LMERAH2.intensity=2.6+1.0*Math.sin(t*6);LBAWAH.intensity=.6;denyut(t,.5);adrianRanjang(t,'kosong');}},
 {t:TH,mode:'bawah',loc:'D',hitam:true,c:CD,k:KD([3,5.2,12.4],[3,5.2,12.4],[7.6,2.6,6],[7.6,2.6,6],50),f:t=>{}},
];
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
const LOKASI={W:WARD,A:ARSIP,L:LORONG,D:RMESIN,O:LUAR,K:KENANG};
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  KLIP.visible=false;PESANBESAR.visible=false;denyut(t,0);ASAPG.forEach(o=>o.visible=false);PINTU.rotation.y=0;LBALIK.intensity=0;LKEY.material.color.set(C('#ff2a1a'));
  LMERAH2.intensity=0;LBAWAH.intensity=1.0;LSPK.material.color.set(C('#ff2a1a'));sisip(tKoran);
  LORL.forEach(L=>{L.l.intensity=.9;L.o.material.color.setScalar(1);});MESIN.forEach(M=>M.lp.visible=Math.sin(t*(3+M.i%4)+M.i)>-.3);ekg(MONAD,t);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  for(const k in LOKASI)LOKASI[k].visible=S.loc===k;lampu(null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

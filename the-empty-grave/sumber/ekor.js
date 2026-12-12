const CK=[[KT0[0],3,KT0[2]-10],30,[120,520]],CM=[[MK0[0],3,MK0[2]],30,[120,480]],CMP=[[MK0[0],3,MK0[2]],30,[24,170]],CR=[[RM0[0],3,RM0[2]-10],30,[120,420]],
  CD=[[DL0[0],3,DL0[2]],14,[60,260]],CP=[[RP0[0],3,RP0[2]],20,[50,220]];
const KSIS=(z0,z1,y0=5,y1=5)=>KD([0,y0,-10+z0],[0,y1,-10+z1],[0,y0,-10],[0,y1,-10],46);
function sisip(tx){SISIP.material.map=tx;SISIP.material.needsUpdate=true;}
/* pemakaman Edwin: sepuluh warga di cincin dalam, menunduk */
function pelayat(t,ek='sedih',kec={}){WARGA.forEach((tk,i)=>{const [x,z]=PWG[i];T3M(tk,x,z,hadap(x,z,0,-1),kec[i]||ek);napas(tk,t,i);tk.L.rotation.x=.22;});}
/* rapat malam: cincin warga berobor menghadap api; W0 menulis di meja, W1 di samping papan */
const RING=[0,.55,-.55,1.1,-1.1,1.6,-1.65,-2.3];
function rapat(t,ek='tegang',kec={}){RING.forEach((a,j)=>{const i=j+2,x=Math.sin(a)*9,z=Math.cos(a)*9;T3P(WARGA[i],x,z,hadap(x,z,0,0),kec[i]||ek);napas(WARGA[i],t,i);pegangObor(WARGA[i],i);});
  T3P(WARGA[0],8.9,-5.8,-.5,kec[0]||'tegang');kasi(WARGA[0],0,-1.0,-.5);kasi(WARGA[0],1,-.9,-.4);WARGA[0].L.rotation.x=.3;
  T3P(WARGA[1],-4.2,-8.2,.5,kec[1]||'tegang');napas(WARGA[1],t,1);}
function api(t){API.scale.set(1+.06*Math.sin(t*23),1+.16*Math.sin(t*17)+.08*Math.sin(t*31),1+.06*Math.sin(t*19));API.rotation.y=t*.7;
  LAPI.intensity=2.6+.5*Math.sin(t*13)+.3*Math.sin(t*29);LOBOR.forEach((L,i)=>L.intensity=1.0+.25*Math.sin(t*(11+i*4)));
  OBORT.forEach((g,i)=>{g.children[1].scale.y=1+.2*Math.sin(t*19+i);});}
/* jalan kota: Rowan & Arthur di bawah lampu jalan (senja) */
const lampuKota=k=>LKOTA.forEach(L=>L.intensity=k);
const naikY=(tk,dy)=>{tk.T.position.y+=dy;};
/* ADEGAN AKHIR: lubang 1 = kubur Arthur; lubang 2 dibuka untuk Rowan */
function kuburArthur(){setFoto(0,'arthur');PLAKAT[0].p.material.map=T_PLAK.arthur;KERUMUNAN.visible=false;}
function kuburRowan(){kuburArthur();TUTUP2.visible=false;EASEL[1].visible=true;PLAKAT[1].g.visible=true;setFoto(1,'rowan');PLAKAT[1].p.material.map=T_PLAK.rowan;}
const ARTHUR_X=24.5,ROWAN_X=20,ZT=20;   // tempat Arthur mendekati Rowan di tepi makam

const BIDIKAN=[
 /* 1 · di kota ini orang dikubur sebelum mati; tiap bulan pemakaman untuk orang yang masih hidup */
 {t:0,mode:'mendung',loc:'K',c:CK,k:KK([0,26,78],[0,21,60],[0,6,-50],[0,7,-58],52),f:(t,u)=>{[[-3,22],[2.5,26],[-1,34],[4,38]].forEach(([x,z],i)=>{T3K(WARGA[i+2],x,z-u*10,PI,'netral');langkah(WARGA[i+2],t*3+i,.4);});}},
 {t:A[1]+2.0,mode:'mendung',loc:'M',c:CM,k:KM([10,12,34],[7,11,30],[0,2,-3],[0,2,-3],50),f:t=>{pelayat(t);}},
 {t:A[1]+3.2,mode:'mendung',loc:'M',c:CM,k:KM([-11,7.4,19],[-10,7.2,17.4],[-2,3.4,0],[-2,3.4,0],48),f:t=>{pelayat(t);}},
 {t:A[1]+4.8,mode:'mendung',loc:'M',c:CM,k:KM([-2.2,4.8,1.6],[-2.4,4.7,.6],[-3.0,4.5,-4.7],[-3.0,4.5,-4.7],40),f:t=>{pelayat(t);}},
 {t:A[1]+5.64,mode:'mendung',loc:'M',c:CM,k:KM([-2.1,4.9,3.0],[-2.3,4.9,3.3],[-5,4.4,8],[-5,4.4,8],40),f:t=>{pelayat(t,'sedih',{0:'kosong'});EDWIN.L.rotation.x=0;}},
 /* 2 · tak ada jenazah, tak ada peti; hanya kubur kosong, foto, dan ratusan pelayat */
 {t:A[2],mode:'mendung',loc:'M',c:CM,k:KM([0,13,6.4],[0,12,4.8],[0,-2,-.5],[0,-2,-.5],46),f:t=>{pelayat(t);}},
 {t:A[2]+1.12,mode:'mendung',loc:'M',c:CM,k:KM([4.4,2.4,6.4],[3.8,2.4,5.6],[-1.5,.4,-1.5],[-1.5,.4,-1.5],50),f:t=>{pelayat(t);}},
 {t:A[2]+3.04,mode:'mendung',loc:'M',c:CM,k:KM([1.8,5.2,10],[1.4,5,8.6],[-.8,2.4,-4.6],[-.8,2.4,-4.6],46),f:t=>{pelayat(t);}},
 {t:A[2]+4.28,mode:'mendung',loc:'M',c:CM,k:KM([-2.4,4.8,1.6],[-2.7,4.7,.2],[-3.0,4.5,-4.7],[-3.0,4.5,-4.7],38),f:t=>{pelayat(t);}},
 {t:A[2]+5.28,mode:'mendung',loc:'M',c:CM,k:KM([0,20,46],[0,30,40],[0,0,-2],[0,0,-4],56),f:t=>{pelayat(t);}},
 /* 3 · Arthur mendekati Rowan: "Please, you have to stop them. They're burying me tomorrow." */
 {t:A[3],mode:'mendung',loc:'M',c:CM,k:KM([15.6,5,15.2],[15.9,5,15.6],[20,4.4,20],[20,4.4,20],44),f:t=>{pelayat(t);T3M(ROWAN,ROWAN_X,ZT,hadap(ROWAN_X,ZT,0,-1),'netral');napas(ROWAN,t);}},
 {t:A[3]+1.04,mode:'mendung',loc:'M',c:CM,k:KM([24.5,5.6,36],[24,5.4,34],[25,4.2,20],[23.4,4.2,20],46),f:(t,u)=>{pelayat(t);T3M(ROWAN,ROWAN_X,ZT,PI/2,'bingung');napas(ROWAN,t);
   T3M(ARTHUR,lerp(31,ARTHUR_X,ease(cl(u*1.3))),ZT,-PI/2,'takut');if(u<.75)langkah(ARTHUR,t*3.4,.45);}},
 {t:A[3]+2.9,mode:'mendung',loc:'M',c:CM,k:KM([21,4.9,24.4],[21.3,4.9,24.0],[ARTHUR_X,4.6,ZT],[ARTHUR_X,4.6,ZT],40),f:t=>{pelayat(t);T3M(ROWAN,ROWAN_X,ZT,PI/2,'bingung');
   T3M(ARTHUR,ARTHUR_X,ZT,-PI/2,'takut');mulut(ARTHUR,t,'lain','takut');kasi(ARTHUR,0,-.6,-.5);kasi(ARTHUR,1,-.6,-.5);}},
 {t:A[3]+4.76,mode:'mendung',loc:'M',c:CM,k:KM([23.6,4.9,24.4],[23.3,4.9,24.0],[ROWAN_X,4.5,ZT],[ROWAN_X,4.5,ZT],40),f:t=>{pelayat(t);T3M(ROWAN,ROWAN_X,ZT,PI/2,'kaget');napas(ROWAN,t);
   T3M(ARTHUR,ARTHUR_X,ZT,-PI/2,'takut');mulut(ARTHUR,t,'lain','takut');}},
 /* 4 · Rowan mengira ia gila; Arthur menunjukkan koran pemakaman; semua yang dikubur masih "hidup" menurut arsip */
 {t:A[4],mode:'mendung',loc:'M',c:CM,k:KM([22.2,5.6,36],[22.2,5.5,34.6],[22.2,4.2,ZT],[22.2,4.2,ZT],44),f:t=>{pelayat(t);T3M(ROWAN,ROWAN_X,ZT,PI/2,'curiga');napas(ROWAN,t);
   T3M(ARTHUR,ARTHUR_X,ZT,-PI/2,'takut');napas(ARTHUR,t,1);}},
 {t:A[4]+1.84,mode:'mendung',loc:'M',c:CM,k:KM([21.2,4.8,25],[21.6,4.7,24.4],[24.2,4.0,ZT],[24.2,4.0,ZT],42),f:t=>{pelayat(t);T3M(ROWAN,ROWAN_X,ZT,PI/2,'curiga');
   T3M(ARTHUR,ARTHUR_X,ZT,-PI/2,'takut');kasi(ARTHUR,0,-1.25,-.3);kasi(ARTHUR,1,-1.1,-.4);KORANP.visible=true;KORANP.position.set(MK0[0]+ARTHUR_X-1.5,MK0[1]+3.7,MK0[2]+ZT+.3);KORANP.rotation.set(0,-.9,0);}},
 {t:A[4]+2.9,mode:'dalam',loc:'D',c:CD,k:KSIS(10.6,9.6),f:t=>{sisip(tKoranF);LSIS.intensity=1;}},
 {t:A[4]+5.04,mode:'dalam',loc:'D',c:CD,k:KSIS(10.4,9.4),f:t=>{sisip(tRegistri);LSIS.intensity=1;}},
 /* 5 · Rowan menyelidiki, mendatangi keluarga mereka: "We don't have anyone by that name." */
 {t:A[5],mode:'mendung',loc:'K',c:CK,k:KK([-4,5.4,12],[-4,5.4,18],[-4,4.3,-2],[-4,4.3,4],46),f:(t,u)=>{T3K(ROWAN,-4,lerp(-6,2,u),0,'tegang');langkah(ROWAN,t*3.2,.45);
   T3K(WARGA[6],6,-20,-.8,'curiga');napas(WARGA[6],t,6);}},
 {t:A[5]+1.76,mode:'mendung',loc:'R',c:CR,k:KR([-31,5.4,-2.5],[-30.4,5.4,-3],[-24.5,4.3,-10.5],[-24.5,4.3,-10.5],44),f:t=>{T3R(KAKEK,-26,-12.6,0,'kosong');napas(KAKEK,t);
   T3R(ROWAN,-22.5,-8.6,hadap(-22.5,-8.6,-26,-12.6),'netral');napas(ROWAN,t,1);}},
 {t:A[5]+3.8,mode:'mendung',loc:'R',c:CR,k:KR([-9,5.4,-2.5],[-8.6,5.4,-3],[-2.5,4.3,-10.5],[-2.5,4.3,-10.5],44),f:t=>{T3R(IBU,-4,-12.6,0,'kosong');napas(IBU,t);
   T3R(ROWAN,-.5,-8.6,hadap(-.5,-8.6,-4,-12.6),'netral');napas(ROWAN,t,1);}},
 {t:A[5]+5.84,mode:'mendung',loc:'R',c:CR,k:KR([-6.4,4.9,-7.2],[-6.2,4.9,-7.7],[-4,4.6,-12.6],[-4,4.6,-12.6],40),f:t=>{T3R(IBU,-4,-12.6,0,'kosong');mulut(IBU,t,'lain','kosong');
   T3R(ROWAN,-.5,-8.6,hadap(-.5,-8.6,-4,-12.6),'bingung');}},
 /* 6 · foto-foto hilang, barang-barang lenyap, akta kelahiran dihapus */
 {t:A[6],mode:'dalam',loc:'D',c:CD,k:KD([-28.6,6.2,9],[-28.8,6.2,7.6],[-30,5.8,-10],[-30,5.8,-10],50),f:t=>{}},
 {t:A[6]+1.92,mode:'dalam',loc:'D',c:CD,k:KD([-24,7,8],[-25,7,7],[-32,3,-5],[-32,3,-5],54),f:t=>{}},
 {t:A[6]+3.68,mode:'dalam',loc:'D',c:CD,k:KSIS(10.6,9.6),f:t=>{sisip(tAkta);LSIS.intensity=1;}},
 /* 7 · Rowan curiga kota diam-diam melenyapkan orang yang tak disukainya */
 {t:A[7],mode:'senja',loc:'K',c:CK,k:KK([1.4,5.2,16],[1.1,5.2,14.4],[0,4.2,2],[0,4.2,2],46),f:t=>{T3K(ROWAN,0,4,0,'curiga');napas(ROWAN,t);lampuKota(1.4);
   [[-5,-6],[4.5,-8],[-2,-14],[6,-16],[-7,-18]].forEach(([x,z],i)=>{T3K(WARGA[i+1],x,z,hadap(x,z,0,4),'sinis');napas(WARGA[i+1],t,i);});}},
 {t:A[7]+2.0,mode:'senja',loc:'K',c:CK,k:KK([.4,4.9,2.6],[.2,4.9,1.6],[-1,4.4,-10],[-1,4.4,-10],42),f:t=>{lampuKota(1.4);
   [[-5,-6],[4.5,-8],[-2,-14],[6,-16],[-7,-18]].forEach(([x,z],i)=>{T3K(WARGA[i+1],x,z,hadap(x,z,0,4),'sinis');napas(WARGA[i+1],t,i);});}},
 /* 8 · kantor sheriff: semua yang dikubur pernah dituduh kejahatan berat */
 {t:A[8],mode:'dalam',loc:'D',c:CD,k:KD([32.6,6.6,6],[32,6.4,4.6],[30,4.6,-6],[30,4.6,-6],46),f:t=>{T3D(ROWAN,30,-7.6,0,'tegang');duduk(ROWAN,DL0[1]+2.35);kasi(ROWAN,0,-1.3,-.2);kasi(ROWAN,1,-1.3,-.2);ROWAN.L.rotation.x=.3;}},
 {t:A[8]+2.4,mode:'dalam',loc:'D',c:CD,k:KSIS(10.6,9.6),f:t=>{sisip(tKliping);LSIS.intensity=1;}},
 {t:A[8]+4.8,mode:'dalam',loc:'D',c:CD,k:KSIS(10.4,9.4),f:t=>{sisip(T_TUDUH);LSIS.intensity=1;}},
 /* 9 · tak seorang pun pernah dihukum; nama Arthur di laporan polisi lama */
 {t:A[9],mode:'dalam',loc:'D',c:CD,k:KSIS(10.4,9.4),f:t=>{sisip(T_VONIS);LSIS.intensity=1;}},
 {t:A[9]+2.32,mode:'dalam',loc:'D',c:CD,k:KD([31,5.8,2.6],[30.8,5.7,1.8],[30,4.8,-6],[30,4.8,-6],42),f:t=>{T3D(ROWAN,30,-7.6,0,'kaget');duduk(ROWAN,DL0[1]+2.35);kasi(ROWAN,0,-1.3,-.2);kasi(ROWAN,1,-1.3,-.2);}},
 {t:A[9]+3.68,mode:'dalam',loc:'D',c:CD,k:KSIS(10.2,9.4),f:t=>{sisip(tPolisi);LSIS.intensity=1;}},
 /* 10 · dituduh membunuh seorang wanita muda */
 {t:A[10],mode:'dalam',loc:'D',c:CD,k:KSIS(5.6,4.4,4.2,4.0),f:t=>{sisip(tPolisi);LSIS.intensity=1;}},
 /* 11 · Rowan mengonfrontasi Arthur: "She wasn't the only one." */
 {t:A[11],mode:'senja',loc:'K',c:CK,k:KK([-3.7,5.6,28],[-3.7,5.5,26.6],[-3.7,4.2,12],[-3.7,4.2,12],44),f:t=>{lampuKota(1.6);T3K(ROWAN,-6,12,PI/2,'marah');napas(ROWAN,t);
   T3K(ARTHUR,-1.5,12,-PI/2+.7,'kosong');napas(ARTHUR,t,1);}},
 {t:A[11]+1.36,mode:'senja',loc:'K',c:CK,k:KK([-6.4,4.9,14.4],[-6.2,4.9,14.0],[-1.5,4.5,12],[-1.5,4.5,12],40),f:(t,u)=>{lampuKota(1.6);T3K(ROWAN,-6,12,PI/2,'marah');
   T3K(ARTHUR,-1.5,12,-PI/2+lerp(.7,0,ease(cl(u*1.6))),'kosong');}},
 {t:A[11]+2.8,mode:'senja',loc:'K',c:CK,k:KK([-5.8,4.9,14.2],[-5.4,4.9,13.9],[-1.5,4.6,12],[-1.5,4.6,12],38),f:t=>{lampuKota(1.6);GOY.k=.15;T3K(ROWAN,-6,12,PI/2,'marah');
   T3K(ARTHUR,-1.5,12,-PI/2,'sinis');mulut(ARTHUR,t,'lain','sinis');}},
 /* 12 · malam itu Rowan menemukan kebenarannya (mengintip dari balik jerami) */
 {t:A[12],mode:'api',loc:'P',c:CP,k:KP([9,5,6],[9.6,5,6.6],[16,4.6,14],[16,4.6,14],42),f:t=>{api(t);rapat(t);T3P(ROWAN,16.4,14.4,hadap(16.4,14.4,0,0),'ngeri');napas(ROWAN,t);}},
 /* 13 · tiap tahun warga diam-diam memilih satu orang untuk menanggung semua kejahatan kota */
 {t:A[13],mode:'api',loc:'P',c:CP,k:KP([0,15,30],[0,12.6,25],[0,3,-2],[0,3,-2],52),f:t=>{api(t);rapat(t);}},
 {t:A[13]+2.16,mode:'api',loc:'P',c:CP,k:KP([1.6,6.2,2.6],[1.2,6.1,1.4],[-1.2,5.6,-9.4],[-1.2,5.6,-9.4],46),f:t=>{api(t);rapat(t,'tegang',{1:'seringai'});
   kasi(WARGA[1],0,-2.4,0);WARGA[1].lengan[0].rotation.z=.4;}},
 {t:A[13]+3.84,mode:'api',loc:'P',c:CP,k:KP([-.6,6.4,-2.6],[-.7,6.3,-3.6],[-1.6,6.6,-10],[-1.6,6.6,-10],44),f:t=>{api(t);rapat(t);}},
 /* 14 · bukti dipalsukan, identitas dihancurkan, dinyatakan mati */
 {t:A[14],mode:'api',loc:'P',c:CP,k:KP([5.4,8.6,3.4],[5.8,8.2,2.6],[8.2,3.8,-4.6],[8.2,3.8,-4.6],48),f:t=>{api(t);rapat(t,'tegang',{0:'seringai'});}},
 {t:A[14]+1.68,mode:'api',loc:'P',c:CP,k:KP([2.0,7.2,7.0],[1.8,7.0,6.0],[0,5.6,0],[0,5.6,0],44),f:(t,u)=>{api(t);rapat(t);AKTAB.visible=true;AKTAB.position.set(0,6.8-u*1.2,1.4);AKTAB.rotation.set(-.4,u*1.2,.2+u*.5);
   AKTAB.material.color.setScalar(1-u*.75);AKTAB.material.opacity=1-u*.6;}},
 {t:A[14]+3.44,mode:'dalam',loc:'D',c:CD,k:KSIS(10.4,9.4),f:t=>{sisip(tMati);LSIS.intensity=1;}},
 /* 15 · sisa kota hidup tenang tanpa menanggung akibat perbuatannya */
 {t:A[15],mode:'ramai',loc:'K',c:CK,k:KK([-9,11,-30],[-7.6,10,-25],[0,3,2],[0,3,2],50),f:t=>{
   [[-4,6,1],[-1.6,7.4,-1],[5,-2,1],[7,-.4,-1],[-6,-12,1],[-3.8,-13.6,-1]].forEach(([x,z,s],i)=>{const tk=WARGA[i+1];T3K(tk,x,z,s>0?hadap(x,z,x+2.4*s,z+1.4*s):hadap(x,z,x-2.4,z-1.4),i%2?'tertawa':'senyum');napas(tk,t,i);});
   T3K(WARGA[8],2,14,PI,'senyum');langkah(WARGA[8],t*3,.4);WARGA[8].T.position.z-=(t-A[15])*1.4;}},
 {t:A[15]+2.36,mode:'mendung',loc:'M',c:CM,k:KM([3.4,5.3,1.2],[3.6,5.3,1.8],[3.8,4.6,9.4],[3.8,4.6,9.4],46),f:t=>{pelayat(t,'sedih',{3:'seringai',5:'seringai',4:'sinis'});WARGA[3].L.rotation.x=.05;WARGA[5].L.rotation.x=.05;}},
 /* 16 · Arthur tidak tak bersalah; begitu pula orang lain */
 {t:A[16],mode:'senja',loc:'K',c:CK,k:KK([-4.6,4.8,13.8],[-4.4,4.8,13.6],[-1.5,4.6,12],[-1.5,4.6,12],38),f:t=>{lampuKota(1.6);T3K(ARTHUR,-1.5,12,-PI/2+.25,'kosong');napas(ARTHUR,t);}},
 {t:A[16]+1.76,mode:'api',loc:'P',c:CP,k:KP([0,4.9,2.6],[0,4.9,3.2],[0,4.6,9],[0,4.6,9],58),f:t=>{api(t);rapat(t,'sinis');}},
 /* 17 · pagi berikutnya: kubur kosong Arthur */
 {t:A[17],mode:'pagi',loc:'M',c:CMP,k:KM([2.4,5,4.4],[2.6,5,5],[5,4.2,18],[4.6,4.2,14.6],44),f:(t,u)=>{kuburArthur();T3M(ROWAN,lerp(5.4,4.6,u),lerp(20,15,u),hadap(5,20,1,0),'tegang');langkah(ROWAN,t*2.8,.4);}},
 {t:A[17]+1.84,mode:'pagi',loc:'M',c:CMP,k:KM([1.4,6,9],[1.1,5.6,7.4],[-.8,2.4,-4.6],[-.8,2.4,-4.6],46),f:t=>{kuburArthur();}},
 /* 18 · di sampingnya ada foto baru. Milik Rowan. */
 {t:A[18],mode:'pagi',loc:'M',c:CMP,k:KM([4.6,5.4,9],[9.4,5.4,8.6],[0,2.8,-4],[9.2,3.4,-5],46),f:t=>{kuburRowan();}},
 {t:A[18]+2.4,mode:'pagi',loc:'M',c:CMP,k:KM([6.9,4.8,1.4],[6.6,4.75,.2],[5.9,4.6,-4.8],[5.9,4.6,-4.8],38),f:t=>{kuburRowan();GOY.k=.1;}},
 {t:TH,mode:'pagi',loc:'M',hitam:true,c:CMP,k:KM([6.6,4.75,.2],[6.6,4.75,.2],[5.9,4.6,-4.8],[5.9,4.6,-4.8],38),f:t=>{kuburRowan();}},
];
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
const LOKASI={K:GKOTA,M:GMAKAM,R:GLORONG,D:GDALAM,P:GRAPAT};
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  OBORT.forEach(g=>g.visible=false);KORANP.visible=false;AKTAB.visible=false;LSIS.intensity=0;lampuKota(0);
  KERUMUNAN.visible=true;TUTUP2.visible=true;EASEL[1].visible=false;PLAKAT[1].g.visible=false;setFoto(0,'edwin');PLAKAT[0].p.material.map=T_PLAK.edwin;
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  for(const k in LOKASI)LOKASI[k].visible=S.loc===k;lampu(null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

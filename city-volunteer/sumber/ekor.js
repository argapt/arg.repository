/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(disaster|never|volunteers|disappeared|wrong|existed|predicted|truth|redirected|earthquake|trembled|stopped|photograph|breakfast|sacrificed|city|rescue|happened)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

const CK=[[KB0[0],4,KB0[2]],40,[160,560]],CA=[[AB[0],4,AB[2]],40,[160,560]],CH=[[HB[0],3,HB[2]],12,[60,300]],CF=[[FB[0],3,FB[2]],12,[60,300]],CO=[[OB[0],3,OB[2]],12,[60,300]],CV=[[VB[0],0,VB[2]],20,[40,200]];
const ez=(a,b,u)=>lerp(a,b,ease(cl(u)));
const LAIN=(tk,t,ek)=>mulut(tk,t,'lain',ek);
const at=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const K3=at(KB0),A3=at(AB),H3=at(HB),F3=at(FB),O3=at(OB);
const arah=(x0,z0,x1,z1)=>Math.atan2(x1-x0,z1-z0);
/* kota: warga lalu-lalang di trotoar utara */
function warga(t,n=5,tenang){WARGA.slice(0,n).forEach((tk,i)=>{const v=(i%2?1:-1)*(1.6+.3*i),x=((-40+i*19+v*t)%90+90)%90-45;K3(tk,x,-9+(i%2)*1.2,v>0?Math.PI/2:-Math.PI/2,tenang?'senyum':'netral');langkah(tk,t*3+i,.35);});}
const busDi=(x)=>{BUS.position.set(x,0,3);};
/* rumah Rowan: duduk di kursi kiri (x -2,9) menghadap +x */
const rowanDuduk=(base,set,ek)=>{set(ROWAN,-2.9,1.2,Math.PI/2,ek);duduk(ROWAN,base[1]+1.5);};
const jLuar=(R,c)=>{if(R.LUAR)R.LUAR.material.color.copy(C(c));};

const BIDIKAN=[
 /* 1 · kota tanpa bencana; tiap tahun relawan pergi dan tak kembali */
 {t:0,mode:'siang',loc:'K',c:CK,k:KK([62,58,92],[48,50,76],[0,8,-30],[0,8,-34],50),f:t=>{busDi(14);warga(t);}},
 {t:A[1]+3.15,mode:'siang',loc:'K',c:CK,k:KK([-22,7.4,5],[-20.5,7,3.6],[4,4,-5],[5,4,-5],52),f:(t,u)=>{busDi(14);
   WARGA.slice(0,4).forEach((tk,i)=>{K3(tk,-7+i*2.2,-6.4-(i%2)*1.6,Math.PI/2*.6,'netral');napas(tk,t,i);if(i%2)lambai(tk,t,i);});
   RELAWAN.forEach((tk,i)=>{const x0=3+i*2.6,z0=-10.5,x1=8,z1=-.4,k=cl(u*1.25-i*.12);const x=lerp(x0,x1,k),z=lerp(z0,z1,k);K3(tk,x,z,arah(x0,z0,x1,z1),'netral');langkah(tk,t*3.2+i,.35);});}},
 {t:A[1]+5.75,mode:'siang',loc:'K',c:CK,k:KK([34,6,20],[36,6,20],[14,4,3],[30,4,3],50),f:(t,u)=>{busDi(ez(14,44,u*1.1));
   WARGA.slice(0,4).forEach((tk,i)=>{K3(tk,6+i*2.4,-6.6-(i%2)*1.4,Math.PI/2+.5,'tegang');napas(tk,t,i);lambai(tk,t,i);});}},
 /* 2 · kakak menjadi relawan; "It's not about the money, Rowan" */
 {t:A[2],mode:'sore',loc:'H',c:CH,k:KH([8.3,5.8,2.2],[8.2,5.7,1.6],[3.5,4.2,-4],[3.5,4.2,-4],60),f:t=>{RR.P.rotation.y=1.1;
   H3(KAKAK,4.6,-5.2,arah(4.6,-5.2,2.6,-2.8),'netral');napas(KAKAK,t,1);H3(ROWAN,2.6,-2.8,arah(2.6,-2.8,4.6,-5.2),'tegang');napas(ROWAN,t,0);
   if(t>A[2]+1.5){kasi(ROWAN,0,-1.2,-.3);}}},
 {t:A[2]+3.2,mode:'sore',loc:'H',c:CH,k:KH([6.6,5.5,-.4],[6.4,5.4,-.8],[4.6,4.75,-5.2],[4.6,4.75,-5.2],40),f:t=>{RR.P.rotation.y=1.1;
   H3(KAKAK,4.6,-5.2,arah(4.6,-5.2,2.6,-2.8),'senyum');napas(KAKAK,t,1);LAIN(KAKAK,t,'senyum');H3(ROWAN,2.6,-2.8,arah(2.6,-2.8,4.6,-5.2),'tegang');}},
 /* 3 · seminggu kemudian ia hilang; Rowan mendatangi keluarga relawan */
 {t:A[3],mode:'sore',loc:'H',c:CH,k:KH([5.6,5.8,6.2],[5,5.5,5.6],[-1.4,3.6,1.2],[-1.6,3.6,1.2],48),f:t=>{rowanDuduk(HB,H3,'tegang');napas(ROWAN,t,0);ROWAN.L.rotation.y=-.25;}},
 {t:A[3]+2.1,mode:'sore',loc:'K',c:CK,k:KK([-17,5,2.2],[-26,5,2.2],[-9,4,9],[-19,4,9],46),f:(t,u)=>{K3(ROWAN,lerp(-9,-20,u),9,-Math.PI/2,'tegang');langkah(ROWAN,t*3.2,.4);busDi(-200);}},
 {t:A[3]+4.2,mode:'sore',loc:'K',c:CK,k:KK([-22.4,5.6,11.6],[-22.8,5.5,11.9],[-30,4.4,12.9],[-30,4.4,12.9],50),f:t=>{busDi(-200);K3(ROWAN,-30,12,0,'tegang');
   const k=Math.max(0,Math.sin((t-A[3]-4.3)*9));kasi(ROWAN,1,-2.0+.35*k,-.6);}},
 /* 4 · keluarga masih menerima surat & foto; ada yang salah */
 {t:A[4],mode:'siang',loc:'F',c:CF,k:KF([.4,7.6,15.5],[0,7.3,14.6],[0,3.6,.8],[0,3.6,.8],54),f:t=>{RK.DEPAN.visible=false;F3(NENEK,2.9,1,-Math.PI/2,'senyum');duduk(NENEK,FB[1]+1.5);napas(NENEK,t,1);
   F3(ROWAN,-2.9,1,Math.PI/2,'netral');duduk(ROWAN,FB[1]+1.5);napas(ROWAN,t,0);LKEL.l.intensity=1.3;}},
 {t:A[4]+1.9,mode:'siang',loc:'F',c:CF,k:KF([.4,8.4,3.8],[.2,7.6,3.2],[0,2.6,1],[0,2.6,.9],46),f:t=>{F3(NENEK,2.9,1,-Math.PI/2,'senyum');duduk(NENEK,FB[1]+1.5);F3(ROWAN,-2.9,1,Math.PI/2,'netral');duduk(ROWAN,FB[1]+1.5);LKEL.l.intensity=1.3;}},
 {t:A[4]+3.55,mode:'siang',loc:'F',c:CF,k:KF([1.4,5.3,3.6],[1.1,5.2,3.2],[-2.9,4.7,1],[-2.9,4.7,1],42),f:t=>{F3(NENEK,2.9,1,-Math.PI/2,'netral');duduk(NENEK,FB[1]+1.5);
   F3(ROWAN,-2.9,1,Math.PI/2,'tegang');duduk(ROWAN,FB[1]+1.5);napas(ROWAN,t,0);kasi(ROWAN,0,-1.3,-.5);kasi(ROWAN,1,-1.3,-.5);ROWAN.L.rotation.x=.18;LKEL.l.intensity=1.3;}},
 /* 5 · foto: kota kita, dengan gedung yang tak pernah ada (menara & kubah) — lalu kota asli tanpa keduanya */
 {t:A[5],mode:'siang',loc:'A',c:CA,foto:true,k:KA([30,40,40],[29,40,38],[-6,22,-70],[-6,22,-70],52),f:t=>{runtuh(0);}},
 {t:A[5]+1.8,mode:'siang',loc:'K',c:CK,k:KK([30,40,40],[29,40,38],[-6,22,-70],[-6,22,-70],52),f:t=>{busDi(-200);}},
 /* 6 · surat berhenti pada tanggal bencana yang diramalkan tapi tak terjadi */
 {t:A[6],mode:'siang',loc:'F',c:CF,k:KF([2.4,5.8,-3.6],[2.7,5.7,-3.4],[7.4,4.6,.6],[7.4,4.6,.5],60),f:t=>{F3(ROWAN,6.6,1.8,2.38,'tegang');napas(ROWAN,t,0);LKEL.l.intensity=1.3;}},
 {t:A[6]+2.7,mode:'siang',loc:'F',c:CF,k:KF([1.2,5.3,2.4],[1.2,5.2,-3.2],[8.8,5.3,2.4],[8.8,5.1,-3.2],50),f:t=>{LKEL.l.intensity=1.6;}},
 /* 7 · menghadapi pejabat; ia membuka kebenaran */
 {t:A[7],mode:'siang',loc:'O',c:CO,k:KO([-7.4,6,4.6],[-7,5.8,4.2],[0,3.8,-2],[0,3.8,-2],52),f:t=>{O3(PEJABAT,0,-4.5,0,t>A[7]+.4?'tegang':'netral');duduk(PEJABAT,OB[1]+1.55);napas(PEJABAT,t,2);
   O3(ROWAN,.6,.4,Math.PI,'tegang');const s=ease(cl((t-A[7]-.1)/.3));kasi(ROWAN,0,-.6-1.0*s,-.2);kasi(ROWAN,1,-.6-1.0*s,-.2);ROWAN.B.rotation.x=.15*s;LKAN.l.intensity=1.5;}},
 {t:A[7]+2.7,mode:'siang',loc:'O',c:CO,k:KO([-2.6,5.4,.3],[-2.4,5.3,0],[0,4.8,-4.5],[0,4.8,-4.5],42),f:t=>{O3(PEJABAT,0,-4.5,0,'tegang');duduk(PEJABAT,OB[1]+1.55);kasi(PEJABAT,0,-1.1,-.3);kasi(PEJABAT,1,-1.1,-.3);
   PEJABAT.L.rotation.x=.1;LKAN.l.intensity=lerp(1.5,.7,cl((t-A[7]-2.7)/2));}},
 /* 8 · tiap relawan menciptakan kota salinan; bencana dialihkan ke sana */
 {t:A[8],mode:'gelap',loc:'V',c:CV,k:KV([0,6,24],[6,7,21],[0,0,-8],[0,0,-10],55),f:t=>{pulau(t,-1,0,false);}},
 {t:A[8]+3.3,mode:'gelap',loc:'V',c:CV,k:KV([16,11,22],[13,10,20],[-6,3,-6],[-11,3,-8],55),f:(t,u)=>{const d=PULAU[1].userData,m=ease(cl(u/.55));BADAI.visible=true;
   BADAI.position.set(lerp(0,d.x,m),lerp(9,d.y+4,m),lerp(0,d.z,m));BADAI.scale.setScalar(1+.15*Math.sin(t*9));LBADAI.intensity=4;pulau(t,1,cl((u-.5)/.3),false);GOY.k=u>.55?.12:0;}},
 /* 9 · kakak tahu semuanya; gempa datang; tak ada kota salinan tersisa */
 {t:A[9],mode:'sore',loc:'K',c:CK,k:KK([5.2,5.4,-8.8],[5.6,5.3,-8.2],[8,4.6,-1.4],[8,4.6,-1.4],44),f:t=>{busDi(14);K3(KAKAK,8,-1.4,Math.PI-.25,'senyum');napas(KAKAK,t,1);}},
 {t:A[9]+2.0,mode:'siang',loc:'O',c:CO,k:KO([4.6,6.5,-2.4],[4.6,5.1,-2.6],[4.6,6.6,-6.8],[4.6,4.1,-6.8],46),f:t=>{O3(PEJABAT,0,-4.5,0,'tegang');duduk(PEJABAT,OB[1]+1.55);LKAN.l.intensity=.9;}},
 {t:A[9]+4.4,mode:'gelap',loc:'V',c:CV,k:KV([0,6,21],[0,5,17],[0,1,-4],[0,1.5,-4],55),f:t=>{pulau(t,-1,0,true);BADAI.visible=true;BADAI.position.set(5,6,-5);BADAI.scale.setScalar(2.2+.2*Math.sin(t*6));LBADAI.intensity=6;}},
 /* 10 · malam itu jendela bergetar sesaat, lalu semuanya berhenti */
 {t:A[10],mode:'malam',loc:'H',c:CH,k:KH([3,6,6.2],[2.7,5.9,5.8],[-3.6,4.4,-2],[-3.6,4.4,-2],56),f:t=>{rowanDuduk(HB,H3,'kaget');LRUM.l.intensity=1.4;const g=t>A[10]+1.4&&t<A[10]+3.2?Math.sin(Math.PI*(t-A[10]-1.4)/1.8):0;
   RR.J.position.x=-4.5+.06*g*Math.sin(t*61);RR.J.userData.kaca.forEach((k,i)=>k.position.z=.05+.04*g*Math.sin(t*47+i));LRUM.k.rotation.z=.12*g*Math.sin(t*9);GOY.k=.1*g;ROWAN.L.rotation.y=.8*cl((t-A[10]-1.5)/.4);}},
 {t:A[10]+3.2,mode:'malam',loc:'H',c:CH,k:KH([-2.3,5.4,-1.1],[-2.5,5.4,-1.8],[-4.5,5.2,-7],[-4.5,5.2,-7],46),f:t=>{LRUM.l.intensity=1.4;}},
 /* 11 · pagi: foto terakhir; di baliknya tulisan tangan */
 {t:A[11],mode:'pagi',loc:'H',c:CH,k:KH([3.8,5.6,4.8],[3.3,5.4,4.3],[-1.5,3.6,1.2],[-1.5,3.6,1.2],46),f:t=>{AMPLOP.visible=true;rowanDuduk(HB,H3,'netral');napas(ROWAN,t,0);kasi(ROWAN,0,-1.2,-.5);kasi(ROWAN,1,-1.2,-.5);ROWAN.L.rotation.x=.25;LRUM.l.intensity=.8;}},
 {t:A[11]+2.0,mode:'pagi',loc:'A',c:CA,foto:true,k:KA([30,4.6,-6],[30,4.6,-5.4],[30,3.3,11.6],[30,3.4,11.6],50),f:t=>{runtuh(0);sarapan(t,true);}},
 {t:A[11]+3.0,mode:'pagi',loc:'H',c:CH,k:KH([.5,8.4,4.6],[.5,7.8,4],[.5,2.6,1.5],[.5,2.6,1.4],42),f:t=>{BALIK.visible=true;LRUM.l.intensity=.8;}},
 /* 12 · ia tak hanya mengorbankan dirinya: ia mengorbankan seluruh kota */
 {t:A[12],mode:'pagi',loc:'A',c:CA,k:KA([44,7.4,-3],[42,6.8,-1.6],[30,3.6,11.6],[30,3.6,11.6],52),f:t=>{runtuh(0);sarapan(t,false);}},
 {t:A[12]+1.5,mode:'pagi',loc:'A',c:CA,k:KA([30,5.4,-6],[30,5.4,-4.8],[30,4.4,11.6],[30,6,11.6],52),f:(t,u)=>{const q=.45*cl((t-A[12]-1.6)/2.6);runtuh(q);debu(q,t);GOY.k=.38;
   [[KAKAK,27.6,Math.PI-.6],[ROWAN2,32.4,Math.PI+.6]].forEach(([tk,x,ry],i)=>{A3(tk,x,11.6,ry,'kaget');kasi(tk,0,-2.6,-.2);kasi(tk,1,-2.6,-.2);tk.B.rotation.z=.05*Math.sin(t*30+i);});SARAPAN.rotation.z=.05*Math.sin(t*40);}},
 {t:A[12]+4.1,mode:'pagi',loc:'A',c:CA,k:KA([66,48,66],[60,42,60],[0,12,-40],[0,8,-40],52),f:(t,u)=>{const q=lerp(.45,1,u);runtuh(q);debu(q,t);GOY.k=.25;}},
 /* 13 · tak ada yang datang menolong; di dunia kita gempa itu tak pernah terjadi */
 {t:A[13],mode:'debu',loc:'A',c:CA,k:KA([38,5.4,-2],[37,5,-1],[29.4,2.6,9.2],[29.4,2.6,9.2],50),f:t=>{runtuh(1);debu(1,t);SARAPAN.rotation.set(0,0,.45);SARAPAN.position.y=-.4;
   A3(KAKAK,28.4,9.4,Math.PI*.8,'tegang');duduk(KAKAK,AB[1]+.5);A3(ROWAN2,30.4,9.0,Math.PI*.9,'tegang');duduk(ROWAN2,AB[1]+.5);ROWAN2.L.rotation.x=.35;}},
 {t:A[13]+2.15,mode:'pagi',loc:'K',c:CK,k:KK([42,7,4],[36,7,4],[0,6,-10],[0,6,-10],56),f:t=>{busDi(-200);warga(t,5,true);}},
 {t:TH,mode:'pagi',loc:'K',hitam:true,c:CK,k:KK([36,7,4],[36,7,4],[0,6,-10],[0,6,-10],56),f:t=>{}},
];
/* meja sarapan di kota alternatif: kakak & Rowan lain duduk berhadapan, menoleh ke kamera saat difoto */
function sarapan(t,foto){A3(KAKAK,27.4,11.6,Math.PI/2,'senyum');duduk(KAKAK,AB[1]+1.52);A3(ROWAN2,32.6,11.6,-Math.PI/2,'senyum');duduk(ROWAN2,AB[1]+1.52);
  if(foto){KAKAK.L.rotation.y=.85;ROWAN2.L.rotation.y=-.85;kasi(KAKAK,1,-2.7,-.3);}else{kasi(KAKAK,0,-1.1+.2*Math.sin(t*3),-.8);kasi(ROWAN2,1,-1.1+.2*Math.sin(t*3+1),-.8);napas(KAKAK,t,1);}}
BIDIKAN.forEach(S=>{S.k9=S.k;});
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
const WLUAR={siang:'#9ccbf0',sore:'#f0a070',malam:'#0d1530',pagi:'#ffe2b0',senja:'#7a5a8a',gelap:'#05050a',debu:'#a8775a'};
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  busDi(14);RR.P.rotation.y=0;RR.J.position.x=-4.5;RR.J.userData.kaca.forEach(k=>k.position.z=.05);LRUM.k.rotation.z=0;[LRUM,LKEL,LKAN].forEach(o=>o.l.intensity=0);
  BADAI.visible=false;LBADAI.intensity=0;AMPLOP.visible=false;BALIK.visible=false;[RR,RK,RO].forEach(R=>R.DEPAN.visible=true);SARAPAN.rotation.set(0,0,0);SARAPAN.position.y=0;debu(0,t);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  KOTA.visible=S.loc==='K';ALT.visible=S.loc==='A';RMH.visible=S.loc==='H';KEL.visible=S.loc==='F';KAN.visible=S.loc==='O';VOID.visible=S.loc==='V';lampu(null,t);
  [RR,RK,RO].forEach(R=>jLuar(R,WLUAR[S.mode]||'#9ccbf0'));
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);FOTO.style.opacity=S.foto?1:0;HITAM.style.opacity=S.hitam?1:0;}

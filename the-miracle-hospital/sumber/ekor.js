/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/[.,!?]+$/,'').replace(/["“”]/g,'').replace(/[.,!?]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=/^(cancer|cured|collapsed|basement|bodies|screaming|die|dead|twelve|conscious|again|cost)$/i.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

const CE=[[EB[0],4,EB[2]+14],30,[90,500]],CR=[[RB[0],3,RB[2]],12,[60,300]],CC=[[CB[0],3,CB[2]],20,[60,300]],CW=[[BB[0],3,BB[2]-10],20,[6,58]],CM=[[MB[0],3,MB[2]],12,[60,300]];
const ez=(a,b,u)=>lerp(a,b,ease(cl(u)));
const LAIN=(tk,t,ek)=>mulut(tk,t,'lain',ek);
const E3=(tk,x,z,ry,ek)=>taruh(tk,EB[0]+x,EB[1],EB[2]+z,ry,ek),R3=(tk,x,z,ry,ek)=>taruh(tk,RB[0]+x,RB[1],RB[2]+z,ry,ek),C3=(tk,x,z,ry,ek)=>taruh(tk,CB[0]+x,CB[1],CB[2]+z,ry,ek),
  W3=(tk,x,z,ry,ek)=>taruh(tk,BB[0]+x,BB[1],BB[2]+z,ry,ek),M3=(tk,x,z,ry,ek)=>taruh(tk,MB[0]+x,MB[1],MB[2]+z,ry,ek);
/* halaman: kerumunan menghadap +z (ke arah Rowan), papan naik-turun */
const POSK=KERUMUNAN.map((_,i)=>[-11.5+(i%6)*4.6+(hash(i*3.1)-.5)*1.4,7.2+Math.floor(i/6)*3.6+(hash(i*5.3)-.5)*1.2]);
function kerumunan(t,ek='tegang',lihat){KERUMUNAN.forEach((tk,i)=>{const [x,z]=POSK[i];E3(tk,x,z,lihat?Math.atan2(lihat[0]-x,lihat[1]-z)*.6:0,ek);napas(tk,t,i);
  const b=Math.max(0,Math.sin(t*5+i*1.7));kasi(tk,0,-2.9+.25*b,0);kasi(tk,1,-2.9+.25*b,0);
  const p=PAPAN[i];p.visible=true;p.position.set(EB[0]+x,EB[1]+8.6+.25*b,EB[2]+z+.1);p.rotation.set(0,tk.T.rotation.y,0);});}
const PX=2.2,PZ=13.6;
function papanPr(t,naik){const p=PAPAN[PAPAN.length-1];p.visible=true;const b=naik?Math.max(0,Math.sin(t*7)):0;p.position.set(EB[0]+PX,EB[1]+8.6+.35*b,EB[2]+PZ+.1);p.rotation.set(0,0,0);kasi(PROTES,0,-2.9+.3*b,0);kasi(PROTES,1,-2.9+.3*b,0);}
/* kursi roda + ibu + Rowan mendorong (menghadap -z) */
function rombongan(z,t,jalan,ekR='tegang',ekI='napas'){kursiRoda(0,z,Math.PI);E3(IBU,0,z+.25,Math.PI,ekI);duduk(IBU,EB[1]+2.15);E3(ROWAN,0,z+3.1,Math.PI,ekR);
  if(jalan)langkah(ROWAN,t*3.2,.3);else napas(ROWAN,t,0);kasi(ROWAN,0,-1.35,-.15);kasi(ROWAN,1,-1.35,-.15);}
/* ruang bawah tanah: mayat di ranjang; slot i -> (s,z); PROTES_M di slot 2 (kiri, z=-8) */
const SLOT_M=[0,1,3,4,5,6,7,9];
function ruangMayat(t,tegang){SLOT_M.forEach((si,j)=>{const {s,z}=SLOT[si],tk=MAYAT[j];baring(tk,BB,s*4.4,z,-s*Math.PI/2,j%3?'tegang':'teriak');
  if(tegang){tk.lengan[j%2].rotation.x=-.25*Math.abs(Math.sin(t*9+j));tk.L.rotation.y=.12*Math.sin(t*7+j*2);}});
  const p=SLOT[2];baring(PROTES_M,BB,p.s*4.4,p.z,-p.s*Math.PI/2,'tegang');PROTES_M.L.rotation.y=.06*Math.sin(t*5);}
function denyut(t,k){LBAW.forEach((l,i)=>l.intensity=l.userData.i*(1+k*.5*Math.sin(t*6+i)));KABEL_N.color.copy(C('#3a0d0d')).lerp(C('#ff2020'),k*(.5+.5*Math.sin(t*10)));}

const BIDIKAN=[
 /* 1 · rumah sakit ajaib; ibu sakit, dibawa ke sana */
 {t:0,mode:'siang',loc:'E',c:CE,k:KE([-6,3,64],[-3,7,50],[0,9,0],[0,12,0],50),f:t=>{LCUR.intensity=1.2;}},
 {t:A[1]+3.45,mode:'siang',loc:'E',c:CE,k:KE([8,5,30],[7,5,27],[0,3.8,44],[0,3.8,38],46),f:(t,u)=>{rombongan(ez(47,40,u),t,true,'tegang','napas');}},
 /* 2 · ratusan pemrotes; "Your miracle is our suffering!" */
 {t:A[2],mode:'siang',loc:'E',c:CE,k:KE([-17,12,38],[-15,11,34],[0,4,14],[0,4,14],50),f:(t,u)=>{rombongan(ez(30,25,u),t,u<.9);kerumunan(t,'tegang');E3(PROTES,PX,PZ,0,'tegang');papanPr(t,false);}},
 {t:A[2]+2.9,mode:'siang',loc:'E',c:CE,k:KE([PX+2.4,5.6,PZ+8.5],[PX+1.8,5.4,PZ+7.4],[PX,4.6,PZ],[PX,4.7,PZ],44),f:t=>{kerumunan(t,'tegang');E3(PROTES,PX,PZ,0,'tegang');LAIN(PROTES,t,'teriak');papanPr(t,true);}},
 /* 3 · Rowan membenci mereka; ibu sembuh */
 {t:A[3],mode:'siang',loc:'E',c:CE,k:KE([-1.2,5.5,19.4],[-1.5,5.4,20],[-2.6,4.7,24.8],[-2.6,4.7,24.8],40),f:t=>{rombongan(24.4,t,false,'tegang','napas');E3(ROWAN,-2.6,24.8,Math.PI,'tegang');napas(ROWAN,t,0);}},
 {t:A[3]+2.6,mode:'siang',loc:'R',c:CR,k:KR([6.6,4.9,-3.4],[6.1,4.8,-3.1],[-.4,2.9,-1.3],[-.4,2.9,-1.3],50),f:(t,u)=>{const sem=t>A[3]+4.7;baring(IBU,RB,0,2.9,0,sem?'senyum':'napas');if(sem){kasi(IBU,1,-.9*cl((t-A[3]-4.7)/.5));IBU.L.rotation.x=0;}
   R3(DOKTER,-3.4,-.6,Math.PI/2,'netral');napas(DOKTER,t,1);const g=sem?Math.max(0,1-(t-A[3]-4.7)/.8):.6+.4*Math.sin(t*12);LHIJ.intensity=3.5*g;BUSUR.material.color.copy(C('#1d3a2c')).lerp(C('#62ffb0'),g);
   LAYAR.material.color.copy(C(sem?'#1f8a4a':'#0c2a1c'));}},
 /* 4 · seorang pemrotes ambruk; laporan medis */
 {t:A[4],mode:'siang',loc:'E',c:CE,k:KE([10,7,27],[9,6.4,25],[PX,3.4,PZ],[PX,2.4,PZ],46),f:t=>{const tc=A[4]+2.65,j=ease(cl((t-tc)/.45));kerumunan(t,t>tc?'kaget':'tegang',t>tc?[PX,PZ]:null);
   E3(PROTES,PX,PZ,0,t>tc+.1?'napas':'tegang');PROTES.T.rotation.order='XYZ';PROTES.T.rotation.x=-Math.PI/2*j;PROTES.T.position.y=EB[1]+.5*j;if(t<tc)papanPr(t,true);
   if(t>tc){KERUMUNAN.forEach((tk,i)=>{PAPAN[i].visible=false;kasi(tk,0,-.4);kasi(tk,1,-.4);});}}},
 {t:A[4]+3.45,mode:'siang',loc:'E',c:CE,k:KE([PX+.1,4.7,PZ+5.9],[PX+.05,4.7,PZ+5.3],[PX,4.6,PZ+3.2],[PX,4.6,PZ+3.2],40),f:t=>{kerumunan(t,'kaget',[PX,PZ]);KERUMUNAN.forEach((tk,i)=>PAPAN[i].visible=false);
   LAPORAN.visible=true;LAPORAN.position.set(EB[0]+PX,EB[1]+4.6,EB[2]+PZ+3.2);LAPORAN.rotation.set(-.08,.0,.03*Math.sin(t*2));}},
 /* 5 · mengikuti dokter ke ruang bawah tanah */
 {t:A[5],mode:'malam',loc:'C',c:CC,k:KC([-11.4,5.2,3.0],[-11.8,5.2,2.9],[-16,4.5,1],[-16,4.5,1],44),f:(t,u)=>{C3(ROWAN,-16,1,Math.PI/2,'tegang');napas(ROWAN,t,0);C3(DOKTER,lerp(-6,4,u),-.4,Math.PI/2,'netral');langkah(DOKTER,t*3,.3);}},
 {t:A[5]+3.3,mode:'malam',loc:'C',c:CC,k:KC([-3,5.8,3.3],[0,5.6,3.3],[7,4,-2],[8,4,-2],54),f:(t,u)=>{const o=ease(cl((t-A[5]-3.3)/.6));PB1.rotation.y=1.3*o;
   if(t<A[5]+4.4){C3(DOKTER,ez(11.6,12,cl((t-A[5]-3.6)/.8)),ez(-1,-4.6,cl((t-A[5]-3.6)/.8)),Math.PI,'netral');langkah(DOKTER,t*3,.3);}
   C3(ROWAN,ez(-4,6,u),.8,Math.PI/2,'tegang');langkah(ROWAN,t*2.2,.2);}},
 /* 6 · ratusan tubuh; menjerit; memohon mati */
 {t:A[6],mode:'gelap',loc:'W',c:CW,k:KW([0,5.4,5],[0,5.1,1],[0,3.4,-30],[0,3.3,-32],50),f:t=>{ruangMayat(t,false);denyut(t,.2);}},
 {t:A[6]+3.35,mode:'gelap',loc:'W',c:CW,k:KW([2.6,5.4,1.6],[2.9,5.3,1.1],[7.2,4.6,-2],[7.2,4.6,-2],44),f:t=>{ruangMayat(t,true);const m=MAYAT[1];W3(m,7.1,-2,-Math.PI/2,'teriak');m.T.rotation.order='XYZ';duduk(m,BB[1]+2.1);
   kasi(m,0,-2.4+.3*Math.sin(t*20),-.4);kasi(m,1,-2.4+.3*Math.sin(t*23),-.4);GOY.k=.18;denyut(t,.4);}},
 {t:A[6]+4.85,mode:'gelap',loc:'W',c:CW,k:KW([.4,5,-13.4],[.7,5,-13],[6.6,3.4,-8],[6.6,3.4,-8],54),f:t=>{ruangMayat(t,false);const m=MAYAT[2];m.lengan[0].rotation.x=-1.6-.25*Math.sin(t*3);m.lengan[0].rotation.z=.4;m.L.rotation.y=-.5;eks(m,'tegang');
   denyut(t,.3);}},
 /* 7 · mengenali pemrotes; akta kematian 12 tahun lalu */
 {t:A[7],mode:'gelap',loc:'W',c:CW,k:KW([-5.4,5.2,-4.4],[-5.1,5.2,-4.7],[-1,4.7,-6.2],[-1,4.7,-6.2],42),f:t=>{ruangMayat(t,false);W3(ROWAN,-1,-6.4,-Math.PI/2-.2,'kaget');napas(ROWAN,t,0);denyut(t,.2);}},
 {t:A[7]+.85,mode:'gelap',loc:'W',c:CW,k:KW([-5.6,6.4,-5.4],[-6,6.1,-5.8],[-9.3,2.8,-8],[-9.3,2.8,-8],46),f:t=>{ruangMayat(t,false);denyut(t,.2);}},
 {t:A[7]+2.2,mode:'gelap',loc:'W',c:CW,k:KW([-1.2,3.1,-8],[-1.9,3.05,-8],[-3.95,3,-8],[-3.95,3,-8],40),f:t=>{ruangMayat(t,false);denyut(t,.2);}},
 /* 8 · memahami */
 {t:A[8],mode:'gelap',loc:'W',c:CW,k:KW([-4.8,5.1,-4.8],[-4.2,5,-5.2],[-1,4.7,-6.2],[-1,4.7,-6.2],40),f:t=>{ruangMayat(t,false);W3(ROWAN,-1,-6.4,-Math.PI/2-.2,'melongo');napas(ROWAN,t,0);denyut(t,.3);}},
 {t:A[8]+1.6,mode:'gelap',loc:'W',c:CW,k:KW([0,7.6,6],[0,7.4,2],[0,1,-30],[0,1,-34],56),f:t=>{ruangMayat(t,true);denyut(t,.5);}},
 /* 9 · orang mati tetap sadar, menanggung tiap penyakit, tak bisa mati lagi */
 {t:A[9],mode:'gelap',loc:'W',c:CW,k:KW([-6.4,6.6,-6.4],[-6.8,6.3,-7],[-9.3,2.8,-8],[-9.3,2.8,-8],44),f:t=>{ruangMayat(t,true);GOY.k=.08;denyut(t,.5);}},
 {t:A[9]+2.1,mode:'gelap',loc:'W',c:CW,k:KW([-2.6,2.4,5],[-2.8,2.6,-1],[-7,3,-30],[-7,3,-34],50),f:t=>{ruangMayat(t,true);denyut(t,1);}},
 {t:A[9]+5.2,mode:'gelap',loc:'W',c:CW,k:KW([-7,6.2,-7.2],[-7.4,5.8,-7.6],[-9.3,2.8,-8],[-9.3,2.8,-8],40),f:t=>{ruangMayat(t,true);eks(PROTES_M,'teriak');PROTES_M.B.rotation.y=.06*Math.sin(t*40);GOY.k=.3;denyut(t,1);}},
 /* 10 · pagi: ibu sehat, Rowan menangis */
 {t:A[10],mode:'pagi',loc:'M',c:CM,k:KM([-.4,6.4,10.6],[-.2,6.2,9.8],[-.8,3.4,-.4],[-.8,3.4,-.4],52),f:t=>{M3(IBU,.7,-1.2,-Math.PI/2,'senyum');duduk(IBU,MB[1]+1.95);napas(IBU,t,1);
   M3(ROWAN,-2.6,1.2,Math.PI/2,'napas');duduk(ROWAN,MB[1]+1.8);menangis(t,true);}},
 {t:A[10]+3.1,mode:'pagi',loc:'M',c:CM,k:KM([1.6,4.9,3.4],[1.2,4.8,3.0],[-2.6,4.2,1.2],[-2.6,4.2,1.2],40),f:t=>{M3(ROWAN,-2.6,1.2,Math.PI/2,'napas');duduk(ROWAN,MB[1]+1.8);napas(ROWAN,t,0);menangis(t,true);
   M3(IBU,.7,-1.2,-Math.PI/2,'senyum');duduk(IBU,MB[1]+1.95);}},
 {t:TH,mode:'pagi',loc:'M',hitam:true,c:CM,k:KM([1.6,4.9,3.4],[1.2,4.8,3.0],[-2.6,4.2,1.2],[-2.6,4.2,1.2],40),f:t=>{}},
];
BIDIKAN.forEach(S=>{S.k9=S.k;});
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  KR_.visible=false;PAPAN.forEach(p=>p.visible=false);LAPORAN.visible=false;menangis(t,false);LCUR.intensity=0;PB1.rotation.y=0;LHIJ.intensity=0;denyut(t,0);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  EXT.visible=S.loc==='E';RAW.visible=S.loc==='R';KOR.visible=S.loc==='C';BAW.visible=S.loc==='W';KMR.visible=S.loc==='M';lampu(null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

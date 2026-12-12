/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(morgue|bodies|body|identical|alive|earthquake|belonged|consciousness|truth|destroyed|erasing|ours|breakfast|survived|took|mirror|stealing|life|never)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

const CM=[[MB0[0],3,MB0[2]],14,[60,300]],CR=[[RB0[0],3,RB0[2]],14,[40,200]],CO=[[OB0[0],4,OB0[2]],40,[160,560]],CKT=[[KB0[0],4,KB0[2]],40,[160,560]],CV=[[VB0[0],0,VB0[2]],20,[40,200]],CC=[[CB0[0],3,CB0[2]],10,[40,200]];
const ez=(a,b,u)=>lerp(a,b,ease(cl(u)));
const pada=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const M3=pada(MB0),R3=pada(RB0),K3=pada(KB0),V3=pada(VB0),C3=pada(CB0);
const arah=(x0,z0,x1,z1)=>Math.atan2(x1-x0,z1-z0);
/* bola cahaya jingga di kota (kesadaran yang masuk ke tubuh Rowan lain) */
const BOLAK=BOLA[0].clone();KOTA.add(BOLAK);BOLAK.visible=false;
const _v=new THREE.Vector3();
/* jenazah di baki laci baris tengah (kolom 1..4) */
function jenazah(ids){JENAZAH.forEach(([tk,i])=>{if(ids.includes(i))baringLaci(tk,laci(i+1,1));});}
function bukaSemua(){LACI.forEach(L=>{if(L.r<2)bukaLaci(L,1,1);else bukaLaci(L,1,0);});jenazah([0,1,2,3]);}
/* warga lalu-lalang di trotoar utara */
function warga(t,n=4){WARGA.slice(0,n).forEach((tk,i)=>{const v=(i%2?1:-1)*(1.6+.3*i),x=((-40+i*19+v*t)%90+90)%90-45;K3(tk,x,-9+(i%2)*1.2,v>0?Math.PI/2:-Math.PI/2,'senyum');langkah(tk,t*3+i,.35);});}
/* senter: lampu sorot dari tangan Rowan ke titik sasaran (koordinat lokal ARSIP) */
function senter(tx,ty,tz,kuat=4){ROWAN.T.updateMatrixWorld(true);ROWAN.lengan[0].tangan.getWorldPosition(_v);LSENTER.visible=true;LSENTER.position.copy(_v);LSENTER.rotation.set(Math.PI/2,0,0);
  ARSIP.worldToLocal(_v);SENTER.position.copy(_v);SENTER.target.position.set(tx,ty,tz);SENTER.intensity=kuat;}
/* meja sarapan di KOTA: kakak & Rowan lain duduk berhadapan; foto = menoleh ke kamera */
function sarapan(t,foto){K3(KAKAK,27.4,11.6,Math.PI/2,'senyum');duduk(KAKAK,KB0[1]+1.52);K3(ROWAN2,32.6,11.6,-Math.PI/2,'senyum');duduk(ROWAN2,KB0[1]+1.52);
  if(foto){KAKAK.L.rotation.y=.85;ROWAN2.L.rotation.y=-.85;kasi(KAKAK,1,-2.7,-.3);}else{kasi(KAKAK,0,-1.1+.2*Math.sin(t*3),-.8);kasi(ROWAN2,1,-1.1+.2*Math.sin(t*3+1),-.8);napas(KAKAK,t,1);}}
/* relawan membawa kardus */
function bawa(tk,t,i){langkah(tk,t*3.2+i,.35);kasi(tk,0,-1.25,-.5);kasi(tk,1,-1.25,-.5);tk.kardus.visible=true;}

const BIDIKAN=[
 /* 1 · tiap minggu puluhan jenazah tanpa identitas tiba; beberapa identik dengan orang yang masih hidup */
 {t:0,mode:'dingin',loc:'M',c:CM,k:KM([5,8.6,15],[3.6,8,12.6],[0,3.8,-4],[-.6,3.6,-4],55),f:(t,u)=>{MDEPAN.visible=false;
   const x=ez(-10,-3,u*1.1);BRANKAR.position.set(x,0,2.4);BRANKAR.rotation.y=Math.PI/2;
   PETUGAS.forEach((tk,i)=>{M3(tk,x-4.2-i*1.6,2.4+(i?-1.2:1.2),Math.PI/2,'netral');langkah(tk,t*3+i,.3);kasi(tk,0,-1.3,-.2);kasi(tk,1,-1.3,-.2);});
   M3(ROWAN,3.4,-1.2,-.35,'netral');napas(ROWAN,t,0);kasi(ROWAN,0,-1.1,-.9);}},
 {t:A[1]+4.4,mode:'dingin',loc:'M',c:CM,k:KM([-.2,8.9,-3.4],[-.4,8.8,-3.8],[-1.5,3.6,-6.8],[-1.5,3.6,-6.8],56),f:t=>{bukaLaci(laci(2,1),1,1);jenazah([1]);
   M3(ROWAN,-4.2,-4.4,Math.PI/2,'tegang');napas(ROWAN,t,0);}},
 {t:A[1]+6.2,mode:'siang',loc:'K',c:CKT,k:KK([-25,5.4,3.6],[-24.4,5.3,3.2],[-30,4,-9],[-28.6,4,-9],48),f:(t,u)=>{K3(WHIDUP,lerp(-33,-28,u),-9,Math.PI/2+.25,'senyum');langkah(WHIDUP,t*3,.35);warga(t,3);}},
 /* 2 · kukira mereka dari kota-kota alternatif yang menerima bencana kami */
 {t:A[2],mode:'dingin',loc:'M',c:CM,k:KM([2.2,7.2,-2.2],[2.0,7.0,-2.8],[-3.6,4.4,-4.8],[-3.6,4.4,-4.8],50),f:t=>{bukaLaci(laci(2,1),1,1);jenazah([1]);
   M3(ROWAN,-4.2,-4.8,Math.PI/2+.15,'tegang');napas(ROWAN,t,0);kasi(ROWAN,1,-2.3,-1.9);}},
 {t:A[2]+2.0,mode:'dingin',loc:'M',c:CM,k:KM([-1.1,2.7,1.8],[-1.3,2.6,1.2],[-1.5,2.3,-1.7],[-1.5,2.3,-1.7],40),f:t=>{bukaLaci(laci(2,1),1,1);jenazah([1]);}},
 /* 3 · lalu kutemukan jenazahku sendiri; sebab kematian: gempa */
 {t:A[3],mode:'dingin',loc:'M',c:CM,k:KM([6,6.6,5],[5.4,6.4,4.4],[1,3.8,-4],[1,3.8,-3.4],50),f:(t,u)=>{const L=laci(3,1);bukaLaci(L,u/.3,(u-.25)/.75);jenazah([2]);
   M3(ROWAN,-.9,-3.2,Math.PI/2,'tegang');kasi(ROWAN,0,-1.3,-.3);kasi(ROWAN,1,-1.3,-.3);ROWAN.B.rotation.x=.06;}},
 {t:A[3]+1.5,mode:'dingin',loc:'M',c:CM,k:KM([2.9,8.9,-3.0],[2.7,8.8,-3.5],[1.5,3.6,-6.8],[1.5,3.6,-6.8],58),f:t=>{bukaLaci(laci(3,1),1,1);jenazah([2]);
   M3(ROWAN,-.9,-4.2,Math.PI/2+.3,'kaget');ROWAN.B.rotation.x=-.05;kasi(ROWAN,0,-.4,-.6);kasi(ROWAN,1,-.4,-.6);}},
 {t:A[3]+2.45,mode:'dingin',loc:'M',c:CM,k:KM([1.7,2.7,1.5],[1.6,2.55,1.0],[1.5,2.25,-1.7],[1.5,2.25,-1.7],40),f:t=>{bukaLaci(laci(3,1),1,1);jenazah([2]);}},
 /* 4 · kukira ia Rowan lain yang ditemui kakak sebelum bencana — sampai kuperiksa barangnya */
 {t:A[4],mode:'pagi',loc:'K',c:CKT,foto:true,k:KK([30,4.6,-6],[30,4.6,-5.4],[30,3.3,11.6],[30,3.4,11.6],50),f:t=>{sarapan(t,true);}},
 {t:A[4]+3.9,mode:'dingin',loc:'M',c:CM,k:KM([4.6,7.4,8.6],[5,7.2,7.8],[8.4,3.8,-.6],[8.4,3.8,-.6],50),f:t=>{MDEPAN.visible=false;bukaLaci(laci(3,1),1,1);jenazah([2]);
   M3(ROWAN,8.6,-1.7,0,'tegang');napas(ROWAN,t,0);kasi(ROWAN,0,-1.15,-.6);kasi(ROWAN,1,-1.15,-.6);ROWAN.L.rotation.x=.3;}},
 /* 5 · ponselnya berisi percakapanku; foto keluarganya menara jam putih kami */
 {t:A[5],mode:'dingin',loc:'M',c:CM,k:KM([8.05,5.6,1.95],[8.05,5.1,1.8],[8.05,3.1,1.12],[8.05,3.1,1.12],42),f:t=>{}},
 {t:A[5]+2.75,mode:'dingin',loc:'M',c:CM,k:KM([9.15,7.2,2.2],[9.15,6.7,2.0],[9.15,3.1,1.33],[9.15,3.1,1.33],42),f:t=>{}},
 {t:A[5]+5.75,mode:'dingin',loc:'M',c:CM,k:KM([6.6,6.2,6.6],[6.9,6,5.8],[8.6,4.4,-1.7],[8.6,4.4,-1.7],46),f:t=>{MDEPAN.visible=false;M3(ROWAN,8.6,-1.7,0,'tegang');napas(ROWAN,t,0);kasi(ROWAN,0,-1.5,-.9);kasi(ROWAN,1,-1.5,-.9);}},
 /* 6 · diam-diam kuselidiki dokumen riset asli pemerintah; tak ada soal memindahkan bencana */
 {t:A[6],mode:'gelap',loc:'R',c:CR,k:KR([1.6,6,10],[1.3,5.8,8.2],[0,4,-4],[0,4,-3],50),f:(t,u)=>{const z=lerp(-9,-2.5,u);R3(ROWAN,0,z,0,'tegang');langkah(ROWAN,t*2.6,.3);kasi(ROWAN,0,-1.35,-.2);senter(0,0,z+7,5);LAMPU_A.position.set(0,8,6);}},
 {t:A[6]+3.1,mode:'gelap',loc:'R',c:CR,k:KR([-.8,6.4,3.6],[-.8,5.9,3.3],[-.8,3.04,1.95],[-.8,3.04,1.95],42),f:t=>{R3(ROWAN,-.4,-.5,0,'tegang');kasi(ROWAN,0,-1.1,-.5);senter(-.8,3,2,1.4);LAMPU_A.position.set(0,8,6);}},
 /* 7 · sebaliknya: memindahkan kesadaran; saat itulah kutemukan kebenaran */
 {t:A[7],mode:'gelap',loc:'R',c:CR,k:KR([.8,6.4,3.6],[.8,5.9,3.3],[.8,3.07,1.95],[.8,3.07,1.95],42),f:t=>{R3(ROWAN,.4,-.5,0,'tegang');kasi(ROWAN,0,-1.1,-.5);senter(.8,3,2,1.4);LAMPU_A.position.set(0,8,6);}},
 {t:A[7]+3.2,mode:'gelap',loc:'R',c:CR,k:KR([2.4,6,8.4],[2,5.8,7.4],[0,4.4,-.5],[0,4.5,-.5],46),f:t=>{R3(ROWAN,0,-.5,0,'kaget');kasi(ROWAN,0,-1.0,-.5);senter(.8,3,2,6);LAMPU_A.position.set(0,4.6,1.6);LAMPU_A.intensity=1.1;}},
 /* 8 · gempa tak pernah dialihkan; kota asli kami hancur */
 {t:A[8],mode:'siang',loc:'O',c:CO,k:KO([46,30,46],[42,27,42],[0,18,-30],[0,14,-30],52),f:(t,u)=>{const q=.65*cl((u-.15)/.85);runtuh(q);debu(q,t);GOY.k=.35;}},
 {t:A[8]+2.45,mode:'debu',loc:'O',c:CO,k:KO([26,12,30],[20,11,28],[0,5,-26],[0,4,-26],52),f:t=>{runtuh(1);debu(.35,t,1);}},
 /* 9 · kesadaran kami dipindahkan ke tubuh warga kota alternatif; identitas mereka dihapus, ingatan kami diubah */
 {t:A[9],mode:'gelap',loc:'V',c:CV,k:KV([0,6.4,21],[0,6,18],[0,5.6,0],[0,5.2,0],50),f:(t,u)=>{CINCIN.rotation.z=t*.1;
   WARGA.forEach((tk,i)=>{const x=(i-2)*2.8,k=cl((u-i*.12)/.3);V3(tk,x,0,0,k>=1?(u-i*.12-.3<.06?'kaget':'netral'):'senyum');napas(tk,t,i);
     const b=BOLA[i];b.visible=k>0&&k<1;b.position.set(x,lerp(14,5.2,ease(k)),0);});}},
 {t:A[9]+4.9,mode:'gelap',loc:'V',c:CV,k:KV([0,5.6,10],[0,5.5,8.6],[0,5.4,0],[0,6.6,-3],50),f:(t,u)=>{CINCIN.rotation.z=t*.1;
   WARGA.slice(1,4).forEach((tk,j)=>{V3(tk,(j-1)*2.8,0,0,'netral');napas(tk,t,j);});KENANG.forEach((o,i)=>{o.visible=true;o.material.opacity=.7*(1-cl(u*1.3-i*.08));o.position.y=9+(i%2)*2.4+u*.8;});}},
 /* 10 · para relawan dikirim lebih dulu untuk menyiapkan kota-kota itu */
 {t:A[10],mode:'siang',loc:'K',c:CKT,k:KK([12,6,13],[9,6,11],[1,6.6,-10],[1,6.4,-10],52),f:(t,u)=>{RELAWAN.forEach((tk,i)=>{const x=lerp(-3,3,u)+i*2.6,z=-6.5+i*.9;K3(tk,x,z,.9,'netral');bawa(tk,t,i);});}},
 {t:A[10]+2.2,mode:'siang',loc:'K',c:CKT,k:KK([-2,5.6,10.4],[-3,5.5,10.2],[-24,4.2,12.5],[-24,4.2,12.5],50),f:(t,u)=>{RELAWAN.forEach((tk,i)=>{K3(tk,lerp(-26,-16,u)-i*3.4,9.4+(i%2)*1.1,Math.PI/2,'netral');bawa(tk,t,i);});}},
 /* 11 · jenazah di kamar mayat bukan milik mereka — milik kami */
 {t:A[11],mode:'dingin',loc:'M',c:CM,k:KM([0,9.2,14],[0,8.4,11.4],[0,4,-4],[0,4,-4],55),f:t=>{MDEPAN.visible=false;bukaSemua();M3(ROWAN,0,1.6,0,'tegang');napas(ROWAN,t,0);}},
 {t:A[11]+2.3,mode:'dingin',loc:'M',c:CM,k:KM([-5.5,8.8,-1.6],[5.5,8.8,-1.6],[-5.5,3.4,-6.4],[5.5,3.4,-6.4],50),f:t=>{bukaSemua();}},
 /* 12 · pesan terakhir kakak: foto sarapan bersama Rowan lain */
 {t:A[12],mode:'dingin',loc:'M',c:CM,k:KM([-3,6.4,14],[-3.4,6.2,12.8],[-6,3.8,4.6],[-6,3.8,4.6],46),f:t=>{MDEPAN.visible=false;M3(ROWAN,-6,4.4,0,'tegang');duduk(ROWAN,MB0[1]+1.75);
   kasi(ROWAN,0,-1.3,-.9);kasi(ROWAN,1,-1.3,-.9);ROWAN.L.rotation.x=.28;napas(ROWAN,t,0);}},
 {t:A[12]+2.4,mode:'pagi',loc:'K',c:CKT,foto:true,k:KK([30,4.6,-6],[30,4.6,-5.6],[30,3.3,11.6],[30,3.4,11.6],50),f:t=>{sarapan(t,true);}},
 /* 13 · kukira Rowan lain mati dalam gempa — ia selamat, sampai kuambil tubuhnya */
 {t:A[13],mode:'debu',loc:'O',c:CO,k:KO([-22,10,18],[-18,9.5,17],[0,4,-26],[2,4,-26],52),f:t=>{runtuh(1);debu(.35,t,1);}},
 {t:A[13]+3.2,mode:'pagi',loc:'K',c:CKT,k:KK([44,7.4,-3],[42,6.8,-1.6],[30,3.6,11.6],[30,3.6,11.6],52),f:t=>{sarapan(t,false);}},
 {t:A[13]+5.7,mode:'pagi',loc:'K',c:CKT,k:KK([30,5.2,-6.4],[30,5.6,-4.8],[30,5.4,4],[30,6.4,4],50),f:(t,u)=>{const k=cl(u/.45);K3(ROWAN2,30,4,Math.PI,k<1?'senyum':(u<.62?'kaget':'netral'));napas(ROWAN2,t,0);
   BOLAK.visible=k>0&&k<1;BOLAK.position.set(30,lerp(15,5.4,ease(k)),4);if(k>=1&&u<.62){GOY.k=.15;ROWAN2.B.rotation.x=-.06;}}},
 /* 14 · cermin: apakah selamat dari bencana berbeda dengan mencuri hidup orang lain? */
 {t:A[14],mode:'malam',loc:'C',c:CC,k:KC([2.7,6,1.4],[2.4,5.9,.8],[-.4,5.2,-5.6],[-.5,5.2,-5.6],46),f:t=>{cermin(t,0);}},
 {t:A[14]+2.1,mode:'malam',loc:'C',c:CC,k:KC([.3,5.6,-9.8],[.2,5.6,-9.3],[-.8,5,-2.4],[-.8,5,-2.4],44),f:t=>{cermin(t,0);ROWAN2.T.visible=false;}},
 {t:A[14]+5.4,mode:'malam',loc:'C',c:CC,k:KC([1.4,5.7,-.4],[1.0,5.6,-1.3],[-.8,5.1,-7.6],[-.8,5.1,-7.6],46),f:t=>{cermin(t,1);}},
 {t:TH,mode:'malam',loc:'C',hitam:true,c:CC,k:KC([1.0,5.6,-1.3],[1.0,5.6,-1.3],[-.8,5.1,-7.6],[-.8,5.1,-7.6],46),f:t=>{cermin(t,1);}},
];
/* Rowan di depan cermin + bayangannya (tubuh Rowan lain) di dunia cermin; lag = bayangan menoleh terlambat */
function cermin(t,lag){C3(ROWAN,-.8,-2.4,Math.PI,'tegang');napas(ROWAN,t,0);C3(ROWAN2,-.8,-7.6,0,'tegang');napas(ROWAN2,t,0);
  const a=t0=>.32*Math.sin(Math.max(0,t0-A[14]-5.6)*1.1);ROWAN.L.rotation.y=a(t);ROWAN2.L.rotation.y=-a(t-(lag?.9:0));if(lag&&t>A[14]+7.4)eks(ROWAN2,'netral');}
BIDIKAN.forEach(S=>{S.k9=S.k;});
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  LACI.forEach(L=>bukaLaci(L,0,0));MDEPAN.visible=true;BRANKAR.position.set(-200,0,0);SENTER.intensity=0;LSENTER.visible=false;LAMPU_A.intensity=.35;
  BOLA.forEach(b=>b.visible=false);BOLAK.visible=false;KENANG.forEach(o=>o.visible=false);RELAWAN.forEach(tk=>tk.kardus.visible=false);runtuh(0);debu(0,t);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  MORG.visible=S.loc==='M';ARSIP.visible=S.loc==='R';ASLI.visible=S.loc==='O';KOTA.visible=S.loc==='K';VOID.visible=S.loc==='V';KMANDI.visible=S.loc==='C';lampu(null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);FOTO.style.opacity=S.foto?1:0;HITAM.style.opacity=S.hitam?1:0;}

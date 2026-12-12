/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/[.,!?]+$/,'').replace(/["“”]/g,'').replace(/[.,!?]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color='#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

/* ================= BIDIKAN (9:16): t mulai, mode cahaya, c = [pusat bayangan, setengah lebar, kabut], k = kamera [P0, P1, L0, L1, fov],
   ruang/luar = grup ruang makan / halaman tampil, v = warna rumah, lampu = fungsi jendela kota, f(t,u) = isi adegan ================= */
const R=(x,y,z)=>[OR.x+x,y,OR.z+z];
const KR=(p0,p1,l0,l1,fov)=>[R(...p0),R(...p1),R(...l0),R(...l1),fov];
const CR=[[OR.x,3,OR.z],14,[40,260]],CL=[[OR.x,3,OR.z+12],24,[70,340]];
const piring=(...ids)=>PL.forEach((p,i)=>{p.visible=ids.includes(i);p.position.x=OR.x+KURSI[i];p.position.y=TOP+.04;p.scale.setScalar(1);});
const muncul=(i,t0,d=.3)=>{PL[i].visible=true;PL[i].scale.setScalar(ease(cl((tg-t0)/d)));};
let tg=0;
/* pasangan keluarga + tamu di jendela (rumah v) */
function keluarga(t,fam,tamu,{makanTamu=false}={}){fam.forEach(([tk,i],k)=>{duduki(tk,i,'senyum');makan(tk,t,k*1.7);});if(tamu){duduki(tamu[0],tamu[1],'senyum');}}
const lampuSore=(i,t)=>hash(i*3.7+1)<cl(t/4+.15)*.8?1:0,lampuMalam2=(i)=>hash(i*3.7+1)<.85?1:0;
const SEL=(a,b)=>[a,b];
const BIDIKAN=[
 /* 1 · udara · sore: "In this town, there's one rule about dinner" */
 {t:0,mode:'senja',lampu:lampuSore,c:[[20,0,-40],250,[500,1600]],k:[[110,175,150],[96,158,132],[10,0,-30],[12,0,-32],58],
  f:t=>{[[-30,4.6,1],[20,4.6,1],[60,33,-1],[0,33,1]].forEach(([x,z,a],i)=>{const w=taruh(WARGA0[i],x+a*2.6*t,.35,z,a>0?Math.PI/2:-Math.PI/2);langkah(w,t*8+i,.55);});}},
 /* 2 · dalam rumah Rowan: Mom menyiapkan piring ayah */
 {t:A[2]-.25,mode:'dalam',ruang:true,v:0,c:CR,k:KR([0,5.0,6.4],[0,4.8,5.4],[0,4.0,-3.8],[.2,4.2,-4.2],68),
  f:t=>{piring(1,3);muncul(2,A[2]+2.7);mulut(IBU,t,'lain','senyum');duduki(IBU,1,'senyum');makan(IBU,t,0);duduki(ROWAN,3,'netral');makan(ROWAN,t,1.3);mulut(ROWAN,t,'rowan','netral');}},
 /* 3a · jendela rumah: "Every house does" */
 {t:A[3]-.1,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([0,5.4,14.5],[0,5.3,13.0],[0,4.2,-4.5],[0,4.2,-4.5],50),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]]);}},
 /* 3b · piring ekstra */
 {by:false,t:A[3]+1.35,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([0,4.6,10.2],[0,4.4,9.4],[0,3.0,-2.7],[0,3.0,-2.7],28),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]]);}},
 /* 3c · kursi kosong */
 {by:false,t:A[3]+2.65,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([0,4.4,10.5],[0,4.2,9.6],[0,2.1,-4.4],[0,2.3,-4.4],32),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]]);}},
 /* 4a · Rowan bertanya */
 {t:A[4]-.15,mode:'dalam',ruang:true,v:0,c:CR,k:KR([4.0,5.2,-.2],[3.6,5.15,-.6],[2.4,5.05,-4.4],[2.4,5.05,-4.4],34),
  f:t=>{piring(1,2,3);duduki(ROWAN,3,'tegang');mulut(ROWAN,t,'rowan','tegang');}},
 /* 4b · Mom berbisik (dialog) */
 {t:A[4]+1.85,mode:'dalam',ruang:true,v:0,c:CR,k:KR([-1.0,5.2,-.4],[-1.5,5.15,-.9],[-2.4,5.05,-4.4],[-2.4,5.05,-4.4],32),
  f:t=>{piring(1,2,3);duduki(IBU,1,'tegang');mulut(IBU,t,'lain','tegang');}},
 /* 5 · Rowan menyelinap ke jendela Bu Baker */
 {by:false,t:A[5]-.1,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([1.5,4.9,19.5],[.5,4.6,17.5],[-6,3.8,9.5],[-5.5,3.9,9.5],50),
  f:(t,u)=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]]);const x=lerp(-12,-4.4,ease(u));const r=taruh(ROWAN,OR.x+x,LY,OR.z+9.6,Math.PI/2,'tegang');langkah(r,t*5.5,.35);r.B.rotation.x=.22;}},
 /* 6a · keluarga Bu Baker makan */
 {t:A[6]-.1,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([0,5.4,14.5],[0,5.3,13.4],[0,4.2,-4.5],[0,4.2,-4.5],50),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]]);}},
 /* 6b · tamu di kursi ekstra */
 {t:A[6]+2.2,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([1.2,5.3,9.8],[.9,5.2,8.8],[0,5.0,-4.4],[0,5.0,-4.4],30),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]],[KAKEK,2]);}},
 /* 6c · "She called him Grandpa" */
 {t:A[6]+5.45,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([0,5.2,11.2],[-.2,5.1,10.2],[-1.2,4.9,-4.4],[-1.2,4.9,-4.4],36),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]],[KAKEK,2]);menoleh(BAKER_I,.7*sm(A[6]+5.5,A[6]+5.9,t));}},
 /* 6d · rumah kedua: adik kecil */
 {t:A[6]+6.8,mode:'malam',ruang:true,luar:true,v:2,c:CL,k:KR([-1.2,5.2,10.2],[-1.2,5.1,9.2],[-1.2,4.6,-4.4],[-1.2,4.6,-4.4],34),
  f:t=>{piring(1,2);keluarga(t,[[AYAH2,1]],[ADIK,2]);}},
 /* 6e · rumah ketiga: ibu */
 {t:A[6]+8.95,mode:'malam',ruang:true,luar:true,v:3,c:CL,k:KR([-1.2,5.2,10.2],[-1.2,5.1,9.2],[-1.2,4.6,-4.4],[-1.2,4.6,-4.4],34),
  f:t=>{piring(1,2);keluarga(t,[[ANAK2,1]],[IBU2,2]);}},
 /* 6f · "Same smile." */
 {t:A[6]+10.4,mode:'malam',ruang:true,luar:true,v:3,c:CL,k:KR([0,5.2,9.6],[0,5.1,8.4],[0,5.0,-4.4],[0,5.0,-4.4],22),
  f:t=>{piring(1,2);keluarga(t,[[ANAK2,1]],[IBU2,2]);}},
 /* 7a · Rowan memahami (wajah) */
 {t:A[7]-.1,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([-1.2,5.1,13.2],[-1.2,5.0,12.2],[-1.2,4.9,8.7],[-1.2,4.9,8.7],30),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]],[KAKEK,2]);taruh(ROWAN,OR.x-1.2,LY,OR.z+8.7,0,t<A[7]+1.9?'tegang':'melongo');}},
 /* 7b · udara malam: jendela kota menyala */
 {t:A[7]+2.8,mode:'malam',lampu:lampuMalam2,c:[[20,0,-40],250,[500,1600]],k:[[40,120,120],[28,104,104],[18,0,-28],[18,0,-30],56],f:()=>{}},
 /* 7c · meja ditata: piring ayah */
 {t:A[7]+5.1,mode:'dalam',ruang:true,v:0,c:CR,k:KR([0,5.0,4.2],[0,4.8,2.2],[0,3.0,-4.4],[0,3.2,-4.4],54),
  f:t=>{piring(1,2,3);duduki(IBU,1,'senyum');makan(IBU,t,0);duduki(ROWAN,3,'tegang');makan(ROWAN,t,1.3);}},
 /* 8 · tamu menoleh, wajah berubah jadi wajah Ayah, "Come home, Rowan." */
 {t:A[8]-.1,mode:'malam',ruang:true,luar:true,v:1,c:CL,k:KR([0,5.3,10.0],[0,5.1,8.6],[0,5.0,-4.4],[0,5.1,-4.4],30),
  f:t=>{piring(1,2,3);keluarga(t,[[BAKER_I,1],[BAKER_A,3]]);const tm=A[8]+2.5,urut=[KAKEK,ADIK,IBU2,KAKEK,AYAH];
    const k=t<tm?0:Math.min(urut.length-1,1+Math.floor((t-tm)/.1));const tg0=urut[k];duduki(tg0,2,'senyum');
    tg0.L.rotation.y=t<A[8]+.3?-.9:-.9*(1-sm(A[8]+.3,A[8]+1.0,t));if(tg0===AYAH)mulut(AYAH,t,'lain','senyum');GOY.k=(t>=tm&&t<tm+.7)?1:0;}},
 /* 9a · Rowan berlari pulang */
 {t:A[9]-.1,mode:'malam',ruang:true,luar:true,v:0,c:CL,k:KR([0,3.4,27],[0,3.4,25],[0,4.4,16],[0,4.5,16],52),
  f:(t,u)=>{piring(1,2,3);const z=lerp(7,21,ease(u));const r=taruh(ROWAN,OR.x+1.0,LY,OR.z+z,0,'kaget');langkah(r,t*14,.95);r.B.rotation.x=.18;}},
 /* 9b · di rumah: Ayah (si tamu) di kursinya, Mom: "Rowan, wash up." */
 {t:A[9]+2.6,mode:'dalam',ruang:true,v:0,c:CR,k:KR([0,5.2,7.2],[0,5.0,6.5],[0,4.4,-3.8],[0,4.4,-3.9],68),
  f:t=>{piring(2,3);duduki(AYAH,2,'senyum');taruh(IBU,OR.x-1.7,LY,OR.z+1.0,.2,'senyum');napas(IBU,t);mulut(IBU,t,'lain','senyum');
    const r=taruh(ROWAN,OR.x+1.7,LY,OR.z+1.0,-.2,'tegang');napas(r,t,2);}},
 /* 10 · piring tambahan */
 {by:false,t:A[10]-.1,mode:'dalam',ruang:true,v:0,c:CR,k:KR([0,6.4,5.2],[1.2,6.1,4.4],[0,3.0,-2.7],[1.2,3.0,-2.7],46),
  f:t=>{piring(2);tg=t;muncul(3,A[10]+3.45,.1);if(t>=A[10]+3.45){const a=ease(cl((t-A[10]-3.45)/.5));PL[3].position.x=OR.x+KURSI[3]+3.2*(1-a);}}},
 {by:false,t:TH,mode:'dalam',hitam:true,c:CR,k:KR([0,5,6],[0,5,6],[0,4,-3],[0,4,-3],50),f:()=>{}},
];
BIDIKAN.forEach(S=>{S.k9=S.k;});
const WARGA0=[tokoh({baju:BJ.batikCokelat,celana:'#2b2b30',kulit:'#e2b07e',rambut:['klimis','#1a1512',21]}),tokoh({baju:BJ.koko,celana:'#3b3226',kulit:'#b47a4c',rambut:['peci','#1c1410',22],peci:true}),tokoh({baju:BJ.garisMerah,celana:'#121b37',kulit:'#c99063',rambut:['acak','#3b2418',23]}),tokoh({baju:BTK('#c94f7c'),celana:'#2d4a2d',kulit:'#efc595',rambut:['hijab','#f2f0ea',24]})];
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';   // ?by=1 / ?by=0 memaksa bayangan hidup/mati (uji banding)
function render(t){tTerakhir=t;tg=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);});SAPU.visible=false;GOY.k=0;
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?S.by!==false:BY_PAKSA;
  RMAKAN.visible=!!S.ruang;LUAR.visible=!!S.luar;LDALAM.visible=!!S.ruang;LBULAN.visible=!!S.luar;warnaRumah(S.v||0);
  PL.forEach(p=>p.visible=false);lampu(S.lampu||null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

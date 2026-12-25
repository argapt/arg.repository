/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/[.,!?]+$/,'').replace(/["“”]/g,'').replace(/[.,!?]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color='#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}
/* stempel hijau di adegan 2: CRASH / FIRE / ROBBERY STOPPED */
const STP=document.createElement('div');STP.style.cssText='position:absolute;left:50%;top:15%;white-space:nowrap;font:900 66px Arimo,Arial,sans-serif;color:#46e07a;letter-spacing:2px;text-shadow:5px 0 #0b2a14,-5px 0 #0b2a14,0 5px #0b2a14,0 -5px #0b2a14,4px 4px #0b2a14,-4px 4px #0b2a14,4px -4px #0b2a14,-4px -4px #0b2a14;opacity:0;pointer-events:none;z-index:7';$('#stage').appendChild(STP);
const STEMPEL=[['CRASH STOPPED',A[2]+2.88],['FIRE STOPPED',A[2]+3.84],['ROBBERY STOPPED',A[2]+4.72]];
function stempel(t){let s=null;STEMPEL.forEach(([x,t0])=>{if(t>=t0&&t<t0+.95)s=[x,t0];});
  if(!s){STP.style.opacity=0;return;}const u=t-s[1];STP.textContent='✔ '+s[0];STP.style.opacity=u<.7?1:1-(u-.7)/.25;STP.style.transform=`translate(-50%,-50%) rotate(-5deg) scale(${(1+.35*Math.exp(-u*18)).toFixed(3)})`;}

/* ================= BIDIKAN (9:16): t mulai, mode cahaya, c = [pusat bayangan, setengah lebar, kabut], k = kamera [P0, P1, L0, L1, fov],
   lampu = fungsi jendela kota, by:false = bayangan mati, f(t,u) = isi adegan ================= */
const RY=STREET_Y,JY=.1;                       // y kaki di trotoar / di aspal
const ep=(a,b,u)=>lerp(a,b,ease(cl(u)));
const CA=[[MX,2,12],26,[90,420]],CW=[[-120,2,19],150,[160,700]],CB=[[-172,2,19],30,[80,360]],CD=[[-100,2,12],60,[120,520]];
/* orang di jalan */
const jalanDi=(tk,x,z,dir,t,s=0,amp=.55,ek='netral')=>{taruh(tk,x,JY,z,dir>0?Math.PI/2:-Math.PI/2,ek);langkah(tk,t*8+s,amp);return tk;};
const lariDi=(tk,x,z,t,s=0,ek='tegang')=>{taruh(tk,x,JY,z,-Math.PI/2,ek);langkah(tk,t*13+s,1.0);tk.B.rotation.x=.14;return tk;};
const diam=(tk,x,z,ry,t,s=0,ek='netral',y=JY)=>{taruh(tk,x,y,z,ry,ek);napas(tk,t,s);return tk;};
/* tampilan pelaku: obor pada daftar tokoh */
const oborSemua=(t,daftar)=>{daftar.forEach((tk,i)=>{pegangObor(tk,t,i*1.3);});dayaObor(daftar.slice(0,2),t,1);};
const LFILL=new THREE.PointLight(C('#9fb0ff'),0,40,2);scene.add(LFILL);
const PKB=new THREE.Group();scene.add(PKB);PKB.visible=false;   // koran besar (POV Rowan) + dua tangan
{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.9),new THREE.MeshStandardMaterial({map:TKOR.rowan,emissive:C('#ffffff'),emissiveMap:TKOR.rowan,emissiveIntensity:.6,roughness:.8,side:THREE.DoubleSide}));PKB.add(m);PKB.userData.m=m;
  [[-.62,-.78],[.62,-.78]].forEach(([x,y])=>mesh(new THREE.BoxGeometry(.34,.4,.34),mat('#efc595',{roughness:.7}),x,y,.12,PKB,false));}
function koranBesar(tex,x,y,z,t,gb=.01){PKB.visible=true;PKB.userData.m.material.map=TKOR[tex];PKB.userData.m.material.emissiveMap=TKOR[tex];PKB.position.set(x+gb*Math.sin(t*31),y+gb*Math.sin(t*27),z);PKB.rotation.set(0,0,0);}
const BIDIKAN=[
 /* 1a · udara senja: mesin koran di Main Street */
 {t:0,mode:'senja',lampu:lampuSore,c:CA,k:[[30,38,44],[8,14,22],[-4,3,6],[-4,3,6],52],
  f:t=>{[[-30,2.6,2.6,1,0],[30,3.4,-2.4,-1,3],[-10,33,2.2,1,5],[22,34,-2.5,-1,8]].forEach(([x,z,v,d,s],i)=>jalanDi(WG[i],x+v*t,z,d,t,s,.5));}},
 /* 1b · mesin: koin jatuh, koran tercetak */
 {t:A[1]+3.1,mode:'senja',lampu:lampuSore,c:CA,k:[[-2,5.2,17],[-3.3,4.7,14],[-4,3.9,7.7],[-4,3.7,7.7],46],
  f:t=>{mesinAksi(t,{koin:A[1]+4.3,cetak:A[1]+5.3,d:1.2,glow:.12});}},
 /* 2a · pagi: warga membaca koran */
 {t:A[2]-.15,mode:'siang',lampu:null,c:CA,k:[[5,5.4,20],[3,5.3,18.5],[-5,4.8,11],[-4.5,4.8,11],50],
  f:t=>{mesinAksi(t,{});[[-8.5,12.5],[-5.5,13.5],[-2,12.5],[1.2,13.8]].forEach(([x,z],i)=>{diam(WG[i+4],x,z,0,t,i*1.2,'netral');baca(WG[i+4],'biasa');});}},
 /* 2b · dekat: stempel hijau */
 {t:A[2]+2.5,mode:'siang',lampu:null,c:CA,k:[[3,5.3,18],[1.5,5.3,17],[-3.4,4.9,12.5],[-3,4.9,12.5],36],
  f:t=>{mesinAksi(t,{});[[-5.5,13.5],[-2,12.5]].forEach(([x,z],i)=>{diam(WG[i+4],x,z,0,t,i*1.2,i?'senyum':'netral');baca(WG[i+4],'biasa');});}},
 /* 3a · pagi berikutnya: Rowan di depan mesin, koran tercetak */
 {t:A[3]-.1,mode:'sore',lampu:null,c:CA,k:[[3.5,5.4,21],[1.5,5.3,19.5],[-4,4.4,12],[-4,4.4,12],50],
  f:t=>{mesinAksi(t,{cetak:A[3]+.1,d:1.0,glow:.15});diam(ROWAN,-4,12.5,0,t,0,'netral');if(t>A[3]+1.1)baca(ROWAN,'rowan');}},
 /* 3b · POV Rowan: judul koran */
 {t:A[3]+2.4,mode:'sore',lampu:null,c:CA,k:[[-4,4.8,13.2],[-4,4.8,12.9],[-4,4.8,8],[-4,4.8,8],40],
  f:(t)=>{koranBesar('rowan',-4,4.8,8.4,t);}},
 /* 3c · wajah Rowan: Because of me */
 {t:A[3]+5.85,mode:'sore',lampu:null,c:CA,k:[[-4,5.0,17.8],[-4,4.95,16.8],[-4,4.8,12.5],[-4,4.8,12.5],30],fill:.9,
  f:t=>{diam(ROWAN,-4,12.5,0,t,0,t<A[3]+6.4?'tegang':'kaget');baca(ROWAN,'rowan');}},
 /* 4a · malam: warga mengepung Rowan */
 {t:A[4]-.1,mode:'malam',lampu:lampuMalam2,c:CA,k:[[-21,5.2,19],[-17,5.1,18.5],[-3,4.8,14.5],[-3,4.8,14.5],50],
  f:t=>{diam(ROWAN,-4,12,0,t,0,'tegang');tanpaBawaan(ROWAN);const L=[[-9,16.5],[-6.5,17.5],[-3,16.6],[0,17.4],[3,16.5]];const m=[HALE,WG[0],WG[1],WG[2],WG[3]];
    m.forEach((tk,i)=>diam(tk,L[i][0],L[i][1],Math.PI,t,i*.9,'tegang'));oborSemua(t,m);}},
 /* 4b · Mrs. Hale berteriak */
 {t:A[4]+3.0,mode:'malam',lampu:lampuMalam2,c:CA,k:[[-3.4,5.2,9.4],[-3.1,5.2,10.0],[-1.2,5.0,16],[-1.2,5.0,16],34],fill:.9,
  f:t=>{mulut(HALE,t,'lain','tegang');taruh(HALE,-1.2,JY,16,Math.PI,'tegang');tunjuk(HALE);mulut(HALE,t,'lain','tegang');
    diam(WG[0],-5,17.4,Math.PI,t,1,'tegang');diam(WG[1],3,17.2,Math.PI,t,2,'tegang');pegangObor(WG[0],t,2);pegangObor(WG[1],t,4);dayaObor([WG[0],WG[1]],t,1);}},
 /* 4c · seluruh kota mengejar */
 {t:A[4]+5.35,mode:'malam',lampu:lampuMalam2,c:CW,k:[[-52,3.4,23],[-55,3.4,22],[-35,4,17],[-40,4,17],56],
  f:t=>{const m=[HALE,...WG];m.forEach((tk,i)=>{lariDi(tk,-26+(i%3)*3+i*3.4-((t-A[4]-5.35)*13),15+((i*5)%9),t,i);pegangObor(tk,t,i*1.7,1);});dayaObor(m,t,1);}},
 /* 5a · perbatasan: Rowan diseret */
 {t:A[5]-.1,mode:'malam',lampu:lampuMati,c:CB,k:[[-147,5,38],[-165,5,38],[-145.5,3.6,19],[-164,3.6,19],52],
  f:(t,u)=>{const x=ep(-150,-171,(t-A[5]+.1)/2.7);
    taruh(ROWAN,x,JY,19,Math.PI/2,'tegang');langkah(ROWAN,t*3,.3);ROWAN.lengan.forEach((l,i)=>{l.rotation.set(0,0,i?1.2:-1.2);});tanpaBawaan(ROWAN);
    jalanDi(WG[0],x+1.0,22,-1,t,0,.55,'tegang');jalanDi(WG[1],x+1.0,16,-1,t,2,.55,'tegang');
    [HALE,WG[2],WG[3],WG[4],WG[5]].forEach((tk,i)=>{jalanDi(tk,x+7+i*3.4,17+(i%2)*4.5,-1,t,i,.5,'tegang');pegangObor(tk,t,i*1.9);});dayaObor([HALE,WG[2]],t,1);}},
 /* 5b · Rowan memohon (dialog) */
 {t:A[5]+2.45,mode:'malam',lampu:lampuMati,c:CB,k:[[-161,5.1,19.5],[-162.5,5.0,19.5],[-171.5,4.9,19],[-171.5,4.9,19],30],fill:.9,
  f:t=>{taruh(ROWAN,-171.5,JY,19,Math.PI/2,'tegang');ROWAN.lengan.forEach(l=>{l.rotation.set(-.5,0,0);l.siku.rotation.set(-.8,0,0);});mulut(ROWAN,t,'rowan','tegang');tanpaBawaan(ROWAN);
    [HALE,WG[2],WG[3],WG[4]].forEach((tk,i)=>{diam(tk,-156+(i%2)*1.2,12+i*4,-Math.PI/2,t,i,'tegang');pegangObor(tk,t,i*1.9);});dayaObor([HALE,WG[2]],t,1);}},
 /* 6a · tidak ada yang mendengar */
 {t:A[6]-.05,mode:'malam',lampu:lampuMati,c:CB,k:[[-172.5,5.0,17],[-170.5,5.0,18],[-163,5.0,19],[-163,5.0,19],48],
  f:t=>{[HALE,WG[0],WG[1],WG[2],WG[3],WG[4]].forEach((tk,i)=>{diam(tk,-165+(i%2)*1.4,13+i*2.6,-Math.PI/2,t,i*.7,'tegang');pegangObor(tk,t,i*1.9);});dayaObor([HALE,WG[0]],t,1);}},
 /* 6b · Mrs. Hale: "The paper never lies. Go." */
 {t:A[6]+1.9,mode:'malam',lampu:lampuMati,c:CB,k:[[-172.5,5.2,21.5],[-171.5,5.2,20.5],[-166,5.0,19],[-166,5.0,19],32],fill:.7,
  f:t=>{taruh(HALE,-166,JY,19,-Math.PI/2,'tegang');tunjuk(HALE);mulut(HALE,t,'lain','tegang');
    [WG[0],WG[1],WG[2]].forEach((tk,i)=>{diam(tk,-165+i*.6,14.5+i*2.4,-Math.PI/2,t,i,'tegang');pegangObor(tk,t,i*1.9);});dayaObor([WG[0],WG[1]],t,1);}},
 /* 6c · mereka mendorong Rowan melewati garis */
 {t:A[6]+4.9,mode:'malam',lampu:lampuMati,c:CB,k:[[-166,4.4,34],[-169,4.2,33],[-178,3.6,19],[-180,3.4,19],54],
  f:t=>{const u=cl((t-A[6]-4.9)/1.3),x=ep(-173.5,-184,u);taruh(ROWAN,x,JY,19,Math.PI/2,'kaget');ROWAN.B.rotation.x=-.5*u;ROWAN.lengan.forEach(l=>l.rotation.set(-1.4*u,0,0));tanpaBawaan(ROWAN);
    [WG[0],WG[1]].forEach((tk,i)=>{taruh(tk,-171.5,JY,16.8+i*4.4,-Math.PI/2,'tegang');tk.lengan[0].rotation.x=-1.5;tk.lengan[1].rotation.x=-1.5;tk.kor.visible=false;tk.obor.visible=false;});
    [HALE,WG[2],WG[3],WG[4]].forEach((tk,i)=>{diam(tk,-166+(i%2),13+i*3.2,-Math.PI/2,t,i,'tegang');pegangObor(tk,t,i*1.9);});dayaObor([HALE,WG[2]],t,1);}},
 /* 7a · di luar batas: semua pintu terbuka serentak */
 {t:A[7]-.05,mode:'malam',lampu:lampuSedikit,c:CW,k:[[-198,9,26],[-194,8,24],[-150,4,10],[-146,4,10],52],
  f:t=>{diam(ROWAN,-189,20.5,Math.PI/2,t,0,'melongo');tanpaBawaan(ROWAN);pintuBuka(t,A[7]+2.8,1.8);}},
 /* 7b · deretan pintu terbuka dari dekat */
 {t:A[7]+3.2,mode:'malam',lampu:lampuMati,c:CD,k:[[-84,5,18],[-72,15,42],[-83,5,-8],[-100,4,-8],44],
  f:t=>{pintuBuka(t,A[7]+2.8,1.8);PINTUS.forEach(p=>{p.mt.visible=t>A[7]+3.6;p.mt.material.opacity=cl((t-A[7]-3.6)/1.2);});}},
 /* 8a · Rowan mengerti */
 {t:A[8]-.05,mode:'malam',lampu:lampuMati,c:CB,k:[[-181,5.1,19.2],[-182.5,5.0,19.4],[-188,4.9,19],[-188,4.9,19],28],fill:1,
  f:t=>{diam(ROWAN,-188,19,Math.PI/2,t,0,t<A[8]+.9?'tegang':'melongo');tanpaBawaan(ROWAN);}},
 /* 8b · sesuatu tidur di bawah kota */
 {t:A[8]+2.0,mode:'malam',lampu:lampuMati,c:CW,k:[[-190,9,19],[-186,8,19],[-110,3,19],[-100,3,19],58],
  f:t=>{const u=cl((t-A[8]-2.0)/2.2);retakAtur(u);PINTUS.forEach(p=>{p.H.rotation.y=-1.62;p.mt.visible=true;p.mt.material.opacity=cl(u*1.4);});GOY.k=.8+.5*u;
    diam(ROWAN,-189,20.5,Math.PI/2,t,0,'tegang');tanpaBawaan(ROWAN);}},
 /* 8c · aku adalah kuncinya */
 {t:A[8]+5.0,mode:'malam',lampu:lampuMati,c:CB,k:[[-181,5.1,22],[-182,5.05,21.5],[-188,4.9,19],[-188,4.9,19],30],fill:1,
  f:t=>{diam(ROWAN,-188,19,Math.PI/2,t,0,'kaget');tanpaBawaan(ROWAN);retakAtur(1);PINTUS.forEach(p=>{p.H.rotation.y=-1.62;p.mt.visible=true;p.mt.material.opacity=1;});GOY.k=.5;}},
 /* 9a · mesin mencetak lagi */
 {t:A[9]-.05,mode:'malam',lampu:lampuMati,c:CA,k:[[-1,5.2,16],[-3,4.7,13],[-4,3.9,7.7],[-4,3.7,7.7],46],
  f:t=>{mesinAksi(t,{cetak:A[9]+.2,d:1.6,glow:.5,tetap:false});KORM.material.map=TKOR.aman;}},
 /* 9b · warga masuk ke pintu yang terbuka */
 {t:A[9]+2.5,mode:'malam',lampu:lampuMati,c:CD,k:[[-92,6.5,28],[-96,6.0,27],[-112,4,2],[-114,4,2],56],
  f:t=>{retakAtur(1);const ns=PINTUS.filter(p=>p.z===-17&&p.x<-40);PINTUS.forEach(p=>{p.H.rotation.y=-1.62;p.mt.visible=true;p.mt.material.opacity=1;});
    [HALE,...WG].forEach((tk,i)=>{const p=ns[i%ns.length],dx=p.x+p.px,x0=dx+((i*7)%13)-6,z0=21+(i%4)*2.2,t0=A[9]+2.5+i*.12,u=cl((t-t0)/2.3);
      if(u>=1)return;const x=lerp(x0,dx,u),z=lerp(z0,-6.5,u);taruh(tk,x,u<.5?JY:JY+.25*u,z,Math.PI-.0,'netral');tk.T.rotation.y=Math.atan2(dx-x0,-6.5-z0);langkah(tk,t*9+i,.55);tanpaBawaan(tk);});}},
 /* 10a · koran baru tercetak */
 {t:A[10]-.05,mode:'malam',lampu:lampuMati,c:CA,k:[[-3,5.0,13.5],[-3.6,4.5,11.5],[-4,3.3,7.7],[-4,3.1,7.7],40],
  f:t=>{mesinAksi(t,{cetak:A[10]+.3,d:2.2,glow:.7,tetap:true});KORM.material.map=TKOR.kau;}},
 /* 10b · judulnya: YOU */
 {t:A[10]+4.6,mode:'malam',lampu:lampuMati,c:CA,k:[[-4,3.3,12.8],[-4,3.3,12.3],[-4,3.3,9],[-4,3.3,9],40],fill:.9,
  f:t=>{koranBesar('kau',-4,3.3,8.6,t,.02);GOY.k=.3;}},
 {t:TH,mode:'malam',hitam:true,lampu:lampuMati,c:CA,k:[[-4,5,16],[-4,5,16],[-4,4,10],[-4,4,10],50],by:false,f:()=>{}},
];
BIDIKAN.forEach(S=>{S.k9=S.k;});
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);if(tk.kor){tk.kor.visible=false;tk.obor.visible=false;}});SAPU.visible=false;GOY.k=0;
  PKB.visible=false;pintuAtur(0,0);retakAtur(0);mesinAksi(t,{});LOBOR.forEach(l=>l.visible=false);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?S.by!==false:BY_PAKSA;
  lampu(S.lampu||null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();LFILL.position.copy(cam.position);LFILL.intensity=S.fill||0;
  renderFrame(t);takarir(t);stempel(t);HITAM.style.opacity=S.hitam?1:0;}

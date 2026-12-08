/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(destroyed|survivors|distress|help|prank|rescue|died|refused|disturbing|yet|bridge|hospital|fire|train|true|present|ahead|destined|disaster|own|terrified|stop|hear|now|know|there|waiting|thirty)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

const CS=[[SB0[0],3,SB0[2]],12,[40,200]],CS2=[[SB2[0],3,SB2[2]],12,[30,160]],CB=[[BB0[0],3,BB0[2]],10,[30,160]],CH=[[HB0[0],3,HB0[2]],10,[40,200]],
  CK=[[KB0[0],4,KB0[2]],40,[160,560]],CR=[[RB0[0],4,RB0[2]],40,[60,420]],CE=[[EB0[0],4,EB0[2]],40,[120,520]];
/* Elias duduk di depan mik (studio muda / tua) */
function siaran(tk,P3,b,t,ek,tangan){P3(tk,0,-1.85,0,ek);duduk(tk,b[1]+1.5);napas(tk,t,0);
  if(tangan==='dengar'){kasi(tk,0,-1.2,-.6);kasi(tk,1,-2.75,-2.1);tk.lengan[1].rotation.z=.25;}
  else if(tangan==='lipat'){kasi(tk,0,-1.45,-1.65);kasi(tk,1,-1.45,-1.65);tk.lengan[0].rotation.z=.25;tk.lengan[1].rotation.z=-.25;}
  else{kasi(tk,0,-1.2,-.55);kasi(tk,1,-1.2,-.55);}}
function dial(R,t,kuat,goyang){R.DIAL.material.color.setScalar(kuat);R.LDIAL.intensity=.9*kuat;R.JARUM.position.x=-.25+(goyang?.06*Math.sin(t*23)+.03*Math.sin(t*41):0);}
/* penelepon memegang gagang di telinga */
function penelepon(t,ek){B3(PENELEPON,1.1,-1.6,-.25,ek);napas(PENELEPON,t,1);kasi(PENELEPON,1,-2.55,-2.2);PENELEPON.lengan[1].rotation.z=-.2;kasi(PENELEPON,0,-.9,-.9);GAGANG.visible=true;}
function pengungsi(t,ek){[[4.4,-3.9,-.1],[6.8,-3.9,-.15],[5.6,.9,-.2]].forEach(([x,z,r],i)=>{const tk=PENGUNGSI[i];B3(tk,x,z,r,ek);duduk(tk,BB0[1]+1.65);napas(tk,t,i);kasi(tk,0,-.6,-.9);kasi(tk,1,-.6,-.9);});}
function lilin(t){LILIN.forEach((f,i)=>f.scale.set(1,1.8+.3*Math.sin(t*12+i*2),1));LBUNK.forEach((l,i)=>l.intensity=l.userData.k*(.85+.15*Math.sin(t*9+i*1.3)+.05*Math.sin(t*23+i)));}
function rowanSofa(t,ek){H3(ROWAN,0,-4.1,0,ek);duduk(ROWAN,HB0[1]+1.4);napas(ROWAN,t,0);}
function wargaHP(t,ek,n=4){WARGA.slice(0,n).forEach((tk,i)=>{K3(tk,-6+i*3.6,-9.6+(i%2)*1.4,.25*(i%2?-1:1),ek);napas(tk,t,i);kasi(tk,0,-1.25,-1.0);tk.lengan[0].rotation.z=.35;tk.hp.visible=true;tk.L.rotation.x=.3;});}
function reel(R,t,v){R.REEL.forEach((g,i)=>g.rotation.z=-t*v*(i?1.2:1));}

const BIDIKAN=[
 /* 1 · tiga puluh tahun lalu sebuah kota hancur oleh bencana misterius; tak ada penyintas */
 {t:0,mode:'debu',loc:'R',c:CR,k:KR([48,34,52],[40,30,44],[0,14,-30],[0,12,-30],52),f:(t,u)=>{runtuhKota(GR,1);debu(RUIN,.35,t,1);}},
 {t:A[1]+5.0,mode:'debu',loc:'R',c:CR,k:KR([-14,5,12],[-11,5,10],[2,6,-26],[4,6,-26],50),f:t=>{runtuhKota(GR,1);debu(RUIN,.35,t,1);}},
 /* 2 · bulan lalu stasiun radio lokal menerima sinyal darurat dari kota itu; seorang pria minta tolong */
 {t:A[2],mode:'studio',loc:'S',c:CS,k:KS([3.5,6.4,10.5],[2.6,6,9],[-.6,3.9,-1],[-.6,3.9,-1],50),f:(t,u)=>{siaran(ELIAS,S3,SB0,t,'netral');dial(ST,t,u>.5?1.3:.8,u>.5);ELIAS.L.rotation.y=u>.55?.45:0;}},
 {t:A[2]+2.4,mode:'studio',loc:'S',c:CS,k:KS([-2.35,4.6,5.2],[-2.35,4.5,4.5],[-2.35,3.6,.5],[-2.35,3.6,.5],44),f:t=>{siaran(ELIAS,S3,SB0,t,'tegang');dial(ST,t,1.3+.3*Math.sin(t*30),true);}},
 {t:A[2]+5.0,mode:'gelap',loc:'B',c:CB,k:KBK([2.6,5.8,10.4],[2.2,5.6,9.4],[.6,4.4,-2],[.6,4.5,-2],48),f:t=>{penelepon(t,'tegang');lilin(t);}},
 /* 3 · awalnya semua mengira lelucon; sampai Elias berhasil berkomunikasi dua arah */
 {t:A[3],mode:'malam',loc:'H',c:CH,k:KH([1.2,5.2,6.6],[1,5.1,5.8],[1.2,4.2,-3],[1.2,4.2,-3],48),f:(t,u)=>{rowanSofa(t,u<.25?'netral':'seringai');LRAD.intensity=.8;JDLR[1].visible=false;
   ROWAN.L.rotation.y=.35;}},
 {t:A[3]+2.68,mode:'studio',loc:'S',c:CS,k:KS([.6,5.6,9.2],[.4,5.4,8],[0,4.4,-1.6],[0,4.4,-1.6],46),f:t=>{siaran(ELIAS,S3,SB0,t,'tegang','dengar');dial(ST,t,1.2,true);ST.ONAIR.material=M_ONAIR[1];}},
 {t:A[3]+5.3,mode:'gelap',loc:'B',c:CB,k:KBK([-1.8,5.6,8.8],[-1.5,5.5,8],[1,4.6,-1.6],[1,4.6,-1.6],46),f:t=>{penelepon(t,'kaget');lilin(t);}},
 /* 4 · pria itu menggambarkan kotanya, logistik yang hilang, orang-orang menanti pertolongan */
 {t:A[4],mode:'gelap',loc:'B',c:CB,k:KBK([4,6.2,10],[3.2,5.9,9],[1,3.8,-2.6],[1.4,3.8,-2.6],52),f:t=>{penelepon(t,'tegang');pengungsi(t,'tegang');lilin(t);}},
 {t:A[4]+2.16,mode:'gelap',loc:'B',c:CB,k:KBK([-4.4,4.6,3.4],[-6.6,4.6,3.4],[-4.4,3.4,-5],[-6.4,3.4,-5],48),f:t=>{lilin(t);}},
 {t:A[4]+3.68,mode:'gelap',loc:'B',c:CB,k:KBK([6.4,7.6,10.4],[6.2,7.2,9.4],[5.4,3.2,-2.2],[5.4,3.2,-2.2],46),f:t=>{pengungsi(t,'tegang');lilin(t);PENGUNGSI.forEach(tk=>tk.L.rotation.x=-.15);}},
 /* 5 · keluarga di kota kami menerima pesan dari kerabat yang konon tewas dalam bencana itu */
 {t:A[5],mode:'malam',loc:'K',c:CK,k:KK([0,5.2,4],[0,5.1,2.4],[0,4.4,-10],[0,4.4,-10],50),f:t=>{wargaHP(t,'netral');}},
 {t:A[5]+2.24,mode:'malam',loc:'H',c:CH,k:KH([1.8,5,6.2],[1.4,4.9,5.4],[.4,3.9,-2.6],[.4,3.9,-2.6],46),f:(t,u)=>{rowanSofa(t,u<.35?'netral':'kaget');JDLR[1].visible=false;
   if(u>.3){ROWAN.hp.visible=true;kasi(ROWAN,0,-1.25,-1.0);ROWAN.lengan[0].rotation.z=.3;ROWAN.L.rotation.x=.25;}}},
 {t:A[5]+4.7,mode:'malam',loc:'H',c:CH,k:KH([.3,4.7,-.25],[.3,4.3,-.3],[.3,1.85,-.4],[.3,1.85,-.4],42),f:t=>{JDLR[1].visible=false;}},
 /* 6 · pemerintah memerintahkan siaran dihentikan; Elias menolak */
 {t:A[6],mode:'studio',loc:'S',c:CS,k:KS([-5.4,6.2,9.4],[-4.6,6,8.4],[.6,4.2,-.6],[.6,4.2,-.6],50),f:t=>{siaran(ELIAS,S3,SB0,t,'tegang');dial(ST,t,1,false);
   PEJABAT.forEach((tk,i)=>{S3(tk,4.6+i*1.9,2.6+i*.8,-2.4+i*.3,'netral');napas(tk,t,i);});kasi(PEJABAT[0],1,-1.5,-.3);ELIAS.L.rotation.y=-.5;}},
 {t:A[6]+2.4,mode:'studio',loc:'S',c:CS,k:KS([-.1,5.2,1.2],[-.1,4.9,1.0],[-.1,2.6,-.25],[-.1,2.6,-.25],44),f:t=>{SURAT.visible=true;}},
 {t:A[6]+4.04,mode:'studio',loc:'S',c:CS,k:KS([.2,5.6,9.4],[.2,5.5,8.4],[0,4.4,-1.6],[0,4.4,-1.6],44),f:t=>{siaran(ELIAS,S3,SB0,t,'tegang','lipat');dial(ST,t,1,false);SURAT.visible=true;
   ELIAS.L.rotation.y=.25*Math.sin(t*7);ST.ONAIR.material=M_ONAIR[1];}},
 /* 7 · ia menyelidiki rekaman lama dan menemukan hal yang mengganggu */
 {t:A[7],mode:'studio',loc:'S',c:CS,k:KS([6.2,5.8,6.2],[6.0,5.6,5.2],[4.6,4.3,-2.6],[4.6,4.4,-2.6],46),f:t=>{S3(ELIAS,3.7,-2.3,.85,'netral');napas(ELIAS,t,0);kasi(ELIAS,1,-1.5,-.5);kasi(ELIAS,0,-.3,-.2);reel(ST,t,3);dial(ST,t,1,false);}},
 {t:A[7]+2.48,mode:'studio',loc:'S',c:CS,k:KS([5.4,5.8,3.4],[5.2,5.7,2.8],[3.8,4.7,-2.3],[3.8,4.7,-2.3],44),f:t=>{S3(ELIAS,3.7,-2.3,.6,'kaget');kasi(ELIAS,0,-1.3,-.6);kasi(ELIAS,1,-2.7,-2.1);ELIAS.lengan[1].rotation.z=.25;reel(ST,t,3);ELIAS.B.rotation.x=-.05;}},
 /* 8 · orang-orang di radio tidak menceritakan masa lalu, tapi peristiwa yang belum terjadi pada kami */
 {t:A[8],mode:'studio',loc:'S',c:CS,k:KS([3.2,6,4.4],[3.4,5.9,3.4],[2.7,4.8,-6.4],[2.7,4.8,-6.4],50),f:t=>{S3(ELIAS,.9,-6.0,.7,'tegang');napas(ELIAS,t,0);kasi(ELIAS,1,-2.0,-.3);ELIAS.lengan[1].rotation.z=-.5;}},
 {t:A[8]+2.96,mode:'studio',loc:'S',c:CS,k:KS([5,5.4,-2.6],[5,5.3,-3.6],[5,5.1,-7.6],[5,5.1,-7.6],48),f:t=>{}},
 /* 9 · jembatan runtuh, rumah sakit terbakar, kecelakaan kereta: semua ramalan terbukti */
 {t:A[9],mode:'siang',loc:'E',c:CE,k:KE([-26,12,34],[-22,11,30],[0,5,0],[0,4,0],48),f:(t,u)=>{jembatan(cl((u-.25)/.6));}},
 {t:A[9]+1.44,mode:'senja',loc:'E',c:CE,k:KE([102,8,40],[100,8,36],[90,10,-6],[90,11,-6],50),f:t=>{apiRS(t);}},
 {t:A[9]+2.88,mode:'senja',loc:'E',c:CE,k:KE([150,10,30],[154,9,28],[170,2,0],[176,2,0],48),f:(t,u)=>{kereta(u,t);}},
 {t:A[9]+4.04,mode:'studio',loc:'S',c:CS,k:KS([3.0,6,2.6],[3.2,5.8,1.6],[3.0,5.0,-7],[3.0,5.0,-7],52),f:t=>{ST.PAPAN.material.map=T_SEL2;S3(ELIAS,.9,-6.0,.5,'kaget');napas(ELIAS,t,0);ELIAS.B.rotation.x=-.05;}},
 /* 10 · Elias akhirnya paham: mereka menceritakan masa kini mereka */
 {t:A[10],mode:'studio',loc:'S',c:CS,k:KS([2.2,5.6,2.4],[1.8,5.5,1.2],[1.1,4.7,-6],[1.1,4.7,-6],46),f:t=>{ST.PAPAN.material.map=T_SEL2;S3(ELIAS,.9,-6.0,.25,'tegang');napas(ELIAS,t,0);}},
 {t:A[10]+2.24,mode:'debu',loc:'R',c:CR,k:KR([30,22,36],[26,21,32],[0,10,-30],[0,9,-30],50),f:t=>{runtuhKota(GR,1);debu(RUIN,.35,t,1);}},
 {t:A[10]+5.6,mode:'gelap',loc:'B',c:CB,k:KBK([3.2,5.6,10.2],[2.8,5.5,9.2],[1.8,4.2,-1.8],[1.8,4.2,-1.8],48),f:t=>{penelepon(t,'tegang');pengungsi(t,'tegang');lilin(t);}},
 /* 11 · kota mereka tiga puluh tahun di depan; kota kami ditakdirkan hancur oleh bencana yang sama */
 {t:A[11],mode:'studio',loc:'S',c:CS,k:KS([7.5,5.3,-4.2],[7.5,5.1,-4.8],[7.5,4.9,-7.6],[7.5,4.6,-7.6],46),f:t=>{ST.PAPAN.material.map=T_SEL2;}},
 {t:A[11]+2.68,mode:'senja',loc:'K',c:CK,k:KK([48,34,52],[44,32,48],[0,14,-30],[0,13,-30],52),f:t=>{}},
 {t:A[11]+6.0,mode:'debu',loc:'K',c:CK,k:KK([44,32,48],[42,31,46],[0,13,-30],[0,12,-30],52),f:(t,u)=>{const q=.7*cl(u/.85);runtuhKota(GK,q);debu(KOTA,q,t);GOY.k=.35;}},
 /* 12 · transmisi terakhir: suara Elias sendiri, lebih tua, lelah, ketakutan */
 {t:A[12],mode:'studio',loc:'S',c:CS,k:KS([-3.6,6.4,10.6],[-2.8,6.1,9.4],[-.4,4.1,-1],[-.4,4.1,-1],50),f:t=>{siaran(ELIAS,S3,SB0,t,'netral','dengar');dial(ST,t,1.2+.3*Math.sin(t*25),true);ST.ONAIR.material=M_ONAIR[Math.sin(t*6)>0?1:0];}},
 {t:A[12]+2.24,mode:'studio',loc:'S',c:CS,k:KS([.4,5.5,8.6],[.3,5.4,7.6],[0,4.5,-1.6],[0,4.5,-1.6],44),f:t=>{siaran(ELIAS,S3,SB0,t,'kaget','dengar');dial(ST,t,1.3,true);ST.ONAIR.material=M_ONAIR[1];}},
 {t:A[12]+4.4,mode:'merah',loc:'S2',c:CS2,k:KS2([3.8,6.2,10.4],[3.0,5.9,9.2],[0,4.2,-1.6],[0,4.3,-1.6],50),f:t=>{siaran(ELIAS_TUA,S23,SB2,t,'tegang','dengar');dial(ST2,t,.7+.3*Math.sin(t*19),true);
   ST2.LMEJA.intensity=1.4+.4*Math.sin(t*5);}},
 /* 13 · "Stop broadcasting. They can hear you now." (Elias tua berbicara: mulut bergerak) */
 {t:A[13],mode:'merah',loc:'S2',c:CS2,k:KS2([.4,5.6,9.6],[.3,5.4,8.2],[0,4.5,-1.6],[0,4.6,-1.6],44),f:t=>{siaran(ELIAS_TUA,S23,SB2,t,'tegang','dengar');mulut(ELIAS_TUA,t,'lain','tegang');
   dial(ST2,t,.8,true);ST2.LMEJA.intensity=1.4+.4*Math.sin(t*5);ELIAS_TUA.B.rotation.x=.06;}},
 /* 14 · transmisi berakhir; esok paginya setiap stasiun radio menyiarkan pesan yang sama */
 {t:A[14],mode:'studio',loc:'S',c:CS,k:KS([-2.4,5.6,8.4],[-2.2,5.5,7.6],[-1,4.2,-.6],[-1,4.2,-.6],46),f:(t,u)=>{siaran(ELIAS,S3,SB0,t,'kaget');dial(ST,t,u<.25?1:0,false);ST.LMEJA.intensity=.7;}},
 {t:A[14]+1.68,mode:'pagi',loc:'K',c:CK,k:KK([-34,9,10],[-30,8.6,9],[8,6,-11],[8,6,-11],50),f:(t,u)=>{WARGA.forEach((tk,i)=>{const x=-18+i*7.5-lerp(0,1.6,u)*(i%2?-1:1);K3(tk,x,-8.4+(i%2)*1.2,i%2?-Math.PI/2:Math.PI/2,'netral');
   if(u<.4)langkah(tk,t*3+i,.35);else{tk.L.rotation.x=-.3;eks(tk,'tegang');}});}},
 {t:A[14]+4.16,mode:'pagi',loc:'H',c:CH,k:KH([7.0,6.2,4.2],[6.6,6,3.4],[2.8,3.9,-3.4],[2.8,3.9,-3.4],50),f:t=>{H3(ROWAN,1.6,-2.4,1.2,'tegang');napas(ROWAN,t,0);JDLR[0].visible=false;LRAD.intensity=.9;}},
 /* 15 · "We know you're there. And we're not waiting another thirty years." (dari radio: tak ada mulut) */
 {t:A[15],mode:'pagi',loc:'K',c:CK,k:KK([18,4.6,-15.6],[17,4.8,-15],[6,6.4,-8.2],[6,6.6,-8.2],52),f:t=>{WARGA.slice(0,4).forEach((tk,i)=>{K3(tk,3+i*2.9,-8.2+(i%2)*1.3,Math.PI+(i-1.5)*.15,'tegang');tk.L.rotation.x=-.45;});}},
 {t:A[15]+1.36,mode:'pagi',loc:'H',c:CH,k:KH([-.6,5.6,5.6],[-.4,5.5,4.6],[1.6,4.6,-2.4],[1.6,4.6,-2.4],44),f:t=>{H3(ROWAN,1.6,-2.4,-.25,'kaget');napas(ROWAN,t,0);JDLR[0].visible=false;LRAD.intensity=.9;ROWAN.B.rotation.x=-.05;}},
 {t:TH,mode:'pagi',loc:'H',hitam:true,c:CH,k:KH([-.4,5.5,4.6],[-.4,5.5,4.6],[1.6,4.6,-2.4],[1.6,4.6,-2.4],44),f:t=>{H3(ROWAN,1.6,-2.4,-.25,'kaget');JDLR[0].visible=false;}},
];
BIDIKAN.forEach(S=>{S.k9=S.k;});
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
const LOKASI={S:STUD,S2:STUD2,B:BUNK,H:RMH,K:KOTA,R:RUIN,E:EVT};
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';if(tk.hp)tk.hp.visible=false;});SAPU.visible=false;GOY.k=0;
  SURAT.visible=false;GAGANG.visible=false;[ST,ST2].forEach(R=>{R.ONAIR.material=M_ONAIR[0];dial(R,t,1,false);});ST.PAPAN.material.map=T_SEL;ST.LMEJA.intensity=1.1;ST2.LMEJA.intensity=1.6;
  JDLR.forEach(o=>o.visible=true);LRAD.intensity=0;DEBU.forEach(o=>o.visible=false);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  for(const k in LOKASI)LOKASI[k].visible=S.loc===k;lampu(null,t);
  if(S.loc==='K'){runtuhKota(GK,0);PUINGK.forEach(o=>o.visible=false);}if(S.loc==='E'){jembatan(0);kereta(0,t);}
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

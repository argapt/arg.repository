/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(murder|alive|mother|accurate|victim|Rowan|name|bodies|hospital|burned|died|same|killing|consequences|screams|prison|existed|killed|count)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

const CR=b=>[[b[0],3,b[2]],12,[60,300]];
const CL=CR(LB),CI=CR(IBS),CK_=CR(KB_),CW=[[BB[0],3,BB[2]-10],20,[6,50]],CE=[[EB[0],6,EB[2]],40,[120,500]],CT=[[WB_[0],3,WB_[2]],20,[30,120]],CJ=[[JB[0],3,JB[2]],24,[80,300]],CS=CR(SB),CD=CR(DB);
const ez=(a,b,u)=>lerp(a,b,ease(cl(u)));
const LAIN=(tk,t,ek)=>mulut(tk,t,'lain',ek);
const di_=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const L3=di_(LB),I3=di_(IBS),K3=di_(KB_),W3=di_(WB_),J3=di_(JB),S3=di_(SB),D3=di_(DB);
const arah=(x0,z0,x1,z1)=>Math.atan2(x1-x0,z1-z0);
/* lobi: dua polisi di balik konter */
function polisi(t,bosan){L3(POLISI[0],-2.2,-4.4,0,bosan?'netral':'senyum');duduk(POLISI[0],LB[1]+1.6);L3(POLISI[1],5.4,-4.8,-.4,'netral');napas(POLISI[1],t,1);
  if(bosan){KORAN.visible=true;KORAN.position.set(LB[0]-2.2,LB[1]+4.6,LB[2]-3.2);KORAN.rotation.set(-.2,0,0);kasi(POLISI[0],0,-1.4,-.6);kasi(POLISI[0],1,-1.4,-.6);
    const y=Math.max(0,Math.sin((t-A[2])*1.4));kasi(POLISI[1],0,-2.9*y,-.8*y);eks(POLISI[1],y>.5?'melongo':'netral');}}
/* interogasi: pria duduk di kursi belakang (z -2,6) menghadap +z */
const priaDuduk=(t,ek)=>{I3(PRIA,0,-2.6,0,ek);duduk(PRIA,IBS[1]+1.6);kasi(PRIA,0,-.9,-.9);kasi(PRIA,1,-.9,-.9);};
const ibuDuduk=ek=>{K3(IBU,1.0,-.6,-Math.PI/2,ek);duduk(IBU,KB_[1]+1.95);};
function mayat(){SLOT.forEach(({s,z},i)=>{if(i>=MAYAT.length)return;baring(MAYAT[i],BB,s*3.8,z,-s*Math.PI/2,i%2?'tegang':'teriak');});}

const BIDIKAN=[
 /* 1 · tiap Senin seorang pria mengaku membunuh; semua "korbannya" masih hidup */
 {t:0,mode:'siang',loc:'L',c:CL,k:KL([-7.4,7,6.2],[-6.8,6.8,5.6],[1.5,4,-2],[1,4,-2],60),f:(t,u)=>{polisi(t,false);const k=cl(u*1.15);L3(PRIA,lerp(8,.5,k),lerp(4,-.4,k),k<1?arah(8,4,.5,-.4):Math.PI,'netral');if(k<1)langkah(PRIA,t*3,.35);else napas(PRIA,t,2);}},
 {t:A[1]+1.7,mode:'siang',loc:'L',c:CL,k:KL([1.2,6.4,-6.6],[1.1,6.3,-6.4],[.5,4.6,-.4],[.5,4.6,-.4],54),f:t=>{polisi(t,false);L3(PRIA,.5,-.4,Math.PI,'netral');napas(PRIA,t,2);kasi(PRIA,0,-.9,-.5);}},
 {t:A[1]+4.2,mode:'siang',loc:'L',c:CL,k:KL([1.6,5.4,-1.2],[.6,5.4,-1.2],[-8.7,5.4,-1.2],[-8.7,5.4,-1.2],56),f:t=>{}},
 /* 2 · polisi tak lagi peduli; lalu ia mengaku membunuh ibuku */
 {t:A[2],mode:'siang',loc:'L',c:CL,k:KL([-6.6,6.4,4.4],[-6.3,6.3,4.1],[-.4,4.4,-3.2],[-.4,4.4,-3.2],58),f:t=>{polisi(t,true);L3(PRIA,.5,-.4,Math.PI,'netral');napas(PRIA,t,2);kasi(PRIA,0,-.9,-.5);}},
 {t:A[2]+3.0,mode:'siang',loc:'L',c:CL,k:KL([.6,6.4,-.4],[.6,6,-.9],[.6,3.64,-2.1],[.6,3.64,-2.1],40),f:t=>{}},
 {t:A[2]+4.6,mode:'siang',loc:'L',c:CL,k:KL([0,5.6,6.4],[-.4,5.5,6.2],[-6.6,4.2,3.6],[-6.6,4.2,3.6],52),f:t=>{L3(ROWAN,-6.6,3.6,Math.PI/2,'kaget');duduk(ROWAN,LB[1]+1.65);ROWAN.L.rotation.y=-.35;}},
 /* 3 · Rowan menghadapinya; ia menggambarkan rumah, kamar ibu, kata-kata terakhirnya */
 {t:A[3],mode:'siang',loc:'I',c:CI,k:KI([1.6,7,12.5],[1.4,6.8,11.8],[1.2,4,-1.2],[1.2,4,-1.2],52),f:t=>{RI.DEPAN.visible=false;priaDuduk(t,'netral');napas(PRIA,t,2);I3(ROWAN,3,-1,-Math.PI/2+.2,'tegang');napas(ROWAN,t,0);}},
 {t:A[3]+1.3,mode:'sore',loc:'K',c:CK_,k:KM([-6.5,6,5.6],[-5,5.6,4.6],[2,3.6,-1.5],[2,3.6,-1.5],52),f:t=>{ibuDuduk('senyum');napas(IBU,t,1);}},
 {t:A[3]+3.8,mode:'sore',loc:'K',c:CK_,k:KM([-4.6,5.6,.6],[-4.3,5.5,.4],[1.0,4.6,-.6],[1.0,4.6,-.6],46),f:t=>{ibuDuduk('senyum');napas(IBU,t,1);LKMR.l.intensity=.6;}},
 /* 4 · semuanya tepat; siapa korban berikutnya? */
 {t:A[4],mode:'siang',loc:'I',c:CI,k:KI([-2.4,5.6,1.7],[-2.2,5.55,1.5],[3,4.8,-1],[3,4.8,-1],46),f:t=>{priaDuduk(t,'netral');I3(ROWAN,3,-1,-Math.PI/2+.2,'tegang');napas(ROWAN,t,0);}},
 {t:A[4]+2.7,mode:'siang',loc:'I',c:CI,k:KI([1.2,6.6,9],[1.1,6.4,8.4],[1,4.2,-1.4],[1,4.2,-1.4],50),f:t=>{RI.DEPAN.visible=false;priaDuduk(t,'netral');napas(PRIA,t,2);I3(ROWAN,2.6,-.6,-Math.PI/2+.35,'tegang');ROWAN.B.rotation.x=.12;kasi(ROWAN,0,-1.3,0);kasi(ROWAN,1,-1.3,0);}},
 /* 5 · ia tertawa: "There won't be a next victim, Rowan..." */
 {t:A[5],mode:'siang',loc:'I',c:CI,k:KI([.6,5.6,4.2],[.5,5.5,3.9],[0,4.6,-2.6],[0,4.6,-2.6],46),f:t=>{priaDuduk(t,'seringai');PRIA.B.position.y=.06*Math.abs(Math.sin(t*14));PRIA.L.rotation.x=-.15;}},
 {t:A[5]+1.1,mode:'siang',loc:'I',c:CI,k:KI([-1.8,5.6,4],[-1.6,5.5,3.7],[0,4.5,-2.6],[0,4.5,-2.6],46),f:t=>{priaDuduk(t,'senyum');LAIN(PRIA,t,'senyum');napas(PRIA,t,2);}},
 /* 6 · aku tak pernah memberitahukan namaku; lalu ia menyebut sesuatu yang tak diketahui orang lain */
 {t:A[6],mode:'siang',loc:'I',c:CI,k:KI([-2.4,5.6,1.7],[-2.3,5.55,1.5],[3,4.8,-1],[3,4.8,-1],46),f:t=>{priaDuduk(t,'netral');I3(ROWAN,3,-1,-Math.PI/2+.2,'kaget');napas(ROWAN,t,0);}},
 {t:A[6]+2.3,mode:'siang',loc:'I',c:CI,k:KI([2.4,5.2,3.6],[2.1,5.1,3.3],[0,4.4,-2.3],[0,4.4,-2.3],46),f:t=>{priaDuduk(t,'tegang');PRIA.B.rotation.x=.25;LINT.l.intensity=1.2;LINT.k.rotation.z=.08*Math.sin(t*2);}},
 /* 7 · tubuh-tubuh di bawah rumah sakit; "Last time, you burned that place down" */
 {t:A[7],mode:'gelap',loc:'W',c:CW,k:KWB([0,6.4,4],[0,6.2,2.6],[-4,2.6,-9],[-4,2.6,-11],52),f:t=>{mayat();}},
 {t:A[7]+2.9,mode:'siang',loc:'I',c:CI,k:KI([-1.2,5.4,4],[-1,5.3,3.7],[0,4.6,-2.6],[0,4.6,-2.6],44),f:t=>{priaDuduk(t,'netral');LAIN(PRIA,t,'netral');PRIA.B.rotation.x=.2;LINT.l.intensity=1.4;}},
 {t:A[7]+5.0,mode:'malam',loc:'E',c:CE,k:KE([16,8,46],[12,9,40],[0,12,-6],[0,12,-6],52),f:t=>{terbakar(t);}},
 /* 8 · tiap kali ia mati, dunia kembali ke hari yang sama */
 {t:A[8],mode:'siang',loc:'I',c:CI,k:KI([1.2,6.4,9.5],[1.1,6.3,9],[1,4.2,-1.4],[1,4.2,-1.4],50),f:t=>{RI.DEPAN.visible=false;priaDuduk(t,'netral');const s=ease(cl((t-A[8]-.1)/.25));I3(ROWAN,2.6,-.6,-Math.PI/2+.35,'teriak');ROWAN.B.rotation.x=.12*s;kasi(ROWAN,0,-.6-1.0*s,0);kasi(ROWAN,1,-.6-1.0*s,0);GOY.k=t<A[8]+.6&&t>A[8]+.3?.15:0;}},
 {t:A[8]+1.9,mode:'gelap',loc:'T',c:CT,k:KT([0,4,13],[0,4.6,11],[0,6.5,-6],[0,7,-8],56),f:t=>{const k=ease(cl((t-A[8]-1.9)/.8));W3(PRIA,0,0,0,'kaget');PRIA.T.rotation.x=-Math.PI/2*k;PRIA.T.position.y=WB_[1]+.5*k;
   putarJam(t,t>A[8]+3.4?-14:.6);}},
 {t:A[8]+4.0,mode:'siang',loc:'L',c:CL,k:KL([5.6,5.6,-2.4],[5.6,5.6,-3.4],[5.6,5.6,-6.8],[5.6,5.6,-6.8],44),f:t=>{}},
 /* 9 · mula-mula untuk lari dari kesalahan; lalu membunuh tanpa akibat */
 {t:A[9],mode:'siang',loc:'J',c:CJ,k:KJ([9,5,6],[8,5,5],[1,3,-5.5],[1.2,3,-5.5],50),f:t=>{const t0=A[9]+.9,k=cl((t-t0)/.6),m=cl((t-A[9]-2.3)/.6);pot(k,m);
   J3(PRIA,lerp(-2,1,cl((t-A[9])/.9)),-4.6,Math.PI/2,t>t0+.6&&m<1?'kaget':m>=1?'senyum':'netral');if(t<t0)langkah(PRIA,t*3,.35);else napas(PRIA,t,2);}},
 {t:A[9]+3.4,mode:'merah',loc:'J',c:CJ,k:KJ([2,6,11.5],[1.6,5.8,10.6],[0,2.6,.6],[0,2.8,.6],52),f:t=>{LMERAH.intensity=3;pot(0,1);J3(PRIA,0,-1,0,'seringai');napas(PRIA,t,2);
   [[KORBAN[0],-3.2,1.4,.6],[KORBAN[1],3.4,.8,-1.1],[KORBAN[2],-.6,3.8,2.4]].forEach(([tk,x,z,r])=>telungkup(tk,JB,x,z,r));}},
 /* 10 · rasa bersalah; korban-korban kembali; hanya ia yang ingat jeritan mereka */
 {t:A[10],mode:'gelap',loc:'T',c:CT,k:KT([5,5,9],[4,4.6,8],[0,2.8,0],[0,2.8,0],50),f:t=>{W3(PRIA,0,0,0,'tegang');duduk(PRIA,WB_[1]+.5);kasi(PRIA,0,-2.7,-1.7);kasi(PRIA,1,-2.7,-1.7);PRIA.L.rotation.x=.35;putarJam(t,.3);}},
 {t:A[10]+4.1,mode:'gelap',loc:'T',c:CT,k:KT([0,11,14],[0,12,12],[0,2,0],[0,2,0],56),f:t=>{W3(PRIA,0,0,0,'tegang');duduk(PRIA,WB_[1]+.5);kasi(PRIA,0,-2.7,-1.7);kasi(PRIA,1,-2.7,-1.7);PRIA.L.rotation.x=.35;putarJam(t,.3);
   KORBAN.forEach((tk,i)=>{const a=i/KORBAN.length*Math.PI*2+.4,x=Math.sin(a)*6.4,z=Math.cos(a)*6.4;W3(tk,x,z,arah(x,z,0,0),'netral');napas(tk,t,i);});}},
 {t:A[10]+6.1,mode:'merah',loc:'T',c:CT,k:KT([0,4.8,6.4],[0,4.7,6],[0,3.6,0],[0,3.6,0],48),f:t=>{W3(PRIA,0,0,0,'teriak');duduk(PRIA,WB_[1]+.5);kasi(PRIA,0,-2.9,-2.1);kasi(PRIA,1,-2.9,-2.1);GOY.k=.12;putarJam(t,.3);
   KORBAN.forEach((tk,i)=>{const a=i/KORBAN.length*Math.PI*2+.4,x=Math.sin(a)*6.4,z=Math.cos(a)*6.4;W3(tk,x,z,arah(x,z,0,0),'teriak');});}},
 /* 11 · ingin dipenjara seumur hidup; tak ada pengadilan yang bisa menghukumnya */
 {t:A[11],mode:'siang',loc:'S',c:CS,k:KS([0,5,10],[0,4.8,8.6],[0,3.8,-3],[0,3.8,-3],48),f:t=>{S3(PRIA,0,-3.1,0,'senyum');duduk(PRIA,SB[1]+1.9);napas(PRIA,t,2);}},
 {t:A[11]+2.9,mode:'siang',loc:'D',c:CD,k:KD([10,7,8],[9,6.6,7],[-1,4,-3],[-1,4,-3],56),f:t=>{D3(HAKIM,0,-9.4,0,'netral');duduk(HAKIM,DB[1]+3.4);
   const b=t>A[11]+4.3?Math.max(0,Math.sin(Math.min(Math.PI,(t-A[11]-4.3)*9))):0;kasi(HAKIM,0,-1.6+.9*b,-.6);PALU.rotation.x=-.9*b;D3(PRIA,-4.2,3.2,Math.PI,'tegang');napas(PRIA,t,2);}},
 /* 12 · sebelum pergi: berapa kali ia membunuh ibuku? */
 {t:A[12],mode:'siang',loc:'I',c:CI,k:KI([-1,6.4,6.4],[-1.3,6.3,6],[-3.4,4.2,-3.6],[-3.4,4.2,-3.6],56),f:t=>{RI.P.rotation.y=1.2;priaDuduk(t,'netral');I3(ROWAN,-6,-5.6,arah(-6,-5.6,0,-2.6),'tegang');napas(ROWAN,t,0);}},
 /* 13 · ia menunduk: "Which time do you want me to count?" */
 {t:A[13],mode:'siang',loc:'I',c:CI,k:KI([1.2,5.4,3.8],[1.1,5.3,3.5],[0,4.4,-2.6],[0,4.3,-2.6],46),f:t=>{priaDuduk(t,'tegang');PRIA.L.rotation.x=.38*ease(cl((t-A[13])/.8));LAIN(PRIA,t,'tegang');LINT.l.intensity=1.5;}},
 {t:A[13]+3.35,mode:'siang',loc:'I',c:CI,k:KI([-1.2,5.8,-2.2],[-1.5,5.75,-2.4],[-6,5,-5.6],[-6,5,-5.6],50),f:t=>{RI.P.rotation.y=1.2;I3(ROWAN,-6,-5.6,arah(-6,-5.6,0,-2.6),'kaget');LINT.l.intensity=1.5;}},
 {t:TH,mode:'siang',loc:'I',hitam:true,c:CI,k:KI([-2.6,5.4,-3.9],[-3,5.35,-4.1],[-6,5,-5.6],[-6,5,-5.6],44),f:t=>{}},
];
BIDIKAN.forEach(S=>{S.k9=S.k;});
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
const WLUAR={siang:'#9ccbf0',sore:'#f0a070',malam:'#0d1530',pagi:'#ffe2b0',gelap:'#05050a',merah:'#3a0a10'};
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);tk.B.rotation.set(0,0,0);tk.T.rotation.order='XYZ';});SAPU.visible=false;GOY.k=0;
  KORAN.visible=false;RI.DEPAN.visible=true;PALU.rotation.set(0,0,0);LMERAH.intensity=0;RI.P.rotation.y=0;LINT.k.rotation.set(0,0,0);LINT.l.intensity=2.2;LKMR.l.intensity=1.2;
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  LOBI.visible=S.loc==='L';INT.visible=S.loc==='I';KMRI.visible=S.loc==='K';RSBAWAH.visible=S.loc==='W';RSAKIT.visible=S.loc==='E';WAKTU.visible=S.loc==='T';JLN.visible=S.loc==='J';SEL.visible=S.loc==='S';SIDANG.visible=S.loc==='D';lampu(null,t);
  if(RK.LUAR)RK.LUAR.material.color.copy(C(WLUAR[S.mode]||'#9ccbf0'));
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

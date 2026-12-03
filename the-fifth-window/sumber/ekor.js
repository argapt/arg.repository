/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/[.,!?]+$/,'').replace(/["“”]/g,'').replace(/[.,!?]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color='#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}
/* teks ukur di layar (adegan 9) */
const KT=document.createElement('div');KT.style.cssText='position:absolute;left:50%;top:15%;transform:translate(-50%,0);text-align:center;font:900 54px/1.15 Arimo,Arial,sans-serif;color:#fff;text-shadow:0 0 0 #000,3px 3px 0 #000,-3px -3px 0 #000,3px -3px 0 #000,-3px 3px 0 #000;opacity:0;white-space:nowrap';$('#hud').appendChild(KT);

const CE=[[EB[0],10,EB[2]+10],30,[90,500]],CH=[[HB[0],4,HB[2]],18,[90,400]],CR=[[RB[0],4,RB[2]],10,[60,300]];
const ez=(a,b,u)=>lerp(a,b,ease(cl(u)));
const E3=(tk,x,z,ry,ek)=>taruh(tk,EB[0]+x,EB[1],EB[2]+z,ry,ek),H3=(tk,x,z,ry,ek)=>taruh(tk,HB[0]+x,HB[1],HB[2]+z,ry,ek),R3=(tk,x,z,ry,ek)=>taruh(tk,RB[0]+x,RB[1],RB[2]+z,ry,ek);
const LAIN=(tk,t,ek)=>mulut(tk,t,'lain',ek);
const MY=[ROWAN,ROWAN_PJ,ANAK_PJ,ANAK_JP,IBU,AYAH,KAKAK,MAKHLUK];
/* anak di jendela kelima: pj=false => baju Rowan hari ini */
function anakJendela(tk,t,ek='tegang'){taruh(tk,EB[0]+10.3,EB[1]+8.15,EB[2]-3.2,0,ek);napas(tk,t,1);return tk;}
const JENDELA5=(gelap)=>{kacaKe5.opacity=gelap?.97:.16;kacaKe5.color.copy(C(gelap?'#05060c':'#16264a'));LHID.visible=!gelap;};
const PUTAR=t=>{JARJ[0].rotation.z=t*1.9;JARJ[1].rotation.z=t*.16;};
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const BIDIKAN=[
 /* 1a · luar, senja: lima jendela */
 {t:0,mode:'senja',loc:'E',c:CE,k:KE([-3,11,40],[0,11.5,29],[0,11.5,0],[2,11.5,0],56),f:t=>{JENDELA5(false);}},
 /* 1b · lorong: dari dalam hanya empat */
 {t:A[1]+3.15,mode:'malam',loc:'H',c:CH,k:KH([-12.5,4.8,1.2],[-10.5,4.8,1],[2,4.4,-.5],[3,4.4,-.5],54),f:t=>{H3(ROWAN,-4+.2*(t-A[1]-3),.3,Math.PI/2,'netral');langkah(ROWAN,t*3.2,.22);}},
 /* 2a · menghitung dengan jari */
 {t:A[2],mode:'malam',loc:'H',c:CH,k:KH([-9.5,5,1.6],[-8.8,4.9,1.4],[-2,4.5,.5],[-2,4.5,.5],36),f:t=>{H3(ROWAN,-2,.5,-Math.PI/2,'tegang');napas(ROWAN,t,0);kasi(ROWAN,0,-1.6,-1.0);}},
 /* 2b-2e · jendela: kamar orang tua, kamar mandi, lorong, kamar Rowan */
 {t:A[2]+1.35,mode:'malam',loc:'R',c:CR,k:KR([-4.8,4.6,-4],[-3.4,4.6,-3],[1.5,3.6,5],[1.5,3.8,5],60),f:t=>{ruangVarian(0);}},
 {t:A[2]+2.4,mode:'malam',loc:'R',c:CR,k:KR([4.2,4.6,-4],[3,4.6,-3.2],[-1,3.6,5],[-1,3.8,5],60),f:t=>{ruangVarian(1);}},
 {t:A[2]+3.05,mode:'malam',loc:'H',c:CH,k:KH([-6,5,-1.5],[-6,5.05,-.8],[-6,5.1,3],[-6,5.1,3],44),f:t=>{}},
 {t:A[2]+4.05,mode:'malam',loc:'R',c:CR,k:KR([4.8,4.6,-3.4],[3.4,4.6,-2.8],[-1.5,3.6,5],[-1.5,3.8,5],60),f:t=>{ruangVarian(3);}},
 /* 2f · luar: jendela kelima */
 {t:A[2]+5.55,mode:'senja',loc:'E',c:CE,k:KE([7,12.6,24],[9.6,12.4,13],[11.2,12.2,0],[11.2,12.1,0],34),f:t=>{JENDELA5(false);LHID.visible=false;}},
 /* 3a · ibu menjatuhkan piring */
 {t:A[3],mode:'malam',loc:'H',c:CH,k:KH([-1.5,5.2,2.5],[-.5,5.1,2.2],[1,4.4,0],[1.6,4.4,0],40),f:t=>{H3(ROWAN,-.6,.7,Math.PI/2,'tegang');napas(ROWAN,t,0);H3(IBU,2.8,.2,-Math.PI/2,'tegang');kasi(IBU,0,-1.2,-1.1);piringAksi(IBU,t,A[3]+1.29,HB[1]);LAIN(IBU,t,'tegang');}},
 {t:A[3]+1.2,mode:'malam',loc:'H',c:CH,k:KH([1.5,2.0,2.1],[1.6,1.7,1.9],[2.8,1.2,.1],[2.8,.8,.1],36),f:t=>{H3(IBU,2.8,.2,-Math.PI/2,'kaget');kasi(IBU,0,-1.2,-1.1);piringAksi(IBU,t,A[3]+1.29,HB[1]);}},
 {t:A[3]+2.5,mode:'malam',loc:'H',c:CH,k:KH([2.8,5,2.0],[2.8,5,1.6],[2.8,4.7,.2],[2.8,4.7,.2],26),f:t=>{H3(IBU,2.8,.2,0,'tegang');napas(IBU,t,1);piringAksi(IBU,t,A[3]+1.29,HB[1]);LAIN(IBU,t,'tegang');}},
 {t:A[3]+4.6,mode:'malam',loc:'H',c:CH,k:KH([-.6,5,2.0],[-.6,5,1.6],[-.6,4.7,.5],[-.6,4.7,.5],26),f:t=>{H3(ROWAN,-.6,.5,0,'tegang');napas(ROWAN,t,0);piringAksi(IBU,t,A[3]+1.29,HB[1]);}},
 /* 4 · mengukur lorong dan kamar */
 {t:A[4],mode:'malam',loc:'H',c:CH,k:KH([-8,4.2,2.6],[6,4.2,2.6],[-6,3.6,0],[8,3.6,0],52),f:(t,u)=>{const x=lerp(-10,9,u);H3(ROWAN,x,.4,Math.PI/2,'netral');langkah(ROWAN,t*3.4,.3);kasi(ROWAN,0,-1.3,-.4);meteran(ROWAN,new THREE.Vector3(HB[0]-14.5,HB[1]+.5,HB[2]-.4));}},
 {t:A[4]+2.3,mode:'malam',loc:'R',c:CR,k:KR([-1,5.5,4.4],[1,5.4,4.2],[0,4.3,-.5],[0,4.2,-.5],50),f:(t,u)=>{ruangVarian(3);R3(ROWAN,lerp(-1,3,u),.5,-Math.PI/2,'tegang');langkah(ROWAN,t*2.6,.25);kasi(ROWAN,0,-1.4,-.3);meteran(ROWAN,new THREE.Vector3(RB[0]+5.6,RB[1]+.9,RB[2]-3));}},
 {t:A[4]+4.3,mode:'malam',loc:'H',c:CH,k:KH([-14,5.6,.2],[-12,5.6,.1],[8,3.8,-.4],[12,3.6,-.4],60),f:t=>{H3(ROWAN,3.5,0,-Math.PI/2,'tegang');napas(ROWAN,t,0);}},
 {t:A[4]+5.45,mode:'malam',loc:'H',c:CH,k:KH([2,5.4,1.6],[8.8,5.2,1],[14,4.4,0],[14,4.4,0],44),f:t=>{LHL[2].intensity=1.1+.4*Math.sin(t*9);}},
 /* 5 · ayah menangkap lengan Rowan */
 {t:A[5],mode:'malam',loc:'H',c:CH,k:KH([7.2,5.2,2.4],[8.2,5.2,2.2],[11,4.2,-.2],[11.6,4.2,-.2],42),f:t=>{H3(ROWAN,10.2,.1,Math.PI/2,'tegang');kasi(ROWAN,0,-1.55,-.2);napas(ROWAN,t,0);}},
 {t:A[5]+1.85,mode:'malam',loc:'H',c:CH,k:KH([7.5,5.2,2.4],[8.2,5.2,2.2],[10.5,4.4,-.2],[10.5,4.4,-.2],36),f:t=>{H3(ROWAN,10.2,.1,Math.PI/2,'tegang');kasi(ROWAN,0,-1.55,-.2);H3(AYAH,8.0,-.2,Math.PI/2,'tegang');kasi(AYAH,0,-1.5,-.1);GOY.k=.25;}},
 {t:A[5]+2.95,mode:'malam',loc:'H',c:CH,k:KH([8.2,5,2.1],[8.2,5,1.7],[8.2,4.7,-.3],[8.2,4.7,-.3],26),f:t=>{H3(AYAH,8.2,-.3,0,'tegang');LAIN(AYAH,t,'tegang');napas(AYAH,t,0);}},
 /* 6 · malam: anak di jendela kelima */
 {t:A[6],mode:'malam',loc:'E',c:CE,k:KE([1.5,7,38],[3.5,8,31],[7,11,0],[10,12,0],46),f:(t,u)=>{JENDELA5(false);E3(ROWAN_PJ,ez(2,6,u),ez(28,20,u),Math.PI,'netral');langkah(ROWAN_PJ,t*3,.3);anakJendela(ANAK_PJ,t,'netral');pudar(ANAK_PJ,cl((t-A[6]-3.0)/.6));}},
 {t:A[6]+2.0,mode:'malam',loc:'E',c:CE,k:KE([6,11.6,26],[8,12,18],[11,12,0],[11,12.2,0],38),f:t=>{JENDELA5(false);anakJendela(ANAK_PJ,t,'netral');pudar(ANAK_PJ,cl((t-A[6]-3.0)/.6));}},
 {t:A[6]+3.9,mode:'malam',loc:'E',c:CE,k:KE([10.6,12,10],[10.6,12,8.5],[10.4,12.2,-3],[10.4,12.4,-3],26),f:t=>{JENDELA5(false);anakJendela(ANAK_PJ,t,'netral');}},
 /* 7 · Rowan mengira ada anak lain */
 {t:A[7],mode:'malam',loc:'E',c:CE,k:KE([5.4,5,21],[5.2,5,20],[5,4.7,16],[5,4.7,16],30),f:t=>{E3(ROWAN_PJ,5,16,0,'tegang');napas(ROWAN_PJ,t,0);}},
 {t:A[7]+2.2,mode:'malam',loc:'E',c:CE,k:KE([8,12,22],[9,12.2,19],[10.8,12,0],[10.8,12.2,0],32),f:t=>{JENDELA5(false);anakJendela(ANAK_PJ,t,'tegang');}},
 /* 8 · wallpaper biru dan jam yang mundur */
 {t:A[8],mode:'malam',loc:'E',c:CE,k:KE([2,5,22],[3,5,21],[5.5,5.2,16],[5.5,5.2,16],34),f:t=>{E3(ROWAN_PJ,5.5,16,0,'kaget');napas(ROWAN_PJ,t,0);}},
 {t:A[8]+2.0,mode:'malam',loc:'E',c:CE,k:KE([11,12.6,12],[11,12.6,9.6],[11.2,12,-4],[11.2,12.2,-4],28),f:t=>{JENDELA5(false);anakJendela(ANAK_PJ,t,'tegang');PUTAR(t);}},
 {t:A[8]+5.4,mode:'malam',loc:'E',c:CE,k:KE([7,5,22],[7,5,21],[5.5,5.2,16],[5.5,5.2,16],34),f:t=>{E3(ROWAN_PJ,5.5,16,.5,'tegang');napas(ROWAN_PJ,t,0);}},
 {t:A[8]+7,mode:'malam',loc:'E',c:CE,k:KE([12.2,13.6,7],[12.4,13.5,5.2],[12.4,13.4,-6.8],[12.4,13.4,-6.8],20),f:t=>{JENDELA5(false);anakJendela(ANAK_PJ,t,'tegang');PUTAR(t);}},
 /* 9 · pagi: rumah memendek 12 inci */
 {t:A[9],mode:'pagi',loc:'E',c:CE,k:KE([-4,6,26],[2,6,24],[-4,5,2],[0,5,2],55),f:(t,u)=>{JENDELA5(false);LHID.visible=false;const x=lerp(-12,-2,u);E3(ROWAN,x,5,Math.PI/2,'netral');langkah(ROWAN,t*3.4,.3);kasi(ROWAN,0,-1.3,-.4);meteran(ROWAN,new THREE.Vector3(EB[0]-14,EB[1]+.5,EB[2]+4));
    if(t>A[9]+2.7){KT.style.opacity=1;KT.innerHTML='HOUSE LENGTH<br>62 FT &rarr; 61 FT<br><span style="color:#ff4a3a;font-size:84px">-12 IN</span>';}}},
 {t:A[9]+3.0,mode:'pagi',loc:'H',c:CH,k:KH([-.5,5.2,2.4],[.5,5.1,2.1],[0,4.4,.3],[.6,4.4,.3],40),f:t=>{kacaH.color.copy(C('#cfe0f2'));H3(ROWAN,-1.6,.6,Math.PI/2,'tegang');kasi(ROWAN,0,-1.2,-.8);H3(AYAH,2,.2,-Math.PI/2,'netral');napas(AYAH,t,1);}},
 {t:A[9]+6.2,mode:'pagi',loc:'H',c:CH,k:KH([2,5,2.0],[2,5,1.6],[2,4.7,.2],[2,4.7,.2],26),f:t=>{kacaH.color.copy(C('#cfe0f2'));H3(AYAH,2,.2,0,'tegang');napas(AYAH,t,1);}},
 {t:A[9]+8.7,mode:'pagi',loc:'H',c:CH,k:KH([2,5,1.9],[2,5,1.4],[2,4.7,.2],[2,4.7,.2],24),f:t=>{kacaH.color.copy(C('#cfe0f2'));H3(AYAH,2,.2,0,'tegang');LAIN(AYAH,t,'tegang');}},
 /* 10 · ruangan menghilang */
 {t:A[10],mode:'malam',loc:'H',c:CH,k:KH([2,5.2,2.4],[4,5.1,2.2],[7,4.4,-.2],[8,4.4,-.2],44),f:t=>{H3(AYAH,6.4,.2,-Math.PI/2,'tegang');H3(ROWAN,4.3,.4,Math.PI/2,'tegang');napas(ROWAN,t,0);napas(AYAH,t,1);}},
 {t:A[10]+3.5,mode:'malam',loc:'H',c:CH,k:KH([5,4.8,2.2],[7,4.8,2],[9,4.2,-3],[9,4.2,-3],36),f:t=>{PMH[3].g.visible=true;const tt=t-(A[10]+3.64);const e=cl(tt/1.3);PMH[3].dr.scale.x=Math.max(.001,1-e);PMH[3].dr.position.x=-2*e;BEKAS.visible=tt>1;BEKAS.material.opacity=.55*cl(tt-1);if(tt>1.0)PMH[3].g.visible=false;}},
 {t:A[10]+6.7,mode:'malam',loc:'H',c:CH,k:KH([5,5,1.8],[6,5,1.6],[8,4.5,-.2],[8,4.5,-.2],30),f:t=>{BEKAS.visible=true;H3(AYAH,8,.2,0,'tegang');napas(AYAH,t,1);}},
 /* 11 · kakak di jendela, pintu yang tidak ada */
 {t:A[11],mode:'malam',loc:'E',c:CE,k:KE([0,5,34],[2,6,29],[8,10,0],[10,11,0],50),f:t=>{JENDELA5(false);E3(AYAH,-3.2,18,Math.PI,'tegang');E3(IBU,-1,18,Math.PI,'tegang');anakJendela(KAKAK,t,'tegang');}},
 {t:A[11]+4.5,mode:'malam',loc:'H',c:CH,k:KH([3,4.8,2.2],[5,4.8,2.2],[9,4,-3],[9,4,-3],40),f:t=>{BEKAS.visible=true;}},
 {t:A[11]+6.6,mode:'malam',loc:'H',c:CH,k:KH([4,5.2,1.6],[10,5,.8],[14,4.4,0],[14,4.4,0],40),f:t=>{BEKAS.visible=true;}},
 /* 12 · lemari: makhluk berwajah kakak, ratusan kamar */
 {t:A[12],mode:'malam',loc:'H',c:CH,k:KH([5,5,1.2],[9.5,4.9,.6],[14,4.4,0],[14,4.4,0],40),f:t=>{BEKAS.visible=true;}},
 {t:A[12]+3.5,mode:'malam',loc:'H',c:CH,k:KH([7.5,5.2,1.8],[8.6,5.1,1.5],[13,4.6,0],[13,4.5,0],44),f:t=>{BEKAS.visible=true;H3(AYAH,10.4,-.9,Math.PI/2,'tegang');kasi(AYAH,0,-1.5,-.2);kasi(AYAH,1,-1.5,-.2);lemariBuka(1.9*ease(cl((t-A[12]-4.0)/1.6)));LLEM.intensity=2*cl((t-A[12]-4.0)/1.2);}},
 {t:A[12]+6.4,mode:'malam',loc:'H',c:CH,k:KH([5,2.6,1.2],[6.5,2.3,.8],[12.5,3.6,0],[12.5,3.5,0],46),f:(t,u)=>{BEKAS.visible=true;lemariBuka(1.9);LLEM.intensity=2;const m=H3(MAKHLUK,ez(14.8,11.4,u),0,-Math.PI/2,'tegang');m.B.rotation.x=.7;kasi(MAKHLUK,0,-1.8,-.3);kasi(MAKHLUK,1,-1.8,-.3);m.L.rotation.x=.3;H3(AYAH,6,-.2,Math.PI/2,'kaget');}},
 {t:A[12]+9.4,mode:'malam',loc:'H',c:CH,k:KH([13,4.5,0],[21,4.5,0],[40,4.5,0],[46,4.5,0],62),f:t=>{BEKAS.visible=true;lemariBuka(1.9);LLEM.intensity=2;GOY.k=.2;}},
 /* 13 · rumah dimakan ruang demi ruang */
 {t:A[13],mode:'malam',loc:'H',c:CH,k:KH([-15,4.8,.6],[-13,4.8,.6],[8,4.2,-.4],[4,4.2,-.4],54),f:(t,u)=>{BEKAS.visible=true;H3(ROWAN,-8,.4,Math.PI/2,'tegang');napas(ROWAN,t,0);VOIDH.visible=true;VOIDH.position.x=lerp(17,-3,ease(cl((t-A[13])/5.4)));LHL.forEach((l,i)=>l.intensity=1.5+.5*Math.sin(t*(7+i*3)));GOY.k=.2;}},
 {t:A[13]+5.5,mode:'malam',loc:'H',c:CH,k:KH([6,5,1.6],[8,5,1.2],[13,4.4,0],[13,4.4,0],42),f:t=>{BEKAS.visible=true;H3(AYAH,10.6,0,Math.PI/2,'tegang');kasi(AYAH,0,-1.5,-.2);kasi(AYAH,1,-1.5,-.2);}},
 /* 14 · tiga ketukan, suara yang mirip Rowan */
 {t:A[14],mode:'malam',loc:'H',c:CH,k:KH([2,5.4,2.4],[4,5.3,2.2],[11,4.4,-.2],[12,4.4,-.2],46),f:t=>{BEKAS.visible=true;H3(AYAH,8.6,.1,Math.PI/2,'kaget');H3(IBU,6.8,.5,Math.PI/2,'kaget');H3(ROWAN,4.8,.2,Math.PI/2,'tegang');[AYAH,IBU,ROWAN].forEach((k,i)=>napas(k,t,i));const k=[1.4,2.4,3.4].some(a=>t>A[14]+a&&t<A[14]+a+.12);lemariBuka(k?.05:0);}},
 {t:A[14]+4.4,mode:'malam',loc:'H',c:CH,k:KH([9.5,4.8,.8],[11,4.7,.5],[12.5,4.6,0],[12.5,4.6,0],30),f:t=>{BEKAS.visible=true;lemariBuka(.05*Math.abs(Math.sin(t*40)));GOY.k=.4;}},
 {t:A[14]+7.2,mode:'malam',loc:'H',c:CH,k:KH([4.8,5,2.0],[4.8,5,1.6],[4.8,4.7,.2],[4.8,4.7,.2],26),f:t=>{BEKAS.visible=true;H3(ROWAN,4.8,.2,0,'melongo');napas(ROWAN,t,0);}},
 /* 15 · pintu kamar Rowan hilang */
 {t:A[15],mode:'malam',loc:'H',c:CH,k:KH([-1,5,2.2],[1,5,2.0],[3,4.2,-3],[3,4.2,-3],40),f:t=>{BEKAS.visible=true;H3(AYAH,3,.4,Math.PI,'tegang');const tt=t-(A[15]+2.57);pintuH(2,tt>0);if(tt>-.3&&tt<0)PMH[2].dr.position.x=.08*Math.sin(t*90);}},
 {t:A[15]+3.5,mode:'malam',loc:'H',c:CH,k:KH([3,4.6,1.5],[3,4.6,1.2],[3,4.2,-3],[3,4.2,-3],30),f:t=>{BEKAS.visible=true;pintuH(2,true);}},
 {t:A[15]+5.2,mode:'malam',loc:'H',c:CH,k:KH([3,5,1.9],[3,5,1.6],[3,4.7,.2],[3,4.7,.2],26),f:t=>{BEKAS.visible=true;pintuH(2,true);H3(IBU,3,.2,0,'teriak');GOY.k=.5;}},
 /* 16 · Rowan lari keluar, anak memakai baju Rowan */
 {t:A[16],mode:'malam',loc:'E',c:CE,k:KE([1.5,6,38],[3.5,8,32],[4,6,6],[8,11,0],46),f:(t,u)=>{JENDELA5(false);const r=cl((t-A[16])/1.7),ry=t<A[16]+1.8?0:ez(0,Math.PI,(t-A[16]-1.8)/.7);E3(ROWAN,ez(1,5,r),ez(6,19,r),ry,'tegang');if(r<1)langkah(ROWAN,t*7,.6);anakJendela(ANAK_PJ,t,'tegang');}},
 {t:A[16]+2.6,mode:'malam',loc:'E',c:CE,k:KE([7,11.8,25],[8.4,12,18],[11,12,0],[11,12.2,0],38),f:t=>{JENDELA5(false);if(t<A[16]+5.1)anakJendela(ANAK_PJ,t,'tegang');else anakJendela(ANAK_JP,t,'kaget');}},
 {t:A[16]+5.2,mode:'malam',loc:'E',c:CE,k:KE([10.4,12,11],[10.4,12,9],[10.3,12.2,-3],[10.3,12.4,-3],26),f:t=>{JENDELA5(false);anakJendela(ANAK_JP,t,'kaget');}},
 {t:A[16]+8.4,mode:'malam',loc:'E',c:CE,k:KE([10.4,12.2,9],[10.4,12.2,7.6],[10.3,12.2,-3],[10.3,12.4,-3],24),f:t=>{JENDELA5(false);const k=anakJendela(ANAK_JP,t,'teriak');const b=Math.abs(Math.sin(t*16));kasi(k,0,-1.5-b*.3,-.3);kasi(k,1,-1.5-(1-b)*.3,-.3);GOY.k=.3;}},
 /* 17 · tangan menjadi transparan */
 {t:A[17],mode:'malam',loc:'E',c:CE,k:KE([4,5,24.5],[4.2,5,23.4],[4.5,4.3,20.4],[4.5,4.2,20.4],30),f:t=>{E3(ROWAN,4.5,20,0,'kaget');kasi(ROWAN,0,-1.4,-.5);pudar(ROWAN,1-.65*cl((t-A[17]-1.6)/2.4));}},
 {t:A[17]+4.0,mode:'malam',loc:'E',c:CE,k:KE([5.4,5,25],[5.2,5,24],[5,4.7,20],[5,4.7,20],30),f:t=>{E3(ROWAN,5,20,0,'kaget');pudar(ROWAN,.3);}},
 /* 18 · jendela kelima menunjukkan tempat Rowan menghilang */
 {t:A[18],mode:'malam',loc:'E',c:CE,k:KE([5,9,28],[6,10.5,23],[9,11,0],[10,12,0],48),f:t=>{JENDELA5(false);E3(ROWAN,5,17,Math.PI,'kaget');pudar(ROWAN,.3-.1*cl((t-A[18])/4));anakJendela(ANAK_JP,t,'tegang');}},
 /* 19 · pintu depan hilang, suara Rowan menjawab */
 {t:A[19],mode:'malam',loc:'E',c:CE,k:KE([-2,6,24],[0,6,17],[0,4.5,2],[0,4.5,2],50),f:(t,u)=>{JENDELA5(false);anakJendela(ANAK_JP,t,'tegang');const r=cl((t-A[19])/2.6);E3(ROWAN,ez(4,.6,r),ez(18,5.6,r),Math.PI,'kaget');langkah(ROWAN,t*7,.6*(r<1?1:0));pudar(ROWAN,.25);}},
 {t:A[19]+3.0,mode:'malam',loc:'E',c:CE,k:KE([2,5.6,12],[1,5.4,10],[0,4,0],[0,4,0],34),f:t=>{JENDELA5(false);FDOOR.visible=false;FPATCH.visible=true;E3(ROWAN,.4,5.4,Math.PI,'melongo');kasi(ROWAN,0,-1.5,-.2);pudar(ROWAN,.22);}},
 {t:A[19]+5.4,mode:'malam',loc:'E',c:CE,k:KE([0,13,52],[0,13,40],[0,10,0],[0,11,0],50),f:t=>{JENDELA5(false);FDOOR.visible=false;FPATCH.visible=true;anakJendela(ANAK_JP,t,'tegang');}},
 {t:A[19]+8.2,mode:'malam',loc:'E',c:CE,k:KE([10.4,12.2,10],[10.4,12.2,8.4],[10.3,12.2,-3],[10.3,12.3,-3],26),f:t=>{JENDELA5(false);FDOOR.visible=false;FPATCH.visible=true;anakJendela(ANAK_JP,t,'seringai');}},
 /* 20 · jendela kelima padam */
 {t:A[20],mode:'malam',loc:'E',c:CE,k:KE([10,12.2,14],[10.6,12.2,11.5],[11.2,12.1,0],[11.2,12.1,0],34),f:t=>{FDOOR.visible=false;FPATCH.visible=true;const gelap=t>A[20]+1.4;JENDELA5(gelap);if(!gelap)anakJendela(ANAK_JP,t,'seringai');}},
 {t:TH,mode:'malam',loc:'E',hitam:true,c:CE,k:KE([10,12.2,14],[10,12.2,14],[11.2,12.1,0],[11.2,12.1,0],34),f:t=>{FDOOR.visible=false;FPATCH.visible=true;JENDELA5(true);}},
];
BIDIKAN.forEach(S=>{S.k9=S.k;});
function bidikanDi(t){let i=0;while(i<BIDIKAN.length-1&&t>=BIDIKAN[i+1].t)i++;const S=BIDIKAN[i],t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S,cl((t-S.t)/(t1-S.t))];}
const DETIK_CEK=BIDIKAN.flatMap((S,i)=>{const t1=i<BIDIKAN.length-1?BIDIKAN[i+1].t:DUR;return [S.t+.05,(S.t+t1)/2];}).map(x=>+x.toFixed(2)).sort((a,b)=>a-b);
let tTerakhir=-1;
const BY_PAKSA=q.get('by')===null?null:q.get('by')==='1';
function render(t){tTerakhir=t;POOL.forEach(tk=>{tk.T.visible=false;tk.L.rotation.set(0,0,0);});SAPU.visible=false;GOY.k=0;
  MY.forEach(tk=>pudar(tk,1));PIR.visible=false;SERP.forEach(s=>s.visible=false);tanpaMeteran();KT.style.opacity=0;
  FDOOR.visible=true;FPATCH.visible=false;VOIDH.visible=false;BEKAS.visible=false;lemariBuka(0);LLEM.intensity=0;pintuH(0,false);pintuH(1,false);pintuH(2,false);pintuH(3,false);PMH[3].g.visible=false;PMH[3].dr.scale.x=1;PMH[3].dr.position.x=0;PMH[2].dr.position.x=0;
  LHL.forEach(l=>l.intensity=1.5);kacaH.color.copy(C('#0b1430'));JENDELA5(false);PUTAR(t);
  const [S,u]=bidikanDi(t);suasana(S.mode);cahaya(...S.c);sun.castShadow=BY_PAKSA===null?!!S.by:BY_PAKSA;
  EXT.visible=S.loc==='E';HAL.visible=S.loc==='H';RUM.visible=S.loc==='R';lampu(null,t);
  S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();
  renderFrame(t);takarir(t);HITAM.style.opacity=S.hitam?1:0;}

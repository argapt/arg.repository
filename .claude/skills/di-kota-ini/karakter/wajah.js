/* ================= EKSPRESI TAMBAHAN (gaya sama dengan texWajah: mata elips hitam, alis tebal, mulut kecil) =================
   Sisipkan SEBELUM rowan.js (sesudah const UCAP). Memperluas texWajah tanpa mengubah 9 ekspresi bawaan.
   sedih · menangis · marah · takut · ngeri · curiga · bingung · lega · tertawa · lelah · sinis · kosong */
const _texWajahAsli=texWajah;
const EKS_TAMBAH=['sedih','menangis','marah','takut','ngeri','curiga','bingung','lega','tertawa','lelah','sinis','kosong'];
texWajah=function(nama,kumis){if(!EKS_TAMBAH.includes(nama))return _texWajahAsli(nama,kumis);
  return kanvasTeks(512,448,(g,w,h)=>{g.clearRect(0,0,w,h);
  const EX=[.305,.695],EY=.43,hit='#141414',X=v=>v*w,Y=v=>v*h,gl='#2a0608',mr='#e11a22',gg='#f6f3ec',MY=.66;
  g.fillStyle=hit;g.strokeStyle=hit;g.lineCap='round';g.lineJoin='round';
  /* ---- alat ---- */
  const alis1=(x,s,luar,dalam,lk)=>{const xo=x+s*.07,xi=x-s*.065;g.lineWidth=Y(.036);g.beginPath();g.moveTo(X(xo),Y(luar));g.quadraticCurveTo(X((xo+xi)/2),Y((luar+dalam)/2-lk),X(xi),Y(dalam));g.stroke();};
  const alis=(luar,dalam,lk=.02)=>{alis1(EX[0],-1,luar,dalam,lk);alis1(EX[1],1,luar,dalam,lk);};
  const mata=(sx=1,sy=1,dy=0)=>EX.forEach(x=>{g.fillStyle=hit;g.beginPath();g.ellipse(X(x),Y(EY+dy),X(.044)*sx,Y(.094)*sy,0,0,7);g.fill();});
  /* mata berkelopak: bagian atas elips tertutup garis kelopak di ketinggian k (0 = terbuka, 1 = tertutup) */
  const mataKelopak=(k,miring=0)=>EX.forEach((x,i)=>{const s=i?1:-1,top=EY-.094+.188*k;g.save();g.beginPath();g.moveTo(X(x-.06),Y(top-s*miring));g.lineTo(X(x+.06),Y(top+s*miring));
    g.lineTo(X(x+.06),Y(EY+.12));g.lineTo(X(x-.06),Y(EY+.12));g.closePath();g.clip();g.fillStyle=hit;g.beginPath();g.ellipse(X(x),Y(EY),X(.044),Y(.094),0,0,7);g.fill();g.restore();
    g.lineWidth=Y(.026);g.beginPath();g.moveTo(X(x-.058),Y(top-s*miring));g.lineTo(X(x+.058),Y(top+s*miring));g.stroke();});
  const mataSenyum=()=>{g.lineWidth=Y(.034);EX.forEach(x=>{g.beginPath();g.arc(X(x),Y(EY+.03),X(.05),1.12*Math.PI,1.88*Math.PI);g.stroke();});};
  const garis=(pts,lw=.03)=>{g.lineWidth=Y(lw);g.beginPath();g.moveTo(X(pts[0]),Y(pts[1]));for(let i=2;i<pts.length;i+=4)g.quadraticCurveTo(X(pts[i]),Y(pts[i+1]),X(pts[i+2]),Y(pts[i+3]));g.stroke();};
  const cemberut=(lebar=.075,dalam=.06,dy=0)=>garis([.5-lebar,MY+.03+dy,.5,MY-dalam+dy,.5+lebar,MY+.03+dy],.032);
  const airMata=(x,p)=>{g.fillStyle='#6ac0f0';g.beginPath();g.moveTo(X(x-.02),Y(EY+.07));g.lineTo(X(x+.02),Y(EY+.07));g.lineTo(X(x+.018),Y(EY+.07+p));
    g.quadraticCurveTo(X(x),Y(EY+.1+p),X(x-.018),Y(EY+.07+p));g.closePath();g.fill();};
  const keringat=(x,y)=>{g.fillStyle='#8ad0f4';g.beginPath();g.moveTo(X(x),Y(y-.06));g.quadraticCurveTo(X(x+.035),Y(y+.01),X(x),Y(y+.025));g.quadraticCurveTo(X(x-.035),Y(y+.01),X(x),Y(y-.06));g.fill();
    g.strokeStyle='#3a7aa8';g.lineWidth=Y(.008);g.stroke();g.strokeStyle=hit;};
  /* ---- ekspresi ---- */
  if(nama==='sedih'){mata(.95,.9,.01);alis(.3,.235,-.01);cemberut(.06,.04);}
  else if(nama==='menangis'){mataKelopak(.35,.03);alis(.3,.225,-.015);airMata(EX[0],.2);airMata(EX[1],.2);
    g.beginPath();g.moveTo(X(.44),Y(MY+.06));g.quadraticCurveTo(X(.5),Y(MY-.04),X(.56),Y(MY+.06));g.quadraticCurveTo(X(.5),Y(MY+.04),X(.44),Y(MY+.06));g.closePath();g.fillStyle=gl;g.fill();g.lineWidth=Y(.02);g.stroke();}
  else if(nama==='marah'){mataKelopak(.3,-.05);alis(.23,.335,-.01);garis([.44,MY+.025,.5,MY-.025,.56,MY+.025],.034);
    g.lineWidth=Y(.014);[[.43,-1],[.57,1]].forEach(([x,s])=>{g.beginPath();g.moveTo(X(x+s*.01),Y(MY+.04));g.lineTo(X(x+s*.03),Y(MY+.065));g.stroke();});}
  else if(nama==='takut'){mata(1.05,1.08);EX.forEach(x=>{g.fillStyle='#ffffff';g.beginPath();g.arc(X(x+.012),Y(EY-.04),X(.012),0,7);g.fill();});alis(.27,.21,-.02);
    g.lineWidth=Y(.026);g.beginPath();g.moveTo(X(.43),Y(MY+.02));for(let k=1;k<=6;k++)g.lineTo(X(.43+k*.0233),Y(MY+.02+(k%2?-.022:0)));g.stroke();keringat(.79,.3);}
  else if(nama==='ngeri'){EX.forEach(x=>{g.fillStyle='#ffffff';g.beginPath();g.ellipse(X(x),Y(EY),X(.06),Y(.11),0,0,7);g.fill();g.lineWidth=Y(.024);g.stroke();
      g.fillStyle=hit;g.beginPath();g.arc(X(x),Y(EY+.01),X(.014),0,7);g.fill();});alis(.24,.2,-.02);
    g.beginPath();g.ellipse(X(.5),Y(MY+.06),X(.06),Y(.11),0,0,7);g.fillStyle=gl;g.fill();g.lineWidth=Y(.022);g.stroke();
    g.lineWidth=Y(.012);[.2,.24,.28].forEach((x,k)=>{g.beginPath();g.moveTo(X(x),Y(.12));g.lineTo(X(x+.01),Y(.2+k*.01));g.stroke();g.beginPath();g.moveTo(X(1-x),Y(.12));g.lineTo(X(1-x-.01),Y(.2+k*.01));g.stroke();});}
  else if(nama==='curiga'){mataKelopak(.45);alis1(EX[0],-1,.31,.3,0);alis1(EX[1],1,.215,.245,.03);garis([.45,MY+.01,.51,MY+.02,.57,MY-.01],.028);}
  else if(nama==='bingung'){mata();alis1(EX[0],-1,.3,.305,0);alis1(EX[1],1,.22,.25,.035);
    g.lineWidth=Y(.026);g.beginPath();g.moveTo(X(.44),Y(MY));g.bezierCurveTo(X(.47),Y(MY-.04),X(.5),Y(MY+.04),X(.53),Y(MY));g.quadraticCurveTo(X(.55),Y(MY-.02),X(.57),Y(MY+.01));g.stroke();}
  else if(nama==='lega'){mataSenyum();alis(.27,.25,.02);garis([.43,MY-.02,.5,MY+.06,.57,MY-.02],.032);
    g.fillStyle='rgba(240,110,110,.35)';[[.2,.56],[.8,.56]].forEach(([x,y])=>{g.beginPath();g.ellipse(X(x),Y(y),X(.05),Y(.03),0,0,7);g.fill();});}
  else if(nama==='tertawa'){mataSenyum();alis(.25,.235,.03);
    g.beginPath();g.moveTo(X(.41),Y(MY-.04));g.lineTo(X(.59),Y(MY-.04));g.quadraticCurveTo(X(.59),Y(MY+.12),X(.5),Y(MY+.12));g.quadraticCurveTo(X(.41),Y(MY+.12),X(.41),Y(MY-.04));g.closePath();
    g.fillStyle=gl;g.fill();g.save();g.clip();g.fillStyle=gg;g.fillRect(X(.4),Y(MY-.05),X(.2),Y(.035));g.fillStyle=mr;g.beginPath();g.ellipse(X(.5),Y(MY+.12),X(.05),Y(.04),0,0,7);g.fill();g.restore();
    g.lineWidth=Y(.022);g.stroke();}
  else if(nama==='lelah'){mataKelopak(.55);alis(.29,.27,-.005);g.lineWidth=Y(.012);g.strokeStyle='rgba(60,40,60,.55)';EX.forEach(x=>{g.beginPath();g.arc(X(x),Y(EY+.06),X(.045),.2*Math.PI,.8*Math.PI);g.stroke();});
    g.strokeStyle=hit;garis([.46,MY+.01,.5,MY+.005,.54,MY+.012],.028);}
  else if(nama==='sinis'){mataKelopak(.38);alis1(EX[0],-1,.29,.29,.01);alis1(EX[1],1,.245,.27,.02);garis([.45,MY+.015,.53,MY+.02,.58,MY-.035],.03);}
  else if(nama==='kosong'){EX.forEach(x=>{g.fillStyle='#f4f4f0';g.beginPath();g.ellipse(X(x),Y(EY),X(.05),Y(.1),0,0,7);g.fill();g.lineWidth=Y(.02);g.stroke();});
    g.lineWidth=Y(.028);g.beginPath();g.moveTo(X(.46),Y(MY+.01));g.lineTo(X(.54),Y(MY+.01));g.stroke();}
  if(kumis){const ky=MY-.078,kr=.022;g.fillStyle=kumis;g.beginPath();g.ellipse(X(.462),Y(ky),X(.05),Y(kr),-.15,0,7);g.ellipse(X(.538),Y(ky),X(.05),Y(kr),.15,0,7);g.fill();}});};
EKS.push(...EKS_TAMBAH);

/* ================= MULUT TERPISAH (bicara tanpa mengubah ekspresi) =================
   Saat dialog, mata dan alis tetap milik ekspresi dasar; hanya area mulut yang diganti bentuk mulut terbuka
   (3 tingkat: kecil, sedang, lebar) yang berganti ±7,5 kali per detik. Dipakai oleh mulut() di rowan.js. */
const WAJAH_BICARA={};
function texWajahBicara(dasar,kumis,lv){const asal=wajah(dasar,kumis).image;
  return kanvasTeks(512,448,(g,w,h)=>{g.drawImage(asal,0,0,w,h);const X=v=>v*w,Y=v=>v*h,MY=.66,hit='#141414';
    g.clearRect(X(.335),Y(MY-.11),X(.33),Y(.33));                        // hapus mulut dasar saja (mata & alis di atas Y .55 tetap)
    const [mw,mh]=[[.042,.026],[.052,.05],[.06,.075]][lv-1],cy=MY+.02;
    g.fillStyle='#2a0608';g.strokeStyle=hit;g.lineWidth=Y(.022);g.beginPath();g.ellipse(X(.5),Y(cy),X(mw),Y(mh),0,0,7);g.fill();
    if(lv>1){g.save();g.clip();g.fillStyle='#d4232b';g.beginPath();g.ellipse(X(.5),Y(cy+mh*.9),X(mw*.8),Y(mh*.55),0,0,7);g.fill();
      g.fillStyle='#f6f3ec';g.fillRect(X(.5-mw*.7),Y(cy-mh),X(mw*1.4),Y(mh*.28));g.restore();}
    g.beginPath();g.ellipse(X(.5),Y(cy),X(mw),Y(mh),0,0,7);g.stroke();
    if(kumis){g.fillStyle=kumis;const ky=MY-.078;g.beginPath();g.ellipse(X(.462),Y(ky),X(.05),Y(.022),-.15,0,7);g.ellipse(X(.538),Y(ky),X(.05),Y(.022),.15,0,7);g.fill();}});}
const wajahBicara=(dasar,kumis='',lv)=>{const k=dasar+'|'+kumis+'|'+lv;return WAJAH_BICARA[k]||(WAJAH_BICARA[k]=texWajahBicara(dasar,kumis,lv));};
/* lv 0 = mulut tertutup (wajah dasar), 1..3 = terbuka; pola acak tetap per tokoh */
function bicaraMulut(tk,t,dasar='netral'){const v=hash(Math.floor(t*7.5)*1.7+tk.id*13.1),lv=v<.28?0:v<.52?1:v<.78?2:3;
  if(!lv){eks(tk,dasar);return;}const nm=dasar+'#'+lv;if(tk.ek!==nm){tk.ek=nm;tk.muka.material.map=wajahBicara(dasar,tk.o.kumis||'',lv);}}

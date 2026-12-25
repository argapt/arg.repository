/* ================= CITY VOLUNTEER · DUNIA: kota asli, kota alternatif (menara & kubah yang tak pernah ada), rumah Rowan, rumah keluarga relawan, kantor pejabat, ruang kota-kota salinan ================= */
MODE.pagi={l:['#4a78b0','#e8d7b8'],kb:'#c9c3b8',hs:'#fff1da',hg:'#6a5e50',hi:.8,sc:'#ffe2b0',si:.9,ar:[-8,16,14],ex:1};MODE.pagi.tex=texLangit(MODE.pagi.l[0],MODE.pagi.l[1],false);
MODE.gelap={l:['#020204','#0a0a14'],kb:'#05050a',hs:'#8a90b0',hg:'#141420',hi:.5,sc:'#9ab0ff',si:.2,ar:[8,16,-5],ex:1.1};MODE.gelap.tex=texLangit('#020204','#0a0a14',true);
MODE.debu={l:['#3a2a2a','#a8775a'],kb:'#7a5a48',hs:'#c9a48a',hg:'#3a2a22',hi:.6,sc:'#ff9a6a',si:.6,ar:[-16,5,8],ex:1};MODE.debu.tex=texLangit('#3a2a2a','#a8775a',false);
const KB0=[400,.4,0],AB=[400,.4,500],HB=[400,.6,1000],FB=[400,.6,1200],OB=[400,.6,1400],VB=[400,.6,1700];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const KOTA=grp(KB0),ALT=grp(AB),RMH=grp(HB),KEL=grp(FB),KAN=grp(OB),VOID=grp(VB);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KK=KB(KB0),KA=KB(AB),KH=KB(HB),KF=KB(FB),KO=KB(OB),KV=KB(VB);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const papan=(teks,w=512,h=320,bg='#f6f3ea',fg='#1b1b1f',fs=78)=>kanvasTeks(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(8,8,W2-16,H2-16);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=teks.split('\n');g.font=`900 ${fs}px Arimo,Arial,sans-serif`;L.forEach((s,i)=>g.fillText(s,W2/2,H2/2+(i-(L.length-1)/2)*fs*1.08));});
function lubang(par,m,z,tb,x0,x1,yb,yt,holes){let cx=x0;const bx=(a,b,c,d)=>{if(b-a>.01&&d-c>.01)mesh(new THREE.BoxGeometry(b-a,d-c,tb),m,(a+b)/2,(c+d)/2,z,par,false);};
  holes.slice().sort((p,q)=>p.a-q.a).forEach(h=>{if(h.a>cx)bx(cx,h.a,yb,yt);bx(h.a,h.b,yb,h.c);bx(h.a,h.b,h.d,yt);cx=h.b;});if(cx<x1)bx(cx,x1,yb,yt);}
const garis3=(a,b,tp,tb)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),tb);o.position.copy(a).add(b).multiplyScalar(.5);const d=new THREE.Vector3().copy(b).sub(a);o.scale.set(tp,tp,Math.max(.001,d.length()));o.lookAt(b);return o;};
/* kotak dengan UV satuan dunia (tekstur jendela gedung berulang tiap s satuan) */
function kotakUV(w,h,d,s){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*F[f][0]/s,uv.getY(i)*F[f][1]/s);}return g;}
const tGedung=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#3d5674';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,40));
  g.fillStyle='rgba(255,255,255,.3)';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,8));});
const tRumahJ=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#e9e2d0';g.fillRect(30,34,68,56);g.fillStyle='#5a7da0';g.fillRect(36,40,56,44);g.fillStyle='#e9e2d0';g.fillRect(62,40,4,44);});

/* ---------- KOTA (dipakai dua kali: kota asli KOTA dan kota alternatif ALT dengan menara & kubah) ----------
   jalan sepanjang x (z -7..7), balai kota di x 0, z -13..-31 menghadap +z, rumah warga di sisi selatan */
const WG=['#d9d4c7','#c7b9a3','#b8c3c9','#d8c2a8','#a9b6a2','#cfc8d9','#e0d0b8','#b7a99a'];
const DAFTAR_G=[];
for(let gx=-92;gx<=92;gx+=16)for(let gz=-44;gz>=-124;gz-=16){if(Math.abs(gx)<22&&gz>-56)continue;const r=hash(gx*.37+gz*1.31);
  DAFTAR_G.push({x:gx+(r-.5)*3,z:gz,w:9+5*hash(gx+gz*.7),d:9+4*hash(gx*.3-gz),h:12+30*Math.pow(hash(gx*1.9+gz*.11),1.3),c:WG[Math.floor(r*WG.length)]});}
for(let gx=-92;gx<=92;gx+=14){if(Math.abs(gx)<22)continue;DAFTAR_G.push({x:gx,z:-20,w:11,d:10,h:10+10*hash(gx*.71),c:WG[Math.floor(hash(gx*.19)*WG.length)]});}
const DAFTAR_R=[[-44,'#d6a57a'],[-30,'#9fb7c9'],[-16,'#e3c98a'],[44,'#c9a0a0'],[58,'#a8c49a'],[72,'#d8b48a']];
const mAtap=mat('#7a3a2a',{roughness:.8}),mPintuK=MD(tKayu,{color:C('#8a5a3a')});
function bangunKota(par,alt){const G=[];
  bidang(700,700,MD(tRumput,{color:C('#5a9a40')}),8,0,0,0,par);bidang(700,14,MD(tAspal),8,0,.02,0,par);
  [-9,9].forEach(z=>bidang(700,4,MD(tTrotoar),4,0,.04,z,par));for(let x=-340;x<340;x+=8)mesh(new THREE.BoxGeometry(3.4,.02,.35),mat('#f2f2ec'),x,.05,0,par,false);
  bidang(200,110,MD(tTrotoar,{color:C('#bdbdb8')}),5,0,.03,-66,par);
  const mats={};const mG=c=>alt?new THREE.MeshStandardMaterial({map:tGedung,color:C(c),roughness:.8}):(mats[c]=mats[c]||new THREE.MeshStandardMaterial({map:tGedung,color:C(c),roughness:.8}));
  DAFTAR_G.forEach((b,i)=>{const o=mesh(kotakUV(b.w,b.h,b.d,6),mG(b.c),b.x,b.h/2,b.z,par,false);o.userData={x:b.x,z:b.z,h:b.h,i,c:b.c};G.push(o);});
  /* balai kota: tiang, tangga, spanduk */
  const mBalai=mat('#e9e4d8',{roughness:.75});const hall=mesh(new THREE.BoxGeometry(32,14,18),mBalai,0,7,-22,par,false);hall.userData={x:0,z:-22,h:14,i:99,c:'#e9e4d8'};G.push(hall);
  mesh(new THREE.BoxGeometry(34,1.2,20),mat('#cfc9ba'),0,14.6,-22,par,false);
  const seg=new THREE.Mesh(new THREE.CylinderGeometry(0,19,5,4,1),mat('#bdb6a5'));seg.rotation.y=Math.PI/4;seg.scale.set(1,1,.6);seg.position.set(0,17.6,-22);par.add(seg);
  for(let x=-12;x<=12;x+=4)mesh(new THREE.CylinderGeometry(.6,.7,11,12),mat('#f4f1ea'),x,5.5,-12.4,par,false);
  [[0,.3,-11,30,.6,3],[0,.9,-11.6,28,.6,2]].forEach(([x,y,z,w,h,d])=>mesh(new THREE.BoxGeometry(w,h,d),mat('#d6d1c4'),x,y,z,par,false));
  mesh(new THREE.BoxGeometry(5,8,.2),mat('#4a3424'),0,4,-12.95,par,false);
  const sp=new THREE.Mesh(new THREE.PlaneGeometry(18,3),new THREE.MeshBasicMaterial({map:papan('VOLUNTEER PROGRAM',1024,170,'#1f3f7a','#ffffff',96),toneMapped:false}));sp.position.set(0,12.2,-11.8);par.add(sp);
  mesh(new THREE.CylinderGeometry(.12,.12,10,8),mat('#ddd',{metalness:.6}),-15,5,-10,par,false);mesh(new THREE.PlaneGeometry(3,2),BASIC('#2f6fb3'),-13.5,9,-10,par,false);
  /* rumah warga sisi selatan (pintu menghadap jalan, z=14) */
  DAFTAR_R.forEach(([x,c])=>{const r=mesh(kotakUV(10,8,10,4),new THREE.MeshStandardMaterial({map:tRumahJ,color:C(c),roughness:.85}),x,4,19,par,false);r.userData={x,z:19,h:8,i:200+x,c};G.push(r);
    const at=new THREE.Mesh(new THREE.CylinderGeometry(0,8,4,4,1),mAtap);at.rotation.y=Math.PI/4;at.scale.set(1,1,.9);at.position.set(x,10,19);par.add(at);if(!alt)at.userData.atap=1;G.push(at);at.userData=Object.assign(at.userData,{x,z:19,h:20,i:300+x,c:'#7a3a2a',atap:1});
    mesh(new THREE.BoxGeometry(2.6,5.4,.2),mPintuK,x,2.7,13.95,par,false);});
  /* pohon & lampu jalan */
  [-86,-64,6,51,86].forEach(x=>{mesh(new THREE.BoxGeometry(1,5,1),MD(tKayu),x,2.5,10.6,par);mesh(new THREE.BoxGeometry(4.2,4,4.2),MD(tDaun,{color:C('#3a8a30')}),x,6.4,10.6,par);});
  if(alt){/* yang tak pernah ada di kota asli: menara merah-putih dan kubah hijau */
    const T=new THREE.Group();T.position.set(14,0,-74);par.add(T);
    for(let i=0;i<6;i++){const o=mesh(new THREE.CylinderGeometry(3.4-i*.42,3.8-i*.42,12,8),mat(i%2?'#f4f1ea':'#c8372d',{roughness:.6}),0,6+i*12,0,T,false);o.userData={x:14,z:-74,h:72,i:400+i,c:i%2?'#f4f1ea':'#c8372d',menara:1};G.push(o);}
    const ant=mesh(new THREE.CylinderGeometry(.15,.3,12,6),mat('#ddd'),0,78,0,T,false);G.push(ant);ant.userData={x:14,z:-74,h:84,i:420,c:'#dddddd',menara:1};
    const K=new THREE.Group();K.position.set(-30,0,-66);par.add(K);
    const kb=mesh(new THREE.CylinderGeometry(13,13,16,24),mat('#e8e0cc'),0,8,0,K,false);kb.userData={x:-30,z:-66,h:16,i:430,c:'#e8e0cc'};G.push(kb);
    const dm=mesh(new THREE.SphereGeometry(13,24,12,0,Math.PI*2,0,Math.PI/2),mat('#3f8f78',{roughness:.5,metalness:.3}),0,16,0,K,false);dm.userData={x:-30,z:-66,h:30,i:431,c:'#3f8f78'};G.push(dm);
    const caf=mesh(new THREE.BoxGeometry(16,9,8),mat('#e8d6b8'),30,4.5,19,par,false);caf.userData={x:30,z:19,h:9,i:440,c:'#e8d6b8'};G.push(caf);
    const awn=mesh(new THREE.BoxGeometry(16,.4,3.4),mat('#2f7a5a'),30,7,13.6,par,false);awn.rotation.x=.25;G.push(awn);awn.userData={x:30,z:14,h:7,i:441,c:'#2f7a5a'};
    const ns=new THREE.Mesh(new THREE.PlaneGeometry(8,1.6),new THREE.MeshBasicMaterial({map:papan('CAFE',512,100,'#fbf3e0','#2f5a3a',70),toneMapped:false}));ns.position.set(30,8.4,14.9);par.add(ns);}
  G.forEach(o=>{o.userData.p0=o.position.clone();o.userData.r0=o.rotation.clone();});
  return G;}
const GK=bangunKota(KOTA,false),GA=bangunKota(ALT,true);
/* kota alternatif runtuh: q 0..1 */
const _abu=C('#4a4440');
function runtuh(q){GA.forEach(o=>{const d=o.userData;if(!d.p0)return;const r=hash(d.i*1.37+.2),r2=hash(d.i*2.91+.7),k=cl(q*1.6-r*.6);
  o.position.copy(d.p0);o.rotation.copy(d.r0);if(k<=0)return;
  const pusat=d.menara?1:0;o.rotation.z+=(r-.5)*.9*k+(pusat?.5*k:0);o.rotation.x+=(r2-.5)*.6*k;o.position.y-=d.h*.32*k*(o.geometry.type==='BoxGeometry'?1:.6);
  if(pusat){o.position.x+=-d.p0.y*.5*k;o.position.y-=d.p0.y*.25*k;}
  if(o.material&&o.material.color&&!o.userData.atap)o.material.color.copy(C(d.c)).lerp(_abu,.55*k);});}
/* debu runtuhan */
const DEBU=[];for(let i=0;i<14;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshStandardMaterial({color:C('#a89880'),transparent:true,opacity:.5,roughness:1,depthWrite:false}));
  o.userData={x:(hash(i*3.1)-.5)*120,z:-20-hash(i*5.7)*80,s:8+10*hash(i*1.9)};ALT.add(o);o.visible=false;DEBU.push(o);}
function debu(q,t){DEBU.forEach((o,i)=>{const d=o.userData,k=cl(q*1.4-hash(i*7.3)*.4);o.visible=k>0;if(!o.visible)return;o.position.set(d.x+2*Math.sin(t*.3+i),d.s*.5*k+2,d.z);o.scale.setScalar(d.s*(.3+.7*k));o.material.opacity=.5*k;});}
/* meja sarapan di depan kafe (kota alternatif): x 30, z 11.6 */
const SARAPAN=new THREE.Group();SARAPAN.position.set(30,0,11.6);ALT.add(SARAPAN);
mesh(new THREE.BoxGeometry(4.2,.25,2.8),MD(tKayu,{color:C('#a87a50')}),0,2.6,0,SARAPAN);mesh(new THREE.CylinderGeometry(.18,.18,2.5,8),mat('#3a3a3a'),0,1.25,0,SARAPAN);
[-1.15,1.15].forEach(x=>{mesh(new THREE.CylinderGeometry(.62,.62,.08,20),mat('#fbfbf6'),x,2.77,0,SARAPAN,false);mesh(new THREE.BoxGeometry(.6,.18,.4),mat('#e0b060'),x,2.88,0,SARAPAN,false);
  mesh(new THREE.CylinderGeometry(.22,.18,.45,12),mat('#ffffff'),x*.5,2.95,-.75,SARAPAN,false);mesh(new THREE.SphereGeometry(.2,10,6),mat('#ffe9a8'),x+.25,2.86,.2,SARAPAN,false);});
[-2.6,2.6].forEach(x=>{mesh(new THREE.BoxGeometry(1.7,.25,1.7),MD(tKayu,{color:C('#8a5a3a')}),x,1.4,0,SARAPAN);[-.7,.7].forEach(a=>[-.7,.7].forEach(b=>mesh(new THREE.BoxGeometry(.15,1.3,.15),mat('#3a3a3a'),x+a,.65,b,SARAPAN,false)));});
/* bus relawan (kota asli): pintu di sisi -z */
const BUS=new THREE.Group();KOTA.add(BUS);
mesh(new THREE.BoxGeometry(16,5.6,5),mat('#f2c230',{roughness:.6}),0,3.6,0,BUS);mesh(new THREE.BoxGeometry(16.1,1.6,5.05),mat('#f6f2e6'),0,5.2,0,BUS,false);
for(let x=-6;x<=6;x+=3)[-1,1].forEach(s=>mesh(new THREE.PlaneGeometry(2.4,1.4),mat('#2a3a4a',{roughness:.2,metalness:.4}),x,4.9,s*2.53,BUS,false).rotation.y=s>0?0:Math.PI);
mesh(new THREE.PlaneGeometry(2,4),BASIC('#141414'),-6,2.6,-2.53,BUS,false).rotation.y=Math.PI;
[-5,5].forEach(x=>[-1,1].forEach(s=>{const w=mesh(new THREE.CylinderGeometry(1.05,1.05,.6,16),mat('#1b1b1b'),x,1,s*2.4,BUS,false);w.rotation.x=Math.PI/2;}));
{const s=new THREE.Mesh(new THREE.PlaneGeometry(9,1.1),new THREE.MeshBasicMaterial({map:papan('VOLUNTEER PROGRAM',1024,128,'#ffffff','#1f3f7a',80),toneMapped:false}));s.position.set(0,2.4,2.53);BUS.add(s);
 const s2=s.clone();s2.position.z=-2.53;s2.rotation.y=Math.PI;BUS.add(s2);}

/* ---------- RUANGAN (x -9..9, z -7..7, tinggi 9.5): jendela di dinding belakang, pintu ---------- */
function ruangan(par,warna,lantai,jx,px){const mD=mat(warna,{roughness:.9});
  bidang(18,14,MD(tPapan,{color:C(lantai)}),6,0,0,0,par);mesh(new THREE.BoxGeometry(18,.4,14),mat('#efe9dc'),0,9.7,0,par,false);
  const holes=[];if(jx!==null)holes.push({a:jx-2.6,b:jx+2.6,c:3,d:7.4});if(px!==null)holes.push({a:px-1.8,b:px+1.8,c:0,d:7.6});
  lubang(par,mD,-7,.3,-9,9,0,9.5,holes);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9.5,14),mD,s*9,4.75,0,par,false));const DEPAN=mesh(new THREE.BoxGeometry(18,9.5,.3),mD,0,4.75,7,par,false);
  mesh(new THREE.BoxGeometry(18,.6,.34),mat('#8a6a4a'),0,.3,-6.95,par,false);
  let J=null,LUAR=null;if(jx!==null){LUAR=mesh(new THREE.PlaneGeometry(6,5.2),BASIC('#9ccbf0'),jx,5.2,-7.6,par,false);
    J=new THREE.Group();J.position.set(jx,5.2,-7);par.add(J);const mB=mat('#f6f2ea');[[0,-2.2,5.4,.25],[0,2.2,5.4,.25],[-2.6,0,.25,4.6],[2.6,0,.25,4.6],[0,0,.18,4.4],[0,0,5.2,.16]].forEach(([x,y,w,h])=>mesh(new THREE.BoxGeometry(w,h,.4),mB,x,y,0,J,false));
    J.userData.kaca=[[-1.3,1.1],[1.3,1.1],[-1.3,-1.1],[1.3,-1.1]].map(([x,y])=>mesh(new THREE.PlaneGeometry(2.4,2.1),new THREE.MeshStandardMaterial({color:C('#cfe6ff'),transparent:true,opacity:.22,roughness:.05,metalness:.2}),x,y,.05,J,false));}
  let P=null;if(px!==null){mesh(new THREE.PlaneGeometry(3.6,7.6),BASIC('#0b0a09'),px,3.8,-7.3,par,false);P=new THREE.Group();P.position.set(px-1.8,0,-6.9);par.add(P);
    mesh(new THREE.BoxGeometry(3.6,7.6,.2),MD(tKayu,{color:C('#9a6a42')}),1.8,3.8,0,P);mesh(new THREE.SphereGeometry(.18,8,6),mat('#d8b040',{metalness:.7}),3.2,3.8,.2,P,false);}
  return {J,LUAR,P,DEPAN};}
/* meja makan (atas 2,6) + dua kursi (dudukan 1,5) di x ±2,6 */
function mejaMakan(par,x,z){mesh(new THREE.BoxGeometry(4.4,.3,3.4),MD(tKayu,{color:C('#8a5a36')}),x,2.45,z,par);[-1.9,1.9].forEach(a=>[-1.4,1.4].forEach(b=>mesh(new THREE.BoxGeometry(.3,2.3,.3),MD(tKayu),x+a,1.15,z+b,par)));
  [-2.9,2.9].forEach(a=>{mesh(new THREE.BoxGeometry(1.8,.3,1.8),MD(tKayu,{color:C('#6e4630')}),x+a,1.35,z,par);mesh(new THREE.BoxGeometry(.3,3,1.8),MD(tKayu,{color:C('#6e4630')}),x+a+Math.sign(a)*.85,2.9,z,par);
    [-.75,.75].forEach(b=>[-.75,.75].forEach(c=>mesh(new THREE.BoxGeometry(.2,1.3,.2),MD(tKayu),x+a+b,.6,z+c,par,false)));});}
const lampuGantung=(par,x,z,i)=>{mesh(new THREE.CylinderGeometry(.05,.05,2.4,6),mat('#333'),x,8.5,z,par,false);const k=mesh(new THREE.ConeGeometry(1,1,16,1,true),mat('#e8d6a8',{side:THREE.DoubleSide}),x,7,z,par,false);
  const l=new THREE.PointLight(C('#ffe2b0'),i,30,1.4);l.position.set(x,6.3,z);par.add(l);return {k,l};};

/* 1 · RMH ROWAN */
const RR=ruangan(RMH,'#d9c8a8','#a07850',-4.5,4.6);mejaMakan(RMH,0,1.2);const LRUM=lampuGantung(RMH,0,1.2,1.4);
mesh(new THREE.BoxGeometry(3,3.2,1.4),MD(tKayu,{color:C('#6a4a30')}),-6.6,1.6,4.8,RMH);mesh(new THREE.BoxGeometry(2.2,1.6,.2),mat('#2a2a2a'),-6.6,4,4.8,RMH,false);
{const f=mesh(new THREE.PlaneGeometry(2.4,1.8),new THREE.MeshStandardMaterial({map:papan('',256,192,'#f2e8d0','#6a4a30',10)}),8.83,5.4,2,RMH,false);f.rotation.y=-Math.PI/2;}
/* amplop + foto terakhir (balik: tulisan tangan) di meja */
const AMPLOP=mesh(new THREE.PlaneGeometry(1.7,1.1),mat('#d9b98a',{side:THREE.DoubleSide}),-.6,2.62,1.6,RMH,false);AMPLOP.rotation.x=-Math.PI/2;
const tBalik=kanvasTeks(768,512,(g,w,h)=>{g.fillStyle='#f4efe2';g.fillRect(0,0,w,h);for(let i=0;i<300;i++){g.fillStyle=`rgba(120,100,70,${(.02+hash(i*1.7)*.04).toFixed(3)})`;g.fillRect(hash(i*3.3)*w,hash(i*5.1)*h,3,3);}
  g.fillStyle='#1d2a5a';g.font='italic 600 46px "Comic Sans MS","Segoe Print",cursive';g.textAlign='left';
  ['I found another','version of you here.','We had breakfast','together.'].forEach((s,i)=>g.fillText(s,60,110+i*92));g.font='italic 600 34px "Comic Sans MS",cursive';g.fillText('— your brother',420,470);});
const BALIK=mesh(new THREE.PlaneGeometry(2.4,1.6),new THREE.MeshStandardMaterial({map:tBalik,roughness:.9}),.5,2.63,1.5,RMH,false);BALIK.rotation.x=-Math.PI/2;BALIK.rotation.z=.08;

/* 2 · RMH KELUARGA RELAWAN: meja penuh surat & foto, papan tanggal di dinding kanan */
const RK=ruangan(KEL,'#a9bfa4','#8a6a4a',2.5,-5);mejaMakan(KEL,0,1);const LKEL=lampuGantung(KEL,0,1,1.3);
const tFotoKota=(menara)=>kanvasTeks(256,192,(g,w,h)=>{g.fillStyle='#f6f0e0';g.fillRect(0,0,w,h);g.fillStyle='#9ab8cf';g.fillRect(12,12,w-24,h-48);g.fillStyle='#5e6a72';
  for(let i=0;i<9;i++){const x=16+i*25,hh=30+hash(i*3.7)*50;g.fillRect(x,h-36-hh,20,hh);}if(menara){g.fillStyle='#c8372d';g.fillRect(150,30,12,h-66);g.fillStyle='#3f8f78';g.beginPath();g.arc(70,h-70,30,Math.PI,0);g.fill();}});
const TF1=tFotoKota(true),TF0=tFotoKota(false);
const mSurat=new THREE.MeshStandardMaterial({map:kanvasTeks(128,160,(g,w,h)=>{g.fillStyle='#fbf8ef';g.fillRect(0,0,w,h);g.fillStyle='rgba(30,30,60,.5)';for(let i=0;i<9;i++)g.fillRect(14,20+i*15,w-28-hash(i)*30,3);}),roughness:.9});
for(let i=0;i<16;i++){const foto=i%3===0,o=mesh(new THREE.PlaneGeometry(foto?.95:.8,foto?.72:1),foto?new THREE.MeshStandardMaterial({map:TF1,roughness:.8}):mSurat,(hash(i*2.3)-.5)*3.4,2.61+i*.003,1+(hash(i*4.1)-.5)*2.4,KEL,false);
  o.rotation.x=-Math.PI/2;o.rotation.z=(hash(i*6.7)-.5)*1.2;}
const tPapanTgl=kanvasTeks(1024,640,(g,w,h)=>{g.fillStyle='#b58a5a';g.fillRect(0,0,w,h);for(let i=0;i<1200;i++){g.fillStyle=`rgba(60,30,10,${(.05+hash(i*1.3)*.08).toFixed(3)})`;g.fillRect(hash(i*7.1)*w,hash(i*2.9)*h,3,2);}
  const kartu=(x,y,r,a,b,c)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='#fbf8ef';g.fillRect(-90,-60,180,120);g.fillStyle='#22223a';g.font='800 22px Arimo,Arial';g.textAlign='center';g.fillText(a,0,-24);g.font='900 30px Arimo,Arial';g.fillText(b,0,14);
    g.fillStyle='#b3261e';g.font='800 18px Arimo,Arial';g.fillText(c,0,44);g.fillStyle='#c62a2a';g.beginPath();g.arc(0,-56,8,0,7);g.fill();g.restore();};
  kartu(140,120,-.06,'LAST LETTER','MAR 12, 2005','—');kartu(380,110,.05,'LAST LETTER','OCT 3, 2009','—');kartu(620,125,-.04,'LAST LETTER','JUN 21, 2013','—');kartu(860,115,.06,'LAST LETTER','JAN 8, 2018','—');
  const kliping=(x,y,r,a,b)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='#e9e4d4';g.fillRect(-105,-75,210,150);g.fillStyle='#16161a';g.font='900 26px Georgia,serif';g.textAlign='center';g.fillText(a,0,-36);g.font='800 20px Georgia,serif';g.fillText(b,0,-6);
    g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<4;i++)g.fillRect(-85,14+i*14,170,4);g.restore();};
  kliping(150,330,.04,'FLOOD WARNING','MAR 13, 2005');kliping(390,340,-.05,'STORM ALERT','OCT 4, 2009');kliping(630,330,.03,'FIRE RISK','JUN 22, 2013');kliping(870,340,-.04,'QUAKE ALERT','JAN 9, 2018');
  g.strokeStyle='#d0201a';g.lineWidth=6;[150,390,630,870].forEach(x=>{g.beginPath();g.ellipse(x,330,118,92,0,0,7);g.stroke();});
  g.fillStyle='#d0201a';g.font='900 44px Arimo,Arial';g.textAlign='center';g.fillText('NOTHING HAPPENED',w/2,520);g.fillText('?',w/2+250,520);
  g.strokeStyle='#d0201a';g.lineWidth=3;[[140,180,150,255],[380,170,390,265],[620,185,630,255],[860,175,870,265]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();});});
const PTGL=mesh(new THREE.PlaneGeometry(8,5),new THREE.MeshStandardMaterial({map:tPapanTgl,roughness:.85}),8.74,5.2,-.5,KEL,false);PTGL.rotation.y=-Math.PI/2;
mesh(new THREE.BoxGeometry(.2,5.3,8.3),mat('#5a3a22'),8.9,5.2,-.5,KEL,false);

/* 3 · KANTOR PEJABAT: meja, bendera, papan daftar kota alternatif */
const RO=ruangan(KAN,'#c9ccd2','#6a5848',-5,null);const LKAN=lampuGantung(KAN,0,0,1.5);
mesh(new THREE.BoxGeometry(6.4,.35,3),MD(tKayu,{color:C('#5a3622')}),0,2.7,-2.4,KAN);mesh(new THREE.BoxGeometry(6.2,2.5,.2),MD(tKayu,{color:C('#4a2c1a')}),0,1.35,-1.05,KAN);
mesh(new THREE.BoxGeometry(2,.2,2),mat('#2a2a2a'),0,1.45,-4.6,KAN);mesh(new THREE.BoxGeometry(2,3.4,.3),mat('#2a2a2a'),0,3,-5.5,KAN);
mesh(new THREE.CylinderGeometry(.1,.1,8,8),mat('#c9b060',{metalness:.7}),-7.4,4,-5.6,KAN,false);mesh(new THREE.PlaneGeometry(2.6,1.7),BASIC('#2f6fb3'),-6,6.9,-5.6,KAN,false);
const MAP_ATAS=mesh(new THREE.PlaneGeometry(1.4,1.8),mSurat,-1.1,2.9,-1.6,KAN,false);MAP_ATAS.rotation.x=-Math.PI/2;
const tDaftar=kanvasTeks(768,768,(g,w,h)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,w,h);g.fillStyle='#1f3f7a';g.fillRect(0,0,w,110);g.fillStyle='#fff';g.font='900 50px Arimo,Arial';g.textAlign='center';g.fillText('ALTERNATE CITIES',w/2,72);
  const R=[['01','1994','FLOOD'],['02','1998','FIRE'],['03','2002','STORM'],['04','2005','FLOOD'],['05','2009','STORM'],['06','2013','FIRE'],['07','2018','QUAKE'],['08','2022','STORM']];
  g.textAlign='left';R.forEach(([a,b,c],i)=>{const y=170+i*62;g.fillStyle='#22223a';g.font='800 36px Arimo,Arial';g.fillText('No. '+a,50,y);g.fillText(b,250,y);g.fillText(c,430,y);g.fillStyle='#d0201a';g.fillRect(40,y-14,w-80,6);
    g.font='900 40px Arimo,Arial';g.fillText('✕',w-90,y);});
  g.fillStyle='#d0201a';g.font='900 40px Arimo,Arial';g.fillText('No. 09   2026   EARTHQUAKE',50,710);});
const PDAF=mesh(new THREE.PlaneGeometry(5,5),new THREE.MeshStandardMaterial({map:tDaftar,roughness:.85}),4.6,5.2,-6.8,KAN,false);mesh(new THREE.BoxGeometry(5.3,5.3,.15),mat('#3a3a3a'),4.6,5.2,-6.9,KAN,false);

/* 4 · RUANG KOTA-KOTA SALINAN: pulau kota melayang di kegelapan */
const PULAU=[];
function pulauKota(x,y,z,r,warna,i){const g=new THREE.Group();g.position.set(x,y,z);VOID.add(g);const mP=new THREE.MeshStandardMaterial({color:C(warna),emissive:C(warna),emissiveIntensity:.45,roughness:.7});
  mesh(new THREE.CylinderGeometry(r,r*.75,1.4,24),mat('#3a3530'),0,-.7,0,g,false);mesh(new THREE.ConeGeometry(r*.75,r*1.1,16),mat('#2a2622'),0,-1.4-r*.55,0,g,false).rotation.x=Math.PI;
  for(let k=0;k<11;k++){const a=hash(i*9+k*1.3)*Math.PI*2,d=hash(i*5+k*2.7)*r*.75,h=1+hash(i*3+k)*4.5;mesh(new THREE.BoxGeometry(1.1,h,1.1),mP,Math.cos(a)*d,h/2,Math.sin(a)*d,g,false);}
  const fig=mesh(new THREE.CylinderGeometry(.25,.25,1.1,8),BASIC('#ffffff'),r*.8,.7,0,g,false);
  const l=new THREE.PointLight(C(warna),.9,18,1.6);l.position.set(0,5,0);g.add(l);g.userData={x,y,z,mP,warna,fig,l};PULAU.push(g);return g;}
pulauKota(0,0,0,5.5,'#ffb860',0);
[[-16,3,-10],[15,4,-12],[-22,-3,-26],[20,-2,-28],[-6,7,-30],[8,-6,-20],[-28,6,-4]].forEach(([x,y,z],i)=>pulauKota(x,y,z,3.8,'#59c8ff',i+1));
const BADAI=new THREE.Mesh(new THREE.SphereGeometry(2.4,20,14),new THREE.MeshBasicMaterial({color:C('#ff3a2a'),transparent:true,opacity:.8,toneMapped:false}));VOID.add(BADAI);BADAI.visible=false;
const LBADAI=new THREE.PointLight(C('#ff3a2a'),0,40,1.4);BADAI.add(LBADAI);
const BINTANG=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:900},(_,i)=>(hash(i*1.77)-.5)*260),3)),new THREE.PointsMaterial({color:0x9fb0ff,size:.35}));VOID.add(BINTANG);
/* k: 0 normal; pulau i diserang (merah, bergetar); mati: semua salinan gelap */
function pulau(t,kena,kk,mati){PULAU.forEach((g,i)=>{const d=g.userData;g.position.set(d.x,d.y+.4*Math.sin(t*.8+i),d.z);g.rotation.set(0,t*.05*(i%2?1:-1),0);
  let c=C(d.warna),e=.25;if(i===kena){c=C(d.warna).lerp(C('#ff2a1a'),kk);e=.25+.6*kk;g.position.x+=.3*kk*Math.sin(t*50);g.rotation.z=.15*kk;}
  if(mati&&i>0){c=C('#2a2a30');e=0;g.rotation.z=.35*((i%2)?1:-1);g.position.y-=3;}
  d.mP.color.copy(c);d.mP.emissive.copy(c);d.mP.emissiveIntensity=e;d.l.intensity=mati&&i>0?0:.9;d.fig.visible=!(mati&&i>0);});}

/* ---------- TOKOH ---------- */
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const KAKAK=tokoh({baju:BTK('#2c3e66','panjang'),celana:'#3a3a3a',kulit:'#efc595',rambut:['pendek','#c85a12',7]});
const TAS=mesh(new THREE.BoxGeometry(1.7,2.1,.9),mat('#5a6a3a',{roughness:.8}),0,3.1,-.95,KAKAK.B);mesh(new THREE.BoxGeometry(1.5,.8,.5),mat('#4a5a30'),0,2.4,-1.5,KAKAK.B,false);
const ROWAN2=tokoh(ROWAN_DEF);pasangJumper(ROWAN2);
const NENEK=tokoh({baju:BTK('#8a6aa0','panjang'),celana:'#4a3b5a',kulit:'#e2b07e',rambut:['uban','#d8d8d8',23]});
const PEJABAT=tokoh({baju:BTK('#2b2f3a','panjang'),celana:'#1f222a',kulit:'#e2b07e',rambut:['klimis','#5a5a5a',31],kumis:'#3a3a3a'});
mesh(new THREE.BoxGeometry(.32,1.5,.06),mat('#9a1e1e'),0,3.1,.54,PEJABAT.B,false);
const RELAWAN=[[BJ.kotakBiru,'pendek','#2a1a10'],[BTK('#7a3a2a','panjang'),'panjang','#3a2414'],[BJ.garisBiru,'acak','#1a1512']].map(([b,g,w],i)=>{const tk=tokoh({baju:b,celana:'#2b2f45',kulit:['#c99063','#efc595','#8a5a3a'][i],rambut:[g,w,60+i]});
  mesh(new THREE.BoxGeometry(1.6,2,.8),mat(['#7a4a2a','#3a5a7a','#6a2a3a'][i]),0,3.1,-.9,tk.B);return tk;});
const WARGA=[[BJ.kotakMerah,'panjang','#4a2a1a'],[BTK('#c86a2a','pendek'),'uban','#d8d8d8'],[BJ.batikBiru,'pendek','#1a1512'],[BTK('#3f7a4a','panjang'),'panjang','#2b1b10'],[BJ.garisMerah,'klimis','#2a1e16']]
  .map(([b,g,w],i)=>tokoh({baju:b,celana:['#2b2f45','#3a3a3a','#4a3b2a'][i%3],kulit:['#efc595','#c99063','#e2b07e','#8a5a3a'][i%4],rambut:[g,w,80+i]}));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const lambai=(tk,t,s=0)=>{tk.lengan[1].rotation.x=-2.8;tk.lengan[1].rotation.z=.35+.3*Math.sin(t*7+s);};

/* ---------- BINGKAI FOTO (lapisan HTML di atas kanvas): isi foto = adegan 3D, bingkai putih, meja gelap di luar ---------- */
const FOTO=document.createElement('div');FOTO.id='foto';
FOTO.style.cssText='position:absolute;left:9%;right:9%;top:24%;height:38%;border:26px solid #f6f1e4;border-bottom-width:70px;box-shadow:0 0 0 3000px #3a281c,0 0 0 3000px rgba(0,0,0,.2) inset;background:rgba(255,190,110,.16);transform:rotate(-2.5deg);opacity:0;pointer-events:none';
{const h=$('#hud');h.insertBefore(FOTO,h.firstChild);if(!TEGAK){FOTO.style.left='22%';FOTO.style.right='22%';FOTO.style.top='10%';FOTO.style.height='70%';}}

/* ================= THE MONDAY CONFESSION · DUNIA: lobi kantor polisi, ruang interogasi, kamar ibu, ruang bawah tanah rumah sakit,
   rumah sakit terbakar, ruang waktu (jam raksasa), jalan, sel penjara, ruang sidang ================= */
MODE.pagi={l:['#4a78b0','#e8d7b8'],kb:'#c9c3b8',hs:'#fff1da',hg:'#6a5e50',hi:.8,sc:'#ffe2b0',si:.9,ar:[-8,16,14],ex:1};MODE.pagi.tex=texLangit(MODE.pagi.l[0],MODE.pagi.l[1],false);
MODE.gelap={l:['#020204','#0a0a14'],kb:'#05050a',hs:'#8a90b0',hg:'#141420',hi:.5,sc:'#9ab0ff',si:.2,ar:[8,16,-5],ex:1.1};MODE.gelap.tex=texLangit('#020204','#0a0a14',false);
MODE.merah={l:['#12020a','#3a0a10'],kb:'#1a0408',hs:'#c05050',hg:'#200808',hi:.45,sc:'#ff5040',si:.35,ar:[8,16,-5],ex:1.1};MODE.merah.tex=texLangit('#12020a','#3a0a10',false);
const LB=[400,.6,0],IBS=[400,.6,200],KB_=[400,.6,400],BB=[400,.6,600],EB=[400,.4,800],WB_=[400,.6,1000],JB=[400,.4,1200],SB=[400,.6,1400],DB=[400,.6,1600];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const LOBI=grp(LB),INT=grp(IBS),KMRI=grp(KB_),RSBAWAH=grp(BB),RSAKIT=grp(EB),WAKTU=grp(WB_),JLN=grp(JB),SEL=grp(SB),SIDANG=grp(DB);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KL=KB(LB),KI=KB(IBS),KM=KB(KB_),KWB=KB(BB),KE=KB(EB),KT=KB(WB_),KJ=KB(JB),KS=KB(SB),KD=KB(DB);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const papan=(teks,w=512,h=320,bg='#f6f3ea',fg='#1b1b1f',fs=78)=>kanvasTeks(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(8,8,W2-16,H2-16);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=teks.split('\n');g.font=`900 ${fs}px Arimo,Arial,sans-serif`;L.forEach((s,i)=>g.fillText(s,W2/2,H2/2+(i-(L.length-1)/2)*fs*1.08));});
function lubang(par,m,z,tb,x0,x1,yb,yt,holes){let cx=x0;const bx=(a,b,c,d)=>{if(b-a>.01&&d-c>.01)mesh(new THREE.BoxGeometry(b-a,d-c,tb),m,(a+b)/2,(c+d)/2,z,par,false);};
  holes.slice().sort((p,q)=>p.a-q.a).forEach(h=>{if(h.a>cx)bx(cx,h.a,yb,yt);bx(h.a,h.b,yb,h.c);bx(h.a,h.b,h.d,yt);cx=h.b;});if(cx<x1)bx(cx,x1,yb,yt);}
const garis3=(a,b,tp,tb)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),tb);o.position.copy(a).add(b).multiplyScalar(.5);const d=new THREE.Vector3().copy(b).sub(a);o.scale.set(tp,tp,Math.max(.001,d.length()));o.lookAt(b);return o;};
const tUbin=(a,b)=>tex(128,128,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=b;g.lineWidth=3;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});
/* ruangan x -9..9, z -7..7, tinggi 9.5: jendela (jx) dan pintu (px) di dinding belakang; dinding depan bisa disembunyikan */
function ruangan(par,warna,lantai,jx,px,tLantai){const mD=mat(warna,{roughness:.9});
  bidang(18,14,tLantai||MD(tPapan,{color:C(lantai)}),6,0,0,0,par);mesh(new THREE.BoxGeometry(18,.4,14),mat('#e9e6de'),0,9.7,0,par,false);
  const holes=[];if(jx!==null)holes.push({a:jx-2.6,b:jx+2.6,c:3,d:7.4});if(px!==null)holes.push({a:px-1.8,b:px+1.8,c:0,d:7.6});
  lubang(par,mD,-7,.3,-9,9,0,9.5,holes);const SISI=[-1,1].map(s=>mesh(new THREE.BoxGeometry(.3,9.5,14),mD,s*9,4.75,0,par,false));const DEPAN=mesh(new THREE.BoxGeometry(18,9.5,.3),mD,0,4.75,7,par,false);
  mesh(new THREE.BoxGeometry(18,.6,.34),mat('#5a4a3a'),0,.3,-6.95,par,false);
  let LUAR=null;if(jx!==null){LUAR=mesh(new THREE.PlaneGeometry(6,5.2),BASIC('#9ccbf0'),jx,5.2,-7.6,par,false);const mB=mat('#f6f2ea');
    [[0,-2.2,5.4,.25],[0,2.2,5.4,.25],[-2.6,0,.25,4.6],[2.6,0,.25,4.6],[0,0,.18,4.4],[0,0,5.2,.16]].forEach(([x,y,w,h])=>mesh(new THREE.BoxGeometry(w,h,.4),mB,jx+x,5.2+y,-7,par,false));}
  let P=null;if(px!==null){mesh(new THREE.PlaneGeometry(3.6,7.6),BASIC('#0b0a09'),px,3.8,-7.3,par,false);P=new THREE.Group();P.position.set(px-1.8,0,-6.9);par.add(P);
    mesh(new THREE.BoxGeometry(3.6,7.6,.2),MD(tKayu,{color:C('#7a5a42')}),1.8,3.8,0,P);mesh(new THREE.SphereGeometry(.18,8,6),mat('#d8b040',{metalness:.7}),3.2,3.8,.2,P,false);}
  return {LUAR,P,DEPAN,SISI};}
const lampuGantung=(par,x,z,i,warna='#ffe2b0')=>{mesh(new THREE.CylinderGeometry(.05,.05,2.4,6),mat('#333'),x,8.5,z,par,false);const g=new THREE.Group();g.position.set(x,7.3,z);par.add(g);
  const k=mesh(new THREE.ConeGeometry(1,1,16,1,true),mat('#3a3a3a',{side:THREE.DoubleSide}),0,0,0,g,false);mesh(new THREE.SphereGeometry(.3,10,8),BASIC('#fff2c8'),0,-.4,0,g,false);
  const l=new THREE.PointLight(C(warna),i,30,1.4);l.position.set(0,-.8,0);g.add(l);return {k:g,l};};
const dinding=(par,tx,w,h,x,y,z,ry)=>{const o=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tx,roughness:.85}),x,y,z,par,false);o.rotation.y=ry;return o;};

/* ---------- 1 · LOBI KANTOR POLISI: meja konter, kalender MONDAY, papan foto ALIVE, bangku ---------- */
const RL=ruangan(LOBI,'#c9d3da','#7a7a80',null,null,MD(tUbin('#d8dcdf','#b9bfc4')));const LLOB=lampuGantung(LOBI,0,0,1.6,'#eef4ff');
mesh(new THREE.BoxGeometry(10,3.4,1.6),mat('#3b4a5e',{roughness:.6}),0,1.7,-2.2,LOBI);mesh(new THREE.BoxGeometry(10.4,.25,2),mat('#c8ccd2'),0,3.5,-2.2,LOBI,false);
mesh(new THREE.BoxGeometry(2,.2,2),mat('#222'),-2.2,1.5,-4.4,LOBI);mesh(new THREE.BoxGeometry(2,3,.3),mat('#222'),-2.2,2.8,-5.4,LOBI);
mesh(new THREE.BoxGeometry(1.8,1.3,.2),mat('#1a1a1a'),-4.2,4.3,-2.4,LOBI,false);mesh(new THREE.BoxGeometry(1.4,.9,.05),BASIC('#3a6a9a'),-4.2,4.35,-2.28,LOBI,false);
dinding(LOBI,papan('POLICE',1024,200,'#1f3f7a','#ffffff',130),7,1.4,0,8,-6.82,0);
const tKal=kanvasTeks(512,640,(g,w,h)=>{g.fillStyle='#fbf8ef';g.fillRect(0,0,w,h);g.fillStyle='#c62a2a';g.fillRect(0,0,w,170);g.fillStyle='#fff';g.font='900 96px Arimo,Arial';g.textAlign='center';g.fillText('MONDAY',w/2,120);
  g.fillStyle='#16161a';g.font='900 300px Arimo,Arial';g.fillText('7',w/2,500);g.fillStyle='#6a6458';g.font='800 44px Arimo,Arial';g.fillText('MARCH',w/2,600);});
const KALENDER=dinding(LOBI,tKal,2.2,2.75,5.6,5.6,-6.82,0);
/* papan foto: semua "korban" masih hidup */
const tAlive=kanvasTeks(1024,640,(g,w,h)=>{g.fillStyle='#b58a5a';g.fillRect(0,0,w,h);g.fillStyle='#16161a';g.font='900 46px Arimo,Arial';g.textAlign='center';g.fillText('CONFESSED VICTIMS',w/2,62);
  const kul=['#efc595','#c99063','#e2b07e','#8a5a3a','#efc595','#e2b07e','#c99063','#efc595'],rb=['#2a1a10','#d8d8d8','#4a2a1a','#121212','#c9a06a','#3a2a1a','#6e5a4c','#1a1512'];
  for(let i=0;i<8;i++){const x=80+(i%4)*235,y=100+Math.floor(i/4)*265;g.save();g.translate(x+90,y+110);g.rotate((hash(i*3.1)-.5)*.12);g.fillStyle='#fbf8ef';g.fillRect(-95,-115,190,230);
    g.fillStyle='#9fb6c9';g.fillRect(-80,-100,160,160);g.fillStyle=kul[i];g.fillRect(-36,-70,72,72);g.fillStyle=rb[i];g.fillRect(-40,-82,80,24);g.fillStyle='#3a5a8a';g.fillRect(-60,4,120,56);
    g.fillStyle='#111';g.fillRect(-20,-44,8,10);g.fillRect(12,-44,8,10);g.fillRect(-14,-18,28,5);
    g.rotate(-.18);g.strokeStyle='#1f8a3a';g.lineWidth=7;g.strokeRect(-78,60,156,46);g.fillStyle='#1f8a3a';g.font='900 38px Arimo,Arial';g.fillText('ALIVE',0,97);g.restore();}});
const PALIVE=dinding(LOBI,tAlive,7.2,4.5,-8.74,5.4,-1.2,Math.PI/2);mesh(new THREE.BoxGeometry(.15,4.8,7.5),mat('#5a3a22'),-8.85,5.4,-1.2,LOBI,false);
mesh(new THREE.BoxGeometry(1.8,.3,6),MD(tKayu,{color:C('#6a4a30')}),-6.6,1.5,3.6,LOBI);[-2.4,2.4].forEach(z=>mesh(new THREE.BoxGeometry(1.4,1.4,.3),mat('#333'),-6.6,.7,3.6+z,LOBI,false));
/* kertas pengakuan di konter */
const tAku=kanvasTeks(512,680,(g,w,h)=>{g.fillStyle='#fbf8ef';g.fillRect(0,0,w,h);g.fillStyle='#1f3f7a';g.font='900 44px Arimo,Arial';g.textAlign='center';g.fillText('CONFESSION',w/2,74);g.fillRect(40,96,w-80,5);
  g.textAlign='left';[['DAY','MONDAY'],['CRIME','MURDER'],['VICTIM',"ROWAN'S MOTHER"]].forEach(([a,b],i)=>{g.fillStyle='#6a6458';g.font='700 28px Arimo,Arial';g.fillText(a,44,170+i*118);g.fillStyle=i===2?'#b3261e':'#16161a';g.font='900 42px Arimo,Arial';g.fillText(b,44,218+i*118);});
  g.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<6;i++)g.fillRect(44,530+i*22,w-88,6);g.font='italic 700 40px "Comic Sans MS",cursive';g.fillStyle='#22223a';g.fillText('— signed',250,650);});
const AKU=mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshStandardMaterial({map:tAku,roughness:.9}),.6,3.64,-2.1,LOBI,false);AKU.rotation.x=-Math.PI/2;AKU.rotation.z=.12;
const KORAN=mesh(new THREE.PlaneGeometry(2.2,1.6),new THREE.MeshStandardMaterial({map:papan('DAILY NEWS\n— — — —',512,360,'#ece6d6','#222',58),roughness:.9,side:THREE.DoubleSide}),0,0,0,LOBI,false);KORAN.visible=false;

/* ---------- 2 · RUANG INTEROGASI: meja logam, dua kursi, lampu gantung, kaca satu arah ---------- */
const RI=ruangan(INT,'#8e959c','#4a4e52',null,-6,MD(tBeton,{color:C('#55595e')}));const LINT=lampuGantung(INT,0,0,2.2,'#fff1d6');
mesh(new THREE.BoxGeometry(5.6,.3,3.2),mat('#9aa3ab',{metalness:.5,roughness:.4}),0,2.55,0,INT);[-2.5,2.5].forEach(x=>[-1.3,1.3].forEach(z=>mesh(new THREE.BoxGeometry(.2,2.4,.2),mat('#555'),x,1.2,z,INT,false)));
[-2.6].forEach(z=>{mesh(new THREE.BoxGeometry(1.8,.25,1.8),mat('#2a2a2a'),0,1.45,z,INT);mesh(new THREE.BoxGeometry(1.8,2.8,.2),mat('#2a2a2a'),0,2.9,z+Math.sign(z)*.85,INT);});
const CERMIN=mesh(new THREE.PlaneGeometry(10,4.4),mat('#0e1418',{roughness:.05,metalness:.8}),8.84,5,0,INT,false);CERMIN.rotation.y=-Math.PI/2;
const MAP_INT=mesh(new THREE.PlaneGeometry(1.4,1.8),new THREE.MeshStandardMaterial({map:tAku,roughness:.9}),.9,2.72,.4,INT,false);MAP_INT.rotation.x=-Math.PI/2;MAP_INT.rotation.z=-.2;

/* ---------- 3 · KAMAR IBU: ranjang, jendela sore, ibu duduk di tepi ranjang ---------- */
const RK=ruangan(KMRI,'#e9d8bd','#b08a62',-4,null);const LKMR=lampuGantung(KMRI,-1,1,1.2);
{const b=new THREE.Group();b.position.set(3,0,-2);KMRI.add(b);mesh(new THREE.BoxGeometry(5,1.3,7),mat('#7a5a40'),0,.65,0,b);mesh(new THREE.BoxGeometry(4.8,.7,6.6),mat('#f0e2c8',{roughness:.95}),0,1.6,.1,b);
  mesh(new THREE.BoxGeometry(5,3,.4),mat('#7a5a40'),0,2,-3.4,b);mesh(new THREE.BoxGeometry(2,.5,1.2),mat('#ffffff'),0,2.1,-2.4,b,false);mesh(new THREE.BoxGeometry(4.6,.2,3.6),mat('#b98bc9',{roughness:.95}),0,2.05,1.3,b,false);}
mesh(new THREE.BoxGeometry(1.8,1.8,1.6),mat('#6b523d'),6.9,.9,-5.6,KMRI);mesh(new THREE.CylinderGeometry(.3,.5,1,10),mat('#e8c75a'),6.9,2.3,-5.6,KMRI,false);
mesh(new THREE.BoxGeometry(3,3.6,1.4),MD(tKayu,{color:C('#6a4a30')}),-6.8,1.8,4.6,KMRI);
{const f=mesh(new THREE.PlaneGeometry(2.4,1.8),new THREE.MeshStandardMaterial({map:kanvasTeks(256,192,(g,w,h)=>{g.fillStyle='#d8b98a';g.fillRect(0,0,w,h);g.fillStyle='#f6f0e0';g.fillRect(16,16,w-32,h-32);
  g.fillStyle='#ee7413';g.fillRect(70,60,40,22);g.fillStyle='#efc595';g.fillRect(72,80,36,36);g.fillStyle='#6e5a4c';g.fillRect(140,54,44,30);g.fillStyle='#efc595';g.fillRect(142,80,40,36);})}),8.83,5.6,-1,KMRI,false);f.rotation.y=-Math.PI/2;}

/* ---------- 4 · RUANG RSBAWAH TANAH RUMAH SAKIT: deretan ranjang dan tubuh pucat ---------- */
bidang(24,44,MD(tBeton,{color:C('#4a4e52')}),5,0,0,-14,RSBAWAH);mesh(new THREE.BoxGeometry(24,.4,44),mat('#2b2e31'),0,8.2,-14,RSBAWAH,false);
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.4,8,44),MD(tBeton,{color:C('#5a5f63')}),s*11.2,4,-14,RSBAWAH,false));mesh(new THREE.BoxGeometry(24,8,.4),mat('#2a2d30'),0,4,7.4,RSBAWAH,false);
const RANJ=(par,x,y,z,ry,warna='#7d8a8c')=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);mesh(new THREE.BoxGeometry(3.2,1.3,6.6),mat('#6d7881',{metalness:.4,roughness:.4}),0,.95,0,g,false);
  mesh(new THREE.BoxGeometry(3.0,.5,6.4),mat(warna,{roughness:.95}),0,1.85,0,g,false);mesh(new THREE.BoxGeometry(3.3,2.4,.2),mat('#6d7881',{metalness:.4,roughness:.4}),0,2.1,-3.3,g,false);return g;};
const SLOT=[];for(let i=0;i<6;i++)[-1,1].forEach(s=>SLOT.push({s,z:-2-i*6}));
const KABEL_N=new THREE.MeshBasicMaterial({color:C('#4a0d0d'),toneMapped:false});
SLOT.forEach(({s,z})=>{RANJ(RSBAWAH,s*6.8,0,z,-s*Math.PI/2);mesh(new THREE.BoxGeometry(1.4,5,1.6),mat('#3c4248',{metalness:.5,roughness:.45}),s*10.2,2.5,z,RSBAWAH,false);
  mesh(new THREE.BoxGeometry(.3,.3,.3),BASIC('#ff2a2a'),s*9.5,4.4,z+.5,RSBAWAH,false);RSBAWAH.add(garis3(new THREE.Vector3(s*9.6,3.6,z+1.3),new THREE.Vector3(s*6,2.9,z+.9),.09,KABEL_N));});
const LBAWAH2=new THREE.PointLight(C('#cfd8e0'),1.6,40,1.4);LBAWAH2.position.set(0,7,-6);RSBAWAH.add(LBAWAH2);const LBAWAH=[[0,-2,'#ff4b4b',3],[0,-16,'#ff4b4b',2.4],[0,-28,'#ff4b4b',1.8],[0,4,'#d6c6a0',1.4]].map(([x,z,c,i])=>{const l=new THREE.PointLight(C(c),i,30,1.5);l.position.set(x,7,z);RSBAWAH.add(l);return l;});

/* ---------- 5 · RUMAH SAKIT TERBAKAR (malam) ---------- */
bidang(400,400,MD(tRumput,{color:C('#2f5a2a')}),8,0,0,0,RSAKIT);bidang(400,14,MD(tAspal),8,0,.02,26,RSAKIT);
mesh(new THREE.BoxGeometry(44,26,20),mat('#c8cdd0',{roughness:.8}),0,13,-10,RSAKIT,false);
{const s=new THREE.Mesh(new THREE.PlaneGeometry(16,2.6),new THREE.MeshBasicMaterial({map:papan('MIRACLE HOSPITAL',1024,170,'#ffffff','#c62a2a',104),toneMapped:false}));s.position.set(0,11.2,.08);RSAKIT.add(s);}
const JENDELA_API=[];for(let x=-18;x<=18;x+=6)for(let y=5;y<=21;y+=5.5){const o=mesh(new THREE.PlaneGeometry(4,3),BASIC('#ff8a2a'),x,y,.06,RSAKIT,false);o.userData={x,y};JENDELA_API.push(o);}
const API=[];for(let i=0;i<34;i++){const x=(hash(i*3.7)-.5)*42,y=i<16?26:5+hash(i*1.9)*18,z=i<16?-10+(hash(i*5.3)-.5)*16:.4;
  const o=mesh(new THREE.ConeGeometry(1.4+hash(i)*1.6,4+hash(i*2.2)*5,7),new THREE.MeshBasicMaterial({color:C(i%3?'#ff7a1a':'#ffd23a'),transparent:true,opacity:.9,toneMapped:false}),x,y,z,RSAKIT,false);o.userData={x,y,z,s:hash(i*8.1)};API.push(o);}
const ASAP=[];for(let i=0;i<10;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshStandardMaterial({color:C('#2a2624'),transparent:true,opacity:.55,depthWrite:false}));o.userData={x:(hash(i*4.3)-.5)*36,s:6+hash(i*2.1)*6};RSAKIT.add(o);ASAP.push(o);}
const LAPI=[[-10,20,6],[10,14,6],[0,30,-4]].map(([x,y,z])=>{const l=new THREE.PointLight(C('#ff7a2a'),3,90,1.4);l.position.set(x,y,z);RSAKIT.add(l);return l;});
function terbakar(t){API.forEach((o,i)=>{const d=o.userData,f=.75+.35*Math.sin(t*9+i*1.7)+.15*Math.sin(t*23+i);o.scale.set(f,f*(1.1+.3*Math.sin(t*6+i)),f);o.position.y=d.y+.4*Math.sin(t*7+i);});
  JENDELA_API.forEach((o,i)=>o.material.color.copy(C('#ff6a1a')).lerp(C('#ffd23a'),.5+.5*Math.sin(t*11+i*2.3)));LAPI.forEach((l,i)=>l.intensity=2.6+.8*Math.sin(t*13+i*2));
  ASAP.forEach((o,i)=>{const d=o.userData,k=((t*.15+i*.1)%1);o.position.set(d.x+3*Math.sin(t*.3+i),28+k*30,-8);o.scale.setScalar(d.s*(.6+k));o.material.opacity=.55*(1-k);});}

/* ---------- 6 · RUANG WAKTU: jam raksasa di kegelapan, jam-jam kecil melayang ---------- */
bidang(200,200,mat('#0a0a12',{roughness:.2,metalness:.6}),10,0,0,0,WAKTU);
const tJam=kanvasTeks(512,512,(g,w,h)=>{g.fillStyle='#efe7d2';g.beginPath();g.arc(w/2,h/2,250,0,7);g.fill();g.strokeStyle='#2a2218';g.lineWidth=16;g.stroke();g.fillStyle='#2a2218';g.textAlign='center';g.textBaseline='middle';
  g.font='900 52px Georgia,serif';['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'].forEach((s,i)=>{const a=i/12*Math.PI*2;g.fillText(s,w/2+Math.sin(a)*190,h/2-Math.cos(a)*190);});
  for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.fillRect(w/2+Math.sin(a)*232-2,h/2-Math.cos(a)*232-2,4,4);}});
function jam(par,r,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);par.add(g);mesh(new THREE.CircleGeometry(r,48),new THREE.MeshBasicMaterial({map:tJam,toneMapped:false}),0,0,0,g,false);
  mesh(new THREE.TorusGeometry(r,r*.06,8,48),mat('#8a6a2a',{metalness:.7,roughness:.3}),0,0,0,g,false);
  const j=new THREE.Group(),m=new THREE.Group();j.position.z=m.position.z=.05;g.add(j);g.add(m);mesh(new THREE.BoxGeometry(r*.08,r*.5,.05),BASIC('#1a1410'),0,r*.22,0,j,false);mesh(new THREE.BoxGeometry(r*.05,r*.78,.05),BASIC('#1a1410'),0,r*.36,.02,m,false);
  g.userData={j,m};return g;}
const JAMB=jam(WAKTU,9,0,12,-16);const JAMK=[[-11,8,-8,2],[12,10,-10,2.4],[-7,15,-6,1.4],[8,4,-5,1.6],[-14,3,-12,2.2],[15,16,-14,1.8]].map(([x,y,z,r])=>jam(WAKTU,r,x,y,z));
const LWAK=new THREE.PointLight(C('#9ab0ff'),1.4,60,1.4);LWAK.position.set(0,10,6);WAKTU.add(LWAK);
function putarJam(t,v){[JAMB,...JAMK].forEach((g,i)=>{const a=t*v*(1+i*.13);g.userData.m.rotation.z=-a;g.userData.j.rotation.z=-a/12;if(i)g.position.y+=.0;});}

/* ---------- 7 · JALAN KOTA: pot bunga jatuh (kesalahan), malam merah ---------- */
bidang(300,300,MD(tRumput,{color:C('#4f8a3a')}),8,0,0,0,JLN);bidang(300,12,MD(tAspal),8,0,.02,4,JLN);bidang(300,6,MD(tTrotoar),4,0,.04,-5,JLN);
[[-16,'#c9a07a'],[-6,'#9fb7c9'],[4,'#e3c98a'],[14,'#c9a0a0'],[24,'#a8c49a']].forEach(([x,c])=>{mesh(new THREE.BoxGeometry(9.6,12,8),mat(c,{roughness:.85}),x,6,-12,JLN,false);
  mesh(new THREE.PlaneGeometry(6,4),mat('#3a5a7a',{roughness:.2,metalness:.3}),x,3.5,-7.98,JLN,false);mesh(new THREE.BoxGeometry(9.8,.6,1.2),mat('#7a3a2a'),x,6.2,-7.6,JLN,false);});
const POT=new THREE.Group();JLN.add(POT);const POTP=[];for(let i=0;i<7;i++){const o=mesh(new THREE.BoxGeometry(.5,.45,.5),mat(i<5?'#b5582a':'#3f8a2c'),0,0,0,POT,false);POTP.push(o);}
/* k: 0..1 jatuh dari ambang jendela; mundur: 0..1 kepingan kembali utuh */
function pot(k,mundur){const y=lerp(6.8,.3,k*k),pecah=k>=1?1-mundur:0;POTP.forEach((o,i)=>{const a=i/7*Math.PI*2,r=pecah*(1.2+hash(i)*1.2);
  o.position.set(2+Math.cos(a)*(.25+r),(i<5?y+(i%2)*.4:y+.9)*(1-pecah)+.25*pecah,-6.6+Math.sin(a)*(.25+r));o.rotation.set(pecah*i,pecah*2,0);});}
const LMERAH=new THREE.PointLight(C('#ff2a2a'),0,40,1.4);LMERAH.position.set(0,8,2);JLN.add(LMERAH);
[-10,10].forEach(x=>{mesh(new THREE.CylinderGeometry(.18,.22,9,8),mat('#2a2a2a'),x,4.5,-2.6,JLN,false);mesh(new THREE.BoxGeometry(1.4,.4,.8),BASIC('#ffe9b0'),x,9,-2.6,JLN,false);});

/* ---------- 8 · SEL PENJARA ---------- */
bidang(12,10,MD(tBeton,{color:C('#6a6e72')}),5,0,0,0,SEL);mesh(new THREE.BoxGeometry(12,.4,10),mat('#4a4e52'),0,8.4,0,SEL,false);
mesh(new THREE.BoxGeometry(12,8.4,.3),MD(tBeton,{color:C('#8a8e92')}),0,4.2,-4.6,SEL,false);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,8.4,10),MD(tBeton,{color:C('#7a7e82')}),s*5.8,4.2,0,SEL,false));
for(let x=-5.4;x<=5.4;x+=.75)mesh(new THREE.CylinderGeometry(.08,.08,8.2,8),mat('#3a3a3e',{metalness:.7,roughness:.35}),x,4.1,4.6,SEL,false);
[.3,8].forEach(y=>mesh(new THREE.BoxGeometry(11.4,.25,.25),mat('#3a3a3e',{metalness:.7}),0,y,4.6,SEL,false));
mesh(new THREE.BoxGeometry(6,.35,2.2),mat('#5a4a3a'),0,1.5,-3.2,SEL);mesh(new THREE.BoxGeometry(5.6,.25,1.9),mat('#d8d4c8'),0,1.75,-3.2,SEL,false);
mesh(new THREE.PlaneGeometry(1.8,1.2),BASIC('#cfe4ff'),2.6,6.6,-4.43,SEL,false);for(let x=1.9;x<=3.3;x+=.35)mesh(new THREE.BoxGeometry(.08,1.2,.1),mat('#333'),x,6.6,-4.38,SEL,false);
const LSEL=new THREE.PointLight(C('#dfe8ff'),1.3,24,1.5);LSEL.position.set(1,6,-1);SEL.add(LSEL);

/* ---------- 9 · RUANG SIDANG ---------- */
bidang(24,22,MD(tPapan,{color:C('#7a5232')}),6,0,0,-2,SIDANG);mesh(new THREE.BoxGeometry(24,8,.3),MD(tKayu,{color:C('#6a4428')}),0,4,-12,SIDANG,false);
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9,22),mat('#d8ccb4'),s*12,4.5,-2,SIDANG,false));mesh(new THREE.BoxGeometry(24,.4,22),mat('#efe7d8'),0,10.2,-2,SIDANG,false);mesh(new THREE.BoxGeometry(24,2,.3),mat('#d8ccb4'),0,9,-12,SIDANG,false);
mesh(new THREE.BoxGeometry(9,4.6,2.6),MD(tKayu,{color:C('#5a3622')}),0,2.3,-8,SIDANG);mesh(new THREE.BoxGeometry(9.4,.3,3),MD(tKayu,{color:C('#4a2c1a')}),0,4.7,-8,SIDANG,false);
mesh(new THREE.BoxGeometry(9,1.2,4),MD(tKayu,{color:C('#5a3622')}),0,.6,-9.6,SIDANG,false);
{const s=mesh(new THREE.CircleGeometry(1.6,32),new THREE.MeshBasicMaterial({map:papan('⚖',256,256,'#d8b040','#3a2a10',150),toneMapped:false}),0,7.6,-11.8,SIDANG,false);}
mesh(new THREE.CylinderGeometry(.1,.1,8,8),mat('#c9b060',{metalness:.7}),-6,4,-11.4,SIDANG,false);mesh(new THREE.PlaneGeometry(2.6,1.7),BASIC('#2f6fb3'),-4.6,6.9,-11.4,SIDANG,false);
[[-4.2,'#6a4428'],[4.2,'#6a4428']].forEach(([x,c])=>{mesh(new THREE.BoxGeometry(4.6,.3,2.4),MD(tKayu,{color:C(c)}),x,2.7,1.2,SIDANG);[-2,2].forEach(a=>[-1,1].forEach(b=>mesh(new THREE.BoxGeometry(.2,2.6,.2),mat('#3a2a1a'),x+a,1.3,1.2+b,SIDANG,false)));});
{const k=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.4,.06),new THREE.MeshBasicMaterial({map:papan('NO VICTIM\nNO CRIME',512,224,'#ffffff','#b3261e',70),toneMapped:false}));k.position.set(4.2,3.6,1.6);k.rotation.x=-.2;SIDANG.add(k);}
const PALU=new THREE.Group();PALU.position.set(1.4,5,-7.6);SIDANG.add(PALU);mesh(new THREE.CylinderGeometry(.06,.06,1.2,8),mat('#5a3a22'),0,0,.5,PALU,false).rotation.x=Math.PI/2;
mesh(new THREE.CylinderGeometry(.22,.22,.7,12),mat('#4a2c1a'),0,0,1.1,PALU,false).rotation.z=Math.PI/2;
const LSID=[[-5,8,0],[5,8,0]].map(([x,y,z])=>{const l=new THREE.PointLight(C('#ffe8c8'),1.2,30,1.4);l.position.set(x,y,z);SIDANG.add(l);return l;});

/* ---------- TOKOH ---------- */
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const PRIA=tokoh({baju:BTK('#5a5a62','panjang'),celana:'#2a2a2e',kulit:'#e6c8a4',rambut:['acak','#3a3632',91],kumis:'#3a3632'});
mesh(new THREE.BoxGeometry(2.1,1.6,1.08),mat('#4a4a52',{roughness:.8}),0,2.55,0,PRIA.B,false);   // mantel panjang
const POLISI=[0,1].map(i=>{const tk=tokoh({baju:BTK('#2a4a8a',i?'panjang':'pendek'),celana:'#1f2a44',kulit:['#c99063','#efc595'][i],rambut:[i?'klimis':'pendek',['#1a1512','#5a3a22'][i],95+i]});
  mesh(new THREE.BoxGeometry(.5,.5,.06),BASIC('#e8c440'),-.5,3.5,.54,tk.B,false);return tk;});
const IBU=tokoh({baju:BTK('#b98bc9','panjang'),celana:'#4a3b5a',kulit:'#efc595',rambut:['panjang','#6e5a4c',21]});
const HAKIM=tokoh({baju:BTK('#141418','panjang'),celana:'#141418',kulit:'#e2b07e',rambut:['uban','#d8d8d8',98]});
const KORBAN=[[BJ.kotakMerah,'panjang','#4a2a1a'],[BTK('#c86a2a','pendek'),'uban','#d8d8d8'],[BJ.batikBiru,'pendek','#1a1512'],[BTK('#3f7a4a','panjang'),'panjang','#2b1b10'],
  [BJ.garisMerah,'klimis','#2a1e16'],[BJ.kotakBiru,'acak','#3b2418'],[BTK('#8a3a5a','panjang'),'panjang','#c9a06a'],[BTK('#2f4f8a','pendek'),'pendek','#121212']]
  .map(([b,g,w],i)=>tokoh({baju:b,celana:['#2b2f45','#3a3a3a','#4a3b2a'][i%3],kulit:['#cfd6d8','#c6ced0','#d4d8d4'][i%3],rambut:[g,w,110+i]}));
const MAYAT=Array.from({length:6},(_,i)=>tokoh({baju:BTK(['#8fa1a6','#9a8f86','#7e8f9e'][i%3],'pendek'),celana:'#4a5052',kulit:['#b7c2c4','#aab6b8','#bfc6c0'][i%3],rambut:[['pendek','acak','panjang'][i%3],['#2a2420','#3a2e26','#1e1a18'][i%3],130+i]}));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
function baring(tk,base,x,z,ry,ek,y=2.62){taruh(tk,base[0]+x,base[1]+y,base[2]+z,0,ek);tk.T.rotation.order='YXZ';tk.T.rotation.set(-Math.PI/2,ry,0);
  tk.kaki.forEach(k=>k.rotation.x=0);tk.lengan.forEach(l=>{l.rotation.x=0;l.rotation.z=0;});return tk;}
function telungkup(tk,base,x,z,ry){taruh(tk,base[0]+x,base[1]+.55,base[2]+z,0,'netral');tk.T.rotation.order='YXZ';tk.T.rotation.set(Math.PI/2,ry,0);tk.kaki.forEach(k=>k.rotation.x=0);return tk;}

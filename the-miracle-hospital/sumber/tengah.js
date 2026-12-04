/* ================= THE MIRACLE HOSPITAL · DUNIA: halaman rumah sakit, ruang rawat, lorong, ruang bawah tanah, kamar ibu ================= */
MODE.pagi={l:['#4a78b0','#e8d7b8'],kb:'#c9c3b8',hs:'#fff1da',hg:'#6a5e50',hi:.8,sc:'#ffe2b0',si:.9,ar:[-8,16,14],ex:1};MODE.pagi.tex=texLangit(MODE.pagi.l[0],MODE.pagi.l[1],false);
MODE.gelap={l:['#020204','#0a0a10'],kb:'#07070b',hs:'#9a8a90',hg:'#1a1214',hi:.55,sc:'#ff9a8a',si:.0,ar:[8,16,-5],ex:1.1};MODE.gelap.tex=texLangit('#020204','#0a0a10',false);
const EB=[400,.4,0],RB=[400,.6,400],CB=[400,.6,800],BB=[400,.6,1200],MB=[400,.6,1600];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const EXT=grp(EB),RAW=grp(RB),KOR=grp(CB),BAW=grp(BB),KMR=grp(MB);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KE=KB(EB),KR=KB(RB),KC=KB(CB),KW=KB(BB),KM=KB(MB);
const papan=(teks,w=512,h=320,bg='#f6f3ea',fg='#1b1b1f',fs=78)=>kanvasTeks(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(8,8,W2-16,H2-16);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=teks.split('\n');g.font=`900 ${fs}px Arimo,Arial,sans-serif`;L.forEach((s,i)=>g.fillText(s,W2/2,H2/2+(i-(L.length-1)/2)*fs*1.08));});
/* kertas laporan: judul merah, baris isian, stempel */
const kertas=(judul,baris,stempel)=>kanvasTeks(512,680,(g,w,h)=>{g.fillStyle='#fbf8ef';g.fillRect(0,0,w,h);g.fillStyle='#b3261e';g.font='900 40px Arimo,Arial,sans-serif';g.textAlign='center';judul.split('\n').forEach((s,i)=>g.fillText(s,w/2,70+i*46));
  g.fillStyle='#c9c2b0';g.fillRect(40,70+judul.split('\n').length*46-14,w-80,4);g.textAlign='left';g.fillStyle='#1b1b1f';let y=190;
  baris.forEach(([a,b])=>{g.font='700 26px Arimo,Arial,sans-serif';g.fillStyle='#6a6458';g.fillText(a,44,y);g.font='900 38px Arimo,Arial,sans-serif';g.fillStyle='#16161a';g.fillText(b,44,y+44);y+=108;});
  for(let i=0;i<9;i++){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(44,y+i*22,w-88,6);}
  if(stempel){g.save();g.translate(w-140,h-110);g.rotate(-.25);g.strokeStyle='rgba(179,38,30,.85)';g.lineWidth=7;g.strokeRect(-110,-42,220,84);g.fillStyle='rgba(179,38,30,.85)';g.font='900 40px Arimo,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(stempel,0,2);g.restore();}});
const tUbin=(a,b)=>tex(128,128,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=b;g.lineWidth=3;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.moveTo(0,i);g.lineTo(w,i);g.stroke();}});
function plan(w,h,m,s,x,y,z,ry,par){const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/s,uv.getY(i)*h/s);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;par.add(o);return o;}
function lubang(par,m,z,tb,x0,x1,yb,yt,holes){let cx=x0;const bx=(a,b,c,d)=>{if(b-a>.01&&d-c>.01)mesh(new THREE.BoxGeometry(b-a,d-c,tb),m,(a+b)/2,(c+d)/2,z,par,false);};
  holes.slice().sort((p,q)=>p.a-q.a).forEach(h=>{if(h.a>cx)bx(cx,h.a,yb,yt);bx(h.a,h.b,yb,h.c);bx(h.a,h.b,h.d,yt);cx=h.b;});if(cx<x1)bx(cx,x1,yb,yt);}
const garis3=(a,b,tp,tb)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),tb);o.position.copy(a).add(b).multiplyScalar(.5);const d=new THREE.Vector3().copy(b).sub(a);o.scale.set(tp,tp,Math.max(.001,d.length()));o.lookAt(b);return o;};
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});

/* ---------- 1 · HALAMAN RUMAH SAKIT (gedung x -22..22, muka z=0, tinggi 26; pintu kaca x -3..3) ---------- */
const mGed=mat('#e8edf0',{roughness:.8}),mKaca=mat('#3e6d93',{roughness:.15,metalness:.4}),mBkr=mat('#c7d0d6',{roughness:.6});
bidang(600,600,MD(tRumput,{color:C('#4f9a3a')}),8,0,0,0,EXT);bidang(60,46,MD(tTrotoar),5,0,.03,22,EXT);
mesh(new THREE.BoxGeometry(44,26,20),mGed,0,13,-10,EXT,false);mesh(new THREE.BoxGeometry(46,1,22),mBkr,0,26.4,-10,EXT,false);
const tJendRS=tex(256,256,(g,w,h)=>{g.fillStyle='#e8edf0';g.fillRect(0,0,w,h);g.fillStyle='#4f7ea6';g.fillRect(28,40,200,150);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(28,40,200,26);g.fillStyle='#c7d0d6';g.fillRect(124,40,8,150);});
[[-14,15],[14,15],[-14,21],[14,21],[0,15.5],[0,21]].forEach(([x,y])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(14,5),new THREE.MeshStandardMaterial({map:tJendRS,roughness:.4}));p.material.map.repeat.set(3,1);p.position.set(x,y,.03);EXT.add(p);});
[[-14,8],[14,8]].forEach(([x,y])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(14,5),new THREE.MeshStandardMaterial({map:tJendRS,roughness:.4}));p.position.set(x,y,.03);EXT.add(p);});
mesh(new THREE.BoxGeometry(6.4,7.4,.3),mKaca,0,3.7,.05,EXT,false);mesh(new THREE.BoxGeometry(.2,7.4,.4),mBkr,0,3.7,.2,EXT,false);
mesh(new THREE.BoxGeometry(12,.6,5),mBkr,0,8.2,2.2,EXT,false);[-5.6,5.6].forEach(x=>mesh(new THREE.BoxGeometry(.5,8,.5),mBkr,x,4,4.4,EXT,false));
[[0,.15,1.4,14,.3,3],[0,.45,.9,12,.3,2]].forEach(([x,y,z,w,h,d])=>mesh(new THREE.BoxGeometry(w,h,d),mat('#d6d9dc'),x,y,z,EXT,false));
const SIGN=new THREE.Mesh(new THREE.PlaneGeometry(16,2.6),new THREE.MeshBasicMaterial({map:papan('MIRACLE HOSPITAL',1024,170,'#ffffff','#c62a2a',104),toneMapped:false}));SIGN.position.set(0,11.2,.08);EXT.add(SIGN);
{const s=new THREE.Group();s.position.set(0,29.5,-1);EXT.add(s);const mr=BASIC('#e3312f');mesh(new THREE.BoxGeometry(1.6,5,.6),mr,0,0,0,s,false);mesh(new THREE.BoxGeometry(5,1.6,.6),mr,0,0,0,s,false);}
const LCUR=new THREE.PointLight(C('#bfffe0'),0,30,1.6);LCUR.position.set(0,6,4);EXT.add(LCUR);
for(let x=-28;x<=28;x+=14){if(Math.abs(x)<10)continue;mesh(new THREE.BoxGeometry(1.4,6,1.4),MD(tKayu),x+(x>0?3:-3),3,40,EXT);mesh(new THREE.BoxGeometry(5.6,5,5.6),MD(tDaun,{color:C('#2f7a2c')}),x+(x>0?3:-3),8,40,EXT);}
bidang(600,14,mat('#5d6679',{roughness:.9}),8,0,.02,52,EXT);
/* kursi roda */
const KR_=new THREE.Group();scene.add(KR_);KR_.visible=false;
{const mF=mat('#9aa3ab',{metalness:.6,roughness:.35}),mS=mat('#27303a');mesh(new THREE.BoxGeometry(2.2,.3,2),mS,0,2.0,0,KR_,false);mesh(new THREE.BoxGeometry(2.2,2.2,.3),mS,0,3.1,-1,KR_,false);
  [-1.25,1.25].forEach(x=>{const r=mesh(new THREE.TorusGeometry(1.15,.12,8,24),mF,x,1.2,-.3,KR_,false);r.rotation.y=Math.PI/2;});mesh(new THREE.BoxGeometry(2.6,.15,.15),mF,0,4.1,-1.3,KR_,false);
  [-.8,.8].forEach(x=>mesh(new THREE.CylinderGeometry(.3,.3,.2,12),mF,x,.3,1.1,KR_,false).rotation.z=Math.PI/2);}
const kursiRoda=(x,z,ry)=>{KR_.visible=true;KR_.position.set(EB[0]+x,EB[1],EB[2]+z);KR_.rotation.set(0,ry,0);};
/* papan protes */
const TEKS_PROTES=['STOP\nTHE CURE','YOUR MIRACLE\n= OUR PAIN','WHO PAYS?','SHUT IT\nDOWN','NO MORE\nMIRACLES','WE SUFFER\nFOR THEM'];
const TPROT=TEKS_PROTES.map(s=>papan(s,512,320,'#fbf7e8','#16161a',s.includes('\n')?82:96));
function papanProtes(i){const g=new THREE.Group();scene.add(g);g.visible=false;mesh(new THREE.BoxGeometry(.18,3.2,.18),MD(tKayu),0,-1.6,0,g,false);
  const p=new THREE.Mesh(new THREE.BoxGeometry(3.4,2.1,.12),[mat('#ddd'),mat('#ddd'),mat('#ddd'),mat('#ddd'),new THREE.MeshStandardMaterial({map:TPROT[i%TPROT.length],roughness:.8}),mat('#cfc8b0')]);p.position.y=.9;g.add(p);return g;}

/* ---------- 2 · RUANG RAWAT (x -8..8, z -6..6, tinggi 9): ranjang, lengkung penyembuh hijau ---------- */
bidang(18,14,MD(tUbin('#e3e8ea','#cdd5d9')),4,0,0,0,RAW);mesh(new THREE.BoxGeometry(18,.4,14),mat('#f2f4f5'),0,9.2,0,RAW,false);
const mDR=mat('#e6eef0',{roughness:.9});mesh(new THREE.BoxGeometry(16,9,.3),mDR,0,4.5,-6,RAW,false);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9,12),mDR,s*8,4.5,0,RAW,false));
mesh(new THREE.BoxGeometry(16,.5,.32),mat('#5aa88a'),0,3,-5.9,RAW,false);mesh(new THREE.BoxGeometry(16,9,.3),mDR,0,4.5,6,RAW,false);
const RANJ=(par,x,y,z,ry,warna='#f5f7f8')=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);mesh(new THREE.BoxGeometry(3.2,1.3,6.6),mat('#8d98a1',{metalness:.4,roughness:.4}),0,.95,0,g,false);
  mesh(new THREE.BoxGeometry(3.0,.5,6.4),mat(warna,{roughness:.95}),0,1.85,0,g,false);mesh(new THREE.BoxGeometry(3.3,2.4,.2),mat('#8d98a1',{metalness:.4,roughness:.4}),0,2.1,-3.3,g,false);
  [-1.4,1.4].forEach(a=>[-3,3].forEach(b=>mesh(new THREE.BoxGeometry(.15,.6,.15),mat('#555'),a,.3,b,g,false)));return g;};
RANJ(RAW,0,0,0,0);mesh(new THREE.BoxGeometry(2,.4,1),mat('#ffffff'),0,2.3,-2.6,RAW,false);
const BUSUR=new THREE.Mesh(new THREE.TorusGeometry(3.6,.35,10,40,Math.PI),new THREE.MeshBasicMaterial({color:C('#62ffb0'),toneMapped:false}));BUSUR.position.set(0,1,0);RAW.add(BUSUR);
mesh(new THREE.BoxGeometry(1.6,5,1.4),mat('#cfd6db',{metalness:.3}),5,2.5,-4.6,RAW,false);const LAYAR=mesh(new THREE.PlaneGeometry(1.2,.9),BASIC('#0c2a1c'),5,4.2,-3.88,RAW,false);
const LRAW=new THREE.PointLight(C('#fff6ea'),1.6,30,1.4);LRAW.position.set(0,8,2);RAW.add(LRAW);const LHIJ=new THREE.PointLight(C('#62ffb0'),0,16,1.5);LHIJ.position.set(0,4.5,0);RAW.add(LHIJ);
[-4,4].forEach(x=>mesh(new THREE.BoxGeometry(2.6,.2,1.2),BASIC('#ffffff'),x,9,0,RAW,false));

/* ---------- 3 · LORONG RUMAH SAKIT (x -22..22, z -3.5..3.5, tinggi 9): pintu B1 di z=-3.5, x=12 ---------- */
bidang(46,8,MD(tUbin('#dfe5e7','#c4ccd0')),4,0,0,0,KOR);mesh(new THREE.BoxGeometry(46,.4,8),mat('#eef1f2'),0,9.2,0,KOR,false);
lubang(KOR,mDR,-3.6,.3,-22,22,0,9,[{a:10.2,b:13.8,c:0,d:7.6}]);mesh(new THREE.BoxGeometry(44,.5,.32),mat('#5aa88a'),-1,3,-3.42,KOR,false);
mesh(new THREE.PlaneGeometry(4,7.6),BASIC('#020203'),12,3.8,-3.95,KOR,false);
const PB1=new THREE.Group();PB1.position.set(10.2,0,-3.55);KOR.add(PB1);mesh(new THREE.BoxGeometry(3.6,7.6,.2),mat('#8e9aa3',{metalness:.5,roughness:.4}),1.8,3.8,0,PB1,false);
const TB1=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:papan('B1\nSTAFF ONLY',512,256,'#c62a2a','#ffffff',72),toneMapped:false}));TB1.position.set(1.8,5.6,.12);PB1.add(TB1);
[-16,-6,4,14].forEach(x=>mesh(new THREE.BoxGeometry(3,.2,1.2),BASIC('#eaf6ff'),x,9,0,KOR,false));
const LKOR=[-10,6].map(x=>{const l=new THREE.PointLight(C('#dff0ff'),1.2,26,1.5);l.position.set(x,8.2,0);KOR.add(l);return l;});
[-18,-6,2].forEach(x=>mesh(new THREE.BoxGeometry(3.4,7,.2),mat('#7fa6c2'),x,3.5,-3.4,KOR,false));

/* ---------- 4 · RUANG BAWAH TANAH (x -12..12, z +6..-70, tinggi 8): deretan ranjang, mesin, kabel ---------- */
bidang(26,80,MD(tBeton,{color:C('#4a4e52')}),5,0,0,-32,BAW);mesh(new THREE.BoxGeometry(26,.4,80),mat('#2b2e31'),0,8.2,-32,BAW,false);
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.4,8,80),MD(tBeton,{color:C('#5a5f63')}),s*12.2,4,-32,BAW,false));mesh(new THREE.BoxGeometry(26,8,.4),mat('#2a2d30'),0,4,6.4,BAW,false);
[-6,0,6].forEach(x=>mesh(new THREE.CylinderGeometry(.35,.35,80,10),mat('#3a3f44',{metalness:.5}),x,7.4,-32,BAW,false).rotation.x=Math.PI/2);
const mMes=mat('#3c4248',{metalness:.5,roughness:.45}),mKab=mat('#16181a',{roughness:.6}),mPucat=mat('#a9b4b6',{roughness:.9});
const LMERAH=BASIC('#ff2a2a'),KABEL_N=new THREE.MeshBasicMaterial({color:C('#3a0d0d'),toneMapped:false});
const SLOT=[];for(let i=0;i<12;i++)[-1,1].forEach(s=>SLOT.push({s,z:-2-i*6}));
SLOT.forEach(({s,z},i)=>{const x=s*7.4;RANJ(BAW,x,0,z,-s*Math.PI/2,'#7d8a8c');mesh(new THREE.BoxGeometry(1.4,5,1.6),mMes,s*11,2.5,z,BAW,false);
  mesh(new THREE.BoxGeometry(.3,.3,.3),LMERAH,s*10.3,4.4,z+.5,BAW,false);mesh(new THREE.PlaneGeometry(.9,.6),BASIC('#1a0505'),s*10.28,3.5,z,BAW,false).rotation.y=-s*Math.PI/2;
  BAW.add(garis3(new THREE.Vector3(s*10.4,3.6,z+1.3),new THREE.Vector3(s*6.6,2.9,z+.9),.09,KABEL_N));
  BAW.add(garis3(new THREE.Vector3(s*6.6,2.9,z+.9),new THREE.Vector3(s*6.6,8,z+.9),.12,KABEL_N));
  if(i>=10){const b=new THREE.Group();b.position.set(x,2.55,z);BAW.add(b);mesh(new THREE.BoxGeometry(5,1,2),mPucat,-s*.4,0,0,b,false);mesh(new THREE.BoxGeometry(1.2,1.1,1.2),mPucat,-s*3.4,.1,0,b,false);}});
const LBAW=[[0,-4,'#ff3b3b',1.6],[0,-20,'#ff3b3b',1.2],[0,-38,'#ff3b3b',.9],[0,4,'#d6c6a0',.7]].map(([x,z,c,i])=>{const l=new THREE.PointLight(C(c),i,30,1.5);l.position.set(x,7,z);BAW.add(l);l.userData.i=i;return l;});
[-4,-20,-38,-56].forEach(z=>mesh(new THREE.SphereGeometry(.35,10,8),BASIC('#ff6a5a'),0,7.2,z,BAW,false));
const SERT=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshStandardMaterial({map:kertas('CERTIFICATE\nOF DEATH',[['NAME','DANIEL WARD'],['DATE OF DEATH','MARCH 3, 2014'],['CAUSE','CARDIAC ARREST']],'DECEASED'),roughness:.9}));
SERT.position.set(-3.93,3.0,-8);SERT.rotation.y=Math.PI/2;BAW.add(SERT);mesh(new THREE.BoxGeometry(.06,2.2,1.7),mat('#6b4a2a'),-3.99,3.0,-8,BAW,false);

/* ---------- 5 · KAMAR IBU, PAGI (x -8..8, z -6..6) ---------- */
bidang(18,14,MD(tPapan,{color:C('#b08a62')}),6,0,0,0,KMR);mesh(new THREE.BoxGeometry(18,.4,14),mat('#efe7d8'),0,9.2,0,KMR,false);
const mDK=mat('#e9d8bd',{roughness:.9});lubang(KMR,mDK,-6,.3,-8,8,0,9,[{a:-6.5,b:-1.5,c:3,d:7.4}]);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9,12),mDK,s*8,4.5,0,KMR,false));mesh(new THREE.BoxGeometry(16,9,.3),mDK,0,4.5,12,KMR,false);
mesh(new THREE.PlaneGeometry(5,4.4),BASIC('#fff4d6'),-4,5.2,-6.3,KMR,false);[[-4,3,5.4,.25],[-4,7.4,5.4,.25],[-6.6,5.2,.25,4.6],[-1.4,5.2,.25,4.6],[-4,5.2,.15,4.4]].forEach(([x,y,w,h])=>mesh(new THREE.BoxGeometry(w,h,.5),mat('#f8f5ee'),x,y,-6,KMR,false));
{const b=new THREE.Group();b.position.set(3,0,-2);KMR.add(b);mesh(new THREE.BoxGeometry(5,1.3,7),mat('#7a5a40'),0,.65,0,b);mesh(new THREE.BoxGeometry(4.8,.7,6.6),mat('#f0e2c8',{roughness:.95}),0,1.6,.1,b);mesh(new THREE.BoxGeometry(5,3,.4),mat('#7a5a40'),0,2,-3.4,b);}
mesh(new THREE.BoxGeometry(1.8,1.8,1.6),mat('#6b523d'),-1.2,.9,-4.6,KMR);mesh(new THREE.CylinderGeometry(.3,.5,1,10),mat('#e8c75a'),-1.2,2.3,-4.6,KMR,false);
mesh(new THREE.BoxGeometry(2,1.8,2),mat('#6b523d'),-2.6,.9,1.2,KMR);
const LKMR=new THREE.PointLight(C('#ffe7c2'),1.7,30,1.4);LKMR.position.set(-3,7,-2);KMR.add(LKMR);

/* ---------- TOKOH ---------- */
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const IBU=tokoh({baju:BTK('#b98bc9','panjang'),celana:'#4a3b5a',kulit:'#efc595',rambut:['panjang','#6e5a4c',21]});
const DOKTER=tokoh({baju:BTK('#f4f6f8','panjang'),celana:'#5a6b80',kulit:'#e2b07e',rambut:['klimis','#2a1e16',31]});
{const s=mesh(new THREE.TorusGeometry(.5,.06,6,20,Math.PI),mat('#2a2f36'),0,3.85,.55,DOKTER.B,false);s.rotation.z=Math.PI;}
const PROTES_DEF={baju:BTK('#e0b11e','pendek'),celana:'#3b4a6b',kulit:'#e2b07e',rambut:['pendek','#2a1a10',41],kumis:'#2a1a10'};
const PROTES=tokoh(PROTES_DEF);
const PROTES_M=tokoh(Object.assign({},PROTES_DEF,{kulit:'#b7c2c4'}));
const KERUMUNAN=[[BJ.kotakMerah,'acak','#3b2418'],[BJ.garisBiru,'pendek','#1a1512'],[BTK('#3f7a4a','pendek'),'panjang','#2b1b10'],[BJ.kotakBiru,'klimis','#1c1410'],[BTK('#8a3a5a','panjang'),'panjang','#c9a06a'],
  [BJ.garisMerah,'pendek','#3b2a1a'],[BTK('#2f4f8a','pendek'),'acak','#121212'],[BTK('#c86a2a','pendek'),'uban','#d8d8d8'],[BJ.batikCokelat,'pendek','#1a1512'],[BTK('#5a5a6a','panjang'),'panjang','#4a2a1a'],
  [BTK('#2f8a8a','pendek'),'acak','#2a1a10'],[BJ.kotakMerah,'klimis','#3a2a1a']].map(([b,g,w],i)=>tokoh({baju:b,celana:['#2b2f45','#3a3a3a','#4a3b2a'][i%3],kulit:['#efc595','#c99063','#8a5a3a','#e2b07e'][i%4],rambut:[g,w,50+i]}));
const PAPAN=KERUMUNAN.map((_,i)=>papanProtes(i)).concat([papanProtes(1)]);
const MAYAT=Array.from({length:8},(_,i)=>tokoh({baju:BTK(['#8fa1a6','#9a8f86','#7e8f9e','#a49a8a'][i%4],'pendek'),celana:'#4a5052',kulit:['#b7c2c4','#aab6b8','#bfc6c0'][i%3],rambut:[['pendek','acak','panjang','uban'][i%4],['#2a2420','#3a2e26','#1e1a18','#cfcfcf'][i%4],70+i]}));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
/* berbaring telentang di ranjang (puncak kasur y lokal 2.1): kaki di (x,z), kepala mengarah ke 'arah' (ry yang memutar -z) */
function baring(tk,base,x,z,ry,ek){taruh(tk,base[0]+x,base[1]+2.62,base[2]+z,0,ek);tk.T.rotation.order='YXZ';tk.T.rotation.set(-Math.PI/2,ry,0);
  tk.kaki.forEach(k=>k.rotation.x=0);tk.lengan.forEach(l=>{l.rotation.x=0;l.rotation.z=0;});return tk;}
const tegak=tk=>{tk.T.rotation.order='XYZ';};
/* air mata: dua tetes biru jatuh dari mata Rowan */
const TETES=[-1,1].map(s=>{const o=mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:C('#9fd4ff'),transparent:true,opacity:.9,toneMapped:false}),0,0,0,ROWAN.L,false);o.scale.set(.8,1.4,.8);o.userData.s=s;o.visible=false;return o;});
function menangis(t,on){TETES.forEach((o,i)=>{o.visible=on;if(!on)return;const f=((t*.9+i*.47)%1),th=o.userData.s*.33;o.position.set(Math.sin(th)*.67,.56-.42*f,Math.cos(th)*.67);o.material.opacity=.9*(1-f*f);});}
/* kertas di tangan / klip: laporan medis */
const LAPORAN=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshStandardMaterial({map:kertas('MEDICAL\nREPORT',[['PATIENT','DANIEL WARD'],['DIAGNOSIS','TERMINAL CANCER'],['STAGE','IV']],'URGENT'),roughness:.9,side:THREE.DoubleSide}));scene.add(LAPORAN);LAPORAN.visible=false;

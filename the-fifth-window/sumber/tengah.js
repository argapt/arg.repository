/* ================= THE FIFTH WINDOW · DUNIA: halaman luar + fasad rumah, lorong, kamar, tokoh, properti ================= */
MODE.pagi={l:['#4a78b0','#e8d7b8'],kb:'#c9c3b8',hs:'#fff1da',hg:'#6a5e50',hi:.8,sc:'#ffe2b0',si:.9,ar:[-8,16,14],ex:1};MODE.pagi.tex=texLangit(MODE.pagi.l[0],MODE.pagi.l[1],false);
const EB=[400,.4,0],HB=[400,.6,400],RB=[400,.6,800];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const EXT=grp(EB),HAL=grp(HB),RUM=grp(RB);
/* kamera: close-up dilonggarkan. Kamera dimundurkan dari titik bidik (jarak ×J, minimal M), lalu dijepit di dalam ruangan
   (lim: [xmin,xmax,zmin,zmax] lokal; null = luar rumah). fov sempit dilebarkan ×m. */
const KB=(b,m,lim)=>(p0,p1,l0,l1,fov)=>{const dekat=fov<=36,J=dekat?2.2:1.3,M=dekat?5:0;
  const mundur=(p,l)=>{const d=[p[0]-l[0],p[1]-l[1],p[2]-l[2]],n=Math.hypot(...d)||1,k=Math.max(n*J,M)/n;
    let q=[l[0]+d[0]*k,l[1]+d[1]*k*.6,l[2]+d[2]*k];if(lim){q[0]=cl(q[0],lim[0],lim[1]);q[2]=cl(q[2],lim[2],lim[3]);}return q;};
  const P=[mundur(p0,l0),mundur(p1,l1),l0,l1];
  return P.map(p=>p.map((v,j)=>v+b[j])).concat([dekat?fov*m:fov]);};
const KE=KB(EB,1.5,null),KH=KB(HB,1.6,[-15.5,15.5,-2.6,8]),KR=KB(RB,1.4,[-9,9,-9,9]);
function plan(w,h,m,s,x,y,z,ry,par){const g=new THREE.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/s,uv.getY(i)*h/s);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;par.add(o);return o;}
function lubang(par,m,z,tb,x0,x1,yb,yt,holes){let cx=x0;const bx=(a,b,c,d)=>{if(b-a>.01&&d-c>.01)mesh(new THREE.BoxGeometry(b-a,d-c,tb),m,(a+b)/2,(c+d)/2,z,par,false);};
  holes.slice().sort((p,q)=>p.a-q.a).forEach(h=>{if(h.a>cx)bx(cx,h.a,yb,yt);bx(h.a,h.b,yb,h.c);bx(h.a,h.b,h.d,yt);cx=h.b;});if(cx<x1)bx(cx,x1,yb,yt);}
const tPap=(c1,c2)=>tex(128,128,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let x=0;x<w;x+=16)g.fillRect(x,0,8,h);g.fillStyle='rgba(0,0,0,.06)';for(let i=0;i<300;i++)g.fillRect(hash(i*3.1)*w,hash(i*5.7)*h,2,2);});
const tBiru=tex(128,128,(g,w,h)=>{g.fillStyle='#3d63b5';g.fillRect(0,0,w,h);g.fillStyle='#6f93dc';for(let x=0;x<w;x+=16)g.fillRect(x,0,6,h);g.fillStyle='#e8eefc';for(let y=10;y<h;y+=22)for(let x=8;x<w;x+=32)g.fillRect(x,y,3,3);});
const garis3=(a,b,tp,tb)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),tb);o.position.copy(a).add(b).multiplyScalar(.5);const d=new THREE.Vector3().copy(b).sub(a);o.scale.set(tp,tp,Math.max(.001,d.length()));o.lookAt(b);return o;};

/* ---------- HALAMAN LUAR + FASAD (rumah di x -14..14, depan z=0, lantai dua y 8..16) ---------- */
const mFas=MD(tBeton,{color:C('#a58a6c'),roughness:.9}),mPth=mat('#efe9dc',{roughness:.55}),mAtp=mat('#3a3440',{roughness:.85}),mTirai=mat('#a7482f',{roughness:.9});
const JX=[-11.2,-5.6,0,5.6,11.2];
bidang(500,500,MD(tRumput,{color:C('#2f6b25')}),8,0,0,0,EXT);bidang(5,40,MD(tTrotoar),4,0,.02,20,EXT);
lubang(EXT,mFas,0,.5,-14,14,0,8,[{a:-2.4,b:2.4,c:0,d:7.5},{a:-9.2,b:-5.6,c:3,d:6.8},{a:5.6,b:9.2,c:3,d:6.8}]);
lubang(EXT,mFas,0,.5,-14,14,8,16,JX.map(x=>({a:x-1.8,b:x+1.8,c:10.2,d:14})));
mesh(new THREE.BoxGeometry(30,1.2,18),mAtp,0,16.6,-8,EXT,false);mesh(new THREE.BoxGeometry(31.4,.4,.8),mPth,0,15.9,.4,EXT,false);mesh(new THREE.BoxGeometry(31.4,.4,.8),mPth,0,7.9,.4,EXT,false);
mesh(new THREE.BoxGeometry(28,8,.5),mat('#241c1a'),-3.6,12,-9,EXT,false);mesh(new THREE.BoxGeometry(28,8,.5),mat('#241c1a'),0,4,-9,EXT,false);
mesh(new THREE.BoxGeometry(2.2,4,2.2),mAtp,-9,18.8,-9,EXT,false);
/* jendela lantai 2: bingkai putih, kaca terang berirama (4 hangat) dan jendela kelima (kaca bening, ruang biru di baliknya) */
const kacaHangat=new THREE.MeshBasicMaterial({color:C('#ffcf85'),toneMapped:false}),kacaGelap=new THREE.MeshBasicMaterial({color:C('#14192b'),toneMapped:false});
const kacaKe5=new THREE.MeshBasicMaterial({color:C('#16264a'),transparent:true,opacity:.16,depthWrite:false});
const FJ=JX.map((x,i)=>{const g=new THREE.Group();g.position.set(x,12.1,.05);EXT.add(g);
  [[0,1.95,3.9,.22],[0,-1.95,3.9,.22],[-1.9,0,.22,4.1],[1.9,0,.22,4.1],[0,0,.1,3.8],[0,.05,3.6,.1]].forEach(([a,b,w,h])=>mesh(new THREE.BoxGeometry(w,h,.32),mPth,a,b,.1,g,false));
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.8),i===4?kacaKe5:kacaHangat);gl.position.z=-.05;g.add(gl);
  if(i<4){[-1.35,1.35].forEach(a=>mesh(new THREE.BoxGeometry(.7,3.7,.12),mTirai,a,0,.02,g,false));}
  return {g,gl};});
[[-7.4,5],[7.4,5]].forEach(([x,y])=>{const g=new THREE.Group();g.position.set(x,y,.05);EXT.add(g);[[0,1.95,3.9,.22],[0,-1.95,3.9,.22],[-1.9,0,.22,4.1],[1.9,0,.22,4.1],[0,0,.1,3.8]].forEach(([a,b,w,h])=>mesh(new THREE.BoxGeometry(w,h,.3),mPth,a,b,.1,g,false));
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(3.6,3.8),kacaHangat);gl.position.z=-.05;g.add(gl);});
/* pintu depan (bisa "hilang" jadi dinding) */
const FDOOR=new THREE.Group();EXT.add(FDOOR);mesh(new THREE.BoxGeometry(4.4,7.5,.35),MD(tDaunPintu,{roughness:.7}),0,3.75,.05,FDOOR,false);mesh(new THREE.SphereGeometry(.2,10,8),mat('#d8b65a',{metalness:.5,roughness:.3}),1.5,3.8,.35,FDOOR,false);
const FPATCH=new THREE.Mesh(new THREE.BoxGeometry(4.8,7.5,.4),mFas);FPATCH.position.set(0,3.75,.0);EXT.add(FPATCH);FPATCH.visible=false;
[-2.7,2.7].forEach(x=>mesh(new THREE.BoxGeometry(.3,8,.5),mPth,x,4,.2,EXT,false));mesh(new THREE.BoxGeometry(5.7,.3,.5),mPth,0,7.7,.2,EXT,false);
/* ruang tersembunyi di balik jendela kelima */
const mBiru=MD(tBiru,{roughness:.9});
mesh(new THREE.BoxGeometry(6.2,.3,7),mat('#3b2a22'),11.2,8.0,-3.5,EXT,false);mesh(new THREE.BoxGeometry(6.2,.3,7),mBiru,11.2,15.8,-3.5,EXT,false);
mesh(new THREE.BoxGeometry(6.2,8,.3),mBiru,11.2,12,-7,EXT,false);[8.1,14.3].forEach(x=>mesh(new THREE.BoxGeometry(.3,8,7),mBiru,x,12,-3.5,EXT,false));
const JAM=new THREE.Group();JAM.position.set(12.4,13.4,-6.8);EXT.add(JAM);
mesh(new THREE.CylinderGeometry(1.25,1.25,.25,28),mat('#f3efe2'),0,0,0,JAM,false).rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(1.25,.12,8,28),mat('#3a2a1c'),0,0,.1,JAM,false);
const JARJ=[1.0,.7].map((p,i)=>{const o=new THREE.Group();o.position.z=.2;JAM.add(o);mesh(new THREE.BoxGeometry(i?.14:.1,p,.08),mat('#161412'),0,p/2,0,o,false);return o;});
const LHID=new THREE.PointLight(C('#8fb0ff'),2.2,22,1.6);LHID.position.set(11,13.4,-2.5);EXT.add(LHID);
/* pagar, pohon, tiang lampu */
for(let x=-26;x<=26;x+=3.2)if(Math.abs(x)>3)mesh(new THREE.BoxGeometry(.4,2.6,.4),mKayu0(),x,1.3,24,EXT);
function mKayu0(){return MD(tKayu,{roughness:.8});}
mesh(new THREE.BoxGeometry(60,.3,.3),mKayu0(),0,2,24,EXT);
[[-24,12],[22,16],[-18,-6]].forEach(([x,z])=>{mesh(new THREE.BoxGeometry(1.6,7,1.6),MD(tKayu),x,3.5,z,EXT);mesh(new THREE.BoxGeometry(7,6,7),MD(tDaun,{color:C('#2a5f28')}),x,9.5,z,EXT);});
mesh(new THREE.BoxGeometry(.4,9,.4),mat('#222'),-9,4.5,14,EXT);mesh(new THREE.SphereGeometry(.7,12,8),new THREE.MeshBasicMaterial({color:C('#ffe3a8'),toneMapped:false}),-9,9.2,14,EXT,false);
const LTIANG=new THREE.PointLight(C('#ffb868'),1.5,30,1.5);LTIANG.position.set(-9,9,14.4);EXT.add(LTIANG);
const LBUL=new THREE.PointLight(C('#7d9bff'),.8,90,1.4);LBUL.position.set(10,30,34);EXT.add(LBUL);

/* ---------- LORONG (x -16..16, z -3..3, tinggi 9) ---------- */
const mWH=MD(tPap('#cdb995','#c2ac86'),{roughness:.9}),mLH=MD(tPapan,{color:C('#a8865f'),roughness:.8});
bidang(34,8,mLH,6,0,0,0,HAL);mesh(new THREE.BoxGeometry(34,.4,7),mat('#bfae90'),0,9.2,0,HAL,false);
plan(32,9,mWH,5,0,4.5,-3,0,HAL);plan(6,9,mWH,5,-16,4.5,0,Math.PI/2,HAL);
lubang(HAL,MD(tPap('#cdb995','#c2ac86')),3.15,.3,-16,16,0,9,[{a:-7.8,b:-4.2,c:3.2,d:7}]);
const kacaH=new THREE.MeshBasicMaterial({color:C('#0b1430'),toneMapped:false});const kcH=new THREE.Mesh(new THREE.PlaneGeometry(4,4),kacaH);kcH.position.set(-6,5.1,3.5);kcH.rotation.y=Math.PI;HAL.add(kcH);
[[-6,5.1,3.9,.2],[-6,3.2,3.9,.2],[-6,7,3.9,.2]].forEach(([x,y,w,h])=>mesh(new THREE.BoxGeometry(w,h,.5),mPth,x,y,3.0,HAL,false));[-7.9,-4.1].forEach(x=>mesh(new THREE.BoxGeometry(.2,3.8,.5),mPth,x,5.1,3.0,HAL,false));
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(34,.5,.2),mat('#4a3322'),0,.3,s*2.9,HAL,false));
const PH2=[[-11,'#6b4a30'],[-4,'#f0ede6'],[3,'#3f6fb5'],[9,'#6b4a30']];   // pintu orang tua, kamar mandi, kamar Rowan
const PMH=PH2.map(([x,c])=>{const g=new THREE.Group();g.position.set(x,0,-2.82);HAL.add(g);
  mesh(new THREE.BoxGeometry(.3,8,.3),mat('#e8dfcc'),-2.15,4,0,g,false);mesh(new THREE.BoxGeometry(.3,8,.3),mat('#e8dfcc'),2.15,4,0,g,false);mesh(new THREE.BoxGeometry(4.6,.3,.3),mat('#e8dfcc'),0,8,0,g,false);
  const dn=new THREE.Mesh(new THREE.PlaneGeometry(4,7.8),new THREE.MeshBasicMaterial({color:0x07060a}));dn.position.set(0,3.9,-.05);g.add(dn);
  const dr=mesh(new THREE.BoxGeometry(4,7.8,.25),mat(c,{roughness:.7}),0,3.9,.05,g,false);mesh(new THREE.SphereGeometry(.2,10,8),mat('#d8b65a',{metalness:.5}),1.4,3.8,.25,dr,false);
  return {g,dr,dn};});
const PTM=new THREE.Mesh(new THREE.BoxGeometry(4.2,8,.1),mWH);PTM.position.set(3,4,-2.83);PTM.visible=false;HAL.add(PTM);   // dinding pengganti pintu kamar Rowan
const BEKAS=new THREE.Mesh(new THREE.PlaneGeometry(4.2,8),new THREE.MeshBasicMaterial({color:0xcbb68f,transparent:true,opacity:.55}));BEKAS.position.set(9,4,-2.9);HAL.add(BEKAS);BEKAS.visible=false;   // bekas pintu kamar kakak
[[-8,5.2,'#7a9a6a'],[0,5.4,'#a07a5a'],[6.2,5.6,'#6a7aa0']].forEach(([x,y,c],i)=>{mesh(new THREE.BoxGeometry(2.6,3.2,.15),mat('#3a2a20'),x,y,-2.9,HAL,false);mesh(new THREE.BoxGeometry(2.2,2.8,.1),mat(c,{roughness:.9}),x,y,-2.82,HAL,false);});
/* lemari tua di ujung (x=14): pintu bisa terbuka, di dalamnya terowongan kamar-kamar */
const mLem=MD(tKayu,{color:C('#6a4630'),roughness:.8}),mLem2=mat('#8a5c3a',{roughness:.75});
mesh(new THREE.BoxGeometry(3.2,.4,5.8),mLem,14.1,8.6,0,HAL);mesh(new THREE.BoxGeometry(3.2,.4,5.8),mLem,14.1,.5,0,HAL);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(3.2,8.4,.4),mLem,14.1,4.5,s*2.7,HAL));
const LEM=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(12.5,4.5,s*2.6);HAL.add(g);mesh(new THREE.BoxGeometry(.25,8,2.6),mLem2,0,0,-s*1.3,g);mesh(new THREE.SphereGeometry(.18,10,8),mat('#d8b65a',{metalness:.5}),-.2,0,-s*2.3,g,false);g.userData.s=s;return g;});
const TERO=new THREE.Group();HAL.add(TERO);mesh(new THREE.BoxGeometry(1,.1,1),mat('#000'),0,0,0,TERO,false);TERO.remove(TERO.children[0]);
for(let i=0;i<18;i++){const sc=Math.pow(.86,i),w=5.0*sc,h=8*sc,x=15.7+i*1.7,em=new THREE.MeshBasicMaterial({color:C(i%3===0?'#c2a070':i%3===1?'#6f8fd0':'#a85a6a'),toneMapped:false,transparent:true,opacity:Math.max(.25,1-i*.045)});
  [[0,h/2,w,.12],[0,-h/2,w,.12],[-w/2,0,.12,h],[w/2,0,.12,h]].forEach(([a,b,ww,hh])=>mesh(new THREE.BoxGeometry(.12,hh,ww),em,x,4.5+b,a,TERO,false));}
mesh(new THREE.BoxGeometry(.2,8,5),mat('#050408'),15.9,4.5,0,HAL,false).position.x=44;
const LLEM=new THREE.PointLight(C('#7f9bff'),1.4,16,1.5);LLEM.position.set(15.5,4.5,0);HAL.add(LLEM);
/* gelap yang memakan lorong (bidang hitam bergeser) */
const VOIDH=new THREE.Mesh(new THREE.PlaneGeometry(6.4,9.4),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.DoubleSide}));VOIDH.rotation.y=Math.PI/2;VOIDH.position.set(17,4.5,0);HAL.add(VOIDH);VOIDH.visible=false;
[-8,0,8].forEach(x=>{mesh(new THREE.BoxGeometry(2.4,.3,1.4),new THREE.MeshBasicMaterial({color:C('#fff0c8'),toneMapped:false}),x,9,0,HAL,false);});
const LHL=[-8,0,8].map(x=>{const l=new THREE.PointLight(C('#ffd49a'),1.5,24,1.6);l.position.set(x,8.4,0);HAL.add(l);return l;});

/* ---------- KAMAR (x -6..6, z -5..5, tinggi 8,5); jendela di dinding depan z=5; varian: 0 orang tua, 1 kamar mandi, 3 kamar Rowan ---------- */
const mWR=mat('#bfa98c',{roughness:.9});
bidang(14,12,MD(tPapan,{color:C('#a8865f')}),6,0,0,0,RUM);mesh(new THREE.BoxGeometry(14,.4,12),mat('#cbbfa8'),0,8.7,0,RUM,false);
mesh(new THREE.BoxGeometry(12,8.5,.3),mWR,0,4.25,-5,RUM,false);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,8.5,10),mWR,s*6,4.25,0,RUM,false));
lubang(RUM,mWR,5,.3,-6,6,0,8.5,[{a:-2,b:2,c:3.2,d:7.2}]);
const kcR=new THREE.Mesh(new THREE.PlaneGeometry(9,7),new THREE.MeshBasicMaterial({map:MODE.malam.tex,toneMapped:false}));kcR.position.set(0,5.2,6.2);kcR.rotation.y=Math.PI;RUM.add(kcR);
[[0,3.2,4.4,.25],[0,7.2,4.4,.25],[-2.1,5.2,.25,4.2],[2.1,5.2,.25,4.2],[0,5.2,.12,4]].forEach(([x,y,w,h])=>mesh(new THREE.BoxGeometry(w,h,.5),mPth,x,y,5,RUM,false));
[-2.9,2.9].forEach(x=>mesh(new THREE.BoxGeometry(1.1,4.8,.2),mTirai,x,5.2,4.8,RUM,false));
const PV={};PV[0]=new THREE.Group();PV[1]=new THREE.Group();PV[3]=new THREE.Group();Object.values(PV).forEach(g=>RUM.add(g));
{const b=PV[0];mesh(new THREE.BoxGeometry(5,1.4,7),mat('#5b4636'),-1.2,.7,-1.4,b);mesh(new THREE.BoxGeometry(4.8,.7,6.2),mat('#7c8aa8',{roughness:.95}),-1.2,1.65,-.9,b);mesh(new THREE.BoxGeometry(5,3.2,.4),mat('#5b4636'),-1.2,2.4,-4.8,b);
  [-4.6,2.2].forEach(x=>{mesh(new THREE.BoxGeometry(1.4,1.8,1.4),mat('#6b523d'),x,.9,-4,b);mesh(new THREE.SphereGeometry(.45,10,8),new THREE.MeshBasicMaterial({color:C('#ffe3a8'),toneMapped:false}),x,2.5,-4,b,false);});}
{const b=PV[1];mesh(new THREE.BoxGeometry(5.2,2.2,2.6),mat('#f2f2ee',{roughness:.3}),-2.6,1.1,-3.5,b);mesh(new THREE.BoxGeometry(4.6,.2,2),mat('#9fc4d8'),-2.6,2.2,-3.5,b,false);
  mesh(new THREE.BoxGeometry(2,2.6,1.4),mat('#f2f2ee',{roughness:.3}),3.4,1.3,-4.2,b);mesh(new THREE.BoxGeometry(1.8,2,.1),mat('#c8dce4',{roughness:.1,metalness:.6}),3.4,5,-4.9,b,false);mesh(new THREE.BoxGeometry(1.6,1.6,2),mat('#f2f2ee',{roughness:.3}),4.5,.8,-1,b);}
{const b=PV[3];mesh(new THREE.BoxGeometry(3.2,1.2,6.4),mat('#6a4b34'),3.6,.6,-1.6,b);mesh(new THREE.BoxGeometry(3.0,.6,5.6),mat('#4b7bd0',{roughness:.95}),3.6,1.4,-1.2,b);mesh(new THREE.BoxGeometry(2.2,.5,1.2),mat('#f4f1ea'),3.6,1.9,-4.2,b,false);
  mesh(new THREE.BoxGeometry(4.4,.3,1.8),mat('#6b523d'),-3.4,2.6,-4,b);[-5.3,-1.5].forEach(x=>mesh(new THREE.BoxGeometry(.3,2.5,1.5),mat('#6b523d'),x,1.25,-4,b));mesh(new THREE.SphereGeometry(.4,10,8),new THREE.MeshBasicMaterial({color:C('#ffe3a8'),toneMapped:false}),-3,3.2,-4,b,false);
  [[-3.4,6.2,'#d06a3a'],[1.2,6.4,'#5aa06a']].forEach(([x,y,c])=>{mesh(new THREE.BoxGeometry(2,2.6,.1),mat(c),x,y,-4.85,b,false);});}
const LRUM=new THREE.PointLight(C('#ffd49a'),1.8,26,1.6);LRUM.position.set(0,7.4,0);RUM.add(LRUM);
const WARNA_R={0:'#b59a7c',1:'#c9dee0',3:'#d7c2a0'};
function ruangVarian(v){Object.entries(PV).forEach(([k,g])=>g.visible=+k===v);mWR.color.copy(C(WARNA_R[v]));}

/* ---------- TOKOH ---------- */
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const PIYAMA={j:'garis',w1:'#f2f0ea',w2:'#4f7fd0',lengan:'panjang'};
const ROWAN_PJ=tokoh({baju:PIYAMA,celana:'#4f7fd0',rambut:ROWAN_DEF.rambut});
const ANAK_PJ=tokoh({baju:PIYAMA,celana:'#4f7fd0',rambut:ROWAN_DEF.rambut});
const ANAK_JP=tokoh(ROWAN_DEF);pasangJumper(ANAK_JP);
const IBU=tokoh({baju:BTK('#d98aa3','panjang'),celana:'#4a3b5a',kulit:'#efc595',rambut:['panjang','#5a3520',11]});
const AYAH=tokoh({baju:BJ.kotakBiru,celana:'#2b2f45',kulit:'#efc595',rambut:['pendek','#2b1d14',12]});
const KAKAK=tokoh({baju:BTK('#2e3f5c','panjang'),celana:'#2b2f45',kulit:'#efc595',rambut:['acak','#2a1c14',9]});KAKAK.T.scale.setScalar(1.12);
const MAKHLUK=tokoh({baju:BTK('#2e3f5c','panjang'),celana:'#2b2f45',kulit:'#cfd8ea',rambut:['acak','#2a1c14',9]});
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
function pudar(tk,a){if(tk._a===a)return;if(!tk._pd){tk.T.traverse(o=>{if(o.isMesh)o.material=o.material.clone();});tk._pd=1;}
  tk.T.traverse(o=>{if(o.isMesh){o.material.transparent=a<.999||!!o.userData.tp||o.material.transparent;o.material.opacity=a;o.material.depthWrite=a>.98;}});tk._a=a;}
const tangan=(tk,i,v)=>{tk.T.updateMatrixWorld(true);return tk.lengan[i].tangan.getWorldPosition(v);};
const VT=new THREE.Vector3(),VT2=new THREE.Vector3();
/* ---------- PROPERTI: piring pecah, meteran ---------- */
const PIR=new THREE.Group();scene.add(PIR);PIR.visible=false;mesh(new THREE.CylinderGeometry(.85,.7,.12,22),mat('#f4f1ea',{roughness:.35}),0,0,0,PIR,false);
const SERP=Array.from({length:12},(_,i)=>{const o=mesh(new THREE.BoxGeometry(.3+.2*hash(i),.08,.25+.2*hash(i+9)),mat('#f1eee6',{roughness:.4}),0,0,0,scene,false);o.visible=false;o.userData.v=[(hash(i*1.3)-.5)*9,5+hash(i*2.9)*6,(hash(i*3.7)-.5)*9];return o;});
function piringAksi(tk,t,t0,lantai){PIR.visible=false;SERP.forEach(s=>s.visible=false);
  if(t<t0){const p=tangan(tk,0,VT);PIR.position.copy(p);PIR.position.y-=.2;PIR.visible=true;PIR.userData.p=[p.x,p.y-.2,p.z];return;}
  const dt=t-t0,P=PIR.userData.p||[0,3,0],g=62,tj=Math.sqrt(2*(P[1]-lantai)/g);
  if(dt<tj){PIR.visible=true;PIR.position.set(P[0],P[1]-.5*g*dt*dt,P[2]);PIR.rotation.z=dt*2;return;}
  const d2=dt-tj;SERP.forEach(s=>{const v=s.userData.v;let y=lantai+.05+v[1]*d2-.5*g*d2*d2;const fl=y<=lantai+.05;if(fl)y=lantai+.05;const k=fl?Math.min(1,(d2)*.0+0):1;
    const dd=fl?Math.min(d2,.5):d2;s.position.set(P[0]+v[0]*Math.min(d2,.6)*.5,y,P[2]+v[2]*Math.min(d2,.6)*.5);s.visible=true;s.rotation.y=v[0];});}
const METER=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:C('#f2c230')}));scene.add(METER);METER.visible=false;
const KOTAKM=mesh(new THREE.BoxGeometry(.7,.55,.5),mat('#e8b923',{roughness:.5}),0,0,0,scene,false);KOTAKM.visible=false;
function meteran(tk,ujung){const p=tangan(tk,0,VT);METER.visible=KOTAKM.visible=true;KOTAKM.position.copy(p);METER.position.copy(p).add(ujung).multiplyScalar(.5);const d=VT2.copy(ujung).sub(p);METER.scale.set(.1,.04,Math.max(.01,d.length()));METER.lookAt(ujung);}
function tanpaMeteran(){METER.visible=KOTAKM.visible=false;}
/* pintu */
function pintuH(i,hilang){const p=PMH[i];p.dr.visible=!hilang;p.dn.visible=!hilang;if(i===2)PTM.visible=!!hilang;}
function lemariBuka(a){LEM.forEach(g=>g.rotation.y=-g.userData.s*a);}
const HITAMV=1;

/* dinding tembus: bila kamera berada di luar dinding lorong/kamar, dinding (dan bendanya) di antara kamera dan ruangan disembunyikan,
   supaya kamera bisa mundur jauh tanpa close-up yang terlalu dekat. Batas: lorong z ±2.8; kamar x ±5.8, z ±4.8. */
function dindingTembus(){const cek=(G,b,f)=>{if(!G.visible)return;const p=[cam.position.x-b[0],cam.position.z-b[2]];G.children.forEach(o=>{if(o.userData.tembusAsli===undefined)o.userData.tembusAsli=null;
    const sembunyi=f(o.position,p);if(sembunyi){if(o.visible){o.userData.tembus=true;o.visible=false;}}else if(o.userData.tembus){o.userData.tembus=false;o.visible=true;}});};
  cek(HAL,HB,(q,p)=>(p[1]>2.8&&q.z>2.6)||(p[1]<-2.8&&q.z<-2.6));
  cek(RUM,RB,(q,p)=>(p[1]>4.8&&q.z>4.6)||(p[1]<-4.8&&q.z<-4.6)||(p[0]>5.8&&q.x>5.6)||(p[0]<-5.8&&q.x<-5.6));}

/* ================= TOMORROW'S NEWSPAPER: dunia tambahan di atas kota balok =================
   Mesin koran di trotoar utara Main Street (x -4), perbatasan kota di barat (x -178), pintu berengsel di tiap rumah yang menghadap jalan,
   koran dan obor di tangan, retakan berpijar di aspal, tokoh warga. Kota (jalan z 8–30, trotoar utara z 1–8, rumah z -17 dan z 54) dari kepala. */
const MX=-4,MZ=6.3,BX=-178,JZ=19;
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const STREET_Y=.35;

/* ---------- tekstur koran ---------- */
const tKor=kind=>kanvasTeks(512,704,(g,w,h)=>{
  g.fillStyle='#e6dfc9';g.fillRect(0,0,w,h);
  for(let i=0;i<1800;i++){g.fillStyle=`rgba(90,70,40,${(.03+hash(i*1.7+kind.length)*.07).toFixed(3)})`;g.fillRect(hash(i*3.1)*w,hash(i*5.3+2)*h,2,2);}
  g.fillStyle='#161412';g.textAlign='center';g.textBaseline='alphabetic';
  g.font='900 46px Georgia, "Times New Roman", serif';g.fillText("TOMORROW'S NEWS",w/2,74);
  g.fillRect(24,90,w-48,5);g.fillRect(24,100,w-48,2);
  g.font='700 22px Georgia, serif';g.fillText('ONE COIN  ·  ONE PAGE  ·  NEVER WRONG',w/2,128);
  const hl=(lines,y0,size,col)=>{g.font=`900 ${size}px Arimo, Arial, sans-serif`;lines.forEach((s,i)=>{g.fillStyle=col(i);g.fillText(s,w/2,y0+i*size*1.02);});};
  const col=(i)=>'#161412';
  if(kind==='rowan'){hl(['EVERYONE','VANISHES','AT MIDNIGHT'],200,86,i=>i===2?'#a01616':'#161412');
    g.fillStyle='#a01616';g.fillRect(40,442,w-80,52);g.fillStyle='#f4efe0';g.font='900 38px Arimo, Arial, sans-serif';g.fillText('BECAUSE OF ROWAN',w/2,481);
    /* foto Rowan balok */
    g.fillStyle='#bdb59f';g.fillRect(150,510,212,170);g.fillStyle='#efc595';g.fillRect(196,556,120,118);g.fillStyle='#ee7413';g.fillRect(190,530,132,44);g.fillRect(190,560,16,28);g.fillRect(306,560,16,28);
    g.fillStyle='#141414';g.fillRect(218,606,16,26);g.fillRect(278,606,16,26);g.fillRect(232,648,48,8);g.fillStyle='#f6f5f0';g.fillRect(176,672,160,12);}
  else if(kind==='kau'){hl(['THE ONE WHO','WATCHED:'],196,66,col);
    g.fillStyle='#a01616';g.font='900 220px Arimo, Arial, sans-serif';g.fillText('YOU',w/2,470);
    g.fillStyle='#161412';g.font='900 31px Arimo, Arial, sans-serif';g.fillText('ENDS THE TOWN TOMORROW',w/2,540);
    g.fillStyle='#bdb59f';for(let i=0;i<5;i++)g.fillRect(40,572+i*22,w-80,9);}
  else if(kind==='aman'){hl(['ROWAN GONE.','TOWN SAFE.'],206,78,i=>i===1?'#1d6b34':'#161412');g.fillStyle='#161412';g.font='700 34px Georgia, serif';g.fillText('Thank you for trusting us.',w/2,420);
    g.fillStyle='#bdb59f';for(let i=0;i<9;i++)g.fillRect(40,470+i*22,w-80,9);}
  else{hl(['CRASH ON','5TH STREET','STOPPED'],196,76,col);
    g.fillStyle='#bdb59f';g.fillRect(40,430,210,150);g.fillStyle='#8f8872';g.fillRect(60,500,170,50);g.fillStyle='#5b5646';g.fillRect(80,478,60,34);
    for(let i=0;i<10;i++){g.fillStyle='#a7a08a';g.fillRect(270,432+i*16,w-310,8);}for(let i=0;i<5;i++){g.fillStyle='#a7a08a';g.fillRect(40,604+i*16,w-80,8);}}
});
const TKOR={biasa:tKor('biasa'),rowan:tKor('rowan'),kau:tKor('kau'),aman:tKor('aman')};

/* ---------- mesin koran: depan menghadap +z ---------- */
const tMesin=kanvasTeks(512,896,(g,w,h)=>{
  g.fillStyle='#2a5a78';g.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${hash(i)>.5?'10,25,35':'160,110,70'},${(.05+hash(i*2.3)*.12).toFixed(3)})`;g.fillRect(hash(i*3.7)*w,hash(i*5.1)*h,3+hash(i)*8,2+hash(i*7)*14);}
  g.fillStyle='#1b3f58';g.fillRect(14,14,w-28,h-28);g.fillStyle='#2f6485';g.fillRect(22,22,w-44,h-44);
  g.fillStyle='#e8d7a3';g.fillRect(40,38,w-80,110);g.strokeStyle='#3a2a14';g.lineWidth=6;g.strokeRect(40,38,w-80,110);
  g.fillStyle='#3a2210';g.textAlign='center';g.font='900 56px Georgia, serif';g.fillText("TOMORROW'S",w/2,92);g.font='900 52px Georgia, serif';g.fillText('NEWS',w/2,138);
  g.fillStyle='#10181e';g.fillRect(60,176,w-120,330);g.fillStyle='#8a1d17';g.fillRect(70,186,w-140,310);   /* jendela (diwarnai lewat emisif) */
  g.fillStyle='#f2ecd8';for(let i=0;i<6;i++)g.fillRect(96,210+i*42,w-192,30);
  g.fillStyle='#12181d';g.fillRect(70,540,120,70);g.fillStyle='#d2b45a';g.fillRect(96,556,68,12);g.fillStyle='#e8d7a3';g.font='700 22px Arimo, sans-serif';g.fillText('1 COIN',130,596);
  g.fillStyle='#b9b9bf';g.fillRect(w-150,548,56,56);g.fillStyle='#55555c';g.beginPath();g.arc(w-122,576,16,0,7);g.fill();
  g.fillStyle='#0c0f12';g.fillRect(70,650,w-140,150);g.fillStyle='#1a232b';g.fillRect(80,660,w-160,18);
  g.fillStyle='rgba(220,200,150,.35)';g.fillRect(70,810,w-140,18);
  for(let i=0;i<40;i++){g.fillStyle=`rgba(120,60,20,${(.1+hash(i*9)*.25).toFixed(2)})`;g.fillRect(hash(i*4.1)*w,hash(i*8.3)*h,2+hash(i)*5,20+hash(i*3)*90);}
});
const MESIN=new THREE.Group();MESIN.position.set(MX,STREET_Y,MZ);scene.add(MESIN);
const mCat=mat('#1f4560',{roughness:.7}),mKaca=new THREE.MeshStandardMaterial({color:C('#7a1a14'),emissive:C('#ff3a1a'),emissiveIntensity:0,roughness:.4,transparent:true,opacity:.38,depthWrite:false});
mesh(new THREE.BoxGeometry(3.6,6.4,2.8),mCat,0,3.7,0,MESIN);
mesh(new THREE.BoxGeometry(3.9,.45,3.1),mat('#163247',{roughness:.7}),0,7.1,0,MESIN);
[[-1.5,-1.1],[1.5,-1.1],[-1.5,1.1],[1.5,1.1]].forEach(([a,b])=>mesh(new THREE.BoxGeometry(.4,.5,.4),mat('#101418'),a,.25,b,MESIN));
const frontM=new THREE.Mesh(new THREE.PlaneGeometry(3.4,5.95),new THREE.MeshStandardMaterial({map:tMesin,roughness:.75,polygonOffset:true,polygonOffsetFactor:-1}));frontM.position.set(0,3.7,1.41);frontM.receiveShadow=true;MESIN.add(frontM);
const kacaM=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.0),mKaca);kacaM.position.set(0,5.25-.2,1.43);MESIN.add(kacaM);   /* jendela: menyala saat mencetak */
const KORM=new THREE.Mesh(new THREE.PlaneGeometry(2.1,1.7),new THREE.MeshStandardMaterial({map:TKOR.biasa,roughness:.8,side:THREE.DoubleSide}));KORM.visible=false;MESIN.add(KORM);
const KOIN=mesh(new THREE.CylinderGeometry(.22,.22,.05,18),mat('#d9b44a',{metalness:.7,roughness:.3}),0,0,0,MESIN,false);KOIN.rotation.x=Math.PI/2;KOIN.visible=false;
const LMESIN=new THREE.PointLight(C('#ff6a3a'),0,18,1.6);LMESIN.position.set(0,5.4,3.2);MESIN.add(LMESIN);
/* koin jatuh (t0) → mesin mencetak, koran keluar dari mulut bawah (t1..t1+d). warna jendela menyala saat mencetak. */
function mesinAksi(t,{koin=-1,cetak=-1,d=1.4,glow=0,tetap=false}={}){
  KOIN.visible=false;KORM.visible=false;let g=glow;
  if(koin>=0&&t>=koin&&t<koin+.45){const u=(t-koin)/.45;KOIN.visible=true;KOIN.position.set(-.95+.01,6.2-u*1.6,1.5);}
  if(cetak>=0&&t>=cetak){const u=tetap?Math.min(1,(t-cetak)/d):ease(cl((t-cetak)/d));KORM.visible=true;KORM.position.set(0,2.0-.1,1.55+u*1.1);KORM.rotation.set(-.2*u,0,0);KORM.position.y=2.35-u*.4;g=Math.max(g,Math.sin(Math.min(1,(t-cetak)/d)*Math.PI)*.9+.25);}
  mKaca.emissiveIntensity=g;LMESIN.intensity=g*3.2;}

/* ---------- perbatasan: gerbang melintang jalan + garis putih ---------- */
{const mKy=MD(tKayu,{roughness:.85}),tB=kanvasTeks(1024,192,(g,w,h)=>{g.fillStyle='#244d34';g.fillRect(0,0,w,h);g.strokeStyle='#e9e5d8';g.lineWidth=12;g.strokeRect(10,10,w-20,h-20);
    g.fillStyle='#f4f1e6';g.textAlign='center';g.textBaseline='middle';g.font='900 108px Arimo, Arial, sans-serif';g.fillText('TOWN LIMIT',w/2,h*.5+4);});
  [8.2,29.8].forEach(z=>mesh(new THREE.BoxGeometry(.9,13,.9),mKy,BX,6.8,z));
  mesh(new THREE.BoxGeometry(1,.8,23),mKy,BX,12.6,JZ);
  [1,-1].forEach(s=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(18,3.4),new THREE.MeshStandardMaterial({map:tB,roughness:.8,side:THREE.FrontSide}));p.position.set(BX+s*.52,10.2,JZ);p.rotation.y=s>0?Math.PI/2:-Math.PI/2;p.receiveShadow=true;scene.add(p);});
  mesh(new THREE.BoxGeometry(1.1,.04,SK.jalan),mat('#f4f1e6',{roughness:.6,emissive:C('#cfd8ff'),emissiveIntensity:.0}),BX,.1,JZ,scene,false);
  mesh(new THREE.BoxGeometry(1.1,.04,6),mat('#f4f1e6',{roughness:.6}),BX,.2,4.5,scene,false);mesh(new THREE.BoxGeometry(1.1,.04,6),mat('#f4f1e6',{roughness:.6}),BX,.2,33.5,scene,false);}

/* ---------- pintu: tiap rumah yang menghadap Main Street punya pintu berengsel, lubang gelap, dan mata di dalamnya ---------- */
const tMata=kanvasTeks(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);const gl=(x,y)=>{const r=g.createRadialGradient(x,y,2,x,y,34);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.35,'rgba(210,230,255,.9)');r.addColorStop(1,'rgba(120,140,255,0)');g.fillStyle=r;g.beginPath();g.arc(x,y,34,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(x,y,15,22,0,0,7);g.fill();};gl(86,64);gl(170,64);});
const PINTUS=[];
RUMAH.filter(o=>o.z===-17||o.z===54).forEach((o,k)=>{
  const G=new THREE.Group();G.position.set(o.x,0,o.z);G.rotation.y=o.ry||0;scene.add(G);
  const px=o.px!=null?o.px:-o.w*.22,zf=o.d/2;
  const hole=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH),new THREE.MeshBasicMaterial({color:0x020204}));hole.position.set(px,PH/2+.35,zf+.045);G.add(hole);
  const mt=new THREE.Mesh(new THREE.PlaneGeometry(PW*1.15,PW*.58),new THREE.MeshBasicMaterial({map:tMata,transparent:true,depthWrite:false,toneMapped:false,opacity:0}));mt.position.set(px,PH*.55+.35,zf+.075);mt.visible=false;G.add(mt);
  const H=new THREE.Group();H.position.set(px-PW/2,.35,zf+.07);G.add(H);
  const daun=mesh(new THREE.BoxGeometry(PW,PH,.2),MD(tDaunPintu,{roughness:.7}),PW/2,PH/2,0,H);
  PINTUS.push({H,mt,jit:hash(k*5.3+1)*.18,x:o.x,z:o.z,ry:o.ry||0,px,zf});});
if(typeof PINTU!=='undefined')PINTU.visible=false;
/* buka a (0..1): daun berayun ke luar; mata = 0..1 kedalaman cahaya di lubang */
function pintuAtur(a,mata=0){PINTUS.forEach(p=>{p.H.rotation.y=-1.62*ease(cl(a));p.mt.visible=mata>0;p.mt.material.opacity=cl(mata);});}
const pintuBuka=(t,t0,d=1.8)=>PINTUS.forEach(p=>{p.H.rotation.y=-1.62*ease(cl((t-t0-p.jit)/d));});

/* ---------- retakan berpijar di jalan ---------- */
const tRetak=kanvasTeks(1024,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineCap='round';g.lineJoin='round';
  for(let n=0;n<26;n++){let x=hash(n*7.3)*w,y=h*(.1+hash(n*3.9)*.8);g.beginPath();g.moveTo(x,y);for(let s=0;s<14;s++){x+=18+hash(n*11+s)*36;y+=(hash(n*13+s*2)-.5)*40;g.lineTo(x,y);}
    g.strokeStyle='rgba(255,70,30,.35)';g.lineWidth=14;g.stroke();g.strokeStyle='rgba(255,170,90,.9)';g.lineWidth=4;g.stroke();g.strokeStyle='#fff3d0';g.lineWidth=1.4;g.stroke();}});
const RETAK=new THREE.Mesh(new THREE.PlaneGeometry(190,SK.jalan),new THREE.MeshBasicMaterial({map:tRetak,transparent:true,depthWrite:false,toneMapped:false,opacity:0}));RETAK.rotation.x=-Math.PI/2;RETAK.position.set(-90,.14,JZ);RETAK.visible=false;scene.add(RETAK);
const retakAtur=o=>{RETAK.visible=o>0;RETAK.material.opacity=cl(o);};

/* ---------- obor ---------- */
const OBOR=[];function buatObor(){const g=new THREE.Group();mesh(new THREE.BoxGeometry(.3,2.6,.3),mat('#4a2e1a'),0,1.3,0,g);
  const f=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),new THREE.MeshBasicMaterial({color:C('#ff9a2e'),toneMapped:false}));f.position.y=2.9;f.scale.set(1,1.5,1);g.add(f);
  const f2=new THREE.Mesh(new THREE.SphereGeometry(.17,8,6),new THREE.MeshBasicMaterial({color:C('#ffe08a'),toneMapped:false}));f2.position.y=2.78;f2.scale.set(1,1.5,1);g.add(f2);g.userData.api=f;g.visible=false;return g;}
const LOBOR=[0,1].map(()=>{const l=new THREE.PointLight(C('#ff8a3a'),0,38,1.7);l.visible=false;scene.add(l);return l;});

/* ---------- tokoh ---------- */
const HALE=tokoh({baju:BTK('#7a3a8c'),celana:'#3a2f45',kulit:'#efc595',rambut:['uban','#dcdad4',31]});
const WG=[tokoh({baju:BJ.batikCokelat,celana:'#2b2b30',kulit:'#e2b07e',rambut:['klimis','#1a1512',32]}),
  tokoh({baju:BJ.koko,celana:'#3b3226',kulit:'#c99063',rambut:['peci','#1c1410',33],peci:true}),
  tokoh({baju:BJ.garisMerah,celana:'#121b37',kulit:'#c99063',rambut:['acak','#3b2418',34]}),
  tokoh({baju:BTK('#c94f7c'),celana:'#2d4a2d',kulit:'#efc595',rambut:['hijab','#f2f0ea',35]}),
  tokoh({baju:BJ.kotakBiru,celana:'#2b2f45',kulit:'#efc595',rambut:['pendek','#2b1d14',36]}),
  tokoh({baju:BTK('#3f9a4a'),celana:'#2d2d3a',kulit:'#efc595',rambut:['panjang','#1b1410',37]}),
  tokoh({baju:BJ.batikBiru,celana:'#3a3a3a',kulit:'#a8714a',rambut:['uban','#dcdad4',38]}),
  tokoh({baju:BJ.kotakMerah,celana:'#1d2440',kulit:'#efc595',rambut:['klimis','#2b1d14',39]})];
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
/* koran dan obor menempel di tangan kanan tokoh (lengan[0].tangan); dijaga tegak/menghadap dengan menandingi putaran lengan */
function lekat(tk){const tg=tk.lengan[0].tangan;
  tk.kor=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.9),new THREE.MeshStandardMaterial({map:TKOR.biasa,roughness:.8,side:THREE.DoubleSide}));tk.kor.visible=false;tg.add(tk.kor);
  tk.obor=buatObor();tg.add(tk.obor);return tk;}
[ROWAN,HALE,...WG].forEach(lekat);
const sudut=tk=>tk.lengan[0].rotation.x+tk.lengan[0].siku.rotation.x;
/* baca koran: tangan kanan di depan dada, koran tegak menghadap +z tokoh (depan) agar terlihat dari muka tokoh... koran dua sisi */
function baca(tk,tex='biasa',lap=1){tk.lengan[0].rotation.x=-.95;tk.lengan[0].siku.rotation.x=-.95;tk.kor.visible=true;tk.kor.material.map=TKOR[tex];
  tk.kor.position.set(0,.2,.55);tk.kor.rotation.set(-sudut(tk)-.12,0,0);tk.obor.visible=false;}
function pegangObor(tk,t,s=0,aksi=0){tk.lengan[0].rotation.x=-.55-.25*aksi;tk.lengan[0].siku.rotation.x=-.5;tk.obor.visible=true;tk.kor.visible=false;
  tk.obor.position.set(0,-.2,.3);tk.obor.rotation.set(-sudut(tk)+.1,0,0);const fl=1+.18*Math.sin(t*23+s)+.1*Math.sin(t*37+s*2);tk.obor.userData.api.scale.set(fl,1.5*fl,fl);}
function tanpaBawaan(tk){tk.kor.visible=false;tk.obor.visible=false;}
function tunjuk(tk,ke=1){tk.lengan[0].rotation.x=-1.55;tk.lengan[0].rotation.z=0;tk.lengan[0].siku.rotation.x=-.05;tk.kor.visible=false;}
function dayaObor(tks,t,kuat=1){LOBOR.forEach((l,i)=>{const tk=tks[i];l.visible=!!tk&&kuat>0;if(tk&&kuat>0){tk.obor.getWorldPosition(l.position);l.position.y+=3;l.intensity=(2.6+.7*Math.sin(t*19+i*3))*kuat;}});}
const lampuSore=(i,t)=>hash(i*3.7+1)<cl(t/4+.15)*.8?1:0,lampuMalam2=(i)=>hash(i*3.7+1)<.85?1:0,lampuMati=(i)=>0,lampuSedikit=(i)=>hash(i*3.7+1)<.35?1:0;

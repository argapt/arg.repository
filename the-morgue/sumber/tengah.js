/* ================= THE MORGUE · DUNIA: kamar mayat (laci baja), arsip pemerintah, kota asli bermenara jam putih (runtuh), kota tempat Rowan kini tinggal, ruang pemindahan kesadaran, kamar mandi bercermin ================= */
MODE.pagi={l:['#4a78b0','#e8d7b8'],kb:'#c9c3b8',hs:'#fff1da',hg:'#6a5e50',hi:.8,sc:'#ffe2b0',si:.9,ar:[-8,16,14],ex:1};MODE.pagi.tex=texLangit(MODE.pagi.l[0],MODE.pagi.l[1],false);
MODE.gelap={l:['#020204','#0a0a14'],kb:'#05050a',hs:'#8a90b0',hg:'#141420',hi:.5,sc:'#9ab0ff',si:.2,ar:[8,16,-5],ex:1.1};MODE.gelap.tex=texLangit('#020204','#0a0a14',true);
MODE.debu={l:['#3a2a2a','#a8775a'],kb:'#7a5a48',hs:'#c9a48a',hg:'#3a2a22',hi:.6,sc:'#ff9a6a',si:.6,ar:[-16,5,8],ex:1};MODE.debu.tex=texLangit('#3a2a2a','#a8775a',false);
MODE.dingin={l:['#0a1016','#16222a'],kb:'#0c1418',hs:'#e4f0f6',hg:'#40525a',hi:.75,sc:'#d4e8ff',si:.25,ar:[-6,16,10],ex:1.05};MODE.dingin.tex=texLangit('#0a1016','#16222a',false);
const MB0=[400,.6,0],RB0=[400,.6,300],OB0=[400,.4,600],KB0=[400,.4,1000],VB0=[400,.6,1400],CB0=[400,.6,1600];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const MORG=grp(MB0),ARSIP=grp(RB0),ASLI=grp(OB0),KOTA=grp(KB0),VOID=grp(VB0),KMANDI=grp(CB0);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KM=KB(MB0),KR=KB(RB0),KO=KB(OB0),KK=KB(KB0),KV=KB(VB0),KC=KB(CB0);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const papan=(teks,w=512,h=320,bg='#f6f3ea',fg='#1b1b1f',fs=78)=>kanvasTeks(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(8,8,W2-16,H2-16);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=teks.split('\n');g.font=`900 ${fs}px Arimo,Arial,sans-serif`;L.forEach((s,i)=>g.fillText(s,W2/2,H2/2+(i-(L.length-1)/2)*fs*1.08));});
function kotakUV(w,h,d,s){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*F[f][0]/s,uv.getY(i)*F[f][1]/s);}return g;}
const tGedung=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#3d5674';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,40));
  g.fillStyle='rgba(255,255,255,.3)';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,8));});
const tRumahJ=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#e9e2d0';g.fillRect(30,34,68,56);g.fillStyle='#5a7da0';g.fillRect(36,40,56,44);g.fillStyle='#e9e2d0';g.fillRect(62,40,4,44);});
const tUbin=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,80,90,.35)';g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);g.fillRect(0,h/2,w,2);g.fillRect(w/2,0,2,h);
  for(let i=0;i<120;i++){g.fillStyle=`rgba(90,110,120,${(.02+hash(i*2.1)*.05).toFixed(3)})`;g.fillRect(hash(i*3.7)*w,hash(i*1.9)*h,4,4);}});
const mBaja=mat('#b9c3c8',{roughness:.32,metalness:.75}),mBajaG=mat('#8c979d',{roughness:.4,metalness:.7}),mKain=mat('#eef3f4',{roughness:.95});

/* ---------- wajah terpejam (mayat) ---------- */
WAJAH['pejam']=kanvasTeks(512,448,(g,w,h)=>{g.clearRect(0,0,w,h);const X=v=>v*w,Y=v=>v*h;g.strokeStyle='#2a2a2a';g.lineCap='round';g.lineWidth=Y(.026);
  [.305,.695].forEach(x=>{g.beginPath();g.arc(X(x),Y(.40),X(.046),.2*Math.PI,.8*Math.PI);g.stroke();});
  g.lineWidth=Y(.03);[[.305,-1],[.695,1]].forEach(([x,s])=>{g.beginPath();g.moveTo(X(x+s*.07),Y(.3));g.lineTo(X(x-s*.065),Y(.295));g.stroke();});
  g.lineWidth=Y(.024);g.beginPath();g.moveTo(X(.465),Y(.665));g.lineTo(X(.535),Y(.665));g.stroke();});

/* ---------- 1 · KAMAR MAYAT (x -12..12, z -8..8, tinggi 9.5): bank laci baja 6×3 di dinding belakang ---------- */
bidang(24,16,MD(tUbin,{color:C('#c9d3d4')}),2,0,0,0,MORG);mesh(new THREE.BoxGeometry(24,.4,16),mat('#dfe5e6'),0,9.7,0,MORG,false);
const mUbinD=new THREE.MeshStandardMaterial({map:tUbin,color:C('#bfd0cc'),roughness:.6});
[-1,1].forEach(s=>mesh(kotakUV(.3,9.5,16,1.6),mUbinD,s*12,4.75,0,MORG,false));
const MDEPAN=mesh(kotakUV(24,9.5,.3,1.6),mUbinD,0,4.75,8,MORG,false);
mesh(new THREE.BoxGeometry(24,9.5,.6),mat('#7d878c',{roughness:.5,metalness:.5}),0,4.75,-8.4,MORG,false);
/* lampu neon */
[-5,5].forEach(x=>[-3,3].forEach(z=>{mesh(new THREE.BoxGeometry(.9,.2,4.4),mat('#d8dde0'),x,9.4,z,MORG,false);mesh(new THREE.BoxGeometry(.6,.08,4.1),BASIC('#f2fbff'),x,9.27,z,MORG,false);}));
const LNEON=[-5,5].map(x=>{const l=new THREE.PointLight(C('#e6f4ff'),1.1,40,1.2);l.position.set(x,8.6,0);MORG.add(l);return l;});
/* laci: pintu berengsel (kiri) + baki yang bisa ditarik keluar; kolom x -7.5..7.5, baris y 1.5 / 3.9 / 6.3 */
const LACI=[];const tPegang=mat('#e8ecee',{roughness:.2,metalness:.9});
[-7.5,-4.5,-1.5,1.5,4.5,7.5].forEach((x,c)=>[1.5,3.9,6.3].forEach((y,r)=>{
  mesh(new THREE.PlaneGeometry(2.7,2.1),BASIC('#07090a'),x,y,-8.08,MORG,false);
  const P=new THREE.Group();P.position.set(x-1.4,y,-8.05);MORG.add(P);mesh(new THREE.BoxGeometry(2.8,2.2,.16),mBaja,1.4,0,.08,P,false);
  mesh(new THREE.BoxGeometry(.18,.9,.18),tPegang,2.4,0,.26,P,false);mesh(new THREE.PlaneGeometry(.9,.5),BASIC('#f4f1e6'),1.2,.6,.17,P,false);
  const B=new THREE.Group();B.position.set(x,y-.95,-8);MORG.add(B);mesh(new THREE.BoxGeometry(2.5,.16,6.4),mBajaG,0,0,-3.2,B,false);
  mesh(new THREE.BoxGeometry(2.5,.5,.14),mBaja,0,.12,-.07,B,false);
  let isi=null;if(r!==1){isi=new THREE.Group();B.add(isi);mesh(new THREE.BoxGeometry(2.1,.9,5),mKain,0,.53,-3.4,isi,false);const k=mesh(new THREE.SphereGeometry(.78,14,10),mKain,0,.6,-.95,isi,false);k.scale.set(1,.75,1);}
  LACI.push({P,B,x,y,c,r,isi});}));
const laci=(c,r)=>LACI[c*3+r];
/* buka: pintu 0..1 (berayun ke kiri-depan), tarik 0..1 (baki 6,4 keluar) */
function bukaLaci(L,p,s){L.P.rotation.y=-1.57*ease(cl(p));L.B.position.z=-8+6.3*ease(cl(s));}
const ujungBaki=L=>L.B.position.z;
/* label laci (kartu kematian tergantung di ujung baki) */
const kartuMati=(no,sebab)=>kanvasTeks(512,384,(g,w,h)=>{g.fillStyle='#f6f3e8';g.fillRect(0,0,w,h);g.strokeStyle='#2a2a2a';g.lineWidth=6;g.strokeRect(10,10,w-20,h-20);
  g.fillStyle='#1b1b1f';g.textAlign='left';g.font='900 34px Arimo,Arial';g.fillText('CITY MORGUE',34,62);g.font='800 30px Arimo,Arial';g.fillText('No. '+no,350,62);
  g.fillRect(30,80,w-60,4);g.font='700 28px Arimo,Arial';g.fillText('NAME:',34,135);g.fillText('CAUSE OF DEATH:',34,245);
  g.fillStyle='#b3261e';g.font='900 38px Arimo,Arial';g.fillText('UNIDENTIFIED',34,180);if(sebab){g.font='900 46px Arimo,Arial';g.fillText(sebab,34,300);}
  g.save();g.translate(380,330);g.rotate(-.12);g.strokeStyle='rgba(180,30,30,.8)';g.lineWidth=5;g.strokeRect(-90,-28,180,52);g.fillStyle='rgba(180,30,30,.8)';g.font='900 26px Arimo,Arial';g.textAlign='center';g.fillText('NO MATCH',0,8);g.restore();});
const KARTU=[[1,'2041',''],[2,'2047','EARTHQUAKE'],[0,'2039',''],[3,'2044','']].map(([c,no,s])=>{const L=laci(c+1,1);const o=mesh(new THREE.PlaneGeometry(1.5,1.12),new THREE.MeshStandardMaterial({map:kartuMati(no,s),roughness:.85}),0,-.7,.02,L.B,false);
  mesh(new THREE.CylinderGeometry(.02,.02,.5,4),mat('#444'),0,-.05,.02,L.B,false);return o;});
/* meja otopsi dengan jenazah berselimut, meja barang bukti, bangku */
function mejaBaja(par,x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;par.add(g);mesh(new THREE.BoxGeometry(3,.18,6.4),mBaja,0,2.9,0,g);
  [-1.2,1.2].forEach(a=>[-2.8,2.8].forEach(b=>mesh(new THREE.CylinderGeometry(.1,.1,2.8,8),mBajaG,a,1.45,b,g,false)));return g;}
function jenazahKain(par,y){const g=new THREE.Group();g.position.y=y;par.add(g);mesh(new THREE.BoxGeometry(2.2,.9,4.8),mKain,0,.45,-.4,g,false);const k=mesh(new THREE.SphereGeometry(.8,14,10),mKain,0,.5,2.4,g,false);k.scale.set(1,.72,1);
  [-.45,.45].forEach(x=>mesh(new THREE.SphereGeometry(.35,10,8),mKain,x,.85,-2.6,g,false));return g;}
[[-8.6,1.5],[-8.6,-3.5]].forEach(([x,z])=>{const m=mejaBaja(MORG,x,z,0);jenazahKain(m,3);});
/* brankar beroda (didorong petugas) */
const BRANKAR=new THREE.Group();MORG.add(BRANKAR);mesh(new THREE.BoxGeometry(2.6,.18,6),mBaja,0,2.7,0,BRANKAR);
[-1,1].forEach(a=>[-2.6,2.6].forEach(b=>{mesh(new THREE.CylinderGeometry(.08,.08,2.3,6),mBajaG,a*1.05,1.5,b,BRANKAR,false);const r=mesh(new THREE.CylinderGeometry(.28,.28,.2,12),mat('#222'),a*1.05,.28,b,BRANKAR,false);r.rotation.z=Math.PI/2;}));
jenazahKain(BRANKAR,2.8);
/* meja barang milik jenazah: x 8.6, z 1 (atas 3.0) */
const MBRG=mejaBaja(MORG,8.6,1,0);MBRG.scale.set(1,1,.55);
const BRG=new THREE.Group();BRG.position.set(8.6,3.0,1);MORG.add(BRG);
mesh(new THREE.BoxGeometry(2.6,.08,3.2),mat('#9fb7c4',{transparent:true,opacity:.55,roughness:.2}),0,.04,0,BRG,false);
const tHP=kanvasTeks(360,720,(g,w,h)=>{g.fillStyle='#0e1116';g.fillRect(0,0,w,h);g.fillStyle='#1d2430';g.fillRect(0,0,w,92);g.fillStyle='#e9eef5';g.font='800 30px Arimo,Arial';g.textAlign='center';g.fillText('Brother',w/2,58);
  g.fillStyle='#8aa0b8';g.font='600 18px Arimo,Arial';g.fillText('‹',26,58);
  const B=[[0,'Did you eat yet?'],[1,'Not yet. You?'],[0,'I signed up today.'],[1,'Signed up for what?'],[0,"It's not about the"],[0,'money, Rowan.'],[1,'Come home safe.']];
  let y=140;B.forEach(([s,t2],i)=>{g.font='600 24px Arimo,Arial';const tw=g.measureText(t2).width+34;const x=s?w-tw-18:18;g.fillStyle=s?'#2f8a5a':'#2c3440';
    const r=18;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+tw,y,x+tw,y+52,r);g.arcTo(x+tw,y+52,x,y+52,r);g.arcTo(x,y+52,x,y,r);g.arcTo(x,y,x+tw,y,r);g.fill();
    g.fillStyle='#f2f5f8';g.textAlign='left';g.fillText(t2,x+17,y+34);y+=(i===4?58:74);});
  g.fillStyle='#2a3340';g.fillRect(16,h-70,w-32,50);g.fillStyle='#6a7888';g.font='500 20px Arimo,Arial';g.fillText('Message',34,h-38);});
const HP=new THREE.Group();HP.position.set(-.55,.1,.15);HP.rotation.y=.12;BRG.add(HP);mesh(new THREE.BoxGeometry(.8,.08,1.55),mat('#15171b',{roughness:.3,metalness:.4}),0,0,0,HP,false);
const LAYAR=mesh(new THREE.PlaneGeometry(.72,1.44),new THREE.MeshBasicMaterial({map:tHP,toneMapped:false}),0,.045,0,HP,false);LAYAR.rotation.x=-Math.PI/2;
/* foto keluarga: menara jam putih kota kami */
const tKeluarga=kanvasTeks(640,480,(g,w,h)=>{g.fillStyle='#f6f0e0';g.fillRect(0,0,w,h);const gr=g.createLinearGradient(0,20,0,330);gr.addColorStop(0,'#7fb2dc');gr.addColorStop(1,'#d9e9f2');g.fillStyle=gr;g.fillRect(24,24,w-48,h-110);
  g.fillStyle='#8a9aa2';for(let i=0;i<10;i++){const x=30+i*60,hh=40+hash(i*3.3)*70;g.fillRect(x,300-hh,48,hh);}
  g.fillStyle='#fbfbf6';g.fillRect(w/2-34,70,68,240);g.beginPath();g.moveTo(w/2-44,72);g.lineTo(w/2,22);g.lineTo(w/2+44,72);g.fill();g.fillStyle='#e6e2d6';g.fillRect(w/2-34,70,6,240);
  g.fillStyle='#ffffff';g.strokeStyle='#2a2a2a';g.lineWidth=4;g.beginPath();g.arc(w/2,115,24,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(w/2,115);g.lineTo(w/2,98);g.moveTo(w/2,115);g.lineTo(w/2+12,119);g.stroke();
  g.fillStyle='#5f9a4a';g.fillRect(24,300,w-48,70);
  const org=(x,s,rb,baju,tinggi)=>{const y0=370;g.fillStyle=baju;g.fillRect(x-22*s,y0-110*tinggi,44*s,80*tinggi);g.fillStyle='#efc595';g.fillRect(x-17*s,y0-150*tinggi,34*s,38*tinggi);
    g.fillStyle=rb;g.fillRect(x-19*s,y0-156*tinggi,38*s,14*tinggi);g.fillStyle='#141414';g.fillRect(x-8*s,y0-136*tinggi,4,5);g.fillRect(x+5*s,y0-136*tinggi,4,5);g.fillStyle='#3a3a3a';g.fillRect(x-20*s,y0-30*tinggi,40*s,30*tinggi);};
  org(170,1.15,'#5a4a3a','#7a5a8a',1.12);org(240,1.2,'#3a2a20','#3a5a7a',1.18);org(400,1,'#c85a12','#2c3e66',1.05);org(470,.95,'#ee7413','#3f9a4a',.98);
  g.fillStyle='#4a3a2a';g.font='italic 600 30px "Comic Sans MS","Segoe Print",cursive';g.textAlign='center';g.fillText('home ♥',w/2,h-36);});
const FKEL=mesh(new THREE.PlaneGeometry(1.5,1.12),new THREE.MeshStandardMaterial({map:tKeluarga,roughness:.8}),.55,.1,.35,BRG,false);FKEL.rotation.x=-Math.PI/2;FKEL.rotation.z=-.1;
mesh(new THREE.BoxGeometry(.7,.1,.5),mat('#3a2418'),.6,.08,-1.05,BRG,false);[[-.3,-1.1],[-.15,-1.2]].forEach(([x,z])=>mesh(new THREE.TorusGeometry(.12,.03,6,14),mat('#c8b060',{metalness:.8}),x,.09,z,BRG,false).rotation.x=Math.PI/2);
/* bangku panjang di depan bank laci */
mesh(new THREE.BoxGeometry(4.6,.3,1.3),mBajaG,-6,1.6,4.6,MORG);[-2,2].forEach(a=>mesh(new THREE.BoxGeometry(.2,1.5,1.1),mBajaG,-6+a,.75,4.6,MORG,false));

/* ---------- 2 · ARSIP PEMERINTAH (gelap, senter): rak-rak arsip, meja dengan map terbuka ---------- */
bidang(26,26,MD(tPapan,{color:C('#4a3e34')}),5,0,0,0,ARSIP);
mesh(new THREE.BoxGeometry(26,10,.4),mat('#3a3e44'),0,5,-12,ARSIP,false);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.4,10,26),mat('#3a3e44'),s*13,5,0,ARSIP,false));
const mKardus=['#b08a5a','#9a7448','#c49a68','#8a6a44'].map(c=>mat(c,{roughness:.9}));
[-9.5,-4.5,4.5,9.5].forEach(x=>[-9,-4.6].forEach(z=>{mesh(new THREE.BoxGeometry(3.4,8,.2),mat('#55595e',{metalness:.5,roughness:.5}),x,4,z-1.1,ARSIP,false);
  for(let r=0;r<4;r++){mesh(new THREE.BoxGeometry(3.4,.12,2.2),mat('#6a6e74',{metalness:.5,roughness:.5}),x,.6+r*2,z,ARSIP,false);
    for(let k=0;k<3;k++)mesh(new THREE.BoxGeometry(.98,1.3,1.8),mKardus[(r+k+Math.round(x))&3],x-1.1+k*1.1,1.32+r*2,z+.1*(hash(x+r*3+k)-.5),ARSIP,false);}}));
mesh(new THREE.BoxGeometry(5,.25,2.8),MD(tKayu,{color:C('#5a3a24')}),0,2.9,2,ARSIP);[-2.2,2.2].forEach(a=>[-1.1,1.1].forEach(b=>mesh(new THREE.BoxGeometry(.2,2.8,.2),MD(tKayu),a,1.4,2+b,ARSIP,false)));
const tDok=(jenis)=>kanvasTeks(512,680,(g,w,h)=>{g.fillStyle='#f4f1e6';g.fillRect(0,0,w,h);g.fillStyle='#1b1b1f';g.textAlign='left';
  g.font='900 30px Georgia,serif';g.fillText('PROJECT VOLUNTEER',36,64);g.font='700 20px Georgia,serif';g.fillText('ORIGINAL RESEARCH · CLASSIFIED',36,96);g.fillRect(36,112,w-72,3);
  const baris=(y0,n)=>{g.fillStyle='rgba(30,30,40,.55)';for(let i=0;i<n;i++)g.fillRect(36,y0+i*24,w-72-((i*37)%90),7);};
  if(jenis===1){g.fillStyle='#1b1b1f';g.font='800 22px Georgia,serif';g.fillText('1. Population survey',36,160);baris(180,5);g.fillStyle='#1b1b1f';g.fillText('2. Volunteer selection',36,330);baris(350,5);
    g.fillText('3. Arrival schedule',36,500);baris(520,5);}
  else{g.fillStyle='#1b1b1f';g.font='800 22px Georgia,serif';g.fillText('PHASE 2',36,160);g.fillStyle='#b3261e';g.font='900 36px Georgia,serif';g.fillText('CONSCIOUSNESS',36,212);g.fillText('TRANSFER',36,256);
    g.strokeStyle='#d0201a';g.lineWidth=5;g.beginPath();g.ellipse(170,222,160,62,-.03,0,7);g.stroke();
    const kp=(x,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,360,34,0,7);g.fill();g.fillRect(x-30,396,60,70);};kp(120,'#8a8a8a');kp(380,'#efc595');
    g.strokeStyle='#1b1b1f';g.lineWidth=5;g.beginPath();g.moveTo(170,370);g.lineTo(320,370);g.stroke();g.beginPath();g.moveTo(320,370);g.lineTo(300,358);g.lineTo(300,382);g.closePath();g.fillStyle='#1b1b1f';g.fill();
    g.font='700 18px Georgia,serif';g.fillText('ORIGIN',86,500);g.fillText('HOST BODY',330,500);baris(540,5);}});
const DOK1=mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshStandardMaterial({map:tDok(1),roughness:.9}),-.8,3.07,2,ARSIP,false);DOK1.rotation.x=-Math.PI/2;DOK1.rotation.z=.04;
const DOK2=mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshStandardMaterial({map:tDok(2),roughness:.9}),.8,3.07,2,ARSIP,false);DOK2.rotation.x=-Math.PI/2;DOK2.rotation.z=-.03;
mesh(new THREE.BoxGeometry(3.4,.04,2.2),mat('#7a5a32'),0,3.0,2,ARSIP,false);
const SENTER=new THREE.SpotLight(C('#fff2d0'),0,40,.42,.5,1.2);ARSIP.add(SENTER);ARSIP.add(SENTER.target);
const LSENTER=mesh(new THREE.CylinderGeometry(.12,.16,.7,10),mat('#2a2a2a'),0,0,0,scene,false);LSENTER.visible=false;
const LAMPU_A=new THREE.PointLight(C('#7a8aa8'),.35,40,1.4);LAMPU_A.position.set(0,8,6);ARSIP.add(LAMPU_A);

/* ---------- 3 · KOTA (dipakai dua kali: kota asli ASLI dengan menara jam putih, dan kota tempat Rowan kini tinggal KOTA) ---------- */
const WG=['#d9d4c7','#c7b9a3','#b8c3c9','#d8c2a8','#a9b6a2','#cfc8d9','#e0d0b8','#b7a99a'];
const DAFTAR_G=[];
for(let gx=-92;gx<=92;gx+=16)for(let gz=-44;gz>=-124;gz-=16){if(Math.abs(gx)<22&&gz>-56)continue;const r=hash(gx*.37+gz*1.31);
  DAFTAR_G.push({x:gx+(r-.5)*3,z:gz,w:9+5*hash(gx+gz*.7),d:9+4*hash(gx*.3-gz),h:12+30*Math.pow(hash(gx*1.9+gz*.11),1.3),c:WG[Math.floor(r*WG.length)]});}
for(let gx=-92;gx<=92;gx+=14){if(Math.abs(gx)<22)continue;DAFTAR_G.push({x:gx,z:-20,w:11,d:10,h:10+10*hash(gx*.71),c:WG[Math.floor(hash(gx*.19)*WG.length)]});}
const DAFTAR_R=[[-44,'#d6a57a'],[-30,'#9fb7c9'],[-16,'#e3c98a'],[16,'#b8a0c9'],[44,'#c9a0a0'],[58,'#a8c49a'],[72,'#d8b48a']];
const mAtap=mat('#7a3a2a',{roughness:.8}),mPintuK=MD(tKayu,{color:C('#8a5a3a')});
const tJam=kanvasTeks(256,256,(g,w,h)=>{g.fillStyle='#fbfbf6';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.strokeStyle='#2a2a2a';g.lineWidth=10;g.stroke();
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillStyle='#2a2a2a';g.fillRect(128+Math.sin(a)*98-4,128-Math.cos(a)*98-4,8,8);}g.lineWidth=9;g.beginPath();g.moveTo(128,128);g.lineTo(128,52);g.moveTo(128,128);g.lineTo(180,150);g.stroke();});
function bangunKota(par,asli){const G=[];
  bidang(700,700,MD(tRumput,{color:C('#5a9a40')}),8,0,0,0,par);bidang(700,14,MD(tAspal),8,0,.02,0,par);
  [-9,9].forEach(z=>bidang(700,4,MD(tTrotoar),4,0,.04,z,par));for(let x=-340;x<340;x+=8)mesh(new THREE.BoxGeometry(3.4,.02,.35),mat('#f2f2ec'),x,.05,0,par,false);
  bidang(200,110,MD(tTrotoar,{color:C('#bdbdb8')}),5,0,.03,-66,par);
  const mG=c=>new THREE.MeshStandardMaterial({map:tGedung,color:C(c),roughness:.8});
  DAFTAR_G.forEach((b,i)=>{const o=mesh(kotakUV(b.w,b.h,b.d,6),mG(b.c),b.x,b.h/2,b.z,par,false);o.userData={x:b.x,z:b.z,h:b.h,i,c:b.c};G.push(o);});
  DAFTAR_R.forEach(([x,c])=>{const r=mesh(kotakUV(10,8,10,4),new THREE.MeshStandardMaterial({map:tRumahJ,color:C(c),roughness:.85}),x,4,19,par,false);r.userData={x,z:19,h:8,i:200+x,c};G.push(r);
    const at2=new THREE.Mesh(new THREE.CylinderGeometry(0,8,4,4,1),mAtap);at2.rotation.y=Math.PI/4;at2.scale.set(1,1,.9);at2.position.set(x,10,19);par.add(at2);G.push(at2);at2.userData={x,z:19,h:20,i:300+x,c:'#7a3a2a',atap:1};
    mesh(new THREE.BoxGeometry(2.6,5.4,.2),mPintuK,x,2.7,13.95,par,false);});
  [-86,-64,6,51,86].forEach(x=>{mesh(new THREE.BoxGeometry(1,5,1),MD(tKayu),x,2.5,10.6,par);mesh(new THREE.BoxGeometry(4.2,4,4.2),MD(tDaun,{color:C('#3a8a30')}),x,6.4,10.6,par);});
  if(asli){/* menara jam putih di alun-alun: x 0, z -30 */
    const T=new THREE.Group();T.position.set(0,0,-30);par.add(T);const mPutih=mat('#f4f2ec',{roughness:.6});
    const badan=[[9,14,0],[7.6,14,14],[6.6,12,28]].map(([s,h,y],i)=>{const o=mesh(new THREE.BoxGeometry(s,h,s),mPutih,0,y+h/2,0,T,false);return o;});
    [0,1,2,3].forEach(k=>{const f=mesh(new THREE.PlaneGeometry(5,5),new THREE.MeshBasicMaterial({map:tJam,toneMapped:false}),0,34,0,T,false);f.rotation.y=k*Math.PI/2;f.translateZ(3.32);});
    const atp=new THREE.Mesh(new THREE.CylinderGeometry(0,5.6,9,4,1),mat('#e9e6dc'));atp.rotation.y=Math.PI/4;atp.position.set(0,44.5,0);T.add(atp);
    T.userData={menara:1};G.push(T);T.userData={x:0,z:-30,h:49,i:500,c:null,menara:1};}
  else{/* balai kota tempat relawan bersiap: spanduk WELCOME HOME */
    const hall=mesh(new THREE.BoxGeometry(32,14,18),mat('#e9e4d8',{roughness:.75}),0,7,-22,par,false);hall.userData={x:0,z:-22,h:14,i:99,c:'#e9e4d8'};G.push(hall);
    mesh(new THREE.BoxGeometry(34,1.2,20),mat('#cfc9ba'),0,14.6,-22,par,false);for(let x=-12;x<=12;x+=4)mesh(new THREE.CylinderGeometry(.6,.7,11,12),mat('#f4f1ea'),x,5.5,-12.4,par,false);
    mesh(new THREE.BoxGeometry(5,8,.2),mat('#4a3424'),0,4,-12.95,par,false);
    const sp=new THREE.Mesh(new THREE.PlaneGeometry(18,3),new THREE.MeshBasicMaterial({map:papan('WELCOME HOME',1024,170,'#2f7a5a','#ffffff',100),toneMapped:false}));sp.position.set(0,12.2,-11.8);par.add(sp);
    const caf=mesh(new THREE.BoxGeometry(16,9,8),mat('#e8d6b8'),30,4.5,19,par,false);const awn=mesh(new THREE.BoxGeometry(16,.4,3.4),mat('#2f7a5a'),30,7,13.6,par,false);awn.rotation.x=.25;
    const ns=new THREE.Mesh(new THREE.PlaneGeometry(8,1.6),new THREE.MeshBasicMaterial({map:papan('CAFE',512,100,'#fbf3e0','#2f5a3a',70),toneMapped:false}));ns.position.set(30,8.4,14.9);ns.rotation.y=Math.PI;par.add(ns);}
  G.forEach(o=>{o.userData.p0=o.position.clone();o.userData.r0=o.rotation.clone();});
  return G;}
const GO=bangunKota(ASLI,true),GKT=bangunKota(KOTA,false);
/* kota asli runtuh: q 0..1 (menara jam putih tumbang ke kanan) */
const _abu=C('#4a4440');
function runtuh(q){GO.forEach(o=>{const d=o.userData;if(!d.p0)return;const r=hash(d.i*1.37+.2),r2=hash(d.i*2.91+.7),k=cl(q*1.6-r*.6);
  o.position.copy(d.p0);o.rotation.copy(d.r0);if(k<=0)return;
  if(d.menara){const m=ease(cl(q*1.3-.1));o.rotation.z=-1.35*m;o.position.x=d.p0.x+2*m;o.position.y=d.p0.y-1.5*m;return;}
  o.rotation.z+=(r-.5)*.9*k;o.rotation.x+=(r2-.5)*.6*k;o.position.y-=d.h*.32*k*(o.geometry.type==='BoxGeometry'?1:.6);
  if(o.material&&o.material.color&&!d.atap)o.material.color.copy(C(d.c)).lerp(_abu,.55*k);});}
const PUING=[];for(let i=0;i<40;i++){const s=1+hash(i*4.1)*3;const o=mesh(new THREE.BoxGeometry(s,s*.6,s*.8),mat(['#8a837a','#a49c90','#6e6860'][i%3],{roughness:1}),(hash(i*1.7)-.5)*70,s*.25,-14-hash(i*2.9)*40,ASLI,false);
  o.rotation.set(hash(i)*.8,hash(i*3)*3,hash(i*5)*.6);PUING.push(o);}
const DEBU=[];for(let i=0;i<14;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshStandardMaterial({color:C('#a89880'),transparent:true,opacity:.5,roughness:1,depthWrite:false}));
  o.userData={x:(hash(i*3.1)-.5)*120,z:-20-hash(i*5.7)*80,s:8+10*hash(i*1.9)};ASLI.add(o);o.visible=false;DEBU.push(o);}
function debu(q,t,qp=q){DEBU.forEach((o,i)=>{const d=o.userData,k=cl(q*1.4-hash(i*7.3)*.4);o.visible=k>0;if(!o.visible)return;o.position.set(d.x+2*Math.sin(t*.3+i),d.s*.5*k+2,d.z);o.scale.setScalar(d.s*(.3+.7*k));o.material.opacity=.5*k;});
  PUING.forEach((o,i)=>o.visible=qp>.55+hash(i*9.1)*.3);}
/* meja sarapan di depan kafe (KOTA): x 30, z 11.6 */
const SARAPAN=new THREE.Group();SARAPAN.position.set(30,0,11.6);KOTA.add(SARAPAN);
mesh(new THREE.BoxGeometry(4.2,.25,2.8),MD(tKayu,{color:C('#a87a50')}),0,2.6,0,SARAPAN);mesh(new THREE.CylinderGeometry(.18,.18,2.5,8),mat('#3a3a3a'),0,1.25,0,SARAPAN);
[-1.15,1.15].forEach(x=>{mesh(new THREE.CylinderGeometry(.62,.62,.08,20),mat('#fbfbf6'),x,2.77,0,SARAPAN,false);mesh(new THREE.BoxGeometry(.6,.18,.4),mat('#e0b060'),x,2.88,0,SARAPAN,false);
  mesh(new THREE.CylinderGeometry(.22,.18,.45,12),mat('#ffffff'),x*.5,2.95,-.75,SARAPAN,false);mesh(new THREE.SphereGeometry(.2,10,6),mat('#ffe9a8'),x+.25,2.86,.2,SARAPAN,false);});
[-2.6,2.6].forEach(x=>{mesh(new THREE.BoxGeometry(1.7,.25,1.7),MD(tKayu,{color:C('#8a5a3a')}),x,1.4,0,SARAPAN);[-.7,.7].forEach(a=>[-.7,.7].forEach(b=>mesh(new THREE.BoxGeometry(.15,1.3,.15),mat('#3a3a3a'),x+a,.65,b,SARAPAN,false)));});
/* tanda hijau di pintu rumah (rumah yang sudah disiapkan relawan) */
const TANDA=DAFTAR_R.map(([x])=>{const o=mesh(new THREE.PlaneGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:papan('✓',128,128,'#2f9a5a','#ffffff',96),toneMapped:false}),x,6.2,13.8,KOTA,false);o.rotation.y=Math.PI/2;o.position.set(x+5.2,6.2,13.2);return o;});

/* ---------- 4 · RUANG PEMINDAHAN KESADARAN (gelap): warga kota alternatif berdiri, cahaya jingga turun ke kepala mereka ---------- */
const BINTANG=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:900},(_,i)=>(hash(i*1.77)-.5)*260),3)),new THREE.PointsMaterial({color:0x9fb0ff,size:.35}));VOID.add(BINTANG);
mesh(new THREE.CylinderGeometry(16,16,.3,40),mat('#1a1c24',{roughness:.6,metalness:.4}),0,-.15,0,VOID,false);
const CINCIN=mesh(new THREE.TorusGeometry(15.6,.12,6,64),BASIC('#4a6aa8'),0,.05,0,VOID,false);CINCIN.rotation.x=Math.PI/2;
const BOLA=Array.from({length:5},(_,i)=>{const g=new THREE.Group();VOID.add(g);mesh(new THREE.SphereGeometry(.45,16,10),BASIC('#ffd08a'),0,0,0,g,false);
  const h=new THREE.Mesh(new THREE.SphereGeometry(1.1,16,10),new THREE.MeshBasicMaterial({color:C('#ff9a3a'),transparent:true,opacity:.28,depthWrite:false,toneMapped:false}));g.add(h);
  const l=new THREE.PointLight(C('#ffb060'),1.4,12,1.6);g.add(l);g.visible=false;return g;});
const LVOID=new THREE.PointLight(C('#9ab0ff'),1.2,60,1.2);LVOID.position.set(0,9,10);VOID.add(LVOID);
const KENANG=Array.from({length:6},(_,i)=>{const o=mesh(new THREE.PlaneGeometry(2.4,1.8),new THREE.MeshBasicMaterial({map:tKeluarga,transparent:true,opacity:.7,side:THREE.DoubleSide,toneMapped:false}),(i-2.5)*4.2,9+(i%2)*2.4,-6-(i%3)*2,VOID,false);o.rotation.z=(hash(i*3)-.5)*.3;return o;});

/* ---------- 5 · KAMAR MANDI (x -6..6, z -5..6): cermin di dinding z=-5 (lubang 3,6×3,2), dunia bayangan di baliknya ---------- */
const mUbinK=new THREE.MeshStandardMaterial({map:tUbin,color:C('#a9c4c8'),roughness:.55});
bidang(12,22,MD(tUbin,{color:C('#8fa3a8')}),1.5,0,0,-.5,KMANDI);mesh(new THREE.BoxGeometry(12,.3,22),mat('#e6eaea'),0,9.6,-.5,KMANDI,false);
[-1,1].forEach(s=>mesh(kotakUV(.3,9.5,22,1.6),mUbinK,s*6,4.75,-.5,KMANDI,false));mesh(kotakUV(12,9.5,.3,1.6),mUbinK,0,4.75,-10.6,KMANDI,false);mesh(kotakUV(12,9.5,.3,1.6),mUbinK,0,4.75,6,KMANDI,false);
/* dinding cermin berlubang: x -1.8..1.8, y 4..7.2 */
{const yb=4,yt=7.2,xa=-1.8,xb=1.8,Z=-5;const bx=(a,b,c,d)=>mesh(kotakUV(b-a,d-c,.3,1.6),mUbinK,(a+b)/2,(c+d)/2,Z,KMANDI,false);bx(-6,xa,0,9.5);bx(xb,6,0,9.5);bx(xa,xb,0,yb);bx(xa,xb,yt,9.5);
  const mB=mat('#d8d2c4',{roughness:.4});[[0,yb-.12,3.9,.24],[0,yt+.12,3.9,.24],[xa-.12,(yb+yt)/2,.24,3.6],[xb+.12,(yb+yt)/2,.24,3.6]].forEach(([x,y,w,h])=>mesh(new THREE.BoxGeometry(w,h,.5),mB,x,y,Z,KMANDI,false));}
const KACA=mesh(new THREE.PlaneGeometry(3.6,3.2),new THREE.MeshStandardMaterial({color:C('#cfe2ea'),transparent:true,opacity:.1,roughness:.02,metalness:.3,depthWrite:false}),0,5.6,-5.02,KMANDI,false);
/* wastafel (sisi nyata) + bayangannya (sisi cermin) */
[[-4,1],[-6,-1]].forEach(([z,s])=>{mesh(new THREE.BoxGeometry(3.4,.5,2),mat('#f6f6f2',{roughness:.3}),0,3.1,z,KMANDI,false);mesh(new THREE.BoxGeometry(.8,3,.8),mat('#f0f0ec',{roughness:.3}),0,1.5,z-s*.4,KMANDI,false);
  mesh(new THREE.CylinderGeometry(.08,.08,.7,8),mat('#d8dde0',{metalness:.9,roughness:.2}),0,3.6,z-s*.7,KMANDI,false);});
const LKM=[1,-1].map(s=>{mesh(new THREE.BoxGeometry(2.4,.25,.25),BASIC('#fff4dc'),0,7.7,-5+s*.3,KMANDI,false);const l=new THREE.PointLight(C('#ffeccc'),.9,18,1.5);l.position.set(0,7.5,-5+s*2.5);KMANDI.add(l);return l;});

/* ---------- TOKOH ---------- */
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const KAKAK=tokoh({baju:BTK('#2c3e66','panjang'),celana:'#3a3a3a',kulit:'#efc595',rambut:['pendek','#c85a12',7]});
mesh(new THREE.BoxGeometry(1.7,2.1,.9),mat('#5a6a3a',{roughness:.8}),0,3.1,-.95,KAKAK.B);
const ROWAN2=tokoh(ROWAN_DEF);pasangJumper(ROWAN2);
/* perempuan yang masih hidup + jenazahnya yang identik */
const WDEF={baju:BTK('#3f7a8a','panjang'),celana:'#3a3a3a',kulit:'#efc595',rambut:['panjang','#4a2a1a',41]};
const WHIDUP=tokoh(WDEF);
const pucat=d=>Object.assign({},d,{kulit:'#d9d1c6'});
const MYT_W=tokoh(pucat(WDEF)),MYT_R=tokoh(Object.assign({},ROWAN_DEF,{kulit:'#dcd2c4'})),
  MYT_A=tokoh(pucat({baju:BTK('#8a6a4a','pendek'),celana:'#3a3a3a',rambut:['uban','#d8d8d8',52]})),MYT_B=tokoh(pucat({baju:BTK('#4a5a7a','pendek'),celana:'#3a3a3a',rambut:['pendek','#1a1512',53]}));
const JENAZAH=[[MYT_A,0],[MYT_W,1],[MYT_R,2],[MYT_B,3]];
JENAZAH.forEach(([tk])=>{mesh(new THREE.BoxGeometry(4.2,4.0,1.15),mKain,0,1.85,0,tk.T,false);});
const PETUGAS=[0,1].map(i=>{const tk=tokoh({baju:BTK('#5aa3a0','pendek'),celana:'#5aa3a0',kulit:['#c99063','#efc595'][i],rambut:[['pendek','klimis'][i],['#1a1512','#3a2a1a'][i],70+i]});
  mesh(new THREE.BoxGeometry(1.1,.5,.12),BASIC('#cfe3e2'),0,4.0,.62,tk.L,false);return tk;});
const RELAWAN=[[BJ.kotakBiru,'pendek','#2a1a10'],[BTK('#7a3a2a','panjang'),'panjang','#3a2414'],[BJ.garisBiru,'acak','#1a1512']].map(([b,g,w],i)=>{const tk=tokoh({baju:b,celana:'#2b2f45',kulit:['#c99063','#efc595','#8a5a3a'][i],rambut:[g,w,60+i]});
  mesh(new THREE.BoxGeometry(1.6,2,.8),mat(['#7a4a2a','#3a5a7a','#6a2a3a'][i]),0,3.1,-.9,tk.B);
  const kd=mesh(new THREE.BoxGeometry(2.2,1.5,1.4),mKardus[i],0,3.2,1.3,tk.B,false);tk.kardus=kd;return tk;});
const WARGA=[[BJ.kotakMerah,'panjang','#4a2a1a'],[BTK('#c86a2a','pendek'),'uban','#d8d8d8'],[BJ.batikBiru,'pendek','#1a1512'],[BTK('#3f7a4a','panjang'),'panjang','#2b1b10'],[BJ.garisMerah,'klimis','#2a1e16']]
  .map(([b,g,w],i)=>tokoh({baju:b,celana:['#2b2f45','#3a3a3a','#4a3b2a'][i%3],kulit:['#efc595','#c99063','#e2b07e','#8a5a3a'][i%4],rambut:[g,w,80+i]}));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
/* jenazah berbaring di baki laci, kaki di ujung luar, kepala ke arah dinding (-z), wajah ke atas */
function baringLaci(tk,L){const z=ujungBaki(L);taruh(tk,MB0[0]+L.x,MB0[1]+L.y-.95+.62,MB0[2]+z-.5,0,'pejam');tk.T.rotation.order='YXZ';tk.T.rotation.set(-Math.PI/2,0,0);
  tk.kaki.forEach(k=>k.rotation.x=0);tk.lengan.forEach(l=>{l.rotation.x=0;l.rotation.z=0;});return tk;}

/* ---------- BINGKAI FOTO (lapisan HTML di atas kanvas) ---------- */
const FOTO=document.createElement('div');FOTO.id='foto';
FOTO.style.cssText='position:absolute;left:9%;right:9%;top:24%;height:38%;border:26px solid #f6f1e4;border-bottom-width:70px;box-shadow:0 0 0 3000px #2a3236,0 0 0 3000px rgba(0,0,0,.2) inset;background:rgba(255,190,110,.16);transform:rotate(-2.5deg);opacity:0;pointer-events:none';
{const h=$('#hud');h.insertBefore(FOTO,h.firstChild);if(!TEGAK){FOTO.style.left='22%';FOTO.style.right='22%';FOTO.style.top='10%';FOTO.style.height='70%';}}

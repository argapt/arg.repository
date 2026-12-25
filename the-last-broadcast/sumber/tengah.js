/* ================= THE LAST BROADCAST · DUNIA: studio radio (Elias muda), studio yang sama 30 tahun kemudian (rusak), bunker penelepon, ruang tamu Rowan,
   kota kami (utuh / runtuh, menara radio), tiga peristiwa yang diramalkan (jembatan, rumah sakit, kereta) ================= */
MODE.pagi={l:['#4a78b0','#e8d7b8'],kb:'#c9c3b8',hs:'#fff1da',hg:'#6a5e50',hi:.8,sc:'#ffe2b0',si:.9,ar:[-8,16,14],ex:1};MODE.pagi.tex=texLangit(MODE.pagi.l[0],MODE.pagi.l[1],false);
MODE.gelap={l:['#020204','#0a0a14'],kb:'#05050a',hs:'#8a90b0',hg:'#141420',hi:.5,sc:'#9ab0ff',si:.2,ar:[8,16,-5],ex:1.1};MODE.gelap.tex=texLangit('#020204','#0a0a14',true);
MODE.debu={l:['#3a2a2a','#a8775a'],kb:'#7a5a48',hs:'#c9a48a',hg:'#3a2a22',hi:.6,sc:'#ff9a6a',si:.6,ar:[-16,5,8],ex:1};MODE.debu.tex=texLangit('#3a2a2a','#a8775a',false);
MODE.studio={l:['#05060a','#0c0e16'],kb:'#08080c',hs:'#9a8ea8',hg:'#1a1414',hi:.55,sc:'#ffd2a0',si:.25,ar:[-6,16,10],ex:1.05};MODE.studio.tex=texLangit('#05060a','#0c0e16',false);
MODE.merah={l:['#0a0202','#1a0606'],kb:'#100404',hs:'#a86a6a',hg:'#1a0a0a',hi:.42,sc:'#ff6a5a',si:.2,ar:[-6,16,10],ex:1.05};MODE.merah.tex=texLangit('#0a0202','#1a0606',false);
const SB0=[400,.35,0],SB2=[400,.35,300],BB0=[400,.35,600],HB0=[400,.35,900],KB0=[400,.35,1200],RB0=[400,.35,1500],EB0=[400,.35,1800];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const STUD=grp(SB0),STUD2=grp(SB2),BUNK=grp(BB0),RMH=grp(HB0),KOTA=grp(KB0),RUIN=grp(RB0),EVT=grp(EB0);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KS=KB(SB0),KS2=KB(SB2),KBK=KB(BB0),KH=KB(HB0),KK=KB(KB0),KR=KB(RB0),KE=KB(EB0);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const papan=(teks,w=512,h=320,bg='#f6f3ea',fg='#1b1b1f',fs=78)=>kanvasTeks(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(8,8,W2-16,H2-16);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=teks.split('\n');g.font=`900 ${fs}px Arimo,Arial,sans-serif`;L.forEach((s,i)=>g.fillText(s,W2/2,H2/2+(i-(L.length-1)/2)*fs*1.08));});
function kotakUV(w,h,d,s){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*F[f][0]/s,uv.getY(i)*F[f][1]/s);}return g;}
const tGedung=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#3d5674';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,40));
  g.fillStyle='rgba(255,255,255,.3)';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,8));});
const tRumahJ=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#e9e2d0';g.fillRect(30,34,68,56);g.fillStyle='#5a7da0';g.fillRect(36,40,56,44);g.fillStyle='#e9e2d0';g.fillRect(62,40,4,44);});
const tBeton2=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(40,40,40,${(.03+hash(i*2.7)*.07).toFixed(3)})`;g.fillRect(hash(i*5.3)*w,hash(i*1.7)*h,3+hash(i)*5,3);}
  g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);});
const tBusa=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=(x+y)%2;const gr=g.createLinearGradient(x*32,y*32,x*32+(v?32:0),y*32+(v?0:32));
  gr.addColorStop(0,'rgba(0,0,0,.28)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x*32,y*32,32,32);}});
const BTK=(w1,l,kerah)=>Object.assign({j:'polos',w1,lengan:l},kerah?{kerah}:{});
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const ez=(a,b,u)=>lerp(a,b,ease(cl(u)));
const pada=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const S3=pada(SB0),S23=pada(SB2),B3=pada(BB0),H3=pada(HB0),K3=pada(KB0),R3=pada(RB0);

/* ---------- jendela kota malam (lukisan) dan versi 30 tahun kemudian (langit merah, menara tumbang) ---------- */
const kotaJendela=rusak=>kanvasTeks(640,400,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);
  if(rusak){gr.addColorStop(0,'#1a0505');gr.addColorStop(1,'#7a2a14');}else{gr.addColorStop(0,'#05081a');gr.addColorStop(1,'#1c2a52');}g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<14;i++){const x=i*48-10,hh=80+hash(i*3.3)*170;g.fillStyle=rusak?'#160a08':'#0c1020';if(rusak){g.save();g.translate(x+20,h);g.rotate((hash(i*7.1)-.5)*.25);g.fillRect(-20,-hh*.7,44,hh*.7);g.restore();}
    else{g.fillRect(x,h-hh,44,hh);for(let k=0;k<12;k++)if(hash(i*13+k)>.55){g.fillStyle='#ffd27a';g.fillRect(x+6+(k%3)*13,h-hh+12+Math.floor(k/3)*22,7,9);g.fillStyle='#0c1020';}}}
  g.strokeStyle=rusak?'#2a0e0a':'#1a2030';g.lineWidth=5;
  if(rusak){g.beginPath();g.moveTo(420,h);g.lineTo(600,h-140);g.stroke();for(let k=0;k<8;k++){g.beginPath();g.moveTo(420+k*22,h-k*17);g.lineTo(440+k*22,h-k*17-14);g.stroke();}
    g.strokeStyle='rgba(230,230,230,.75)';g.lineWidth=3;g.beginPath();g.moveTo(140,40);g.lineTo(220,150);g.lineTo(200,260);g.moveTo(220,150);g.lineTo(330,190);g.moveTo(220,150);g.lineTo(150,230);g.stroke();}
  else{g.beginPath();g.moveTo(500,h);g.lineTo(520,60);g.lineTo(540,h);g.stroke();for(let y=80;y<h;y+=26){g.beginPath();g.moveTo(520-(y-60)*.05,y);g.lineTo(520+(y-60)*.05,y+26);g.stroke();}
    g.fillStyle='#ff3a2a';g.beginPath();g.arc(520,58,7,0,7);g.fill();}});
/* papan selidik Elias: tiga kliping (jembatan, rumah sakit, kereta), transkrip rekaman, benang merah, kalender 2026 & 2056; cap = semua terbukti */
const tSelidik=cap=>kanvasTeks(1536,960,(g,w,h)=>{g.fillStyle='#b08a5a';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${hash(i)>.5?'60,40,20':'230,200,150'},.18)`;g.fillRect(hash(i*3.1)*w,hash(i*7.7)*h,3,3);}
  const kertas=(x,y,ww,hh,r)=>{g.save();g.translate(x,y);g.rotate(r);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-ww/2+8,-hh/2+8,ww,hh);g.fillStyle='#f2ecdc';g.fillRect(-ww/2,-hh/2,ww,hh);};
  const KL=[[300,250,'BRIDGE\nCOLLAPSE','#4a7aa8'],[760,230,'HOSPITAL\nFIRE','#c8502a'],[1220,260,'TRAIN\nACCIDENT','#5a5a5a']];
  const pin=(x,y)=>{g.fillStyle='#d0201a';g.beginPath();g.arc(x,y,11,0,7);g.fill();};
  g.strokeStyle='#c81a14';g.lineWidth=5;g.beginPath();g.moveTo(300,170);g.lineTo(760,150);g.lineTo(1220,180);g.moveTo(300,170);g.lineTo(560,640);g.lineTo(760,150);g.moveTo(560,640);g.lineTo(1220,180);g.stroke();
  KL.forEach(([x,y,t,c],i)=>{kertas(x,y,380,330,(i-1)*.05);g.fillStyle='#1b1b1f';g.font='900 20px Georgia,serif';g.textAlign='center';g.fillText('THE CITY DAILY',0,-130);g.fillRect(-170,-118,340,3);
    g.font='900 46px Georgia,serif';t.split('\n').forEach((s,k)=>g.fillText(s,0,-70+k*48));g.fillStyle=c;g.fillRect(-150,10,300,110);
    if(i===0){g.fillStyle='#1b2a3a';g.fillRect(-150,80,300,40);g.fillStyle='#d8d2c4';g.fillRect(-150,40,110,12);g.fillRect(40,40,110,12);g.save();g.translate(0,62);g.rotate(.5);g.fillRect(-55,-6,110,12);g.restore();}
    if(i===1){g.fillStyle='#f0e6da';g.fillRect(-90,40,180,80);g.fillStyle='#ffcf3a';for(let k=0;k<5;k++){g.beginPath();g.moveTo(-80+k*40,40);g.lineTo(-60+k*40,-10-hash(k)*30);g.lineTo(-40+k*40,40);g.fill();}}
    if(i===2){g.fillStyle='#e0d6c4';g.save();g.translate(-20,80);g.rotate(-.35);g.fillRect(-90,-22,180,44);g.restore();g.fillStyle='#3a3a3a';g.fillRect(-150,112,300,8);}
    g.fillStyle='rgba(30,30,40,.5)';for(let k=0;k<3;k++)g.fillRect(-160,135+k*14,320-k*50,6);g.restore();pin(x,y-160);});
  /* transkrip rekaman */
  [[180,700,'TAPE 07 · "the bridge fell..."'],[560,740,'TAPE 12 · "the hospital..."'],[940,700,'TAPE 19 · "the night train..."']].forEach(([x,y,t],i)=>{kertas(x,y,330,200,(i-1)*-.06);
    g.fillStyle='#1b1b1f';g.font='800 22px "Courier New",monospace';g.textAlign='left';g.fillText(t,-150,-60);g.fillStyle='rgba(30,30,40,.5)';for(let k=0;k<5;k++)g.fillRect(-150,-30+k*22,290-(k*41)%90,6);g.restore();pin(x,y-95);});
  /* kalender 2026 & 2056 */
  [[1330,640,'2026','#1b1b1f'],[1330,860,'2056','#c81a14']].forEach(([x,y,t,c],i)=>{kertas(x,y-30,260,170,i?.04:-.03);g.fillStyle=c;g.fillRect(-130,-85,260,44);g.fillStyle='#fff';g.font='900 34px Arimo,Arial';g.textAlign='center';g.fillText('DEC '+t,0,-50);
    g.fillStyle='#2a2a2a';for(let r=0;r<3;r++)for(let k=0;k<7;k++)g.fillRect(-112+k*33,-24+r*32,20,18);if(i){g.strokeStyle='#c81a14';g.lineWidth=5;g.beginPath();g.arc(-112+5*33+10,8+15,24,0,7);g.stroke();}g.restore();pin(x,y-110);});
  if(cap)KL.forEach(([x,y],i)=>{g.save();g.translate(x,y+20);g.rotate(-.18+i*.05);g.strokeStyle='rgba(200,20,20,.92)';g.lineWidth=9;g.strokeRect(-150,-46,300,92);g.fillStyle='rgba(200,20,20,.92)';
    g.font='900 50px Arimo,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('CAME TRUE',0,4);g.restore();});});
const T_SEL=tSelidik(false),T_SEL2=tSelidik(true);
/* papan frekuensi penerima: skala kuning-amber berpendar */
const tDial=kanvasTeks(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffb648');gr.addColorStop(1,'#e07a1a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#3a1a04';g.font='800 26px Arimo,Arial';g.textAlign='center';[88,92,96,100,104,108].forEach((f,i)=>{const x=40+i*86;g.fillText(f,x,70);g.fillRect(x-2,86,4,40);});
  for(let x=40;x<=472;x+=17)g.fillRect(x-1,96,2,22);g.font='900 24px Arimo,Arial';g.fillText('FM   MHz',w/2,200);g.strokeStyle='#3a1a04';g.lineWidth=4;g.strokeRect(6,6,w-12,h-12);});
const tOnAir=nyala=>kanvasTeks(512,160,(g,w,h)=>{g.fillStyle=nyala?'#e01a14':'#3a1414';g.fillRect(0,0,w,h);g.strokeStyle=nyala?'#ffd0c8':'#5a2a2a';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);
  g.fillStyle=nyala?'#fff4f0':'#6a3a3a';g.font='900 92px Arimo,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('ON AIR',w/2,h/2+4);});
const M_ONAIR=[new THREE.MeshBasicMaterial({map:tOnAir(false),toneMapped:false}),new THREE.MeshBasicMaterial({map:tOnAir(true),toneMapped:false})];

/* ---------- 1 · STUDIO RADIO (x -10..10, z -8..8, tinggi 9.5): meja siaran di z .4 (permukaan y 2.6), kursi Elias di z -1.8 ---------- */
function studio(par,rusak){const R={};
  const dind=rusak?'#2a2622':'#3a3f4a',lant=rusak?'#2a2420':'#3a2e28';
  bidang(20,24,MD(tPapan,{color:C(lant)}),3,0,0,4,par);mesh(new THREE.BoxGeometry(20,.3,24),mat(rusak?'#1a1816':'#22252c'),0,9.65,0,par,false);
  const mBusa=new THREE.MeshStandardMaterial({map:tBusa,color:C(dind),roughness:.95});
  [-1,1].forEach(s=>mesh(kotakUV(.3,9.5,24,1.6),mBusa,s*10,4.75,4,par,false));
  /* dinding belakang berlubang jendela x -8..-3, y 3.6..6.8 */
  {const Z=-8,bx=(a,b,c,d)=>mesh(kotakUV(b-a,d-c,.3,1.6),mBusa,(a+b)/2,(c+d)/2,Z,par,false);bx(-10,-8,0,9.5);bx(-3,10,0,9.5);bx(-8,-3,0,3.6);bx(-8,-3,6.8,9.5);
    mesh(new THREE.PlaneGeometry(5,3.2),new THREE.MeshBasicMaterial({map:kotaJendela(rusak),toneMapped:false}),-5.5,5.2,-8.3,par,false);
    const mB=mat(rusak?'#3a3030':'#1a1c22');[[-5.5,3.5,5.3,.2],[-5.5,6.9,5.3,.2],[-8.05,5.2,.2,3.6],[-2.95,5.2,.2,3.6],[-5.5,5.2,.1,3.2]].forEach(([x,y,w2,h2])=>mesh(new THREE.BoxGeometry(w2,h2,.4),mB,x,y,-7.9,par,false));}
  /* tanda ON AIR */
  mesh(new THREE.BoxGeometry(3.2,1.1,.3),mat('#1a1a1a'),0,8.1,-7.8,par,false);R.ONAIR=mesh(new THREE.PlaneGeometry(3,.94),M_ONAIR[0],0,8.1,-7.64,par,false);
  /* papan selidik x 1.8..8.2 */
  mesh(new THREE.BoxGeometry(6.8,4.4,.2),mat('#5a3a22'),5,5.2,-7.75,par,false);R.PAPAN=mesh(new THREE.PlaneGeometry(6.4,4),new THREE.MeshStandardMaterial({map:T_SEL,roughness:.9}),5,5.2,-7.63,par,false);
  /* meja siaran */
  const mMeja=MD(tKayu,{color:C(rusak?'#3a2a1e':'#5a3a24')});
  mesh(new THREE.BoxGeometry(7.4,.25,2.6),mMeja,0,2.475,.4,par);mesh(new THREE.BoxGeometry(7.4,2.35,.16),mMeja,0,1.18,1.62,par,false);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.16,2.35,2.5),mMeja,s*3.6,1.18,.4,par,false));
  /* kursi */
  mesh(new THREE.BoxGeometry(2,.25,2),mat('#1e1e22'),0,1.375,-1.9,par,false);mesh(new THREE.BoxGeometry(2,3,.25),mat('#1e1e22'),0,3.0,-2.95,par,false);mesh(new THREE.CylinderGeometry(.12,.12,1.25,8),mat('#555'),0,.63,-1.9,par,false);
  /* penerima radio dengan skala berpendar + jarum */
  const RX=new THREE.Group();RX.position.set(-2.35,2.6,.15);par.add(RX);mesh(new THREE.BoxGeometry(2.3,1.45,1.2),mat(rusak?'#2a2620':'#4a3a2a',{roughness:.6}),0,.725,0,RX);
  R.DIAL=mesh(new THREE.PlaneGeometry(1.9,.62),new THREE.MeshBasicMaterial({map:tDial,toneMapped:false,color:C('#ffffff')}),0,1.0,.61,RX,false);
  R.JARUM=mesh(new THREE.BoxGeometry(.04,.5,.02),BASIC('#c81a14'),0,1.0,.63,RX,false);
  [-.6,0,.6].forEach(x=>{const k=mesh(new THREE.CylinderGeometry(.13,.13,.12,14),mat('#d8d0c0',{metalness:.5}),x,.35,.62,RX,false);k.rotation.x=Math.PI/2;});
  R.LDIAL=new THREE.PointLight(C('#ffb050'),.9,10,1.6);R.LDIAL.position.set(-2.35,3.8,1.6);par.add(R.LDIAL);
  /* mixer + mik berlengan */
  mesh(new THREE.BoxGeometry(2.6,.22,1.1),mat('#2a2c32',{roughness:.5}),.5,2.71,1.0,par,false);
  for(let i=0;i<8;i++)mesh(new THREE.BoxGeometry(.1,.08,.3),BASIC(i%3?'#d8d8d8':'#ff5a3a'),-.55+i*.3,2.86,1.0+(hash(i*3)-.5)*.3,par,false);
  mesh(new THREE.CylinderGeometry(.35,.4,.1,16),mat('#222'),1.05,2.65,-.25,par,false);mesh(new THREE.CylinderGeometry(.06,.06,1.7,8),mat('#444',{metalness:.7}),1.05,3.5,-.25,par,false);
  const MIK=new THREE.Group();MIK.position.set(1.05,4.45,-.5);MIK.rotation.x=-.5;MIK.rotation.z=.25;par.add(MIK);
  mesh(new THREE.CylinderGeometry(.2,.17,.75,14),mat('#2a2a2e',{metalness:.6,roughness:.4}),0,0,0,MIK,false);mesh(new THREE.SphereGeometry(.24,14,10),mat('#6a6a6e',{metalness:.7,roughness:.5}),0,.42,0,MIK,false);
  /* lampu meja */
  mesh(new THREE.CylinderGeometry(.3,.35,.1,14),mat('#222'),2.9,2.65,.4,par,false);mesh(new THREE.CylinderGeometry(.05,.05,1.4,6),mat('#222'),2.9,3.35,.4,par,false);
  const kap=mesh(new THREE.ConeGeometry(.45,.6,14,1,true),mat('#2a5a3a',{side:THREE.DoubleSide}),2.6,4.0,.4,par,false);kap.rotation.z=.6;
  R.LMEJA=new THREE.PointLight(C(rusak?'#ff3a2a':'#ffd29a'),rusak?1.6:1.1,22,1.4);R.LMEJA.position.set(rusak?0:2.2,rusak?8.6:4.2,rusak?2:.8);par.add(R.LMEJA);
  R.LISI=new THREE.PointLight(C(rusak?'#ff4a3a':'#8a9ac8'),rusak?.8:.55,40,1.2);R.LISI.position.set(0,7.5,6);par.add(R.LISI);
  /* rak pita rekaman di dinding kiri (x -9.6) */
  mesh(new THREE.BoxGeometry(1.2,7,5),mat('#3a2a1e'),-9.3,3.5,-3.5,par,false);
  for(let r=0;r<5;r++)for(let k=0;k<7;k++){const c=['#c8b08a','#8a6a4a','#d8c8a8','#6a7a8a'][(r+k)&3];mesh(new THREE.BoxGeometry(.9,1.0,.55),mat(c),-8.85+(hash(r*7+k)-.5)*.1,.9+r*1.35,-5.6+k*.66,par,false);}
  /* mesin rol pita (reel-to-reel) di lemari kanan, x 6 z -3 */
  mesh(new THREE.BoxGeometry(2.6,2.6,1.6),mat('#3a2e26'),6,1.3,-3,par,false);mesh(new THREE.BoxGeometry(2.6,2.4,.5),mat('#c8c4b8',{metalness:.4,roughness:.5}),6,3.8,-3.3,par,false);
  R.REEL=[-.62,.62].map(x=>{const g=new THREE.Group();g.position.set(6+x,4.25,-3.0);par.add(g);const d=mesh(new THREE.CylinderGeometry(.52,.52,.06,24),mat('#2a2a2a',{metalness:.5}),0,0,0,g,false);d.rotation.x=Math.PI/2;
    for(let k=0;k<3;k++){const s=mesh(new THREE.BoxGeometry(.08,.8,.08),mat('#bbb',{metalness:.8}),0,0,.05,g,false);s.rotation.z=k*Math.PI/3;}return g;});
  mesh(new THREE.BoxGeometry(1.6,.05,.02),mat('#3a2a1a'),6,3.75,-3.02,par,false);
  if(rusak){/* puing, kertas berserakan, rak miring */
    for(let i=0;i<16;i++){const s=.6+hash(i*4.1)*1.4;const o=mesh(new THREE.BoxGeometry(s,s*.5,s*.8),mat(['#4a4440','#5a524a','#3a3632'][i%3],{roughness:1}),(hash(i*1.7)-.5)*17,s*.22,-6+hash(i*2.9)*12,par,false);o.rotation.set(hash(i)*.6,hash(i*3)*3,hash(i*5)*.4);}
    for(let i=0;i<14;i++){const o=mesh(new THREE.PlaneGeometry(.8,1.0),mat('#d8d0bc',{side:THREE.DoubleSide}),(hash(i*2.3)-.5)*14,.03+i*.001,(hash(i*5.1)-.5)*10,par,false);o.rotation.set(-Math.PI/2,0,hash(i*7)*3);}
    const balok=mesh(new THREE.BoxGeometry(.8,.8,12),mat('#3a3430'),-4,6.5,-1,par,false);balok.rotation.x=.42;balok.rotation.y=.3;}
  return R;}
const ST=studio(STUD,false),ST2=studio(STUD2,true);ST2.PAPAN.material.map=T_SEL2;
/* surat perintah pemerintah di meja */
const tSurat=kanvasTeks(512,680,(g,w,h)=>{g.fillStyle='#f6f3ea';g.fillRect(0,0,w,h);g.fillStyle='#1b1b1f';g.textAlign='center';g.font='900 24px Georgia,serif';g.fillText('OFFICE OF THE MAYOR',w/2,70);g.fillRect(40,90,w-80,3);
  g.font='900 52px Georgia,serif';g.fillText('CEASE',w/2,180);g.fillText('BROADCAST',w/2,240);g.font='800 26px Georgia,serif';g.fillText('ORDER No. 117',w/2,290);
  g.fillStyle='rgba(30,30,40,.5)';for(let i=0;i<8;i++)g.fillRect(50,340+i*28,w-100-((i*37)%80),8);
  g.save();g.translate(w/2+60,600);g.rotate(-.15);g.strokeStyle='rgba(190,20,20,.9)';g.lineWidth=7;g.strokeRect(-130,-40,260,80);g.fillStyle='rgba(190,20,20,.9)';g.font='900 40px Arimo,Arial';g.fillText('URGENT',0,14);g.restore();});
const SURAT=mesh(new THREE.PlaneGeometry(1.3,1.72),new THREE.MeshStandardMaterial({map:tSurat,roughness:.9}),-.1,2.63,-.25,STUD,false);SURAT.rotation.x=-Math.PI/2;SURAT.rotation.z=.12;SURAT.visible=false;

/* ---------- 2 · BUNKER PENELEPON (x -9..9, z -6..6, tinggi 8): radio tua di atas peti, lilin, rak kosong, dipan ---------- */
bidang(18,18,MD(tBeton2,{color:C('#5a5652')}),3,0,0,3,BUNK);mesh(new THREE.BoxGeometry(18,.3,18),mat('#3a3836'),0,8.15,0,BUNK,false);
{const mB=new THREE.MeshStandardMaterial({map:tBeton2,color:C('#6a6660'),roughness:1});[-1,1].forEach(s=>mesh(kotakUV(.3,8,12,2.5),mB,s*9,4,3,BUNK,false));
  mesh(kotakUV(18,8,.3,2.5),mB,0,4,-6,BUNK,false);}
[-1,1].forEach(s=>{const p=mesh(new THREE.CylinderGeometry(.22,.22,18,10),mat('#5a4a3a',{metalness:.5}),0,7.4,s*2.5-2,BUNK,false);p.rotation.z=Math.PI/2;});
const tTolong=kanvasTeks(512,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='rgba(200,30,20,.9)';g.font='900 150px "Comic Sans MS","Segoe Print",cursive';g.textAlign='center';g.textBaseline='middle';g.fillText('HELP',w/2,h/2);
  for(let i=0;i<20;i++){g.fillRect(90+hash(i)*330,175+hash(i*3)*10,4,20+hash(i*5)*45);}});
mesh(new THREE.PlaneGeometry(5,2.5),new THREE.MeshStandardMaterial({map:tTolong,transparent:true,roughness:1}),4.2,5.4,-5.83,BUNK,false);
/* rak logistik kosong (kiri belakang) */
{const mR=mat('#6a6e74',{metalness:.5,roughness:.5});[-7.5,-4.3].forEach(x=>{[-1.5,1.5].forEach(a=>mesh(new THREE.BoxGeometry(.15,6,.15),mR,x+a,3,-5.2,BUNK,false));
  for(let r=0;r<4;r++)mesh(new THREE.BoxGeometry(3.1,.1,1.4),mR,x,.5+r*1.8,-4.9,BUNK,false);});
  mesh(new THREE.CylinderGeometry(.22,.22,.5,12),mat('#a8a090',{metalness:.6}),-4.6,2.55,-4.8,BUNK,false);mesh(new THREE.BoxGeometry(.9,.6,.7),mat('#9a7448'),-7.9,.85,-4.9,BUNK,false);
  const tSup=papan('SUPPLIES',512,128,'#e8dcc0','#3a2a1a',72);mesh(new THREE.PlaneGeometry(2.2,.55),new THREE.MeshStandardMaterial({map:tSup}),-5.9,6.5,-5.82,BUNK,false);}
/* peti + radio tua + gagang */
mesh(new THREE.BoxGeometry(2.6,2,1.8),MD(tKayu,{color:C('#6a4a2a')}),-.6,1,-2.6,BUNK);
const RTUA=new THREE.Group();RTUA.position.set(-.6,2,-2.8);BUNK.add(RTUA);mesh(new THREE.BoxGeometry(2,1.1,.9),mat('#3a4a3a',{roughness:.6}),0,.55,0,RTUA);
const DIALB=mesh(new THREE.PlaneGeometry(1.2,.36),new THREE.MeshBasicMaterial({map:tDial,toneMapped:false}),-.2,.7,.46,RTUA,false);
mesh(new THREE.CylinderGeometry(.03,.03,1.6,4),mat('#888'),.8,1.6,-.2,RTUA,false);
/* dipan + selimut */
[[5.6,-3.4],[5.6,1.4]].forEach(([x,z])=>{mesh(new THREE.BoxGeometry(5,.3,2.4),mat('#4a4a3a'),x,1.3,z,BUNK);[-2.2,2.2].forEach(a=>mesh(new THREE.BoxGeometry(.15,1.2,2.2),mat('#555'),x+a,.6,z,BUNK,false));
  mesh(new THREE.BoxGeometry(4.2,.2,2.2),mat('#7a6a4a',{roughness:1}),x+.2,1.55,z,BUNK,false);});
/* lilin */
const LILIN=[[-1.4,2.05,-2.2],[.6,2.05,-2.0],[3.2,.2,-1],[-5.2,.2,1.2],[7.2,1.65,-.8]].map(([x,y,z],i)=>{mesh(new THREE.CylinderGeometry(.12,.12,.5,10),mat('#f0e8d0'),x,y+.25,z,BUNK,false);
  const f=mesh(new THREE.SphereGeometry(.1,8,6),BASIC('#ffcf5a'),x,y+.6,z,BUNK,false);f.scale.set(1,1.8,1);return f;});
const LBUNK=[[-.4,3.4,-1.2,1.4],[4.5,2.6,0,1.0],[-5,2.4,1.4,.7]].map(([x,y,z,k])=>{const l=new THREE.PointLight(C('#ffa84a'),k,22,1.5);l.position.set(x,y,z);l.userData.k=k;BUNK.add(l);return l;});

/* ---------- 3 · RUANG TAMU ROWAN (x -8..8, z -6..6): sofa menghadap +z, radio di meja samping, ponsel di meja kopi ---------- */
bidang(16,13,MD(tPapan,{color:C('#8a6a4a')}),3,0,0,0,RMH);mesh(new THREE.BoxGeometry(16,.3,13),mat('#e8e0d0'),0,9.6,0,RMH,false);
const mDindR=mat('#c9b89a',{roughness:.9});[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9.5,13),mDindR,s*8,4.75,0,RMH,false));mesh(new THREE.BoxGeometry(16,9.5,.3),mDindR,0,4.75,6.6,RMH,false);
{const Z=-6,bx=(a,b,c,d)=>mesh(new THREE.BoxGeometry(b-a,d-c,.3),mDindR,(a+b)/2,(c+d)/2,Z,RMH,false);bx(-8,-6.5,0,9.5);bx(-1.5,8,0,9.5);bx(-6.5,-1.5,0,3.4);bx(-6.5,-1.5,7.4,9.5);}
const JDLR=[0,1].map(p=>mesh(new THREE.PlaneGeometry(5,4),new THREE.MeshBasicMaterial({map:p?kanvasTeks(320,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#8ac0ea');gr.addColorStop(1,'#f4e2c0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#9aa8b4';for(let i=0;i<8;i++){const hh=50+hash(i*3)*90;g.fillRect(i*42,h-hh,36,hh);}g.fillStyle='#6a7480';g.fillRect(235,40,8,h-40);}):kotaJendela(false),toneMapped:false}),-4,5.4,-6.25,RMH,false));
mesh(new THREE.BoxGeometry(5.3,.25,.5),mat('#f4f0e8'),-4,3.35,-5.9,RMH,false);
/* sofa: dudukan lokal 1.5 */
const mSofa=mat('#5a6a8a',{roughness:.95});mesh(new THREE.BoxGeometry(6.6,1.3,2.4),mSofa,0,.75,-3.9,RMH);mesh(new THREE.BoxGeometry(6.6,2.6,.8),mSofa,0,2.4,-5.1,RMH);[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.7,2.2,2.6),mSofa,s*3.3,1.1,-3.9,RMH));
/* meja kopi + ponsel */
mesh(new THREE.BoxGeometry(3.6,.2,1.8),MD(tKayu,{color:C('#6a4a2a')}),0,1.7,-.6,RMH);[-1.5,1.5].forEach(a=>[-.7,.7].forEach(b=>mesh(new THREE.BoxGeometry(.15,1.6,.15),mat('#3a2a1a'),a,.8,-.6+b,RMH,false)));
const tNenek=kanvasTeks(360,720,(g,w,h)=>{g.fillStyle='#0e1116';g.fillRect(0,0,w,h);g.fillStyle='#1d2430';g.fillRect(0,0,w,92);g.fillStyle='#e9eef5';g.font='800 30px Arimo,Arial';g.textAlign='center';g.fillText('Grandma',w/2,52);
  g.fillStyle='#8aa0b8';g.font='600 16px Arimo,Arial';g.fillText('last seen 30 years ago',w/2,78);
  const B=['Rowan? It\'s Grandma.','We\'re still waiting','for help.','Is the bridge still','standing?'];let y=130;
  B.forEach((t2,i)=>{g.font='600 24px Arimo,Arial';const tw=g.measureText(t2).width+34;g.fillStyle='#2c3440';const r=18,x=18;
    g.beginPath();g.moveTo(x+r,y);g.arcTo(x+tw,y,x+tw,y+52,r);g.arcTo(x+tw,y+52,x,y+52,r);g.arcTo(x,y+52,x,y,r);g.arcTo(x,y,x+tw,y,r);g.fill();g.fillStyle='#f2f5f8';g.textAlign='left';g.fillText(t2,x+17,y+34);y+=(i===1||i===3?56:76);});
  g.fillStyle='#d03a2a';g.font='700 18px Arimo,Arial';g.textAlign='right';g.fillText('3:07 AM',w-20,y+20);
  g.fillStyle='#2a3340';g.fillRect(16,h-70,w-32,50);g.fillStyle='#6a7888';g.font='500 20px Arimo,Arial';g.textAlign='left';g.fillText('Message',34,h-38);});
const HPR=new THREE.Group();HPR.position.set(.3,1.85,-.4);HPR.rotation.y=-.15;RMH.add(HPR);mesh(new THREE.BoxGeometry(.8,.08,1.55),mat('#15171b',{roughness:.3,metalness:.4}),0,0,0,HPR,false);
const LAYARR=mesh(new THREE.PlaneGeometry(.72,1.44),new THREE.MeshBasicMaterial({map:tNenek,toneMapped:false}),0,.045,0,HPR,false);LAYARR.rotation.x=-Math.PI/2;
/* meja samping + radio rumah */
mesh(new THREE.BoxGeometry(1.8,2.4,1.8),MD(tKayu,{color:C('#7a5a3a')}),4.6,1.2,-4.2,RMH);
const RRAD=new THREE.Group();RRAD.position.set(4.6,2.4,-4.2);RRAD.rotation.y=-.35;RMH.add(RRAD);mesh(new THREE.BoxGeometry(1.6,1.0,.8),mat('#a8402a',{roughness:.5}),0,.5,0,RRAD);
const tGril=kanvasTeks(128,128,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);g.fillStyle='#5a4a3a';for(let y=8;y<h;y+=14)for(let x=8;x<w;x+=14){g.beginPath();g.arc(x,y,4,0,7);g.fill();}});
mesh(new THREE.PlaneGeometry(.8,.7),MD(tGril),-.3,.5,.41,RRAD,false);const DIALR=mesh(new THREE.PlaneGeometry(.5,.24),new THREE.MeshBasicMaterial({map:tDial,toneMapped:false}),.45,.6,.41,RRAD,false);
mesh(new THREE.CylinderGeometry(.02,.02,1.2,4),mat('#bbb'),.6,1.5,-.2,RRAD,false);
const LRMH=new THREE.PointLight(C('#ffcf8a'),1.0,26,1.4);LRMH.position.set(-5,6,1);RMH.add(LRMH);const LRAD=new THREE.PointLight(C('#ffb050'),0,8,1.6);LRAD.position.set(4.4,3.4,-3.2);RMH.add(LRAD);
/* lampu berdiri */
mesh(new THREE.CylinderGeometry(.3,.4,.15,14),mat('#2a2a2a'),-5.6,.08,-4.4,RMH,false);mesh(new THREE.CylinderGeometry(.05,.05,5,6),mat('#2a2a2a'),-5.6,2.5,-4.4,RMH,false);
mesh(new THREE.CylinderGeometry(.5,.75,.9,14,1,true),mat('#f4e6c8',{side:THREE.DoubleSide,emissive:C('#ffd08a'),emissiveIntensity:.6}),-5.6,5.2,-4.4,RMH,false);

/* ---------- 4 · KOTA (utuh = KOTA, 30 tahun kemudian = RUIN): menara radio merah-putih di z -30 ---------- */
const WG=['#d9d4c7','#c7b9a3','#b8c3c9','#d8c2a8','#a9b6a2','#cfc8d9','#e0d0b8','#b7a99a'];
const DAFTAR_G=[];
for(let gx=-92;gx<=92;gx+=16)for(let gz=-44;gz>=-124;gz-=16){if(Math.abs(gx)<14&&gz>-56)continue;const r=hash(gx*.37+gz*1.31);
  DAFTAR_G.push({x:gx+(r-.5)*3,z:gz,w:9+5*hash(gx+gz*.7),d:9+4*hash(gx*.3-gz),h:12+30*Math.pow(hash(gx*1.9+gz*.11),1.3),c:WG[Math.floor(r*WG.length)]});}
for(let gx=-92;gx<=92;gx+=14){if(Math.abs(gx)<12)continue;DAFTAR_G.push({x:gx,z:-20,w:11,d:10,h:10+10*hash(gx*.71),c:WG[Math.floor(hash(gx*.19)*WG.length)]});}
const DAFTAR_R=[[-44,'#d6a57a'],[-30,'#9fb7c9'],[-16,'#e3c98a'],[16,'#b8a0c9'],[30,'#c9a0a0'],[44,'#a8c49a'],[58,'#d8b48a']];
const mAtap=mat('#7a3a2a',{roughness:.8}),mPintuK=MD(tKayu,{color:C('#8a5a3a')});
function bangunKota(par){const G=[];
  bidang(700,700,MD(tRumput,{color:C('#5a9a40')}),8,0,0,0,par);bidang(700,14,MD(tAspal),8,0,.02,0,par);
  [-9,9].forEach(z=>bidang(700,4,MD(tTrotoar),4,0,.04,z,par));for(let x=-340;x<340;x+=8)mesh(new THREE.BoxGeometry(3.4,.02,.35),mat('#f2f2ec'),x,.05,0,par,false);
  bidang(200,110,MD(tTrotoar,{color:C('#bdbdb8')}),5,0,.03,-66,par);
  const mG=c=>new THREE.MeshStandardMaterial({map:tGedung,color:C(c),roughness:.8});
  DAFTAR_G.forEach((b,i)=>{const o=mesh(kotakUV(b.w,b.h,b.d,6),mG(b.c),b.x,b.h/2,b.z,par,false);o.userData={x:b.x,z:b.z,h:b.h,i,c:b.c};G.push(o);});
  DAFTAR_R.forEach(([x,c])=>{const r=mesh(kotakUV(10,8,10,4),new THREE.MeshStandardMaterial({map:tRumahJ,color:C(c),roughness:.85}),x,4,19,par,false);r.userData={x,z:19,h:8,i:200+x,c};G.push(r);
    const at2=new THREE.Mesh(new THREE.CylinderGeometry(0,8,4,4,1),mAtap);at2.rotation.y=Math.PI/4;at2.scale.set(1,1,.9);at2.position.set(x,10,19);par.add(at2);G.push(at2);at2.userData={x,z:19,h:20,i:300+x,c:'#7a3a2a',atap:1};
    mesh(new THREE.BoxGeometry(2.6,5.4,.2),mPintuK,x,2.7,13.95,par,false);});
  [-86,-64,6,51,86].forEach(x=>{mesh(new THREE.BoxGeometry(1,5,1),MD(tKayu),x,2.5,10.6,par);mesh(new THREE.BoxGeometry(4.2,4,4.2),MD(tDaun,{color:C('#3a8a30')}),x,6.4,10.6,par);});
  /* gedung stasiun radio + menara rangka merah-putih (x 0, z -30) */
  const st=mesh(new THREE.BoxGeometry(16,9,12),mat('#e4ded0'),0,4.5,-30,par,false);st.userData={x:0,z:-30,h:9,i:98,c:'#e4ded0'};G.push(st);
  const sp=new THREE.Mesh(new THREE.PlaneGeometry(12,1.8),new THREE.MeshBasicMaterial({map:papan('RADIO 98.7',768,115,'#1a2a4a','#ffffff',80),toneMapped:false}));sp.position.set(0,7.4,-23.9);par.add(sp);G.push(sp);sp.userData={x:0,z:-24,h:9,i:97,c:null,papan:1};
  const T=new THREE.Group();T.position.set(0,9,-30);par.add(T);
  for(let k=0;k<12;k++){const r0=1.6-k*.11;mesh(new THREE.CylinderGeometry(r0-.11,r0,4,4,1,true),mat(k%2?'#f4f2ec':'#d0281e',{side:THREE.DoubleSide,wireframe:false,roughness:.6}),0,2+k*4,0,T,false);}
  const lm=mesh(new THREE.SphereGeometry(.45,10,8),BASIC('#ff3a2a'),0,49,0,T,false);T.userData={x:0,z:-30,h:49,i:500,c:null,menara:1};G.push(T);
  G.forEach(o=>{o.userData.p0=o.position.clone();o.userData.r0=o.rotation.clone();});
  return G;}
const GK=bangunKota(KOTA),GR=bangunKota(RUIN);
/* pengeras suara di tiang (pagi terakhir) */
const SPK=[-22,8,34].map(x=>{const g=new THREE.Group();g.position.set(x,0,-11.4);KOTA.add(g);mesh(new THREE.CylinderGeometry(.18,.22,9,8),mat('#5a5e64',{metalness:.5}),0,4.5,0,g);
  [-.5,.5].forEach(s=>{const h=mesh(new THREE.CylinderGeometry(.25,.9,1.4,14,1,true),mat('#d8d8d0',{side:THREE.DoubleSide,metalness:.3}),s*.9,8.6,.4,g,false);h.rotation.x=Math.PI/2;h.rotation.z=s*.5;});
  mesh(new THREE.BoxGeometry(1.8,.3,.3),mat('#5a5e64'),0,8.6,0,g,false);return g;});
const _abu=C('#4a4440');
function runtuhKota(G,q){G.forEach(o=>{const d=o.userData;if(!d.p0)return;const r=hash(d.i*1.37+.2),r2=hash(d.i*2.91+.7),k=cl(q*1.6-r*.6);
  o.position.copy(d.p0);o.rotation.copy(d.r0);if(o.material&&o.material.color&&d.c)o.material.color.copy(C(d.c));if(k<=0)return;
  if(d.menara){const m=ease(cl(q*1.3-.1));o.rotation.z=-1.3*m;o.position.x=d.p0.x+3*m;return;}
  if(d.papan){o.rotation.z=.4*k;o.position.y=d.p0.y-5*k;return;}
  o.rotation.z+=(r-.5)*.9*k;o.rotation.x+=(r2-.5)*.6*k;o.position.y-=d.h*.32*k*(o.geometry&&o.geometry.type==='BoxGeometry'?1:.6);
  if(o.material&&o.material.color&&!d.atap&&d.c)o.material.color.copy(C(d.c)).lerp(_abu,.55*k);});}
const PUING=[];for(let i=0;i<40;i++){const s=1+hash(i*4.1)*3;const o=mesh(new THREE.BoxGeometry(s,s*.6,s*.8),mat(['#8a837a','#a49c90','#6e6860'][i%3],{roughness:1}),(hash(i*1.7)-.5)*70,s*.25,-14-hash(i*2.9)*40,RUIN,false);
  o.rotation.set(hash(i)*.8,hash(i*3)*3,hash(i*5)*.6);PUING.push(o);}
const PUINGK=PUING.map(o=>{const c=o.clone();KOTA.add(c);return c;});
const DEBU=[];for(let i=0;i<14;i++){const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshStandardMaterial({color:C('#a89880'),transparent:true,opacity:.5,roughness:1,depthWrite:false}));
  o.userData={x:(hash(i*3.1)-.5)*120,z:-20-hash(i*5.7)*80,s:8+10*hash(i*1.9)};o.visible=false;DEBU.push(o);}
/* debu: par = grup tempat debu tampil (KOTA saat runtuh, RUIN saat sisa) */
function debu(par,q,t,qp=q){DEBU.forEach((o,i)=>{if(o.parent!==par)par.add(o);const d=o.userData,k=cl(q*1.4-hash(i*7.3)*.4);o.visible=k>0;if(!o.visible)return;o.position.set(d.x+2*Math.sin(t*.3+i),d.s*.5*k+2,d.z);o.scale.setScalar(d.s*(.3+.7*k));o.material.opacity=.5*k;});
  (par===KOTA?PUINGK:PUING).forEach((o,i)=>o.visible=qp>.55+hash(i*9.1)*.3);}

/* ---------- 5 · PERISTIWA: jembatan (x 0), rumah sakit (x 90), kereta (x 180) ---------- */
bidang(400,240,MD(tRumput,{color:C('#5a8a40')}),8,90,0,0,EVT);
/* sungai (x -14..14) + jembatan sepanjang x, z 0, dek y 7 */
bidang(28,240,mat('#2a5a7a',{roughness:.2,metalness:.3}),8,0,.05,0,EVT);
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(6,7,10),mat('#8a8478'),s*17,3.5,0,EVT,false));
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(2,7,3),mat('#7a746a'),s*7,3.5,0,EVT,false));
const DEK=[[-10.5,7],[0,14],[10.5,7]].map(([x,w2],i)=>{const g=new THREE.Group();g.position.set(x,7,0);EVT.add(g);mesh(new THREE.BoxGeometry(w2,.8,7),mat('#9a948a'),0,0,0,g);
  [-1,1].forEach(s=>mesh(new THREE.BoxGeometry(w2,.9,.25),mat('#c8c2b4'),0,.85,s*3.3,g,false));if(i===1){const m=mesh(new THREE.BoxGeometry(4,1.6,2.2),mat('#2a6ab0'),-2,1.2,1.4,g,false);mesh(new THREE.BoxGeometry(2.4,1.0,2),mat('#aac8e0'),-2.2,2.4,1.4,g,false);}
  g.userData={x,i};return g;});
function jembatan(q){DEK.forEach((g,i)=>{const d=g.userData;g.position.set(d.x,7,0);g.rotation.set(0,0,0);if(i===1){const k=ease(cl(q));g.position.y=7-8.5*k;g.rotation.z=.35*k;g.rotation.x=.12*k;}
  else{const k=ease(cl(q*1.4-.3));g.rotation.z=(i?1:-1)*-.25*k;g.position.y=7-1.2*k;g.position.x=d.x+(i?-1:1)*k*.8;}});}
/* rumah sakit */
const RSAKIT=new THREE.Group();RSAKIT.position.set(90,0,-6);EVT.add(RSAKIT);mesh(kotakUV(26,14,12,6),new THREE.MeshStandardMaterial({map:tGedung,color:C('#f0f0ea'),roughness:.8}),0,7,0,RSAKIT,false);
mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({map:kanvasTeks(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#d0201a';g.fillRect(48,16,32,96);g.fillRect(16,48,96,32);}),toneMapped:false}),0,11.2,6.02,RSAKIT,false);
mesh(new THREE.PlaneGeometry(10,1.6),new THREE.MeshBasicMaterial({map:papan('HOSPITAL',640,100,'#ffffff','#d0201a',74),toneMapped:false}),0,14.9,6.02,RSAKIT,false);
const API=Array.from({length:14},(_,i)=>{const o=mesh(new THREE.ConeGeometry(.9+hash(i*3)*.9,3+hash(i*5)*3,8),BASIC(i%3?'#ff7a1a':'#ffd23a'),(hash(i*1.7)-.5)*22,14.5+hash(i*2.3)*1.5,(hash(i*4.1)-.5)*8,RSAKIT,false);
  o.material.transparent=true;o.material.opacity=.9;o.userData.y=o.position.y;return o;});
[[-7,4.5],[4,4.5],[8,8.5],[-3,8.5]].forEach(([x,y],i)=>API.push(Object.assign(mesh(new THREE.ConeGeometry(1,2.6,8),BASIC('#ff8a2a'),x,y+1.2,6.3,RSAKIT,false),{userData:{y:y+1.2}})));
const ASAP=Array.from({length:10},(_,i)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({color:C('#2a2624'),transparent:true,opacity:.55,depthWrite:false,roughness:1}));
  o.userData={x:(hash(i*2.2)-.5)*18,s:3+hash(i*3.7)*3,f:hash(i*5.3)};RSAKIT.add(o);return o;});
const LAPI=new THREE.PointLight(C('#ff7a2a'),2.2,60,1.3);LAPI.position.set(0,12,12);RSAKIT.add(LAPI);
function apiRS(t){API.forEach((o,i)=>{const s=.8+.3*Math.sin(t*9+i*1.7);o.scale.set(s,s*(1+.25*Math.sin(t*13+i)),s);o.position.y=o.userData.y+.15*Math.sin(t*11+i);});
  ASAP.forEach((o,i)=>{const d=o.userData,f=(t*.18+d.f)%1;o.position.set(d.x+2*f,16+f*20,-1+f*3);o.scale.setScalar(d.s*(.6+f));o.material.opacity=.55*(1-f);});LAPI.intensity=2+.5*Math.sin(t*17);}
/* rel + kereta */
bidang(160,10,MD(tAspal,{color:C('#6a6258')}),6,180,.03,0,EVT);[-1.3,1.3].forEach(z=>mesh(new THREE.BoxGeometry(160,.25,.25),mat('#9a9a9a',{metalness:.8}),180,.3,z,EVT,false));
for(let x=100;x<260;x+=2)mesh(new THREE.BoxGeometry(.5,.15,3.6),mat('#4a3a2a'),x,.15,0,EVT,false);
const tKereta=tex(128,64,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#2a3a4a';for(let x=10;x<w;x+=30)g.fillRect(x,14,20,20);g.fillStyle='#c8281e';g.fillRect(0,44,w,8);});
const KERETA=[0,1,2].map(i=>{const g=new THREE.Group();EVT.add(g);mesh(kotakUV(11,3.6,3.4,11),new THREE.MeshStandardMaterial({map:tKereta,color:C(i?'#e8e4da':'#f4c040'),roughness:.6}),0,2.4,0,g);
  [-3.5,3.5].forEach(a=>mesh(new THREE.BoxGeometry(1.4,.6,2.6),mat('#2a2a2a'),a,.5,0,g,false));g.userData={i};return g;});
function kereta(q,t){KERETA.forEach((g,i)=>{const x=lerp(150,186,cl(q*1.3))-i*12,k=ease(cl((q-.35-i*.08)/.5));g.position.set(x+ (i?0:k*2),0,k*(i%2?-3:4)*(1+i*.3));g.rotation.set(0,k*(i%2?.5:-.6),0);
    g.rotation.x=(i===0?1.2:.35)*k*(i%2?-1:1);g.position.y=k*(i===0?1.2:.2);});}
const DEBUE=Array.from({length:6},(_,i)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({color:C('#a89880'),transparent:true,opacity:.45,depthWrite:false,roughness:1}));EVT.add(o);o.visible=false;return o;});

/* ---------- TOKOH ---------- */
function headphone(tk){const g=new THREE.Group();g.position.y=.62;tk.L.add(g);const mH=mat('#1a1a1e',{roughness:.5});
  const b=mesh(new THREE.TorusGeometry(.74,.07,6,24,Math.PI),mH,0,0,0,g,false);
  [-1,1].forEach(s=>{const c=mesh(new THREE.CylinderGeometry(.32,.32,.24,16),mH,s*.72,-.05,0,g,false);c.rotation.z=Math.PI/2;});return g;}
const ELIAS=tokoh({baju:BTK('#7a5a3a','panjang'),celana:'#3a3a3a',kulit:'#e2b07e',rambut:['klimis','#3a2a1a',90]});headphone(ELIAS);
const ELIAS_TUA=tokoh({baju:BTK('#4a3e34','panjang'),celana:'#2a2a2a',kulit:'#d8a874',rambut:['uban','#cfcfcf',90],kumis:'#bdbdbd'});headphone(ELIAS_TUA);
const PENELEPON=tokoh({baju:BTK('#5a5a4a','panjang'),celana:'#3a342a',kulit:'#c99063',rambut:['acak','#2a1e16',91],kumis:'#2a1e16'});
const GAGANG=mesh(new THREE.BoxGeometry(.32,1.1,.36),mat('#1a1a1a'),0,-.2,.15,PENELEPON.lengan[1].tangan,false);
const PENGUNGSI=[[BTK('#7a4a4a','panjang'),'panjang','#3a2414','#efc595'],[BTK('#4a5a6a','panjang'),'uban','#d0d0d0','#c99063'],[BTK('#6a6a3a','pendek'),'pendek','#1a1512','#e2b07e']]
  .map(([b,g,w,k],i)=>tokoh({baju:b,celana:'#3a3a3a',kulit:k,rambut:[g,w,92+i]}));
const PEJABAT=[0,1].map(i=>tokoh({baju:BTK(['#2a2e36','#3a3e46'][i],'panjang','kemeja'),celana:'#1e2026',kulit:['#efc595','#c99063'][i],rambut:[['klimis','pendek'][i],['#1a1512','#2a2a2a'][i],95+i]}));
const SURAT_T=mesh(new THREE.PlaneGeometry(.9,1.2),new THREE.MeshStandardMaterial({map:tSurat,roughness:.9,side:THREE.DoubleSide}),0,-.35,.55,PEJABAT[0].lengan[1].tangan,false);SURAT_T.rotation.x=-.2;
const WARGA=[[BJ.kotakMerah,'panjang','#4a2a1a'],[BTK('#c86a2a','pendek'),'uban','#d8d8d8'],[BJ.batikBiru,'pendek','#1a1512'],[BTK('#3f7a4a','panjang'),'panjang','#2b1b10'],[BJ.garisMerah,'klimis','#2a1e16']]
  .map(([b,g,w],i)=>tokoh({baju:b,celana:['#2b2f45','#3a3a3a','#4a3b2a'][i%3],kulit:['#efc595','#c99063','#e2b07e','#8a5a3a'][i%4],rambut:[g,w,80+i]}));
const tLayarHP=kanvasTeks(64,128,(g,w,h)=>{g.fillStyle='#cfe4ff';g.fillRect(0,0,w,h);g.fillStyle='#2c3440';g.fillRect(6,20,44,12);g.fillRect(6,40,36,12);g.fillRect(6,60,48,12);});
const HPW=[...WARGA,ROWAN].map(tk=>{const g=new THREE.Group();tk.lengan[0].tangan.add(g);g.position.set(0,-.1,.35);g.rotation.x=-1.0;mesh(new THREE.BoxGeometry(.5,.06,.95),mat('#15171b'),0,0,0,g,false);
  mesh(new THREE.PlaneGeometry(.44,.86),new THREE.MeshBasicMaterial({map:tLayarHP,toneMapped:false}),0,.04,0,g,false).rotation.x=-Math.PI/2;g.visible=false;tk.hp=g;return g;});
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));

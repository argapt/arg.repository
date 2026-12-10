/* ================= THE NEXT RECIPIENT · DUNIA: bangsal enam pasien (malam / kenangan), ruang arsip, lorong bawah tanah, ruang mesin Dr. Adrian,
   gedung rumah sakit (luar). Rowan = narator sekaligus salah satu dari enam pasien ================= */
MODE.rs={l:['#03060a','#0a1418'],kb:'#060a0c',hs:'#7aa0b0',hg:'#10161a',hi:.5,sc:'#a8d0e0',si:.2,ar:[-6,16,10],ex:1.05};MODE.rs.tex=texLangit('#03060a','#0a1418',false);
MODE.arsip={l:['#060504','#120e0a'],kb:'#080604',hs:'#a89880',hg:'#1a1410',hi:.42,sc:'#ffd29a',si:.2,ar:[-6,16,10],ex:1.05};MODE.arsip.tex=texLangit('#060504','#120e0a',false);
MODE.bawah={l:['#020403','#08100c'],kb:'#040806',hs:'#7aa890',hg:'#0a100c',hi:.4,sc:'#9affc8',si:.15,ar:[-6,16,10],ex:1.1};MODE.bawah.tex=texLangit('#020403','#08100c',false);
MODE.kenang={l:['#5a4a38','#c8b08a'],kb:'#8a7a62',hs:'#f4e2c4',hg:'#6a5a46',hi:.75,sc:'#ffe2b0',si:.6,ar:[-8,16,14],ex:1};MODE.kenang.tex=texLangit('#5a4a38','#c8b08a',false);
const WB0=[400,.35,0],AB0=[400,.35,300],LB0=[400,.35,600],DB0=[400,.35,900],OB0=[400,.35,1200],KB2=[400,.35,1500];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const WARD=grp(WB0),ARSIP=grp(AB0),LORONG=grp(LB0),RMESIN=grp(DB0),LUAR=grp(OB0),KENANG=grp(KB2);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KW=KB(WB0),KA=KB(AB0),KL=KB(LB0),KD=KB(DB0),KO=KB(OB0),KK=KB(KB2);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const papan=(teks,w=512,h=320,bg='#f6f3ea',fg='#1b1b1f',fs=78)=>kanvasTeks(w,h,(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle=fg;g.lineWidth=10;g.strokeRect(8,8,W2-16,H2-16);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=teks.split('\n');g.font=`900 ${fs}px Arimo,Arial,sans-serif`;L.forEach((s,i)=>g.fillText(s,W2/2,H2/2+(i-(L.length-1)/2)*fs*1.08));});
function kotakUV(w,h,d,s){const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,F=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*F[f][0]/s,uv.getY(i)*F[f][1]/s);}return g;}
const tBeton2=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(40,40,40,${(.03+hash(i*2.7)*.07).toFixed(3)})`;g.fillRect(hash(i*5.3)*w,hash(i*1.7)*h,3+hash(i)*5,3);}
  g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,w,2);g.fillRect(0,0,2,h);});
const tUbin=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.14)';g.fillRect(0,0,w,3);g.fillRect(0,0,3,h);g.fillStyle='rgba(0,0,0,.05)';g.fillRect(64,64,64,64);g.fillRect(0,0,64,64);});
const tGedung=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#3d5674';[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y])=>g.fillRect(x,y,40,40));});
const BTK=(w1,l,kerah)=>Object.assign({j:'polos',w1,lengan:l},kerah?{kerah}:{});
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const pada=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const W3=pada(WB0),A3=pada(AB0),L3=pada(LB0),D3=pada(DB0),O3=pada(OB0),K3=pada(KB2);

/* ---------- kertas berteks (dipakai untuk sisipan dekat) ---------- */
const garis=(g,x,y,n,w,dy=26)=>{g.fillStyle='rgba(30,30,40,.45)';for(let k=0;k<n;k++)g.fillRect(x,y+k*dy,w-((k*41)%90),7);};
function wajahFoto(g,x,y,s,rambutW,tua){g.fillStyle=tua?'#cdb8a0':'#e2b07e';g.fillRect(x-s/2,y-s/2,s,s);g.fillStyle=rambutW;g.fillRect(x-s/2,y-s/2,s,s*.22);
  g.fillStyle='#1b1b1f';[-1,1].forEach(k=>{g.beginPath();g.arc(x+k*s*.2,y-s*.02,s*.06,0,7);g.fill();});g.fillRect(x-s*.16,y+s*.24,s*.32,s*.04);
  g.fillStyle='#f4f4f0';g.fillRect(x-s/2,y+s*.42,s,s*.08);}
/* koran: Dr. Adrian wafat 2014 + "miracle treatment" */
const tKoran=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#ece4d0';g.fillRect(0,0,w,h);g.fillStyle='#1b1b1f';g.textAlign='center';g.font='900 46px Georgia,serif';g.fillText('THE CITY DAILY',w/2,70);
  g.fillRect(40,90,w-80,4);g.font='700 22px Georgia,serif';g.fillText('MARCH 3, 2014',w/2,122);
  g.font='900 74px Georgia,serif';g.fillText('DR. ADRIAN',w/2,220);g.fillText('DIES AT 41',w/2,300);
  g.fillStyle='#6a6050';g.fillRect(70,340,280,330);g.fillStyle='#cfc4ae';g.fillRect(84,354,252,302);wajahFoto(g,210,480,190,'#3a2a1a');
  g.textAlign='left';g.fillStyle='#1b1b1f';g.font='900 34px Georgia,serif';g.fillText('Father of the',380,380);g.fillText('"Miracle',380,424);g.fillText('Treatment"',380,468);garis(g,380,510,6,330);
  g.fillRect(40,700,w-80,3);g.font='900 40px Georgia,serif';g.textAlign='center';g.fillText('Hospital mourns its pioneer',w/2,760);garis(g,70,800,8,620,24);});
/* rekam medis pasien: TERMINAL, lalu dicap RECOVERED */
const tRekam=cap=>kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,w,h);g.fillStyle='#2a5a8a';g.fillRect(0,0,w,110);g.fillStyle='#fff';g.font='900 46px Arimo,Arial';g.textAlign='center';
  g.fillText('PATIENT RECORD',w/2,72);g.fillStyle='#1b1b1f';g.textAlign='left';g.font='800 32px Arimo,Arial';
  [['NAME','R. — WARD 6'],['ADMITTED','2014'],['PHYSICIAN','DR. ADRIAN']].forEach(([a,b],i)=>{g.fillText(a+':',50,190+i*60);g.fillText(b,330,190+i*60);});
  g.font='900 40px Arimo,Arial';g.fillText('DIAGNOSIS:',50,420);g.fillStyle='#c81a14';g.font='900 78px Arimo,Arial';g.fillText('TERMINAL',50,510);
  garis(g,50,570,7,640,30);
  if(cap){g.save();g.translate(w/2+20,800);g.rotate(-.2);g.strokeStyle='rgba(20,140,60,.92)';g.lineWidth=12;g.strokeRect(-300,-80,600,160);g.fillStyle='rgba(20,140,60,.92)';
    g.font='900 96px Arimo,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('RECOVERED',0,6);g.restore();}});
const T_REK=tRekam(false),T_REK2=tRekam(true);
/* enam map pasien terbuka di meja: semuanya "TREATED BY DR. ADRIAN" */
const tEnam=kanvasTeks(1024,768,(g,w,h)=>{g.fillStyle='#3a2a1e';g.fillRect(0,0,w,h);
  for(let i=0;i<6;i++){const x=40+(i%3)*325,y=40+Math.floor(i/3)*360;g.save();g.translate(x+150,y+160);g.rotate((hash(i*3.3)-.5)*.12);g.fillStyle='#d8b86a';g.fillRect(-150,-165,300,330);
    g.fillStyle='#f6f4ee';g.fillRect(-135,-150,270,300);wajahFoto(g,-70,-75,90,['#ccc','#2a1e16','#3a2414','#ee7413','#1a1512','#5a3a22'][i],i===0);
    g.fillStyle='#1b1b1f';g.font='800 22px Arimo,Arial';g.textAlign='left';g.fillText('PATIENT '+(i+1),-10,-95);g.font='900 20px Arimo,Arial';g.fillStyle='#c81a14';g.fillText('TREATED BY',-120,40);g.fillText('DR. ADRIAN',-120,66);
    garis(g,-120,92,3,240,20);g.restore();}});
/* surat keterangan kematian: DECEASED */
const tMati=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#f2eee2';g.fillRect(0,0,w,h);g.strokeStyle='#3a3a3a';g.lineWidth=8;g.strokeRect(24,24,w-48,h-48);g.fillStyle='#1b1b1f';g.textAlign='center';
  g.font='900 50px Georgia,serif';g.fillText('CERTIFICATE',w/2,130);g.fillText('OF DEATH',w/2,190);g.font='800 34px Georgia,serif';g.fillText('DR. ADRIAN',w/2,290);g.font='700 28px Georgia,serif';g.fillText('MARCH 2, 2014',w/2,340);
  garis(g,90,400,8,590,30);g.save();g.translate(w/2,800);g.rotate(-.12);g.strokeStyle='rgba(190,20,20,.92)';g.lineWidth=12;g.strokeRect(-260,-75,520,150);g.fillStyle='rgba(190,20,20,.92)';
  g.font='900 92px Arimo,Arial';g.textBaseline='middle';g.fillText('DECEASED',0,6);g.restore();});
/* kartu identitas Dr. Adrian */
const tKartu=kanvasTeks(640,400,(g,w,h)=>{g.fillStyle='#f4f6f8';g.fillRect(0,0,w,h);g.fillStyle='#2a5a8a';g.fillRect(0,0,w,80);g.fillStyle='#fff';g.font='900 38px Arimo,Arial';g.textAlign='center';g.fillText('MERCY HILL HOSPITAL',w/2,54);
  wajahFoto(g,150,230,190,'#3a2a1a');g.fillStyle='#1b1b1f';g.textAlign='left';g.font='900 54px Arimo,Arial';g.fillText('DR. ADRIAN',280,200);g.font='700 28px Arimo,Arial';g.fillText('CHIEF PHYSICIAN',282,250);
  g.fillStyle='#c81a14';g.font='900 26px Arimo,Arial';g.fillText('ID 0001',282,300);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,h-30,w,30);});
/* catatan pesan di papan klip Mara */
const tPesan=kanvasTeks(512,680,(g,w,h)=>{g.fillStyle='#fbf8ee';g.fillRect(0,0,w,h);g.strokeStyle='rgba(80,120,200,.35)';g.lineWidth=2;for(let y=110;y<h;y+=46){g.beginPath();g.moveTo(20,y);g.lineTo(w-20,y);g.stroke();}
  g.fillStyle='#1b2a5a';g.font='italic 700 44px "Segoe Print","Comic Sans MS",cursive';g.textAlign='left';g.fillText('Night shift',40,80);g.font='italic 700 38px "Segoe Print","Comic Sans MS",cursive';
  ['Bed 1: "tell','Dr. Adrian..."','Bed 3: "tell','Dr. Adrian..."','Bed 5: "tell','Dr. Adrian..."'].forEach((s,i)=>g.fillText(s,40,150+i*82));
  g.strokeStyle='#c81a14';g.lineWidth=5;g.beginPath();g.ellipse(250,600,190,50,-.05,0,7);g.stroke();g.fillStyle='#c81a14';g.font='900 44px Arimo,Arial';g.textAlign='center';g.fillText('WHO IS HE?',250,616);});
/* layar monitor jantung */
const tEKG=(warna,datar)=>kanvasTeks(256,160,(g,w,h)=>{g.fillStyle='#03100a';g.fillRect(0,0,w,h);g.strokeStyle='rgba(60,120,90,.35)';g.lineWidth=1;for(let x=0;x<w;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}
  g.strokeStyle=warna;g.lineWidth=4;g.beginPath();g.moveTo(0,90);if(datar)g.lineTo(w,90);else for(let k=0;k<3;k++){const x=k*86;g.lineTo(x+30,90);g.lineTo(x+38,70);g.lineTo(x+44,120);g.lineTo(x+52,30);g.lineTo(x+60,100);g.lineTo(x+66,90);}
  g.lineTo(w,90);g.stroke();g.fillStyle=warna;g.font='900 30px Arimo,Arial';g.fillText(datar?'--':'72',w-60,36);});
const M_EKG=new THREE.MeshBasicMaterial({map:tEKG('#4aff8a'),toneMapped:false}),M_EKGM=new THREE.MeshBasicMaterial({map:tEKG('#ff4a3a'),toneMapped:false});
function monitorEKG(par,x,y,z,ry,m=M_EKG){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;par.add(g);mesh(new THREE.BoxGeometry(1.6,1.1,.5),mat('#d8dcdc',{roughness:.5}),0,0,0,g,false);
  mesh(new THREE.PlaneGeometry(1.36,.86),m,0,0,.26,g,false);const blip=mesh(new THREE.PlaneGeometry(.06,.86),BASIC('#eaffef'),0,0,.27,g,false);g.userData.blip=blip;return g;}
function ekg(g,t,s=0){g.userData.blip.position.x=-.66+1.32*(((t*.45+s)%1+1)%1);}

/* ---------- 1 · BANGSAL ENAM PASIEN (x -14..14, z -10..+18, tinggi 9.5): ranjang kiri x -13..-7, kanan x 7..13, z -6 / -.5 / 5 ---------- */
const KASUR=2.2,ZB=[-6,-.5,5];
function bangsal(par,kenang){const R={MON:[]};
  bidang(28,30,MD(tUbin,{color:C(kenang?'#d8d0c0':'#8a9a9a')}),2.5,0,0,4,par);mesh(new THREE.BoxGeometry(28,.3,30),mat(kenang?'#f0ece4':'#9aa6a6'),0,9.65,4,par,false);
  const mD=mat(kenang?'#e8e0cc':'#6a8a8a',{roughness:.9});[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9.5,30),mD,s*14,4.75,4,par,false));
  /* dinding belakang dengan dua jendela malam */
  {const Z=-10,bx=(a,b,c,d)=>mesh(new THREE.BoxGeometry(b-a,d-c,.3),mD,(a+b)/2,(c+d)/2,Z,par,false);bx(-14,-6,0,9.5);bx(-2,2,0,9.5);bx(6,14,0,9.5);bx(-6,-2,0,3.4);bx(-6,-2,7.6,9.5);bx(2,6,0,3.4);bx(2,6,7.6,9.5);
    const tJ=kanvasTeks(256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);if(kenang){gr.addColorStop(0,'#bcd4e8');gr.addColorStop(1,'#f4e6c8');}else{gr.addColorStop(0,'#02040c');gr.addColorStop(1,'#14203a');}g.fillStyle=gr;g.fillRect(0,0,w,h);
      if(!kenang){g.fillStyle='#e8ecf4';g.beginPath();g.arc(180,60,22,0,7);g.fill();for(let i=0;i<30;i++){g.fillStyle='rgba(255,255,255,.6)';g.fillRect(hash(i)*w,hash(i*3)*h*.6,2,2);}}});
    [-4,4].forEach(x=>{mesh(new THREE.PlaneGeometry(4,4.2),new THREE.MeshBasicMaterial({map:tJ,toneMapped:false}),x,5.5,-10.2,par,false);mesh(new THREE.BoxGeometry(.12,4.2,.3),mat('#e8e8e4'),x,5.5,-10,par,false);});}
  /* tirai pemisah antar-ranjang + ranjang */
  const mRan=mat('#c8ccd0',{metalness:.5,roughness:.4}),mKas=mat(kenang?'#f4f0e6':'#e4ecee',{roughness:.95}),mSel=mat(kenang?'#c8b8a0':'#7aa0b8',{roughness:1});
  [-1,1].forEach(s=>ZB.forEach((z,k)=>{const x=s*10;
    mesh(new THREE.BoxGeometry(6,.3,2.6),mRan,x,1.6,z,par,false);[-2.8,2.8].forEach(a=>[-1.15,1.15].forEach(b=>mesh(new THREE.CylinderGeometry(.08,.08,1.6,6),mRan,x+a,.8,z+b,par,false)));
    mesh(new THREE.BoxGeometry(6,.45,2.5),mKas,x,1.98,z,par,false);mesh(new THREE.BoxGeometry(.18,2.6,2.6),mRan,s*13,2.5,z,par,false);
    mesh(new THREE.BoxGeometry(1.4,.45,1.8),mat('#ffffff',{roughness:1}),s*12.2,2.45,z,par,false);                       // bantal
    R['SEL'+(s<0?'L':'R')+k]=mesh(new THREE.BoxGeometry(2.6,.72,2.62),mSel,s*8.5,2.95,z,par,false);                   // selimut (menutup kaki)
    if(!kenang)R.MON.push(monitorEKG(par,s*13.2,5.2,z+1.8,s<0?Math.PI/2:-Math.PI/2));
    if(k<2){const tr=mesh(new THREE.BoxGeometry(2.8,6.6,.08),mat(kenang?'#d8e4dc':'#7a9a92',{roughness:1,transparent:true,opacity:.6}),s*12.4,4.6,z+2.75,par,false);}
    /* nomor ranjang di dinding */
    mesh(new THREE.PlaneGeometry(1,.7),new THREE.MeshBasicMaterial({map:papan(String(s<0?1+k*2:2+k*2),128,90,'#2a5a8a','#ffffff',60),toneMapped:false}),s*13.83,6.8,z,par,false).rotation.y=s<0?Math.PI/2:-Math.PI/2;}));
  /* lampu malam: lampu langit-langit redup + lampu tiap ranjang */
  R.L1=new THREE.PointLight(C(kenang?'#fff2da':'#9ad0e0'),kenang?1.6:.9,40,1.3);R.L1.position.set(0,8.6,2);par.add(R.L1);
  R.L2=new THREE.PointLight(C(kenang?'#fff2da':'#7ab0c8'),kenang?1.0:.55,34,1.3);R.L2.position.set(0,8.6,-6);par.add(R.L2);
  if(!kenang){R.LB=[-1,1].map(s=>{const l=new THREE.PointLight(C('#ffd8a0'),.55,16,1.6);l.position.set(s*9,6.2,0);par.add(l);return l;});}
  return R;}
const BG=bangsal(WARD,false),BKX=bangsal(KENANG,true);
/* troli obat dan papan klip */
mesh(new THREE.BoxGeometry(2,2.6,1.4),mat('#d8dcdc',{metalness:.3}),3.6,1.3,-8.4,WARD,false);
const KLIP=new THREE.Group();const KLIPK=new THREE.Group();
[KLIP,KLIPK].forEach(g=>{mesh(new THREE.BoxGeometry(.9,1.2,.06),mat('#8a6a4a'),0,0,0,g,false);mesh(new THREE.PlaneGeometry(.8,1.06),new THREE.MeshStandardMaterial({map:tPesan,roughness:.9}),0,-.04,.035,g,false);});
const PESANBESAR=mesh(new THREE.PlaneGeometry(2.4,3.2),new THREE.MeshStandardMaterial({map:tPesan,roughness:.9}),0,4,-9.8,WARD,false);PESANBESAR.visible=false;

/* ---------- 2 · RUANG ARSIP (x -10..10, z -8..+14): rak map, meja + lampu, kertas yang dibaca Mara ---------- */
bidang(20,22,MD(tPapan,{color:C('#4a3a2e')}),3,0,0,3,ARSIP);mesh(new THREE.BoxGeometry(20,.3,22),mat('#2a2622'),0,9.65,3,ARSIP,false);
{const mA=mat('#5a5448',{roughness:.95});[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.3,9.5,22),mA,s*10,4.75,3,ARSIP,false));mesh(new THREE.BoxGeometry(20,9.5,.3),mA,0,4.75,-8,ARSIP,false);
  const mRak=mat('#6a6e74',{metalness:.4,roughness:.6});[-6.5,-1.5,3.5].forEach(x=>{mesh(new THREE.BoxGeometry(4.4,8.6,1.6),mRak,x,4.3,-7,ARSIP,false);
    for(let r=0;r<5;r++)for(let k=0;k<9;k++){const c=['#d8b86a','#c8a45a','#e0c47a','#a88a4a'][(r*3+k)&3];mesh(new THREE.BoxGeometry(.4,1.3,1.2),mat(c),x-1.9+k*.47,1.0+r*1.65,-6.6,ARSIP,false);}});
  mesh(new THREE.PlaneGeometry(2.6,.6),new THREE.MeshBasicMaterial({map:papan('RECORDS 2014',512,118,'#e8dcc0','#3a2a1a',64),toneMapped:false}),-1.5,8.9,-6.15,ARSIP,false);}
const mMejaA=MD(tKayu,{color:C('#5a3a24')});mesh(new THREE.BoxGeometry(7,.25,3.2),mMejaA,0,2.6,-1.6,ARSIP);mesh(new THREE.BoxGeometry(7,2.5,.15),mMejaA,0,1.25,-3.1,ARSIP,false);
[-1,1].forEach(s=>mesh(new THREE.BoxGeometry(.15,2.5,3),mMejaA,s*3.4,1.25,-1.6,ARSIP,false));
/* kursi Mara (menghadap -z, membelakangi kamera? tidak: Mara duduk di sisi belakang meja, menghadap +z) */
mesh(new THREE.BoxGeometry(2,.25,2),mat('#2a2a2e'),0,1.4,-4.2,ARSIP,false);mesh(new THREE.BoxGeometry(2,3,.25),mat('#2a2a2e'),0,3,-5.25,ARSIP,false);
/* kertas di meja: koran (kiri), rekam medis (tengah), enam map (kanan) */
const KERTAS_A=[[tKoran,-2.1,1.3,1.73,.12],[T_REK,.1,1.3,1.73,-.05],[tEnam,2.3,1.9,1.42,.08]].map(([tx,x,w,h,r])=>{const o=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tx,roughness:.9}),x,2.74,-1.2,ARSIP,false);o.rotation.x=-Math.PI/2;o.rotation.z=r;return o;});
/* sisipan dekat: kertas besar menempel di bidang khusus (x 0, z 12) agar terbaca */
const SISIP=mesh(new THREE.PlaneGeometry(6,8),new THREE.MeshStandardMaterial({map:tKoran,roughness:.9}),0,5,13,ARSIP,false);SISIP.rotation.y=Math.PI;
mesh(new THREE.PlaneGeometry(12,12),mat('#2a1e14'),0,5,13.2,ARSIP,false).rotation.y=Math.PI;
const LAMPA=new THREE.PointLight(C('#ffcf8a'),1.4,24,1.4);LAMPA.position.set(-2.6,5,0);ARSIP.add(LAMPA);
const LSISIP=new THREE.PointLight(C('#ffe0b0'),1.2,14,1.2);LSISIP.position.set(0,6,8);ARSIP.add(LSISIP);
mesh(new THREE.CylinderGeometry(.3,.35,.1,14),mat('#222'),-2.8,2.78,-2.4,ARSIP,false);mesh(new THREE.CylinderGeometry(.05,.05,1.5,6),mat('#222'),-2.8,3.5,-2.4,ARSIP,false);
mesh(new THREE.ConeGeometry(.5,.6,14,1,true),mat('#2a5a3a',{side:THREE.DoubleSide}),-2.6,4.2,-2.1,ARSIP,false).rotation.x=.6;

/* ---------- 3 · LORONG RMESIN TANAH (x -5..5, z -24..+14): pipa, lampu berkedip, pintu RESTRICTED di z -22 ---------- */
bidang(10,40,MD(tBeton2,{color:C('#5a5e5a')}),3,0,0,-5,LORONG);mesh(new THREE.BoxGeometry(10,.3,40),mat('#3a3c3a'),0,8.65,-5,LORONG,false);
{const mL=new THREE.MeshStandardMaterial({map:tBeton2,color:C('#6a7068'),roughness:1});[-1,1].forEach(s=>mesh(kotakUV(.3,8.5,40,2.5),mL,s*5,4.25,-5,LORONG,false));
  const bx=(a,b,c,d)=>mesh(kotakUV(b-a,d-c,.3,2.5),mL,(a+b)/2,(c+d)/2,-24,LORONG,false);bx(-5,-2,0,8.5);bx(2,5,0,8.5);bx(-2,2,6.4,8.5);
  [-1,1].forEach(s=>[7.6,6.9].forEach((y,i)=>{const p=mesh(new THREE.CylinderGeometry(.2+i*.08,.2+i*.08,40,10),mat(i?'#5a4a3a':'#6a7278',{metalness:.5}),s*4.4,y,-5,LORONG,false);p.rotation.x=Math.PI/2;}));
  mesh(new THREE.PlaneGeometry(3.8,1.3),new THREE.MeshBasicMaterial({map:papan('RESTRICTED\nAUTHORIZED ONLY',512,176,'#d8b020','#1b1b1f',54),toneMapped:false}),0,7.3,-23.82,LORONG,false);
  mesh(new THREE.PlaneGeometry(1.6,1),new THREE.MeshBasicMaterial({map:papan('B2',256,160,'#2a2a2a','#e8e8e8',90),toneMapped:false}),-4.83,5.6,-12,LORONG,false).rotation.y=Math.PI/2;}
const PINTU=new THREE.Group();PINTU.position.set(-2,0,-24);LORONG.add(PINTU);mesh(new THREE.BoxGeometry(4,6.4,.3),mat('#6a7a80',{metalness:.6,roughness:.4}),2,3.2,0,PINTU);
mesh(new THREE.PlaneGeometry(1.2,.6),BASIC('#1a1a1a'),2,4.9,.16,PINTU,false);mesh(new THREE.BoxGeometry(.2,.8,.2),mat('#bbb',{metalness:.8}),3.5,3.1,.25,PINTU,false);
const KEYPAD=mesh(new THREE.BoxGeometry(.5,.8,.15),mat('#222'),2.8,3.4,-23.8,LORONG,false);const LKEY=mesh(new THREE.PlaneGeometry(.2,.12),BASIC('#ff2a1a'),2.8,3.65,-23.72,LORONG,false);
const LORL=[-2,-10,-18].map((z,i)=>{const o=mesh(new THREE.BoxGeometry(1.8,.15,.6),BASIC('#d8f0e0'),0,8.4,z,LORONG,false);const l=new THREE.PointLight(C('#c8f0d8'),.9,18,1.5);l.position.set(0,7.6,z);LORONG.add(l);return {o,l};});
const LBALIK=new THREE.PointLight(C('#6aff9a'),0,20,1.3);LBALIK.position.set(0,3.4,-27);LORONG.add(LBALIK);
function kedip(t){LORL.forEach((L,i)=>{const on=i===1?(Math.sin(t*23)+Math.sin(t*7.3)>-.3?1:.1):1;L.l.intensity=.9*on;L.o.material.color.setScalar(on>.5?1:.25);});}

/* ---------- 4 · RUANG MESIN (x -12..12, z -12..+16): Dr. Adrian di ranjang miring tengah (x 0, z -3), puluhan mesin, pengeras suara, ranjang kosong kedua ---------- */
bidang(24,28,MD(tUbin,{color:C('#4a5652')}),2.5,0,0,2,RMESIN);mesh(new THREE.BoxGeometry(24,.3,28),mat('#2a302e'),0,9.65,2,RMESIN,false);
{const mB=new THREE.MeshStandardMaterial({map:tBeton2,color:C('#4a5450'),roughness:1});[-1,1].forEach(s=>mesh(kotakUV(.3,9.5,28,2.5),mB,s*12,4.75,2,RMESIN,false));mesh(kotakUV(24,9.5,.3,2.5),mB,0,4.75,-12,RMESIN,false);}
/* ranjang miring (sandaran 35°) */
const RANJ=new THREE.Group();RANJ.position.set(0,0,-3);RMESIN.add(RANJ);const mR2=mat('#9aa4a8',{metalness:.5,roughness:.4});
mesh(new THREE.BoxGeometry(2.8,.3,6.2),mR2,0,1.6,.6,RANJ,false);[-1.2,1.2].forEach(a=>[-2.2,3.2].forEach(b=>mesh(new THREE.CylinderGeometry(.08,.08,1.6,6),mR2,a,.8,b,RANJ,false)));
mesh(new THREE.BoxGeometry(2.6,.4,3.6),mat('#c8d0cc',{roughness:1}),0,1.95,1.9,RANJ,false);
const SANDAR=mesh(new THREE.BoxGeometry(2.6,.4,3.2),mat('#c8d0cc',{roughness:1}),0,3.0,-1.3,RANJ,false);SANDAR.rotation.x=.62;
/* puluhan mesin melingkar */
const MESIN=[];const tLayarM=i=>kanvasTeks(128,96,(g,w,h)=>{g.fillStyle='#021008';g.fillRect(0,0,w,h);g.strokeStyle=['#4aff8a','#ffcf3a','#4ad0ff','#ff5a4a'][i%4];g.lineWidth=3;g.beginPath();
  for(let x=0;x<w;x+=4)g.lineTo(x,h/2+Math.sin(x*.15+i)*h*.25*(i%3?1:.3)+(hash(x+i)-.5)*8);g.stroke();});
for(let i=0;i<22;i++){const sisi=i%2?1:-1,k=Math.floor(i/2),x=sisi*(4.2+(k%3)*2.3),z=-10+Math.floor(k/3)*3.6;if(z>8)continue;
  const tg=3+hash(i*3.3)*3.5,g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=sisi<0?.5+hash(i)*.3:-.5-hash(i)*.3;RMESIN.add(g);
  mesh(new THREE.BoxGeometry(1.8,tg,1.4),mat(['#c8ccd0','#9aa0a4','#d8dcd4'][i%3],{metalness:.3,roughness:.5}),0,tg/2,0,g,false);
  mesh(new THREE.PlaneGeometry(1.4,1.0),new THREE.MeshBasicMaterial({map:tLayarM(i),toneMapped:false}),0,tg-.8,.71,g,false);
  const lp=mesh(new THREE.SphereGeometry(.09,8,6),BASIC(i%3?'#ff3a2a':'#4aff8a'),.6,tg-1.7,.72,g,false);MESIN.push({g,lp,i});}
/* selang dari mesin ke tubuh Adrian (kurva tabung) + denyut cahaya di dalamnya */
const SELANG=[];const mSel=mat('#d8e4e0',{roughness:.3,transparent:true,opacity:.75});
for(let i=0;i<12;i++){const a=Math.PI*(1.05+.9*i/11),r=6+hash(i*2.1)*2,p0=new THREE.Vector3(Math.cos(a)*r,2.5+hash(i*1.3)*3,-3+Math.sin(a)*r*.9),sx=i<6?-1:1,p2=new THREE.Vector3(sx*(1.0+hash(i*4.4)*.4),2.8+hash(i*5.1)*.8,-3.6+hash(i*6.7)*2.6);
  const p1=p0.clone().lerp(p2,.5);p1.y=6.4+hash(i*7.7)*1.2;p1.z-=2.5;p1.x+=sx*1.5;const kv=new THREE.QuadraticBezierCurve3(p0,p1,p2);mesh(new THREE.TubeGeometry(kv,24,.07,6,false),mSel,0,0,0,RMESIN,false);
  const den=[0,1,2].map(k=>mesh(new THREE.SphereGeometry(.09,8,6),new THREE.MeshBasicMaterial({color:C('#6a1a8a'),toneMapped:false,transparent:true,opacity:.9}),0,0,0,RMESIN,false));SELANG.push({kv,den,f:hash(i*9.9)});}
function denyut(t,kuat){SELANG.forEach(S=>S.den.forEach((d,k)=>{d.visible=kuat>0;if(!kuat)return;const u=((t*.35+S.f+k/3)%1);d.position.copy(S.kv.getPoint(u));d.scale.setScalar(.7+.6*kuat);
  d.material.color.set(C(kuat>.6?'#8a1a3a':'#5a1a7a'));}));}
/* tiang infus, monitor EKG Adrian, kartu identitas di pagar ranjang, pengeras suara di sudut */
const MONAD=monitorEKG(RMESIN,2.6,5.6,-4.6,-.5);
mesh(new THREE.CylinderGeometry(.05,.05,7,6),mat('#bbb',{metalness:.8}),-2.2,3.5,-3.2,RMESIN,false);mesh(new THREE.BoxGeometry(.6,.9,.2),mat('#e8f4f0',{transparent:true,opacity:.7}),-2.2,6.4,-3.2,RMESIN,false);
const KARTU=mesh(new THREE.PlaneGeometry(1.0,.62),new THREE.MeshStandardMaterial({map:tKartu,roughness:.6}),1.45,2.6,-.4,RMESIN,false);KARTU.rotation.y=Math.PI/2;KARTU.rotation.z=.08;
mesh(new THREE.BoxGeometry(.04,.5,.02),mat('#2a5a8a'),1.45,3.1,-.4,RMESIN,false);
const SPEAKER=new THREE.Group();SPEAKER.position.set(-9.6,8.2,-9.6);SPEAKER.rotation.y=.75;RMESIN.add(SPEAKER);
mesh(new THREE.BoxGeometry(1.6,1.2,.8),mat('#2a2c2e'),0,0,0,SPEAKER,false);const GRIL=mesh(new THREE.PlaneGeometry(1.3,.9),new THREE.MeshStandardMaterial({map:kanvasTeks(128,96,(g,w,h)=>{g.fillStyle='#4a4c4e';g.fillRect(0,0,w,h);
  g.fillStyle='#111';for(let y=8;y<h;y+=12)for(let x=8;x<w;x+=12){g.beginPath();g.arc(x,y,3.5,0,7);g.fill();}}),roughness:.8}),0,0,.41,SPEAKER,false);
const LSPK=mesh(new THREE.SphereGeometry(.1,8,6),BASIC('#ff2a1a'),.6,.45,.42,SPEAKER,false);
/* ranjang kosong kedua (resipien berikutnya) di kanan, sabuk pengikat */
const RANJ2=new THREE.Group();RANJ2.position.set(7.6,0,6);RANJ2.rotation.y=-.35;RMESIN.add(RANJ2);mesh(new THREE.BoxGeometry(2.8,.3,6.2),mR2,0,1.6,0,RANJ2,false);
[-1.2,1.2].forEach(a=>[-2.8,2.8].forEach(b=>mesh(new THREE.CylinderGeometry(.08,.08,1.6,6),mR2,a,.8,b,RANJ2,false)));mesh(new THREE.BoxGeometry(2.6,.4,6),mat('#c8d0cc',{roughness:1}),0,1.95,0,RANJ2,false);
[-1.6,.4,2.2].forEach(z=>mesh(new THREE.BoxGeometry(2.8,.08,.35),mat('#3a2a1e'),0,2.2,z,RANJ2,false));
mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({map:papan('RECIPIENT 02',512,160,'#e8e8e4','#c81a14',64),toneMapped:false}),0,3.0,-3.05,RANJ2,false).rotation.y=Math.PI;
const PAPRES=mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({map:papan('RECIPIENT 02',512,160,'#e8e8e4','#c81a14',64),toneMapped:false}),0,3.2,3.12,RANJ2,false);
mesh(new THREE.BoxGeometry(1.7,.6,.1),mat('#9aa4a8'),0,3.2,3.05,RANJ2,false);
const LMERAH2=new THREE.PointLight(C('#ff2a1a'),0,18,1.4);LMERAH2.position.set(7,7,8);RMESIN.add(LMERAH2);
mesh(new THREE.PlaneGeometry(2,.6),new THREE.MeshBasicMaterial({map:papan('RECIPIENT 01',512,160,'#e8e8e4','#1b1b1f',64),toneMapped:false}),0,2.1,3.82,RANJ,false);
const LBAWAH=new THREE.PointLight(C('#8affc0'),1.0,30,1.3);LBAWAH.position.set(0,8.4,0);RMESIN.add(LBAWAH);
const LWAJ=new THREE.PointLight(C('#d8fff0'),.8,12,1.4);LWAJ.position.set(0,6.6,3);RMESIN.add(LWAJ);
/* asap gelap penyakit: dari pasien ke atas (bangsal) dan masuk ke tubuh Adrian (ruang mesin) */
const ASAPG=Array.from({length:18},(_,i)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:C('#3a0a4a'),transparent:true,opacity:.6,depthWrite:false,toneMapped:false}));o.visible=false;o.userData.f=hash(i*3.7);return o;});
function asapNaik(par,pusat,t,kuat){ASAPG.forEach((o,i)=>{if(o.parent!==par)par.add(o);o.visible=kuat>0;if(!kuat)return;const p=pusat[i%pusat.length],f=(t*.4+o.userData.f)%1;
  o.position.set(p[0]+Math.sin(t+i)*.5*f,p[1]+f*5,p[2]+Math.cos(t*1.3+i)*.4);o.scale.setScalar(.25+.4*f);o.material.opacity=.6*kuat*(1-f);});}
function asapMasuk(t,kuat){ASAPG.forEach((o,i)=>{if(o.parent!==RMESIN)RMESIN.add(o);o.visible=kuat>0;if(!kuat)return;const a=i/18*Math.PI*2,f=(t*.5+o.userData.f)%1,r=lerp(7,.6,f);
  o.position.set(Math.cos(a+t*.2)*r,lerp(6.5,3.6,f),-2.4+Math.sin(a+t*.2)*r*.8);o.scale.setScalar(.4-.25*f);o.material.opacity=.65*kuat*Math.min(1,f*3);});}

/* ---------- 5 · LUAR: gedung rumah sakit malam ---------- */
bidang(300,300,MD(tRumput,{color:C('#2a4a2a')}),8,0,0,0,LUAR);bidang(300,14,MD(tAspal),8,0,.02,16,LUAR);bidang(60,24,MD(tTrotoar,{color:C('#8a8a88')}),5,0,.03,-2,LUAR);
const RSL=new THREE.Group();RSL.position.set(0,0,-20);LUAR.add(RSL);
const tJendRS=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);[[14,18],[74,18],[14,74],[74,74]].forEach(([x,y],k)=>{g.fillStyle=k===1||k===2?'#ffe2a0':'#1a2a3a';g.fillRect(x,y,40,40);});});
mesh(kotakUV(44,26,16,6.5),new THREE.MeshStandardMaterial({map:tJendRS,color:C('#c8ccc8'),roughness:.8,emissive:C('#3a3020'),emissiveMap:tJendRS,emissiveIntensity:.6}),0,13,0,RSL,false);
mesh(new THREE.PlaneGeometry(26,3.2),new THREE.MeshBasicMaterial({map:papan('MERCY HILL HOSPITAL',1024,128,'#1a2a3a','#e8f4ff',76),toneMapped:false}),0,23.6,8.05,RSL,false);
mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({map:kanvasTeks(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#d0201a';g.fillRect(48,16,32,96);g.fillRect(16,48,96,32);}),toneMapped:false}),0,29.2,8.05,RSL,false);
mesh(new THREE.BoxGeometry(12,6,4),mat('#d8dcd8'),0,3,9.5,RSL,false);mesh(new THREE.PlaneGeometry(6,4),BASIC('#ffe8b0'),0,2.4,11.55,RSL,false);
[-16,-8,8,16].forEach(x=>{mesh(new THREE.CylinderGeometry(.15,.18,7,8),mat('#3a3e44'),x,3.5,6,LUAR,false);mesh(new THREE.SphereGeometry(.4,10,8),BASIC('#ffe2a0'),x,7.1,6,LUAR,false);});
const LLUAR=new THREE.PointLight(C('#ffd8a0'),1.6,40,1.3);LLUAR.position.set(0,6,4);LUAR.add(LLUAR);

/* ---------- TOKOH ---------- */
const GAUN='#a8c4d8';
const MARA=tokoh({baju:BTK('#3a9a92','pendek'),celana:'#2f7a74',kulit:'#e8b88a',rambut:['panjang','#2a1a12',61]});
const ADRIAN_M=tokoh({baju:BTK('#f4f4f0','panjang','kemeja'),celana:'#3a3e46',kulit:'#e2b07e',rambut:['klimis','#3a2a1a',62]});   // muda (kenangan)
const ADRIAN=tokoh({baju:BTK('#8a9a94','pendek'),celana:'#6a7470',kulit:'#b8aa98',rambut:['uban','#a8a8a0',63]});            // ruang mesin, nyaris tak dikenali
/* enam pasien: [baju, gaya, warna rambut, kulit, kumis]; pasien 4 = ROWAN (ranjang kiri tengah) */
const PASIEN=[[BTK(GAUN,'pendek'),'uban','#d0d0d0','#d8a874','#bdbdbd'],[BTK(GAUN,'pendek'),'pendek','#2a1e16','#c99063',null],[BTK(GAUN,'pendek'),'panjang','#3a2414','#e8d2c0',null],
  [BTK(GAUN,'pendek'),'klimis','#1a1512','#8a5a3a',null],[BTK(GAUN,'pendek'),'pendek','#5a3a22','#efc595',null]]
  .map(([b,g,w,k,km],i)=>tokoh(Object.assign({baju:b,celana:'#8aa4b8',kulit:k,rambut:[g,w,70+i]},km?{kumis:km}:{})));
/* tempat tidur: [sisi, indeks z] — P0 kiri depan? urutan: kiri z -6, kanan z -6, kiri z -.5 (ROWAN), kanan z -.5, kiri z 5, kanan z 5 */
const TEMPAT=[[-1,0],[1,0],[1,1],[-1,2],[1,2]];
const ROWAN_TEMPAT=[-1,1];
const SELURUH=[...PASIEN.slice(0,2),ROWAN,...PASIEN.slice(2)];const TEMPAT6=[TEMPAT[0],TEMPAT[1],ROWAN_TEMPAT,TEMPAT[2],TEMPAT[3],TEMPAT[4]];
/* berbaring telentang, kepala ke dinding */
function baring(tk,par,b,s,k,ek){taruh(tk,b[0]+s*7.4,b[1]+KASUR+.55,b[2]+ZB[k],0,ek);tk.T.rotation.order='YXZ';tk.T.rotation.set(-Math.PI/2,s<0?Math.PI/2:-Math.PI/2,0);
  tk.lengan.forEach(l=>{l.rotation.x=0;});}
/* duduk bersandar di kasur menghadap lorong */
function bangun(tk,b,s,k,ek,t,cond=0){taruh(tk,b[0]+s*11.6,b[1],b[2]+ZB[k],s<0?Math.PI/2:-Math.PI/2,ek);duduk(tk,b[1]+KASUR+.2);tk.B.rotation.x=-.12;napas(tk,t,cond);}
function semuaPasien(b,t,mode,ek){SELURUH.forEach((tk,i)=>{const [s,k]=TEMPAT6[i];const e=typeof ek==='function'?ek(i):ek;if(mode==='duduk')bangun(tk,b,s,k,e,t,i);else baring(tk,null,b,s,k,e);});}
/* Mara berdiri (papan klip di tangan kanan) */
function maraKlip(t,P3,x,z,ry,ek,klip=true){P3(MARA,x,z,ry,ek);napas(MARA,t,2);if(klip){kasi(MARA,0,-1.1,-.9);MARA.lengan[0].rotation.z=.2;KLIP.visible=true;}}
MARA.lengan[0].tangan.add(KLIP);KLIP.position.set(.1,-.4,.5);KLIP.rotation.set(-1.0,0,.1);KLIP.visible=false;
ADRIAN_M.lengan[0].tangan.add(KLIPK);KLIPK.position.set(.1,-.4,.5);KLIPK.rotation.set(-1.0,0,.1);
/* Adrian bersandar di ranjang miring: badan condong ke belakang 35°, kaki lurus */
function adrianRanjang(t,ek,gerak=0){D3(ADRIAN,0,-3.5,0,ek);duduk(ADRIAN,DB0[1]+2.15);ADRIAN.T.position.z=DB0[2]-2.7;ADRIAN.B.rotation.x=-.55;ADRIAN.L.rotation.x=.25;
  kasi(ADRIAN,0,-.35,-.2);kasi(ADRIAN,1,-.35,-.2);ADRIAN.lengan[0].rotation.z=.25;ADRIAN.lengan[1].rotation.z=-.25;
  ADRIAN.B.position.y=.02*Math.sin(t*1.2);if(gerak){ADRIAN.B.rotation.z=gerak*.06*Math.sin(t*31);ADRIAN.L.rotation.y=gerak*.12*Math.sin(t*23);}}
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(six|same|Adrian|died|twelve|first|terminal|recovered|restricted|locked|dozens|machines|recognizable|horrifying|hadn't|dead|alive|recipient|experiments|illnesses|apologies|suffered|another|stable|next|waiting|better)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

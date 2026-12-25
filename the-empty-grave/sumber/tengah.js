/* ================= THE EMPTY GRAVE · DUNIA: kota frontier (jalan utama), pemakaman (pemakaman bulanan + kuburan kosong), lorong rumah warga
   (medieval village), ruang dalam (rumah keluarga + kantor sheriff + meja dokumen), rapat rahasia malam (api + obor).
   Lingkungan: model Polyfork (polyfork.dev, CC BY 4.0) Frontier Town, Medieval Village, Grimlight Denizens; tokoh = tokoh() kita sendiri ================= */
MODE.mendung={l:['#59636d','#aab2b6'],kb:'#9ca4a8',hs:'#cfd6dc',hg:'#4c4a44',hi:.78,sc:'#e8eef4',si:.8,ar:[-8,16,14],ex:1};
MODE.pagi={l:['#7e8a98','#d6d2c6'],kb:'#c2c4c0',hs:'#dfe6ee',hg:'#5a564c',hi:.74,sc:'#ffe4c0',si:.85,ar:[-14,8,10],ex:1};
MODE.dalam={l:['#060504','#120e0a'],kb:'#080604',hs:'#b8a080',hg:'#1a1410',hi:.42,sc:'#ffd29a',si:.2,ar:[-6,16,10],ex:1.05};
MODE.api={l:['#020204','#0c0a14'],kb:'#06050a',hs:'#5a5a80',hg:'#1a0c06',hi:.26,sc:'#ff9a50',si:.15,ar:[6,16,-4],ex:1.1};
MODE.ramai={l:['#5f86b4','#d8c8a8'],kb:'#c8c0b0',hs:'#f0ece4',hg:'#6a5e4c',hi:.8,sc:'#ffe8c8',si:1.15,ar:[-10,14,12],ex:1};
['mendung','pagi','dalam','api','ramai'].forEach(k=>MODE[k].tex=texLangit(MODE[k].l[0],MODE[k].l[1],false));
const KT0=[400,.35,0],MK0=[400,6,300],RM0=[400,.35,600],DL0=[400,.35,900],RP0=[400,.35,1200];
const grp=b=>{const g=new THREE.Group();g.position.set(b[0],b[1],b[2]);scene.add(g);g.visible=false;return g;};
const GKOTA=grp(KT0),GMAKAM=grp(MK0),GLORONG=grp(RM0),GDALAM=grp(DL0),GRAPAT=grp(RP0);
const KB=b=>(p0,p1,l0,l1,fov)=>[p0,p1,l0,l1].map(p=>p.map((v,j)=>v+b[j])).concat([fov]);
const KK=KB(KT0),KM=KB(MK0),KR=KB(RM0),KD=KB(DL0),KP=KB(RP0);
const BASIC=c=>new THREE.MeshBasicMaterial({color:C(c),toneMapped:false});
const BTK=(w1,l,kerah)=>Object.assign({j:'polos',w1,lengan:l},kerah?{kerah}:{});
const kasi=(tk,i,x,s)=>{tk.lengan[i].rotation.x=x;if(s!==undefined)tk.lengan[i].siku.rotation.x=s;};
const pada=b=>(tk,x,z,ry,ek)=>taruh(tk,b[0]+x,b[1],b[2]+z,ry,ek);
const T3K=pada(KT0),T3M=pada(MK0),T3R=pada(RM0),T3D=pada(DL0),T3P=pada(RP0);
const hadap=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);   // ry agar tokoh di (x,z) menghadap (tx,tz)
const PI=Math.PI;

/* ---------- Polyfork: antrean model (dimuat sesudah semua dunia dibuat, lihat akhir berkas) ---------- */
const PFQ=[];const pf=(id,par,x,z,ry=0,s=3,y=0,cb)=>PFQ.push([id,par,x,y,z,ry,s,cb]);
const MOD={gereja:'clapboard-church-03a6f5',kubur:'undertaker-s-3e1285',sheriff:'sheriff-s-office-and-294314',toko:'general-store-a2187a',hotel:'hotel-b43f66',
  salon:'saloon-6dda1c',pos:'telegraph-and-post-office-71d3ff',bank:'bank-414f6b',lampuJ:'street-oil-lamp-d246ea',buron:'wanted-poster-board-ccbeb1',
  pohonM:'dead-cottonwood-edbde8',papanJ:'boardwalk-run-461f03',tambat:'hitching-rail-run-fc2f66',pagarK:'split-rail-fence-run-87da39',tongW:'whiskey-barrel-7bb83f',
  gerobak:'buckboard-wagon-59ec16',rumputT:'tumbleweed-2caa1a',menara:'water-tower-on-a-dbc730',pondok:'thatched-cottage-0e63f5',rumah2:'two-story-house-40f6dc',
  kapel:'stone-chapel-03e774',sumur:'village-well-f8e361',ek:'oak-tree-50ee7c',tiangL:'lamp-post-c9e409',tembok:'low-stone-wall-8a8ea3',pagarP:'wooden-fence-3d8ee7',
  tong:'barrel-aadc94',jerami:'haystack-77b0dd',peti:'wooden-crate-b9c96a',penunjuk:'signpost-8287c3',semak:'bush-8bb596',obor:'wall-torch-sconce-6ddb52',nisan:'crypt-grave-markers-8fd1ef'};

/* ---------- tekstur ---------- */
const tTanah=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<320;i++){g.fillStyle=`rgba(60,40,20,${(.04+hash(i*2.3)*.09).toFixed(3)})`;
  g.beginPath();g.ellipse(hash(i*5.1)*w,hash(i*1.9)*h,1+hash(i*3.7)*4,1+hash(i*7.3)*3,hash(i)*3,0,7);g.fill();}});
const tRumputK=tex(128,128,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${hash(i)>.5?'60,70,20':'120,100,40'},${(.08+hash(i*2.1)*.14).toFixed(3)})`;
  g.fillRect(hash(i*4.3)*w,hash(i*6.1)*h,1.5,3+hash(i*8.7)*5);}});
const tPapanK=tex(256,256,(g,w,h)=>{const n=6,ph=h/n;for(let i=0;i<n;i++){g.fillStyle=['#7a5536','#6e4a2e','#835c3a','#734f31','#6a462a','#7e5838'][i];g.fillRect(0,i*ph,w,ph);
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,i*ph,w,2);for(let k=0;k<14;k++){g.fillStyle='rgba(40,20,10,.12)';g.fillRect(hash(i*13+k)*w,i*ph+4+hash(k*3.1+i)*(ph-8),30+hash(k+i*7)*60,1.5);}}});
const tDindingK=tex(128,128,(g,w,h)=>{g.fillStyle='#6f7a5a';g.fillRect(0,0,w,h);g.fillStyle='rgba(230,220,180,.12)';
  for(let y=0;y<h;y+=32)for(let x=(y/32%2)*16;x<w;x+=32){g.beginPath();g.moveTo(x+8,y+4);g.lineTo(x+14,y+14);g.lineTo(x+8,y+24);g.lineTo(x+2,y+14);g.fill();}
  g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,0,3,h);});
const garisT=(g,x,y,n,w,dy=26,c='rgba(30,30,40,.45)')=>{g.fillStyle=c;for(let k=0;k<n;k++)g.fillRect(x,y+k*dy,w-((k*41)%90),7);};
/* foto wajah sederhana (sepia): s = {kulit, rambut, gaya, kumis, baju} */
function fotoWajah(g,x,y,w,h,s){const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#cbbd9e');gr.addColorStop(1,'#9a8a6c');g.fillStyle=gr;g.fillRect(x,y,w,h);
  const cx=x+w/2,hs=w*.46,hy=y+h*.2;g.fillStyle=s.baju||'#3a3430';g.beginPath();g.ellipse(cx,y+h*1.02,w*.5,h*.34,0,0,7);g.fill();
  g.fillStyle=s.kulit;g.fillRect(cx-hs*.22,hy+hs*.9,hs*.44,hs*.3);g.beginPath();g.roundRect?g.roundRect(cx-hs/2,hy,hs,hs*1.08,hs*.16):g.rect(cx-hs/2,hy,hs,hs*1.08);g.fill();
  g.fillStyle=s.rambut;if(s.gaya==='rowan'){g.beginPath();g.moveTo(cx-hs*.62,hy+hs*.42);for(let i=0;i<=7;i++){const px=cx-hs*.62+i*hs*1.24/7;g.lineTo(px,hy-hs*(i%2?.36:.05));}
    g.lineTo(cx+hs*.62,hy+hs*.42);g.lineTo(cx+hs*.5,hy+hs*.18);g.lineTo(cx-hs*.5,hy+hs*.18);g.closePath();g.fill();g.fillRect(cx-hs*.56,hy+hs*.1,hs*.1,hs*.5);g.fillRect(cx+hs*.46,hy+hs*.1,hs*.1,hs*.5);}
  else if(s.gaya==='panjang'){g.fillRect(cx-hs*.6,hy-hs*.1,hs*1.2,hs*.3);g.fillRect(cx-hs*.62,hy,hs*.16,hs*1.3);g.fillRect(cx+hs*.46,hy,hs*.16,hs*1.3);}
  else if(s.gaya==='uban'){g.fillRect(cx-hs*.58,hy+hs*.05,hs*.12,hs*.45);g.fillRect(cx+hs*.46,hy+hs*.05,hs*.12,hs*.45);g.fillRect(cx-hs*.4,hy-hs*.06,hs*.8,hs*.12);}
  else g.fillRect(cx-hs*.56,hy-hs*.1,hs*1.12,hs*.26);
  g.fillStyle='#1b1b1f';[-1,1].forEach(k=>{g.beginPath();g.arc(cx+k*hs*.2,hy+hs*.5,hs*.065,0,7);g.fill();});
  g.fillRect(cx-hs*.15,hy+hs*.82,hs*.3,hs*.04);if(s.kumis){g.fillStyle=s.kumis;g.fillRect(cx-hs*.22,hy+hs*.7,hs*.44,hs*.08);}
  g.fillStyle='rgba(60,40,20,.18)';g.fillRect(x,y,w,h);}
const WJ={edwin:{kulit:'#d9a878',rambut:'#5a3a22',gaya:'pendek',kumis:'#4a2e1a',baju:'#3a3a40'},arthur:{kulit:'#d8a874',rambut:'#b8b4ac',gaya:'uban',kumis:'#a8a49c',baju:'#5a4632'},
  rowan:{kulit:'#f0c49a',rambut:'#ee7413',gaya:'rowan',baju:'#f2f2ee'},wanita:{kulit:'#f0cfae',rambut:'#2a1a10',gaya:'panjang',baju:'#7a5a6a'},
  margaret:{kulit:'#e8c09a',rambut:'#7a4a2a',gaya:'panjang',baju:'#4a5a6a'},thomas:{kulit:'#b07a4e',rambut:'#1a1410',gaya:'pendek',baju:'#5a4a3a'},
  clara:{kulit:'#f2d2b4',rambut:'#c8a060',gaya:'panjang',baju:'#6a4a5a'},jonah:{kulit:'#c89060',rambut:'#2a1e16',gaya:'pendek',kumis:'#2a1e16',baju:'#3a4a3a'}};
/* foto pemakaman berbingkai hitam dengan pita duka */
const tFoto=s=>kanvasTeks(320,400,(g,w,h)=>{g.fillStyle='#141210';g.fillRect(0,0,w,h);g.fillStyle='#d8c8a0';g.fillRect(18,18,w-36,h-36);fotoWajah(g,26,26,w-52,h-52,s);
  g.fillStyle='#0a0a0a';g.save();g.translate(w-50,50);g.rotate(PI/4);g.fillRect(-90,-14,180,28);g.restore();});
const T_FOTO={edwin:tFoto(WJ.edwin),arthur:tFoto(WJ.arthur),rowan:tFoto(WJ.rowan)};
/* plakat nama di nisan */
const tPlakat=n=>kanvasTeks(512,160,(g,w,h)=>{g.fillStyle='#8a8a86';g.fillRect(0,0,w,h);g.strokeStyle='#4a4a48';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);
  g.fillStyle='#2a2a2a';g.font='900 64px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,w/2,h/2+4);});
const T_PLAK={edwin:tPlakat('EDWIN HALE'),arthur:tPlakat('ARTHUR MOORE'),rowan:tPlakat('ROWAN')};

/* dokumen (sisipan dekat) 768×1024 */
const kop=(g,w,judul,sub,warna='#1b1b1f')=>{g.fillStyle=warna;g.textAlign='center';g.font='900 50px Georgia,serif';g.fillText(judul,w/2,78);g.fillRect(40,98,w-80,4);
  if(sub){g.font='700 24px Georgia,serif';g.fillText(sub,w/2,132);}};
const cap=(g,x,y,teks,warna,rot=-.18,fs=84)=>{g.save();g.translate(x,y);g.rotate(rot);g.font=`900 ${fs}px Arimo,Arial`;const tw=g.measureText(teks).width;
  g.strokeStyle=warna;g.lineWidth=10;g.strokeRect(-tw/2-26,-fs*.75,tw+52,fs*1.5);g.fillStyle=warna;g.textAlign='center';g.textBaseline='middle';g.fillText(teks,0,6);g.restore();};
const tKoranF=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#ece2c8';g.fillRect(0,0,w,h);kop(g,w,'THE GREYWATER GAZETTE','MONTHLY EDITION · PAGE 4');
  [['FUNERAL HELD FOR','EDWIN HALE',WJ.edwin,170],['FUNERAL HELD FOR','MARGARET LOWE',WJ.margaret,470],['FUNERAL HELD FOR','THOMAS REED',WJ.thomas,770]].forEach(([a,b,s,y])=>{
    g.fillStyle='#5a5040';g.fillRect(48,y,190,240);fotoWajah(g,56,y+8,174,224,s);g.fillStyle='#1b1b1f';g.textAlign='left';g.font='900 34px Georgia,serif';g.fillText(a,262,y+44);
    g.font='900 50px Georgia,serif';g.fillText(b,262,y+102);garisT(g,262,y+134,4,440,24);g.fillRect(40,y+270,w-80,2);});});
const tRegistri=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#f4efe0';g.fillRect(0,0,w,h);kop(g,w,'TOWN REGISTRY','OFFICIAL RECORD OF RESIDENTS');
  g.font='900 30px Arimo,Arial';g.textAlign='left';g.fillStyle='#1b1b1f';g.fillText('NAME',60,200);g.fillText('BURIED',330,200);g.fillText('STATUS',540,200);g.fillRect(50,214,w-100,3);
  ['EDWIN HALE','MARGARET LOWE','THOMAS REED','CLARA BELL','JONAH PIKE','SAMUEL ORR'].forEach((n,i)=>{const y=280+i*110;g.fillStyle='#1b1b1f';g.font='800 32px Arimo,Arial';g.fillText(n,60,y);
    g.fillText(['MAR','APR','MAY','JUN','JUL','AUG'][i],330,y);g.fillStyle='#1a8a3a';g.font='900 44px Arimo,Arial';g.fillText('ALIVE',540,y+4);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(50,y+34,w-100,2);});});
const tAkta=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#efe6cc';g.fillRect(0,0,w,h);g.strokeStyle='#8a6a3a';g.lineWidth=14;g.strokeRect(24,24,w-48,h-48);g.lineWidth=3;g.strokeRect(44,44,w-88,h-88);
  kop(g,w,'CERTIFICATE OF BIRTH','COUNTY OF GREYWATER','#4a3418');g.fillStyle='#1b1b1f';g.textAlign='left';g.font='800 32px Georgia,serif';
  [['NAME',''],['BORN','1951'],['FATHER',''],['MOTHER','']].forEach(([a,b],i)=>{const y=260+i*110;g.fillText(a+':',80,y);g.fillText(b,300,y);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(300,y+12,380,3);g.fillStyle='#1b1b1f';});
  g.fillStyle='#111';[[300,232,360],[300,452,330],[300,562,350]].forEach(([x,y,l])=>{for(let k=0;k<5;k++)g.fillRect(x+hash(k+y)*10,y+k*5,l-hash(k*3+y)*30,6);});
  cap(g,w/2,820,'RECORD ERASED','rgba(190,20,20,.92)',-.2,72);});
const tKliping=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#3a2a1e';g.fillRect(0,0,w,h);
  [['EDWIN HALE',WJ.edwin,60,60,-.06],['MARGARET LOWE',WJ.margaret,400,90,.05],['THOMAS REED',WJ.thomas,70,400,.04],['CLARA BELL',WJ.clara,410,430,-.05],['JONAH PIKE',WJ.jonah,230,700,.02]].forEach(([n,s,x,y,r])=>{
    g.save();g.translate(x+150,y+130);g.rotate(r);g.fillStyle='#ece2c8';g.fillRect(-150,-130,300,270);g.fillStyle='#1b1b1f';g.font='900 22px Georgia,serif';g.textAlign='center';
    g.fillText('FUNERAL HELD FOR',0,-98);g.font='900 30px Georgia,serif';g.fillText(n,0,-62);fotoWajah(g,-60,-44,120,150,s);garisT(g,-130,118,1,260,20);g.restore();});});
const tTuduh=vonis=>kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#f4efe0';g.fillRect(0,0,w,h);kop(g,w,'SHERIFF\'S OFFICE','COMPLAINTS · GREYWATER');g.textAlign='left';
  [['EDWIN HALE','THEFT'],['MARGARET LOWE','ARSON'],['THOMAS REED','ASSAULT'],['CLARA BELL','FRAUD'],['JONAH PIKE','ROBBERY']].forEach(([n,c],i)=>{const y=210+i*150;
    g.fillStyle='#1b1b1f';g.font='900 36px Arimo,Arial';g.fillText(n,60,y+20);g.font='800 30px Arimo,Arial';g.fillText('ACCUSED OF',60,y+66);g.fillStyle='#c81a14';g.font='900 40px Arimo,Arial';g.fillText(c,290,y+68);
    if(vonis)cap(g,560,y+44,'NOT CONVICTED','rgba(30,60,160,.9)',-.12,30);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(50,y+100,w-100,2);});});
const T_TUDUH=tTuduh(false),T_VONIS=tTuduh(true);
const tPolisi=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#efeadb';g.fillRect(0,0,w,h);kop(g,w,'POLICE REPORT','CASE No. 1187 · GREYWATER');g.textAlign='left';g.fillStyle='#1b1b1f';
  g.font='800 34px Arimo,Arial';g.fillText('SUSPECT:',60,220);g.font='900 52px Arimo,Arial';g.fillText('ARTHUR MOORE',60,280);
  g.fillStyle='#5a5040';g.fillRect(470,170,220,270);fotoWajah(g,478,178,204,254,WJ.arthur);
  g.fillStyle='#1b1b1f';g.font='800 34px Arimo,Arial';g.fillText('CHARGE:',60,520);g.fillStyle='#c81a14';g.font='900 54px Arimo,Arial';g.fillText('MURDER OF A',60,590);g.fillText('YOUNG WOMAN',60,652);
  g.fillStyle='#5a5040';g.fillRect(60,700,170,210);fotoWajah(g,66,706,158,198,WJ.wanita);g.fillStyle='#1b1b1f';g.font='800 28px Arimo,Arial';g.fillText('VICTIM: ANNA',260,740);
  garisT(g,260,780,3,420,30);cap(g,500,900,'NOT CONVICTED','rgba(30,60,160,.9)',-.14,40);});
const tMati=kanvasTeks(768,1024,(g,w,h)=>{g.fillStyle='#f4efe0';g.fillRect(0,0,w,h);kop(g,w,'TOWN REGISTRY','OFFICIAL RECORD');g.textAlign='left';g.fillStyle='#1b1b1f';
  g.font='800 34px Arimo,Arial';g.fillText('NAME:',60,220);g.font='900 52px Arimo,Arial';g.fillText('ARTHUR MOORE',60,284);
  g.fillStyle='#5a5040';g.fillRect(470,320,220,270);fotoWajah(g,478,328,204,254,WJ.arthur);g.fillStyle='#1b1b1f';g.font='800 34px Arimo,Arial';
  g.fillText('STATUS:',60,400);g.fillStyle='#1a8a3a';g.font='900 50px Arimo,Arial';g.fillText('ALIVE',60,464);g.fillStyle='#1b1b1f';g.fillRect(52,440,200,8);
  garisT(g,60,640,4,640,34);cap(g,w/2,860,'DECEASED','rgba(190,20,20,.94)',-.2,110);});
/* papan rapat: enam foto warga, ARTHUR dilingkari merah */
const tPapanRapat=kanvasTeks(1024,768,(g,w,h)=>{g.fillStyle='#4a3424';g.fillRect(0,0,w,h);g.fillStyle='#b89a6a';g.fillRect(24,24,w-48,h-48);
  [['ARTHUR',WJ.arthur],['CLARA',WJ.clara],['JONAH',WJ.jonah],['MARGARET',WJ.margaret],['THOMAS',WJ.thomas],['EDWIN',WJ.edwin]].forEach(([n,s],i)=>{const x=70+(i%3)*310,y=60+Math.floor(i/3)*350;
    g.fillStyle='#f4efe0';g.fillRect(x,y,250,310);fotoWajah(g,x+14,y+14,222,240,s);g.fillStyle='#1b1b1f';g.font='900 34px Arimo,Arial';g.textAlign='center';g.fillText(n,x+125,y+292);
    if(i>2){g.strokeStyle='rgba(20,20,20,.85)';g.lineWidth=10;g.beginPath();g.moveTo(x+10,y+10);g.lineTo(x+240,y+300);g.stroke();}
    if(i===0){g.strokeStyle='#d0140e';g.lineWidth=14;g.beginPath();g.ellipse(x+125,y+155,160,190,0,0,7);g.stroke();}});
  g.fillStyle='#d0140e';g.font='900 46px Arimo,Arial';g.textAlign='center';g.fillText('THIS YEAR',w/2-20,h-18);});

/* ================= KOTA: jalan utama frontier (z ke utara = −z), gereja di ujung ================= */
bidang(300,320,MD(tTanah,{color:C('#c0a27c'),roughness:1}),10,0,0,-40,GKOTA);
bidang(24,320,MD(tTanah,{color:C('#a88c66'),roughness:1}),8,0,.02,-40,GKOTA);
[[MOD.kubur,4,8,26],[MOD.sheriff,6,8,9],[MOD.salon,6,8,-10],[MOD.bank,6,8,-30],[MOD.toko,6,8,-50]].forEach(([m,w,d,z])=>pf(m,GKOTA,-(16+d*1.5),z,PI/2));
[[MOD.hotel,6,10,24],[MOD.pos,4,6,6],[MOD.toko,6,8,-12],[MOD.salon,6,8,-32],[MOD.bank,6,8,-52]].forEach(([m,w,d,z])=>pf(m,GKOTA,16+d*1.5,z,-PI/2));
pf(MOD.gereja,GKOTA,0,-90,0);pf(MOD.menara,GKOTA,-50,-36,0);pf(MOD.pohonM,GKOTA,24,-78,.6);pf(MOD.pohonM,GKOTA,-30,-74,2.2,2.6);
for(let z=-62;z<=38;z+=6){pf(MOD.papanJ,GKOTA,-14.6,z,PI/2);pf(MOD.papanJ,GKOTA,14.6,z,PI/2);}
const LKOTA=[];[32,12,-8,-28,-48].forEach((z,i)=>{[-1,1].forEach(s=>pf(MOD.lampuJ,GKOTA,s*12.4,z+(s>0?4:0),0));
  if(i<3){const L=new THREE.PointLight(C('#ffb060'),0,34,1.6);L.position.set((i%2?1:-1)*11.4,8.6,z+(i%2?4:0));GKOTA.add(L);LKOTA.push(L);}});
[[-11.8,18],[11.8,-20],[-11.8,-38]].forEach(([x,z])=>pf(MOD.tambat,GKOTA,x,z,PI/2));
pf(MOD.buron,GKOTA,-15.4,1,PI/2,3,.9);pf(MOD.gerobak,GKOTA,7,-22,.25,3,1.7);pf(MOD.rumputT,GKOTA,4,10,0,3,.8);pf(MOD.rumputT,GKOTA,-6,-34,1,2.4,.62);
[[-15.6,30],[-15.4,-16],[15.6,-2],[15.4,16]].forEach(([x,z],i)=>pf(i%2?MOD.tongW:MOD.tong,GKOTA,x,z,i,3,.9));pf(MOD.peti,GKOTA,15.8,-4.4,.3,3,.9);

/* ================= MAKAM: dua lubang kubur (lubang 1 di x 0, lubang 2 "di sampingnya" di x 9), nisan, kapel, kerumunan ================= */
const LB=[4.2,7.6],LUB=[[0,0],[9,0]];
function tanahBerlubang(w,d,cx,cz,lub,m,s,par){const sh=new THREE.Shape();sh.moveTo(cx-w/2,-(cz+d/2));sh.lineTo(cx+w/2,-(cz+d/2));sh.lineTo(cx+w/2,-(cz-d/2));sh.lineTo(cx-w/2,-(cz-d/2));sh.closePath();
  lub.forEach(([x,z])=>{const p=new THREE.Path();p.moveTo(x-LB[0]/2,-(z-LB[1]/2));p.lineTo(x-LB[0]/2,-(z+LB[1]/2));p.lineTo(x+LB[0]/2,-(z+LB[1]/2));p.lineTo(x+LB[0]/2,-(z-LB[1]/2));p.closePath();sh.holes.push(p);});
  const g=new THREE.ShapeGeometry(sh);const uv=g.attributes.uv,ps=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)/s,ps.getY(i)/s);g.rotateX(-PI/2);
  const o=new THREE.Mesh(g,m);o.receiveShadow=true;par.add(o);return o;}
const M_RUMPUTK=MD(tRumputK,{color:C('#9a9a5e'),roughness:1}),M_GALI=MD(tTanah,{color:C('#6a4a30'),roughness:1});
/* tanah makam dirakit dari lajur supaya dua lubang (x −2,1..2,1 dan 6,9..11,1; z −3,8..3,8) tetap terbuka */
{const zb=LB[1]/2,xa=LB[0]/2;bidang(320,186.2,M_RUMPUTK,10,0,0,zb+93.1-.0,GMAKAM).position.z=-(zb+93.1);bidang(320,146.2,M_RUMPUTK,10,0,0,zb+73.1,GMAKAM);
 [[-160,-xa],[xa,9-xa],[9+xa,160]].forEach(([a,b])=>bidang(b-a,LB[1],M_RUMPUTK,10,(a+b)/2,0,0,GMAKAM));}
const LUBANG=LUB.map(([x,z])=>{const g=new THREE.Group();g.position.set(x,0,z);GMAKAM.add(g);
  mesh(new THREE.BoxGeometry(LB[0],5,LB[1]),new THREE.MeshStandardMaterial({map:tTanah,color:C('#4a321e'),roughness:1,side:THREE.BackSide}),0,-2.5,0,g,false);
  mesh(new THREE.BoxGeometry(LB[0]+.5,.18,LB[1]+.5),M_GALI,0,.05,0,g,false).scale.set(1,1,1);
  const gun=mesh(new THREE.SphereGeometry(1,14,8,0,PI*2,0,PI/2),M_GALI,(x?1:-1)*(LB[0]/2+2.4),0,.4,g,false);gun.scale.set(2.2,1.6,3.6);return g;});
/* bingkai tepi lubang dibuat cincin (bukan kotak penuh) supaya lubang tetap terbuka */
LUBANG.forEach(g=>{g.children[1].visible=false;[[0,LB[1]/2+.25,LB[0]+1,.5],[0,-LB[1]/2-.25,LB[0]+1,.5],[LB[0]/2+.25,0,.5,LB[1]],[-LB[0]/2-.25,0,.5,LB[1]]].forEach(([x,z,w,d])=>mesh(new THREE.BoxGeometry(w,.2,d),M_GALI,x,.06,z,g,false));});
const TUTUP2=bidang(LB[0]+.2,LB[1]+.2,M_RUMPUTK,10,LUB[1][0],.04,LUB[1][1],GMAKAM);   // lubang 2 belum digali (sebelum akhir)
const SEKOP=new THREE.Group();SEKOP.position.set(-4.6,1.4,1.4);SEKOP.rotation.set(.35,0,.3);GMAKAM.add(SEKOP);
mesh(new THREE.CylinderGeometry(.08,.08,4.4,6),mat('#7a5a3a'),0,2.2,0,SEKOP,false);mesh(new THREE.BoxGeometry(.9,1.1,.08),mat('#5a5a5c',{metalness:.6,roughness:.4}),0,-.4,0,SEKOP,false);
/* nisan (Grimlight crypt marker) + plakat nama */
const PLAKAT=[];LUB.forEach(([x,z],i)=>{const g=new THREE.Group();g.position.set(x,0,z-LB[1]/2-1.1);GMAKAM.add(g);pf(MOD.nisan,g,0,0,0,4.2);
  const p=mesh(new THREE.PlaneGeometry(1.7,.53),new THREE.MeshStandardMaterial({map:T_PLAK.edwin,roughness:.9}),0,1.15,.62,g,false);PLAKAT.push({g,p});});
/* penyangga foto (easel) */
const M_FOTO=[0,1].map(()=>new THREE.MeshStandardMaterial({map:T_FOTO.edwin,roughness:.8,emissive:C('#ffffff'),emissiveIntensity:.32,emissiveMap:T_FOTO.edwin}));
const EASEL=[0,1].map(i=>{const g=new THREE.Group();g.position.set(LUB[i][0]-3.1,0,LUB[i][1]-LB[1]/2-1.0);g.rotation.y=.18;GMAKAM.add(g);const mk=mat('#3a2a1c');
  [[-.8,.18],[.8,-.18]].forEach(([x,r])=>{const k=mesh(new THREE.BoxGeometry(.14,6.2,.14),mk,x,3.0,0,g,false);k.rotation.z=r;});const k3=mesh(new THREE.BoxGeometry(.14,6,.14),mk,0,2.9,-.9,g,false);k3.rotation.x=-.3;
  const f=new THREE.Group();f.position.set(0,4.5,.12);f.rotation.x=-.1;g.add(f);mesh(new THREE.BoxGeometry(2.3,2.85,.12),mat('#141210'),0,0,0,f,false);mesh(new THREE.PlaneGeometry(2.1,2.62),M_FOTO[i],0,0,.07,f,false);
  mesh(new THREE.BoxGeometry(2.4,.14,.3),mk,0,-1.5,.1,g,false).position.y=3.0;
  const kr=mesh(new THREE.TorusGeometry(.75,.2,6,14),mat('#3a5a2a'),0,1.7,.25,g,false);for(let j=0;j<8;j++){const a=j/8*PI*2;mesh(new THREE.SphereGeometry(.16,6,5),mat(j%2?'#e8e4dc':'#b02a2a'),Math.cos(a)*.75,1.7+Math.sin(a)*.75,.4,g,false);}
  return g;});
const setFoto=(i,k)=>{M_FOTO[i].map=T_FOTO[k];M_FOTO[i].emissiveMap=T_FOTO[k];};
/* deretan nisan lama */
for(let r=0;r<6;r++)for(let c=0;c<14;c++){const x=-46+c*7+(hash(r*7.1+c)-.5)*2.4,z=-26-r*8+(hash(r+c*3.3)-.5)*2;if(hash(r*3+c*1.7)<.12)continue;
  pf(MOD.nisan,GMAKAM,x,z,(hash(r+c)-.5)*.5,3.6,0,o=>{o.rotation.z=(hash(r*5+c)-.5)*.2;});}
for(let r=0;r<4;r++)[-1,1].forEach(s=>{for(let c=0;c<2;c++)pf(MOD.nisan,GMAKAM,s*(38+c*7+hash(r+c)*2),-18+r*9,(hash(r*s+c)-.5)*.6,3.6);});
pf(MOD.kapel,GMAKAM,-4,-86,0);pf(MOD.pohonM,GMAKAM,-28,-14,.4);pf(MOD.pohonM,GMAKAM,30,-46,2.4,2.8);
for(let x=-60;x<=60;x+=6)pf(MOD.pagarK,GMAKAM,x,36,0);for(let z=-70;z<36;z+=6){pf(MOD.pagarK,GMAKAM,-62,z,PI/2);pf(MOD.pagarK,GMAKAM,62,z,PI/2);}
for(let x=-30;x<=30;x+=6)pf(MOD.tembok,GMAKAM,x,-70,0);
/* posisi pelayat tokoh asli (cincin dalam, menghadap lubang 1) */
const PWG=[[-5,8],[-8,4],[-8.5,-1.5],[5.5,8.5],[-1.5,9.5],[2,10.4],[16,5],[16.4,-3],[-9,-6.5],[-3.6,12.6]];
/* kerumunan pelayat (ratusan, instanced) di cincin r 10–34 sekitar lubang 1; tokoh asli berdiri di cincin dalam */
const KERUMUNAN=new THREE.Group();GMAKAM.add(KERUMUNAN);
{const P=[];for(let i=0;i<900&&P.length<260;i++){const r=10+hash(i*1.7)*24,a=hash(i*3.1)*PI*2,x=Math.sin(a)*r,z=Math.cos(a)*r*.8+2;
   if(z<-20||Math.abs(x)>36)continue;if(z>11&&Math.abs(x)<18)continue;if(PWG.some(([u,v])=>Math.hypot(u-x,v-z)<2.4))continue;if(Math.hypot(x-9,z)<4.6)continue;if(x>14&&x<32&&z>12&&z<28)continue;if(P.some(([u,v])=>Math.hypot(u-x,v-z)<2.2))continue;P.push([x,z]);}
 const n=P.length,mb=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9}),mh=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8});
 const BD=new THREE.InstancedMesh(new THREE.CylinderGeometry(.85,1.05,3.5,8),mb,n),HD=new THREE.InstancedMesh(new THREE.SphereGeometry(.62,10,8),mh,n),
   TP=new THREE.InstancedMesh(new THREE.CylinderGeometry(.55,.6,.6,10),mb,n),BR=new THREE.InstancedMesh(new THREE.CylinderGeometry(1.0,1.0,.08,12),mb,n);
 const m4=new THREE.Matrix4(),c=new THREE.Color(),BJW=['#22222a','#2e2a28','#3a3236','#2a3038','#403428','#1e1e1e','#4a3a3a'],KLW=['#e8b88a','#d9a066','#c08a5a','#8a5a3a','#f0c8a0'];
 P.forEach(([x,z],i)=>{const sk=.92+hash(i*9.3)*.16;m4.makeScale(sk,sk,sk).setPosition(x,1.75*sk,z);BD.setMatrixAt(i,m4);m4.makeScale(sk,sk,sk).setPosition(x,(3.5+.62)*sk+.05,z);HD.setMatrixAt(i,m4);
   const topi=hash(i*4.4)<.45;m4.makeScale(topi?sk:0.001,sk,topi?sk:.001).setPosition(x,(4.62)*sk+.3,z);TP.setMatrixAt(i,m4);m4.makeScale(topi?sk:.001,sk,topi?sk:.001).setPosition(x,4.62*sk,z);BR.setMatrixAt(i,m4);
   c.set(BJW[i%BJW.length]);BD.setColorAt(i,c);TP.setColorAt(i,c.set('#1a1614'));BR.setColorAt(i,c);HD.setColorAt(i,c.set(KLW[(i*7)%KLW.length]));});
 [BD,HD,TP,BR].forEach(o=>{o.castShadow=false;o.receiveShadow=true;KERUMUNAN.add(o);});}

/* ================= LORONG RUMAH WARGA (Medieval Village): rumah menghadap +z, pintu di z −14 ================= */
bidang(300,200,MD(tRumputK,{color:C('#8aa060'),roughness:1}),10,0,0,-20,GLORONG);bidang(300,12,MD(tTanah,{color:C('#b49470'),roughness:1}),8,0,.02,-6,GLORONG);
const RUMAHW=[[MOD.pondok,-26,4],[MOD.rumah2,-4,7.66],[MOD.pondok,18,4],[MOD.rumah2,40,7.66],[MOD.pondok,-50,4]];
RUMAHW.forEach(([m,x,d])=>pf(m,GLORONG,x,-14-d*1.5,0));
for(let x=-60;x<=60;x+=6)if(Math.abs(x+26)>4&&Math.abs(x+4)>4&&Math.abs(x-18)>4)pf(MOD.pagarP,GLORONG,x,-1,0);
pf(MOD.sumur,GLORONG,8,6,.3);pf(MOD.ek,GLORONG,-38,4,0);pf(MOD.ek,GLORONG,30,8,1.2);pf(MOD.jerami,GLORONG,-14,8,.4,2.4);pf(MOD.penunjuk,GLORONG,-15,-4,.3,3,3.1);
pf(MOD.tong,GLORONG,-19,-12,0);pf(MOD.peti,GLORONG,10,-12.5,.4);pf(MOD.semak,GLORONG,-33,-12,0,3.4);pf(MOD.semak,GLORONG,3,-12,0,3);pf(MOD.tiangL,GLORONG,-15,-10,0,3,1.7);

/* ================= DALAM: rumah keluarga (x −30), kantor sheriff (x +30), meja dokumen (x 0) ================= */
function ruang(cx,dinding,lantai){const m=MD(dinding,{roughness:1}),r=new THREE.Group();r.position.set(cx,0,0);GDALAM.add(r);
  bidang(26,26,MD(lantai,{roughness:.9}),6,0,0,0,r);mesh(new THREE.PlaneGeometry(26,13),m,0,6.5,-10,r,false);
  const kiri=mesh(new THREE.PlaneGeometry(26,13),m,-12,6.5,0,r,false);kiri.rotation.y=PI/2;const kn=mesh(new THREE.PlaneGeometry(26,13),m,12,6.5,0,r,false);kn.rotation.y=-PI/2;
  const at=mesh(new THREE.PlaneGeometry(26,26),mat('#2a2018'),0,12.6,0,r,false);at.rotation.x=PI/2;return r;}
const RKEL=ruang(-30,tDindingK,tPapanK),RSHF=ruang(30,tPapanK,tPapanK);
/* rumah keluarga: bekas bingkai foto yang hilang (persegi pucat), satu bingkai kosong, ranjang tanpa kasur, lemari & rak kosong */
[[-6,7,2.2,2.8],[-2.6,7.6,1.8,2.2],[.8,6.8,2.6,2],[4.4,7.4,1.8,2.4],[-4.2,4.2,1.6,1.6],[2.6,4.0,2.2,1.6]].forEach(([x,y,w,h],i)=>{
  mesh(new THREE.PlaneGeometry(w,h),mat('#9aa482',{roughness:1}),x,y,-9.97,RKEL,false);mesh(new THREE.CylinderGeometry(.05,.05,.2,5),mat('#2a2a2a'),x,y+h/2+.3,-9.9,RKEL,false).rotation.x=PI/2;});
{const f=new THREE.Group();f.position.set(-8.6,6.4,-9.9);RKEL.add(f);mesh(new THREE.BoxGeometry(2,2.5,.12),mat('#4a3020'),0,0,0,f,false);mesh(new THREE.PlaneGeometry(1.6,2.1),mat('#6f7a5a',{roughness:1}),0,0,.07,f,false);}
{const mk=mat('#5a3a24');mesh(new THREE.BoxGeometry(5,1.2,9),mk,-8.6,.6,-3,RKEL,false);mesh(new THREE.BoxGeometry(5,3.4,.3),mk,-8.6,1.7,-7.4,RKEL,false);
  [[-10.9,-7.3],[-6.3,-7.3],[-10.9,1.3],[-6.3,1.3]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(.4,1.6,.4),mk,x,.8,z,RKEL,false));
  for(let k=0;k<5;k++)mesh(new THREE.BoxGeometry(4.4,.12,.4),mat('#7a5a3a'),-8.6,1.25,-6.6+k*1.9,RKEL,false);}
{const mk=mat('#6a4a2e');mesh(new THREE.BoxGeometry(4.4,8,2.4),mat('#3a2616'),7.6,4,-8.6,RKEL,false);mesh(new THREE.BoxGeometry(4.2,7.8,.1),mat('#1a120a'),7.6,4,-7.38,RKEL,false);
  const p=mesh(new THREE.BoxGeometry(2.1,7.6,.15),mk,10.6,4,-6.3,RKEL,false);p.rotation.y=-1.1;mesh(new THREE.BoxGeometry(.6,.08,.06),mat('#8a8a8a'),7.6,6.8,-7.6,RKEL,false);
  [2.6,4.6].forEach(y=>mesh(new THREE.BoxGeometry(4,.12,2),mk,7.6,y,-8.6,RKEL,false));}
{const mk=mat('#5a3a24');[[1.6],[3.0]].forEach(([y])=>mesh(new THREE.BoxGeometry(5,.18,1.2),mk,1,y,-9.4,RKEL,false));}
const LKEL=new THREE.PointLight(C('#ffd29a'),1.6,40,1.4);LKEL.position.set(0,10,2);RKEL.add(LKEL);
mesh(new THREE.PlaneGeometry(3,4.4),BASIC('#c8d4e0'),11.95,6,-2,RKEL,false).rotation.y=-PI/2;   // jendela terang
/* kantor sheriff: meja, lampu minyak, poster buron, lemari arsip, jeruji sel */
const MEJA=new THREE.Group();MEJA.position.set(0,0,-4);RSHF.add(MEJA);{const mk=mat('#5a3a22');mesh(new THREE.BoxGeometry(9,.4,4.4),mk,0,3.1,0,MEJA,false);
  [[-4.1,-1.9],[4.1,-1.9],[-4.1,1.9],[4.1,1.9]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(.4,3,.4),mk,x,1.5,z,MEJA,false));
  mesh(new THREE.BoxGeometry(3.4,3,4),mk,-2.6,1.5,0,MEJA,false);
  [[-1.4,.6,.2],[.6,.4,-.15],[2.6,.8,.1]].forEach(([x,z,r])=>{const p=mesh(new THREE.BoxGeometry(1.7,.04,2.2),mat('#efe8d6'),x,3.33,z,MEJA,false);p.rotation.y=r;});
  mesh(new THREE.CylinderGeometry(.45,.55,.5,10),mat('#8a6a3a',{metalness:.5,roughness:.4}),3.4,3.55,-1.3,MEJA,false);
  mesh(new THREE.SphereGeometry(.5,10,8),BASIC('#ffd890'),3.4,4.3,-1.3,MEJA,false);
  const ks=new THREE.Group();ks.position.set(0,0,-3.6);MEJA.add(ks);mesh(new THREE.BoxGeometry(2.6,.3,2.4),mk,0,2.2,0,ks,false);mesh(new THREE.BoxGeometry(2.6,3,.3),mk,0,3.6,-1.1,ks,false);
  [[-1.1,-1],[1.1,-1],[-1.1,1],[1.1,1]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(.25,2.2,.25),mk,x,1.1,z,ks,false));}
const LSHF=new THREE.PointLight(C('#ffc070'),2.0,30,1.5);LSHF.position.set(3.4,5.4,-5.3);RSHF.add(LSHF);
pf(MOD.buron,RSHF,-5,-9.6,0,3,2.4);pf(MOD.buron,RSHF,1.4,-9.6,0,3,2.4);
{const mk=mat('#4a4a4c',{metalness:.5,roughness:.5});mesh(new THREE.BoxGeometry(3.4,7,3),mat('#5a5a52',{metalness:.3,roughness:.6}),9.4,3.5,-8,RSHF,false);
  for(let k=0;k<4;k++){mesh(new THREE.BoxGeometry(3,1.4,.1),mat('#6a6a60'),9.4,1+k*1.7,-6.45,RSHF,false);mesh(new THREE.BoxGeometry(.8,.18,.15),mk,9.4,1.2+k*1.7,-6.38,RSHF,false);}
  for(let k=0;k<9;k++)mesh(new THREE.CylinderGeometry(.08,.08,12,6),mk,-11.6,6,-8+k*1.4,RSHF,false);}
pf(MOD.tong,RSHF,-9,6,0);pf(MOD.peti,RSHF,8.4,4,.3);
/* meja dokumen: sisipan dekat (bidang SISIP menghadap +z di z −10) */
mesh(new THREE.PlaneGeometry(30,22),MD(tPapanK,{color:C('#6a5040'),roughness:.9}),0,5,-10.3,GDALAM,false);
const SISIP=mesh(new THREE.PlaneGeometry(4.8,6.4),new THREE.MeshBasicMaterial({map:tKoranF,toneMapped:false}),0,5,-10.2,GDALAM,false);
const LSIS=new THREE.PointLight(C('#ffe2b0'),.0,20,1.4);LSIS.position.set(2,8,-4);GDALAM.add(LSIS);

/* ================= RAPAT MALAM: api di tong, cincin warga berobor, papan foto, meja bukti palsu ================= */
bidang(220,200,MD(tTanah,{color:C('#8a7458'),roughness:1}),10,0,0,-10,GRAPAT);
pf(MOD.pondok,GRAPAT,-28,-26,.5);pf(MOD.rumah2,GRAPAT,26,-30,-.45);pf(MOD.pondok,GRAPAT,-6,-44,0);pf(MOD.ek,GRAPAT,-24,10,0);pf(MOD.ek,GRAPAT,30,2,2);
pf(MOD.sumur,GRAPAT,-14,-10,.4);pf(MOD.jerami,GRAPAT,14.4,12.4,.3,2.1);pf(MOD.tong,GRAPAT,19,9,0);pf(MOD.peti,GRAPAT,-17,4,.5);
pf(MOD.obor,GRAPAT,-21.6,-21,.5,3,1.5);pf(MOD.obor,GRAPAT,20.6,-25.4,-.45,3,1.5);
pf(MOD.tong,GRAPAT,0,0,0,3.2);
const API=new THREE.Group();API.position.set(0,2.9,0);GRAPAT.add(API);
const LIDAH=[['#ff5a14',1.2,2.6],['#ff9a2a',.85,2.0],['#ffe07a',.45,1.3]].map(([c,r,h],i)=>{const o=mesh(new THREE.ConeGeometry(r,h,9),BASIC(c),0,h/2,0,API,false);o.material.transparent=true;o.material.opacity=.9;return o;});
const LAPI=new THREE.PointLight(C('#ff8a3a'),2.6,46,1.4);LAPI.position.set(0,6,0);GRAPAT.add(LAPI);
const LOBOR=[[-18,-14],[18,-16]].map(([x,z])=>{const L=new THREE.PointLight(C('#ff9a4a'),1.0,26,1.6);L.position.set(x,7,z);GRAPAT.add(L);return L;});
const PAPANR=new THREE.Group();PAPANR.position.set(0,0,-10);GRAPAT.add(PAPANR);{const mk=mat('#3a2616');
  [[-3,0],[3,0]].forEach(([x])=>mesh(new THREE.BoxGeometry(.3,9.4,.3),mk,x,4.7,0,PAPANR,false));
  mesh(new THREE.PlaneGeometry(6.4,4.8),new THREE.MeshStandardMaterial({map:tPapanRapat,roughness:.9,emissive:C('#ffffff'),emissiveIntensity:.18,emissiveMap:tPapanRapat}),0,6.2,.2,PAPANR,false);}
const MEJAR=new THREE.Group();MEJAR.position.set(7.6,0,-3.4);MEJAR.rotation.y=-.5;GRAPAT.add(MEJAR);{const mk=mat('#5a3a22');mesh(new THREE.BoxGeometry(6,.35,3.4),mk,0,3.1,0,MEJAR,false);
  [[-2.7,-1.4],[2.7,-1.4],[-2.7,1.4],[2.7,1.4]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(.3,3,.3),mk,x,1.5,z,MEJAR,false));
  mesh(new THREE.BoxGeometry(1.7,.04,2.2),new THREE.MeshStandardMaterial({map:tPolisi,roughness:.9}),-.8,3.3,.2,MEJAR,false);
  const pis=new THREE.Group();pis.position.set(1.6,3.32,.1);pis.rotation.y=.6;MEJAR.add(pis);mesh(new THREE.BoxGeometry(1.4,.04,.26),mat('#c8ccd0',{metalness:.8,roughness:.25}),.5,0,0,pis,false);
  mesh(new THREE.BoxGeometry(.7,.14,.2),mat('#3a2414'),-.5,0,0,pis,false);mesh(new THREE.BoxGeometry(.5,.3,.5),mat('#3a2a1a'),2.3,3.45,-.6,MEJAR,false);}
/* kertas akta terbakar di atas api */
const AKTAB=mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshBasicMaterial({map:tAkta,toneMapped:false,side:THREE.DoubleSide,transparent:true}),0,5.4,0,GRAPAT,false);

/* ---------- TOKOH ---------- */
const ARTHUR=tokoh({baju:BTK('#5a4632','panjang','kemeja'),celana:'#2e2a26',kulit:'#d8a874',rambut:['uban','#b8b4ac',81],kumis:'#a8a49c'});
const IBU=tokoh({baju:BTK('#7a5a6a','panjang'),celana:'#3a2e3a',kulit:'#f0cfae',rambut:['panjang','#3a2414',82]});
const KAKEK=tokoh({baju:BTK('#5a6a5a','panjang','kemeja'),celana:'#3a3430',kulit:'#c8986a',rambut:['uban','#d0d0cc',83],kumis:'#c8c8c4'});
/* sepuluh warga; WARGA[0] = Edwin Hale (pemakamannya, padahal masih hidup) */
const WARGA=[['#3a3a40','pendek','#5a3a22','#d9a878','#4a2e1a'],['#2e2a28','klimis','#1a1512','#c99063',''],['#4a3a2e','panjang','#3a2414','#e8c4a0',''],['#2a3038','uban','#a8a8a0','#d8a874','#a0a09a'],
  ['#3a2a2a','pendek','#2a1e16','#8a5a3a',''],['#403428','panjang','#7a4a2a','#f0c8a0',''],['#2a2a2a','klimis','#3a2a1a','#e0ad78','#3a2a1a'],['#3a3236','pendek','#1b1410','#b07a4e',''],
  ['#4a3a3a','panjang','#c8a060','#f2d2b4',''],['#2e3440','pendek','#5a3a22','#c08a5a','']]
  .map(([b,g,w,k,km],i)=>tokoh(Object.assign({baju:BTK(b,'panjang',i%3===0?'kemeja':undefined),celana:'#2a2622',kulit:k,rambut:[g,w,90+i]},km?{kumis:km}:{})));
const EDWIN=WARGA[0];
/* obor di tangan kanan warga (untuk rapat malam) */
const OBORT=WARGA.map(tk=>{const g=new THREE.Group();tk.lengan[0].tangan.add(g);g.position.set(0,-.3,.2);g.rotation.x=1.2;
  mesh(new THREE.CylinderGeometry(.09,.12,2.6,6),mat('#4a3220'),0,.6,0,g,false);mesh(new THREE.ConeGeometry(.34,1.0,8),BASIC('#ff7a1a'),0,2.3,0,g,false);
  mesh(new THREE.ConeGeometry(.18,.6,8),BASIC('#ffe07a'),0,2.1,0,g,false);g.visible=false;return g;});
const pegangObor=(tk,i)=>{kasi(tk,0,-.75,-.45);OBORT[i].visible=true;};
/* koran di tangan Arthur */
const KORANP=mesh(new THREE.PlaneGeometry(1.6,2.1),new THREE.MeshStandardMaterial({map:tKoranF,roughness:.9,side:THREE.DoubleSide}),0,0,0,scene,false);KORANP.visible=false;

POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));

/* ================= TAKARIR satu kata dari waktu kata ElevenLabs (VOW) ================= */
const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
const KATA=[];VOW.forEach((w,i)=>{w.filter(x=>!x[0].startsWith('[')).forEach(x=>{const s=x[0].replace(/["“”]/g,'').replace(/[.,!?:]+$/,'');if(s)KATA.push([s,A[i+1]+Math.min(x[1],DV[i])]);});KATA.push(['',A[i+1]+DV[i]+.15]);});
KATA.sort((a,b)=>a[1]-b[1]);
let takAkhir=null,takMuat=1;const TAK_MAKS=TEGAK?780:1500;
const MERAH=/^(buried|died|alive|funeral|empty|grave|photograph|hundreds|Arthur|Arthur's|stop|burying|tomorrow|insane|disappeared|gone|erased|eliminating|stranger|accused|crime|convicted|murdering|woman|only|truth|blame|crimes|destroyed|dead|innocent|anyone|Mine)$/i;
function takarir(t){let k=-1;for(let i=0;i<KATA.length;i++)if(KATA[i][1]<=t)k=i;
  const teks=k<0?'':KATA[k][0],a0=k<0?0:KATA[k][1];
  if(teks!==takAkhir){TAK.textContent=teks;takAkhir=teks;TAK.style.color=MERAH.test(teks)?'#ff4a3a':'#fff';takMuat=Math.min(1,TAK_MAKS/Math.max(1,TAK.offsetWidth));}
  TAK.style.opacity=teks?1:0;TAK.style.transform=`translate(-50%,-50%) scale(${(takMuat*(1+.12*Math.exp(-(t-a0)*22))).toFixed(3)})`;}

/* ================= MUAT MODEL POLYFORK (GLB base64 dari rakit.py) lalu klon ke dunia ================= */
const PF_MODEL={};
window.PF_SIAP=Promise.all(Object.entries(PF_DATA).map(([k,b])=>new Promise((ok,no)=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));
  new THREE.GLTFLoader().parse(u.buffer,'',g=>{g.scene.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});PF_MODEL[k]=g.scene;ok();},no);}))).then(()=>{
  PFQ.forEach(([k,par,x,y,z,ry,s,cb])=>{const o=PF_MODEL[k].clone();o.position.set(x,y,z);o.rotation.y=ry;o.scale.setScalar(s);par.add(o);if(cb)cb(o);});});

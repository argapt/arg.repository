/* =====================================================================================================
   ROWAN, tokoh utama — gaya 11 "Di kota ini" (kota balok 3D). Dipakai berulang di banyak cerita.
   Nama: Rowan. Ciri tetap: rambut oranye #ee7413 (gaya 'rowan': berduri ala anime, poni sampai alis), jaket jumper HIJAU berhoodie (resleting atas dibuka, kaos putih di dalam), celana cokelat.
   Disisipkan SESUDAH fungsi tokoh(), eks(), bicara() di index.html (lihat perakit di karakter/README.md).

   ATURAN MULUT (berlaku untuk SEMUA tokoh, bukan hanya tokoh utama):
   - Narasi VO tidak menggerakkan mulut. Wajah dasar saja (netral / senyum / tegang / ...).
   - Mulut bergerak HANYA saat kalimat dialog dalam tanda kutip diucapkan
       aku berkata, "..."     -> Rowan         (k:'rowan')
       dia berkata, "..."     -> tokoh lain    (k:'lain')
   - Jendela waktunya dibuat otomatis oleh .claude/skills/di-kota-ini/karakter/alat/ucapan.py dari naskah + Scribe, hasilnya const UCAP.
   Pakai: mulut(ROWAN, t, 'rowan', 'netral')  -- bukan bicara() langsung.
   ===================================================================================================== */
const HIJAU='#2f8a4a',HIJAU2='#216a38';
/* ---- rambut Rowan: gaya anime berduri (acuan user): poni lancip jatuh ke dahi sampai alis, satu helai di antara mata,
   duri samping mengarah keluar-bawah, mahkota & belakang mencuat ke atas/belakang. Warna tetap oranye #ee7413. ---- */
GAYA.rowan={K:18,m0:.1,hR:.06,uP:.08,kib:.08,sap:.2,u:a=>lerp(1.0,.42,Math.pow((1-Math.cos(a))/2,.8))};
const GDURI_R=new THREE.ConeGeometry(.3,1,6);
const DURI_ROWAN=(()=>{const D=[],R=(i,k)=>hash(i*9.17+k*3.31+.5);
  /* [azimut (0 = depan, +x kiri tokoh), tinggi pangkal, jari pangkal, arah (luar, atas), panjang, lebar] */
  for(let i=0;i<8;i++){const az=lerp(-1.0,1.0,i/7)+(R(i,1)-.5)*.1,mid=i===3||i===4;
    D.push([az,1.14,.66,[.32+.3*Math.abs(az),-1],mid?.52:.36+.1*R(i,2),mid?.8:1]);}                 // poni: lembaran jatuh ke dahi
  [-1,1].forEach(sg=>{for(let i=0;i<4;i++)D.push([sg*lerp(1.25,2.3,i/3),1.02-.05*i,.62,[1,-.45+.12*i],.45+.12*R(i,sg+4),1.25]);});  // samping
  for(let i=0;i<7;i++){const az=Math.PI+lerp(-1.5,1.5,i/6);D.push([az,1.12,.6,[1,.3+.25*R(i,7)],.45+.18*R(i,8),1.3]);}             // belakang-atas
  for(let i=0;i<5;i++){const az=Math.PI+lerp(-1,1,i/4);D.push([az,.72,.66,[.8,-.75],.4+.1*R(i,9),1]);}                           // belakang bawah
  for(let i=0;i<5;i++){const az=Math.PI+lerp(-1.4,1.4,i/4);D.push([az,1.26,.4,[.8,.75],.42+.15*R(i,11),1.35]);}                       // pucuk atas
  return D;})();
const rambutAsliRowan=rambut;
rambut=function(o){const g=rambutAsliRowan(o);if(o.g!=='rowan')return g;
  const mA=mat(o.w,{roughness:.85}),mB=mat('#d9640c',{roughness:.88});
  DURI_ROWAN.forEach(([az,y,rr,[lu,up],L,lb],i)=>{
    const out=new THREE.Vector3(Math.sin(az),0,Math.cos(az));
    const Y=out.clone().multiplyScalar(lu).add(new THREE.Vector3(0,up,0)).normalize();
    /* sumbu tipis (Z) = arah keluar yang tegak lurus helai, supaya helai pipih seperti lembaran rambut */
    const Z=out.clone().addScaledVector(Y,-out.dot(Y)).normalize(),X=new THREE.Vector3().crossVectors(Y,Z);
    const c=mesh(GDURI_R,i%3?mA:mB,0,0,0,g);c.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));c.scale.set(lb,L,.35);
    c.position.set(Math.sin(az)*rr,y,Math.cos(az)*rr).addScaledVector(Y,L*.45);});
  return g;};
const ROWAN_DEF={baju:{j:'polos',w1:HIJAU,lengan:'panjang'},kaos:'#f6f5f0',celana:'#7a4a24',rambut:['rowan','#ee7413',3]};
const ROWAN=tokoh(ROWAN_DEF);   // Rowan: seluruh cerita dari sudut pandangnya (VO orang pertama, 'I')

/* UCAP (const, wajib ada SEBELUM berkas ini; boleh []): [{k:"rowan"|"lain", a:detik mulai, b:detik selesai}] dalam detik video. Kosong = tidak ada dialog = mulut tidak pernah bergerak. */
const ucapAktif=(t,k)=>UCAP.some(u=>(!k||u.k===k)&&t>=u.a&&t<=u.b);
/* k: 'rowan' atau 'lain'; dasar: wajah di luar dialog. Panggil di tiap frame (dari render(t)). */
function mulut(tk,t,k='lain',dasar='netral'){if(ucapAktif(t,k))bicara(tk,t,dasar);else eks(tk,dasar);}

/* ---- jaket jumper hijau + hoodie (resleting atas dibuka, kaos putih di dalam) ---- */
function pasangJumper(TK){
  const cx=128,kul=PAL.kulit;
  const tex=kanvasTeks(256,256,(g,w,h)=>{
    g.fillStyle=HIJAU;g.fillRect(0,0,w,h);
    for(let i=0;i<500;i++){g.fillStyle=`rgba(0,40,10,${(.03+hash(i*2.3)*.06).toFixed(3)})`;g.fillRect(hash(i*7.1)*w,hash(i*4.7+3)*h,2,2);}
    /* kaos putih di sela resleting terbuka: lebar di leher, menyempit ke bawah, berakhir di ±58% tinggi */
    g.fillStyle='#f6f5f0';g.beginPath();g.moveTo(cx-44,0);g.lineTo(cx+44,0);g.lineTo(cx+7,h*.58);g.lineTo(cx-7,h*.58);g.closePath();g.fill();
    g.fillStyle='rgba(0,0,0,.08)';g.fillRect(cx-30,h*.22,60,4);   // lipatan kaos
    /* leher (kulit) dan kerah kaos bundar */
    g.fillStyle=kul;g.beginPath();g.ellipse(cx,0,26,22,0,0,Math.PI);g.fill();
    g.strokeStyle='#cfcdc4';g.lineWidth=4;g.beginPath();g.ellipse(cx,0,28,24,0,0,Math.PI);g.stroke();
    /* tepi jaket + gigi resleting terbuka */
    g.strokeStyle=HIJAU2;g.lineWidth=5;g.beginPath();g.moveTo(cx-44,0);g.lineTo(cx-7,h*.58);g.moveTo(cx+44,0);g.lineTo(cx+7,h*.58);g.stroke();
    g.fillStyle='#c9ced2';for(let k=0;k<9;k++){const u=k/8,y=u*h*.58;[-1,1].forEach(sg=>g.fillRect(cx+sg*(44-37*u)-(sg<0?6:-1)+(sg<0?-1:0),y,5,3));}
    /* resleting tertutup di bawah + kepala resleting */
    g.fillStyle=HIJAU2;g.fillRect(cx-2,h*.58,4,h*.42);g.fillStyle='#c9ced2';for(let y=h*.6;y<h;y+=9)g.fillRect(cx-3,y,6,3);
    g.fillStyle='#e4e7ea';g.fillRect(cx-7,h*.55,14,18);g.strokeStyle='#8a9096';g.lineWidth=2;g.strokeRect(cx-7,h*.55,14,18);
    /* saku kanguru + lis bawah */
    g.strokeStyle=HIJAU2;g.lineWidth=4;g.beginPath();g.moveTo(34,h*.72);g.lineTo(60,h*.9);g.moveTo(w-34,h*.72);g.lineTo(w-60,h*.9);g.stroke();
    g.fillStyle=HIJAU2;g.fillRect(0,h-14,w,14);
  });
  const dp=TK.B.children.find(o=>o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width>1.9);
  if(dp){dp.material.map=tex;dp.material.needsUpdate=true;}
  /* hoodie: tudung jatuh di belakang leher + kerah di kedua sisi leher */
  const mH=mat(HIJAU,{roughness:.85}),mH2=mat(HIJAU2,{roughness:.85});
  mesh(kotak(1.7,.95,.62,.12),mH,0,4.28,-.78,TK.B);
  mesh(kotak(1.3,.55,.36,.1),mH2,0,4.05,-.96,TK.B);
  [-1,1].forEach(sg=>mesh(kotak(.55,.34,.9,.08),mH2,sg*.72,4.1,.02,TK.B));
  /* tali hoodie */
  [-1,1].forEach(sg=>mesh(new THREE.BoxGeometry(.07,.6,.05),mat('#e8e6dc',{roughness:.8}),sg*.38,3.58,.55,TK.B,false));
}
pasangJumper(ROWAN);

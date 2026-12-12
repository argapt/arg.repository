/* ================= SUASANA DALAM RUMAH ================= */
MODE.dalam={l:['#0a0806','#1a120c'],kb:'#1a120c',hs:'#ffd9a8',hg:'#3a2616',hi:.5,sc:'#ffb96a',si:.12,ar:[-8,16,14],ex:1.05};
MODE.dalam.tex=texLangit(MODE.dalam.l[0],MODE.dalam.l[1],false);

/* ================= RMAKAN MAKAN: satu ruang dipakai berulang (rumah Rowan, rumah Bu Baker, dua rumah lain) =================
   Asal OR (jauh dari kota). Lantai y .35. Meja memanjang di x, kursi di sisi z=-4.5 menghadap +z (ke jendela di dinding depan z=+7).
   Kursi x: -4.8, -2.4, 0, 2.4, 4.8. Jendela: celah lebar di dinding depan, kamera luar mengintip lewat celah itu. */
const OR={x:400,z:400},RW=8,RD=7,RH=10,LY=.35,SZ=-4.5,SEAT=1.85,TOP=2.95,KURSI=[-4.8,-2.4,0,2.4,4.8];
const RMAKAN=new THREE.Group();RMAKAN.position.set(OR.x,0,OR.z);scene.add(RMAKAN);RMAKAN.visible=false;
const mDalam=mat('#6a4a38',{roughness:.95}),mLuar=MD(tBeton,{color:C('#b9583c'),roughness:.9}),mKayuR=MD(tKayu,{roughness:.8}),mLantai=MD(tPapan,{color:C('#8a6a4a'),roughness:.85});
const WARNA_RUMAH=[['#b9583c','#6a4a38'],['#5b7ba8','#5a6a52'],['#cfae86','#7a4a52'],['#a9654a','#4d5a72']];
function warnaRumah(i){const w=WARNA_RUMAH[i%WARNA_RUMAH.length];mLuar.color.copy(C(w[0]));mDalam.color.copy(C(w[1]));}
{const T=.3,jl=[-2.6,2.6],jy=[2.4,6.4];   // celah jendela: x -2.6..2.6, y 2.4..6.4
  bidang(2*RW+60,2*RD+60,mLantai,6,0,LY,0,RMAKAN);
  mesh(new THREE.BoxGeometry(2*RW,RH,T),mDalam,0,LY+RH/2,-RD,RMAKAN);                                  // dinding belakang
  [-1,1].forEach(s=>mesh(new THREE.BoxGeometry(T,RH,2*RD),mDalam,s*RW,LY+RH/2,0,RMAKAN));            // dinding samping
  mesh(new THREE.BoxGeometry(2*RW,T,2*RD),mDalam,0,LY+RH,0,RMAKAN);                                    // langit-langit
  const dep=(w,h,x,y)=>mesh(new THREE.BoxGeometry(w,h,T),mLuar,x,y,RD,RMAKAN);                         // dinding depan dengan celah
  dep((RW+jl[0]),RH,(-RW+jl[0])/2,LY+RH/2);dep((RW-jl[1]),RH,(RW+jl[1])/2,LY+RH/2);
  dep(jl[1]-jl[0],jy[0]-LY,0,(LY+jy[0])/2);dep(jl[1]-jl[0],LY+RH-jy[1],0,(jy[1]+LY+RH)/2);
  const mB=mat('#efe9dc',{roughness:.6});[[0,jy[1]+.1,jl[1]-jl[0]+.5,.22],[0,jy[0]-.1,jl[1]-jl[0]+.5,.22],[jl[0]-.1,(jy[0]+jy[1])/2,.22,jy[1]-jy[0]],[jl[1]+.1,(jy[0]+jy[1])/2,.22,jy[1]-jy[0]]]
    .forEach(([a,b,w,h])=>mesh(new THREE.BoxGeometry(w,h,.5),mB,a,b,RD+.12,RMAKAN));
  mesh(new THREE.BoxGeometry(jl[1]-jl[0]+1.2,.22,1),mB,0,jy[0]-.3,RD+.6,RMAKAN);                        // ambang
  /* meja + kursi */
  mesh(new THREE.BoxGeometry(12,.32,4.2),mKayuR,0,TOP-.16,-1.6,RMAKAN);
  [[-5.6,-3.3],[5.6,-3.3],[-5.6,.1],[5.6,.1]].forEach(([x,z])=>mesh(new THREE.BoxGeometry(.5,2.3,.5),mKayuR,x,LY+1.15,z,RMAKAN));
  mesh(new THREE.BoxGeometry(12.4,.06,4.6),mat('#efe6d2',{roughness:.95}),0,TOP+.02,-1.6,RMAKAN,false);       // taplak
  KURSI.forEach(x=>{mesh(new THREE.BoxGeometry(1.9,.3,1.9),mKayuR,x,SEAT-.15,SZ-.1,RMAKAN);mesh(new THREE.BoxGeometry(1.9,2.7,.25),mKayuR,x,SEAT+1.1,SZ-1.05,RMAKAN);
    [[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].forEach(([a,b])=>mesh(new THREE.BoxGeometry(.2,1.2,.2),mKayuR,x+a,LY+.6,SZ-.1+b,RMAKAN));});
  /* lampu gantung + cahaya */
  mesh(new THREE.CylinderGeometry(.05,.05,3,6),mat('#222'),0,LY+RH-1.5,-1.6,RMAKAN,false);
  mesh(new THREE.ConeGeometry(1.6,1.1,20,1,true),new THREE.MeshStandardMaterial({color:C('#e8c27a'),roughness:.6,side:THREE.DoubleSide}),0,LY+RH-3.3,-1.6,RMAKAN,false);
  mesh(new THREE.SphereGeometry(.42,14,10),new THREE.MeshBasicMaterial({color:C('#fff0c0'),toneMapped:false}),0,LY+RH-3.5,-1.6,RMAKAN,false);
  /* hiasan dinding belakang: bingkai dan rak */
  [[-4.5,6.6,3,2.2,'#7a9a6a'],[4.2,6.4,2,2.6,'#a07a5a']].forEach(([x,y,w,h,c])=>{mesh(new THREE.BoxGeometry(w+.3,h+.3,.15),mat('#3a2a20'),x,y,-RD+.2,RMAKAN,false);mesh(new THREE.BoxGeometry(w,h,.1),mat(c,{roughness:.9}),x,y,-RD+.3,RMAKAN,false);});
}
const LDALAM=new THREE.PointLight(C('#ffb25a'),2.6,46,1.6);LDALAM.position.set(OR.x,LY+RH-3.6,OR.z-1.6);scene.add(LDALAM);LDALAM.visible=false;
/* piring: PL[i] di depan kursi i; PEXTRA = piring tambahan yang meluncur masuk */
const PL=KURSI.map(x=>{const g=new THREE.Group();g.position.set(OR.x+x,TOP+.04,OR.z-2.7);scene.add(g);
  mesh(new THREE.CylinderGeometry(.85,.7,.12,24),mat('#f4f1ea',{roughness:.35}),0,.06,0,g);mesh(new THREE.CylinderGeometry(.55,.5,.04,20),mat('#e2dccd',{roughness:.4}),0,.14,0,g,false);
  mesh(new THREE.BoxGeometry(.09,.04,.7),mat('#c9c9cf',{metalness:.6,roughness:.3}),-1.15,.04,0,g,false);mesh(new THREE.BoxGeometry(.09,.04,.7),mat('#c9c9cf',{metalness:.6,roughness:.3}),1.15,.04,0,g,false);
  g.visible=false;return g;});
/* ================= HALAMAN LUAR RUMAH: rumput, trotoar, dua pohon, lampu jalan dingin ================= */
const LUAR=new THREE.Group();LUAR.position.set(OR.x,0,OR.z);scene.add(LUAR);LUAR.visible=false;
bidang(300,300,MD(tRumput,{color:C('#3d7a2c')}),8,0,LY-.02,0,LUAR);bidang(60,6,MD(tTrotoar),4,0,LY+.01,24,LUAR);
[[-13,16],[12,19],[-25,30],[24,34]].forEach(([x,z])=>{mesh(new THREE.BoxGeometry(1.4,6.5,1.4),MD(tKayu),x,LY+3.2,z,LUAR);mesh(new THREE.BoxGeometry(6,5.5,6),MD(tDaun,{color:C('#2f6a2a')}),x,LY+8.5,z,LUAR);});
[-9,-5,5,9].forEach(x=>mesh(new THREE.BoxGeometry(.3,2.6,.3),mKayuR,x*1.6,LY+1.3,12,LUAR));mesh(new THREE.BoxGeometry(34,.3,.2),mKayuR,0,LY+1.9,12,LUAR);
const LBULAN=new THREE.PointLight(C('#7d9bff'),.9,60,1.5);LBULAN.position.set(OR.x+6,14,OR.z+22);scene.add(LBULAN);LBULAN.visible=false;

/* ================= TOKOH ================= */
const BTK=(w1,l)=>({j:'polos',w1,lengan:l});
const IBU=tokoh({baju:BTK('#d98aa3'),celana:'#4a3b5a',kulit:'#efc595',rambut:['panjang','#5a3520',11]});
const AYAH=tokoh({baju:BJ.kotakBiru,celana:'#2b2f45',kulit:'#efc595',rambut:['pendek','#2b1d14',12]});
const BAKER_I=tokoh({baju:BTK('#c94f7c'),celana:'#3a2f2f',kulit:'#efc595',rambut:['hijab','#f2f0ea',13]});
const BAKER_A=tokoh({baju:BJ.batikCokelat,celana:'#2b2b30',kulit:'#e2b07e',rambut:['klimis','#1a1512',14]});
const BAKER_N=tokoh({baju:BJ.garisMerah,celana:'#121b37',kulit:'#efc595',rambut:['acak','#3b2418',15]});
const KAKEK=tokoh({baju:BJ.batikBiru,celana:'#3a3a3a',kulit:'#a8714a',rambut:['uban','#dcdad4',16]});
const ADIK=tokoh({baju:BTK('#e8b923'),celana:'#7a2e3a',kulit:'#efc595',rambut:['acak','#2b1d14',17]});
const IBU2=tokoh({baju:BTK('#3f9a4a'),celana:'#2d2d3a',kulit:'#efc595',rambut:['panjang','#1b1410',18]});
const AYAH2=tokoh({baju:BJ.koko,celana:'#3b3226',kulit:'#c99063',rambut:['peci','#1c1410',19],peci:true});
const ANAK2=tokoh({baju:BJ.kotakMerah,celana:'#1d2440',kulit:'#efc595',rambut:['panjang','#2b1d14',20]});
[ADIK,ANAK2,BAKER_N].forEach(k=>k.T.scale.setScalar(.74));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
/* duduk di kursi i (KURSI[i]) menghadap jendela (+z); skala kecil menurunkan telapak sesuai */
function duduki(tk,i,ek='netral',ry=0){const s=tk.T.scale.x;taruh(tk,OR.x+KURSI[i],LY,OR.z+SZ,ry,ek);duduk(tk,SEAT);tk.T.position.y=SEAT-1.5*s;return tk;}
function makan(tk,t,s=0,aktif=true){if(!aktif)return;const g=Math.sin(t*2.1+s);tk.lengan[0].rotation.x=-.6+.18*g;tk.lengan[0].siku.rotation.x=-.7+.35*g;tk.lengan[1].rotation.x=-.45;tk.lengan[1].siku.rotation.x=-.4;tk.L.rotation.x=.12+.08*g;}
const menoleh=(tk,r)=>{tk.L.rotation.y=r;};

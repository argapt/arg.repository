/* ================= GERAK: jalan, lari, mengendap dengan kecepatan & langkah yang cocok =================
   Sisipkan SESUDAH rowan.js. Fase kaki dihitung dari jarak tempuh, jadi telapak tidak meluncur dan
   lari terlihat lebih cepat (langkah panjang, lengan ditekuk, badan condong) daripada jalan.
   kec = satuan/detik (tokoh 5,3 satuan; jalan ±1,4 m/dtk ≈ 4,2), langkah = panjang satu langkah (satuan). */
const GAYA_GERAK={jalan:{kec:4.2,langkah:2.6,amp:.5,lengan:.55,siku:-.15,condong:.03,ayun:.06},
  lari:{kec:11,langkah:4.6,amp:.95,lengan:1.0,siku:-1.4,condong:.22,ayun:.24},
  mengendap:{kec:1.8,langkah:1.6,amp:.3,lengan:.2,siku:-.7,condong:.32,ayun:.03},
  santai:{kec:2.8,langkah:2.1,amp:.38,lengan:.35,siku:-.1,condong:0,ayun:.04}};
/* pose satu fase (rad) gaya mode; dipakai juga untuk jalan/lari di tempat */
function gerakPose(tk,mode,fase){const G=GAYA_GERAK[mode],s=Math.sin(fase);
  tk.kaki[0].rotation.x=G.amp*s;tk.kaki[1].rotation.x=-G.amp*s;tk.lengan[0].rotation.x=-G.lengan*s;tk.lengan[1].rotation.x=G.lengan*s;
  tk.lengan.forEach(l=>l.siku.rotation.x=G.siku);tk.B.rotation.x=G.condong;tk.B.position.y=G.ayun*Math.abs(Math.cos(fase));}
/* tempuh: tokoh berangkat dari (x0,z0) ke (x1,z1) pada detik t0 dengan gaya mode; menghadap arah gerak, berhenti di tujuan.
   P3 = fungsi taruh per lokasi (mis. T3K). Mengembalikan true bila sudah sampai. */
function tempuh(tk,P3,x0,z0,x1,z1,t0,t,mode='jalan',ek='netral'){const G=GAYA_GERAK[mode],L=Math.hypot(x1-x0,z1-z0),d=Math.min(L,Math.max(0,(t-t0)*G.kec)),u=L?d/L:1;
  P3(tk,lerp(x0,x1,u),lerp(z0,z1,u),Math.atan2(x1-x0,z1-z0),ek);if(d<L)gerakPose(tk,mode,d/G.langkah*Math.PI);return d>=L;}

/* ================= TEMPO: kamera & tokoh tidak lagi bergerak sama lambat =================
   Kurva dasar (x 0..1): lin, io (pelan-cepat-pelan), out (cepat lalu melambat), in (pelan lalu cepat), pantul (lewat sedikit lalu balik) */
const KURVA={lin:x=>x,io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out:x=>1-Math.pow(1-x,3),out5:x=>1-Math.pow(1-x,5),in:x=>x*x*x,
  pantul:x=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2);}};
/* tempo(t,t0,dur,kurva): 0..1 berkurva untuk gerakan tangan/kepala (serah, ambil, menoleh), bukan linear */
const tempo=(t,t0,dur,k='out')=>KURVA[k](cl((t-t0)/dur));
/* GAYA KAMERA per bidikan: argumen ke-6 KMK/KOK, string atau {g, a, b, skala, tangan, ikut, y}
   a..b = bagian bidikan (0..1) tempat kamera bergerak; di luar itu kamera diam. skala = porsi lintasan yang ditempuh.
   tangan = goyang genggam halus (meter); ikut = tokoh yang diikuti arah pandang (y = tinggi titik pandang, meter). */
const GAYA_KAMERA={
  pelan:{e:'lin'},                       // melayang rata (gaya lama) — renungan, kesepian
  dorong:{e:'io'},                       // dorong/geser halus, mulai & berhenti lembut — bidikan umum
  cepat:{e:'out',b:.35},                 // bergerak cepat di awal lalu diam — pengungkapan, reaksi
  sentak:{e:'out5',b:.14},               // dorong kilat — kaget, tersadar
  akhir:{e:'in',a:.25},                  // diam dulu, lalu makin cepat menjauh — penutup
  diam:{e:'io',skala:.25,tangan:.012},   // nyaris diam, napas kamera genggam — dialog, aksi tangan
  tegang:{e:'lin',tangan:.03}};          // geser pelan + goyang genggam — bisik-bisik, curiga
const _kameraLinear=kamera;
kamera=function(K,u,t){let g=K[5];if(!g)return _kameraLinear(K,u,t);if(typeof g==='string')g={g};const G={...GAYA_KAMERA[g.g||'dorong'],...g};
  const a=G.a??0,b=G.b??1,v=KURVA[G.e||'io'](cl((u-a)/(b-a)))*(G.skala??1);_kameraLinear(K,v,t);
  if(G.tangan){const s=G.tangan*3;cam.position.x+=s*(Math.sin(t*1.3)+.5*Math.sin(t*3.1+1));cam.position.y+=s*.7*(Math.sin(t*1.7+2)+.4*Math.sin(t*4.3));}
  if(G.ikut&&G.ikut.T.visible){const p=G.ikut.T.position,L0=K[2],L1=K[3],ly=lerp(L0[1],L1[1],v);
    cam.lookAt(p.x,G.y!=null?p.y+G.y*3:ly,p.z);}};
/* GAYA JALAN tambahan sesuai suasana; tempuh() kini berakselerasi (tidak langsung kecepatan penuh) */
Object.assign(GAYA_GERAK,{
  bergegas:{kec:5.8,langkah:3.0,amp:.62,lengan:.75,siku:-.45,condong:.1,ayun:.09},   // tergesa, bertekad
  ragu:{kec:2.3,langkah:1.9,amp:.34,lengan:.22,siku:-.1,condong:.04,ayun:.035},       // pelan, ragu-ragu
  lesu:{kec:2.0,langkah:1.7,amp:.28,lengan:.12,siku:0,condong:.16,ayun:.025},         // lelah, sedih
  riang:{kec:7.2,langkah:3.0,amp:.75,lengan:.9,siku:-.7,condong:.06,ayun:.32}});      // anak melompat-lompat
const AWAL_GERAK={jalan:.35,santai:.4,ragu:.5,lesu:.6,mengendap:.5,bergegas:.25,lari:.3,riang:.2};
tempuh=function(tk,P3,x0,z0,x1,z1,t0,t,mode='jalan',ek='netral'){const G=GAYA_GERAK[mode],ta=AWAL_GERAK[mode]??.3,L=Math.hypot(x1-x0,z1-z0),tau=Math.max(0,t-t0);
  const jarak=tau<ta?G.kec*tau*tau/(2*ta):G.kec*(tau-ta/2),d=Math.min(L,jarak),u=L?d/L:1;
  P3(tk,lerp(x0,x1,u),lerp(z0,z1,u),Math.atan2(x1-x0,z1-z0),ek);if(d<L)gerakPose(tk,mode,d/G.langkah*Math.PI);return d>=L;};
/* NAPAS sesuai suasana: tenang (bawaan), cemas (cepat, kepala gelisah), lelah (lambat dalam, bahu turun), riang (memantul) */
function napasG(tk,t,s=0,g='tenang'){if(g==='tenang')return napas(tk,t,s);
  if(g==='cemas'){tk.B.position.y=.02*Math.sin(t*4.2+s);tk.lengan[0].rotation.x=.04*Math.sin(t*3.3+s);tk.lengan[1].rotation.x=-.04*Math.sin(t*3.7+s);
    tk.L.rotation.y=.16*Math.sin(t*1.9+s)*Math.sin(t*.7+s);tk.L.rotation.x=.04*Math.sin(t*2.6);}
  else if(g==='lelah'){const k=Math.sin(t*1.3+s);tk.B.position.y=.05*k;tk.B.rotation.x=.06+.03*k;tk.L.rotation.x=.07+.03*k;tk.lengan.forEach(l=>l.rotation.z*=.4);}
  else if(g==='riang'){tk.B.position.y=(tk.T.scale.x<.8?.12:.05)*Math.abs(Math.sin(t*4.5+s));tk.L.rotation.z=.08*Math.sin(t*4.5+s);tk.lengan[0].rotation.x=.15*Math.sin(t*4.5+s);tk.lengan[1].rotation.x=-.15*Math.sin(t*4.5+s);}}
/* ayunan alat berirama tak rata (palu, cangkul): naik pelan, hantam cepat. Mengembalikan 1 = di atas, 0 = menghantam */
function hantam(t,hz,s=0){const f=((t*hz+s)%1+1)%1;return f<.7?KURVA.io(f/.7):1-KURVA.in((f-.7)/.3);}

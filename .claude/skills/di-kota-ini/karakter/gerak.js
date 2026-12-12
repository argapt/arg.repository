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

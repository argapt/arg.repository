/* CONTOH ADEGAN (teruji): warga tambahan, keramaian dekat kamera, dan 10 bidikan pamer kota. Salin pola ini ke tengah.js/ekor.js cerita baru. */
if(q.get('nt')==='1')renderer.toneMapping=THREE.NoToneMapping;
const KMO=[6000,0,0];const KMOD=kotaModern(KMO);const T3O=pada(KMO),KOK=KB(KMO);const GKOTA2=KMOD.grup,LKOTA2=KMOD.lampu;
/* warga kita di titik orang kit (di luar ruangan) */
const EKSTRA=[['#6a4a3a','pendek','#3a2a1a','#d9a878'],['#3a5a7a','panjang','#c89a50','#f0c8a0'],['#7a3a3a','klimis','#1a1410','#b07a4e'],['#4a6a4a','uban','#c8c8c0','#e0ad78'],
  ['#8a6a3a','pendek','#5a3a22','#c08a5a'],['#5a4a6a','panjang','#2a1a10','#e8c4a0'],['#3a3a3a','pendek','#1b1410','#8a5a3a'],['#6a5a4a','klimis','#7a4a2a','#efc595']]
  .map(([b,g,w,k],i)=>tokoh({baju:BTK(b,'panjang'),celana:'#3a3028',kulit:k,rambut:[g,w,120+i]}));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
const KERAMAIAN=[...WARGA,...EKSTRA];
const EKR=['senyum','netral','tertawa','senyum','netral','senyum','bingung','netral','senyum','tertawa'];
function ramai(t,x=0,z=0,ek,lewat=[]){isiWargaDekat(KMOD,KERAMAIAN,t,x,z,ek||(i=>EKR[i%EKR.length]),lewat,2);}

const m3=a=>a.map(v=>v*3);const KMK=(p0,p1,l0,l1,f)=>KOK(m3(p0),m3(p1),m3(l0),m3(l1),f);const CO=[[KMO[0],3,KMO[2]],60,[300,1500]];
const O=(tk,x,z,ry,ek)=>T3O(tk,x*3,z*3,ry,ek);const JL=(tk,x0,z0,x1,z1,t0,t,ek)=>tempuh(tk,T3O,x0*3,z0*3,x1*3,z1*3,t0,t,'jalan',ek);
const BIDIKAN=[
 {t:0,mode:'siang',loc:'K2',c:CO,k:KMK([-70,75,120],[-66,73,116],[40,0,-10],[40,0,-12],50),f:t=>{ramai(t,0,0);}},
 {t:3,mode:'siang',loc:'K2',c:CO,k:KMK([-96,42,62],[-100,40,58],[-140,0,4],[-140,0,2],50),f:t=>{ramai(t,-131,4);}},
 {t:6,mode:'siang',loc:'K2',c:CO,k:KMK([-126.5,2.4,-3],[-126.9,2.4,-3.6],[-131,4.6,15],[-131,4.6,15],52),f:t=>{ramai(t,-120,0);O(ROWAN,-130.6,8.6,hadap(-130.6,8.6,-127.5,0),'senyum');napas(ROWAN,t);}},
 {t:9,mode:'siang',loc:'K2',c:CO,k:KMK([-98,1.8,-1.2],[-99,1.8,-1.2],[-200,2.6,0],[-200,2.6,0],50),f:t=>{ramai(t,-110,0);JL(ROWAN,-114,5.8,-104,5.8,9,t,'netral');}},
 {t:12,mode:'siang',loc:'K2',c:CO,k:KMK([4,1.9,28.8],[4,1.9,27.8],[0,5,-18],[0,5,-18],52),f:t=>{ramai(t,0,14);JL(ROWAN,-4.8,10,-4.8,19,12,t,'netral');}},
 {t:15,mode:'siang',loc:'K2',c:CO,k:KMK([38,2.2,1.3],[39,2.2,1.3],[150,8,0],[150,8,0],50),f:t=>{ramai(t,44,0);}},
 {t:18,mode:'sore',loc:'K2',c:CO,k:KMK([-66,2.2,-41.5],[-66.5,2.2,-41.8],[-72,6,-62],[-72,6,-62],56),f:t=>{ramai(t,-72,-48);O(ROWAN,-70,-51.5,hadap(-70,-51.5,-66,-41.5),'netral');napas(ROWAN,t);}},
 {t:21,mode:'senja',loc:'K2',c:CO,k:KMK([49.4,2,40],[49.4,2,39],[47,8,-40],[47,8,-40],50),f:t=>{KMOD.nyalakan(48,30,1.8);ramai(t,48,26);O(ROWAN,45,33,hadap(45,33,49.4,40),'curiga');napas(ROWAN,t);}},
 {t:24,mode:'malam',loc:'K2',c:CO,k:KMK([-126,2.4,-2.5],[-126.4,2.4,-3],[-131,4.6,15],[-131,4.6,15],52),f:t=>{KMOD.nyalakan(-131,4,2.2);O(ROWAN,-130.6,8.6,hadap(-130.6,8.6,-126.5,1.5),'tegang');napas(ROWAN,t);}},
 {t:27,mode:'sore',loc:'K2',c:CO,k:KMK([-80,2.2,-1.4],[-79,2.2,-1.4],[60,14,0],[60,14,0],46),f:t=>{ramai(t,-70,0);}},
 {t:30,mode:'siang',loc:'K2',hitam:true,c:CO,k:KMK([0,5,18],[0,5,18],[0,3,0],[0,3,0],50),f:t=>{}},
];
/* di render(t) contoh, sesudah kamera: S.f(t,u);kamera(S.k,u,t);cam.updateMatrixWorld();if(GKOTA2.visible)KMOD.saring(cam); */

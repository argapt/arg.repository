/* KOTA MODERN Rowan di x 6000 (kota-modern/), warga ramai di titik orang terdekat dari bidikan */
const KMO=[6000,0,0];const KMOD=kotaModern(KMO);const T3O=pada(KMO),KOK=KB(KMO);const GKOTA2=KMOD.grup,LKOTA2=KMOD.lampu;
const EKSTRA=[['#6a4a3a','pendek','#3a2a1a','#d9a878'],['#3a5a7a','panjang','#c89a50','#f0c8a0'],['#7a3a3a','klimis','#1a1410','#b07a4e'],['#4a6a4a','uban','#c8c8c0','#e0ad78'],
  ['#8a6a3a','pendek','#5a3a22','#c08a5a'],['#5a4a6a','panjang','#2a1a10','#e8c4a0'],['#3a3a3a','pendek','#1b1410','#8a5a3a'],['#6a5a4a','klimis','#7a4a2a','#efc595']]
  .map(([b,g,w,k],i)=>tokoh({baju:BTK(b,'panjang'),celana:'#3a3028',kulit:k,rambut:[g,w,120+i]}));
POOL.forEach(tk=>EKS.forEach(n=>wajah(n,tk.o.kumis)));
const EKR=['senyum','netral','tertawa','senyum','netral','senyum','bingung','netral'];
function ramai(t,x=0,z=0,ek){isiWargaDekat(KMOD,EKSTRA,t,x,z,ek||(i=>EKR[i%EKR.length]),[],2);}

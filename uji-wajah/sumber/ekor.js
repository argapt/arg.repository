let tTerakhir=-1;const HITAM=$('#hitam'),TAK=$('#tak');$('#hit').style.display='none';
function render(t){tTerakhir=t;POOL.forEach(tk=>tk.T.visible=false);suasana('siang');$('#hud').style.display='none';sun.castShadow=false;cahaya([400,0,3000],20);lampu(null,t);
  KEP.forEach(tk=>{taruh(tk,400+tk.pos[0],tk.pos[1]-4.15,3000,0,tk.nama);tk.B.children.forEach(o=>{o.visible=o===tk.L;});});
  kamera([[400,0,3040],[400,0,3040],[400,0,3000],[400,0,3000],15.5],0,t);cam.updateMatrixWorld();renderFrame(t);HITAM.style.opacity=0;TAK.style.opacity=0;}
const DETIK_CEK=[1];

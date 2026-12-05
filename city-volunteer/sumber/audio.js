/* AUDIO_PLAN City Volunteer: 13 klip VO (A[n]) dari flow "Kota Kecil", efek per adegan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[2]+.1,src:'assets/audio/sfx-pintu.mp3',vol:.25},
    {at:A[3]+2.2,src:'assets/audio/sfx-langkah.mp3',vol:.3},{at:A[3]+4.4,src:'assets/audio/sfx-ketuk.mp3',vol:.35},
    {at:A[4]+.2,src:'assets/audio/sfx-kertas.mp3',vol:.35},{at:A[4]+3.6,src:'assets/audio/sfx-sting.mp3',vol:.12},
    {at:A[5]+.1,src:'assets/audio/sfx-kertas.mp3',vol:.3},{at:A[5]+1.8,src:'assets/audio/sfx-sting.mp3',vol:.14},
    {at:A[6]+2.7,src:'assets/audio/sfx-sting.mp3',vol:.12},{at:A[7]+.3,src:'assets/audio/sfx-ketuk.mp3',vol:.2},{at:A[7]+2.8,src:'assets/audio/sfx-sting.mp3',vol:.15},
    {at:A[8]+3.6,src:'assets/audio/sfx-gemuruh.mp3',vol:.2},{at:A[9]+4.4,src:'assets/audio/sfx-gempa.mp3',vol:.2},
    {at:A[10]+1.3,src:'assets/audio/sfx-getar.mp3',vol:.35},
    {at:A[11]+.1,src:'assets/audio/sfx-burung.mp3',vol:.6},{at:A[11]+.6,src:'assets/audio/sfx-kertas.mp3',vol:.35},{at:A[11]+4.6,src:'assets/audio/sfx-sting.mp3',vol:.15},
    {at:A[12]+1.5,src:'assets/audio/sfx-gempa.mp3',vol:.35},{at:A[12]+4.1,src:'assets/audio/sfx-gemuruh.mp3',vol:.25},
    {at:A[13]+2.15,src:'assets/audio/sfx-burung.mp3',vol:.6},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-angin.mp3',from:A[13]-.3,to:A[13]+2.1,vol:.25}]
};

/* AUDIO_PLAN The Morgue: 14 klip VO (A[n]) dari flow "The Morgue — VO", efek per adegan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[1]+4.3,src:'assets/audio/sfx-laci.mp3',vol:.14},
    {at:A[3]+.1,src:'assets/audio/sfx-laci.mp3',vol:.16},{at:A[3]+1.5,src:'assets/audio/sfx-detak.mp3',vol:.25},{at:A[3]+2.45,src:'assets/audio/sfx-sting.mp3',vol:.12},
    {at:A[4]+3.9,src:'assets/audio/sfx-kertas.mp3',vol:.3},{at:A[5]+.1,src:'assets/audio/sfx-hp.mp3',vol:.3},{at:A[5]+5.75,src:'assets/audio/sfx-sting.mp3',vol:.12},
    {at:A[6]+.2,src:'assets/audio/sfx-langkah.mp3',vol:.3},{at:A[6]+3.1,src:'assets/audio/sfx-kertas.mp3',vol:.35},{at:A[7]+.1,src:'assets/audio/sfx-kertas.mp3',vol:.3},{at:A[7]+3.2,src:'assets/audio/sfx-sting.mp3',vol:.15},
    {at:A[8]+.1,src:'assets/audio/sfx-gempa.mp3',vol:.28},{at:A[8]+2.45,src:'assets/audio/sfx-gemuruh.mp3',vol:.25},
    {at:A[10]+.2,src:'assets/audio/sfx-langkah.mp3',vol:.25},
    {at:A[11]+.1,src:'assets/audio/sfx-laci.mp3',vol:.13},{at:A[11]+2.3,src:'assets/audio/sfx-detak.mp3',vol:.24},
    {at:A[12]+2.4,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[13]+.1,src:'assets/audio/sfx-gemuruh.mp3',vol:.15},{at:A[13]+5.7,src:'assets/audio/sfx-sting.mp3',vol:.11},
    {at:A[14]+5.4,src:'assets/audio/sfx-detak.mp3',vol:.14},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-kamar.mp3',from:0,to:A[1]+6.2,vol:.3},{src:'assets/audio/sfx-kamar.mp3',from:A[2],to:A[4],vol:.3},
    {src:'assets/audio/sfx-kamar.mp3',from:A[4]+3.9,to:A[6],vol:.3},{src:'assets/audio/sfx-kamar.mp3',from:A[11],to:A[12]+2.4,vol:.3}]
};

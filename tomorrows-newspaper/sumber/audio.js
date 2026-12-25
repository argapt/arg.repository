/* AUDIO_PLAN Tomorrow's Newspaper: 10 klip VO (A[n]), koin+mesin, massa, pintu serentak, gemuruh bawah tanah, sting, mesin cetak, angin malam, musik latar */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[1]+4.25,src:'assets/audio/sfx-koin.mp3',vol:.5},
    {at:A[3]+.05,src:'assets/audio/sfx-cetak.mp3',vol:.15},{at:A[3]+6.35,src:'assets/audio/sfx-sting.mp3',vol:.15},
    {at:A[4]+4.7,src:'assets/audio/sfx-massa.mp3',vol:.2},{at:A[5]-.1,src:'assets/audio/sfx-massa.mp3',vol:.25,dari:0,panjang:3.5,pudar:.6},
    {at:A[7]+2.65,src:'assets/audio/sfx-pintu.mp3',vol:.3},
    {at:A[8]+.9,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[8]+2.0,src:'assets/audio/sfx-gemuruh.mp3',vol:.25},
    {at:A[9]+.15,src:'assets/audio/sfx-cetak.mp3',vol:.15},{at:A[10]+.25,src:'assets/audio/sfx-cetak.mp3',vol:.15},
    {at:+(A[10]+DV[9]-.1).toFixed(3),src:'assets/audio/sfx-sting.mp3',vol:.5}],
  music:{src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-angin.mp3',from:A[4]-.2,to:DUR,vol:.35}]
};

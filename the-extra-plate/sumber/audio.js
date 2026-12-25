/* AUDIO_PLAN The Extra Plate: 10 klip VO (A[n]), piring dan sendok, langkah, kursi, pintu, sting twist, suasana malam (loops) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[2]-.05,src:'assets/audio/sfx-cutlery.mp3',vol:.5},{at:A[6],src:'assets/audio/sfx-cutlery.mp3',vol:.4},{at:A[9]+3.0,src:'assets/audio/sfx-cutlery.mp3',vol:.35},
    {at:A[5]+.1,src:'assets/audio/sfx-steps.mp3',vol:.6},{at:A[8]-.33,src:'assets/audio/sfx-chair.mp3',vol:.25},
    {at:A[8]+2.2,src:'assets/audio/sfx-sting.mp3',vol:.17},{at:A[9]+1.7,src:'assets/audio/sfx-door.mp3',vol:.5},
    {at:+(A[10]+DV[9]+.1-.27).toFixed(3),src:'assets/audio/sfx-sting.mp3',vol:.6}],
  music: null,
  loops: [{src:'assets/audio/sfx-night.mp3',from:A[3]-.2,to:A[4]-.2,vol:.35},{src:'assets/audio/sfx-night.mp3',from:A[5]-.3,to:DUR,vol:.35}]
};

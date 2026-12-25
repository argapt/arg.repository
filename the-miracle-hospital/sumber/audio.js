/* AUDIO_PLAN The Miracle Hospital: 10 klip VO (A[n]), efek per adegan, musik latar user (musik-latar.mp3), suasana kerumunan & ruang bawah tanah */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[3]+2.7,src:'assets/audio/sfx-monitor.mp3',vol:.15},{at:A[3]+4.7,src:'assets/audio/sfx-sting.mp3',vol:.1},
    {at:A[4]+2.65,src:'assets/audio/sfx-jatuh.mp3',vol:.2},{at:A[4]+3.45,src:'assets/audio/sfx-sting.mp3',vol:.14},
    {at:A[5]+.2,src:'assets/audio/sfx-langkah.mp3',vol:.3},{at:A[5]+3.3,src:'assets/audio/sfx-pintu.mp3',vol:.4},
    {at:A[6]+3.3,src:'assets/audio/sfx-rintih.mp3',vol:.12},{at:A[7]+2.2,src:'assets/audio/sfx-sting.mp3',vol:.18},
    {at:A[9]+.2,src:'assets/audio/sfx-rintih.mp3',vol:.12},{at:A[9]+5.2,src:'assets/audio/sfx-sting.mp3',vol:.2},
    {at:A[10]+.1,src:'assets/audio/sfx-burung.mp3',vol:1},{at:A[10]+1.9,src:'assets/audio/sfx-tangis.mp3',vol:.25},
    {at:+(A[10]+DV[9]+.9).toFixed(3),src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-protes.mp3',from:A[2]-.3,to:A[3]+2.4,vol:.18},{src:'assets/audio/sfx-protes.mp3',from:A[4],to:A[5]-.2,vol:.14},
    {src:'assets/audio/sfx-dengung.mp3',from:A[6]-.3,to:A[10]-.2,vol:.18}]
};

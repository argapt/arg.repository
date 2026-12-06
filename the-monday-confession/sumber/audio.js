/* AUDIO_PLAN The Monday Confession: 13 klip VO (A[n]), suasana kantor polisi, efek per adegan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[1]+.2,src:'assets/audio/sfx-langkah.mp3',vol:.3},{at:A[2]+3.0,src:'assets/audio/sfx-kertas.mp3',vol:.3},{at:A[2]+4.6,src:'assets/audio/sfx-sting.mp3',vol:.14},
    {at:A[3]+.1,src:'assets/audio/sfx-pintu.mp3',vol:.2},{at:A[6]+.2,src:'assets/audio/sfx-sting.mp3',vol:.15},
    {at:A[7]+5.0,src:'assets/audio/sfx-api.mp3',vol:.15},{at:A[8]+.35,src:'assets/audio/sfx-ketuk.mp3',vol:.3},{at:A[8]+1.9,src:'assets/audio/sfx-jam.mp3',vol:.25},
    {at:A[8]+3.4,src:'assets/audio/sfx-putar.mp3',vol:.22},{at:A[9]+2.3,src:'assets/audio/sfx-putar.mp3',vol:.15},{at:A[9]+3.4,src:'assets/audio/sfx-sting.mp3',vol:.14},
    {at:A[10]+6.1,src:'assets/audio/sfx-teriak.mp3',vol:.07},{at:A[11]+.2,src:'assets/audio/sfx-sel.mp3',vol:.11},{at:A[11]+4.3,src:'assets/audio/sfx-ketuk.mp3',vol:.4},
    {at:A[12]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.2},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-kantor.mp3',from:0,to:A[3]-.2,vol:.25},{src:'assets/audio/sfx-dengung.mp3',from:A[7]-.2,to:A[7]+2.9,vol:.2},
    {src:'assets/audio/sfx-dengung.mp3',from:A[10]-.2,to:A[11]-.2,vol:.15}]
};

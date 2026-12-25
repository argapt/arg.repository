/* AUDIO_PLAN Pasar Mimpi: 25 klip VO bahasa Indonesia (A[n]) dari flow "Pasar Mimpi — VO Indonesia", efek pelan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:.25,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[3]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.1},{at:A[8]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.1},
    {at:A[11]+.2,src:'assets/audio/sfx-detak.mp3',vol:.08},{at:A[14]+.2,src:'assets/audio/sfx-sting.mp3',vol:.08},{at:A[15]+.05,src:'assets/audio/sfx-sting.mp3',vol:.07},
    {at:A[20]+.3,src:'assets/audio/sfx-pintu.mp3',vol:.1},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.3}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-kerumunan.mp3',from:A[3],to:A[8],vol:.07},{src:'assets/audio/sfx-kerumunan.mp3',from:A[22],to:A[24],vol:.05},
    {src:'assets/audio/sfx-angin.mp3',from:A[14],to:A[20],vol:.09},{src:'assets/audio/sfx-angin.mp3',from:A[25],to:TH,vol:.07}]
};

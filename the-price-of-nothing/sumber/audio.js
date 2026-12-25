/* AUDIO_PLAN The Price of Nothing: 18 klip VO (A[n]) dari flow "The Price of Nothing — VO", efek pelan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[3]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.12},{at:A[9]+2.6,src:'assets/audio/sfx-pintu.mp3',vol:.12},
    {at:A[11]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.1},{at:A[13]+.2,src:'assets/audio/sfx-detak.mp3',vol:.1},
    {at:A[15]+.3,src:'assets/audio/sfx-pintu.mp3',vol:.1},{at:A[16]+.1,src:'assets/audio/sfx-sting.mp3',vol:.07},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.35}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-kerumunan.mp3',from:0,to:A[9],vol:.07},{src:'assets/audio/sfx-kerumunan.mp3',from:A[14],to:A[15],vol:.06},
    {src:'assets/audio/sfx-angin.mp3',from:A[13],to:A[14],vol:.08},{src:'assets/audio/sfx-angin.mp3',from:A[17],to:TH,vol:.09}]
};

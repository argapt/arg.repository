/* AUDIO_PLAN The Fifth Window: 20 klip VO (A[n]), efek per adegan, musik latar user (musik-latar.mp3), angin malam */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:A[3]+1.2,src:'assets/audio/sfx-piring.mp3',vol:.45},{at:A[4]+.1,src:'assets/audio/sfx-meteran.mp3',vol:.3},{at:A[4]+.3,src:'assets/audio/sfx-langkah.mp3',vol:.3},{at:A[9]+.3,src:'assets/audio/sfx-meteran.mp3',vol:.3},
    {at:A[6]+3.0,src:'assets/audio/sfx-sting.mp3',vol:.12},{at:A[8]+7.0,src:'assets/audio/sfx-jam.mp3',vol:.3},{at:A[8]+9.9,src:'assets/audio/sfx-sting.mp3',vol:.15},{at:A[10]+3.6,src:'assets/audio/sfx-sting.mp3',vol:.12},
    {at:A[12]+3.9,src:'assets/audio/sfx-derit.mp3',vol:.45},{at:A[12]+9.3,src:'assets/audio/sfx-gemuruh.mp3',vol:.22},{at:A[13]+.2,src:'assets/audio/sfx-gemuruh.mp3',vol:.22},
    {at:A[14]+1.2,src:'assets/audio/sfx-ketuk.mp3',vol:.55},{at:A[15]+2.5,src:'assets/audio/sfx-sting.mp3',vol:.18},{at:A[15]+5.5,src:'assets/audio/sfx-teriak.mp3',vol:.4},
    {at:A[16]+8.3,src:'assets/audio/sfx-kaca.mp3',vol:.4},{at:A[17]+2.6,src:'assets/audio/sfx-sting.mp3',vol:.15},{at:A[19]+5.6,src:'assets/audio/sfx-tangis.mp3',vol:.3},
    {at:+(A[20]+1.4).toFixed(3),src:'assets/audio/sfx-sting.mp3',vol:.5}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-angin.mp3',from:0,to:DUR,vol:.22}]
};

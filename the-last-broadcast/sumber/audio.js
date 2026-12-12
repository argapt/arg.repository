/* AUDIO_PLAN The Last Broadcast: 15 klip VO (A[n]) dari flow "The Last Broadcast — VO", efek per adegan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:.1,src:'assets/audio/sfx-gemuruh.mp3',vol:.14},
    {at:A[2]+2.3,src:'assets/audio/sfx-sinyal.mp3',vol:.07},{at:A[3]+2.6,src:'assets/audio/sfx-sinyal.mp3',vol:.08},
    {at:A[5]+.1,src:'assets/audio/sfx-hp.mp3',vol:.25},{at:A[5]+2.9,src:'assets/audio/sfx-getar.mp3',vol:.2},
    {at:A[6]+.1,src:'assets/audio/sfx-ketuk.mp3',vol:.2},{at:A[6]+2.4,src:'assets/audio/sfx-kertas.mp3',vol:.3},
    {at:A[7]+.1,src:'assets/audio/sfx-putar.mp3',vol:.22},{at:A[7]+2.5,src:'assets/audio/sfx-sting.mp3',vol:.1},
    {at:A[9]+.1,src:'assets/audio/sfx-gemuruh.mp3',vol:.2},{at:A[9]+1.44,src:'assets/audio/sfx-api.mp3',vol:.16},{at:A[9]+2.88,src:'assets/audio/sfx-kereta.mp3',vol:.12},
    {at:A[9]+4.04,src:'assets/audio/sfx-sting.mp3',vol:.1},
    {at:A[11]+6.0,src:'assets/audio/sfx-gempa.mp3',vol:.22},
    {at:A[12]+2.2,src:'assets/audio/sfx-detak.mp3',vol:.13},{at:A[12]+4.4,src:'assets/audio/sfx-sting.mp3',vol:.1},
    {at:A[14]+.05,src:'assets/audio/sfx-putus.mp3',vol:.3},{at:A[14]+1.7,src:'assets/audio/sfx-burung.mp3',vol:.18},
    {at:A[15]+1.36,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-statis.mp3',from:A[2],to:A[3],vol:.12},{src:'assets/audio/sfx-statis.mp3',from:A[3]+2.68,to:A[5],vol:.1},
    {src:'assets/audio/sfx-statis.mp3',from:A[10]+5.6,to:A[11],vol:.1},{src:'assets/audio/sfx-statis.mp3',from:A[12],to:A[14],vol:.14},
    {src:'assets/audio/sfx-statis.mp3',from:A[15],to:TH,vol:.1}]
};

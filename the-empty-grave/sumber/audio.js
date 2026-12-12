/* AUDIO_PLAN The Empty Grave: 18 klip VO (A[n]) dari flow "The Empty Grave — VO", efek per adegan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:.1,src:'assets/audio/sfx-lonceng.mp3',vol:.22},{at:A[1]+2.0,src:'assets/audio/sfx-lonceng.mp3',vol:.14},
    {at:A[2]+.1,src:'assets/audio/sfx-sekop.mp3',vol:.2},{at:A[3]+1.04,src:'assets/audio/sfx-langkah.mp3',vol:.16},{at:A[3]+2.9,src:'assets/audio/sfx-sting.mp3',vol:.08},
    {at:A[4]+1.84,src:'assets/audio/sfx-kertas.mp3',vol:.25},{at:A[4]+5.04,src:'assets/audio/sfx-kertas.mp3',vol:.22},
    {at:A[5]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.16},{at:A[5]+1.76,src:'assets/audio/sfx-pintu.mp3',vol:.16},{at:A[5]+5.6,src:'assets/audio/sfx-derit.mp3',vol:.1},
    {at:A[6]+.2,src:'assets/audio/sfx-derit.mp3',vol:.1},{at:A[6]+3.68,src:'assets/audio/sfx-kertas.mp3',vol:.22},
    {at:A[8]+.1,src:'assets/audio/sfx-laci.mp3',vol:.1},{at:A[8]+2.4,src:'assets/audio/sfx-kertas.mp3',vol:.22},{at:A[9]+2.32,src:'assets/audio/sfx-laci.mp3',vol:.18},
    {at:A[10]+.1,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[11]+2.7,src:'assets/audio/sfx-sting.mp3',vol:.12},
    {at:A[12]+.1,src:'assets/audio/sfx-detak.mp3',vol:.13},{at:A[14]+1.68,src:'assets/audio/sfx-kertas.mp3',vol:.2},
    {at:A[16]+1.76,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[17]+1.84,src:'assets/audio/sfx-lonceng.mp3',vol:.12},
    {at:A[18]+2.4,src:'assets/audio/sfx-sting.mp3',vol:.14},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-angin.mp3',from:A[1]+2.0,to:A[4]+2.9,vol:.1},{src:'assets/audio/sfx-kerumunan.mp3',from:A[1]+2.0,to:A[3]+2.9,vol:.08},
    {src:'assets/audio/sfx-gemuruh.mp3',from:A[12],to:A[14]+3.44,vol:.12},{src:'assets/audio/sfx-gemuruh.mp3',from:A[16]+1.76,to:A[17],vol:.12},
    {src:'assets/audio/sfx-angin.mp3',from:A[17],to:TH,vol:.12}]
};

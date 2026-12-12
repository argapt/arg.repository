/* AUDIO_PLAN The Next Recipient: 18 klip VO (A[n]) dari flow "The Next Recipient — VO", efek per adegan, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:.1,src:'assets/audio/sfx-gemuruh.mp3',vol:.12},
    {at:A[2]+4.08,src:'assets/audio/sfx-kertas.mp3',vol:.25},{at:A[3]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.16},
    {at:A[5]+.1,src:'assets/audio/sfx-rintih.mp3',vol:.08},{at:A[5]+2.3,src:'assets/audio/sfx-sting.mp3',vol:.08},
    {at:A[6]+.1,src:'assets/audio/sfx-laci.mp3',vol:.22},{at:A[6]+1.84,src:'assets/audio/sfx-kertas.mp3',vol:.25},{at:A[7]+1.84,src:'assets/audio/sfx-kertas.mp3',vol:.22},
    {at:A[8]+5.6,src:'assets/audio/sfx-sting.mp3',vol:.1},
    {at:A[9]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.18},{at:A[9]+3.6,src:'assets/audio/sfx-pintu.mp3',vol:.18},{at:A[9]+4.24,src:'assets/audio/sfx-sting.mp3',vol:.1},
    {at:A[10]+4.96,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[11]+.2,src:'assets/audio/sfx-derit.mp3',vol:.12},
    {at:A[12]+.1,src:'assets/audio/sfx-detak.mp3',vol:.13},{at:A[14]+.1,src:'assets/audio/sfx-kertas.mp3',vol:.22},
    {at:A[15]+2.2,src:'assets/audio/sfx-rintih.mp3',vol:.08},{at:A[18]+.6,src:'assets/audio/sfx-pengumuman.mp3',vol:.2},
    {at:A[18]+5.2,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.45}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-monitor.mp3',from:A[1]+2.96,to:A[6],vol:.1},{src:'assets/audio/sfx-monitor.mp3',from:A[15],to:A[15]+2.2,vol:.1},
    {src:'assets/audio/sfx-monitor.mp3',from:A[16],to:A[16]+2.48,vol:.1},{src:'assets/audio/sfx-dengung.mp3',from:A[9],to:A[9]+4.24,vol:.12},
    {src:'assets/audio/sfx-ventilator.mp3',from:A[9]+4.24,to:A[14],vol:.12},{src:'assets/audio/sfx-ventilator.mp3',from:A[14]+1.92,to:A[15],vol:.12},
    {src:'assets/audio/sfx-ventilator.mp3',from:A[15]+2.2,to:A[16],vol:.12},{src:'assets/audio/sfx-ventilator.mp3',from:A[16]+2.48,to:TH,vol:.12}]
};

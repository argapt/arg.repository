/* AUDIO_PLAN Pintu Tambahan: 26 klip VO bahasa Indonesia (A[n]) dari flow "Pintu Tambahan — VO Indonesia", ketukan (sfx-ketuk3/sfx-balas3: 3 ketukan berjarak 0,7 dtk),
   pintu ajaib terbuka, musik latar user (musik-latar.mp3) */
window.AUDIO_PLAN = {
  vo: DV.map((d,i)=>({at:A[i+1],src:'assets/audio/vo'+(i+1)+'.mp3',vol:1})),
  sfx: [{at:.25,src:'assets/audio/sfx-sting.mp3',vol:.1},{at:A[3]+.1,src:'assets/audio/sfx-langkah.mp3',vol:.08},
    {at:A[4]+.2,src:'assets/audio/sfx-pintu.mp3',vol:.06},{at:A[7]+.2,src:'assets/audio/sfx-detak.mp3',vol:.07},
    {at:KETUK[0],src:'assets/audio/sfx-ketuk3.mp3',vol:.5},{at:BALAS[0],src:'assets/audio/sfx-balas3.mp3',vol:.45},
    {at:A[16]-.55,src:'assets/audio/sfx-pintu-ajaib.mp3',vol:.35},{at:A[20]-.1,src:'assets/audio/sfx-sting.mp3',vol:.07},
    {at:BALAS2[0],src:'assets/audio/sfx-balas3.mp3',vol:.5},{at:TH,src:'assets/audio/sfx-sting.mp3',vol:.25}],
  music: {src:'assets/audio/musik-latar.mp3',vol:.13,loop:false,pudar:2},
  loops: [{src:'assets/audio/sfx-kerumunan.mp3',from:A[3],to:A[7]-.3,vol:.05},{src:'assets/audio/sfx-angin.mp3',from:A[19]-.25,to:A[23]-.25,vol:.08},
    {src:'assets/audio/sfx-angin.mp3',from:A[23]-.25,to:TH,vol:.06}]
};

#!/usr/bin/env python3
"""Pratinjau proyek kota-kecil untuk dibuka di Claude (artefak) atau browser mana pun, tanpa repo.

Membuat <proyek>/.pratinjau/ berisi:
  index.html     salinan index.html proyek: mesin dimuat dari kota-kecil.js di folder yang sama, kanvas 0,5 (ringan),
                 panel scrub selalu tampil, tombol "Putar dengan suara" (VO, efek, musik, loop dari AUDIO_PLAN via WebAudio)
  kota-kecil.js  bundel mesin
  assets/audio/  hanya berkas audio yang dipakai AUDIO_PLAN
Lalu terbitkan folder itu dengan publish_files (index.html, kota-kecil.js, assets/audio/*.mp3).

Pakai:  python3 kota-kecil/mesin/pratinjau.py kota-kecil/<proyek>
"""
import re, shutil, sys
from pathlib import Path

proyek = Path(sys.argv[1]).resolve()
mesin = Path(__file__).resolve().parent
keluar = proyek / '.pratinjau'
if keluar.exists():
    shutil.rmtree(keluar)
(keluar / 'assets' / 'audio').mkdir(parents=True)

s = (proyek / 'index.html').read_text()
ganti = [
    ('<script src="../mesin/kota-kecil.js"></script>', '<script src="kota-kecil.js"></script>'),
    ("const RS=Math.min(1,Math.max(.25,+q.get('rs')||1));", "const RS=Math.min(1,Math.max(.25,+q.get('rs')||.5));   /* pratinjau: kanvas 0,5 */"),
    ("const DEBUG=q.has('debug'),CLEAN=q.has('clean');", "const DEBUG=true,CLEAN=false;   /* pratinjau: panel scrub selalu tampil */"),
    ('<button id="dPlay">Pause</button>', '<button id="dSuara">Putar dengan suara</button><button id="dPlay">Pause</button>'),
]
for a, b in ganti:
    if a not in s:
        sys.exit(f'pola tidak ditemukan: {a}')
    s = s.replace(a, b)

SUARA = r'''
/* ================= PRATINJAU: suara dari AUDIO_PLAN lewat WebAudio (ditambahkan pratinjau.py) ================= */
{const AP=window.AUDIO_PLAN,buf={};let ctx=null,jalan=[];
 const muat=async src=>{if(!buf[src]){const r=await fetch(src);buf[src]=await ctx.decodeAudioData(await r.arrayBuffer());}return buf[src];};
 const henti=()=>{jalan.forEach(n=>{try{n.stop()}catch(e){}});jalan=[];};
 async function mainkan(t0){henti();const now=ctx.currentTime+.08;
  const satu=async(src,at,vol,akhir,loop)=>{const b=await muat(src),g=ctx.createGain();g.gain.value=vol;g.connect(ctx.destination);
    const n=ctx.createBufferSource();n.buffer=b;n.loop=!!loop;n.connect(g);
    const mulai=Math.max(at,t0),off=loop?((mulai-at)%b.duration):mulai-at;if(!loop&&off>=b.duration)return;
    n.start(now+(mulai-t0),off);if(akhir!==undefined)n.stop(now+(akhir-t0));jalan.push(n);return {g,b};};
  const kerja=[];
  (AP.vo||[]).forEach(v=>kerja.push(satu(v.src,v.at,v.vol??1)));
  (AP.sfx||[]).forEach(v=>kerja.push(satu(v.src,v.at,v.vol??1)));
  (AP.loops||[]).forEach(v=>{if(v.to>t0)kerja.push(satu(v.src,v.from,v.vol??1,v.to,true));});
  if(AP.music){const m=AP.music;kerja.push(satu(m.src,0,m.vol??.13,DUR,m.loop).then(r=>{if(r&&m.pudar){const a=now+Math.max(0,DUR-m.pudar-t0);r.g.gain.setValueAtTime(m.vol??.13,a);r.g.gain.linearRampToValueAtTime(0,now+(DUR-t0));}}));}
  await Promise.all(kerja);tl.play(t0);}
 const tombol=document.getElementById('dSuara');
 tombol.onclick=async()=>{try{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();tombol.textContent='Memuat suara…';
   tl.pause();await mainkan(Math.max(0,tl.time()>=DUR-.05?0:tl.time()));tombol.textContent='Putar dengan suara';}catch(e){tombol.textContent='Suara gagal: '+e.message;}};
 document.getElementById('dScrub').addEventListener('input',henti);
 document.getElementById('dPlay').addEventListener('click',()=>setTimeout(()=>{if(tl.paused())henti();},0));
 tl.eventCallback('onComplete',()=>{henti();});}
'''
i = s.rindex('</script>')
s = s[:i] + SUARA + s[i:]
(keluar / 'index.html').write_text(s)
shutil.copy(mesin / 'kota-kecil.js', keluar / 'kota-kecil.js')
for src in sorted(set(re.findall(r"assets/audio/[\w.-]+\.mp3", s)) | {f'assets/audio/vo{n}.mp3' for n in range(1, 40) if (proyek / f'assets/audio/vo{n}.mp3').exists()}):
    if (proyek / src).exists():
        shutil.copy(proyek / src, keluar / src)
print(keluar)
for p in sorted(keluar.rglob('*')):
    if p.is_file():
        print(' ', p.relative_to(keluar), p.stat().st_size)

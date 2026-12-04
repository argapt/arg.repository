# Anime sinematik

Satu dari gaya dunia di [gaya-dunia.md](../gaya-dunia.md), nomor 41. Gaya resep: belum ada contoh lengkap, jadi titik awalnya `assets/starter-explainer-kanvas.html` ditambah contoh terdekat `assets/contoh/kartun-berkarakter.html`.

Latar lukisan film animasi Jepang di sore hari. Langit biru pekat memudar ke biru muda di cakrawala, awan kumulus raksasa bervolume (puncak putih, lekuk dan dasar berbayang biru, tepi tegas disinari jingga), dan kabel listrik, rumput, serta daun beterbangan ditiup angin. Tokoh dan benda di-cel shade tiga nada (isi, bayang keras, tepi senja), garis tepi tipis berwarna, cahaya sore dari samping, dengan flare dan kilau bintik di bingkai. Kamera terus tilt naik atau pan panjang berparalaks. Takarirnya sans putih yang tenang, dan adegan berganti dengan larut lewat putih hangat.

**Cocok untuk**: cerita reflektif dan motivasi, musim dan cuaca, perjalanan dan kota kecil, sains langit (awan, senja), opener yang emosional.

**Starter dan setelan**
- `assets/starter-explainer-kanvas.html`, `POST={mode:0, cahaya:true, butir:.04, vig:.35, bloom:.9}`, tanpa WebGL. Dari `kartun-berkarakter.html` diambil `sprite()` berlapis blur (langit 0, awan kumulus dari resep di bawah, kota tengah 0, daun depan 8 px), `SHOTS` + `lapis()` untuk paralaks, `sinar(t)` untuk berkas `screen`, serta `bokeh()` dan `debu()`. Tokoh bergradien dan rim light diganti cel shading; `kamera()` starter diganti versi Hermite di bawah.
- **9:16**: cakrawala y 1180, bukit y 1220–1290, judul di langit kiri atas (x 80, garis dasar y 300), awan utama di kanan (pusat x 720, w 740, h 560, dasar y 1120, jadi puncak y ±420 di bawah judul), tokoh di kanan bawah (x 770, kaki y 1318), takarir dua baris di y 1430 dan 1516 di atas rumput gelap, kabel listrik di y ≥ 570. Tilt naik = `SHOTS` y bergeser 600 px dalam 6 dtk.
- **Huruf**: takarir **Zen Kaku Gothic New** 700, 60 px (9:16: 68 px) `#FFFDF7` dengan bayangan `0 2px 10px rgba(20,40,70,.55)`; judul **Kaisei Tokumin** 800, 120 px, selalu di langit biru (bukan di atas awan putih) dengan bayangan `0 4px 18px rgba(15,30,60,.8)`.
- **Palet wajib**: langit atas `#1F4E8C`, langit tengah `#3E8FD1`, cakrawala `#BFE3F2`, awan terang `#FFF7EC`, awan tengah `#BCCDE7`, sisi awan `#8FA8D0`, tepi senja `#F6B77C`, rumput `#3F8F4E`, bayang cel `#2E4A6B` (multiply .55).

**Resep teknis**
- Awan kumulus bervolume (dipanggang sekali ke `sprite()`): bola `[x,y,r,z]` = inti di belakang (r .36h, z −.2h), 6 massa di kubah (`p=sin(πu)^1.4`, r = h·(.17+.13p)), anak di titik `lumpy(x,y,.8r,seed,12)` setengah atas tiap massa (r ×.42–.58, z +.25r), cucu dari `lumpy(…,8)` tiap anak, dan 7 bola badan bawah (lebar .72w, r h·(.05+.12·sin πu), z −.1h); puncak sebenarnya ±1,25h di atas dasar. Panggang 2× lalu diperkecil: z-buffer bola → peta normal di RGB → blur sekali `max(4, .02h)` px (lekuk antar-bola jadi lengkung lembut, siluet tetap tegas) → N·L ke matahari `L=(.75,−.45,.5)` dengan ambang naik ke bawah (v = 0 puncak … 1 dasar): > .3+.35v awan terang, > −.05+.25v awan tengah, sisanya sisi awan; jadi puncak putih dan separuh bawah biru. Pita .09h bergelombang di dasar tanpa nada terang, dasar dipotong rata, tepi senja = piksel siluet yang tetangganya (8, −4) px ke arah matahari kosong (di atas .18h dari dasar). Awan hanyut 4–8 px/dtk.
- Cel shading: isi warna dasar datar; bayang = bentuk dikurangi bentuk yang digeser 6–40 px KE ARAH cahaya (di dalam klip bentuk: `rect` raksasa + jalur geser, `fill('evenodd')`, multiply bayang cel .55); tepi senja = bentuk dikurangi bentuk yang digeser 4 px menjauhi cahaya; garis tepi 3 px dari warna isi yang digelapkan 40 %, bukan hitam.
- Angin: 40–80 daun dan kelopak (segitiga melengkung) di lintasan sinus dari kiri ke kanan dengan putaran palsu (skala-x = kosinus); helai rumput diayun `sin(t*2+x*.01)`; kabel listrik melengkung bergoyang ±4 px.
- Cahaya: matahari rendah di tepi bingkai. Pendar (`glow` 640 px, `lighter` .5) dan berkas (`screen`) digambar di BENDA sesudah awan dan sebelum kota, bukit, dan tokoh, jadi tokoh tidak ikut memutih; CAHAYA hanya flare 3 lingkaran di 12–30 % garis matahari → pusat (alfa ≤ .1), kilau bintik di langit, dan bloom bawaan.
- Kamera tanpa henti: kurva Hermite lewat kunci `SHOTS` dengan kemiringan Catmull-Rom, jadi tidak berhenti di tiap kunci:

```js
function kamera(t){const S=SHOTS,n=S.length;let i=0;while(i<n-2&&t>=S[i+1].t)i++;const a=S[i],b=S[i+1],d=b.t-a.t,u=cl((t-a.t)/d),u2=u*u,u3=u2*u;
  const m=(j,k)=>{const p=S[Math.max(j-1,0)],q=S[Math.min(j+1,n-1)];return (nilai(q[k],t)-nilai(p[k],t))/(q.t-p.t)*d;};
  for(const k of ['x','y','z'])CAM[k]=(2*u3-3*u2+1)*nilai(a[k],t)+(u3-2*u2+u)*m(i,k)+(3*u2-2*u3)*nilai(b[k],t)+(u3-u2)*m(i+1,k);
  const s=GOYANG.kuat*16;CAM.gx=s*Math.sin(t*67);CAM.gy=s*Math.sin(t*53+1.3);}
```
- Pindah adegan: lapis `#FFF7EC` naik ke .85 dalam 0,3 dtk lalu turun, atau potongan dengan kebocoran cahaya jingga dari sisi. Awan dan kota dipanggang sekali; `filter: blur()` tidak dipakai per frame.

**Gerak khas**
- Kamera tilt atau pan pelan tanpa henti, 30–60 px/dtk.
- Angin tidak pernah berhenti: daun, rumput, rambut, dan kain berkibar.
- Awan merayap dan berkas sinar bernapas.
- Satu ketukan emosional = potongan dekat ke wajah atau tangan, lalu kembali ke langit.

**Jebakan**
- Awan bergradasi lembut seperti foto menghilangkan kesan lukisan; bayangnya harus bertepi tegas.
- Langit satu gradasi linear terasa digital; tambahkan pita kabut tipis dan awan kecil di ketinggian berbeda.
- Garis tepi hitam tebal menjadikannya kartun biasa.
- Flare berlebihan memutihkan takarir.

**Jangan**
- Meniru adegan film atau ciri khas studio animasi tertentu.
- Meniru desain tokoh anime terkenal (rambut, mata, seragam).
- Menulis teks layar berbahasa Jepang; teks berbahasa Indonesia.

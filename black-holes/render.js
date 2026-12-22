// Renders index.html to black-holes.mp4, frame by frame. Needs Node, Playwright (Chromium) and ffmpeg.
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const FPS=30,WORKERS=4,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bh-'));
(async()=>{
  await Promise.all([...Array(WORKERS).keys()].map(async w=>{
    const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
    await p.goto('file://'+path.join(__dirname,'index.html')+'?clean=1');await p.waitForFunction('OPENER.ready');
    const n=Math.round(await p.evaluate('OPENER.DURATION')*FPS);
    for(let i=w;i<n;i+=WORKERS){const d=await p.evaluate(t=>{OPENER.seek(t);return document.getElementById('c').toDataURL('image/jpeg',.97)},i/FPS);
      fs.writeFileSync(path.join(tmp,String(i).padStart(5,'0')+'.jpg'),Buffer.from(d.split(',')[1],'base64'))}
    await b.close()}));
  execFileSync('ffmpeg',['-y','-v','error','-framerate',FPS,'-i',path.join(tmp,'%05d.jpg'),'-i',path.join(__dirname,'assets/audio/soundtrack.mp3'),'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','fast','-crf','17','-c:a','aac','-b:a','192k','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-shortest','-movflags','+faststart',path.join(__dirname,'black-holes.mp4')],{stdio:'inherit'});
  fs.rmSync(tmp,{recursive:true})})();

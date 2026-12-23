// Renders index.html to doctor-doom.mp4 in four parallel segments. Needs Node, Playwright (Chromium) and ffmpeg.
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{spawn,execFileSync}=require('child_process');
const FPS=30,K=4,tmp=fs.mkdtempSync(path.join(os.tmpdir(),'dd-')),BT=['-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709'];
(async()=>{
  await Promise.all([...Array(K).keys()].map(async w=>{
    const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
    await p.goto('file://'+path.join(__dirname,'index.html')+'?clean=1');await p.waitForFunction('OPENER.ready');
    const n=Math.round(await p.evaluate('OPENER.DURATION')*FPS),a=Math.floor(n*w/K),z=Math.floor(n*(w+1)/K);
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',...BT,'-c:v','libx264','-preset','veryfast','-crf','18','-threads','1',path.join(tmp,w+'.mp4')],{stdio:['pipe','inherit','inherit']});
    const done=new Promise((r,j)=>ff.on('close',c=>c?j(Error('ffmpeg '+c)):r()));
    for(let i=a;i<z;i++){const d=await p.evaluate(t=>{OPENER.seek(t);return document.getElementById('c').toDataURL('image/jpeg',.95)},i/FPS);if(!ff.stdin.write(Buffer.from(d.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
    ff.stdin.end();await done;await b.close()}));
  const l=path.join(tmp,'l.txt');fs.writeFileSync(l,[...Array(K).keys()].map(w=>`file '${w}.mp4'`).join('\n'));
  execFileSync('ffmpeg',['-y','-v','error','-f','concat','-i',l,'-i',path.join(__dirname,'assets/audio/soundtrack.mp3'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-af','loudnorm=I=-15:TP=-1.5','-ar','48000','-shortest','-movflags','+faststart',path.join(__dirname,'doctor-doom.mp4')],{stdio:'inherit'});
  fs.rmSync(tmp,{recursive:true})})();

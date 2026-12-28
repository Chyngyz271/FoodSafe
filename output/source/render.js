/* eslint-disable */
// node render.js <out.mp4> [workers]  |  node render.js --stills <dir> t1 t2 ...
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const FPS=30,TL=JSON.parse(fs.readFileSync(path.join(__dirname,process.env.TIMELINE||'timeline.json')));
async function open(b){const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+__dirname+'/index.html#'+(process.env.SCENES||'scenes'));await p.evaluate(d=>{window.TIMELINE=d;return init()},TL);return p}
const grab=(p,t,q)=>p.evaluate(([t,q])=>{render(t);return cv.toDataURL('image/jpeg',q).slice(23)},[t,q]).then(s=>Buffer.from(s,'base64'));
(async()=>{const a=process.argv.slice(2),b=await chromium.launch({args:['--allow-file-access-from-files']});
 if(a[0]==='--stills'){const p=await open(b);for(const t of a.slice(2))fs.writeFileSync(`${a[1]}/${t}.jpg`,await grab(p,+t,.9));
  const boxes=await p.evaluate(()=>GROUPS.map(capBox));for(const x of boxes){const bad=x.x0<50||x.x1>1030||x.y0<1150||x.y1>1520;console.log(bad?'BAD':'ok',x.t.toFixed(2),x.e.toFixed(2),x.size,Math.round(x.x0),Math.round(x.x1),x.text);if(bad)process.exitCode=1}
  return b.close()}
 const N=Math.round(TL.duration*FPS),K=+(a[1]||4),out=a[0],parts=[];
 await Promise.all([...Array(K)].map(async(_,k)=>{const f=`${out}.${k}.mp4`;parts[k]=f;const p=await open(b),s=Math.floor(N*k/K),e=Math.floor(N*(k+1)/K);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','1','-preset','veryfast','-crf','17','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',f],{stdio:['pipe','inherit','inherit']});
  for(let i=s;i<e;i++)if(!ff.stdin.write(await grab(p,i/FPS,.95)))await new Promise(r=>ff.stdin.once('drain',r));
  ff.stdin.end();const code=await new Promise(r=>ff.on('close',r));if(code)throw Error('ffmpeg '+code)}));
 await b.close();fs.writeFileSync(out+'.txt',parts.map(f=>`file '${path.resolve(f)}'`).join('\n'));
 execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',out+'.txt','-c','copy',out]);for(const f of[...parts,out+'.txt'])fs.unlinkSync(f)})();

"""Английская озвучка (Kokoro am_michael) + пословный тайминг.
python voice_en.py <каталог kokoro-en-v0_19> <каталог nemo-ctc-en> <рабочий каталог>   (sherpa-onnx==1.12.26)
"sync" в lines_en.json привязывает слово к моменту исходной (русской) шкалы, по которой нарисованы анимации."""
import sys, json, re, difflib, os
import numpy as np, soundfile as sf, sherpa_onnx as so
from scipy.signal import resample_poly
K, A, OUT = sys.argv[1:4]; HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000; TAIL = 2.0; SPEED = 1.07
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=K+'/model.onnx', voices=K+'/voices.bin', tokens=K+'/tokens.txt', data_dir=K+'/espeak-ng-data'), num_threads=4)))
asr = so.OfflineRecognizer.from_nemo_ctc(model=A+'/model.onnx', tokens=A+'/tokens.txt', num_threads=4)
norm = lambda s: re.sub('[^a-z]', '', s.lower())
D = json.load(open(HERE+'/'+os.environ.get('LINES', 'lines_en.json'))); V2 = isinstance(D, dict)   # второй выпуск: метки "cue" вместо привязки "sync"
LINES = D['lines'] if V2 else D; ref = json.load(open(HERE+'/timeline.json')); cues = {}; audio, t, res = [], 0., []; warp = [[0, 0]]
for ln in LINES:
    pairs = [[m[1]+m[3], m[2]] if m[1] else [m[4], m[4]] for m in re.finditer(r'\{(.+?)\|(.+?)\}(\S*)|(\S+)', ln['text'])]
    say = re.sub(r'\{.+?\|(.+?)\}', r'\1', ln['text'])
    g = tts.generate(say, sid=6, speed=SPEED); sr = g.sample_rate; y = np.array(g.samples, dtype='f4')
    nz = np.where(abs(y) > .004)[0]; y = y[max(0, nz[0]-int(.04*sr)):nz[-1]+int(.08*sr)].copy(); y[:200] *= np.linspace(0, 1, 200); y[-400:] *= np.linspace(1, 0, 400)
    s = asr.create_stream(); s.accept_waveform(sr, y); asr.decode_stream(s); r = s.result
    ch = []
    ts = list(r.timestamps)+[len(y)/sr]
    for i, k in enumerate(r.tokens):
        k = norm(k)
        for j, c in enumerate(k): ch.append((c, ts[i]+(min(ts[i+1], ts[i]+.3)-ts[i])*j/len(k)))
    R = norm(say); m = {}; sm = difflib.SequenceMatcher(None, R, ''.join(c for c, _ in ch), autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for i in range(n): m[a+i] = ch[b+i][1]
    ks = sorted(m); t += ln['gap']; pos = 0; W = []
    if ln['scene'] and not any(x['scene'] == ln['scene'] for x in res): warp.append([round(t-.28, 3), ref['scenes'][ln['scene']]])
    for d, sp in pairs:
        W.append(dict(w=d, t=round(t+max(0, float(np.interp(pos, ks, [m[k] for k in ks]))-.05), 3))); pos += len(norm(sp))
    end = t+len(y)/sr
    for a, b in zip(W, W[1:]+[dict(t=end)]): a['e'] = round(b['t'], 3)
    for w, T in ln.get('sync', {}).items(): warp.append([next(x['t'] for x in W if x['w'] == w), T])
    for w, c in ln.get('cue', {}).items(): cues[c] = next(x['t'] for x in W if x['w'] == w)
    res.append(dict(scene=ln['scene'], start=round(t, 3), end=round(end, 3), words=W)); audio.append((t, resample_poly(y, SR//1000, sr//1000))); t = end
    print(f'{sm.ratio():.3f} {len(y)/sr:.2f}s {r.text}')
dur = round((t+TAIL)*30)/30; warp.append([dur, ref['duration']]); buf = np.zeros(int(dur*SR))
for a, y in audio: i = int(a*SR); buf[i:i+len(y)] += y
sf.write(OUT+'/voice_en.wav', buf, SR)
if V2:
    sc = [0]+[round(next(r['start'] for r in res if r['scene'] == s)-.28, 3) for s in range(1, 6)]
    json.dump(dict(lang='en', duration=dur, scenes=sc, heads=D['heads'], music=D['music'], cues=cues, lines=res), open(HERE+'/'+os.environ['LINES'].replace('lines', 'timeline'), 'w'), indent=1)
    print('duration', dur, sc, cues); sys.exit()
sl = [((b[1]-a[1])/(b[0]-a[0]), a, b) for a, b in zip(warp, warp[1:])]; assert all(x[0] > 0 for x in sl), sl
print('duration', dur, 'скорость анимации', [round(x[0], 2) for x in sl])
json.dump(dict(lang='en', duration=dur, scenes=[0]+[a for a, b in warp if b in ref['scenes'][1:]], refScenes=ref['scenes'], warp=warp, lines=res), open(HERE+'/timeline_en.json', 'w'), indent=1)

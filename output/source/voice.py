"""Озвучка (Piper) + пословный тайминг (GigaAM CTC).
python voice.py <voice.onnx> <каталог GigaAM> <рабочий каталог>"""
import sys, json, re, glob, difflib, os
from concurrent.futures import ThreadPoolExecutor
import numpy as np, soundfile as sf, sherpa_onnx as so
from scipy.signal import resample_poly
from piper import PiperVoice, SynthesisConfig
VOICE, ASR, OUT = sys.argv[1:4]
HERE = os.path.dirname(os.path.abspath(__file__))
TAKES, TAIL, SR = 14, 1.7, 48000
lines = json.load(open(HERE + '/lines.json'))
tts = PiperVoice.load(VOICE)
asr = so.OfflineRecognizer.from_nemo_ctc(model=glob.glob(ASR + '/model*.onnx')[0], tokens=ASR + '/tokens.txt', num_threads=4)
norm = lambda s: re.sub('[^а-я]', '', s.lower().replace('ё', 'е'))

def words(text):
    """[(на экране, вслух)], тире и знаки прикрепляются к слову"""
    out = []
    for m in re.finditer(r'\{(.+?)\|(.+?)\}(\S*)|(\S+)', text):
        if m[1]: out.append([m[1] + m[3], m[2]])
        elif norm(m[4]): out.append([m[4], m[4]])
        else: out[-1][0] += ' ' + m[4]
    return out

audio, t, res = [], 0., []
for ln in lines:
    say = re.sub(r'\{.+?\|(.+?)\}', r'\1', ln['text']); ref = norm(say); best = None
    for k in range(TAKES):
        c = list(tts.synthesize(say, SynthesisConfig(length_scale=1.0, noise_scale=.45 + .03 * (k % 6), noise_w_scale=.6)))
        sr = c[0].sample_rate; y = np.concatenate([a.audio_float_array for a in c])
        nz = np.where(abs(y) > .004)[0]
        y = y[max(0, nz[0] - int(.05 * sr)):nz[-1] + int(.08 * sr)].copy()
        y[:200] *= np.linspace(0, 1, 200); y[-400:] *= np.linspace(1, 0, 400)
        s = asr.create_stream(); s.accept_waveform(16000, resample_poly(y, 16000, sr).astype('f4')); asr.decode_stream(s)
        r = s.result
        score = difflib.SequenceMatcher(None, ref, norm(r.text), autojunk=False).ratio()
        if best is None or score > best[0]: best = (score, y, r.text, list(r.tokens), list(r.timestamps))
        if score == 1: break
    score, y, txt, tok, ts = best
    print(f'{score:.3f} {len(y)/sr:.2f}s {txt}')
    pairs = [(c.replace('ё', 'е'), x) for c, x in zip(tok, ts) if norm(c)]
    hyp = ''.join(p[0] for p in pairs)
    m = {}
    for a, b, n in difflib.SequenceMatcher(None, ref, hyp, autojunk=False).get_matching_blocks():
        for i in range(n): m[a + i] = pairs[b + i][1]
    ks = sorted(m)
    y = resample_poly(y, 320, 147)
    t += ln['gap']; pos = 0; W = []
    for disp, spoken in words(ln['text']):
        W.append(dict(w=disp, t=round(t + max(0, float(np.interp(pos, ks, [m[k] for k in ks])) - .04), 3)))
        pos += len(norm(spoken))
    end = t + len(y) / SR
    for a, b in zip(W, W[1:] + [dict(t=end)]): a['e'] = round(b['t'], 3)
    res.append(dict(scene=ln['scene'], start=round(t, 3), end=round(end, 3), words=W, score=score))
    audio.append((t, y)); t = end
dur = round((t + TAIL) * 30) / 30
buf = np.zeros(int(dur * SR))
for a, y in audio: i = int(a * SR); buf[i:i + len(y)] += y
sf.write(OUT + '/voice.wav', buf, SR)
starts = [0] + [round(next(r['start'] for r in res if r['scene'] == s) - .28, 3) for s in range(1, 6)]
json.dump(dict(duration=dur, scenes=starts, lines=res), open(HERE + '/timeline.json', 'w'), ensure_ascii=False, indent=1)
print('duration', dur, 'scenes', starts)

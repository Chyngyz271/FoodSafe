# Пересборка ролика

Нужны `ffmpeg`, Node с `playwright`, Python с `piper-tts sherpa-onnx numpy scipy soundfile`.
Модели берутся из релизов [k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases): `vits-piper-ru_RU-denis-medium` (tts-models) и `sherpa-onnx-nemo-ctc-giga-am-v2-russian-2025-04-19` (asr-models).

```bash
mkdir -p tmp
python voice.py <голос>.onnx <каталог GigaAM> tmp   # озвучка и timeline.json
python audio.py tmp/voice.wav tmp/mix.wav           # музыка, эффекты, сведение
node render.js tmp/silent.mp4 4                     # кадры, 4 потока
./mux.sh tmp/silent.mp4 tmp/mix.wav ../video.mp4    # громкость и сборка
```

Текст меняется в `lines.json`. Моменты анимаций в `scenes.js` и `audio.py` заданы в секундах под текущую озвучку: после новой озвучки их нужно сверить.
Проверка границ субтитров: `node render.js --stills <каталог> 0 10 20`.

## Английская версия

Для голоса нужен `sherpa-onnx==1.12.26` (в проверенной версии 2.x эта модель не работает) и модели `kokoro-en-v0_19`, `sherpa-onnx-nemo-ctc-en-conformer-medium` из тех же релизов.

```bash
python voice_en.py <kokoro-en-v0_19> <nemo-ctc-en> tmp
export TIMELINE=timeline_en.json
python audio.py tmp/voice_en.wav tmp/mix_en.wav
node render.js tmp/silent_en.mp4 4
./mux.sh tmp/silent_en.mp4 tmp/mix_en.wav ../video_en.mp4 "5 facts you didn't know" eng
```

Анимации подстраиваются под английскую речь через поля `sync` в `lines_en.json`.

## Второй выпуск (`../video2/video.mp4`)

```bash
export LINES=lines2.json TIMELINE=timeline2.json SCENES=scenes2 SFX=sfx2.py
python voice_en.py <kokoro-en-v0_19> <nemo-ctc-en> tmp
python audio.py tmp/voice_en.wav tmp/mix2.wav
node render.js tmp/silent2.mp4 4
./mux.sh tmp/silent2.mp4 tmp/mix2.wav ../video2/video.mp4 "5 facts that sound fake" eng
```

Анимации и эффекты привязаны к словам через метки `cue` в `lines2.json`, поэтому при смене озвучки сдвигаются сами.

Третий выпуск (`../video3/video.mp4`) собирается так же, с `LINES=lines3.json TIMELINE=timeline3.json SCENES=scenes3 SFX=sfx3.py`.

Четвёртый выпуск (`../video4/video.mp4`): `LINES=lines4.json TIMELINE=timeline4.json SCENES=scenes4 SFX=sfx4.py`.

Пятый выпуск (`../video5/video.mp4`): `LINES=lines5.json TIMELINE=timeline5.json SCENES=scenes5 SFX=sfx5.py`.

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

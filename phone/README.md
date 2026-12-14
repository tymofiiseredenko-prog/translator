# Phone test page

Speech recognition and translation that run inside the phone's browser.

- `src/` is the source. `app.js`, `ear-best.js` and `ear-small.js` next to this file are built from it with esbuild:
  `esbuild src/app.js src/ear-best.js src/ear-small.js --bundle --format=esm --minify "--external:https://*" "--external:node:*" --outdir=.`
- Needs the packages `onnxruntime-web` 1.31.1 and `parakeet.js` 1.4.4

Made with:
- Parakeet TDT 0.6B v3 by NVIDIA, CC BY 4.0, ONNX version by istupakov
- Whisper base by OpenAI, Apache 2.0
- parakeet.js, MIT. transformers.js, Apache 2.0. ONNX Runtime, MIT
- Bergamot Translator (changed: less working memory, different file addresses) and Mozilla's translation models, MPL 2.0
- Word lists from wordfreq, CC BY-SA 4.0

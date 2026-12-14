// Whisper base (OpenAI, Apache 2.0) through transformers.js
import { AutoProcessor, WhisperForConditionalGeneration, Tensor } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
const id = 'onnx-community/whisper-base', langs = ['en', 'ru', 'uk'];
let proc, model;
onmessage = async ({ data }) => {
  try {
    if (data.load) {
      const got = {};
      const progress_callback = p => { if (p.status === 'progress') { got[p.file] = p.loaded; postMessage({ got: Object.values(got).reduce((a, b) => a + b, 0), of: 80e6, part: 0 }); } };
      proc = await AutoProcessor.from_pretrained(id, { progress_callback });
      model = await WhisperForConditionalGeneration.from_pretrained(id, { progress_callback, device: 'wasm', dtype: 'q8' });
      postMessage({ ready: true });
    } else {
      const tok = proc.tokenizer, ids = langs.map(l => tok.convert_tokens_to_ids([`<|${l}|>`])[0]), [sot] = tok.convert_tokens_to_ids(['<|startoftranscript|>']);
      const { input_features } = await proc(data.sound);
      const { logits } = await model({ input_features, decoder_input_ids: new Tensor('int64', [BigInt(sot)], [1, 1]) });
      const v = ids.map(i => logits.data[i]), lang = langs[v.indexOf(Math.max(...v))];
      const out = await model.generate({ input_features, language: lang, task: 'transcribe', max_new_tokens: 120 });
      postMessage({ id: data.id, lang, text: tok.batch_decode(out, { skip_special_tokens: true })[0].trim() });
    }
  } catch (e) { postMessage({ id: data.id, error: String(e?.message ?? e) }); }
};

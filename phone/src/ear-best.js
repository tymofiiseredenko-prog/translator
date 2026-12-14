// Parakeet v3 (NVIDIA, CC BY 4.0) through parakeet.js. 8-bit version by istupakov.
import * as ort from 'onnxruntime-web';
import { fromUrls } from 'parakeet.js';
import { file } from './files.js';
import { split } from './split.js';
const base = 'https://huggingface.co/istupakov/parakeet-tdt-0.6b-v3-onnx/resolve/main/', encoder = 'encoder-model.int8.onnx', size = 652e6, of = size + 18e6;
ort.env.wasm.wasmPaths = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${ort.env.versions.web}/dist/`;
const create = ort.InferenceSession.create.bind(ort.InferenceSession);
let model;
async function load({ threads }) {
  const [enc, decoderUrl, tokenizerUrl] = await Promise.all([[encoder, size], ['decoder_joint-model.int8.onnx', 18e6], ['vocab.txt', 1e5]]
    .map(([f, n], part) => file(base + f, n, got => postMessage({ got, of, part }))));
  postMessage({ stage: 'Starting it up' });
  const body = await (await fetch(enc)).blob();
  let whole = new Uint8Array(body.size), at = 0;                // piece by piece, so there is never a second copy
  for (const r = body.stream().getReader(); ;) { const { done, value } = await r.read(); if (done) break; whole.set(value, at); at += value.length; }
  const small = split(whole, 'weights');
  // Settings the library does not offer: less memory, and one step after another, which is faster here
  ort.InferenceSession.create = (src, o) => {
    const big = src === enc;
    const p = create(big ? small : src, { ...o, executionMode: 'sequential', enableCpuMemArena: false, extra: { session: { disable_prepacking: '1' } }, ...(big && { externalData: [{ path: 'weights', data: whole }] }) });
    if (big) whole = null;
    return p;
  };
  model = await fromUrls({ encoderUrl: enc, decoderUrl, tokenizerUrl, preprocessorBackend: 'js', backend: 'wasm', cpuThreads: threads });
  // The library drops the spaces between words that are not in Latin letters, so put the text together here
  const tok = model.tokenizer;
  tok.decode = ids => ids.filter(i => i !== tok.blankId).map(i => tok.sanitizedTokens[i] ?? '').join('').replace(/\s+(?=[^\p{L}\p{N}\s])/gu, '').replace(/\s+/g, ' ').trim();
  await model.transcribe(new Float32Array(16000), 16000);       // the first run is slow, do it before anyone speaks
}
onmessage = async ({ data }) => {
  try {
    if (data.load) { await load(data); postMessage({ ready: true }); }
    else postMessage({ id: data.id, text: (await model.transcribe(data.sound, 16000, { returnTimestamps: false })).utterance_text ?? '' });
  } catch (e) { postMessage({ id: data.id, error: String(e?.message ?? e) }); }
};

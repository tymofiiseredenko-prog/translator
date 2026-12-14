// Firefox's translator (Bergamot and Mozilla's models, MPL 2.0)
import { BatchTranslator, TranslatorBacking } from './berg-translator.js';
const pairs = { 'en-ru': 'enru', 'ru-en': 'ruen', 'uk-en': 'uken' }, kind = p => p === 'uk-en' ? 'tiny' : 'base-memory';
class Files extends TranslatorBacking {
  async loadModelRegistery() {
    return Object.keys(pairs).map(p => { const [from, to] = p.split('-'), f = x => ({ name: new URL(`models/${p}.${kind(p)}.${x}.gz`, location.href).href }); return { from, to, files: { model: f('model'), lex: f('lex'), vocab: f('vocab') } }; });
  }
  async fetch(url) {
    const box = await caches.open('phone-models');
    let r = await box.match(url);
    if (!r) { r = await fetch(url); if (!r.ok) throw new Error(`Translator download failed (${r.status})`); await box.put(url, r.clone()); }
    return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
}
let engine;
export async function translate(text, from, to) {
  engine ??= new BatchTranslator({ workers: 1, batchSize: 1, downloadTimeout: 0 }, new Files({ downloadTimeout: 0 }));
  return (await engine.translate({ from, to, text, html: false })).target.text;
}
export const warm = () => Promise.all([translate('Hello.', 'en', 'ru'), translate('Привет.', 'ru', 'en'), translate('Привіт.', 'uk', 'en')]);

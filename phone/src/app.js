import { languageOf } from './lang.js';
import { translate, warm } from './translate.js';
const $ = id => document.getElementById(id), NAMES = { en: 'English', ru: 'Russian', uk: 'Ukrainian' }, AUTO = { en: 'ru', ru: 'en', uk: 'en' };
const say = (t, bad = false) => { $('msg').textContent = t; $('msg').classList.toggle('bad', bad); };
const pick = n => document.querySelector(`[name=${n}]:checked`).value, secs = ms => (ms / 1000).toFixed(1) + ' s';
const report = [];
let ear, loadTime, sound = null, waiting = new Map(), nextId = 0, rec = null;

// Several cores need a reload the very first time, see sw.js
if ('serviceWorker' in navigator) {
  await navigator.serviceWorker.register('sw.js');
  await navigator.serviceWorker.ready;
  if (!crossOriginIsolated && !sessionStorage.reloaded) { sessionStorage.reloaded = 1; location.reload(); await new Promise(() => {}); }
}
const cores = navigator.hardwareConcurrency || 4, threads = crossOriginIsolated ? Math.max(1, Math.min(4, cores - 1)) : 1;

// If the last choice used up the memory, the browser closed the page. Then suggest the next lighter one.
const NEXT = { best: 'small', small: 'google' }, crashed = localStorage.trying;
if (NEXT[crashed]) {
  document.querySelector(`[value=${NEXT[crashed]}]`).checked = true;
  say('Last time the page closed while loading, so a lighter one is selected now', true);
  report.push(`CRASHED: ${crashed}`);
}

$('go').onclick = async () => {
  if (sound) return stop();
  if (ear) return listen().catch(micTrouble);
  $('go').disabled = true;
  for (const i of $('setup').elements) i.disabled = true;
  const t = performance.now();
  try {
    navigator.storage?.persist?.();
    say('Downloading the translator');
    await warm();
    if (pick('ear') !== 'google') { localStorage.trying = pick('ear'); await loadEar(); }
    loadTime = performance.now() - t;
    ear = pick('ear');
  } catch (e) {
    say(`That did not work: ${e.message}`, true);
    $('go').textContent = 'Try again';
    for (const i of $('setup').elements) i.disabled = false;
    return;
  } finally { localStorage.removeItem('trying'); $('go').disabled = false; $('bar').hidden = true; }
  $('setup').hidden = true; $('try').hidden = false;
  $('go').textContent = 'Start listening';
  if (ear === 'google') { $('go').hidden = true; $('google').hidden = false; say('Tap the language, then speak'); }
  else say(`Ready in ${secs(loadTime)}`);
};

let worker;
function loadEar() {
  worker?.terminate();
  const got = {};
  worker = new Worker(pick('ear') === 'small' ? 'ear-small.js' : 'ear-best.js', { type: 'module' });
  $('bar').hidden = false; $('bar').value = 0;
  return new Promise((done, fail) => {
    worker.onerror = e => fail(new Error(e.message || 'the recognizer could not start'));
    worker.onmessage = ({ data }) => {
      if (data.ready) return done();
      if (data.stage) { $('bar').removeAttribute('value'); return say(data.stage); }
      if (data.of) {
        got[data.part] = data.got;
        const sum = Object.values(got).reduce((a, b) => a + b, 0);
        $('bar').value = sum / data.of;
        return say(`Downloading the recognizer, ${Math.min(sum / 1e6, data.of / 1e6).toFixed(0)} of ${(data.of / 1e6).toFixed(0)} MB`);
      }
      if (data.id === undefined) return fail(new Error(data.error));
      const w = waiting.get(data.id); waiting.delete(data.id);
      data.error ? w.fail(new Error(data.error)) : w.done(data);
    };
    say('Loading the recognizer');
    worker.postMessage({ load: true, threads });
  });
}
const hear = s => new Promise((done, fail) => { const id = nextId++; waiting.set(id, { done, fail }); worker.postMessage({ id, sound: s }, [s.buffer]); });

/* ---------- Microphone: cuts the sound into phrases at pauses ---------- */
async function listen() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const ctx = new AudioContext({ sampleRate: 16000 });
  await ctx.audioWorklet.addModule('mic.js');
  const node = new AudioWorkletNode(ctx, 'mic');
  ctx.createMediaStreamSource(stream).connect(node);
  const lock = await navigator.wakeLock?.request('screen').catch(() => null);
  sound = { stream, ctx, lock };
  let before = [], phrase = null, quiet = 0, floor = .01;
  const STEP = .05;                                       // each piece is 50 ms
  node.port.onmessage = ({ data }) => {
    let e = 0; for (const x of data) e += x * x;
    const level = Math.sqrt(e / data.length);
    $('meter').firstChild.style.transform = `scaleX(${Math.min(1, level * 8)})`;
    floor = level < floor ? level : Math.min(.02, floor * 1.004);
    const loud = level > Math.max(.006, floor * 3);
    if (!phrase) {
      before.push(data); if (before.length > 6) before.shift();
      if (loud) { phrase = before; before = []; quiet = 0; say('Hearing you'); }
      return;
    }
    phrase.push(data);
    quiet = loud ? 0 : quiet + STEP;
    if (quiet < (phrase.length * STEP > 10 ? .3 : .6)) return;
    const all = new Float32Array(phrase.length * data.length);
    phrase.forEach((p, i) => all.set(p, i * data.length));
    const spoken = phrase.length * STEP - quiet;
    phrase = null;
    if (spoken > .35) understand(all, spoken);
    say('Listening');
  };
  $('meter').hidden = false; $('go').textContent = 'Stop'; $('go').classList.add('on');
  say('Listening');
}
function stop() {
  sound.stream.getTracks().forEach(t => t.stop()); sound.ctx.close(); sound.lock?.release();
  sound = null;
  $('meter').hidden = true; $('go').textContent = 'Start listening'; $('go').classList.remove('on'); say('Stopped');
}
const micTrouble = e => say(e.name === 'NotAllowedError' ? 'Allow the microphone for this site, then press the button again' : `The microphone did not start: ${e.message}`, true);

async function understand(all, spoken) {
  const t = performance.now(), row = card();
  try {
    const { text, lang } = await hear(all), took = performance.now() - t;
    const l = text && (lang ?? languageOf(text));
    if (!l) return row.li.remove();
    await fill(row, l, text, `Recognized ${secs(took)} after you stopped (${spoken.toFixed(1)} s of speech)`);
  } catch (e) { row.time.textContent = `Failed: ${e.message}`; report.push(`FAILED ${e.message}`); }
}
function card() {
  const li = document.createElement('li'), p = {};
  for (const c of ['lang', 'heard', 'dst', 'time']) { p[c] = document.createElement('div'); p[c].className = c; li.append(p[c]); }
  p.time.textContent = 'Working';
  $('out').prepend(li); $('copy').hidden = false;
  return { li, ...p };
}
async function fill(row, l, text, note) {
  row.lang.textContent = `${NAMES[l]} into ${NAMES[AUTO[l]]}`; row.heard.textContent = text; row.heard.lang = l;
  const t = performance.now();
  row.dst.textContent = await translate(text, l, AUTO[l]); row.dst.lang = AUTO[l];
  row.time.textContent = `${note}, translated in ${secs(performance.now() - t)}`;
  report.push(`${l}: ${text} => ${row.dst.textContent} [${row.time.textContent}]`);
}

/* ---------- Google's recognizer, one language button at a time ---------- */
$('google').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const SR = window.SpeechRecognition ?? window.webkitSpeechRecognition;
  if (!SR) return say('This browser cannot turn speech into text', true);
  const again = rec?.lang === b.dataset.l;
  if (rec) { const r = rec; rec = null; r.stop(); document.querySelectorAll('#google .on').forEach(x => x.classList.remove('on')); if (again) return say('Stopped'); }
  b.classList.add('on');
  const r = rec = new SR(); let row, t;
  r.lang = b.dataset.l; r.interimResults = true;
  r.onresult = ev => {
    const x = ev.results[ev.results.length - 1], text = [...ev.results].map(y => y[0].transcript).join(' ').trim();
    if (!text) return;
    row ??= card(); t ??= performance.now();
    row.heard.textContent = text; row.time.textContent = 'Listening';
    if (x.isFinal) { const done = row; row = null; fill(done, r.lang === 'en-US' ? 'en' : languageOf(text), text, `Finished ${secs(performance.now() - t)} after the first word`).catch(er => done.time.textContent = `Failed: ${er.message}`); t = null; }
  };
  r.onerror = ev => { if (ev.error === 'no-speech') return; report.push('GOOGLE ' + ev.error); if (rec === r) rec = null; b.classList.remove('on'); say(ev.error === 'not-allowed' ? 'Allow the microphone for this site, then tap again' : `Google's recognizer stopped (${ev.error})`, true); };
  r.onend = () => { if (rec === r) try { r.start(); } catch {} };
  r.start(); say('Listening. Tap again to stop');
};

$('copy').onclick = async () => {
  const gpu = await navigator.gpu?.requestAdapter().then(a => a?.info && `${a.info.vendor} ${a.info.architecture}`).catch(() => null);
  const text = [`${ear}, ready in ${secs(loadTime)}, cores ${cores}, used ${threads}, memory ${navigator.deviceMemory ?? '?'} GB, graphics ${gpu ?? 'not available'}`, navigator.userAgent, ...report].join('\n');
  await navigator.clipboard.writeText(text).then(() => say('Copied. Paste it into the chat'), () => say('Could not copy, please take a screenshot', true));
};

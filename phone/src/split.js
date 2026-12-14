// Loading a big model normally keeps several copies of it in memory, too much for a phone. This makes a small
// copy of the model file without its weights; each weight only says where it is in the original file.
const out = v => { const a = []; v = BigInt(v); do { let b = Number(v & 127n); v >>= 7n; if (v) b |= 128; a.push(b); } while (v); return a; };
export function split(file, name) {
  const view = (a, b) => file.subarray(a, b), text = new TextEncoder();
  function* fields(p, end) {
    while (p < end) {
      const at = p; let key = 0, s = 1, b;
      do { b = file[p++]; key += (b & 127) * s; s *= 128; } while (b > 127);
      let from = p, to;
      const kind = key & 7;
      if (kind === 0) { while (file[p++] > 127); to = p; }
      else if (kind === 2) { let n = 0; s = 1; do { b = file[p++]; n += (b & 127) * s; s *= 128; } while (b > 127); from = p; to = p += n; }
      else if (kind === 5) to = p += 4;
      else if (kind === 1) to = p += 8;
      else throw new Error('The model file is damaged');
      yield { id: key >> 3, at, from, to };
    }
  }
  const size = parts => parts.reduce((n, p) => n + p.length, 0);
  const block = (id, parts) => [Uint8Array.from([...out(id * 8 + 2), ...out(size(parts))]), ...parts];
  const entry = (k, v) => block(13, [...block(1, [text.encode(k)]), ...block(2, [text.encode(String(v))])]);
  const tensor = (from, to) => {
    const f = [...fields(from, to)], raw = f.find(x => x.id === 9);
    if (!raw || raw.to - raw.from < 1024) return [view(from, to)];
    return [...f.filter(x => x !== raw).map(x => view(x.at, x.to)), ...entry('location', name), ...entry('offset', raw.from), ...entry('length', raw.to - raw.from), Uint8Array.from([14 * 8, 1])];
  };
  const graph = (from, to) => [...fields(from, to)].flatMap(x => x.id === 5 ? block(5, tensor(x.from, x.to)) : [view(x.at, x.to)]);
  const parts = [...fields(0, file.length)].flatMap(x => x.id === 7 ? block(7, graph(x.from, x.to)) : [view(x.at, x.to)]);
  const small = new Uint8Array(size(parts)); let p = 0;
  for (const x of parts) { small.set(x, p); p += x.length; }
  return small;
}

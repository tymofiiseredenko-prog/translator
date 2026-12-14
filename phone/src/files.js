// Downloads a file once, keeps it in the browser, and gives back a local address for it.
export async function file(url, size, progress) {
  const box = await caches.open('phone-models');
  let hit = await box.match(url);
  if (!hit) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`Download failed (${r.status})`);
    let got = 0;
    const counted = r.body.pipeThrough(new TransformStream({ transform(part, c) { got += part.length; progress(got); c.enqueue(part); } }));
    await box.put(url, new Response(counted, { headers: { 'content-type': 'application/octet-stream' } }));
    const want = +r.headers.get('content-length');
    if (want && got < want && !r.headers.get('content-encoding')) { await box.delete(url); throw new Error('The download stopped halfway. Please try again.'); }
    hit = await box.match(url);
  }
  const blob = await hit.blob();
  progress(size);
  return URL.createObjectURL(blob);
}

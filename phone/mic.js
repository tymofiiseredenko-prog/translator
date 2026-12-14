// Passes the microphone sound to the page in pieces of 50 ms
registerProcessor('mic', class extends AudioWorkletProcessor {
  piece = new Float32Array(800); n = 0;
  process([[ch]]) {
    if (ch) for (const x of ch) { this.piece[this.n++] = x; if (this.n === 800) { this.port.postMessage(this.piece); this.piece = new Float32Array(800); this.n = 0; } }
    return true;
  }
});

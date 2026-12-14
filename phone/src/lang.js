import { UK, RU } from './words.js';
const uk = new Set(UK.split(' ')), ru = new Set(RU.split(' '));
let last = 'ru';
// Which of the three languages is this text? Letters decide first, then common words.
export function languageOf(text) {
  const cyr = (text.match(/[а-яёіїєґ]/gi) ?? []).length, lat = (text.match(/[a-z]/gi) ?? []).length;
  if (!cyr && !lat) return null;
  if (lat > cyr) return 'en';
  let s = 0;
  for (const w of text.toLowerCase().match(/[\p{L}'’]+/gu) ?? []) {
    const x = w.replace("'", '’');
    s += (/[іїєґ’]/.test(x) ? 2 : 0) + (uk.has(x) ? 1 : 0) - (/[ыэъё]/.test(x) ? 2 : 0) - (ru.has(x) ? 1 : 0);
  }
  if (s) last = s > 0 ? 'uk' : 'ru';        // nothing to go by: same as the last one
  return last;
}

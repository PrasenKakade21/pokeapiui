// Turns the kana text into romaji, so it does not have to be written out twice.
const ROWS = 'あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゔvu';
const KANA = Object.fromEntries(ROWS.split(' ').map((pair) => [pair[0], pair.slice(1)]));
const SMALL_Y = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
const SMALL_VOWEL = { ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o' };

export const romanize = (text) => {
  // Katakana sits a fixed distance above hiragana.
  const kana = text.replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  let out = '';
  let double = false;
  for (const char of kana) {
    if (char === 'っ') double = true;
    else if (char === 'ー') out += out.slice(-1);
    else if (SMALL_Y[char]) {
      const stem = out.slice(0, -1);
      out = stem + (/(sh|ch|j)$/.test(stem) ? '' : 'y') + SMALL_Y[char];
    } else if (SMALL_VOWEL[char]) {
      out = out.slice(0, -1) + SMALL_VOWEL[char];
    } else if (KANA[char]) {
      out += (double ? KANA[char][0] : '') + KANA[char];
      double = false;
    } else out += { '、': ', ', '。': '. ', '（': ' (', '）': ')', '：': ': ', '！': '!' }[char] ?? char;
  }
  return out.trim().replace(/^[a-z]/, (c) => c.toUpperCase());
};

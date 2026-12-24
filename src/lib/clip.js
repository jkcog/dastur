// Recordings are named after how the words sound: khāneh-ye mā is
// khaaneh-ye-maa.mp3. scripts/clip-list.mjs lists them all.
const LONG = { ā: 'aa', ī: 'ii', ū: 'uu' };

export const clipName = (fin) =>
  fin
    .toLowerCase()
    .replace(/[āīū]/g, (c) => LONG[c])
    .replace(/[^a-z]+/g, '-')
    .replace(/^-|-$/g, '');

let playing = null;

export const playClip = (fin) => {
  playing?.pause();
  playing = new Audio(`${import.meta.env.BASE_URL}audio/${clipName(fin)}.mp3`);
  playing.play().catch(() => {});
};

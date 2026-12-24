const PERSIAN = /([\u0600-\u06ff][\u0600-\u06ff\s\u200c]*[\u0600-\u06ff]|[\u0600-\u06ff])/;
// Keeps the hyphen of an ending like -am on the same line as its letters.
const ENDING = /(^|[\s(/])-(?=[a-zāīū])/g;

/** English text with Persian inside it, each in its own font and direction. */
export const Mixed = ({ children }) =>
  children.replace(ENDING, '$1-\u2060').split(PERSIAN).map((bit, i) => (i % 2 ? <span key={i} lang="fa" dir="rtl">{bit}</span> : bit));

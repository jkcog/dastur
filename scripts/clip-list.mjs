// Lists the recordings Dastur needs, for persian-core's voice to read.
//
//   node scripts/clip-list.mjs > clips.json
//   python ../persian-core/voice/speak.py --list clips.json public/audio/
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { TOPICS } = await vite.ssrLoadModule('/src/data/topics/index.js');
const { SPOKEN } = await vite.ssrLoadModule('/src/data/spoken.js');
const { canonicalizeExample } = await vite.ssrLoadModule('/src/lib/canonicalize.js');
const { clipName } = await vite.ssrLoadModule('/src/lib/clip.js');

// A hyphen marks an ending the voice shouldn't stress: raft-am, ketāb-ash.
const ENDINGS = [
  [/(?<![a-zāīū])(raft|khord|dīd|āmad|ūmad|kharīd)(am|ī|īm|īd|and|īn|an)(?![a-zāīū])/g, '$1-$2'],
  [/(?<![a-zāīū])(ketāb)(am|at|ash|esh|emān|eshān|emūn|o)(?![a-zāīū])/g, '$1-$2'],
  [/(?<![a-zāīū])(behtar)(eh)(?![a-zāīū])/g, '$1-$2'],
];
const spoken = (fin) => ENDINGS.reduce((s, [find, put]) => s.replace(find, put), fin.toLowerCase().replaceAll('؟', '?'));

const clips = new Map();
const add = (fa, fin) => {
  if (!fin.includes('→')) clips.set(clipName(fin), { id: clipName(fin), fa, say: spoken(fin) });
};
for (const e of TOPICS.flatMap((t) => t.sections).flatMap((s) => s.examples ?? [])) add(e.fa, canonicalizeExample(e.fa, e.fin).macron);
for (const [, a, b, c, d] of Object.values(SPOKEN).flatMap((s) => s.rows)) { add(a, b); add(c, d); }

console.log(JSON.stringify([...clips.values()], null, 1));
await vite.close();

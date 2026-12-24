import { describe, expect, it } from 'vitest';
import { isDrillCorrect } from '../../lib/drillCheck';
import { lookup } from 'persian-core';
import { SPOKEN } from '../spoken';
import { TOPICS } from './index';

describe('topic data', () => {
  it('has ten topics with unique ids, in their declared order', () => {
    expect(TOPICS).toHaveLength(10);
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(10);
    expect(TOPICS.map((t) => t.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('every topic has at least one section with examples, and at least four drills', () => {
    for (const topic of TOPICS) {
      expect(topic.sections.length).toBeGreaterThan(0);
      expect(topic.sections.some((s) => s.examples?.length > 0)).toBe(true);
      expect(topic.drills.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('every example has Persian script, a romanization, and an English gloss', () => {
    for (const topic of TOPICS) {
      for (const section of topic.sections) {
        for (const example of section.examples ?? []) {
          expect(example.fa.length).toBeGreaterThan(0);
          expect(example.fin.length).toBeGreaterThan(0);
          expect(example.en.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('drill ids are globally unique', () => {
    const ids = TOPICS.flatMap((t) => t.drills.map((d) => d.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every drill is internally consistent with drillCheck, and its own correct answer passes', () => {
    for (const topic of TOPICS) {
      for (const drill of topic.drills) {
        if (drill.type === 'mcq') {
          expect(drill.choices.length).toBeGreaterThanOrEqual(2);
          expect(drill.correctIndex).toBeGreaterThanOrEqual(0);
          expect(drill.correctIndex).toBeLessThan(drill.choices.length);
          expect(isDrillCorrect(drill, drill.correctIndex)).toBe(true);
        } else if (drill.type === 'fill') {
          expect(drill.accepted.length).toBeGreaterThan(0);
          for (const candidate of drill.accepted) {
            expect(isDrillCorrect(drill, candidate)).toBe(true);
          }
        } else if (drill.type === 'table') {
          expect(drill.rows.length).toBeGreaterThan(0);
          const answer = Object.fromEntries(drill.rows.map((r) => [r.person, r.answer]));
          expect(isDrillCorrect(drill, answer)).toBe(true);
        } else {
          throw new Error(`Unknown drill type in ${topic.id}/${drill.id}: ${drill.type}`);
        }
        expect(drill.explanation?.length).toBeGreaterThan(0);
      }
    }
  });

  it('every topic shows how people say it', () => {
    expect(Object.keys(SPOKEN)).toEqual(TOPICS.map((t) => t.id));
  });

  it('spells every word the way persian-core does, when persian-core has it', () => {
    const pairs = [
      ...TOPICS.flatMap((t) => t.sections.flatMap((s) => s.examples ?? [])).map((e) => [e.fa, e.fin]),
      ...Object.values(SPOKEN).flatMap((s) => s.rows).flatMap(([, a, b, c, d]) => [[a, b], [c, d]]),
    ];
    const wrong = [];
    for (const [fa, fin] of pairs) {
      const words = fa.replace(/[؟?.،]/g, '').split(' ');
      const read = fin.replace(/[؟?.,]/g, '').split(' ');
      expect(read, fa).toHaveLength(words.length);
      words.forEach((word, i) => {
        const known = lookup(word).map((e) => e.canonical);
        const plain = read[i].replace(/-y?e$/, '');
        if (known.length && !known.includes(plain)) wrong.push(`${word} ${read[i]} (${known})`);
      });
    }
    expect(wrong).toEqual([]);
  });
});

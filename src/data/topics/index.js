import nouns from './01-nouns';
import pronouns from './02-pronouns';
import ezafe from './03-ezafe';
import present from './04-present';
import past from './05-past';
import futurePerfect from './06-future-perfect';
import negation from './07-negation';
import comparatives from './08-comparatives';
import questions from './09-questions';
import wordOrder from './10-word-order';

// Order here is the suggested learning path (also src/data/topics/*'s own
// `order` field), from nouns through to relative clauses.
export const TOPICS = [
  nouns,
  pronouns,
  ezafe,
  present,
  past,
  futurePerfect,
  negation,
  comparatives,
  questions,
  wordOrder,
];

export const getTopic = (id) => TOPICS.find((t) => t.id === id);

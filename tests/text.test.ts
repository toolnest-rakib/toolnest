import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyzeText, analyzeTextDetailed, toTitleCase, toSentenceCase, toAlternatingCase } from '../src/lib/tools/text.ts';

test('word count on known string', () => { const s = analyzeText('The quick brown fox jumps over the lazy dog.'); assert.equal(s.words, 9); assert.equal(s.sentences, 1); });
test('empty text is all zeros', () => { const s = analyzeText(''); assert.equal(s.words, 0); assert.equal(s.characters, 0); assert.equal(s.sentences, 0); assert.equal(s.paragraphs, 0); });
test('characters with and without spaces', () => { const s = analyzeText('a b c'); assert.equal(s.characters, 5); assert.equal(s.charactersNoSpaces, 3); });
test('paragraphs split on blank lines', () => { assert.equal(analyzeText('One.\n\nTwo.').paragraphs, 2); });
test('reading time: 200 words = 1 minute', () => { const text = Array(200).fill('word').join(' '); assert.equal(analyzeText(text).readingTimeMinutes, 1); });
test('title case keeps small words lowercase mid-title', () => { assert.equal(toTitleCase('the lord of the rings'), 'The Lord of the Rings'); });
test('title case capitalises a normal phrase', () => { assert.equal(toTitleCase('hello world'), 'Hello World'); });
test('sentence case', () => { assert.equal(toSentenceCase('HELLO WORLD. THIS IS A TEST.'), 'Hello world. This is a test.'); });
test('alternating case', () => { assert.equal(toAlternatingCase('hello'), 'HeLlO'); });
test('frequency: top word counted', () => { const a = analyzeTextDetailed('cat dog cat bird cat dog'); assert.equal(a.topWords[0]!.word, 'cat'); assert.equal(a.topWords[0]!.count, 3); assert.equal(a.uniqueWords, 3); });
test('longest word found', () => { const a = analyzeTextDetailed('a bb cccc dd'); assert.deepEqual(a.longestWords, ['cccc']); });
test('Flesch on a simple known sample is high (easy)', () => {
  const a = analyzeTextDetailed('The cat sat on the mat. The dog ran in the sun. We had fun all day long.');
  assert.ok(a.fleschReadingEase !== null && a.fleschReadingEase > 80, `got ${a.fleschReadingEase}`);
});

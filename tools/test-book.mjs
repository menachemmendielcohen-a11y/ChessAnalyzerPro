// Checks opening-theory detection without the engine.
import assert from 'assert';
import { loadGame, isBookMove, classifyMove, summarize } from '../app/src/renderer/analysis.js';

const book = (moves) => loadGame(`[Result "1-0"]\n\n${moves} 1-0`).moves.map(isBookMove);

assert(book('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6').every(Boolean), 'Ruy Lopez');
assert(book('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6').every(Boolean), 'Najdorf');
assert(book('1. Nf3 d5 2. d4 Nf6 3. c4 e6').at(-1), 'Queen\'s Gambit by transposition');
assert.deepEqual(book('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Rg1 h5').slice(-2), [false, false], 'out of book');

// A book move gets the book class and keeps the engine accuracy.
const game = loadGame('[Result "1-0"]\n\n1. e4 e5 1-0');
const ev = (wp, uci) => ({ wp, score: { cp: 0 }, lines: [{ uci, wp, san: ['x'], score: { cp: 0 } }] });
const r = classifyMove(game, 0, [ev(53, 'd2d4'), ev(51, 'e7e5')], []);
assert.equal(r.cls, 'book');
assert(r.accuracy > 85 && r.accuracy < 100);
assert.equal(summarize(game, [r]).w.counts.book, 1);
console.log('book tests passed');

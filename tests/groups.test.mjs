import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../feed/groups.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../feed/groups.html', import.meta.url), 'utf8');
const play = readFileSync(new URL('../feed/play.js', import.meta.url), 'utf8');
const today = readFileSync(new URL('../feed/today.js', import.meta.url), 'utf8');

function loadGroups() {
  const ctx = { console, Math, Object, Number, String, Array, Set, Map, JSON, Date };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(src, ctx, { filename: 'feed/groups.js' });
  return ctx.Groups;
}

const G = loadGroups();

test('puzzle bank has at least 20 valid family rounds', () => {
  assert.ok(G.PUZZLES.length >= 20, 'need at least 20 puzzles');
  const ids = new Set();
  for (const puzzle of G.PUZZLES) {
    assert.equal(G.validatePuzzle(puzzle).join('; '), '', puzzle.id);
    assert.equal(G.allLabels(puzzle).length, 12);
    assert.ok(!ids.has(puzzle.id), puzzle.id);
    ids.add(puzzle.id);
  }
  const themes = JSON.stringify(G.PUZZLES);
  assert.match(themes, /Types of jeans/);
  assert.match(themes, /Food groups/);
  assert.match(themes, /New Zealand birds/);
  assert.match(themes, /Māori numbers/);
  assert.doesNotMatch(themes, /\b(rugby|cricket|nudes?|casino|alcohol)\b/i);
});

test('puzzles get slightly harder and keep 3 questions with 4 unique labels', () => {
  const rank = G.DIFFICULTY_RANK;
  assert.deepEqual(Object.keys(rank), ['Easy', 'Medium', 'Tricky', 'Hard']);
  let prev = 0;
  const seenTiers = new Set();
  for (const puzzle of G.PUZZLES) {
    assert.ok(rank[puzzle.difficulty], puzzle.id + ' needs a difficulty tier');
    assert.ok(rank[puzzle.difficulty] >= prev, puzzle.id + ' difficulty dipped');
    prev = rank[puzzle.difficulty];
    seenTiers.add(puzzle.difficulty);
    assert.equal(puzzle.groups.length, 3, puzzle.id);
    const questions = puzzle.groups.map(g => g.q);
    assert.equal(new Set(questions).size, 3, puzzle.id + ' needs 3 distinct questions');
    puzzle.groups.forEach(g => assert.equal(g.a.length, 4, puzzle.id + ' ' + g.q));
    const labels = puzzle.groups.flatMap(g => g.a);
    assert.equal(labels.length, 12, puzzle.id);
    assert.equal(new Set(labels.map(s => String(s).trim().toLowerCase())).size, 12, puzzle.id + ' labels must be unique');
  }
  assert.equal(G.PUZZLES[0].difficulty, 'Easy');
  assert.equal(G.PUZZLES[G.PUZZLES.length - 1].difficulty, 'Hard');
  for (const tier of ['Easy', 'Medium', 'Tricky', 'Hard']) assert.ok(seenTiers.has(tier), tier);
});

test('selecting four matching labels reveals the hidden question', () => {
  let st = G.newRound(0, () => 0.1);
  const group = G.PUZZLES[0].groups[0];
  for (const label of group.a) st = G.toggle(st, label);
  assert.equal(st.selected.length, 4);
  st = G.submit(st);
  assert.equal(st.status, 'play');
  assert.deepEqual(st.solved, [0]);
  assert.equal(st.board.length, 8);
  assert.match(st.message, /Types of jeans/);
  assert.equal(st.mistakes, 0);
});

test('a wrong guess uses one of four attempts and can hint one away', () => {
  let st = G.newRound(0, () => 0.2);
  const a = G.PUZZLES[0].groups[0].a;
  const b = G.PUZZLES[0].groups[1].a;
  for (const label of [a[0], a[1], a[2], b[0]]) st = G.toggle(st, label);
  st = G.submit(st);
  assert.equal(st.mistakes, 1);
  assert.equal(st.status, 'play');
  assert.match(st.message, /One away/);
  assert.match(st.message, /3 attempts left/);
});

test('four mistakes lose the round and reveal the remaining groups', () => {
  let st = G.newRound(0, () => 0.3);
  const labels = G.allLabels(G.PUZZLES[0]);
  const wrongs = [
    [labels[0], labels[1], labels[2], labels[4]],
    [labels[0], labels[1], labels[4], labels[5]],
    [labels[0], labels[4], labels[5], labels[8]],
    [labels[1], labels[5], labels[8], labels[9]]
  ];
  for (const guess of wrongs) {
    st = G.deselect(st);
    for (const label of guess) st = G.toggle(st, label);
    st = G.submit(st);
  }
  assert.equal(st.status, 'lost');
  assert.equal(st.mistakes, 4);
  assert.equal(st.solved.length, 3);
  assert.equal(st.board.length, 0);
  assert.match(st.message, /hidden groups/);
});

test('solving all three groups wins, then next puzzle and replay work', () => {
  let st = G.newRound(0, () => 0.4);
  for (const group of G.PUZZLES[0].groups) {
    for (const label of group.a) st = G.toggle(st, label);
    st = G.submit(st);
  }
  assert.equal(st.status, 'won');
  assert.equal(st.solved.length, 3);
  const replayed = G.replay(st);
  assert.equal(replayed.puzzleIndex, 0);
  assert.equal(replayed.status, 'play');
  assert.equal(replayed.board.length, 12);
  const next = G.nextPuzzle(st);
  assert.equal(next.puzzleIndex, 1);
  assert.equal(next.board.length, 12);
});

test('duplicate guesses do not spend an attempt, shuffle and deselect keep the round', () => {
  let st = G.newRound(0, () => 0.5);
  const labels = G.PUZZLES[0].groups[0].a;
  const other = G.PUZZLES[0].groups[1].a[0];
  const miss = [labels[0], labels[1], labels[2], other];
  for (const label of miss) st = G.toggle(st, label);
  st = G.submit(st);
  assert.equal(st.mistakes, 1);
  for (const label of miss) st = G.toggle(st, label);
  st = G.submit(st);
  assert.equal(st.mistakes, 1);
  assert.match(st.message, /already tried/);
  st = G.deselect(st);
  assert.equal(st.selected.length, 0);
  const before = st.board.slice();
  st = G.shuffleBoard(st, () => 0.9);
  assert.equal(st.board.length, before.length);
  assert.deepEqual(st.board.slice().sort(), before.slice().sort());
});

test('Link Four is wired into Info Book Games like the other local games', () => {
  assert.match(html, /groups\.js\?v=1\.9\.320/);
  assert.match(html, /<title>Link Four<\/title>/);
  assert.match(html, /Exit Link Four/);
  assert.match(html, /<h1>Link Four<\/h1>/);
  assert.match(html, /id="diffn"/);
  assert.match(src, /difficulty: 'Easy'/);
  assert.match(src, /difficulty: 'Hard'/);
  assert.doesNotMatch(html, /Groups/);
  assert.match(html, /Submit/);
  assert.match(html, /Shuffle/);
  assert.match(html, /Deselect/);
  assert.match(html, /Next puzzle/);
  assert.match(play, /url: gameUrl\('groups\.html'\)/);
  assert.match(play, /title: 'Link Four'/);
  assert.match(play, /ib-groups-close/);
  assert.match(today, /data-art="groups"/);
  assert.match(today, /Link Four/);
  assert.match(today, /Link 4 labels that belong together/);
  assert.doesNotMatch(today, />Groups</);
});

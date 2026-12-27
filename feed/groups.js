/* Info Book 1.9.320 — Link Four: find 3 hidden groups of 4 labels.
   Family-friendly puzzles. Categories stay hidden until a matching four is submitted. */
(function (root) {
  const MAX_MISTAKES = 4;
  const GROUP_SIZE = 4;
  const GROUP_COUNT = 3;
  const SAVE_KEY = 'ib-groups';
  const CLOSE_MSG = 'ib-groups-close';

  const DIFFICULTY_RANK = { Easy: 1, Medium: 2, Tricky: 3, Hard: 4 };

  /* Rounds stay family-friendly and ramp Easy → Medium → Tricky → Hard.
     Later boards use tighter themes, wordplay, and decoys, with one fair grouping. */
  const PUZZLES = [
    { id: 'jeans-food-birds', difficulty: 'Easy', groups: [
      { q: 'Types of jeans', a: ['Skinny', 'Bootcut', 'Straight', 'Flare'] },
      { q: 'Food groups', a: ['Dairy', 'Grains', 'Protein', 'Vegetables'] },
      { q: 'New Zealand birds', a: ['Kiwi', 'Tūī', 'Kea', 'Pūkeko'] }
    ]},
    { id: 'pizza-strings-weather', difficulty: 'Easy', groups: [
      { q: 'Pizza toppings', a: ['Pepperoni', 'Mushroom', 'Olive', 'Capsicum'] },
      { q: 'String instruments', a: ['Violin', 'Cello', 'Guitar', 'Harp'] },
      { q: 'Kinds of weather', a: ['Sunny', 'Rainy', 'Windy', 'Foggy'] }
    ]},
    { id: 'icecream-dogs-planets', difficulty: 'Easy', groups: [
      { q: 'Ice cream flavours', a: ['Vanilla', 'Chocolate', 'Strawberry', 'Mint'] },
      { q: 'Dog breeds', a: ['Labrador', 'Beagle', 'Poodle', 'Husky'] },
      { q: 'Inner planets', a: ['Mercury', 'Venus', 'Earth', 'Mars'] }
    ]},
    { id: 'shoes-farm-rainbow', difficulty: 'Easy', groups: [
      { q: 'Types of shoes', a: ['Sneakers', 'Sandals', 'Gumboots', 'Slippers'] },
      { q: 'Farm animals', a: ['Cow', 'Sheep', 'Pig', 'Goat'] },
      { q: 'Rainbow colours', a: ['Red', 'Yellow', 'Green', 'Blue'] }
    ]},
    { id: 'cities-cards-breakfast', difficulty: 'Easy', groups: [
      { q: 'New Zealand cities', a: ['Auckland', 'Wellington', 'Christchurch', 'Dunedin'] },
      { q: 'Card games', a: ['Snap', 'Uno', 'Poker', 'Bridge'] },
      { q: 'Breakfast foods', a: ['Toast', 'Porridge', 'Pancakes', 'Muesli'] }
    ]},
    { id: 'board-citrus-school', difficulty: 'Easy', groups: [
      { q: 'Board games', a: ['Chess', 'Checkers', 'Ludo', 'Monopoly'] },
      { q: 'Citrus fruit', a: ['Lemon', 'Lime', 'Orange', 'Grapefruit'] },
      { q: 'School subjects', a: ['Maths', 'Science', 'English', 'Art'] }
    ]},
    { id: 'kiwi-kitchen-trees', difficulty: 'Medium', groups: [
      { q: 'Kiwi sayings', a: ['Sweet as', 'Choice', 'Yeah nah', 'She’ll be right'] },
      { q: 'Kitchen tools', a: ['Whisk', 'Spatula', 'Colander', 'Rolling pin'] },
      { q: 'Garden trees', a: ['Oak', 'Pine', 'Willow', 'Maple'] }
    ]},
    { id: 'nztrees-sweets-garden', difficulty: 'Medium', groups: [
      { q: 'New Zealand trees', a: ['Kauri', 'Rimu', 'Tōtara', 'Pōhutukawa'] },
      { q: 'Kiwi sweet treats', a: ['Pavlova', 'Lolly cake', 'Anzac slice', 'Afghans'] },
      { q: 'Garden tools', a: ['Spade', 'Hose', 'Trowel', 'Wheelbarrow'] }
    ]},
    { id: 'tea-shellfish-workshop', difficulty: 'Medium', groups: [
      { q: 'Types of tea', a: ['Green tea', 'Black tea', 'Herbal tea', 'Chai'] },
      { q: 'New Zealand shellfish', a: ['Mussel', 'Pipi', 'Pāua', 'Oyster'] },
      { q: 'Workshop tools', a: ['Hammer', 'Saw', 'Drill', 'Spanner'] }
    ]},
    { id: 'bread-fish-band', difficulty: 'Medium', groups: [
      { q: 'Sandwich breads', a: ['White', 'Wholemeal', 'Wrap', 'Pita'] },
      { q: 'New Zealand fish', a: ['Snapper', 'Tarakihi', 'Gurnard', 'Kahawai'] },
      { q: 'Band instruments', a: ['Drum', 'Trumpet', 'Flute', 'Piano'] }
    ]},
    { id: 'camp-berries-places', difficulty: 'Medium', groups: [
      { q: 'Camping gear', a: ['Tent', 'Torch', 'Sleeping bag', 'Compass'] },
      { q: 'Berries', a: ['Strawberry', 'Blueberry', 'Raspberry', 'Blackberry'] },
      { q: 'New Zealand towns', a: ['Rotorua', 'Taupō', 'Queenstown', 'Nelson'] }
    ]},
    { id: 'maori-numbers-colours-greet', difficulty: 'Medium', groups: [
      { q: 'Māori numbers', a: ['Tahi', 'Rua', 'Toru', 'Whā'] },
      { q: 'Māori colours', a: ['Whero', 'Kōwhai', 'Kākāriki', 'Kikorangi'] },
      { q: 'Māori greetings', a: ['Kia ora', 'Tēnā koe', 'Mōrena', 'Ka kite'] }
    ]},
    { id: 'fruit-colours-birds-tools', difficulty: 'Tricky', groups: [
      { q: 'Fruit that are also colour names', a: ['Orange', 'Peach', 'Plum', 'Cherry'] },
      { q: 'New Zealand forest birds', a: ['Kererū', 'Weka', 'Kākā', 'Ruru'] },
      { q: 'Kitchen tools', a: ['Whisk', 'Spatula', 'Colander', 'Rolling pin'] }
    ]},
    { id: 'fly-dance-gems', difficulty: 'Tricky', groups: [
      { q: 'Names that end in fly', a: ['Butterfly', 'Dragonfly', 'Firefly', 'Housefly'] },
      { q: 'Dance styles', a: ['Ballet', 'Tango', 'Hip hop', 'Waltz'] },
      { q: 'Gemstones', a: ['Ruby', 'Emerald', 'Sapphire', 'Diamond'] }
    ]},
    { id: 'three-bird-kinds', difficulty: 'Tricky', groups: [
      { q: 'Farm birds', a: ['Hen', 'Duck', 'Goose', 'Turkey'] },
      { q: 'Native New Zealand birds', a: ['Kererū', 'Weka', 'Kākā', 'Takahē'] },
      { q: 'Garden songbirds', a: ['Sparrow', 'Blackbird', 'Thrush', 'Starling'] }
    ]},
    { id: 'ball-weather-subjects', difficulty: 'Tricky', groups: [
      { q: 'Words before ball', a: ['Basket', 'Foot', 'Volley', 'Net'] },
      { q: 'Kinds of weather', a: ['Hail', 'Frost', 'Thunder', 'Drizzle'] },
      { q: 'School subjects', a: ['History', 'Geography', 'Music', 'Drama'] }
    ]},
    { id: 'post-boats-seasons', difficulty: 'Tricky', groups: [
      { q: 'Words after post', a: ['Card', 'Office', 'Box', 'Code'] },
      { q: 'Small boats', a: ['Kayak', 'Yacht', 'Dinghy', 'Waka'] },
      { q: 'Seasons', a: ['Spring', 'Summer', 'Autumn', 'Winter'] }
    ]},
    { id: 'shoe-cities-drinks', difficulty: 'Tricky', groups: [
      { q: 'Parts of a shoe', a: ['Lace', 'Sole', 'Heel', 'Tongue'] },
      { q: 'New Zealand cities', a: ['Hamilton', 'Napier', 'Whanganui', 'Invercargill'] },
      { q: 'Hot drinks', a: ['Milo', 'Hot chocolate', 'Coffee', 'Tea'] }
    ]},
    { id: 'cake-sea-boards', difficulty: 'Hard', groups: [
      { q: 'Words before cake', a: ['Pan', 'Cup', 'Cheese', 'Fruit'] },
      { q: 'Sea creatures', a: ['Dolphin', 'Octopus', 'Seahorse', 'Starfish'] },
      { q: 'Board games', a: ['Chess', 'Checkers', 'Ludo', 'Scrabble'] }
    ]},
    { id: 'fish-pets-sky', difficulty: 'Hard', groups: [
      { q: 'Words before fish', a: ['Jelly', 'Star', 'Sword', 'Cat'] },
      { q: 'Pet animals', a: ['Dog', 'Rabbit', 'Hamster', 'Guinea pig'] },
      { q: 'Things in the sky', a: ['Moon', 'Planet', 'Comet', 'Cloud'] }
    ]},
    { id: 'butter-trees-cards', difficulty: 'Hard', groups: [
      { q: 'Words after butter', a: ['Fly', 'Cup', 'Milk', 'Scotch'] },
      { q: 'New Zealand trees', a: ['Kauri', 'Rimu', 'Tōtara', 'Kahikatea'] },
      { q: 'Card games', a: ['Snap', 'Uno', 'Poker', 'Bridge'] }
    ]},
    { id: 'animal-verbs-pasta-winter', difficulty: 'Hard', groups: [
      { q: 'Animals that are also verbs', a: ['Duck', 'Seal', 'Bat', 'Crane'] },
      { q: 'Pasta shapes', a: ['Spaghetti', 'Penne', 'Fusilli', 'Lasagne'] },
      { q: 'Winter clothes', a: ['Jacket', 'Jumper', 'Scarf', 'Gloves'] }
    ]},
    { id: 'sun-kiwi-english-beach', difficulty: 'Hard', groups: [
      { q: 'Words after sun', a: ['Shine', 'Flower', 'Glasses', 'Rise'] },
      { q: 'New Zealand English', a: ['Jandals', 'Togs', 'Bach', 'Chilly bin'] },
      { q: 'Beach gear', a: ['Towel', 'Bucket', 'Spade', 'Sunhat'] }
    ]},
    { id: 'tooth-veg-continents', difficulty: 'Hard', groups: [
      { q: 'Words after tooth', a: ['Brush', 'Paste', 'Ache', 'Fairy'] },
      { q: 'Vegetables', a: ['Carrot', 'Potato', 'Broccoli', 'Pumpkin'] },
      { q: 'Continents', a: ['Africa', 'Asia', 'Europe', 'Australia'] }
    ]}
  ];

  function clone(v) { return JSON.parse(JSON.stringify(v)); }
  function norm(s) { return String(s || '').trim().toLowerCase(); }
  function keyOf(labels) { return labels.map(norm).slice().sort().join('|'); }
  function shuffle(list, rng) {
    const a = list.slice();
    const r = rng || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function puzzleAt(index) {
    const n = PUZZLES.length;
    const i = ((index % n) + n) % n;
    return PUZZLES[i];
  }
  function allLabels(puzzle) {
    return puzzle.groups.reduce((out, g) => out.concat(g.a), []);
  }
  function validatePuzzle(puzzle) {
    const errors = [];
    if (!puzzle || !Array.isArray(puzzle.groups) || puzzle.groups.length !== GROUP_COUNT) {
      errors.push('need 3 groups');
      return errors;
    }
    if (!puzzle.difficulty || !DIFFICULTY_RANK[puzzle.difficulty]) errors.push('need a difficulty tier');
    const seenQ = new Set();
    const seenA = new Set();
    puzzle.groups.forEach((g, gi) => {
      if (!g || !g.q || !Array.isArray(g.a) || g.a.length !== GROUP_SIZE) errors.push('group ' + gi + ' needs a question and 4 answers');
      const qk = norm(g && g.q);
      if (qk) {
        if (seenQ.has(qk)) errors.push('duplicate question ' + g.q);
        seenQ.add(qk);
      }
      (g && g.a || []).forEach(label => {
        const k = norm(label);
        if (!k) errors.push('empty label in ' + (g && g.q));
        if (seenA.has(k)) errors.push('duplicate label ' + label);
        seenA.add(k);
      });
    });
    if (seenA.size !== GROUP_COUNT * GROUP_SIZE) errors.push('need 12 unique labels');
    return errors;
  }
  function groupIndexFor(puzzle, labels) {
    const want = keyOf(labels);
    for (let i = 0; i < puzzle.groups.length; i++) {
      if (keyOf(puzzle.groups[i].a) === want) return i;
    }
    return -1;
  }
  function bestOverlap(puzzle, labels, solved) {
    let best = 0;
    puzzle.groups.forEach((g, i) => {
      if (solved.indexOf(i) >= 0) return;
      const set = new Set(g.a.map(norm));
      const n = labels.filter(x => set.has(norm(x))).length;
      if (n > best) best = n;
    });
    return best;
  }
  function newRound(index, rng) {
    const puzzle = puzzleAt(index);
    return {
      puzzleIndex: ((index % PUZZLES.length) + PUZZLES.length) % PUZZLES.length,
      puzzleId: puzzle.id,
      board: shuffle(allLabels(puzzle), rng),
      selected: [],
      solved: [],
      mistakes: 0,
      guesses: [],
      status: 'play',
      message: 'Pick 4 labels that belong together, then tap Submit.',
      tone: ''
    };
  }
  function remainingGroups(state) {
    const puzzle = puzzleAt(state.puzzleIndex);
    return puzzle.groups.map((g, i) => ({ i, q: g.q, a: g.a.slice(), solved: state.solved.indexOf(i) >= 0 }));
  }
  function toggle(state, label) {
    if (!state || state.status !== 'play') return state;
    const next = clone(state);
    if (next.board.indexOf(label) < 0) return next;
    const at = next.selected.indexOf(label);
    if (at >= 0) next.selected.splice(at, 1);
    else if (next.selected.length < GROUP_SIZE) next.selected.push(label);
    next.message = next.selected.length === GROUP_SIZE
      ? 'Four selected. Tap Submit to check the group.'
      : 'Pick 4 labels that belong together, then tap Submit.';
    next.tone = '';
    return next;
  }
  function deselect(state) {
    if (!state || state.status !== 'play') return state;
    const next = clone(state);
    next.selected = [];
    next.message = 'Selection cleared. Pick 4 labels that belong together.';
    next.tone = '';
    return next;
  }
  function shuffleBoard(state, rng) {
    if (!state || state.status !== 'play') return state;
    const next = clone(state);
    next.board = shuffle(next.board, rng);
    next.message = 'Labels shuffled.';
    next.tone = '';
    return next;
  }
  function revealRest(state) {
    const puzzle = puzzleAt(state.puzzleIndex);
    puzzle.groups.forEach((_, i) => { if (state.solved.indexOf(i) < 0) state.solved.push(i); });
    state.board = [];
    state.selected = [];
  }
  function submit(state) {
    if (!state || state.status !== 'play') return state;
    const next = clone(state);
    if (next.selected.length !== GROUP_SIZE) {
      next.message = 'Select exactly 4 labels first.';
      next.tone = 'warn';
      return next;
    }
    const puzzle = puzzleAt(next.puzzleIndex);
    const guessKey = keyOf(next.selected);
    if (next.guesses.indexOf(guessKey) >= 0) {
      next.message = 'You already tried that four. Pick a different group.';
      next.tone = 'warn';
      return next;
    }
    next.guesses.push(guessKey);
    const hit = groupIndexFor(puzzle, next.selected);
    if (hit >= 0 && next.solved.indexOf(hit) < 0) {
      const group = puzzle.groups[hit];
      next.solved.push(hit);
      next.board = next.board.filter(label => group.a.indexOf(label) < 0);
      next.selected = [];
      if (next.solved.length === GROUP_COUNT) {
        next.status = 'won';
        next.message = 'You found all 3 groups!';
        next.tone = 'ok';
      } else {
        next.message = 'Yes! ' + group.q + '.';
        next.tone = 'ok';
      }
      return next;
    }
    next.mistakes += 1;
    const overlap = bestOverlap(puzzle, next.selected, next.solved);
    const left = MAX_MISTAKES - next.mistakes;
    if (next.mistakes >= MAX_MISTAKES) {
      revealRest(next);
      next.status = 'lost';
      next.message = 'Out of attempts. Here are the hidden groups.';
      next.tone = 'bad';
      return next;
    }
    next.selected = [];
    if (overlap === 3) next.message = 'One away! 3 of those 4 belong together. ' + left + ' attempt' + (left === 1 ? '' : 's') + ' left.';
    else next.message = 'Not a group. ' + left + ' attempt' + (left === 1 ? '' : 's') + ' left.';
    next.tone = overlap === 3 ? 'warn' : 'bad';
    return next;
  }
  function nextPuzzle(state) {
    const i = state && typeof state.puzzleIndex === 'number' ? state.puzzleIndex + 1 : 0;
    return newRound(i);
  }
  function replay(state) {
    const i = state && typeof state.puzzleIndex === 'number' ? state.puzzleIndex : 0;
    return newRound(i);
  }

  const api = {
    PUZZLES, DIFFICULTY_RANK, MAX_MISTAKES, GROUP_SIZE, GROUP_COUNT, SAVE_KEY, CLOSE_MSG,
    puzzleAt, validatePuzzle, allLabels, newRound, toggle, deselect, shuffleBoard, submit,
    nextPuzzle, replay, remainingGroups, keyOf
  };
  root.Groups = api;
  if (!root.document) return;

  const doc = root.document;
  const $ = id => doc.getElementById(id);
  let state = null;

  function loadSave() {
    try {
      const raw = root.localStorage && root.localStorage.getItem(SAVE_KEY);
      const o = raw ? JSON.parse(raw) : null;
      if (!o || o.v !== 1 || typeof o.puzzleIndex !== 'number') return null;
      const puzzle = puzzleAt(o.puzzleIndex);
      if (o.puzzleId !== puzzle.id) return null;
      return o;
    } catch (e) { return null; }
  }
  function save() {
    try { if (root.localStorage) root.localStorage.setItem(SAVE_KEY, JSON.stringify(Object.assign({ v: 1 }, state))); } catch (e) { }
  }
  function startFresh(index) {
    state = newRound(index == null ? 0 : index);
    save();
    paint();
  }
  function restoreOrStart() {
    const saved = loadSave();
    if (saved && saved.status && Array.isArray(saved.board)) {
      state = saved;
      paint();
      return;
    }
    startFresh(0);
  }
  function attemptsLeft() { return Math.max(0, MAX_MISTAKES - (state.mistakes || 0)); }
  function paint() {
    if (!state) return;
    const puzzle = puzzleAt(state.puzzleIndex);
    $('roundn').textContent = 'Puzzle ' + (state.puzzleIndex + 1) + ' of ' + PUZZLES.length;
    if ($('diffn')) {
      $('diffn').hidden = !puzzle.difficulty;
      $('diffn').textContent = puzzle.difficulty || '';
    }
    $('leftn').textContent = attemptsLeft() + ' attempt' + (attemptsLeft() === 1 ? '' : 's') + ' left';
    const dots = [];
    for (let i = 0; i < MAX_MISTAKES; i++) dots.push('<i class="' + (i < state.mistakes ? 'gone' : '') + '"></i>');
    $('dots').innerHTML = dots.join('');
    $('msg').textContent = state.message || '';
    $('msg').className = 'msg' + (state.tone ? ' ' + state.tone : '');

    const solvedHtml = remainingGroups(state).filter(g => g.solved).map(g =>
      '<div class="solved g' + g.i + '"><b>' + esc(g.q) + '</b><span>' + g.a.map(esc).join(' · ') + '</span></div>'
    ).join('');
    $('solved').innerHTML = solvedHtml;
    $('solved').hidden = state.status !== 'play' || !solvedHtml;

    const tiles = state.board.map(label => {
      const on = state.selected.indexOf(label) >= 0;
      return '<button type="button" class="tile' + (on ? ' on' : '') + '" data-label="' + esc(label) + '" aria-pressed="' + (on ? 'true' : 'false') + '"' + (state.status === 'play' ? '' : ' disabled') + '>' + esc(label) + '</button>';
    }).join('');
    $('board').innerHTML = tiles;
    $('board').hidden = state.status !== 'play' || !state.board.length;

    const playing = state.status === 'play';
    $('submitbtn').disabled = !playing || state.selected.length !== GROUP_SIZE;
    $('shufbtn').disabled = !playing;
    $('clearbtn').disabled = !playing || !state.selected.length;
    $('playacts').hidden = !playing;
    $('help').hidden = !playing;

    const over = state.status !== 'play';
    $('over').hidden = !over;
    if (over) {
      try { $('over').scrollIntoView({ block: 'nearest' }); } catch (e) { }
    }
    if (over) {
      $('overtitle').textContent = state.status === 'won' ? 'You found every group!' : 'The hidden groups were:';
      $('overlist').innerHTML = puzzle.groups.map((g, i) =>
        '<li class="g' + i + '"><b>' + esc(g.q) + '</b><span>' + g.a.map(esc).join(' · ') + '</span></li>'
      ).join('');
    }
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function apply(next) { state = next; save(); paint(); }
  function closeGame() {
    try {
      if (root.parent && root.parent !== root) root.parent.postMessage({ type: CLOSE_MSG }, '*');
      else root.location.href = './';
    } catch (e) { try { root.location.href = './'; } catch (e2) { } }
  }

  function bind() {
    $('board').addEventListener('click', e => {
      const btn = e.target.closest && e.target.closest('[data-label]');
      if (!btn) return;
      apply(toggle(state, btn.getAttribute('data-label')));
    });
    $('submitbtn').onclick = () => apply(submit(state));
    $('shufbtn').onclick = () => apply(shuffleBoard(state));
    $('clearbtn').onclick = () => apply(deselect(state));
    $('exitbtn').onclick = closeGame;
    $('overnext').onclick = () => apply(nextPuzzle(state));
    $('overagain').onclick = () => apply(replay(state));
    restoreOrStart();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', bind);
  else bind();
})(typeof window !== 'undefined' ? window : globalThis);

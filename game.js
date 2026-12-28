/* Thinking games: a few changes to think about, two buttons without a right answer, then one spoken question.
   Three changes a visit: two easier ones, then a hard one; the ones seen least come first, so each visit differs.
   Every tap goes into the record with the id of the change (选择：g1a5 = 还是它), so a change of mind can be seen over time. */
const GAMES = [
  {"id": "g1a", "pic": "🐱", "title": "还是它吗？", "how": "小猫每次变一样。你来决定：还是它，还是不是它了？再说为什么。", "changes": [{"id": "g1a1", "hard": false, "say": "小猫有了新名字。", "same": "名字变了，它没变。", "no": "有意思！那名字很重要。"}, {"id": "g1a2", "hard": false, "say": "小猫戴上了帽子。", "same": "帽子可以拿下来。", "no": "有意思！那看起来不一样，就是不一样。"}, {"id": "g1a3", "hard": false, "say": "小猫搬了家。", "same": "家变了，它还是它。", "no": "有意思！那住在哪里很重要。"}, {"id": "g1a4", "hard": false, "say": "小猫的毛变成了蓝色。", "same": "颜色变了，里面没变。", "no": "有意思！那颜色也是它的一部分。"}, {"id": "g1a5", "hard": true, "say": "小猫长大了，变成了大猫。", "same": "慢慢变，也还是它。", "no": "有意思！那小猫去哪里了？"}, {"id": "g1a6", "hard": true, "say": "小猫忘了以前所有的事。", "same": "不记得了，也还是它。", "no": "有意思！那记得的事很重要。"}, {"id": "g1a7", "hard": true, "say": "来了一只一模一样的小猫。它们是同一只吗？", "same": "一样的样子，就是同一只？那有两只呢！", "no": "样子一样，也可以是两只。"}], "talk": {"q": "哪一样变了，它就不是它了？", "en": "Which change would make it not itself anymore?", "again": {"q": "你有什么东西，变了你还是你？", "en": "What about you could change, and you would still be you?"}, "tip": "可以这样说：……变了，它就……，因为……", "why": "你说出了为什么，这就是在想大问题。", "ideas": [["🎨", "颜色", "颜色变了，它还是它。"], ["💭", "忘记", "它忘了我，就不一样了。"]]}}
];
const GAME_EN = {
 "还是它吗？": "Is it still the same cat?",
 "小猫每次变一样。你来决定：还是它，还是不是它了？再说为什么。": "The cat changes one thing at a time. You decide: still the same cat, or not? Then say why.",
 "小猫有了新名字。": "The cat got a new name.",
 "名字变了，它没变。": "The name changed, the cat did not.",
 "有意思！那名字很重要。": "Interesting! Then a name matters a lot.",
 "小猫戴上了帽子。": "The cat put on a hat.",
 "帽子可以拿下来。": "A hat can come off.",
 "有意思！那看起来不一样，就是不一样。": "Interesting! Then looking different is being different.",
 "小猫搬了家。": "The cat moved to a new home.",
 "家变了，它还是它。": "The home changed, the cat is itself.",
 "有意思！那住在哪里很重要。": "Interesting! Then where you live matters.",
 "小猫的毛变成了蓝色。": "The cat’s fur turned blue.",
 "颜色变了，里面没变。": "The color changed, the inside did not.",
 "有意思！那颜色也是它的一部分。": "Interesting! Then its color is part of it.",
 "小猫长大了，变成了大猫。": "The kitten grew into a big cat.",
 "慢慢变，也还是它。": "It changed slowly and is still itself.",
 "有意思！那小猫去哪里了？": "Interesting! Then where did the kitten go?",
 "小猫忘了以前所有的事。": "The cat forgot everything from before.",
 "不记得了，也还是它。": "It does not remember, and is still itself.",
 "有意思！那记得的事很重要。": "Interesting! Then what we remember matters.",
 "来了一只一模一样的小猫。它们是同一只吗？": "Another cat comes that looks exactly the same. Are they the same cat?",
 "一样的样子，就是同一只？那有两只呢！": "Same looks, same cat? But there are two!",
 "样子一样，也可以是两只。": "They can look the same and still be two.",
 "哪一样变了，它就不是它了？": "Which change would make it not itself anymore?",
 "你有什么东西，变了你还是你？": "What about you could change, and you would still be you?",
 "可以这样说：……变了，它就……，因为……": "You can say: If … changed, it would …, because …",
 "你说出了为什么，这就是在想大问题。": "You said why. That is thinking about a big question.",
 "颜色变了，它还是它。": "With a new color, it is still itself.",
 "它忘了我，就不一样了。": "If it forgot me, it would be different."
};
const GAME = 'watch-together-games';   // {game id: {n: visits finished, day: the last one, seen: {change id: times}, said: {change id: the last pick}}}
const STILL = '还是它', NOT = '不是它了';
const STEPS = [['💡', '说了一个想法', 'I said an idea'], ['🔗', '说了为什么', 'I said why'], ['🌰', '举了一个例子', 'I gave an example'], ['❓', '想到一个新问题', 'I thought of a new question']];
const GAME_UI = {[STILL]: 'Still the same cat', [NOT]: 'Not the same anymore', '开始！': 'Start!', '再变一次': 'One more change', '最后，说一说': 'Last, tell me why', '以前': 'before', '现在': 'now', '没有对错，你来决定。': 'There is no right or wrong. You decide.', '你做到了哪几样？点一点。': 'Which of these did you do? Tap them.', '今天想得真认真！': 'You thought hard today!', '还没说也没关系，下次再说。': 'It is fine if you did not say it yet. Next time.', '再想一次': 'Think again', '🎬 去看视频': 'Go and watch a video', '🐱 玩一玩': 'Play', '上次你说：还是它。': 'Last time you said: still the same.', '上次你说：不是它了。': 'Last time you said: not the same anymore.', '✅ 今天玩过了': 'Played today', '💡 想一想': 'Think about it'};
for (const [, zh, en] of STEPS) GAME_UI[zh] = en;
const gameState = id => ({n: 0, seen: {}, said: {}, ...read(GAME, {})[id]});

/* The cat before and after a change. */
const puss = mood => cat(mood).replace(/<path d="M28 25q[^>]*>/, '');   // the kitchen cat without the cook's hat
const CATS = {
  g1a1: () => tagged(puss('calm'), '团团'),
  g1a2: () => over(puss('calm'), '<path d="M26 24h48l-4 7H30z" fill="#1b2350"/><path d="M34 -2h32v27H34z" fill="#1b2350"/><path d="M34 17h32v6H34z" fill="#c2515f"/>'),
  g1a3: () => under(puss('calm'), '<path d="M-2 40L50 -3 102 40z" fill="#c2515f"/><path d="M4 40h92v64H4z" fill="#cfe6d0"/>', .62),
  g1a4: () => puss('calm').replaceAll('#f0a04b', '#6ea8e8'),
  kitten: () => puss('calm').replace('class="', 'class="small '),
  g1a5: () => puss('calm').replace('class="', 'class="grown '),
  g1a6: () => over(puss('think'), '<g fill="#2457c5" font-weight="700" text-anchor="middle"><text x="10" y="14" font-size="22">?</text><text x="50" y="18" font-size="26">?</text><text x="90" y="14" font-size="22">?</text></g>'),
  g1a7: () => puss('calm') + puss('calm')
};
const over = (svg, more) => svg.replace('</svg>', more + '</svg>');
const under = (svg, more, k) => svg.replace(/^(<svg[^>]*>)([\s\S]*)<\/svg>$/, (_, a, b) => `${a}${more}<g transform="translate(${50 - 50 * k} ${102 - 100 * k}) scale(${k})">${b}</g></svg>`);
const tagged = (svg, name) => over(svg, `<rect x="22" y="84" width="56" height="20" rx="7" fill="#fff" stroke="#111" stroke-width="2.5"/><text x="50" y="99" text-anchor="middle" font-size="15" font-weight="700" fill="#111">${name}</text>`);

function gameShelf() {   // beside the places of the quest
  return GAMES.map(g => { const s = gameState(g.id); return el('button', {type: 'button', className: 'land game', onclick: () => openGame(g)}, el('span', {innerHTML: puss(s.n ? 'happy' : 'think')}), el('b', {textContent: g.title}), el('small', {textContent: s.day === today() ? '✅ 今天玩过了' : '💡 想一想'})); });
}
function gamePlan(g) {   // two easier changes and a hard one, those seen least first
  const seen = gameState(g.id).seen, least = hard => shuffle(g.changes.filter(c => c.hard === hard)).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
  return [...least(false).slice(0, 2), least(true)[0]];
}
function openGame(g) {
  closeVideo();
  const s = gameState(g.id), t = s.n % 2 ? {...g.talk, ...g.talk.again} : g.talk;
  const me = run = {quest: 'game', game: g, video: {id: 'game-' + g.id, title: '想一想：' + g.title}, plan: gamePlan(g), done: new Set(), stars: new Set(), asking: -1, i: -1, streak: 0, best: 0, keys: [], watched: 0, timer: 0,
    player: {pauseVideo() {}, playVideo: () => gameNext(), getDuration: () => 0, destroy() {}}, record: null};
  me.cues = [...me.plan.map(() => ({at: 0})), {type: 'talk', pic: g.pic, words: {}, ...t, py: pinyin(t.q), at: 0}];
  me.record = newRecord(me.video);
  me.touched = Date.now();
  me.timer = setInterval(() => { if (!document.hidden && Date.now() - me.touched < 120000) me.watched++; }, 1000);
  show('watch', g.title);
  drawPath(); drawLike(); drawGame();
  panel(false, el('h2', {textContent: g.title}), el('p', {className: 'mut', textContent: pinyin(g.title)}), line(g.how), el('p', {className: 'how', textContent: '没有对错，你来决定。'}), el('div', {className: 'row'}, el('button', {type: 'button', className: 'go', textContent: '开始！', onclick: gameNext})));
  speak(g.title + '。' + g.how, .75); sayEn(EN[g.how], true);
}
function drawGame(change) {
  const face = (name, svg) => el('figure', {}, el('div', {className: 'face', innerHTML: svg}), el('figcaption', {}, el('small', {textContent: name})));
  $('screen').classList.add('quest');
  $('screen').replaceChildren(el('div', {className: 'post'}, change ? el('div', {className: 'change'}, face('以前', change.id === 'g1a5' ? CATS.kitten() : change.id === 'g1a7' ? puss('calm').replace('class="', 'class="twin ') : puss('calm')), el('span', {ariaHidden: 'true', textContent: '➡️'}), face('现在', (CATS[change.id] || (() => puss('think')))())) : el('div', {className: 'face', innerHTML: puss(run.over ? 'happy' : 'calm')})));
}
function gameNext() {
  const me = run;
  if (!me || !me.game || me.over) return;
  me.touched = Date.now();
  if (++me.i >= me.cues.length) { gameEnd(); return; }
  me.cues[me.i].at = me.watched;
  const c = me.plan[me.i];
  if (!c) { drawGame(); ask(me.i); return; }
  me.asking = me.i; me.done.add(me.i); drawPath(); drawGame(c);
  const began = Date.now(), last = gameState(me.game.id).said[c.id], answer = {n: me.i + 1, at: me.watched, type: 'choice', q: c.say, word: '', result: '', tries: 0, wrong: [], secs: 0};
  const after = el('div', {className: 'hint', hidden: true}), row = el('div', {className: 'row'});
  const picks = [[STILL, c.same], [NOT, c.no]].map(([name, reply]) => el('button', {type: 'button', className: 'pick', textContent: name, onclick: e => {
    picks.forEach(b => { b.disabled = true; }); e.currentTarget.classList.add('right');
    me.touched = Date.now(); answer.tries = 1; answer.picked = `选择：${c.id} = ${name}`; answer.secs = Math.min(Math.max(Math.round((Date.now() - began) / 1000), 1), 600);
    me.record.answers.push(answer); me.stars.add(answer.n - 1); drawPath(); record(me);
    const all = read(GAME, {}), s = gameState(me.game.id);
    keep(GAME, {...all, [me.game.id]: {...s, seen: {...s.seen, [c.id]: (s.seen[c.id] || 0) + 1}, said: {...s.said, [c.id]: name}}});
    after.hidden = false; after.append(line(reply), ...(last ? [el('p', {className: 'how', textContent: `上次你说：${last}。`})] : []));
    row.append(el('button', {type: 'button', className: 'go', textContent: me.plan[me.i + 1] ? '再变一次' : '最后，说一说', onclick: () => { hush(); me.asking = -1; gameNext(); }}));
    speak(reply, .75); sayEn(EN[reply], true); row.scrollIntoView({block: 'nearest'});
  }}));
  panel(true, el('div', {className: 'q'}, el('h2', {textContent: c.say})), el('p', {className: 'say', textContent: pinyin(c.say)}), el('p', {className: 'say', textContent: EN[c.say]}), el('div', {className: 'pair'}, ...replay(c.say, EN[c.say])), el('div', {className: 'opts twos'}, ...picks), after, row);
  speak(c.say, .7); sayEn(EN[c.say], true);
}
function gameEnd() {
  const me = run, all = read(GAME, {}), s = gameState(me.game.id), said = me.record.answers.find(a => a.type === 'talk'), spoke = said && said.result === 'said', on = new Set();
  me.asking = -1; me.i = me.cues.length; me.record.ended = true; me.over = true;
  keep(GAME, {...all, [me.game.id]: {...s, n: s.n + 1, day: today()}});
  record(me); drawPath(); drawGame();
  const steps = STEPS.map(([pic, zh]) => { const b = el('button', {type: 'button', className: 'idea', ariaPressed: 'false', onclick: () => {
    on.has(zh) ? on.delete(zh) : on.add(zh); b.classList.toggle('on', on.has(zh)); b.ariaPressed = String(on.has(zh)); speak(zh, .75);
    said.picked = on.size ? '自己说做到：' + STEPS.map(x => x[1]).filter(x => on.has(x)).join('、') : ''; record(me);
  }}, el('span', {className: 'pic', ariaHidden: 'true', textContent: pic}), el('small', {textContent: zh})); return b; });
  panel(false, el('h2', {textContent: '今天想得真认真！'}), ...(spoke ? [el('p', {className: 'how', textContent: '你做到了哪几样？点一点。'}), el('div', {className: 'opts twos'}, ...steps)] : [el('p', {className: 'how', textContent: '还没说也没关系，下次再说。'})]),
    el('div', {className: 'row'}, el('button', {type: 'button', className: 'go', textContent: '🎬 去看视频', onclick: goHome}), el('button', {type: 'button', textContent: '再想一次', onclick: () => openGame(me.game)})));
  speak('今天想得真认真！' + (spoke ? '你做到了哪几样？点一点。' : ''), .8);
}

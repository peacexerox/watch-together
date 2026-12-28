/* What is new: a short list, and for each new thing one small try on the page itself, read aloud.
   NEWS is newest first. `n` is the release it came with; the list opens by itself once when a higher n appears.
   Keep it to the last few things: with every release put what is new at the front and drop the oldest. No names or results in here. */
const NEWS_KEY = 'watch-together-news';   // {shown: highest n shown by itself, done: [ids tried]}
const NEWS = [
  {id: 'same', n: 35, day: '12-28', pic: '🐱', zh: '新游戏：还是它吗？', en: 'New game: Is it still the same cat?', say: '小猫每次变一样。没有对错，你来决定。', sayEn: 'The cat changes one thing at a time. There is no right or wrong. You decide.', go: 'game'},
  {id: 'knock', n: 34, day: '12-28', pic: '🚪', zh: '咚咚咚！想一想的问题', en: 'Knock knock! Questions to think about', say: '视频里有时候会有一个大问题。没有对错，说你想的。', sayEn: 'Sometimes a video has a big question. There is no right or wrong. Say what you think.', go: 'knock'},
  {id: 'videos-2', n: 32, day: '12-28', pic: '🎬', zh: '新视频：小猫闯关、奇怪的食物、乐高、鹦鹉', en: 'New videos: cat challenges, strange food, Lego, parrots', say: '有“新”字的，就是你没看过的视频。', sayEn: 'Videos with this mark are ones you have not seen yet.', go: 'shelf'},
  {id: 'tell', n: 32, day: '12-28', pic: '🎤', zh: '说说这个视频', en: 'Tell about a video', say: '视频下面有三个小提示。点一点，听一听，再说一段话。', sayEn: 'Under each video there are three small hints. Tap them, listen, then tell about the video.', go: 'tell'},
  {id: 'down', n: 32, day: '12-28', pic: '⬇️', zh: '题目自己滚，视频不会跑掉', en: 'Questions scroll, the video stays', say: '下面还有字的时候，按黄色的箭头。试一试，找到小猫！', sayEn: 'When there is more below, press the yellow arrow. Try it and find the cat!', go: 'down'}
];
const NEWS_UI = {
  '🆕 有什么新的': "What's new", '有什么新的？': "What's new?", '点一个，试一试。': 'Tap one and try it.', '先看视频': 'Watch videos first', '✅ 你会了！': 'You can do it!', '试下一个': 'Try the next one', '看新视频': 'See the new videos',
  '🤔 “我”是谁？': 'Who is “me”?', '看视频的时候，慢慢想。': 'Think about it while you watch.',
  '👉 三个都点一点。': 'Tap all three.', '👉 按黄色的箭头。': 'Press the yellow arrow.', '🐱 找到我了！': 'You found me!', '👉 读线索，选一个。': 'Read the clue and pick one.', '小鸟想吃瓜子，瓜子在盒子里。': 'The bird wants seeds. The seeds are in the box.', '小鸟想吃什么？': 'What does the bird want to eat?', '瓜子': 'seeds', '帽子': 'a hat',
  '👉 再试一试：说“我喜欢小猫”。': 'Now try: say “I like kittens”.', '往下……': 'Down…', '再往下……': 'Further down…', '快到了……': 'Almost there…'
};
for (const x of NEWS) NEWS_UI[x.zh] = x.en, NEWS_UI[x.say] = x.sayEn;
const newsState = () => ({shown: 0, done: [], ...read(NEWS_KEY, {})});
const newsLeft = () => NEWS.filter(x => !newsState().done.includes(x.id));
function goNews() {
  closeVideo(); hush();
  keep(NEWS_KEY, {...newsState(), shown: Math.max(...NEWS.map(x => x.n))});
  const done = newsState().done;
  $('news').replaceChildren(el('p', {className: 'how', textContent: '点一个，试一试。'}),
    el('div', {className: 'newslist'}, ...NEWS.map(x => el('button', {type: 'button', className: 'newsitem', onclick: () => tryNews(x)}, el('span', {className: 'qpic', ariaHidden: 'true', textContent: x.pic}), el('p', {textContent: x.zh}), el('b', {className: 'new', textContent: done.includes(x.id) ? '✓' : '新 NEW'})))),
    el('div', {className: 'row'}, el('button', {type: 'button', className: 'go', textContent: '先看视频', onclick: goHome})));
  show('news', '有什么新的？');
}
function tryNews(x) {
  const fb = el('p', {className: 'fb', role: 'status'}), after = el('div', {className: 'row'});
  const finish = () => {
    const s = newsState(); if (!s.done.includes(x.id)) keep(NEWS_KEY, {...s, done: [...s.done, x.id]});
    if (after.childElementCount) return;
    fb.textContent = '✅ 你会了！'; speak('你会了！', .8);
    const next = newsLeft()[0];
    after.replaceChildren(...(next ? [el('button', {type: 'button', className: 'go', textContent: '试下一个', onclick: () => tryNews(next)})] : []), el('button', {type: 'button', className: next ? '' : 'go', textContent: '先看视频', onclick: goHome}));
    after.scrollIntoView({block: 'nearest'});
  };
  const TRY = {
    game: () => { finish(); fb.textContent = ''; return [el('button', {type: 'button', className: 'go', textContent: '🐱 玩一玩', onclick: () => openGame(GAMES[0])})]; },
    knock: () => { const box = el('div'); knockFirst((...nodes) => box.replaceChildren(...nodes), () => { box.replaceChildren(el('p', {className: 'big', textContent: '🤔 “我”是谁？'}), el('p', {className: 'how', textContent: '看视频的时候，慢慢想。'})); finish(); }); return [box]; },
    shelf: () => { finish(); fb.textContent = ''; return [el('button', {type: 'button', className: 'go', textContent: '看新视频', onclick: () => { goHome(); $('shelf').scrollIntoView(); }})]; },
    tell: () => {
      const hit = new Set();
      const chips = PARTS.map(p => { const b = el('button', {type: 'button', className: 'part', onclick: () => { speak(p.say, .7); hit.add(p); b.classList.add('on'); if (hit.size < PARTS.length) return; if (voiceOn() && !box.childElementCount) box.append(el('p', {className: 'how', textContent: '👉 再试一试：说“我喜欢小猫”。'}), speakBox(finish)); else if (!voiceOn()) finish(); }}, el('span', {ariaHidden: 'true', textContent: p.pic}), el('small', {textContent: p.short})); return b; });
      const box = el('div');
      return [el('p', {className: 'how', textContent: '👉 三个都点一点。'}), el('div', {className: 'parts'}, ...chips), box];
    },
    down: () => {
      const cat = el('p', {className: 'big', textContent: '🐱 找到我了！'});
      const well = el('div', {className: 'well'}, ...['往下……', '再往下……', '快到了……'].map(t => el('p', {className: 'big', textContent: t})), cat);
      well.onscroll = () => { if (well.scrollTop + well.clientHeight > well.scrollHeight - 30) { arrow.hidden = true; finish(); } };
      const arrow = el('button', {type: 'button', className: 'arrow', ariaLabel: '往下看 More below', textContent: '⬇', onclick: () => well.scrollBy({top: 110, behavior: 'smooth'})});
      return [el('p', {className: 'how', textContent: '👉 按黄色的箭头。'}), el('div', {className: 'wellbox'}, well, arrow)];
    },
    long: () => {
      const door = el('div', {className: 'gates', innerHTML: gateBox(0)}), clue = '小鸟想吃瓜子，瓜子在盒子里。';
      const picks = ['瓜子', '帽子'].map(o => el('button', {type: 'button', className: 'pick', onclick: e => { if (o === '帽子') { e.currentTarget.disabled = true; speak(clue, .7); return; } picks.forEach(b => { b.disabled = true; }); e.currentTarget.classList.add('right'); door.innerHTML = gateBox(1); finish(); }}, el('small', {textContent: o})));
      return [door, el('p', {className: 'how', textContent: '👉 读线索，选一个。'}), el('div', {className: 'read'}, el('p', {textContent: clue}), el('div', {className: 'pair'}, ...replay(clue, NEWS_UI[clue]))), el('p', {className: 'big', textContent: '小鸟想吃什么？'}), el('div', {className: 'opts', style: 'max-width:380px;grid-template-columns:1fr 1fr'}, ...picks)];
    }
  };
  hush();
  $('news').replaceChildren(el('div', {className: 'trynews'}, el('div', {className: 'q'}, el('span', {className: 'qpic', ariaHidden: 'true', textContent: x.pic}), el('h2', {textContent: x.zh})), el('p', {className: 'how', textContent: x.say}), el('div', {className: 'pair'}, ...replay(x.say, x.sayEn)), ...TRY[x.go](), fb, after));
  scrollTo(0, 0); speak(x.say, .75); sayEn(x.sayEn, true);
}
const newsFirst = () => { if (screen === 'home' && !run && !habitDue() && newsState().shown < Math.max(...NEWS.map(x => x.n))) goNews(); };   // once for each batch, after the habit review

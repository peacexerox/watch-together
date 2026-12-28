/* A long challenge that runs through one longer video: a box of our own with six doors, and each question opens one.
   Each stop has a short clue to read first (clue: [Chinese, English]). A miss gives a second clue, never a restart,
   and the opened doors are kept on this device, so it can be finished another day. The stops are not tied to exact moments of the film. */
const GATES = 'watch-together-gates';   // {video id: {n: doors open, at: seconds, guess: the first guess}}
const CHALLENGE = {id: '2lgWcGIoSVA', title: '帮鹦鹉拿瓜子 Help Popeye', gates: 6, cues: [
  {at: 12, type: 'talk', pic: '🦜', clue: ['这只白鹦鹉叫 Popeye。它想吃瓜子，可是瓜子在盒子里。盒子有六个门，我们来帮它！', 'This white cockatoo is called Popeye. It wants the seeds, but they are inside a box. The box has six doors. Let us help!'], q: '你觉得它能自己打开盒子吗？为什么？', en: 'Do you think it can open the box by itself? Why?', words: {'盒子': 'hé zi · box', '自己': 'zì jǐ · by itself'}, easy: '它聪明吗？它的嘴巴有力气吗？', tip: '可以这样说：我觉得它能，因为……', ideas: [['👍', '能', '我觉得它能，因为它很聪明。'], ['👎', '不能', '我觉得它不能，因为盒子太难了。']], why: '记住你猜的，最后我们再看看。'},
  {at: 130, type: 'choice', pic: '🔎', clue: ['盒子里有一根黄色的小棍子，挡住了瓜子。', 'In the box a small yellow stick is blocking the seeds.'], q: '要让瓜子掉下来，先动什么？', en: 'To make the seeds drop, what do you move first?', words: {'掉下来': 'diào xià lái · drop down'}, easy: '是什么挡住了瓜子？', options: ['黄色的小棍子', '桌子的腿', '鹦鹉的羽毛'], tip: '再读一读线索，找一找颜色。', why: '小棍子一动，瓜子就掉下来一层。'},
  {at: 260, type: 'choice', pic: '🪜', clue: ['先推开小门，瓜子才会掉下来。瓜子掉下来以后，才能吃。', 'Only after you push the little door open do the seeds drop. Only after they drop can you eat them.'], q: 'Popeye 应该先做什么？', en: 'What should Popeye do first?', words: {'应该': 'yīng gāi · should'}, easy: '第一步是什么？', options: ['推开小门', '吃瓜子', '飞回家'], tip: '找一找线索里的“先”。', why: '先推门，再等瓜子掉下来，最后吃。'},
  {at: 390, type: 'num', sub: 'math', sk: '两步应用题', lv: 4, key: 'math:kBoth', pic: '🌻', clue: ['每个小门后面有 6 粒瓜子，一共有 4 个小门。Popeye 已经吃了 9 粒。', 'There are 6 seeds behind each little door, and there are 4 little doors. Popeye has already eaten 9.'], q: '还剩几粒瓜子？', en: 'How many seeds are left?', words: {'还剩': 'hái shèng · are left'}, easy: '先算一共有几粒，再减去吃了的。', num: 15, eq: '6 × 4 − 9', tip: '4 个 6 是几？再减 9。', why: '6 × 4 = 24，24 − 9 = 15。'},
  {at: 520, type: 'choice', pic: '💪', clue: ['在我们的盒子前面，鹦鹉推了一次，没打开。它没有飞走，换了一个办法，又试了一次。', 'At our box the parrot pushed once and it did not open. It did not fly away. It tried again in another way.'], q: '这只鹦鹉怎么样？', en: 'What is this parrot like?', words: {}, easy: '打不开的时候，它走了吗？', options: ['不放弃', '很害怕', '很生气'], tip: '它又试了一次，说明什么？', why: '一个办法不行，就换一个。这就是不放弃！'},
  {at: 650, type: 'talk', pic: '🤔', clue: ['最后一个门推不动，也拉不动。门上有一个圆圆的东西。', 'The last door cannot be pushed or pulled. There is something round on it.'], q: '你会怎么试？用“先……，再……”说一说。', en: 'What would you try? Use “first…, then…”.', words: {'试': 'shì · try'}, easy: '圆圆的东西，可以转吗？', tip: '可以这样说：我先看一看，再转一转。', ideas: [['🔄', '转一转', '我先看一看，再转一转。'], ['👂', '听一听', '我先敲一敲，再听一听。'], ['🙋', '请人帮忙', '我先自己试，再请人帮忙。']], why: '门开了！会想办法的人最厉害。'},
  {at: 775, type: 'talk', recall: true, pic: '✏️', clue: ['六个门都开了，瓜子拿到了！现在你来当设计师。', 'All six doors are open, and we have the seeds! Now you are the designer.'], q: '你想做一个什么样的盒子？怎么打开？', en: 'What kind of box would you make? How does it open?', words: {'打开': 'dǎ kāi · open'}, easy: '里面放什么？用推的，还是用转的？', tip: '可以先在纸上画一画，再说一说。', ideas: [['🚪', '推开', '我的盒子要推开小门。'], ['🔑', '钥匙', '我的盒子要用钥匙打开。'], ['🧩', '拼图', '我的盒子要先拼好拼图，才能打开。']], why: '你的盒子真特别！画下来，给家人看一看。'}
]};
const CHALLENGE_EN = {
  '它聪明吗？它的嘴巴有力气吗？': 'Is it clever? Is its beak strong?', '可以这样说：我觉得它能，因为……': 'You could say: I think it can, because…', '我觉得它能，因为它很聪明。': 'I think it can, because it is very clever.', '我觉得它不能，因为盒子太难了。': 'I think it cannot, because the box is too hard.', '记住你猜的，最后我们再看看。': 'Remember your guess. We will look at it again at the end.',
  '是什么挡住了瓜子？': 'What is blocking the seeds?', '黄色的小棍子': 'the small yellow stick', '桌子的腿': 'the leg of the table', '鹦鹉的羽毛': 'the parrot’s feathers', '再读一读线索，找一找颜色。': 'Read the clue again and look for the color.', '小棍子一动，瓜子就掉下来一层。': 'Move the stick, and the seeds drop one level.',
  '第一步是什么？': 'What is the first step?', '推开小门': 'push the little door open', '吃瓜子': 'eat the seeds', '飞回家': 'fly home', '找一找线索里的“先”。': 'Look for the word “first” in the clue.', '先推门，再等瓜子掉下来，最后吃。': 'First push the door, then wait for the seeds to drop, and eat last.',
  '先算一共有几粒，再减去吃了的。': 'First work out how many there are, then take away the ones eaten.', '4 个 6 是几？再减 9。': 'What are 4 sixes? Then take away 9.', '6 × 4 = 24，24 − 9 = 15。': '6 × 4 = 24, and 24 − 9 = 15.',
  '打不开的时候，它走了吗？': 'Did it leave when the box did not open?', '不放弃': 'it does not give up', '很害怕': 'it is very scared', '很生气': 'it is very angry', '它又试了一次，说明什么？': 'It tried again. What does that tell you?', '一个办法不行，就换一个。这就是不放弃！': 'If one way does not work, try another. That is not giving up!',
  '圆圆的东西，可以转吗？': 'Can you turn something round?', '可以这样说：我先看一看，再转一转。': 'You could say: first I look, then I turn it.', '我先看一看，再转一转。': 'First I look, then I turn it.', '我先敲一敲，再听一听。': 'First I knock, then I listen.', '我先自己试，再请人帮忙。': 'First I try by myself, then I ask for help.', '门开了！会想办法的人最厉害。': 'The door is open! People who find a way are the best.',
  '里面放什么？用推的，还是用转的？': 'What goes inside? Do you push it or turn it?', '可以先在纸上画一画，再说一说。': 'You can draw it on paper first, then tell about it.', '我的盒子要推开小门。': 'You push open the little door of my box.', '我的盒子要用钥匙打开。': 'My box opens with a key.', '我的盒子要先拼好拼图，才能打开。': 'My box opens only after you finish the puzzle.', '你的盒子真特别！画下来，给家人看一看。': 'Your box is really special! Draw it and show your family.'
};
function gateBox(open) {   // the box: opened doors are gone, and the seeds have dropped as far as they can
  const n = CHALLENGE.gates, w = 60, at = Math.min(open, n);
  const doors = Array.from({length: n}, (_, i) => { const x = 20 + (i + 1) * w, y = 38 + i * 9; return i < at ? `<path d="M${x} ${y - 24}v-10" stroke="#f5b301" stroke-width="7" stroke-linecap="round"/>` : `<path d="M${x} ${y - 22}V${y + 10}" stroke="#f5b301" stroke-width="7" stroke-linecap="round"/><text x="${x}" y="${y + 34}" font-size="15" text-anchor="middle" fill="currentColor">${i + 1}</text>`; }).join('');
  const sx = 34 + at * w, sy = 28 + at * 9;
  const seeds = [[0, 0], [11, 2], [5, -9], [16, -7], [22, 3]].map(([a, b]) => `<ellipse cx="${sx + a}" cy="${sy + b}" rx="6" ry="4" fill="#4a4038"/>`).join('');
  return `<svg viewBox="0 0 470 130" role="img" aria-label="盒子有 ${n} 个门，开了 ${at} 个" style="width:100%;max-width:470px;display:block"><path d="M14 8V36L${20 + (n + 1) * w} ${38 + n * 9 + 10}V8z" fill="none" stroke="#c2515f" stroke-width="5" stroke-linejoin="round"/>${doors}${seeds}<text x="448" y="122" font-size="34" text-anchor="middle">${at >= n ? '🎉' : '🦜'}</text></svg>`;
}
function gatesOf(video) { return video.gates ? read(GATES, {})[video.id] || {n: 0, at: 0} : null; }
function gateOpened(me, c, said) {   // a question was answered: one more door, and the place is kept
  if (!me.video.gates) return;
  const all = read(GATES, {}), g = all[me.video.id] || {n: 0, at: 0};
  g.n = Math.max(g.n, CHALLENGE.cues.findIndex(x => x.at === c.at) + 1); g.at = c.at;
  if (said && c.at === CHALLENGE.cues[0].at) g.guess = said;
  if (g.n > me.video.gates) delete all[me.video.id]; else all[me.video.id] = g;   // finished: next time from the start
  keep(GATES, all);
  const box = document.querySelector('.gates'); if (box) box.innerHTML = gateBox(g.n);
}

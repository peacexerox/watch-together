/* Warm-up questions: open questions about big ideas (who am I, where do things come from), asked while watching, so that the ideas feel known later.
   At most one in each video, always answered in one's own words, never scored. Each comes back on later days.
   part: the order they should be met in. for: kinds of video it suits ('cat', 'food', 'bird', 'lego', 'trip'); none means any.
   late: only near the end of a video. knock: played as a knock-knock joke first.
   again: another way of asking it when it comes back: {q, en}. Never reuse an id: what has been met is kept by id. */
const WARM = [
  {"id": "w1k", "part": 1, "knock": true, "pic": "🚪", "q": "咚咚咚！“谁呀？”“是我！”“我”是谁？", "en": "Knock knock! “Who’s there?” “Me!” Who is “me”?", "again": {"q": "咚咚咚！不说名字，让我猜你是谁。", "en": "Knock knock! No names. Let me guess who you are."}, "words": {"谁呀": "shéi ya · who is it", "是我": "shì wǒ · it’s me"}, "easy": "门外的人看不见你。你会怎么说？", "tip": "可以这样说：我是一个……的人。", "ideas": [["😂", "爱笑", "我是一个爱讲笑话的人。"], ["🐱", "喜欢", "我是一个喜欢猫的人。"], ["🎭", "换名字", "我换了名字，还是一样的我。"]], "why": "一个敲门笑话，里面藏着一个大问题。"},
  {"id": "w1a", "part": 1, "for": ["cat"], "pic": "🐱", "q": "如果这只猫换了名字，它还是它吗？", "en": "If this cat got a new name, would it still be itself?", "again": {"q": "这只猫换了新名字，它自己变了吗？", "en": "This cat has a new name. Did the cat itself change?"}, "words": {"换": "huàn · change", "名字": "míngzi · name"}, "easy": "它的样子变了吗？它爱吃的变了吗？", "tip": "可以这样说：我觉得……，因为……", "ideas": [["🏷️", "名字", "名字变了，可是它还是爱玩。"], ["🤔", "不一样", "我觉得不一样，因为它要听新名字。"]], "why": "你想得很仔细，这个问题可以想很久。"},
  {"id": "w1b", "part": 1, "for": ["cat"], "pic": "🪞", "q": "小猫照镜子，它知道那是谁吗？", "en": "A cat looks in a mirror. Does it know who that is?", "again": {"q": "镜子里有一只猫。小猫会怎么想？", "en": "There is a cat in the mirror. What does the cat think?"}, "words": {"照镜子": "zhào jìngzi · look in a mirror"}, "easy": "它会不会以为是另一只猫？", "tip": "可以这样说：我猜它……，因为……", "ideas": [["🐈", "另一只", "我猜它以为是另一只猫。"], ["🙋", "知道", "我猜它知道，因为它会看自己的脸。"]], "why": "你会替小猫想，真有意思。"},
  {"id": "w1c", "part": 1, "pic": "🧩", "q": "不说名字，说说你最好的朋友。", "en": "Tell about your best friend, without the name.", "again": {"q": "不说名字，说说你家里的一个人。", "en": "Tell about someone in your family, without the name."}, "words": {"最好的": "zuì hǎo de · best"}, "easy": "朋友喜欢做什么？", "tip": "可以这样说：我的朋友喜欢……", "ideas": [["🎨", "喜欢", "我的朋友喜欢画画。"], ["😂", "好笑", "我的朋友常常让我笑。"]], "why": "没有名字，也能认识一个人。"},
  {"id": "w2a", "part": 2, "for": ["food"], "pic": "🌾", "q": "这个好吃的，是从哪里来的？", "en": "Where does this tasty food come from?", "again": {"q": "选一样吃的。它从哪里来？再往前呢？", "en": "Pick a food. Where does it come from? And before that?"}, "words": {"从哪里来": "cóng nǎlǐ lái · come from where"}, "easy": "它是用什么做的？那个又从哪里来？", "tip": "可以这样说：……从……来。", "ideas": [["🍞", "面包", "面包从面粉来，面粉从麦子来。"], ["🌱", "再往前", "麦子从种子来。"]], "why": "再往前问一次，会更有意思。"},
  {"id": "w2b", "part": 2, "for": ["lego"], "pic": "🪨", "q": "什么东西不是人做的？", "en": "What is something that people did not make?", "again": {"q": "乐高是人做的。什么不是人做的？", "en": "People make Lego. What did people not make?"}, "words": {"不是人做的": "bú shì rén zuò de · not made by people"}, "easy": "石头呢？太阳呢？", "tip": "可以这样说：……不是人做的。", "ideas": [["☀️", "太阳", "太阳不是人做的。"], ["🐟", "动物", "鱼不是人做的。"]], "why": "那它是从哪里来的呢？慢慢想。"},
  {"id": "w2c", "part": 2, "pic": "🌿", "q": "你喜欢在哪里安静地想事情？", "en": "Where do you like to think quietly?", "again": {"q": "你家哪里最安静？你会在那里做什么？", "en": "Where is it quietest at home? What do you do there?"}, "words": {"安静": "ānjìng · quiet"}, "easy": "床上？桌子下面？树旁边？", "tip": "可以这样说：我喜欢在……想事情。", "ideas": [["🛏️", "床上", "我喜欢在床上想事情。"], ["🌳", "外面", "我喜欢坐在树下面想。"]], "why": "有一个想事情的地方，真好。"},
  {"id": "w3a", "part": 3, "pic": "📦", "q": "盒子上写着别人的名字，你会怎么做？", "en": "A box has someone else’s name on it. What would you do?", "again": {"q": "有东西送错了，你会先做什么？", "en": "Something came to the wrong home. What would you do first?"}, "words": {"盒子": "hézi · box", "别人": "biéren · someone else"}, "easy": "打开？还是先找到那个人？", "tip": "可以这样说：我会先……，再……", "ideas": [["📮", "送错了", "我会想，可能是送错了。"], ["🔎", "找人", "我会先找到那个人。"]], "why": "有些事一开始看不懂，没关系。"},
  {"id": "w3b", "part": 3, "for": ["cat", "bird", "food"], "pic": "🔍", "q": "你看到什么线索？你猜会怎么样？", "en": "What clue do you see? What do you guess will happen?", "again": {"q": "视频里有什么你还不明白的？", "en": "What in this video do you still not understand?"}, "words": {"线索": "xiànsuǒ · clue", "猜": "cāi · guess"}, "easy": "先说看到的，再说猜的。", "tip": "可以这样说：我看到……，我猜……", "ideas": [["👀", "看到", "我看到它停下来了，我猜它在想办法。"], ["❓", "不明白", "我还不知道它为什么这样做。"]], "why": "侦探也会先猜，再慢慢找答案。"},
  {"id": "w4a", "part": 4, "late": true, "pic": "🗣️", "q": "用三句话，把视频讲给家人听。", "en": "Tell your family about the video in three sentences.", "again": {"q": "你最记得哪里？讲给家人听。", "en": "Which part do you remember best? Tell your family."}, "words": {"三句话": "sān jù huà · three sentences"}, "easy": "开始是什么？后来呢？", "tip": "可以这样说：先……，然后……，最后……", "ideas": [["🎬", "开始", "先有一只小猫走过来。"], ["⭐", "最好看", "最好看的是最后。"]], "why": "会讲给别人听，自己就更明白。"},
  {"id": "w4b", "part": 4, "pic": "🌌", "q": "什么问题，大人也答不出来？", "en": "What question can even grown-ups not answer?", "again": {"q": "你今天想问什么“为什么”？", "en": "What “why” do you want to ask today?"}, "words": {"答不出来": "dá bu chūlái · cannot answer"}, "easy": "关于动物？关于天空？", "tip": "可以这样说：为什么……？", "ideas": [["🐾", "动物", "小猫会做梦吗？"], ["🌙", "天空", "天空有没有尽头？"]], "why": "好问题比快答案更难找。"}
];
const WARM_EN = {
 "门外的人看不见你。你会怎么说？": "The person behind the door cannot see you. What would you say?",
 "可以这样说：我是一个……的人。": "You can say: I am someone who ….",
 "我是一个爱讲笑话的人。": "I am someone who loves telling jokes.",
 "我是一个喜欢猫的人。": "I am someone who loves cats.",
 "我换了名字，还是一样的我。": "With a new name, I am still the same me.",
 "一个敲门笑话，里面藏着一个大问题。": "One knock-knock joke, with a big question hidden inside.",
 "它的样子变了吗？它爱吃的变了吗？": "Did its looks change? Did its favorite food change?",
 "可以这样说：我觉得……，因为……": "You can say: I think…, because…",
 "名字变了，可是它还是爱玩。": "The name changed, but it still loves to play.",
 "我觉得不一样，因为它要听新名字。": "I think it is different, because it has to learn a new name.",
 "你想得很仔细，这个问题可以想很久。": "You thought hard. This question can last a long time.",
 "它会不会以为是另一只猫？": "Could it think that is another cat?",
 "可以这样说：我猜它……，因为……": "You can say: I guess it…, because…",
 "我猜它以为是另一只猫。": "I guess it thinks that is another cat.",
 "我猜它知道，因为它会看自己的脸。": "I guess it knows, because it looks at its own face.",
 "你会替小猫想，真有意思。": "You thought like a cat. How interesting.",
 "朋友喜欢做什么？": "What does your friend like to do?",
 "可以这样说：我的朋友喜欢……": "You can say: My friend likes…",
 "我的朋友喜欢画画。": "My friend likes drawing.",
 "我的朋友常常让我笑。": "My friend often makes me laugh.",
 "没有名字，也能认识一个人。": "Even with no name, we can get to know a person.",
 "它是用什么做的？那个又从哪里来？": "What is it made of? Where does that come from?",
 "可以这样说：……从……来。": "You can say: … comes from ….",
 "面包从面粉来，面粉从麦子来。": "Bread comes from flour, and flour comes from wheat.",
 "麦子从种子来。": "Wheat comes from a seed.",
 "再往前问一次，会更有意思。": "Ask it one more time. It gets more interesting.",
 "石头呢？太阳呢？": "What about a rock? What about the sun?",
 "可以这样说：……不是人做的。": "You can say: People did not make ….",
 "太阳不是人做的。": "People did not make the sun.",
 "鱼不是人做的。": "People did not make fish.",
 "那它是从哪里来的呢？慢慢想。": "So where did it come from? Take your time.",
 "床上？桌子下面？树旁边？": "On the bed? Under the table? By a tree?",
 "可以这样说：我喜欢在……想事情。": "You can say: I like to think in ….",
 "我喜欢在床上想事情。": "I like to think in bed.",
 "我喜欢坐在树下面想。": "I like to sit under a tree and think.",
 "有一个想事情的地方，真好。": "It is good to have a place to think.",
 "打开？还是先找到那个人？": "Open it? Or find that person first?",
 "可以这样说：我会先……，再……": "You can say: First I would…, then…",
 "我会想，可能是送错了。": "I would think it came to the wrong home.",
 "我会先找到那个人。": "I would find that person first.",
 "有些事一开始看不懂，没关系。": "It is fine not to understand something at first.",
 "先说看到的，再说猜的。": "First say what you see, then what you guess.",
 "可以这样说：我看到……，我猜……": "You can say: I see…, I guess…",
 "我看到它停下来了，我猜它在想办法。": "I see it stopped. I guess it is working out a way.",
 "我还不知道它为什么这样做。": "I do not know yet why it does that.",
 "侦探也会先猜，再慢慢找答案。": "Detectives guess first too, then look for the answer.",
 "开始是什么？后来呢？": "How did it begin? And then?",
 "可以这样说：先……，然后……，最后……": "You can say: First…, then…, at the end…",
 "先有一只小猫走过来。": "First a cat walked over.",
 "最好看的是最后。": "The best part was the end.",
 "会讲给别人听，自己就更明白。": "Telling someone else helps you understand it too.",
 "关于动物？关于天空？": "About animals? About the sky?",
 "可以这样说：为什么……？": "You can say: Why…?",
 "小猫会做梦吗？": "Do cats dream?",
 "天空有没有尽头？": "Does the sky have an end?",
 "好问题比快答案更难找。": "A good question is harder to find than a quick answer."
};
const WARM_UI = {'咚咚咚！': 'Knock, knock, knock!', '谁呀？': "Who's there?", '是我！': 'It’s me!', '“我”是谁？': 'Who is “me”?', '👉 有人敲门。大声问：谁呀？': 'Someone is knocking. Ask out loud: who’s there?', '👉 看不见人。再大声问：“我”是谁？': 'You cannot see anyone. Ask out loud: who is “me”?', '先看视频吧': 'Watch the video first'};
const WARM_KEY = 'watch-together-warm', WARM_DAYS = [1, 3, 7, 30, 90];   // {id: {n: times answered, asked: times asked, first: day, day: last day}}
const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
function kindsOf(video) {
  const inSet = mark => SETS.some(s => s.name.startsWith(mark) && s.ids.includes(video.id));
  return [inSet('🐱') && video.id !== 'aqz-KE-bpKQ' && 'cat', (inSet('🍭') || inSet('🥟') || inSet('🪄')) && 'food', inSet('🦜') && 'bird', inSet('🗾') && 'trip', /Lego/i.test(video.title) && 'lego'].filter(Boolean);   // aqz-KE-bpKQ is about a rabbit
}
function warmFor(video) {   // the next one for this video, or null
  const met = read(WARM_KEY, {}), today = dayNo(), all = Object.values(met), kinds = kindsOf(video), fits = WARM.filter(w => !w.for || w.for.some(k => kinds.includes(k)));
  const late = w => today - met[w.id].day - WARM_DAYS[Math.min(met[w.id].n, WARM_DAYS.length) - 1];
  const back = fits.filter(w => met[w.id] && met[w.id].n && late(w) >= 0).sort((a, b) => late(b) - late(a));
  const fresh = fits.filter(w => !met[w.id] || !met[w.id].n && met[w.id].day < today && met[w.id].asked < 3);   // passed over: asked again on another day, three times at most
  if (fresh.includes(WARM[0])) return WARM[0];
  const newToday = all.filter(m => m.first === today).length, backToday = all.filter(m => m.day === today && m.first < today).length;
  if (back.length && backToday < newToday) return back[0];   // new ones and old ones take turns
  // a part not met yet goes first once its day has come, or once two of the part before are met; otherwise in order
  const parts = [...new Set(WARM.map(w => w.part))], count = p => WARM.filter(w => w.part === p && met[w.id]).length, dayOne = all.length ? Math.min(...all.map(m => m.first)) : today;
  const next = parts.find((p, i) => !count(p) && (i <= today - dayOne || count(parts[i - 1]) > 1) && fresh.some(w => w.part === p));
  const order = w => (w.part === next ? 0 : 100) + w.part * 10 + (w.for ? 0 : 1);
  return fresh.sort((a, b) => order(a) - order(b))[0] || back[0] || null;
}
function warmCue(id) {   // the question itself, in its second wording when it has been answered before
  const w = WARM.find(x => x.id === id), m = read(WARM_KEY, {})[id], c = m && m.n % 2 ? {...w, ...w.again} : w;
  return {...c, type: 'talk', warm: id, py: pinyin(c.q)};
}
function withWarm(me, cues) {   // finds it a place: instead of a filler question in Chinese, or in the widest gap
  if (me.quest || me.video.reward || me.video.gates || !me.video.cues || me.cues.some((c, i) => c.warm && me.done.has(i))) return cues;
  const w = warmFor(me.video);
  if (!w) return cues;
  const end = Math.max(...me.video.cues.map(c => c.at)), from = w.late ? end / 2 : 0, i = cues.findIndex(c => c.auto === 'zh' && c.at > Math.max(from, 40));
  if (i >= 0) return cues.map((c, k) => k === i ? {at: c.at, warm: w.id} : c);
  let best = 0, at = 0;
  cues.forEach((c, k) => { const before = k ? cues[k - 1].at : 0, mid = Math.round((c.at + before) / 2); if (k && mid > from && c.at - before > best) { best = c.at - before; at = mid; } });
  return best >= 44 ? [...cues, {at, warm: w.id}].sort((a, b) => a.at - b.at) : cues;
}
function warmMet(id, answered) {
  const met = read(WARM_KEY, {}), today = dayNo(), m = met[id] || {n: 0, asked: 0, first: today};
  keep(WARM_KEY, {...met, [id]: {...m, n: m.n + (answered ? 1 : 0), asked: m.asked + (answered ? 0 : 1), day: today}});
}
function knockFirst(box, done, skip) {   // the knock-knock joke, one line at a time: the page knocks, the child asks
  const turn = (says, how, reply, next) => {
    const b = el('button', {type: 'button', className: 'go', textContent: reply, onclick: () => { hush(); next(); }});
    box(el('div', {className: 'q'}, el('span', {className: 'qpic', ariaHidden: 'true', textContent: '🚪'}), el('h2', {textContent: says})), el('div', {className: 'pair'}, ...replay(says, WARM_UI[says])), el('p', {className: 'how', textContent: how}), el('div', {className: 'row'}, b, ...(skip ? [el('button', {type: 'button', textContent: '先看视频吧', onclick: skip})] : [])));
    speak(says, .75);
  };
  turn('咚咚咚！', '👉 有人敲门。大声问：谁呀？', '谁呀？', () => turn('是我！', '👉 看不见人。再大声问：“我”是谁？', '“我”是谁？', done));
}

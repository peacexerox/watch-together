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
/* The second long one: a food passport, one stamp for each question. The facts about each dish are common knowledge, not taken from the film. */
const PASSPORT = {id: 'sTqvRmSwaTo', title: '美食护照：13 个国家的菜 Food Passport', gates: 6, stamps: ['🧳', '🇯🇵', '🇰🇷', '🇮🇳', '🇵🇭', '🇻🇳'], cues: [
  {"at": 15, "type": "talk", "pic": "🧳", "clue": ["这个视频里有很多国家的菜。我们有一本美食护照，答一题，盖一个章！", "This video has food from many countries. We have a food passport. Answer a question and get a stamp!"], "q": "你最想吃哪个国家的菜？为什么？", "en": "Which country’s food do you most want to eat? Why?", "words": {"国家": "guó jiā · country", "菜": "cài · dish, food"}, "easy": "你吃过哪些国家的菜？", "tip": "可以这样说：我最想吃……的菜，因为……", "ideas": [["🍣", "日本", "我最想吃日本的菜，因为寿司很好吃。"], ["🥟", "中国", "我最想吃中国的菜，因为我喜欢饺子。"], ["🍕", "意大利", "我最想吃意大利的菜，因为我喜欢比萨。"]], "why": "记住你说的，最后我们再看看。"},
  {"at": 150, "type": "choice", "pic": "🇯🇵", "clue": ["纳豆是日本的食物，是用黄豆做的。用筷子一拉，会拉出长长的丝。", "Natto is a food from Japan. It is made from soybeans. Pull it with chopsticks and you get long strings."], "q": "纳豆是用什么做的？", "en": "What is natto made from?", "words": {"用": "yòng · use, with"}, "easy": "找一找线索里的“用……做的”。", "tip": "再读第一句话。", "options": ["黄豆", "牛奶", "鸡蛋"], "why": "纳豆是用黄豆做的，黏黏的，会拉丝。"},
  {"at": 290, "type": "choice", "pic": "🇰🇷", "clue": ["韩国人把白菜和辣椒放在一起，等几天，白菜就变酸了。这就是泡菜。", "Koreans put cabbage and chili together and wait some days. The cabbage turns sour. That is kimchi."], "q": "做泡菜，为什么要等几天？", "en": "Why do you wait some days when making kimchi?", "words": {"等": "děng · wait", "为什么": "wèi shén me · why"}, "easy": "等了以后，白菜变成什么味道？", "tip": "再读一读：等几天，白菜就怎么样了？", "options": ["等白菜变酸", "等白菜长大", "等白菜变甜"], "why": "等几天，白菜才会变酸。做好吃的，有时候要慢慢等。"},
  {"at": 430, "type": "num", "pic": "🇮🇳", "clue": ["印度有一种脆脆的小圆球，里面放酸酸辣辣的水。一盘有 8 个，我们买了 3 盘，吃了 10 个。", "India has crispy little round balls with sour, spicy water inside. One plate has 8. We bought 3 plates and ate 10."], "q": "还剩几个小圆球？", "en": "How many little balls are left?", "words": {"还剩": "hái shèng · are left", "圆球": "yuán qiú · round ball"}, "easy": "先算一共有几个，再减去吃了的。", "tip": "3 个 8 是几？再减 10。", "sub": "math", "sk": "两步应用题", "lv": 4, "key": "math:kBoth", "num": 14, "eq": "3 × 8 − 10", "why": "3 × 8 = 24，24 − 10 = 14。"},
  {"at": 570, "type": "choice", "pic": "🇵🇭", "clue": ["菲律宾有一种冰，名字的意思是“混一混”。碗里有冰、水果和豆子。", "The Philippines has an ice dessert whose name means “mix-mix”. In the bowl are ice, fruit and beans."], "q": "吃这种冰以前，应该先做什么？", "en": "What should you do before eating this ice?", "words": {"以前": "yǐ qián · before", "应该": "yīng gāi · should"}, "easy": "它的名字是什么意思？", "tip": "名字里就有答案。", "options": ["混一混", "煮一煮", "洗一洗"], "why": "混一混，每一口都有冰、水果和豆子。"},
  {"at": 710, "type": "talk", "pic": "🇻🇳", "clue": ["越南河粉是一大碗热汤，里面有米做的粉、肉和青菜。", "Vietnamese pho is a big bowl of hot soup with rice noodles, meat and greens."], "q": "你会怎么吃？用“先……，再……”说一说。", "en": "How would you eat it? Use “first…, then…”.", "words": {"怎么": "zěn me · how"}, "easy": "你先喝汤，还是先吃粉？", "tip": "可以这样说：我先喝汤，再吃粉。", "ideas": [["🍲", "喝汤", "我先喝一口汤，再吃粉。"], ["🥬", "青菜", "我先吃青菜，再吃肉。"], ["🌬️", "吹一吹", "我先吹一吹，再慢慢吃。"]], "why": "每个人的吃法都不一样，真有意思！"},
  {"at": 890, "type": "talk", "pic": "🏅", "clue": ["护照盖满了！日本、韩国、印度、菲律宾、越南，我们都去过了。", "The passport is full! Japan, Korea, India, the Philippines, Vietnam: we have been to them all."], "q": "现在你最想试哪一道菜？为什么？", "en": "Now which dish do you most want to try? Why?", "words": {"试": "shì · try", "一道菜": "yí dào cài · one dish"}, "easy": "哪一道看起来最好吃？哪一道最奇怪？", "tip": "可以这样说：我最想试……，因为……", "recall": true, "ideas": [["🧊", "混一混的冰", "我最想试混一混的冰，因为天热的时候很凉快。"], ["🥬", "泡菜", "我最想试泡菜，因为我喜欢酸酸辣辣的。"], ["🫘", "纳豆", "我最想试纳豆，因为它会拉丝，很好玩。"]], "why": "你是美食小专家了！给家人介绍一下这道菜。"}
]};
/* The third: a small mystery of our own, one badge for each clue. The story is ours and does not come from the film. */
const DETECTIVE = {id: "jlHOCCGYedY", title: "小猫侦探：谁拿走了小鱼干？ Cat Detective", gates: 6, stamps: ["🔍", "🐢", "🐶", "🐟", "🪶", "🐱"], cues: [
  {"at": 15, "type": "talk", "pic": "🕵️", "q": "你猜是谁拿走的？为什么？", "en": "Who do you think took it? Why?", "words": {"猜": "cāi · guess", "拿走": "ná zǒu · take away"}, "easy": "谁最喜欢吃鱼？", "tip": "可以这样说：我猜是……，因为……", "ideas": [["🐱", "小猫", "我猜是小猫，因为它最喜欢吃鱼。"], ["🦜", "鹦鹉", "我猜是鹦鹉，因为它会飞。"]], "why": "好侦探先猜一猜，再找线索。", "clue": ["桌子上的小鱼干不见了！家里有小猫、小狗、鹦鹉和乌龟。你来当侦探。", "The dried fish on the table is gone! At home are a cat, a dog, a parrot and a turtle. You are the detective."]},
  {"at": 110, "type": "choice", "pic": "🐢", "q": "谁不可能拿到小鱼干？", "en": "Who could not have reached the dried fish?", "words": {"不可能": "bù kě néng · not possible"}, "easy": "桌子很高。谁上不去？", "options": ["乌龟", "小猫", "鹦鹉"], "tip": "再读一读线索，找“爬不上去”。", "why": "乌龟爬不上去，所以不是它。", "clue": ["小鱼干放在高高的桌子上。乌龟走得很慢，也爬不上去。", "The dried fish was on a high table. The turtle is slow and cannot climb up."]},
  {"at": 215, "type": "choice", "pic": "🐾", "q": "为什么不是小狗？", "en": "Why was it not the dog?", "words": {"为什么": "wèi shén me · why"}, "easy": "脚印是湿的，小狗的脚呢？", "options": ["它的脚是干的", "它不会走路", "它的脚很大"], "tip": "比一比：脚印和小狗的脚，一样吗？", "why": "脚印是湿的，小狗的脚是干的，所以不是它。", "clue": ["外面在下雨，地上有湿湿的脚印。小狗一直在家里睡觉，脚是干的。", "It is raining outside, and there are wet footprints on the floor. The dog has been asleep at home, and its feet are dry."]},
  {"at": 320, "type": "num", "pic": "🐟", "q": "少了几条小鱼干？", "en": "How many dried fish are missing?", "words": {"少了": "shǎo le · are missing"}, "easy": "先算本来一共有几条，再减去现在剩下的。", "tip": "4 个 8 是几？再减 19。", "why": "4 × 8 = 32，32 − 19 = 13。", "clue": ["本来有 4 盘小鱼干，每盘 8 条。现在一共只剩 19 条。", "There were 4 plates of dried fish with 8 on each. Now only 19 are left in all."], "sub": "math", "sk": "两步应用题", "lv": 4, "key": "math:kBoth", "num": 13, "eq": "4 × 8 − 19"},
  {"at": 430, "type": "choice", "pic": "🪶", "q": "这根毛告诉我们什么？", "en": "What does this hair tell us?", "words": {"毛": "máo · hair", "告诉": "gào sù · tell"}, "easy": "谁的身上有羽毛？", "options": ["不是鹦鹉拿的", "是鹦鹉拿的", "小鱼干有毛"], "tip": "鹦鹉身上是羽毛，这根是羽毛吗？", "why": "不是羽毛，就不是鹦鹉。只剩下一个了！", "clue": ["桌子旁边有一根软软的白毛。它不是羽毛。", "Beside the table is one soft white hair. It is not a feather."]},
  {"at": 540, "type": "talk", "pic": "💡", "q": "是谁拿走的？用“因为……，所以……”说一说。", "en": "Who took it? Use “because…, so…”.", "words": {"因为": "yīn wèi · because", "所以": "suǒ yǐ · so"}, "easy": "四个里面，还剩下谁？", "tip": "可以这样说：因为不是……，所以是……", "ideas": [["🐱", "小猫", "因为不是乌龟、小狗和鹦鹉，所以是小猫。"], ["🐾", "脚印和白毛", "因为有湿脚印和白毛，所以是小猫。"]], "why": "对了，是小猫！你把线索都放在一起了。", "clue": ["不是乌龟，不是小狗，也不是鹦鹉。地上有湿脚印，桌子旁边有白毛。", "Not the turtle, not the dog, not the parrot. There are wet footprints on the floor and a white hair by the table."]},
  {"at": 640, "type": "talk", "pic": "🎁", "q": "你觉得小猫做得对吗？它应该先做什么？", "en": "Do you think the cat did right? What should it have done first?", "words": {"应该": "yīng gāi · should"}, "easy": "没有问就拿走，别人会怎么想？", "tip": "可以这样说：我觉得……，它应该先……", "ideas": [["🙋", "先问一问", "我觉得它是好心，可是它应该先问一问。"], ["💌", "留一张纸条", "我觉得它应该先留一张纸条。"]], "why": "案子破了！你是真正的小侦探。", "clue": ["小猫说：“我没有偷吃！我把小鱼干藏起来，想给大家一个惊喜。”", "The cat says: “I did not eat them! I hid the dried fish as a surprise for everyone.”"], "recall": true}
]};
const LONG = [DETECTIVE, PASSPORT, CHALLENGE];
const CHALLENGE_EN = {
  "谁最喜欢吃鱼？": "Who likes fish best?",
  "可以这样说：我猜是……，因为……": "You could say: I guess it was…, because…",
  "好侦探先猜一猜，再找线索。": "A good detective guesses first, then looks for clues.",
  "我猜是小猫，因为它最喜欢吃鱼。": "I guess it was the cat, because it likes fish best.",
  "我猜是鹦鹉，因为它会飞。": "I guess it was the parrot, because it can fly.",
  "桌子很高。谁上不去？": "The table is high. Who cannot get up there?",
  "再读一读线索，找“爬不上去”。": "Read the clue again and look for “cannot climb up”.",
  "乌龟爬不上去，所以不是它。": "The turtle cannot climb up, so it was not the turtle.",
  "乌龟": "the turtle",
  "小猫": "the cat",
  "鹦鹉": "the parrot",
  "脚印是湿的，小狗的脚呢？": "The prints are wet. What about the dog’s feet?",
  "比一比：脚印和小狗的脚，一样吗？": "Compare the prints with the dog’s feet. Are they the same?",
  "脚印是湿的，小狗的脚是干的，所以不是它。": "The prints are wet and the dog’s feet are dry, so it was not the dog.",
  "它的脚是干的": "its feet are dry",
  "它不会走路": "it cannot walk",
  "它的脚很大": "its feet are big",
  "先算本来一共有几条，再减去现在剩下的。": "First work out how many there were, then take away what is left.",
  "4 个 8 是几？再减 19。": "What are 4 eights? Then take away 19.",
  "4 × 8 = 32，32 − 19 = 13。": "4 × 8 = 32, and 32 − 19 = 13.",
  "谁的身上有羽毛？": "Who has feathers?",
  "鹦鹉身上是羽毛，这根是羽毛吗？": "A parrot has feathers. Is this a feather?",
  "不是羽毛，就不是鹦鹉。只剩下一个了！": "Not a feather, so not the parrot. Only one is left!",
  "不是鹦鹉拿的": "the parrot did not take it",
  "是鹦鹉拿的": "the parrot took it",
  "小鱼干有毛": "dried fish has hair",
  "四个里面，还剩下谁？": "Of the four, who is left?",
  "可以这样说：因为不是……，所以是……": "You could say: because it was not…, it was…",
  "对了，是小猫！你把线索都放在一起了。": "Yes, it was the cat! You put all the clues together.",
  "因为不是乌龟、小狗和鹦鹉，所以是小猫。": "Because it was not the turtle, the dog or the parrot, it was the cat.",
  "因为有湿脚印和白毛，所以是小猫。": "Because there were wet footprints and a white hair, it was the cat.",
  "没有问就拿走，别人会怎么想？": "It took them without asking. How would others feel?",
  "可以这样说：我觉得……，它应该先……": "You could say: I think…, it should first…",
  "案子破了！你是真正的小侦探。": "Case solved! You are a real detective.",
  "我觉得它是好心，可是它应该先问一问。": "I think it meant well, but it should ask first.",
  "我觉得它应该先留一张纸条。": "I think it should leave a note first.",
  '它聪明吗？它的嘴巴有力气吗？': 'Is it clever? Is its beak strong?', '可以这样说：我觉得它能，因为……': 'You could say: I think it can, because…', '我觉得它能，因为它很聪明。': 'I think it can, because it is very clever.', '我觉得它不能，因为盒子太难了。': 'I think it cannot, because the box is too hard.', '记住你猜的，最后我们再看看。': 'Remember your guess. We will look at it again at the end.',
  '是什么挡住了瓜子？': 'What is blocking the seeds?', '黄色的小棍子': 'the small yellow stick', '桌子的腿': 'the leg of the table', '鹦鹉的羽毛': 'the parrot’s feathers', '再读一读线索，找一找颜色。': 'Read the clue again and look for the color.', '小棍子一动，瓜子就掉下来一层。': 'Move the stick, and the seeds drop one level.',
  '第一步是什么？': 'What is the first step?', '推开小门': 'push the little door open', '吃瓜子': 'eat the seeds', '飞回家': 'fly home', '找一找线索里的“先”。': 'Look for the word “first” in the clue.', '先推门，再等瓜子掉下来，最后吃。': 'First push the door, then wait for the seeds to drop, and eat last.',
  '先算一共有几粒，再减去吃了的。': 'First work out how many there are, then take away the ones eaten.', '4 个 6 是几？再减 9。': 'What are 4 sixes? Then take away 9.', '6 × 4 = 24，24 − 9 = 15。': '6 × 4 = 24, and 24 − 9 = 15.',
  '打不开的时候，它走了吗？': 'Did it leave when the box did not open?', '不放弃': 'it does not give up', '很害怕': 'it is very scared', '很生气': 'it is very angry', '它又试了一次，说明什么？': 'It tried again. What does that tell you?', '一个办法不行，就换一个。这就是不放弃！': 'If one way does not work, try another. That is not giving up!',
  '圆圆的东西，可以转吗？': 'Can you turn something round?', '可以这样说：我先看一看，再转一转。': 'You could say: first I look, then I turn it.', '我先看一看，再转一转。': 'First I look, then I turn it.', '我先敲一敲，再听一听。': 'First I knock, then I listen.', '我先自己试，再请人帮忙。': 'First I try by myself, then I ask for help.', '门开了！会想办法的人最厉害。': 'The door is open! People who find a way are the best.',
  '里面放什么？用推的，还是用转的？': 'What goes inside? Do you push it or turn it?', '可以先在纸上画一画，再说一说。': 'You can draw it on paper first, then tell about it.', '我的盒子要推开小门。': 'You push open the little door of my box.', '我的盒子要用钥匙打开。': 'My box opens with a key.', '我的盒子要先拼好拼图，才能打开。': 'My box opens only after you finish the puzzle.', '你的盒子真特别！画下来，给家人看一看。': 'Your box is really special! Draw it and show your family.',
  "你吃过哪些国家的菜？": "Which countries’ food have you eaten?",
  "可以这样说：我最想吃……的菜，因为……": "You could say: I most want to eat food from…, because…",
  "记住你说的，最后我们再看看。": "Remember what you said. We will look again at the end.",
  "我最想吃日本的菜，因为寿司很好吃。": "I most want Japanese food, because sushi is delicious.",
  "我最想吃中国的菜，因为我喜欢饺子。": "I most want Chinese food, because I like dumplings.",
  "我最想吃意大利的菜，因为我喜欢比萨。": "I most want Italian food, because I like pizza.",
  "找一找线索里的“用……做的”。": "Look for “made from…” in the clue.",
  "再读第一句话。": "Read the first sentence again.",
  "纳豆是用黄豆做的，黏黏的，会拉丝。": "Natto is made from soybeans. It is sticky and stringy.",
  "黄豆": "soybeans",
  "牛奶": "milk",
  "鸡蛋": "eggs",
  "等了以后，白菜变成什么味道？": "After waiting, what does the cabbage taste like?",
  "再读一读：等几天，白菜就怎么样了？": "Read again: after some days, what happens to the cabbage?",
  "等几天，白菜才会变酸。做好吃的，有时候要慢慢等。": "The cabbage turns sour only after some days. Good food sometimes takes time.",
  "等白菜变酸": "wait until the cabbage turns sour",
  "等白菜长大": "wait until the cabbage grows bigger",
  "等白菜变甜": "wait until the cabbage turns sweet",
  "先算一共有几个，再减去吃了的。": "First work out how many there are, then take away the ones eaten.",
  "3 个 8 是几？再减 10。": "What are 3 eights? Then take away 10.",
  "3 × 8 = 24，24 − 10 = 14。": "3 × 8 = 24, and 24 − 10 = 14.",
  "它的名字是什么意思？": "What does its name mean?",
  "名字里就有答案。": "The answer is in the name.",
  "混一混，每一口都有冰、水果和豆子。": "Mix it, and every bite has ice, fruit and beans.",
  "混一混": "mix it",
  "煮一煮": "boil it",
  "洗一洗": "wash it",
  "你先喝汤，还是先吃粉？": "Soup first, or noodles first?",
  "可以这样说：我先喝汤，再吃粉。": "You could say: first I drink the soup, then I eat the noodles.",
  "每个人的吃法都不一样，真有意思！": "Everyone eats it differently. How interesting!",
  "我先喝一口汤，再吃粉。": "First I take a sip of soup, then I eat the noodles.",
  "我先吃青菜，再吃肉。": "First I eat the greens, then the meat.",
  "我先吹一吹，再慢慢吃。": "First I blow on it, then I eat slowly.",
  "哪一道看起来最好吃？哪一道最奇怪？": "Which looks the tastiest? Which is the strangest?",
  "可以这样说：我最想试……，因为……": "You could say: I most want to try…, because…",
  "你是美食小专家了！给家人介绍一下这道菜。": "You are a little food expert now! Tell your family about this dish.",
  "我最想试混一混的冰，因为天热的时候很凉快。": "I most want to try the mix-mix ice, because it is nice and cool on a hot day.",
  "我最想试泡菜，因为我喜欢酸酸辣辣的。": "I most want to try kimchi, because I like sour and spicy things.",
  "我最想试纳豆，因为它会拉丝，很好玩。": "I most want to try natto, because the strings are fun."
};
function stampBook(video, open) {   // the passport: a stamp for each question answered
  const n = video.gates, at = Math.min(open, n);
  return `<svg viewBox="0 0 470 84" role="img" aria-label="一共 ${n} 个章，盖了 ${at} 个" style="width:100%;max-width:470px;display:block">${video.stamps.map((s, i) => { const x = 40 + i * 78; return `<circle cx="${x}" cy="42" r="32" fill="${i < at ? '#fff2b8' : 'none'}" stroke="${i < at ? '#c2515f' : '#8fb7d8'}" stroke-width="4" ${i < at ? '' : 'stroke-dasharray="6 6"'}/><text x="${x}" y="${i < at ? 54 : 50}" font-size="${i < at ? 34 : 22}" text-anchor="middle" fill="currentColor">${i < at ? s : i + 1}</text>`; }).join('')}</svg>`;
}
function gateBox(open, video = CHALLENGE) {   // the box: opened doors are gone, and the seeds have dropped as far as they can
  if (video.stamps) return stampBook(video, open);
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
  g.n = Math.max(g.n, me.video.cues.findIndex(x => x.at === c.at) + 1); g.at = c.at;
  if (said && c.at === me.video.cues[0].at) g.guess = said;
  if (g.n > me.video.gates) delete all[me.video.id]; else all[me.video.id] = g;   // finished: next time from the start
  keep(GATES, all);
  const box = document.querySelector('.gates'); if (box) box.innerHTML = gateBox(g.n, me.video);
}

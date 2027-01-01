/* Country quest: Chinese and math questions that get harder or easier after each answer.
   It opens with an easy check: each subject starts at level 1 and climbs until the first miss.
   Everything it knows about progress stays in this browser (key: watch-together-quest).
   Country figures: CIA World Factbook data (2024 and 2025 estimates), rounded where the question says so. */
const QKEY = 'watch-together-quest', TOP = 6;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const oneOf = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Countries ----------
   area: square km. hi: highest point in metres. utc: hours, only for countries without summer time. ideas: for the speaking question. */
const LANDS = {
  jo:{zh:'约旦', en:'Jordan', cap:['安曼','Amman'], area:89342, hi:['乌姆达米山','Jabal Umm ad Dami',1854], pop:['1100 万','11 million'], utc:3,
    ideas:[['🏜️','沙漠和古城','约旦不但有沙漠，而且有古城。','Jordan has not only desert but also an old city.'],['🛟','死海','死海的水不但很咸，而且能让人浮起来。','The Dead Sea is not only salty but also makes people float.']]},
  ja:{zh:'日本', en:'Japan', cap:['东京','Tokyo'], area:377915, hi:['富士山','Mount Fuji',3776], pop:['1 亿 2300 万','123 million'], utc:9,
    ideas:[['🗻','富士山','富士山不但很高，而且很美。','Mount Fuji is not only high but also beautiful.'],['🌸','樱花','日本不但有大海，而且有樱花。','Japan has not only the sea but also cherry blossoms.']]},
  vm:{zh:'越南', en:'Vietnam', cap:['河内','Hanoi'], area:331210, hi:['番西邦峰','Fansipan',3144], pop:['1 亿 700 万','107 million'], utc:7,
    ideas:[['🌾','水稻','越南不但很热，而且雨水很多。','Vietnam is not only hot but also rainy.'],['🍜','米粉','越南米粉不但很香，而且很好吃。','Vietnamese rice noodles not only smell good but also taste good.']]},
  qa:{zh:'卡塔尔', en:'Qatar', cap:['多哈','Doha'], area:11586, hi:['图瓦伊尔哈米尔','Tuwayyir al Hamir',103], pop:['260 万','2.6 million'], utc:3,
    ideas:[['🏖️','海和沙漠','卡塔尔不但有海，而且有沙漠。','Qatar has not only sea but also desert.'],['🦪','珍珠','找珍珠不但很累，而且很危险。','Diving for pearls was not only tiring but also dangerous.']]},
  ke:{zh:'肯尼亚', en:'Kenya', cap:['内罗毕','Nairobi'], area:580367, hi:['肯尼亚山','Mount Kenya',5199], pop:['5600 万','56 million'], utc:3,
    ideas:[['🦁','动物','肯尼亚不但有狮子，而且有大象。','Kenya has not only lions but also elephants.'],['🐃','角马','角马不但跑得远，而且会过河。','Wildebeest not only run far but also cross rivers.']]},
  da:{zh:'丹麦', en:'Denmark', cap:['哥本哈根','Copenhagen'], area:43094, hi:['默勒霍伊','Møllehøj',171], pop:['600 万','6 million'],
    ideas:[['🚲','自行车','骑自行车不但很快，而且很健康。','Cycling is not only quick but also healthy.'],['🧱','乐高','乐高不但很好玩，而且能让人动脑筋。','Lego is not only fun but also makes you think.']]},
  ar:{zh:'阿根廷', en:'Argentina', cap:['布宜诺斯艾利斯','Buenos Aires'], area:2780400, hi:['阿空加瓜山','Aconcagua',6962], pop:['4500 万','45 million'], utc:-3,
    ideas:[['🐧','企鹅','阿根廷不但有高山，而且有企鹅。','Argentina has not only high mountains but also penguins.'],['☀️','季节','阿根廷不但很大，而且季节和我们相反。','Argentina is not only big but also has seasons opposite to ours.']]},
  bg:{zh:'孟加拉国', en:'Bangladesh', cap:['达卡','Dhaka'], area:148460, hi:['莫多克通山','Mowdok Taung',1060], pop:['1 亿 7400 万','174 million'], utc:6,
    ideas:[['🐅','老虎','孟加拉虎不但会跑，而且会游泳。','Bengal tigers can not only run but also swim.'],['🚣','大河','孟加拉国不但河多，而且雨水也多。','Bangladesh has not only many rivers but also a lot of rain.']]}
};
/* A place that is not a country. facts: opened one by one, like a country's. */
const SPOTS = {
  habit:{zh:'每天的好习惯', en:'Good habits every day', facts:[['早上 Morning','穿衣服，吃早饭，再看视频'],['肚子 Tummy','早上先吃温热的'],['休息 Rest','平板锁上了，就玩别的']]},
  kit:{zh:'小猫厨房', en:'Cat Kitchen', facts:[['猫的舌头 Tongue','猫尝不出甜味'],['睡觉 Sleep','猫一天睡十几个小时'],['胡子 Whiskers','胡子帮猫量宽窄'],['小心 Careful','猫不能吃巧克力']],
    recipe:[['🍜','煮面条','先把水烧开，然后放面条，最后加青菜。','First boil the water, then add the noodles, and at last add the greens.'],['🥪','三明治','先拿两片面包，然后放奶酪，最后盖起来。','First take two slices of bread, then add cheese, and at last close it.']],
    joke:[['🐼','熊猫','什么猫不抓老鼠？熊猫！','Which cat does not catch mice? A panda, the “bear cat”!'],['🎆','烟花','什么花开在天上？烟花！','Which flower opens in the sky? Fireworks, the “smoke flower”!']]}
};
const place = k => LANDS[k] || SPOTS[k];
const star = (cx, cy, r, n, inner, fill) => `<path fill="${fill}" d="M${Array.from({length: n * 2}, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r * inner : r; return (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); }).join('L')}Z"/>`;
const bar = (y, h, f) => `<rect y="${y}" width="100" height="${h}" fill="${f}"/>`;
const FLAGS = {   // drawn on a 100 by 100 square and cut to a ball
  jo: bar(0,34,'#111') + bar(33,34,'#fff') + bar(67,33,'#007a3d') + '<path d="M0 0L52 50 0 100z" fill="#ce1126"/>' + star(17,50,7,7,.5,'#fff'),
  ja: bar(0,100,'#fff') + '<circle cx="50" cy="50" r="27" fill="#bc002d"/>',
  vm: bar(0,100,'#da251d') + star(50,48,30,5,.4,'#ffdd00'),
  qa: bar(0,100,'#8a1538') + `<path fill="#fff" d="M0 0H30${Array.from({length: 9}, (_, i) => `L42 ${(i * 11.1 + 5.5).toFixed(1)}L30 ${((i + 1) * 11.1).toFixed(1)}`).join('')}H0z"/>`,
  ke: bar(0,30,'#111') + bar(30,40,'#fff') + bar(34,32,'#b00') + bar(70,30,'#060') + '<path d="M36 18L64 82M64 18L36 82" stroke="#fff" stroke-width="3"/><ellipse cx="50" cy="50" rx="13" ry="25" fill="#b00" stroke="#111" stroke-width="3"/><ellipse cx="50" cy="50" rx="4" ry="9" fill="#fff"/>',
  da: bar(0,100,'#c8102e') + '<path d="M36 0V100M0 50H100" stroke="#fff" stroke-width="14"/>',
  ar: bar(0,34,'#74acdf') + bar(33,34,'#fff') + bar(67,33,'#74acdf') + star(50,50,13,16,.6,'#f6b40e'),
  bg: bar(0,100,'#006a4e') + '<circle cx="46" cy="50" r="27" fill="#f42a41"/>'
};
let balls = 0;
function cat(mood) {
  const eye = x => mood === 'happy' ? `<path d="M${x - 8} 52q8-11 16 0" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round"/>` : `<ellipse cx="${x}" cy="50" rx="6" ry="8" fill="#111"/><circle cx="${x + (mood === 'think' ? -2 : 2)}" cy="46" r="2.5" fill="#fff"/>`;
  return `<svg viewBox="-4 -4 108 108" class="ball ${mood}"><g stroke="#111" stroke-width="3.5" stroke-linejoin="round"><path d="M12 48L14 14 40 26zM88 48L86 14 60 26z" fill="#f0a04b"/><ellipse cx="50" cy="60" rx="43" ry="37" fill="#f0a04b"/><path d="M28 25q-4-20 12-17 10-14 20 0 16-3 12 17z" fill="#fff"/></g><ellipse cx="50" cy="73" rx="20" ry="14" fill="#fff3e0"/><path d="M46 64h8l-4 5z" fill="#c2515f"/><path d="M50 69q-6 9-12 4M50 69q6 9 12 4M4 62l18 3M4 76l18-3M96 62l-18 3M96 76l-18-3" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>${eye(32)}${eye(68)}</svg>`;
}
function ball(k, mood = 'calm') {   // a country as a ball with eyes; mood: calm, happy, think
  if (k === 'kit' || k === 'habit') return cat(mood);
  const id = 'ball' + (++balls), look = mood === 'think' ? -4 : 0;
  const eye = x => mood === 'happy' ? `<path d="M${x - 11} 42q11-15 22 0" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="38" rx="11" ry="13" fill="#fff" stroke="#111" stroke-width="2.5"/><circle cx="${x + look}" cy="${39 + look}" r="4.5" fill="#111"/>`;
  return `<svg viewBox="-4 -4 108 108" class="ball ${mood}"><clipPath id="${id}"><circle cx="50" cy="50" r="48"/></clipPath><g clip-path="url(#${id})">${FLAGS[k]}</g><circle cx="50" cy="50" r="48" fill="none" stroke="#111" stroke-width="3.5"/>${eye(33)}${eye(67)}</svg>`;
}

/* ---------- Words that can be tapped in any question ---------- */
const GLOSS = {
  '坏习惯':'a bad habit','肚子':'tummy','空空的':'empty','冰冻的':'frozen','温热的':'warm','锁上了':'is locked','洗手':'to wash hands','刷牙':'to brush teeth',
  '好习惯':'a good habit','平板':'tablet','视频':'video','有精神':'full of energy','厕所':'bathroom',
  '鸡蛋':'eggs','面条':'noodles','饺子':'dumplings','盘子':'plates','面粉':'flour','面包':'bread','牛奶':'milk','蛋糕':'cake','分钟':'minutes','老鼠':'mice','筷子':'chopsticks','椅子':'chair','声音':'sound','客人':'guest','厨房':'kitchen','比小猫多':'more than the kitten',
  '朋友':'friends','气球':'balloons','苹果':'apples','小船':'small boats','饼干':'cookies','吃了':'ate','上午':'morning','下午':'afternoon','飞机':'airplane','汽车':'bus, car','买':'buy','付':'pay',
  '平方公里':'square kilometers','平方米':'square meters','四舍五入':'round to the nearest','百位':'hundreds place','万位':'ten-thousands place','面积':'area','周长':'distance all around','最高的山':'highest mountain','相差':'differ by','时差':'time difference','现在':'now','一共':'in total','还剩':'are left','每人':'each person','每天':'every day','每条船':'each boat','至少':'at least','平均分':'share equally','分数':'fraction','小数':'decimal','等于':'equals','一样大':'the same size','质数':'prime number','门票':'ticket','明信片':'postcard','游客':'visitors','长方形':'rectangle','宽':'width','倍':'times as much','快':'ahead','慢':'behind','公里':'kilometers','找回':'get back as change','短文':'short text','句子':'sentence','意思':'meaning','反义词':'opposite word','比喻句':'a sentence comparing two things','首都':'capital city','危险':'dangerous','顺序':'order','比赛':'game, match','博物馆':'museum','适合':'suitable for','形状':'shape','季节':'season','以前':'in the past','富有':'rich','介绍':'introduce','企鹅':'penguin','不但':'not only','而且':'but also','古老':'very old','沙漠':'desert','虽然':'although','不管':'no matter'
};

/* ---------- Math ----------
   Each maker returns q, en, a number (num) or choices (o, first right), t: hint, w: worked steps, e: simpler words, art or help picture. */
const two = (skip = '') => { const ks = Object.keys(LANDS).filter(k => k !== skip); return LANDS[oneOf(ks)]; };
const frac = (n, d, color = '#2457c5') => `<svg viewBox="0 0 240 34" class="art">${Array.from({length: d}, (_, i) => `<rect x="${2 + i * 236 / d}" y="2" width="${236 / d}" height="30" fill="${i < n ? color : '#fff'}" stroke="#1b2350" stroke-width="2"/>`).join('')}</svg>`;
const rect = (w, h, top, side) => `<svg viewBox="0 0 260 130" class="art"><rect x="60" y="30" width="${Math.min(180, 60 + w * 3)}" height="85" fill="#cfe6d0" stroke="#1b2350" stroke-width="2.5"/><g fill="currentColor" font-size="17" font-weight="700"><text x="${60 + Math.min(180, 60 + w * 3) / 2}" y="21" text-anchor="middle">${top}</text><text x="52" y="78" text-anchor="end">${side}</text></g></svg>`;
const peaks = (a, b) => { const m = Math.max(a.hi[2], b.hi[2]), y = v => 105 - 90 * v / m; return `<svg viewBox="0 0 260 130" class="art">${[[a, 70], [b, 190]].map(([c, x]) => `<path d="M${x - 50} 105L${x} ${y(c.hi[2])}L${x + 50} 105z" fill="#7d93b8"/><text x="${x}" y="124" text-anchor="middle" fill="currentColor" font-size="15" font-weight="700">${c.zh} ${c.hi[2]}</text>`).join('')}</svg>`; };
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const dots = (rows, n, color = '#e07a3f', extra = 0) => {   // rows of n dots; extra more in a second color, or crossed out when negative
  const all = rows * n + Math.max(extra, 0), per = rows > 1 ? n : 10, lines = Math.ceil(all / per);
  return `<svg viewBox="0 0 ${per * 24 + 4} ${lines * 24 + 4}" class="art dots" style="max-width:${per * 28}px">${Array.from({length: all}, (_, i) => { const x = 14 + i % per * 24, y = 14 + Math.floor(i / per) * 24, off = extra < 0 && i >= all + extra; return `<circle cx="${x}" cy="${y}" r="9" fill="${i >= rows * n ? '#2457c5' : color}" opacity="${off ? .3 : 1}"/>${off ? `<path d="M${x - 8} ${y - 8}l16 16" stroke="#1b2350" stroke-width="3"/>` : ''}`; }).join('')}</svg>`;
};
const MATH = {
  add20:{lv:1, sk:'20 以内加法', make(c) { const a = R(3, 9), b = R(2, 9); return {pic:'🐧', q:`${c.zh}球有 ${a} 个朋友，又来了 ${b} 个。一共有几个朋友？`, en:`The ${c.en} ball has ${a} friends, and ${b} more come. How many friends in total?`, num:a + b, eq:`${a} + ${b}`, art:dots(1, a, undefined, b),
    t:['把两种颜色的圆点都数一数。','Count the dots of both colors.'], w:[`${a} + ${b} = ${a + b}`, `${a} + ${b} = ${a + b}`], e:[`先有 ${a} 个，再加 ${b} 个。`, `Start with ${a}, then add ${b}.`]}; }},
  take20:{lv:1, sk:'20 以内减法', make(c) { const n = R(8, 18), b = R(2, 7); return {pic:'🍎', q:`${c.zh}球有 ${n} 个苹果，吃了 ${b} 个。还剩几个？`, en:`The ${c.en} ball has ${n} apples and eats ${b}. How many are left?`, num:n - b, eq:`${n} − ${b}`, art:dots(1, n, undefined, -b),
    t:['画了线的是吃掉的。数一数没有画线的。','The crossed-out dots were eaten. Count the others.'], w:[`${n} − ${b} = ${n - b}`, `${n} − ${b} = ${n - b}`], e:[`从 ${n} 个里拿走 ${b} 个。`, `Take ${b} away from ${n}.`]}; }},
  groups:{lv:1, sk:'几个几', make(c) { const k = R(2, 5), n = oneOf([2, 3, 5]); return {pic:'⛵', q:`${c.zh}有 ${k} 条小船，每条坐 ${n} 个人。一共有几个人？`, en:`There are ${k} small boats in ${c.en}, with ${n} people in each. How many people in total?`, num:k * n, eq:`${k} × ${n}`, art:dots(k, n),
    t:['一排是一条船。一排一排加起来。','One row is one boat. Add up the rows.'], w:[`${Array(k).fill(n).join(' + ')} = ${k * n}，也就是 ${k} × ${n} = ${k * n}`, `${Array(k).fill(n).join(' + ')} = ${k * n}, the same as ${k} × ${n} = ${k * n}`], e:[`${k} 个 ${n} 是多少？`, `What do ${k} groups of ${n} make?`]}; }},
  add2:{lv:2, sk:'两位数加法', make(c) { const a = R(14, 55), b = R(12, 40), t = b - b % 10, o = b % 10; return {pic:'🧳', q:`上午有 ${a} 个人去${c.zh}，下午有 ${b} 个人去。一共有多少人？`, en:`${a} people go to ${c.en} in the morning and ${b} in the afternoon. How many people in total?`, num:a + b, eq:`${a} + ${b}`,
    t:[`先加 ${t}，再加 ${o}。`, `Add ${t} first, then add ${o}.`], w:[`${a} + ${t} = ${a + t}，${a + t} + ${o} = ${a + b}`, `${a} + ${t} = ${a + t}, then ${a + t} + ${o} = ${a + b}`], e:['把上午和下午的人加起来。','Add the morning people and the afternoon people.']}; }},
  share:{lv:2, sk:'平均分', make(c) { const s = R(2, 5), k = R(3, 6), n = s * k; return {pic:'🍪', q:`${c.zh}球有 ${n} 块饼干，平均分给 ${s} 个朋友。每人几块？`, en:`The ${c.en} ball shares ${n} cookies equally among ${s} friends. How many does each get?`, num:k, eq:`${n} ÷ ${s}`, art:dots(s, k),
    t:['一排是一个朋友的。数一排有几个。','One row is for one friend. Count one row.'], w:[`${n} ÷ ${s} = ${k}，因为 ${s} × ${k} = ${n}`, `${n} ÷ ${s} = ${k}, because ${s} × ${k} = ${n}`], e:[`把 ${n} 块分成一样多的 ${s} 份。`, `Split ${n} into ${s} equal parts.`]}; }},
  add3:{lv:2, sk:'加法', make(c) { const a = R(125, 480), b = R(118, 460); return {pic:'🏷️', q:`${c.zh}的一家商店，上午卖出 ${a} 张明信片，下午卖出 ${b} 张。一共卖出多少张？`, en:`A shop in ${c.en} sold ${a} postcards in the morning and ${b} in the afternoon. How many in total?`, num:a + b, eq:`${a} + ${b}`,
    t:['“一共”就是把两个数加起来。','“In total” means add the two numbers.'], w:[`${a} + ${b} = ${a + b}`, `${a} + ${b} = ${a + b}`], e:[`先卖 ${a} 张，又卖 ${b} 张。加起来是多少？`, `First ${a}, then ${b} more. What do they add up to?`]}; }},
  mul1:{lv:2, sk:'乘法口诀', make(c) { const a = R(3, 9), b = R(2, 6); return {pic:'🚙', q:`在${c.zh}，每条船坐 ${a} 个人，${b} 条船可以坐多少人？`, en:`In ${c.en}, each boat seats ${a} people. How many can ${b} boats seat?`, num:a * b, eq:`${a} × ${b}`,
    t:[`想一想，${b} 个 ${a} 是多少。`, `Think: ${b} groups of ${a}.`], w:[`${a} × ${b} = ${a * b}`, `${a} × ${b} = ${a * b}`], e:[`一条船 ${a} 个人，有 ${b} 条船。`, `One boat holds ${a}, and there are ${b} boats.`]}; }},
  times1:{lv:2, sk:'倍数', make(c) { const a = R(3, 9), k = R(2, 4); return {pic:'🎈', q:`${c.zh}球有 ${a} 个气球。我的气球是它的 ${k} 倍。我有几个气球？`, en:`The ${c.en} ball has ${a} balloons. I have ${k} times as many. How many balloons do I have?`, num:a * k, eq:`${a} × ${k}`, aid:dots(k, a),
    t:[`${k} 倍就是 ${k} 个 ${a}。`, `${k} times as many means ${k} groups of ${a}.`], w:[`${k} 个 ${a}：${a} × ${k} = ${a * k}`, `${k} groups of ${a}: ${a} × ${k} = ${a * k}`], e:[`一排有 ${a} 个，有 ${k} 排。一共几个？`, `One row has ${a}, and there are ${k} rows. How many altogether?`]}; }},
  mul2:{lv:3, sk:'乘法', make(c) { const a = R(13, 49), b = R(3, 8); return {pic:'🎫', q:`去${c.zh}的博物馆，一张门票 ${a} 元，${b} 张门票一共多少元？`, en:`One museum ticket in ${c.en} costs ${a} yuan. How much do ${b} tickets cost in total?`, num:a * b, eq:`${a} × ${b}`,
    t:[`把 ${a} 分成 ${a - a % 10} 和 ${a % 10}，分别乘 ${b}。`, `Split ${a} into ${a - a % 10} and ${a % 10}, and multiply each by ${b}.`], w:[`${a - a % 10} × ${b} = ${(a - a % 10) * b}，${a % 10} × ${b} = ${a % 10 * b}，加起来是 ${a * b}。`, `${a - a % 10} × ${b} = ${(a - a % 10) * b} and ${a % 10} × ${b} = ${a % 10 * b}. Together that is ${a * b}.`], e:[`每张 ${a} 元，买 ${b} 张，要付多少？`, `Each is ${a} yuan and you buy ${b}. How much do you pay?`]}; }},
  sub3:{lv:3, sk:'减法', make(c) { const a = R(500, 940), b = R(130, 480); return {pic:'🚆', q:`从机场到${c.cap[0]}旁边的小城有 ${a} 公里，已经走了 ${b} 公里，还剩多少公里？`, en:`It is ${a} kilometers from the airport to a small town near ${c.cap[1]}. We have gone ${b}. How many are left?`, num:a - b, eq:`${a} − ${b}`,
    t:['“还剩”要用减法。','“Left” means subtract.'], w:[`${a} − ${b} = ${a - b}`, `${a} − ${b} = ${a - b}`], e:[`一共 ${a}，走掉 ${b}。`, `${a} altogether, take away ${b}.`]}; }},
  borrow1:{lv:1, any:1, bare:1, focus:1, sk:'退位减法', make() { const a = R(11, 16), o = a % 10, b = R(o + 1, 9), r = b - o; return {pic:'✏️', q:`算一算：${a} − ${b} 等于多少？`, en:`Work it out: what is ${a} − ${b}?`, num:a - b, eq:`${a} − ${b}`, art:dots(1, a, undefined, -b),
    t:[`先减 ${o}，变成 10，再减 ${r}。`, `Take away ${o} first to reach 10, then ${r} more.`], w:[`${a} − ${o} = 10，10 − ${r} = ${a - b}。`, `${a} − ${o} = 10, and 10 − ${r} = ${a - b}.`], e:['画了线的是拿走的。看看还有几个。', 'The crossed-out dots are taken away. See how many are left.']}; }},
  borrow2:{lv:2, any:1, bare:1, focus:1, sk:'退位减法', make: () => borrow([41, 93], [11, 38])},
  borrow3:{lv:3, any:1, bare:1, focus:1, sk:'退位减法', make: () => borrow([312, 958], [124, 289])},
  borrow4:{lv:4, any:1, bare:1, focus:1, sk:'退位减法', make: () => borrow([2112, 6845], [153, 896])},
  clock:{lv:3, any:1, focus:1, sk:'时间', make() { const h = R(2, 10), m = R(8, 11) * 5, x = oneOf([0, 0, 5, 10]), a = 60 - m + x, f = (h, x) => [`${h}:${String(x).padStart(2, '0')}`]; return {pic:'⏰', q:`现在是 ${h} 点 ${m} 分。再过 ${a} 分钟是几点？`, en:`It is ${h}:${m} now. What time will it be in ${a} minutes?`, o:[f(h + 1, x), f(h, x), f(h + 1, x + 15)],
    t:[`从 ${m} 分走到整点，要 ${60 - m} 分钟。`, `From ${m} minutes to the next full hour takes ${60 - m} minutes.`], w:[`过 ${60 - m} 分钟是 ${h + 1} 点整${x ? `，再过 ${x} 分钟是 ${h + 1} 点 ${x} 分` : ''}。过了 60 分，小时就加 1。`, `${60 - m} minutes takes us to ${h + 1}:00${x ? `, and ${x} more to ${h + 1}:${String(x).padStart(2, '0')}` : ''}. After 60 minutes, the hour goes up by 1.`], e:['一个小时有 60 分钟。先走到整点。', 'An hour has 60 minutes. Go to the full hour first.']}; }},
  zone:{lv:3, sk:'时差', make(c) { const L = Object.values(LANDS).filter(x => x.utc !== undefined); let a, b; do { a = oneOf(L); b = oneOf(L); } while (a.utc >= b.utc); const d = b.utc - a.utc, h = R(6, 23 - d); return {pic:'🕐', q:`${b.zh}的时间比${a.zh}快 ${d} 个小时。${a.zh}现在是 ${h} 点，${b.zh}现在是几点？（用 24 小时）`, en:`${b.en} is ${d} hours ahead of ${a.en}. It is ${h}:00 in ${a.en}. What time is it in ${b.en}, on a 24-hour clock?`, num:h + d, eq:`${h} + ${d}`,
    t:['“快”就是时间更晚，要加。','“Ahead” means later, so add.'], w:[`${h} + ${d} = ${h + d}，所以是 ${h + d} 点。`, `${h} + ${d} = ${h + d}, so it is ${h + d}:00.`], e:[`从 ${h} 点往后数 ${d} 个小时。`, `Count ${d} hours on from ${h}:00.`]}; }},
  peak:{lv:4, sk:'大数减法', make(c) { let b; do b = two(); while (b === c); const [x, y] = c.hi[2] > b.hi[2] ? [c, b] : [b, c], d = x.hi[2] - y.hi[2]; return {pic:'⛰️', q:`${x.zh}最高的山高 ${x.hi[2]} 米，${y.zh}最高的山高 ${y.hi[2]} 米。两座山相差多少米？`, en:`The highest mountain in ${x.en} is ${x.hi[2]} meters, and in ${y.en} ${y.hi[2]} meters. How many meters do they differ by?`, num:d, eq:`${x.hi[2]} − ${y.hi[2]}`, art:peaks(x, y),
    t:['大的数减小的数，个位对齐个位。','Take the smaller from the larger. Line up the ones.'], w:[`${x.hi[2]} − ${y.hi[2]} = ${d}`, `${x.hi[2]} − ${y.hi[2]} = ${d}`], e:['高的山比矮的山高多少？','How much higher is the high one than the low one?']}; }},
  times:{lv:4, sk:'倍数', make(c) { const a = R(24, 85), k = R(3, 6); return {pic:'🚡', q:`在${c.zh}，坐汽车要 ${a} 元，坐飞机的钱是坐汽车的 ${k} 倍。坐飞机要多少元？`, en:`In ${c.en}, the bus costs ${a} yuan. The plane costs ${k} times as much. How much is the plane?`, num:a * k, eq:`${a} × ${k}`,
    t:[`${k} 倍就是 ${k} 个 ${a}。`, `${k} times as much means ${k} lots of ${a}.`], w:[`${a} × ${k} = ${a * k}`, `${a} × ${k} = ${a * k}`], e:[`飞机票等于 ${k} 张汽车票的钱。`, `One plane ticket costs the same as ${k} bus tickets.`]}; }},
  area:{lv:3, sk:'面积', make(c) { const w = R(12, 38), h = R(4, 9); return {pic:'🌾', q:`${c.zh}有一块长方形的田，长 ${w} 米，宽 ${h} 米。面积是多少平方米？`, en:`A rectangle-shaped field in ${c.en} is ${w} meters long and ${h} meters wide. What is its area in square meters?`, num:w * h, eq:`${w} × ${h}`, art:rect(w, h, w + ' 米', h + ' 米'),
    t:['面积 = 长 × 宽。','Area = length × width.'], w:[`${w} × ${h} = ${w * h} 平方米`, `${w} × ${h} = ${w * h} square meters`], e:['田里面一共有多大？长乘宽。','How much space is inside? Multiply length by width.']}; }},
  equal:{lv:3, sk:'分数', make() { const [n, d] = oneOf([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]), k = R(2, 3); return {pic:'🍕', q:`哪个分数和 ${n}/${d} 一样大？`, en:`Which fraction is the same size as ${n}/${d}?`, o:[[`${n * k}/${d * k}`],[`${n + k}/${d + k}`],[`${n}/${d * k}`]], aid:frac(n, d) + frac(n * k, d * k, '#2f8f5b'),
    t:['上面和下面要乘同一个数。','Multiply the top and the bottom by the same number.'], w:[`${n} × ${k} = ${n * k}，${d} × ${k} = ${d * k}，所以 ${n}/${d} = ${n * k}/${d * k}。`, `${n} × ${k} = ${n * k} and ${d} × ${k} = ${d * k}, so ${n}/${d} = ${n * k}/${d * k}.`], e:['看图，哪两条涂了颜色的部分一样长？','Look at the bars. Which colored parts are the same length?']}; }},
  mul22:{lv:5, sk:'两位数乘法', make(c) { const a = R(13, 48), b = R(12, 36), t = b - b % 10, o = b % 10; return {pic:'🚌', q:`${b} 辆大车去${c.cap[0]}，每辆车坐 ${a} 个人。一共有多少人？`, en:`${b} coaches go to ${c.cap[1]}, with ${a} people in each. How many people in total?`, num:a * b, eq:`${a} × ${b}`,
    t:[o ? `先算 ${a} × ${t}，再算 ${a} × ${o}，最后加起来。` : `先算 ${a} × ${t / 10}，再乘 10。`, o ? `Work out ${a} × ${t}, then ${a} × ${o}, and add.` : `Work out ${a} × ${t / 10}, then multiply by 10.`], w:[o ? `${a} × ${t} = ${a * t}，${a} × ${o} = ${a * o}，加起来是 ${a * b}。` : `${a} × ${b} = ${a * b}`, o ? `${a} × ${t} = ${a * t} and ${a} × ${o} = ${a * o}. Together that is ${a * b}.` : `${a} × ${b} = ${a * b}`], e:[`有 ${b} 个 ${a}。用乘法。`, `There are ${b} lots of ${a}. Multiply.`]}; }},
  boats:{lv:4, sk:'除法和余数', make(c) { const s = R(4, 8), k = R(9, 24), r = R(1, s - 1), n = s * k + r; return {pic:'🛶', q:`${n} 个游客在${c.zh}坐船，每条船最多坐 ${s} 个人。至少要几条船？`, en:`${n} visitors in ${c.en} are taking boats. Each boat holds at most ${s}. What is the smallest number of boats?`, num:k + 1,
    t:['除一除。剩下的人也要坐船！','Divide. The people left over need a boat too!'], w:[`${n} ÷ ${s} = ${k}，还剩 ${r} 个人，再加一条船，所以是 ${k + 1} 条。`, `${n} ÷ ${s} = ${k} with ${r} people left over, so one more boat makes ${k + 1}.`], e:[`每 ${s} 个人坐一条船，不能留下一个人。`, `Every ${s} people share a boat, and nobody stays behind.`]}; }},
  round:{lv:5, sk:'大数和四舍五入', make(c) { const x = c.area > 1e6 ? two('ar') : c, n = Math.round(x.area / 1e4), k = Math.floor(x.area / 1000) % 10; return {pic:'🗺️', q:`${x.zh}的面积是 ${x.area} 平方公里。四舍五入到万位，大约是多少平方公里？`, en:`${x.en} has an area of ${x.area} square kilometers. Round it to the nearest ten thousand. About how many square kilometers is it?`, num:n * 1e4,
    t:[`看千位上的数，是 ${k}。五或更大就进一。`, `Look at the thousands digit, ${k}. Five or more rounds up.`], w:[`千位是 ${k}，${k >= 5 ? '进一' : '不进'}，所以大约是 ${n * 1e4}。`, `The thousands digit is ${k}, so round ${k >= 5 ? 'up' : 'down'}: about ${n * 1e4}.`], e:['找离它最近的整万数，像 10000、20000、30000。','Find the nearest count of ten thousands, such as 10000, 20000 or 30000.']}; }},
  cmp:{lv:5, sk:'比较分数', make() { let a, b, c, d; do { b = oneOf([3,4,5,6,8]); d = oneOf([3,4,5,6,8]); a = R(1, b - 1); c = R(1, d - 1); } while (b === d || a * d === b * c || Math.abs(a / b - c / d) > .3); const big = a * d > b * c; return {pic:'🥧', q:`${a}/${b} 和 ${c}/${d}，哪个大？`, en:`Which is bigger, ${a}/${b} or ${c}/${d}?`, o:[big ? [`${a}/${b}`] : [`${c}/${d}`], big ? [`${c}/${d}`] : [`${a}/${b}`], ['一样大','the same size']], aid:frac(a, b) + frac(c, d, '#2f8f5b'),
    t:[`把下面的数都变成 ${b * d}，再比上面的数。`, `Make both bottoms ${b * d}, then compare the tops.`], w:[`${a}/${b} = ${a * d}/${b * d}，${c}/${d} = ${c * b}/${b * d}，所以 ${big ? `${a}/${b}` : `${c}/${d}`} 大。`, `${a}/${b} = ${a * d}/${b * d} and ${c}/${d} = ${c * b}/${b * d}, so ${big ? `${a}/${b}` : `${c}/${d}`} is bigger.`], e:['看图，哪一条涂了颜色的部分更长？','Look at the bars. Which colored part is longer?']}; }},
  unit1:{lv:2, sk:'单位换算', make() { const a = R(2, 9); return {pic:'📏', q:`${a} 公里等于多少米？`, en:`How many meters are ${a} kilometers?`, num:a * 1000, eq:`${a} × 1000`,
    t:['1 公里 = 1000 米。','1 kilometer = 1000 meters.'], w:[`${a} 个 1000 米，就是 ${a * 1000} 米。`, `${a} lots of 1000 meters make ${a * 1000} meters.`], e:[`1 公里是 1000 米。${a} 公里是 ${a} 个 1000 米。`, `1 kilometer is 1000 meters. ${a} kilometers are ${a} lots of 1000 meters.`]}; }},
  unit2:{lv:3, sk:'单位换算', make() { const a = R(2, 9), b = R(1, 9) * 100; return {pic:'🐾', q:`小猫走了 ${a} 公里，又走了 ${b} 米。一共走了多少米？`, en:`The cat walked ${a} kilometers, and then ${b} more meters. How many meters is that in total?`, num:a * 1000 + b, eq:`${a * 1000} + ${b}`,
    t:[`先把 ${a} 公里变成 ${a * 1000} 米。`, `First turn ${a} kilometers into ${a * 1000} meters.`], w:[`${a} 公里 = ${a * 1000} 米，${a * 1000} + ${b} = ${a * 1000 + b} 米。`, `${a} kilometers = ${a * 1000} meters, and ${a * 1000} + ${b} = ${a * 1000 + b} meters.`], e:['1 公里 = 1000 米。都变成米，再加起来。','1 kilometer = 1000 meters. Turn everything into meters, then add.']}; }},
  unit:{lv:4, sk:'单位换算', make(c) { const a = R(3, 28), b = R(2, 95) * 10; return {pic:'🥾', q:`在${c.zh}爬山，走了 ${a} 公里 ${b} 米。一共是多少米？`, en:`On a hike in ${c.en} we walked ${a} kilometers and ${b} meters. How many meters is that in total?`, num:a * 1000 + b, eq:`${a} × 1000 + ${b}`,
    t:['1 公里 = 1000 米。','1 kilometer = 1000 meters.'], w:[`${a} × 1000 = ${a * 1000}，再加 ${b}，是 ${a * 1000 + b} 米。`, `${a} × 1000 = ${a * 1000}, plus ${b} makes ${a * 1000 + b} meters.`], e:['先把公里变成米，再加上后面的米。','Turn the kilometers into meters, then add the extra meters.']}; }},
  trip:{lv:5, sk:'两步应用题', make(c) { const d = R(4, 9), a = R(36, 95), left = R(45, 380), all = a * d + left; return {pic:'🐪', q:`在${c.zh}旅行，全程 ${all} 公里。每天走 ${a} 公里，走了 ${d} 天，还剩多少公里？`, en:`A trip across ${c.en} is ${all} kilometers. We travel ${a} kilometers every day. How many are left after ${d} days?`, num:left, eq:`${all} − ${a} × ${d}`,
    t:['第一步：走了多少？第二步：还剩多少？','Step 1: how far have we gone? Step 2: how far is left?'], w:[`${a} × ${d} = ${a * d}，${all} − ${a * d} = ${left}`, `${a} × ${d} = ${a * d}, then ${all} − ${a * d} = ${left}`], e:['先乘，再减。','Multiply first, then subtract.']}; }},
  back:{lv:5, sk:'时差', make() { const L = Object.values(LANDS).filter(x => x.utc !== undefined); let a, b; do { a = oneOf(L); b = oneOf(L); } while (b.utc - a.utc < 3); const d = b.utc - a.utc, h = R(1, d - 1), n = h - d + 24; return {pic:'🌏', q:`${a.zh}的时间比${b.zh}慢 ${d} 个小时。${b.zh}现在是早上 ${h} 点，${a.zh}现在是昨天的几点？（用 24 小时）`, en:`${a.en} is ${d} hours behind ${b.en}. It is ${h}:00 in the morning in ${b.en}. What time is it in ${a.en}, still yesterday, on a 24-hour clock?`, num:n,
    t:[`先退 ${h} 个小时到半夜 0 点，再接着退。`, `Go back ${h} to midnight first, then keep going back.`], w:[`退 ${h} 个小时到 0 点，还要退 ${d - h} 个小时：24 − ${d - h} = ${n}。`, `Go back ${h} to midnight, then ${d - h} more: 24 − ${d - h} = ${n}.`], e:[`从早上 ${h} 点往前数 ${d} 个小时。`, `Count ${d} hours back from ${h}:00 in the morning.`]}; }},
  side:{lv:5, sk:'面积', make(c) { const h = R(6, 9), w = R(14, 65), a = w * h; return {pic:'🏖️', q:`${c.zh}有一个长方形的公园，面积是 ${a} 平方米，宽 ${h} 米。长是多少米？`, en:`A rectangle-shaped park in ${c.en} has an area of ${a} square meters and a width of ${h} meters. How long is it?`, num:w, eq:`${a} ÷ ${h}`, art:rect(w, h, '?', h + ' 米'),
    t:['长 × 宽 = 面积，所以长 = 面积 ÷ 宽。','Length × width = area, so length = area ÷ width.'], w:[`${a} ÷ ${h} = ${w} 米`, `${a} ÷ ${h} = ${w} meters`], e:[`什么数乘 ${h} 等于 ${a}？`, `What number times ${h} equals ${a}?`]}; }},
  deci:{lv:5, sk:'小数', make() { const n = R(2, 8), x = R(1, 8); const a = `${n}.${x + 1}`, b = `${n}.${x}${R(5, 9)}`, c = `${n}.0${R(5, 9)}`; return {pic:'📏', q:`哪个小数最大：${[a, b, c].sort(() => Math.random() - .5).join('、')}？`, en:`Which of these decimals is the largest?`, o:[[a],[b],[c]],
    t:['先比小数点后面第一位，不是看谁的数字多。','Compare the first digit after the point. More digits does not mean bigger.'], w:[`${a} 就是 ${a}0，比 ${b} 大。`, `${a} is the same as ${a}0, which is more than ${b}.`], e:['想成钱：哪个钱最多？','Think of it as money. Which is the most?']}; }},
  addf:{lv:5, sk:'分数加减', make() { const d = oneOf([5,6,7,8,9,10]), a = R(1, d - 2), b = R(1, d - 1 - a); return {pic:'🍰', q:`${a}/${d} + ${b}/${d} 等于多少？`, en:`What does ${a}/${d} + ${b}/${d} equal?`, o:[[`${a + b}/${d}`],[`${a + b}/${d * 2}`],[`${a + b + 1}/${d}`]], aid:frac(a, d) + frac(b, d, '#2f8f5b'),
    t:['下面的数一样，只加上面的数。','The bottoms match, so add only the tops.'], w:[`${a} + ${b} = ${a + b}，下面还是 ${d}，所以是 ${a + b}/${d}。`, `${a} + ${b} = ${a + b} and the bottom stays ${d}, so it is ${a + b}/${d}.`], e:['看图，把两条涂了颜色的格子加起来。','Look at the bars and count the colored boxes together.']}; }},
  wall:{lv:6, sk:'面积和周长', make(c) { const w = R(16, 45), h = R(8, 15), p = 2 * (w + h); return {pic:'🏰', q:`${c.zh}有一个长方形的花园，周长是 ${p} 米，长 ${w} 米。面积是多少平方米？`, en:`A rectangle-shaped garden in ${c.en} is ${p} meters all the way around and ${w} meters long. What is its area in square meters?`, num:w * h, art:rect(w, h, w + ' 米', '?'),
    t:['先用周长找到宽：周长的一半，减去长。','Find the width first: half the distance around, minus the length.'], w:[`${p} ÷ 2 = ${p / 2}，${p / 2} − ${w} = ${h}，${w} × ${h} = ${w * h}`, `${p} ÷ 2 = ${p / 2}, ${p / 2} − ${w} = ${h}, ${w} × ${h} = ${w * h}`], e:['先找宽，再用长乘宽。','Find the width, then multiply length by width.']}; }},
  part:{lv:6, sk:'分数乘整数', make(c) { const [n, d] = oneOf([[2,3],[3,4],[2,5],[3,5],[5,6],[3,8]]), u = R(12, 45), all = u * d; return {pic:'🧳', q:`${all} 个游客去${c.zh}，其中 ${n}/${d} 坐飞机。坐飞机的有多少人？`, en:`${all} visitors go to ${c.en}, and ${n}/${d} of them fly. How many fly?`, num:u * n, eq:`${all} ÷ ${d} × ${n}`, aid:frac(n, d),
    t:[`先平均分成 ${d} 份，再拿 ${n} 份。`, `Share equally into ${d} parts, then take ${n}.`], w:[`${all} ÷ ${d} = ${u}，${u} × ${n} = ${u * n}`, `${all} ÷ ${d} = ${u}, then ${u} × ${n} = ${u * n}`], e:[`把 ${all} 分成 ${d} 份，一份是多少？${n} 份呢？`, `Split ${all} into ${d} parts. How much is one part? And ${n} parts?`]}; }},
  shop:{lv:6, sk:'多步应用题', make(c) { const a = R(12, 28), n = R(3, 6), b = R(35, 78), pay = Math.ceil((a * n + b + 5) / 50) * 50; return {pic:'🛍️', q:`在${c.zh}的商店，一张地图 ${a} 元，一个背包 ${b} 元。买 ${n} 张地图和一个背包，付 ${pay} 元，找回多少元？`, en:`In a shop in ${c.en} a map costs ${a} yuan and a backpack ${b}. You buy ${n} maps and one backpack and pay ${pay}. How much do you get back?`, num:pay - a * n - b, eq:`${pay} − ${a} × ${n} − ${b}`,
    t:['先算地图，再加背包，最后用付的钱减。','Maps first, then add the backpack, then take it from what you paid.'], w:[`${a} × ${n} = ${a * n}，${a * n} + ${b} = ${a * n + b}，${pay} − ${a * n + b} = ${pay - a * n - b}`, `${a} × ${n} = ${a * n}, ${a * n} + ${b} = ${a * n + b}, ${pay} − ${a * n + b} = ${pay - a * n - b}`], e:['一共要多少钱？付的钱多了多少？','What is the total? How much extra did you pay?']}; }},
  prime:{lv:6, sk:'质数', make() { const p = oneOf([29,31,37,41,43,47,53,59,61,67]); const bad = [[39,3],[51,3],[57,3],[49,7],[77,7],[63,3],[55,5],[69,3]].sort(() => Math.random() - .5).slice(0, 2); return {pic:'🔢', q:'哪个数是质数？', en:'Which of these is a prime number?', o:[[String(p)], ...bad.map(b => [String(b[0])])],
    t:['质数只能被 1 和它自己整除。试一试除以 3、5、7。','A prime can only be divided by 1 and itself. Try dividing by 3, 5 and 7.'], w:[`${bad[0][0]} = ${bad[0][1]} × ${bad[0][0] / bad[0][1]}，${bad[1][0]} = ${bad[1][1]} × ${bad[1][0] / bad[1][1]}，只有 ${p} 分不开。`, `${bad[0][0]} = ${bad[0][1]} × ${bad[0][0] / bad[0][1]} and ${bad[1][0]} = ${bad[1][1]} × ${bad[1][0] / bad[1][1]}. Only ${p} cannot be split.`], e:['哪个数不能分成几个一样多的组？','Which number cannot be split into equal groups?']}; }},
  /* The cat kitchen (kit): small numbers on purpose, so that the words are what has to be understood */
  kTimes:{kit:1, lv:1, sk:'倍数', make() { const a = R(2, 5), k = R(2, 3); return {pic:'🐟', q:`小猫有 ${a} 条鱼。大猫的鱼是小猫的 ${k} 倍。大猫有几条鱼？`, en:`The kitten has ${a} fish. The big cat has ${k} times as many. How many fish does the big cat have?`, num:a * k, eq:`${a} × ${k}`, art:dots(k, a),
    t:[`一排是小猫的 ${a} 条。${k} 倍就是 ${k} 排。`, `One row is the kitten's ${a}. ${k} times as many means ${k} rows.`], w:[`${k} 倍就是 ${k} 个 ${a}：${a} × ${k} = ${a * k}`, `${k} times as many is ${k} groups of ${a}: ${a} × ${k} = ${a * k}`], e:[`${k} 个 ${a} 是多少？`, `What do ${k} groups of ${a} make?`]}; }},
  kPlates:{kit:1, lv:1, sk:'几个几', make() { const k = R(2, 5), n = R(2, 4); return {pic:'🍽️', q:`桌子上有 ${k} 个盘子，每个盘子里有 ${n} 个饺子。一共有几个饺子？`, en:`There are ${k} plates on the table, with ${n} dumplings on each. How many dumplings in total?`, num:k * n, eq:`${k} × ${n}`, art:dots(k, n),
    t:['一排是一个盘子。一排一排加起来。','One row is one plate. Add up the rows.'], w:[`${Array(k).fill(n).join(' + ')} = ${k * n}，也就是 ${k} × ${n} = ${k * n}`, `${Array(k).fill(n).join(' + ')} = ${k * n}, the same as ${k} × ${n} = ${k * n}`], e:[`${k} 个 ${n} 是多少？`, `What do ${k} groups of ${n} make?`]}; }},
  kMore:{kit:1, lv:2, sk:'比多少', make() { const a = R(4, 12), b = R(2, 6); return {pic:'🍪', q:`小猫做了 ${a} 块饼干。大猫比小猫多做 ${b} 块。大猫做了几块？`, en:`The kitten made ${a} cookies. The big cat made ${b} more than the kitten. How many did the big cat make?`, num:a + b, eq:`${a} + ${b}`, aid:dots(1, a, undefined, b),
    t:[`“多 ${b} 块”是加，不是 ${b} 倍。`, `“${b} more” means add. It does not mean ${b} times.`], w:[`和小猫一样多，再加 ${b}：${a} + ${b} = ${a + b}`, `As many as the kitten, plus ${b}: ${a} + ${b} = ${a + b}`], e:[`先有 ${a} 块，再加 ${b} 块。`, `Start with ${a}, then add ${b}.`]}; }},
  kPeople:{kit:1, lv:2, sk:'倍数', make() { const a = R(2, 6), k = R(2, 4), n = 2; return {pic:'🥚', q:`做 ${n} 个人的面条要 ${a} 个鸡蛋。做 ${n * k} 个人的，要几个鸡蛋？`, en:`Noodles for ${n} people need ${a} eggs. How many eggs for ${n * k} people?`, num:a * k, eq:`${a} × ${k}`, aid:dots(k, a),
    t:[`${n * k} 个人是 ${n} 个人的 ${k} 倍，鸡蛋也要 ${k} 倍。`, `${n * k} people is ${k} times ${n} people, so the eggs are ${k} times too.`], w:[`${n * k} ÷ ${n} = ${k}，${a} × ${k} = ${a * k}`, `${n * k} ÷ ${n} = ${k}, then ${a} × ${k} = ${a * k}`], e:[`每 ${n} 个人要 ${a} 个鸡蛋。有 ${k} 组人。`, `Every ${n} people need ${a} eggs. There are ${k} groups.`]}; }},
  kRatio:{kit:1, lv:3, sk:'倍数', make() { const a = R(2, 6), k = R(2, 5); return {pic:'🐾', q:`大猫有 ${a * k} 条鱼，小猫有 ${a} 条鱼。大猫的鱼是小猫的几倍？`, en:`The big cat has ${a * k} fish and the kitten has ${a}. How many times as many does the big cat have?`, num:k, eq:`${a * k} ÷ ${a}`, aid:dots(k, a),
    t:[`看看 ${a * k} 里面有几个 ${a}。`, `See how many groups of ${a} are in ${a * k}.`], w:[`${a * k} ÷ ${a} = ${k}，所以是 ${k} 倍。`, `${a * k} ÷ ${a} = ${k}, so ${k} times as many.`], e:[`把 ${a * k} 条鱼分一分，每 ${a} 条一排，有几排？`, `Put ${a * k} fish in rows of ${a}. How many rows?`]}; }},
  kClock:{kit:1, lv:3, sk:'时间', make() { const a = R(11, 38), b = R(6, 20), h = R(6, 7); return {pic:'⏰', q:`晚上 ${h} 点 ${a} 分开始煮面，要煮 ${b} 分钟。${h} 点几分煮好？`, en:`The noodles start cooking at ${h}:${a} in the evening and take ${b} minutes. How many minutes past ${h} are they ready?`, num:a + b, eq:`${a} + ${b}`,
    t:[`从 ${a} 分往后数 ${b} 分钟。`, `Count ${b} minutes on from ${a}.`], w:[`${a} + ${b} = ${a + b}，所以是 ${h} 点 ${a + b} 分。`, `${a} + ${b} = ${a + b}, so it is ${h}:${a + b}.`], e:['开始的时间，加上煮的时间。','The starting time plus the cooking time.']}; }},
  kMilk:{kit:1, lv:3, sk:'分数加减', make() { const [n, d] = oneOf([[1,3],[1,5],[2,5],[2,7],[3,7],[3,8]]); return {pic:'🥛', q:`做一个蛋糕要 ${n}/${d} 杯牛奶。做两个一样的蛋糕，要多少杯牛奶？`, en:`One cake needs ${n}/${d} of a cup of milk. How many cups for two of the same cake?`, o:[[`${2 * n}/${d}`],[`${2 * n}/${2 * d}`],[`${n}/${2 * d}`]], aid:frac(n, d) + frac(n, d, '#2f8f5b'),
    t:[`两个 ${n}/${d} 加起来。下面的数不变。`, `Add two lots of ${n}/${d}. The bottom number stays.`], w:[`${n}/${d} + ${n}/${d} = ${2 * n}/${d}`, `${n}/${d} + ${n}/${d} = ${2 * n}/${d}`], e:['看图，把涂了颜色的格子加起来。','Look at the bars and count the colored boxes together.']}; }},
  kBoth:{kit:1, lv:4, sk:'两步应用题', make() { const a = R(4, 12), k = R(2, 4); return {pic:'🥟', q:`小猫包了 ${a} 个饺子，大猫包的是小猫的 ${k} 倍。它们一共包了几个？`, en:`The kitten made ${a} dumplings, and the big cat made ${k} times as many. How many did they make in total?`, num:a + a * k, eq:`${a} × ${k} + ${a}`,
    t:['第一步：大猫包了几个？第二步：加上小猫的。','Step 1: how many did the big cat make? Step 2: add the kitten\'s.'], w:[`${a} × ${k} = ${a * k}，${a * k} + ${a} = ${a + a * k}`, `${a} × ${k} = ${a * k}, then ${a * k} + ${a} = ${a + a * k}`], e:['先乘，再加。','Multiply first, then add.']}; }},
  kBuy:{kit:1, lv:5, sk:'多步应用题', make() { const a = R(6, 15), n = R(3, 5), b = R(12, 28), pay = Math.ceil((a * n + b + 3) / 50) * 50; return {pic:'🛒', q:`一包面条 ${a} 元，一盒鸡蛋 ${b} 元。买 ${n} 包面条和一盒鸡蛋，付 ${pay} 元，找回多少元？`, en:`A pack of noodles costs ${a} yuan and a box of eggs ${b}. You buy ${n} packs and one box and pay ${pay}. How much do you get back?`, num:pay - a * n - b, eq:`${pay} − ${a} × ${n} − ${b}`,
    t:['先算面条，再加鸡蛋，最后用付的钱减。','Noodles first, then add the eggs, then take it from what you paid.'], w:[`${a} × ${n} = ${a * n}，${a * n} + ${b} = ${a * n + b}，${pay} − ${a * n + b} = ${pay - a * n - b}`, `${a} × ${n} = ${a * n}, ${a * n} + ${b} = ${a * n + b}, ${pay} − ${a * n + b} = ${pay - a * n - b}`], e:['一共要付多少？再看找回多少。','How much is it altogether? Then how much comes back?']}; }},
  kFlour:{kit:1, lv:6, sk:'多步应用题', make() { const u = R(6, 15) * 10, n = R(3, 4), m = n + R(2, 5); return {pic:'🍞', q:`做 ${n} 个面包要 ${u * n} 克面粉。做 ${m} 个一样的面包，要多少克面粉？`, en:`${n} loaves of bread need ${u * n} grams of flour. How many grams for ${m} of the same loaves?`, num:u * m, eq:`${u * n} ÷ ${n} × ${m}`,
    t:['先算一个面包要多少克。','First find the grams for one loaf.'], w:[`${u * n} ÷ ${n} = ${u}，${u} × ${m} = ${u * m}`, `${u * n} ÷ ${n} = ${u}, then ${u} × ${m} = ${u * m}`], e:['先除，再乘。','Divide first, then multiply.']}; }}
};

/* ---------- Pinyin for any question, from the table in pinyin.js ---------- */
function pinyin(text) {
  let out = '', i = 0;
  while (i < text.length) {
    let n = 4;
    while (n > 1 && !PINYIN[text.slice(i, i + n)]) n--;
    const w = text.slice(i, i + n), p = PINYIN[w];
    out += p ? ' ' + p + ' ' : w;
    i += n;
  }
  return out.replace(/\s+/g, ' ').replace(/ ([，。？！：、；）”])/g, '$1').replace(/([（“]) /g, '$1').trim();
}

/* ---------- Progress and picking the next question ---------- */
const today = () => new Date().toLocaleDateString('en-CA');
function progress() {
  const p = read(QKEY, null) || {}, fresh = {v: 2, start: 18, vid: 'up', zh: 3, math: 3, probe: {zh: true, math: true}, run: {zh: 0, math: 0}, miss: {zh: 0, math: 0}, seen: {}, again: [], stamps: {}, last: [], knows: {}};
  if (p.v === 2 && p.start !== 18) Object.assign(p, {start: 18, vid: 'up', zh: 3, math: 3, probe: {zh: true, math: true}, run: {zh: 0, math: 0}, miss: {zh: 0, math: 0}});   // once: begin in the middle and check again
  return p.v === 2 ? {...fresh, ...p} : {...fresh, stamps: p.stamps || {}};
}
const lvsOf = sk => Object.values(MATH).filter(m => m.sk === sk && !m.kit).map(m => m.lv);
function steps(p) {   // the hardest level each missed kind of math may have now; kinds with only one level are left out
  if (!p.step) { p.step = {}; for (const r of p.again) { const m = r.key.startsWith('math:') && MATH[r.key.slice(5)]; if (m && !m.kit) stepDown(p, m.sk, m.lv); } }
  return p.step;
}
function stepDown(p, sk, lv) { const below = lvsOf(sk).filter(x => x < lv); if (lvsOf(sk).length > 1) p.step[sk] = Math.min(p.step[sk] || 9, below.length ? Math.max(...below) : lv); }
function stepUp(p, sk, lv) { if (!p.step[sk] || lv < p.step[sk]) return; const above = lvsOf(sk).filter(x => x > lv); if (above.length) p.step[sk] = Math.min(...above); else delete p.step[sk]; }
const clamp = n => Math.min(Math.max(n, 1), TOP);
function fill(c) {   // turn a bank item or a math maker into a question the page can ask
  for (const p of [c.t, c.w, c.e, c.p, ...(c.o || [])]) if (p && p[1]) EN[p[0]] = p[1];
  const words = {...(c.words || {})};
  for (const w in GLOSS) if (c.q.includes(w) && !Object.keys(words).some(k => k.includes(w))) words[w] = pinyin(w) + ' · ' + GLOSS[w];
  return {type: c.num === undefined ? 'choice' : 'num', test: c.sub === 'zh', mute: !!c.m, pic: c.pic, q: c.q, en: c.en, py: pinyin(c.q), words, easy: c.e[0], tip: c.t[0], why: c.w[0], options: c.o && c.o.map(o => o[0]), num: c.num, eq: c.eq, bare: !!c.bare, pictures: !!c.pictures, passage: c.p, art: c.art, aid: c.aid, sub: c.sub, sk: c.sk, lv: c.lv, key: c.key, isReview: !!c.isReview};
}
function borrow(from, take) {   // a bare subtraction where the tens or the ones do not reach, to tell trouble with the sum from trouble with the words
  let a, b; do { a = R(...from); b = R(...take); } while (b % 10 <= a % 10 && b % 100 <= a % 100);
  const big = b > 99 ? b - b % 100 : b - b % 10, small = b - big;
  return {pic:'✏️', q:`算一算：${a} − ${b} 等于多少？`, en:`Work it out: what is ${a} − ${b}?`, num:a - b, eq:`${a} − ${b}`,
    t:['不够减的时候，从前面借 1。也可以分两步减。', 'When there is not enough, borrow 1 from the next place. Or subtract in two steps.'], w:[`分两步减：${a} − ${big} = ${a - big}，${a - big} − ${small} = ${a - b}。`, `In two steps: ${a} − ${big} = ${a - big}, and ${a - big} − ${small} = ${a - b}.`],
    e:[`先减 ${big}，再减 ${small}。`, `Take away ${big} first, then ${small}.`]};
}
function build(key, land) {
  const [sub, id] = key.split(':');
  if (sub === 'math') { const m = MATH[id]; return m && {...m.make(LANDS[land] || LANDS.ja), bare: m.bare, sub, sk: m.sk, lv: m.lv, key}; }
  const b = BANK.find(x => x.id === id);
  return b && {...b, sub, key, p: b.c && PASSAGES[b.c]};
}
function nextQuestion(sub, land, avoid = []) {   // an old miss first, then something new at the current level
  const p = progress(), step = steps(p), fits = k => !avoid.includes(k) && (sub === 'math' || [undefined, land].includes((BANK.find(b => b.id === k.split(':')[1]) || {}).c));
  const due = !p.probe[sub] && p.again.find(r => { const q = r.key.startsWith(sub + ':') && r.day !== today() && fits(r.key) && build(r.key, land); return q && q.lv <= p[sub] + 1 && !(sub === 'math' && q.lv > (step[q.sk] || 9)); });   // it waits until it is within reach
  if (due) return fill({...build(due.key, land), isReview: true});
  const all = sub === 'math' ? Object.keys(MATH).filter(k => MATH[k].any || !!MATH[k].kit === (land === 'kit')).filter(k => MATH[k].kit || MATH[k].lv <= (step[MATH[k].sk] || 9)).map(k => ({key: 'math:' + k, lv: MATH[k].lv, focus: MATH[k].focus, now: !MATH[k].kit && MATH[k].lv === step[MATH[k].sk]})) : BANK.map(b => ({key: 'zh:' + b.id, lv: b.lv, c: b.c, focus: b.focus}));
  const score = x => (x.now ? 2 : x.lv > p[sub] ? 14 : 10) * Math.abs(x.lv - p[sub]) + (p.seen[x.key] || 0) * (sub === 'math' ? 3 : 12) + (p.last.includes(x.key) ? 8 : 0) - (x.c === 'kit' ? 9 : x.c ? 4 : 0) - (x.focus && !p.seen[x.key] ? 8 : 0) + Math.random() * 4 + (run && !run.quest && !p.knows[sub + (sub === 'math' ? MATH[x.key.slice(5)].sk : BANK.find(b => 'zh:' + b.id === x.key).sk)] ? 9 : 0);   // videos prefer what was already shown
  const pool = all.filter(x => fits(x.key));
  // while checking the level, ask exactly at that level
  const best = (pool.length ? pool : all.filter(x => sub === 'math' || !x.c)).map(x => [score(x), x.key]).sort((a, b) => a[0] - b[0])[0][1];
  return fill(build(best, land));
}
// What comes right after a miss depends on the kind of miss.
//   读题: the bare sum was right, so the words were the trouble: a simple story of the same kind, with its picture and plain words.
//   计算: the bare sum was wrong too: an easier one with the sum written out.
//   语文: another question of the same kind, no harder than the last.
function branchFrom(c, a, land, used) {
  if (!c || !c.sub || c.branch || !a || !a.wrong.length) return null;   // one turn each, so that both subjects come up
  const near = (list, want) => list.sort((x, y) => want(x) - want(y))[0];
  if (c.sub === 'zh') {
    const b = near(BANK.filter(x => (!x.c || x.c === land) && !used.includes('zh:' + x.id) && x.lv <= c.lv), x => (x.sk === c.sk ? 0 : 10) + c.lv - x.lv);
    return b ? {...fill(build('zh:' + b.id, land)), branch: '语文', lead: b.sk === c.sk ? '🔀 再来一个一样的，你会更熟。' : '🔀 换一个容易一点的。'} : null;
  }
  const why = a.eq === '会' ? '读题' : '计算', all = Object.keys(MATH).filter(k => MATH[k].any || !!MATH[k].kit === (land === 'kit'));
  const k = why === '读题' ? near(all.filter(k => MATH[k].sk === c.sk), k => MATH[k].lv) : near(all.filter(k => MATH[k].lv <= Math.max(c.lv - 1, 1)), k => c.lv - MATH[k].lv + (MATH[k].sk.slice(-2) === c.sk.slice(-2) ? 0 : .5));
  return k ? {...fill(build('math:' + k, land)), branch: why, lead: why === '读题' ? '🔀 你会算！这次我们慢慢读题。' : '🔀 我们先练一个容易的，看着算式做。'} : null;
}
function settle(c, a) {   // called once, when a question is over: move the level and remember misses
  if (!c.sub || a.settled) return;
  a.settled = true;
  const p = progress(), clean = a.result === 'right' && a.tries === 1, alone = clean && (c.sub === 'math' ? a.help < 3 : !a.auto && a.help < 1);
  const words = c.sub === 'math' && (a.eq === '会' || !a.tries);   // the words were the trouble, or nothing was tried: that says nothing about the math
  p.seen[c.key] = (p.seen[c.key] || 0) + 1;
  p.last = [c.key, ...p.last.filter(k => k !== c.key)].slice(0, 6);
  if (c.sub === 'math' && c.key && MATH[c.key.slice(5)] && !MATH[c.key.slice(5)].kit) { steps(p); if (clean) stepUp(p, c.sk, c.lv); else if (!words) stepDown(p, c.sk, c.lv); }
  const old = p.again.find(r => r.key === c.key);
  if (!clean) {
    delete p.knows[c.sub + c.sk];   // show how again next time
    if (!words) p.miss[c.sub]++;
    if (!words) p[c.sub] = clamp(p[c.sub] - (p.miss[c.sub] > 1 ? 2 : 1)), p.run[c.sub] = 0, p.probe[c.sub] = false;   // a second miss in a row drops two levels
    if (old) old.day = today(); else p.again.push({key: c.key, day: today()});
    p.again = p.again.slice(-40);
  } else {
    if (old && old.day !== today()) p.again = p.again.filter(r => r !== old);   // right again on a later day: learned
    p.miss[c.sub] = 0; if (alone) p.knows[c.sub + c.sk] = 1;
    const quick = a.secs < (c.passage ? 60 : 30);
    if (alone && c.lv >= p[c.sub] && (++p.run[c.sub] >= 2 || quick || p.probe[c.sub])) {   // right at this level: go up; quick and right while checking: skip one
      if (p[c.sub] === TOP) p.probe[c.sub] = false;
      p[c.sub] = clamp(Math.max(p[c.sub], c.lv) + (p.probe[c.sub] && quick && p[c.sub] < 4 ? 2 : 1)); p.run[c.sub] = 0;
    }
  }
  keep(QKEY, p);
  if (run && run.quest) questSettled(clean);
}

/* ---------- The quest screen ---------- */
// A short visit: one Chinese question, one math question, and a third only when nothing new had to be shown.
function plan() { const p = progress(); return ['zh', 'math', p.probe.zh || p.probe.math ? 'math' : ['talk', 'zh', 'math'][(p.visits || 0) % 3]]; }
function openQuest(k) {
  closeVideo();
  const L = place(k);
  const me = run = {quest: k, video: {id: 'quest-' + k, title: (k === 'habit' ? '习惯复习：' : '环球任务：') + L.zh}, cues: [], plan: k === 'habit' ? habitPlan() : plan(), done: new Set(), stars: new Set(), asking: -1, i: -1, streak: 0, best: 0, keys: [], watched: 0, timer: 0,
    player: {pauseVideo() {}, playVideo: () => questNext(), getDuration: () => 0, destroy() {}}, record: null};
  me.cues = me.plan.map(() => ({at: 0}));
  me.record = newRecord(me.video);
  me.touched = Date.now();
  me.timer = setInterval(() => { if (!document.hidden && Date.now() - me.touched < 120000) me.watched++; }, 1000);
  show('watch', SPOTS[k] ? L.zh : '环球任务');
  drawPath(); drawLike(); drawCard('calm');
  EN[L.zh] = L.en;
  const hello = k === 'habit' ? '先复习今天的好习惯！' : `欢迎来到${L.zh}！`;
  panel(false, el('h2', {textContent: hello}), el('p', {className: 'mut', textContent: `${pinyin(L.zh)} · ${L.en}`}), el('div', {className: 'pair'}, ...replay(L.zh, L.en)),
    el('p', {style: 'margin-top:14px', textContent: k === 'habit' ? '三个小问题，做完就可以看视频。' : '我先做给你看，然后你来试一试。做完两三题，就看视频！'}), el('div', {className: 'row'}, el('button', {type: 'button', className: 'go', textContent: '出发！', onclick: questNext})));
  speak(hello);
}
function drawCard(mood) {
  if (run.game) { drawGame(); return; }
  const me = run, L = place(me.quest), n = me.stars.size;
  const facts = L.facts || [['首都 Capital', L.cap.join(' ')], ['人口 People', `大约 ${L.pop[0]}（${L.pop[1]}）`], ['面积 Area', `${L.area} 平方公里`], ['最高点 Highest point', `${L.hi[0]}，${L.hi[2]} 米`]];
  const box = el('div', {className: 'post'});
  box.append(el('div', {className: 'face', innerHTML: ball(me.quest, mood)}), el('h2', {textContent: `${L.zh} ${L.en}`}),
    el('p', {className: 'streak', textContent: me.streak > 1 ? `🔥 连对 ${me.streak} 题` : ' '}),
    el('ul', {}, ...facts.map(([a, b], i) => el('li', {className: n > i || me.over ? '' : 'shut'}, el('small', {textContent: a}), n > i || me.over ? b : '🔒 答对题就打开'))));
  $('screen').classList.add('quest'); $('screen').replaceChildren(box);
}
function questNext() {
  if (run && run.game) { gameNext(); return; }
  const me = run;
  if (!me || !me.quest) return;
  me.touched = Date.now();
  const turn = !me.dared && me.i >= 0 && me.i < 2 && branchFrom(me.cues[me.i], me.record.answers[me.record.answers.length - 1], me.quest, me.keys);
  if (turn) { me.plan.splice(me.i + 1, 0, turn); me.cues.splice(me.i + 1, 0, {at: 0}); me.plan.length = me.cues.length = Math.min(me.cues.length, 3); }   // still three questions at most
  else if (me.i === 1 && me.demos && !me.dared) { me.plan.length = me.cues.length = 2; }   // two are enough when they came with demonstrations
  if (++me.i >= me.cues.length) { questEnd(); return; }
  const want = me.plan[me.i];
  let c;
  if (want.branch || want.dare || want.habit) c = want;
  else if (want === 'talk') c = talkCue(me.quest);
  else c = nextQuestion(want, me.quest, me.keys);
  if (c.key) me.keys.push(c.key);
  c.at = me.watched;
  me.cues[me.i] = c;
  drawCard('think');
  if (c.sub && !c.branch && !progress().knows[c.sub + c.sk]) demo(c, () => ask(me.i)); else ask(me.i);
}
/* ---------- The daily habit review ---------- */
const HABIT = 'watch-together-habit';   // {n: reviews finished, day: the last one}
function habitPlan() {   // the same habits every day, asked in another way each day
  const n = read(HABIT, {}).n || 0;
  return HABITS.map((h, k) => {
    const [pic, q, en, o, w, wEn] = h.ask[(n + k) % h.ask.length];
    const c = fill({pic, q, en, o, w: [w, wEn], sub: '', sk: '好习惯', t: ['想一想：这样做，身体会舒服吗？', 'Think: does this feel good for your body?'], e: ['对身体好、每天都可以做的事，就是好习惯。', 'Something that is good for you and can be done every day is a good habit.']});
    return {...c, pics: o === GOOD ? ['👍', '👎'] : o === BAD ? ['👎', '👍'] : undefined, habit: true};
  });
}
function habitEnd() {
  const me = run, h = read(HABIT, {});
  me.asking = -1; me.i = me.cues.length; me.record.ended = true; me.over = true;
  keep(HABIT, {n: (h.n || 0) + (h.day === today() ? 0 : 1), day: today()});   // again on the same day: the same questions
  record(me); drawPath(); drawCard('happy');
  const say = '今天的好习惯复习好了！';
  panel(false, el('h2', {textContent: '🌱 ' + say}), el('p', {textContent: '今天选一个，真的做一做。'}), el('div', {className: 'row'}, el('button', {type: 'button', className: 'go', textContent: '🎬 去看视频', onclick: () => { goHome(); newsFirst(); }})));
  speak(say + '今天选一个，真的做一做。');
}
function habitDue() { return read(HABIT, {}).day !== today(); }
function talkCue(k) {
  if (k === 'kit') return kitchenTalk();
  const L = LANDS[k], hard = progress().zh >= 3;
  for (const i of L.ideas) EN[i[2]] = i[3];
  const q = hard ? `用“不但……而且……”介绍${L.zh}。` : `听一听，再说一说：我想去${L.zh}看一看。`;
  const c = fill({sub: '', q, en: hard ? `Tell me about ${L.en}, using “not only… but also…”.` : `Listen, then say: I want to go and see ${L.en}.`, pic: '🎤', num: 0, t: [`可以这样说：${L.zh}不但……，而且……`, `You could say: ${L.en} not only…, but also…`], w: ['说得越多，中文就越好。', 'The more you speak, the better your Chinese gets.'], e: [`说两件${L.zh}的事。`, `Say two things about ${L.en}.`]});
  return {...c, type: 'talk', ideas: L.ideas.map(i => i.slice(0, 3))};
}
function kitchenTalk() {   // in turn: how to make something, and telling a joke so that others follow it
  const joke = (progress().visits || 0) % 2, ideas = SPOTS.kit[joke ? 'joke' : 'recipe'];
  for (const i of ideas) EN[i[2]] = i[3];
  const c = fill(joke ? {q: '给家人讲一个笑话：先问问题，停一停，再说答案。', en: 'Tell your family a joke: ask the question, wait a moment, then say the answer.', pic: '😹', t: ['慢慢说。问完以后，等他们猜一猜。', 'Speak slowly. After the question, let them guess.'], w: ['停一停再说答案，大家更容易听懂。', 'A pause before the answer makes it easier to follow.'], e: ['点一点下面的图，听一个笑话，再讲给家人听。', 'Tap a picture below to hear a joke, then tell it to your family.'], num: 0, sub: ''}
    : {q: '你会做什么吃的？用“先……，然后……，最后……”说一说。', en: 'What can you make to eat? Tell how with “first…, then…, at last…”.', pic: '👩‍🍳', t: ['可以这样说：先……，然后……，最后……', 'You could say: first…, then…, at last…'], w: ['说清楚顺序，别人就能跟着做。', 'When the order is clear, others can follow it.'], e: ['第一步做什么？第二步呢？', 'What is the first step? And the second?'], num: 0, sub: ''});
  return {...c, type: 'talk', ideas: ideas.map(i => i.slice(0, 3))};
}
function questSettled(clean) {
  const me = run;
  me.touched = Date.now();
  me.streak = clean ? me.streak + 1 : 0;
  me.best = Math.max(me.best, me.streak);
  drawCard(clean ? 'happy' : 'think');
}
function challenge() {   // one more, a level up, only if the child asks for it
  const me = run, p = progress(), sub = p.math <= p.zh ? 'math' : 'zh', kit = me.quest === 'kit', want = Math.min(p[sub] + 1, TOP);
  const pool = sub === 'math' ? Object.keys(MATH).filter(k => !!MATH[k].kit === kit).map(k => ['math:' + k, MATH[k].lv]) : BANK.filter(b => !b.c || b.c === me.quest).map(b => ['zh:' + b.id, b.lv]);
  const fresh = pool.filter(x => !me.keys.includes(x[0])), key = shuffle(fresh).sort((a, b) => Math.abs(a[1] - want) - Math.abs(b[1] - want))[0][0];
  me.over = false; me.dared = true; me.i = me.cues.length - 1;
  me.plan.push({...fill(build(key, me.quest)), dare: true}); me.cues.push({at: 0});
  questNext();
}
function questEnd() {
  if (run.quest === 'habit') { habitEnd(); return; }
  const me = run, L = place(me.quest), p = progress(), got = me.stars.size;
  me.asking = -1; me.i = me.cues.length; me.record.ended = true;
  me.over = true;
  p.stamps[me.quest] = Math.max(p.stamps[me.quest] || 0, got); if (!me.dared) p.visits = (p.visits || 0) + 1; p.done = today(); keep(QKEY, p);
  record(me); drawPath(); drawCard('happy');
  const say = `任务完成！你拿到了${L.zh}的印章！`, gift = nextReward();
  panel(false, el('h2', {textContent: '🎉 ' + say}), el('p', {textContent: '现在是奖励时间。'}),
    el('div', {className: 'row'}, el('button', {type: 'button', className: 'go', textContent: '🎬 看奖励视频', onclick: () => { const q = progress(); q.gifts = (q.gifts || 0) + 1; keep(QKEY, q); openVideo(gift); }}), ...(me.dared || !me.record.answers.every(a => a.tries === 1) ? [] : [el('button', {type: 'button', textContent: '💪 挑战一道难的', onclick: challenge})]), el('button', {type: 'button', textContent: '今天到这里', onclick: goHome})));
  speak(say);
}
function nextReward() {   // approved rewards and videos a parent added on this device, in turn; until there are any, the next short piece of the film
  const all = [...REWARDS, ...saved().map(v => ({id: v.id, title: v.title}))], n = progress().gifts || 0;
  const v = all.length ? all[n % all.length] : {id: VIDEOS[0].id, title: VIDEOS[0].title, start: n % 5 * 120, end: n % 5 * 120 + 120};
  return {...v, reward: true, cues: []};
}
let allLands = false;
function questShelf() {   // three to choose from, so there is no long list to finish
  const p = progress(), keys = Object.keys(LANDS), at = (p.visits || 0) * 2 % keys.length;
  $('task').textContent = p.done === today() ? '✅ 今天的任务完成了！想玩可以再选一个。' : '今天的任务：选一个地方，答两三题，就看视频。';
  $('more').textContent = allLands ? '少一点' : '更多国家';
  const places = ['kit', ...(allLands ? keys : [0, 1].map(i => keys[(at + i) % keys.length]))].map(k => el('button', {type: 'button', className: 'land', onclick: () => openQuest(k)},
    el('span', {innerHTML: ball(k, p.stamps[k] ? 'happy' : 'calm')}), el('b', {textContent: place(k).zh}), el('small', {textContent: p.stamps[k] ? '✅ 去过了' : place(k).en})));
  return [places[0], ...gameShelf(), ...places.slice(1)];
}

/* ---------- Short tricks ---------- */
// After about every second question that has one: check the last digit, estimate, go back with the opposite sum, rule out what cannot be.
const TRICK = 'watch-together-trick';
function trickOf(c, n) {
  if (c.trick) return c.trick;
  const m = c.eq && c.eq.match(/^(\d+) ([×+−÷]) (\d+)$/), a = m && +m[1], b = m && +m[3];
  if (m && m[2] === '×' && a > 10) {
    const near = Math.round(a / 10) * 10, x = a % 10, y = b % 10;
    if (n % 2 && near !== a && b < 10) return [`先估一估：${a} 接近 ${near}，${near} × ${b} = ${near * b}，所以答案比 ${near * b} ${a < near ? '小' : '大'}一点。`, `Estimate first: ${a} is close to ${near}, and ${near} × ${b} = ${near * b}. So the answer is a bit ${a < near ? 'less' : 'more'} than ${near * b}.`];
    return [`只看末尾：${x} × ${y} = ${x * y}，所以答案的末尾一定是 ${x * y % 10}。`, `Look at the last digits: ${x} × ${y} = ${x * y}, so the answer must end in ${x * y % 10}.`];
  }
  if (m && m[2] === '+' && a + b > 30) return [`只看末尾：${a % 10} + ${b % 10} = ${a % 10 + b % 10}，所以答案的末尾一定是 ${(a + b) % 10}。`, `Look at the last digits: ${a % 10} + ${b % 10} = ${a % 10 + b % 10}, so the answer must end in ${(a + b) % 10}.`];
  if (m && m[2] === '−' && a > 20) return [`减完可以加回去检查：${a - b} + ${b} = ${a}。`, `After subtracting, add back to check: ${a - b} + ${b} = ${a}.`];
  if (m && m[2] === '÷') return [`除完可以用乘法检查：${a / b} × ${b} = ${a}。`, `After dividing, multiply to check: ${a / b} × ${b} = ${a}.`];
  if (c.type === 'choice' && c.q.includes('（　）')) return ['把每个词都放进句子里读一读，再选意思最通顺的。', 'Read the sentence with each word in the blank, then choose the one that makes the most sense.'];
  if (c.type === 'choice' && c.sub === 'math') return ['先去掉一定不对的，再从剩下的里面选。', 'First rule out what cannot be right, then choose from what is left.'];
  return null;
}
const IDEA = 'watch-together-ideas';   // {seen: {id: times}, kinds: {kind: [shown, liked]}, last: kind}
const ideaLog = () => ({seen: {}, kinds: {}, last: '', ...read(IDEA, {})});
function ideaFor(c, again) {   // the next small idea: a trick for this very sum, or something of another kind that was not seen yet
  const n = read(TRICK, 0);
  if (!again) { keep(TRICK, n + 1); if (n % 2 && !c.trick) return null; }
  const log = ideaLog(), sum = !again && trickOf(c, n >> 1);
  if (sum && (c.trick || (c.eq && log.last !== '数字' && log.last !== '算式'))) return noted(log, {kind: '算式', id: '', zh: sum[0], en: sum[1]});
  // every kind keeps coming; the ones that held attention come more often
  const kinds = Object.keys(IDEAS).filter(k => k !== log.last && !(k === '数字' && log.last === '算式'));
  const like = k => { const [shown, liked] = log.kinds[k] || [0, 0]; return (liked + 1) / (shown + 2); };
  let x = Math.random() * kinds.reduce((s, k) => s + like(k), 0), kind = kinds[0];
  for (const k of kinds) { x -= like(k); if (x <= 0) { kind = k; break; } }
  const least = Math.min(...IDEAS[kind].map(i => log.seen[i[0]] || 0)), [id, zh, en, answer, answerEn] = oneOf(IDEAS[kind].filter(i => (log.seen[i[0]] || 0) === least));
  return noted(log, {kind, id, zh, en, answer, answerEn});
}
function noted(log, t) {
  if (t.id) log.seen[t.id] = (log.seen[t.id] || 0) + 1;
  log.kinds[t.kind] = log.kinds[t.kind] || [0, 0]; log.kinds[t.kind][0]++; log.last = t.kind;
  keep(IDEA, log); return t;
}
function ideaLiked(kind) { const log = ideaLog(); if (log.kinds[kind]) { log.kinds[kind][1]++; keep(IDEA, log); } }

/* ---------- Typing a number ---------- */
function another(c) {   // the same kind of math question with other numbers
  const id = c.key.split(':')[1], land = run && run.quest || 'jo';
  let x, n = 0;
  do x = MATH[id].make(LANDS[land] || LANDS.ja); while (x.q === c.q && n++ < 20);
  for (const p of [[x.q, x.en], x.t, x.w]) EN[p[0]] = p[1];
  return x;
}
const figure = x => x.art || x.aid ? [el('div', {innerHTML: x.art || x.aid})] : [];
function example(c) {   // one worked out, all at once
  if (c.sub === 'zh') { const [pic, a, aEn, b, bEn] = DEMOS[c.sk]; EN[a] = aEn; EN[b] = bEn; return el('div', {className: 'hint'}, el('b', {textContent: pic + ' 看一个例子 Example'}), line(a), line(b)); }
  const x = another(c);
  return el('div', {className: 'hint'}, el('b', {textContent: '看一个例子 Example'}), line(x.q), ...figure(x), line(x.w[0]));
}
function demo(c, then) {   // show how, one step at a time and read aloud; in math then do one together
  run.demos = true;
  const me = run, steps = [], box = el('div', {className: 'demo'});
  if (c.sub === 'zh') {
    const [pic, a, aEn, b, bEn] = DEMOS[c.sk]; EN[a] = aEn; EN[b] = bEn;
    steps.push([a, el('div', {className: 'q'}, el('span', {className: 'qpic', ariaHidden: 'true', textContent: pic}), line(a))], [b, line(b)]);
  } else {
    const x = another(c);
    steps.push([x.q, el('div', {}, line(x.q), ...figure(x))], [x.t[0], line(x.t[0])]);
    if (x.eq) steps.push([x.eq, el('p', {className: 'eq', textContent: x.eq})]);
    steps.push([x.w[0], el('div', {}, line(x.w[0]), el('p', {className: 'eq', textContent: '✅ ' + (x.num ?? x.o[0][0])}))]);
  }
  let i = 0;
  const next = el('button', {type: 'button', className: 'go', onclick: () => {
    me.touched = Date.now();
    if (i < steps.length) { const [text, node] = steps[i++]; box.append(node); speak(text, .7); if (c.sub === 'math' && EN[text]) sayEn(EN[text], true); next.textContent = i < steps.length ? '下一步' : c.sub === 'math' ? '我们一起做' : '我来试一试'; next.scrollIntoView({block: 'nearest'}); }
    else if (c.sub === 'math') together(c, then); else { me.shown = true; then(); }
  }});
  panel(false, el('h2', {textContent: '👀 看我做'}), el('p', {className: 'mut', textContent: 'Watch first. 先看，不用答。'}), box, el('div', {className: 'row'}, next));
  next.click();
}
function together(c, then) {   // help is already open, and nothing is counted
  const me = run, x = another(c), fb = el('p', {className: 'fb'}), after = el('div');
  let tries = 0;
  const go = el('button', {type: 'button', className: 'go', textContent: '我自己来', hidden: true, onclick: () => { me.shown = true; then(); }});
  const right = () => { fb.textContent = '对了！我们一起做到了。'; me.joint = tries ? '多试才对' : '对'; after.replaceChildren(line(x.w[0])); go.hidden = false; go.focus(); speak('对了！我们一起做到了。'); };
  const wrong = () => { tries++; me.touched = Date.now(); fb.textContent = '没关系，看一看这里。'; after.replaceChildren(line(tries > 1 ? x.w[0] : x.t[0])); speak('没关系。' + (tries > 1 ? x.w[0] : x.t[0])); if (tries > 1) { me.joint = '没做出来'; go.hidden = false; } };
  const input = x.num !== undefined ? keypad(n => { if (n === x.num) { right(); return true; } wrong(); return false; })
    : el('div', {className: 'opts plain'}, ...shuffle(x.o.map(o => o[0])).map(o => { const b = el('button', {type: 'button', className: 'pick', textContent: o, onclick: () => { if (o === x.o[0][0]) { b.classList.add('right'); b.parentNode.querySelectorAll('button').forEach(y => { y.disabled = true; }); right(); } else { b.disabled = true; wrong(); } }}); return b; }));
  me.joint = '';
  panel(false, el('h2', {textContent: '🤝 一起做'}), line(x.q), ...figure(x), el('div', {className: 'hint'}, line(x.t[0])), ...(x.eq ? [el('p', {className: 'eq', textContent: x.eq + ' = ?'})] : []), input, fb, after, el('div', {className: 'row'}, go));
  speak('我们一起做。' + x.q + x.t[0], .7); sayEn(`${x.en} ${x.t[1]}`, true); if (x.num !== undefined) sayEn('Press the numbers. Then press OK.', true);
}
function keypad(done) {
  let v = '';
  const out = el('output', {className: 'typed', textContent: '?'});
  const put = d => { if (d === '⌫') v = v.slice(0, -1); else if (v.length < 8) v = (v + d).replace(/^0(?=\d)/, ''); out.textContent = v || '?'; step(); };
  const tell = el('p', {className: 'how', textContent: '① 按数字'});
  const step = () => { pad.classList.toggle('ready', !!v); tell.textContent = v ? '② 按“确定”' : '① 按数字'; };
  const ok = el('button', {type: 'button', className: 'go', textContent: '确定', onclick: () => { if (v) { const n = v; v = ''; if (done(+n) !== false) { out.textContent = n; pad.querySelectorAll('button').forEach(b => { b.disabled = true; }); tell.remove(); } else out.textContent = '?'; step(); } }});
  const pad = el('div', {className: 'pad'}, tell, out, ...'1234567890'.split('').concat('⌫').map(d => el('button', {type: 'button', textContent: d, ariaLabel: d === '⌫' ? '删掉一个数字' : d, onclick: () => put(d)})), ok);
  pad.say = n => { v = String(n).slice(0, 8); ok.onclick(); };
  pad.tabIndex = -1;
  pad.onkeydown = e => { if (/^\d$/.test(e.key)) put(e.key); else if (e.key === 'Backspace') put('⌫'); else if (e.key === 'Enter' && e.target === pad) ok.click(); else return; e.preventDefault(); };
  return pad;
}

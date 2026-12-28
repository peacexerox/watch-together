/* Answers given by speaking. Off until a parent turns it on for this device (Parents page).
   The browser's own speech recognition turns the sound into words; this page never keeps or sends the sound.
   Safari on some iPad versions goes deaf after a video or a spoken line, so each try starts right after a very short spoken line,
   is never cut off, and when nothing is heard the keyboard's own microphone takes over. */
const VOICE = 'watch-together-voice';   // {on, deaf: tries in a row that heard nothing}
const Hearing = window.SpeechRecognition || window.webkitSpeechRecognition;
const voiceOn = () => read(VOICE, {}).on === true;
const zhOnly = s => (s.match(/[一-鿿]/g) || []);
let hearingTry = 0;

function hear(live, done) {   // one try; done(text) once, with '' when nothing was heard, or done('', why) when it is not allowed
  const mine = ++hearingTry;
  let text = '', over = false, quiet = 0, started = false;
  const end = why => { if (over) return; over = true; clearTimeout(quiet); if (mine === hearingTry) done(text.trim(), why); };
  const begin = () => {
    if (started || over || mine !== hearingTry) return;
    started = true;
    const r = new Hearing();
    r.lang = 'zh-CN'; r.interimResults = true; r.continuous = false;
    r.onresult = e => { text = [...e.results].map(x => x[0].transcript).join(''); if (over || mine !== hearingTry) return; live(text); clearTimeout(quiet); quiet = setTimeout(end, 2500); };   // the final result does not always come
    r.onerror = e => { if (/not-allowed|service/.test(e.error)) end('blocked'); else end(); };
    r.onend = () => end();
    try { r.start(); } catch { end(); return; }
    quiet = setTimeout(end, 10000);
  };
  hush();
  if (synth) { const u = new SpeechSynthesisUtterance('请说'); u.lang = 'zh-CN'; u.onend = begin; u.onerror = begin; synth.speak(u); }
  setTimeout(begin, synth ? 1800 : 0);
}

function speakBox(said) {   // the microphone button, what was heard, and the keyboard as another way; said(text) after each try
  const heard = el('p', {className: 'heard', hidden: true}), tell = el('p', {className: 'how'});
  const area = el('textarea', {rows: 2, lang: 'zh-CN', ariaLabel: '说的话', autocapitalize: 'off'});
  const typed = el('div', {className: 'typing', hidden: true}, el('p', {className: 'how', textContent: '点白框，按键盘上的 🎤，说完按“好了”。'}), area, el('button', {type: 'button', className: 'go', textContent: '好了', onclick: () => { const t = area.value.trim(); if (t) { area.value = ''; area.blur(); show(t); said(t); } }}));
  const show = t => { heard.hidden = !t; heard.textContent = t ? `“${t}”` : ''; };
  const other = () => { typed.hidden = false; keys.hidden = true; };
  const keys = el('button', {type: 'button', textContent: '⌨️ 用键盘说', onclick: () => { hush(); other(); area.focus(); }});
  const mic = el('button', {type: 'button', className: 'mic go', textContent: '🎤 按一下，说中文', onclick: () => {
    mic.disabled = true; mic.classList.add('on'); show(''); tell.textContent = '👂 我在听……说完停一停。';
    hear(t => { if (box.isConnected) show(t); }, (t, why) => {
      if (!box.isConnected) return;
      mic.disabled = false; mic.classList.remove('on');
      const v = read(VOICE, {}); keep(VOICE, {...v, deaf: t ? 0 : (v.deaf || 0) + 1});
      if (t) { tell.textContent = ''; show(t); said(t); return; }
      tell.textContent = why === 'blocked' ? '麦克风没有打开。请大人看一看，或者用键盘说。' : '没听见。再说一次，或者用键盘说。';
      other();
    });
  }});
  const box = el('div', {className: 'speak'}, el('div', {className: 'row'}, ...(Hearing ? [mic] : []), keys), tell, heard, typed);
  if (!Hearing || (read(VOICE, {}).deaf || 0) >= 3) other();
  box.stop = () => { mic.remove(); keys.remove(); typed.remove(); tell.remove(); hearingTry++; };
  return box;
}

/* What was said, against the answer */
function zhNumber(s) {   // 三百四十 → 340
  const D = {零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9}, U = {十: 10, 百: 100, 千: 1000};
  if (!/[十百千万]/.test(s)) return +[...s].map(c => D[c]).join('');
  let all = 0, part = 0, n = 0, unit = 1, zero = false;
  for (const c of s) {
    if (c in D) { n = D[c]; zero = zero || !n; }
    else if (c === '万') { all += (part + n) * 10000; part = n = 0; unit = 10000; zero = false; }
    else { part += (n || 1) * U[c]; n = 0; unit = U[c]; zero = false; }
  }
  return all + part + (n && unit > 10 && !zero ? n * unit / 10 : n);   // 三百四 is 340
}
function lastNumber(text) {
  const all = text.replace(/(\d)[,，\s](?=\d{3})/g, '$1').match(/\d+|[零〇一二两三四五六七八九十百千万]+/g);
  if (!all) return null;
  const x = all[all.length - 1];
  return /\d/.test(x) ? +x : zhNumber(x);
}
function near(text, want) {   // how much of an answer was said, 0 to 1
  const chars = [...new Set(zhOnly(want).filter(c => !'的了是在去来着很也都'.includes(c)))];
  return chars.length ? chars.filter(c => text.includes(c)).length / chars.length : 0;
}
function saidWhich(text, options) {   // the choice that was said: 0 is the right one, -1 when it is not clear
  const s = options.map(o => near(text, o)), best = Math.max(...s), at = s.indexOf(best);
  return best >= .5 && s.filter(x => x === best).length === 1 ? at : -1;
}
function speakable(c) {   // can the answer be said without seeing the choices?
  return c.type === 'choice' && !c.mute && !c.pictures && !/哪个字|哪个词|哪一?句|哪个成语|哪件事|哪个有|哪个是|换成|意思一样|最合适|（　）/.test(c.q)
    && c.options.every(o => !/[\da-zA-Z]|分之/.test(o)) && zhOnly(c.options[0]).length <= 12;
}
function wordsWanted(q) {   // the words a question wants used: 先……，然后…… → 先, 然后
  const m = q.match(/“([^”]*……[^”]*)”/);
  return m ? m[1].split(/[…，、]+/).filter(Boolean) : [];
}

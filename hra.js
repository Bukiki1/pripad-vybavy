/* PRŮBĚH HRY */
const FLOW = [{k: 'cover'}, {k: 'intro', c: -1}, {k: 'task', c: -1}, ...CAMPS.flatMap((_, c) => [{k: 'intro', c}, {k: 'task', c}, {k: 'clue', c}]), {k: 'top'}, {k: 'glove'}, {k: 'word'}, {k: 'stop'}, {k: 'ticket'}, {k: 'end'}];
const KEY = 'pripad-vybavy-2', fresh = () => ({f: 0, t: 0, out: [], g: {}, free: 1, kiss: 0, t0: 0, t1: 0});
let S = fresh(), solved = false;
const save = () => {try {localStorage.setItem(KEY, JSON.stringify(S))} catch (e) {}};
const F = () => FLOW[S.f], tasks = () => F().c < 0 ? BASE : CAMPS[F().c].tasks, task = () => F().k === 'task' ? tasks()[S.t] : null;
const got = () => {const f = F(); return f.k === 'cover' || f.c < 0 ? 0 : f.c === undefined ? 5 : f.k === 'clue' ? f.c + 1 : f.c};

/* oblečení ve třetím táboře */
const WEAR = [
 `<path d="M38 8Q50 18 62 8L68 40Q62 50 66 58Q84 94 90 116H10Q16 94 34 58Q38 50 32 40Z" fill="#113f4b"/><path d="M50 58Q58 90 62 116H90Q84 94 66 58Z" fill="#0b2a33"/><path d="M34 52H66V59H34Z" fill="${R}"/>`,
 `<path d="M22 36Q22 6 50 6T78 36Z" fill="${R}"/><path d="M34 14Q32 24 33 34M50 8V34M66 14Q68 24 67 34" stroke="${RD}" stroke-width="4"/><path d="M18 36H82V43H18Z" fill="${RD}"/><path d="M22 64H78V76H22Z" fill="#1c7f92"/><path d="M36 76Q22 110 46 110Q50 96 44 76M64 76Q78 110 54 110Q50 96 56 76" fill="none" stroke="#1c7f92" stroke-width="7"/><circle cx="50" cy="82" r="8" fill="none" stroke="${CD}" stroke-width="5"/>`,
 `<path d="M36 8H64L82 20 88 62H76L70 38 69 116H53L50 72 47 116H31L30 38 24 62H12L18 20Z" fill="${CD}"/><path d="M50 8V56" stroke="#3d8390" stroke-width="4"/><path d="M18 20L12 62H24L30 38ZM82 20L88 62H76L70 38Z" fill="#3d8390"/>`,
 `<path d="M36 8Q50 20 64 8L84 18 92 56H76L71 40V66L72 116H53L50 80 47 116H28L29 66V40L24 56H8L16 18Z" fill="#7fc0c4"/><path d="M36 8L50 26 64 8" fill="none" stroke="#fff" stroke-width="5"/><path d="M28 66H72" stroke="#fff" stroke-width="3"/>${[[40,40],[60,46],[22,30],[78,30],[38,84],[62,90],[38,104],[50,58]].map(c => `<path d="M${c[0]} ${c[1]-5}l1.600 3.400 3.700.4-2.800 2.500.8 3.700-3.300-1.900-3.300 1.900.8-3.700-2.800-2.500 3.700-.4z" fill="#fff"/>`).join('')}`];
const GLOVE = `<svg viewBox="0 0 220 270" role="img" aria-label="Horolezecká rukavice"><path d="M60 128L46 52Q44 34 58 32T76 46L86 104 84 28Q84 10 100 10T116 28L118 104 128 34Q131 18 146 21T158 40L150 110 164 66Q170 52 183 57T191 76L172 168Q168 200 158 214H72Q62 196 48 178L16 146Q4 132 16 122T42 126Z" fill="${C}"/><path d="M118 104L128 34Q131 18 146 21T158 40L150 110 164 66Q170 52 183 57T191 76L172 168Q168 200 158 214H116Z" fill="${CD}"/><path d="M50 56L73 50M86 34H114M128 42L156 46M163 74L189 82" stroke="${R}" stroke-width="5"/><path d="M78 128H148L142 172Q112 186 84 172Z" fill="${R}"/><path d="M96 158L108 140 114 149 120 142 132 158Z" fill="#fff"/><path d="M68 210H162L168 258Q116 270 62 258Z" fill="#8fbcc3"/><path d="M84 214L82 260M102 214L101 263M120 214V263M138 214L140 262M154 214L157 259" stroke="#5f99a4" stroke-width="4"/></svg>`;

/* ---------- obrazovky ---------- */
const NEXT = (t, id = 'next') => `<button class="go" id="${id}">${t}</button>`;
const jokerText = () => S.free ? 'Použít žolíka (1 zdarma)' : 'Nápověda za pusu';
const joker = () => `<button class="joker" id="hint">${jokerText()}</button>`;
const quizHtml = t => `${t.photo ? `<figure class="pol"><div class="im"><img src="foto/${t.photo.f}.jpg" alt="Přiblížený detail společné fotky" style="object-position:50% ${t.photo.pos}%;transform-origin:${t.photo.x}% ${t.photo.y}%;transform:scale(${t.photo.z})"></div><figcaption></figcaption></figure>` : ''}<div class="opts${t.wear || t.tf || t.photo ? ' two' : ''}${t.tf ? ' tf' : ''}">${t.o.map((x, i) => `<button class="opt${t.wear ? ' wear' : ''}${S.out.includes(i) ? ' bad' : ''}" data-i="${i}" ${S.out.includes(i) ? 'disabled' : ''}>${t.wear ? `<svg viewBox="0 0 100 120" aria-hidden="true">${WEAR[i]}</svg>` : ''}${x[0]}</button>`).join('')}</div><p id="say" role="status"></p>`;
const dots = () => `<div id="dots" aria-label="Úkol ${S.t+1} ze ${tasks().length}">${tasks().map((_, i) => `<i class="${i < S.t ? 'd' : i === S.t ? 'n' : ''}"></i>`).join('')}</div>`;
const mins = () => {const m = Math.round((S.t1 - S.t0) / 6e4); return S.t0 && m > 0 && m < 180 ? `Vyšetřování trvalo ${m} ${m === 1 ? 'minutu' : m < 5 ? 'minuty' : 'minut'}. ` : ''};

const V = {
 cover: () => `<p>Ňumíku, rukavice jsou jen první důkaz. Zbytek výbavy zmizel někde na hoře. Projdi pět táborů, posbírej důkazy a zjisti, co ti chybí.</p>${NEXT('Přijmout případ')}`,
 intro: ({c}) => c < 0 ? `<h1>Základní tábor</h1><p>Než tě pustíme na horu, musíme ověřit, že jsi opravdu ta slavná vyšetřovatelka Ňumík. Rozhodni, co je pravda a co lež.</p>${NEXT('Ukázat průkaz')}` : `<h1>Tábor ${c+1}: ${CAMPS[c].name}</h1><p>${CAMPS[c].intro}</p>${NEXT('Prohledat tábor')}`,
 task: () => {const t = task(); if (t.type === 'song') return `${dots()}<h2>${t.t}</h2><p>${t.p}</p>${NEXT('Už hraje')}`;
  return `${dots()}<h2>${t.t}</h2>${t.type === 'quiz' ? quizHtml(t) : GAMES[t.type].html(t)}${t.tf ? '' : joker()}`},
 clue: ({c}) => `<h2>${['První', 'Druhý', 'Třetí', 'Čtvrtý', 'Pátý'][c]} důkaz a písmeno</h2><div class="clue">${piece(c)}<div class="tile" aria-label="Písmeno ${CAMPS[c].letter}">${CAMPS[c].letter}</div></div><p class="quote">„${CAMPS[c].clue}“</p>${NEXT(c < 4 ? 'Lézt do dalšího tábora' : 'Vylézt na vrchol')}`,
 top: () => `<h1>Vrchol!</h1><p>Pět táborů, pět důkazů. Gratulujeme, Ňumíku, případ je vyřešený a ty vyhráváš hlavní cenu.</p>${NEXT('Převzít hlavní cenu')}`,
 glove: () => `<div class="big">${GLOVE}</div><h1>Druhou rukavici!</h1><p>Ano, tu, která ležela celou dobu vedle té první. Porota je dojatá.</p>${NEXT('To jsem opravdu nečekala')}`,
 word: () => {const w = S.g.w = S.g.w || []; return `<h2>Moment. Centrála hlásí nesrovnalost.</h2><p id="say" role="status">Písmena z táborů k rukavici nesedí. Slož z nich, co ti ve výbavě doopravdy chybí.</p><div class="word to">${[0,1,2,3,4].map(i => `<button data-u="${i}" aria-label="Pole ${i+1}">${w[i] !== undefined ? CAMPS[w[i]].letter : ''}</button>`).join('')}</div><div class="word">${CAMPS.map((c, i) => `<button data-w="${i}" ${w.includes(i) ? 'disabled' : ''}>${c.letter}</button>`).join('')}</div>${joker()}`},
 stop: () => {S.g.put = S.g.put || []; return `<h2 id="ph">Bunda! Ale jaká?</h2><p id="say" role="status">Klepni postupně na všechny důkazy a slož je k sobě.</p><div class="big"><svg id="puz" viewBox="-30 -10 300 270">${DRAW.map(i => `<g class="pc" data-k="${i}" style="transform:${S.g.put.includes(i) ? 'none' : ['translate(-34px,62px) rotate(-14deg)','translate(66px,-34px) rotate(12deg)','translate(128px,22px) rotate(16deg)','translate(-100px,-4px) rotate(-18deg)','translate(20px,40px) rotate(6deg)'][i]}">${PC[i].d}</g>`).join('')}</svg></div>${NEXT('Uzavřít případ')}`},
 ticket: () => `<h2>Případ nejde uzavřít</h2><p>Chybí velikost, barva a střih. A ty smí určit jen Ňumík.</p><div class="ticket"><h2>Poukaz na hardshellku podle tvého výběru</h2><p>Lezecká a na vysokou turistiku, s kapucí, do větru i deště. Třeba ve stylu High Point Explosion.</p><p>Vyzkoušej si jich, kolik chceš. Platí, dokud nenajdeš tu pravou.</p></div><p><b>Poslední důkaz má u sebe Kiki. Řekni si o něj.</b></p>${NEXT('Mám ho v ruce')}`,
 end: () => `<h2>Případ pokračuje v obchodech</h2><figure class="pol last full"><div class="im"><img src="foto/tatry.jpg" alt="Společná fotka z Vysokých Tater"></div><figcaption>Pro nejhodnějšího človíčka celé expedice. Tvůj Kiki</figcaption></figure><p>${mins()}${S.kiss ? `Vyplaceno pus za nápovědy: ${S.kiss}. Kiki by jich snesl víc.` : 'Žádná pusa za nápovědu. Kiki podává odvolání.'}</p><button class="joker" id="reset">Hrát od začátku</button>`
};
let leave = null;
function render() {
 leave?.(); leave = null; solved = false; document.querySelectorAll('.bit').forEach(b => b.remove());
 const f = F(), t = task(), G = t && GAMES[t.type], end = f.k === 'ticket' || f.k === 'end';
 const size = f.k === 'cover' ? 'cover' : f.k === 'intro' || f.k === 'top' ? 'tall' : t?.photo || G?.size === 'slim' ? 'slim' : '';
 main.className = [size, end ? 'dressed' : '', end || f.k === 'stop' ? 'notray' : '', f.c === undefined || f.c === 4 ? 'high' : '', main.classList.contains('walk') ? 'walk' : ''].join(' ');
 $('#where').innerHTML = (f.c === undefined ? 'Vrchol' : f.c < 0 ? 'Základna' : CAMPS[f.c].name) + '<small id="alt"></small>';
 $('#tray').innerHTML = CAMPS.map((c, i) => `<i class="${i < got() ? 'on' : ''}">${i < got() ? c.letter : ''}</i>`).join('');
 card.innerHTML = V[f.k](f);
 if (f.k === 'stop' && S.g.put.length < 5) $('#next').hidden = true;
 if (G) {G.mount(api); leave = G.leave}
 Walk.go(f.c === undefined ? f.k === 'cover' ? 0 : 6 : f.c + 1, f.k === 'cover');
 if (f.k === 'glove') {party(); snd.win()} if (f.k === 'clue') setTimeout(snd.clue, 250); if (f.k === 'end') party();
 if (S.f < 8) for (const n of ['ferrata', 'praha', 'tatry', 'restaurace']) new Image().src = `foto/${n}.jpg`;
}
const party = () => {if (calm) return; for (let i = 0; i < 40; i++) {const b = document.createElement('i'); b.className = 'bit'; b.style.cssText = `left:${Math.random()*100}%;--x:${Math.random()*140-70}px;background:${[R, '#1c7f92', '#e3b23c', '#8fbcc3', '#fff'][i%5]};animation-delay:${Math.random()*.9}s`; document.body.append(b); setTimeout(() => b.remove(), 4000)}};
const say = t => {const e = $('#say'); if (e) e.textContent = t};
const lock = label => {solved = true; $('#hint')?.remove(); snd.ok(); card.insertAdjacentHTML('beforeend', `<div class="stamp" aria-hidden="true">${F().c < 0 ? 'OVĚŘENO' : 'VYŘEŠENO'}</div>` + NEXT(label)); const pl = card.querySelector('.play,#jig,#chk'); if (pl) $('.stamp').style.top = pl.offsetTop + 14 + 'px'; setTimeout(() => $('#next')?.scrollIntoView({block: 'nearest', behavior: 'smooth'}), 60)};
const label = () => S.t + 1 < tasks().length ? 'Další úkol' : F().c < 0 ? 'Vyrazit na horu' : 'Převzít důkaz';
const api = {say, save, over: () => solved, win: () => {if (solved) return; say(task().say); lock(label())}, redraw: () => {card.innerHTML = V.task(F()); GAMES[task().type].mount(api)}};

/* ---------- hraní ---------- */
const jump = (f, t = 0) => {S.f = f; S.t = t; S.out = []; S.g = {}; if (FLOW[f].k === 'ticket') S.t1 = Date.now(); save(); render(); scrollTo(0, 0)};
function next() {if (F().k === 'cover' && !S.t0) S.t0 = Date.now(); snd.tap(); if (F().k === 'task' && S.t + 1 < tasks().length) jump(S.f, S.t + 1); else jump(S.f + 1)}
function answer(b) {
 if (solved) return; const i = +b.dataset.i, t = task();
 if (i !== t.ok) {S.out.push(i); save(); b.disabled = true; b.classList.add('bad', 'shake'); snd.bad(); return say(t.photo ? ['Tady to nebylo. Podívej se na detail ještě jednou.', 'Vedle. Paměťová stopa slábne.', 'Už zbývá jen jedna možnost, vyšetřovatelko.'][Math.min(S.out.length-1, 2)] : t.o[i][1])}
 b.classList.add('ok'); card.querySelectorAll('.opt').forEach(o => o.disabled = true);
 if (t.photo) {const p = $('.pol'); p.classList.add('full'); p.querySelector('img').style.transform = 'none'; p.querySelector('figcaption').textContent = t.photo.cap; card.querySelector('.opts').remove()}
 say(t.photo ? t.say : t.o[i][1]); lock(label());
}
function help() {
 const t = task(); let m;
 if (F().k === 'word') {const w = S.g.w, need = [3, 2, 4, 0, 1]; let n = 0; while (n < 5 && w[n] === need[n]) n++; S.g.w = need.slice(0, Math.min(5, n + 1)); save(); if (n >= 4) {card.innerHTML = V.word(); checkWord()} else {card.innerHTML = V.word(); say('Začátek slova máš na správném místě.')} return}
 if (t.type === 'quiz') {const w = t.o.map((_, i) => i).filter(i => i !== t.ok && !S.out.includes(i)), i = w[Math.floor(Math.random()*w.length)]; S.out.push(i); const b = card.querySelector(`[data-i="${i}"]`); b.disabled = true; b.classList.add('bad'); m = 'Jedna falešná stopa je pryč.'} else m = GAMES[t.type].help(api);
 if (!solved) say(m); save(); const h = $('#hint'); if (h) h.textContent = jokerText();
}
function hint() {
 const t = task();
 if (t?.type === 'quiz' && S.out.length >= t.o.length - 1) return say('Zbývá jediná možnost. Tuhle dáš i bez nápovědy.');
 if (t && (t.type === 'map' && S.g.ring || t.type === 'simon' && S.g.show || t.type === 'drive' && S.g.goal || t.type === 'wall' && S.g.slow)) return say('Tady už nápovědu máš. Teď to dotáhni.');
 if (S.free) {S.free = 0; help()} else $('#kiss').showModal();
}
function checkWord() {
 const w = S.g.w; if (w.filter(x => x !== undefined && x !== null).length < 5) return;
 if (w.map(i => CAMPS[i].letter).join('') === 'BUNDA') {solved = true; card.querySelectorAll('.word')[1].remove(); $('.word').className = 'word win'; $('#hint')?.remove(); say('BUNDA. Samozřejmě!'); snd.win(); card.insertAdjacentHTML('beforeend', NEXT('Prozkoumat důkazy'))}
 else {snd.bad(); $('.word').classList.add('shake'); say('Tohle slovo centrála nezná. Zkus to jinak.'); setTimeout(() => {if (F().k !== 'word' || solved) return; S.g.w = []; save(); card.innerHTML = V.word(); say('Zkus to znovu. Tahle věc má dva rukávy a kapuci.')}, 1100)}
}
function place(g) {
 const k = +g.dataset.k, p = S.g.put; if (p.includes(k)) return; p.push(k); g.style.transform = 'none'; save(); beep(400 + p.length*80, 0, .16);
 if (p.length === 5) setTimeout(() => {$('#ph').textContent = 'Hardshellka!'; say('Lezecká, s kapucí, do větru i do deště. Tohle ti ve výbavě chybí.'); snd.win(); $('#next').hidden = false}, 700); else say(`Složeno ${p.length} z 5.`);
}
card.addEventListener('click', e => {
 const g = e.target.closest('.pc'); if (g) return place(g);
 const b = e.target.closest('button'); if (!b) return;
 if (b.dataset.i) answer(b);
 else if (b.dataset.w && !solved) {const w = S.g.w; let n = 0; while (w[n] !== undefined && w[n] !== null) n++; if (n > 4) return; w[n] = +b.dataset.w; snd.tap(); save(); const m = $('#say').textContent; card.innerHTML = V.word(); say(m); checkWord()}
 else if (b.dataset.u && !solved) {S.g.w = S.g.w.slice(0, +b.dataset.u); save(); const m = $('#say').textContent; card.innerHTML = V.word(); say(m)}
 else if (b.id === 'next') next();
 else if (b.id === 'hint') hint();
 else if (b.id === 'reset') $('#again').showModal();
});
$('#kissYes').onclick = () => {S.kiss++; $('#kiss').close(); snd.ok(); help()};
$('#kissNo').onclick = () => $('#kiss').close();
$('#againYes').onclick = () => {$('#again').close(); S = fresh(); jump(0)};
$('#againNo').onclick = () => $('#again').close();

/* ---------- start ---------- */
const load = o => {if (o && FLOW[o.f]) {S = {...fresh(), ...o}; if (F().k === 'task' && !tasks()[S.t]) S.t = 0; return true} return false};
try {load(JSON.parse(localStorage.getItem(KEY)))} catch (e) {}
render();
const hot = window.claude?.hot; hot?.snapshot?.(() => S);
const back = d => {if (load(d)) render()};
hot?.ready ? hot.ready(back) : back(hot?.data);

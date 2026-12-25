/* MINIHRY. Každá má: size (výška obrázku nahoře), html, mount a help (nápověda; vrací hlášku nebo '' když už není co radit).
   S.g je rozehraný stav, api: say(text), win(), save() */
const GAMES = {};
const START = x => `<p id="say" role="status">${x}</p>`;

/* ---------- mapa, obkreslená podle skutečné ---------- */
{
const T = [867, 940], M = 50/145, HIT = 30;
const house = [[740,735,50,36],[742,784,60,26],[844,786,46,30],[906,784,46,34],[964,772,36,32],[1020,757,34,30],[1070,736,38,38],[892,710,36,48],[1068,674,28,24],[1100,664,26,30],[794,824,46,30],[636,790,38,42],[572,762,42,32],[632,446,36,30],[638,528,40,30],[662,574,34,28],[576,454,38,40],[590,540,40,48],[676,916,52,74],[696,1066,46,66],[562,372,48,48],[588,336,22,28],[740,588,28,44],[776,664,38,36],[566,940,34,28],[578,1144,40,30]];
const lit = new Set([1, 3, 6, 9, 11, 14, 17, 19, 22]);
const treesAt = [[930,380],[1350,380],[1360,560],[1300,760],[1340,900],[1370,1080],[1240,1120],[1080,1140],[930,560],[1010,600],[1090,420]];
GAMES.map = {size: 'slim',
  html: () => {const r = rng(11);
    const st = Array.from({length: 90}, () => {const x = 750+r()*640, y = 690+r()*470, b = r(); return `<circle class="st" cx="${x.toFixed()}" cy="${y.toFixed()}" r="${(1.5+b*4.5).toFixed(1)}" fill="#fff" style="transition-delay:${(.8+r()*1.8).toFixed(2)}s"/>`}).join('');
    return `<svg id="map" class="play" viewBox="560 330 840 840" role="img" aria-label="Mapa okolí ulice U Hřiště ve Zlíně. Klepnutím umístíš špendlík.">
 <rect x="560" y="330" width="840" height="840" fill="#2f7f6d"/>
 <g fill="none" stroke="#3b8f7b" stroke-width="5">${[70,130,190,250,320].map((q, i) => `<ellipse cx="1210" cy="980" rx="${q*1.25}" ry="${q}" transform="rotate(${-18+i*4} 1210 980)"/>`).join('')}</g>
 <path d="M560 330H705L712 487H850L885 555 882 670Q884 692 905 692H1025Q1048 690 1060 665L1145 470 1182 435 1316 497 1268 652 1230 680 1222 770Q1214 800 1190 808L760 912 745 980 765 1170H560Z" fill="#1c5563"/>
 <path d="M725 343L817 326 836 420 744 440ZM745 447L842 428 850 472 755 492Z" fill="#46a08a"/><path d="M771 335L790 430M735 392L826 373" stroke="#8fd0bd" stroke-width="3"/>
 ${treesAt.map(c => `<g transform="translate(${c[0]} ${c[1]})"><circle r="17" fill="#1f6557"/><circle cx="-5" cy="-6" r="11" fill="#2a7868"/></g>`).join('')}
 <g fill="#12414d">${house.map(h => `<g transform="rotate(-13 ${h[0]+h[2]/2} ${h[1]+h[3]/2})"><rect x="${h[0]+4}" y="${h[1]+5}" width="${h[2]}" height="${h[3]}" rx="3" fill="#0d333d"/><rect x="${h[0]}" y="${h[1]}" width="${h[2]}" height="${h[3]}" rx="3"/><path d="M${h[0]} ${h[1]+h[3]/2}H${h[0]+h[2]}" stroke="#1c5563" stroke-width="2.500"/>${lit.has(house.indexOf(h)) ? `<rect x="${h[0]+6}" y="${h[1]+h[3]-11}" width="8" height="7" fill="#ffe2a0"/>` : ''}</g>`).join('')}<path d="M819 514L850 508 871 648 834 650ZM1182 448L1240 470 1224 520 1165 498Z"/></g>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">${[['#0f3a45', 23], ['#a9cbd0', 16]].map(q => `<g stroke="${q[0]}" stroke-width="${q[1]}"><path d="M540 806Q600 826 665 872Q700 898 725 901Q760 904 920 868L1186 799Q1214 790 1217 752L1223 670V552"/><path d="M695 320L706 500 727 896"/><path d="M540 540L702 490M706 502L850 493 876 550"/><path d="M604 836L640 1060 662 1180"/><path d="M1223 652Q1244 648 1252 620L1290 496"/></g>`).join('')}</g>
 <text x="960" y="838" transform="rotate(-14 960 838)">U Hřiště</text><text x="690" y="560" transform="rotate(86 690 560)">Františka Bartoše</text><text x="1000" y="478">Hitrádio Zlín</text><text x="618" y="950" transform="rotate(81 618 950)">Přední</text>
 <g transform="translate(1340 400)"><circle r="34" fill="#12414d"/><path d="M0-27L9 4H-9Z" fill="${R}"/><path d="M0 27L9-4H-9Z" fill="#fff"/></g>
 <rect class="dark" x="560" y="330" width="840" height="840" fill="#061c24"/>${st}
 <circle id="ring" cx="920" cy="985" r="165" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round" ${S.g.ring ? '' : 'visibility="hidden"'}/>
 <g id="pin" visibility="hidden"><ellipse cx="0" cy="2" rx="16" ry="6" fill="#08242c" opacity=".5"/><path d="M0 0Q-30-36-30-58A30 30 0 1 1 30-58Q30-36 0 0Z" fill="${R}" stroke="#fff" stroke-width="5"/><text x="-9" y="-47" style="fill:#fff;stroke:none;font-size:32px;font-weight:700">Ň</text></g></svg>${START('Klepni do mapy a zapíchni špendlík.')}`},
  mount: api => {$('#map').onclick = e => {if (api.over()) return;
    const sv = $('#map'), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(sv.getScreenCTM().inverse()), d = Math.hypot(p.x-T[0], p.y-T[1]) * M, g = $('#pin');
    g.setAttribute('transform', `translate(${p.x.toFixed()} ${p.y.toFixed()})`); g.setAttribute('visibility', 'visible');
    if (d <= HIT) {g.setAttribute('transform', `translate(${T})`); $('#ring').setAttribute('visibility', 'hidden'); sv.classList.add('night'); return api.win()}
    const m = Math.round(d/10)*10; snd.tap();
    api.say(d > 130 ? `Zima. Jsi asi ${m} metrů vedle.` : d > 65 ? `Vlažno. Ještě asi ${m} metrů.` : `Přihořívá! Už jen asi ${m} metrů.`)}},
  help: api => {if (S.g.ring) return ''; S.g.ring = 1; $('#ring').setAttribute('visibility', 'visible'); return 'Je to v trávě hned pod ulicí. Hledej uvnitř kruhu.'}};
}

/* ---------- souhvězdí Ň ---------- */
{
const P = [[112,262],[112,128],[242,262],[242,128],[140,54],[177,88],[214,54]];
const line = i => i && i !== 4 && i < 7 ? `<line class="ln" x1="${P[i-1][0]}" y1="${P[i-1][1]}" x2="${P[i][0]}" y2="${P[i][1]}"/>` : '';
GAMES.stars = {size: 'slim',
  html: () => {const r = rng(23), n = S.g.n || 0;
    return `<svg id="sky" class="play" viewBox="0 0 354 372"><defs><linearGradient id="ns" x2="0" y2="1"><stop stop-color="#061c24"/><stop offset="1" stop-color="#1d6272"/></linearGradient></defs><rect width="354" height="372" fill="url(#ns)"/>
 <path d="M-10 210Q110 40 364 20V110Q170 120 60 250Z" fill="#8cc4c6" opacity=".12"/>${Array.from({length: 90}, () => `<circle cx="${(r()*354).toFixed()}" cy="${(r()*300).toFixed()}" r="${(.5+r()*1.3).toFixed(1)}" fill="#fff" opacity="${(.3+r()*.5).toFixed(2)}"/>`).join('')}
 <path d="M-10 330Q80 296 180 316T364 300V380H-10Z" fill="#0b3740"/><path d="M-10 350Q100 326 200 338T364 332V380H-10Z" fill="#071f26"/>
 <g transform="translate(128 330)"><path d="M0 16L14 4H96L88 16Z" fill="${R}"/><path d="M22 6Q30 0 46 4L72 6 80 10 46 11Z" fill="#e9c46a"/><circle cx="20" cy="4" r="6" fill="#f6cfb4"/><path d="M14 3Q14-4 21-4L23 1Z" fill="#fff"/><path d="M26 13Q34 7 50 11L78 13 86 17H28Z" fill="#397f8c"/><circle cx="22" cy="14" r="6" fill="#f6cfb4"/><path d="M16 14Q14 7 21 7L25 11Z" fill="${CD}"/></g>
 <g id="lines">${P.map((_, i) => i < n ? line(i) : '').join('')}</g>
 ${P.map((p, i) => `<g class="s${i < n ? ' on' : ''}" data-s="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="25" fill="#fff" fill-opacity="0"/><circle cx="${p[0]}" cy="${p[1]}" r="12" fill="#cfe4e5" opacity=".25"/><circle class="c" cx="${p[0]}" cy="${p[1]}" r="6.500" fill="#fff"/><text x="${p[0]+(i === 4 ? -25 : i === 0 || i === 1 ? -30 : 15)}" y="${p[1]+(i === 5 ? 24 : 6)}">${i+1}</text></g>`).join('')}</svg>${START('Začni jedničkou.')}`},
  mount: api => {$('#sky').onclick = e => {const g = e.target.closest('.s'); if (!g || api.over()) return; const i = +g.dataset.s, n = S.g.n || 0;
    if (i < n) return; if (i !== n) {snd.bad(); return api.say(`Tahle ještě ne. Na řadě je číslo ${n+1}.`)}
    S.g.n = n + 1; g.classList.add('on'); $('#lines').insertAdjacentHTML('beforeend', line(i)); beep(440 * 2 ** ([0,2,4,7,9,12,14][i]/12)); api.save();
    if (n === 6) api.win(); else api.say(n === 3 ? 'To vypadá jako písmeno. Ještě něco nahoru…' : `${n+1} ze 7`)}},
  help: () => `Na řadě je hvězda číslo ${(S.g.n || 0) + 1}.`};
}

/* ---------- melodie na rádiu ---------- */
{
const TONE = [262, 330, 392, 523], COL = [[R, '#ff7a7d'], ['#1c7f92', '#5fd0e2'], ['#e3b23c', '#ffe08a'], ['#8cc4c6', '#ffffff']], SEQ = [[0,2,1], [3,1,0,2], [2,2,0,3,1]];
const pad = (i, x, y) => `<g class="pad" data-k="${i}"><rect x="${x}" y="${y}" width="72" height="62" rx="12" fill="#0d171c"/><rect x="${x+3}" y="${y+2}" width="66" height="54" rx="10" fill="${COL[i][0]}"/><rect class="w" x="${x+3}" y="${y+2}" width="66" height="54" rx="10" fill="${COL[i][1]}"/><rect x="${x+11}" y="${y+8}" width="50" height="7" rx="3.500" fill="#fff" opacity=".4"/></g>`;
let busy = 0, got = [], token = 0;
const flash = (i, ms = 330) => {const p = card.querySelector(`.pad[data-k="${i}"]`); if (!p) return; p.classList.add('lit'); beep(TONE[i], 0, ms/1000 + .1, 'triangle', .2); setTimeout(() => p.classList.remove('lit'), ms)};
const lamps = () => {const q = SEQ[S.g.r || 0], e = $('#lamps'); if (e) e.innerHTML = q.map((c, i) => `<circle cx="${177-(q.length-1)*11+i*22}" cy="58" r="7" fill="${i < got.length ? '#fff' : S.g.show ? COL[c][0] : '#3a4b55'}" stroke="${S.g.show ? '#fff' : 'none'}" stroke-width="1.500"/>`).join('')};
const playSeq = api => {const id = ++token, q = SEQ[S.g.r || 0]; busy = 1; got = []; lamps(); api.say('Poslouchej a dívej se…');
  q.forEach((c, i) => setTimeout(() => {if (id === token) flash(c)}, 550 + i * 560)); setTimeout(() => {if (id !== token) return; busy = 0; api.say(`Kolo ${(S.g.r || 0)+1} ze 3. Teď ty.`)}, 600 + q.length * 560)};
GAMES.simon = {size: 'mid',
  html: () => `<svg id="box" class="play" viewBox="0 0 354 214"><path d="M92 26V10Q92 4 98 4H256Q262 4 262 10V26" fill="none" stroke="${CD}" stroke-width="9"/><rect x="4" y="22" width="346" height="186" rx="20" fill="${CD}"/><rect x="10" y="27" width="334" height="172" rx="16" fill="${C}"/><rect x="102" y="40" width="150" height="36" rx="8" fill="#0d171c"/><g id="lamps"></g>${[56, 298].map(x => `<circle cx="${x}" cy="118" r="42" fill="#0d171c"/><circle cx="${x}" cy="118" r="36" fill="#397f8c"/><circle cx="${x}" cy="118" r="26" fill="#2a6370"/><circle cx="${x}" cy="118" r="11" fill="#0d171c"/><path d="M${x-27} 100A32 32 0 0 1 ${x} 86" stroke="#8cc4c6" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}${pad(0,102,82)}${pad(1,180,82)}${pad(2,102,144)}${pad(3,180,144)}</svg><button class="ghost" id="replay">Přehrát melodii</button>${START('Zapamatuj si, jak se tlačítka rozsvěcí, a zopakuj to. Tři kola, pokaždé delší.')}`,
  mount: api => {busy = 1; got = []; token++; lamps(); $('#replay').onclick = () => {if (!api.over()) playSeq(api)};
    $('#box').onpointerdown = e => {const g = e.target.closest('.pad'); if (!g || api.over()) return; if (busy) return api.say('Nejdřív si pusť melodii tlačítkem.');
      const i = +g.dataset.k, q = SEQ[S.g.r || 0]; flash(i, 200);
      if (q[got.length] !== i) {busy = 1; got = []; setTimeout(snd.bad, 180); api.say('Falešný tón. Pustím to ještě jednou.'); const id = ++token; setTimeout(() => {if (id === token && !api.over()) playSeq(api)}, 1100); return}
      got.push(i); lamps(); if (got.length < q.length) return;
      busy = 1; if ((S.g.r || 0) === 2) {$('#replay').remove(); return setTimeout(api.win, 350)}
      S.g.r = (S.g.r || 0) + 1; S.g.show = 0; api.save(); api.say('Čistě zahráno! Další kolo.'); const id = ++token; setTimeout(() => {if (id === token) playSeq(api)}, 1100)}},
  leave: () => {token++},
  help: () => {if (S.g.show) return ''; S.g.show = 1; got = []; lamps(); return 'Barvy tónů teď svítí nahoře na displeji rádia.'}};
}

/* ---------- noční jízda ---------- */
{
let stop = null;
GAMES.drive = {size: 'slim',
  html: () => `<canvas id="drive" class="play" role="img" aria-label="Noční silnice s autem"></canvas>${START('Klepej vlevo a vpravo od auta a přejížděj mezi pruhy. Hvězdy sbírej, sněhulákům se vyhni.')}`,
  mount: api => {
    const cv = $('#drive'), g = cv.getContext('2d'), W = 360; let H = 420, k = 1;
    const fit = () => {const d = Math.min(3, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; cv.width = w*d; cv.height = h*d; k = cv.width / W; H = cv.height / k}; fit();
    const X = [104, 180, 256], r = rng(41); let lane = 1, x = 180, items = [], y = 0, next = 0, on = 0, hit = 0, last = 0, alive = 1, pops = [];
    const goal = () => S.g.goal || 12; S.g.n = S.g.n || 0;
    const side = Array.from({length: 14}, (_, i) => ({x: i % 2 ? 326 + r()*26 : 8 + r()*26, y: i * 74, s: .55 + r()*.4}));
    const P = s => new Path2D(s), star = P('M0-13L3.800-4.500 13-4 6 2.300 8.200 11.500 0 6.500-8.200 11.500-6 2.300-13-4-3.800-4.500Z'), pine = P('M0-60Q10-36 24-24L12-25Q18-8 30 0Q0 8-30 0Q-18-8-12-25L-24-24Q-10-36 0-60Z'), pineS = P('M0-60Q-10-36-24-24Q-10-30-2-40ZM-12-25Q-18-8-30 0Q-14-5-6-12Z');
    const rr = (a, b, w, h, q, c) => {g.fillStyle = c; g.beginPath(); g.roundRect(a, b, w, h, q); g.fill()}, dot = (a, b, q, c) => {g.fillStyle = c; g.beginPath(); g.arc(a, b, q, 0, 7); g.fill()};
    const paint = () => {
      g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#2b6673'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#3d7f8c'; g.fillRect(0, 0, 58, H); g.fillRect(302, 0, 58, H); rr(56, -9, 248, H+18, 0, '#cfe4e5'); g.fillStyle = '#12303a'; g.fillRect(64, 0, 232, H);
      g.fillStyle = '#5d8792'; for (const a of [140, 218]) for (let b = -60 + y % 60; b < H; b += 60) g.fillRect(a, b, 5, 30);
      const cy = H - 74, b = g.createLinearGradient(0, cy, 0, cy - 230); b.addColorStop(0, '#fff3c4b0'); b.addColorStop(1, '#fff3c400'); g.fillStyle = b; g.beginPath(); g.moveTo(x-17, cy-28); g.lineTo(x-66, cy-240); g.lineTo(x+66, cy-240); g.lineTo(x+17, cy-28); g.fill();
      for (const t of side) {const ty = (t.y + y*1) % (H + 130) - 20; g.save(); g.translate(t.x, ty); g.scale(t.s, t.s); g.fillStyle = '#0b3740'; g.fill(pine); g.fillStyle = '#fff'; g.fill(pineS); g.restore()}
      for (const i of items) {g.save(); g.translate(X[i.l], i.y);
        if (i.k) {dot(0, 0, 21, '#ffe08a33'); g.rotate(Math.sin(y/40 + i.l)*.25); g.fillStyle = '#ffe08a'; g.fill(star)}
        else {dot(0, 9, 17, '#fff'); dot(0, -13, 12, '#fff'); dot(-4, -15, 1.800, CD); dot(4, -15, 1.800, CD); g.fillStyle = '#f08a3c'; g.fillRect(-1, -12, 11, 3.500); g.fillStyle = CD; g.fillRect(-10, -26, 20, 4); g.fillRect(-7, -37, 14, 12); g.fillStyle = R; g.fillRect(-10, -4, 20, 4)} g.restore()}
      g.save(); g.translate(x + (hit > 0 ? Math.sin(hit*50)*5 : 0), cy); g.rotate((X[lane]-x)*.0045);
      rr(-26, -31, 52, 72, 14, '#071a21aa'); for (const a of [-27, 20]) {rr(a, -20, 7, 16, 3, '#0d171c'); rr(a, 16, 7, 16, 3, '#0d171c')} rr(-23, -34, 46, 70, 13, R); rr(-23, 8, 46, 28, 11, RD); rr(-17, -14, 34, 14, 5, '#ffe2a0'); rr(-16, 2, 32, 17, 5, '#ef4a50'); rr(-15, 22, 30, 7, 3, '#8cc4c6'); g.strokeStyle = '#8cc4c6'; g.lineWidth = 4; g.beginPath(); g.moveTo(-6, -6); g.lineTo(-6, 26); g.moveTo(6, -6); g.lineTo(6, 26); g.stroke(); dot(-15, -31, 4, '#fff6cf'); dot(15, -31, 4, '#fff6cf'); g.restore();
      for (const p of pops) {g.globalAlpha = Math.max(0, p.t); g.font = '800 26px "Barlow Condensed"'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(p.s, p.x, p.y - (1-p.t)*44); g.globalAlpha = 1}
      rr(10, 10, 96, 36, 9, '#08242c'); g.save(); g.translate(30, 28); g.scale(.9, .9); g.fillStyle = '#ffe08a'; g.fill(star); g.restore(); g.font = '800 24px "Barlow Condensed"'; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(`${S.g.n} / ${goal()}`, 48, 36);
      if (!on) {rr(76, H/2-62, 208, 50, 12, '#f3f9f8'); g.fillStyle = '#0b2a33'; g.textAlign = 'center'; g.font = '800 27px "Barlow Condensed"'; g.fillText('Klepnutím startuj', 180, H/2-28)}
    };
    const tick = dt => {
      const v = 205 + S.g.n * 9; y += v*dt; x += (X[lane]-x)*Math.min(1, dt*12); hit -= dt; next -= dt;
      if (next <= 0) {next = 150 / v; const l = Math.floor(r()*3); items.push({l, y: -40, k: r() < .62}); if (r() < .3) items.push({l: (l+1+Math.floor(r()*2)) % 3, y: -40, k: 0})}
      const cy = H - 74; for (const i of items) {i.y += v*dt; if (!i.d && Math.abs(i.y-cy) < 38 && Math.abs(X[i.l]-x) < 34) {i.d = 1;
        if (i.k) {S.g.n++; pops.push({x: X[i.l], y: cy-44, t: 1, s: '+1'}); beep(660 + S.g.n*30, 0, .12)} else {hit = .5; S.g.n = Math.max(0, S.g.n-1); pops.push({x: X[i.l], y: cy-44, t: 1, s: 'Pozor!'}); snd.bad()}}}
      items = items.filter(i => !i.d && i.y < H + 50); pops.forEach(p => p.t -= dt*1.400); pops = pops.filter(p => p.t > 0)};
    const loop = t => {if (!alive) return; const dt = Math.min(.05, (t-last)/1000 || 0); last = t; tick(dt); paint(); if (S.g.n >= goal()) {alive = 0; return api.win()} requestAnimationFrame(loop)};
    const move = d => {if (!alive || api.over()) return; if (!on) {on = 1; last = performance.now(); requestAnimationFrame(loop); api.say('Klepni vlevo nebo vpravo od auta.'); return} lane = Math.max(0, Math.min(2, lane+d)); beep(180, 0, .05, 'sine', .06)};
    cv.onpointerdown = e => {e.preventDefault(); const b = cv.getBoundingClientRect(); move((e.clientX-b.left)/b.width*W < x ? -1 : 1)};
    const key = e => {if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1)}; addEventListener('keydown', key);
    stop = () => {alive = 0; removeEventListener('keydown', key)}; cv.drive = {tick, paint, lane: n => {lane = n}, items: () => items, X};
    paint(); document.fonts?.ready.then(() => {if (!on) paint()})},
  leave: () => {stop?.()},
  help: () => {if (S.g.goal) return ''; S.g.goal = 7; return 'Kiki se přimluvil. Stačí 7 hvězd.'}};
}

/* ---------- roztrhaná fotka ---------- */
{
const MIX = [7,3,10,0,8,1,11,5,2,6,4,9]; let sel = -1;
GAMES.jig = {size: 'slim',
  html: () => {S.g.p = S.g.p || [...MIX]; return `<div id="jig">${S.g.p.map((_, i) => `<button data-j="${i}" aria-label="Dílek ${i+1}"></button>`).join('')}</div>${START('Klepni na dva dílky a prohodí se. Ty správně už zůstanou na místě.')}`},
  mount: api => {sel = -1;
    const show = () => {S.g.p.forEach((v, i) => {const b = card.querySelector(`[data-j="${i}"]`); b.style.backgroundImage = 'url(foto/ferrata.jpg)'; b.style.backgroundPosition = `${v%3*50}% ${Math.floor(v/3)*100/3}%`; b.className = (v === i ? 'fix' : '') + (sel === i ? ' sel' : '')}); const n = S.g.p.filter((v, i) => v === i).length; if (n === 12 && !api.over()) {$('#jig').classList.add('done'); api.win()} return n};
    GAMES.jig.show = show; show();
    $('#jig').onclick = e => {const b = e.target.closest('button'); if (!b || api.over()) return; const i = +b.dataset.j, p = S.g.p; if (p[i] === i) return api.say('Tenhle dílek už sedí.');
      if (sel < 0) {sel = i; snd.tap(); show(); return} if (sel === i) {sel = -1; show(); return}
      [p[i], p[sel]] = [p[sel], p[i]]; const good = p[i] === i || p[sel] === sel; sel = -1; good ? beep(700, 0, .14) : snd.tap(); api.save(); const n = show(); if (n < 12) api.say(`Na místě: ${n} z 12`)}},
  help: () => {const p = S.g.p; let c = 0; for (let i = 0; i < 12 && c < 3; i++) if (p[i] !== i) {const j = p.indexOf(i); [p[i], p[j]] = [p[j], p[i]]; c++} sel = -1; GAMES.jig.show(); return 'Laborka přilepila další tři dílky.'}};
}

/* ---------- lezení ---------- */
{
const HOLD = [[120,372],[232,330],[140,286],[256,246],[168,206],[92,168],[196,132],[276,98],[180,62]], BADH = [[250,380],[90,322],[262,300],[120,238],[290,196],[214,172],[84,116],[164,96],[92,56]];
const shape = (c, col, i) => `<g transform="translate(${c[0]} ${c[1]}) rotate(${i*37%60-30})"><path d="M-17 5Q-20-9-6-13T15-8Q21 4 10 11T-17 5Z" fill="#17404b" transform="translate(3 4)"/><path d="M-17 5Q-20-9-6-13T15-8Q21 4 10 11T-17 5Z" fill="${col}"/><path d="M-11-4Q-4-10 7-7" stroke="#fff" stroke-width="3" opacity=".55" fill="none" stroke-linecap="round"/></g>`;
let timer = 0;
GAMES.wall = {size: 'slim',
  html: () => `<svg id="wall" class="play" viewBox="0 0 354 420"><defs><linearGradient id="wg" x2="0" y2="1"><stop stop-color="#5b98a3"/><stop offset="1" stop-color="#2f6f7c"/></linearGradient></defs><rect width="354" height="420" fill="url(#wg)"/><path d="M0 60L70 20 120 70 60 130 0 110ZM230 0H354V70L290 110 240 60ZM40 200L130 170 170 230 100 290 30 260ZM230 200L330 160 354 260 280 300ZM150 330L250 300 290 380 200 420H140Z" fill="#fff" opacity=".07"/><path d="M0 110L60 130 40 200 0 220ZM170 230L230 200 280 300 250 300ZM120 70L240 60 230 0H130Z" fill="#08242c" opacity=".12"/><path d="M0 34Q60 8 110 24T210 14T354 28V0H0Z" fill="#fff"/>
 <path id="rope" d="" stroke="${R}" stroke-width="3.500" fill="none"/><g id="holds"></g>
 <g class="cl" id="cl"><path d="M-6 30Q-14 40-16 54M8 30Q18 38 14 52" stroke="#1d3a55" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-22 52H-10V59H-22ZM8 50H20V57H8Z" fill="#6b3f22"/><path d="M-13 2Q0-4 13 2L12 32H-12Z" fill="#e9c46a"/><path d="M-12 26H12V32H-12Z" fill="${R}"/><path d="M-10 6Q-22-2-20-14M10 6Q16-8 4-22" stroke="#e9c46a" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="-20" cy="-15" r="6" fill="${CD}"/><circle cx="3" cy="-24" r="6" fill="${CD}"/><circle cx="-4" cy="-10" r="11" fill="#4b2f22"/><path d="M-15-11Q-15-25-4-25T7-11Z" fill="${R}"/><path d="M-15-12H7V-8H-15Z" fill="#fff"/></g></svg>${START('Klepni na chyt s bílým kruhem dřív, než se kruh zavře. Popraskané chyty tě neudrží.')}`,
  mount: api => {S.g.n = S.g.n || 0; clearTimeout(timer); let live = 0;
    const show = () => {const n = S.g.n, done = n >= HOLD.length; clearTimeout(timer);
      $('#holds').innerHTML = BADH.map((c, i) => Math.abs(i-n) < 3 ? `<g class="hold" data-b="1"><circle cx="${c[0]}" cy="${c[1]}" r="24" fill-opacity="0"/>${shape(c, '#a9b9bd', i+3)}<path d="M${c[0]-6} ${c[1]-9}L${c[0]} ${c[1]} ${c[0]-5} ${c[1]+9}M${c[0]} ${c[1]}L${c[0]+9} ${c[1]+3}" stroke="${CD}" stroke-width="2.200" fill="none"/></g>` : '').join('') + HOLD.map((c, i) => `<g class="hold" data-h="${i}"><circle cx="${c[0]}" cy="${c[1]}" r="28" fill-opacity="0"/>${shape(c, i < n ? '#8cc4c6' : [R, '#e3b23c', '#fff'][i%3], i)}${i === n ? `<circle class="ring" cx="${c[0]}" cy="${c[1]}" r="25" style="animation-duration:${live ? S.g.slow ? 5 : 1.900 : 60}s"/>` : ''}</g>`).join('');
      const q = n ? HOLD[n-1] : [120, 420]; $('#cl').style.transform = `translate(${q[0]-3}px,${q[1]+24-(done ? 14 : 0)}px)`; $('#rope').setAttribute('d', `M${q[0]} ${q[1]+52}Q${q[0]+26} ${(q[1]+480)/2} 176 430`);
      if (done) return api.win(); if (live) timer = setTimeout(() => slip('Pozdě! O kousek jsi sjela.'), S.g.slow ? 5000 : 1900)};
    const slip = t => {if (api.over() || !$('#wall')) return; snd.bad(); S.g.n = Math.max(0, S.g.n-1); live = 0; api.say(t + ' Zhluboka se nadechni a pokračuj.'); show()};
    GAMES.wall.show = show; show();
    $('#wall').onpointerdown = e => {const h = e.target.closest('.hold'); if (!h || api.over()) return; if (h.dataset.b) return slip('Křup! Tenhle chyt nedržel.'); if (+h.dataset.h !== S.g.n) return; S.g.n++; live = 1; beep(330 + S.g.n*45, 0, .13); api.save(); if (S.g.n < HOLD.length) api.say(`${S.g.n} z ${HOLD.length} chytů`); show()}},
  leave: () => clearTimeout(timer),
  help: () => {if (S.g.slow) return ''; S.g.slow = 1; GAMES.wall.show(); return 'Kiki tě pevně jistí. Kruh se teď zavírá mnohem pomaleji.'}};
}

/* ---------- vrstvy oblečení ---------- */
{
const IT = [
 ['Fleecová mikina', `<path d="M34 10Q50 22 66 10L88 24 96 74H80L76 50V104H24V50L20 74H4L12 24Z" fill="#1c7f92"/><path d="M50 18V104" stroke="#fff" stroke-width="3"/><path d="M34 10Q50 22 66 10L62 24H38Z" fill="#125563"/>`],
 ['Igelitka', `<path d="M20 34H80L88 108H12Z" fill="#fff"/><path d="M30 34V18Q30 8 38 8V34M70 34V18Q70 8 62 8V34" fill="none" stroke="#cfe4e5" stroke-width="7"/><path d="M20 34H80L88 108H12Z" fill="none" stroke="#a9cbd0" stroke-width="3"/><circle cx="50" cy="70" r="15" fill="${R}"/>`],
 ['Merino triko', `<path d="M36 10Q50 20 64 10L86 22 92 66H78L74 46V100H26V46L22 66H8L14 22Z" fill="#e3b23c"/><path d="M27 60H73M27 72H73M27 84H73" stroke="#fff" stroke-width="3" opacity=".7"/>`],
 ['Bavlněné triko', `<path d="M36 10Q50 20 64 10L86 22 92 46 78 50 74 42V100H26V42L22 50 8 46 14 22Z" fill="#fff" stroke="#a9cbd0" stroke-width="3" stroke-linejoin="round"/><path d="M50 72Q36 60 41 52T50 54T59 52Q64 60 50 72Z" fill="${R}"/>`]];
const ORDER = [2, 0], SLOT = ['Na tělo', 'Doprostřed', 'Navrch'];
const ic = i => `<svg viewBox="0 0 100 112" aria-hidden="true">${IT[i][1]}</svg>`;
GAMES.layers = {size: 'mid',
  html: () => {const n = S.g.n || 0; return `<div class="slots">${SLOT.map((s, i) => i < n ? `<div class="slot in">${ic(ORDER[i])}${s}</div>` : i === 2 && n === 2 ? `<div class="slot miss"><b>?</b>Ve výbavě nenalezeno</div>` : `<div class="slot">${s}</div>`).join('')}</div><div class="opts two">${IT.map((t, i) => ORDER.slice(0, n).includes(i) ? '' : `<button class="opt wear" data-l="${i}" ${n > 1 ? 'hidden' : ''}>${ic(i)}${t[0]}</button>`).join('')}</div>${START(n ? 'A co patří doprostřed?' : 'Čím začneš? Vyber vrstvu, která patří přímo na tělo.')}`},
  mount: api => {const h = e => {const b = e.target.closest('[data-l]'); if (!b || api.over()) return; const i = +b.dataset.l, n = S.g.n || 0;
    if (i !== ORDER[n]) {snd.bad(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return api.say(i === 1 ? 'Igelitka je na mokré boty. Na tělo ne.' : i === 3 ? 'Bavlna nasákne potem a na větru tě zchladí.' : 'Dobrá vrstva, ale ještě není na řadě.')}
    S.g.n = n + 1; snd.tap(); api.save(); api.redraw(); if (n === 1) api.win()}; card.querySelector('.opts').onclick = h},
  help: () => S.g.n ? 'Hledej to, co hřeje: fleece.' : 'Merino saje pot a hřeje, i když je vlhké. Ortovox by přikyvoval.'};
}

/* ---------- kontrola parťáka: 6 detailů, 3 chyby ---------- */
{
const Y = '#e3b23c', K = CD, TEAL = '#1c7f92';
const strand = (d, w = 13) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#a77a18" stroke-width="${w+3}"/><path d="${d}" stroke="${Y}" stroke-width="${w}"/></g>`;
const twin = d => strand(d, 14) + `<path d="${d}" fill="none" stroke="#a77a18" stroke-width="2.500"/>`;
const TILE = [
 ['Uzel', 0, 'Uzel je dotažený a konec má dost dlouhý.', '',
  twin('M50 52C74 42 72 18 50 18S26 42 50 52C74 62 72 86 50 86S26 62 50 52') + strand('M57 18L66 -6', 8) + strand('M42 19L27 5', 8) + `<path d="M31 9L25 3" stroke="${K}" stroke-width="9"/>`],
 ['Karabina u jistítka', 1, 'Dobře vidíš. Zámek karabiny je otevřený.', 'Otevřený zámek',
  `<g fill="none" stroke-linecap="round"><path d="M68 24Q64 12 48 12H42Q24 12 24 32V68Q24 88 44 88H54Q74 88 74 70" stroke="${K}" stroke-width="11"/><path d="M68 24Q64 12 48 12H42Q24 12 24 32V68" stroke="#5d7580" stroke-width="3"/><path d="M73 68L47 39" stroke="${TEAL}" stroke-width="9"/><path d="M66 60L55 48" stroke="${R}" stroke-width="13" stroke-linecap="butt"/></g><circle cx="74" cy="70" r="4" fill="#fff"/>`],
 ['Helma', 0, 'Helma sedí a je zapnutá.', '',
  `<path d="M24 50Q24 88 50 90T76 50Z" fill="#f6cfb4"/><path d="M14 50Q14 8 50 8T86 50Q50 40 14 50Z" fill="${R}"/><path d="M30 20V36M50 15V34M70 20V36" stroke="${RD}" stroke-width="6" stroke-linecap="round"/><path d="M25 47L38 80Q50 96 62 80L75 47" fill="none" stroke="${K}" stroke-width="5"/><rect x="42" y="82" width="16" height="10" rx="3" fill="${TEAL}"/><circle cx="40" cy="58" r="3.500" fill="${K}"/><circle cx="60" cy="58" r="3.500" fill="${K}"/><path d="M42 69Q50 76 58 69" fill="none" stroke="${K}" stroke-width="3.500" stroke-linecap="round"/>`],
 ['Navázání na sedák', 1, 'Přesně. Poutko na materiál unese expresky, ne člověka.', 'Poutko na materiál',
  `<path d="M22 62Q18 96 34 96T46 62M54 62Q50 96 66 96T78 62" fill="none" stroke="${TEAL}" stroke-width="9"/><path d="M6 34H94V50H6Z" fill="${K}"/><path d="M6 42H94" stroke="#5d7580" stroke-width="2.500" stroke-dasharray="5 4"/><rect x="43" y="38" width="14" height="32" rx="7" fill="none" stroke="${R}" stroke-width="6"/><path d="M10 50Q14 70 30 50" fill="none" stroke="#5d7580" stroke-width="4"/><path d="M70 50Q82 72 92 50" fill="none" stroke="#5d7580" stroke-width="4"/>` + strand('M81 60Q92 78 97 60T88 30L80 -6', 7) + strand('M76 58L86 64', 9)],
 ['Přezka sedáku', 0, 'Přezka je dotažená a popruh dost přečnívá.', '',
  `<path d="M-6 36H106V64H-6Z" fill="${TEAL}"/><path d="M-6 43H106M-6 57H106" stroke="#5fb1bf" stroke-width="2.500" stroke-dasharray="6 4"/><path d="M52 40H78V60Q86 72 82 94H64Q68 76 52 60Z" fill="#125563"/><rect x="28" y="26" width="38" height="48" rx="7" fill="none" stroke="#b9cdd2" stroke-width="9"/><path d="M47 28V72" stroke="#8fa9b0" stroke-width="8"/>`],
 ['Konec lana na zemi', 1, 'Ano. Bez uzlu na konci by lano mohlo projet jistítkem.', 'Chybí uzel',
  strand('M20 60C10 34 74 30 78 52S26 74 22 54S72 34 74 60S30 84 24 66', 8) + strand('M30 70Q56 84 72 78T92 88', 8) + `<path d="M84 84L94 89" stroke="${K}" stroke-width="10"/>`]];
const label = i => S.g.f.includes(i) ? `<b>${TILE[i][3]}</b>` : TILE[i][0];
const tap = (i, api) => {const f = S.g.f, ok = S.g.ok, T = TILE[i]; if (f.includes(i) || ok.includes(i)) return; (T[1] ? f : ok).push(i); api.save(); T[1] ? beep(560 + f.length*110, 0, .16) : snd.bad();
  const b = card.querySelector(`[data-c="${i}"]`); b.classList.add(T[1] ? 'hit' : 'fine'); b.lastElementChild.innerHTML = label(i); api.say(T[2] + (T[1] && f.length < 3 ? ` Ještě ${3 - f.length}.` : '')); if (f.length === 3) api.win()};
GAMES.check = {size: 'mid',
  html: () => {S.g.f = S.g.f || []; S.g.ok = S.g.ok || []; return `<div id="chk">${TILE.map((T, i) => `<button data-c="${i}" class="${S.g.f.includes(i) ? 'hit' : S.g.ok.includes(i) ? 'fine' : ''}"><svg viewBox="0 0 100 100" aria-hidden="true">${T[4]}</svg><span>${label(i)}</span></button>`).join('')}</div>${START('Klepni na to, co bys Kikimu před výlezem neodkývala.')}`},
  mount: api => {$('#chk').onclick = e => {const b = e.target.closest('[data-c]'); if (b && !api.over()) tap(+b.dataset.c, api)}; if (S.g.f.length === 3) api.win()},
  help: api => {const i = TILE.findIndex((T, n) => T[1] && !S.g.f.includes(n)); tap(i, api); return TILE[i][2]}};
}

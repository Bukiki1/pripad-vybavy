/* KRESLENÝ SVĚT: hora, tábory, postava a kamera */
const $ = s => document.querySelector(s), main = $('main'), card = $('#card');
const R = '#d8232a', RD = '#a8161d', C = '#26343c', CD = '#17232a';
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* bunda v pěti dílech */
const PC = [
 {v:'48 114 144 136',d:`<path d="M58 118H182L187 236Q120 250 53 236Z" fill="${C}"/><path d="M120 118H182L187 236Q150 244 120 244Z" fill="${CD}"/><path d="M58 118H182L182.500 126H57.500Z" fill="#0d171c"/><path d="M78 150L70 214M162 150L170 214" stroke="${R}" stroke-width="4" stroke-linecap="round"/><path d="M96 134Q92 180 97 236M146 134Q152 180 145 235" stroke="#3a4b55" stroke-width="2" fill="none"/>`},
 {v:'48 58 144 66',d:`<path d="M72 70Q92 60 104 72Q120 84 136 72Q148 60 168 70L188 84L183 121H57L52 84Z" fill="${R}"/><path d="M120 79Q130 78 136 72Q148 60 168 70L188 84L183 121H120Z" fill="${RD}"/><path d="M60 88Q74 78 88 80" stroke="#ef6a6e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M146 98L152 88 156 94 159 90 165 98Z" fill="#fff"/>`},
 {v:'92 70 56 180',d:`<path d="M120 78V244" stroke="#f3f9f8" stroke-width="13"/><path d="M120 78V244" stroke="${R}" stroke-width="7" stroke-dasharray="5 3"/><rect x="114" y="92" width="12" height="20" rx="5" fill="${CD}"/><circle cx="120" cy="106" r="3" fill="#f3f9f8"/>`},
 {v:'78 4 84 80',d:`<path d="M85 64Q80 12 120 9Q160 12 155 64Q140 80 120 80Q100 80 85 64Z" fill="${R}"/><path d="M120 9Q160 12 155 64Q140 80 120 80Q142 60 138 38Q134 16 120 9Z" fill="${RD}"/><path d="M99 50Q98 24 120 23Q142 24 141 50Q137 68 120 69Q103 68 99 50Z" fill="${CD}"/><path d="M92 40Q94 22 108 16" stroke="#ef6a6e" stroke-width="4" fill="none" stroke-linecap="round"/>`},
 {v:'4 76 232 164',d:`<path d="M54 82Q34 92 28 124L22 160 60 158 57 118Z" fill="${R}"/><path d="M22 159L10 226 43 234 60 157Z" fill="${C}"/><path d="M13 212L46 220 43 234 10 226Z" fill="${CD}"/><path d="M36 106Q40 96 48 92" stroke="#ef6a6e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M186 82Q206 92 212 124L218 160 180 158 183 118Z" fill="${RD}"/><path d="M218 159L230 226 197 234 180 157Z" fill="${CD}"/><path d="M227 212L194 220 197 234 230 226Z" fill="${C}"/>`}
];
const DRAW = [4, 0, 1, 3, 2];
const piece = (i, a = 'aria-hidden="true"') => `<svg viewBox="${PC[i].v}" ${a}>${PC[i].d}</svg>`;
const jacket = a => `<svg viewBox="0 0 240 250" ${a || ''}>${DRAW.map(i => PC[i].d).join('')}</svg>`;

/* pomůcky na kreslení */
const curve = p => {let d = `M${p[0]}`; for (let i = 0; i < p.length - 1; i++) {const a = p[i-1] || p[i], b = p[i], c = p[i+1], e = p[i+2] || c;
  d += `C${[b[0]+(c[0]-a[0])/6, b[1]+(c[1]-a[1])/6, c[0]-(e[0]-b[0])/6, c[1]-(e[1]-b[1])/6, c[0], c[1]].map(n => n.toFixed(1))}`} return d};
const rng = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const land = (p, g, drift) => `<path d="${curve(p)}V1650H-30Z" fill="url(#${g})"/><path d="${curve(p)}" fill="none" stroke="#fff" stroke-width="6"/>${drift.map(q => `<path d="${curve(q)}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>`).join('')}`;
const tree = (x, y, s) => `<use href="#tr" transform="translate(${x} ${y}) scale(${s})"/>`;
const rock = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 3Q-19-12-8-16T14-12Q22-6 21 3Z" fill="#3f7985"/><path d="M4-17Q18-14 21 3H8Q10-8 4-17Z" fill="#2a5c68"/><path d="M-17-8Q-10-19 4-17Q14-15 17-9Q6-13 0-9T-17-8Z" fill="#fff"/></g>`;
const tent = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="66" ry="13" fill="url(#pool)"/><path d="M-46 4Q-30-34-4-52Q26-36 48 4Z" fill="${a}"/><path d="M-4-52Q26-36 48 4H20Q14-28-4-52Z" fill="${b}"/><path d="M-22 4Q-14-24-4-40Q8-22 12 4Z" fill="#ffe2a0"/><path d="M-22 4Q-14-24-4-40Q-6-14-10 4Z" fill="#fff3cf"/><path d="M-4-40V4" stroke="${b}" stroke-width="2"/><path d="M-46 4L-60 8M48 4L62 8" stroke="${CD}" stroke-width="1.500"/><path d="M-36-14Q-22-38-4-52Q14-44 28-28Q12-38-4-46Q-22-34-36-14Z" fill="#fff"/></g>`;
const sign = (x, y, n) => `<g transform="translate(${x} ${y})"><path d="M0 2V-46" stroke="${CD}" stroke-width="4.500" stroke-linecap="round"/><path d="M0-45Q14-49 31-45L24-35 31-24Q14-27 0-23Z" fill="${R}"/><path d="M0-31Q14-34 28-30L31-24Q14-27 0-23Z" fill="${RD}"/><text x="7" y="-28" font-family="Barlow Condensed" font-weight="800" font-size="18" fill="#fff">${n}</text></g>`;

/* trasa: přes tyhle body postava opravdu jde */
const WAY = [[75,1545],[190,1500],[290,1450],[212,1402],[150,1330],[110,1260],[172,1181],[250,1110],[210,1050],[120,985],[180,900],[120,830],[205,752],[270,665],[210,625],[150,570],[180,520],[226,470],[180,410],[215,340],[184,267]];
const STOP = [0, 3, 6, 9, 12, 15, 20];           /* základna, tábory 1-5, vrchol */
const trail = (a, b) => `<path d="${curve(WAY.slice(a, b + 1))}" fill="none" stroke="#2c6875" stroke-width="3.500" stroke-dasharray="1 10" stroke-linecap="round"/>`;

{
const r = rng(7);
const stars = Array.from({length: 120}, (_, i) => `<circle cx="${(r()*390).toFixed()}" cy="${(r()*470).toFixed()}" r="${(.5+r()*1.4).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.6).toFixed(2)}" ${i % 9 ? '' : `class="tw" style="animation-delay:-${(r()*3).toFixed(1)}s"`}/>`).join('');
const band = (g, y, h, a, f, o) => Array.from({length: 58}, (_, i) => {const x = -14 + i*7.2, yy = y + Math.sin(i*f)*a + Math.sin(i*f*2.3+1)*a*.35, hh = h*(.62 + .38*Math.sin(i*.9 + Math.sin(i*.37)*3)); return `<rect x="${x.toFixed(1)}" y="${(yy-hh).toFixed(1)}" width="7.600" height="${hh.toFixed(1)}" fill="url(#${g})" opacity="${(o*(.55 + .45*Math.sin(i*.55+y))).toFixed(2)}"/>`}).join('');
const aurora = `<g transform="rotate(-8 195 200)">${band('au2', 150, 150, 26, .13, .55)}${band('au', 300, 170, 34, .1, .5)}</g>`;
const G = {la:[540,790,'#d9ebeb','#6ea4ad'],lb:[740,1010,'#e2f0f0','#659da7'],lc:[960,1220,'#e8f4f3','#5d97a2'],ld:[1180,1430,'#eef7f6','#56909c'],le:[1400,1650,'#f5fbfa','#7db1b9']};
const bulbs = [[-9,-22,0],[8,-18,1],[-16,-9,2],[3,-10,3],[17,-8,0],[-5,-34,1],[7,-33,2],[-2,-50,3],[5,-60,0]].map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="2.300" fill="${['#ffd76a','#ff6b6f','#9ff0df','#fff'][b[2]]}" class="tw" style="animation-delay:-${b[2]*.7}s"/>`).join('');
$('#world').innerHTML = `<defs>
 <linearGradient id="sk" x2="0" y2="1"><stop stop-color="#08242c"/><stop offset=".45" stop-color="#114654"/><stop offset=".72" stop-color="#2f7c89"/><stop offset="1" stop-color="#8cc4c6"/></linearGradient>
 <linearGradient id="au" x2="0" y2="1"><stop stop-color="#7fe6cf" stop-opacity="0"/><stop offset=".72" stop-color="#8ff0d8" stop-opacity=".8"/><stop offset=".86" stop-color="#d6fff4" stop-opacity=".9"/><stop offset="1" stop-color="#8ff0d8" stop-opacity="0"/></linearGradient>
 <linearGradient id="au2" x2="0" y2="1"><stop stop-color="#3fb6c0" stop-opacity="0"/><stop offset=".75" stop-color="#58c9c4" stop-opacity=".7"/><stop offset="1" stop-color="#58c9c4" stop-opacity="0"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#dff5f3" stop-opacity=".5"/><stop offset="1" stop-color="#dff5f3" stop-opacity="0"/></radialGradient>
 <radialGradient id="pool"><stop stop-color="#ffe2a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>
 <linearGradient id="pk" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#c4dfe1"/></linearGradient>
 <linearGradient id="ps" x2="0" y2="1"><stop stop-color="#9cc6cc"/><stop offset="1" stop-color="#5f9ca7"/></linearGradient>
 <linearGradient id="beam"><stop stop-color="#fff6cf" stop-opacity=".95"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></linearGradient>
 ${Object.entries(G).map(([k, g]) => `<linearGradient id="${k}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${g[0]}" y2="${g[1]}"><stop stop-color="${g[2]}"/><stop offset="1" stop-color="${g[3]}"/></linearGradient>`).join('')}
 <g id="tr"><ellipse cx="0" cy="1" rx="30" ry="5" fill="#2c6875" opacity=".4"/><path d="M-3 0H3V-10H-3Z" fill="#3a2a22"/><path d="M0-78Q8-56 18-48L9-49Q16-32 27-25L13-27Q20-12 33-6Q0 2-33-6Q-20-12-13-27L-27-25Q-16-32-9-49L-18-48Q-8-56 0-78Z" fill="#12505a"/><path d="M0-78Q8-56 18-48L9-49Q16-32 27-25L13-27Q20-12 33-6Q16-2 0-2Z" fill="#0b3740"/><path d="M0-78Q-8-56-18-48Q-8-52-2-58ZM-9-49Q-16-32-27-25Q-13-29-5-36ZM-13-27Q-20-12-33-6Q-18-10-7-16ZM3-66Q9-54 18-48Q9-50 5-55ZM12-44Q18-31 27-25Q17-27 11-32Z" fill="#fff"/></g>
</defs>
<rect width="390" height="820" fill="url(#sk)"/>${stars}
${aurora}
<g transform="translate(-262 118)"><circle cx="322" cy="140" r="86" fill="url(#halo)"/><path d="M328 104A36 36 0 1 0 357 147A30 30 0 0 1 328 104Z" fill="#fbfffe"/><circle cx="306" cy="150" r="4" fill="#d5e8e8"/><circle cx="318" cy="163" r="2.500" fill="#d5e8e8"/></g>
<path d="${curve([[-30,560],[20,470],[60,500],[110,430],[160,500],[240,520],[300,440],[340,470],[420,400]])}V820H-30Z" fill="#4d95a0" opacity=".75"/>
<path d="${curve([[-30,520],[30,540],[80,505],[140,560],[250,560],[330,500],[420,540]])}V820H-30Z" fill="#397f8c"/>
<path d="M224 272Q195 257 166 272Q168 304 160 340Q128 372 112 424Q70 470 52 540Q10 590-30 640V900H420V620Q370 570 346 520Q322 470 290 440Q272 384 238 350Q234 304 224 272Z" fill="url(#pk)"/>
<path d="M200 265L224 272Q234 304 238 350Q272 384 290 440Q322 470 346 520Q370 570 420 620V900H230Q262 700 218 600Q236 520 206 450Q214 380 195 330Q204 296 200 265Z" fill="url(#ps)"/>
<path d="M160 340Q176 352 170 380Q152 400 156 430Q136 420 128 396Q142 362 160 340ZM112 424Q132 446 122 480Q100 500 98 540Q80 520 78 482Q92 450 112 424ZM52 540Q72 552 66 584Q44 600 40 630L4 604Q32 574 52 540ZM176 440Q190 470 178 500Q160 516 164 548Q148 530 152 500Q168 470 176 440Z" fill="#2f6f7c"/>
<path d="M238 350Q226 372 234 398Q250 410 246 440Q268 430 272 410Q262 372 238 350ZM290 440Q276 462 284 492Q300 510 298 540Q318 528 322 500Q314 462 290 440Z" fill="#1f5865"/>
<path d="M170 290Q180 300 176 322Q184 340 178 356M206 300Q216 330 212 352M140 450Q134 470 140 486" stroke="#8fbcc3" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M166 272Q195 257 224 272Q216 276 211 285Q203 276 196 287Q188 277 181 288Q175 278 166 272Z" fill="#fff"/>
${trail(15,20)}
${land([[-30,640],[50,600],[130,572],[210,566],[300,590],[420,570]],'la',[[[20,640],[70,622],[120,618]],[[170,612],[230,606],[262,612]],[[300,640],[340,628],[390,632]]])}
<path d="M256 584Q262 500 286 468Q330 440 354 478Q402 494 404 584Q340 608 256 584Z" fill="#447f8b"/><path d="M326 456Q344 464 354 478Q402 494 404 584Q376 596 340 597Q356 530 326 456Z" fill="#285965"/><path d="M286 468Q330 440 354 478Q336 470 324 486Q306 470 286 468ZM270 540Q284 532 296 538Q284 546 270 540ZM360 520Q376 512 390 522Q376 530 360 520Z" fill="#fff"/><path d="M306 482Q296 520 304 548T298 590" fill="none" stroke="${R}" stroke-width="3.500"/>${[[306,484],[299,520],[304,552]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="4.500" fill="#f3f9f8" stroke="${CD}" stroke-width="1.500"/>`).join('')}
${tent(62,602,.8,'#1c7f92','#125563')}${rock(118,582,.5)}${sign(212,570,5)}
${trail(12,15)}
${land([[-30,770],[50,752],[140,746],[240,756],[320,790],[420,800]],'lb',[[[20,800],[90,784],[140,788]],[[190,820],[260,812],[300,824]],[[40,880],[100,862],[150,872]]])}
<path d="M42 754V682M168 752V680" stroke="#3a2a22" stroke-width="5.500" stroke-linecap="round"/><path d="M42 688Q104 720 168 686" fill="none" stroke="${CD}" stroke-width="2"/>${[[54,696,-5],[84,705,4],[116,704,-4],[143,696,6]].map((c, i) => `<g transform="translate(${c[0]} ${c[1]}) rotate(${c[2]})"><path d="M-12 1H12V30H-12Z" fill="#fff"/><path d="M-9 4H9V21H-9Z" fill="${['#1d6272','#8cc4c6','#397f8c','#a8161d'][i]}"/><path d="M-9 21L-3 12 1 16 5 10 9 15V21Z" fill="#fff" opacity=".85"/><rect x="-2" y="-4" width="4" height="8" rx="1" fill="${R}"/></g>`).join('')}
${tent(312,790,.78,'#d8232a','#96131a')}${sign(254,764,4)}${tree(364,806,1)}${tree(16,768,.7)}
${trail(9,12)}
${land([[-30,1020],[60,994],[160,982],[270,972],[420,980]],'lc',[[[10,1050],[70,1032],[120,1036]],[[180,1030],[250,1020],[300,1026]],[[290,1070],[340,1060],[384,1068]]])}
<g transform="translate(222 984)"><path d="M106-22L190-52V12L106-10Z" fill="url(#beam)"/><ellipse cx="56" cy="5" rx="66" ry="6" fill="#2c6875" opacity=".45"/><path d="M0-8Q0-26 16-29L32-50Q36-55 46-55H72Q80-55 86-48L98-30Q112-28 112-14V-6H0Z" fill="${R}"/><path d="M0-8V-6H112V-14Q60-20 0-14Z" fill="${RD}"/><path d="M36-46Q38-49 44-49H54V-31H26ZM60-49H72Q77-49 81-44L90-31H60Z" fill="#ffe2a0"/><path d="M32-50Q36-55 46-55H72Q80-55 86-48Q60-54 32-50ZM16-29Q8-28 4-23Q12-27 26-28Z" fill="#fff"/><path d="M38-57V-62H82V-57" stroke="${CD}" stroke-width="3" fill="none"/><path d="M30-66H92L98-62H26Z" fill="#8cc4c6"/><circle cx="25" cy="-6" r="11" fill="${CD}"/><circle cx="88" cy="-6" r="11" fill="${CD}"/><circle cx="25" cy="-6" r="4.500" fill="#cfe4e5"/><circle cx="88" cy="-6" r="4.500" fill="#cfe4e5"/><circle cx="109" cy="-19" r="4" fill="#fff6cf"/><path d="M57-30V-10M66-24H72" stroke="${RD}" stroke-width="2"/></g>
<path d="M-20 1012Q100 988 222 982" stroke="#8fbcc3" stroke-width="3" fill="none" stroke-dasharray="7 5"/><path d="M-20 1022Q100 998 222 990" stroke="#8fbcc3" stroke-width="3" fill="none" stroke-dasharray="7 5"/>
${sign(62,994,3)}${tree(20,1006,1)}${tree(188,978,.55)}
${trail(6,9)}
${land([[-30,1200],[60,1184],[150,1180],[260,1196],[420,1230]],'ld',[[[20,1236],[80,1220],[130,1224]],[[190,1252],[250,1242],[300,1254]],[[30,1310],[80,1296],[120,1302]]])}
${tent(306,1210,.95,'#1c7f92','#125563')}
<g transform="translate(46 1188)"><ellipse cx="38" cy="1" rx="46" ry="5" fill="#2c6875" opacity=".45"/><rect width="76" height="46" y="-46" rx="8" fill="${CD}"/><path d="M4-44Q38-52 72-44L70-41Q38-47 6-41Z" fill="#fff"/><path d="M14-46V-57H62V-46" fill="none" stroke="${CD}" stroke-width="5"/>${[19,57].map(x => `<circle cx="${x}" cy="-20" r="14" fill="#8cc4c6"/><circle cx="${x}" cy="-20" r="10" fill="#397f8c"/><circle cx="${x}" cy="-20" r="4.500" fill="${CD}"/>`).join('')}<rect x="28" y="-38" width="20" height="8" rx="2" fill="${R}"/><circle cx="32" cy="-10" r="2" fill="#ffe2a0"/><circle cx="38" cy="-10" r="2" fill="#fff"/><circle cx="44" cy="-10" r="2" fill="${R}"/></g>
<g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"><path class="tw" d="M132 1120V1097L149 1091V1113"/><path class="tw" d="M34 1112V1089L42 1093"/><path class="tw" d="M86 1092V1072"/></g><g fill="#fff"><ellipse cx="128" cy="1121" rx="5" ry="4"/><ellipse cx="145" cy="1114" rx="5" ry="4"/><ellipse cx="30" cy="1113" rx="5" ry="4"/><ellipse cx="82" cy="1093" rx="5" ry="4"/></g>
${sign(226,1190,2)}${tree(372,1226,1.1)}
${trail(3,6)}
${land([[-30,1440],[90,1420],[200,1402],[310,1400],[420,1416]],'le',[[[20,1476],[80,1460],[130,1464]],[[200,1470],[260,1476],[300,1470]],[[320,1520],[360,1512],[400,1518]]])}
<g transform="translate(250 1399)"><path d="M0 11L24-9H112L98 11Z" fill="${R}"/><path d="M12 1H105M33-9L15 11M61-9L49 11M89-9L83 11" stroke="#fff" stroke-width="2.500" opacity=".8"/><path d="M0 11H98V14H0Z" fill="${RD}"/><rect x="84" y="-22" width="13" height="18" rx="4" fill="#8cc4c6"/><rect x="86" y="-26" width="9" height="5" rx="2" fill="${CD}"/><path d="M40-9Q42-19 52-19H64V-9Z" fill="#fff"/></g>
<g transform="translate(352 1402)" stroke="${CD}" stroke-width="4" stroke-linecap="round"><path d="M0-22L-12 4M0-22L12 4M0-22V4"/><path d="M-16-16L20-44" stroke="#397f8c" stroke-width="10"/><path d="M14-39L25-48" stroke="#8cc4c6" stroke-width="13"/></g>
${[[232,1410],[180,1412],[140,1420]].map(c => `<path d="M${c[0]} ${c[1]}q-6-10-8-18M${c[0]} ${c[1]}q0-12 2-22M${c[0]} ${c[1]}q6-9 10-15" stroke="#2c6875" stroke-width="2.500" fill="none" stroke-linecap="round"/>`).join('')}
${sign(114,1420,1)}${tree(52,1434,1.2)}${tree(12,1444,.95)}
${trail(0,3)}
${tent(330,1556,1.05,'#d8232a','#96131a')}${rock(276,1590,.7)}
<g transform="translate(196 1572) scale(1.700)">${tree(0,0,1)}<path d="M-13-24Q0-16 14-25M-22-8Q0 0 24-9M-8-46Q0-41 9-47" stroke="#ffe2a0" stroke-width="1" fill="none"/>${bulbs}<path d="M0-90L2.500-82.500 10-82 4-77.500 6-70 0-74.500-6-70-4-77.500-10-82-2.500-82.500Z" fill="#ffd76a"/></g>
<g transform="translate(232 1578)"><path d="M0-16H20V2H0Z" fill="${R}"/><path d="M8-16H12V2H8ZM0-10H20V-6H0Z" fill="#fff"/><path d="M22-11H38V2H22Z" fill="#397f8c"/><path d="M28-11H32V2H28Z" fill="#fff"/></g>
<g transform="translate(214 272)"><path d="M0 2V-60" stroke="${CD}" stroke-width="4.500" stroke-linecap="round"/><path d="M0-60Q18-68 35-58T66-60V-28Q48-20 35-28T0-28Z" fill="${R}"/><path d="M35-58T66-60V-28Q48-20 35-28Q42-42 35-58Z" fill="${RD}"/><text x="20" y="-34" font-family="Barlow Condensed" font-weight="800" font-size="25" fill="#fff">Ň</text></g>
<g id="hero"><g transform="scale(1.180)"><ellipse cx="0" cy="1" rx="18" ry="4" fill="#2c6875" opacity=".5"/>
 <g class="la" style="transform-origin:-5px -23px"><path d="M-6-22L-7-2" stroke="#1d3a55" stroke-width="9" stroke-linecap="round"/><path d="M-14 0H-3V-7H-10Q-14-5-14 0Z" fill="#6b3f22"/></g><g class="lb" style="transform-origin:5px -23px"><path d="M6-22L7-2" stroke="#24486a" stroke-width="9" stroke-linecap="round"/><path d="M14 0H3V-7H10Q14-5 14 0Z" fill="#7d4b2a"/></g>
 <g class="bd"><rect x="-20" y="-49" width="14" height="28" rx="6" fill="#1c7f92"/><rect x="-20" y="-54" width="14" height="7" rx="3.500" fill="#e9c46a"/><path d="M-18-36H-9" stroke="#125563" stroke-width="2.500"/>
 <path d="M-11-46Q0-53 11-46L13-20H-13Z" fill="#e9c46a"/><path d="M-12-32H12M-12-28H12" stroke="${R}" stroke-width="2"/><path d="M-10-43L-19-28M10-43L20-54" stroke="#e9c46a" stroke-width="7" stroke-linecap="round"/>
 <g class="shell"><path d="M-12-47Q0-55 12-47L15-18H-15Z" fill="${C}"/><path d="M-12-47Q0-55 12-47L13-36H-13Z" fill="${R}"/><path d="M-10-43L-19-28M10-43L20-54" stroke="${R}" stroke-width="8" stroke-linecap="round"/><path d="M0-48V-18" stroke="${R}" stroke-width="2.500"/></g>
 <circle cx="-20" cy="-26" r="5.500" fill="${CD}"/><circle cx="21" cy="-57" r="5.500" fill="${CD}"/><path d="M-23-30L-16-27M18-53L25-54" stroke="${R}" stroke-width="2"/>
 <path d="M-12-62Q-16-44-9-41Q0-45 9-41Q16-44 12-62Z" fill="#4b2f22"/><circle cx="0" cy="-59" r="10" fill="#f6cfb4"/><circle cx="-4" cy="-59" r="1.500" fill="${CD}"/><circle cx="4" cy="-59" r="1.500" fill="${CD}"/><circle cx="-6.500" cy="-55.500" r="2" fill="#ef9d8c" opacity=".7"/><circle cx="6.500" cy="-55.500" r="2" fill="#ef9d8c" opacity=".7"/><path d="M-3-54.500Q0-51.500 3-54.500" stroke="${CD}" stroke-width="1.300" fill="none" stroke-linecap="round"/>
 <path d="M-11-62Q-10-76 0-76T11-62Z" fill="#fff"/><path d="M0-76Q10-76 11-62H4Q5-71 0-76Z" fill="#cfe4e5"/><path d="M-12.500-65.500H12.500V-60H-12.500Z" fill="${R}"/><circle cx="0" cy="-78" r="4.500" fill="${R}"/></g>
</g></g>`;
/* popředí: tmavé stromy v rozích */
$('#fore').setAttribute('viewBox', '0 0 390 130');
$('#fore').innerHTML = `<g class="fl"><path d="M-30 140V70L4-6 16 26 10 24 26 52 18 50 38 84 26 82 48 140Z" fill="#071f26"/><path d="M4-6L16 26 10 24 26 52 18 50 38 84 26 82 48 140H20Q18 60 4-6Z" fill="#04171d"/></g><g class="fr"><path d="M420 140V60L384 14 374 40 380 38 366 66 374 64 354 98 366 96 346 140Z" fill="#071f26"/></g>`;
$('#scene').insertAdjacentHTML('beforeend', Array.from({length: 24}, () => {const s = (2 + r()*5).toFixed(1); return `<i class="flake" style="left:${(r()*110).toFixed()}%;width:${s}px;height:${s}px;opacity:${(.45+r()*.5).toFixed(2)};animation-duration:${(6+r()*9).toFixed(1)}s;animation-delay:-${(r()*15).toFixed(1)}s"></i>`}).join(''));
}

/* kamera a chůze po trase */
const Walk = (() => {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', curve(WAY));
  const L = p.getTotalLength(), N = 700, pts = Array.from({length: N + 1}, (_, i) => {const q = p.getPointAtLength(L * i / N); return [q.x, q.y]});
  const at = STOP.map(w => {let b = 0, m = 1e9; pts.forEach((q, i) => {const d = Math.hypot(q[0]-WAY[w][0], q[1]-WAY[w][1]); if (d < m) {m = d; b = i}}); return b});
  let pos = at[0], cy = 0, where = -1, run = 0, alt = 0;
  const alts = () => [BASEALT, ...CAMPS.map(c => c.alt), TOPALT];
  const draw = () => {
    const q = pts[Math.round(pos)], box = $('#scene'), k = box.clientWidth / 390, h = box.clientHeight;
    $('#hero').setAttribute('transform', `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})`);
    const low = h - Math.max(30, h * .2) - q[1] * k, top = Math.min(36, h * .36 - 214 * k);
    const t = Math.max(h - 1620 * k, Math.min(top, cy * top + (1 - cy) * low));
    $('#world').style.transform = `translate3d(0,${t.toFixed(1)}px,0)`;
    const e = $('#alt'); if (e) e.textContent = Math.round(alt).toLocaleString('cs') + ' m n. m.';
  };
  const go = (i, cover) => {
    const a = at[i], c = cover ? 1 : 0, A = alts()[i], jump = where < 0 || calm;
    if (jump) {pos = a; cy = c; alt = A; where = i; draw(); return}
    const p0 = pos, c0 = cy, a0 = alt; where = i;
    if (p0 === a && c0 === c) {draw(); return}
    const id = ++run, ms = c0 !== c ? 2600 : 2900, t0 = performance.now(), walk = p0 !== a;
    main.classList.toggle('walk', walk);
    const end = () => {if (id !== run) return; run++; pos = a; cy = c; alt = A; main.classList.remove('walk'); draw()};
    const step = t => {if (id !== run) return; const u = Math.min(1, (t - t0) / ms), e = u < .5 ? 2*u*u : 1 - (2-2*u)**2/2; pos = p0 + (a-p0)*e; cy = c0 + (c-c0)*e; alt = a0 + (A-a0)*e; draw(); u < 1 ? requestAnimationFrame(step) : end()};
    requestAnimationFrame(step); setTimeout(end, ms + 400);
  };
  const sizeWatch = new ResizeObserver(draw); sizeWatch.observe($('#scene'));
  return {go};
})();

/* zvuky */
let ac, mute = false; try {mute = localStorage.getItem('pripad-ticho') === '1'} catch (e) {}
const beep = (f, at = 0, len = .22, type = 'triangle', v = .16) => {if (mute) return; try {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + .03)} catch (e) {}};
const snd = {tap: () => beep(520, 0, .07, 'sine', .08), ok: () => [523, 659, 784].forEach((f, i) => beep(f, i * .09)), bad: () => [220, 174].forEach((f, i) => beep(f, i * .12, .2, 'sine', .2)), win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => beep(f, i * .13, .3)), clue: () => [392, 587, 880].forEach((f, i) => beep(f, i * .1, .4, 'sine', .16))};
const drawMute = () => {$('#mute').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9H8L13 5V19L8 15H4Z" fill="#fff"/>${mute ? '<path d="M17 9L22 15M22 9L17 15"/>' : '<path d="M17 9Q19 12 17 15M20 6Q24 12 20 18"/>'}</svg>`; $('#mute').setAttribute('aria-label', mute ? 'Zapnout zvuk' : 'Vypnout zvuk')};
$('#mute').onclick = () => {mute = !mute; try {localStorage.setItem('pripad-ticho', mute ? '1' : '0')} catch (e) {} drawMute(); snd.tap()}; drawMute();

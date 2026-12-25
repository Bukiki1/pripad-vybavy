/* OBSAH HRY: otázky, tábory a hlášky. Tady se mění texty.
   o = možnosti [text, reakce], ok = pořadí správné možnosti (od nuly) */
const PRAVDA = (t, ok, yes, no) => ({type: 'quiz', tf: 1, t, ok, o: [['Pravda', ok === 0 ? yes : no], ['Lež', ok === 1 ? yes : no]]});

const BASE = [
  PRAVDA('Na prvním rande jsme byli v kině.', 1, 'Správně, lež. Plátno bylo mnohem větší.', 'Ale kdepak. Vzpomeň si, na co jsme koukali.'),
  PRAVDA('Slovo „Ňumine“ vzniklo z „noobine“.', 0, 'Pravda. Akademie věd to zatím odmítá uznat.', 'Je to tak. Zeptej se Kikiho.'),
  PRAVDA('Dohromady nás dala dechovka.', 1, 'Lež. Dechovka s tím neměla nic společného.', 'Dechovka opravdu ne.')
];

const PLACES = ['U Pejska a Kočičky', 'Rakousko, feraty', 'Vysoké Tatry', 'Praha, Kikiho narozeniny'];
const PHOTO = (f, x, y, z, ok, cap, say, pos = 80) => ({type: 'quiz', photo: {f, x, y, z, cap, pos}, t: 'Kde vznikl tenhle detail?', ok, say, o: PLACES.map(p => [p, ''])});

const CAMPS = [
  {name: 'Pole', alt: 640, letter: 'D', clue: 'Nebojí se větru.',
    intro: 'Tady to všechno začalo. Pole, tma a dva lidi, co koukají nahoru.',
    tasks: [
      {type: 'map', t: 'Kde jsme na prvním rande leželi a koukali na hvězdy?', say: 'Přesně tady. Nejlepší planetárium ve Zlíně, vstup zdarma.'},
      {type: 'stars', t: 'Spoj hvězdy od 1 do 7', say: 'Souhvězdí Ňumíka! Astronomové ho přehlíželi celá staletí.'},
      {type: 'quiz', t: 'Podle které hvězdy najdeš v noci sever?', ok: 1, o: [
        ['Podle té nejjasnější', 'Nejjasnější je Sirius. Krásný, ale na sever tě nedovede.'],
        ['Podle Polárky', 'Přesně. S Polárkou trefíš i z pole domů.'],
        ['Podle té, co bliká červeně', 'To bylo nejspíš letadlo.']]}
    ]},
  {name: 'Písnička', alt: 1180, letter: 'A', clue: 'Déšť po něm steče.',
    intro: 'Ze stanu hraje hudba. Tahle kapela nás dala dohromady, takže tady nesmíš zaváhat.',
    tasks: [
      {type: 'song', t: 'Poslechový důkaz', p: 'Kiki teď ze svého mobilu pustí jednu naši písničku. Poslouchej.'},
      {type: 'quiz', t: 'Která to je?', ok: 2, o: [
        ['With or Without You', 'Skoro. Kiki je rozhodně „with you“, ale tahle to není.'],
        ['Beautiful Day', 'Den je to krásný, písnička je jiná.'],
        ['Iris (Hold Me Close)', 'Ano! A „hold me close“ bere Kiki jako výzvu.'],
        ['Every Breaking Wave', 'Vlny ne. Jsme na horách, vyšetřovatelko.']]},
      {type: 'simon', t: 'Zopakuj melodii', say: 'Absolutní sluch. Bono by měl začít být nervózní.'},
      {type: 'quiz', t: 'Ze kterého města jsou U2?', ok: 0, o: [
        ['Dublin', 'Dublin je správně.'],
        ['Liverpool', 'To byli Beatles.'],
        ['Londýn', 'Vedle. Ještě kousek přes moře.']]},
      {type: 'quiz', t: 'Kytarista U2 si říká The Edge. Co to znamená?', ok: 2, o: [
        ['Ledovec', 'Chladné, ale ne.'],
        ['Vrchol', 'Skoro! Zůstaň v horách, jen o kousek vedle.'],
        ['Hrana', 'Ano. Ideální přezdívka i pro horolezce.']]}
    ]},
  {name: 'Noční jízda', alt: 1720, letter: 'U', clue: 'Přes pyžamo se nosit dá, ale je to škoda.',
    intro: 'Stopy pneumatik ve sněhu. Někdo tudy projel pozdě večer a zjevně neměl kam spěchat.',
    tasks: [
      {type: 'quiz', wear: 1, t: 'Co jsi měla na večerních projížďkách povinně na sobě?', ok: 3, o: [
        ['Večerní šaty', 'Elegantní, ale svědci mluví o něčem pohodlnějším.'],
        ['Sedák a helmu', 'V autě? Kiki řídí líp, než si myslíš.'],
        ['Neopren', 'Auto bylo suché. Zkus něco pohodlnějšího.'],
        ['Pyžamo', 'Správně. Nejlepší dress code na světě.']]},
      {type: 'quiz', t: 'A kam jsme vlastně jeli?', ok: 1, o: [
        ['Na tajnou misi', 'O té by Kiki nesměl mluvit.'],
        ['Nikam, jen tak', 'Přesně. Cíl cesty seděl vedle na sedadle.'],
        ['Pro kapalinu do ostřikovačů', 'Romantika, ale ne.']]},
      {type: 'drive', t: 'Noční jízda: posbírej 12 hvězd', say: 'Dvanáct hvězd a pyžamo bez jediného záhybu.'}
    ]},
  {name: 'Fotostěna', alt: 2210, letter: 'B', clue: 'Má kapuci, ale není to trpaslík.',
    intro: 'Na šňůře visí zabavené fotky. Laborka z nich ale vyvolala jenom detaily.',
    tasks: [
      PHOTO('ferrata', 27, 93, 4.6, 1, 'Rakousko', 'Dva lidi, jedna kláda a nulová panika.'),
      PHOTO('praha', 54, 66, 3.2, 3, 'Brasileiro, Praha', 'Kiki slavil, maso padlo za vlast.'),
      {type: 'quiz', t: 'Zkouška paměti: kdo měl na feratě v Rakousku modrý sedák?', ok: 0, o: [
        ['Kiki', 'Ano. Ňumík měl červený, ten se na fotkách neztratí.'],
        ['Ňumík', 'Kdepak, tvůj byl červený.'],
        ['Kláda', 'Kláda jistila bez sedáku.']]},
      PHOTO('tatry', 6, 59, 2.2, 2, 'Vysoké Tatry', 'Tahle pusa se jako žolík nepočítá.', 0),
      PHOTO('restaurace', 46, 66, 4.8, 0, 'U Pejska a Kočičky', 'Naše oblíbená restaurace. Sushi nemělo šanci.'),
      {type: 'quiz', t: 'Co měl Kiki v Tatrách na hlavě?', ok: 2, o: [
        ['Helmu', 'Rozumné, ale ne.'],
        ['Kapuci', 'Kapuci jsi měla ty.'],
        ['Kostkovanou čepici', 'Ano. Modrá, kostkovaná, nepřehlédnutelná.'],
        ['Sníh', 'Sníh byl všude kolem, na hlavě zrovna ne.']]},
      {type: 'jig', t: 'Slep roztrhanou fotku', say: 'Důkaz je zase celý. Laborka tleská.'}
    ]},
  {name: 'Stěna', alt: 2630, letter: 'N', clue: 'Má dva rukávy a na hřebeni ho budeš milovat.',
    intro: 'Poslední překážka před vrcholem. Začátečnické otázky došly, tady rozhodují zkušenosti.',
    tasks: [
      {type: 'check', t: 'Kontrola parťáka: tři věci jsou špatně. Najdi je.', say: 'Všechny tři chyby odhalené. S tebou by Kiki lezl kamkoliv.'},
      {type: 'quiz', t: 'Kiki leze první a má cvaknutou teprve první expresku. Kde stojíš, když ho jistíš?', ok: 2, o: [
        ['Pár metrů od stěny, ať na něj dobře vidím', 'Výhled pěkný. Pád by tě ale přitáhl ke stěně a Kiki by letěl o to níž.'],
        ['Přímo pod ním, ať ho případně chytím', 'Romantické, jenže při pádu by přistál na tobě.'],
        ['Blízko u stěny, krok stranou, s minimem volného lana', 'Přesně. Takhle nízko nad zemí rozhoduje každý kousek volného lana.']]},
      {type: 'quiz', t: 'Lezeš jako první a noha se ti dostala mezi lano a stěnu. Co hrozí, když teď spadneš?', ok: 1, o: [
        ['Vycvakne se nejbližší expreska', 'To hrozí spíš u expresky cvaknuté obráceně. Tady jde o něco jiného.'],
        ['Lano mě převrátí hlavou dolů', 'Ano. Proto pozor, kudy vede lano, a helma patří na hlavu.'],
        ['Pád bude delší, jinak nic', 'Délka se skoro nezmění. Horší je, jak při něm budeš otočená.']]},
      {type: 'wall', t: 'Vylez stěnu', say: 'Nahoře! A ani jednou jsi nezakřičela „ber“. Skoro.'},
      {type: 'quiz', t: 'Kiki leze feratu před tebou. Kdy můžeš vlézt do dalšího úseku lana?', ok: 0, o: [
        ['Až se přecvakne za další kotvení', 'Správně. V jednom úseku mezi kotveními je vždycky jen jeden člověk.'],
        ['Až bude aspoň dva metry nade mnou', 'Dva metry nestačí. Kdyby uklouzl, zastaví se až o kotvení, tedy o tebe.'],
        ['Hned za ním, hlavně když máme oba set', 'Set zachytí Kikiho. Tebe před Kikim neochrání.']]},
      {type: 'quiz', t: 'Proč se na feratě nepadá, i když máš set s tlumičem?', ok: 2, o: [
        ['Ocelové lano by se mohlo přetrhnout', 'Lano vydrží. Vydržet by to musela hlavně ty.'],
        ['Tlumič funguje jen do určité výšky nad zemí', 'Výška nad zemí s tím nemá nic společného.'],
        ['Letím až ke kotvení a ocel na rozdíl od lana nepruží', 'Přesně. Tlumič je poslední záchrana, ne plán.']]},
      {type: 'quiz', t: 'Jste v půlce feraty a z dálky zahřmí. Co uděláte?', ok: 1, o: [
        ['Cvakneme se oběma karabinami a počkáme', 'Ocelové lano je při bouřce to poslední, čeho se chceš držet.'],
        ['Nejbližší únikovou cestou pryč od lana a z hřebene', 'Správně. Vrchol počká, bouřka ne.'],
        ['Zrychlíme, ať jsme co nejdřív nahoře', 'Na vrcholu bys byla nejvyšší bod široko daleko.'],
        ['Schováme se těsně pod nejbližší převis', 'Blesk umí přeskočit i pod převis. A lano máš pořád vedle sebe.']]},
      {type: 'layers', t: 'Obleč se na hřeben', say: 'Merino máš, mikinu máš. Ale vrchní vrstva ve výbavě chybí. Zajímavé…'}
    ]}
];
const BASEALT = 230, TOPALT = 2912;

/* jednopísmenné předložky a spojky nenechá viset na konci řádku */
const nb = s => {for (let i = 0; i < 2; i++) s = s.replace(/(^|[\s\u00a0„(])([ksvzouai]) /gi, '$1$2\u00a0'); return s};
for (const t of [...BASE, ...CAMPS.flatMap(c => c.tasks)]) {for (const k of ['t', 'say', 'p']) if (t[k]) t[k] = nb(t[k]); if (t.o) t.o = t.o.map(x => x.map(nb))}
for (const c of CAMPS) {c.intro = nb(c.intro); c.clue = nb(c.clue)}

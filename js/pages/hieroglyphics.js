/* ═══════════════════════════════════════════════════════════════
   HIEROGLYPHICS — “The Language of the Gods”
   A carved, torch-lit 3D wall of genuine phrases; a sign explorer;
   a scribe's desk that renders a name in uniliteral signs.
   Code points resolved from Unicode names (Gardiner numbering).
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;
  const CP = { G1: 0x1313F, M17: 0x131CB, M17A: 0x131CC, Z4: 0x133ED, D36: 0x1309D, G43: 0x13171, D58: 0x130C0, Q3: 0x132AA, I9: 0x13191, G17: 0x13153, N35: 0x13216, D21: 0x1308B, O4: 0x13254, V28: 0x1339B, Aa1: 0x1340D, F32: 0x13121, O34: 0x13283, S29: 0x132F4, N37: 0x13219, N29: 0x1320E, V31: 0x133A1, W11: 0x133BC, X1: 0x133CF, V13: 0x1337F, D46: 0x130A7, I10: 0x13193, E23: 0x130ED,
    S34: 0x132F9, F35: 0x13124, R4: 0x132B5, Y5: 0x133E0, F31: 0x1311F, S40: 0x13300, R11: 0x132BD, R8: 0x132B9, N5: 0x131F3, A1: 0x13000, B1: 0x13050, A40: 0x1302D, N25: 0x13209, O1: 0x13250, D54: 0x130BB, Y1: 0x133DB, M23: 0x131D3, X8: 0x133D9, Q1: 0x132A8, D4: 0x13079, V30: 0x1339F, N16: 0x131FE, G39: 0x1316D, Aa11: 0x13419, P8: 0x132A4,
    O29: 0x1327B, I6: 0x1318E, O49: 0x13296, N17: 0x131FF, S43: 0x13303, E13: 0x130E0, Z1: 0x133E4, N1: 0x131EF, G25: 0x1315C, D10: 0x13080, H6: 0x13184, U7: 0x1333B, D28: 0x13093, F34: 0x13123, L1: 0x131A3, G5: 0x13143, D2: 0x13077 };
  const g = c => String.fromCodePoint(CP[c]);

  /* ─── SIGN LIST ─── */
  const SIGNS = [
    ['G1', 'ꜣ', 'uni', 'Egyptian vulture', 'A glottal sound with no exact English equivalent, often written “a” by modern readers.', 'ꜣbḏw (Abydos)'],
    ['M17', 'ỉ', 'uni', 'Flowering reed', 'A weak consonant, usually pronounced “i” or “a” today.', 'ỉmn (Amun)'],
    ['D36', 'ꜥ', 'uni', 'Forearm', 'A deep throat sound like Arabic ‘ayn.', 'ꜥnḫ (life)'],
    ['G43', 'w', 'uni', 'Quail chick', '“w”, often read “u”.', 'Ḫwfw (Khufu)'],
    ['D58', 'b', 'uni', 'Foot', '“b”.', 'bꜣ (the ba-soul)'],
    ['Q3', 'p', 'uni', 'Stool or mat', '“p”.', 'pt (sky)'],
    ['I9', 'f', 'uni', 'Horned viper', '“f”. Also the pronoun “he/his”.', '.f (his)'],
    ['G17', 'm', 'uni', 'Owl', '“m”. Also the preposition “in”.', 'mꜣꜥt (truth)'],
    ['N35', 'n', 'uni', 'Ripple of water', '“n”. Also the preposition “to, for”.', 'nb (lord)'],
    ['D21', 'r', 'uni', 'Mouth', '“r”. Also the preposition “towards”.', 'rn (name)'],
    ['O4', 'h', 'uni', 'Reed shelter', 'A light “h”.', 'hrw (day)'],
    ['V28', 'ḥ', 'uni', 'Twisted flax wick', 'An emphatic “h”.', 'ḥtp (peace, offering)'],
    ['Aa1', 'ḫ', 'uni', 'Placenta (or sieve)', '“kh”, as in Scottish “loch”.', 'Ḫwfw (Khufu)'],
    ['F32', 'ẖ', 'uni', 'Animal belly with teats', 'A softer “kh”.', 'ẖt (body)'],
    ['O34', 's', 'uni', 'Door bolt', '“s”, originally “z”.', 'sꜣ (protection)'],
    ['S29', 's', 'uni', 'Folded cloth', '“s”.', 'snb (health)'],
    ['N37', 'š', 'uni', 'Pool', '“sh”.', 'šms (follow)'],
    ['N29', 'q', 'uni', 'Sandy hill slope', 'A “k” from deep in the throat.', 'qd (build)'],
    ['V31', 'k', 'uni', 'Basket with handle', '“k”. Also the pronoun “you” (masculine).', 'kꜣ (the ka-spirit)'],
    ['W11', 'g', 'uni', 'Jar stand', 'A hard “g”.', 'gb (Geb, the earth god)'],
    ['X1', 't', 'uni', 'Loaf of bread', '“t”. Also marks feminine words.', 'nṯrt (goddess)'],
    ['V13', 'ṯ', 'uni', 'Tethering rope', '“tj”, like “ch”.', 'ṯꜣw (breath)'],
    ['D46', 'd', 'uni', 'Hand', '“d”.', 'dšrt (Red Land: desert)'],
    ['I10', 'ḏ', 'uni', 'Cobra', '“dj”.', 'ḏt (eternity)'],
    ['E23', 'rw / l', 'multi', 'Recumbent lion', 'Usually “rw”. In Ptolemaic times used for the “l” in foreign names such as Ptolemaios and Kleopatra, a key clue for decipherment.', 'Ptwlmys (Ptolemy)'],
    ['S34', 'ꜥnḫ', 'multi', 'Sandal strap, the ankh', 'Triliteral sign “ankh”, meaning life. Gods hold it to the nose of the king.', 'ꜥnḫ ḏd wꜣs'],
    ['F35', 'nfr', 'multi', 'Heart and windpipe', '“nefer”: good, beautiful, perfect.', 'Nfrtỉtỉ (Nefertiti)'],
    ['R4', 'ḥtp', 'multi', 'Loaf on a reed mat', '“hetep”: offering, peace, contentment.', 'ḥtp-dỉ-nswt'],
    ['Y5', 'mn', 'multi', 'Senet gaming board', '“men”: established, enduring.', 'ỉmn (Amun)'],
    ['F31', 'ms', 'multi', 'Three fox skins', '“mes”: to be born.', 'Rꜥ-ms-sw (Ramesses)'],
    ['S40', 'wꜣs', 'multi', 'Was-sceptre', '“was”: dominion, power.', 'Wꜣst (Thebes)'],
    ['R11', 'ḏd', 'multi', 'Djed pillar', '“djed”: stability; associated with Osiris’ backbone.', 'Ḏdw (Busiris)'],
    ['L1', 'ḫpr', 'multi', 'Scarab beetle', '“kheper”: to come into being; the scarab rolling the sun.', 'Nb-ḫprw-Rꜥ'],
    ['U7', 'mr', 'multi', 'Hoe', '“mer”: to love, beloved.', 'mry-ỉmn (beloved of Amun)'],
    ['R8', 'nṯr', 'logo', 'Cloth on a pole', 'Logogram for “god”, from a flag outside temples.', 'mdw nṯr (words of the god)'],
    ['N5', 'Rꜥ', 'logo', 'Sun disc', 'Logogram for the sun god Ra; determinative for sun, day and time.', 'sꜣ Rꜥ (son of Ra)'],
    ['M23', 'nswt', 'logo', 'Sedge plant', 'Logogram for “king”, the plant of Upper Egypt.', 'nswt-bỉty (dual king)'],
    ['G39', 'sꜣ', 'logo', 'Pintail duck', '“sa”: son, a pun on the bird’s name.', 'sꜣ Rꜥ'],
    ['D10', 'wḏꜣt', 'logo', 'Eye of Horus', 'The wedjat eye, “the whole one”: healing and protection; a common amulet.', 'wḏꜣt'],
    ['A1', '—', 'det', 'Seated man', 'Determinative: man, male person, “I” (masculine). It is not pronounced.', 'after names of men'],
    ['B1', '—', 'det', 'Seated woman', 'Determinative for women and female names.', 'after names of women'],
    ['A40', '—', 'det', 'Seated god', 'Determinative for gods and the king.', 'after Wsỉr (Osiris)'],
    ['N25', '—', 'det', 'Hill-country', 'Determinative for desert and foreign lands.', 'after names of foreign countries'],
    ['O1', 'pr', 'det', 'House plan', 'Biliteral “per” (house). Also the determinative for buildings.', 'pr-ꜥꜣ (pharaoh)'],
    ['D54', '—', 'det', 'Walking legs', 'Determinative for movement verbs.', 'šm (to go)'],
    ['Y1', '—', 'det', 'Sealed papyrus roll', 'Determinative for writing and abstract ideas.', 'after sš (to write)'],
    ['E13', '—', 'det', 'Cat', 'Determinative “cat”, written after the sounds m-ỉ-w: the cat said its own name, miw.', 'mỉw (cat)'],
  ];
  const TYPE = { uni: 'Uniliteral (one sound)', multi: 'Multi-consonant sign', logo: 'Logogram (word sign)', det: 'Determinative (meaning, unspoken)' };

  /* ─── WALL PHRASES (genuine formulae) ─── */
  const PHRASES = [
    { s: ['M23', 'X1', 'R4', 'X8'], tr: 'ḥtp-dỉ-nswt', en: '“An offering which the king gives”', note: 'The opening of the offering formula, found on thousands of tombs, stelae and coffins.' },
    { s: ['Q1', 'D4', 'A40', 'V30', 'R11', 'R11', 'O49'], tr: 'Wsỉr nb Ḏdw', en: '“Osiris, lord of Djedu”', note: 'Osiris with the god determinative; Djedu (Busiris) was a cult centre in the Delta.' },
    { s: ['R8', 'F35', 'V30', 'N16', 'N16'], tr: 'nṯr nfr nb tꜣwy', en: '“The good god, lord of the Two Lands”', note: 'A standard royal epithet; the doubled land sign makes the dual, the Two Lands.' },
    { s: ['G39', 'N5', '(', 'Aa1', 'G43', 'I9', 'G43', ')'], tr: 'sꜣ Rꜥ Ḫwfw', en: '“Son of Ra, Khufu”', note: 'The birth name of the Great Pyramid’s builder, enclosed in a cartouche.' },
    { s: ['S34', 'R11', 'S40'], tr: 'ꜥnḫ ḏd wꜣs', en: '“Life, stability, dominion”', note: 'A blessing that often frames royal names.' },
    { s: ['I6', 'X1', 'O49'], tr: 'Kmt', en: '“Kemet”, the Black Land', note: 'The Egyptians’ name for their country: the dark, fertile soil of the valley. The town determinative closes the word.' },
    { s: ['X8', 'S34', 'I10', 'X1', 'N17'], tr: 'dỉ ꜥnḫ ḏt', en: '“Given life forever”', note: 'Frequently follows a king’s name.' },
    { s: ['(', 'M17', 'Y5', 'N35', 'X1', 'G43', 'X1', 'S34', ')'], tr: 'Twt-ꜥnḫ-Ỉmn', en: '“Tutankhamun”', note: 'Amun’s name is written first out of respect (honorific transposition), though it is read last.' },
    { s: ['O1', 'O29'], tr: 'pr-ꜥꜣ', en: '“Great House”: pharaoh', note: 'Originally the palace; from the New Kingdom also the king himself, the source of our word “pharaoh”.' },
    { s: ['S43', 'R8'], tr: 'mdw nṯr', en: '“Words of the god”: hieroglyphs', note: 'The Egyptians’ own name for the script. “Hieroglyph” is Greek for “sacred carving”.' },
    { s: ['Aa11', 'P8'], tr: 'mꜣꜥ-ḫrw', en: '“True of voice”, justified', note: 'Placed after the names of the dead who had passed judgement before Osiris.' },
  ];

  /* ─── NAME TOOL (modern educational convention) ─── */
  const MAP = { a: ['G1'], b: ['D58'], c: ['V31'], d: ['D46'], e: ['M17'], f: ['I9'], g: ['W11'], h: ['O4'], i: ['M17'], j: ['I10'], k: ['V31'], l: ['E23'], m: ['G17'], n: ['N35'], o: ['G43'], p: ['Q3'], q: ['N29'], r: ['D21'], s: ['S29'], t: ['X1'], u: ['G43'], v: ['I9'], w: ['G43'], x: ['V31', 'S29'], y: ['Z4'], z: ['O34'] };
  const DIGRAPH = { sh: ['N37'], ch: ['V13'], kh: ['Aa1'], th: ['X1'], ph: ['I9'], ou: ['G43'], ee: ['Z4'], oo: ['G43'] };
  function nameToSigns(name) {
    const s = name.toLowerCase().normalize('NFD').replace(/[^\p{Letter}]/gu, '');
    const out = [];
    for (let i = 0; i < s.length;) {
      const two = s.slice(i, i + 2);
      if (DIGRAPH[two]) { out.push({ src: two, signs: DIGRAPH[two] }); i += 2; continue; }
      const c = s[i];
      if (MAP[c]) {
        if (out.length && out[out.length - 1].src === c) { i++; continue; } // doubled letters written once
        out.push({ src: c, signs: MAP[c] });
      }
      i++;
    }
    return out.slice(0, 14);
  }

  /* ─── MARKUP ─── */
  function wallHTML() {
    const sign = c => `<button class="hg-g k-glyph" data-c="${c}" aria-label="Sign ${c}${signInfo(c) ? ', ' + K.esc(signInfo(c)[3]) : ''}">${g(c)}</button>`;
    const cols = PHRASES.map((p, i) => {
      let html = '', inCart = false;
      p.s.forEach(c => { if (c === '(') { html += '<span class="hg-cart">'; inCart = true; } else if (c === ')') { html += '</span>'; inCart = false; } else html += sign(c); });
      if (inCart) html += '</span>';
      return `<div class="hg-col" data-i="${i}" role="group" aria-label="${K.esc(p.tr)}: ${K.esc(p.en)}">${html}<span class="hg-col__tr" aria-hidden="true">${K.esc(p.tr)}</span></div>`;
    }).join('');
    return `<div class="hg-wall"><div class="hg-sky" aria-hidden="true">${g('N1').repeat(22)}</div><div class="hg-cols">${cols}</div><div class="hg-base" aria-hidden="true"></div></div>`;
  }
  function template() {
    const cats = [['all', 'All signs'], ['uni', 'Alphabet'], ['multi', 'Sound groups'], ['logo', 'Word signs'], ['det', 'Determinatives']];
    return `
    <section class="k-hero hg-hero" aria-labelledby="hg-title">
      <div class="hg-room k-layer" aria-hidden="true"></div>
      <div class="hg-stage" tabindex="0" aria-label="Carved wall. Drag to look around, use the buttons to zoom, select a sign to learn about it.">
        <div class="hg-camera">${wallHTML()}</div>
      </div>
      <div class="hg-dark k-layer" aria-hidden="true"></div>
      <canvas class="hg-dust k-layer" aria-hidden="true"></canvas>
      <div class="hg-hero__text">
        <p class="k-eyebrow" data-reveal>Medu netjer · the scribe’s chamber</p>
        <h1 class="k-display" id="hg-title" data-reveal style="--d:.12s">The Language<br>of the Gods</h1>
        <p class="k-lede" data-reveal style="--d:.26s">Carry the light across the wall. Each column is a genuine Egyptian phrase. Select a sign to read it, and the wall wakes as you explore.</p>
      </div>
      <div class="hg-hud">
        <div class="hg-progress" aria-live="polite"><span class="hg-progress__n">0</span> / ${PHRASES.length} columns read</div>
        <div class="hg-zoom"><button class="py-icon" data-z="-1" aria-label="Zoom out">−</button><button class="py-icon" data-z="1" aria-label="Zoom in">+</button><button class="k-btn k-btn--sm" data-z="0">Reset view</button></div>
      </div>
      <aside class="hg-read" aria-live="polite" hidden></aside>
    </section>

    <section class="k-section hg-system" aria-labelledby="hs-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>The writing system</p>
        <h2 class="k-h2" id="hs-title" data-reveal>Pictures that are sounds, words and meanings</h2>
        <p class="k-body" data-reveal>Hieroglyphic writing used about 700 signs in classical times, and several thousand in the Ptolemaic Period. Most signs record sounds, and only consonants were written. Others stand for whole words. Others are not read at all but tell the reader what kind of word it is. One word can use all three.</p>
        <div class="hg-three">
          <article data-reveal><span class="hg-big k-glyph">${g('G17')}${g('M17')}${g('G43')}${g('E13')}</span><h3 class="k-h3">Sound + meaning</h3><p><b>m-ỉ-w</b> spelled with owl, reed and quail chick, then a cat that is not pronounced: <em>miw</em>, “cat”.</p></article>
          <article data-reveal style="--d:.08s"><span class="hg-big k-glyph">${g('O1')}${g('Z1')}</span><h3 class="k-h3">Word sign</h3><p>A house plan with a single stroke means “this sign is the word itself”: <em>pr</em>, “house”.</p></article>
          <article data-reveal style="--d:.16s"><span class="hg-big k-glyph hg-flip">${g('G17')}${g('G43')}${g('A1')}</span><h3 class="k-h3">Direction</h3><p>Signs face the start of the line. Read toward the faces of people and animals: right to left, left to right, or in columns.</p><button class="k-btn k-btn--sm" data-flip>Flip the line</button></article>
        </div>
      </div>
    </section>

    <section class="k-section hg-explorer" aria-labelledby="he-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>Sign explorer</p>
        <h2 class="k-h2" id="he-title" data-reveal>Forty-seven signs, carved and explained</h2>
        <div class="hg-filter" role="tablist" aria-label="Sign categories">${cats.map(([k, l], i) => `<button role="tab" class="k-btn k-btn--sm${i === 0 ? ' is-on' : ''}" data-cat="${k}" aria-selected="${i === 0}">${l}</button>`).join('')}</div>
        <div class="hg-explore">
          <div class="hg-grid">${SIGNS.map(([c, tr, ty, n]) => `<button class="hg-tile" data-c="${c}" data-ty="${ty}" aria-label="${K.esc(n)}, ${K.esc(tr)}"><span class="k-glyph">${g(c)}</span><b>${K.esc(tr)}</b><i>${c}</i></button>`).join('')}</div>
          <article class="hg-detail" aria-live="polite"></article>
        </div>
      </div>
    </section>

    <section class="k-section hg-desk-sec" aria-labelledby="hn-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>The scribe’s desk</p>
        <h2 class="k-h2" id="hn-title" data-reveal>Write your name</h2>
        <p class="k-body" data-reveal>Type a name and the scribe writes it with uniliteral signs inside a cartouche. ${K.tag('interp', 'Modern educational rendering')} Egyptian had no vowel signs and some sounds of English do not exist in it. This is how modern teachers transcribe a name, not an ancient translation.</p>
        <div class="hg-desk" data-reveal>
          <div class="hg-papyrus">
            <label class="hg-input"><span class="k-vh">Your name</span><input type="text" maxlength="18" placeholder="Your name" autocomplete="off" spellcheck="false" value="Kemet"></label>
            <div class="hg-orient" role="group" aria-label="Orientation"><button class="k-btn k-btn--sm is-on" data-o="v" aria-pressed="true">Column</button><button class="k-btn k-btn--sm" data-o="h" aria-pressed="false">Row</button></div>
            <div class="hg-cartouche is-v" aria-live="polite"></div>
            <ol class="hg-breakdown" aria-label="Sign by sign"></ol>
            <button class="k-btn k-btn--sm hg-save">Save as image</button>
          </div>
          <div class="hg-objects">
            <figure>${K.img('met-scribe-palette', { sizes: '(max-width:900px) 90vw, 420px' })}<figcaption><b>Scribal palette of Smendes, High Priest of Amun</b> c. 1000 BCE. Wells for black (soot) and red (ochre) ink and a slot for rush brushes. ${K.creditLink('met-scribe-palette')}</figcaption></figure>
            <figure>${K.img('met-writing-board', { sizes: '(max-width:900px) 90vw, 420px' })}<figcaption><b>Writing board</b>, Middle Kingdom. Plastered wood that could be wiped and reused for exercises. ${K.creditLink('met-writing-board')}</figcaption></figure>
          </div>
        </div>
      </div>
    </section>

    <section class="k-section hg-scribes" aria-labelledby="hsc-title">
      <div class="k-wrap k-wrap--wide hg-scribes__grid">
        <div>
          <p class="k-eyebrow" data-reveal>Scribes & papyrus</p>
          <h2 class="k-h2" id="hsc-title" data-reveal>The few who could write</h2>
          <div class="k-body" data-reveal><p>Scribes trained for years, copying model texts onto boards and flakes of limestone (ostraca). Everyday writing used <strong>hieratic</strong>, a fast cursive form, written with a rush brush in black ink, with red for headings. A well-known estimate puts literacy at around 1% of the population. That figure is ${K.tag('debated', 'debated')}, and villages like Deir el-Medina show higher literacy among skilled workers.</p>
          <p>A Middle Kingdom text, the <em>Satire of the Trades</em>, urges boys to become scribes by mocking every other job. The oldest inscribed papyri yet found, the logbooks of Merer, date to Khufu’s reign. A blank roll from a First Dynasty tomb at Saqqara shows papyrus was made even earlier.</p></div>
        </div>
        <ol class="hg-steps">
          ${[['Harvest', 'Papyrus stems (Cyperus papyrus) are cut from Delta marshes.'], ['Strip', 'The green rind is peeled and the pith cut into long strips.'], ['Lay', 'Strips are laid side by side, with a second layer at right angles.'], ['Press & dry', 'Pressed and dried, the plant’s own sap bonds the layers into a sheet. Sheets are glued into rolls.']].map(([t, d], i) => `<li data-reveal style="--d:${i * .08}s"><span>${String(i + 1).padStart(2, '0')}</span><h3 class="k-h3">${t}</h3><p>${d}</p></li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="k-section hg-scripts" aria-labelledby="hsr-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>Four scripts, one language</p>
        <h2 class="k-h2" id="hsr-title" data-reveal>From carving to cursive to the alphabet</h2>
        <div class="hg-scriptline">
          ${[['Hieroglyphic', 'c. 3200 BCE – 394 CE', 'Formal script for monuments and sacred texts.'], ['Hieratic', 'c. 3000 BCE – 3rd c. CE', 'Cursive for administration, letters and literature on papyrus.'], ['Demotic', 'c. 650 BCE – 452 CE', 'A very cursive script for daily business; the middle text of the Rosetta Stone.'], ['Coptic', '2nd c. CE – today', 'The Egyptian language written in Greek letters plus signs from Demotic. Still used in Coptic Christian liturgy.']].map(([t, d, n], i) => `<div data-reveal style="--d:${i * .08}s"><h3 class="k-h3">${t}</h3><p class="hg-date">${d}</p><p>${n}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="k-section hg-rosetta" aria-labelledby="hr-title">
      <div class="k-wrap k-wrap--wide hg-rosetta__grid">
        <figure class="hg-stone" data-reveal>${K.img('rosetta', { sizes: '(max-width:900px) 90vw, 560px' })}<figcaption>${K.creditLink('rosetta')}</figcaption></figure>
        <div>
          <p class="k-eyebrow" data-reveal>Decipherment</p>
          <h2 class="k-h2" id="hr-title" data-reveal>The Rosetta Stone</h2>
          <dl class="hg-meta" data-reveal><div><dt>Object</dt><dd>Rosetta Stone</dd></div><div><dt>Date</dt><dd>196 BCE</dd></div><div><dt>Material</dt><dd>Granodiorite</dd></div><div><dt>Period</dt><dd>Ptolemaic, reign of Ptolemy V</dd></div><div><dt>Found</dt><dd>Rashid (Rosetta), 1799</dd></div><div><dt>Collection</dt><dd>British Museum, EA 24</dd></div></dl>
          <div class="k-body" data-reveal><p>It is a fragment of a decree issued by a council of priests at Memphis, honouring Ptolemy V. The same text appears three times: in hieroglyphs (top, badly broken), Demotic (middle) and ancient Greek (bottom). Because scholars could read the Greek, the stone became a key to the other two.</p></div>
          <ol class="hg-timeline" data-reveal>
            <li><b>1799</b> French soldiers find the stone while rebuilding a fort at Rashid.</li>
            <li><b>1802</b> After the French surrender it goes to the British Museum.</li>
            <li><b>1814–19</b> Thomas Young shows that cartouches hold royal names and identifies some sound values.</li>
            <li><b>1822</b> Jean-François Champollion, drawing on his knowledge of Coptic, announces the system in his <em>Lettre à M. Dacier</em>. The cartouches of Ptolemy and Cleopatra, including the lion sign for “l”, are central.</li>
          </ol>
        </div>
      </div>
    </section>
    ${K.sources([
      { t: 'A. Gardiner, Egyptian Grammar, 3rd ed. (Griffith Institute, 1957)', d: 'sign list & numbering' },
      { t: 'J. P. Allen, Middle Egyptian: An Introduction to the Language and Culture of Hieroglyphs (Cambridge, 2014)' },
      { t: 'British Museum: The Rosetta Stone (EA 24)', url: 'https://www.britishmuseum.org/collection/object/Y_EA24' },
      { t: 'R. Parkinson, Cracking Codes: The Rosetta Stone and Decipherment (British Museum Press, 1999)' },
      { t: 'J. Baines & C. Eyre, “Four notes on literacy”, Göttinger Miszellen 61 (1983)', d: 'literacy estimate' },
      { t: 'The Met: Palette inscribed for Smendes (47.123a–g)', url: 'https://www.metmuseum.org/art/collection/search/545113' },
      { t: 'The Unicode Standard: Egyptian Hieroglyphs block (U+13000–1342F)' },
    ])}
    ${K.footer('daily-life', 'gallery')}`;
  }

  /* ─── BEHAVIOUR ─── */
  let el, dust, lit = new Set(), cam = { x: 0, y: 0, ry: -6, rx: 3, z: 0, tx: 0, ty: 0, try_: -6, trx: 3, tz: 0 }, task, light = { x: .6, y: .45, tx: .6, ty: .45 };

  function signInfo(c) { return SIGNS.find(s => s[0] === c); }
  function readGlyph(btn) {
    const col = btn.closest('.hg-col'); const i = +col.dataset.i; const p = PHRASES[i];
    K.$$('.hg-g.is-sel', el).forEach(b => b.classList.remove('is-sel')); btn.classList.add('is-sel');
    if (!lit.has(i)) { lit.add(i); col.classList.add('is-lit'); K.$('.hg-progress__n', el).textContent = lit.size; if (lit.size >= 6) K.$('.hg-hero', el).classList.add('is-awake'); }
    const c = btn.dataset.c, s = signInfo(c);
    const r = K.$('.hg-read', el);
    r.hidden = false; r.classList.remove('is-in'); void r.offsetWidth; r.classList.add('is-in');
    r.innerHTML = `<button class="py-panel__x" aria-label="Close">×</button>
      <p class="k-eyebrow">Column ${i + 1} · read in order</p>
      <p class="hg-read__phrase k-glyph">${p.s.filter(x => x !== '(' && x !== ')').map(x => g(x)).join('')}</p>
      <h3 class="hg-read__tr">${K.esc(p.tr)}</h3><p class="hg-read__en">${K.esc(p.en)}</p><p class="hg-read__note">${K.esc(p.note)}</p>
      <div class="hg-read__sign"><span class="k-glyph">${g(c)}</span><div><b>${c}${s ? ' · ' + K.esc(s[3]) : ''}</b><p>${s ? K.esc(s[4]) : 'Part of the phrase above.'}</p></div></div>`;
    K.$('.py-panel__x', r).addEventListener('click', () => { r.hidden = true; });
  }
  function showSign(c) {
    const s = signInfo(c); if (!s) return;
    K.$$('.hg-tile', el).forEach(t => t.classList.toggle('is-sel', t.dataset.c === c));
    const d = K.$('.hg-detail', el);
    d.classList.remove('is-in'); void d.offsetWidth; d.classList.add('is-in');
    d.innerHTML = `<span class="hg-detail__g k-glyph">${g(c)}</span>
      <dl><div><dt>Gardiner</dt><dd>${c}</dd></div><div><dt>Transliteration</dt><dd>${K.esc(s[1])}</dd></div><div><dt>Type</dt><dd>${K.esc(TYPE[s[2]])}</dd></div><div><dt>Depicts</dt><dd>${K.esc(s[3])}</dd></div></dl>
      <p class="k-body">${K.esc(s[4])}</p><p class="hg-detail__ex"><span class="k-eyebrow">Example</span> <em>${K.esc(s[5])}</em></p>`;
  }
  function renderName() {
    const input = K.$('.hg-input input', el);
    const parts = nameToSigns(input.value || '');
    const cart = K.$('.hg-cartouche', el);
    cart.innerHTML = parts.length ? parts.map((p, i) => p.signs.map(c => `<span class="k-glyph" style="--i:${i}">${g(c)}</span>`).join('')).join('') : '<em>Type a name</em>';
    cart.classList.remove('is-ink'); void cart.offsetWidth; cart.classList.add('is-ink');
    K.$('.hg-breakdown', el).innerHTML = parts.map(p => `<li><span class="k-glyph">${p.signs.map(g).join('')}</span><b>${K.esc(p.src.toUpperCase())}</b><i>${p.signs.map(c => signInfo(c)?.[1] || c).join(' + ')}</i></li>`).join('');
  }
  async function saveName() {
    const parts = nameToSigns(K.$('.hg-input input', el).value || '');
    if (!parts.length) return;
    const glyphs = parts.flatMap(p => p.signs.map(g));
    try { await document.fonts.load('80px "Noto Sans Egyptian Hieroglyphs"', glyphs.join('')); } catch (e) { /* use fallback font */ }
    const vertical = K.$('.hg-cartouche', el).classList.contains('is-v');
    const n = glyphs.length, S = 96, pad = 70;
    const W = vertical ? 260 : n * S + pad * 2 + 40, H = vertical ? n * S + pad * 2 + 40 : 260;
    const c = document.createElement('canvas'); c.width = W + 80; c.height = H + 120; const x = c.getContext('2d');
    x.fillStyle = '#e9d8b0'; x.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(120,90,40,${Math.random() * .08})`; x.fillRect(Math.random() * c.width, Math.random() * c.height, Math.random() * 80, 1); }
    x.strokeStyle = '#2a1a0c'; x.lineWidth = 6; x.beginPath(); x.roundRect(40, 40, W, H, vertical ? [120, 120, 20, 20] : [120, 20, 20, 120]); x.stroke();
    x.fillStyle = '#2a1a0c'; x.font = `${S * .82}px "Noto Sans Egyptian Hieroglyphs", "Segoe UI Historic", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    glyphs.forEach((gl, i) => vertical ? x.fillText(gl, 40 + W / 2, 40 + pad + i * S + S / 2) : x.fillText(gl, 40 + pad + i * S + S / 2, 40 + H / 2));
    x.font = '22px Cinzel, serif'; x.fillStyle = '#6E4B0F'; x.textAlign = 'center'; x.fillText('KEMET · modern educational rendering', c.width / 2, c.height - 34);
    const a = document.createElement('a'); a.download = 'kemet-cartouche.png'; a.href = c.toDataURL('image/png'); a.click();
  }

  function mount(root) {
    el = root;
    el.innerHTML = template();
    const stage = K.$('.hg-stage', el), camEl = K.$('.hg-camera', el), dark = K.$('.hg-dark', el);
    dust = K.dust(K.$('.hg-dust', el), { count: 70, rise: .04, drift: .1, nightColor: '255,214,160', dayColor: '255,240,210' });
    K.$$('.hg-g', el).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (!moved) readGlyph(b); }));
    // drag to look around
    let drag = null, moved = false;
    stage.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; moved = false; });
    window.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      light.tx = (e.clientX - r.left) / r.width; light.ty = (e.clientY - r.top) / r.height;
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      drag = { x: e.clientX, y: e.clientY };
      cam.tx = K.clamp(cam.tx + dx * 1.1, -700, 700); cam.ty = K.clamp(cam.ty + dy * .8, -380, 380);
      cam.try_ = K.clamp(cam.try_ + dx * .02, -22, 22); cam.trx = K.clamp(cam.trx - dy * .015, -10, 12);
    }, { passive: true });
    window.addEventListener('pointerup', () => { drag = null; setTimeout(() => (moved = false), 0); });
    stage.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); cam.tz = K.clamp(cam.tz - e.deltaY * .8, -600, 520); }, { passive: false });
    stage.addEventListener('keydown', e => {
      const m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 50], ArrowDown: [0, -50] }[e.key];
      if (m) { e.preventDefault(); cam.tx = K.clamp(cam.tx + m[0], -700, 700); cam.ty = K.clamp(cam.ty + m[1], -380, 380); }
      if (e.key === '+' || e.key === '=') cam.tz = Math.min(520, cam.tz + 120); if (e.key === '-') cam.tz = Math.max(-600, cam.tz - 120);
    });
    K.$$('[data-z]', el).forEach(b => b.addEventListener('click', () => { const z = +b.dataset.z; if (z === 0) Object.assign(cam, { tx: 0, ty: 0, try_: -6, trx: 3, tz: 0 }); else cam.tz = K.clamp(cam.tz + z * 180, -600, 520); }));
    let visible = true; K.whenVisible(K.$('.hg-hero', el), v => (visible = v));
    task = K.loop((dt, t) => {
      if (K.route !== 'hieroglyphics' || !visible) return;
      const k = Math.min(1, dt * 4);
      cam.x += (cam.tx - cam.x) * k; cam.y += (cam.ty - cam.y) * k; cam.ry += (cam.try_ - cam.ry) * k; cam.rx += (cam.trx - cam.rx) * k; cam.z += (cam.tz - cam.z) * k;
      const sway = K.env.reduced ? 0 : Math.sin(t * .25) * .6;
      camEl.style.transform = `translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, ${cam.z.toFixed(1)}px) rotateX(${cam.rx.toFixed(2)}deg) rotateY(${(cam.ry + sway).toFixed(2)}deg)`;
      light.x += (light.tx - light.x) * Math.min(1, dt * 6); light.y += (light.ty - light.y) * Math.min(1, dt * 6);
      const fl = K.env.reduced ? 1 : 1 + Math.sin(t * 11) * .025 + Math.sin(t * 27) * .015;
      dark.style.setProperty('--lx', (light.x * 100).toFixed(2) + '%'); dark.style.setProperty('--ly', (light.y * 100).toFixed(2) + '%'); dark.style.setProperty('--lr', (fl * (K.env.touch ? 340 : 300)).toFixed(0) + 'px');
    });
    // writing system: flip
    const flipBtn = K.$('[data-flip]', el); flipBtn.addEventListener('click', () => K.$('.hg-flip', el).classList.toggle('is-flipped'));
    // explorer
    K.$$('.hg-tile', el).forEach(t => t.addEventListener('click', () => showSign(t.dataset.c)));
    K.$$('[data-cat]', el).forEach(b => b.addEventListener('click', () => {
      K.$$('[data-cat]', el).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', String(x === b)); });
      K.$$('.hg-tile', el).forEach(t => (t.hidden = !(b.dataset.cat === 'all' || t.dataset.ty === b.dataset.cat)));
    }));
    showSign('S34');
    // name tool
    const input = K.$('.hg-input input', el);
    input.addEventListener('input', renderName);
    K.$$('[data-o]', el).forEach(b => b.addEventListener('click', () => {
      K.$$('[data-o]', el).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      K.$('.hg-cartouche', el).classList.toggle('is-v', b.dataset.o === 'v'); renderName();
    }));
    K.$('.hg-save', el).addEventListener('click', saveName);
    renderName();
  }

  K.pages.hieroglyphics = {
    mount,
    enter() { task && task.start(); dust && dust.start(); },
    leave() { task && task.stop(); dust && dust.stop(); },
  };
})();

/* ═══════════════════════════════════════════════════════════════
   GALLERY — “Opening the Collection”
   Real objects from museum collections. Met metadata comes from the
   Met Open Access API (see js/data/media.js); objects photographed on
   Wikimedia Commons carry their catalogue facts and photo credit.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;

  const CATS = { royal: 'Royal portraits', gods: 'Gods & sacred animals', funerary: 'Funerary & afterlife', writing: 'Writing & knowledge', daily: 'Daily life', adorn: 'Jewellery & adornment', art: 'Relief, painting & architecture' };

  // [media key, category, explanation, overrides for Commons-photographed objects]
  const ITEMS = [
    ['tut-mask', 'royal', 'Placed over the head of Tutankhamun’s mummy inside the innermost coffin. The king wears the nemes headcloth with vulture and cobra on the brow, and the face is beaten from sheets of gold inlaid with lapis lazuli, quartz, obsidian and coloured glass.', { title: 'Funerary mask of Tutankhamun', date: 'c. 1327 BCE', period: 'New Kingdom', dynasty: 'Dynasty 18', medium: 'Gold, lapis lazuli, carnelian, quartz, obsidian, turquoise, glass', provenance: 'Egypt, Valley of the Kings, tomb KV62', collection: 'Egyptian Museum, Cairo', accession: 'JE 60672' }],
    ['rosetta', 'writing', 'A priestly decree honouring Ptolemy V, inscribed in hieroglyphs, Demotic and Greek. Because the Greek could be read, the stone helped Young and Champollion decipher Egyptian writing in the 1810s–1820s.', { title: 'The Rosetta Stone', date: '196 BCE', period: 'Ptolemaic Period', dynasty: 'Reign of Ptolemy V', medium: 'Granodiorite', provenance: 'Egypt, Rashid (Rosetta), found 1799', collection: 'British Museum, London', accession: 'EA 24' }],
    ['narmer', 'royal', 'A ceremonial palette showing a king named Narmer smiting an enemy while wearing the white crown, and on the other side the red crown. It is often read as a record of the unification of Egypt, though it may be a symbolic statement of kingship.', { title: 'Narmer Palette', date: 'c. 3100 BCE', period: 'Early Dynastic Period', dynasty: '“Dynasty 0” / early Dynasty 1', medium: 'Siltstone (greywacke)', provenance: 'Egypt, Hierakonpolis, excavated 1897–98', collection: 'Egyptian Museum, Cairo', accession: 'JE 32169' }],
    ['nefertiti', 'royal', 'A workshop model found in the studio of the sculptor Thutmose at Amarna. The left eye was never inlaid. Its painted surface is astonishingly well preserved, and it has become one of the most recognised works of ancient art.', { title: 'Bust of Nefertiti', date: 'c. 1345 BCE', period: 'New Kingdom, Amarna Period', dynasty: 'Dynasty 18', medium: 'Limestone, gypsum, paint', provenance: 'Egypt, Amarna, workshop of Thutmose, found 1912', collection: 'Neues Museum, Berlin', accession: 'ÄM 21300' }],
    ['younger-memnon', 'royal', 'The upper part of a colossal seated statue of Ramesses II from his mortuary temple, the Ramesseum. The sculptor used the two-coloured stone so the head appears lighter than the body. It arrived in London in 1818.', { title: 'Colossal bust of Ramesses II (“Younger Memnon”)', date: 'c. 1250 BCE', period: 'New Kingdom', dynasty: 'Dynasty 19', medium: 'Granite', provenance: 'Egypt, Thebes, the Ramesseum', collection: 'British Museum, London', accession: 'EA 19' }],
    ['djoser-statue', 'royal', 'Found sealed in the serdab, a statue chamber, beside the Step Pyramid, where the king’s image could look out through two eye-holes toward offerings. It is one of the oldest known life-size Egyptian statues.', { title: 'Seated statue of Djoser', date: 'c. 2650 BCE', period: 'Old Kingdom', dynasty: 'Dynasty 3', medium: 'Painted limestone', provenance: 'Egypt, Saqqara, serdab of the Step Pyramid', collection: 'Egyptian Museum, Cairo', accession: 'JE 49158' }],
    ['khufu-ivory', 'royal', 'Only about 7.5 cm high, this is the only securely identified complete statue of the builder of the Great Pyramid. Flinders Petrie found the body at Abydos in 1903 and sieved the debris for weeks to recover the head.', { title: 'Ivory statuette of Khufu', date: 'c. 2589–2566 BCE', period: 'Old Kingdom', dynasty: 'Dynasty 4', medium: 'Ivory', provenance: 'Egypt, Abydos, temple of Khentiamentiu', collection: 'Egyptian Museum, Cairo', accession: 'JE 36143' }],
    ['thutmose3-luxor', 'royal', 'One of the finest portraits of Egypt’s great warrior king, recovered from the Karnak Cachette, where priests buried hundreds of old temple statues.', { title: 'Statue of Thutmose III', date: 'c. 1479–1425 BCE', period: 'New Kingdom', dynasty: 'Dynasty 18', medium: 'Greywacke', provenance: 'Egypt, Karnak, the Cachette', collection: 'Luxor Museum', accession: 'CG 42054' }],
    ['akhenaten-colossus', 'royal', 'From a series of colossi in Akhenaten’s Aten temple at Karnak. The elongated face, full lips and heavy-lidded eyes show the radical style of his early reign.', { title: 'Colossal statue of Akhenaten (Amenhotep IV)', date: 'c. 1350 BCE', period: 'New Kingdom, Amarna Period', dynasty: 'Dynasty 18', medium: 'Sandstone', provenance: 'Egypt, Karnak, Gempaaten', collection: 'Egyptian Museum, Cairo' }],
    ['cleopatra-bust', 'royal', 'A Roman-style marble portrait widely identified as Cleopatra VII by comparison with her coins. In Egyptian temples she was shown in traditional pharaonic dress instead.', { title: 'Portrait of Cleopatra VII', date: 'c. 50–30 BCE', period: 'Ptolemaic Period', dynasty: 'Ptolemaic Dynasty', medium: 'Marble', collection: 'Altes Museum (Antikensammlung), Berlin' }],
    ['met-hatshepsut-seated', 'royal', 'Hatshepsut is shown as a king in the nemes headcloth but with a delicate, feminine face, from an early phase of her reign. The statue was smashed after her death and reassembled from fragments excavated by the Met.'],
    ['met-hatshepsut-sphinx', 'royal', 'A granite sphinx with Hatshepsut’s face and a lion’s body, one of a set that once lined the approach to her temple at Deir el-Bahari.'],
    ['met-tut-head', 'royal', 'A head from a statue of the young king, probably from a group showing him with the god Amun, made after the court abandoned Amarna.'],
    ['met-senwosret3-face', 'royal', 'Senwosret III’s portraits show heavy lids, lined cheeks and a tense mouth, an image of a careworn ruler unlike the idealised faces of earlier kings.'],
    ['met-khafre-face', 'royal', 'A fragment of a face from a statue of Khafre, builder of the second pyramid at Giza and the king most often linked with the Great Sphinx.'],
    ['met-sahure', 'royal', 'King Sahure of the Fifth Dynasty sits beside a smaller god personifying a region of Egypt, who offers him life. It is a statement of the land’s service to the king.'],
    ['met-thutmose3-statuette', 'royal', 'A kneeling bronze king offering to a god, inlaid with gold. Statuettes like this stood in temples as permanent stand-ins for the king’s ritual duties.'],
    ['met-ptolemy-head', 'royal', 'A Ptolemaic king in Egyptian form. The Ptolemies were portrayed both as Greek rulers and as traditional pharaohs, depending on the audience.'],
    ['met-hippo', 'gods', 'A faience hippopotamus from a Middle Kingdom tomb, painted with marsh plants. Hippos were dangerous on the river, and figures like this were sometimes deliberately broken to make them harmless. The Met’s mascot is nicknamed “William”.'],
    ['met-horus-nectanebo', 'gods', 'The falcon god Horus shelters the small figure of Nectanebo II, the last native Egyptian pharaoh, who ruled until the Persian reconquest of 343 BCE.'],
    ['met-imhotep', 'gods', 'Imhotep, Djoser’s official, was revered two thousand years later as a god of wisdom and healing. He is shown here as a seated scribe with a papyrus on his lap.'],
    ['met-shabti-yuya', 'funerary', 'Shabtis were figures that would do the deceased’s manual labour in the afterlife. This one belonged to Yuya, father of Queen Tiye.'],
    ['met-heart-scarab', 'funerary', 'Placed over the heart of the mummy, a heart scarab carried a spell from the Book of the Dead asking the heart not to testify against its owner at the judgement before Osiris.'],
    ['met-canopic', 'funerary', 'Canopic jars held organs removed during mummification. This lid, perhaps showing a royal woman of the Amarna court, is a fine portrait in its own right.'],
    ['met-khnumnakht-coffin', 'funerary', 'A rectangular coffin painted with an eye panel so the dead man could look out to the east, toward the rising sun and his offerings.'],
    ['met-henettawy-coffin', 'funerary', 'The anthropoid outer coffin of Henettawy, a chantress of Amun at Thebes, covered with protective deities and texts in vivid yellow varnish.'],
    ['met-nauny-papyrus', 'funerary', 'A Book of the Dead made for Nauny, a chantress of Amun. Its vignettes show the weighing of the heart and the journey through the underworld.'],
    ['met-floral-collar', 'adorn', 'A collar of real leaves, flowers and berries, found in the embalming cache of Tutankhamun. Guests may have worn collars like this at the funeral banquet.'],
    ['met-pectoral', 'adorn', 'A pectoral of gold and semi-precious stones bearing the name of Senwosret II, found in the tomb of princess Sithathoryunet at Lahun. It is a masterpiece of Middle Kingdom jewellery.'],
    ['met-scribe-palette', 'writing', 'A scribe’s palette with wells for black and red ink and rush brushes, inscribed for Smendes, a High Priest of Amun.'],
    ['met-writing-board', 'writing', 'A plastered board used for writing exercises and drafts, which could be wiped clean and reused.'],
    ['met-libation-dish', 'writing', 'An early stone dish combining two signs: the arms of the ka (life force) embracing the ankh (life). Writing and image were already closely linked.'],
    ['met-hounds-jackals', 'daily', 'A board game for two players with pegs topped by hounds and jackals, found in a Middle Kingdom tomb at Thebes. The rules are reconstructed, not known.'],
    ['met-meketre-boat', 'daily', 'A model travelling boat with crew from the tomb of the official Meketre. Such models made sure their owner’s household would serve him for eternity.'],
    ['met-granary', 'daily', 'A model granary in which scribes record the grain as workers fill the bins, a scene of the bookkeeping that ran Egypt.'],
    ['met-estate-figure', 'daily', 'A woman carrying a basket of offerings on her head, personifying one of Meketre’s estates bringing produce to his tomb.'],
    ['met-memi-sabu', 'daily', 'A married couple of the Old Kingdom, shown embracing: an unusually affectionate pose in Egyptian statuary.'],
    ['met-predynastic-comb', 'daily', 'An ivory comb carved with rows of animals, made before the first kings: evidence of elite craft in the late Naqada culture.'],
    ['met-tusk-figure', 'daily', 'A figure carved from a hippopotamus or elephant tusk, about 5,500 years old. Its meaning is unknown.'],
    ['met-akhenaten-duck', 'art', 'A relief of Akhenaten sacrificing a duck to the Aten, in the elongated Amarna style.'],
    ['met-akhenaten-shabti', 'funerary', 'A shabti of Akhenaten, showing that even during his religious revolution some traditional funerary practices continued.'],
    ['met-ceiling-malqata', 'art', 'Painted plaster from the palace of Amenhotep III at Malqata, Thebes. Royal residences were richly painted with birds, plants and spirals.'],
    ['met-perneb', 'art', 'The mastaba tomb chapel of the official Perneb, from Saqqara, rebuilt at the Met. Its walls show offering bearers and the false door through which his spirit could pass.'],
    ['met-dendur', 'art', 'A small temple built in Nubia under the Roman emperor Augustus, given to the United States after the Nubian rescue campaign and rebuilt in New York.'],
  ];

  const sortOrder = it => { const m = K.media(it[0]); const d = (it[3] && it[3].date) || (m && m.date) || ''; const n = d.match(/(\d{3,4})/); const v = n ? +n[1] : 0; return /CE|A\.D\./.test(d) && !/BCE|B\.C\./.test(d) ? v : -v; };
  ITEMS.sort((a, b) => sortOrder(a) - sortOrder(b));

  function meta(it) {
    const m = K.media(it[0]) || {}; const o = it[3] || {};
    if (m.src === 'met') return { title: m.title, date: m.date, period: m.period, dynasty: m.dynasty || m.reign, medium: m.medium, dims: m.dimensions, provenance: m.provenance, collection: 'The Metropolitan Museum of Art, New York', accession: m.accession, credit: m.credit, license: 'Public Domain (Met Open Access)', url: m.url, sourceName: 'The Metropolitan Museum of Art' };
    return { title: o.title, date: o.date, period: o.period, dynasty: o.dynasty, medium: o.medium, provenance: o.provenance, collection: o.collection, accession: o.accession, license: `Photo: ${m.author} · ${m.license}`, url: m.url, sourceName: 'Wikimedia Commons' };
  }

  function template() {
    const per = ['All periods', 'Predynastic', 'Early Dynastic', 'Old Kingdom', 'Middle Kingdom', 'New Kingdom', 'Third Intermediate', 'Late Period', 'Ptolemaic', 'Roman'];
    return `
    <section class="k-hero ga-hero" aria-labelledby="ga-title">
      <div class="ga-hall k-layer" aria-hidden="true"><div class="ga-floor"></div><div class="ga-beam"></div><div class="ga-beam ga-beam--2"></div></div>
      <figure class="ga-hero__obj" aria-hidden="true"><div class="ga-hero__art">${K.img('tut-mask', { eager: true, sizes: '(max-width:900px) 70vw, 34vw', alt: '' })}<span class="ga-hero__glare"></span></div><div class="ga-hero__refl">${K.img('tut-mask', { sizes: '34vw', alt: '' })}</div><div class="ga-plinth"></div></figure>
      <canvas class="ga-dust k-layer" aria-hidden="true"></canvas>
      <div class="k-vignette"></div>
      <div class="ga-hero__text">
        <p class="k-eyebrow" data-reveal>Opening the collection</p>
        <h1 class="k-display" id="ga-title" data-reveal style="--d:.12s">Objects That<br>Outlived Empires</h1>
        <p class="k-lede" data-reveal style="--d:.26s">${ITEMS.length} real objects from the Metropolitan Museum of Art, the British Museum, Cairo, Berlin and Luxor, each with its catalogue record and source. Select one to view it in the dark.</p>
        <a class="k-btn" href="#ga-grid" data-reveal style="--d:.4s" data-jump>Enter the galleries <span aria-hidden="true">↓</span></a>
      </div>
      <p class="ga-hero__cap">Funerary mask of Tutankhamun · ${K.creditLink('tut-mask')}</p>
    </section>

    <section class="k-section ga-col" id="ga-grid" aria-labelledby="gg-title">
      <div class="k-wrap k-wrap--wide">
        <div class="ga-head">
          <div><p class="k-eyebrow">The collection</p><h2 class="k-h2" id="gg-title">Galleries</h2></div>
          <p class="ga-count" aria-live="polite"></p>
        </div>
        <div class="ga-filters">
          <div class="ga-cats" role="group" aria-label="Categories"><button class="k-btn k-btn--sm is-on" data-cat="all" aria-pressed="true">All objects</button>${Object.entries(CATS).map(([k, v]) => `<button class="k-btn k-btn--sm" data-cat="${k}" aria-pressed="false">${v}</button>`).join('')}</div>
          <label class="ga-per"><span class="k-vh">Period</span><select>${per.map(p => `<option>${p}</option>`).join('')}</select></label>
        </div>
        <div class="ga-grid">${ITEMS.map((it, i) => { const m = meta(it); return `<button class="ga-card" data-i="${i}" data-cat="${it[1]}" data-period="${K.esc(m.period || '')}" aria-label="${K.esc(m.title)}, ${K.esc(m.date || '')}"><span class="ga-card__frame">${K.img(it[0], { sizes: '(max-width:700px) 90vw, (max-width:1200px) 45vw, 30vw', alt: m.title })}<span class="ga-card__glare"></span></span><span class="ga-card__cap"><span class="ga-card__cat">${K.esc(CATS[it[1]])}</span><span class="ga-card__t">${K.esc(m.title)}</span><span class="ga-card__d">${K.esc(m.date || '')}${m.period ? ' · ' + K.esc(m.period) : ''}</span></span></button>`; }).join('')}</div>
        <p class="ga-empty" hidden>No objects match this combination. Try another period.</p>
      </div>
    </section>
    <section class="k-section ga-about" aria-labelledby="gab-title">
      <div class="k-wrap ga-about__grid">
        <div><p class="k-eyebrow">About these records</p><h2 class="k-h2" id="gab-title">Sources & licences</h2></div>
        <div class="k-body"><p>Records marked <strong>The Metropolitan Museum of Art</strong> come from the Met’s Open Access programme. Their images are public domain, and their titles, dates, periods, materials, dimensions and accession numbers are taken directly from the museum’s collection database.</p>
        <p>Objects held in other museums are shown through photographs published on <strong>Wikimedia Commons</strong> under the licences credited on each object. Their catalogue details summarise the holding museum’s published information. All explanatory texts were written for this site.</p></div>
      </div>
    </section>
    ${K.sources([
      { t: 'The Metropolitan Museum of Art Collection API (Open Access)', url: 'https://metmuseum.github.io/' },
      { t: 'British Museum Collection Online', url: 'https://www.britishmuseum.org/collection' },
      { t: 'Staatliche Museen zu Berlin: Ägyptisches Museum und Papyrussammlung', url: 'https://www.smb.museum/en/museums-institutions/aegyptisches-museum-und-papyrussammlung/home/' },
      { t: 'Wikimedia Commons', url: 'https://commons.wikimedia.org/' },
    ])}
    ${K.footer('mysteries', 'pharaohs')}
    <div class="ga-viewer" role="dialog" aria-modal="true" aria-labelledby="gv-title" hidden>
      <div class="ga-viewer__bg"></div>
      <div class="ga-viewer__stage"><div class="ga-viewer__img"></div><div class="ga-viewer__zoom" role="group" aria-label="Zoom"><button class="py-icon" data-vz="-1" aria-label="Zoom out">−</button><button class="py-icon" data-vz="0" aria-label="Reset zoom">⤢</button><button class="py-icon" data-vz="1" aria-label="Zoom in">+</button></div></div>
      <aside class="ga-viewer__info"></aside>
      <button class="ga-viewer__x" aria-label="Close viewer">Close ×</button>
      <button class="ga-viewer__nav ga-viewer__nav--p" data-vn="-1" aria-label="Previous object">←</button>
      <button class="ga-viewer__nav ga-viewer__nav--n" data-vn="1" aria-label="Next object">→</button>
    </div>`;
  }

  let el, dust, cur = -1, untrap = null, z = { s: 1, x: 0, y: 0 }, heroTask;
  function visibleIdx() { return K.$$('.ga-card', el).filter(c => !c.hidden).map(c => +c.dataset.i); }
  function open(i) {
    cur = i; const it = ITEMS[i], m = meta(it), v = K.$('.ga-viewer', el);
    const wasHidden = v.hidden;
    v.hidden = false; document.body.style.overflow = 'hidden';
    v.classList.remove('is-in'); void v.offsetWidth; v.classList.add('is-in');
    z = { s: 1, x: 0, y: 0 }; applyZoom();
    const md = K.media(it[0]);
    K.$('.ga-viewer__img', v).innerHTML = `<img src="assets/img/${it[0]}.webp" alt="${K.esc(m.title)}" width="${md.w}" height="${md.h}" draggable="false" onerror="this.src='assets/img/${it[0]}-sm.webp'">`;
    const row = (k, val) => val ? `<div><dt>${k}</dt><dd>${K.esc(val)}</dd></div>` : '';
    K.$('.ga-viewer__info', v).innerHTML = `<p class="k-eyebrow">${K.esc(CATS[it[1]])}</p><h2 id="gv-title" class="ga-viewer__t">${K.esc(m.title)}</h2>
      <dl class="ga-viewer__dl">${row('Date', m.date)}${row('Period', m.period)}${row('Dynasty / reign', m.dynasty)}${row('Material', m.medium)}${row('Dimensions', m.dims)}${row('Provenance', m.provenance)}${row('Collection', m.collection)}${row('Accession', m.accession)}</dl>
      <p class="ga-viewer__about">${K.esc(it[2])}</p>
      <p class="ga-viewer__src"><span class="k-eyebrow">Source</span><a href="${K.esc(m.url)}" target="_blank" rel="noopener">${K.esc(m.sourceName)} ↗</a><br><span>${K.esc(m.license)}</span>${m.credit ? `<br><span>${K.esc(m.credit)}</span>` : ''}</p>`;
    if (wasHidden) untrap = K.trap(v, close);
  }
  function close() { const v = K.$('.ga-viewer', el); v.hidden = true; document.body.style.overflow = ''; if (untrap) { untrap(); untrap = null; } const c = K.$(`.ga-card[data-i="${cur}"]`, el); c && c.focus(); }
  function step(d) { const vis = visibleIdx(); const p = vis.indexOf(cur); open(vis[(p + d + vis.length) % vis.length]); }
  function applyZoom() { const im = K.$('.ga-viewer__img', el); if (im) im.style.transform = `translate(${z.x}px, ${z.y}px) scale(${z.s})`; }
  function filter() {
    const cat = K.$('.ga-cats .is-on', el).dataset.cat, per = K.$('.ga-per select', el).value;
    let n = 0;
    K.$$('.ga-card', el).forEach(c => { const ok = (cat === 'all' || c.dataset.cat === cat) && (per === 'All periods' || c.dataset.period.includes(per)); c.hidden = !ok; if (ok) n++; });
    K.$('.ga-count', el).textContent = `${n} of ${ITEMS.length} objects`;
    K.$('.ga-empty', el).hidden = n > 0;
  }

  function mount(root) {
    el = root; el.innerHTML = template();
    dust = K.dust(K.$('.ga-dust', el), { count: 40, rise: .04, drift: .06, nightColor: '255,236,200', dayColor: '255,236,200' });
    K.$('[data-jump]', el).addEventListener('click', e => { e.preventDefault(); K.$('#ga-grid', el).scrollIntoView({ behavior: K.env.reduced ? 'auto' : 'smooth' }); });
    K.$$('.ga-card', el).forEach(c => { K.tilt(c, 7); c.addEventListener('click', () => open(+c.dataset.i)); });
    K.$$('[data-cat]', el).forEach(b => b.addEventListener('click', () => { K.$$('[data-cat]', el).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); filter(); }));
    K.$('.ga-per select', el).addEventListener('change', filter);
    filter();
    const v = K.$('.ga-viewer', el);
    K.$('.ga-viewer__x', v).addEventListener('click', close);
    K.$('.ga-viewer__bg', v).addEventListener('click', close);
    K.$$('[data-vn]', v).forEach(b => b.addEventListener('click', () => step(+b.dataset.vn)));
    K.$$('[data-vz]', v).forEach(b => b.addEventListener('click', () => { const d = +b.dataset.vz; z = d === 0 ? { s: 1, x: 0, y: 0 } : { ...z, s: K.clamp(z.s * (d > 0 ? 1.4 : 1 / 1.4), 1, 5) }; if (z.s === 1) { z.x = z.y = 0; } applyZoom(); }));
    v.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); if (e.key === '+' || e.key === '=') { z.s = Math.min(5, z.s * 1.4); applyZoom(); } if (e.key === '-') { z.s = Math.max(1, z.s / 1.4); if (z.s === 1) z.x = z.y = 0; applyZoom(); } });
    const stage = K.$('.ga-viewer__stage', v);
    stage.addEventListener('wheel', e => { e.preventDefault(); z.s = K.clamp(z.s * (e.deltaY < 0 ? 1.12 : 1 / 1.12), 1, 5); if (z.s === 1) z.x = z.y = 0; applyZoom(); }, { passive: false });
    stage.addEventListener('dblclick', () => { z = z.s > 1 ? { s: 1, x: 0, y: 0 } : { s: 2.4, x: 0, y: 0 }; applyZoom(); });
    let d = null;
    stage.addEventListener('pointerdown', e => { if (z.s <= 1) return; d = { x: e.clientX, y: e.clientY }; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener('pointermove', e => { if (!d) return; z.x += e.clientX - d.x; z.y += e.clientY - d.y; d = { x: e.clientX, y: e.clientY }; applyZoom(); });
    stage.addEventListener('pointerup', () => (d = null));
    // hero artifact: emerges from darkness, follows the visitor subtly
    const art = K.$('.ga-hero__obj', el); let mx = 0, my = 0, tx = 0, ty = 0;
    if (!K.env.touch) window.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    let visible = true; K.whenVisible(K.$('.ga-hero', el), vv => (visible = vv));
    heroTask = K.loop(dt => {
      if (K.route !== 'gallery' || !visible) return;
      const nx = mx + (tx - mx) * Math.min(1, dt * 2), ny = my + (ty - my) * Math.min(1, dt * 2);
      if (Math.abs(nx - mx) + Math.abs(ny - my) < 1e-4) return;   // nothing moved: skip style writes
      mx = nx; my = ny;
      art.style.setProperty('--ry', (mx * 10).toFixed(2) + 'deg'); art.style.setProperty('--rx', (-my * 6).toFixed(2) + 'deg');
      art.style.setProperty('--gx', (50 + mx * 60).toFixed(1) + '%');
    });
  }
  K.pages.gallery = {
    mount,
    enter() { dust && dust.start(); heroTask && heroTask.start(); const h = K.$('.ga-hero', el); h.classList.remove('is-lit'); void h.offsetWidth; setTimeout(() => h.classList.add('is-lit'), 200); },
    leave() { dust && dust.stop(); heroTask && heroTask.stop(); if (!K.$('.ga-viewer', el).hidden) close(); },
  };
})();

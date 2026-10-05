/* ═══════════════════════════════════════════════════════════════
   EXPLORATION — “Follow the Expedition”
   Procedural terrain map of Egypt (real coordinates), site explorer,
   self-drawing expedition routes and a travel-through-time slider.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;
  const LON0 = 24.5, LAT0 = 32, SX = 89, SY = 100, W = 1112, H = 1100;
  const P = (lat, lon) => [(lon - LON0) * SX, (LAT0 - lat) * SY];

  /* ─── GEOGRAPHY (approximate, ancient river course) ─── */
  const NILE = [[21, 31.15], [21.8, 31.35], [22.34, 31.62], [22.8, 32.1], [23.3, 32.55], [23.9, 32.86], [24.09, 32.9], [24.45, 32.93], [24.98, 32.87], [25.29, 32.55], [25.7, 32.64], [26.16, 32.72], [26.05, 32.24], [26.33, 31.9], [26.56, 31.7], [27.18, 31.18], [27.65, 30.9], [28.1, 30.75], [28.6, 30.85], [29.07, 31.09], [29.5, 31.2], [29.85, 31.25], [30.15, 31.2]];
  const ROSETTA = [[30.15, 31.2], [30.6, 30.92], [31.05, 30.6], [31.46, 30.37]];
  const DAMIETTA = [[30.15, 31.2], [30.6, 31.25], [31.0, 31.6], [31.52, 31.84]];
  const COAST = [[31.6, 24.5], [31.55, 25.15], [31.35, 26.5], [31.0, 28.0], [30.85, 28.9], [31.2, 29.9], [31.35, 30.2], [31.46, 30.37], [31.58, 31.0], [31.52, 31.84], [31.26, 32.3], [31.1, 33.0], [31.13, 33.8], [31.3, 34.25], [31.6, 34.5]];
  const REDSEA_W = [[29.97, 32.55], [29.6, 32.4], [29.1, 32.65], [28.4, 33.1], [27.9, 33.55], [27.25, 33.85], [26.6, 34.0], [26.1, 34.28], [25.07, 34.89], [24.2, 35.3], [23.9, 35.47], [23.0, 35.65], [22.0, 36.85], [21, 37.2]];
  const SINAI = [[29.97, 32.55], [29.6, 32.72], [28.8, 33.2], [28.1, 33.7], [27.73, 34.25], [28.2, 34.45], [29.0, 34.75], [29.5, 34.95], [31.3, 34.25]];
  const OASES = [[29.2, 25.5, 'Siwa'], [28.35, 28.85, 'Bahariya'], [27.06, 27.97, 'Farafra'], [25.5, 29.0, 'Dakhla'], [25.45, 30.55, 'Kharga']];

  /* ─── SITES ─── */
  const SITES = [
    { id: 'alexandria', n: 'Alexandria', ll: [31.2, 29.92], built: -331, img: 'site-alexandria', major: 1, period: 'Ptolemaic → Roman', mon: 'Site of the Pharos (now the Qaitbay citadel), Pompey’s Pillar, the catacombs of Kom el-Shoqafa', why: 'Founded by Alexander in 331 BCE. Capital of the Ptolemies and home of the Library and the Mouseion, the scholarly centre of the Mediterranean world.', disc: 'From 1994, underwater teams led by Jean-Yves Empereur and Franck Goddio recorded colossal statues and blocks in the harbours, some probably from the Pharos area.', off: [-14, -10] },
    { id: 'giza', n: 'Giza', ll: [29.98, 31.13], built: -2560, img: 'site-giza', major: 1, period: 'Old Kingdom, Dynasty 4', mon: 'Pyramids of Khufu, Khafre and Menkaure; the Great Sphinx; mastaba cemeteries', why: 'The royal necropolis of the Fourth Dynasty and the only surviving Wonder of the ancient world.', disc: 'Khufu’s cedar ship (1954); the workers’ town of Heit el-Ghurab (excavated since 1988); muon detection of the “Big Void” (2017).', off: [-58, -6] },
    { id: 'saqqara', n: 'Saqqara', ll: [29.87, 31.22], built: -3000, img: 'site-saqqara', major: 1, period: 'Early Dynastic → Ptolemaic', mon: 'Step Pyramid of Djoser, pyramid of Unas with the first Pyramid Texts, Serapeum', why: 'Memphis’ great cemetery for 3,000 years, with the first monumental stone architecture.', disc: 'Auguste Mariette uncovered the Serapeum of the Apis bulls (1850–51). Since 2018, excavations have revealed many sealed wooden coffins and animal cemeteries.', off: [-62, 12] },
    { id: 'memphis', n: 'Memphis', ll: [29.85, 31.25], built: -3000, img: 'site-memphis', major: 1, period: 'Early Dynastic onward', mon: 'Temple of Ptah precinct, colossal limestone statue of Ramesses II, alabaster sphinx', why: 'Traditionally founded at the unification as the “White Walls”. The administrative capital for much of Egyptian history.', disc: 'Flinders Petrie excavated the palace of Apries and temple remains (1908–13). Much of the city lies under fields and the modern village of Mit Rahina.', off: [16, 14] },
    { id: 'amarna', n: 'Amarna', ll: [27.65, 30.9], built: -1346, until: -1330, img: null, major: 0, period: 'New Kingdom, Dynasty 18', mon: 'Akhetaten: Great Aten Temple, palaces, workshops, boundary stelae', why: 'Akhenaten’s purpose-built capital, occupied for barely two decades and then abandoned, which makes it a rare snapshot of one city.', disc: 'The Amarna Letters (1887). The bust of Nefertiti, found in the workshop of the sculptor Thutmose by Ludwig Borchardt’s team (1912).', off: [-58, 0] },
    { id: 'abydos', n: 'Abydos', ll: [26.18, 31.92], built: -3200, img: null, major: 0, period: 'Predynastic → Roman', mon: 'Royal tombs of Umm el-Qa’ab, temple of Seti I with its king list, Osiris cult centre', why: 'Burial place of the first kings and Egypt’s holiest site of Osiris.', disc: 'Tomb U-j (excavated 1988 by Günter Dreyer) yielded some of the earliest known writing, about 3200 BCE.', off: [-56, 4] },
    { id: 'karnak', n: 'Karnak', ll: [25.72, 32.66], built: -2000, img: 'site-karnak', major: 1, period: 'Middle Kingdom → Ptolemaic', mon: 'Temple of Amun-Ra, Great Hypostyle Hall (134 columns), sacred lake, obelisks', why: 'The largest religious complex of ancient Egypt, enlarged by king after king for some 2,000 years.', disc: 'The “Karnak Cachette” (1903–05): Georges Legrain recovered hundreds of stone statues and thousands of bronzes buried in a temple court.', off: [20, -14] },
    { id: 'luxor', n: 'Luxor', ll: [25.7, 32.64], built: -1390, img: 'site-luxor', major: 1, period: 'New Kingdom → Roman', mon: 'Luxor Temple of Amenhotep III and Ramesses II, Avenue of Sphinxes to Karnak', why: 'Setting of the Opet festival, when Amun’s statue travelled from Karnak to renew the king’s divine power.', disc: 'In 1989 a cache of statues was found buried beneath the temple’s sun court. The Avenue of Sphinxes reopened in 2021.', off: [22, 8] },
    { id: 'valley', n: 'Valley of the Kings', ll: [25.74, 32.6], built: -1500, until: -1070, img: 'site-valley-kings', major: 1, period: 'New Kingdom', mon: 'Rock-cut royal tombs (KV1–KV64), including KV62 of Tutankhamun and KV17 of Seti I', why: 'Burial ground of New Kingdom kings, hidden in the Theban hills on the west bank.', disc: 'KV62 (Howard Carter, 1922). KV5, for the sons of Ramesses II, re-explored from 1995 by Kent Weeks. KV63, an embalming cache, in 2006.', off: [-118, -4] },
    { id: 'aswan', n: 'Aswan', ll: [24.09, 32.9], built: -3000, img: 'site-aswan', major: 1, period: 'All periods', mon: 'Elephantine island, granite quarries, the Unfinished Obelisk, Nilometers', why: 'The First Cataract: Egypt’s traditional southern frontier and the source of its granite.', disc: 'The Unfinished Obelisk, abandoned when it cracked, shows how granite was pounded out with dolerite balls. Elephantine has been excavated by German and Swiss teams since 1969.', off: [18, -6] },
    { id: 'philae', n: 'Philae', ll: [24.03, 32.88], built: -380, img: 'site-philae', major: 1, period: 'Late Period → Roman', mon: 'Temple of Isis, kiosk of Nectanebo I, Trajan’s kiosk', why: 'The last stronghold of traditional Egyptian religion, with the last dated hieroglyphic inscription (394 CE).', disc: 'Threatened by the Aswan dams, the temples were dismantled and rebuilt on Agilkia island in 1977–80.', off: [18, 12] },
    { id: 'abusimbel', n: 'Abu Simbel', ll: [22.34, 31.63], built: -1264, img: 'site-abu-simbel', major: 1, period: 'New Kingdom, Dynasty 19', mon: 'Great Temple of Ramesses II with four seated colossi; temple of Nefertari and Hathor', why: 'A statement of royal power at the edge of Nubia. Sunlight reaches the sanctuary statues on two days a year.', disc: 'Seen by Jean-Louis Burckhardt in 1813 and entered by Giovanni Belzoni in 1817. Cut apart and raised 65 m above the rising lake in 1964–68.', off: [18, 0] },
    { id: 'tanis', n: 'Tanis', ll: [30.98, 31.88], built: -1050, img: null, major: 0, period: 'Third Intermediate Period', mon: 'Temple of Amun and royal tombs of Dynasties 21–22', why: 'Royal city of the north after the New Kingdom.', disc: 'Pierre Montet found intact royal burials (1939–40), including the silver coffin of Psusennes I.', off: [16, -4] },
    { id: 'avaris', n: 'Avaris', ll: [30.79, 31.82], built: -1800, until: -1530, img: null, major: 0, period: 'Middle Kingdom → Second Intermediate', mon: 'Tell el-Dab’a: the Hyksos capital', why: 'Centre of Hyksos rule in the Delta.', disc: 'Identified through excavations by Manfred Bietak from 1966.', off: [-56, 8] },
    { id: 'jarf', n: 'Wadi al-Jarf', ll: [28.89, 32.62], built: -2600, until: -2540, img: null, major: 0, period: 'Old Kingdom, Dynasty 4', mon: 'Ancient harbour, storage galleries, stone jetty', why: 'Khufu’s Red Sea port for expeditions to Sinai.', disc: 'In 2013 Pierre Tallet’s team found the oldest inscribed papyri yet known, including the Diary of Merer.', off: [16, 0] },
    { id: 'dendera', n: 'Dendera', ll: [26.14, 32.67], built: -54, img: null, major: 0, period: 'Ptolemaic → Roman', mon: 'Temple of Hathor', why: 'One of the best-preserved temples; Cleopatra VII and Caesarion are shown on its rear wall.', disc: 'Its zodiac ceiling was removed to Paris in 1821 and is now in the Louvre.', off: [16, -8] },
    { id: 'edfu', n: 'Edfu', ll: [24.98, 32.87], built: -237, img: null, major: 0, period: 'Ptolemaic', mon: 'Temple of Horus (237–57 BCE)', why: 'The most complete surviving Egyptian temple.', disc: 'Cleared of sand and houses by Mariette in the 1860s.', off: [16, 0] },
  ];

  /* ─── TIME ─── */
  const ERAS = [
    { a: -3100, b: -2686, n: 'Early Dynastic Period', cap: 'memphis', ru: 'Narmer, Aha, Den, Khasekhemwy', dev: 'A unified state with writing and royal tombs at Abydos.', zones: [[24.0, 31.6, 'eg']] },
    { a: -2686, b: -2160, n: 'Old Kingdom', cap: 'memphis', ru: 'Djoser, Sneferu, Khufu, Pepi II', dev: 'The pyramid age; expeditions to Sinai and Nubia.', zones: [[24.0, 31.6, 'eg']] },
    { a: -2160, b: -2055, n: 'First Intermediate Period', cap: null, ru: 'Kings of Herakleopolis; Intef I–III at Thebes', dev: 'A divided land: north and south rival kingdoms.', zones: [[26.4, 31.6, 'eg', 'Herakleopolis'], [24.0, 26.4, 'eg2', 'Thebes']] },
    { a: -2055, b: -1650, n: 'Middle Kingdom', cap: 'giza', capN: 'Itjtawy (Lisht)', ru: 'Mentuhotep II, Senwosret III, Amenemhat III', dev: 'Reunified Egypt pushes south to fortresses at the Second Cataract.', zones: [[21.0, 31.6, 'eg']] },
    { a: -1650, b: -1550, n: 'Second Intermediate Period', cap: 'avaris', capN: 'Avaris / Thebes', ru: 'Hyksos Khyan & Apepi; Seqenenre Tao, Kamose', dev: 'Hyksos rule the north, Thebes the south, and Kush (Kerma) Lower Nubia.', zones: [[27.4, 31.6, 'for', 'Hyksos'], [24.0, 27.4, 'eg2', 'Thebes'], [21.0, 24.0, 'kush', 'Kush']] },
    { a: -1550, b: -1069, n: 'New Kingdom', cap: 'karnak', capN: 'Thebes / Memphis / Pi-Ramesses', ru: 'Ahmose, Hatshepsut, Thutmose III, Akhenaten, Ramesses II', dev: 'Empire: Nubia to Napata in the south and the Levant in the north-east.', zones: [[21.0, 31.6, 'eg']], arrows: ['Levant ↗', 'to Napata ↓'] },
    { a: -1069, b: -747, n: 'Third Intermediate Period', cap: 'tanis', capN: 'Tanis / Thebes', ru: 'Smendes, Psusennes I, Sheshonq I, Osorkon II', dev: 'Kings at Tanis in the north; High Priests of Amun at Thebes.', zones: [[28.6, 31.6, 'eg', 'Tanis'], [24.0, 28.6, 'eg2', 'Thebes']] },
    { a: -747, b: -664, n: 'Kushite rule (Dynasty 25)', cap: 'memphis', capN: 'Napata / Memphis', ru: 'Piye, Shabaqo, Taharqo', dev: 'Kings of Kush rule all of Egypt; Assyrian invasions end their rule.', zones: [[21.0, 31.6, 'kush', 'Kush']] },
    { a: -664, b: -525, n: 'Late Period: Saite (Dynasty 26)', cap: 'giza', capN: 'Sais', ru: 'Psamtik I, Necho II, Amasis', dev: 'Native revival; Greek traders at Naukratis.', zones: [[24.0, 31.6, 'eg']] },
    { a: -525, b: -404, n: 'First Persian Period', cap: 'memphis', ru: 'Cambyses II, Darius I', dev: 'Egypt is a province (satrapy) of the Achaemenid Persian Empire.', zones: [[24.0, 31.6, 'for', 'Persia']] },
    { a: -404, b: -343, n: 'Late Period: last native dynasties', cap: 'giza', capN: 'Sais / Mendes / Sebennytos', ru: 'Nectanebo I, Nectanebo II', dev: 'The last native pharaohs build at Philae and Karnak.', zones: [[24.0, 31.6, 'eg']] },
    { a: -343, b: -332, n: 'Second Persian Period', cap: 'memphis', ru: 'Artaxerxes III, Darius III', dev: 'Persian rule returns until Alexander’s arrival.', zones: [[24.0, 31.6, 'for', 'Persia']] },
    { a: -332, b: -29, n: 'Ptolemaic Period', cap: 'alexandria', ru: 'Ptolemy I–XV, Cleopatra VII', dev: 'Greek-speaking pharaohs rule from Alexandria.', zones: [[23.6, 31.6, 'eg']] },
  ];

  const ROUTES = [
    { id: 'napoleon', n: 'Napoleon’s savants', d: '1798–1801', who: '167 scholars, engineers and artists, including Vivant Denon', body: 'They followed the army up the Nile to Philae and recorded monuments, nature and daily life. The result was the multi-volume Description de l’Égypte (1809–29). The Rosetta Stone was found during the campaign.', path: ['alexandria', 'giza', 'abydos', 'dendera', 'karnak', 'edfu', 'aswan', 'philae'] },
    { id: 'champollion', n: 'Champollion & Rosellini', d: '1828–29', who: 'The Franco-Tuscan expedition', body: 'Six years after his decipherment, Champollion tested it on the monuments themselves, reading inscriptions from Saqqara to the Second Cataract.', path: ['alexandria', 'saqqara', 'amarna', 'abydos', 'dendera', 'karnak', 'valley', 'aswan', 'philae', 'abusimbel', '_south'] },
    { id: 'lepsius', n: 'The Prussian expedition', d: '1842–45', who: 'Karl Richard Lepsius', body: 'Months of survey at Giza and Saqqara, then far into Sudan to Meroë. The Denkmäler aus Aegypten und Aethiopien remains a fundamental record.', path: ['alexandria', 'giza', 'saqqara', 'memphis', 'amarna', 'karnak', 'aswan', 'abusimbel', '_south'] },
    { id: 'nubia', n: 'The Nubian rescue campaign', d: '1960–80', who: 'UNESCO and more than 40 national teams', body: 'Before the Aswan High Dam flooded Lower Nubia, temples were dismantled and rebuilt, including Abu Simbel and Philae, and hundreds of sites were excavated.', path: ['aswan', 'philae', 'abusimbel', '_south'] },
  ];

  /* ─── TERRAIN TEXTURE ─── */
  function hash(x, y) { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); }
  function noise(x, y) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy; const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return K.lerp(K.lerp(hash(ix, iy), hash(ix + 1, iy), u), K.lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v); }
  function fbm(x, y) { let s = 0, a = .5; for (let i = 0; i < 5; i++) { s += a * noise(x, y); x *= 2.03; y *= 2.03; a *= .5; } return s; }
  const ptsPath = arr => arr.map(([la, lo], i) => (i ? 'L' : 'M') + P(la, lo).map(v => v.toFixed(1)).join(' ')).join('');

  let fieldsP = null;
  const terrainCache = {};
  function terrainFields() { return fieldsP || (fieldsP = computeFields()); }
  async function computeFields() {
    const S = K.env.tier === 'low' ? .32 : .5, w = Math.round(W * S), h = Math.round(H * S);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
    // masks: sea and green land drawn as vector, then read back
    const m = document.createElement('canvas'); m.width = w; m.height = h; const mx = m.getContext('2d');
    mx.scale(S, S);
    mx.fillStyle = '#f00'; // sea
    mx.beginPath(); mx.moveTo(0, 0); COAST.forEach(([la, lo]) => mx.lineTo(...P(la, lo))); mx.lineTo(W, 0); mx.closePath(); mx.fill();
    // Red Sea + gulfs of Suez and Aqaba: west coast south, map edge, Arabian shore north, Sinai coasts back to Suez
    const ARABIA = [[25.2, 37.2], [26.0, 36.5], [27.0, 35.6], [28.0, 34.6], [29.5, 34.95]];
    const sinaiE = [[29.5, 34.95], [29.0, 34.75], [28.2, 34.45], [27.73, 34.25]], sinaiW = [[28.1, 33.7], [28.8, 33.2], [29.6, 32.72], [29.97, 32.55]];
    mx.beginPath(); [...REDSEA_W, ...ARABIA, ...sinaiE, ...sinaiW].forEach(([la, lo], i) => (i ? mx.lineTo : mx.moveTo).call(mx, ...P(la, lo))); mx.closePath(); mx.fill();
    // green valley / delta / faiyum / oases in green channel
    mx.strokeStyle = '#0f0'; mx.fillStyle = '#0f0'; mx.lineCap = mx.lineJoin = 'round';
    mx.lineWidth = 12; mx.beginPath(); NILE.forEach(([la, lo], i) => (i ? mx.lineTo : mx.moveTo).call(mx, ...P(la, lo))); mx.stroke();
    mx.lineWidth = 5; mx.beginPath(); NILE.slice(0, 7).forEach(([la, lo], i) => (i ? mx.lineTo : mx.moveTo).call(mx, ...P(la, lo))); mx.stroke();
    mx.beginPath(); mx.moveTo(...P(30.15, 31.2)); mx.lineTo(...P(31.15, 29.95)); mx.lineTo(...P(31.5, 30.4)); mx.lineTo(...P(31.58, 31.1)); mx.lineTo(...P(31.45, 31.95)); mx.lineTo(...P(30.9, 32.05)); mx.closePath(); mx.fill();
    mx.beginPath(); mx.ellipse(...P(29.3, 30.75), 26, 18, 0, 0, 6.283); mx.fill();
    OASES.forEach(([la, lo]) => { mx.beginPath(); mx.ellipse(...P(la, lo), 12, 7, .3, 0, 6.283); mx.fill(); });
    const md = mx.getImageData(0, 0, w, h).data;
    const F = { w, h, type: new Uint8Array(w * h), t: new Float32Array(w * h), shade: new Float32Array(w * h), n2: new Float32Array(w * h) };
    let t0 = performance.now();
    for (let j = 0; j < h; j++) {
      if (performance.now() - t0 > 12) { await new Promise(r => setTimeout(r, 0)); t0 = performance.now(); }
      for (let i = 0; i < w; i++) {
      const k = (j * w + i) * 4, X = i / S, Y = j / S;
      const lon = X / SX + LON0, lat = LAT0 - Y / SY;
      const sea = md[k] > 128, green = md[k + 1] > 128;
      const n = fbm(X * .012, Y * .012), n2 = fbm(X * .05 + 7, Y * .05 + 3);
      // relief: Red Sea hills & Sinai massif high, western desert low with dune seas
      const eastHills = lon > 32.8 && lat < 28.6 ? K.clamp((lon - 32.8) * 1.3, 0, 1) * K.clamp((28.6 - lat) * .9, 0, 1) : 0;
      const sinai = lat < 29.4 && lat > 27.8 && lon > 33.4 ? K.clamp((29.4 - lat) * 1.2, 0, 1) : 0;
      const relief = K.clamp(n * .55 + (eastHills + sinai) * (.5 + n2 * .7), 0, 1.5);
      const dunes = lon < 27.5 && lat > 24 && lat < 29.5 ? (Math.sin((X + n2 * 60) * .09) * .5 + .5) * .25 : 0;
      // hillshade from the north-west
      const hx = fbm((X + 2) * .05 + 7, Y * .05 + 3) - n2, hy = fbm(X * .05 + 7, (Y + 2) * .05 + 3) - n2;
      const shade = K.clamp(.85 - (hx + hy) * 5 * (eastHills + sinai + .25), .62, 1.12);
      const q = j * w + i;
      F.type[q] = sea ? 1 : green ? 2 : 0; F.t[q] = relief * .5 + dunes; F.shade[q] = shade; F.n2[q] = n2;
      }
    }
    F.c = c;
    return F;
  }
  // colour the cached fields for a theme; edges fade into the surround (no live SVG mask needed)
  function colorize(F, day) {
    const { w, h } = F, x = F.c.getContext('2d'), img = x.createImageData(w, h), d = img.data;
    const out = day ? [211, 179, 131] : [8, 17, 31], fw = w * .07;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = j * w + i, k = q * 4, n2 = F.n2[q], ty = F.type[q];
      let r, g, b;
      if (ty === 1) { const dn = .85 + n2 * .3; if (day) { r = 70 * dn; g = 122 * dn; b = 150 * dn; } else { r = 8 * dn; g = 22 * dn; b = 40 * dn; } }
      else if (ty === 2) { if (day) { r = 92 + n2 * 30; g = 112 + n2 * 30; b = 52; } else { r = 14; g = 34 + n2 * 14; b = 26; } }
      else { const t = F.t[q], sh = F.shade[q]; if (day) { r = (214 - t * 60) * sh; g = (176 - t * 62) * sh; b = (122 - t * 50) * sh; } else { r = (30 - t * 6) * sh; g = (38 - t * 6) * sh; b = (56 - t * 4) * sh; } }
      const e = Math.min(i, w - 1 - i, j, h - 1 - j) / fw, m = e >= 1 ? 1 : e * e * (3 - 2 * e);
      d[k] = out[0] + (r - out[0]) * m; d[k + 1] = out[1] + (g - out[1]) * m; d[k + 2] = out[2] + (b - out[2]) * m; d[k + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    return F.c.toDataURL('image/jpeg', .86);
  }

  /* ─── MARKUP ─── */
  function valleyPoly() {
    // buffered polygon around the Nile + Delta used for territory overlays
    const left = [], right = [];
    NILE.forEach(([la, lo]) => { const [x, y] = P(la, lo); left.push([x - 16, y]); right.push([x + 16, y]); });
    const delta = [P(30.15, 31.2), P(31.15, 29.75), P(31.55, 30.4), P(31.62, 31.1), P(31.5, 32.1), P(30.8, 32.15)];
    const pts = [...left, ...delta.slice(1, 5), ...right.reverse()];
    return 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
  }
  function mapSVG() {
    const site = s => { const [x, y] = P(...s.ll); const [ox, oy] = s.off; return `<g class="ex-site${s.major ? ' is-major' : ''}" data-id="${s.id}" tabindex="0" role="button" aria-label="${K.esc(s.n)}"><line x1="${x}" y1="${y}" x2="${x + ox * .7}" y2="${y + oy * .7}" class="ex-lead"/><circle cx="${x}" cy="${y}" r="${s.major ? 5 : 3.4}" class="ex-dot"/><text x="${x + ox}" y="${y + oy + 4}" class="ex-name" text-anchor="${ox < 0 ? 'end' : 'start'}">${K.esc(s.n)}</text></g>`; };
    return `<svg class="ex-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="Map of Egypt with archaeological sites">
      <defs><filter id="exFeather" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="38"/></filter><mask id="exFade" maskUnits="userSpaceOnUse" x="-200" y="-200" width="${W + 400}" height="${H + 400}"><rect x="40" y="30" width="${W - 80}" height="${H - 60}" fill="#fff" filter="url(#exFeather)"/></mask><clipPath id="exClipAll"><path d="${valleyPoly()}"/></clipPath><filter id="exGlow"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
      <rect x="-3000" y="-3000" width="${W + 6000}" height="${H + 6000}" class="ex-out"/>
      <image class="ex-terrain" href="" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none"/>
      <g class="ex-zones"></g>
      <path d="${ptsPath(COAST)}" class="ex-coast"/>
      <path d="${ptsPath(NILE)}" class="ex-nile"/><path d="${ptsPath(ROSETTA)}" class="ex-nile ex-nile--b"/><path d="${ptsPath(DAMIETTA)}" class="ex-nile ex-nile--b"/>
      <g class="ex-labels-geo">
        <text x="${P(31.9, 27)[0]}" y="${P(31.9, 27)[1]}" class="ex-sea">Mediterranean Sea</text>
        <text x="${P(25.4, 35.6)[0]}" y="${P(25.4, 35.6)[1]}" class="ex-sea" transform="rotate(-58 ${P(25.4, 35.6).join(' ')})">Red Sea</text>
        <text x="${P(27.5, 26.4)[0]}" y="${P(27.5, 26.4)[1]}" class="ex-reg">Western Desert</text>
        <text x="${P(27.0, 33.4)[0]}" y="${P(27.0, 33.4)[1]}" class="ex-reg" transform="rotate(-62 ${P(27.0, 33.4).join(' ')})">Eastern Desert</text>
        <text x="${P(29.3, 33.9)[0]}" y="${P(29.3, 33.9)[1]}" class="ex-reg">Sinai</text>
        <text x="${P(22.6, 30.2)[0]}" y="${P(22.6, 30.2)[1]}" class="ex-reg">Lower Nubia</text>
        <text x="${P(31.05, 30.6)[0] + 12}" y="${P(31.05, 30.6)[1] + 26}" class="ex-reg ex-reg--s">Delta</text>
        <text x="${P(29.3, 30.75)[0] - 46}" y="${P(29.3, 30.75)[1] + 26}" class="ex-reg ex-reg--s">Faiyum</text>
        ${OASES.map(([la, lo, n]) => `<text x="${P(la, lo)[0]}" y="${P(la, lo)[1] + 18}" class="ex-oasis" text-anchor="middle">${n}</text>`).join('')}
        <text x="${P(24.09, 32.9)[0] + 40}" y="${P(24.09, 32.9)[1] + 32}" class="ex-reg ex-reg--s">1st Cataract</text>
      </g>
      <g class="ex-cap"><path d="M0 -10 L2.6 -3.2 L9.5 -3.1 L4 1.2 L5.9 8.1 L0 4 L-5.9 8.1 L-4 1.2 L-9.5 -3.1 L-2.6 -3.2Z"/></g>
      <g class="ex-sites">${SITES.map(site).join('')}</g>
      <g class="ex-arrows"></g>
      <text x="${W - 16}" y="${H - 16}" class="ex-noteText" text-anchor="end">Ancient Nile course · modern Lake Nasser not shown</text>
    </svg>
    <svg class="ex-svg ex-fx" viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <path d="${ptsPath(NILE)}" class="ex-flow"/>
      ${SITES.filter(s => s.major).map(s => { const [x, y] = P(...s.ll); return `<circle cx="${x}" cy="${y}" r="5" class="ex-pulse" data-id="${s.id}"/>`; }).join('')}
      <g class="ex-routes">${ROUTES.map(r => `<path class="ex-route" data-r="${r.id}" d=""/>`).join('')}<circle class="ex-traveller" r="5"/></g>
    </svg>`;
  }

  function template() {
    return `
    <section class="k-hero ex-hero" aria-labelledby="ex-title">
      <div class="ex-mapwrap k-layer">
        <div class="ex-plane">${mapSVG()}</div>
      </div>
      <canvas class="ex-dust k-layer" aria-hidden="true"></canvas>
      <div class="ex-shade k-layer" aria-hidden="true"></div>
      <div class="ex-hero__text">
        <p class="k-eyebrow" data-reveal>Preparing the expedition</p>
        <h1 class="k-display" id="ex-title" data-reveal style="--d:.12s">Follow the<br>Expedition</h1>
        <p class="k-lede" data-reveal style="--d:.26s">More than a thousand kilometres of river from the Mediterranean to Nubia. Choose a site, trace the routes of the great expeditions, and move through 3,000 years of borders.</p>
      </div>
      <div class="ex-tools">
        <div class="ex-tilt" role="group" aria-label="View"><button class="k-btn k-btn--sm is-on" data-tilt="1" aria-pressed="true">Terrain view</button><button class="k-btn k-btn--sm" data-tilt="0" aria-pressed="false">Flat map</button><button class="py-icon" data-mz="-1" aria-label="Zoom out">−</button><button class="py-icon" data-mz="1" aria-label="Zoom in">+</button><button class="k-btn k-btn--sm" data-mz="0">All Egypt</button></div>
      </div>
      <aside class="ex-panel" aria-live="polite" hidden></aside>
      <div class="ex-time">
        <div class="ex-time__head"><span class="k-eyebrow">Travel through time</span><output class="ex-year" for="ex-range">2560 BCE</output></div>
        <input id="ex-range" class="ex-range" type="range" min="-3100" max="-30" step="10" value="-2560" aria-label="Year">
        <div class="ex-era" aria-live="polite"></div>
      </div>
    </section>

    <section class="k-section ex-exp" aria-labelledby="exe-title">
      <div class="k-wrap k-wrap--wide ex-exp__grid">
        <div>
          <p class="k-eyebrow" data-reveal>Expeditions</p>
          <h2 class="k-h2" id="exe-title" data-reveal>Two centuries of looking closely</h2>
          <p class="k-body" data-reveal>Modern Egyptology grew out of expeditions that drew, measured, dug and sometimes carried away. Choose one to draw its route on the map above.</p>
        </div>
        <ol class="ex-explist">${ROUTES.map((r, i) => `<li data-reveal style="--d:${i * .07}s"><button class="ex-expbtn" data-route="${r.id}"><span class="ex-expbtn__d">${r.d}</span><span class="ex-expbtn__n">${K.esc(r.n)}</span><span class="ex-expbtn__w">${K.esc(r.who)}</span></button><p>${K.esc(r.body)}</p></li>`).join('')}
          <li data-reveal style="--d:.3s"><div class="ex-expbtn is-static"><span class="ex-expbtn__d">1880–82</span><span class="ex-expbtn__n">Petrie at Giza</span><span class="ex-expbtn__w">W. M. Flinders Petrie</span></div><p>His precise survey of the pyramids set new standards of measurement and recording, and dismantled many speculative theories.</p></li>
          <li data-reveal style="--d:.36s"><div class="ex-expbtn is-static"><span class="ex-expbtn__d">2015 –</span><span class="ex-expbtn__n">ScanPyramids</span><span class="ex-expbtn__w">Cairo University, HIP Institute & partners</span></div><p>Muon imaging and infrared thermography search the pyramids for hidden spaces without touching a stone.</p></li>
        </ol>
      </div>
    </section>

    <section class="k-section ex-sitesec" aria-labelledby="exs-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>Site explorer</p>
        <h2 class="k-h2" id="exs-title" data-reveal>Ten places that define ancient Egypt</h2>
        <div class="ex-cards">${SITES.filter(s => s.major).map((s, i) => `<button class="ex-card" data-id="${s.id}" data-reveal style="--d:${(i % 5) * .06}s">${s.img ? K.img(s.img, { sizes: '(max-width:700px) 90vw, 30vw' }) : `<span class="ex-card__ph" aria-hidden="true"><svg viewBox="0 0 200 120"><path d="M0 120 L60 60 L90 80 L130 30 L200 120Z"/></svg></span>`}<span class="ex-card__t">${K.esc(s.n)}</span><span class="ex-card__p">${K.esc(s.period)}</span></button>`).join('')}</div>
      </div>
    </section>
    ${K.sources([
      { t: 'J. Baines & J. Málek, Cultural Atlas of Ancient Egypt (Checkmark, 2000)' },
      { t: 'K. Bard (ed.), Encyclopedia of the Archaeology of Ancient Egypt (Routledge, 1999)' },
      { t: 'UNESCO: International Campaign to Save the Monuments of Nubia', url: 'https://whc.unesco.org/en/list/88/' },
      { t: 'Description de l’Égypte (1809–1829)', d: 'digitised by the Bibliotheca Alexandrina' },
      { t: 'C. R. Lepsius, Denkmäler aus Aegypten und Aethiopien (1849–59)' },
      { t: 'P. Tallet, “Ayn Sukhna and Wadi el-Jarf: two newly discovered pharaonic harbours”, British Museum Studies in Ancient Egypt and Sudan 18 (2012)' },
    ])}
    ${K.footer('gallery', 'history')}`;
  }

  /* ─── BEHAVIOUR ─── */
  let el, svg, dust, task, vb = [0, 0, W, H], vbT = [0, 0, W, H], tilt = 1, tiltT = 1, routeAnim = null, terrainKey = null, drag = null;
  const byId = id => SITES.find(s => s.id === id);

  function setTerrain() {
    const day = K.isDay(); const key = day ? 'd' : 'n';
    if (terrainKey === key) return; terrainKey = key;
    const im = K.$('.ex-terrain', el);
    // fields are computed once in yielding chunks; each theme's colouring is cached, so switching is instant
    terrainFields().then(F => {
      if (terrainKey !== key) return;
      const url = terrainCache[key] || (terrainCache[key] = colorize(F, day));
      im.setAttribute('href', url); im.classList.add('is-on');
    });
  }
  function fit(cx, cy, w) {
    const box = K.$('.ex-mapwrap', el).getBoundingClientRect(); const asp = box.width / Math.max(1, box.height);
    const h = w / asp; vbT = [cx - w / 2, cy - h / 2, w, h];
  }
  function home() { const box = K.$('.ex-mapwrap', el).getBoundingClientRect(); const asp = box.width / Math.max(1, box.height); const w = Math.max(W, H * asp) * 1.04; fit(W * .52 + (asp > 1.3 ? W * .16 : 0), H * .5, w); }
  function zoom(f) { const cx = vbT[0] + vbT[2] / 2, cy = vbT[1] + vbT[3] / 2; fit(cx, cy, K.clamp(vbT[2] * f, 140, W * 2.4)); }

  function openSite(id) {
    const s = byId(id); if (!s) return;
    const [x, y] = P(...s.ll);
    fit(x + 40, y, s.major ? 260 : 320);
    K.$$('.ex-site, .ex-pulse', el).forEach(g => g.classList.toggle('is-sel', g.dataset.id === id));
    const p = K.$('.ex-panel', el);
    p.hidden = false; p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in');
    p.innerHTML = `<button class="py-panel__x" aria-label="Close">×</button>
      ${s.img ? `<figure>${K.img(s.img, { sizes: '420px' })}<figcaption>${K.creditLink(s.img)}</figcaption></figure>` : ''}
      <p class="k-eyebrow">${s.ll[0].toFixed(2)}° N · ${s.ll[1].toFixed(2)}° E</p>
      <h2 class="ex-panel__t">${K.esc(s.n)}</h2>
      <dl class="ex-panel__dl"><div><dt>Period</dt><dd>${K.esc(s.period)}</dd></div><div><dt>Major monuments</dt><dd>${K.esc(s.mon)}</dd></div><div><dt>Historical importance</dt><dd>${K.esc(s.why)}</dd></div><div><dt>Archaeological discoveries</dt><dd>${K.esc(s.disc)}</dd></div></dl>`;
    K.$('.py-panel__x', p).addEventListener('click', closeSite);
    K.$('.ex-hero', el).classList.add('is-site');
  }
  function closeSite() { K.$('.ex-panel', el).hidden = true; K.$$('.ex-site, .ex-pulse', el).forEach(g => g.classList.remove('is-sel')); K.$('.ex-hero', el).classList.remove('is-site'); home(); }

  function drawRoute(id) {
    const r = ROUTES.find(x => x.id === id); if (!r) return;
    const pts = r.path.map(k => k === '_south' ? [P(21, 31.15)[0], H + 10] : P(...byId(k).ll));
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const mx = (x0 + x1) / 2 + (y1 - y0) * .08, my = (y0 + y1) / 2 - (x1 - x0) * .08; d += ` Q${mx.toFixed(1)} ${my.toFixed(1)} ${x1} ${y1}`; }
    K.$$('.ex-route', el).forEach(p => p.classList.remove('is-on'));
    const path = K.$(`.ex-route[data-r="${id}"]`, el); path.setAttribute('d', d);
    const L = path.getTotalLength(); path.style.strokeDasharray = L; path.style.strokeDashoffset = L; path.classList.add('is-on');
    K.$$('.ex-expbtn', el).forEach(b => b.classList.toggle('is-on', b.dataset.route === id));
    const tr = K.$('.ex-traveller', el); const t0 = performance.now(), dur = K.env.reduced ? 1 : 6500;
    cancelAnimationFrame(routeAnim);
    const step = now => {
      const t = K.clamp((now - t0) / dur, 0, 1), e = K.smooth(t);
      path.style.strokeDashoffset = (L * (1 - e)).toFixed(1);
      const pt = path.getPointAtLength(L * e); tr.setAttribute('cx', pt.x); tr.setAttribute('cy', pt.y); tr.style.opacity = t < 1 ? 1 : .0;
      if (t < 1) routeAnim = requestAnimationFrame(step);
    };
    routeAnim = requestAnimationFrame(step);
    const b = K.$('.ex-era', el); b.dataset.route = id;
  }

  function setYear(y) {
    y = +y;
    K.$('.ex-year', el).textContent = K.yearLabel(y);
    const era = ERAS.find(e => y >= e.a && y < e.b) || ERAS[ERAS.length - 1];
    const zg = K.$('.ex-zones', el);
    if (zg.dataset.era !== era.n) {
      zg.dataset.era = era.n;
      zg.innerHTML = era.zones.map(([s, n, cls, label]) => {
        const y0 = P(n, 30)[1], y1 = P(s, 30)[1];
        return `<g class="ex-zone ex-zone--${cls}"><clipPath id="zc-${cls}-${s}"><rect x="0" y="${y0}" width="${W}" height="${y1 - y0}"/></clipPath><path d="${valleyPoly()}" clip-path="url(#zc-${cls}-${s})" class="ex-zonefill"/>${label ? `<text x="${P((s + n) / 2, 30.2)[0] - 30}" y="${P((s + n) / 2, 30.2)[1]}" class="ex-zonelbl" text-anchor="end">${K.esc(label)}</text>` : ''}</g>`;
      }).join('');
      K.$('.ex-arrows', el).innerHTML = (era.arrows || []).map((a, i) => i === 0 ? `<text x="${W - 90}" y="${P(31.3, 34)[1] + 40}" class="ex-arrow">${a}</text>` : `<text x="${P(21.2, 31)[0] + 14}" y="${H - 34}" class="ex-arrow">${a}</text>`).join('');
      K.$('.ex-era', el).innerHTML = `<h3 class="k-h3">${K.esc(era.n)}</h3><p><b>Capital</b> ${K.esc(era.capN || (era.cap ? byId(era.cap).n : 'divided'))} · <b>Rulers</b> ${K.esc(era.ru)}</p><p>${K.esc(era.dev)}</p>`;
      const cap = K.$('.ex-cap', el);
      if (era.cap) { const [x, yy] = P(...byId(era.cap).ll); cap.setAttribute('transform', `translate(${x} ${yy - 16})`); cap.style.opacity = 1; } else cap.style.opacity = 0;
    }
    SITES.forEach(s => { const g = K.$(`.ex-site[data-id="${s.id}"]`, el); const exists = y >= s.built && (!s.until || y <= s.until + 400); g.classList.toggle('is-future', y < s.built); const pu = K.$(`.ex-pulse[data-id="${s.id}"]`, el); if (pu) pu.classList.toggle('is-future', y < s.built); g.classList.toggle('is-past', !!s.until && y > s.until); g.setAttribute('aria-disabled', String(!exists)); });
  }

  function mount(root) {
    el = root; el.innerHTML = template();
    svg = K.$('.ex-svg', el);
    dust = K.dust(K.$('.ex-dust', el), { count: 45, rise: .02, drift: .5 });
    setTerrain(); K.on('theme', () => { terrainKey = null; if (el) setTerrain(); });
    K.$$('.ex-site', el).forEach(g => {
      g.addEventListener('click', e => { e.stopPropagation(); openSite(g.dataset.id); });
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSite(g.dataset.id); } });
    });
    K.$$('.ex-card', el).forEach(c => { K.tilt(c, 6); c.addEventListener('click', () => { K.$('.ex-hero', el).scrollIntoView({ behavior: K.env.reduced ? 'auto' : 'smooth' }); setTimeout(() => openSite(c.dataset.id), 450); }); });
    K.$$('.ex-expbtn[data-route]', el).forEach(b => b.addEventListener('click', () => { K.$('.ex-hero', el).scrollIntoView({ behavior: K.env.reduced ? 'auto' : 'smooth' }); closeSite(); setTimeout(() => drawRoute(b.dataset.route), 500); }));
    K.$$('[data-tilt]', el).forEach(b => b.addEventListener('click', () => { tiltT = +b.dataset.tilt; K.$$('[data-tilt]', el).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); }));
    K.$$('[data-mz]', el).forEach(b => b.addEventListener('click', () => { const z = +b.dataset.mz; if (z === 0) closeSite(); else zoom(z > 0 ? .7 : 1.4); }));
    const range = K.$('.ex-range', el); range.addEventListener('input', () => setYear(range.value)); setYear(range.value);
    // small screens stack the view buttons above the time panel, whose height varies by era
    const timeEl = K.$('.ex-time', el), heroEl = K.$('.ex-hero', el);
    if ('ResizeObserver' in window) new ResizeObserver(() => heroEl.style.setProperty('--ext-h', timeEl.offsetHeight + 'px')).observe(timeEl);
    // drag to pan
    const wrap = K.$('.ex-mapwrap', el);
    wrap.addEventListener('pointerdown', e => { if (e.target.closest('.ex-site')) return; drag = { x: e.clientX, y: e.clientY }; wrap.setPointerCapture(e.pointerId); });
    wrap.addEventListener('pointermove', e => { if (!drag) return; const r = wrap.getBoundingClientRect(); const s = vbT[2] / r.width; vbT[0] -= (e.clientX - drag.x) * s; vbT[1] -= (e.clientY - drag.y) * s * (tilt ? 1.4 : 1); drag = { x: e.clientX, y: e.clientY }; });
    wrap.addEventListener('pointerup', () => (drag = null)); wrap.addEventListener('pointercancel', () => (drag = null));
    wrap.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.15 : .87); }, { passive: false });
    home(); vb = vbT.slice();
    let visible = true; K.whenVisible(K.$('.ex-hero', el), v => (visible = v));
    const plane = K.$('.ex-plane', el);
    let lastVB = '', lastPT = '';
    const fx = K.$('.ex-fx', el);
    task = K.loop(dt => {
      if (K.route !== 'exploration' || !visible) return;
      const k = Math.min(1, dt * 2.6);
      for (let i = 0; i < 4; i++) vb[i] += (vbT[i] - vb[i]) * k;
      tilt += (tiltT - tilt) * Math.min(1, dt * 2.2);
      const vbs = vb.map(v => v.toFixed(1)).join(' ');
      if (vbs !== lastVB) { lastVB = vbs; svg.setAttribute('viewBox', vbs); fx.setAttribute('viewBox', vbs); }
      const pt = `rotateX(${(tilt * 38).toFixed(2)}deg) scale(${(1 + tilt * .18).toFixed(3)})`;
      if (pt !== lastPT) { lastPT = pt; plane.style.transform = pt; }
    });
    window.addEventListener('resize', () => { if (K.route === 'exploration' && K.$('.ex-panel', el).hidden) home(); });
  }
  K.pages.exploration = {
    mount,
    enter() { task && task.start(); dust && dust.start(); setTimeout(() => drawRoute('champollion'), K.env.reduced ? 0 : 1400); },
    leave() { task && task.stop(); dust && dust.stop(); cancelAnimationFrame(routeAnim); },
  };
})();

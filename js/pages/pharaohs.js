/* ═══════════════════════════════════════════════════════════════
   PHARAOHS — “The Kings of the Two Lands”
   A torch-lit temple chamber with a colossal relief head lit by a
   WebGL shader (its inlaid eyes slowly open), then a royal gallery
   where each ruler transports the visitor into their own world.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;

  /* ─── RULERS (Shaw chronology) ─── */
  const R = [
    { id: 'djoser', name: 'Djoser', royal: 'Netjerikhet', reign: [-2667, -2648], reignTxt: 'c. 2667 – 2648 BCE', dyn: 'Dynasty 3', period: 'Old Kingdom', img: 'djoser-statue', env: 'saqqara', world: 'Saqqara',
      achieve: ['Commissioned the first monumental building made entirely of stone.', 'Sent expeditions to the turquoise and copper mines of Sinai (inscriptions at Wadi Maghara).'],
      monuments: ['Step Pyramid complex at Saqqara: six stacked mastaba-like stages about 62 m high inside an enclosure roughly 545 × 278 m.', 'Heb-sed court for the royal jubilee.'],
      sig: 'Contemporary inscriptions name him Netjerikhet; “Djoser” appears in later sources. A statue base from his complex names his official Imhotep, whom much later Egyptians revered as a sage and god of medicine.',
      evidence: 'The seated statue shown here was found in the sealed serdab of the Step Pyramid; a replica now sits in its place.' },
    { id: 'khufu', name: 'Khufu', royal: 'Khnum-Khufu', reign: [-2589, -2566], reignTxt: 'c. 2589 – 2566 BCE', dyn: 'Dynasty 4', period: 'Old Kingdom', img: 'khufu-ivory', env: 'giza', world: 'Giza plateau',
      achieve: ['Organised the construction of the Great Pyramid, the tallest human-made structure on Earth for about 3,800 years.', 'Operated a Red Sea harbour at Wadi al-Jarf for expeditions to Sinai.'],
      monuments: ['Great Pyramid of Giza (originally c. 146.6 m).', 'Boat pits, including the dismantled cedar ship found in 1954 and reassembled.', 'Three small queens’ pyramids.'],
      sig: 'Greek writers such as Herodotus, about 2,000 years later, called him a tyrant. Those stories are not contemporary evidence. Papyri from Wadi al-Jarf show his reign’s logistics instead: boat crews hauling limestone to Giza.',
      evidence: 'The only securely identified complete statue of Khufu is this 7.5 cm ivory figure found by Flinders Petrie at Abydos in 1903.' },
    { id: 'hatshepsut', name: 'Hatshepsut', royal: 'Maatkare', reign: [-1473, -1458], reignTxt: 'c. 1473 – 1458 BCE', dyn: 'Dynasty 18', period: 'New Kingdom', img: 'met-hatshepsut-seated', env: 'deir', world: 'Deir el-Bahari',
      achieve: ['Daughter of Thutmose I and wife of Thutmose II. She acted as regent for young Thutmose III, then was crowned king herself.', 'Sent a celebrated trading expedition to Punt that returned with incense trees, ebony and gold.'],
      monuments: ['Djeser-djeseru, her terraced mortuary temple at Deir el-Bahari.', 'Obelisks at Karnak, one still standing at about 29.5 m.', 'The Red Chapel at Karnak.'],
      sig: 'She was shown with full kingly regalia, including the false beard, which reflects the office of king rather than a disguise. Her images were later attacked, around two decades after her death (see Mysteries).',
      evidence: 'This seated statue was reassembled from fragments excavated near her temple by the Metropolitan Museum’s Egyptian Expedition in the 1920s.' },
    { id: 'thutmose3', name: 'Thutmose III', royal: 'Menkheperre', reign: [-1479, -1425], reignTxt: '1479 – 1425 BCE', dyn: 'Dynasty 18', period: 'New Kingdom', img: 'thutmose3-luxor', env: 'karnak', world: 'Karnak',
      achieve: ['Led about seventeen campaigns into the Levant, beginning with the siege of Megiddo, recorded in his Annals at Karnak.', 'Egyptian power reached from the Euphrates to Napata in Nubia.'],
      monuments: ['The Akh-menu festival hall at Karnak.', 'Obelisks from Heliopolis that now stand in London and New York (“Cleopatra’s Needles”).', 'Tomb KV34 in the Valley of the Kings.'],
      sig: 'His reign overlapped with Hatshepsut’s for about two decades. After she died, he ruled alone for more than thirty years, and his reign marks the height of New Kingdom imperial power.',
      evidence: 'Greywacke statue of the king, Luxor Museum (found in the Karnak cachette).' },
    { id: 'akhenaten', name: 'Akhenaten', royal: 'Neferkheperure-waenre', reign: [-1352, -1336], reignTxt: 'c. 1352 – 1336 BCE', dyn: 'Dynasty 18', period: 'New Kingdom · Amarna', img: 'akhenaten-colossus', env: 'amarna', world: 'Akhetaten (Amarna)',
      achieve: ['Born Amenhotep IV, he made the Aten, the sun disc, the focus of state religion and closed or neglected other cults.', 'Founded a new capital, Akhetaten (modern Amarna), around his fifth regnal year.'],
      monuments: ['Temples to the Aten at Karnak (Gempaaten) and Amarna.', 'The royal tomb at Amarna.', 'The Amarna Letters, a diplomatic archive in cuneiform found at the city in 1887.'],
      sig: 'Scholars debate whether his religion was true monotheism. Its art was radically new. After his death the capital was abandoned, and later king lists left him out.',
      evidence: 'Colossal sandstone statue from the Gempaaten at Karnak, Egyptian Museum, Cairo.' },
    { id: 'tutankhamun', name: 'Tutankhamun', royal: 'Nebkheperure', reign: [-1336, -1327], reignTxt: 'c. 1336 – 1327 BCE', dyn: 'Dynasty 18', period: 'New Kingdom', img: 'tut-mask', env: 'tomb', world: 'Tomb KV62',
      achieve: ['Born Tutankhaten, he became king as a child. His Restoration Stela records the return of the traditional temples and priesthoods.', 'The court left Amarna, and Amun regained his place at Thebes.'],
      monuments: ['KV62 in the Valley of the Kings, found by Howard Carter in November 1922 with more than 5,000 objects.', 'Reliefs of the Opet festival in the colonnade of Luxor Temple.'],
      sig: 'Politically he was a minor king who died at about 18 or 19, and the cause of death is still debated. The survival of his burial equipment made him the most famous pharaoh today.',
      evidence: 'Gold funerary mask with glass and semi-precious stone inlays, Egyptian Museum, Cairo.' },
    { id: 'ramesses2', name: 'Ramesses II', royal: 'Usermaatre-setepenre', reign: [-1279, -1213], reignTxt: '1279 – 1213 BCE', dyn: 'Dynasty 19', period: 'New Kingdom · Ramesside', img: 'younger-memnon', env: 'abusimbel', world: 'Abu Simbel',
      achieve: ['Fought the Hittites at Kadesh in 1274 BCE, a battle neither side clearly won. About sixteen years later he concluded a treaty with Hattusili III.', 'Built a new Delta capital, Pi-Ramesses, and reigned for 66 years.'],
      monuments: ['The temples of Abu Simbel.', 'The Ramesseum (his mortuary temple).', 'Additions to Karnak and Luxor.', 'KV7, and KV5 for his sons.'],
      sig: 'Copies of the treaty survive in Egyptian at Karnak and in Akkadian on tablets from the Hittite capital, Hattusa. He also re-inscribed many older monuments with his own name.',
      evidence: 'The “Younger Memnon”, a colossal bust from the Ramesseum, moved to the British Museum in 1818.' },
    { id: 'cleopatra', name: 'Cleopatra VII', royal: 'Thea Philopator', reign: [-51, -30], reignTxt: '51 – 30 BCE', dyn: 'Ptolemaic Dynasty', period: 'Ptolemaic Period', img: 'cleopatra-bust', env: 'alexandria', world: 'Alexandria',
      achieve: ['Ruled jointly with her brothers and then with her son Caesarion, and made alliances with Julius Caesar and later Mark Antony.', 'Plutarch reports that she spoke many languages and was the first of her Macedonian dynasty to learn Egyptian.'],
      monuments: ['Shown with Caesarion on the rear wall of the Temple of Hathor at Dendera.', 'Her tomb in Alexandria has never been found.'],
      sig: 'After Actium (31 BCE) and Antony’s death she died in August 30 BCE. The asp is the traditional story, but ancient writers already admitted no one knew for sure. Egypt then became a Roman province.',
      evidence: 'Marble portrait, Altes Museum, Berlin. Its identification as Cleopatra is widely, though not universally, accepted.' },
  ];

  const DYN = [
    ['Early Dynastic', [['1', 'c. 3000–2890', 'This (Abydos) / Memphis', 'Narmer, Aha, Den'], ['2', 'c. 2890–2686', 'Memphis', 'Hetepsekhemwy, Peribsen, Khasekhemwy']]],
    ['Old Kingdom', [['3', '2686–2613', 'Memphis', 'Djoser, Sekhemkhet'], ['4', '2613–2494', 'Memphis', 'Sneferu, Khufu, Khafre, Menkaure'], ['5', '2494–2345', 'Memphis', 'Userkaf, Sahure, Unas'], ['6', '2345–2181', 'Memphis', 'Teti, Pepi I, Pepi II'], ['7–8', '2181–2160', 'Memphis', 'many short reigns']]],
    ['First Intermediate', [['9–10', '2160–2025', 'Herakleopolis', 'Khety, Merykare'], ['11 (early)', '2125–2055', 'Thebes', 'Intef I–III']]],
    ['Middle Kingdom', [['11 (late)', '2055–1985', 'Thebes', 'Mentuhotep II'], ['12', '1985–1773', 'Itjtawy (Lisht)', 'Amenemhat I, Senwosret III, Amenemhat III'], ['13–14', '1773–1650', 'Itjtawy / Delta', 'numerous kings']]],
    ['Second Intermediate', [['15', '1650–1550', 'Avaris (Hyksos)', 'Khyan, Apepi'], ['16–17', '1650–1550', 'Thebes', 'Seqenenre Tao, Kamose']]],
    ['New Kingdom', [['18', '1550–1295', 'Thebes / Memphis / Amarna', 'Ahmose, Hatshepsut, Thutmose III, Akhenaten, Tutankhamun'], ['19', '1295–1186', 'Pi-Ramesses', 'Seti I, Ramesses II, Merenptah'], ['20', '1186–1069', 'Pi-Ramesses / Thebes', 'Ramesses III–XI']]],
    ['Third Intermediate', [['21', '1069–945', 'Tanis', 'Smendes, Psusennes I'], ['22–24', '945–715', 'Tanis / Bubastis / Sais', 'Sheshonq I, Osorkon II'], ['25', '747–656', 'Napata / Memphis', 'Piye, Shabaqo, Taharqo']]],
    ['Late Period', [['26', '664–525', 'Sais', 'Psamtik I, Necho II, Amasis'], ['27', '525–404', 'Persian rule', 'Cambyses II, Darius I'], ['28–30', '404–343', 'Sais / Mendes / Sebennytos', 'Nectanebo I, Nectanebo II'], ['31', '343–332', 'Persian rule', 'Artaxerxes III']]],
    ['Ptolemaic', [['Macedonian', '332–305', 'Alexandria', 'Alexander III, Philip Arrhidaeus'], ['Ptolemaic', '305–30', 'Alexandria', 'Ptolemy I–XV, Cleopatra VII']]],
  ];

  const TITULARY = [
    ['Horus name', 'Kanakht tutmesut', '“Strong bull, fitting of created forms”', 'Written in a serekh. The king as the earthly Horus.'],
    ['Two Ladies name', 'Neferhepu segerehtawy', '“Of perfect laws, who pacifies the Two Lands”', 'Under the protection of Nekhbet (vulture) and Wadjet (cobra).'],
    ['Golden Horus name', 'Wetjeskhau sehetepnetjeru', '“Who displays the regalia, who satisfies the gods”', 'Gold, the imperishable flesh of the gods.'],
    ['Throne name', 'Nebkheperure', '“Lord of manifestations is Ra”', 'Taken at accession; introduced by “King of Upper and Lower Egypt” and written in a cartouche.'],
    ['Birth name', 'Tutankhamun heqaiunushema', '“Living image of Amun, ruler of Upper Egyptian Heliopolis”', 'Introduced by “Son of Ra”, in a second cartouche.'],
  ];

  const REGALIA = [
    ['hedjet', 'White Crown', 'Hedjet', 'Tall and bulbous. Associated with Upper (southern) Egypt.'],
    ['deshret', 'Red Crown', 'Deshret', 'Flat-topped with a coil at the front. Associated with Lower (northern) Egypt.'],
    ['pschent', 'Double Crown', 'Sekhemty', '“The two powerful ones”: white and red combined, rule over both lands.'],
    ['khepresh', 'Blue Crown', 'Khepresh', 'A New Kingdom crown often worn in military and ceremonial scenes. Its exact meaning is debated.'],
    ['nemes', 'Nemes headcloth', 'Nemes', 'Striped royal headcloth with lappets, as worn by the Great Sphinx and Tutankhamun’s mask.'],
    ['crook', 'Crook & flail', 'Heqa & nekhakha', 'Shepherd’s crook and flail, held crossed on the chest, linked with Osiris and kingship.'],
  ];

  /* ─── RELIEF HEAD: heightmap sculpted on 2D canvas ─── */
  const TEX = 1024;
  function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h || w; return c; }
  // portable blur: downscale + upscale (works where ctx.filter does not)
  const smallC = {};
  function blurInto(dst, src, factor) {
    const w = Math.max(1, Math.round(src.width / factor)), h = Math.max(1, Math.round(src.height / factor));
    const s = smallC[factor] || (smallC[factor] = mk(w, h));
    const sc = s.getContext('2d'); sc.clearRect(0, 0, w, h); sc.imageSmoothingQuality = 'high'; sc.drawImage(src, 0, 0, w, h);
    const d = dst.getContext('2d'); d.clearRect(0, 0, dst.width, dst.height); d.imageSmoothingQuality = 'high'; d.drawImage(s, 0, 0, dst.width, dst.height);
  }
  // scratch canvases are reused for every layer (no per-layer 1024² allocations)
  let SCR = null, SCB = null;
  function layer(draw, blur, mode, alpha, target) {
    if (!SCR) { SCR = mk(TEX); SCB = mk(TEX); }
    const x = SCR.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, TEX, TEX);
    x.save(); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineCap = 'butt'; x.lineWidth = 1;
    draw(x);
    x.restore();
    const t = target.getContext('2d');
    t.save(); t.globalCompositeOperation = mode || 'lighter'; t.globalAlpha = alpha;
    if (blur) { blurInto(SCB, SCR, blur); t.drawImage(SCB, 0, 0); } else t.drawImage(SCR, 0, 0);
    t.restore();
  }
  // cooperative yielding: building the relief never blocks the main thread for long
  let lastYield = 0;
  const yieldIf = () => { const n = performance.now(); if (n - lastYield < 10) return null; lastYield = n; return new Promise(r => setTimeout(r, 0)); };
  const sym = (x, fn) => { fn(x, 1); x.save(); x.translate(TEX, 0); x.scale(-1, 1); fn(x, -1); x.restore(); };

  function nemesPath(x) {
    x.beginPath();
    x.moveTo(512, 96);
    x.bezierCurveTo(400, 98, 318, 150, 292, 262);
    x.bezierCurveTo(280, 320, 278, 372, 268, 430);
    x.bezierCurveTo(240, 500, 206, 552, 198, 612);
    x.bezierCurveTo(222, 640, 262, 652, 296, 662);
    x.lineTo(300, 960); x.lineTo(398, 960); x.lineTo(402, 690);
    x.lineTo(622, 690); x.lineTo(626, 960); x.lineTo(724, 960); x.lineTo(728, 662);
    x.bezierCurveTo(762, 652, 802, 640, 826, 612);
    x.bezierCurveTo(818, 552, 784, 500, 756, 430);
    x.bezierCurveTo(746, 372, 744, 320, 732, 262);
    x.bezierCurveTo(706, 150, 624, 98, 512, 96);
    x.closePath();
  }
  function facePath(x) {
    x.beginPath();
    x.moveTo(512, 292);
    x.bezierCurveTo(600, 292, 668, 312, 676, 410);
    x.bezierCurveTo(684, 520, 660, 640, 614, 714);
    x.bezierCurveTo(584, 760, 548, 778, 512, 778);
    x.bezierCurveTo(476, 778, 440, 760, 410, 714);
    x.bezierCurveTo(364, 640, 340, 520, 348, 410);
    x.bezierCurveTo(356, 312, 424, 292, 512, 292);
    x.closePath();
  }
  // almond eye geometry (left eye in image space; mirrored for right)
  const EYE = { ix: 492, ox: 380, y: 444 };
  const upperY = t => EYE.y - 26 * Math.sin(Math.PI * Math.pow(t, .85));   // t: 0 inner → 1 outer
  const lowerY = t => EYE.y + 14 * Math.sin(Math.PI * Math.pow(t, 1.1));
  const ex = t => K.lerp(EYE.ix, EYE.ox, t);

  async function buildBase() {
    const H = mk(TEX), M = mk(TEX), A = mk(TEX);
    const h = H.getContext('2d'); h.fillStyle = '#000'; h.fillRect(0, 0, TEX, TEX);
    const m = M.getContext('2d'); m.fillStyle = '#000'; m.fillRect(0, 0, TEX, TEX);
    const clearFaceMat = () => { m.fillStyle = '#000'; facePath(m); m.fill(); m.fillRect(402, 690, 220, 300); };
    // silhouette / alpha
    const a = A.getContext('2d'); a.fillStyle = '#fff'; nemesPath(a); a.fill(); facePath(a); a.fill();
    a.fillRect(402, 690, 220, 300); // neck & chest between lappets
    a.beginPath(); a.ellipse(512, 1010, 330, 120, 0, 0, 6.283); a.fill();
    // nemes body (base height + dome)
    layer(x => { nemesPath(x); x.fill(); }, 4, 'lighter', .42, H); await yieldIf();
    layer(x => { const g = x.createRadialGradient(512, 250, 20, 512, 300, 360); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; nemesPath(x); x.fill(); }, 2, 'lighter', .2, H); await yieldIf();
    // nemes stripes (grooves) + pigment traces in material map
    layer(x => { x.save(); nemesPath(x); x.clip(); for (let y = 120; y < 980; y += 24) { x.fillRect(0, y, TEX, 9); } x.restore(); }, 2, 'lighter', .07, H); await yieldIf();
    layer(x => { x.save(); nemesPath(x); x.clip(); for (let y = 120; y < 980; y += 48) { x.fillRect(0, y, TEX, 22); } x.restore(); }, 2, 'source-over', .25, M); await yieldIf();
    clearFaceMat();
    // neck between the lappets (under the face)
    const hx = H.getContext('2d');
    hx.fillStyle = 'rgb(112,112,112)'; hx.fillRect(402, 690, 220, 300);
    // face: carve the opening then build the convex face
    hx.save(); facePath(hx); hx.clip(); hx.fillStyle = 'rgb(118,118,118)'; hx.fillRect(0, 0, TEX, TEX); hx.restore();
    layer(x => { const g = x.createRadialGradient(512, 500, 30, 512, 520, 330); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.7, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; facePath(x); x.fill(); }, 8, 'lighter', .3, H); await yieldIf();
    // headband
    layer(x => { x.beginPath(); x.moveTo(330, 318); x.bezierCurveTo(400, 278, 624, 278, 694, 318); x.lineTo(690, 338); x.bezierCurveTo(620, 302, 404, 302, 334, 338); x.closePath(); x.fill(); }, 3, 'lighter', .1, H); await yieldIf();
    // ears
    layer(x => sym(x, () => { x.beginPath(); x.ellipse(330, 492, 26, 62, -.12, 0, 6.283); x.fill(); }), 6, 'lighter', .12, H); await yieldIf();
    layer(x => sym(x, () => { x.fillStyle = 'rgb(205,205,205)'; x.beginPath(); x.ellipse(334, 494, 11, 34, -.12, 0, 6.283); x.fill(); }), 4, 'multiply', 1, H); await yieldIf();
    // brow ridge & cosmetic eyebrows
    layer(x => sym(x, () => { x.lineWidth = 34; x.lineCap = 'round'; x.beginPath(); x.moveTo(500, 404); x.bezierCurveTo(470, 380, 412, 378, 360, 404); x.stroke(); }), 10, 'lighter', .1, H); await yieldIf();
    layer(x => sym(x, () => { x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(494, 396); x.bezierCurveTo(466, 372, 404, 370, 352, 400); x.stroke(); }), 2, 'lighter', .06, H); await yieldIf();
    // eye sockets (shadowed depressions)
    layer(x => sym(x, () => { x.fillStyle = 'rgb(205,205,205)'; x.beginPath(); x.ellipse(438, 448, 70, 34, -.04, 0, 6.283); x.fill(); }), 10, 'multiply', 1, H); await yieldIf();
    // cheekbones & cheeks
    layer(x => sym(x, () => { const g = x.createRadialGradient(420, 560, 4, 420, 560, 90); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(300, 440, 260, 260); }), 4, 'lighter', .11, H); await yieldIf();
    // nose: bridge ridge → tip → alae
    layer(x => { x.beginPath(); x.moveTo(500, 420); x.bezierCurveTo(498, 500, 484, 560, 476, 606); x.bezierCurveTo(486, 628, 538, 628, 548, 606); x.bezierCurveTo(540, 560, 526, 500, 524, 420); x.closePath(); x.fill(); }, 6, 'lighter', .16, H); await yieldIf();
    layer(x => { x.beginPath(); x.ellipse(512, 598, 34, 26, 0, 0, 6.283); x.fill(); }, 8, 'lighter', .08, H); await yieldIf();
    layer(x => sym(x, () => { x.beginPath(); x.ellipse(482, 608, 20, 16, .3, 0, 6.283); x.fill(); }), 6, 'lighter', .07, H); await yieldIf();
    layer(x => sym(x, () => { x.fillStyle = 'rgb(150,150,150)'; x.beginPath(); x.ellipse(494, 618, 8, 4, .2, 0, 6.283); x.fill(); }), 2, 'multiply', 1, H); await yieldIf();
    // nasolabial softness & philtrum
    layer(x => { x.fillStyle = 'rgb(225,225,225)'; x.fillRect(506, 628, 12, 28); }, 3, 'multiply', 1, H); await yieldIf();
    // lips
    layer(x => { x.beginPath(); x.moveTo(450, 668); x.bezierCurveTo(476, 650, 500, 650, 512, 658); x.bezierCurveTo(524, 650, 548, 650, 574, 668); x.bezierCurveTo(548, 672, 476, 672, 450, 668); x.fill(); }, 3, 'lighter', .1, H); await yieldIf();
    layer(x => { x.beginPath(); x.moveTo(456, 672); x.bezierCurveTo(480, 702, 544, 702, 568, 672); x.bezierCurveTo(540, 678, 484, 678, 456, 672); x.fill(); }, 4, 'lighter', .12, H); await yieldIf();
    layer(x => { x.fillStyle = 'rgb(140,140,140)'; x.lineWidth = 3; x.strokeStyle = 'rgb(140,140,140)'; x.beginPath(); x.moveTo(452, 670); x.bezierCurveTo(480, 676, 544, 676, 572, 670); x.stroke(); }, 1, 'multiply', 1, H); await yieldIf();
    layer(x => sym(x, () => { x.fillStyle = 'rgb(170,170,170)'; x.beginPath(); x.arc(452, 671, 6, 0, 6.283); x.fill(); }), 3, 'multiply', 1, H); await yieldIf();
    // chin
    layer(x => { x.beginPath(); x.ellipse(512, 738, 48, 30, 0, 0, 6.283); x.fill(); }, 8, 'lighter', .07, H); await yieldIf();
    // jaw shadow
    layer(x => { x.fillStyle = 'rgb(150,150,150)'; x.beginPath(); x.ellipse(512, 792, 120, 36, 0, 0, 6.283); x.fill(); }, 8, 'multiply', 1, H); await yieldIf();
    // false beard with plaits
    const beard = x => { x.beginPath(); x.moveTo(482, 760); x.lineTo(542, 760); x.lineTo(536, 900); x.quadraticCurveTo(512, 912, 488, 900); x.closePath(); };
    layer(x => { beard(x); x.fill(); }, 2, 'lighter', .32, H); await yieldIf();
    layer(x => { x.save(); beard(x); x.clip(); x.fillStyle = 'rgb(200,200,200)'; for (let y = 772; y < 910; y += 15) x.fillRect(470, y, 90, 4); x.restore(); }, 1, 'multiply', 1, H); await yieldIf();
    // broad collar bands across chest
    layer(x => { x.beginPath(); x.ellipse(512, 1010, 330, 120, 0, 0, 6.283); x.fill(); }, 6, 'lighter', .32, H); await yieldIf();
    layer(x => { x.save(); x.beginPath(); x.ellipse(512, 1010, 330, 120, 0, 0, 6.283); x.clip(); x.lineWidth = 5; x.strokeStyle = 'rgb(200,200,200)'; for (let r = 150; r < 330; r += 26) { x.beginPath(); x.ellipse(512, 900, r, r * .5, 0, .15 * Math.PI, .85 * Math.PI); x.stroke(); } x.restore(); }, 1, 'multiply', 1, H); await yieldIf();
    // uraeus (gold) on the brow
    const ura = x => { x.beginPath(); x.moveTo(512, 236); x.bezierCurveTo(540, 248, 540, 290, 528, 312); x.lineTo(496, 312); x.bezierCurveTo(484, 290, 484, 248, 512, 236); x.fill(); x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(512, 236); x.bezierCurveTo(500, 190, 540, 160, 512, 120); x.stroke(); };
    layer(ura, 2, 'lighter', .3, H); await yieldIf();
    layer(x => { x.fillStyle = 'rgb(128,128,128)'; x.strokeStyle = 'rgb(128,128,128)'; ura(x); }, 1, 'source-over', 1, M); await yieldIf();
    return { H, M, A };
  }

  // eyes are re-sculpted each frame while opening
  function drawEyes(H, M, open) {
    const h = H.getContext('2d'), m = M.getContext('2d');
    const N = 40;
    sym(h, () => {
      // eyeball / closed lid base inside almond
      const lidLine = t => K.lerp(lowerY(t) - 2, upperY(t) + 4, open);
      // lid skin (above lid line): convex
      h.save();
      h.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; h.lineTo(ex(t), upperY(t)); } for (let i = N; i >= 0; i--) { const t = i / N; h.lineTo(ex(t), lowerY(t)); } h.closePath(); h.clip();
      h.fillStyle = 'rgb(176,176,176)'; h.fillRect(360, 400, 150, 80);
      // eyeball surface (visible below the retracting lid)
      h.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; h.lineTo(ex(t), lidLine(t)); } for (let i = N; i >= 0; i--) { const t = i / N; h.lineTo(ex(t), lowerY(t) + 2); } h.closePath();
      h.fillStyle = 'rgb(150,150,150)'; h.fill();
      // iris (slightly domed)
      if (open > .02) { h.fillStyle = 'rgb(160,160,160)'; h.beginPath(); h.arc(440, 444, 17, 0, 6.283); h.fill(); }
      // lid edge groove
      h.strokeStyle = 'rgb(118,118,118)'; h.lineWidth = 3; h.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; h.lineTo(ex(t), lidLine(t)); } h.stroke();
      // closed-lid crease
      h.strokeStyle = 'rgba(140,140,140,' + (1 - open) * .6 + ')'; h.lineWidth = 2; h.beginPath(); for (let i = 4; i <= N - 4; i++) { const t = i / N; h.lineTo(ex(t), upperY(t) + 7); } h.stroke();
      h.restore();
      // cosmetic line (raised band) along upper lid extending to the temple
      h.strokeStyle = 'rgb(186,186,186)'; h.lineWidth = 6; h.lineCap = 'round';
      h.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; h.lineTo(ex(t), upperY(t) - 2); } h.lineTo(344, EYE.y - 10); h.stroke();
      h.lineWidth = 4; h.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; h.lineTo(ex(t), lowerY(t) + 3); } h.lineTo(350, EYE.y - 4); h.stroke();
    });
    sym(m, () => {
      m.save();
      m.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; m.lineTo(ex(t), upperY(t)); } for (let i = N; i >= 0; i--) { const t = i / N; m.lineTo(ex(t), lowerY(t)); } m.closePath(); m.clip();
      m.fillStyle = '#000'; m.fillRect(360, 400, 150, 80);
      const lidLine = t => K.lerp(lowerY(t) - 2, upperY(t) + 4, open);
      m.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; m.lineTo(ex(t), lidLine(t)); } for (let i = N; i >= 0; i--) { const t = i / N; m.lineTo(ex(t), lowerY(t) + 2); } m.closePath();
      m.fillStyle = 'rgb(191,191,191)'; m.fill();       // calcite white
      m.save(); m.clip(); m.fillStyle = '#fff'; m.beginPath(); m.arc(440, 444, 17, 0, 6.283); m.fill(); m.restore(); // obsidian iris
      m.restore();
      // painted kohl on cosmetic lines
      m.strokeStyle = 'rgb(92,92,92)'; m.lineWidth = 5; m.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; m.lineTo(ex(t), upperY(t) - 2); } m.lineTo(344, EYE.y - 10); m.stroke();
    });
  }



  // only the eye band changes while the eyes open: re-sculpt and upload that region alone
  const ER = { x: 336, y: 392, w: 352, h: 96 };
  let eyeH = null, eyeM = null, eyeOut = null;
  function composeEyes(base, open) {
    if (!eyeH) { eyeH = mk(ER.w, ER.h); eyeM = mk(ER.w, ER.h); }
    const h = eyeH.getContext('2d'), m = eyeM.getContext('2d');
    for (const [c, src] of [[h, base.H], [m, base.M]]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.drawImage(src, -ER.x, -ER.y); c.setTransform(1, 0, 0, 1, -ER.x, -ER.y); }
    drawEyes(eyeH, eyeM, open);
    h.setTransform(1, 0, 0, 1, 0, 0); m.setTransform(1, 0, 0, 1, 0, 0);
    return [eyeH, eyeM];
  }
  // baked tileable stone noise (replaces per-pixel fbm in the shader)
  function noiseTexture() {
    const N = 256, out = mk(N), ox = out.getContext('2d'), img = ox.createImageData(N, N), d = img.data;
    const chan = (cells, seed) => {
      const c = mk(N), x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      let r = seed;
      const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
      cells.forEach(([n, al]) => { const t = mk(n), tx = t.getContext('2d'), ti = tx.createImageData(n, n); for (let k = 0; k < ti.data.length; k += 4) { const v = rnd() * 255; ti.data[k] = ti.data[k + 1] = ti.data[k + 2] = v; ti.data[k + 3] = 255; } tx.putImageData(ti, 0, 0); x.globalAlpha = al; x.drawImage(t, 0, 0, N, N); });
      return x.getImageData(0, 0, N, N).data;
    };
    const R = chan([[8, 1], [16, .5], [32, .25], [64, .14]], 11), G = chan([[8, 1], [16, .5], [32, .25], [64, .14]], 29), Bc = chan([[64, 1]], 47), A = chan([[8, 1], [16, .45], [32, .2]], 83);
    for (let i = 0; i < d.length; i += 4) { d[i] = R[i]; d[i + 1] = G[i]; d[i + 2] = Bc[i]; d[i + 3] = A[i]; }
    ox.putImageData(img, 0, 0);
    return out;
  }

  const FACE_FRAG = `
uniform vec2 uRes; uniform sampler2D uTexH; uniform sampler2D uTexM; uniform sampler2D uTexA; uniform sampler2D uNoise; uniform float uTime,uDay,uSweep,uTorchL,uTorchR,uGlint,uMx,uMy,uAspect;
varying vec2 vUv;
float H(vec2 uv){return texture2D(uTexH,uv).r;}
void main(){
  vec2 uv=vUv;
  // fit square texture into canvas (contain), keep aspect
  vec2 c=uv-.5; if(uAspect>1.) c.x*=uAspect; else c.y/=uAspect; uv=c+.5;
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.){gl_FragColor=vec4(0.);return;}
  float h0=H(uv);
  uv+=vec2(uMx,uMy)*h0*.012;            // parallax
  float a=texture2D(uTexA,uv).r; if(a<.01){gl_FragColor=vec4(0.);return;}
  vec4 t=vec4(texture2D(uTexH,uv).r,texture2D(uTexM,uv).r,0.,a);
  float e=1./1024.;
  float hl=H(uv-vec2(e,0.)),hr=H(uv+vec2(e,0.)),hd=H(uv-vec2(0.,e)),hu=H(uv+vec2(0.,e));
  vec4 nA=texture2D(uNoise,uv*11.), nB=texture2D(uNoise,uv*32.+.37);
  float stone=nA.r*.5+nB.g*.5;
  vec3 N=normalize(vec3((hl-hr)*11.+(stone-.5)*.07,(hd-hu)*11.+(nB.r-.5)*.07,1.));
  float blurH=texture2D(uTexH,uv,4.).r;
  float cav=clamp((t.r-blurH)*4.+.5,0.,1.);
  float mat=t.g;
  // albedo: weathered sandstone with traces of pigment, gold uraeus, inlaid eyes
  vec3 alb=mix(vec3(.58,.45,.33),vec3(.7,.56,.41),stone);
  alb*=.88+.24*texture2D(uNoise,uv*9.4).b;
  float pig=smoothstep(.18,.22,mat)*(1.-smoothstep(.28,.32,mat));
  float kohl=smoothstep(.31,.34,mat)*(1.-smoothstep(.39,.42,mat));
  alb=mix(alb,vec3(.34,.38,.44),pig*.35*nA.a);
  float gold=smoothstep(.45,.5,mat)*(1.-smoothstep(.55,.6,mat));
  alb=mix(alb,vec3(.86,.64,.28),gold);
  alb=mix(alb,vec3(.07,.06,.06),kohl*.85);
  float white=smoothstep(.7,.75,mat)*(1.-smoothstep(.9,.95,mat));
  float iris=smoothstep(.95,1.,mat);
  alb=mix(alb,vec3(.86,.83,.74),white); alb=mix(alb,vec3(.025,.022,.03),iris);
  float spec=.12+gold*.9+white*.6+iris*1.6;
  float shin=mix(14.,90.,max(max(gold,white),iris));
  vec3 P=vec3(uv,t.r*.12);
  vec3 V=vec3(0.,0.,1.);
  vec3 col=vec3(0.);
  // key light: slow sweep across the face (torch carried by a priest / sunbeam)
  vec3 Lp=mix(vec3(-.25+uSweep*1.5,.78,.55),vec3(.15+uSweep*.7,1.25,.75),uDay);
  vec3 L=normalize(Lp-P); float dist=length(Lp-P);
  vec3 kc=mix(vec3(1.,.66,.36),vec3(1.,.93,.8),uDay)*mix(1.3,2.3,uDay)/(1.+dist*dist*mix(1.4,.45,uDay));
  float nd=max(dot(N,L),0.); vec3 Hh=normalize(L+V);
  col+=alb*kc*nd+kc*spec*pow(max(dot(N,Hh),0.),shin);
  // torches left & right (flicker)
  vec3 Lt=vec3(-.35,.42,.35); vec3 Lt2=vec3(1.35,.42,.35);
  float d1=length(Lt-P),d2=length(Lt2-P);
  vec3 tc=vec3(1.,.55,.22);
  vec3 L1=normalize(Lt-P),L2=normalize(Lt2-P);
  col+=alb*tc*max(dot(N,L1),0.)*uTorchL*.9/(1.+d1*d1*2.2)*(1.-uDay*.6);
  col+=alb*tc*max(dot(N,L2),0.)*uTorchR*.9/(1.+d2*d2*2.2)*(1.-uDay*.6);
  col+=tc*spec*.5*(pow(max(dot(N,normalize(L1+V)),0.),shin)*uTorchL+pow(max(dot(N,normalize(L2+V)),0.),shin)*uTorchR)*(1.-uDay*.6);
  // cool moon / sky fill from above
  vec3 Lf=normalize(vec3(.1,.9,.6));
  col+=alb*mix(vec3(.16,.21,.34),vec3(.62,.56,.5),uDay)*(max(dot(N,Lf),0.)*.7+mix(.12,.3,uDay));
  // eye glint (inlaid obsidian catching light)
  col+=vec3(1.,.93,.8)*iris*uGlint*pow(max(dot(N,normalize(normalize(vec3(.5,.9,1.)-P)+V)),0.),160.)*3.;
  col*=mix(.55,1.,cav);
  // fade bust into darkness at the base
  float fade=smoothstep(.0,.22,uv.y);
  col*=mix(.25,1.,fade);
  col=col/(1.+col*.35);
  gl_FragColor=vec4(pow(col,vec3(.95)),a*mix(0.,1.,smoothstep(.0,.12,uv.y)));
}`;

  /* ─── RULER WORLDS (SVG environments, viewBox 1600×900) ─── */
  const sky = id => `<defs><linearGradient id="sk-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sk0"/><stop offset=".62" class="sk1"/><stop offset="1" class="sk2"/></linearGradient>
    <radialGradient id="sun-${id}" cx=".5" cy=".5" r=".5"><stop offset="0" class="sun0"/><stop offset="1" class="sun1"/></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#sk-${id})"/><circle cx="1220" cy="230" r="220" fill="url(#sun-${id})"/><circle cx="1220" cy="230" r="34" class="orb"/>`;
  const ground = (y, extra) => `<path d="M0 ${y} Q400 ${y - 14} 800 ${y} T1600 ${y} V900 H0Z" class="gr"/>${extra || ''}`;
  const ENVS = {
    saqqara: () => `${sky('sq')}<path d="M0 640 Q300 600 700 630 T1600 610 V900 H0Z" class="far"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${430 + i * 52}" y="${640 - (i + 1) * 62}" width="${740 - i * 104}" height="64" class="mon${i % 2 ? ' mon-b' : ''}"/>`).join('')}
      ${ground(680)}<rect x="120" y="610" width="1360" height="70" class="mon2"/>${Array.from({ length: 34 }, (_, i) => `<rect x="${128 + i * 40}" y="618" width="14" height="62" class="cut"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${140 + i * 180}" y="598" width="30" height="82" class="mon2"/>`).join('')}`,
    giza: () => `${sky('gz')}<path d="M0 650 Q500 620 900 640 T1600 630 V900 H0Z" class="far"/>
      <polygon points="1050,660 1260,430 1470,660" class="mon mon-far"/><polygon points="1260,430 1470,660 1300,660" class="shade"/>
      <polygon points="300,680 760,170 1220,680" class="casing"/><polygon points="760,170 1220,680 860,680" class="casing-shade"/>
      ${[0, 1, 2].map(i => `<polygon points="${330 + i * 80},700 ${370 + i * 80},640 ${410 + i * 80},700" class="mon"/>`).join('')}${ground(700)}`,
    deir: () => `${sky('db')}<path d="M0 520 C120 260 380 170 800 160 C1220 170 1480 260 1600 520 V900 H0Z" class="cliff"/>
      <path d="M0 520 C160 330 420 260 800 250 C1180 260 1440 330 1600 520Z" class="cliff-hi"/>
      ${[[420, 600, 760, 52], [520, 548, 560, 46], [600, 506, 400, 38]].map(([x, y, w, hh]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" class="mon2"/>${Array.from({ length: Math.floor(w / 26) }, (_, i) => `<rect x="${x + 8 + i * 26}" y="${y + 8}" width="12" height="${hh - 12}" class="cut"/>`).join('')}`).join('')}
      <polygon points="760,700 790,600 810,600 840,700" class="mon2"/><polygon points="770,600 790,548 810,548 830,600" class="mon2"/>${ground(700)}`,
    karnak: () => `${sky('kn')}<path d="M0 640 Q500 610 900 630 T1600 615 V900 H0Z" class="far"/>
      <polygon points="250,660 300,380 560,380 610,660" class="mon"/><polygon points="660,660 710,380 970,380 1020,660" class="mon"/><rect x="560" y="470" width="100" height="190" class="cut"/>
      <polygon points="1100,660 1112,190 1124,160 1136,190 1148,660" class="mon obel"/><polygon points="1200,660 1210,260 1220,236 1230,260 1240,660" class="mon obel"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${1290 + i * 48}" y="460" width="30" height="200" class="mon2"/><rect x="${1282 + i * 48}" y="446" width="46" height="18" class="mon2"/>`).join('')}
      ${ground(680)}<rect x="0" y="760" width="1600" height="140" class="water"/><polygon points="1100,760 1112,900 1136,900 1148,760" class="refl"/>`,
    amarna: () => `${sky('am')}<path d="M0 600 Q300 540 600 570 Q900 590 1200 545 Q1450 520 1600 560 V900 H0Z" class="cliff"/>
      <g class="aten"><circle cx="800" cy="250" r="90" class="aten-disc"/>${Array.from({ length: 15 }, (_, i) => { const a = (-80 + i * 11.4) * Math.PI / 180, x1 = 800 + Math.sin(a) * 96, y1 = 250 + Math.cos(a) * 96, x2 = 800 + Math.sin(a) * 430, y2 = 250 + Math.cos(a) * 430; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ray"/><ellipse cx="${x2}" cy="${y2}" rx="9" ry="6" class="hand" transform="rotate(${-a * 180 / Math.PI} ${x2} ${y2})"/>${i % 4 === 1 ? `<text x="${x2}" y="${y2 + 22}" class="ankh" text-anchor="middle">&#x132F9;</text>` : ''}`; }).join('')}</g>
      ${ground(690)}${Array.from({ length: 11 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<rect x="${430 + r * 70 + c * 6}" y="${700 + c * 34}" width="34" height="14" class="mon2"/>`).join('')).join('')}`,
    tomb: () => `<rect width="1600" height="900" class="tomb-wall"/><rect y="0" width="1600" height="140" class="tomb-ceil"/>
      ${Array.from({ length: 9 }, (_, i) => `<g class="tomb-fig" transform="translate(${140 + i * 160} 330)"><circle cx="30" cy="0" r="22"/><rect x="12" y="24" width="36" height="120" rx="8"/><rect x="18" y="140" width="10" height="90"/><rect x="34" y="140" width="10" height="90"/></g>`).join('')}
      <rect x="0" y="600" width="1600" height="12" class="tomb-band"/><rect x="0" y="720" width="1600" height="180" class="tomb-floor"/>
      <rect x="520" y="420" width="560" height="320" class="shrine"/><rect x="540" y="440" width="520" height="280" class="shrine-in"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${560 + i * 50}" y="460" width="18" height="240" class="shrine-glyph"/>`).join('')}`,
    abusimbel: () => `${sky('as')}<path d="M0 200 Q400 160 800 170 T1600 210 V780 H0Z" class="cliff"/>
      <rect x="300" y="250" width="1000" height="520" class="mon2"/>
      ${[0, 1, 2, 3].map(i => { const x = 350 + i * 250 + (i > 1 ? 60 : 0); return `<g class="colossus"><rect x="${x}" y="420" width="150" height="250" rx="10"/><rect x="${x + 30}" y="300" width="90" height="130" rx="30"/><polygon points="${x + 20},330 ${x + 75},270 ${x + 130},330"/><rect x="${x + 10}" y="660" width="130" height="90"/></g>`; }).join('')}
      <rect x="770" y="520" width="60" height="230" class="cut"/>${ground(770)}<rect x="0" y="800" width="1600" height="100" class="water"/>`,
    alexandria: () => `${sky('al')}<rect x="0" y="640" width="1600" height="260" class="water"/>
      <rect x="1080" y="300" width="90" height="340" class="mon"/><polygon points="1090,300 1100,180 1150,180 1160,300" class="mon"/><rect x="1105" y="120" width="40" height="60" class="mon"/><circle cx="1125" cy="108" r="14" class="fire"/>
      <rect x="1040" y="620" width="170" height="30" class="mon2"/>
      <polygon points="120,640 160,420 360,420 400,640" class="mon"/>
      <rect x="460" y="610" width="420" height="30" class="mon2"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${474 + i * 52}" y="470" width="16" height="140" class="mon2"/>`).join('')}<polygon points="460,470 670,410 880,470" class="mon2"/>
      ${[[1380, 700], [300, 760]].map(([x, y]) => `<g class="ship"><path d="M${x - 70} ${y} Q${x} ${y + 26} ${x + 70} ${y}Z"/><rect x="${x - 2}" y="${y - 110}" width="4" height="110"/><rect x="${x - 36}" y="${y - 104}" width="72" height="64" class="sail"/></g>`).join('')}
      <polygon points="1100,640 1125,900 1150,640" class="refl"/>`,
  };

  /* ─── MARKUP ─── */
  function template() {
    const glyphCols = Array.from({ length: 14 }, (_, i) => `<span style="--i:${i}">${['&#x131F3;&#x1309D;&#x132F9;&#x133CF;&#x13216;&#x1316D;', '&#x1339F;&#x131FE;&#x131FE;&#x132B9;&#x13124;', '&#x132F9;&#x132BD;&#x13300;&#x133D9;&#x13193;', '&#x1316D;&#x131F3;&#x131CB;&#x133E0;&#x13216;', '&#x13080;&#x131F3;&#x131FC;&#x13153;&#x1308B;'][i % 5]}</span>`).join('');
    const axisMin = -2700, axisMax = 0, pos = y => ((y - axisMin) / (axisMax - axisMin)) * 100;
    const ticks = [-2700, -2500, -2000, -1500, -1000, -500, -30].map(y => `<span class="ph-axis__tick" style="left:${pos(y)}%">${Math.abs(y)}</span>`).join('');
    return `
    <section class="k-hero ph-hero" aria-labelledby="ph-title">
      <div class="ph-wall k-layer"><div class="ph-wallglyphs" aria-hidden="true">${glyphCols}</div></div>
      <div class="ph-beam k-layer" aria-hidden="true"></div>
      <div class="ph-torchglow ph-torchglow--l k-layer" aria-hidden="true"></div>
      <div class="ph-torchglow ph-torchglow--r k-layer" aria-hidden="true"></div>
      <div class="ph-cols ph-cols--mid" aria-hidden="true">${colSVG('l')}${colSVG('r')}</div>
      <div class="ph-face" aria-hidden="true"><canvas class="ph-face__gl"></canvas><div class="ph-face__fallback">${K.img('younger-memnon', { eager: true, sizes: '60vw' })}</div></div>
      <div class="ph-torch ph-torch--l" aria-hidden="true"><span class="ph-flame"></span><span class="ph-bracket"></span></div>
      <div class="ph-torch ph-torch--r" aria-hidden="true"><span class="ph-flame"></span><span class="ph-bracket"></span></div>
      <canvas class="ph-dust k-layer" aria-hidden="true"></canvas>
      <div class="ph-cols ph-cols--fg" aria-hidden="true">${colSVG('fl')}${colSVG('fr')}</div>
      <div class="k-vignette"></div>
      <div class="ph-hero__text">
        <p class="k-eyebrow" data-reveal>The Royal Archive</p>
        <h1 class="k-display" id="ph-title" data-reveal style="--d:.15s">The Kings of<br>the Two Lands</h1>
        <p class="k-lede" data-reveal style="--d:.3s">Some 170 rulers over three thousand years, each the living Horus and the son of Ra. Enter the chamber. The stone is watching.</p>
        <a class="k-btn" href="#ph-gallery" data-reveal style="--d:.45s" data-scroll>Enter the royal gallery <span aria-hidden="true">↓</span></a>
      </div>
      <p class="ph-caption" aria-hidden="true">A sculpted reconstruction in the style of a New Kingdom colossus, with inlaid calcite and obsidian eyes</p>
    </section>

    <section class="ph-gallery" id="ph-gallery" aria-labelledby="pg-title">
      <div class="ph-envs" aria-hidden="true">${R.map(r => `<svg class="ph-env ph-env--${r.env}" data-env="${r.env}" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${ENVS[r.env]()}</svg>`).join('')}<div class="ph-envs__shade"></div><canvas class="ph-envdust k-layer"></canvas></div>
      <div class="ph-gallery__head">
        <p class="k-eyebrow">The royal gallery</p>
        <h2 class="k-h2" id="pg-title">Eight rulers, three thousand years apart</h2>
      </div>
      <div class="ph-stagewrap">
        <figure class="ph-bust" aria-live="polite"><div class="ph-bust__frame"><div class="ph-bust__img"></div><span class="ph-bust__glare"></span></div><figcaption class="ph-bust__cap"></figcaption></figure>
        <article class="ph-dossier" aria-live="polite"></article>
      </div>
      <div class="ph-axis" role="tablist" aria-label="Choose a ruler">
        <div class="ph-axis__line">${ticks}</div>
        ${R.map((r, i) => `<button class="ph-axis__ruler" role="tab" id="pr-${r.id}" aria-controls="ph-gallery" data-i="${i}" style="left:${pos((r.reign[0] + r.reign[1]) / 2)}%;--lane:${[0, 1, 0, 1, 2, 3, 0, 0][i]}"><span class="ph-axis__stem"></span><span class="ph-axis__dot"></span><span class="ph-axis__name">${K.esc(r.name)}</span></button>`).join('')}
        <p class="ph-axis__gap">Khufu → Hatshepsut: about 1,100 years. Ramesses II → Cleopatra VII: about 1,160 years. Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.</p>
      </div>
    </section>

    <section class="k-section ph-titulary" aria-labelledby="pt-title">
      <div class="k-wrap">
        <p class="k-eyebrow" data-reveal>Royal legacy</p>
        <h2 class="k-h2" id="pt-title" data-reveal>Five names, one king</h2>
        <p class="k-body" data-reveal>From the Middle Kingdom onward a king took a five-part titulary on accession. Each name made a statement about his reign. Here is the full titulary of Tutankhamun as written on his monuments. The word <em>pharaoh</em> comes from <em>per-aa</em>, “great house” (the palace). It was used for the king himself only from the mid-18th Dynasty.</p>
        <ol class="ph-names">${TITULARY.map(([k, tr, en, n], i) => `<li data-reveal style="--d:${i * .08}s"><span class="ph-names__k">${K.esc(k)}</span><span class="ph-names__tr">${K.esc(tr)}</span><span class="ph-names__en">${K.esc(en)}</span><span class="ph-names__n">${K.esc(n)}</span></li>`).join('')}</ol>
      </div>
    </section>

    <section class="k-section ph-regalia" aria-labelledby="prg-title">
      <div class="k-wrap ph-regalia__grid">
        <div>
          <p class="k-eyebrow" data-reveal>Symbols of office</p>
          <h2 class="k-h2" id="prg-title" data-reveal>Crowns & regalia</h2>
          <div class="ph-reg__list" role="tablist" aria-label="Regalia">${REGALIA.map((g, i) => `<button role="tab" class="ph-reg__btn" data-i="${i}" aria-selected="${i === 0}">${K.esc(g[1])}</button>`).join('')}</div>
        </div>
        <div class="ph-reg__view" data-reveal><svg viewBox="0 0 300 300" class="ph-reg__svg" aria-hidden="true"></svg><div class="ph-reg__txt" aria-live="polite"></div></div>
      </div>
    </section>

    <section class="k-section ph-dyn" aria-labelledby="pd-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>The dynasties</p>
        <h2 class="k-h2" id="pd-title" data-reveal>Thirty-one dynasties and the Ptolemies</h2>
        <p class="k-body" data-reveal>The priest Manetho grouped Egypt’s kings into “dynasties” in the 3rd century BCE. Not every dynasty was one family, and some ruled at the same time in different parts of the country.</p>
        <div class="ph-dyn__grid">${DYN.map(([per, rows], i) => `<div class="ph-dyn__col" data-reveal style="--d:${(i % 3) * .08}s"><h3 class="k-h3">${K.esc(per)}</h3><ul>${rows.map(([n, d, c, k]) => `<li><b>${K.esc(n)}</b><span class="d">${K.esc(d)} BCE</span><span class="c">${K.esc(c)}</span><span class="k">${K.esc(k)}</span></li>`).join('')}</ul></div>`).join('')}</div>
      </div>
    </section>
    ${K.sources([
      { t: 'The Oxford History of Ancient Egypt, ed. Ian Shaw (2000)', d: 'reign dates' },
      { t: 'The Met: Seated Statue of Hatshepsut (29.3.2)', url: 'https://www.metmuseum.org/art/collection/search/544450' },
      { t: 'British Museum: Colossal bust of Ramesses II (EA19)', url: 'https://www.britishmuseum.org/collection/object/Y_EA19' },
      { t: 'P. Tallet, Les papyrus de la mer Rouge I (2017)', d: 'Wadi al-Jarf papyri, reign of Khufu' },
      { t: 'Plutarch, Life of Antony 27 & 86', d: 'Cleopatra’s languages; uncertainty about her death' },
      { t: 'T. Wilkinson, The Rise and Fall of Ancient Egypt (2010)' },
      { t: 'R. Leprohon, The Great Name: Ancient Egyptian Royal Titulary (2013)', d: 'Tutankhamun’s titulary' },
    ])}
    ${K.footer('pyramid-secrets', 'gallery')}`;
  }
  function colSVG(side) {
    return `<svg class="ph-col ph-col--${side}" viewBox="0 0 200 1000" preserveAspectRatio="none"><defs><linearGradient id="cg-${side}" x1="0" x2="1"><stop offset="0" class="cg0"/><stop offset=".45" class="cg1"/><stop offset="1" class="cg2"/></linearGradient></defs>
      <path d="M30 1000 V170 Q20 120 0 90 H200 Q180 120 170 170 V1000Z" fill="url(#cg-${side})"/>
      <rect x="-10" y="40" width="220" height="52" fill="url(#cg-${side})"/>
      ${Array.from({ length: 5 }, (_, i) => `<rect x="30" y="${260 + i * 22}" width="140" height="3" class="cband"/>`).join('')}
      ${Array.from({ length: 6 }, (_, i) => `<path d="M${46 + i * 24} 300 V1000" class="cline"/>`).join('')}
      <text x="100" y="520" class="cglyph" text-anchor="middle">&#x132F9;</text><text x="100" y="600" class="cglyph" text-anchor="middle">&#x131F3;</text><text x="100" y="680" class="cglyph" text-anchor="middle">&#x132BD;</text></svg>`;
  }
  function crownSVG(id) {
    const g = 'class="rg"';
    const S = {
      hedjet: `<path ${g} d="M110 250 Q100 170 120 110 Q150 40 180 110 Q200 170 190 250Z"/><circle ${g} cx="150" cy="54" r="12"/>`,
      deshret: `<path ${g} d="M90 250 V130 H150 V80 H200 V250Z"/><path class="rg-l" d="M150 130 Q130 90 170 70 Q200 60 196 40" fill="none"/>`,
      pschent: `<path ${g} d="M80 250 V140 H120 V90 H220 V250Z"/><path ${g} d="M130 140 Q124 80 140 50 Q160 10 176 50 Q190 80 184 140Z" class="rg rg2"/>`,
      khepresh: `<path ${g} d="M95 250 Q80 160 120 110 Q150 70 190 100 Q230 140 210 250Z"/>${Array.from({ length: 18 }, (_, i) => `<circle class="rg-dot" cx="${110 + (i % 6) * 18}" cy="${150 + Math.floor(i / 6) * 30}" r="3"/>`).join('')}`,
      nemes: `<path ${g} d="M150 50 Q90 52 80 120 L66 190 Q60 230 96 236 V290 H124 V180 H176 V290 H204 V236 Q240 230 234 190 L220 120 Q210 52 150 50Z"/>${Array.from({ length: 9 }, (_, i) => `<line class="rg-l" x1="70" x2="230" y1="${80 + i * 22}" y2="${80 + i * 22}"/>`).join('')}`,
      crook: `<path class="rg-l rg-thick" d="M110 270 V90 Q110 50 140 50 Q170 50 170 80"/><path class="rg-l rg-thick" d="M190 270 V80"/>${[0, 1, 2].map(i => `<path class="rg-l" d="M190 80 Q${206 + i * 10} ${110 + i * 8} ${200 + i * 14} ${150 + i * 10}"/>`).join('')}`,
    };
    return S[id];
  }

  /* ─── BEHAVIOUR ─── */
  let el, gl = null, glTask = null, dust = null, dust2 = null, faceVisible = true, unvis = [];
  let base = null, tex = null, texH = null, texM = null;
  const anim = { open: 0, openT: 0, sweep: 0, start: 0, phase: 'idle', glint: 0, day: 0, mx: 0, my: 0, mxT: 0, myT: 0 };
  let current = -1;

  function mount(root) {
    el = root;
    el.innerHTML = template();
    initFace();
    dust = K.dust(K.$('.ph-dust', el), { count: 80, rise: .05, drift: .08, warm: false, nightColor: '255,214,160', dayColor: '255,236,200' });
    dust2 = K.dust(K.$('.ph-envdust', el), { count: 40, rise: .08, drift: .2 });
    K.$$('[data-scroll]', el).forEach(a => a.addEventListener('click', e => { e.preventDefault(); K.$('#ph-gallery', el).scrollIntoView({ behavior: K.env.reduced ? 'auto' : 'smooth' }); }));
    // gallery
    K.$$('.ph-axis__ruler', el).forEach(b => b.addEventListener('click', () => select(+b.dataset.i)));
    K.$('.ph-axis', el).addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (current + (e.key === 'ArrowRight' ? 1 : -1) + R.length) % R.length; select(n); K.$(`#pr-${R[n].id}`, el).focus(); }
    });
    K.tilt(K.$('.ph-bust__frame', el), 10);
    select(5);
    // regalia
    const regSel = i => {
      K.$$('.ph-reg__btn', el).forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
      const g = REGALIA[i];
      K.$('.ph-reg__svg', el).innerHTML = crownSVG(g[0]);
      K.$('.ph-reg__txt', el).innerHTML = `<p class="k-eyebrow">${K.esc(g[2])}</p><h3 class="k-h3">${K.esc(g[1])}</h3><p class="k-body">${K.esc(g[3])}</p>`;
    };
    K.$$('.ph-reg__btn', el).forEach(b => b.addEventListener('click', () => regSel(+b.dataset.i)));
    regSel(0);
    if (!K.env.touch) window.addEventListener('pointermove', e => { anim.mxT = (e.clientX / innerWidth - .5) * 2; anim.myT = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  }

  function select(i) {
    if (i === current) return;
    current = i;
    const r = R[i];
    K.$$('.ph-axis__ruler', el).forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; });
    K.$$('.ph-env', el).forEach(s => s.classList.toggle('is-on', s.dataset.env === r.env));
    const g = K.$('.ph-gallery', el); g.dataset.env = r.env;
    const bust = K.$('.ph-bust', el); bust.classList.remove('is-in'); void bust.offsetWidth; bust.classList.add('is-in');
    K.$('.ph-bust__img', el).innerHTML = K.img(r.img, { sizes: '(max-width:900px) 80vw, 34vw', alt: `${r.name}: ${K.media(r.img)?.title || 'portrait sculpture'}` });
    K.$('.ph-bust__cap', el).innerHTML = `<span>${K.esc(r.evidence)}</span>${K.creditLink(r.img)}`;
    const d = K.$('.ph-dossier', el);
    d.classList.remove('is-in'); void d.offsetWidth; d.classList.add('is-in');
    d.innerHTML = `
      <p class="k-eyebrow">${K.esc(r.period)} · ${K.esc(r.dyn)}</p>
      <h3 class="ph-dossier__name">${K.esc(r.name)}</h3>
      <p class="ph-dossier__royal">Throne / royal name: <em>${K.esc(r.royal)}</em></p>
      <dl class="ph-dossier__facts"><div><dt>Reign</dt><dd>${K.esc(r.reignTxt)}</dd></div><div><dt>Dynasty</dt><dd>${K.esc(r.dyn)}</dd></div><div><dt>Period</dt><dd>${K.esc(r.period)}</dd></div><div><dt>World</dt><dd>${K.esc(r.world)}</dd></div></dl>
      <div class="ph-dossier__cols">
        <div><h4>Major achievements</h4><ul>${r.achieve.map(a => `<li>${K.esc(a)}</li>`).join('')}</ul></div>
        <div><h4>Major monuments</h4><ul>${r.monuments.map(a => `<li>${K.esc(a)}</li>`).join('')}</ul></div>
      </div>
      <h4>Historical significance</h4><p>${K.esc(r.sig)}</p>`;
  }

  let adapt = () => {}, noiseC = null, baseP = null;
  function uploadFace() {
    if (!gl || !base) return;
    texH = gl.texture('uTexH', 0, base.H); texM = gl.texture('uTexM', 2, base.M, { mip: false }); gl.texture('uTexA', 3, base.A, { mip: false });
    tex = true;
    K.$('.ph-face', el).classList.remove('is-building');
  }
  // GL context is created on enter and released on leave; the relief canvases stay cached
  function makeGL() {
    const old = K.$('.ph-face__gl', el), c = document.createElement('canvas');
    c.className = old.className; old.replaceWith(c);
    gl = K.glQuad(c, FACE_FRAG, { alpha: true, scale: K.env.tier === 'low' ? .7 : 1 });
    const faceEl = K.$('.ph-face', el);
    if (!gl) { faceEl.classList.add('no-gl'); return; }
    gl.gl.enable(gl.gl.BLEND); gl.gl.blendFunc(gl.gl.SRC_ALPHA, gl.gl.ONE_MINUS_SRC_ALPHA);
    faceEl.classList.add('is-building');
    gl.texture('uNoise', 1, noiseC || (noiseC = noiseTexture()), { wrap: 'mirror' });
    adapt = K.adaptive(gl, .55, K.env.tier === 'low' ? .7 : 1);
    tex = null;
    if (base) uploadFace();
    else (baseP || (baseP = buildBase().then(b => {
      base = b;
      // closed-eye state baked once, then canvas→texture uploads (GPU copies, no pixel readback)
      const [eh, em] = composeEyes(base, 0);
      base.H.getContext('2d').drawImage(eh, ER.x, ER.y); base.M.getContext('2d').drawImage(em, ER.x, ER.y);
    }))).then(uploadFace);
  }
  function freeGL() { if (gl) { gl.dispose(); gl = null; tex = texH = texM = null; } }
  function initFace() {
    makeGL();
    if (!gl) return;
    const glowL = K.$('.ph-torchglow--l', el), glowR = K.$('.ph-torchglow--r', el);
    let domT = 0;
    unvis.push(K.whenVisible(K.$('.ph-hero', el), v => {
      faceVisible = v;
      if (!v && anim.open > .5) anim.openT = 0; // eyes close when the visitor leaves the hall
    }, '0px'));
    let lastOpen = -1, lastUpload = 0;
    glTask = K.loop((dt, t) => {
      if (K.route !== 'pharaohs' || !faceVisible || !gl) return;
      anim.day += ((K.isDay() ? 1 : 0) - anim.day) * Math.min(1, dt * 2);
      anim.mx += (anim.mxT - anim.mx) * Math.min(1, dt * 1.2);
      anim.my += (anim.myT - anim.my) * Math.min(1, dt * 1.2);
      const el_ = t - anim.start;
      // cinematic sequence: stillness → light sweep → eyes open → stillness → close
      if (anim.phase === 'run') {
        anim.sweep = K.smooth(K.clamp((el_ - 1.2) / 6.5, 0, 1));
        if (el_ > 5.2 && el_ < 22) anim.openT = 1;
        if (el_ > 24) { anim.openT = 0; anim.phase = 'rest'; }
      }
      const speed = anim.openT > anim.open ? .42 : .32;
      anim.open = K.clamp(anim.open + Math.sign(anim.openT - anim.open) * Math.min(Math.abs(anim.openT - anim.open), dt * speed), 0, 1);
      anim.glint = anim.open > .85 ? Math.min(1, anim.glint + dt * .6) : Math.max(0, anim.glint - dt * 1.2);
      const eased = K.smooth(anim.open);
      if (!tex) return;
      if (Math.abs(eased - lastOpen) > .004 && t - lastUpload > 1 / 30) { const [eh, em] = composeEyes(base, eased); texH.sub(ER.x, ER.y, eh); texM.sub(ER.x, ER.y, em); lastOpen = eased; lastUpload = t; }
      adapt(dt);
      const fl = (s) => .78 + .14 * Math.sin(t * 7.3 + s) + .08 * Math.sin(t * 17.1 + s * 3) + (K.env.reduced ? 0 : .05 * Math.sin(t * 31 + s));
      const r = gl.resize();
      gl.set('uAspect', r[0] / r[1]);
      gl.set('uTime', t); gl.set('uDay', anim.day); gl.set('uSweep', K.env.reduced ? .5 : anim.sweep);
      gl.set('uTorchL', fl(0)); gl.set('uTorchR', fl(2.1)); gl.set('uGlint', anim.glint);
      gl.set('uMx', anim.mx * .8); gl.set('uMy', -anim.my * .5);
      gl.gl.clearColor(0, 0, 0, 0); gl.gl.clear(gl.gl.COLOR_BUFFER_BIT);
      gl.draw();
      // DOM torch glows follow the same flicker (opacity only: composited, no style cascade)
      domT += dt; if (domT > 1 / 30) { domT = 0; glowL.style.opacity = (fl(0) * .9).toFixed(3); glowR.style.opacity = (fl(2.1) * .9).toFixed(3); }
    });
  }

  K.pages.pharaohs = {
    mount,
    enter() {
      anim.phase = 'run'; anim.start = performance.now() / 1000; anim.openT = 0;
      if (K.env.reduced) { anim.phase = 'rest'; anim.openT = 1; }
      if (!gl && K.webglOK && el) makeGL();
      glTask && glTask.start(); dust && dust.start(); dust2 && dust2.start();
    },
    leave() { anim.openT = 0; anim.open = 0; glTask && glTask.stop(); dust && dust.stop(); dust2 && dust2.stop(); freeGL(); },
  };
})();

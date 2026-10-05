/* ═══════════════════════════════════════════════════════════════
   PYRAMID SECRETS — “The Stone That Touches the Sky”
   Three.js (lazy-loaded): Great Pyramid at true scale, N–S cutaway
   section with chambers placed from published dimensions, and a
   lamp-lit walk through the interior. SVG fallback without WebGL.
   Units: 1 = 1 metre. +z = north, +y = up, x = east.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;
  const B = 115.15, HGT = 146.6;                     // half-base, original height
  const faceZ = y => B * (1 - y / HGT);              // north face position at height y

  /* ─── INTERNAL FEATURES (section plane x≈0) ─── */
  const SPOTS = [
    { id: 'entrance', name: 'Original entrance', p: [0, 16.8, 102.5], tags: ['evidence'],
      body: 'The true entrance is on the north face, about 17 m above the base and a few metres east of the centre line. Above it, huge limestone beams form a gable of chevrons to carry the weight of the masonry.' },
    { id: 'nfc', name: 'North Face Corridor', p: [0, 22.5, 92], tags: ['evidence', 'unresolved'],
      body: 'Detected by the ScanPyramids muon surveys and confirmed in 2023 with an endoscope pushed through a joint in the chevrons: a corridor about 9 m long and 2 × 2 m in section, behind the entrance gable. Its purpose is unknown; one proposal is that it relieved weight over the entrance.' },
    { id: 'mamun', name: 'Robbers’ tunnel', p: [0, 6, 92], tags: ['interp'],
      body: 'A rough tunnel forced through the masonry from low on the north face to meet the original passages. Tradition attributes it to workers of Caliph al-Ma’mun in the 9th century CE. Today’s visitors still enter through it.' },
    { id: 'descending', name: 'Descending Passage', p: [0, -6, 54], tags: ['evidence'],
      body: 'About 1.05 m wide and 1.2 m high, it runs straight down at roughly 26.5° for over 100 m, cutting through the masonry and into the bedrock below.' },
    { id: 'subterranean', name: 'Subterranean Chamber', p: [0, -29, -4], tags: ['evidence', 'theory'],
      body: 'Cut about 30 m below the base, roughly 14 × 8 m, and left unfinished, with a rough, unlevelled floor. A widely held theory is that it was the original burial chamber, abandoned when the plan changed.' },
    { id: 'ascending', name: 'Ascending Passage', p: [0, 13, 59], tags: ['evidence'],
      body: 'It climbs at about 26° for some 39 m. Three granite plug blocks still seal its lower end. They were slid down from above after the burial, which is why later intruders cut around them.' },
    { id: 'queens', name: 'Queen’s Chamber', p: [0, 24, 0], tags: ['evidence', 'interp'],
      body: 'It sits on the pyramid’s centre axis, about 5.75 × 5.23 m with a gabled roof. The name comes from medieval Arab explorers; nothing shows a queen was buried here. A niche in its east wall may once have held a statue.' },
    { id: 'queenshafts', name: 'Queen’s Chamber shafts', p: [0, 52, -38], tags: ['evidence', 'unresolved'],
      body: 'Two narrow shafts rise from the chamber but do not reach the outside. In 1993 the robot Upuaut-2 found the southern shaft closed after about 60 m by a slab with two copper pins. Cameras later found another stone behind it and red ochre marks. Their purpose remains open.' },
    { id: 'gallery', name: 'Grand Gallery', p: [0, 36, 22], tags: ['evidence', 'unresolved'],
      body: 'About 46.7 m long and 8.6 m high. Its walls step inward in seven corbelled courses. Along each side runs a stone ramp cut with 27 pairs of slots. What the slots held, and how the gallery was used during construction, is still debated.' },
    { id: 'kings', name: 'King’s Chamber', p: [0, 46, -11], tags: ['evidence'],
      body: 'A room of red granite brought from Aswan, about 10.47 × 5.23 m and 5.84 m high. Its lidless granite sarcophagus is slightly wider than the Ascending Passage, so it must have been placed during construction.' },
    { id: 'relieving', name: 'Relieving chambers', p: [0, 60, -11], tags: ['evidence'],
      body: 'Five low compartments stacked above the King’s Chamber, topped by a gable of limestone blocks. In 1837 Howard Vyse found red-painted work-gang graffiti inside that name the king, including “Friends of Khufu”. These are strong evidence for the pyramid’s date and owner.' },
    { id: 'kingshafts', name: 'King’s Chamber shafts', p: [0, 70, 30], tags: ['evidence', 'theory'],
      body: 'Two shafts run from the chamber to the outer faces. Some scholars link their alignment to stars of the northern sky and to Orion. Others see them as ventilation or as paths for the king’s spirit. Alignment theories depend on assumptions about dates and angles.' },
    { id: 'bigvoid', name: 'The “Big Void”', p: [0, 62, 18], tags: ['unresolved'],
      body: 'In 2017 three independent muon-imaging methods detected an unexplained space at least 30 m long above the Grand Gallery (Morishima et al., Nature). Its exact shape, inclination and purpose are unknown, and whether it is one space or several is uncertain. It has never been entered.' },
  ];
  const TAGTXT = { evidence: 'Archaeological evidence', theory: 'Current theory', interp: 'Interpretation', unresolved: 'Unresolved' };

  // Interior walk stations
  const STATIONS = [
    { name: 'Ascending Passage', sub: 'Climbing 26° through the masonry', tags: ['evidence'], body: 'The passage is only about 1.2 m high, so visitors climb bent double. Its lower end is still sealed by three granite plugs, slid down after the burial. The robbers’ tunnel bypasses them on the west side.' },
    { name: 'Grand Gallery', sub: '46.7 m long · 8.6 m high', tags: ['evidence', 'unresolved'], body: 'Seven corbelled courses step inward toward a narrow ceiling. The low side ramps are cut with paired slots. Whether these held beams for lowering the plug blocks, scaffolding, or something else is still argued.' },
    { name: 'Antechamber', sub: 'Granite portcullis', tags: ['evidence'], body: 'A small granite room with vertical grooves in its walls for portcullis slabs, which were lowered to block the way to the burial chamber.' },
    { name: 'King’s Chamber', sub: 'Red granite from Aswan', tags: ['evidence'], body: 'Flat granite beams, some estimated at 25–80 tonnes, form the ceiling. The sarcophagus was found empty and without its lid by the earliest recorded explorers. What happened to the burial is unknown.' },
  ];

  /* ─── MARKUP ─── */
  function template() {
    return `
    <section class="k-hero py-hero" data-mode="exterior" aria-labelledby="py-title">
      <div class="py-scene k-layer" tabindex="0" role="application" aria-roledescription="interactive view" aria-label="The Great Pyramid at Giza. Drag or use arrow keys to look around; plus and minus to zoom.">
        <div class="py-cam">
          <div class="py-plate">
            <img class="py-img py-img--night" alt="" decoding="async" draggable="false">
            <img class="py-img py-img--day" alt="" decoding="async" draggable="false">
            <canvas class="py-stars" aria-hidden="true"></canvas>
            <svg class="py-ov" aria-hidden="true"></svg>
            <div class="py-spots"></div>
          </div>
        </div>
        <div class="py-clouds" aria-hidden="true"><span></span></div>
      </div>
      <canvas class="py-dust k-layer" aria-hidden="true"></canvas>
      <div class="py-inside-gl k-layer" aria-hidden="true"></div>
      <div class="py-scrim k-layer" aria-hidden="true"></div>
      <div class="k-vignette"></div>
      <div class="py-curtain k-layer" aria-hidden="true"></div>
      <div class="py-hero__inner">
        <div class="py-hero__text">
          <p class="k-eyebrow" data-reveal>Giza · c. 2560 BCE · Fourth Dynasty</p>
          <h1 class="k-display" id="py-title" data-reveal style="--d:.12s">The Stone<br>That<br>Touches<br>the Sky</h1>
          <p class="k-lede" data-reveal style="--d:.28s">About 2.3 million blocks, set for King Khufu. Rotate the monument, cut it open, and walk the passages inside. Every chamber is placed from survey measurements.</p>
        </div>
        <div class="py-ui" role="toolbar" aria-label="Pyramid viewer">
          <div class="py-modes" role="group" aria-label="Viewing mode">
            <button class="k-btn k-btn--sm is-on" data-mode="exterior" aria-pressed="true">Exterior</button>
            <button class="k-btn k-btn--sm" data-mode="cutaway" aria-pressed="false">Reveal the interior</button>
            <button class="k-btn k-btn--sm" data-mode="inside" aria-pressed="false">Enter the pyramid</button>
          </div>
          <div class="py-tools" role="group" aria-label="View controls">
            <button class="k-btn k-btn--sm" data-casing aria-pressed="false" title="Show the original white Tura limestone casing (reconstruction)">Original casing</button>
            <button class="py-icon" data-zoom="-1" aria-label="Zoom out">−</button><button class="py-icon" data-zoom="1" aria-label="Zoom in">+</button>
          </div>
          <p class="py-hint">Drag to rotate · Ctrl/⌘ + scroll or pinch to zoom · Arrow keys</p>
        </div>
      </div>
      <p class="py-cap" aria-live="polite"></p>
      <aside class="py-panel" aria-live="polite" hidden><button class="py-panel__x" aria-label="Close">×</button><div class="py-panel__body"></div></aside>
      <div class="py-inside" hidden>
        <div class="py-inside__info" aria-live="polite"></div>
        <div class="py-inside__nav" role="group" aria-label="Interior stations">
          <button class="py-icon" data-step="-1" aria-label="Previous chamber">←</button>
          <ol>${STATIONS.map((s, i) => `<li><button data-station="${i}">${K.esc(s.name)}</button></li>`).join('')}</ol>
          <button class="py-icon" data-step="1" aria-label="Next chamber">→</button>
          <button class="k-btn k-btn--sm" data-mode="exterior">Leave</button>
        </div>
      </div>
      <div class="py-loading" aria-hidden="true" hidden><span></span>Entering the Great Monument</div>
    </section>

    <section class="k-section py-arch" aria-labelledby="pa-title">
      <div class="k-wrap k-wrap--wide py-arch__grid">
        <div>
          <p class="k-eyebrow" data-reveal>Architecture</p>
          <h2 class="k-h2" id="pa-title" data-reveal>Measured in cubits, read in numbers</h2>
          <div class="k-body" data-reveal><p>The builders worked in royal cubits of about 52.4 cm. The base is about 440 cubits square and the original height about 280 cubits. They set the slope with a <em>seked</em>, the horizontal run per cubit of rise. Here it was 5½ palms (a cubit has 7 palms), which gives an angle of about 51.8°.</p>
          <p>That choice explains a famous “coincidence”: perimeter ÷ height = 8 × 5.5 ÷ 7 = 44⁄7 ≈ 2π. Most researchers see it as a by-product of the seked rather than a deliberate encoding of π. ${K.tag('interp')}</p></div>
          <dl class="py-stats">
            <div data-reveal><dt>Original height</dt><dd><span class="k-num">146.6</span> m</dd><p>≈ 138.5 m today, without its top courses and capstone.</p></div>
            <div data-reveal style="--d:.06s"><dt>Base side</dt><dd><span class="k-num">230.3</span> m</dd><p>The sides differ by only a few centimetres.</p></div>
            <div data-reveal style="--d:.12s"><dt>Blocks</dt><dd><span class="k-num">≈2.3</span> million</dd><p>${K.tag('estimate')} Calculated from volume, not counted.</p></div>
            <div data-reveal style="--d:.18s"><dt>Orientation</dt><dd><span class="k-num">≈3–4′</span> of arc</dd><p>Error from true north. How it was achieved (stars or sun) is ${K.tag('unresolved', 'unresolved')}.</p></div>
          </dl>
        </div>
        <figure class="py-elev" data-reveal>${elevationSVG()}<figcaption>North–south section, drawn to scale. Chamber positions follow published surveys (Maragioglio & Rinaldi; Lehner).</figcaption></figure>
      </div>
    </section>

    <section class="k-section py-build" aria-labelledby="pb-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>How was it built?</p>
        <h2 class="k-h2" id="pb-title" data-reveal>Six problems the builders solved</h2>
        <p class="k-body" data-reveal>No construction manual survives, but quarries, papyri, tools, tomb paintings, experiments and the workers’ own town give strong evidence for the logistics. The tags show what is documented and what is reconstructed.</p>
        <div class="py-steps" role="tablist" aria-label="Construction stages">${BUILD.map((b, i) => `<button role="tab" class="py-step" data-i="${i}" aria-selected="${i === 0}"><span>${String(i + 1).padStart(2, '0')}</span>${K.esc(b.t)}</button>`).join('')}</div>
        <div class="py-stage">
          <div class="py-stage__art" aria-hidden="true"></div>
          <div class="py-stage__txt" aria-live="polite"></div>
        </div>
      </div>
    </section>

    <section class="k-section py-giza" aria-labelledby="pg-title">
      <div class="k-wrap k-wrap--wide py-giza__grid">
        <div>
          <p class="k-eyebrow" data-reveal>The Giza complex</p>
          <h2 class="k-h2" id="pg-title" data-reveal>A city for the dead, and for the living</h2>
          <p class="k-body" data-reveal>Each pyramid stood in a complex: a mortuary temple against its east face, a causeway down to a valley temple at the edge of the floodplain, boat pits, and smaller pyramids for queens. Officials were buried in rows of mastaba tombs. To the south-east lay the town where the builders lived. Select a feature on the plan.</p>
          <div class="py-giza__info" aria-live="polite"></div>
        </div>
        <figure class="py-plan" data-reveal>${gizaSVG()}<figcaption>Schematic plan (north up, approximate scale).</figcaption></figure>
      </div>
    </section>

    <section class="k-section py-open" aria-labelledby="po-title">
      <div class="k-wrap">
        <p class="k-eyebrow" data-reveal>Still unresolved</p>
        <h2 class="k-h2" id="po-title" data-reveal>Questions the stone has not answered</h2>
        <ul class="py-qs">
          ${[['What exactly is the Big Void?', 'Its existence is established by three independent muon methods; its form and purpose are not.'],
      ['Which ramp system was used, and where?', 'Evidence exists for ramps at Giza and Hatnub. The overall configuration for the upper pyramid is unknown.'],
      ['How was the orientation fixed?', 'Stellar, solar and other methods can all reach this accuracy. None is directly documented.'],
      ['What happened to Khufu’s burial?', 'The sarcophagus was empty when first recorded. When it was robbed, and of what, is not known.'],
      ['Why were the Queen’s Chamber shafts blocked?', 'The robot surveys found stones and marks, but no explanation.']].map(([q, a], i) => `<li data-reveal style="--d:${i * .06}s">${K.tag('unresolved')}<h3 class="k-h3">${K.esc(q)}</h3><p>${K.esc(a)}</p></li>`).join('')}
        </ul>
        <a class="k-btn" href="#/mysteries" data-reveal>Open the evidence chamber →</a>
      </div>
    </section>
    ${K.sources([
      { t: 'M. Lehner, The Complete Pyramids (Thames & Hudson, 1997)' },
      { t: 'K. Morishima et al., “Discovery of a big void in Khufu’s Pyramid by observation of cosmic-ray muons”, Nature 552 (2017)', url: 'https://www.nature.com/articles/nature24647' },
      { t: 'S. Procureur et al., “Precise characterization of a corridor-shaped structure in Khufu’s Pyramid by observation of cosmic-ray muons”, Nature Communications 14 (2023)', url: 'https://www.nature.com/articles/s41467-023-36351-0' },
      { t: 'P. Tallet & M. Lehner, The Red Sea Scrolls (Thames & Hudson, 2021)', d: 'the Diary of Merer' },
      { t: 'A. Fall et al., “Sliding friction on wet and dry sand”, Physical Review Letters 112 (2014)' },
      { t: 'Ancient Egypt Research Associates (AERA): Heit el-Ghurab', url: 'http://www.aeraweb.org/' },
      { t: 'G. Dash, “Occam’s Egyptian razor: the equinox and the alignment of the pyramids”, Journal of Ancient Egyptian Architecture 2 (2017)' },
      { t: 'W. M. F. Petrie, The Pyramids and Temples of Gizeh (1883)' },
    ])}
    ${K.footer('hieroglyphics', 'mysteries')}`;
  }

  const BUILD = [
    { t: 'Quarrying', tags: ['evidence'], body: 'Most of the core limestone was cut from quarries on the Giza plateau itself, just south of the pyramid. Fine white limestone for the casing came from Tura across the river, and granite came from Aswan, about 800 km upstream. Workers used copper chisels, wooden wedges and levers, and dolerite pounders for hard stone.', note: 'Quarry faces, tool marks and abandoned blocks survive at Giza and Aswan.' },
    { t: 'River transport', tags: ['evidence'], body: 'Papyri found in 2013 at Wadi al-Jarf on the Red Sea include the logbook of an inspector named Merer. Late in Khufu’s reign his crew of about 40 men shuttled limestone from Tura to Giza by boat along canals and a harbour basin, timed with the high water of the flood.', note: 'The “Diary of Merer” is the oldest inscribed papyrus yet found.' },
    { t: 'Sledges on wet sand', tags: ['evidence', 'theory'], body: 'A painting in the tomb of Djehutihotep (c. 1850 BCE, about 700 years after Khufu) shows a colossal statue dragged on a sledge while a man pours liquid in front of it. In 2014, laboratory experiments showed that wetting sand to the right degree greatly reduces the force needed to pull a sledge.', note: 'Applying this to Khufu’s blocks is a reasonable reconstruction, not a recorded fact.' },
    { t: 'Ramps', tags: ['evidence', 'unresolved'], body: 'Remains of construction ramps survive at Giza and other pyramids. In 2018 a steep ramp from Khufu’s reign was found at the Hatnub quarry, with stairs and post holes for a pulley-like hauling system. For the Great Pyramid itself, straight, zig-zag, spiral and internal ramps have all been proposed. The configuration is unknown.', note: 'Choose a ramp model below to compare.' },
    { t: 'The workforce', tags: ['evidence', 'estimate'], body: 'Excavations at Heit el-Ghurab, south-east of the pyramids, uncovered bakeries, long gallery buildings and large quantities of cattle, sheep and goat bone, evidence of a well-fed workforce. Tombs of workers and overseers lie nearby. Crews were organised into named gangs and divisions. Common estimates put the peak workforce at about 20,000–25,000 people.', note: 'Rotating labour and permanent skilled crews; not slaves in the modern sense (interpretation).' },
    { t: 'Placement & casing', tags: ['theory'], body: 'Blocks were probably manoeuvred into place with levers and wooden rockers. The casing stones were fitted with joints often under a millimetre wide. One reconstruction has them dressed smooth from the top down as the ramps were dismantled. Most casing was later stripped for building medieval Cairo; some remains at the base.', note: 'Petrie measured casing joints in 1880–82.' },
  ];

  function elevationSVG() {
    const S = 2.2, X = z => 300 - z * S, Y = y => 370 - y * S;
    return `<svg viewBox="0 0 600 470" class="py-elev__svg" aria-hidden="true">
      <defs><linearGradient id="elg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" class="e0"/><stop offset="1" class="e1"/></linearGradient></defs>
      <polygon points="${X(B)},${Y(0)} ${X(0)},${Y(HGT)} ${X(-B)},${Y(0)}" fill="url(#elg)" class="e-pyr"/>
      <polygon points="${X(B * (1 - 138.5 / HGT))},${Y(138.5)} ${X(0)},${Y(HGT)} ${X(-B * (1 - 138.5 / HGT))},${Y(138.5)}" class="e-cap"/>
      ${Array.from({ length: 24 }, (_, i) => { const y = i * 6.1; const z = faceZ(y); return `<line x1="${X(z)}" x2="${X(-z)}" y1="${Y(y)}" y2="${Y(y)}" class="e-course"/>`; }).join('')}
      <polyline points="${X(102.5)},${Y(16.8)} ${X(8)},${Y(-30)} ${X(0)},${Y(-30)}" class="e-pass"/>
      <polyline points="${X(76.9)},${Y(4.3)} ${X(41.6)},${Y(21.5)} ${X(-0.4)},${Y(42)} ${X(-13.6)},${Y(42)}" class="e-pass"/>
      <polyline points="${X(41.6)},${Y(22)} ${X(0)},${Y(22)}" class="e-pass"/>
      <line x1="${X(B)}" x2="${X(-B)}" y1="${Y(-42)}" y2="${Y(-42)}" class="e-dim"/><text x="300" y="${Y(-42) + 18}" class="e-t" text-anchor="middle">230.3 m · 440 cubits</text>
      <line x1="${X(-B) - 24}" x2="${X(-B) - 24}" y1="${Y(0)}" y2="${Y(HGT)}" class="e-dim"/><text x="${X(-B) - 32}" y="${Y(HGT / 2)}" class="e-t" text-anchor="end">146.6 m</text><text x="${X(-B) - 32}" y="${Y(HGT / 2) + 16}" class="e-t e-t2" text-anchor="end">280 cubits</text>
      <path d="M${X(B) - 46} ${Y(0)} A46 46 0 0 1 ${X(B) - 46 * Math.cos(.905)} ${Y(0) - 46 * Math.sin(.905)}" class="e-dim" fill="none"/><text x="${X(B) - 64}" y="${Y(0) - 12}" class="e-t" text-anchor="end">51.8°</text>
      <line x1="0" x2="600" y1="${Y(0)}" y2="${Y(0)}" class="e-ground"/>
    </svg>`;
  }
  function gizaSVG() {
    const F = [
      ['g1', 'Great Pyramid of Khufu', 'Fourth Dynasty, c. 2560 BCE. The largest of the three.', `<polygon points="560,120 680,120 680,240 560,240" class="gp"/><path d="M560 120 L680 240 M680 120 L560 240" class="gl"/>`],
      ['g2', 'Pyramid of Khafre', 'Khufu’s son. It appears taller because it stands on higher ground and keeps some casing at the top.', `<polygon points="390,300 500,300 500,410 390,410" class="gp"/><path d="M390 300 L500 410 M500 300 L390 410" class="gl"/>`],
      ['g3', 'Pyramid of Menkaure', 'Much smaller, partly cased in red granite.', `<polygon points="270,490 322,490 322,542 270,542" class="gp"/><path d="M270 490 L322 542 M322 490 L270 542" class="gl"/>`],
      ['queens', 'Queens’ pyramids', 'Three small pyramids east of Khufu’s, and three south of Menkaure’s.', `${[140, 170, 200].map(y => `<rect x="700" y="${y}" width="22" height="22" class="gp gs"/>`).join('')}${[[280, 560], [306, 560], [332, 560]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" class="gp gs"/>`).join('')}`],
      ['mastabas', 'Mastaba cemeteries', 'Rows of flat-topped tombs for royal family and officials, west and east of the Great Pyramid.', `${Array.from({ length: 30 }, (_, i) => `<rect x="${420 + (i % 6) * 22}" y="${110 + Math.floor(i / 6) * 22}" width="16" height="10" class="gm"/>`).join('')}${Array.from({ length: 12 }, (_, i) => `<rect x="${740 + (i % 3) * 22}" y="${110 + Math.floor(i / 3) * 24}" width="16" height="10" class="gm"/>`).join('')}`],
      ['boats', 'Boat pits', 'Pits beside Khufu’s pyramid. One held a dismantled cedar ship, found in 1954 and since reassembled.', `<rect x="610" y="252" width="44" height="6" class="gb"/><rect x="690" y="120" width="6" height="40" class="gb"/>`],
      ['causeway', 'Causeways & valley temples', 'Stone corridors linking each mortuary temple to a temple at the edge of the floodplain.', `<path d="M500 355 L760 470" class="gc"/><path d="M680 180 L860 300" class="gc"/><rect x="752" y="458" width="34" height="30" class="gp gs"/>`],
      ['sphinx', 'Great Sphinx', 'Carved from the bedrock beside Khafre’s valley temple. Most Egyptologists attribute it to Khafre.', `<path d="M705 470 h40 v-8 h10 v-12 h-14 v6 h-36 z" class="gp"/>`],
      ['town', 'Heit el-Ghurab: the workers’ town', 'Bakeries, galleries and houses south of the “Wall of the Crow”, excavated by AERA since 1988. Workers’ tombs lie on the slope above.', `<rect x="760" y="580" width="140" height="70" class="gt"/>${Array.from({ length: 5 }, (_, i) => `<rect x="${768 + i * 26}" y="588" width="18" height="54" class="gm"/>`).join('')}<path d="M700 570 L920 570" class="gw"/>`],
      ['quarry', 'Central Field quarries', 'Source of much of the core limestone, between the pyramids and the Sphinx.', `<path d="M520 470 q40 -30 100 -10 q30 30 -10 60 q-60 20 -90 -10z" class="gq"/>`],
    ];
    return `<svg viewBox="0 0 1000 700" class="py-plan__svg" role="group" aria-label="Plan of the Giza plateau">
      <rect width="1000" height="700" class="g-bg"/><path d="M880 0 Q820 300 900 700 H1000 V0Z" class="g-nile"/>
      <text x="960" y="40" class="g-n" text-anchor="middle">N ↑</text>
      ${F.map(([id, name, d, svg]) => `<g class="g-f" tabindex="0" role="button" data-f="${id}" data-name="${K.esc(name)}" data-d="${K.esc(d)}" aria-label="${K.esc(name)}">${svg}</g>`).join('')}
      <text x="610" y="105" class="g-l">Khufu</text><text x="420" y="292" class="g-l">Khafre</text><text x="262" y="482" class="g-l">Menkaure</text><text x="742" y="512" class="g-l">Sphinx</text><text x="770" y="672" class="g-l">Workers’ town</text>
    </svg>`;
  }
  function buildArt(i, ramp) {
    const A = [
      `<svg viewBox="0 0 800 440"><rect width="800" height="440" class="a-sky"/><path d="M0 300 H800 V440 H0Z" class="a-ground"/>
        <path d="M80 300 V180 H360 V300" class="a-rock"/>${[0, 1, 2].map(i => `<rect x="${100 + i * 84}" y="200" width="74" height="44" class="a-block a-cut" style="--i:${i}"/>`).join('')}
        ${[0, 1, 2, 3].map(i => `<line x1="${110 + i * 84}" y1="250" x2="${110 + i * 84}" y2="296" class="a-chan"/>`).join('')}
        <g class="a-worker" transform="translate(470 230)"><circle cx="0" cy="0" r="10"/><path d="M0 10 V50 M0 50 L-12 76 M0 50 L12 76 M0 22 L22 8"/><path d="M22 8 L40 -8" class="a-tool"/></g>
        <g class="a-worker a-w2" transform="translate(560 232)"><circle cx="0" cy="0" r="10"/><path d="M0 10 V50 M0 50 L-12 76 M0 50 L12 76 M0 22 L-20 34"/></g>
        <rect x="600" y="262" width="110" height="38" class="a-block"/><text x="655" y="330" class="a-cap" text-anchor="middle">rough block</text></svg>`,
      `<svg viewBox="0 0 800 440"><rect width="800" height="440" class="a-sky"/><path d="M0 250 Q200 236 400 250 T800 248 V440 H0Z" class="a-water"/>
        ${[0, 1, 2, 3, 4].map(i => `<path d="M${i * 180} ${280 + i % 2 * 30} q30 -6 60 0" class="a-ripple" style="--i:${i}"/>`).join('')}
        <g class="a-boat"><path d="M180 248 Q300 290 420 248 L400 240 H200Z" class="a-hull"/>${[0, 1, 2].map(i => `<rect x="${240 + i * 46}" y="214" width="40" height="26" class="a-block"/>`).join('')}<path d="M300 240 V130" class="a-mast"/><path d="M262 140 H338 L332 196 H268Z" class="a-sail"/></g>
        <path d="M560 300 L760 300 L760 200 L720 200 L720 160 L560 160Z" class="a-pyr2"/><text x="660" y="330" class="a-cap" text-anchor="middle">harbour of Giza</text></svg>`,
      `<svg viewBox="0 0 800 440"><rect width="800" height="440" class="a-sky"/><path d="M0 300 H800 V440 H0Z" class="a-ground"/>
        <g class="a-drag"><path d="M300 300 L520 300 L540 286 H300Z" class="a-sledge"/><rect x="330" y="200" width="170" height="86" class="a-block"/>
        <path d="M300 292 L80 270" class="a-rope"/>${[0, 1, 2, 3, 4].map(i => `<g class="a-worker" transform="translate(${100 + i * 40} ${246 + i * 2})"><circle cx="0" cy="0" r="9"/><path d="M0 9 V40 M0 40 L-14 60 M0 40 L8 60 M0 18 L18 22"/></g>`).join('')}
        <g class="a-worker" transform="translate(560 248)"><circle cx="0" cy="0" r="9"/><path d="M0 9 V40 M0 40 L-8 60 M0 40 L10 60 M0 18 L-18 28"/></g></g>
        <path d="M540 280 q-6 10 -2 20" class="a-pour"/><path d="M300 304 H560" class="a-wet"/><text x="430" y="340" class="a-cap" text-anchor="middle">water poured on the sand ahead of the sledge</text></svg>`,
      rampSVG(ramp),
      `<svg viewBox="0 0 800 440"><rect width="800" height="440" class="a-sky"/><path d="M0 330 H800 V440 H0Z" class="a-ground"/>
        ${[0, 1, 2, 3].map(i => `<g transform="translate(${80 + i * 170} 220)"><rect width="140" height="110" class="a-house"/>${[0, 1, 2, 3].map(j => `<rect x="${12 + j * 32}" y="20" width="20" height="90" class="a-cut"/>`).join('')}</g>`).join('')}
        ${[0, 1, 2].map(i => `<circle cx="${180 + i * 200}" cy="200" r="10" class="a-smoke" style="--i:${i}"/>`).join('')}
        <text x="400" y="380" class="a-cap" text-anchor="middle">gallery buildings, bakeries and storerooms of Heit el-Ghurab</text></svg>`,
      `<svg viewBox="0 0 800 440"><rect width="800" height="440" class="a-sky"/><path d="M0 360 H800 V440 H0Z" class="a-ground"/>
        <polygon points="160,360 400,90 640,360" class="a-core"/>${Array.from({ length: 12 }, (_, i) => { const y = 360 - i * 22.5, w = 240 * (1 - i / 12); return `<line x1="${400 - w}" x2="${400 + w}" y1="${y}" y2="${y}" class="a-courseline"/>`; }).join('')}
        <polygon points="400,90 640,360 560,360 400,180" class="a-casing"/><g class="a-lever"><rect x="560" y="300" width="60" height="30" class="a-block"/><path d="M548 336 L640 290" class="a-mast"/></g>
        <text x="400" y="400" class="a-cap" text-anchor="middle">casing dressed smooth (reconstruction)</text></svg>`,
    ];
    return A[i];
  }
  function rampSVG(type) {
    const p = `<polygon points="200,380 400,120 600,380" class="a-core"/>`;
    const R = {
      straight: `<polygon points="600,380 800,380 800,380 470,170 470,170" class="a-ramp"/><path d="M470 170 L800 380" class="a-rampline"/>`,
      zigzag: `<path d="M560 380 L300 330 L520 270 L340 220 L470 170 L400 125" class="a-rampline a-thick"/>`,
      spiral: `<path d="M600 380 L250 336 L560 286 L300 240 L500 196 L360 160 L420 126" class="a-rampline a-thick a-dash"/>`,
      internal: `<path d="M240 330 L560 330 L520 280 L280 280 L320 230 L480 230 L440 180 L360 180" class="a-rampline a-int"/>`,
    };
    const lbl = { straight: 'Single straight ramp: simple, but its volume grows enormously with height', zigzag: 'Zig-zag ramp up one face', spiral: 'Ramp winding around all four faces', internal: 'Internal ramp inside the masonry (J.-P. Houdin, 2007)' };
    return `<svg viewBox="0 0 800 440"><rect width="800" height="440" class="a-sky"/><path d="M0 380 H800 V440 H0Z" class="a-ground"/>${p}${R[type]}<text x="400" y="420" class="a-cap" text-anchor="middle">${K.esc(lbl[type])}</text></svg>`;
  }

  /* ─── REALISTIC VIEWER ───────────────────────────────────────
     A photo-real Giza plate (night / day) is the stage. The camera
     (pan, orbit-tilt, zoom) is a single composited CSS transform;
     casing, X-ray section and hotspots are drawn in plate space so
     they stay locked to the photographed monument. Three.js is only
     loaded for the interior walk (“Enter the pyramid”).
  ─────────────────────────────────────────────────────────────── */
  const GEOM = {"night": {"apex": [0.58, 0.265], "left": [0.394, 0.668], "front": [0.622, 0.73], "right": [0.76, 0.655], "w": 1866, "h": 843, "lights": [[0.66, 0.5995, 18], [0.6788, 0.6258, 18], [0.6889, 0.6385, 18], [0.4133, 0.6676, 18], [0.4461, 0.6714, 18], [0.4338, 0.6791, 18], [0.761, 0.7096, 18], [0.8704, 0.7121, 18], [0.6376, 0.7294, 18], [0.5993, 0.7292, 18], [0.6505, 0.7388, 18], [0.8541, 0.7754, 18], [0.7034, 0.5778, 17], [0.6761, 0.6123, 17], [0.5136, 0.7061, 17], [0.644, 0.7469, 17], [0.8368, 0.7719, 17], [0.6845, 0.5061, 16], [0.4577, 0.677, 16], [0.9823, 0.536, 15], [0.6869, 0.625, 15], [0.6426, 0.643, 15], [0.6611, 0.6714, 15], [0.9499, 0.7293, 15], [0.8442, 0.7489, 15], [0.8485, 0.7582, 15], [0.705, 0.6385, 14], [0.6504, 0.6871, 14], [0.8614, 0.6914, 14], [0.6193, 0.7406, 14], [0.6253, 0.7462, 14], [0.6387, 0.5192, 13], [0.6485, 0.5288, 13], [0.6991, 0.5385, 13], [0.6494, 0.6522, 13], [0.7296, 0.6998, 13], [0.8635, 0.6989, 13], [0.7125, 0.7079, 13], [0.7353, 0.706, 13], [0.7394, 0.7116, 13], [0.7461, 0.7126, 13], [0.9356, 0.7277, 13], [0.6931, 0.5394, 12], [0.6459, 0.5502, 12], [0.4615, 0.6288, 12], [0.4498, 0.6463, 12]], "lqip": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAAOACADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDzvZzU9tbLLIFd1VT95j2FVdx9angupISSp6+oz/OqbdtAilfUtxaZ9ot2lt/n2NhhjnHY0ya0URoFiYMB8x9asWesz2W5rdY1Zhg/JUEmpO6tvjRixJLEDP8A9aojOd9UU4Q7n//Z"}, "day": {"apex": [0.603, 0.19], "left": [0.389, 0.68], "front": [0.678, 0.723], "right": [0.809, 0.673], "w": 1939, "h": 811, "lights": [], "lqip": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAANACADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDeM8QGWWqd5qcNuVKxArn5yf5D3qEyMeMmqtzAkqElV3Y4JGcVwqozs5EWtO11bi9kSS3CxAZQD72Pet6HUrZVICHd9Oleew6h9nmcC3j3qcb1JB/wrYsJVkj8+NXRyoJJfdn9KipzPqVGMbH/2Q=="}};
  let el, T = null, V = null, task = null, visible = true, unvis = [], dust = null, inner = null;
  const cam = { x: 0, y: 0, z: 1, r: 0, tx: 0, ty: 0, tz: 1, tr: 0, idle: 0 };
  let fit = { w: 0, h: 0, left: 0, top: 0 }, mode = 'exterior', casing = false, curMode = null;

  // section (z = north, y = up) → plate pixel space, using the photographed silhouette
  function sectionMatrix(g) {
    const W = 1000, Hh = 1000 * g.h / g.w, P = q => [q[0] * W, q[1] * Hh];
    const Lp = P(g.left), Rp = P(g.right), Ap = P(g.apex), M = [(Lp[0] + Rp[0]) / 2, (Lp[1] + Rp[1]) / 2];
    const a1 = [-(Rp[0] - Lp[0]) / (2 * B), -(Rp[1] - Lp[1]) / (2 * B)], a2 = [(Ap[0] - M[0]) / HGT, (Ap[1] - M[1]) / HGT];
    return { m: [a1[0], a1[1], a2[0], a2[1], M[0], M[1]], map: (z, y) => [M[0] + a1[0] * z + a2[0] * y, M[1] + a1[1] * z + a2[1] * y], W, Hh, P };
  }
  const SECTION = {
    passages: [[[102.5, 16.8], [8, -30], 1.6], [[8, -30.3], [0, -30.3], 1.2], [[76.9, 4.3], [41.6, 21.5], 1.6], [[41.6, 22.1], [2.9, 22.1], 1.2], [[-0.4, 42.6], [-8.4, 42.6], 1.2], [[109.6, 7], [77, 4.6], 1.6]],
    shafts: [[[-8.4, 44], [50.8, 81.9]], [[-13.6, 44], [-51.1, 81.5]], [[2.9, 22.5], [49.1, 60.7]], [[-2.9, 22.5], [-49.1, 60.7]]],
    rooms: [[[0, -31.5], [0, -27.5], [-8.3, -27.5], [-8.3, -31.5]], [[2.9, 21.2], [2.9, 25.8], [0, 27.4], [-2.9, 25.8], [-2.9, 21.2]], [[-8.4, 43], [-8.4, 48.84], [-13.63, 48.84], [-13.63, 43]], [[97.9, 21.5], [97.9, 23.5], [88.9, 23.5], [88.9, 21.5]]],
    gallery: [[41.6, 21.5], [-0.4, 42], [-0.4, 50.6], [41.6, 30.1]],
    relieving: [0, 1, 2, 3, 4].map(i => { const y = 50.2 + i * 3.4; return [[-8.4, y], [-8.4, y + 1.3], [-13.63, y + 1.3], [-13.63, y]]; }).concat([[[-7.6, 67.4], [-11, 70.4], [-14.4, 67.4]]]),
    voidPoly: [[35, 50], [5, 64], [5, 70], [35, 56]],
  };

  function buildOverlay(key) {
    const g = GEOM[key], S = sectionMatrix(g), [W, Hh] = [S.W, S.Hh];
    const pt = n => S.P(g[n]).map(v => v.toFixed(1)).join(',');
    const poly = pts => pts.map(([z, y]) => `${z},${y}`).join(' ');
    const face = (a, b, c) => `${pt(a)} ${pt(b)} ${pt(c)}`;
    const night = key === 'night';
    const base = Math.max(S.P(g.left)[1], S.P(g.front)[1], S.P(g.right)[1]), top = S.P(g.apex)[1];
    const ov = K.$('.py-ov', el);
    ov.setAttribute('viewBox', `0 0 ${W} ${Hh.toFixed(1)}`);
    ov.innerHTML = `<defs>
        <radialGradient id="pyLamp"><stop offset="0" stop-color="#ffd38a" stop-opacity=".95"/><stop offset=".35" stop-color="#ff9a3c" stop-opacity=".45"/><stop offset="1" stop-color="#ff7a1e" stop-opacity="0"/></radialGradient>
        <linearGradient id="pyCasL" x1="0" y1="0" x2="0" y2="1">${night ? '<stop offset="0" stop-color="#cfd3dc"/><stop offset=".55" stop-color="#d9cdb6"/><stop offset="1" stop-color="#f0c98a"/>' : '<stop offset="0" stop-color="#fbf4e4"/><stop offset="1" stop-color="#ead9b6"/>'}</linearGradient>
        <linearGradient id="pyCasR" x1="0" y1="0" x2="0" y2="1">${night ? '<stop offset="0" stop-color="#8e95a6"/><stop offset=".6" stop-color="#a89a84"/><stop offset="1" stop-color="#d9a868"/>' : '<stop offset="0" stop-color="#e4d6bb"/><stop offset="1" stop-color="#c9b28a"/>'}</linearGradient>
        <filter id="pyPolish" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${night ? 1.1 : 1.2}"/>
          <feColorMatrix type="saturate" values="${night ? .72 : .42}"/>
          <feComponentTransfer><feFuncR type="linear" slope="${night ? 1.38 : 1.26}" intercept="${night ? .05 : .16}"/><feFuncG type="linear" slope="${night ? 1.36 : 1.26}" intercept="${night ? .045 : .15}"/><feFuncB type="linear" slope="${night ? 1.34 : 1.24}" intercept="${night ? .04 : .14}"/></feComponentTransfer></filter>
        <clipPath id="pyFaces"><polygon points="${face('apex', 'left', 'front')}"/><polygon points="${face('apex', 'front', 'right')}"/></clipPath>
        <clipPath id="pyRise"><rect class="py-rise" x="0" y="${top.toFixed(1)}" width="${W}" height="${(base - top + 4).toFixed(1)}"/></clipPath>
      </defs>
      <g class="py-casing" clip-path="url(#pyRise)">
        <g clip-path="url(#pyFaces)"><image class="py-cas-img" href="${K.$(`.py-img--${key}`, el).currentSrc || K.$(`.py-img--${key}`, el).src}" x="0" y="0" width="${W}" height="${Hh.toFixed(1)}" preserveAspectRatio="none" filter="url(#pyPolish)"/>
        <polygon points="${face('apex', 'left', 'front')}" fill="url(#pyCasL)" class="py-cas-tint"/><polygon points="${face('apex', 'front', 'right')}" fill="url(#pyCasR)" class="py-cas-tint"/></g>
        <polyline points="${pt('left')} ${pt('apex')} ${pt('right')}" class="py-cas-edge"/><polyline points="${pt('apex')} ${pt('front')}" class="py-cas-edge py-cas-edge--r"/>
      </g>
      <g class="py-xray">
        <polygon points="${face('apex', 'left', 'front')} ${pt('right')}" class="py-xray-dark"/>
        <polygon points="${pt('left')} ${pt('apex')} ${pt('right')}" class="py-xray-tri"/>
        <g transform="matrix(${S.m.map(v => v.toFixed(5)).join(' ')})">
          ${SECTION.passages.map(([a, b, w]) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="py-x-pass" style="stroke-width:${w * 1.6}px"/>`).join('')}
          ${SECTION.shafts.map(([a, b]) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="py-x-shaft"/>`).join('')}
          <polygon points="${poly(SECTION.gallery)}" class="py-x-room py-x-gal"/>
          ${SECTION.rooms.concat(SECTION.relieving).map(r => `<polygon points="${poly(r)}" class="py-x-room"/>`).join('')}
          <polygon points="${poly(SECTION.voidPoly)}" class="py-x-void"/>
          <line x1="${-B}" y1="0" x2="${B}" y2="0" class="py-x-ground"/>
        </g>
      </g>`;
    // hotspots in plate % space
    K.$('.py-spots', el).innerHTML = SPOTS.map(s => { const [x, y] = S.map(s.p[2], s.p[1]); return `<button class="py-spot" data-spot="${s.id}" style="left:${(x / W * 100).toFixed(2)}%;top:${(y / Hh * 100).toFixed(2)}%" aria-label="${K.esc(s.name)}" tabindex="-1"><i></i><span>${K.esc(s.name)}</span></button>`; }).join('');
    K.$$('.py-spot', el).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); showSpot(b.dataset.spot); }));
    K.$$('.py-spot', el).forEach(b => (b.tabIndex = mode === 'cutaway' ? 0 : -1));
  }

  function loadPlate(key, eager) {
    const img = K.$(`.py-img--${key}`, el);
    if (img.dataset.src) return;
    const small = innerWidth < 900 || K.env.tier === 'low';
    img.dataset.src = '1';
    img.style.backgroundImage = `url(${GEOM[key].lqip})`;
    img.setAttribute('srcset', `assets/img/pyramid-${key}-sm.webp 1000w, assets/img/pyramid-${key}.webp ${GEOM[key].w}w`);
    img.setAttribute('sizes', small ? '100vw' : '130vw');
    if (eager) img.setAttribute('fetchpriority', 'high');
    img.alt = key === 'night' ? 'The pyramids of Giza at night beneath the Milky Way, lit by lamps across the desert' : 'The pyramids of Giza at golden hour, with the queens’ pyramids and desert beyond';
    img.src = `assets/img/pyramid-${key}${small ? '-sm' : ''}.webp`;
    img.onload = () => { img.classList.add('is-loaded'); if (curMode === key) buildOverlay(key); };
    img.onerror = () => { img.classList.add('is-failed'); };
  }

  function applyTheme() {
    const key = K.isDay() ? 'day' : 'night';
    if (key === curMode) return;
    curMode = key;
    loadPlate(key, true);
    K.$('.py-plate', el).dataset.plate = key;
    buildOverlay(key); layout();
    // warm the other plate once the current one is ready (smooth Day/Night switching)
    const other = key === 'night' ? 'day' : 'night';
    const warm = () => loadPlate(other, false);
    'requestIdleCallback' in window ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 2500);
  }

  // cover-fit the plate to the viewport, framing the Great Pyramid
  function layout() {
    if (!el || !curMode) return;
    const g = GEOM[curMode], sc = K.$('.py-scene', el), r = sc.getBoundingClientRect();
    if (!r.width) return;
    const vw = r.width, vh = r.height, asp = g.w / g.h;
    const s = Math.max(vw / g.w, vh / g.h) * 1.04;
    const w = g.w * s, h = w / asp;
    const fx = (g.apex[0] + g.front[0]) / 2, fy = (g.apex[1] + g.front[1]) / 2;
    const tx = vw * (vw / vh > 1.2 ? .6 : .52), ty = vh * .52;
    const left = K.clamp(tx - fx * w, vw - w, 0), top = K.clamp(ty - fy * h, vh - h, 0);
    fit = { w, h, left, top, vw, vh };
    const plate = K.$('.py-plate', el);
    plate.style.width = w + 'px'; plate.style.height = h + 'px'; plate.style.left = left + 'px'; plate.style.top = top + 'px';
    K.$('.py-cam', el).style.transformOrigin = `${left + fx * w}px ${top + fy * h}px`;
    const st = K.$('.py-stars', el); const d = Math.min(K.env.dpr, 1.25);
    st.width = Math.round(w * d * .5); st.height = Math.round(h * d * .5);
    clampCam();
  }
  function clampCam() {
    // keep the plate covering the viewport at the current zoom
    const mx = Math.max(0, (fit.w * cam.tz - fit.vw) / 2) * .9, my = Math.max(0, (fit.h * cam.tz - fit.vh) / 2) * .9;
    const slackX = Math.min(-fit.left, fit.w - fit.vw + fit.left) + mx, slackY = Math.min(-fit.top, fit.h - fit.vh + fit.top) + my;
    cam.tx = K.clamp(cam.tx, -Math.max(20, slackX), Math.max(20, slackX));
    cam.ty = K.clamp(cam.ty, -Math.max(10, slackY), Math.max(10, slackY));
  }
  function zoomBy(f) { cam.tz = K.clamp(cam.tz * f, 1, 2.4); cam.idle = 0; clampCam(); }

  function setMode(m, instant) {
    if (m === mode && !instant) return;
    const prev = mode;
    const apply = () => {
      mode = m;
      K.$$('.py-modes [data-mode]', el).forEach(b => { const on = b.dataset.mode === m; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      K.$('.py-hero', el).dataset.mode = m;
      K.$$('.py-spot', el).forEach(b => (b.tabIndex = m === 'cutaway' ? 0 : -1));
      K.$('.py-inside', el).hidden = m !== 'inside';
      K.$('.py-ui', el).classList.toggle('is-inside', m === 'inside');
      if (m === 'cutaway') { cam.tz = Math.max(cam.tz, 1.18); cam.tr = 0; cap('Schematic north–south section mapped onto the photographed pyramid. Select a marker.'); }
      else if (m === 'exterior') { cam.tz = 1; hidePanel(); cap(casing ? casingCap : ''); }
      if (m !== 'cutaway') hidePanel();
      if (m === 'inside') { hidePanel(); cap(''); }
      clampCam();
    };
    if (m === 'inside') { enterInterior(apply); return; }
    if (prev === 'inside') { const c = K.$('.py-curtain', el); c.classList.add('is-on'); setTimeout(() => { apply(); inner && inner.stop(); K.$('.py-inside-gl', el).classList.remove('is-on'); setTimeout(() => c.classList.remove('is-on'), 120); }, instant ? 0 : 420); return; }
    apply();
  }
  const casingCap = 'Reconstruction: the original casing of fine white Tura limestone, most of which was later stripped away.';
  function cap(t) { const c = K.$('.py-cap', el); c.textContent = t; c.classList.toggle('is-on', !!t); }

  async function enterInterior(apply) {
    const curtain = K.$('.py-curtain', el), loading = K.$('.py-loading', el);
    if (!K.webglOK) { cap('Your browser cannot display the 3D interior. The cutaway view shows every chamber.'); return; }
    curtain.classList.add('is-on');
    if (!inner) loading.hidden = false;
    try {
      if (!T) T = await K.three();
      if (!inner) inner = buildInterior(K.$('.py-inside-gl', el));
    } catch (e) {
      console.warn('[KEMET] interior unavailable', e); loading.hidden = true; curtain.classList.remove('is-on');
      cap('The 3D interior could not be loaded. The cutaway view shows every chamber.'); return;
    }
    loading.hidden = true;
    setTimeout(() => { apply(); inner.station(0, true); inner.start(); K.$('.py-inside-gl', el).classList.add('is-on'); setTimeout(() => curtain.classList.remove('is-on'), 160); }, 380);
  }
  function disposeInterior() { if (inner) { inner.dispose(); inner = null; } }

  function stoneTexture(kind) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
    const base = { granite: ['#7e4a40', '#64382f'], lime: ['#cdbfa6', '#bdae94'] }[kind];
    x.fillStyle = base[0]; x.fillRect(0, 0, 512, 512);
    const rows = kind === 'lime' ? 5 : 8, rh = 512 / rows;
    for (let r = 0; r < rows; r++) {
      let cx = -Math.random() * 80;
      while (cx < 512) { const w = 60 + Math.random() * 110; x.fillStyle = Math.random() < .5 ? base[0] : base[1]; x.globalAlpha = .55 + Math.random() * .45; x.fillRect(cx, r * rh, w, rh); x.globalAlpha = 1; x.fillStyle = 'rgba(60,45,30,.35)'; x.fillRect(cx, r * rh, 2, rh); cx += w; }
      x.fillStyle = 'rgba(60,45,30,.4)'; x.fillRect(0, r * rh, 512, 2);
    }
    const id = x.getImageData(0, 0, 512, 512), d = id.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * (kind === 'granite' ? 70 : 26); d[i] += n; d[i + 1] += n; d[i + 2] += n; if (kind === 'granite' && Math.random() < .03) { d[i] = d[i + 1] = d[i + 2] = 20; } }
    x.putImageData(id, 0, 0);
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }

  /* lamp-lit interior walk (Three.js, created on demand, disposed on leave) */
  function buildInterior(host) {
    const renderer = new T.WebGLRenderer({ antialias: K.env.tier !== 'low', powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(K.env.dpr, K.env.mobile ? 1.25 : 1.5));
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.outputColorSpace = T.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    const inScene = new T.Scene(); inScene.fog = new T.FogExp2('#000000', .045);
    inScene.add(new T.AmbientLight('#2a2622', .25));
    const limeTex = stoneTexture('lime'), graniteTex = stoneTexture('granite');
    const limeMat = new T.MeshStandardMaterial({ map: limeTex, roughness: .95, side: T.BackSide });
    const graniteMat = new T.MeshStandardMaterial({ map: graniteTex, roughness: .5, metalness: .05, side: T.BackSide });
    const wallMat = new T.MeshStandardMaterial({ map: limeTex, roughness: .9 });
    const slotMat = new T.MeshStandardMaterial({ color: '#2a2016' });
    const room = (w, h, d, mat, pos, rotX) => {
      const g = new T.BoxGeometry(w, h, d); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(w, d) / 3, uv.getY(i) * h / 3);
      const m = new T.Mesh(g, mat); m.position.set(...pos); if (rotX) m.rotation.x = rotX; inScene.add(m); return m;
    };
    const ang = 26 * Math.PI / 180;
    room(1.05, 1.2, 39, limeMat, [0, 39 / 2 * Math.sin(ang) + .6, -39 / 2 * Math.cos(ang)], ang);
    const g0 = [0, 39 * Math.sin(ang), -39 * Math.cos(ang)];
    const GL = 46.7, gc = [0, g0[1] + GL / 2 * Math.sin(ang), g0[2] - GL / 2 * Math.cos(ang)];
    const gal = new T.Group(); gal.position.set(...gc); gal.rotation.x = ang; inScene.add(gal);
    const floor = new T.Mesh(new T.BoxGeometry(2.1, .3, GL), wallMat); floor.position.y = -.15; gal.add(floor);
    // the 54 ramp slots share one instanced mesh
    const slots = new T.InstancedMesh(new T.BoxGeometry(.52, .05, .4), slotMat, 54); const mtx = new T.Matrix4(); let si = 0;
    [-1, 1].forEach(s => {
      const ramp = new T.Mesh(new T.BoxGeometry(.5, .6, GL), wallMat); ramp.position.set(s * .8, .3, 0); gal.add(ramp);
      for (let k = 0; k < 27; k++) { mtx.makeTranslation(s * .8, .61, -GL / 2 + 1 + k * (GL - 2) / 26); slots.setMatrixAt(si++, mtx); }
      for (let c = 0; c < 8; c++) {
        const off = c === 0 ? 1.05 : 1.05 - c * .076, hgt = c === 0 ? 2.3 : .9, y = c === 0 ? 1.15 : 2.3 + (c - 1) * .9 + .45;
        const w = new T.Mesh(new T.BoxGeometry(.4, hgt, GL), wallMat); w.position.set(s * (off + .2), y, 0); gal.add(w);
      }
    });
    gal.add(slots);
    const ceil = new T.Mesh(new T.BoxGeometry(1.2, .3, GL), wallMat); ceil.position.y = 8.6; gal.add(ceil);
    const gEnd = [0, g0[1] + GL * Math.sin(ang), g0[2] - GL * Math.cos(ang)];
    room(1.2, 1.1, 2, limeMat, [0, gEnd[1] + .55, gEnd[2] - 1]);
    const ante = room(1.6, 3.8, 3, graniteMat, [0, gEnd[1] + 1.9, gEnd[2] - 3.5]);
    room(1.05, 1.1, 2.5, graniteMat, [0, gEnd[1] + .55, gEnd[2] - 6.2]);
    const kc = [0, gEnd[1] + 2.92, gEnd[2] - 7.5 - 5.23 / 2];
    room(10.47, 5.84, 5.23, graniteMat, kc);
    const sarcMat = new T.MeshStandardMaterial({ map: graniteTex, roughness: .4 });
    const sarc = new T.Mesh(new T.BoxGeometry(2.28, 1.05, .98), sarcMat); sarc.position.set(3.2, kc[1] - 2.92 + .53, kc[2]); sarc.rotation.y = Math.PI / 2; inScene.add(sarc);
    const sarcIn = new T.Mesh(new T.BoxGeometry(1.98, .9, .68), new T.MeshStandardMaterial({ color: '#1a0c08' })); sarcIn.position.set(3.2, kc[1] - 2.92 + .63, kc[2]); sarcIn.rotation.y = Math.PI / 2; inScene.add(sarcIn);
    [-.6, .4].forEach(z => { const s = new T.Mesh(new T.BoxGeometry(1.6, .5, .3), sarcMat); s.position.set(0, ante.position.y + 1.4, ante.position.z + z); inScene.add(s); });
    const lamp = new T.PointLight('#ffd3a0', 9, 34, 1.15); inScene.add(lamp);
    const inCam = new T.PerspectiveCamera(62, 1, .05, 200);
    const dN = K.env.tier === 'low' ? 250 : 600, dG = new T.BufferGeometry(), dP = new Float32Array(dN * 3);
    for (let i = 0; i < dN; i++) { dP[i * 3] = (Math.random() - .5) * 6; dP[i * 3 + 1] = (Math.random() - .5) * 4; dP[i * 3 + 2] = (Math.random() - .5) * 6; }
    dG.setAttribute('position', new T.BufferAttribute(dP, 3));
    const dc = document.createElement('canvas'); dc.width = dc.height = 32; const dx = dc.getContext('2d'); const dg = dx.createRadialGradient(16, 16, 0, 16, 16, 16); dg.addColorStop(0, 'rgba(255,255,255,1)'); dg.addColorStop(1, 'rgba(255,255,255,0)'); dx.fillStyle = dg; dx.fillRect(0, 0, 32, 32);
    const dustTex = new T.CanvasTexture(dc);
    const dustPts = new T.Points(dG, new T.PointsMaterial({ color: '#ffe2b8', size: .03, map: dustTex, transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending })); inScene.add(dustPts);
    const path = [
      { pos: [0, 6 * Math.tan(ang) + .65, -6], look: [0, 13 * Math.tan(ang) + .7, -13] },
      { pos: [0, g0[1] + 2.4, g0[2] - 2], look: [0, g0[1] + 10, g0[2] - 16] },
      { pos: [0, gEnd[1] + 1.4, gEnd[2] - 2.6], look: [0, gEnd[1] + 1.6, gEnd[2] - 6] },
      { pos: [-3.2, kc[1] - 1.1, kc[2] + 1.6], look: [3.2, kc[1] - 2.4, kc[2]] },
    ];
    const st = { i: 0, t: 1, from: 0, look: { x: 0, y: 0 }, lookT: { x: 0, y: 0 } };
    const tmpV = new T.Vector3(), lampOff = new T.Vector3();
    const resize = () => { const r = host.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); inCam.aspect = r.width / Math.max(1, r.height); inCam.updateProjectionMatrix(); };
    resize(); window.addEventListener('resize', resize);
    const cv = renderer.domElement; let drag = null;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => { if (!drag) return; const ddx = e.clientX - drag.x, ddy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; st.lookT.x = K.clamp(st.lookT.x - ddx * .004, -1.2, 1.2); st.lookT.y = K.clamp(st.lookT.y - ddy * .004, -.6, .6); });
    cv.addEventListener('pointerup', () => (drag = null)); cv.addEventListener('pointercancel', () => (drag = null));
    function station(i, snap) {
      i = K.clamp(i, 0, STATIONS.length - 1);
      st.from = snap ? i : st.i; st.i = i; st.t = snap ? 1 : 0; st.lookT = { x: 0, y: 0 };
      const s = STATIONS[i];
      K.$('.py-inside__info', el).innerHTML = `<p class="k-eyebrow">${String(i + 1).padStart(2, '0')} / ${String(STATIONS.length).padStart(2, '0')} · ${K.esc(s.sub)}</p><h3 class="k-h3">${K.esc(s.name)}</h3><p>${s.tags.map(t => K.tag(t, TAGTXT[t])).join(' ')}</p><p class="k-body">${K.esc(s.body)}</p>`;
      K.$$('.py-inside__nav [data-station]', el).forEach((b, j) => b.setAttribute('aria-current', j === i ? 'step' : 'false'));
    }
    const loop = K.loop((dt, t) => {
      if (K.route !== 'pyramid-secrets' || mode !== 'inside') return;
      st.t = Math.min(1, st.t + dt * .35);
      const e = K.smooth(K.smooth(st.t)), a = path[st.from], b = path[st.i];
      inCam.position.set(K.lerp(a.pos[0], b.pos[0], e), K.lerp(a.pos[1], b.pos[1], e), K.lerp(a.pos[2], b.pos[2], e));
      st.look.x += (st.lookT.x - st.look.x) * Math.min(1, dt * 3); st.look.y += (st.lookT.y - st.look.y) * Math.min(1, dt * 3);
      tmpV.set(K.lerp(a.look[0], b.look[0], e), K.lerp(a.look[1], b.look[1], e), K.lerp(a.look[2], b.look[2], e));
      inCam.lookAt(tmpV); inCam.rotateY(st.look.x); inCam.rotateX(st.look.y);
      if (!K.env.reduced) inCam.position.y += Math.sin(t * .9) * .02;
      lamp.position.copy(inCam.position).add(lampOff.set(.25, .15, 0).applyQuaternion(inCam.quaternion));
      lamp.intensity = 9 + (K.env.reduced ? 0 : Math.sin(t * 9) * .8 + Math.sin(t * 23) * .5);
      dustPts.position.copy(inCam.position); if (!K.env.reduced) dustPts.rotation.y += dt * .03;
      renderer.render(inScene, inCam);
    });
    loop.stop();
    return {
      station, step: d => station(st.i + d), key: k => { if (k === 'ArrowRight' || k === 'ArrowUp') station(st.i + 1); if (k === 'ArrowLeft' || k === 'ArrowDown') station(st.i - 1); },
      start() { resize(); loop.start(); }, stop() { loop.stop(); },
      dispose() {
        loop.kill(); window.removeEventListener('resize', resize);
        inScene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { m.map && m.map.dispose(); m.dispose(); }); });
        dustTex.dispose(); renderer.dispose(); renderer.forceContextLoss(); cv.remove();
      },
    };
  }

  /* one small canvas over the plate (half resolution, 30 fps): twinkling stars in the sky
     and flickering desert lamps placed on the lights detected in the photograph */
  function initStars() {
    const c = K.$('.py-stars', el), x = c.getContext('2d');
    const S = Array.from({ length: K.env.tier === 'low' ? 60 : 110 }, () => ({ x: Math.random(), y: Math.random() * .4, r: Math.random() * .9 + .3, p: Math.random() * 6.28, s: .6 + Math.random() * 1.8 }));
    const sprite = document.createElement('canvas'); sprite.width = sprite.height = 64;
    const sx = sprite.getContext('2d'), gr = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,214,140,.95)'); gr.addColorStop(.35, 'rgba(255,154,60,.45)'); gr.addColorStop(1, 'rgba(255,122,30,0)');
    sx.fillStyle = gr; sx.fillRect(0, 0, 64, 64);
    return t => {
      if (curMode !== 'night') return;
      const W = c.width, H = c.height; if (!W || !H) return;
      x.clearRect(0, 0, W, H);
      x.fillStyle = '#eef3ff';
      for (const s of S) { x.globalAlpha = (.25 + .75 * Math.abs(Math.sin(t * s.s + s.p))) * .9; x.beginPath(); x.arc(s.x * W, s.y * H, s.r, 0, 6.283); x.fill(); }
      const L = GEOM.night.lights, k = W / GEOM.night.w;
      for (let i = 0; i < L.length; i++) {
        const [lx, ly, lr] = L[i], f = .55 + .45 * Math.abs(Math.sin(t * (1.7 + (i * .53 % 1.8)) + i * 1.3)), r = lr * 2.4 * k * (.85 + .3 * f);
        x.globalAlpha = f; x.drawImage(sprite, lx * W - r, ly * H - r, r * 2, r * 2);
      }
      x.globalAlpha = 1;
    };
  }

  function initViewer() {
    const scene = K.$('.py-scene', el), camEl = K.$('.py-cam', el), clouds = K.$('.py-clouds', el);
    applyTheme();
    K.on('theme', () => { if (el) applyTheme(); });
    window.addEventListener('resize', () => { if (K.route === 'pyramid-secrets') layout(); });
    dust = K.dust(K.$('.py-dust', el), { count: 60, rise: .03, drift: .3, nightColor: '255,214,160', dayColor: '255,236,200' });
    // pointer: drag = orbit-like rotation + parallax pan; pinch / ctrl+wheel = zoom
    let drag = null; const pts = new Map(); let pinch0 = 0;
    scene.addEventListener('pointerdown', e => {
      if (e.target.closest('.py-spot')) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); scene.setPointerCapture(e.pointerId);
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); drag = null; } else drag = { x: e.clientX, y: e.clientY };
      cam.idle = 0; scene.classList.add('is-drag');
    });
    scene.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) zoomBy(d / pinch0); pinch0 = d; return; }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY };
      cam.tr = K.clamp(cam.tr - dx * .018, -7, 7); cam.tx += dx * .55; cam.ty += dy * .35; cam.idle = 0; clampCam();
    });
    const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0; if (!pts.size) { drag = null; scene.classList.remove('is-drag'); } };
    scene.addEventListener('pointerup', up); scene.addEventListener('pointercancel', up);
    scene.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); zoomBy(e.deltaY > 0 ? 1 / 1.12 : 1.12); }, { passive: false });
    const keys = e => {
      if (mode === 'inside') { if (inner && /^Arrow/.test(e.key)) { e.preventDefault(); inner.key(e.key); } return; }
      const k = e.key; let hit = true;
      if (k === 'ArrowLeft') { cam.tr = K.clamp(cam.tr + 1.2, -7, 7); cam.tx += 40; } else if (k === 'ArrowRight') { cam.tr = K.clamp(cam.tr - 1.2, -7, 7); cam.tx -= 40; }
      else if (k === 'ArrowUp') cam.ty += 30; else if (k === 'ArrowDown') cam.ty -= 30;
      else if (k === '+' || k === '=') zoomBy(1.15); else if (k === '-') zoomBy(1 / 1.15); else hit = false;
      if (hit) { e.preventDefault(); cam.idle = 0; clampCam(); }
    };
    scene.addEventListener('keydown', keys);
    K.$('.py-hero', el).addEventListener('keydown', e => { if (mode === 'inside' && e.target.closest('.py-inside, .py-inside-gl')) keys(e); });
    K.$$('[data-mode]', el).forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    K.$$('[data-station]', el).forEach(b => b.addEventListener('click', () => inner && inner.station(+b.dataset.station)));
    K.$$('[data-step]', el).forEach(b => b.addEventListener('click', () => inner && inner.step(+b.dataset.step)));
    K.$$('[data-zoom]', el).forEach(b => b.addEventListener('click', () => zoomBy(+b.dataset.zoom > 0 ? 1.2 : 1 / 1.2)));
    const casBtn = K.$('[data-casing]', el);
    casBtn.addEventListener('click', () => {
      casing = !casing; casBtn.setAttribute('aria-pressed', String(casing)); casBtn.classList.toggle('is-on', casing);
      casBtn.textContent = casing ? 'As it stands today' : 'Original casing';
      K.$('.py-hero', el).classList.toggle('is-cased', casing);
      if (mode === 'cutaway') setMode('exterior');
      cap(casing ? casingCap : '');
    });
    const stars = initStars();
    let starT = 0, lastKey = '';
    task = K.loop((dt, t) => {
      if (K.route !== 'pyramid-secrets' || !visible || mode === 'inside') return;
      cam.idle += dt;
      // cinematic idle drift (slow dolly + breathing zoom) after a few seconds without input
      const drift = !K.env.reduced && cam.idle > 3 && mode === 'exterior';
      const dz = drift ? .025 + Math.sin(t * .11) * .015 : 0, dr = drift ? Math.sin(t * .07) * 1.6 : 0, dxp = drift ? Math.sin(t * .05) * 18 : 0;
      const k = Math.min(1, dt * 3.2);
      cam.x += (cam.tx + dxp - cam.x) * k; cam.y += (cam.ty - cam.y) * k; cam.z += (cam.tz + dz - cam.z) * k; cam.r += (cam.tr + dr - cam.r) * k;
      const key = `${cam.x.toFixed(1)}|${cam.y.toFixed(1)}|${cam.z.toFixed(4)}|${cam.r.toFixed(3)}`;
      if (key !== lastKey) {   // write styles only when the camera actually moved
        lastKey = key;
        camEl.style.transform = `translate3d(${cam.x.toFixed(1)}px, ${cam.y.toFixed(1)}px, 0) rotateY(${cam.r.toFixed(3)}deg) scale(${cam.z.toFixed(4)})`;
        clouds.style.transform = `translate3d(${(cam.x * .35).toFixed(1)}px, ${(cam.y * .2).toFixed(1)}px, 0)`;
      }
      starT += dt; if (starT > 1 / 30) { starT = 0; stars(t); }   // twinkle at 30 fps
    });
    unvis.push(K.whenVisible(K.$('.py-hero', el), v => (visible = v)));
    V = { setMode, get mode() { return mode; } };
  }

  function showSpot(id) {
    const s = SPOTS.find(x => x.id === id); if (!s) return;
    const p = K.$('.py-panel', el);
    K.$('.py-panel__body', p).innerHTML = `<p class="k-eyebrow">Inside the Great Pyramid</p><h3 class="k-h3">${K.esc(s.name)}</h3><p class="py-panel__tags">${s.tags.map(t => K.tag(t, TAGTXT[t])).join(' ')}</p><p class="k-body">${K.esc(s.body)}</p>`;
    p.hidden = false; p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in');
    K.$$('.py-spot', el).forEach(b => b.classList.toggle('is-active', b.dataset.spot === id));
  }
  function hidePanel() { const p = K.$('.py-panel', el); if (p) p.hidden = true; K.$$('.py-spot', el).forEach(b => b.classList.remove('is-active')); }

  /* ─── MOUNT ─── */
  function mount(root) {
    el = root;
    el.innerHTML = template();
    K.$('.py-panel__x', el).addEventListener('click', hidePanel);
    // build stepper
    let ramp = 'straight';
    const drawStep = i => {
      K.$$('.py-step', el).forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
      const b = BUILD[i];
      const art = K.$('.py-stage__art', el);
      art.classList.remove('is-in'); void art.offsetWidth; art.classList.add('is-in');
      art.innerHTML = buildArt(i, ramp);
      K.$('.py-stage__txt', el).innerHTML = `<p class="k-eyebrow">Stage ${String(i + 1).padStart(2, '0')}</p><h3 class="k-h3">${K.esc(b.t)}</h3><p>${b.tags.map(t => K.tag(t)).join(' ')}</p><p class="k-body">${K.esc(b.body)}</p><p class="py-note">${K.esc(b.note)}</p>` +
        (i === 3 ? `<div class="py-ramps" role="group" aria-label="Ramp models">${['straight', 'zigzag', 'spiral', 'internal'].map(r => `<button class="k-btn k-btn--sm${r === ramp ? ' is-on' : ''}" data-ramp="${r}" aria-pressed="${r === ramp}">${r}</button>`).join('')}</div>` : '');
      K.$$('[data-ramp]', el).forEach(btn => btn.addEventListener('click', () => { ramp = btn.dataset.ramp; drawStep(3); }));
    };
    K.$$('.py-step', el).forEach(b => b.addEventListener('click', () => drawStep(+b.dataset.i)));
    K.$('.py-steps', el).addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const cur = K.$$('.py-step', el).findIndex(b => b.getAttribute('aria-selected') === 'true');
      const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + BUILD.length) % BUILD.length; drawStep(n); K.$$('.py-step', el)[n].focus();
    });
    drawStep(0);
    // Giza plan
    const info = K.$('.py-giza__info', el);
    const pick = g => { K.$$('.g-f', el).forEach(x => x.classList.toggle('is-on', x === g)); info.innerHTML = `<h3 class="k-h3">${g.dataset.name}</h3><p>${g.dataset.d}</p>`; };
    K.$$('.g-f', el).forEach(g => { g.addEventListener('mouseenter', () => pick(g)); g.addEventListener('focus', () => pick(g)); g.addEventListener('click', () => pick(g)); });
    pick(K.$('.g-f', el));
    initViewer();
  }

  K.pages['pyramid-secrets'] = {
    mount,
    enter() { task && task.start(); dust && dust.start(); layout(); },
    leave() { task && task.stop(); dust && dust.stop(); if (V && V.mode === 'inside') V.setMode('exterior', true); disposeInterior(); },
  };
})();

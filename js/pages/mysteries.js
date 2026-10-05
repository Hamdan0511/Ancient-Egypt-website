/* ═══════════════════════════════════════════════════════════════
   MYSTERIES — “What Still Remains Unknown”
   A torch-lit corridor ends at a sealed door; behind it, ten genuine
   archaeological questions, each sealed until its evidence is revealed.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;

  const M = [
    { t: 'How were the Great Pyramid’s stones raised?', img: 'site-giza',
      known: 'Built for Khufu around 2560 BCE, from limestone quarried on the plateau, fine casing from Tura and granite from Aswan.',
      evidence: 'The Diary of Merer (papyri found at Wadi al-Jarf, 2013) records boat transport of Tura limestone to Giza. A steep ramp from Khufu’s reign with stairs and post holes was found at the Hatnub quarry (2018). The workers’ town and cemeteries lie south of the plateau.',
      theory: 'Straight, zig-zag, spiral and internal ramps have all been proposed, perhaps combined with levering for the top courses.',
      unknown: 'The actual ramp configuration, and how the highest blocks and the capstone were placed.' },
    { t: 'What is the “Big Void”?', img: 'nfc-muography',
      known: 'The pyramid’s passages and chambers have been mapped since the 19th century.',
      evidence: 'In 2017, three independent cosmic-ray muon techniques detected a space at least 30 m long above the Grand Gallery (Nature 552). In 2023 a separate North Face Corridor was confirmed with an endoscope camera.',
      theory: 'A construction space, a second gallery-like structure relieving weight, or a passage used during building.',
      unknown: 'Its exact shape, inclination and purpose. No one has entered it.' },
    { t: 'Why were the Queen’s Chamber shafts sealed?', img: 'grand-gallery',
      known: 'Two narrow shafts rise from the Queen’s Chamber but, unlike the King’s Chamber shafts, never reach the outer faces.',
      evidence: 'In 1993 the robot Upuaut-2 found the southern shaft blocked after about 60 m by a slab with two copper pins. A 2002 camera found another stone behind it. In 2011 the Djedi robot imaged red ochre marks, possibly builders’ marks, behind the first slab.',
      theory: 'Symbolic routes for the king’s spirit; construction or alignment features abandoned when plans changed.',
      unknown: 'Why the shafts end in stone “doors”, and what the red marks record.' },
    { t: 'Why was Hatshepsut erased?', img: 'met-hatshepsut-seated',
      known: 'After her death her statues were smashed and her name and images removed from many monuments.',
      evidence: 'Dating of the damage shows it happened late in Thutmose III’s reign, about 20 years after she died, so it was not an immediate act of revenge. Smashed statues were excavated near Deir el-Bahari by the Metropolitan Museum’s expedition in the 1920s.',
      theory: 'Securing the succession of Thutmose III’s son Amenhotep II, or restoring the ideal of a male line of kings.',
      unknown: 'The precise motive. A 2007 identification of her mummy (KV60-A) through a tooth is still debated.' },
    { t: 'What became of Nefertiti?', img: 'nefertiti',
      known: 'Akhenaten’s Great Royal Wife was shown in unusual prominence in Amarna art.',
      evidence: 'An inscription found in 2012 at Deir Abu Hinnis names her as Great Royal Wife in Year 16 of Akhenaten, later than once thought. A ruler named Neferneferuaten later appears, possibly a woman.',
      theory: 'That she ruled as co-regent or king (Neferneferuaten). Nicholas Reeves’ 2015 proposal that her tomb lies behind the walls of KV62.',
      unknown: 'Her burial has never been found. Radar surveys of KV62 gave conflicting results, and a 2018 survey found no clear evidence of hidden rooms.' },
    { t: 'Where was the Labyrinth?', img: 'site-hawara',
      known: 'Amenemhat III of the Twelfth Dynasty built a pyramid at Hawara, at the entrance to the Faiyum.',
      evidence: 'Herodotus (Histories 2.148) described a vast “labyrinth” with thousands of rooms. In 1888–89 Flinders Petrie found an enormous foundation platform south of the pyramid. Geophysical surveys in 2008 reported buried structures.',
      theory: 'That the “Labyrinth” was Amenemhat III’s mortuary temple complex, much enlarged in Greek descriptions.',
      unknown: 'Its layout and how much survives beneath the ground. Much of the stone was quarried away in Roman times.' },
    { t: 'What can mummies still tell us?', img: 'met-henettawy-coffin',
      known: 'Mummification developed over 3,000 years and varied with period and wealth.',
      evidence: 'A 2012 CT study found that Ramesses III’s throat had been cut, consistent with the “Harem Conspiracy” recorded in the Judicial Papyrus of Turin. A 2010 study of Tutankhamun reported malaria parasites and bone disease. Ancient genomes from Abusir el-Meleq were published in 2017.',
      theory: 'Tutankhamun’s death has been attributed to malaria combined with a leg fracture, among other proposals.',
      unknown: 'Exact causes of death for most individuals. The reliability of some ancient DNA results is still debated.' },
    { t: 'Whose lives are missing from the record?', img: 'met-estate-figure',
      known: 'Most surviving evidence comes from elite tombs and temples in the dry desert.',
      evidence: 'Settlement sites such as Deir el-Medina, Amarna, Lahun and Heit el-Ghurab preserve houses, rubbish and thousands of written ostraca. In the Delta, high groundwater destroyed most organic remains.',
      theory: 'Literacy is often estimated at about 1% of the population, a figure that is debated and may vary by place and period.',
      unknown: 'How most farmers, women and children lived, spoke and believed, especially in the Delta and in villages beneath modern towns and fields.' },
    { t: 'Where is the tomb of Alexander?', img: 'site-alexandria',
      known: 'Ptolemy I brought Alexander the Great’s body to Egypt after 323 BCE. It was later placed in a tomb in Alexandria.',
      evidence: 'Ancient writers record visits: Suetonius says Augustus viewed the body. Archaeology has not identified the tomb.',
      theory: 'Dozens of locations in Alexandria have been proposed, and some suggestions place the body elsewhere.',
      unknown: 'The tomb’s location and whether it survived the city’s many earthquakes and rebuildings.' },
    { t: 'How old is the Great Sphinx?', img: 'site-giza', lens: true,
      known: 'It is carved from the bedrock of the Giza plateau, within Khafre’s pyramid complex.',
      evidence: 'The Sphinx enclosure was quarried in the same operation that supplied blocks for the adjacent Sphinx Temple. Its position aligns with Khafre’s causeway and valley temple (Mark Lehner’s surveys).',
      theory: 'The mainstream view dates it to Khafre’s reign, about 2500 BCE. Geologist Robert Schoch’s claim that its weathering came from rainfall thousands of years earlier is a minority view. Most geologists attribute the weathering to other processes, including salt crystallisation.',
      unknown: 'Whose face it shows. Khafre is most widely accepted, but Khufu and Djedefre have been suggested.' },
  ];

  const METHODS = [
    ['Muon imaging', 'Cosmic-ray particles pass through stone. Detectors map where more get through, revealing hidden spaces.'],
    ['CT scanning', 'Mummies can be studied in 3D without unwrapping: age, illness, injury and embalming methods.'],
    ['Ancient DNA', 'Genomes from mummies and bones reveal ancestry and disease, though contamination is a constant risk.'],
    ['Satellite remote sensing', 'High-resolution and infrared imagery can show buried walls and lost sites beneath sand and fields.'],
    ['Ground-penetrating radar', 'Radar pulses detect disturbances below the surface. Results need careful interpretation and excavation to confirm.'],
    ['Photogrammetry & 3D scanning', 'Precise digital records of tombs, reliefs and objects for study, conservation and replicas.'],
  ];

  const COLS = [['known', 'Known', 'fact'], ['evidence', 'Evidence', 'evidence'], ['theory', 'Theory', 'theory'], ['unknown', 'Unknown', 'unresolved']];

  function corridor() {
    const glyphs = '&#x13080;&#x131F3;&#x132F9;&#x133CF;&#x13216;&#x1316D;&#x1339F;&#x132BD;&#x13300;&#x13193;';
    return `<div class="my-corr" aria-hidden="true">
      <div class="my-dolly">
        <div class="my-wall my-wall--l"><span class="my-wall__g">${glyphs.repeat(4)}</span><span class="my-sconce" style="--z:22%"></span><span class="my-sconce" style="--z:62%"></span></div>
        <div class="my-wall my-wall--r"><span class="my-wall__g">${glyphs.repeat(4)}</span><span class="my-sconce" style="--z:40%"></span><span class="my-sconce" style="--z:80%"></span></div>
        <div class="my-wall my-wall--t"></div>
        <div class="my-wall my-wall--b"></div>
        <div class="my-end">
          <div class="my-beyond"></div>
          <div class="my-door my-door--l"><span class="my-seal"><span class="k-glyph">&#x130E2;</span></span></div>
          <div class="my-door my-door--r"><span class="my-rope"></span></div>
        </div>
      </div>
    </div>`;
  }

  function template() {
    return `
    <section class="k-hero my-hero" aria-labelledby="my-title">
      ${corridor()}
      <div class="my-glow k-layer" aria-hidden="true"></div>
      <canvas class="my-dust k-layer" aria-hidden="true"></canvas>
      <div class="k-vignette"></div>
      <div class="my-hero__text">
        <p class="k-eyebrow" data-reveal>Beyond the known</p>
        <h1 class="k-display" id="my-title" data-reveal style="--d:.12s">What Still<br>Remains Unknown</h1>
        <p class="k-lede" data-reveal style="--d:.26s">No lost technology, no aliens. These are the real open questions of Egyptology, set out with what we know, what the evidence shows, what is proposed, and what no one can yet say.</p>
        <button class="k-btn my-open" data-reveal style="--d:.4s">Open the chamber</button>
      </div>
      <p class="my-hero__note" aria-hidden="true">The sealed door carries the necropolis seal, a recumbent jackal, like the seals found on the doors of Tutankhamun’s tomb</p>
    </section>

    <section class="k-section my-hall" id="my-hall" aria-labelledby="mh-title">
      <div class="k-wrap k-wrap--wide">
        <div class="my-hall__head">
          <div><p class="k-eyebrow">The evidence chamber</p><h2 class="k-h2" id="mh-title">Ten sealed questions</h2>
          <p class="k-body">Each chamber is sealed. Reveal the evidence, then use the lens to compare what is established with what is proposed.</p></div>
          <div class="my-lens" role="group" aria-label="Evidence versus theory lens">
            <span class="k-eyebrow">Lens</span>
            <button class="k-btn k-btn--sm is-on" data-lens="all" aria-pressed="true">Everything</button>
            ${COLS.map(([k, l]) => `<button class="k-btn k-btn--sm" data-lens="${k}" aria-pressed="false">${l}</button>`).join('')}
            <button class="k-btn k-btn--sm" data-openall>Open all</button>
          </div>
        </div>
        <ol class="my-list">${M.map((m, i) => `
          <li class="my-ch" data-i="${i}">
            <div class="my-ch__board" id="mb-${i}" aria-hidden="true">
              <figure class="my-ch__fig">${K.img(m.img, { sizes: '(max-width:900px) 90vw, 22vw' })}<figcaption>${K.creditLink(m.img)}</figcaption></figure>
              ${COLS.map(([k, l, tag]) => `<div class="my-cell my-cell--${k}" data-k="${k}">${K.tag(tag, l)}<p>${K.esc(m[k])}</p></div>`).join('')}
            </div>
            <div class="my-ch__door">
              <span class="my-ch__n">${String(i + 1).padStart(2, '0')}</span>
              <h3 class="my-ch__t">${K.esc(m.t)}</h3>
              ${m.lens ? `<p class="my-ch__flag">${K.tag('debated', 'Evaluating a contested claim')}</p>` : ''}
              <button class="k-btn k-btn--sm my-reveal" aria-expanded="false" aria-controls="mb-${i}">Reveal the evidence</button>
              <span class="my-ch__seal" aria-hidden="true"></span>
            </div>
          </li>`).join('')}
        </ol>
      </div>
    </section>

    <section class="k-section my-methods" aria-labelledby="mm-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>Modern archaeology</p>
        <h2 class="k-h2" id="mm-title" data-reveal>How the unknown is being explored</h2>
        <div class="my-mgrid">${METHODS.map(([t, d], i) => `<article data-reveal style="--d:${(i % 3) * .08}s"><span class="my-mgrid__n">${String(i + 1).padStart(2, '0')}</span><h3 class="k-h3">${t}</h3><p>${d}</p></article>`).join('')}</div>
      </div>
    </section>

    <section class="k-section my-final" aria-labelledby="mf-title">
      <div class="k-wrap my-final__inner">
        <p class="k-eyebrow" data-reveal>Final exploration</p>
        <h2 class="k-h2" id="mf-title" data-reveal>The mystery is in the evidence</h2>
        <p class="k-body" data-reveal>The most remarkable thing about ancient Egypt is not anything it supposedly could not have done. It is how much we can recover from potsherds, papyri, bones and stone, and how much is still waiting under the sand.</p>
        <div class="my-final__links" data-reveal><a class="k-btn" href="#/pyramid-secrets">Inside the Great Pyramid</a><a class="k-btn" href="#/exploration">The expedition map</a><a class="k-btn" href="#/">Return to the pyramids</a></div>
      </div>
    </section>
    ${K.sources([
      { t: 'K. Morishima et al., Nature 552 (2017)', url: 'https://www.nature.com/articles/nature24647', d: 'the Big Void' },
      { t: 'Z. Hawass et al., “Ancestry and pathology in King Tutankhamun’s family”, JAMA 303 (2010)' },
      { t: 'Z. Hawass et al., “Revisiting the harem conspiracy and death of Ramesses III”, BMJ 345 (2012)' },
      { t: 'V. J. Schuenemann et al., “Ancient Egyptian mummy genomes”, Nature Communications 8 (2017)' },
      { t: 'P. F. Dorman, The Monuments of Senenmut (1988); C. Roehrig (ed.), Hatshepsut: From Queen to Pharaoh (The Met, 2005)', url: 'https://www.metmuseum.org/met-publications/hatshepsut-from-queen-to-pharaoh' },
      { t: 'A. Van der Perre, “The Year 16 graffito of Akhenaten in Dayr Abū Ḥinnis”, Journal of Egyptian History 7 (2014)' },
      { t: 'N. Reeves, “The Burial of Nefertiti?”, Amarna Royal Tombs Project Occasional Paper 1 (2015)' },
      { t: 'Herodotus, Histories 2.148; W. M. F. Petrie, Hawara, Biahmu and Arsinoe (1889)' },
      { t: 'M. Lehner, “Reconstructing the Sphinx”, Cambridge Archaeological Journal 2 (1992)' },
      { t: 'R. Stadelmann & R. Gantenbrink, “Die sogenannten Luftkanäle der Cheopspyramide”, MDAIK 50 (1994)' },
    ])}
    ${K.footer('history', 'pyramid-secrets')}`;
  }

  let el, dust;
  function reveal(li, on) {
    li.classList.toggle('is-open', on);
    const b = K.$('.my-reveal', li); b.setAttribute('aria-expanded', String(on)); b.textContent = on ? 'Seal the chamber' : 'Reveal the evidence';
    K.$('.my-ch__board', li).setAttribute('aria-hidden', String(!on));
    if (on && !K.env.reduced) { const d = K.$('.my-ch__door', li); d.classList.remove('is-dust'); void d.offsetWidth; d.classList.add('is-dust'); }
  }
  function mount(root) {
    el = root; el.innerHTML = template();
    dust = K.dust(K.$('.my-dust', el), { count: 70, rise: .03, drift: .07, nightColor: '255,205,150', dayColor: '255,225,180' });
    K.$('.my-open', el).addEventListener('click', () => {
      const h = K.$('.my-hero', el); h.classList.add('is-open');
      setTimeout(() => K.$('#my-hall', el).scrollIntoView({ behavior: K.env.reduced ? 'auto' : 'smooth' }), K.env.reduced ? 0 : 1900);
    });
    K.$$('.my-ch', el).forEach(li => K.$('.my-reveal', li).addEventListener('click', () => reveal(li, !li.classList.contains('is-open'))));
    K.$('[data-openall]', el).addEventListener('click', () => K.$$('.my-ch', el).forEach((li, i) => setTimeout(() => reveal(li, true), i * 120)));
    K.$$('[data-lens]', el).forEach(b => b.addEventListener('click', () => {
      K.$$('[data-lens]', el).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      K.$('.my-hall', el).dataset.lens = b.dataset.lens;
    }));
  }
  K.pages.mysteries = {
    mount,
    enter() { dust && dust.start(); const h = K.$('.my-hero', el); h.classList.remove('is-open'); },
    leave() { dust && dust.stop(); },
  };
})();

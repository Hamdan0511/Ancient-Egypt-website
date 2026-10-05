/* ═══════════════════════════════════════════════════════════════
   DAILY LIFE — “One Day on the Nile”
   A living New Kingdom–style settlement (SVG panorama) that wakes
   up, with seven social roles that move the camera to their district.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;

  /* ─── ROLES ─── */
  const ROLES = [
    { id: 'farmer', name: 'Farmer', view: [120, 640, 1000, 560], day: [['Dawn', 'Out to the fields before the heat'], ['Morning', 'Hoeing, sowing, or lifting water with the shaduf'], ['Midday', 'Rest in the shade: bread, onions, beer'], ['Evening', 'Cattle back to the village']],
      f: { Food: 'Bread and beer from emmer and barley, onions, lentils, fish. Meat was mainly for festivals.', Clothing: 'A simple linen kilt or loincloth; often barefoot.', Work: 'The farming year followed the flood. Much land belonged to temples, the crown or estates, and farmers paid a share of the harvest as tax.', Housing: 'A small mud-brick house with a roof used for storage and sleeping in summer.', Education: 'Most farmers could not read; skills passed from parent to child.', Religion: 'Offerings to harvest deities such as Renenutet, and household amulets.', Family: 'The whole family worked the land, including children.', Trade: 'Bartered surplus produce; owed labour to the state (corvée) when called up.', Tools: 'Wooden hoe, sickle with flint blades, wooden plough pulled by oxen, shaduf (New Kingdom).' } },
    { id: 'scribe', name: 'Scribe', view: [980, 560, 760, 430], day: [['Dawn', 'Tally grain deliveries at the granary'], ['Morning', 'Record taxes and rations on papyrus'], ['Midday', 'Copy letters and accounts'], ['Evening', 'Teach apprentices with practice boards']],
      f: { Food: 'A better diet: more meat, fowl, fruit and wine on occasion.', Clothing: 'Fine linen kilt; pen case and palette as badges of office.', Work: 'Measuring fields, counting grain and cattle, recording rations and legal cases: the state ran on scribes.', Housing: 'A larger house, sometimes with several rooms and a courtyard.', Education: 'Years of copying set texts. Discipline was strict: “a boy’s ear is on his back”, says one text.', Religion: 'Devotion to Thoth, god of writing, often shown as an ibis or baboon.', Family: 'The profession often ran in families.', Trade: 'Paid in rations from the institution they served.', Tools: 'Rush brushes, palette with red and black ink, papyrus, writing boards, ostraca.' } },
    { id: 'craftsman', name: 'Craftsman', view: [700, 520, 700, 420], day: [['Dawn', 'Light the kiln'], ['Morning', 'Shape pots, carve, cast or weave'], ['Midday', 'Finish pieces for a temple or tomb'], ['Evening', 'Repair tools; share news in the street']],
      f: { Food: 'Rations of grain, beer, vegetables and fish, paid by temple or state.', Clothing: 'Linen kilt; leather aprons for metalworkers.', Work: 'Potters, carpenters, sculptors, painters, jewellers and weavers worked in teams. Royal tomb-builders lived at Deir el-Medina.', Housing: 'Row houses such as those of Deir el-Medina: about four rooms, with stairs to the roof.', Education: 'Apprenticeship. Some Deir el-Medina workmen could read and write.', Religion: 'Ptah, god of craftsmen; workmen also venerated the deified king Amenhotep I.', Family: 'Sons often followed fathers into the crew.', Trade: 'Made goods privately in spare time to sell or barter.', Tools: 'Copper chisels and saws, bow drills, potter’s wheel, crucibles and blowpipes.' } },
    { id: 'priest', name: 'Priest', view: [1500, 300, 820, 560], day: [['Dawn', 'Purify in the sacred lake; open the shrine'], ['Morning', 'Clothe, anoint and feed the god’s statue'], ['Midday', 'Offerings and temple administration'], ['Evening', 'Seal the sanctuary for the night']],
      f: { Food: 'Shared in the temple’s offerings once the god had “eaten”; some foods were forbidden.', Clothing: 'Pure white linen, sandals of papyrus; heads and bodies shaved for purity.', Work: 'Many priests served in rotation (phyles) for one month in four and lived ordinary lives the rest of the year.', Housing: 'Houses near the temple; during service, they lived within the precinct.', Education: 'Temple “Houses of Life” kept libraries of religious and medical texts.', Religion: 'Only senior priests entered the sanctuary; ordinary people prayed at gates and outer courts.', Family: 'Priests married and had families; offices were often inherited.', Trade: 'Temples owned vast estates, workshops and fleets.', Tools: 'Censers, libation vessels, sistrums, ritual books.' } },
    { id: 'merchant', name: 'Trader', view: [1180, 700, 900, 470], day: [['Dawn', 'Unload grain and goods at the quay'], ['Morning', 'Barter in the market'], ['Midday', 'Weigh metal against stone deben weights'], ['Evening', 'Load boats for the next town']],
      f: { Food: 'Varied, including imported goods such as wine or oil.', Clothing: 'Linen; a wealthier trader might wear jewellery.', Work: 'Most exchange was barter valued in units such as the deben, a copper weight of about 91 g. Long-distance trade was largely run by temples and the state.', Housing: 'Town house near the river or market.', Education: 'Some numeracy; scribes kept larger accounts.', Religion: 'Offerings for safe voyages.', Family: 'Women traded in markets too. Tomb scenes show them selling goods.', Trade: 'Grain, linen, oil, fish, pottery, sandals and livestock changed hands. Prices were recorded on ostraca.', Tools: 'Balance scales, stone weights, sealed jars, boats.' } },
    { id: 'soldier', name: 'Soldier', view: [0, 360, 820, 520], day: [['Dawn', 'Drill with bow and spear'], ['Morning', 'Patrol desert routes'], ['Midday', 'Guard the fort and the quarry convoys'], ['Evening', 'Rations in the barracks']],
      f: { Food: 'Bread, beer, dried meat and fish, sometimes short on campaign.', Clothing: 'Linen kilt; leather or quilted linen protection; shields of hide on wood.', Work: 'A standing army grew in the New Kingdom, with infantry and chariot corps, and foreign troops such as Nubian archers and Sherden.', Housing: 'Barracks and fortresses on the frontiers, at the Nubian cataracts and on the Sinai road.', Education: 'Military scribes recorded supplies; others trained in arms.', Religion: 'Montu, god of war; Amun as giver of victory.', Family: 'Veterans could be rewarded with land.', Trade: 'Booty and royal gifts for bravery, such as the “gold of valour”.', Tools: 'Composite bow, khopesh sickle-sword, spear, chariot (from the Second Intermediate Period).' } },
    { id: 'court', name: 'Royal Court', view: [1700, 520, 700, 460], day: [['Dawn', 'The king appears; morning rituals'], ['Morning', 'Audiences with the vizier and envoys'], ['Midday', 'Banquet with music and dance'], ['Evening', 'Gifts from the Window of Appearance']],
      f: { Food: 'Abundant: beef, fowl, fruit, honey cakes, wine from Delta vineyards.', Clothing: 'Finely pleated linen, broad collars, wigs, perfume cones (as shown in paintings), gold jewellery.', Work: 'Officials ran the treasury, granaries, army and temples. The vizier was the king’s chief minister.', Housing: 'Palaces of mud brick with painted plaster, columns, pools and gardens, such as Malqata and Amarna.', Education: 'Royal children and selected officials’ sons were educated together at the palace.', Religion: 'The king acted as chief priest of every god.', Family: 'Kings had a Great Royal Wife and other wives; queens could hold real power.', Trade: 'Diplomatic gifts with Babylon, Mitanni and the Hittites (Amarna Letters).', Tools: 'Seals of office, scribal staff, chariots for display.' } },
  ];

  const SEASONS = [
    { id: 'akhet', name: 'Akhet', en: 'Inundation', when: 'roughly July – October', body: 'The Nile rose and covered the valley floor, leaving fresh black silt. With fields under water, the state could call farmers up for building works.', level: 1 },
    { id: 'peret', name: 'Peret', en: 'Emergence / growing', when: 'roughly November – February', body: 'As the water withdrew, fields were ploughed and sown with emmer, barley and flax. Canals and basins held the water.', level: .45 },
    { id: 'shemu', name: 'Shemu', en: 'Harvest / low water', when: 'roughly March – June', body: 'Grain was harvested, threshed by cattle, measured by scribes and taxed. The river reached its lowest level before the cycle began again.', level: .1 },
  ];

  /* ─── SETTLEMENT SVG (viewBox 2400×1200) ─── */
  const r = (a, b) => a + Math.random() * (b - a);
  const LIT = [];
  const litWin = (x, y, w, h) => { LIT.push([x, y, w, h]); return ''; };
  const house = (x, y, w, h, lit) => (lit && (litWin(x + w * .2, y - h * .62, Math.max(8, w * .14), h * .18), w > 70 && litWin(x + w * .6, y - h * .62, w * .12, h * .18)), '') + `<g class="dl-house"><rect x="${x}" y="${y - h}" width="${w}" height="${h}" class="b"/><rect x="${x - 3}" y="${y - h - 6}" width="${w + 6}" height="7" class="roof"/>${w > 60 ? `<rect x="${x + w - 26}" y="${y - h - 22}" width="16" height="16" class="roof"/>` : ''}<rect x="${x + w * .2}" y="${y - h * .62}" width="${Math.max(8, w * .14)}" height="${h * .18}" class="win${lit ? ' lit' : ''}"/>${w > 70 ? `<rect x="${x + w * .6}" y="${y - h * .62}" width="${w * .12}" height="${h * .18}" class="win${lit ? ' lit' : ''}"/>` : ''}<rect x="${x + w * .42}" y="${y - h * .45}" width="${w * .16}" height="${h * .45}" class="door"/></g>`;
  const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="dl-palm" style="--d:${r(0, 3).toFixed(2)}s"><path d="M0 0 Q4 -50 1 -100" class="trunk"/><g class="fronds"><path d="M1 -100 q-34 -2 -48 22 M1 -100 q32 -4 50 18 M1 -100 q-24 -18 -44 -12 M1 -100 q24 -18 42 -10 M1 -100 q4 -24 -6 -34 M1 -100 q-12 -10 -30 2"/></g></g></g>`;
  const person = (x, y, k, extra) => `<g transform="translate(${x} ${y})"><g class="dl-p ${k || ''}"><circle cx="0" cy="-34" r="5.5"/><path d="M0 -28 V-10 M0 -10 L-5 0 M0 -10 L5 0 M0 -24 L${extra === 'hoe' ? '9 -14' : '-7 -16'} M0 -24 L7 -16" class="limb"/>${extra === 'hoe' ? '<path d="M9 -14 L18 -4 L22 -8" class="tool"/>' : ''}${extra === 'basket' ? '<rect x="-7" y="-50" width="14" height="8" class="tool"/>' : ''}</g></g>`;
  const boat = (x, y, s, sail, cls) => `<g class="dl-boat ${cls || ''}" style="--x:${x}px"><g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0 Q0 22 70 0 L84 -16 Q60 -4 0 -4 Q-60 -4 -84 -16Z" class="hull"/>${sail ? '<path d="M0 -4 V-118" class="mast"/><path d="M-36 -112 H36 L32 -50 H-32Z" class="sail"/><path d="M-40 -114 H40 M-34 -50 H34" class="yard"/>' : ''}<path d="M58 -8 L74 26" class="oar"/>${person(-20, -4, 'tiny')}${person(26, -4, 'tiny')}</g>
      <g class="refl" transform="translate(${x} ${y + 6}) scale(${s} ${-s * .6})"><path d="M-70 0 Q0 22 70 0 L84 -16 Q60 -4 0 -4 Q-60 -4 -84 -16Z" class="hull"/>${sail ? '<path d="M-36 -112 H36 L32 -50 H-32Z" class="sail"/>' : ''}</g></g>`;

  const STARS = Array.from({ length: 140 }, () => [r(0, 2400), r(0, 520), r(.6, 1.8), r(.5, 1.6), r(0, 6.28)]);
  // river shimmer & sun/moon glitter (same timing curves as the former CSS keyframes)
  const SHIM = Array.from({ length: 34 }, () => [r(0, 2300), r(830, 960), r(30, 140), r(0, 6)]);
  const GLIT = Array.from({ length: 22 }, (_, i) => { const w = (14 + i * 3.2) * 2 * r(.5, 1); return [1880 - (14 + i * 3.2) + r(-8, 8), 806 + i * 8.4, w, r(0, 3)]; });
  function settlementSVG() {
    LIT.length = 0;
    const tombs = [180, 260, 330, 470, 560, 640].map((x, i) => `<rect x="${x}" y="${470 + (i % 3) * 18}" width="14" height="20" class="tomb"/>`).join('');
    const village = [
      [660, 760, 90, 70], [760, 770, 70, 60], [840, 758, 100, 78], [950, 768, 80, 62], [700, 700, 70, 52], [800, 704, 90, 58], [900, 698, 70, 50], [990, 708, 80, 60], [1060, 760, 90, 64],
    ].map(([x, y, w, h], i) => house(x, y, w, h, i % 2 === 0)).join('');
    const fields = Array.from({ length: 16 }, (_, i) => { const c = i % 8, row = Math.floor(i / 8); return `<path d="M${120 + c * 128 + row * 30} ${1010 + row * 70} l120 0 l${16 + row * 6} 64 l-${128 + row * 6} 0Z" class="field f${(i * 7) % 3}"/>`; }).join('');
    const canals = `<path d="M100 1006 H1180 M140 1078 H1220" class="canal"/>`;
    const farmers = [[260, 1060, 'hoe'], [420, 1066, 'hoe'], [640, 1130, 'basket'], [880, 1060, 'hoe'], [1020, 1132, '']].map(([x, y, t], i) => `<g class="dl-alive a3 dl-work" style="--d:${i * .3}s">${person(x, y, 'farmer', t)}</g>`).join('');
    const ox = `<g class="dl-alive a3 dl-plough"><g transform="translate(520 1080)"><ellipse cx="0" cy="-18" rx="30" ry="14" class="ox"/><rect x="-26" y="-8" width="6" height="16" class="ox"/><rect x="18" y="-8" width="6" height="16" class="ox"/><circle cx="32" cy="-24" r="8" class="ox"/><path d="M-30 -20 L-70 -6" class="tool"/></g>${person(452, 1088, 'farmer')}</g>`;
    const shaduf = `<g class="dl-alive a3"><path d="M1130 1000 V930" class="post"/><g class="dl-shaduf"><path d="M1090 950 L1190 912" class="beam"/><circle cx="1090" cy="950" r="9" class="weight"/><path d="M1190 912 V980" class="rope"/><rect x="1182" y="978" width="16" height="12" class="tool"/></g>${person(1196, 1004, 'farmer')}</g>`;
    const market = Array.from({ length: 5 }, (_, i) => `<g class="dl-stall" style="--d:${i * .4}s"><path d="M${1180 + i * 62} 768 l24 -30 l24 30Z" class="awn"/><rect x="${1182 + i * 62}" y="768" width="44" height="14" class="b"/></g>`).join('') +
      [[1200, 798], [1262, 800], [1330, 796], [1390, 800], [1450, 797], [1300, 790]].map(([x, y], i) => `<g class="dl-alive a3 dl-walk" style="--d:${i * .7}s">${person(x, y, 'crowd', i % 2 ? 'basket' : '')}</g>`).join('');
    const workshop = `<g class="dl-workshop"><rect x="1120" y="690" width="120" height="60" class="b"/><path d="M1250 750 q0 -60 28 -60 q28 0 28 60Z" class="kiln"/></g>`;
    const fire = `<circle cx="1278" cy="720" r="8" class="fire"/>`;
    const granary = `<g class="dl-granary">${[0, 1, 2, 3].map(i => `<path d="M${1000 + i * 46} 640 q0 -54 20 -54 q20 0 20 54Z" class="dome"/>`).join('')}<rect x="990" y="640" width="200" height="40" class="b"/>${person(1040, 676, 'tiny scribe')}${person(1120, 676, 'tiny')}</g>`;
    const temple = `<g class="dl-temple"><polygon points="1560,720 1590,470 1730,470 1760,720" class="py"/><polygon points="1800,720 1830,470 1970,470 2000,720" class="py"/><rect x="1760" y="560" width="40" height="160" class="door"/>
      ${[1600, 1640, 1880, 1920].map(x => `<path d="M${x} 470 V360" class="flag"/>`).join('')}
      <rect x="2000" y="560" width="300" height="160" class="b"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${2016 + i * 48}" y="580" width="16" height="140" class="col"/>`).join('')}<rect x="2140" y="600" width="44" height="30" class="win lit"/>${litWin(2140, 600, 44, 30)}</g>`;
    const pennants = [1600, 1640, 1880, 1920].map((x, i) => `<path d="M${x} 362 l${i % 2 ? -26 : 26} 8 l${i % 2 ? 26 : -26} 8" class="pennant" style="--d:${i * .4}s"/>`).join('');
    const fort = `<g class="dl-fort"><rect x="120" y="640" width="260" height="110" class="b"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${120 + i * 24}" y="628" width="14" height="14" class="b"/>`).join('')}<rect x="230" y="690" width="40" height="60" class="door"/></g>`;
    const soldiers = [160, 330].map((x, i) => `<g class="dl-alive a3 dl-walk" style="--d:${i}s">${person(x, 772, 'soldier')}</g>`).join('');;
    const smoke = [[1278, 690], [720, 640], [880, 640], [1080, 700]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" class="dl-smoke dl-alive a2" style="--d:${i * 1.1}s"/>`).join('');
    const birds = Array.from({ length: 6 }, (_, i) => `<path d="M0 0 q8 -8 16 0 q8 -8 16 0" class="dl-bird dl-alive a5" style="--d:${i * .6}s;--y:${r(160, 380).toFixed(0)}px"/>`).join('');
    const shimmer = Array.from({ length: 34 }, (_, i) => `<path d="M${r(0, 2300).toFixed(0)} ${r(830, 960).toFixed(0)} h${r(30, 140).toFixed(0)}" class="dl-shim" style="--d:${r(0, 6).toFixed(1)}s"/>`).join('');
    const reeds = Array.from({ length: 60 }, (_, i) => { const x = i * 42 + r(-10, 10), h = r(70, 150); return `<path d="M${x} 1200 q${r(-10, 10)} -${h / 2} ${r(-16, 16)} -${h}" class="reed"/>${i % 3 === 0 ? `<ellipse cx="${x + r(-12, 12)}" cy="${1200 - h}" rx="10" ry="5" class="reedhead"/>` : ''}`; }).join('');
    const VB = 'viewBox="0 0 2400 1200" preserveAspectRatio="xMidYMid slice"';
    const backPalms = [600, 1450, 1520, 2060, 2280, 1010].map((x, i) => palm(x, 760 + (i % 2) * 12, .9 + (i % 3) * .1)).join('');
    const frontPalms = [1500, 1700, 1960, 2200].map((x, i) => palm(x, 1060 + (i % 2) * 20, 1.2)).join('');
    const sunpath = `<g class="dl-sunpath">${Array.from({ length: 22 }, (_, i) => `<rect x="${1880 - (14 + i * 3.2) + r(-8, 8)}" y="${806 + i * 8.4}" width="${(14 + i * 3.2) * 2 * r(.5, 1)}" height="2.4" style="--d:${r(0, 3).toFixed(2)}s"/>`).join('')}</g>`;
    const base = `${fort}${granary}${village}${workshop}${temple}`;  // builds LIT
    const flick = LIT.map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="dl-flick" style="--d:${(i * .43 % 3).toFixed(2)}s"/>`).join('');
    // Layering keeps every animation but stops the large static scene from being re-painted each frame:
    // static sky → stars canvas → static settlement → animated layer → blurred foreground reeds
    return `<svg class="dl-svg dl-sky" ${VB} aria-hidden="true"><defs>
        <linearGradient id="dlSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s0"/><stop offset=".55" class="s1"/><stop offset="1" class="s2"/></linearGradient>
        <radialGradient id="dlSun" cx=".5" cy=".5" r=".5"><stop offset="0" class="sg0"/><stop offset="1" class="sg1"/></radialGradient></defs>
      <rect width="2400" height="1200" fill="url(#dlSky)"/>
      <circle cx="1880" cy="250" r="260" fill="url(#dlSun)" class="dl-glow"/><circle cx="1880" cy="250" r="44" class="dl-orb"/></svg>
    <canvas class="dl-starc" aria-hidden="true"></canvas>
    <svg class="dl-svg dl-base" ${VB} role="img" aria-label="Illustrated reconstruction of a New Kingdom Nile settlement">
      <defs><linearGradient id="dlRiver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="r0"/><stop offset="1" class="r1"/></linearGradient></defs>
      <path d="M0 560 C120 430 260 420 400 450 C560 470 640 400 760 430 L860 520 Q1200 540 1600 520 T2400 540 V800 H0Z" class="dl-cliff"/>
      <path d="M0 600 C200 520 400 540 600 560 L760 580 Q1200 600 2400 590 V800 H0Z" class="dl-cliff2"/>
      ${tombs}
      <path d="M0 640 Q600 610 1200 630 T2400 620 V820 H0Z" class="dl-bank"/>
      ${base}
      <path d="M0 800 Q1200 780 2400 800 V990 Q1200 975 0 990Z" fill="url(#dlRiver)" class="dl-river"/>
      <path d="M1170 796 h420 v12 h-420z" class="dl-quay"/>
      <path d="M0 990 Q1200 975 2400 990 V1200 H0Z" class="dl-field-bank"/>
      ${fields}${canals}
      <g class="dl-labels">${ROLES.map(rl => `<g class="dl-lbl" data-role="${rl.id}"><text x="${rl.view[0] + rl.view[2] / 2}" y="${rl.view[1] + 60}" text-anchor="middle">${rl.name}</text></g>`).join('')}</g>
    </svg>
    <canvas class="dl-waterc" aria-hidden="true"></canvas>
    <svg class="dl-svg dl-anim" ${VB} aria-hidden="true">
      ${flick}${fire}${pennants}${soldiers}${backPalms}
      <g class="dl-alive a4">${boat(1700, 880, .9, true, 'b1')}${boat(500, 940, .7, false, 'b2')}${boat(1300, 830, .55, true, 'b3')}</g>
      ${market}${ox}${shaduf}${farmers}${frontPalms}
      ${smoke}<g class="dl-birds">${birds}</g>
    </svg>
    <svg class="dl-svg dl-fg" ${VB} aria-hidden="true"><defs><filter id="dlFgBlur" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur stdDeviation="3"/></filter></defs><g class="dl-reeds" filter="url(#dlFgBlur)">${reeds}</g></svg>`;
  }

  /* ─── MARKUP ─── */
  function template() {
    return `
    <section class="k-hero dl-hero" aria-labelledby="dl-title">
      <div class="dl-scene k-layer">${settlementSVG()}</div>
      <canvas class="dl-dust k-layer" aria-hidden="true"></canvas>
      <div class="dl-spot k-layer" aria-hidden="true"></div>
      <div class="dl-hero__text">
        <p class="k-eyebrow" data-reveal>The Nile Valley · a reconstruction</p>
        <h1 class="k-display" id="dl-title" data-reveal style="--d:.12s">One Day<br>on the Nile</h1>
        <p class="k-lede" data-reveal style="--d:.26s">Most Egyptians never saw a pyramid being built. They farmed, baked, wove, traded and prayed. Choose a life and step into its part of the town.</p>
      </div>
      <div class="dl-roles" role="tablist" aria-label="Choose a role">${ROLES.map(rl => `<button role="tab" class="dl-role" data-role="${rl.id}" aria-selected="false">${K.esc(rl.name)}</button>`).join('')}<button class="dl-role dl-role--all" data-role="" aria-label="Show the whole settlement">Whole town</button></div>
      <aside class="dl-panel" aria-live="polite" hidden></aside>
      <p class="dl-note" aria-hidden="true">Illustrative reconstruction combining features of New Kingdom towns such as Thebes, Deir el-Medina and Amarna</p>
    </section>

    <section class="k-section dl-seasons" aria-labelledby="ds-title">
      <div class="k-wrap k-wrap--wide dl-seasons__grid">
        <div>
          <p class="k-eyebrow" data-reveal>The year of the river</p>
          <h2 class="k-h2" id="ds-title" data-reveal>Three seasons of four months</h2>
          <p class="k-body" data-reveal>Life was set by the Nile’s yearly flood, fed by summer rains in Ethiopia. The civil calendar had 12 months of 30 days plus 5 extra days. With no leap year, it slowly drifted against the real seasons.</p>
          <div class="dl-dial" role="tablist" aria-label="Seasons">${SEASONS.map((s, i) => `<button role="tab" data-s="${i}" aria-selected="${i === 0}"><b>${s.name}</b><span>${s.en}</span></button>`).join('')}</div>
          <div class="dl-season" aria-live="polite"></div>
        </div>
        <figure class="dl-river" data-reveal aria-hidden="true"><svg viewBox="0 0 600 360"><rect width="600" height="360" class="rv-sky"/><path d="M0 200 Q150 150 300 190 T600 180 V360 H0Z" class="rv-desert"/><path class="rv-fields" d="M60 250 H540 L560 300 H40Z"/><rect class="rv-water" x="0" y="250" width="600" height="110"/><g class="rv-crops">${Array.from({ length: 24 }, (_, i) => `<path d="M${70 + i * 20} 250 v-20" />`).join('')}</g><text x="300" y="40" text-anchor="middle" class="rv-t"></text></svg></figure>
      </div>
    </section>

    <section class="k-section dl-strata" aria-labelledby="dst-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>Society</p>
        <h2 class="k-h2" id="dst-title" data-reveal>Layers of a society</h2>
        <p class="k-body" data-reveal>Egyptian society is often drawn as a pyramid. It worked more like layers, each supporting the next. Movement between them was possible, mostly through education as a scribe or service to the state.</p>
        <ol class="dl-layers">${[['The king', 'Intermediary between gods and people'], ['Vizier, high officials, high priests', 'Ran the state, temples and army'], ['Scribes and lesser priests', 'The literate administrators'], ['Craftsmen, soldiers, traders', 'Skilled workers and specialists'], ['Farmers and labourers', 'The great majority: the foundation of everything'], ['Servants and captives', 'Bound labour existed, especially captives taken in war']].map(([t, d], i) => `<li data-reveal style="--d:${i * .07}s;--w:${36 + i * 12}%"><b>${t}</b><span>${d}</span></li>`).join('')}</ol>
      </div>
    </section>

    <section class="k-section dl-topics" aria-label="Aspects of daily life">
      <div class="k-wrap k-wrap--wide">
        ${[
      ['Food & drink', 'Bread and beer at every table', 'Emmer wheat and barley made bread and a thick, mildly alcoholic beer, the staples of rich and poor alike. Onions, garlic, lentils, chickpeas, lettuce, figs and dates filled out the diet, with fish from the river and birds from the marshes. Beef was a luxury. At Deir el-Medina, workmen were paid monthly in grain: about four sacks of emmer and one and a half of barley.', 'met-granary', 'Model of a granary with scribes recording the grain, from the tomb of Meketre, c. 1981–1975 BCE.', 'evidence'],
      ['Clothing & beauty', 'Linen, kohl and perfume', 'Clothes were linen, from coarse to almost transparent. Men wore kilts and women wore sheath dresses. New Kingdom fashion added pleats and fringes. Both sexes used kohl eye paint, made from galena (black) or malachite (green), which also gave some protection against glare and flies. Wigs, oils and jewellery marked status.', 'met-floral-collar', 'Floral collar of olive leaves, berries and blue faience from Tutankhamun’s embalming cache.', 'evidence'],
      ['Housing', 'Mud brick and roof terraces', 'Houses were built of sun-dried mud brick, cool in summer. A Deir el-Medina house had a front room, a living room with a column, a small back room and a kitchen open to the sky, with stairs to the roof. Raised platforms in front rooms may have been household shrines or birthing places. Their purpose is debated.', 'met-estate-figure', 'Estate figure of a woman carrying offerings, from the tomb of Meketre.', 'interp'],
      ['Work & the river', 'Boats were the roads of Egypt', 'Almost everything moved by water: grain, stone, cattle, officials and gods’ statues at festivals. Boats sailed south with the north wind and drifted north with the current. On the wall of every tomb, the daily round of herding, fishing, brewing and boatbuilding is shown in detail.', 'met-meketre-boat', 'Model of a travelling boat being rowed, from the tomb of Meketre.', 'evidence'],
      ['Religion at home', 'Gods of the household', 'Besides the great temples, people prayed at home. Bes, a dwarf god, and Taweret, a hippopotamus goddess, protected mothers and children. Families kept busts and stelae of ancestors, and festivals such as Opet filled the streets with processions.', 'met-hippo', 'Faience hippopotamus, Middle Kingdom. Hippos were feared in life and potent in amulets and tomb figures.', 'interp'],
      ['Family & play', 'Women with legal rights', 'Marriage was a private arrangement with no known religious ceremony. Women could own and inherit property, make contracts, go to court and divorce. Children played with balls, dolls and spinning tops. Adults played senet and “hounds and jackals” on boards like this one.', 'met-hounds-jackals', 'Game of hounds and jackals, ebony and ivory, c. 1814–1805 BCE.', 'evidence'],
    ].map(([k, t, body, img, cap, tag], i) => `
          <article class="dl-topic${i % 2 ? ' is-rev' : ''}">
            <figure data-reveal>${K.img(img, { sizes: '(max-width:900px) 90vw, 46vw' })}<figcaption>${K.esc(cap)} ${K.creditLink(img)}</figcaption></figure>
            <div data-reveal style="--d:.12s"><p class="k-eyebrow">${K.esc(k)}</p><h2 class="k-h2">${K.esc(t)}</h2><p class="k-body">${K.esc(body)}</p><p>${K.tag(tag)}</p></div>
          </article>`).join('')}
      </div>
    </section>
    ${K.sources([
      { t: 'A. G. McDowell, Village Life in Ancient Egypt: Laundry Lists and Love Songs (Oxford, 1999)' },
      { t: 'B. J. Kemp, Ancient Egypt: Anatomy of a Civilization, 2nd ed. (Routledge, 2006)' },
      { t: 'The Met: Models from the tomb of Meketre', url: 'https://www.metmuseum.org/art/collection/search/545281' },
      { t: 'J. Černý, A Community of Workmen at Thebes in the Ramesside Period (1973)', d: 'rations at Deir el-Medina' },
      { t: 'G. Robins, Women in Ancient Egypt (British Museum Press, 1993)' },
      { t: 'British Museum: Ancient Egyptian daily life', url: 'https://www.britishmuseum.org/collection/death-and-memory/ancient-egypt' },
    ])}
    ${K.footer('exploration', 'hieroglyphics')}`;
  }

  /* ─── BEHAVIOUR ─── */
  let el, dust, svg, vb = [0, 0, 2400, 1200], vbT = [0, 0, 2400, 1200], task, aliveT = [];
  function focusRole(id) {
    const role = ROLES.find(x => x.id === id);
    K.$$('.dl-role', el).forEach(b => b.setAttribute('aria-selected', String(b.dataset.role === (id || ''))));
    K.$('.dl-hero', el).classList.toggle('is-focus', !!role);
    const p = K.$('.dl-panel', el);
    if (!role) { vbT = [0, 0, 2400, 1200]; p.hidden = true; K.$$('.dl-lbl', el).forEach(l => l.classList.remove('is-on')); return; }
    const [x, y, w, h] = role.view; const asp = el.querySelector('.dl-scene').clientWidth / Math.max(1, el.querySelector('.dl-scene').clientHeight);
    // fit role rect to viewport aspect
    let W = w, H = h; if (W / H < asp) W = H * asp; else H = W / asp;
    vbT = [x + w / 2 - W / 2 + W * .12, y + h / 2 - H / 2, W, H];
    K.$$('.dl-lbl', el).forEach(l => l.classList.toggle('is-on', l.dataset.role === id));
    p.hidden = false; p.classList.remove('is-in'); void p.offsetWidth; p.classList.add('is-in');
    p.innerHTML = `<button class="py-panel__x" aria-label="Close">×</button><p class="k-eyebrow">A day in the life</p><h2 class="dl-panel__t">${K.esc(role.name)}</h2>
      <ol class="dl-day">${role.day.map(([t, d]) => `<li><b>${t}</b><span>${K.esc(d)}</span></li>`).join('')}</ol>
      <dl class="dl-facets">${Object.entries(role.f).map(([k, v]) => `<div><dt>${k}</dt><dd>${K.esc(v)}</dd></div>`).join('')}</dl>`;
    K.$('.py-panel__x', p).addEventListener('click', () => focusRole(''));
  }
  function season(i) {
    const s = SEASONS[i];
    K.$$('.dl-dial button', el).forEach((b, j) => b.setAttribute('aria-selected', String(i === j)));
    K.$('.dl-season', el).innerHTML = `<h3 class="k-h3">${s.name}: ${K.esc(s.en)}</h3><p class="dl-when">${K.esc(s.when)}</p><p class="k-body">${K.esc(s.body)}</p>`;
    const fig = K.$('.dl-river', el); fig.style.setProperty('--lvl', s.level); fig.dataset.s = s.id;
    K.$('.rv-t', el).textContent = `${s.name.toUpperCase()} · ${s.en.toUpperCase()}`;
  }
  function wake() {
    aliveT.forEach(clearTimeout); aliveT = [];
    const hero = K.$('.dl-hero', el);
    for (let i = 1; i <= 5; i++) hero.classList.remove('alive-' + i);
    const step = K.env.reduced ? 0 : 750;
    for (let i = 1; i <= 5; i++) aliveT.push(setTimeout(() => hero.classList.add('alive-' + i), 300 + i * step));
  }
  function mount(root) {
    el = root; el.innerHTML = template();
    svg = K.$('.dl-base', el); const fg = K.$('.dl-fg', el), layers = K.$$('.dl-sky, .dl-base, .dl-anim, .dl-starc, .dl-waterc', el), waterc = K.$('.dl-waterc', el), wx = waterc.getContext('2d'), vbLayers = K.$$('.dl-svg', el), starc = K.$('.dl-starc', el), sx = starc.getContext('2d');
    let starT = 0;
    dust = K.dust(K.$('.dl-dust', el), { count: 50, rise: .03, drift: .25 });
    K.$$('.dl-role', el).forEach(b => b.addEventListener('click', () => focusRole(b.dataset.role)));
    K.$('.dl-roles', el).addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const bs = K.$$('.dl-role', el); const cur = bs.indexOf(document.activeElement); const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length; bs[n].focus(); bs[n].click();
    });
    K.$$('.dl-dial button', el).forEach(b => b.addEventListener('click', () => season(+b.dataset.s)));
    season(0);
    K.$$('.dl-topic figure', el).forEach(f => K.tilt(f, 4));
    let visible = true; K.whenVisible(K.$('.dl-hero', el), v => (visible = v));
    let mx = 0, mxT = 0, lastVB = '', lastPX = '';
    if (!K.env.touch) window.addEventListener('pointermove', e => { mxT = (e.clientX / innerWidth - .5); }, { passive: true });
    task = K.loop((dt) => {
      if (K.route !== 'daily-life' || !visible) return;
      const k = Math.min(1, dt * 2.2);
      mx += (mxT - mx) * Math.min(1, dt * 2);
      for (let i = 0; i < 4; i++) vb[i] += (vbT[i] - vb[i]) * k;
      // the camera only re-rasterises the scene while it is actually moving; mouse parallax is a composited transform
      const vbs = `${vb[0].toFixed(1)} ${vb[1].toFixed(1)} ${vb[2].toFixed(1)} ${vb[3].toFixed(1)}`;
      if (vbs !== lastVB) { lastVB = vbs; vbLayers.forEach(l => l.setAttribute('viewBox', vbs)); starT = 1; }
      const px = (-mx * 22).toFixed(1);
      if (px !== lastPX) { lastPX = px; layers.forEach(l => (l.style.transform = `translate3d(${px}px,0,0) scale(1.03)`)); fg.style.transform = `translate3d(${(-mx * 46).toFixed(1)}px,0,0) scale(1.06)`; }
      // twinkling stars (night) at 30 fps on one canvas, mapped through the same viewBox camera
      starT += dt;
      if (starT > 1 / 30) {
        starT = 0;
        const cw = starc.clientWidth, ch = starc.clientHeight;
        if (starc.width !== cw) { starc.width = cw; starc.height = ch; waterc.width = cw; waterc.height = ch; }
        sx.clearRect(0, 0, cw, ch); wx.clearRect(0, 0, cw, ch);
        const day = K.isDay(), kk = Math.max(cw / vb[2], ch / vb[3]), ox0 = (cw - vb[2] * kk) / 2 - vb[0] * kk, oy0 = (ch - vb[3] * kk) / 2 - vb[1] * kk, now = performance.now() / 1000;
        wx.lineCap = 'round'; wx.lineWidth = Math.max(1, 2 * kk); wx.strokeStyle = day ? 'rgb(255,245,215)' : 'rgb(200,220,250)';
        for (const [x, y, len, d] of SHIM) { const ph = ((now + d) % 5) / 5, a = Math.sin(Math.PI * ph); if (a < .02) continue; wx.globalAlpha = a * (day ? .7 : .35); const dx = 26 * a; wx.beginPath(); wx.moveTo(ox0 + (x + dx) * kk, oy0 + y * kk); wx.lineTo(ox0 + (x + dx + len) * kk, oy0 + y * kk); wx.stroke(); }
        wx.fillStyle = day ? 'rgb(255,242,200)' : 'rgb(220,232,252)';
        for (const [x, y, w, d] of GLIT) { wx.globalAlpha = (.15 + .75 * (.5 - .5 * Math.cos(Math.PI * (now + d) / 2.6))) * (day ? .85 : .5); wx.fillRect(ox0 + x * kk, oy0 + y * kk, w * kk, 2.4 * kk); }
        wx.globalAlpha = 1;
        if (!K.isDay()) {
          const k = Math.max(cw / vb[2], ch / vb[3]), ox = (cw - vb[2] * k) / 2 - vb[0] * k, oy = (ch - vb[3] * k) / 2 - vb[1] * k, tt = performance.now() / 1000;
          sx.fillStyle = '#e6ecf8';
          for (const [x, y, rr, sp, ph] of STARS) { sx.globalAlpha = .25 + .75 * Math.abs(Math.sin(tt * sp + ph)); sx.beginPath(); sx.arc(ox + x * k, oy + y * k, rr * k, 0, 6.283); sx.fill(); }
          sx.globalAlpha = 1;
        }
      }
    });
  }
  K.pages['daily-life'] = {
    mount,
    enter() { task && task.start(); dust && dust.start(); wake(); },
    leave() { task && task.stop(); dust && dust.stop(); aliveT.forEach(clearTimeout); },
  };
})();

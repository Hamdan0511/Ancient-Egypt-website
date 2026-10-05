/* ═══════════════════════════════════════════════════════════════
   HISTORY — “The River of Time”
   A sticky Nile landscape (WebGL) that accumulates monuments as the
   reader travels through ten periods of Egyptian history.
═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const K = window.KEMET;

  /* ─── CONTENT (conventional chronology, Shaw ed. 2000) ─── */
  const P = [
    { id: 'predynastic', name: 'Predynastic Period', epithet: 'Before the kings', start: -5300, end: -3000, dyn: 'Naqada I – III', label: 'c. 5300 – 3000 BCE',
      summary: 'Farming communities settled along the Nile and in the Delta. In Upper Egypt the Naqada culture grew more stratified over two millennia, and by its final phase rulers at sites such as Hierakonpolis and Abydos commanded wealth, craftsmen and long-distance trade. Bone labels from tomb U-j at Abydos (c. 3200 BCE) carry some of the earliest known signs of writing.',
      ledger: [['Rulers', 'No unified kingship. Late regional rulers, sometimes grouped as “Dynasty 0”, are known from Abydos and Hierakonpolis.'],
        ['Developments', 'Cultivation of emmer and barley; cattle herding; painted pottery; lapis lazuli imported from as far as Afghanistan.'],
        ['Religion', 'Graves furnished with pots, food and figurines point to belief in a life after death.'],
        ['Architecture', 'Oval huts of reed, wattle and mud; elite tombs such as the “Painted Tomb” 100 at Hierakonpolis.'],
        ['Art', 'Boats, animals and hunters on pottery and rock faces; carved ivory combs and figurines.'],
        ['Daily life', 'Village life organised around the yearly flood, fishing, fowling and flax for linen.'],
        ['Major sites', 'Merimde, el-Badari, Naqada, Hierakonpolis (Nekhen), Abydos, Buto.']],
      img: 'met-predynastic-comb', tag: ['evidence', 'Archaeological evidence'] },
    { id: 'early', name: 'Early Dynastic Period', epithet: 'The Two Lands united', start: -3000, end: -2686, dyn: 'Dynasties 1 – 2', label: 'c. 3000 – 2686 BCE',
      summary: 'Upper and Lower Egypt were brought under a single king around 3000 BCE. The Narmer Palette shows the king wearing the white crown on one face and the red crown on the other, an image later Egyptians read as the founding of the state. Memphis became the seat of government, and writing spread into administration.',
      ledger: [['Rulers', 'Narmer, Aha, Djer, Den, Peribsen, Khasekhemwy.'],
        ['Developments', 'A national administration, taxation of harvests, and yearly records of royal events.'],
        ['Religion', 'The king is identified with the falcon god Horus; his name is written inside a serekh, a palace façade.'],
        ['Architecture', 'Royal tombs at Umm el-Qa’ab (Abydos); mudbrick mastabas with niched “palace façade” walls at Saqqara; Khasekhemwy’s great enclosure at Abydos.'],
        ['Art', 'The rules of royal imagery appear: the king striding, smiting enemies, at a larger scale than others.'],
        ['Daily life', 'Increasing specialisation: scribes, stone-vessel makers, potters and boatbuilders.'],
        ['Major sites', 'Abydos, Saqqara, Memphis, Hierakonpolis, Helwan.']],
      img: 'narmer', tag: ['interp', 'Interpretation'], tagNote: 'Whether the palette records a real conquest or a symbolic ideal is debated.' },
    { id: 'old', name: 'Old Kingdom', epithet: 'The age of the pyramids', start: -2686, end: -2160, dyn: 'Dynasties 3 – 8', label: 'c. 2686 – 2160 BCE',
      summary: 'For five centuries a centralised state ruled from Memphis. Djoser’s Step Pyramid at Saqqara, attributed by later tradition to his official Imhotep, is the first monumental building made entirely of stone. Sneferu’s experiments at Meidum and Dahshur led to the true pyramid, and his son Khufu raised the Great Pyramid at Giza.',
      ledger: [['Rulers', 'Djoser, Sneferu, Khufu, Khafre, Menkaure, Userkaf, Sahure, Unas, Pepi I, Pepi II.'],
        ['Developments', 'State-organised labour and quarrying; expeditions to Sinai, Nubia and Punt; a strong royal court.'],
        ['Religion', 'The cult of the sun god Ra rises (Fifth Dynasty sun temples at Abusir). The Pyramid Texts, first carved in the pyramid of Unas, are the oldest Egyptian religious texts.'],
        ['Architecture', 'Pyramid complexes with valley temples and causeways; stone mastabas of officials.'],
        ['Art', 'Canonical proportions; royal statues such as Khafre enthroned; reliefs of daily work in private tombs.'],
        ['Daily life', 'Organised work crews housed in towns such as the settlement south of the Giza plateau.'],
        ['Major sites', 'Saqqara, Meidum, Dahshur, Giza, Abusir.']],
      img: 'site-giza', tag: ['fact', 'Fact'] },
    { id: 'fip', name: 'First Intermediate Period', epithet: 'A divided land', start: -2160, end: -2055, dyn: 'Dynasties 9 – 11 (part)', label: 'c. 2160 – 2055 BCE',
      summary: 'Central authority weakened after the long reign of Pepi II. Kings based at Herakleopolis claimed the north while a Theban family rose in the south, and provincial governors acted with growing independence. Their tomb inscriptions boast of feeding their towns in hard years.',
      ledger: [['Rulers', 'Herakleopolitan kings (Dynasties 9–10), including Khety and Merykare; the Theban Intef I–III.'],
        ['Developments', 'Regional power centres; rivalry between Herakleopolis and Thebes.'],
        ['Religion', 'Funerary spells once reserved for kings appear on the coffins of officials (the Coffin Texts).'],
        ['Architecture', 'Provincial rock-cut tombs; Theban “saff” tombs with pillared façades.'],
        ['Art', 'Vigorous local workshops with distinctive, less formal styles.'],
        ['Daily life', 'Inscriptions such as Ankhtifi’s at Moalla describe famine relief; how literal they are is debated.'],
        ['Major sites', 'Herakleopolis, Thebes, Moalla, Asyut, Dendera.']],
      img: null, tag: ['debated', 'Debated'], tagNote: 'Lower Nile floods and climate stress are a leading theory for the collapse, not an established fact.' },
    { id: 'mk', name: 'Middle Kingdom', epithet: 'Order restored', start: -2055, end: -1650, dyn: 'Dynasties 11 (part) – 14', label: 'c. 2055 – 1650 BCE',
      summary: 'Mentuhotep II of Thebes reunified Egypt. His successors moved the capital to Itjtawy near Lisht, built fortresses at the Second Cataract, developed the Faiyum, and governed through a reformed administration. Later Egyptians regarded this period’s literature, written in Middle Egyptian, as classical.',
      ledger: [['Rulers', 'Mentuhotep II, Amenemhat I, Senwosret I, Senwosret III, Amenemhat III, Sobekneferu.'],
        ['Developments', 'Nubian forts (Buhen, Semna); land reclamation in the Faiyum; stronger central bureaucracy.'],
        ['Religion', 'Osiris’ cult centre at Abydos draws pilgrims; Amun of Thebes gains importance.'],
        ['Architecture', 'Mentuhotep II’s terraced temple at Deir el-Bahari; mudbrick-core pyramids at Lahun, Hawara and Dahshur; the White Chapel of Senwosret I at Karnak.'],
        ['Art', 'Strikingly human royal portraits, as in Senwosret III; fine jewellery from Lahun and Dahshur.'],
        ['Daily life', 'Tomb models show granaries, bakeries, boats and weavers; papyri from Lahun record town administration.'],
        ['Major sites', 'Thebes, Lisht, Lahun, Hawara, Dahshur, Beni Hasan, Buhen.']],
      img: 'met-senwosret3-face', tag: ['fact', 'Fact'] },
    { id: 'sip', name: 'Second Intermediate Period', epithet: 'Rulers of foreign lands', start: -1650, end: -1550, dyn: 'Dynasties 15 – 17', label: 'c. 1650 – 1550 BCE',
      summary: 'Egypt split again. The Hyksos, rulers of West Asian origin, governed the north from Avaris in the eastern Delta. The kingdom of Kush, centred at Kerma, controlled Lower Nubia, and a Theban dynasty held the land between. War between Thebes and Avaris ended this era.',
      ledger: [['Rulers', 'Hyksos kings Khyan and Apepi; Theban Seqenenre Tao and Kamose.'],
        ['Developments', 'Horse and chariot, the composite bow and new bronze-working techniques become common in Egypt.'],
        ['Religion', 'At Avaris the storm god of the Hyksos is identified with Seth.'],
        ['Architecture', 'Avaris (Tell el-Dab’a) grows into a large walled city with Near Eastern–style houses and burials.'],
        ['Art', 'Theban “rishi” coffins decorated with feathered wings.'],
        ['Daily life', 'Seqenenre Tao’s mummy shows fatal head wounds, consistent with battle or execution.'],
        ['Major sites', 'Avaris, Thebes, Kerma, Dra Abu el-Naga.']],
      img: null, tag: ['evidence', 'Archaeological evidence'], tagNote: 'Excavations by Manfred Bietak at Tell el-Dab’a identified Avaris.' },
    { id: 'nk', name: 'New Kingdom', epithet: 'Empire of the sun', start: -1550, end: -1069, dyn: 'Dynasties 18 – 20', label: 'c. 1550 – 1069 BCE',
      summary: 'Ahmose I expelled the Hyksos and opened Egypt’s most powerful age, with an empire from Nubia to the Levant. Hatshepsut and Thutmose III expanded trade and conquest, Akhenaten imposed worship of the Aten at a new capital, and Ramesses II fought the Hittites at Kadesh before making one of the earliest surviving peace treaties.',
      ledger: [['Rulers', 'Ahmose I, Hatshepsut, Thutmose III, Amenhotep III, Akhenaten, Tutankhamun, Seti I, Ramesses II, Ramesses III.'],
        ['Developments', 'Campaigns in the Levant (Megiddo, c. 1457 BCE); the Amarna Period; the Kadesh campaign (1274 BCE) and Egyptian–Hittite treaty (c. 1259 BCE).'],
        ['Religion', 'Amun-Ra is king of the gods at Karnak; the Opet festival; the Book of the Dead widely used.'],
        ['Architecture', 'Karnak and Luxor temples; royal tombs in the Valley of the Kings; temples at Deir el-Bahari, Medinet Habu and Abu Simbel.'],
        ['Art', 'Painted Theban tombs; the naturalism of Amarna; the burial equipment of Tutankhamun.'],
        ['Daily life', 'The tomb-builders’ village of Deir el-Medina, where workmen went on strike for late rations in Ramesses III’s 29th year.'],
        ['Major sites', 'Thebes (Karnak, Luxor, Valley of the Kings), Amarna, Memphis, Pi-Ramesses, Abu Simbel.']],
      img: 'site-karnak', tag: ['fact', 'Fact'] },
    { id: 'tip', name: 'Third Intermediate Period', epithet: 'Priests, Libyans & Kushites', start: -1069, end: -664, dyn: 'Dynasties 21 – 25', label: 'c. 1069 – 664 BCE',
      summary: 'Kingship divided between Tanis in the north and the High Priests of Amun at Thebes. Dynasties of Libyan descent followed, and in the late 8th century the Kushite king Piye marched north from Napata, uniting Egypt under the 25th Dynasty. Assyrian invasions, including the sack of Thebes in 664 BCE, ended Kushite rule in Egypt.',
      ledger: [['Rulers', 'Smendes, Psusennes I, Sheshonq I, Osorkon II, Piye, Shabaqo, Taharqo.'],
        ['Developments', 'Political fragmentation; Kushite reunification; Assyrian campaigns of Esarhaddon and Ashurbanipal.'],
        ['Religion', 'The God’s Wife of Amun at Thebes wields great influence; royal mummies are gathered into protective caches.'],
        ['Architecture', 'Royal tombs inside the temple precinct at Tanis; steep Kushite pyramids at el-Kurru and Nuri.'],
        ['Art', 'Fine bronze statuary; Kushite rulers revive Old Kingdom styles.'],
        ['Daily life', 'Richly painted coffins and papyri for priestly families at Thebes.'],
        ['Major sites', 'Tanis, Thebes, Bubastis, Napata, el-Kurru.']],
      img: 'met-henettawy-coffin', tag: ['evidence', 'Archaeological evidence'], tagNote: 'Pierre Montet found the intact royal tombs of Tanis in 1939–40.' },
    { id: 'late', name: 'Late Period', epithet: 'The last native kings', start: -664, end: -332, dyn: 'Dynasties 26 – 31', label: '664 – 332 BCE',
      summary: 'Psamtik I reunified Egypt from Sais and began a revival that looked back to Old Kingdom models. Greek traders and mercenaries settled at Naukratis. Persia conquered Egypt in 525 BCE; native rule returned in 404 BCE and ended in 343 BCE, when the Persians defeated Nectanebo II, the last native Egyptian pharaoh.',
      ledger: [['Rulers', 'Psamtik I, Necho II, Amasis, Cambyses II and Darius I (Persian), Nectanebo I, Nectanebo II.'],
        ['Developments', 'The Saite revival; Greek presence at Naukratis; Necho II’s canal project toward the Red Sea; two periods of Persian rule.'],
        ['Religion', 'Animal cults flourish: millions of mummified ibises, falcons and cats were offered at Saqqara and Tuna el-Gebel.'],
        ['Architecture', 'The Temple of Hibis in Kharga Oasis; Thirtieth Dynasty gateways and the kiosk of Nectanebo I at Philae.'],
        ['Art', 'Archaising sculpture with a polished, hard-stone finish.'],
        ['Daily life', 'Demotic script used for contracts, letters and administration.'],
        ['Major sites', 'Sais, Naukratis, Saqqara, Hibis, Elephantine, Philae.']],
      img: 'met-horus-nectanebo', tag: ['fact', 'Fact'] },
    { id: 'ptol', name: 'Ptolemaic Period', epithet: 'Greek pharaohs of Egypt', start: -332, end: -30, dyn: 'Macedonian & Ptolemaic', label: '332 – 30 BCE',
      summary: 'Alexander the Great took Egypt in 332 BCE and founded Alexandria. After his death, his general Ptolemy founded a dynasty that ruled as pharaohs while governing in Greek. Alexandria’s Library and lighthouse became famous across the Mediterranean, and great temples rose at Edfu, Dendera and Philae. Cleopatra VII’s death in 30 BCE made Egypt a Roman province.',
      ledger: [['Rulers', 'Alexander III, Ptolemy I Soter, Ptolemy II Philadelphus, Ptolemy V, Cleopatra VII.'],
        ['Developments', 'Greek-speaking administration and army; the Mouseion and Library; the Pharos lighthouse.'],
        ['Religion', 'The Greco-Egyptian god Serapis; traditional cults continue; the Isis temple at Philae.'],
        ['Architecture', 'A Greek-planned capital beside Egyptian-style temples with composite floral capitals.'],
        ['Art', 'Royal portraits made in both Egyptian and Greek styles.'],
        ['Daily life', 'A bilingual society. The Rosetta Stone (196 BCE) records one decree in hieroglyphs, Demotic and Greek.'],
        ['Major sites', 'Alexandria, Memphis, Edfu, Dendera, Kom Ombo, Philae.']],
      img: 'rosetta', tag: ['fact', 'Fact'] },
  ];

  /* rail scale: predynastic compressed to 14% of width, rest proportional */
  const railPos = y => (y <= -3000 ? ((y + 5300) / 2300) * 14 : 14 + ((y + 3000) / 2970) * 86);

  const SITES = [
    ['site-saqqara', 'Saqqara', 'Old Kingdom', 'The Step Pyramid of Djoser, c. 2650 BCE.'],
    ['site-giza', 'Giza', 'Old Kingdom', 'The pyramids of Khufu, Khafre and Menkaure.'],
    ['site-deir-el-bahari', 'Deir el-Bahari', 'Middle & New Kingdom', 'Terraced temples of Mentuhotep II and Hatshepsut.'],
    ['site-karnak', 'Karnak', 'Middle Kingdom → Roman', 'Added to for about 2,000 years; the Great Hypostyle Hall is Ramesside.'],
    ['site-valley-kings', 'Valley of the Kings', 'New Kingdom', 'Royal rock-cut tombs from Thutmose I to Ramesses XI.'],
    ['site-abu-simbel', 'Abu Simbel', 'New Kingdom', 'Ramesses II’s temples, relocated 1964–68.'],
    ['site-philae', 'Philae', 'Late → Roman', 'Temple of Isis, the last stronghold of traditional cult.'],
    ['site-alexandria', 'Alexandria', 'Ptolemaic', 'The Qaitbay citadel stands on the site of the Pharos.'],
  ];

  /* ─── NILE LANDSCAPE SHADER ─── */
  const FRAG = `
uniform vec2 uRes; uniform float uTime, uDay, uEra, uMx, uMy;
varying vec2 vUv;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
const float H=.40;
float riverC(float d){return 1.15*sin(d*.17+.4)+.55*sin(d*.43+2.1);}
vec3 skyCol(vec2 uv,float asp,vec2 sun){
  float sy=clamp((uv.y-H)/(1.-H),0.,1.);
  vec3 nTop=vec3(.012,.03,.07),nHor=vec3(.06,.12,.2);
  vec3 dTop=vec3(.36,.55,.72),dHor=vec3(.99,.83,.58);
  vec3 c=mix(mix(nHor,nTop,pow(sy,.55)),mix(dHor,dTop,pow(sy,.7)),uDay);
  vec2 q=vec2((uv.x-sun.x)*asp,uv.y-sun.y);float r=length(q);
  c+=mix(vec3(.25,.32,.45)*.35,vec3(1.,.72,.38)*.75,uDay)*exp(-r*mix(5.5,3.2,uDay));
  c+=mix(vec3(.6,.7,.85)*.2,vec3(1.,.9,.7)*.5,uDay)*exp(-r*mix(26.,18.,uDay));
  return c;
}
void main(){
  vec2 uv=vUv; float asp=uRes.x/uRes.y; float t=uTime;
  vec2 sun=vec2(mix(.73,.68,uDay),H+mix(.33,.13,uDay));
  vec3 col;
  // far ridge: Theban-like cliffs on the west (left)
  float rx=uv.x*asp;
  float ridge=H+.012+.016*fbm(vec2(rx*2.2,1.))+.05*smoothstep(.55,.0,uv.x)*(.6+.4*fbm(vec2(rx*5.,3.)))+.012*smoothstep(.6,1.,uv.x)*fbm(vec2(rx*3.,7.));
  if(uv.y>H){
    col=skyCol(uv,asp,sun);
    // stars + milky way (night)
    vec2 sp=uv*vec2(asp,1.)*170.; vec2 ci=floor(sp); float sh=h21(ci);
    float star=step(.986,sh)*smoothstep(.5,.0,length(fract(sp)-.5))*(.55+.45*sin(t*(1.+sh*3.)+sh*40.));
    float mw=fbm(vec2(rx*1.6+uv.y*2.2,uv.y*3.))*smoothstep(.35,.0,abs(uv.y-.78+ (uv.x-.5)*.55));
    col+=(1.-uDay)*(vec3(.85,.9,1.)*star*smoothstep(H,H+.15,uv.y)+vec3(.16,.2,.32)*mw*.55);
    // sun / moon disc
    vec2 q=vec2((uv.x-sun.x)*asp,uv.y-sun.y);float r=length(q);
    float moon=smoothstep(.034,.031,r); float crat=fbm(q*60.);
    col=mix(col,mix(vec3(.86,.89,.95)*(.85+.15*crat),vec3(1.,.94,.78),uDay),moon);
    // day clouds
    float cl=fbm(vec2(rx*1.3+t*.004,uv.y*9.))*smoothstep(H+.05,H+.3,uv.y)*smoothstep(.98,.6,uv.y);
    col=mix(col,mix(vec3(.2,.25,.35),vec3(1.,.86,.72),uDay),smoothstep(.55,.8,cl)*mix(.15,.5,uDay));
    // ridge silhouette
    if(uv.y<ridge){
      float shade=fbm(vec2(rx*14.,uv.y*30.));
      vec3 rn=mix(vec3(.03,.05,.09),vec3(.08,.11,.17),shade), rd=mix(vec3(.72,.55,.42),vec3(.86,.68,.5),shade);
      col=mix(col,mix(rn,rd,uDay),.92);
    }
  } else {
    float z=H-uv.y; float d=.11/(z+.004);
    float wx=(uv.x-.5)*asp*d*8.2+uMx*.55;
    float dx=wx-riverC(d);
    float fog=1.-exp(-d*.045);
    vec3 hz=skyCol(vec2(uv.x,H+.01),asp,sun);
    float W=1.0;
    if(abs(dx)<W){
      // water: mirrored sky + ripples + sun/moon path
      vec2 m=vec2(uv.x,H+z*.55);
      vec3 refl=skyCol(m,asp,sun);
      float n=fbm(vec2(dx*2.6,d*5.-t*.35));
      float n2=vn(vec2(uv.x*asp*380./(1.+d*.02),d*26.-t*1.4));
      float path=exp(-pow((uv.x-sun.x)*asp*(4.+28.*z),2.));
      float spark=pow(n2,7.)*path*mix(1.4,3.,uDay);
      col=refl*mix(.5,.72,uDay)*(.85+.3*n);
      col=mix(col,mix(vec3(.02,.05,.09),vec3(.18,.34,.42),uDay),.35);
      col+=mix(vec3(.75,.82,.95),vec3(1.,.82,.48),uDay)*(path*.45*(.6+.6*n)+spark);
      col*=smoothstep(W,W*.82,abs(dx))*.35+.65;
    } else {
      float side=sign(dx); float ax=abs(dx)-W;
      float fieldW= side>0. ? 7.5+uEra*.55 : 1.3+uEra*.05;
      float dune=fbm(vec2(wx*.22,d*.5)); float rip=vn(vec2(wx*1.4,d*3.1));
      vec3 desertN=mix(vec3(.075,.095,.15),vec3(.16,.18,.26),dune)+vec3(.025,.03,.05)*rip;
      vec3 desertD=mix(vec3(.74,.56,.36),vec3(.9,.73,.5),dune)*(.92+.12*rip);
      vec3 g=mix(desertN,desertD,uDay);
      if(ax<.22){ // reeds / papyrus margin
        g=mix(mix(vec3(.02,.05,.04),vec3(.2,.3,.12),uDay),g,0.)*(.8+.3*vn(vec2(wx*9.,d*9.)));
      } else if(ax<fieldW){
        vec2 cell=vec2(ax*.85,d*1.25); vec2 ci=floor(cell); float hh=h21(ci+side*13.);
        vec3 fN=mix(vec3(.03,.065,.05),vec3(.06,.1,.075),hh);
        vec3 fD=mix(vec3(.3,.4,.15),vec3(.55,.56,.22),hh*hh);
        vec3 f=mix(fN,fD,uDay);
        vec2 fe=abs(fract(cell)-.5); float canal=smoothstep(.47,.5,max(fe.x,fe.y*1.4))*smoothstep(25.,4.,d);
        f=mix(f,mix(vec3(.01,.03,.05),vec3(.32,.42,.4),uDay),canal*.8);
        float edge=smoothstep(fieldW,fieldW-.6,ax);
        g=mix(g,f,edge);
        // settlement lamps (night) multiply as civilisation grows
        vec2 lc=vec2(ax*.55,d*.65); vec2 li=floor(lc); float lh=h21(li*1.7+side);
        float on=step(lh,.02+uEra*.022)*step(.6,ax)*(side>0.?1.:.35);
        float ld=length((fract(lc)-.5)*vec2(1.,1.));
        g+= (1.-uDay)*on*vec3(1.,.62,.25)*smoothstep(.09,.0,ld)*(.7+.3*sin(t*3.+lh*50.))*1.6;
      }
      // moon/sun glint on desert dunes
      g+=mix(vec3(.05,.07,.1),vec3(.12,.08,.02),uDay)*pow(dune,3.)*.8;
      col=g;
    }
    col=mix(col,hz*mix(.85,1.,uDay),fog*mix(.8,.9,uDay));
  }
  // vignette & subtle grade
  vec2 v=uv-.5; col*=1.-dot(v,v)*mix(.9,.55,uDay);
  gl_FragColor=vec4(pow(col,vec3(mix(1.05,.95,uDay))),1.);
}`;

  /* ─── MONUMENT SILHOUETTES (viewBox 1600×500, horizon at y=500) ─── */
  function monumentsSVG() {
    const huts = [330, 362, 395, 1050, 1082, 1118].map((x, i) => `<path d="M${x - 16} 500 Q${x - 16} ${478 - (i % 2) * 4} ${x} ${474 - (i % 3) * 3} Q${x + 16} ${478 - (i % 2) * 4} ${x + 16} 500Z"/>`).join('');
    const niches = Array.from({ length: 14 }, (_, i) => `<rect x="${452 + i * 10}" y="466" width="4" height="34" class="m-cut"/>`).join('');
    const step = [0, 1, 2, 3, 4, 5].map(i => `<rect x="${120 + i * 14}" y="${500 - (i + 1) * 20}" width="${240 - i * 28}" height="20"/>`).join('');
    const cols = Array.from({ length: 9 }, (_, i) => `<rect x="${1010 + i * 22}" y="${418 + (i % 2) * 6}" width="12" height="${82 - (i % 2) * 6}"/><rect x="${1006 + i * 22}" y="${412 + (i % 2) * 6}" width="20" height="7"/>`).join('');
    const kush = [[1330, 70], [1362, 92], [1398, 64], [1428, 80]].map(([x, h]) => `<polygon points="${x - 14},500 ${x},${500 - h} ${x + 14},500"/>`).join('');
    const palms = [700, 735, 868, 905, 950, 640].map((x, i) => `<g class="m-palm" style="--sway:${(i % 3) * .7}s"><path d="M${x} 500 Q${x + 3} 470 ${x + 1} ${448 - i % 2 * 8}" stroke-width="3" fill="none" class="m-stroke"/><path d="M${x + 1} ${448 - i % 2 * 8} q-22 2 -30 14 M${x + 1} ${448 - i % 2 * 8} q20 0 30 12 M${x + 1} ${448 - i % 2 * 8} q-14 -10 -26 -6 M${x + 1} ${448 - i % 2 * 8} q14 -10 26 -5 M${x + 1} ${448 - i % 2 * 8} q2 -14 -4 -20" stroke-width="2.4" fill="none" class="m-stroke"/></g>`).join('');
    return `<svg class="hist-mon" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="hmRim" x1="0" x2="1"><stop offset="0" class="rim-a"/><stop offset=".55" class="rim-b"/><stop offset="1" class="rim-c"/></linearGradient>
      </defs>
      <g class="m-grp" data-from="0" data-until="2">${huts}</g>
      <g class="m-grp" data-from="1" data-until="4"><rect x="446" y="462" width="148" height="38"/>${niches}</g>
      <g class="m-grp m-far" data-from="2">${step}</g>
      <g class="m-grp" data-from="2">
        <polygon points="390,500 560,306 730,500" class="m-pyr"/><polygon points="560,306 730,500 600,500" class="m-pyr-shade"/>
        <polygon points="300,500 430,355 560,500" class="m-pyr m-far2"/><polygon points="430,355 560,500 465,500" class="m-pyr-shade"/>
        <polygon points="250,500 300,440 350,500" class="m-pyr m-far2"/>
      </g>
      <g class="m-grp m-far" data-from="3" data-until="5"><rect x="1240" y="470" width="140" height="30"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${1250 + i * 26}" y="478" width="10" height="22" class="m-cut"/>`).join('')}</g>
      <g class="m-grp m-far" data-from="4"><path d="M30 500 L95 418 Q100 412 105 418 L170 500Z" class="m-pyr m-erode"/><g><rect x="760" y="476" width="56" height="24"/><rect x="772" y="462" width="34" height="14"/><rect x="782" y="452" width="16" height="10"/></g></g>
      <g class="m-grp m-far" data-from="5" data-until="7"><rect x="1300" y="472" width="250" height="28"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${1300 + i * 48}" y="462" width="14" height="38"/>`).join('')}</g>
      <g class="m-grp" data-from="6">
        <polygon points="930,500 948,380 1030,380 1048,500"/><polygon points="1052,500 1070,380 1152,380 1170,500"/>
        <rect x="1030" y="430" width="22" height="70" class="m-cut"/>
        <polygon points="1186,500 1192,330 1196,318 1200,330 1206,500"/><polygon points="1218,500 1223,356 1227,345 1231,356 1236,500"/>
        ${cols}
        <g class="m-memnon"><rect x="604" y="452" width="22" height="48"/><rect x="600" y="444" width="30" height="10"/><rect x="608" y="432" width="14" height="14"/><rect x="644" y="452" width="22" height="48"/><rect x="640" y="444" width="30" height="10"/><rect x="648" y="432" width="14" height="14"/></g>
      </g>
      <g class="m-grp m-far" data-from="7">${kush}</g>
      <g class="m-grp" data-from="8"><rect x="1450" y="488" width="96" height="12"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${1456 + i * 20}" y="${452}" width="8" height="36"/><path d="M${1453 + i * 20} 452 h14 l-2 -6 h-10z"/>`).join('')}<rect x="1450" y="440" width="96" height="6"/></g>
      <g class="m-grp" data-from="9">
        <rect x="1250" y="488" width="150" height="12"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${1258 + i * 24}" y="446" width="9" height="42"/>`).join('')}<rect x="1250" y="438" width="150" height="8"/><polygon points="1250,438 1325,410 1400,438"/>
        <rect x="1556" y="380" width="40" height="120"/><polygon points="1560,380 1564,318 1588,318 1592,380"/><rect x="1566" y="282" width="20" height="36"/><rect x="1572" y="266" width="8" height="16"/>
        <circle cx="1576" cy="262" r="5" class="m-fire"/>
      </g>
      <g class="m-grp m-palms" data-from="0">${palms}</g>
    </svg>`;
  }

  /* ─── MARKUP ─── */
  function template() {
    const rail = P.map((p, i) => {
      const a = railPos(p.start), b = railPos(p.end);
      return `<button class="hist-rail__seg" data-i="${i}" style="left:${a}%;width:${b - a}%" aria-label="${K.esc(p.name)}, ${K.esc(p.label)}"><span class="hist-rail__lbl">${K.esc(p.name.replace(' Period', ''))}<em>${K.esc(p.label)}</em></span></button>`;
    }).join('');
    const ticks = [-5000, -4000, -3000, -2500, -2000, -1500, -1000, -500, -30].map(y => `<span class="hist-rail__tick" style="left:${railPos(y)}%">${y === -30 ? '30' : Math.abs(y)}</span>`).join('');
    const periods = P.map((p, i) => `
      <article class="hist-period" id="period-${p.id}" data-i="${i}" aria-labelledby="ph-${p.id}">
        <div class="hist-period__panel">
          <p class="k-eyebrow">${K.esc(p.label)} · ${K.esc(p.dyn)}</p>
          <h2 class="k-h2" id="ph-${p.id}">${K.esc(p.name)}</h2>
          <p class="hist-epithet">${K.esc(p.epithet)}</p>
          <div class="k-rule"></div>
          <p class="k-body">${K.esc(p.summary)}</p>
          ${p.tag ? `<p class="hist-note">${K.tag(p.tag[0], p.tag[1])}${p.tagNote ? ` <span>${K.esc(p.tagNote)}</span>` : ''}</p>` : ''}
          <dl class="hist-ledger">${p.ledger.map(([k, v]) => `<div><dt>${K.esc(k)}</dt><dd>${K.esc(v)}</dd></div>`).join('')}</dl>
          ${p.img ? `<figure class="hist-fig">${K.img(p.img, { sizes: '(max-width:900px) 90vw, 420px' })}<figcaption>${K.creditLink(p.img)}</figcaption></figure>` : ''}
        </div>
      </article>`).join('');
    return `
    <section class="hist-journey" aria-label="The River of Time: an interactive journey through ten periods">
      <div class="hist-stage" aria-hidden="true">
        <div class="hist-sky-fallback"></div>
        <canvas class="hist-gl k-layer"></canvas>
        <div class="hist-mon-wrap">${monumentsSVG()}</div>
        <div class="hist-dustpuff"></div>
        <canvas class="hist-boats k-layer"></canvas>
        <canvas class="hist-dust k-layer"></canvas>
        <div class="k-vignette"></div>
        <div class="hist-hud"><span class="hist-hud__era"></span><span class="hist-hud__year"></span></div>
      </div>
      <div class="hist-rail" role="group" aria-label="Timeline: jump to a period">
        <div class="hist-rail__bar">${rail}<span class="hist-rail__now"></span></div>
        <div class="hist-rail__ticks">${ticks}<span class="hist-rail__note">BCE · Predynastic compressed</span></div>
      </div>
      <div class="hist-track">
        <header class="hist-hero">
          <div class="hist-hero__inner">
            <p class="k-eyebrow" data-reveal>The Chronicle · c. 5300 – 30 BCE</p>
            <h1 class="k-display" data-reveal style="--d:.1s">The River<br>of Time</h1>
            <p class="k-lede" data-reveal style="--d:.25s">Along a single river, one civilisation lasted for three thousand years. Travel downstream through ten periods and watch Egypt build itself on the land.</p>
            <div class="hist-hero__meta" data-reveal style="--d:.4s">
              <span><b>West bank</b> desert and necropolis, where the sun sets</span>
              <span><b>East bank</b> fields, towns and temples</span>
            </div>
            <a class="k-btn" href="#period-predynastic" data-reveal style="--d:.55s" data-jump="0">Begin the descent <span aria-hidden="true">↓</span></a>
          </div>
        </header>
        ${periods}
      </div>
    </section>

    <section class="k-section hist-sites" aria-labelledby="hs-title">
      <div class="k-wrap k-wrap--wide">
        <p class="k-eyebrow" data-reveal>Places that still stand</p>
        <h2 class="k-h2" id="hs-title" data-reveal>Key sites along the river</h2>
        <p class="k-body" data-reveal>Each period left its mark in stone, mudbrick and painted plaster. These sites are where the chronology becomes physical. Follow them on the <a href="#/exploration">expedition map</a>.</p>
      </div>
      <div class="hist-strip" tabindex="0" aria-label="Key sites, scroll horizontally">
        ${SITES.map(([k, n, per, d], i) => `<figure class="hist-site" data-reveal style="--d:${i * .06}s">${K.img(k, { sizes: '(max-width:700px) 80vw, 420px' })}<figcaption><span class="k-eyebrow">${K.esc(per)}</span><strong>${K.esc(n)}</strong><span>${K.esc(d)}</span>${K.creditLink(k)}</figcaption></figure>`).join('')}
      </div>
    </section>

    <section class="k-section hist-coda" aria-labelledby="hc-title">
      <div class="k-wrap hist-coda__grid">
        <div>
          <p class="k-eyebrow" data-reveal>After Cleopatra</p>
          <h2 class="k-h2" id="hc-title" data-reveal>The river kept flowing</h2>
        </div>
        <div class="k-body" data-reveal style="--d:.15s">
          <p>Roman emperors were still shown as pharaohs on temple walls, and the old gods were worshipped for centuries more. The last dated hieroglyphic inscription was carved at Philae on 24 August <strong>394 CE</strong>. The last known Demotic graffito there dates to <strong>452 CE</strong>. The language itself survived as <strong>Coptic</strong>, written in Greek letters, and is still used in the liturgy of the Coptic Church.</p>
          <p>Egyptian history did not run as one steady line. Strong centralised periods (the “Kingdoms”) alternated with times of division (the “Intermediate Periods”). The division into dynasties comes from Manetho, an Egyptian priest who wrote in Greek in the 3rd century BCE, and modern historians still use it.</p>
        </div>
        <ol class="hist-coda__line" data-reveal style="--d:.25s">
          <li><b>30 BCE</b> Egypt becomes a Roman province</li>
          <li><b>394 CE</b> Last hieroglyphic inscription, Philae</li>
          <li><b>452 CE</b> Last Demotic graffito, Philae</li>
          <li><b>641 CE</b> Arab conquest of Egypt</li>
          <li><b>1822</b> Champollion announces his decipherment</li>
        </ol>
      </div>
    </section>
    ${K.sources([
      { t: 'The Oxford History of Ancient Egypt, ed. Ian Shaw (Oxford University Press, 2000)', d: 'chronology used throughout' },
      { t: 'Heilbrunn Timeline of Art History: Egypt', url: 'https://www.metmuseum.org/toah/', d: 'The Metropolitan Museum of Art' },
      { t: 'British Museum: Ancient Egypt collection & research', url: 'https://www.britishmuseum.org/collection/death-and-memory/ancient-egypt' },
      { t: 'G. Dreyer, Umm el-Qaab I: Das prädynastische Königsgrab U-j (1998)', d: 'early writing at Abydos' },
      { t: 'M. Bietak, Avaris: The Capital of the Hyksos (British Museum Press, 1996)' },
      { t: 'A. G. McDowell, Village Life in Ancient Egypt (Oxford, 1999)', d: 'Deir el-Medina and the strike papyrus' },
    ])}
    ${K.footer('pharaohs', 'exploration')}`;
  }

  /* ─── BEHAVIOUR ─── */
  let el, gl = null, glTask = null, dust = null, boatsTask = null, onScroll, unvis = [];
  let era = 0, eraTarget = 0, dayMix = 0, dayTarget = 0, mx = 0, mxT = 0, yearShown = null;
  const state = { idx: -2, prog: 0 };

  function mount(root) {
    el = root;
    el.innerHTML = template();
    const stage = K.$('.hist-stage', el);
    initGL();
    dust = K.dust(K.$('.hist-dust', el), { count: 60, rise: .05, drift: .22 });
    initBoats();
    dayMix = dayTarget = K.isDay() ? 1 : 0;
    K.on('theme', d => { dayTarget = d ? 1 : 0; });

    // timeline rail + jump links
    const jump = i => {
      const t = K.$(`#period-${P[i].id}`, el);
      if (t) t.scrollIntoView({ behavior: K.env.reduced ? 'auto' : 'smooth', block: 'start' });
    };
    K.$$('.hist-rail__seg', el).forEach(b => b.addEventListener('click', () => jump(+b.dataset.i)));
    K.$$('[data-jump]', el).forEach(a => a.addEventListener('click', e => { e.preventDefault(); jump(+a.dataset.jump); }));
    K.$$('.hist-site', el).forEach(f => K.tilt(f, 5));

    if (!K.env.touch) window.addEventListener('pointermove', e => { mxT = (e.clientX / window.innerWidth - .5) * 2; }, { passive: true });

    // one update per frame, using cached panel offsets (no layout reads while scrolling)
    let queued = false;
    onScroll = e => { if (e && e.type === 'resize') measured = null; if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; update(); }); };
    let stageVisible = true, lastMT = '';
    const monEl = K.$('.hist-mon', el);
    glTask = K.loop((dt, t) => {
      if (K.route !== 'history') return;
      era += (eraTarget - era) * Math.min(1, dt * 1.6);
      dayMix += (dayTarget - dayMix) * Math.min(1, dt * 2.2);
      mx += (mxT - mx) * Math.min(1, dt * 1.5);
      if (gl && stageVisible) {
        adapt(dt);
        gl.resize();
        gl.set('uTime', K.env.reduced ? 10 : t); gl.set('uDay', dayMix); gl.set('uEra', era); gl.set('uMx', mx); gl.set('uMy', 0);
        gl.draw();
      }
      const mt = `translate3d(${(-mx * 8).toFixed(1)}px,0,0)`;
      if (mt !== lastMT) { lastMT = mt; monEl.style.transform = mt; }
    });
    unvis.push(K.whenVisible(K.$('.hist-journey', el), v => { stageVisible = v; }));
  }

  // the GL context lives only while the page is shown (fresh canvas each time; freed on leave)
  let adapt = () => {};
  function initGL() {
    const old = K.$('.hist-gl', el), c = document.createElement('canvas');
    c.className = old.className; c.setAttribute('aria-hidden', 'true'); old.replaceWith(c);
    gl = K.glQuad(c, FRAG, { scale: K.env.tier === 'high' ? .9 : K.env.tier === 'mid' ? .7 : .55 });
    K.$('.hist-stage', el).classList.toggle('no-gl', !gl);
    adapt = gl ? K.adaptive(gl, .4, K.env.tier === 'high' ? .9 : K.env.tier === 'mid' ? .75 : .55) : () => {};
  }

  let measured = null;
  function measure() {
    const sy = window.scrollY;
    const panels = K.$$('.hist-period', el).map(p => { const r = p.getBoundingClientRect(); return { top: r.top + sy, h: r.height }; });
    const j = K.$('.hist-journey', el).getBoundingClientRect();
    measured = { panels, jTop: j.top + sy, jBottom: j.bottom + sy, stage: K.$('.hist-stage', el), rail: K.$('.hist-rail', el) };
  }
  function update() {
    if (!measured) measure();
    const vh = window.innerHeight, sy = window.scrollY;
    let idx = -1, prog = 0;
    measured.panels.forEach((p, i) => {
      const top = p.top - sy;
      if (top < vh * .55) { idx = i; prog = K.clamp((vh * .55 - top) / Math.max(1, p.h), 0, 1); }
    });
    const stage = measured.stage;
    const jr = { top: measured.jTop - sy, bottom: measured.jBottom - sy };
    stage.classList.toggle('is-past', jr.bottom < vh * 0.6);
    measured.rail.classList.toggle('is-on', jr.top < -vh * .4 && jr.bottom > vh * .8);
    if (idx !== state.idx) {
      state.idx = idx;
      eraTarget = Math.max(0, idx);
      stage.dataset.era = String(idx);
      K.$$('.m-grp', el).forEach(g => {
        const from = +g.dataset.from, until = g.dataset.until != null ? +g.dataset.until : 99;
        const ii = Math.max(idx, 0);
        const up = ii >= from && ii <= until;
        if (up && !g.classList.contains('is-up') && idx >= 0) puff(g);
        g.classList.toggle('is-up', up);
        g.classList.toggle('is-fading', idx > until);
      });
      K.$$('.hist-rail__seg', el).forEach((b, i) => { b.classList.toggle('is-active', i === idx); b.setAttribute('aria-current', i === idx ? 'step' : 'false'); });
      const hud = K.$('.hist-hud', el);
      hud.classList.toggle('is-on', idx >= 0);
      if (idx >= 0) K.$('.hist-hud__era', el).textContent = P[idx].name;
    }
    if (idx >= 0) {
      const p = P[idx];
      const y = Math.round(K.lerp(p.start, p.end, prog) / 10) * 10;
      if (y !== yearShown) { yearShown = y; K.$('.hist-hud__year', el).textContent = 'c. ' + K.yearLabel(y); }
      K.$('.hist-rail__now', el).style.left = railPos(K.lerp(p.start, p.end, prog)) + '%';
    }
  }

  function puff(g) {
    if (K.env.reduced) return;
    const box = K.$('.hist-dustpuff', el);
    const b = g.getBoundingClientRect(), sr = K.$('.hist-stage', el).getBoundingClientRect();
    if (!b.width) return;
    for (let i = 0; i < 5; i++) {
      const s = document.createElement('span');
      s.style.left = (b.left - sr.left + b.width * (.15 + Math.random() * .7)) + 'px';
      s.style.top = (b.bottom - sr.top - 6) + 'px';
      s.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
      s.style.animationDelay = (i * .08) + 's';
      box.appendChild(s);
      setTimeout(() => s.remove(), 2600);
    }
  }

  /* boats drifting on the river (same projection as the shader) */
  function initBoats() {
    const c = K.$('.hist-boats', el), ctx = c.getContext('2d');
    const boats = [{ d: 3.2, off: .25, v: .05, sail: 1 }, { d: 9, off: -.3, v: -.04, sail: 1 }, { d: 18, off: .1, v: .06, sail: 0 }];
    const riverC = d => 1.15 * Math.sin(d * .17 + .4) + .55 * Math.sin(d * .43 + 2.1);
    let visible = true;
    unvis.push(K.whenVisible(c, v => (visible = v)));
    boatsTask = K.loop(dt => {
      if (!visible || K.route !== 'history') return;
      const r = c.getBoundingClientRect(), dpr = Math.min(K.env.dpr, 1.5);
      if (c.width !== Math.round(r.width * dpr)) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
      const W = c.width, Hh = c.height, asp = W / Hh;
      ctx.clearRect(0, 0, W, Hh);
      const day = K.isDay();
      boats.forEach(b => {
        if (!K.env.reduced) b.d += b.v * dt;
        if (b.d < 2.2) b.d = 24; if (b.d > 26) b.d = 2.6;
        const z = .11 / b.d - .004;
        const uy = .40 - z;
        const ux = .5 + (riverC(b.d) + b.off - mx * .55) / (asp * b.d * 8.2);
        const x = ux * W, y = (1 - uy) * Hh;
        const s = Math.min(2.2, 1.1 / b.d) * Hh * .05;
        ctx.save(); ctx.translate(x, y);
        ctx.globalAlpha = Math.min(1, 1.6 - b.d / 18);
        ctx.fillStyle = day ? 'rgba(52,32,14,.9)' : 'rgba(4,8,14,.95)';
        ctx.beginPath(); ctx.moveTo(-s, -s * .08); ctx.quadraticCurveTo(0, s * .28, s, -s * .08); ctx.quadraticCurveTo(s * 1.15, -s * .3, s * 1.05, -s * .42); ctx.lineTo(s * .7, -s * .12); ctx.lineTo(-s * .7, -s * .12); ctx.lineTo(-s * 1.05, -s * .42); ctx.quadraticCurveTo(-s * 1.15, -s * .3, -s, -s * .08); ctx.fill();
        if (b.sail) {
          ctx.fillRect(-s * .025, -s * 1.7, s * .05, s * 1.6);
          ctx.fillStyle = day ? 'rgba(232,214,176,.85)' : 'rgba(70,84,110,.6)';
          ctx.beginPath(); ctx.moveTo(-s * .42, -s * 1.62); ctx.lineTo(s * .42, -s * 1.62); ctx.quadraticCurveTo(s * .5, -s * 1.1, s * .36, -s * .55); ctx.lineTo(-s * .36, -s * .55); ctx.quadraticCurveTo(-s * .5, -s * 1.1, -s * .42, -s * 1.62); ctx.fill();
          ctx.fillStyle = day ? 'rgba(52,32,14,.9)' : 'rgba(4,8,14,.95)';
          ctx.fillRect(-s * .48, -s * 1.66, s * .96, s * .04); ctx.fillRect(-s * .4, -s * .57, s * .8, s * .035);
        }
        if (!day) { ctx.fillStyle = 'rgba(255,170,80,.9)'; ctx.beginPath(); ctx.arc(s * .6, -s * .3, Math.max(1, s * .05), 0, 6.28); ctx.fill(); }
        // reflection
        ctx.globalAlpha *= .25; ctx.scale(1, -.5); ctx.fillStyle = day ? 'rgba(52,32,14,.9)' : 'rgba(0,0,0,.9)';
        ctx.fillRect(-s * .8, s * .1, s * 1.6, s * .25);
        ctx.restore();
      });
    });
  }

  K.pages.history = {
    mount,
    enter() { if (!gl && K.webglOK) initGL(); measured = null; window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); requestAnimationFrame(() => { measured = null; update(); }); setTimeout(() => { measured = null; update(); }, 1200); glTask && glTask.start(); boatsTask && boatsTask.start(); dust && dust.start(); },
    leave() { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); glTask && glTask.stop(); if (gl) { gl.dispose(); gl = null; } boatsTask && boatsTask.stop(); dust && dust.stop(); },
  };
})();

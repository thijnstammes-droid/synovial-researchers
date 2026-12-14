const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const header = document.querySelector('.site-header');
const heroVisual = document.querySelector('.hero-visual');
const scrollProgress = document.querySelector('.scroll-progress');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Translations ---------------- */
const translations = {
  en: {
    "meta.title": "Synovial Researchers | Knee Biomechanics",
    "meta.description": "Synovial Researchers investigate dynamic knee alignment before and after a fatigue protocol using video analysis and markerless pose estimation.",
    "skip": "Skip to content",
    "menu.open": "Open navigation",
    "menu.close": "Close navigation",

    "nav.goal": "Goal",
    "nav.why": "Why",
    "nav.how": "How",
    "nav.team": "Team",
    "nav.results": "Results",
    "nav.participants": "For participants",

    "hero.eyebrow": "BIOMECHANICS · MOVEMENT SCIENCE",
    "hero.title": "Knee instability,<br><em>made measurable.</em>",
    "hero.lede": "Our goal is to design and test technological support that can demonstrate knee instability, measure it objectively, and reveal differences between people — using a smartphone and open-source analysis.",
    "hero.cta1": "Explore our goal",
    "hero.cta2": "How we measure",
    "hero.meta1": "Young adults",
    "hero.meta2": "Older adults",
    "hero.meta3strong": "2D video",
    "hero.meta3": "Markerless analysis",
    "hero.visualTop": "FEMUR AXIS",
    "hero.visualBottom": "TIBIA AXIS",
    "hero.visualCaption": "DYNAMIC ALIGNMENT / FRONTAL PLANE",
    "hero.bottom1": "INDEPENDENT STUDENT RESEARCH",
    "hero.bottom2": "AMSTERDAM · THE NETHERLANDS",

    "goal.kicker": "01 / OUR GOAL",
    "goal.title": "Design and test technology that<br><em>shows knee instability.</em>",
    "goal.large": "Design and test technological support that can demonstrate knee instability, measure it, and show differences between people.",
    "goal.body": "Commissioned by Yellow Hat – Forward Technologies, a major player in technological and start-up support, we investigate whether a low-threshold, objective measurement is possible. The project has clear boundary conditions.",
    "goal.rqLabel": "MAIN RESEARCH QUESTION",
    "goal.rq": "Is physical fatigue associated with a measurable change in dynamic knee alignment, and does this differ between age groups?",
    "goal.c1title": "€0 budget",
    "goal.c1text": "Everything is built with equipment and software that is already available.",
    "goal.c2title": "Limited time",
    "goal.c2text": "A compact protocol that fits a student research timeline.",
    "goal.c3title": "Dutch law & norms",
    "goal.c3text": "All procedures follow Dutch legislation and social standards.",

    "why.kicker": "02 / WHY IT MATTERS",
    "why.title": "Knee instability can<br><em>change a life.</em>",
    "why.intro": "Knee instability can lead to anterior cruciate ligament (ACL) injuries, which form a major health problem (Sanders et al., 2016).",
    "why.large": "An ACL injury can lead to post-traumatic osteoarthritis (PTOA) in the long term (Whittaker et al., 2022; Bank et al., 2024).",
    "why.body": "Pain and functional limitations from PTOA place a heavy economic burden on patients and negatively affect quality of life (Dilley et al., 2023).",
    "why.body2": "Current methods for measuring knee instability are highly subjective and difficult or expensive to implement in care (Laan, 2026; Rao et al., 2026; Allott et al., 2025). The problem — possibly solvable — is that technology is missing to measure knee instability objectively and accessibly.",
    "why.stat1unit": "%",
    "why.stat1text": "of patients develop signs of PTOA within an average of 14.6 years after a surgically treated ACL injury (Poulsen et al., 2019).",
    "why.stat2unit": "years",
    "why.stat2text": "average time until those signs appear after a surgically treated ACL injury (Poulsen et al., 2019).",
    "why.p1tag": "PROBLEM 01",
    "why.p1title": "Subjective",
    "why.p1text": "Current measurements depend on the assessor's judgement.",
    "why.p2tag": "PROBLEM 02",
    "why.p2title": "Hard to implement",
    "why.p2text": "Difficult to fit into everyday care processes.",
    "why.p3tag": "PROBLEM 03",
    "why.p3title": "Expensive",
    "why.p3text": "Costs create a barrier for broad use.",
    "why.gapLabel": "THE GAP",
    "why.gapText": "Technology that measures knee instability objectively and accessibly.",

    "how.kicker": "03 / HOW WE DO IT",
    "how.title": "From movement<br><em>to measurable data.</em>",
    "how.intro": "Our protocol combines a repeatable movement task, a defined fatigue sequence and markerless video analysis.",
    "how.s1title": "Baseline recording",
    "how.s1text": "Participants perform five single-leg squats on the left leg, followed by five on the right. A frontal video recording captures the movement.",
    "how.s1tag": "PRE-FATIGUE",
    "how.s2title": "Fatigue protocol",
    "how.s2text": "The sequence consists of five controlled two-leg squats with a five-second hold, four 20-metre walking-lunge lengths, and a wall sit held for as long as possible.",
    "how.s2tag": "STANDARDISED SEQUENCE",
    "how.s3title": "Immediate post-test",
    "how.s3text": "Within ten seconds after the wall sit ends, the participant repeats five single-leg squats per side. The camera setup is kept as consistent as possible.",
    "how.s3tag": "POST-FATIGUE",
    "how.s4title": "Pose estimation & analysis",
    "how.s4text": "MediaPipe Pose estimates body landmarks from the video. Python is used to process the landmarks and calculate frontal-plane projection angle (FPPA) measures.",
    "how.s4tag": "VIDEO → LANDMARKS → METRICS",
    "how.asideLabel": "MEASUREMENT SETUP",
    "how.spec1label": "Camera",
    "how.spec1value": "Samsung Galaxy S23 FE",
    "how.spec2label": "Recording",
    "how.spec2value": "UHD · 60 fps · 1× zoom",
    "how.spec3label": "Tripod height",
    "how.spec3value": "1.0 m",
    "how.spec4label": "Camera distance",
    "how.spec4value": "1.5 m",
    "how.spec5label": "View",
    "how.spec5value": "Frontal · level · fixed",
    "how.distance": "1.5 m",
    "how.asideNote": "The camera faces the leg being assessed. Foot position is marked on the floor to support repeatable positioning.",
    "how.pipeLabel": "ANALYSIS PIPELINE",
    "how.pipe1": "Video capture",
    "how.pipe2title": "MediaPipe Pose",
    "how.pipe2text": "Landmark detection",
    "how.pipe3title": "Python",
    "how.pipe3text": "Angle calculation",
    "how.pipe4title": "Comparison",
    "how.pipe4text": "Pre / post / age group",
    "how.caveatStrong": "Interpretation:",
    "how.caveatText": "This method evaluates visible movement patterns and dynamic knee alignment. It does not directly measure ligament laxity, diagnose structural injury, or establish clinical knee instability. This technology is not a medical diagnostic tool.",

    "team.kicker": "04 / THE PEOPLE",
    "team.title": "Meet the<br><em>research team.</em>",
    "team.intro": "A student research group working at the intersection of biomechanics, movement analysis and healthcare technology.",
    "team.role": "RESEARCH TEAM",
    "team.m1role": "Research team member",
    "team.m2role": "Research team member",
    "team.m3role": "Research team member · SOP author",
    "team.affLabel": "RESEARCH LOCATION",
    "team.affName": "Amsterdam University of Applied Sciences",
    "team.affPlace": "Nicolaes Tulphuis · Amsterdam, The Netherlands",

    "results.kicker": "05 / RESULTS & DATA",
    "results.title": "Evidence before<br><em>interpretation.</em>",
    "results.intro": "Results will be presented after data collection and quality checks. No participant measurements are currently published on this website.",
    "results.dashLabel": "RESULTS DASHBOARD",
    "results.dashTitle": "Study data overview",
    "results.status": "Awaiting verified data",
    "results.yHigh": "High",
    "results.yLow": "Low",
    "results.emptyTitle": "Results will appear here",
    "results.emptyText": "Pre- and post-fatigue measurements will be visualised once the dataset has been analysed.",
    "results.x1": "Baseline",
    "results.x2": "Post-fatigue",
    "results.legend1": "Young adults (18–25)",
    "results.legend2": "Older adults (40–60)",
    "results.legend3": "FPPA / dynamic alignment",
    "results.note1title": "What will be reported?",
    "results.note1text": "Participant numbers, descriptive statistics, pre/post differences and age-group comparisons, alongside relevant limitations and data-quality notes.",
    "results.note2title": "How will it be interpreted?",
    "results.note2text": "Changes will be considered in context. A measured change in frontal-plane alignment is not, by itself, proof of injury or ligament instability.",

    "participants.kicker": "06 / PARTICIPANT INFORMATION",
    "participants.title": "Taking part<br><em>in the study.</em>",
    "participants.intro": "This section provides a general overview of what participation involves. The research team should provide the approved participant information sheet and consent materials before any study procedure begins.",
    "participants.callout": "Participation is voluntary. You can ask questions and stop the session at any time without needing to give a reason.",
    "participants.q1": "Who can participate?",
    "participants.a1": "The study is designed for adults aged 18–25 or 40–60 years. The protocol specifies a height range of 1.40–2.10 metres. Eligibility is checked by the research team before testing.",
    "participants.q2": "What will I be asked to do?",
    "participants.a2": "You will perform single-leg squats before and after a short exercise sequence. The sequence includes controlled squats, walking lunges and a wall sit. Your movement during the squat tests will be recorded from the front.",
    "participants.q3": "How long will it take?",
    "participants.a3": "The total session duration should be confirmed by the research team before recruitment. The wall sit is performed for as long as you can safely maintain the position.",
    "participants.q4": "Is participation safe?",
    "participants.a4": "The exercises involve physical effort and may cause fatigue. Do not participate if you feel unwell or have a concern that could make exercise unsafe. Tell the researcher about pain, dizziness or discomfort. The session will be stopped if you wish to stop or the researcher considers it unsafe.",
    "participants.q5": "How will video recordings be handled?",
    "participants.a5": "Video recordings are research data. Before participation, the team must explain how recordings are stored, who can access them, how long they are retained and whether they can identify you. These details must follow the approved study and institutional data-protection arrangements.",
    "participants.q6": "Do I have to take part?",
    "participants.a6": "No. Participation is voluntary. You may decline or withdraw in accordance with the conditions explained in the approved participant information and consent documents.",
    "participants.footnote": "This website is an informational overview, not a substitute for the official participant information sheet, informed consent form or institutional ethics approval.",
    "contact.label": "CONTACT",
    "contact.title": "Questions about participation?",

    "closing.kicker": "SYNOVIAL RESEARCHERS",
    "closing.title": "Movement is complex.<br><em>Measurement makes it clearer.</em>",
    "closing.button": "Back to top",

    "footer.tagline": "Student research in knee biomechanics<br>Amsterdam, The Netherlands",
    "footer.link1": "Goal",
    "footer.link2": "Why",
    "footer.link3": "How",
    "footer.link4": "Participants",
    "footer.copy": "Synovial Researchers",
    "footer.version": "Research information · Version 1.0"
  },

  nl: {
    "meta.title": "Synovial Researchers | Kniebiomechanica",
    "meta.description": "Synovial Researchers onderzoeken dynamische knie-uitlijning voor en na een moeheidsprotocol met videoanalyse en markerloze pose-estimatie.",
    "skip": "Naar inhoud",
    "menu.open": "Navigatie openen",
    "menu.close": "Navigatie sluiten",

    "nav.goal": "Doel",
    "nav.why": "Waarom",
    "nav.how": "Hoe",
    "nav.team": "Team",
    "nav.results": "Resultaten",
    "nav.participants": "Voor deelnemers",

    "hero.eyebrow": "BIOMECHANICA · BEWEGINGSWETENSCHAP",
    "hero.title": "Knie-instabiliteit,<br><em>meetbaar gemaakt.</em>",
    "hero.lede": "Ons doel is om technologische ondersteuning te ontwerpen en testen die knie-instabiliteit kan aantonen, objectief kan meten en verschillen tussen personen zichtbaar maakt — met een smartphone en open-source analyse.",
    "hero.cta1": "Bekijk ons doel",
    "hero.cta2": "Hoe we meten",
    "hero.meta1": "Jongvolwassenen",
    "hero.meta2": "Volwassenen",
    "hero.meta3strong": "2D-video",
    "hero.meta3": "Markerloze analyse",
    "hero.visualTop": "FEMURAS",
    "hero.visualBottom": "TIBIA-AS",
    "hero.visualCaption": "DYNAMISCHE UITLIJNING / FRONTAAL VLAK",
    "hero.bottom1": "ONAFHANKELIJK STUDENTENONDERZOEK",
    "hero.bottom2": "AMSTERDAM · NEDERLAND",

    "goal.kicker": "01 / ONS DOEL",
    "goal.title": "Ontwerp en test technologie die<br><em>knie-instabiliteit aantoont.</em>",
    "goal.large": "Ontwerp en test een technologische ondersteuning die knie-instabiliteit kan aantonen, knie-instabiliteit meet en verschillen tussen personen kan aantonen.",
    "goal.body": "In opdracht van Yellow Hat – Forward Technologies, een van de grote spelers in technologische en start-up ondersteuning, onderzoeken we of een laagdrempelige, objectieve meting mogelijk is. Het project kent duidelijke randvoorwaarden.",
    "goal.rqLabel": "HOOFDONDERZOEKSVRAAG",
    "goal.rq": "Heeft lichamelijke vermoeidheid een meetbare invloed op dynamische knie-uitlijning, en verschilt dit tussen leeftijdsgroepen?",
    "goal.c1title": "€0 budget",
    "goal.c1text": "Alles wordt gebouwd met apparatuur en software die al beschikbaar is.",
    "goal.c2title": "Beperkte tijd",
    "goal.c2text": "Een compact protocol dat past binnen een studentenonderzoektraject.",
    "goal.c3title": "Nederlandse wet- en regelgeving",
    "goal.c3text": "Alle procedures volgen de Nederlandse wetgeving en maatschappelijke normen.",

    "why.kicker": "02 / WAAROM DIT ERTOE DOET",
    "why.title": "Knie-instabiliteit kan<br><em>een leven veranderen.</em>",
    "why.intro": "Knie-instabiliteit kan leiden tot voorste kruisbandletsels (VKB), die een groot gezondheidsprobleem vormen (Sanders et al., 2016).",
    "why.large": "Een VKB-letsel kan op lange termijn leiden tot posttraumatische osteoartrose (PTOA) (Whittaker et al., 2022; Bank et al., 2024).",
    "why.body": "Pijn en functionele beperkingen als gevolg van PTOA vormen een zware economische last voor patiënten en hebben een nadelige invloed op hun levenskwaliteit (Dilley et al., 2023).",
    "why.body2": "De huidige methodes voor het meten van knie-instabiliteit zijn zeer subjectief en moeilijk of duur om te implementeren in het zorgproces (Laan, 2026; Rao et al., 2026; Allott et al., 2025). Het mogelijk verhelpbare probleem is dat er technologie ontbreekt waarmee knie-instabiliteit objectief en toegankelijk gemeten kan worden.",
    "why.stat1unit": "%",
    "why.stat1text": "van de patiënten ontwikkelt binnen gemiddeld 14,6 jaar kenmerken van PTOA na een operatief behandeld VKB (Poulsen et al., 2019).",
    "why.stat2unit": "jaar",
    "why.stat2text": "gemiddelde tijd tot die kenmerken zich openbaren na een operatief behandeld VKB (Poulsen et al., 2019).",
    "why.p1tag": "PROBLEEM 01",
    "why.p1title": "Subjectief",
    "why.p1text": "Huidige metingen zijn afhankelijk van het oordeel van de beoordelaar.",
    "why.p2tag": "PROBLEEM 02",
    "why.p2title": "Moeilijk implementeerbaar",
    "why.p2text": "Lastig in te passen in dagelijkse zorgprocessen.",
    "why.p3tag": "PROBLEEM 03",
    "why.p3title": "Duur",
    "why.p3text": "Kosten vormen een drempel voor breed gebruik.",
    "why.gapLabel": "DE KLOOF",
    "why.gapText": "Technologie die knie-instabiliteit objectief en toegankelijk meet.",

    "how.kicker": "03 / HOE WE DIT DOEN",
    "how.title": "Van beweging<br><em>naar meetbare data.</em>",
    "how.intro": "Ons protocol combineert een herhaalbare bewegingstaak, een vastgelegde moeheidssequentie en markerloze videoanalyse.",
    "how.s1title": "Voormeting",
    "how.s1text": "Deelnemers voeren vijf single-leg squats uit op het linkerbeen, gevolgd door vijf op het rechterbeen. Een frontale video-opname legt de beweging vast.",
    "how.s1tag": "VOOR VERMOEIDHEID",
    "how.s2title": "Moeheidsprotocol",
    "how.s2text": "De sequentie bestaat uit vijf gecontroleerde squats op twee benen met vijf seconden vasthouden, vier keer 20 meter walking lunges en een wall sit die zo lang mogelijk wordt volgehouden.",
    "how.s2tag": "GESTANDAARDISEERDE SEQUENTIE",
    "how.s3title": "Directe nameting",
    "how.s3text": "Binnen tien seconden na het einde van de wall sit herhaalt de deelnemer vijf single-leg squats per kant. De cameraopstelling wordt zo consistent mogelijk gehouden.",
    "how.s3tag": "NA VERMOEIDHEID",
    "how.s4title": "Pose-estimatie & analyse",
    "how.s4text": "MediaPipe Pose schat lichaamslandmarks uit de video. Python verwerkt de landmarks en berekent de frontale projectiehoek (FPPA).",
    "how.s4tag": "VIDEO → LANDMARKS → METRICS",
    "how.asideLabel": "MEETOPSTELLING",
    "how.spec1label": "Camera",
    "how.spec1value": "Samsung Galaxy S23 FE",
    "how.spec2label": "Opname",
    "how.spec2value": "UHD · 60 fps · 1× zoom",
    "how.spec3label": "Statiehoogte",
    "how.spec3value": "1,0 m",
    "how.spec4label": "Camera-afstand",
    "how.spec4value": "1,5 m",
    "how.spec5label": "View",
    "how.spec5value": "Frontaal · waterpas · vast",
    "how.distance": "1,5 m",
    "how.asideNote": "De camera staat recht tegenover het te meten been. De voetpositie wordt op de vloer gemarkeerd voor herhaalbare positionering.",
    "how.pipeLabel": "ANALYSEPIJPLIJN",
    "how.pipe1": "Video-opname",
    "how.pipe2title": "MediaPipe Pose",
    "how.pipe2text": "Landmarkdetectie",
    "how.pipe3title": "Python",
    "how.pipe3text": "Hoekberekening",
    "how.pipe4title": "Vergelijking",
    "how.pipe4text": "Voor / na / leeftijdsgroep",
    "how.caveatStrong": "Interpretatie:",
    "how.caveatText": "Deze methode evalueert zichtbare bewegingspatronen en dynamische knie-uitlijning. Het meet niet rechtstreeks ligamentaire laxiteit, diagnosticeert geen structureel letsel en stelt geen klinische knie-instabiliteit vast. Deze technologie is geen medisch diagnostisch middel.",

    "team.kicker": "04 / DE MENSEN",
    "team.title": "Maak kennis met<br><em>het onderzoeksteam.</em>",
    "team.intro": "Een studentenonderzoeksgroep die werkt op het snijvlak van biomechanica, bewegingsanalyse en zorgtechnologie.",
    "team.role": "ONDERZOEKSTEAM",
    "team.m1role": "Onderzoeksteam-lid",
    "team.m2role": "Onderzoeksteam-lid",
    "team.m3role": "Onderzoeksteam-lid · SOP-auteur",
    "team.affLabel": "ONDERZOEKSLOCATIE",
    "team.affName": "Hogeschool van Amsterdam",
    "team.affPlace": "Nicolaes Tulphuis · Amsterdam, Nederland",

    "results.kicker": "05 / RESULTATEN & DATA",
    "results.title": "Eerst bewijs,<br><em>dan interpretatie.</em>",
    "results.intro": "Resultaten worden gepresenteerd na dataverzameling en kwaliteitscontroles. Op deze website zijn momenteel geen deelnemersmetingen gepubliceerd.",
    "results.dashLabel": "RESULTATENDASHBOARD",
    "results.dashTitle": "Overzicht onderzoeksdata",
    "results.status": "Wacht op geverifieerde data",
    "results.yHigh": "Hoog",
    "results.yLow": "Laag",
    "results.emptyTitle": "Resultaten verschijnen hier",
    "results.emptyText": "Voor- en nametingen worden gevisualiseerd zodra de dataset is geanalyseerd.",
    "results.x1": "Baseline",
    "results.x2": "Na vermoeidheid",
    "results.legend1": "Jongvolwassenen (18–25)",
    "results.legend2": "Volwassenen (40–60)",
    "results.legend3": "FPPA / dynamische uitlijning",
    "results.note1title": "Wat wordt gerapporteerd?",
    "results.note1text": "Aantallen deelnemers, beschrijvende statistiek, voor/na-verschillen en leeftijdsgroepvergelijkingen, samen met relevante beperkingen en notities over datakwaliteit.",
    "results.note2title": "Hoe wordt het geïnterpreteerd?",
    "results.note2text": "Veranderingen worden in context bekeken. Een gemeten verandering in frontale uitlijning is op zichzelf geen bewijs voor letsel of ligamentaire instabiliteit.",

    "participants.kicker": "06 / INFORMATIE VOOR DEELNEMERS",
    "participants.title": "Deelnemen<br><em>aan het onderzoek.</em>",
    "participants.intro": "Deze sectie geeft een algemeen overzicht van wat deelname inhoudt. Het onderzoeksteam dient de goedgekeurde deelnemersinformatie en toestemmingsmaterialen te verstrekken voordat een onderzoeksprocedure begint.",
    "participants.callout": "Deelname is vrijwillig. U kunt vragen stellen en de sessie op elk moment stoppen zonder een reden op te geven.",
    "participants.q1": "Wie kan deelnemen?",
    "participants.a1": "Het onderzoek is bedoeld voor volwassenen van 18–25 jaar of 40–60 jaar. Het protocol hanteert een lichaamslengte van 1,40–2,10 meter. De onderzoeker controleert de geschiktheid vóór de meting.",
    "participants.q2": "Wat wordt er van mij gevraagd?",
    "participants.a2": "U voert single-leg squats uit voor en na een korte oefensequentie. De sequentie bestaat uit gecontroleerde squats, walking lunges en een wall sit. Uw beweging tijdens de squat-tests wordt van voren gefilmd.",
    "participants.q3": "Hoe lang duurt het?",
    "participants.a3": "De totale duur van de sessie moet door het onderzoeksteam worden bevestigd vóór werving. De wall sit wordt zo lang volgehouden als u veilig kunt.",
    "participants.q4": "Is deelname veilig?",
    "participants.a4": "De oefeningen vragen lichamelijke inspanning en kunnen vermoeidheid veroorzaken. Neem niet deel als u zich onwel voelt of een zorg heeft die beweging onveilig kan maken. Meld pijn, duizeligheid of ongemak aan de onderzoeker. De sessie wordt gestopt als u wilt stoppen of de onderzoeker het onveilig acht.",
    "participants.q5": "Hoe wordt omgegaan met video-opnamen?",
    "participants.a5": "Video-opnamen zijn onderzoeksdata. Vóór deelname moet het team uitleggen hoe opnamen worden opgeslagen, wie er toegang toe heeft, hoe lang ze worden bewaard en of ze u kunnen identificeren. Deze details moeten voldoen aan de goedgekeurde studie en institutionele afspraken over gegevensbescherming.",
    "participants.q6": "Moet ik deelnemen?",
    "participants.a6": "Nee. Deelname is vrijwillig. U kunt weigeren of zich terugtrekken volgens de voorwaarden in de goedgekeurde deelnemersinformatie en toestemmingsdocumenten.",
    "participants.footnote": "Deze website is een informatief overzicht en geen vervanging voor de officiële deelnemersinformatie, het toestemmingsformulier of de institutionele ethische goedkeuring.",
    "contact.label": "CONTACT",
    "contact.title": "Vragen over deelname?",

    "closing.kicker": "SYNOVIAL RESEARCHERS",
    "closing.title": "Beweging is complex.<br><em>Meting maakt het duidelijker.</em>",
    "closing.button": "Terug naar boven",

    "footer.tagline": "Studentenonderzoek naar kniebiomechanica<br>Amsterdam, Nederland",
    "footer.link1": "Doel",
    "footer.link2": "Waarom",
    "footer.link3": "Hoe",
    "footer.link4": "Deelnemers",
    "footer.copy": "Synovial Researchers",
    "footer.version": "Onderzoeksinformatie · Versie 1.0"
  }
};

let currentLang = 'en';
try {
  const saved = localStorage.getItem('synovial-lang');
  if (saved === 'nl' || saved === 'en') currentLang = saved;
  else currentLang = navigator.language.toLowerCase().startsWith('nl') ? 'nl' : 'en';
} catch (e) {
  currentLang = navigator.language.toLowerCase().startsWith('nl') ? 'nl' : 'en';
}

function formatNumber(value, lang, decimals) {
  const locale = lang === 'nl' ? 'nl-NL' : 'en-US';
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = translations[lang][key];
    if (typeof value === 'string') el.textContent = value;
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    const value = translations[lang][key];
    if (typeof value === 'string') el.innerHTML = value;
  });

  document.title = translations[lang]['meta.title'];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', translations[lang]['meta.description']);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (!navigation.classList.contains('open')) {
    menuButton.setAttribute('aria-label', translations[lang]['menu.open']);
  }

  document.querySelectorAll('.count').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    if (!Number.isNaN(target)) el.textContent = formatNumber(target, lang, decimals);
  });

  try { localStorage.setItem('synovial-lang', lang); } catch (e) {}
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

setLanguage(currentLang);

/* ---------------- Navigation ---------------- */
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? translations[currentLang]['menu.close'] : translations[currentLang]['menu.open']);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', translations[currentLang]['menu.open']);
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

/* ---------------- Scroll reveal ---------------- */
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
}

/* ---------------- Counter animation ---------------- */
function animateCounter(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  if (Number.isNaN(target)) return;

  if (reduceMotion) {
    el.textContent = formatNumber(target, currentLang, decimals);
    return;
  }

  const duration = 1400;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = formatNumber(value, currentLang, decimals);
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = formatNumber(target, currentLang, decimals);
  }

  requestAnimationFrame(frame);
}

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .6 });

  document.querySelectorAll('.count').forEach((el) => counterObserver.observe(el));
} else {
  document.querySelectorAll('.count').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    if (!Number.isNaN(target)) el.textContent = formatNumber(target, currentLang, decimals);
  });
}

/* ---------------- Active navigation ---------------- */
if ('IntersectionObserver' in window) {
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach((section) => navObserver.observe(section));
}

/* ---------------- Method step highlight ---------------- */
if ('IntersectionObserver' in window) {
  const methodSteps = document.querySelectorAll('.method-step');
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        methodSteps.forEach((step) => step.classList.toggle('active', step === entry.target));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

  methodSteps.forEach((step) => stepObserver.observe(step));
}

/* ---------------- Scroll progress, header, parallax ---------------- */
let ticking = false;

function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  scrollProgress.style.width = progress + '%';
  header.classList.toggle('scrolled', scrollTop > 12);

  if (!reduceMotion && heroVisual) {
    heroVisual.style.setProperty('--parallax', `${Math.min(scrollTop, 800) * 0.06}px`);
  }

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateScrollUI);
    ticking = true;
  }
}, { passive: true });

updateScrollUI();

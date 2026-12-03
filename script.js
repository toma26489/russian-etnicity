/**
     * =========================================================================
     * 1. MULTILINGUAL DICTIONARY (RU DEFAULT, FR, EN)
     * =========================================================================
     */
    const I18N = {
      ru: {
        title: "ГеноФонд РФ",
        badge: "85 РЕГИОНОВ • Y-ДНК & АУТОСОМЫ",
        subtitle: "Этногенетическая структура и история популяций субъектов Российской Федерации",
        searchPlaceholder: "Поиск: Мурманск, Саамы, Татары, R1a, N1c...",
        compareBtn: "Сравнение",
        sourcesBtn: "Источники",
        presetsLbl: "Примеры:",
        dbLabel: "Источники данных:",
        moreSources: "Подробнее об источниках →",
        layers: {
          dominant: "Этногенез (Доминанта)",
          r1a: "Y-ДНК R1a %",
          n1c: "Y-ДНК N1a/N1c %",
          caucasus: "Кавказ (J1/J2/G2a) %",
          siberian: "Сибирь/Монг. (C2/Q) %"
        },
        legendTitles: {
          dominant: "Доминирующий этногенетический пласт региона",
          r1a: "Частота гаплогруппы R1a (славянский / индоиранский маркер)",
          n1c: "Частота гаплогруппы N1a/N1c (финно-угорский и сибирский маркер)",
          caucasus: "Суммарная доля кавказских линий (J1 + J2 + G2a)",
          siberian: "Суммарная доля сибирско-монгольских линий (C2 + Q)"
        },
        ancHeading: "Этногенетический состав региона (Аутосомы и субстрат, %)",
        ydnaHeading: "Отцовские линии Y-ДНК (Гаплогруппы, %)",
        histHeading: "Историко-генетическая справка",
        selectLbl: "Выбрать субъект:",
        cmpTitle: "Сравнительный генетический анализ регионов",
        cmpA: "Регион А",
        cmpB: "Регион Б",
        srcTitle: "Научные источники, базы данных и методология",
        presets: ["Мурманск (Саамы)", "Татарстан", "Дагестан", "Якутия"],
        cats: {
          slavic: "Восточнославянский",
          finnougric: "Финно-угорский / Саамский",
          turkic: "Тюркский (Кипчакский / Булгарский)",
          caucasian: "Северокавказский / Нахско-Дагестанский",
          mongolic: "Монгольский (Бурятский / Калмыцкий)",
          siberian: "Палеосибирский / Самодийский / Тунгусский",
          baltic: "Балтский / Германский субстрат"
        },
        dists: {
          NW: "Северо-Западный ФО",
          CE: "Центральный ФО",
          SO: "Южный ФО",
          NC: "Северо-Кавказский ФО",
          VO: "Приволжский ФО",
          UR: "Уральский ФО",
          SI: "Сибирский ФО",
          FE: "Дальневосточный ФО"
        },
        insets: {
          kaliningrad: "Калининградская обл.",
          moscow: "Москва",
          spb: "Санкт-Петербург",
          sevastopol: "Севастополь"
        },
        sourcesHTML: `
          <div class="source-card"><h4 style="color:#38bdf8">1. Eupedia (Maciamo Hay — European & Russian Y-DNA / Autosomal Distributions)</h4><p>Сводные региональные таблицы распределения отцовских гаплогрупп Y-ДНК (R1a, N1c, I2a, R1b, J2, J1, G2a) и аутосомных компонентов по областям и республикам Европейской части России, Урала и Северного Кавказа.</p></div>
          <div class="source-card"><h4 style="color:#34d399">2. Балановский О.П. и др. / Лаборатория популяционной генетики РАН (AJHG)</h4><p>Монографии «Генофонд Европы» (2015), «Генофонд русских» (2007) и публикация в <em>American Journal of Human Genetics</em> («Two Sources of the Russian Patrilineal Heritage in Their Eurasian Context»), описывающие северо-южный градиент финно-угорского субстрата (R1a против N1c).</p></div>
          <div class="source-card"><h4 style="color:#818cf8">3. YFull YTree & FamilyTreeDNA (FTDNA Russian, Finno-Ugric, Caucasian & Siberian DNA Projects)</h4><p>Филогенетические деревья субкладов R1a-Z280, R1a-M458, R1a-Z93, N1a1-Tat, I2a-Din, J1-Z1842, G2a2 и C2-M217 с географической привязкой предков.</p></div>
          <div class="source-card"><h4 style="color:#fbbf24">4. Wikipedia & Всероссийская перепись населения (Росстат)</h4><p>Статьи <em>«Genetic studies on Russians»</em>, <em>«Y-DNA haplogroups in populations of Europe»</em> и официальные данные Росстата об этническом составе субъектов РФ для калибровки соотношения коренных автохтонных народов и современного населения.</p></div>
          <div class="source-card"><h4 style="color:#c084fc">5. Открытые сообщества популяционной генетики (Reddit r/illustrativeDNA, r/23andme, Eurogenes G25)</h4><p>Агрегированные модели координат G25 (Davidski / Eurogenes) для русских поморов, кольских саамов, казанских татар, башкир, народов Кавказа, бурят и якутов.</p></div>
        `
      },
      fr: {
        title: "GenoFond FR • Russie",
        badge: "85 RÉGIONS • ADN-Y & AUTOSOMES",
        subtitle: "Structure ethno-génétique et histoire des populations des sujets fédéraux de Russie",
        searchPlaceholder: "Rechercher : Mourmansk, Samis, Tatars, R1a, N1c...",
        compareBtn: "Comparer",
        sourcesBtn: "Sources",
        presetsLbl: "Exemples :",
        dbLabel: "Sources des données :",
        moreSources: "Détails des sources →",
        layers: {
          dominant: "Ethnogenèse (Dominante)",
          r1a: "ADN-Y R1a %",
          n1c: "ADN-Y N1a/N1c %",
          caucasus: "Caucase (J1/J2/G2a) %",
          siberian: "Sibérie/Mong. (C2/Q) %"
        },
        legendTitles: {
          dominant: "Substrat ethno-génétique dominant de la région",
          r1a: "Fréquence de l'haplogroupe R1a (marqueur balto-slave / indo-iranien)",
          n1c: "Fréquence de l'haplogroupe N1a/N1c (marqueur finno-ougrien et sibérien)",
          caucasus: "Part cumulée des lignées caucasiennes (J1 + J2 + G2a)",
          siberian: "Part cumulée des lignées sibéro-mongoles (C2 + Q)"
        },
        ancHeading: "Composition ethno-génétique régionale (Autosomique & Substrat, %)",
        ydnaHeading: "Lignées paternelles ADN-Y (Haplogroupes, %)",
        histHeading: "Synthèse historique et génétique",
        selectLbl: "Choisir une région :",
        cmpTitle: "Analyse génétique comparative des régions",
        cmpA: "Région A",
        cmpB: "Région B",
        srcTitle: "Sources scientifiques, bases de données et méthodologie",
        presets: ["Mourmansk (Samis)", "Tatarstan", "Daghestan", "Iakoutie"],
        cats: {
          slavic: "Slave oriental",
          finnougric: "Finno-ougrien / Sami",
          turkic: "Turcique (Kiptchak / Bulgare)",
          caucasian: "Nord-Caucasien / Nakh-Daghestanais",
          mongolic: "Mongolique (Bouriate / Kalmouk)",
          siberian: "Paléo-sibérien / Samoyède / Toungouse",
          baltic: "Substrat balte / germanique"
        },
        dists: {
          NW: "District fédéral du Nord-Ouest",
          CE: "District fédéral central",
          SO: "District fédéral du Sud",
          NC: "District fédéral du Caucase du Nord",
          VO: "District fédéral de la Volga",
          UR: "District fédéral de l'Oural",
          SI: "District fédéral sibérien",
          FE: "District fédéral d'Extrême-Orient"
        },
        insets: {
          kaliningrad: "Oblast de Kaliningrad",
          moscow: "Moscou",
          spb: "Saint-Pétersbourg",
          sevastopol: "Sébastopol"
        },
        sourcesHTML: `
          <div class="source-card"><h4 style="color:#38bdf8">1. Eupedia (Maciamo Hay — European & Russian Y-DNA / Autosomal Distributions)</h4><p>Tableaux régionaux des haplogroupes ADN-Y (R1a, N1c, I2a, R1b, J2, J1, G2a) et des composantes autosomiques à travers les oblasts et républiques de Russie européenne, de l'Oural et du Caucase.</p></div>
          <div class="source-card"><h4 style="color:#34d399">2. Oleg Balanovsky et al. / Académie des sciences de Russie (AJHG)</h4><p>Étude de référence <em>« Two Sources of the Russian Patrilineal Heritage in Their Eurasian Context »</em> (American Journal of Human Genetics) démontrant le gradient nord-sud du substrat finno-ougrien chez les Russes du Nord (Pomors, Arkhangelsk, Vologda).</p></div>
          <div class="source-card"><h4 style="color:#818cf8">3. YFull YTree & FamilyTreeDNA (Projets ADN Russie, Finno-Ougriens, Caucase & Sibérie)</h4><p>Arbres phylogénétiques des sous-clades R1a-Z280, R1a-M458, R1a-Z93, N1a1-Tat, I2a-Din, J1-Z1842, G2a2 et C2-M217 géolocalisés par origine paternelle.</p></div>
          <div class="source-card"><h4 style="color:#fbbf24">4. Wikipédia & Recensement officiel de Russie (Rosstat)</h4><p>Articles <em>« Genetic studies on Russians »</em>, <em>« Y-DNA haplogroups in populations of Europe »</em> et statistiques Rosstat permettant de distinguer les peuples autochtones de la population régionale globale.</p></div>
          <div class="source-card"><h4 style="color:#c084fc">5. Communautés ouvertes de génétique des populations (Reddit r/illustrativeDNA, r/23andme, Eurogenes G25)</h4><p>Modèles de coordonnées G25 (Davidski / Eurogenes) pour les Pomors, Samis de Kola, Tatars de la Volga, Bachkirs, peuples du Caucase, Bouriates et Iakoutes.</p></div>
        `
      },
      en: {
        title: "GenoMap Russia",
        badge: "85 REGIONS • Y-DNA & AUTOSOMES",
        subtitle: "Ethno-genetic composition and population history across Russia's federal subjects",
        searchPlaceholder: "Search: Murmansk, Sámi, Tatar, R1a, N1c...",
        compareBtn: "Compare",
        sourcesBtn: "Sources",
        presetsLbl: "Presets:",
        dbLabel: "Data Sources:",
        moreSources: "View full methodology & sources →",
        layers: {
          dominant: "Ethnogenesis (Dominant)",
          r1a: "Y-DNA R1a %",
          n1c: "Y-DNA N1a/N1c %",
          caucasus: "Caucasus (J1/J2/G2a) %",
          siberian: "Siberia/Mong. (C2/Q) %"
        },
        legendTitles: {
          dominant: "Dominant ethno-genetic substrate of the region",
          r1a: "Paternal haplogroup R1a frequency (Balto-Slavic & Indo-Iranian marker)",
          n1c: "Haplogroup N1a/N1c frequency (Finno-Ugric & Siberian marker)",
          caucasus: "Combined Caucasian lineages (J1 + J2 + G2a)",
          siberian: "Combined Siberian & Mongolic lineages (C2 + Q)"
        },
        ancHeading: "Regional Ethno-Genetic Composition (Autosomal & Substrate, %)",
        ydnaHeading: "Paternal Y-DNA Lineages (Haplogroups, %)",
        histHeading: "Historical & Population Genetics Summary",
        selectLbl: "Select subject:",
        cmpTitle: "Side-by-Side Regional Genetic Comparison",
        cmpA: "Region A",
        cmpB: "Region B",
        srcTitle: "Scientific Sources, Databases & Methodology",
        presets: ["Murmansk (Sámi)", "Tatarstan", "Dagestan", "Yakutia"],
        cats: {
          slavic: "East Slavic",
          finnougric: "Finno-Ugric / Sámi",
          turkic: "Turkic (Kipchak / Bulgar)",
          caucasian: "North Caucasian / Nakh-Dagestanian",
          mongolic: "Mongolic (Buryat / Kalmyk)",
          siberian: "Paleo-Siberian / Samoyedic / Tungusic",
          baltic: "Baltic / Germanic substrate"
        },
        dists: {
          NW: "Northwestern Federal District",
          CE: "Central Federal District",
          SO: "Southern Federal District",
          NC: "North Caucasian Federal District",
          VO: "Volga Federal District",
          UR: "Ural Federal District",
          SI: "Siberian Federal District",
          FE: "Far Eastern Federal District"
        },
        insets: {
          kaliningrad: "Kaliningrad Oblast",
          moscow: "Moscow",
          spb: "Saint Petersburg",
          sevastopol: "Sevastopol"
        },
        sourcesHTML: `
          <div class="source-card"><h4 style="color:#38bdf8">1. Eupedia (Maciamo Hay — European & Russian Y-DNA / Autosomal Distributions)</h4><p>Regional breakdowns of Y-DNA haplogroups (R1a, N1c, I2a, R1b, J2, J1, G2a) and autosomal ancestry components across European Russia, the Urals, and the North Caucasus.</p></div>
          <div class="source-card"><h4 style="color:#34d399">2. Oleg Balanovsky et al. / Russian Academy of Sciences (AJHG)</h4><p>Landmark study <em>"Two Sources of the Russian Patrilineal Heritage in Their Eurasian Context"</em> (American Journal of Human Genetics), establishing the north-south Finno-Ugric substrate gradient among Northern Russians (Pomors, Arkhangelsk, Vologda).</p></div>
          <div class="source-card"><h4 style="color:#818cf8">3. YFull YTree & FamilyTreeDNA (Russian, Finno-Ugric, Caucasian & Siberian DNA Projects)</h4><p>Phylogenetic subclade trees for R1a-Z280, R1a-M458, R1a-Z93, N1a1-Tat, I2a-Din, J1-Z1842, G2a2, and C2-M217 mapped by paternal geographic origin.</p></div>
          <div class="source-card"><h4 style="color:#fbbf24">4. Wikipedia & Russian Federal State Statistics Service (Rosstat)</h4><p>Articles <em>"Genetic studies on Russians"</em>, <em>"Y-DNA haplogroups in populations of Europe"</em>, combined with Rosstat census demographics to calibrate indigenous vs. total regional population shares.</p></div>
          <div class="source-card"><h4 style="color:#c084fc">5. Open Population Genetics Communities (Reddit r/illustrativeDNA, r/23andme, Eurogenes G25)</h4><p>Aggregated Eurogenes G25 coordinate models for Russian Pomors, Kola Sámi, Volga Tatars, Bashkirs, North Caucasians, Buryats, and Sakha (Yakuts).</p></div>
        `
      }
    };

    const CAT_COLORS = {
      slavic: "#38bdf8",
      finnougric: "#2dd4bf",
      turkic: "#f59e0b",
      caucasian: "#f43f5e",
      mongolic: "#a855f7",
      siberian: "#ec4899",
      baltic: "#818cf8"
    };

    const Y_COLORS = {
      R1a: "#38bdf8",
      N1c: "#2dd4bf",
      I2a: "#60a5fa",
      R1b: "#818cf8",
      J2: "#fb7185",
      J1: "#f43f5e",
      G2a: "#e11d48",
      C2: "#c084fc",
      Q: "#f472b6",
      I1: "#34d399"
    };

    /**
     * =========================================================================
     * 2. COMPLETE DATASET & EMBEDDED SVG GEOMETRY FOR ALL 85 SUBJECTS OF RUSSIA
     *    Coordinate system: 1060 x 560 stylized Albers-inspired cartographic grid
     * =========================================================================
     */
    const REGIONS = {
      // --- INSET: KALININGRAD ---
      kaliningrad: {
        iso: "RU-KGD", dist: "NW", dom: "slavic", label: "KGD", lx: 58, ly: 66,
        path: "M 32,48 L 84,48 L 86,78 L 30,80 Z",
        name: { ru: "Калининградская область", fr: "Oblast de Kaliningrad", en: "Kaliningrad Oblast" },
        groups: { ru: "Русские, белорусы, украинцы, литовцы", fr: "Russes, Biélorusses, Ukrainiens, Lituaniens", en: "Russians, Belarusians, Ukrainians, Lithuanians" },
        ancestry: { slavic: 82, baltic: 11, finnougric: 5, turkic: 2 },
        ydna: { R1a: 50, I2a: 17, N1c: 15, R1b: 11, I1: 7 },
        history: {
          ru: "Современное население сформировалось после 1945 года переселенцами из Центральной России, Поволжья, Белоруссии и Украины на территории исторической Восточной Пруссии (древних балтов-пруссов).",
          fr: "Population formée après 1945 par des colons venus de Russie centrale, Biélorussie et Ukraine sur l'ancienne Prusse-Orientale.",
          en: "Population formed after 1945 by settlers from Central Russia, Belarus, and Ukraine in former East Prussia."
        }
      },

      // --- NORTHWESTERN FEDERAL DISTRICT (NW) ---
      murmansk: {
        iso: "RU-MUR", dist: "NW", dom: "finnougric", label: "MUR", lx: 196, ly: 54,
        path: "M 162,36 L 214,34 L 236,56 L 218,74 L 166,70 Z",
        name: { ru: "Мурманская область", fr: "Oblast de Mourmansk", en: "Murmansk Oblast" },
        groups: { ru: "Кольские саамы, русские поморы, карелы, коми-ижемцы", fr: "Samis de Kola, Pomors russes, Caréliens, Komis-Ijmiens", en: "Kola Sámi, Russian Pomors, Karelians, Komi-Izhemtsy" },
        highlight: {
          ru: { title: "Коренное население (Кольские саамы): ~60% саамский / прауральский пласт", desc: "Среди автохтонных кольских саамов доля древнего саамского/уральского компонента составляет ~60–65% (Y-ДНК N1a1 ~48%, I1 ~14%). В масштабе всего современного населения области финно-угорский/саамский вклад равен ~32%, восточнославянский — ~63%." },
          fr: { title: "Population autochtone (Samis de Kola) : ~60 % d'ascendance samie / ouralienne", desc: "Chez les Samis autochtones de Kola, la composante ancestrale samie/ouralienne atteint ~60–65 % (ADN-Y N1a1 ~48 %). À l'échelle de l'oblast moderne, l'apport finno-ougrien/sami représente ~32 % contre ~63 % de slave oriental." },
          en: { title: "Indigenous Kola Sámi Population: ~60% Sámi / Proto-Uralic Ancestry", desc: "Among indigenous Kola Sámi, ancient Sámi/Uralic ancestry reaches ~60–65% (Y-DNA N1a1 ~48%). Across the entire contemporary oblast population, Finno-Ugric/Sámi substrate accounts for ~32% alongside ~63% East Slavic." }
        },
        ancestry: { slavic: 63, finnougric: 32, baltic: 3, siberian: 2 },
        ydna: { R1a: 34, N1c: 35, I2a: 11, I1: 8, R1b: 7, Q: 5 },
        history: {
          ru: "Древнейшим населением Кольского полуострова являются саамы (лопари), несущие уникальный сплав палеоевропейских охотников-собирателей и сибирско-уральской волны (N1a1). С XII–XV вв. побережье Белого моря осваивали новгородские поморы.",
          fr: "Les Samis sont les plus anciens habitants de Kola, portant un mélange de chasseurs-cueilleurs paléo-européens et d'une vague ouralo-sibérienne (N1a1), suivis dès le XIIe siècle par les Pomors de Novgorod.",
          en: "The Kola Peninsula's earliest inhabitants are the Sámi, carrying Mesolithic European and Siberian-Uralic (N1a1) ancestry, followed by Novgorodian Pomors from the 12th century."
        }
      },
      karelia: {
        iso: "RU-KR", dist: "NW", dom: "finnougric", label: "KR", lx: 162, ly: 108,
        path: "M 142,72 L 184,74 L 188,136 L 140,140 Z",
        name: { ru: "Республика Карелия", fr: "République de Carélie", en: "Republic of Karelia" },
        groups: { ru: "Карелы, вепсы, русские (поморы, заонежане)", fr: "Caréliens, Vepses, Russes (Pomors)", en: "Karelians, Vepsians, Russians (Pomors)" },
        highlight: {
          ru: { title: "Автохтонные карелы и вепсы: ~68% прибалтийско-финский компонент", desc: "У этнических карел и вепсов гаплогруппа N1c достигает 58–65%. В среднем по республике финно-угорский генетический пласт составляет ~46%." },
          fr: { title: "Caréliens et Vepses autochtones : ~68 % de composante fennique", desc: "Chez les Caréliens et Vepses, l'haplogroupe N1c atteint 58–65 %. Sur l'ensemble de la république, le substrat finno-ougrien s'élève à ~46 %." },
          en: { title: "Indigenous Karelians & Vepsians: ~68% Balto-Finnic Ancestry", desc: "Among ethnic Karelians and Vepsians, haplogroup N1c reaches 58–65%. Region-wide, Finno-Ugric genetic heritage accounts for ~46%." }
        },
        ancestry: { slavic: 49, finnougric: 46, baltic: 5 },
        ydna: { N1c: 44, R1a: 35, I1: 8, I2a: 8, R1b: 5 },
        history: {
          ru: "Карелия — сердце прибалтийско-финского этногенеза (корела, вепсы). Даже русскоязычное население Заонежья и Поморья генетически близко к карелам вследствие языкового сдвига без полной смены населения (Балановский и др.).",
          fr: "La Carélie est le berceau des peuples fenniques orientaux. Même les Russes locaux de Zaonejie sont génétiquement très proches des Caréliens.",
          en: "Karelia is the homeland of Eastern Balto-Finnic peoples. Even local Russian Pomors cluster closely with Karelians due to language shift."
        }
      },
      arkhangelsk: {
        iso: "RU-ARK", dist: "NW", dom: "slavic", label: "ARK", lx: 232, ly: 108,
        path: "M 188,88 L 274,84 L 282,136 L 188,136 Z",
        name: { ru: "Архангельская область", fr: "Oblast d'Arkhangelsk", en: "Arkhangelsk Oblast" },
        groups: { ru: "Русские поморы, северные русские, ненцы", fr: "Pomors russes, Russes du Nord, Nénètses", en: "Russian Pomors, Northern Russians, Nenets" },
        highlight: {
          ru: { title: "Северные русские и поморы: ~36% дославянский финно-угорский субстрат", desc: "По данным О. Балановского, русские Архангельской области (Пинега, Мезень) несут до 35–40% уральского/чудского субстрата при восточнославянском языке." },
          fr: { title: "Russes du Nord et Pomors : ~36 % de substrat finno-ougrien pré-slave", desc: "Selon O. Balanovsky, les Russes de Pinega et Mezen portent 35–40 % de substrat ouralien/Tchoude." },
          en: { title: "Northern Russians & Pomors: ~36% Pre-Slavic Finno-Ugric Substrate", desc: "Per Balanovsky et al., Russians of Pinega and Mezen carry 35–40% Uralic/Chud substrate." }
        },
        ancestry: { slavic: 60, finnougric: 36, baltic: 3, siberian: 1 },
        ydna: { R1a: 37, N1c: 38, I2a: 10, R1b: 7, I1: 8 },
        history: {
          ru: "Заселялась славянами из Новгорода и Ростово-Суздальской земли с XI–XIII вв. Местная летописная «чудь заволочская» влилась в состав севернорусского субэтноса.",
          fr: "Colonisée par Novgorod et Souzdal dès les XIe–XIIIe siècles, absorbant les tribus finno-ougriennes « Tchoudes de Zavolotchié ».",
          en: "Settled by Novgorodians and Suzdalians in the 11th–13th centuries, absorbing the Finno-Ugric 'Chud Zavolochskaya' tribes."
        }
      },
      nenets: {
        iso: "RU-NEN", dist: "NW", dom: "siberian", label: "NEN", lx: 312, ly: 66,
        path: "M 274,52 L 368,48 L 372,82 L 274,84 Z",
        name: { ru: "Ненецкий автономный округ", fr: "District autonome de Nénétsie", en: "Nenets Autonomous Okrug" },
        groups: { ru: "Ненцы, коми-ижемцы, русские поморы", fr: "Nénètses, Komis-Ijmiens, Pomors russes", en: "Nenets, Komi-Izhemtsy, Russian Pomors" },
        highlight: {
          ru: { title: "Тундровые ненцы: ~85% самодийско-сибирский генофонд (N1a2b / N1a1)", desc: "У европейских ненцев гаплогруппа N1a (N1a2b-P43 и N1a1) превышает 80%." },
          fr: { title: "Nénètses de la toundra : ~85 % de patrimoine samoyède-sibérien", desc: "Chez les Nénètses d'Europe, l'haplogroupe N1a dépasse 80 %." },
          en: { title: "Tundra Nenets: ~85% Samoyedic-Siberian Ancestry", desc: "Among European Nenets, haplogroup N1a exceeds 80%." }
        },
        ancestry: { slavic: 48, siberian: 32, finnougric: 20 },
        ydna: { N1c: 58, R1a: 26, I2a: 7, R1b: 5, Q: 4 },
        history: {
          ru: "Европейские ненцы мигрировали из низовьев Оби в тундры Припечорья в I тыс. н.э., ассимилировав досамодийскую культуру «сиртя».",
          fr: "Les Nénètses européens ont migré depuis l'Ob inférieur vers la toundra de la Petchora au Ier millénaire.",
          en: "European Nenets migrated from the lower Ob to the Pechora tundra in the 1st millennium CE."
        }
      },
      komi: {
        iso: "RU-KO", dist: "NW", dom: "finnougric", label: "KO", lx: 332, ly: 118,
        path: "M 282,84 L 372,82 L 382,158 L 284,158 Z",
        name: { ru: "Республика Коми", fr: "République des Komis", en: "Komi Republic" },
        groups: { ru: "Коми-зыряне, коми-ижемцы, русские", fr: "Komis-Zyriènes, Komis-Ijmiens, Russes", en: "Komi-Zyrians, Komi-Izhemtsy, Russians" },
        highlight: {
          ru: { title: "Коренные коми-зыряне: ~74% пермско-финно-угорский генофонд", desc: "Северные коми-ижемцы несут ~55% N1c и ~15% сибирского компонента. По республике финно-угорский вклад — ~42%." },
          fr: { title: "Komis autochtones : ~74 % de patrimoine permien finno-ougrien", desc: "Les Komis-Ijmiens portent ~55 % de N1c. À l'échelle de la république, l'apport finno-ougrien est de ~42 %." },
          en: { title: "Indigenous Komi: ~74% Permic Finno-Ugric Ancestry", desc: "Northern Komi-Izhemtsy carry ~55% N1c and ~15% Siberian ancestry. Republic-wide Finno-Ugric share is ~42%." }
        },
        ancestry: { slavic: 52, finnougric: 42, siberian: 4, baltic: 2 },
        ydna: { N1c: 42, R1a: 36, R1b: 9, I2a: 7, Q: 6 },
        history: {
          ru: "Коми-зыряне сформировались на базе ванвиздинской и вымской археологических культур в бассейне Вычегды и Печоры.",
          fr: "Les Komis-Zyriènes descendent des cultures de Vanvizdino et Vym dans les bassins de la Vytchegda et de la Petchora.",
          en: "Komi-Zyrians emerged from the Vanvizdino and Vym cultures in the Vychegda and Pechora basins."
        }
      },
      vologda: {
        iso: "RU-VLG", dist: "NW", dom: "slavic", label: "VLG", lx: 214, ly: 156,
        path: "M 176,136 L 266,136 L 266,174 L 176,174 Z",
        name: { ru: "Вологодская область", fr: "Oblast de Vologda", en: "Vologda Oblast" },
        groups: { ru: "Северные русские, вепсы", fr: "Russes du Nord, Vepses", en: "Northern Russians, Vepsians" },
        ancestry: { slavic: 66, finnougric: 30, baltic: 4 },
        ydna: { R1a: 42, N1c: 32, I2a: 11, R1b: 8, I1: 7 },
        history: {
          ru: "Классический ареал севернорусского генофонда, где славянская колонизация наложилась на вепсов и мерянские племена.",
          fr: "Foyer classique du patrimoine russe septentrional où la colonisation slave s'est superposée aux Vepses et Mériens.",
          en: "Classic Northern Russian genetic core where Slavic settlement overlaid Vepsian and Meryan populations."
        }
      },
      leningrad: {
        iso: "RU-LEN", dist: "NW", dom: "slavic", label: "LEN", lx: 136, ly: 156,
        path: "M 106,138 L 176,138 L 176,172 L 106,172 Z",
        name: { ru: "Ленинградская область", fr: "Oblast de Léningrad", en: "Leningrad Oblast" },
        groups: { ru: "Русские, вепсы, ижорцы, водь, финны", fr: "Russes, Vepses, Ingriens, Votes, Finnois", en: "Russians, Vepsians, Izhorians, Votes, Finns" },
        ancestry: { slavic: 70, finnougric: 23, baltic: 7 },
        ydna: { R1a: 46, N1c: 26, I2a: 12, R1b: 8, I1: 8 },
        history: {
          ru: "Ингерманландия и Приладожье — контактная зона ильменских словен и прибалтийско-финских народов (водь, ижора, вепсы, корела).",
          fr: "L'Ingrie et les rives du Ladoga forment une zone de contact historique entre Slaves de Novgorod, Votes, Ingriens et Vepses.",
          en: "Ingria and Lake Ladoga formed an ancient contact zone between Novgorodian Slavs, Votes, Izhorians, and Vepsians."
        }
      },
      spb: {
        iso: "RU-SPE", dist: "NW", dom: "slavic", label: "SPB", lx: 62, ly: 154,
        path: "M 50,142 A 12,12 0 1,0 74,142 A 12,12 0 1,0 50,142 Z",
        name: { ru: "Санкт-Петербург", fr: "Saint-Pétersbourg", en: "Saint Petersburg" },
        groups: { ru: "Русские (всех регионов), татары, украинцы, финны", fr: "Russes, Tatars, Ukrainiens, Finnois", en: "Russians, Tatars, Ukrainians, Finns" },
        ancestry: { slavic: 77, finnougric: 14, baltic: 6, turkic: 3 },
        ydna: { R1a: 47, N1c: 20, I2a: 14, R1b: 9, J2: 5, I1: 5 },
        history: {
          ru: "Мегаполис, аккумулировавший генофонд Северо-Запада, Центральной России и Поволжья с 1703 года.",
          fr: "Métropole ayant agrégé les populations du Nord-Ouest, de Russie centrale et de la Volga depuis 1703.",
          en: "Metropolis aggregating populations from Northwestern and Central Russia since 1703."
        }
      },
      novgorod: {
        iso: "RU-NGR", dist: "NW", dom: "slavic", label: "NGR", lx: 148, ly: 186,
        path: "M 128,172 L 176,172 L 176,198 L 128,198 Z",
        name: { ru: "Новгородская область", fr: "Oblast de Novgorod", en: "Novgorod Oblast" },
        groups: { ru: "Русские (ильменские словене)", fr: "Russes (Slovènes d'Ilmen)", en: "Russians (Ilmen Slavs)" },
        ancestry: { slavic: 76, finnougric: 16, baltic: 8 },
        ydna: { R1a: 49, N1c: 21, I2a: 14, R1b: 9, I1: 7 },
        history: {
          ru: "Колыбель ильменских словен и древнерусской государственности; сочетает R1a-Z280 с балтским и финским субстратом.",
          fr: "Berceau des Slovènes d'Ilmen et de la Rus' de Novgorod.",
          en: "Cradle of the Ilmen Slavs and Novgorod Republic."
        }
      },
      pskov: {
        iso: "RU-PSK", dist: "NW", dom: "slavic", label: "PSK", lx: 108, ly: 192,
        path: "M 92,172 L 128,172 L 128,214 L 92,214 Z",
        name: { ru: "Псковская область", fr: "Oblast de Pskov", en: "Pskov Oblast" },
        groups: { ru: "Русские (псковские кривичи), сету", fr: "Russes (Krivitches de Pskov), Setos", en: "Russians (Pskov Krivichs), Setos" },
        ancestry: { slavic: 75, baltic: 15, finnougric: 10 },
        ydna: { R1a: 51, N1c: 19, I2a: 13, R1b: 10, I1: 7 },
        history: {
          ru: "Ареал псковских кривичей, где славяне смешивались с восточными балтами (латгалами) и народом сету.",
          fr: "Territoire des Krivitches de Pskov, marqué par un fort substrat balte (Latgaliens) et fennique (Setos).",
          en: "Territory of the Pskov Krivichs, marked by strong Eastern Baltic and Seto Finnic admixture."
        }
      },

      // --- CENTRAL FEDERAL DISTRICT (CE) ---
      tver: {
        iso: "RU-TVE", dist: "CE", dom: "slavic", label: "TVE", lx: 162, ly: 214,
        path: "M 128,198 L 194,198 L 194,230 L 128,230 Z",
        name: { ru: "Тверская область", fr: "Oblast de Tver", en: "Tver Oblast" },
        groups: { ru: "Русские (кривичи), тверские карелы", fr: "Russes (Krivitches), Caréliens de Tver", en: "Russians (Krivichs), Tver Karelians" },
        ancestry: { slavic: 74, finnougric: 18, baltic: 8 },
        ydna: { R1a: 48, N1c: 23, I2a: 13, R1b: 9, I1: 7 },
        history: {
          ru: "Верхневолжье сочетает генофонд смоленско-полоцких кривичей, новгородских словен и тверских карел XVII века.",
          fr: "La Haute-Volga associe l'héritage des Krivitches, des Slovènes de Novgorod et des Caréliens de Tver.",
          en: "Upper Volga region blending Krivich, Novgorodian, and Tver Karelian ancestries."
        }
      },
      smolensk: {
        iso: "RU-SMO", dist: "CE", dom: "slavic", label: "SMO", lx: 118, ly: 236,
        path: "M 96,214 L 140,214 L 140,256 L 96,256 Z",
        name: { ru: "Смоленская область", fr: "Oblast de Smolensk", en: "Smolensk Oblast" },
        groups: { ru: "Русские (смоленские кривичи), белорусы", fr: "Russes (Krivitches), Biélorusses", en: "Russians (Smolensk Krivichs), Belarusians" },
        ancestry: { slavic: 79, baltic: 16, finnougric: 5 },
        ydna: { R1a: 55, I2a: 16, N1c: 13, R1b: 10, I1: 6 },
        history: {
          ru: "Один из самых высоких показателей R1a в России (~55%), отражающий древний балто-славянский континуум днепро-двинских балтов и кривичей.",
          fr: "L'un des taux les plus élevés d'haplogroupe R1a en Russie (~55 %), reflétant le continuum balto-slave des Krivitches.",
          en: "Among the highest R1a frequencies in Russia (~55%), reflecting the ancient Balto-Slavic continuum."
        }
      },
      moscow_obl: {
        iso: "RU-MOS", dist: "CE", dom: "slavic", label: "MOS", lx: 174, ly: 246,
        path: "M 140,230 L 204,230 L 204,262 L 140,262 Z",
        name: { ru: "Московская область", fr: "Oblast de Moscou", en: "Moscow Oblast" },
        groups: { ru: "Русские (потомки вятичей и кривичей)", fr: "Russes (Viatitches et Krivitches)", en: "Russians (Vyatichi & Krivichi)" },
        ancestry: { slavic: 80, finnougric: 12, baltic: 6, turkic: 2 },
        ydna: { R1a: 49, I2a: 16, N1c: 16, R1b: 10, I1: 5, J2: 4 },
        history: {
          ru: "Междуречье Оки и Волги, где в XI–XIII вв. славянские племена вятичей и кривичей ассимилировали мерю и мещеру.",
          fr: "Entre-deux-fleuves Oka-Volga où les Viatitches et Krivitches ont assimilé les Mériens et la Mechtchiora.",
          en: "Oka-Volga interfluve where Slavic Vyatichi and Krivichi assimilated Merya and Meshchera tribes."
        }
      },
      moscow: {
        iso: "RU-MOW", dist: "CE", dom: "slavic", label: "MOW", lx: 62, ly: 236,
        path: "M 50,224 A 12,12 0 1,0 74,224 A 12,12 0 1,0 50,224 Z",
        name: { ru: "Москва", fr: "Moscou", en: "Moscow" },
        groups: { ru: "Русские, татары, украинцы, армяне", fr: "Russes, Tatars, Ukrainiens, Arméniens", en: "Russians, Tatars, Ukrainians, Armenians" },
        ancestry: { slavic: 78, finnougric: 11, baltic: 5, turkic: 4, caucasian: 2 },
        ydna: { R1a: 48, I2a: 16, N1c: 15, R1b: 10, J2: 6, I1: 5 },
        history: {
          ru: "Историческое ядро вятичей и кривичей на Москве-реке, ставшее крупнейшим демографическим центром Восточной Европы.",
          fr: "Noyau historique des Viatitches et Krivitches devenu le grand creuset démographique de l'Europe orientale.",
          en: "Historical Vyatichi and Krivichi heartland that became Eastern Europe's largest demographic hub."
        }
      },
      yaroslavl: {
        iso: "RU-YAR", dist: "CE", dom: "slavic", label: "YAR", lx: 212, ly: 196,
        path: "M 194,174 L 232,174 L 232,216 L 194,216 Z",
        name: { ru: "Ярославская область", fr: "Oblast de Iaroslavl", en: "Yaroslavl Oblast" },
        groups: { ru: "Русские (ростово-ярославская группа)", fr: "Russes (groupe Rostov-Iaroslavl)", en: "Russians (Rostov-Yaroslavl)" },
        ancestry: { slavic: 74, finnougric: 21, baltic: 5 },
        ydna: { R1a: 46, N1c: 24, I2a: 14, R1b: 9, I1: 7 },
        history: {
          ru: "Вокруг озера Неро (Ростов Великий) располагался племенной центр летописной мери, вошедшей в состав русских в X–XII вв.",
          fr: "Autour du lac Nero (Rostov) se trouvait le centre des Mériens, intégrés au peuple russe aux Xe–XIIe siècles.",
          en: "Around Lake Nero (Rostov) lay the primary center of the Merya tribe, integrated into the Russian population in the 10th–12th centuries."
        }
      },
      kostroma: {
        iso: "RU-KOS", dist: "CE", dom: "slavic", label: "KOS", lx: 256, ly: 196,
        path: "M 232,174 L 284,174 L 284,216 L 232,216 Z",
        name: { ru: "Костромская область", fr: "Oblast de Kostroma", en: "Kostroma Oblast" },
        groups: { ru: "Русские (мерянский и марийский субстрат)", fr: "Russes (substrat mérien et mari)", en: "Russians (Meryan & Mari substrate)" },
        ancestry: { slavic: 70, finnougric: 26, baltic: 4 },
        ydna: { R1a: 44, N1c: 28, I2a: 12, R1b: 9, I1: 7 },
        history: {
          ru: "Переходная зона между Центральной и Северной Россией с ~26% финно-угорского (мерянско-марийского) субстрата.",
          fr: "Zone de transition entre Russie centrale et septentrionale avec ~26 % de substrat finno-ougrien.",
          en: "Transitional zone between Central and Northern Russia with ~26% Finno-Ugric substrate."
        }
      },
      ivanovo: {
        iso: "RU-IVA", dist: "CE", dom: "slavic", label: "IVA", lx: 238, ly: 226,
        path: "M 222,216 L 256,216 L 256,236 L 222,236 Z",
        name: { ru: "Ивановская область", fr: "Oblast d'Ivanovo", en: "Ivanovo Oblast" },
        groups: { ru: "Русские (мерянский субстрат)", fr: "Russes (substrat mérien)", en: "Russians (Meryan substrate)" },
        ancestry: { slavic: 75, finnougric: 20, baltic: 5 },
        ydna: { R1a: 47, N1c: 23, I2a: 14, R1b: 10, I1: 6 },
        history: {
          ru: "Волго-Клязьминское междуречье с заметным мерянским финно-угорским субстратом (~20%).",
          fr: "Entre-deux-fleuves Volga-Kliazma conservant un substrat finno-ougrien mérien notable (~20 %).",
          en: "Volga-Klyazma interfluve retaining a distinct Meryan Finno-Ugric substrate (~20%)."
        }
      },
      vladimir: {
        iso: "RU-VLA", dist: "CE", dom: "slavic", label: "VLA", lx: 226, ly: 248,
        path: "M 204,236 L 256,236 L 256,260 L 204,260 Z",
        name: { ru: "Владимирская область", fr: "Oblast de Vladimir", en: "Vladimir Oblast" },
        groups: { ru: "Русские (владимиро-суздальское ядро)", fr: "Russes (noyau Vladimir-Souzdal)", en: "Russians (Vladimir-Suzdal core)" },
        ancestry: { slavic: 77, finnougric: 18, baltic: 5 },
        ydna: { R1a: 48, N1c: 21, I2a: 15, R1b: 10, I1: 6 },
        history: {
          ru: "Ополье — ядро Северо-Восточной Руси, где славянские переселенцы ассимилировали мерю и мурому.",
          fr: "L'Opolié fut le cœur de la Rus' du Nord-Est, où les Slaves ont assimilé les tribus Meria et Mouroma.",
          en: "Zalesye Opolye was the heartland of Northeast Rus', where Slavs assimilated the Merya and Muroma tribes."
        }
      },
      kaluga: {
        iso: "RU-KLU", dist: "CE", dom: "slavic", label: "KLU", lx: 132, ly: 272,
        path: "M 116,256 L 150,256 L 150,286 L 116,286 Z",
        name: { ru: "Калужская область", fr: "Oblast de Kalouga", en: "Kaluga Oblast" },
        groups: { ru: "Русские (вятичи, балтский субстрат голядь)", fr: "Russes (Viatitches, substrat balte Goliad)", en: "Russians (Vyatichi, Galindian substrate)" },
        ancestry: { slavic: 82, baltic: 11, finnougric: 7 },
        ydna: { R1a: 52, I2a: 18, N1c: 13, R1b: 11, I1: 6 },
        history: {
          ru: "В бассейне Протвы и Угры до XII века сохранялось балтоязычное племя голядь, ассимилированное вятичами.",
          fr: "Dans les bassins de la Protva et de l'Ougra, la tribu balte des Goliades a été assimilée par les Viatitches jusqu'au XIIe siècle.",
          en: "In the Protva and Ugra basins, the Baltic Galindian tribe persisted until the 12th century."
        }
      },
      tula: {
        iso: "RU-TUL", dist: "CE", dom: "slavic", label: "TUL", lx: 168, ly: 274,
        path: "M 150,262 L 188,262 L 188,286 L 150,286 Z",
        name: { ru: "Тульская область", fr: "Oblast de Toula", en: "Tula Oblast" },
        groups: { ru: "Русские (верхнеокские вятичи)", fr: "Russes (Viatitches de la Haute-Oka)", en: "Russians (Upper Oka Vyatichi)" },
        ancestry: { slavic: 84, finnougric: 9, baltic: 5, turkic: 2 },
        ydna: { R1a: 52, I2a: 19, N1c: 13, R1b: 10, I1: 6 },
        history: {
          ru: "Верхняя Ока — историческое ядро племенного союза вятичей и засечной черты Московского государства.",
          fr: "La Haute-Oka fut le cœur des Viatitches puis de la ligne fortifiée de Moscovie.",
          en: "The Upper Oka was the heartland of the Vyatichi tribe and Muscovy's defensive line."
        }
      },
      ryazan: {
        iso: "RU-RYA", dist: "CE", dom: "slavic", label: "RYA", lx: 214, ly: 276,
        path: "M 188,260 L 242,260 L 242,292 L 188,292 Z",
        name: { ru: "Рязанская область", fr: "Oblast de Riazan", en: "Ryazan Oblast" },
        groups: { ru: "Русские (вятичи, мещера), татары-мишари", fr: "Russes (Viatitches, Mechtchiora), Tatars-Michars", en: "Russians (Vyatichi, Meshchera), Mishar Tatars" },
        ancestry: { slavic: 78, finnougric: 16, turkic: 6 },
        ydna: { R1a: 49, I2a: 17, N1c: 18, R1b: 9, J2: 7 },
        history: {
          ru: "Средняя Ока — зона контакта вятичей, древней мещеры, эрзи и Касимовского ханства (XV–XVII вв.).",
          fr: "Moyenne vallée de l'Oka, zone de contact entre Viatitches, Mechtchiora, Erzyas et le Khanat de Kassimov.",
          en: "Middle Oka contact zone between Vyatichi, Meshchera, Erzya, and the Qasim Khanate."
        }
      },
      bryansk: {
        iso: "RU-BRY", dist: "CE", dom: "slavic", label: "BRY", lx: 102, ly: 288,
        path: "M 82,272 L 122,272 L 122,306 L 82,306 Z",
        name: { ru: "Брянская область", fr: "Oblast de Briansk", en: "Bryansk Oblast" },
        groups: { ru: "Русские (радимичи и северяне)", fr: "Russes (Radimitches et Séverianes)", en: "Russians (Radimichs & Severians)" },
        ancestry: { slavic: 84, baltic: 12, finnougric: 4 },
        ydna: { R1a: 54, I2a: 20, N1c: 10, R1b: 10, I1: 6 },
        history: {
          ru: "Подесенье — зона расселения радимичей, северян и балтского племени голядь.",
          fr: "Bassin de la Desna peuplé par les Radimitches, Séverianes et Baltes Goliad.",
          en: "Desna basin settled by Radimichs, Severians, and Eastern Galindian Balts."
        }
      },
      oryol: {
        iso: "RU-ORL", dist: "CE", dom: "slavic", label: "ORL", lx: 142, ly: 298,
        path: "M 122,286 L 164,286 L 164,310 L 122,310 Z",
        name: { ru: "Орловская область", fr: "Oblast d'Orel", en: "Oryol Oblast" },
        groups: { ru: "Русские (вятичи и северяне)", fr: "Russes (Viatitches et Séverianes)", en: "Russians (Vyatichi & Severians)" },
        ancestry: { slavic: 86, baltic: 7, finnougric: 5, turkic: 2 },
        ydna: { R1a: 53, I2a: 21, N1c: 11, R1b: 9, I1: 6 },
        history: {
          ru: "Эталонный южнорусский генофонд с минимальным уральским влиянием и высокой долей R1a + I2a.",
          fr: "Profil génétique de référence des Russes du Sud avec un apport ouralien minimal.",
          en: "Reference Southern Russian genetic profile with minimal Uralic substrate."
        }
      },
      lipetsk: {
        iso: "RU-LIP", dist: "CE", dom: "slavic", label: "LIP", lx: 184, ly: 300,
        path: "M 164,286 L 204,286 L 204,314 L 164,314 Z",
        name: { ru: "Липецкая область", fr: "Oblast de Lipetsk", en: "Lipetsk Oblast" },
        groups: { ru: "Русские (рязанско-воронежская группа)", fr: "Russes", en: "Russians" },
        ancestry: { slavic: 85, finnougric: 8, baltic: 4, turkic: 3 },
        ydna: { R1a: 51, I2a: 20, N1c: 12, R1b: 10, I1: 7 },
        history: {
          ru: "Верхнее Подонье и бассейн реки Воронеж; формировалось как часть Рязанского княжества и Белгородской черты.",
          fr: "Haute vallée du Don, historiquement liée à la principauté de Riazan.",
          en: "Upper Don basin, historically tied to the Principality of Ryazan."
        }
      },
      tambov: {
        iso: "RU-TAM", dist: "CE", dom: "slavic", label: "TAM", lx: 224, ly: 304,
        path: "M 204,292 L 244,292 L 244,318 L 204,318 Z",
        name: { ru: "Тамбовская область", fr: "Oblast de Tambov", en: "Tambov Oblast" },
        groups: { ru: "Русские, мордва-мокша (субстрат), татары-мишари", fr: "Russes, Mordves-Mokchas, Tatars-Michars", en: "Russians, Moksha Mordvins, Mishar Tatars" },
        ancestry: { slavic: 80, finnougric: 14, turkic: 6 },
        ydna: { R1a: 49, I2a: 18, N1c: 16, R1b: 10, J2: 7 },
        history: {
          ru: "Бассейн Цны до XVII века был зоной расселения мордвы-мокши и мещеры.",
          fr: "Le bassin de la Tsna était peuplé de Mordves-Mokchas jusqu'au XVIIe siècle.",
          en: "The Tsna basin was inhabited by Moksha Mordvins and Meshchera until the 17th century."
        }
      },
      kursk: {
        iso: "RU-KRS", dist: "CE", dom: "slavic", label: "KRS", lx: 132, ly: 322,
        path: "M 110,310 L 156,310 L 156,334 L 110,334 Z",
        name: { ru: "Курская область", fr: "Oblast de Koursk", en: "Kursk Oblast" },
        groups: { ru: "Русские (потомки северян), украинцы", fr: "Russes (Séverianes), Ukrainiens", en: "Russians (Severians), Ukrainians" },
        ancestry: { slavic: 88, baltic: 5, finnougric: 4, turkic: 3 },
        ydna: { R1a: 54, I2a: 22, N1c: 9, R1b: 9, I1: 6 },
        history: {
          ru: "Земля летописных северян; образует единый генетический кластер с Черниговщиной и Белгородчиной.",
          fr: "Terre des Séverianes médiévaux, formant un cluster génétique homogène avec Belgorod.",
          en: "Land of the medieval Severians, forming a single genetic cluster with Belgorod."
        }
      },
      belgorod: {
        iso: "RU-BEL", dist: "CE", dom: "slavic", label: "BEL", lx: 142, ly: 344,
        path: "M 120,334 L 166,334 L 166,356 L 120,356 Z",
        name: { ru: "Белгородская область", fr: "Oblast de Belgorod", en: "Belgorod Oblast" },
        groups: { ru: "Русские (однодворцы, слобожане), украинцы", fr: "Russes, Ukrainiens", en: "Russians, Ukrainians" },
        ancestry: { slavic: 88, finnougric: 4, baltic: 4, turkic: 4 },
        ydna: { R1a: 53, I2a: 23, N1c: 9, R1b: 9, J2: 6 },
        history: {
          ru: "Заселялась в XVI–XVII вв. на Белгородской засечной черте; сохраняет яркий восточнославянский профиль.",
          fr: "Peuplée aux XVIe–XVIIe siècles le long de la ligne fortifiée de Belgorod.",
          en: "Settled in the 16th–17th centuries along the Belgorod defensive line."
        }
      },
      voronezh: {
        iso: "RU-VOR", dist: "CE", dom: "slavic", label: "VOR", lx: 188, ly: 336,
        path: "M 166,314 L 214,314 L 214,358 L 166,358 Z",
        name: { ru: "Воронежская область", fr: "Oblast de Voronej", en: "Voronezh Oblast" },
        groups: { ru: "Русские (однодворцы, донские казаки), украинцы", fr: "Russes, Cosaques du Don, Ukrainiens", en: "Russians, Don Cossacks, Ukrainians" },
        ancestry: { slavic: 85, finnougric: 6, turkic: 5, baltic: 4 },
        ydna: { R1a: 51, I2a: 21, N1c: 11, R1b: 10, J2: 7 },
        history: {
          ru: "Лесостепное Подонье, где встретились переселенцы из Рязани, Тулы и Слобожанщины.",
          fr: "Steppe boisée du Don où se sont rencontrés colons de Riazan, Toula et Slobodie.",
          en: "Forest-steppe Don region where settlers from Ryazan, Tula, and Sloboda met."
        }
      },

      // --- SOUTHERN FEDERAL DISTRICT (SO) ---
      crimea: {
        iso: "RU-CR", dist: "SO", dom: "slavic", label: "CR", lx: 84, ly: 392,
        path: "M 60,380 L 108,380 L 106,404 L 62,404 Z",
        name: { ru: "Республика Крым", fr: "République de Crimée", en: "Republic of Crimea" },
        groups: { ru: "Русские, украинцы, крымские татары (~13%)", fr: "Russes, Ukrainiens, Tatars de Crimée (~13 %)", en: "Russians, Ukrainians, Crimean Tatars (~13%)" },
        ancestry: { slavic: 77, turkic: 14, caucasian: 6, baltic: 3 },
        ydna: { R1a: 44, I2a: 20, R1b: 11, J2: 11, N1c: 8, G2a: 6 },
        history: {
          ru: "Перекресток античных греческих полисов, скифов, готов, генуэзцев, крымских татар и восточных славян.",
          fr: "Carrefour historique des cités grecques, Scythes, Goths, Génois, Tatars de Crimée et Slaves orientaux.",
          en: "Historical crossroads of ancient Greek colonies, Scythians, Goths, Genoese, Crimean Tatars, and East Slavs."
        }
      },
      sevastopol: {
        iso: "RU-SEV", dist: "SO", dom: "slavic", label: "SEV", lx: 46, ly: 406,
        path: "M 36,396 A 10,10 0 1,0 56,396 A 10,10 0 1,0 36,396 Z",
        name: { ru: "Севастополь", fr: "Sébastopol", en: "Sevastopol" },
        groups: { ru: "Русские, украинцы, греки, крымские татары", fr: "Russes, Ukrainiens, Grecs", en: "Russians, Ukrainians, Greeks" },
        ancestry: { slavic: 84, turkic: 7, caucasian: 6, baltic: 3 },
        ydna: { R1a: 47, I2a: 21, R1b: 11, J2: 9, N1c: 8, G2a: 4 },
        history: {
          ru: "Основан в 1783 году близ античного Херсонеса Таврического; население сформировано выходцами из Центральной и Южной России.",
          fr: "Fondée en 1783 près de l'antique Chersonèse Taurique, peuplée depuis la Russie centrale et méridionale.",
          en: "Founded in 1783 near ancient Tauric Chersonesus, settled from Central and Southern Russia."
        }
      },
      rostov: {
        iso: "RU-ROS", dist: "SO", dom: "slavic", label: "ROS", lx: 174, ly: 378,
        path: "M 146,358 L 208,358 L 208,396 L 146,396 Z",
        name: { ru: "Ростовская область", fr: "Oblast de Rostov", en: "Rostov Oblast" },
        groups: { ru: "Русские (донские казаки), армяне, украинцы", fr: "Russes (Cosaques du Don), Arméniens, Ukrainiens", en: "Russians (Don Cossacks), Armenians, Ukrainians" },
        ancestry: { slavic: 81, caucasian: 9, turkic: 6, finnougric: 4 },
        ydna: { R1a: 47, I2a: 21, R1b: 11, J2: 8, N1c: 8, G2a: 5 },
        history: {
          ru: "Нижний Дон — исторический центр донского казачества, вобравшего выходцев из Рязани, Украины, а также аланские и половецкие элементы.",
          fr: "Le Bas-Don est le foyer des Cosaques du Don, intégrant des éléments slaves, alains et kiptchaks.",
          en: "The Lower Don is the heartland of the Don Cossacks, blending Slavic settlers with Alanic and Kipchak elements."
        }
      },
      krasnodar: {
        iso: "RU-KDA", dist: "SO", dom: "slavic", label: "KDA", lx: 140, ly: 416,
        path: "M 116,396 L 168,396 L 168,438 L 116,438 Z",
        name: { ru: "Краснодарский край", fr: "Kraï de Krasnodar", en: "Krasnodar Krai" },
        groups: { ru: "Русские (кубанские казаки), армяне, украинцы, адыги", fr: "Russes (Cosaques du Kouban), Arméniens, Adyguéens", en: "Russians (Kuban Cossacks), Armenians, Adyghe" },
        ancestry: { slavic: 76, caucasian: 16, turkic: 5, finnougric: 3 },
        ydna: { R1a: 44, I2a: 21, R1b: 11, J2: 10, G2a: 8, N1c: 6 },
        history: {
          ru: "Кубань сочетает генофонд черноморских и линейных казаков с древним меото-адыгским кавказским субстратом.",
          fr: "Le Kouban associe le patrimoine des Cosaques de la mer Noire à un ancien substrat méote-adyguéen.",
          en: "Kuban blends Black Sea and Line Cossack lineages with an ancient Maeotian-Circassian substrate."
        }
      },
      adygea: {
        iso: "RU-AD", dist: "SO", dom: "slavic", label: "AD", lx: 146, ly: 428,
        path: "M 136,418 L 158,418 L 158,436 L 136,436 Z",
        name: { ru: "Республика Адыгея", fr: "République d'Adyguée", en: "Republic of Adygea" },
        groups: { ru: "Русские (~63%), адыги (черкесы ~25%), армяне", fr: "Russes (~63 %), Adyguéens (Tcherkesses ~25 %), Arméniens", en: "Russians (~63%), Adyghe (Circassians ~25%), Armenians" },
        highlight: {
          ru: { title: "Коренные адыги (черкесы): ~92% западнокавказский пласт (G2a ~52%)", desc: "Среди этнических адыгов гаплогруппа G2a2 достигает 50–55%. По республике в целом доля кавказского пласта составляет ~33%." },
          fr: { title: "Adyguéens autochtones : ~92 % ouest-caucasien (G2a ~52 %)", desc: "Chez les Adyguéens, l'haplogroupe G2a2 atteint 50–55 %." },
          en: { title: "Indigenous Adyghe (Circassians): ~92% West Caucasian Ancestry (G2a ~52%)", desc: "Among ethnic Adyghe, haplogroup G2a2 reaches 50–55%." }
        },
        ancestry: { slavic: 63, caucasian: 33, turkic: 2, finnougric: 2 },
        ydna: { R1a: 33, G2a: 22, I2a: 16, J2: 11, R1b: 10, N1c: 8 },
        history: {
          ru: "Адыги — прямые потомки племен майкопской и кобанской культур Северо-Западного Кавказа.",
          fr: "Les Adyguéens sont les descendants directs des cultures de Maïkop et de Koban.",
          en: "The Adyghe are direct descendants of the Bronze Age Maykop and Koban cultures."
        }
      },
      volgograd: {
        iso: "RU-VGG", dist: "SO", dom: "slavic", label: "VGG", lx: 234, ly: 364,
        path: "M 208,346 L 264,346 L 264,384 L 208,384 Z",
        name: { ru: "Волгоградская область", fr: "Oblast de Volgograd", en: "Volgograd Oblast" },
        groups: { ru: "Русские, казахи, украинцы, татары", fr: "Russes, Kazakhs, Ukrainiens, Tatars", en: "Russians, Kazakhs, Ukrainians, Tatars" },
        ancestry: { slavic: 82, turkic: 8, finnougric: 6, caucasian: 4 },
        ydna: { R1a: 48, I2a: 19, N1c: 11, R1b: 11, J2: 6, C2: 5 },
        history: {
          ru: "Волго-Донское переволочье — перекресток степных империй (сарматы, хазары, Золотая Орда) и русского казачьего освоения.",
          fr: "Isthme Volga-Don, carrefour des empires des steppes (Sarmates, Khazars, Horde d'Or) et de la colonisation russe.",
          en: "Volga-Don portage, crossroads of steppe empires and Russian frontier settlement."
        }
      },
      kalmykia: {
        iso: "RU-KL", dist: "SO", dom: "mongolic", label: "KL", lx: 232, ly: 404,
        path: "M 208,384 L 256,384 L 256,422 L 208,422 Z",
        name: { ru: "Республика Калмыкия", fr: "République de Kalmoukie", en: "Republic of Kalmykia" },
        groups: { ru: "Калмыки (ойраты ~62%), русские (~26%), даргинцы", fr: "Kalmouks (Oïrats ~62 %), Russes (~26 %), Darguines", en: "Kalmyks (Oirats ~62%), Russians (~26%), Dargins" },
        highlight: {
          ru: { title: "Коренные калмыки (ойраты): ~90% монгольско-ойратский генофонд (C2 ~62%)", desc: "Единственный монголоязычный народ Европы, пришедший из Джунгарии в XVII веке. Доминирует гаплогруппа C2-M217 (~62% у калмыков)." },
          fr: { title: "Kalmouks autochtones (Oïrats) : ~90 % d'ascendance mongole (C2 ~62 %)", desc: "Seul peuple mongolophone d'Europe, arrivé de Dzoungarie au XVIIe siècle, dominé par C2-M217." },
          en: { title: "Indigenous Kalmyks (Oirats): ~90% Mongolic Ancestry (C2 ~62%)", desc: "Europe's only Mongolic-speaking nation, migrating from Dzungaria in the 17th century." }
        },
        ancestry: { mongolic: 60, slavic: 28, turkic: 7, caucasian: 5 },
        ydna: { C2: 43, R1a: 21, N1c: 11, I2a: 9, R1b: 9, J2: 7 },
        history: {
          ru: "Предки калмыков — западные монголы (ойраты) откочевали из Центральной Азии в Прикаспийские степи в начале XVII века.",
          fr: "Les ancêtres des Kalmouks (Oïrats) ont migré d'Asie centrale vers les steppes caspiennes au début du XVIIe siècle.",
          en: "Kalmyk ancestors (Western Mongols / Oirats) migrated from Dzungaria to the Caspian steppe in the early 17th century."
        }
      },
      astrakhan: {
        iso: "RU-AST", dist: "SO", dom: "slavic", label: "AST", lx: 274, ly: 394,
        path: "M 256,374 L 292,374 L 288,422 L 256,422 Z",
        name: { ru: "Астраханская область", fr: "Oblast d'Astrakhan", en: "Astrakhan Oblast" },
        groups: { ru: "Русские (~64%), казахи (~16%), ногайцы и татары (~7%)", fr: "Russes (~64 %), Kazakhs (~16 %), Nogaïs et Tatars (~7 %)", en: "Russians (~64%), Kazakhs (~16%), Nogais & Tatars (~7%)" },
        ancestry: { slavic: 64, turkic: 26, mongolic: 4, caucasian: 4, finnougric: 2 },
        ydna: { R1a: 39, I2a: 15, C2: 14, R1b: 12, N1c: 11, J2: 9 },
        history: {
          ru: "Дельта Волги — наследие Хазарского каганата, Золотой Орды и Астраханского ханства с высокой долей казахского и ногайского компонентов.",
          fr: "Le delta de la Volga conserve l'héritage des Khazars, de la Horde d'Or et du Khanat d'Astrakhan.",
          en: "The Volga Delta carries the legacy of Khazaria, the Golden Horde, and the Astrakhan Khanate."
        }
      },

      // --- NORTH CAUCASIAN FEDERAL DISTRICT (NC) ---
      stavropol: {
        iso: "RU-STA", dist: "NC", dom: "slavic", label: "STA", lx: 192, ly: 416,
        path: "M 168,396 L 214,396 L 214,436 L 168,436 Z",
        name: { ru: "Ставропольский край", fr: "Kraï de Stavropol", en: "Stavropol Krai" },
        groups: { ru: "Русские (~80%), армяне (~6%), даргинцы, ногайцы", fr: "Russes (~80 %), Arméniens (~6 %), Darguines, Nogaïs", en: "Russians (~80%), Armenians (~6%), Dargins, Nogais" },
        ancestry: { slavic: 76, caucasian: 14, turkic: 7, finnougric: 3 },
        ydna: { R1a: 44, I2a: 19, R1b: 11, J2: 10, J1: 8, N1c: 8 },
        history: {
          ru: "Предкавказье: зона терского и кубанского казачества, русских переселенцев и степей ногайцев.",
          fr: "Précaucase : terre des Cosaques du Terek et du Kouban et des steppes nogaïes.",
          en: "Ciscaucasia: frontier of Terek and Kuban Cossacks and historic Nogai steppes."
        }
      },
      kchr: {
        iso: "RU-KC", dist: "NC", dom: "caucasian", label: "KC", lx: 156, ly: 446,
        path: "M 140,438 L 170,438 L 170,456 L 140,456 Z",
        name: { ru: "Карачаево-Черкесская Республика", fr: "Karatchaïévo-Tcherkessie", en: "Karachay-Cherkessia" },
        groups: { ru: "Карачаевцы (~44%), русские (~27%), черкесы (~13%), абазины", fr: "Karatchaïs (~44 %), Russes (~27 %), Tcherkesses (~13 %)", en: "Karachays (~44%), Russians (~27%), Cherkess (~13%)" },
        ancestry: { caucasian: 53, slavic: 28, turkic: 19 },
        ydna: { G2a: 29, R1a: 28, R1b: 14, J2: 12, I2a: 10, J1: 7 },
        history: {
          ru: "Карачаевцы сочетают автохтонный кавказский субстрат (G2a) с тюркским языком и высоким процентом R1a-Z93 и R1b.",
          fr: "Les Karatchaïs associent un substrat caucasien autochtone à une langue turcique.",
          en: "Karachays combine an autochthonous Caucasian substrate with a Kipchak Turkic language."
        }
      },
      kbr: {
        iso: "RU-KB", dist: "NC", dom: "caucasian", label: "KB", lx: 184, ly: 446,
        path: "M 170,436 L 196,436 L 196,456 L 170,456 Z",
        name: { ru: "Кабардино-Балкарская Республика", fr: "Kabardino-Balkarie", en: "Kabardino-Balkaria" },
        groups: { ru: "Кабардинцы (~57%), русские (~22%), балкарцы (~13%)", fr: "Kabardes (~57 %), Russes (~22 %), Balkars (~13 %)", en: "Kabardians (~57%), Russians (~22%), Balkars (~13%)" },
        ancestry: { caucasian: 64, slavic: 23, turkic: 13 },
        ydna: { G2a: 34, R1a: 23, J2: 14, R1b: 13, I2a: 9, J1: 7 },
        history: {
          ru: "Сочетает западнокавказский адыгский (кабардинский) генофонд с тюркоязычными горцами-балкарцами в Приэльбрусье.",
          fr: "Associe le patrimoine tcherkesse des Kabardes aux montagnards turcophones Balkars.",
          en: "Combines West Caucasian Kabardian Circassian ancestry with Turkic-speaking Balkar highlanders."
        }
      },
      ossetia: {
        iso: "RU-SE", dist: "NC", dom: "caucasian", label: "SE", lx: 206, ly: 448,
        path: "M 196,436 L 214,436 L 214,460 L 196,460 Z",
        name: { ru: "Республика Северная Осетия — Алания", fr: "Ossétie du Nord-Alanie", en: "North Ossetia–Alania" },
        groups: { ru: "Осетины (~68%), русские (~20%), ингуши", fr: "Ossètes (~68 %), Russes (~20 %), Ingouches", en: "Ossetians (~68%), Russians (~20%), Ingush" },
        highlight: {
          ru: { title: "Осетины: сплав кобанского субстрата (G2a ~65%) и ираноязычных алан", desc: "По отцовской линии доминирует кавказская гаплогруппа G2a1 (~60–70%), тогда как восточноиранский язык унаследован от скифо-сармато-алан." },
          fr: { title: "Ossètes : fusion du substrat de Koban (G2a ~65 %) et des Alains iranophones", desc: "Les lignées paternelles sont dominées par G2a1 (~60–70 %), tandis que la langue provient des Alains." },
          en: { title: "Ossetians: Fusion of Koban Substrate (G2a ~65%) & Iranic Alans", desc: "Paternal lineages are dominated by Caucasian G2a1 (~60–70%), while language derives from Scytho-Sarmatian Alans." }
        },
        ancestry: { caucasian: 69, slavic: 22, turkic: 6, finnougric: 3 },
        ydna: { G2a: 49, R1a: 15, J2: 14, I2a: 8, R1b: 8, J1: 6 },
        history: {
          ru: "Народ Центрального Кавказа, говорящий на восточноиранском языке алан, но по мужской линии восходящий к древним горцам кобанской культуры.",
          fr: "Peuple du Caucase central parlant une langue iranienne orientale héritée des Alains, enraciné dans la culture de Koban.",
          en: "Central Caucasian people speaking an East Iranic Alanic language while tracing paternal roots to the Bronze Age Koban culture."
        }
      },
      ingushetia: {
        iso: "RU-IN", dist: "NC", dom: "caucasian", label: "IN", lx: 221, ly: 448,
        path: "M 214,436 L 228,436 L 228,460 L 214,460 Z",
        name: { ru: "Республика Ингушетия", fr: "République d'Ingouchie", en: "Republic of Ingushetia" },
        groups: { ru: "Ингуши (галгай ~96%), чеченцы", fr: "Ingouches (~96 %), Tchétchènes", en: "Ingush (~96%), Chechens" },
        highlight: {
          ru: { title: "Ингуши: рекордная концентрация гаплогруппы J2a-M67 (~87%)", desc: "По данным Балановского и др., у ингушей самая высокая в мире частота гаплогруппы J2 (~85–88%) вследствие эффекта основателя." },
          fr: { title: "Ingouches : concentration record de l'haplogroupe J2a-M67 (~87 %)", desc: "Les Ingouches présentent la fréquence mondiale la plus élevée de J2 (~85–88 %)." },
          en: { title: "Ingush: World-Record Concentration of Haplogroup J2a-M67 (~87%)", desc: "The Ingush exhibit the highest global frequency of haplogroup J2 (~85–88%) due to founder effects." }
        },
        ancestry: { caucasian: 97, turkic: 2, slavic: 1 },
        ydna: { J2: 87, J1: 5, G2a: 4, R1a: 2, R1b: 2 },
        history: {
          ru: "Ингуши (галгай) в горных ущельях Джейраха и Ассы демонстрируют классический пример устойчивости автохтонных кавказских линий.",
          fr: "Les Ingouches illustrent un cas classique de continuité des lignées caucasiennes autochtones.",
          en: "The Ingush of the mountain gorges exemplify deep continuity of indigenous Caucasian lineages."
        }
      },
      chechnya: {
        iso: "RU-CE", dist: "NC", dom: "caucasian", label: "CE", lx: 238, ly: 446,
        path: "M 228,432 L 248,432 L 248,460 L 228,460 Z",
        name: { ru: "Чеченская Республика", fr: "République tchétchène", en: "Chechen Republic" },
        groups: { ru: "Чеченцы (нохчий ~96%), кумыки, русские", fr: "Tchétchènes (~96 %), Koumyks, Russes", en: "Chechens (~96%), Kumyks, Russians" },
        highlight: {
          ru: { title: "Чеченцы: ~96% автохтонный нахский кавказский генофонд (J2 ~56%, J1 ~21%)", desc: "Высочайшая генетическая однородность: преобладает кавказский субклад J2a-M67 (~56%) и J1 (~21%)." },
          fr: { title: "Tchétchènes : ~96 % de patrimoine autochtone nakh (J2 ~56 %, J1 ~21 %)", desc: "Forte homogénéité génétique dominée par J2a-M67 (~56 %) et J1 (~21 %)." },
          en: { title: "Chechens: ~96% Autochthonous Nakh Caucasian Ancestry (J2 ~56%, J1 ~21%)", desc: "Remarkable genetic homogeneity dominated by Caucasian J2a-M67 (~56%) and J1 (~21%)." }
        },
        ancestry: { caucasian: 96, turkic: 2, slavic: 2 },
        ydna: { J2: 56, J1: 21, G2a: 8, R1a: 6, R1b: 5, I2a: 4 },
        history: {
          ru: "Вайнахский этнос сформировался в горах Центрального и Восточного Кавказа, сохранив архаичный нахско-дагестанский генетический профиль.",
          fr: "Le peuple vaïnakh s'est formé dans les montagnes du Caucase central et oriental.",
          en: "The Vainakh population formed in the Central-Eastern Caucasus highlands."
        }
      },
      dagestan: {
        iso: "RU-DA", dist: "NC", dom: "caucasian", label: "DA", lx: 264, ly: 448,
        path: "M 248,424 L 278,424 L 284,474 L 248,468 Z",
        name: { ru: "Республика Дагестан", fr: "République du Daghestan", en: "Republic of Dagestan" },
        groups: { ru: "Аварцы, даргинцы, кумыки, лезгины, лакцы, ногайцы", fr: "Avars, Darguines, Koumyks, Lezguiens, Laks, Nogaïs", en: "Avars, Dargins, Kumyks, Lezgins, Laks, Nogais" },
        highlight: {
          ru: { title: "Народы Нагорного Дагестана: ~94% автохтонный кавказский пласт (J1 ~65–75%)", desc: "У аварцев, даргинцев и лезгин субклад J1-Z1842 достигает рекордных в мире 60–80%, отражая непрерывность населения с бронзового века." },
          fr: { title: "Peuples du Daghestan montagneux : ~94 % autochtone caucasien (J1 ~65–75 %)", desc: "Chez les Avars, Darguines et Lezguiens, l'haplogroupe J1-Z1842 atteint 60–80 %, un record mondial." },
          en: { title: "Highland Dagestanis: ~94% Autochthonous Caucasian Ancestry (J1 ~65–75%)", desc: "Among Avars, Dargins, and Lezgins, haplogroup J1-Z1842 reaches 60–80%—the highest globally." }
        },
        ancestry: { caucasian: 85, turkic: 11, slavic: 4 },
        ydna: { J1: 58, J2: 14, R1b: 9, G2a: 7, R1a: 7, C2: 5 },
        history: {
          ru: "«Гора языков» Восточного Кавказа: нахско-дагестанские народы сохраняют глубокую изоляцию со времен куро-аракской культуры, а на равнине живут кумыки и ногайцы.",
          fr: "« Montagne des langues » du Caucase oriental : continuité depuis la culture Kouro-Araxe dans les montagnes, Koumyks et Nogaïs dans la plaine.",
          en: "'Mountain of Languages' of the Eastern Caucasus: Bronze Age continuity in the highlands, Turkic Kumyks and Nogais on the Caspian plain."
        }
      },

      // --- VOLGA FEDERAL DISTRICT (VO) ---
      kirov: {
        iso: "RU-KIR", dist: "VO", dom: "slavic", label: "KIR", lx: 304, ly: 194,
        path: "M 284,158 L 328,158 L 328,230 L 284,230 Z",
        name: { ru: "Кировская область", fr: "Oblast de Kirov", en: "Kirov Oblast" },
        groups: { ru: "Русские (вятчане ~91%), марийцы, татары, удмурты", fr: "Russes (~91 %), Maris, Tatars, Oudmourtes", en: "Russians (~91%), Mari, Tatars, Udmurts" },
        ancestry: { slavic: 71, finnougric: 25, turkic: 4 },
        ydna: { R1a: 45, N1c: 28, I2a: 12, R1b: 9, I1: 6 },
        history: {
          ru: "Вятская земля осваивалась новгородскими и суздальскими переселенцами, ассимилировавшими марийское и удмуртское население.",
          fr: "La terre de Viatka fut colonisée par les Novgorodiens et Souzdaliens qui ont assimilé les populations locales.",
          en: "The Vyatka land was settled by Novgorodians and Suzdalians who assimilated local Mari and Udmurt populations."
        }
      },
      nizhny: {
        iso: "RU-NIZ", dist: "VO", dom: "slavic", label: "NIZ", lx: 266, ly: 248,
        path: "M 242,230 L 288,230 L 288,272 L 242,272 Z",
        name: { ru: "Нижегородская область", fr: "Oblast de Nijni Novgorod", en: "Nizhny Novgorod Oblast" },
        groups: { ru: "Русские (~94%), татары-мишари, мордва-эрзя, марийцы", fr: "Russes (~94 %), Tatars-Michars, Erzyas, Maris", en: "Russians (~94%), Mishar Tatars, Erzya Mordvins, Mari" },
        ancestry: { slavic: 78, finnougric: 16, turkic: 6 },
        ydna: { R1a: 48, N1c: 20, I2a: 15, R1b: 10, J2: 7 },
        history: {
          ru: "Слияние Оки и Волги — исторический рубеж Руси, мордвы-эрзи, марийцев и Волжской Булгарии.",
          fr: "Confluent de l'Oka et de la Volga, frontière historique entre la Rus', les Erzyas, les Maris et la Bulgarie de la Volga.",
          en: "Confluence of the Oka and Volga, historic frontier of Rus', Erzya Mordvins, Mari, and Volga Bulgaria."
        }
      },
      mari_el: {
        iso: "RU-ME", dist: "VO", dom: "slavic", label: "ME", lx: 304, ly: 242,
        path: "M 288,230 L 322,230 L 322,254 L 288,254 Z",
        name: { ru: "Республика Марий Эл", fr: "République des Maris", en: "Mari El Republic" },
        groups: { ru: "Русские (~48%), марийцы (~44%), татары (~5%)", fr: "Russes (~48 %), Maris (~44 %), Tatars (~5 %)", en: "Russians (~48%), Mari (~44%), Tatars (~5%)" },
        highlight: {
          ru: { title: "Коренные марийцы: ~84% поволжско-финский генофонд (N1c ~51%, R1a ~31%)", desc: "Марийцы сохранили дохристианскую традиционную религию и древний уральский профиль с ~20% сибирского компонента." },
          fr: { title: "Maris autochtones : ~84 % finno-volgaïque (N1c ~51 %)", desc: "Les Maris ont préservé leur religion traditionnelle et un profil génétique ouralien ancien." },
          en: { title: "Indigenous Mari: ~84% Volga-Finnic Ancestry (N1c ~51%, R1a ~31%)", desc: "The Mari preserved traditional animist practices alongside an ancient Uralic profile." }
        },
        ancestry: { slavic: 48, finnougric: 46, turkic: 6 },
        ydna: { N1c: 41, R1a: 38, I2a: 9, R1b: 7, J2: 5 },
        history: {
          ru: "Марийцы сформировались в лесах Среднего Поволжья (ананьинская и азелинская культуры).",
          fr: "Les Maris se sont formés dans les forêts de la Moyenne-Volga.",
          en: "The Mari developed in the Middle Volga forests (Ananyino and Azelino cultures)."
        }
      },
      chuvashia: {
        iso: "RU-CU", dist: "VO", dom: "turkic", label: "CU", lx: 298, ly: 266,
        path: "M 288,254 L 312,254 L 312,278 L 288,278 Z",
        name: { ru: "Чувашская Республика", fr: "République de Tchouvachie", en: "Chuvash Republic" },
        groups: { ru: "Чуваши (~64%), русские (~31%), татары", fr: "Tchouvaches (~64 %), Russes (~31 %), Tatars", en: "Chuvash (~64%), Russians (~31%), Tatars" },
        highlight: {
          ru: { title: "Чуваши: единственные живые носители огурской ветви тюркских языков (N1c ~28%, R1a ~32%)", desc: "Генофонд чувашей сочетает наследие волжских булгар-сувар и финно-угорского субстрата Правобережья Волги." },
          fr: { title: "Tchouvaches : seuls locuteurs vivants de la branche oghoure (N1c ~28 %, R1a ~32 %)", desc: "Leur patrimoine unit l'héritage des Bulgares de la Volga et un substrat finno-ougrien." },
          en: { title: "Chuvash: Sole Living Speakers of Oghur Turkic (N1c ~28%, R1a ~32%)", desc: "Chuvash genetics blends Volga Bulgar-Suvar heritage with a Volga-Finnic substrate." }
        },
        ancestry: { turkic: 56, slavic: 31, finnougric: 13 },
        ydna: { R1a: 37, N1c: 25, I2a: 13, R1b: 11, J2: 8, C2: 6 },
        history: {
          ru: "Прямые языковые наследники волжских булгар и сувар, укрывшихся в лесах Правобережья Волги.",
          fr: "Héritiers linguistiques directs des Bulgares de la Volga et des Souvars.",
          en: "Direct linguistic descendants of the Volga Bulgars and Suvars."
        }
      },
      mordovia: {
        iso: "RU-MO", dist: "VO", dom: "slavic", label: "MO", lx: 264, ly: 284,
        path: "M 242,272 L 288,272 L 288,294 L 242,294 Z",
        name: { ru: "Республика Мордовия", fr: "République de Mordovie", en: "Republic of Mordovia" },
        groups: { ru: "Русские (~52%), мордва (эрзя и мокша ~40%), татары-мишари", fr: "Russes (~52 %), Mordves (Erzyas et Mokchas ~40 %)", en: "Russians (~52%), Mordvins (Erzya & Moksha ~40%)" },
        highlight: {
          ru: { title: "Эрзя и мокша: западный финно-угорский генофонд (R1a ~44%, N1c ~24%)", desc: "Генетически эрзя и мокша очень близки к центральным и южным русским." },
          fr: { title: "Erzyas et Mokchas : patrimoine finno-ougrien occidental (R1a ~44 %, N1c ~24 %)", desc: "Génétiquement proches des Russes centraux, illustrant une cohabitation millénaire." },
          en: { title: "Erzya & Moksha: Western Finno-Ugric Profile (R1a ~44%, N1c ~24%)", desc: "Genetically close to Central Russians, reflecting millennia of coexistence." }
        },
        ancestry: { slavic: 53, finnougric: 41, turkic: 6 },
        ydna: { R1a: 46, N1c: 22, I2a: 15, R1b: 10, J2: 7 },
        history: {
          ru: "Древние поволжско-финские народы эрзя и мокша населяют междуречье Оки и Суры с эпохи городецкой культуры.",
          fr: "Les peuples finno-volgaïques Erzya et Mokcha occupent l'interfluve Oka-Soura depuis l'âge du fer.",
          en: "Ancient Volga-Finnic Erzya and Moksha peoples have inhabited the Oka-Sura interfluve since the Iron Age."
        }
      },
      penza: {
        iso: "RU-PNZ", dist: "VO", dom: "slavic", label: "PNZ", lx: 266, ly: 306,
        path: "M 244,294 L 290,294 L 290,318 L 244,318 Z",
        name: { ru: "Пензенская область", fr: "Oblast de Penza", en: "Penza Oblast" },
        groups: { ru: "Русские (~86%), татары-мишари (~6%), мордва (~5%)", fr: "Russes (~86 %), Tatars-Michars (~6 %), Mordves (~5 %)", en: "Russians (~86%), Mishar Tatars (~6%), Mordvins (~5%)" },
        ancestry: { slavic: 78, finnougric: 14, turkic: 8 },
        ydna: { R1a: 49, I2a: 17, N1c: 16, R1b: 10, J2: 8 },
        history: {
          ru: "Сурско-Мокшанское междуречье: коренной ареал мордвы-мокши, буртасов и татар-мишарей.",
          fr: "Entre-deux-fleuves Soura-Mokcha : foyer des Mordves-Mokchas, Bourtasses et Tatars-Michars.",
          en: "Sura-Moksha interfluve: homeland of Moksha Mordvins, Burtas, and Mishar Tatars."
        }
      },
      ulyanovsk: {
        iso: "RU-ULY", dist: "VO", dom: "slavic", label: "ULY", lx: 306, ly: 294,
        path: "M 288,278 L 324,278 L 324,308 L 288,308 Z",
        name: { ru: "Ульяновская область", fr: "Oblast d'Oulianovsk", en: "Ulyanovsk Oblast" },
        groups: { ru: "Русские (~74%), татары (~12%), чуваши (~8%), мордва", fr: "Russes (~74 %), Tatars (~12 %), Tchouvaches (~8 %)", en: "Russians (~74%), Tatars (~12%), Chuvash (~8%)" },
        ancestry: { slavic: 69, turkic: 20, finnougric: 11 },
        ydna: { R1a: 46, N1c: 19, I2a: 16, R1b: 11, J2: 8 },
        history: {
          ru: "Симбирское Поволжье — часть исторической Волжской Булгарии, заселенная в XVII веке вдоль Симбирской черты.",
          fr: "Région de Simbirsk, ancienne partie de la Bulgarie de la Volga colonisée au XVIIe siècle.",
          en: "Simbirsk Volga region, formerly part of Volga Bulgaria, settled in the 17th century."
        }
      },
      tatarstan: {
        iso: "RU-TA", dist: "VO", dom: "turkic", label: "TA", lx: 344, ly: 266,
        path: "M 312,250 L 376,250 L 376,284 L 312,284 Z",
        name: { ru: "Республика Татарстан", fr: "République du Tatarstan", en: "Republic of Tatarstan" },
        groups: { ru: "Казанские татары (~53%), русские (~40%), чуваши (~3%)", fr: "Tatars de Kazan (~53 %), Russes (~40 %), Tchouvaches (~3 %)", en: "Volga Tatars (~53%), Russians (~40%), Chuvash (~3%)" },
        highlight: {
          ru: { title: "Казанские татары: синтез Волжской Булгарии, финно-угров и Кипчакской степи", desc: "У казанских татар R1a составляет ~34%, N1c ~23%, R1b ~13%, J2 ~10%, I2a ~10%." },
          fr: { title: "Tatars de Kazan : synthèse de la Bulgarie de la Volga, des Finno-Ougriens et des Kiptchaks", desc: "Chez les Tatars de Kazan, R1a atteint ~34 %, N1c ~23 %, R1b ~13 % et J2 ~10 %." },
          en: { title: "Volga Tatars: Synthesis of Volga Bulgaria, Finno-Ugric Substrate & Kipchak Steppe", desc: "Among Kazan Tatars, R1a is ~34%, N1c ~23%, R1b ~13%, and J2 ~10%." }
        },
        ancestry: { turkic: 51, slavic: 39, finnougric: 10 },
        ydna: { R1a: 39, N1c: 21, I2a: 12, R1b: 12, J2: 9, C2: 7 },
        history: {
          ru: "Среднее Поволжье — наследник Волжской Булгарии и Казанского ханства, объединивший булгар, кипчаков и финно-угорские племена.",
          fr: "La Moyenne-Volga hérite de la Bulgarie de la Volga et du Khanat de Kazan.",
          en: "Middle Volga successor to Volga Bulgaria and the Kazan Khanate."
        }
      },
      udmurtia: {
        iso: "RU-UD", dist: "VO", dom: "slavic", label: "UD", lx: 348, ly: 230,
        path: "M 328,210 L 368,210 L 368,250 L 328,250 Z",
        name: { ru: "Удмуртская Республика", fr: "République d'Oudmourtie", en: "Udmurt Republic" },
        groups: { ru: "Русские (~62%), удмурты (~28%), татары (~6%), бесермяне", fr: "Russes (~62 %), Oudmourtes (~28 %), Tatars (~6 %)", en: "Russians (~62%), Udmurts (~28%), Tatars (~6%)" },
        highlight: {
          ru: { title: "Коренные удмурты: ~82% пермско-финно-угорский генофонд (N1c ~62%)", desc: "Удмурты обладают одной из самых высоких частот гаплогруппы N1c в Европе (~60–67%)." },
          fr: { title: "Oudmourtes autochtones : ~82 % de patrimoine permien (N1c ~62 %)", desc: "Les Oudmourtes présentent l'une des fréquences les plus élevées d'haplogroupe N1c en Europe." },
          en: { title: "Indigenous Udmurts: ~82% Permic Finno-Ugric Ancestry (N1c ~62%)", desc: "Udmurts exhibit one of the highest frequencies of haplogroup N1c in Europe (~60–67%)." }
        },
        ancestry: { slavic: 56, finnougric: 37, turkic: 7 },
        ydna: { N1c: 42, R1a: 36, I2a: 9, R1b: 8, J2: 5 },
        history: {
          ru: "Вятско-Камское междуречье — родина пермских финно-угров (удмуртов) и этногруппы бесермян.",
          fr: "Entre-deux-fleuves Viatka-Kama, berceau des Oudmourtes permiens et des Bessermianes.",
          en: "Vyatka-Kama interfluve, homeland of the Permic Udmurts and Besermyans."
        }
      },
      perm: {
        iso: "RU-PER", dist: "VO", dom: "slavic", label: "PER", lx: 394, ly: 204,
        path: "M 368,166 L 420,166 L 420,244 L 368,244 Z",
        name: { ru: "Пермский край", fr: "Kraï de Perm", en: "Perm Krai" },
        groups: { ru: "Русские (~85%), коми-пермяки (~3%), татары (~4%)", fr: "Russes (~85 %), Komis-Permiaks (~3 %), Tatars (~4 %)", en: "Russians (~85%), Komi-Permyaks (~3%), Tatars (~4%)" },
        ancestry: { slavic: 68, finnougric: 25, turkic: 7 },
        ydna: { R1a: 43, N1c: 29, I2a: 11, R1b: 10, J2: 7 },
        history: {
          ru: "Пермь Великая — историческая родина коми-пермяков; с XVI века активно осваивалась Строгановыми и переселенцами с Русского Севера.",
          fr: "La Grande Permie, patrie des Komis-Permiaks, colonisée dès le XVIe siècle par les Stroganov.",
          en: "Great Perm, homeland of the Komi-Permyaks, settled from the 16th century by Northern Russians."
        }
      },
      samara: {
        iso: "RU-SAM", dist: "VO", dom: "slavic", label: "SAM", lx: 336, ly: 304,
        path: "M 324,284 L 360,284 L 360,322 L 324,322 Z",
        name: { ru: "Самарская область", fr: "Oblast de Samara", en: "Samara Oblast" },
        groups: { ru: "Русские (~85%), татары (~4%), чуваши (~3%), мордва", fr: "Russes (~85 %), Tatars (~4 %), Tchouvaches (~3 %)", en: "Russians (~85%), Tatars (~4%), Chuvash (~3%)" },
        ancestry: { slavic: 78, turkic: 12, finnougric: 10 },
        ydna: { R1a: 48, I2a: 17, N1c: 16, R1b: 11, J2: 8 },
        history: {
          ru: "Самарская Лука — зона пересечения волжских булгар, ногайцев, мордвы, чувашей и русских переселенцев.",
          fr: "Boucle de Samara, carrefour des Bulgares de la Volga, Nogaïs, Mordves, Tchouvaches et colons russes.",
          en: "Samara Bend, crossroads of Volga Bulgars, Nogais, Mordvins, Chuvash, and Russian settlers."
        }
      },
      saratov: {
        iso: "RU-SAR", dist: "VO", dom: "slavic", label: "SAR", lx: 292, ly: 336,
        path: "M 264,318 L 324,318 L 324,356 L 264,356 Z",
        name: { ru: "Саратовская область", fr: "Oblast de Saratov", en: "Saratov Oblast" },
        groups: { ru: "Русские (~87%), казахи (~3%), татары (~2%), украинцы", fr: "Russes (~87 %), Kazakhs (~3 %), Tatars (~2 %)", en: "Russians (~87%), Kazakhs (~3%), Tatars (~2%)" },
        ancestry: { slavic: 80, turkic: 11, finnougric: 6, baltic: 3 },
        ydna: { R1a: 48, I2a: 18, N1c: 14, R1b: 11, J2: 6, C2: 3 },
        history: {
          ru: "Нижнее Поволжье с центром в золотоордынском Укеке; в XVIII–XIX вв. заселялось русскими, украинцами и поволжскими немцами.",
          fr: "Basse-Volga centrée sur l'ancienne cité d'Ukek de la Horde d'Or.",
          en: "Lower Volga centered near Golden Horde Ukek, extensively settled in the 18th–19th centuries."
        }
      },
      bashkortostan: {
        iso: "RU-BA", dist: "VO", dom: "turkic", label: "BA", lx: 394, ly: 278,
        path: "M 368,250 L 422,250 L 422,306 L 368,306 Z",
        name: { ru: "Республика Башкортостан", fr: "République de Bachkirie", en: "Republic of Bashkortostan" },
        groups: { ru: "Русские (~37%), башкиры (~32%), татары (~24%), чуваши, марийцы", fr: "Russes (~37 %), Bachkirs (~32 %), Tatars (~24 %)", en: "Russians (~37%), Bashkirs (~32%), Tatars (~24%)" },
        highlight: {
          ru: { title: "Коренные башкиры: родоплеменная структура (R1b ~35–48%, R1a ~26%, N1c ~17%)", desc: "У юго-восточных башкир степная ветвь R1b-Z2103 достигает 50–80%, а восточно-евразийский вклад составляет ~35–45%." },
          fr: { title: "Bachkirs autochtones : structure tribale (R1b ~35–48 %, R1a ~26 %, N1c ~17 %)", desc: "Chez les Bachkirs du Sud-Est, la branche steppique R1b-Z2103 atteint 50–80 %." },
          en: { title: "Indigenous Bashkirs: Distinct Clan Structure (R1b ~35–48%, R1a ~26%, N1c ~17%)", desc: "Among southeastern Bashkir clans, steppe branch R1b-Z2103 reaches 50–80%." }
        },
        ancestry: { turkic: 53, slavic: 36, finnougric: 9, siberian: 2 },
        ydna: { R1a: 34, R1b: 24, N1c: 19, I2a: 10, C2: 8, J2: 5 },
        history: {
          ru: "Южный Урал — зона контакта древнеугорских (мадьярских), сармато-аланских и кипчакских племен.",
          fr: "L'Oural du Sud fut une zone de contact entre tribus ougriennes, sarmato-alaines et turciques.",
          en: "The Southern Urals formed a contact zone between Ugrian, Sarmato-Alanic, and Kipchak Turkic tribes."
        }
      },
      orenburg: {
        iso: "RU-ORE", dist: "VO", dom: "slavic", label: "ORE", lx: 374, ly: 326,
        path: "M 324,308 L 422,306 L 422,344 L 324,344 Z",
        name: { ru: "Оренбургская область", fr: "Oblast d'Orenbourg", en: "Orenburg Oblast" },
        groups: { ru: "Русские (~76%), татары (~7%), казахи (~6%), башкиры", fr: "Russes (~76 %), Tatars (~7 %), Kazakhs (~6 %), Bachkirs", en: "Russians (~76%), Tatars (~7%), Kazakhs (~6%), Bashkirs" },
        ancestry: { slavic: 73, turkic: 19, finnougric: 6, mongolic: 2 },
        ydna: { R1a: 45, I2a: 15, R1b: 14, N1c: 13, C2: 8, J2: 5 },
        history: {
          ru: "Южноуральские степи — древний ареал сарматов, башкир, ногайцев и Младшего жуза казахов.",
          fr: "Steppes de l'Oural méridional : ancien territoire des Sarmates, Bachkirs, Nogaïs et Kazakhs.",
          en: "Southern Ural steppes: ancient domain of Sarmatians, Bashkirs, Nogais, and Junior Jüz Kazakhs."
        }
      },

      // --- URAL FEDERAL DISTRICT (UR) ---
      sverdlovsk: {
        iso: "RU-SVE", dist: "UR", dom: "slavic", label: "SVE", lx: 448, ly: 214,
        path: "M 420,178 L 478,178 L 478,250 L 420,250 Z",
        name: { ru: "Свердловская область", fr: "Oblast de Sverdlovsk", en: "Sverdlovsk Oblast" },
        groups: { ru: "Русские (~90%), татары (~3%), башкиры, марийцы, манси", fr: "Russes (~90 %), Tatars (~3 %), Bachkirs, Mansis", en: "Russians (~90%), Tatars (~3%), Bashkirs, Mansi" },
        ancestry: { slavic: 78, finnougric: 14, turkic: 8 },
        ydna: { R1a: 47, N1c: 21, I2a: 14, R1b: 11, J2: 7 },
        history: {
          ru: "Средний Урал: коренная земля манси (вогулов), ставшая в XVIII веке горнозаводским сердцем России.",
          fr: "Oural moyen : terre autochtone des Mansis, devenue au XVIIIe siècle le cœur métallurgique de la Russie.",
          en: "Middle Urals: ancestral land of the Mansi, industrialized in the 18th century by Northern Russian settlers."
        }
      },
      chelyabinsk: {
        iso: "RU-CHE", dist: "UR", dom: "slavic", label: "CHE", lx: 444, ly: 280,
        path: "M 422,250 L 468,250 L 468,312 L 422,312 Z",
        name: { ru: "Челябинская область", fr: "Oblast de Tcheliabinsk", en: "Chelyabinsk Oblast" },
        groups: { ru: "Русские (~84%), татары (~5%), башкиры (~5%), казахи, нагайбаки", fr: "Russes (~84 %), Tatars (~5 %), Bachkirs (~5 %), Kazakhs", en: "Russians (~84%), Tatars (~5%), Bashkirs (~5%), Kazakhs" },
        ancestry: { slavic: 77, turkic: 15, finnougric: 6, siberian: 2 },
        ydna: { R1a: 47, I2a: 15, N1c: 16, R1b: 13, C2: 5, J2: 4 },
        history: {
          ru: "Южное Зауралье (Аркаим / синташтинская культура бронзового века — прародина носителей R1a-Z93).",
          fr: "Oural du Sud (culture de Sintachta/Arkaïm à l'âge du bronze, foyer de R1a-Z93).",
          en: "Southern Trans-Urals (Bronze Age Sintashta/Arkaim culture, cradle of R1a-Z93)."
        }
      },
      kurgan: {
        iso: "RU-KGN", dist: "UR", dom: "slavic", label: "KGN", lx: 492, ly: 276,
        path: "M 468,254 L 518,254 L 518,300 L 468,300 Z",
        name: { ru: "Курганская область", fr: "Oblast de Kourgan", en: "Kurgan Oblast" },
        groups: { ru: "Русские (~92%), татары (~2%), башкиры, казахи", fr: "Russes (~92 %), Tatars (~2 %), Bachkirs, Kazakhs", en: "Russians (~92%), Tatars (~2%), Bashkirs, Kazakhs" },
        ancestry: { slavic: 82, turkic: 9, finnougric: 7, siberian: 2 },
        ydna: { R1a: 49, I2a: 16, N1c: 17, R1b: 11, C2: 4, J2: 3 },
        history: {
          ru: "Притоболье: южная граница Сибирского ханства, заселенная в XVII–XVIII вв. крестьянами с Русского Севера.",
          fr: "Vallée de la Tobol : frontière sud du Khanat de Sibérie colonisée par des paysans du Nord russe.",
          en: "Tobol basin: southern frontier of the Khanate of Sibir settled by Northern Russian peasants."
        }
      },
      tyumen: {
        iso: "RU-TYU", dist: "UR", dom: "slavic", label: "TYU", lx: 514, ly: 224,
        path: "M 478,196 L 552,196 L 552,254 L 478,254 Z",
        name: { ru: "Тюменская область (юг)", fr: "Oblast de Tioumen (Sud)", en: "Tyumen Oblast (South)" },
        groups: { ru: "Русские (~80%), сибирские татары (~8%), казахи", fr: "Russes (~80 %), Tatars de Sibérie (~8 %), Kazakhs", en: "Russians (~80%), Siberian Tatars (~8%), Kazakhs" },
        ancestry: { slavic: 76, turkic: 13, finnougric: 7, siberian: 4 },
        ydna: { R1a: 46, N1c: 19, I2a: 15, R1b: 11, C2: 5, Q: 4 },
        history: {
          ru: "Исторический центр Сибирского ханства (Чинги-Тура / Искер). Сибирские татары несут угорский, самодийский и кипчакский компоненты.",
          fr: "Centre historique du Khanat de Sibérie. Les Tatars de Sibérie mêlent héritages ougrien, samoyède et kiptchak.",
          en: "Historical heart of the Khanate of Sibir. Siberian Tatars blend Ugrian, Samoyedic, and Kipchak ancestries."
        }
      },
      khanty: {
        iso: "RU-KHM", dist: "UR", dom: "slavic", label: "KHM", lx: 492, ly: 156,
        path: "M 420,120 L 564,120 L 564,196 L 420,196 Z",
        name: { ru: "Ханты-Мансийский АО — Югра", fr: "Khantys-Mansis — Iougra", en: "Khanty-Mansi AO — Yugra" },
        groups: { ru: "Русские (~70%), татары (~7%), ханты и манси (~2.5%)", fr: "Russes (~70 %), Tatars (~7 %), Khantys et Mansis (~2,5 %)", en: "Russians (~70%), Tatars (~7%), Khanty & Mansi (~2.5%)" },
        highlight: {
          ru: { title: "Коренные обские угры (ханты и манси): ~88% угорско-сибирский пласт (N1a ~68%, Q ~18%)", desc: "Ханты и манси — ближайшие языковые родственники венгров в Западной Сибири." },
          fr: { title: "Ougriens de l'Ob (Khantys et Mansis) : ~88 % ouralo-sibérien (N1a ~68 %, Q ~18 %)", desc: "Plus proches parents linguistiques des Hongrois en Sibérie occidentale." },
          en: { title: "Indigenous Ob-Ugrians (Khanty & Mansi): ~88% Ugrian-Siberian Ancestry (N1a ~68%, Q ~18%)", desc: "Closest linguistic relatives of Hungarians in West Siberia." }
        },
        ancestry: { slavic: 72, finnougric: 14, turkic: 10, siberian: 4 },
        ydna: { R1a: 44, N1c: 23, I2a: 15, R1b: 10, Q: 4, J2: 4 },
        history: {
          ru: "Древняя Югра в бассейне Оби и Иртыша. Коренные обские угры сочетают палеосибирский компонент (Q) с уральской волной (N1a).",
          fr: "Ancienne Iougra dans le bassin de l'Ob et de l'Irtych, foyer des peuples ob-ougriens.",
          en: "Ancient Yugra in the Ob-Irtysh basin, ancestral homeland of the Ob-Ugrian peoples."
        }
      },
      yamal: {
        iso: "RU-YAN", dist: "UR", dom: "slavic", label: "YAN", lx: 486, ly: 82,
        path: "M 412,44 L 564,44 L 564,120 L 412,120 Z",
        name: { ru: "Ямало-Ненецкий АО", fr: "Iamalo-Nénétsie", en: "Yamalo-Nenets AO" },
        groups: { ru: "Русские (~62%), ненцы (~6%), татары (~6%), ханты, селькупы", fr: "Russes (~62 %), Nénètses (~6 %), Tatars (~6 %), Selkoupes", en: "Russians (~62%), Nenets (~6%), Tatars (~6%), Selkups" },
        highlight: {
          ru: { title: "Ямальские ненцы и селькупы: ~90% самодийско-сибирский пласт (N1a2b ~72%, Q ~22%)", desc: "У селькупов доля палеосибирской гаплогруппы Q-M242 достигает 45–60%." },
          fr: { title: "Nénètses de Iamal et Selkoupes : ~90 % samoyède-sibérien (N1a2b ~72 %, Q ~22 %)", desc: "Les Selkoupes présentent jusqu'à 45–60 % de l'haplogroupe paléo-sibérien Q-M242." },
          en: { title: "Yamal Nenets & Selkups: ~90% Samoyedic-Siberian Ancestry (N1a2b ~72%, Q ~22%)", desc: "Selkups carry high frequencies of Paleo-Siberian haplogroup Q-M242 (up to 45–60%)." }
        },
        ancestry: { slavic: 66, siberian: 15, finnougric: 10, turkic: 9 },
        ydna: { R1a: 41, N1c: 26, I2a: 14, R1b: 9, Q: 6, J2: 4 },
        history: {
          ru: "Полуостров Ямал и Обская губа — родина северных самодийских народов (ненцев, энцев, селькупов).",
          fr: "La péninsule de Iamal est le berceau des peuples samoyèdes septentrionaux.",
          en: "The Yamal Peninsula is the homeland of Northern Samoyedic peoples."
        }
      },

      // --- SIBERIAN FEDERAL DISTRICT (SI) ---
      omsk: {
        iso: "RU-OMS", dist: "SI", dom: "slavic", label: "OMS", lx: 544, ly: 280,
        path: "M 518,254 L 570,254 L 570,308 L 518,308 Z",
        name: { ru: "Омская область", fr: "Oblast d'Omsk", en: "Omsk Oblast" },
        groups: { ru: "Русские (~86%), казахи (~4%), украинцы, сибирские татары", fr: "Russes (~86 %), Kazakhs (~4 %), Tatars de Sibérie", en: "Russians (~86%), Kazakhs (~4%), Siberian Tatars" },
        ancestry: { slavic: 80, turkic: 11, finnougric: 5, baltic: 4 },
        ydna: { R1a: 48, I2a: 17, N1c: 14, R1b: 11, C2: 6, J2: 4 },
        history: {
          ru: "Среднее Прииртышье — зона барабинских татар, казахов Среднего жуза и столыпинских переселенцев.",
          fr: "Moyenne vallée de l'Irtych : terre des Tatars de Baraba, des Kazakhs et des colons agricoles.",
          en: "Middle Irtysh region: homeland of Baraba Tatars, Middle Jüz Kazakhs, and agrarian settlers."
        }
      },
      novosibirsk: {
        iso: "RU-NVS", dist: "SI", dom: "slavic", label: "NVS", lx: 598, ly: 282,
        path: "M 570,258 L 626,258 L 626,306 L 570,306 Z",
        name: { ru: "Новосибирская область", fr: "Oblast de Novossibirsk", en: "Novosibirsk Oblast" },
        groups: { ru: "Русские (~93%), немцы, татары, казахи", fr: "Russes (~93 %), Allemands, Tatars, Kazakhs", en: "Russians (~93%), Germans, Tatars, Kazakhs" },
        ancestry: { slavic: 84, turkic: 7, finnougric: 5, baltic: 4 },
        ydna: { R1a: 49, I2a: 18, N1c: 14, R1b: 11, C2: 4, J2: 4 },
        history: {
          ru: "Барабинская лесостепь и Верхнее Приобье; бурный рост населения произошел после строительства Транссиба.",
          fr: "Steppe boisée de Baraba et Haute-Ob, en essor depuis le Transsibérien.",
          en: "Baraba forest-steppe and Upper Ob, expanding rapidly with the Trans-Siberian Railway."
        }
      },
      tomsk: {
        iso: "RU-TOM", dist: "SI", dom: "slavic", label: "TOM", lx: 604, ly: 224,
        path: "M 564,196 L 644,196 L 644,258 L 564,258 Z",
        name: { ru: "Томская область", fr: "Oblast de Tomsk", en: "Tomsk Oblast" },
        groups: { ru: "Русские (~91%), томские татары, селькупы, ханты", fr: "Russes (~91 %), Tatars de Tomsk, Selkoupes, Khantys", en: "Russians (~91%), Tomsk Tatars, Selkups, Khanty" },
        ancestry: { slavic: 81, finnougric: 8, turkic: 7, siberian: 4 },
        ydna: { R1a: 47, N1c: 18, I2a: 16, R1b: 10, Q: 5, C2: 4 },
        history: {
          ru: "Нарымский край и Притомье — древний ареал южных самодийцев (селькупов) и томских татар.",
          fr: "Région de Narym et Tomsk : terre des Selkoupes méridionaux et des Tatars de Tomsk.",
          en: "Narym and Tomsk region: ancestral domain of Southern Selkups and Tomsk Tatars."
        }
      },
      kemerovo: {
        iso: "RU-KEM", dist: "SI", dom: "slavic", label: "KEM", lx: 644, ly: 282,
        path: "M 626,258 L 664,258 L 664,306 L 626,306 Z",
        name: { ru: "Кемеровская область — Кузбасс", fr: "Oblast de Kemerovo — Kouzbass", en: "Kemerovo Oblast — Kuzbass" },
        groups: { ru: "Русские (~93%), татары, шорцы (~0.4%), телеуты", fr: "Russes (~93 %), Tatars, Chors (~0,4 %), Téléoutes", en: "Russians (~93%), Tatars, Shors (~0.4%), Teleuts" },
        highlight: {
          ru: { title: "Коренные шорцы и телеуты: ~85% южносибирский пласт (R1a-Z93 ~55%, Q ~20%)", desc: "Горная Шория — древний центр кузнечного дела Южной Сибири." },
          fr: { title: "Chors et Téléoutes autochtones : ~85 % sud-sibérien (R1a-Z93 ~55 %, Q ~20 %)", desc: "La Chorie montagneuse fut un ancien centre métallurgique de Sibérie méridionale." },
          en: { title: "Indigenous Shors & Teleuts: ~85% South Siberian Ancestry (R1a-Z93 ~55%, Q ~20%)", desc: "Mountain Shoria was an ancient ironworking center of South Siberia." }
        },
        ancestry: { slavic: 85, turkic: 8, finnougric: 4, siberian: 3 },
        ydna: { R1a: 50, I2a: 17, N1c: 14, R1b: 11, Q: 4, C2: 4 },
        history: {
          ru: "Кузнецкая котловина — земля коренных шорцев и телеутов, ставшая в XX веке крупным индустриальным центром.",
          fr: "Bassin de Kouznetsk : terre des Chors et Téléoutes, devenu un grand bassin industriel.",
          en: "Kuznetsk Basin: ancestral homeland of the Shors and Teleuts."
        }
      },
      altai_krai: {
        iso: "RU-ALT", dist: "SI", dom: "slavic", label: "ALT", lx: 598, ly: 326,
        path: "M 570,306 L 626,306 L 626,348 L 570,348 Z",
        name: { ru: "Алтайский край", fr: "Kraï de l'Altaï", en: "Altai Krai" },
        groups: { ru: "Русские (~94%), немцы, украинцы, казахи", fr: "Russes (~94 %), Allemands, Ukrainiens, Kazakhs", en: "Russians (~94%), Germans, Ukrainians, Kazakhs" },
        ancestry: { slavic: 86, turkic: 6, baltic: 4, finnougric: 4 },
        ydna: { R1a: 50, I2a: 18, N1c: 13, R1b: 12, C2: 4, Q: 3 },
        history: {
          ru: "Степной и предгорный Алтай — родина пазырыкской и афанасьевской культур; в XVIII–XX вв. заселялся старообрядцами-кержаками.",
          fr: "Altaï steppique : berceau des cultures d'Afanasievo et de Pazyryk, colonisé par les Vieux-Croyants.",
          en: "Steppe Altai: cradle of the Afanasievo and Pazyryk cultures, settled by Russian Old Believers."
        }
      },
      altai_rep: {
        iso: "RU-AL", dist: "SI", dom: "turkic", label: "AL", lx: 644, ly: 344,
        path: "M 626,322 L 664,322 L 664,368 L 626,368 Z",
        name: { ru: "Республика Алтай", fr: "République de l'Altaï", en: "Altai Republic" },
        groups: { ru: "Русские (~54%), алтайцы (~37%), казахи (~6%)", fr: "Russes (~54 %), Altaïens (~37 %), Kazakhs (~6 %)", en: "Russians (~54%), Altaians (~37%), Kazakhs (~6%)" },
        highlight: {
          ru: { title: "Коренные алтайцы: прародина тюркских народов (R1a-Z93 ~48%, Q ~24%, C2 ~16%)", desc: "Горный Алтай — колыбель Тюркского каганата, сочетающая степной маркер R1a-Z93 и древнесибирскую линию Q." },
          fr: { title: "Altaïens autochtones : berceau des peuples turciques (R1a-Z93 ~48 %, Q ~24 %)", desc: "L'Altaï montagneux est le foyer du Khaganat turc." },
          en: { title: "Indigenous Altaians: Homeland of Turkic Peoples (R1a-Z93 ~48%, Q ~24%, C2 ~16%)", desc: "The Altai Mountains are the cradle of the Turkic Khaganate." }
        },
        ancestry: { slavic: 53, turkic: 40, siberian: 5, mongolic: 2 },
        ydna: { R1a: 48, Q: 12, I2a: 11, N1c: 11, C2: 10, R1b: 8 },
        history: {
          ru: "Сердце Внутренней Азии, откуда в VI веке началось расселение древних тюрков (Ашина).",
          fr: "Cœur de l'Asie intérieure d'où rayonnèrent les Turcs anciens au VIe siècle.",
          en: "Heart of Inner Asia from which the Göktürks expanded in the 6th century."
        }
      },
      khakassia: {
        iso: "RU-KK", dist: "SI", dom: "slavic", label: "KK", lx: 680, ly: 304,
        path: "M 664,282 L 696,282 L 696,326 L 664,326 Z",
        name: { ru: "Республика Хакасия", fr: "République de Khakassie", en: "Republic of Khakassia" },
        groups: { ru: "Русские (~82%), хакасы (~13%), немцы, тувинцы", fr: "Russes (~82 %), Khakasses (~13 %), Allemands", en: "Russians (~82%), Khakas (~13%), Germans" },
        highlight: {
          ru: { title: "Коренные хакасы (енисейские кыргызы): N1a2b ~45%, R1a-Z93 ~30%, Q ~12%", desc: "Наследники тагарской культуры и государства енисейских кыргызов." },
          fr: { title: "Khakasses autochtones (Kirghizes de l'Ienisseï) : N1a2b ~45 %, R1a-Z93 ~30 %", desc: "Héritiers de la culture de Tagar et de l'État des Kirghizes de l'Ienisseï." },
          en: { title: "Indigenous Khakas (Yenisei Kyrgyz): N1a2b ~45%, R1a-Z93 ~30%, Q ~12%", desc: "Descendants of the Tagar culture and the Yenisei Kyrgyz Khaganate." }
        },
        ancestry: { slavic: 78, turkic: 15, siberian: 5, finnougric: 2 },
        ydna: { R1a: 46, N1c: 19, I2a: 15, R1b: 10, Q: 5, C2: 5 },
        history: {
          ru: "Минусинская котловина — уникальный археологический заповедник Сибири (тагарская культура и Кыргызский каганат).",
          fr: "Bassin de Minoussinsk : sanctuaire archéologique de Sibérie.",
          en: "Minusinsk Hollow: Siberia's premier archaeological cradle."
        }
      },
      tuva: {
        iso: "RU-TY", dist: "SI", dom: "turkic", label: "TY", lx: 702, ly: 350,
        path: "M 664,326 L 740,326 L 740,374 L 664,374 Z",
        name: { ru: "Республика Тыва", fr: "République de Touva", en: "Republic of Tuva" },
        groups: { ru: "Тувинцы (~88%), русские (~10%), тувинцы-тоджинцы", fr: "Touvains (~88 %), Russes (~10 %), Touvains-Todjines", en: "Tuvans (~88%), Russians (~10%), Tozhu Tuvans" },
        highlight: {
          ru: { title: "Тувинцы: ~90% южносибирский тюркско-самодийский генофонд (Q ~28%, N1a ~25%, C2 ~20%)", desc: "Географический центр Азии: тувинцы сочетают наследие хунну, древних тюрков, уйгуров и самодийцев-тоджинцев." },
          fr: { title: "Touvains : ~90 % sud-sibérien (Q ~28 %, N1a ~25 %, C2 ~20 %)", desc: "Centre géographique de l'Asie, combinant héritages Xiongnu, Göktürk, Ouïghour et samoyède." },
          en: { title: "Tuvans: ~90% South Siberian Turkic-Samoyedic Ancestry (Q ~28%, N1a ~25%, C2 ~20%)", desc: "Geographic center of Asia, blending Xiongnu, Göktürk, Uyghur, and Eastern Sayan Samoyedic lineages." }
        },
        ancestry: { turkic: 76, siberian: 12, slavic: 10, mongolic: 2 },
        ydna: { Q: 26, N1c: 24, C2: 19, R1a: 19, I2a: 6, R1b: 6 },
        history: {
          ru: "Саяно-Тувинское нагорье — важнейший узел этногенеза народов Сибири (скифы Аржана, хунну, Уйгурский каганат).",
          fr: "Hautes terres de Saïan-Touva : carrefour majeur de l'ethnogenèse sibérienne.",
          en: "Sayan-Tuva highlands: pivotal ethnogenetic hub of Inner Asia."
        }
      },
      krasnoyarsk: {
        iso: "RU-KYA", dist: "SI", dom: "slavic", label: "KYA", lx: 696, ly: 176,
        path: "M 564,44 L 748,44 L 748,326 L 696,326 L 696,282 L 644,282 L 644,196 L 564,196 Z",
        name: { ru: "Красноярский край", fr: "Kraï de Krasnoïarsk", en: "Krasnoyarsk Krai" },
        groups: { ru: "Русские (~91%), татары, долганы, нганасаны, кеты, эвенки", fr: "Russes (~91 %), Tatars, Dolganes, Nganassanes, Kètes", en: "Russians (~91%), Tatars, Dolgans, Nganasans, Kets" },
        highlight: {
          ru: { title: "Коренные народы Таймыра и Енисея: кеты (Q ~90%), нганасаны (N1a2b ~92%)", desc: "Енисейские кеты несут рекордную в Евразии долю палеосибирской гаплогруппы Q (~90%), родственной коренным американцам." },
          fr: { title: "Peuples du Taïmyr et de l'Ienisseï : Kètes (Q ~90 %), Nganassanes (N1a2b ~92 %)", desc: "Les Kètes portent le taux record en Eurasie de l'haplogroupe Q (~90 %)." },
          en: { title: "Indigenous Taymyr & Yenisei Peoples: Kets (Q ~90%), Nganasans (N1a2b ~92%)", desc: "Yeniseian Kets carry Eurasia's highest frequency of Paleo-Siberian Q (~90%)." }
        },
        ancestry: { slavic: 84, siberian: 8, turkic: 5, finnougric: 3 },
        ydna: { R1a: 47, I2a: 16, N1c: 16, R1b: 10, Q: 6, C2: 5 },
        history: {
          ru: "Огромный меридиональный регион от Саян до Таймыра, объединяющий енисейских казаков и арктические этносы (нганасан, долган, кетов).",
          fr: "Vaste région méridienne des monts Saïan au Taïmyr, unissant Sibériens russophones et peuples arctiques.",
          en: "Spanning from the Sayan Mountains to the Taymyr Peninsula, uniting Yenisei Russians with Arctic peoples."
        }
      },
      irkutsk: {
        iso: "RU-IRK", dist: "SI", dom: "slavic", label: "IRK", lx: 774, ly: 280,
        path: "M 748,220 L 806,220 L 806,338 L 740,338 L 740,326 L 748,326 Z",
        name: { ru: "Иркутская область", fr: "Oblast d'Irkoutsk", en: "Irkutsk Oblast" },
        groups: { ru: "Русские (~91%), буряты (~3.5%), татары, эвенки, тофалары", fr: "Russes (~91 %), Bouriates (~3,5 %), Évenks, Tofalars", en: "Russians (~91%), Buryats (~3.5%), Evenks, Tofalars" },
        ancestry: { slavic: 83, mongolic: 8, siberian: 5, turkic: 4 },
        ydna: { R1a: 47, I2a: 16, N1c: 16, R1b: 10, C2: 7, Q: 4 },
        history: {
          ru: "Прибайкалье — древний очаг глазковской культуры, коренная земля западных бурят (Усть-Орда), эвенков и тофаларов.",
          fr: "Région du Baïkal : foyer des Bouriates occidentaux, des Évenks et des Tofalars.",
          en: "Cis-Baikal: homeland of the Western Buryats, Evenks, and Tofalars."
        }
      },

      // --- FAR EASTERN FEDERAL DISTRICT (FE) ---
      buryatia: {
        iso: "RU-BU", dist: "FE", dom: "slavic", label: "BU", lx: 794, ly: 364,
        path: "M 740,338 L 832,338 L 832,392 L 740,392 Z",
        name: { ru: "Республика Бурятия", fr: "République de Bouriatie", en: "Republic of Buryatia" },
        groups: { ru: "Русские (~64%), буряты (~33%), сойоты, эвенки", fr: "Russes (~64 %), Bouriates (~33 %), Soïotes, Évenks", en: "Russians (~64%), Buryats (~33%), Soyots, Evenks" },
        highlight: {
          ru: { title: "Коренные буряты: ~94% монгольско-байкальский генофонд (C2 ~56%, N1a1 ~28%)", desc: "Северный монголоязычный этнос Байкальского региона, объединяющий степные монгольские линии (C2-M217) и древнебайкальские ветви N1a1." },
          fr: { title: "Bouriates autochtones : ~94 % mongolo-baïkalien (C2 ~56 %, N1a1 ~28 %)", desc: "Peuple mongolophone du Baïkal unissant les lignées C2-M217 et les branches anciennes du Baïkal N1a1." },
          en: { title: "Indigenous Buryats: ~94% Mongolic-Baikal Ancestry (C2 ~56%, N1a1 ~28%)", desc: "Northern Mongolic nation of the Baikal basin, uniting steppe C2-M217 lineages with ancient Baikal N1a1 branches." }
        },
        ancestry: { slavic: 62, mongolic: 34, siberian: 4 },
        ydna: { R1a: 31, C2: 22, N1c: 20, I2a: 11, R1b: 8, Q: 8 },
        history: {
          ru: "Забайкалье и Восточное Прибайкалье — колыбель бурятских племен и русского старообрядческого субэтноса семейских.",
          fr: "Transbaïkalie : berceau des tribus bouriates et des Vieux-Croyants Semeiskie.",
          en: "Transbaikalia: cradle of the Buryat tribes alongside the Russian Old Believer Semeiskie community."
        }
      },
      zabaykalsky: {
        iso: "RU-ZAB", dist: "FE", dom: "slavic", label: "ZAB", lx: 856, ly: 348,
        path: "M 832,306 L 882,306 L 882,392 L 832,392 Z",
        name: { ru: "Забайкальский край", fr: "Kraï de Transbaïkalie", en: "Zabaykalsky Krai" },
        groups: { ru: "Русские (забайкальские казаки ~88%), буряты (~7%), эвенки", fr: "Russes (Cosaques ~88 %), Bouriates (~7 %), Évenks", en: "Russians (Cossacks ~88%), Buryats (~7%), Evenks" },
        ancestry: { slavic: 82, mongolic: 12, siberian: 4, turkic: 2 },
        ydna: { R1a: 45, I2a: 16, N1c: 15, C2: 11, R1b: 9, Q: 4 },
        history: {
          ru: "Историческая Даурия — прародина монгольских и тунгусских племен (сяньби, хамниганы), ставшая краем забайкальских казаков.",
          fr: "La Daourie historique — foyer des Xianbei et Khamnigans — devint la terre des Cosaques de Transbaïkalie.",
          en: "Historic Dauria—homeland of Xianbei and Khamnigans—became the frontier of Transbaikal Cossacks."
        }
      },
      sakha: {
        iso: "RU-SA", dist: "FE", dom: "turkic", label: "SA", lx: 836, ly: 156,
        path: "M 748,44 L 926,44 L 926,264 L 806,264 L 806,220 L 748,220 Z",
        name: { ru: "Республика Саха (Якутия)", fr: "République de Sakha (Iakoutie)", en: "Sakha Republic (Yakutia)" },
        groups: { ru: "Саха (якуты ~55%), русские (~33%), эвенки (~3%), эвены (~2%), юкагиры", fr: "Sakhas (Iakoutes ~55 %), Russes (~33 %), Évenks (~3 %), Évènes", en: "Sakha (Yakuts ~55%), Russians (~33%), Evenks (~3%), Evens" },
        highlight: {
          ru: { title: "Народ Саха (якуты): рекордная частота субклада N1a1-Tat (~88–94%)", desc: "Самый северный тюркский народ мира: предки саха мигрировали из Прибайкалья на Среднюю Лену в XIII–XV вв., сохранив эффект основателя по линии N1a1 (~90%)." },
          fr: { title: "Peuple Sakha (Iakoutes) : fréquence record de N1a1-Tat (~88–94 %)", desc: "Peuple turcique le plus septentrional au monde, migré du Baïkal vers la Léna aux XIIIe–XVe siècles." },
          en: { title: "Sakha (Yakuts): World-Record Frequency of Subclad N1a1-Tat (~88–94%)", desc: "World's northernmost Turkic people: Sakha ancestors migrated from Lake Baikal to the Middle Lena in the 13th–15th centuries." }
        },
        ancestry: { turkic: 54, slavic: 34, siberian: 10, mongolic: 2 },
        ydna: { N1c: 56, R1a: 21, C2: 9, I2a: 7, R1b: 5, Q: 2 },
        history: {
          ru: "Крупнейший регион России. Саха (курыканского происхождения из Прибайкалья) принесли скотоводство на Лену, смешавшись с эвенками, эвенами и юкагирами.",
          fr: "Plus vaste sujet de Russie. Les Sakhas (issus des Kourykans du Baïkal) ont introduit l'élevage pastoral sur la Léna.",
          en: "Russia's largest federal subject. The Sakha (descending from Baikal Kurykans) introduced pastoralism to the Lena basin."
        }
      },
      amur: {
        iso: "RU-AMU", dist: "FE", dom: "slavic", label: "AMU", lx: 888, ly: 286,
        path: "M 832,264 L 932,264 L 932,306 L 832,306 Z",
        name: { ru: "Амурская область", fr: "Oblast de l'Amour", en: "Amur Oblast" },
        groups: { ru: "Русские (~94%), украинцы, эвенки, армяне", fr: "Russes (~94 %), Ukrainiens, Évenks, Arméniens", en: "Russians (~94%), Ukrainians, Evenks, Armenians" },
        ancestry: { slavic: 88, siberian: 5, baltic: 4, turkic: 3 },
        ydna: { R1a: 49, I2a: 19, N1c: 14, R1b: 10, C2: 5, J2: 3 },
        history: {
          ru: "Верхнее Приамурье (Албазин) — арена походов Ерофея Хабарова и переселения амурских казаков.",
          fr: "Haut-Amour (Albazine) : théâtre des expéditions de Khabarov et de la colonisation des Cosaques.",
          en: "Upper Amur (Albazin): frontier of 17th-century Cossack expeditions and agrarian settlement."
        }
      },
      jewish_ao: {
        iso: "RU-YEV", dist: "FE", dom: "slavic", label: "YEV", lx: 912, ly: 320,
        path: "M 896,306 L 932,306 L 932,334 L 896,334 Z",
        name: { ru: "Еврейская автономная область", fr: "Oblast autonome juif", en: "Jewish Autonomous Oblast" },
        groups: { ru: "Русские (~90%), украинцы, евреи-ашкеназы (~0.6%)", fr: "Russes (~90 %), Ukrainiens, Juifs ashkénazes", en: "Russians (~90%), Ukrainians, Ashkenazi Jews" },
        ancestry: { slavic: 88, siberian: 4, baltic: 4, turkic: 4 },
        ydna: { R1a: 48, I2a: 19, N1c: 14, R1b: 10, J2: 5, C2: 4 },
        history: {
          ru: "Среднее Приамурье, образованное в 1934 году в Биробиджане; население составляют потомки амурских казаков и переселенцев XX века.",
          fr: "Moyen-Amour, créé en 1934 autour de Birobidjan.",
          en: "Middle Amur region established in 1934 around Birobidzhan."
        }
      },
      khabarovsk: {
        iso: "RU-KHA", dist: "FE", dom: "slavic", label: "KHA", lx: 952, ly: 294,
        path: "M 932,238 L 974,238 L 974,348 L 932,348 Z",
        name: { ru: "Хабаровский край", fr: "Kraï de Khabarovsk", en: "Khabarovsk Krai" },
        groups: { ru: "Русские (~92%), нанайцы, эвенки, ульчи, нивхи", fr: "Russes (~92 %), Nanaïs, Évenks, Oultches, Nivkhes", en: "Russians (~92%), Nanai, Evenks, Ulchi, Nivkhs" },
        highlight: {
          ru: { title: "Коренные народы Нижнего Амура (нанайцы, ульчи, нивхи): C2 ~55–70%", desc: "Аборигенное население Приамурья демонстрирует глубокую преемственность со времен неолита Чёртовых Ворот (7700 лет назад)." },
          fr: { title: "Peuples du Bas-Amour (Nanaïs, Oultches, Nivkhes) : C2 ~55–70 %", desc: "Continuité génétique remarquable depuis le Néolithique (7 700 ans)." },
          en: { title: "Indigenous Lower Amur Peoples (Nanai, Ulchi, Nivkhs): C2 ~55–70%", desc: "Indigenous Amur populations show remarkable continuity stretching back 7,700 years." }
        },
        ancestry: { slavic: 86, siberian: 7, baltic: 4, turkic: 3 },
        ydna: { R1a: 48, I2a: 18, N1c: 14, R1b: 10, C2: 7, J2: 3 },
        history: {
          ru: "Нижний Амур и Охотоморье — древний ареал тунгусо-маньчжурских народов (нанайцев, ульчей) и палеоазиатов-нивхов.",
          fr: "Bas-Amour et mer d'Okhotsk : foyer ancien des peuples toungouses et des Nivkhes.",
          en: "Lower Amur and Okhotsk coast: ancient domain of Tungusic peoples and Nivkhs."
        }
      },
      primorsky: {
        iso: "RU-PRI", dist: "FE", dom: "slavic", label: "PRI", lx: 948, ly: 392,
        path: "M 930,348 L 968,348 L 964,436 L 926,436 Z",
        name: { ru: "Приморский край", fr: "Kraï du Primorié", en: "Primorsky Krai" },
        groups: { ru: "Русские (~92%), украинцы, корейцы, удэгейцы", fr: "Russes (~92 %), Ukrainiens, Coréens, Oudéguéïs", en: "Russians (~92%), Ukrainians, Koreans, Udege" },
        ancestry: { slavic: 87, siberian: 6, baltic: 4, turkic: 3 },
        ydna: { R1a: 49, I2a: 20, N1c: 13, R1b: 10, C2: 5, J2: 3 },
        history: {
          ru: "Земля средневековых государств Бохай и Чжурчжэней, заселенная в конце XIX — XX вв. из Европейской России и Украины.",
          fr: "Terre des royaumes de Balhae et des Jurchens, peuplée aux XIXe–XXe siècles depuis la Russie européenne.",
          en: "Land of medieval Balhae and Jurchen states, settled in the 19th–20th centuries from European Russia."
        }
      },
      sakhalin: {
        iso: "RU-SAK", dist: "FE", dom: "slavic", label: "SAK", lx: 996, ly: 320,
        path: "M 988,266 L 1006,266 L 1006,374 L 988,374 Z",
        name: { ru: "Сахалинская область", fr: "Oblast de Sakhaline", en: "Sakhalin Oblast" },
        groups: { ru: "Русские (~88%), сахалинские корейцы (~4%), нивхи, уйльта", fr: "Russes (~88 %), Coréens de Sakhaline (~4 %), Nivkhes", en: "Russians (~88%), Sakhalin Koreans (~4%), Nivkhs" },
        highlight: {
          ru: { title: "Коренные нивхи и айны Сахалина: палеоазиатские линии (C2, D1a2, Q)", desc: "Нивхи Сахалина и Амура сохраняют изолированный палеоазиатский генофонд." },
          fr: { title: "Nivkhes et Aïnous autochtones : lignées paléo-asiatiques (C2, D1a2, Q)", desc: "Les Nivkhes de Sakhaline préservent un patrimoine paléo-asiatique isolé." },
          en: { title: "Indigenous Sakhalin Nivkhs & Ainu: Paleo-Asiatic Lineages (C2, D1a2, Q)", desc: "Sakhalin Nivkhs preserve an isolated Paleo-Asiatic gene pool." }
        },
        ancestry: { slavic: 85, siberian: 8, baltic: 4, turkic: 3 },
        ydna: { R1a: 48, I2a: 18, N1c: 14, R1b: 10, C2: 7, Q: 3 },
        history: {
          ru: "Остров Сахалин и Курильские острова — древний ареал нивхов, уйльта и айнов.",
          fr: "Île de Sakhaline et Kouriles : terre ancienne des Nivkhes, Oïlta et Aïnous.",
          en: "Sakhalin and the Kuril Islands: ancient domain of Nivkhs, Uilta, and Ainu."
        }
      },
      magadan: {
        iso: "RU-MAG", dist: "FE", dom: "slavic", label: "MAG", lx: 952, ly: 186,
        path: "M 926,136 L 982,136 L 982,238 L 926,238 Z",
        name: { ru: "Магаданская область", fr: "Oblast de Magadan", en: "Magadan Oblast" },
        groups: { ru: "Русские (~86%), украинцы, эвены (~2%), коряки", fr: "Russes (~86 %), Ukrainiens, Évènes (~2 %), Koriaks", en: "Russians (~86%), Ukrainians, Evens (~2%), Koryaks" },
        ancestry: { slavic: 84, siberian: 8, baltic: 4, turkic: 4 },
        ydna: { R1a: 47, I2a: 18, N1c: 15, R1b: 10, C2: 7, Q: 3 },
        history: {
          ru: "Колыма и Северное Приохотье: земля коренных эвенов и коряков, освоенная в XX веке переселенцами из Европейской России.",
          fr: "Kolyma et mer d'Okhotsk septentrionale : terre des Évènes et Koriaks.",
          en: "Kolyma and northern Okhotsk coast: land of Evens and Koryaks."
        }
      },
      kamchatka: {
        iso: "RU-KAM", dist: "FE", dom: "slavic", label: "KAM", lx: 1004, ly: 204,
        path: "M 988,144 L 1020,144 L 1014,256 L 992,256 Z",
        name: { ru: "Камчатский край", fr: "Kraï du Kamtchatka", en: "Kamchatka Krai" },
        groups: { ru: "Русские (~86%), коряки (~2.5%), ительмены (~0.8%), эвены, алеуты", fr: "Russes (~86 %), Koriaks (~2,5 %), Itelmènes (~0,8 %), Aléoutes", en: "Russians (~86%), Koryaks (~2.5%), Itelmens (~0.8%), Aleuts" },
        highlight: {
          ru: { title: "Коренные коряки и ительмены: ~92% берингийско-палеосибирский пласт (C2 ~52%, Q ~28%)", desc: "Ительмены и коряки Камчатки генетически являются ближайшими евразийскими родственниками коренных народов Америки." },
          fr: { title: "Koriaks et Itelmènes autochtones : ~92 % béringien-paléo-sibérien (C2 ~52 %, Q ~28 %)", desc: "Les Itelmènes et Koriaks sont les plus proches parents eurasiatiques des Amérindiens." },
          en: { title: "Indigenous Koryaks & Itelmens: ~92% Beringian Paleo-Siberian Ancestry (C2 ~52%, Q ~28%)", desc: "Kamchatka's Itelmens and Koryaks are Eurasia's closest genetic relatives to Native Americans." }
        },
        ancestry: { slavic: 82, siberian: 11, baltic: 4, turkic: 3 },
        ydna: { R1a: 46, I2a: 17, N1c: 15, R1b: 10, C2: 8, Q: 4 },
        history: {
          ru: "Полуостров Камчатка — мост в Берингию, населенный коряками, ительменами и алеутами.",
          fr: "Péninsule du Kamtchatka : pont vers la Béringie peuplé de Koriaks, Itelmènes et Aléoutes.",
          en: "Kamchatka Peninsula: gateway to Beringia inhabited by Koryaks, Itelmens, and Aleuts."
        }
      },
      chukotka: {
        iso: "RU-CHU", dist: "FE", dom: "siberian", label: "CHU", lx: 988, ly: 90,
        path: "M 926,44 L 1044,54 L 1034,136 L 926,136 Z",
        name: { ru: "Чукотский автономный округ", fr: "District autonome de Tchoukotka", en: "Chukotka Autonomous Okrug" },
        groups: { ru: "Русские (~54%), чукчи (~28%), юпики (~3%), эвены (~3%)", fr: "Russes (~54 %), Tchouktches (~28 %), Yupiks (~3 %), Évènes", en: "Russians (~54%), Chukchi (~28%), Yupik (~3%), Evens" },
        highlight: {
          ru: { title: "Коренные чукчи и сибирские юпики: ~95% берингийский генофонд (Q ~42%, N1a ~36%, C2 ~18%)", desc: "Сибирские эскимосы (юпики) и береговые чукчи хранят прямой след древних палеоэскимосских миграций через Берингов пролив." },
          fr: { title: "Tchouktches et Yupiks autochtones : ~95 % béringien (Q ~42 %, N1a ~36 %, C2 ~18 %)", desc: "Extrémité nord-est de l'Eurasie conservant la trace des migrations paléo-esquimaudes." },
          en: { title: "Indigenous Chukchi & Siberian Yupik: ~95% Beringian Ancestry (Q ~42%, N1a ~36%, C2 ~18%)", desc: "Siberian Yupiks and Coastal Chukchi preserve direct signatures of Paleo-Eskimo migrations across the Bering Strait." }
        },
        ancestry: { slavic: 56, siberian: 38, baltic: 3, turkic: 3 },
        ydna: { R1a: 31, Q: 19, N1c: 22, I2a: 11, C2: 10, R1b: 7 },
        history: {
          ru: "Чукотка — крайняя северо-восточная оконечность Евразии, где оленеводы-чукчи и зверобои-юпики соседствуют с переселенцами XX века.",
          fr: "La Tchoukotka est l'extrémité nord-est de l'Eurasie, partagée entre Tchouktches, Yupiks et colons russes.",
          en: "Chukotka is Eurasia's northeasternmost tip, shared by reindeer-herding Chukchi, maritime Yupik hunters, and Russian settlers."
        }
      }
    };

    /**
     * =========================================================================
     * 3. APPLICATION STATE & RENDERING ENGINE (ZERO NETWORK CALLS)
     * =========================================================================
     */
    let currentLang = "ru";
    let currentLayer = "dominant";
    let selectedId = "murmansk"; // Defaults to Murmansk Oblast (60% Sami highlight)
    let searchTerm = "";

    // Camera state for pan & zoom
    let cam = { x: 0, y: 0, k: 1 };
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };

    // Color interpolators
    function lerpColor(hexA, hexB, t) {
      const clamped = Math.max(0, Math.min(1, t));
      const a = parseInt(hexA.slice(1), 16);
      const b = parseInt(hexB.slice(1), 16);
      const rA = (a >> 16) & 255, gA = (a >> 8) & 255, bA = a & 255;
      const rB = (b >> 16) & 255, gB = (b >> 8) & 255, bB = b & 255;
      const r = Math.round(rA + (rB - rA) * clamped);
      const g = Math.round(gA + (gB - gA) * clamped);
      const bl = Math.round(bA + (bB - bA) * clamped);
      return `rgb(${r}, ${g}, ${bl})`;
    }

    function getRegionColor(reg) {
      if (currentLayer === "dominant") {
        return CAT_COLORS[reg.dom] || "#38bdf8";
      }
      if (currentLayer === "r1a") {
        const val = reg.ydna.R1a || 0;
        return lerpColor("#0f294a", "#38bdf8", (val - 10) / 46);
      }
      if (currentLayer === "n1c") {
        const val = reg.ydna.N1c || 0;
        return lerpColor("#0b2e2b", "#2dd4bf", (val - 5) / 55);
      }
      if (currentLayer === "caucasus") {
        const sum = (reg.ydna.J1 || 0) + (reg.ydna.J2 || 0) + (reg.ydna.G2a || 0);
        return lerpColor("#2a121d", "#f43f5e", sum / 90);
      }
      if (currentLayer === "siberian") {
        const sum = (reg.ydna.C2 || 0) + (reg.ydna.Q || 0);
        return lerpColor("#1f1235", "#c084fc", sum / 35);
      }
      return "#38bdf8";
    }

    function buildMapSVG() {
      const regionsLayer = document.getElementById("regions-layer");
      const labelsLayer = document.getElementById("labels-layer");
      regionsLayer.innerHTML = "";
      labelsLayer.innerHTML = "";

      // Add stylized inset frames for Kaliningrad, Moscow, St. Petersburg, Sevastopol
      const insets = [
        { x: 14, y: 24, w: 88, h: 68, key: "kaliningrad", lx: 58, ly: 36 },
        { x: 24, y: 118, w: 76, h: 56, key: "spb", lx: 62, ly: 130 },
        { x: 24, y: 200, w: 76, h: 56, key: "moscow", lx: 62, ly: 212 },
        { x: 14, y: 372, w: 64, h: 48, key: "sevastopol", lx: 46, ly: 382 }
      ];

      insets.forEach(ins => {
        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", ins.x);
        rect.setAttribute("y", ins.y);
        rect.setAttribute("width", ins.w);
        rect.setAttribute("height", ins.h);
        rect.setAttribute("class", "inset-box");
        regionsLayer.appendChild(rect);

        const txt = document.createElementNS("http://www.w3.org/2000/svg", "text");
        txt.setAttribute("x", ins.lx);
        txt.setAttribute("y", ins.ly);
        txt.setAttribute("class", "inset-title");
        txt.setAttribute("data-inset", ins.key);
        txt.textContent = I18N[currentLang].insets[ins.key];
        labelsLayer.appendChild(txt);
      });

      const tooltip = document.getElementById("tooltip");

      Object.entries(REGIONS).forEach(([id, reg]) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", reg.path);
        path.setAttribute("id", `shape-${id}`);
        path.setAttribute("class", `reg-shape ${id === selectedId ? "selected" : ""}`);
        path.setAttribute("fill", getRegionColor(reg));

        path.addEventListener("mouseenter", () => {
          const t = I18N[currentLang];
          const topAnc = Object.entries(reg.ancestry).sort((a, b) => b[1] - a[1]).slice(0, 2);
          const topY = Object.entries(reg.ydna).sort((a, b) => b[1] - a[1]).slice(0, 3);

          tooltip.innerHTML = `
            <div style="font-weight:800;color:#fff;font-size:0.84rem;margin-bottom:2px;">${reg.name[currentLang]}</div>
            <div style="font-size:0.68rem;color:#94a3b8;margin-bottom:6px;">${t.dists[reg.dist]}</div>
            <div style="border-top:1px solid #1e2d4a;padding-top:5px;margin-bottom:5px;">
              ${topAnc.map(([k, v]) => `
                <div style="display:flex;justify-content:space-between;gap:12px;margin-bottom:2px;">
                  <span style="color:#cbd5e1;">${t.cats[k]}</span>
                  <strong style="font-family:monospace;color:#38bdf8;">${v}%</strong>
                </div>
              `).join("")}
            </div>
            <div style="border-top:1px solid #1e2d4a;padding-top:5px;display:flex;flex-wrap:wrap;gap:4px;">
              ${topY.map(([h, v]) => `
                <span style="background:#131e36;border:1px solid #1e2d4a;border-radius:5px;padding:1px 5px;font-family:monospace;font-size:0.66rem;color:#34d399;">${h}: ${v}%</span>
              `).join("")}
            </div>
          `;
          tooltip.style.display = "block";
        });

        path.addEventListener("mousemove", (e) => {
          const pad = 14;
          let left = e.clientX + pad;
          let top = e.clientY + pad;
          if (left + 275 > window.innerWidth) left = e.clientX - 275;
          if (top + 165 > window.innerHeight) top = e.clientY - 165;
          tooltip.style.left = `${left}px`;
          tooltip.style.top = `${top}px`;
        });

        path.addEventListener("mouseleave", () => {
          tooltip.style.display = "none";
        });

        path.addEventListener("click", () => {
          selectRegion(id);
        });

        regionsLayer.appendChild(path);

        // Region ISO code label
        const lbl = document.createElementNS("http://www.w3.org/2000/svg", "text");
        lbl.setAttribute("x", reg.lx);
        lbl.setAttribute("y", reg.ly);
        lbl.setAttribute("class", "reg-label");
        lbl.textContent = reg.label;
        labelsLayer.appendChild(lbl);
      });
    }

    function updateMapColors() {
      Object.entries(REGIONS).forEach(([id, reg]) => {
        const el = document.getElementById(`shape-${id}`);
        if (el) el.setAttribute("fill", getRegionColor(reg));
      });
      renderLegend();
    }

    function renderLegend() {
      const t = I18N[currentLang];
      document.getElementById("legend-title").textContent = t.legendTitles[currentLayer];
      const grid = document.getElementById("legend-grid");
      grid.innerHTML = "";

      if (currentLayer === "dominant") {
        Object.entries(CAT_COLORS).forEach(([k, color]) => {
          const item = document.createElement("div");
          item.className = "legend-item";
          item.innerHTML = `<span class="legend-swatch" style="background:${color}"></span><span>${t.cats[k]}</span>`;
          grid.appendChild(item);
        });
      } else {
        const stops = {
          r1a: [{ l: "10–25%", c: "#163a66" }, { l: "26–38%", c: "#2369a3" }, { l: "39–47%", c: "#2f95d6" }, { l: "48–56%", c: "#38bdf8" }],
          n1c: [{ l: "5–15%", c: "#114540" }, { l: "16–28%", c: "#1b786f" }, { l: "29–42%", c: "#24a89b" }, { l: "43–60%", c: "#2dd4bf" }],
          caucasus: [{ l: "0–10%", c: "#3d1827" }, { l: "11–30%", c: "#78243b" }, { l: "31–65%", c: "#b8324c" }, { l: "66–96%", c: "#f43f5e" }],
          siberian: [{ l: "0–5%", c: "#2a1747" }, { l: "6–12%", c: "#542a8f" }, { l: "13–22%", c: "#8843cf" }, { l: "23–35%", c: "#c084fc" }]
        }[currentLayer];

        stops.forEach(s => {
          const item = document.createElement("div");
          item.className = "legend-item";
          item.innerHTML = `<span class="legend-swatch" style="background:${s.c}"></span><span style="font-family:monospace">${s.l}</span>`;
          grid.appendChild(item);
        });
      }
    }

    function selectRegion(id) {
      if (!REGIONS[id]) return;
      selectedId = id;
      const reg = REGIONS[id];
      const t = I18N[currentLang];

      document.getElementById("reg-district").textContent = t.dists[reg.dist] || reg.dist;
      document.getElementById("reg-iso").textContent = reg.iso;
      document.getElementById("reg-title").textContent = reg.name[currentLang];
      document.getElementById("reg-subethnic").textContent = reg.groups[currentLang];

      const indCard = document.getElementById("indigenous-card");
      if (reg.highlight && reg.highlight[currentLang]) {
        indCard.style.display = "flex";
        document.getElementById("ind-title").textContent = reg.highlight[currentLang].title;
        document.getElementById("ind-desc").textContent = reg.highlight[currentLang].desc;
      } else {
        indCard.style.display = "none";
      }

      // Ancestry Stacked Bar + Rows
      const stackedBar = document.getElementById("stacked-bar");
      const ancRows = document.getElementById("ancestry-rows");
      stackedBar.innerHTML = "";
      ancRows.innerHTML = "";

      Object.entries(reg.ancestry)
        .sort((a, b) => b[1] - a[1])
        .forEach(([cat, pct]) => {
          const color = CAT_COLORS[cat] || "#38bdf8";
          const seg = document.createElement("div");
          seg.style.width = `${pct}%`;
          seg.style.backgroundColor = color;
          stackedBar.appendChild(seg);

          const row = document.createElement("div");
          row.innerHTML = `
            <div class="anc-row-top">
              <div class="anc-name"><span class="anc-dot" style="background:${color}"></span><span>${t.cats[cat]}</span></div>
              <span class="anc-pct">${pct}%</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${color}"></div></div>
          `;
          ancRows.appendChild(row);
        });

      // Y-DNA Grid
      const yGrid = document.getElementById("ydna-grid");
      yGrid.innerHTML = "";
      Object.entries(reg.ydna)
        .sort((a, b) => b[1] - a[1])
        .forEach(([haplo, pct]) => {
          const color = Y_COLORS[haplo] || "#38bdf8";
          const card = document.createElement("div");
          card.className = "ydna-card";
          card.innerHTML = `
            <div class="ydna-top">
              <span style="color:${color}">${haplo}</span>
              <span style="color:#fff">${pct}%</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct * 1.15)}%;background:${color}"></div></div>
          `;
          yGrid.appendChild(card);
        });

      // History
      document.getElementById("reg-history").textContent = reg.history[currentLang];

      // Sync dropdown & SVG selected border
      document.getElementById("region-select").value = id;
      document.querySelectorAll(".reg-shape").forEach(el => {
        el.classList.toggle("selected", el.id === `shape-${id}`);
      });
    }

    function populateDropdowns() {
      const sorted = Object.entries(REGIONS).sort((a, b) =>
        a[1].name[currentLang].localeCompare(b[1].name[currentLang], currentLang)
      );

      ["region-select", "cmp-select-a", "cmp-select-b"].forEach((selId, idx) => {
        const sel = document.getElementById(selId);
        const prev = sel.value;
        sel.innerHTML = "";
        sorted.forEach(([id, reg]) => {
          const opt = document.createElement("option");
          opt.value = id;
          opt.textContent = reg.name[currentLang];
          sel.appendChild(opt);
        });
        if (prev && REGIONS[prev]) sel.value = prev;
        else if (idx === 0) sel.value = selectedId;
        else if (idx === 1) sel.value = "murmansk";
        else if (idx === 2) sel.value = "tatarstan";
      });
    }

    function renderComparison() {
      const idA = document.getElementById("cmp-select-a").value || "murmansk";
      const idB = document.getElementById("cmp-select-b").value || "tatarstan";
      const regA = REGIONS[idA];
      const regB = REGIONS[idB];
      const t = I18N[currentLang];
      const body = document.getElementById("cmp-body");

      const allCats = Array.from(new Set([...Object.keys(regA.ancestry), ...Object.keys(regB.ancestry)]));
      const allY = Array.from(new Set([...Object.keys(regA.ydna), ...Object.keys(regB.ydna)]));

      let html = `<div class="cmp-box"><div class="section-hdr"><h3>${t.ancHeading}</h3></div>`;
      allCats.forEach(c => {
        const vA = regA.ancestry[c] || 0;
        const vB = regB.ancestry[c] || 0;
        const col = CAT_COLORS[c] || "#38bdf8";
        html += `
          <div style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:3px;">
              <strong style="font-family:monospace;color:#38bdf8">${vA}%</strong>
              <span style="color:#e2e8f0">${t.cats[c]}</span>
              <strong style="font-family:monospace;color:#34d399">${vB}%</strong>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;height:7px;">
              <div style="background:#060a13;border-radius:99px;display:flex;justify-content:flex-end;overflow:hidden;">
                <div style="width:${vA}%;background:${col};height:100%;"></div>
              </div>
              <div style="background:#060a13;border-radius:99px;display:flex;justify-content:flex-start;overflow:hidden;">
                <div style="width:${vB}%;background:${col};height:100%;"></div>
              </div>
            </div>
          </div>
        `;
      });
      html += `</div><div class="cmp-box"><div class="section-hdr"><h3>${t.ydnaHeading}</h3></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;">`;
      allY.forEach(h => {
        const vA = regA.ydna[h] || 0;
        const vB = regB.ydna[h] || 0;
        html += `
          <div class="ydna-card" style="text-align:center;">
            <div style="font-family:monospace;font-weight:800;color:#fff;margin-bottom:3px;">${h}</div>
            <div style="display:flex;justify-content:space-between;font-family:monospace;font-size:0.75rem;">
              <span style="color:#38bdf8;font-weight:700">${vA}%</span>
              <span style="color:#64748b">vs</span>
              <span style="color:#34d399;font-weight:700">${vB}%</span>
            </div>
          </div>
        `;
      });
      html += `</div></div>`;
      body.innerHTML = html;
    }

    /**
     * =========================================================================
     * 4. MULTILINGUAL SWITCHER (RU / FR / EN)
     * =========================================================================
     */
    function setLanguage(lang) {
      currentLang = lang;
      document.documentElement.lang = lang;
      const t = I18N[lang];

      document.getElementById("ui-title").textContent = t.title;
      document.getElementById("ui-badge").textContent = t.badge;
      document.getElementById("ui-subtitle").textContent = t.subtitle;
      document.getElementById("search-input").placeholder = t.searchPlaceholder;
      document.getElementById("ui-compare-btn").textContent = t.compareBtn;
      document.getElementById("ui-sources-btn").textContent = t.sourcesBtn;
      document.getElementById("ui-presets-lbl").textContent = t.presetsLbl;
      document.getElementById("ui-db-label").textContent = t.dbLabel;
      document.getElementById("btn-sources-link").textContent = t.moreSources;

      document.getElementById("ui-anc-heading").textContent = t.ancHeading;
      document.getElementById("ui-ydna-heading").textContent = t.ydnaHeading;
      document.getElementById("ui-hist-heading").textContent = t.histHeading;
      document.getElementById("ui-select-lbl").textContent = t.selectLbl;

      document.getElementById("ui-cmp-title").textContent = t.cmpTitle;
      document.getElementById("ui-cmp-a").textContent = t.cmpA;
      document.getElementById("ui-cmp-b").textContent = t.cmpB;
      document.getElementById("ui-src-title").textContent = t.srcTitle;
      document.getElementById("src-body").innerHTML = t.sourcesHTML;

      // Update layer buttons
      document.querySelectorAll(".layer-btn").forEach(btn => {
        const key = btn.dataset.layer;
        if (t.layers[key]) btn.textContent = t.layers[key];
      });

      // Update preset buttons
      t.presets.forEach((lbl, i) => {
        const el = document.getElementById(`preset-${i}`);
        if (el) el.textContent = lbl;
      });

      // Update inset labels on SVG map
      document.querySelectorAll(".inset-title").forEach(txt => {
        const k = txt.getAttribute("data-inset");
        if (k && t.insets[k]) txt.textContent = t.insets[k];
      });

      // Active language pill
      document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });

      populateDropdowns();
      renderLegend();
      selectRegion(selectedId);
      renderComparison();
    }

    function applySearch(q) {
      searchTerm = q.trim().toLowerCase();
      document.getElementById("clear-search").style.display = searchTerm ? "block" : "none";

      let firstMatch = null;
      Object.entries(REGIONS).forEach(([id, reg]) => {
        const shape = document.getElementById(`shape-${id}`);
        if (!shape) return;
        if (!searchTerm) {
          shape.classList.remove("dimmed");
          return;
        }
        const hay = [
          reg.name.ru, reg.name.fr, reg.name.en,
          reg.groups.ru, reg.groups.fr, reg.groups.en,
          reg.highlight ? reg.highlight.ru.title : "",
          reg.highlight ? reg.highlight.fr.title : "",
          reg.highlight ? reg.highlight.en.title : "",
          ...Object.keys(reg.ydna)
        ].join(" ").toLowerCase();

        const match = hay.includes(searchTerm);
        shape.classList.toggle("dimmed", !match);
        if (match && !firstMatch) firstMatch = id;
      });

      if (firstMatch && firstMatch !== selectedId) {
        selectRegion(firstMatch);
      }
    }

    function updateCamera() {
      const camGroup = document.getElementById("map-camera");
      camGroup.setAttribute("transform", `translate(${cam.x}, ${cam.y}) scale(${cam.k})`);
    }

  /**
     * =========================================================================
     * NOUVELLE CARTE GÉOGRAPHIQUE DÉTAILLÉE (85 SUJETS FÉDÉRAUX + ÎLES & LACS)
     * =========================================================================
     */
    const NEW_MAP_GEOMETRY = {
      // --- ENCARTS ---
      kaliningrad: { lx: 56, ly: 63, path: "M 30,52 L 42,46 L 58,44 L 78,48 L 84,60 L 76,74 L 48,76 L 32,70 L 28,60 Z" },
      spb:         { lx: 58, ly: 141, path: "M 44,132 L 56,125 L 70,128 L 74,140 L 66,150 L 50,150 L 42,141 Z" },
      moscow:      { lx: 59, ly: 214, path: "M 56,200 L 68,203 L 72,213 L 66,222 L 52,229 L 44,224 L 48,212 L 50,203 Z" },
      sevastopol:  { lx: 48, ly: 420, path: "M 40,410 L 54,407 L 60,415 L 55,426 L 42,428 L 36,419 Z" },

      // --- NORD-OUEST ---
      murmansk:    { lx: 202, ly: 55, path: "M 164,42 L 182,34 L 206,36 L 232,46 L 246,58 L 238,70 L 216,74 L 196,68 L 182,74 L 166,68 L 160,54 Z" },
      karelia:     { lx: 168, ly: 108, path: "M 152,68 L 166,68 L 182,74 L 194,88 L 188,108 L 198,126 L 186,142 L 164,144 L 152,132 L 146,106 L 148,84 Z" },
      arkhangelsk: { lx: 244, ly: 118, path: "M 194,88 L 214,84 L 222,98 L 238,94 L 252,78 L 264,56 L 274,58 L 268,82 L 284,86 L 288,118 L 282,142 L 246,144 L 214,142 L 186,142 L 198,126 L 188,108 Z" },
      nenets:      { lx: 332, ly: 73, path: "M 274,64 L 296,68 L 316,58 L 342,56 L 366,52 L 382,62 L 376,84 L 344,86 L 312,88 L 284,86 L 268,82 Z" },
      komi:        { lx: 336, ly: 126, path: "M 284,86 L 312,88 L 344,86 L 376,84 L 386,112 L 382,148 L 364,166 L 336,166 L 318,154 L 292,154 L 282,142 L 288,118 Z" },
      vologda:     { lx: 232, ly: 160, path: "M 178,142 L 214,142 L 246,144 L 282,142 L 292,154 L 286,174 L 244,176 L 204,176 L 176,170 Z" },
      leningrad:   { lx: 148, ly: 158, path: "M 116,148 L 138,144 L 152,132 L 164,144 L 186,142 L 176,170 L 146,174 L 118,168 L 112,158 Z" },
      novgorod:    { lx: 152, ly: 186, path: "M 124,170 L 146,174 L 176,170 L 182,194 L 154,200 L 126,196 Z" },
      pskov:       { lx: 111, ly: 195, path: "M 98,166 L 118,168 L 124,170 L 126,196 L 130,218 L 106,220 L 94,198 L 96,178 Z" },

      // --- CENTRE ---
      tver:        { lx: 162, ly: 215, path: "M 126,196 L 154,200 L 182,194 L 196,204 L 194,228 L 162,232 L 136,228 L 130,218 Z" },
      smolensk:    { lx: 126, ly: 242, path: "M 106,220 L 130,218 L 136,228 L 154,232 L 150,258 L 122,262 L 102,254 L 100,236 Z" },
      yaroslavl:   { lx: 212, ly: 196, path: "M 182,194 L 204,176 L 232,176 L 236,208 L 214,214 L 196,204 Z" },
      kostroma:    { lx: 262, ly: 196, path: "M 232,176 L 286,174 L 292,198 L 278,218 L 248,216 L 236,208 Z" },
      ivanovo:     { lx: 233, ly: 224, path: "M 214,214 L 236,208 L 248,216 L 252,234 L 224,236 L 214,226 Z" },
      vladimir:    { lx: 229, ly: 246, path: "M 204,232 L 224,236 L 252,234 L 256,256 L 214,258 L 204,248 Z" },
      moscow_obl:  { lx: 180, ly: 248, path: "M 154,232 L 194,228 L 214,226 L 204,248 L 206,264 L 174,266 L 154,258 Z" },
      kaluga:      { lx: 139, ly: 274, path: "M 122,262 L 150,258 L 154,258 L 162,276 L 146,290 L 122,286 L 118,272 Z" },
      tula:        { lx: 176, ly: 279, path: "M 154,258 L 174,266 L 194,266 L 192,290 L 164,292 L 162,276 Z" },
      ryazan:      { lx: 220, ly: 278, path: "M 194,266 L 206,264 L 214,258 L 246,260 L 246,294 L 204,296 L 192,290 Z" },
      bryansk:     { lx: 108, ly: 291, path: "M 94,268 L 118,272 L 122,286 L 128,304 L 102,312 L 88,296 Z" },
      oryol:       { lx: 147, ly: 302, path: "M 122,286 L 146,290 L 164,292 L 168,312 L 134,314 L 128,304 Z" },
      lipetsk:     { lx: 186, ly: 306, path: "M 164,292 L 192,290 L 204,296 L 206,318 L 174,320 L 168,312 Z" },
      tambov:      { lx: 227, ly: 312, path: "M 204,296 L 246,294 L 248,326 L 212,328 L 206,318 Z" },
      kursk:       { lx: 138, ly: 325, path: "M 102,312 L 128,304 L 134,314 L 168,312 L 166,336 L 118,338 L 106,326 Z" },
      belgorod:    { lx: 144, ly: 349, path: "M 118,338 L 166,336 L 172,358 L 132,360 L 118,348 Z" },
      voronezh:    { lx: 193, ly: 340, path: "M 168,312 L 174,320 L 206,318 L 212,328 L 222,354 L 194,364 L 172,358 L 166,336 Z" },

      // --- SUD & CAUCASE DU NORD ---
      crimea:      { lx: 101, ly: 403, path: "M 86,386 L 104,388 L 124,402 L 126,408 L 104,414 L 88,418 L 78,412 L 88,402 L 76,396 Z" },
      rostov:      { lx: 184, ly: 382, path: "M 156,360 L 172,358 L 194,364 L 216,368 L 214,400 L 176,402 L 154,394 L 146,384 L 158,374 Z" },
      krasnodar:   { lx: 146, ly: 414, path: "M 128,402 L 154,394 L 176,402 L 174,432 L 162,448 L 144,438 L 132,422 L 124,410 Z" },
      adygea:      { lx: 156, ly: 428, path: "M 148,418 L 162,418 L 164,434 L 150,434 Z" },
      volgograd:   { lx: 239, ly: 358, path: "M 212,328 L 248,326 L 266,352 L 264,384 L 214,386 L 216,368 L 222,354 Z" },
      kalmykia:    { lx: 241, ly: 405, path: "M 214,386 L 264,384 L 274,416 L 254,424 L 222,422 L 214,404 Z" },
      astrakhan:   { lx: 277, ly: 388, path: "M 266,352 L 284,364 L 294,396 L 284,418 L 274,416 L 264,384 Z" },
      stavropol:   { lx: 204, ly: 421, path: "M 176,402 L 214,400 L 222,422 L 246,424 L 242,438 L 204,438 L 174,432 Z" },
      kchr:        { lx: 176, ly: 446, path: "M 162,448 L 174,432 L 188,434 L 186,456 L 168,454 Z" },
      kbr:         { lx: 196, ly: 448, path: "M 188,434 L 206,436 L 206,458 L 186,456 Z" },
      ossetia:     { lx: 213, ly: 451, path: "M 206,436 L 220,438 L 220,462 L 206,458 Z" },
      ingushetia:  { lx: 225, ly: 452, path: "M 220,438 L 230,438 L 230,464 L 220,462 Z" },
      chechnya:    { lx: 240, ly: 451, path: "M 230,438 L 248,436 L 250,464 L 230,464 Z" },
      dagestan:    { lx: 264, ly: 448, path: "M 246,424 L 274,416 L 278,438 L 284,462 L 268,476 L 250,464 L 248,436 Z" },

      // --- VOLGA ---
      kirov:       { lx: 312, ly: 192, path: "M 286,174 L 292,154 L 318,154 L 336,166 L 336,214 L 312,226 L 288,220 L 278,218 L 292,198 Z" },
      nizhny:      { lx: 272, ly: 244, path: "M 248,216 L 278,218 L 288,220 L 290,264 L 256,266 L 256,256 L 252,234 Z" },
      mari_el:     { lx: 308, ly: 238, path: "M 288,220 L 312,226 L 328,236 L 324,252 L 290,250 Z" },
      chuvashia:   { lx: 304, ly: 263, path: "M 290,250 L 314,250 L 316,274 L 292,274 Z" },
      mordovia:    { lx: 269, ly: 278, path: "M 246,266 L 290,264 L 292,274 L 292,290 L 246,290 Z" },
      penza:       { lx: 271, ly: 303, path: "M 246,290 L 292,290 L 296,314 L 248,316 Z" },
      ulyanovsk:   { lx: 313, ly: 291, path: "M 292,274 L 316,274 L 332,282 L 330,306 L 296,306 Z" },
      tatarstan:   { lx: 346, ly: 263, path: "M 314,250 L 324,252 L 328,236 L 358,242 L 376,254 L 372,282 L 332,282 L 316,274 Z" },
      udmurtia:    { lx: 351, ly: 229, path: "M 336,214 L 368,212 L 372,248 L 358,242 L 328,236 Z" },
      perm:        { lx: 382, ly: 192, path: "M 336,166 L 364,166 L 382,148 L 414,154 L 414,226 L 372,228 L 368,212 L 336,214 Z" },
      samara:      { lx: 351, ly: 299, path: "M 332,282 L 372,282 L 370,316 L 330,314 L 330,306 Z" },
      saratov:     { lx: 296, ly: 332, path: "M 248,316 L 296,314 L 330,314 L 342,344 L 266,352 L 248,326 Z" },
      bashkortostan:{ lx: 396, ly: 278, path: "M 372,248 L 414,248 L 424,274 L 418,308 L 372,306 L 372,282 Z" },
      orenburg:    { lx: 382, ly: 326, path: "M 330,314 L 370,316 L 372,306 L 418,308 L 434,322 L 424,344 L 372,338 L 342,344 Z" },

      // --- OURAL ---
      sverdlovsk:  { lx: 444, ly: 214, path: "M 414,174 L 468,180 L 474,244 L 414,248 L 414,226 Z" },
      chelyabinsk: { lx: 442, ly: 282, path: "M 414,248 L 468,248 L 464,316 L 434,322 L 418,308 L 424,274 Z" },
      kurgan:      { lx: 490, ly: 278, path: "M 468,256 L 516,256 L 514,298 L 464,298 Z" },
      tyumen:      { lx: 510, ly: 230, path: "M 468,202 L 548,202 L 548,256 L 516,256 L 468,256 L 474,244 Z" },
      khanty:      { lx: 492, ly: 162, path: "M 414,124 L 472,126 L 522,122 L 566,126 L 564,202 L 468,202 L 468,180 L 414,174 L 414,154 Z" },
      yamal:       { lx: 478, ly: 98, path: "M 382,62 L 412,56 L 434,34 L 448,38 L 442,74 L 462,48 L 476,52 L 474,80 L 494,46 L 512,50 L 514,88 L 558,92 L 566,126 L 522,122 L 472,126 L 414,124 L 386,112 Z" },

      // --- SIBÉRIE ---
      omsk:        { lx: 542, ly: 284, path: "M 516,256 L 568,256 L 566,312 L 524,310 L 514,298 Z" },
      novosibirsk: { lx: 596, ly: 286, path: "M 568,262 L 626,262 L 624,306 L 566,312 Z" },
      tomsk:       { lx: 604, ly: 230, path: "M 564,196 L 642,198 L 642,262 L 626,262 L 568,262 L 568,256 L 564,202 Z" },
      kemerovo:    { lx: 644, ly: 288, path: "M 626,262 L 662,262 L 660,314 L 634,316 L 624,306 Z" },
      altai_krai:  { lx: 599, ly: 328, path: "M 566,312 L 624,306 L 634,316 L 626,348 L 574,344 Z" },
      altai_rep:   { lx: 647, ly: 346, path: "M 626,348 L 634,316 L 660,314 L 668,342 L 662,372 L 630,368 Z" },
      khakassia:   { lx: 676, ly: 312, path: "M 662,284 L 692,284 L 688,334 L 668,342 L 660,314 Z" },
      tuva:        { lx: 704, ly: 356, path: "M 668,342 L 688,334 L 738,334 L 744,368 L 698,378 L 662,372 Z" },
      krasnoyarsk: { lx: 674, ly: 174, path: "M 558,92 L 598,86 L 622,56 L 656,26 L 684,26 L 704,56 L 738,68 L 744,218 L 728,334 L 688,334 L 692,284 L 662,284 L 662,262 L 642,262 L 642,198 L 564,196 L 566,126 Z" },
      irkutsk:     { lx: 768, ly: 282, path: "M 744,218 L 806,222 L 814,284 L 792,318 L 782,344 L 758,354 L 738,334 L 728,334 Z" },

      // --- EXTRÊME-ORIENT ---
      buryatia:    { lx: 804, ly: 354, path: "M 782,344 L 796,322 L 816,294 L 836,304 L 832,376 L 786,386 L 744,368 L 758,354 Z" },
      zabaykalsky: { lx: 858, ly: 344, path: "M 836,304 L 876,292 L 886,348 L 866,388 L 832,376 Z" },
      sakha:       { lx: 836, ly: 158, path: "M 738,68 L 778,74 L 812,62 L 838,76 L 878,68 L 918,64 L 934,124 L 916,174 L 926,238 L 906,266 L 836,266 L 806,222 L 744,218 Z" },
      amur:        { lx: 882, ly: 294, path: "M 836,266 L 906,266 L 924,286 L 912,322 L 882,326 L 876,292 L 836,304 Z" },
      jewish_ao:   { lx: 913, ly: 337, path: "M 896,324 L 924,322 L 928,346 L 902,348 Z" },
      khabarovsk:  { lx: 944, ly: 296, path: "M 906,266 L 926,238 L 964,204 L 976,214 L 952,256 L 966,312 L 958,362 L 932,364 L 928,346 L 924,322 L 924,286 Z" },
      primorsky:   { lx: 944, ly: 402, path: "M 932,364 L 958,362 L 964,406 L 942,438 L 924,432 L 928,392 Z" },
      sakhalin:    { lx: 989, ly: 322, path: "M 980,268 L 992,272 L 994,326 L 998,368 L 986,374 L 982,342 L 984,302 Z" },
      magadan:     { lx: 950, ly: 174, path: "M 916,174 L 934,124 L 976,136 L 988,164 L 964,204 L 926,238 Z" },
      kamchatka:   { lx: 1006, ly: 204, path: "M 988,164 L 1014,142 L 1026,154 L 1018,196 L 1016,236 L 1002,262 L 992,254 L 996,214 L 984,192 Z" },
      chukotka:    { lx: 984, ly: 98, path: "M 918,64 L 968,62 L 1012,72 L 1048,88 L 1038,112 L 1014,142 L 988,164 L 976,136 L 934,124 Z" }
    };

    // Injection des nouveaux tracés dans REGIONS sans toucher aux données
    Object.entries(NEW_MAP_GEOMETRY).forEach(([id, geo]) => {
      if (REGIONS[id]) {
        REGIONS[id].path = geo.path;
        REGIONS[id].lx = geo.lx;
        REGIONS[id].ly = geo.ly;
      }
    });

    // Surcharge du rendu SVG pour ajouter les îles arctiques, le lac Baïkal et les repères d'encarts
    const _baseBuildMapSVG = buildMapSVG;
    buildMapSVG = function () {
      _baseBuildMapSVG();

      const regionsLayer = document.getElementById("regions-layer");
      const NS = "http://www.w3.org/2000/svg";

      // Décor géographique : Archipels arctiques, Kouriles, Lacs Baïkal / Ladoga / Onega
      const geoDecor = document.createElementNS(NS, "g");
      geoDecor.setAttribute("pointer-events", "none");
      geoDecor.innerHTML = `
        <!-- Nouvelle-Zemble, Terre du Nord, Îles de Nouvelle-Sibérie, Wrangel, Kouriles -->
        <path d="M 358,40 L 382,16 L 392,20 L 372,44 Z
                 M 346,52 L 358,42 L 366,46 L 354,56 Z
                 M 624,18 L 642,8 L 656,14 L 644,22 Z
                 M 824,42 L 858,36 L 868,46 L 832,50 Z
                 M 1016,52 L 1032,50 L 1030,58 L 1014,58 Z
                 M 998,274 L 1004,274 L 1000,292 L 994,292 Z
                 M 990,308 L 996,308 L 992,328 L 986,328 Z"
              fill="#111d36" stroke="#28406b" stroke-width="0.9" />

        <!-- Lacs majeurs : Baïkal, Ladoga, Onega -->
        <path d="M 786,338 L 798,318 L 814,290 L 819,296 L 802,326 L 788,346 Z"
              fill="#07152b" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="0.9" />
        <ellipse cx="163" cy="144" rx="7" ry="9" fill="#07152b" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="0.8" />
        <ellipse cx="184" cy="134" rx="5" ry="8" fill="#07152b" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="0.8" />

        <!-- Lignes pointillées reliant les encarts (SPB, Moscou, Sébastopol) à leur position réelle -->
        <line x1="100" y1="138" x2="146" y2="152" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="0.9" stroke-dasharray="3 2" />
        <circle cx="146" cy="152" r="2.2" fill="#38bdf8" />
        <line x1="100" y1="212" x2="180" y2="246" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="0.9" stroke-dasharray="3 2" />
        <circle cx="180" cy="246" r="2.2" fill="#38bdf8" />
        <line x1="88" y1="414" x2="88" y2="416" stroke="#38bdf8" stroke-opacity="0.4" stroke-width="0.9" stroke-dasharray="3 2" />
      `;
      regionsLayer.insertBefore(geoDecor, regionsLayer.firstChild);
    };

    // Adaptation fine de la taille des codes ISO et bordures lors du zoom
    const _baseUpdateCamera = updateCamera;
    updateCamera = function () {
      _baseUpdateCamera();
      const inv = Math.max(0.35, 1 / Math.pow(cam.k, 0.55));
      document.querySelectorAll(".reg-label").forEach(el => {
        el.style.fontSize = `${(7.2 * inv).toFixed(2)}px`;
      });
      document.querySelectorAll(".reg-shape").forEach(el => {
        el.style.strokeWidth = `${(1.05 * inv).toFixed(2)}`;
      });
    };

    /**
     * =========================================================================
     * 5. ÉCOUTEURS D'ÉVÉNEMENTS & INITIALISATION AU CHARGEMENT
     * =========================================================================
     */
    document.addEventListener("DOMContentLoaded", () => {
      // 1. Sélecteur de langue (RU / FR / EN)
      document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          setLanguage(btn.dataset.lang);
        });
      });

      // 2. Boutons de calques (Dominante, R1a, N1c, Caucase, Sibérie)
      document.querySelectorAll(".layer-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          currentLayer = btn.dataset.layer;
          document.querySelectorAll(".layer-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          updateMapColors();
        });
      });

      // 3. Boutons d'exemples rapides (Presets)
      document.querySelectorAll(".preset-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          selectRegion(btn.dataset.jump);
        });
      });

      // 4. Menu déroulant de sélection d'une région
      document.getElementById("region-select").addEventListener("change", (e) => {
        selectRegion(e.target.value);
      });

      // 5. Barre de recherche et bouton effacer
      const searchInput = document.getElementById("search-input");
      const clearBtn = document.getElementById("clear-search");
      searchInput.addEventListener("input", (e) => applySearch(e.target.value));
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        applySearch("");
      });

      // 6. Modale de comparaison
      const cmpModal = document.getElementById("compare-modal");
      document.getElementById("btn-compare").addEventListener("click", () => {
        renderComparison();
        cmpModal.classList.add("open");
      });
      document.getElementById("close-compare").addEventListener("click", () => cmpModal.classList.remove("open"));
      document.getElementById("cmp-select-a").addEventListener("change", renderComparison);
      document.getElementById("cmp-select-b").addEventListener("change", renderComparison);

      // 7. Modale des sources scientifiques
      const srcModal = document.getElementById("sources-modal");
      document.getElementById("btn-sources").addEventListener("click", () => srcModal.classList.add("open"));
      document.getElementById("btn-sources-link").addEventListener("click", () => srcModal.classList.add("open"));
      document.getElementById("close-sources").addEventListener("click", () => srcModal.classList.remove("open"));

      // Fermeture des modales au clic sur l'arrière-plan
      [cmpModal, srcModal].forEach(modal => {
        modal.addEventListener("click", (e) => {
          if (e.target === modal) modal.classList.remove("open");
        });
      });

      // 8. Zoom et déplacement (Pan & Zoom) sur la carte SVG
      const svg = document.getElementById("russia-svg");
      document.getElementById("zoom-in").addEventListener("click", () => {
        cam.k = Math.min(6, cam.k * 1.3);
        updateCamera();
      });
      document.getElementById("zoom-out").addEventListener("click", () => {
        cam.k = Math.max(0.8, cam.k / 1.3);
        updateCamera();
      });
      document.getElementById("zoom-reset").addEventListener("click", () => {
        cam = { x: 0, y: 0, k: 1 };
        updateCamera();
      });

      svg.addEventListener("wheel", (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.15 : 0.87;
        cam.k = Math.max(0.8, Math.min(6, cam.k * factor));
        updateCamera();
      }, { passive: false });

      svg.addEventListener("mousedown", (e) => {
        isDragging = true;
        dragStart = { x: e.clientX - cam.x, y: e.clientY - cam.y };
      });
      window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        cam.x = e.clientX - dragStart.x;
        cam.y = e.clientY - dragStart.y;
        updateCamera();
      });
      window.addEventListener("mouseup", () => {
        isDragging = false;
      });

      // 9. Lancement initial (dessin de la carte + langue par défaut)
      buildMapSVG();
      setLanguage("ru"); // Remplace par "fr" si tu veux démarrer directement en français
    });

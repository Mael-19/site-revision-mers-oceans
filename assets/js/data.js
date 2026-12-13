/* ============================================================
   Données pédagogiques — Mers et océans au cœur de la mondialisation
   ============================================================ */

const FLASHCARDS = [
  { cat: "notions", front: "Mondialisation", back: "Accélération des flux de toutes natures (hommes, marchandises, capitaux, informations) qui aboutit à l'interdépendance des économies." },
  { cat: "notions", front: "Maritimisation", back: "Processus d'accroissement des échanges, des activités et de la dépendance des sociétés et des économies envers les océans (depuis les années 1970)." },
  { cat: "notions", front: "RTM", back: "Révolution des Transports Maritimes : conteneurs standardisés, spécialisation des navires, navires géants, canaux agrandis, ports modernes → coûts très faibles." },
  { cat: "notions", front: "Conteneurisation / EVP", back: "Transport par conteneurs de taille standard, emboîtables. L'EVP (équivalent vingt pieds) est l'unité de mesure des conteneurs." },
  { cat: "chiffres", front: "Part du transport maritime dans le commerce mondial", back: "80 % du commerce mondial transite par la voie maritime." },
  { cat: "chiffres", front: "Part des communications par câbles sous-marins", back: "99 % des communications mondiales transitent par des câbles en fibre optique posés au fond des océans." },
  { cat: "notions", front: "Avantages du transport maritime", back: "Liberté de circulation garantie par la CMB (Montego Bay), faible nombre d'obstacles, absence d'infrastructures nécessaires. Inconvénient : la lenteur." },
  { cat: "notions", front: "Vraquier", back: "Navire spécialisé transportant des marchandises solides en vrac : céréales, minerais." },
  { cat: "notions", front: "Méthanier et tanker", back: "Méthanier : navire transportant le gaz naturel liquéfié. Tanker : navire transportant le pétrole." },
  { cat: "notions", front: "Ressources halieutiques", back: "Ressources vivantes de la mer pour nourrir l'humanité : pêche et aquaculture (et le sel)." },
  { cat: "notions", front: "Nodules polymétalliques", back: "Minerais au fond des océans (manganèse, or, nickel). Très difficiles et coûteux à exploiter, mais possible relais en cas de carence sur les continents." },
  { cat: "notions", front: "Ressources biochimiques", back: "Ressources potentielles de la mer pour l'alimentation et l'industrie pharmaceutique." },
  { cat: "notions", front: "Hydrolienne", back: "Dispositif qui utilise l'énergie des courants, des marées et des mers pour produire de l'électricité." },
  { cat: "notions", front: "Le sable", back: "Ressource marine qui se raréfie : surexploitée pour le béton, le verre et les plages artificielles." },
  { cat: "notions", front: "Route Est-Ouest circumterrestre", back: "Grande route maritime qui fait le tour du monde et relie les trois pôles de l'économie mondiale : Asie orientale, Europe, Amérique du Nord." },
  { cat: "notions", front: "Routes du pétrole", back: "Flux à destination des grands importateurs (Europe, États-Unis, Asie orientale) depuis le golfe Arabo-Persique, le golfe de Guinée, la mer Noire, le Mexique, le Venezuela, le Brésil." },
  { cat: "notions", front: "Seuil stratégique", back: "Passage resserré (détroit ou canal) que les navires sont obligés de franchir : point de convergence des flux, très surveillé et convoité." },
  { cat: "notions", front: "Détroit", back: "Bras de mer resserré reliant deux étendues maritimes : passage obligé qui fait gagner du temps, zone de rupture et de contact." },
  { cat: "notions", front: "Canaux de Suez et de Panama", back: "Suez (doublé) relie la Méditerranée à la mer Rouge ; Panama (agrandi) relie l'Atlantique au Pacifique. Modernisés pour répondre à la maritimisation." },
  { cat: "chiffres", front: "Les 6 principaux seuils stratégiques", back: "Canal de Panama, canal de Suez, détroits de Gibraltar, du Bosphore, de Bab-el-Mandeb, d'Ormuz (et le détroit de Malacca)." },
  { cat: "notions", front: "Grands ports mondiaux", back: "Shanghai, Singapour, Shenzhen, Busan (Asie), Rotterdam (Europe), Los Angeles (États-Unis)." },
  { cat: "notions", front: "Façade maritime / Northern Range", back: "Alignement de grands ports sur un littoral formant un pôle d'échanges majeur. Exemple : la Northern Range, du Havre à Hambourg, en Europe du Nord." },
  { cat: "notions", front: "Hub portuaire", back: "Grand port pivot qui concentre et redistribue les flux : les porte-conteneurs géants y déchargent vers de plus petits navires (feeders)." },
  { cat: "notions", front: "Port de transbordement", back: "Port où les marchandises sont déchargées d'un navire pour être rechargées sur de plus petits navires qui les redistribuent (ex. Méditerranée)." },
  { cat: "notions", front: "Hinterland", back: "Arrière-pays d'un port : espace terrestre desservi par le port (routes, rails, fleuves) dont il est la porte d'entrée." },
  { cat: "notions", front: "CMB / CNUDM", back: "Convention de Montego Bay (1982) : le « droit de la mer ». Elle garantit la liberté de circulation et organise le partage des espaces maritimes." },
  { cat: "notions", front: "ZEE", back: "Zone Économique Exclusive : espace maritime jusqu'à 200 milles des côtes où l'État côtier exploite seul les ressources. Les États-Unis, la France et l'Australie possèdent les trois plus grands domaines maritimes du monde." },
  { cat: "notions", front: "Eaux territoriales", back: "Espaces maritimes sous souveraineté de l'État côtier (jusqu'à 12 milles) : le passage y est contrôlé, ce qui crée des tensions avec la liberté de navigation." },
  { cat: "notions", front: "Haute mer", back: "Espace au-delà des ZEE, hors de toute juridiction : liberté de circulation et d'exploitation pour tous les États." },
  { cat: "malacca", front: "Piraterie à Malacca", back: "Fléau difficile à endiguer : les populations pauvres des pays riverains profitent des opportunités géographiques pour attaquer les navires." },
  { cat: "chiffres", front: "Chiffres clés du détroit de Malacca", back: "800 km de long, 50 km de large, peu profond ; 1/6ᵉ du trafic mondial ; 231 passages par jour (un navire toutes les 8 minutes)." },
  { cat: "malacca", front: "États riverains et Malacca Strait Patrols", back: "Indonésie (Sumatra), Malaisie et Singapour. Patrouilles coordonnées des 4 riverains (avec la Thaïlande), soutenues par les États-Unis, le Japon, la Chine et l'Inde." },
  { cat: "malacca", front: "Le canal de Kra", back: "Projet chinois de canal en Thaïlande, dans le cadre des Nouvelles routes de la soie, pour échapper à la dépendance et à la saturation du détroit de Malacca." },
  { cat: "notions", front: "Ligne des neuf traits", back: "Tracé cartographique utilisé par la Chine pour revendiquer 80 à 90 % de la mer de Chine méridionale, englobant des archipels disputés et une grande partie des ZEE voisines." },
  { cat: "notions", front: "Paracels et Spratleys", back: "Archipels disputés de la mer de Chine méridionale : les posséder permet d'étendre sa ZEE (Convention de Montego Bay). Revendiqués par la Chine, le Vietnam, Taïwan, les Philippines, la Malaisie et Brunei." },
  { cat: "chiffres", front: "Mer de Chine : chiffres clés", back: "15 millions de barils de pétrole/jour qui y transitent ; 15 % de la production mondiale de ressources halieutiques ; 5 États en litige ; îlots artificiels construits par la Chine." },
  { cat: "notions", front: "Nouvelles routes de la soie (BRI)", back: "Projet stratégique chinois lancé en 2013 par Xi Jinping ('le projet du siècle') : relier la Chine à l'Europe par des corridors terrestres et maritimes. Belt and Road Initiative depuis 2017 (ex-OBOR)." },
  { cat: "chiffres", front: "BRI : chiffres clés", back: "Plus de 68 pays, 4,4 milliards d'habitants, près de 40 % du PIB mondial. Financement notamment par la BAII (Banque asiatique d'investissement pour les infrastructures)." },
  { cat: "notions", front: "Objectifs des Nouvelles routes de la soie", back: "Accroître les exportations (surcapacité industrielle), sécuriser/diversifier l'énergie, intégrer le Xinjiang, étendre l'influence en Asie centrale et affirmer la puissance chinoise ('Chine-Monde')." },
  { cat: "chiffres", front: "Arctique : deux nouvelles routes", back: "Le réchauffement climatique fait reculer la banquise : passage du Nord-Est (côtes russes) et passage du Nord-Ouest (archipel canadien) réduisent la distance Europe-Asie." },
  { cat: "notions", front: "Route de la soie polaire", back: "Stratégie de la Chine, non riveraine de l'Arctique, pour y développer son influence économique et stratégique (investissements, rapprochement avec la Russie)." },
  { cat: "notions", front: "Conseil de l'Arctique", back: "Créé en 1996 pour favoriser la coopération entre les États riverains ; fragilisé depuis la guerre en Ukraine (2022) entre la Russie et les puissances occidentales." },
  { cat: "notions", front: "Les 3 visions de l'Arctique", back: "Utilitariste (Russie, États-Unis sous Trump), prudentielle (Norvège, Canada, Islande), conservationniste (UE et ONG comme Greenpeace)." },
  { cat: "notions", front: "Litige du passage du Nord-Ouest", back: "Le Canada le considère comme ses eaux intérieures, les États-Unis comme un détroit international. En 2007, la Russie a planté un drapeau au fond de l'océan sous le pôle Nord." }
];

const QUIZZES = {
  tensions: {
    title: "🔥 Quiz 4 — Mer de Chine, routes de la soie, Arctique",
    questions: [
      { q: "Quelle part de la mer de Chine méridionale la Chine revendique-t-elle par la ligne des neuf traits ?", a: ["Environ 30 à 40 %", "Environ 50 %", "Environ 80 à 90 %", "100 %"], c: 2 },
      { q: "Quels archipels disputés sont au cœur des tensions en mer de Chine ?", a: ["Les Galápagos et les Malouines", "Les Paracels et les Spratleys", "Les Cyclades et les Baléares", "Les Açores et les Canaries"], c: 1 },
      { q: "Combien de barils de pétrole par jour transitent en mer de Chine ?", a: ["1,5 million", "5 millions", "15 millions", "50 millions"], c: 2 },
      { q: "Quelle part de la production mondiale de ressources halieutiques représente la mer de Chine ?", a: ["5 %", "15 %", "50 %", "80 %"], c: 1 },
      { q: "Pourquoi les archipels sont-ils si convoités ?", a: ["Pour leur tourisme", "Leur possession permet d'étendre sa ZEE", "Pour leurs villes historiques", "Pour leur pétrole uniquement"], c: 1 },
      { q: "Qu'est-ce que la BRI (Belt and Road Initiative) ?", a: ["Une organisation de défense asiatique", "Le projet chinois des Nouvelles routes de la soie lancé en 2013", "Un accord de libre-échange européen", "Le nom du port de Shanghai"], c: 1 },
      { q: "Combien de pays et de habitants regroupent les Nouvelles routes de la soie ?", a: ["68 pays, 4,4 milliards d'habitants", "28 pays, 500 millions d'habitants", "150 pays, 7 milliards d'habitants", "12 pays, 1 milliard d'habitants"], c: 0 },
      { q: "Quelle institution finance majoritairement les infrastructures de la BRI ?", a: ["La BCE", "Le FMI", "La Banque mondiale", "La BAII (Banque asiatique d'investissement pour les infrastructures)"], c: 3 },
      { q: "Quels événements ouvrent de nouvelles routes maritimes en Arctique ?", a: ["La fonte de la banquise liée au réchauffement climatique", "La construction de canaux", "La fin des tempêtes polaires", "L'arrivée de navires brise-glace uniquement"], c: 0 },
      { q: "Comment s'appelle la stratégie chinoise en Arctique ?", a: ["La route de la soie polaire", "L'axe arctique", "Le corridor boréal", "Le passage impérial"], c: 0 },
      { q: "Quel pays considère le passage du Nord-Ouest comme ses eaux intérieures ?", a: ["La Russie", "Le Canada", "Les États-Unis", "Le Danemark"], c: 1 },
      { q: "Quelle institution créée en 1996 favorise la coopération arctique ?", a: ["L'OTAN", "L'ASEAN", "Le Conseil de l'Arctique", "L'ONU Environnement"], c: 2 }
    ]
  },
  mondialisation: {
    title: "🌍 Quiz 1 — Mondialisation & maritimisation",
    questions: [
      { q: "Qu'est-ce que la mondialisation ?", a: ["L'accélération des flux aboutissant à l'interdépendance des économies", "La disparition des frontières étatiques", "L'union économique de l'Europe", "La colonisation du monde"], c: 0 },
      { q: "Quel accord de 1947 favorise la mondialisation ?", a: ["Le traité de Rome", "Le GATT", "La CNUDM", "Le plan Marshall"], c: 1 },
      { q: "À partir de quand la maritimisation s'accélère-t-elle ?", a: ["Les années 1950", "Les années 1970", "Les années 2000", "Le XIXᵉ siècle"], c: 1 },
      { q: "Quels sont les deux facteurs majeurs de la maritimisation ?", a: ["Le libre-échange et l'OMC", "La mondialisation des échanges et la baisse des coûts de transport", "Le tourisme et la pêche", "La guerre froide et la décolonisation"], c: 1 },
      { q: "Quelle part du commerce mondial passe par la mer ?", a: ["20 %", "50 %", "80 %", "99 %"], c: 2 },
      { q: "Que signifie RTM ?", a: ["Réseau de Transport Mondial", "Révolution des Transports Maritimes", "Route de Transit Maritime", "Ressources Terrestres et Maritimes"], c: 1 },
      { q: "Un méthanier transporte…", a: ["Des céréales", "Du pétrole", "Du gaz naturel liquéfié", "Des conteneurs"], c: 2 },
      { q: "Quelle est l'unité de mesure des conteneurs ?", a: ["Le kilotonne", "L'EVP (équivalent vingt pieds)", "Le noeud", "Le mille marin"], c: 1 },
      { q: "Quel pourcentage des communications passe par les câbles sous-marins ?", a: ["50 %", "75 %", "90 %", "99 %"], c: 3 },
      { q: "Quels groupes apparaissent dans les années 2000 comme preuve d'une mondialisation inéluctable ?", a: ["Les BRICS", "Le G7", "L'OTAN", "L'ASEAN uniquement"], c: 0 }
    ]
  },
  oceans: {
    title: "🌊 Quiz 2 — Mers et océans : ressources, flux, droit",
    questions: [
      { q: "Où trouve-t-on des nodules polymétalliques ?", a: ["Sur les plages", "Au fond des océans", "Dans les lagunes", "Sous la banquise uniquement"], c: 1 },
      { q: "Que contiennent les nodules polymétalliques ?", a: ["Du charbon", "Du manganèse, de l'or, du nickel", "Du sel uniquement", "Du pétrole"], c: 1 },
      { q: "Quelle ressource marine se raréfie à cause de la surexploitation ?", a: ["Le sel", "Le sable", "Le plancton", "L'eau douce"], c: 1 },
      { q: "Relie-t-on les trois pôles de l'économie mondiale par…", a: ["La route circumterrestre Est-Ouest", "Le canal de Kra", "La route du transsibérien", "Le passage du Nord-Ouest"], c: 0 },
      { q: "Quel État n'est PAS dans le trio des plus grands domaines maritimes ?", a: ["Les États-Unis", "La France", "L'Australie", "Le Royaume-Uni"], c: 3 },
      { q: "Jusqu'où s'étend la ZEE d'un État côtier ?", a: ["12 milles", "24 milles", "200 milles", "360 milles"], c: 2 },
      { q: "Comment s'appelle la Convention des Nations unies sur le droit de la mer ?", a: "Convention de Montego Bay (CMB / CNUDM, 1982)", isText: true, accept: ["montego", "cnudm", "cmb"] },
      { q: "Comment appelle-t-on les zones maritimes protégées ?", a: ["Les ZEE", "Les AMP (aires marines protégées)", "Les TAAF", "Les COM"], c: 1 },
      { q: "Quelles ONG militent pour la protection des océans ?", a: ["Greenpeace et Sea Shepherd", "Médecins sans frontières", "WWF et l'OMC", "Amnesty International"], c: 0 },
      { q: "Qu'est-ce que l'hinterland d'un port ?", a: ["Son avant-port", "Son arrière-pays terrestre desservi", "Sa zone franche", "Son terminal à conteneurs"], c: 1 },
      { q: "La mer Méditerranée est une mer…", a: ["Marginalisée", "De transit insérée dans la mondialisation", "Sans ressources", "Fermée au commerce"], c: 1 },
      { q: "Quelle organisation portuaire regroupe Le Havre, Rouen et Paris ?", a: ["Haropa", "Northern Range", "Euroports", "Grand Port Maritime"], c: 0 }
    ]
  },
  malacca: {
    title: "🚢 Quiz 3 — Étude de cas : le détroit de Malacca",
    questions: [
      { q: "Qu'est-ce qu'un détroit ?", a: ["Un bras de mer resserré reliant deux étendues maritimes", "Un canal artificiel", "Une baie profonde", "Un archipel volcanique"], c: 0 },
      { q: "Quels océans le détroit de Malacca relie-t-il ?", a: ["Atlantique et Pacifique", "Pacifique et Indien", "Indien et Arctique", "Atlantique et Indien"], c: 1 },
      { q: "Quelle est la longueur du détroit de Malacca ?", a: ["80 km", "300 km", "800 km", "1 800 km"], c: 2 },
      { q: "Quelle fraction du trafic mondial y transite ?", a: ["1/2", "1/3", "1/6", "1/10"], c: 2 },
      { q: "Combien de navires y passent chaque jour ?", a: ["23", "231", "2 310", "8"], c: 1 },
      { q: "Quels sont les États riverains du détroit ?", a: ["Indonésie, Malaisie, Singapour", "Chine, Japon, Corée", "Thaïlande, Vietnam, Philippines", "Inde, Sri Lanka, Maldives"], c: 0 },
      { q: "Quel grand hub portuaire se trouve à l'entrée du détroit ?", a: ["Shanghai", "Rotterdam", "Singapour", "Busan"], c: 2 },
      { q: "Quels pays sont les plus dépendants du détroit pour leur approvisionnement en pétrole ?", a: ["La France et l'Allemagne", "La Chine et le Japon", "Les États-Unis et le Canada", "L'Inde et le Pakistan"], c: 1 },
      { q: "Comment s'appelle la coopération régionale de sécurisation du détroit ?", a: ["Les Malacca Strait Patrols", "L'OTAN asiatique", "L'ASEAN Navale", "L'APEC Maritime"], c: 0 },
      { q: "Quel projet chinois permettrait d'éviter le détroit de Malacca ?", a: ["Le canal de Suez", "Le canal de Kra", "Le canal de Panama", "Le canal de Corinthe"], c: 1 },
      { q: "Pourquoi le détroit est-il un goulot d'étranglement ?", a: ["À cause des glaciers", "Étroitesse (50 km), faible profondeur et îlots obstruant le passage", "À cause des tempêtes tropicales uniquement", "À cause des taxes de passage"], c: 1 },
      { q: "Quel risque local menace principalement la navigation ?", a: ["Les icebergs", "La piraterie et les marées noires", "Les tsunamis quotidiens", "La pollution thermique"], c: 1 }
    ]
  }
};

const GAMES = {
  seuils: {
    title: "⚖️ Jeu 1 — Les seuils stratégiques et leur localisation",
    pairs: [
      ["Canal de Suez", "Relie la Méditerranée à la mer Rouge"],
      ["Canal de Panama", "Relie l'Atlantique au Pacifique"],
      ["Détroit de Gibraltar", "Relie la Méditerranée à l'Atlantique"],
      ["Détroit du Bosphore", "Relie la mer Noire à la Méditerranée"],
      ["Détroit de Bab-el-Mandeb", "Relie la mer Rouge à l'océan Indien"],
      ["Détroit d'Ormuz", "Passeur du golfe Arabo-Persique"],
      ["Détroit de Malacca", "Relie le Pacifique à l'océan Indien"]
    ]
  },
  notions: {
    title: "🧠 Jeu 2 — Les notions du chapitre",
    pairs: [
      ["ZEE", "Espace marin de 200 milles où l'État exploite seul les ressources"],
      ["RTM", "Conteneurs, navires géants, canaux modernisés : baisse des coûts"],
      ["EVP", "Équivalent vingt pieds : unité de mesure des conteneurs"],
      ["Hub portuaire", "Grand port pivot qui concentre et redistribue les flux"],
      ["Littoralisation", "Concentration des hommes et des activités sur les côtes"],
      ["Haute mer", "Espace hors de toute juridiction, liberté de circulation"],
      ["Gyres / vortex", "Tourbillons océaniques accumulant les déchets plastiques"],
      ["Port de transbordement", "Déchargement vers de plus petits navires redistributeurs"]
    ]
  },
  ports: {
    title: "⚓ Jeu 3 — Les grands ports et leurs façades",
    pairs: [
      ["Singapour", "Cité-État, hub de l'Asie du Sud-Est (2ᵉ port mondial)"],
      ["Shanghai", "Chine, 1ᵉʳ port à conteneurs du monde"],
      ["Shenzhen", "Chine, façade du delta de la Rivière des Perles"],
      ["Busan", "Corée du Sud, porte de l'Asie orientale"],
      ["Rotterdam", "Pays-Bas, cœur de la Northern Range européenne"],
      ["Los Angeles", "États-Unis, 1ᵉʳ port de la façade Pacifique"],
      ["Le Havre / Haropa", "France, Northern Range, porte de Paris"]
    ]
  }
};

import { languages as l, type Localized } from "./knowledge-catalog";

type Guide = { method: Localized; pitfall: Localized; sources: { name: string; url: string }[] };
const un = { name: "UN Statistics Division · M49", url: "https://unstats.un.org/unsd/methodology/m49/" };
const eu = { name: "European Union · EU countries", url: "https://european-union.europa.eu/principles-countries-history/eu-countries_en" };
const uefa = { name: "UEFA · Champions League history", url: "https://www.uefa.com/uefachampionsleague/history/winners/" };
export const quizEditorial: Record<string, Guide> = {
  "countries-central-america": {
    method: l(
      "Use the landmarks as memory cues. If you get stuck, picture the isthmus from north to south, separating the countries on the Caribbean coast from those further inland or on the Pacific side.",
      "Aide-toi des lieux indiqués. Si tu bloques, remonte l’isthme du Panama vers le nord et pense aux pays qui touchent la mer des Caraïbes ou le Pacifique.",
      "Usa los lugares como pistas. Si te atascas, recorre mentalmente el istmo desde Panamá hacia el norte y piensa qué países tienen costa en el Caribe o el Pacífico.",
      "Nutze die genannten Orte als Hinweise. Wenn du nicht weiterkommst, gehe die Landbrücke von Panama aus nach Norden durch und denke an die Karibik- und Pazifikküsten.",
    ),
    pitfall: l(
      "Enter a country for each clue, even if the clue is a capital. The seven-answer scope is the isthmus, which is narrower than the UN M49 Central America grouping.",
      "Les indices peuvent être des capitales. La réponse attendue est toujours un pays. Le jeu suit le périmètre de l’isthme, plus restreint que le groupe Amérique centrale de la nomenclature M49.",
      "Algunas pistas son capitales. La respuesta siempre es un país del istmo, un ámbito más reducido que la región Centroamérica de la clasificación M49.",
      "Einige Hinweise nennen Hauptstädte. Gesucht ist stets ein Staat der Landbrücke. Dieser Umfang ist kleiner als die Mittelamerika-Gruppe der UN-Klassifikation M49.",
    ),
    sources: [
      { name: "IDB · Central American isthmus", url: "https://publications.iadb.org/publications/english/document/An-Enduring-Partnership-for-Development-Central-America-and-the-IDB-since-1990.pdf#page=5" },
      { name: "UNESCO · Tikal", url: "https://whc.unesco.org/en/list/64/" },
      { name: "UNESCO · Copán", url: "https://whc.unesco.org/en/list/129/" },
      { name: "UNESCO · Joya de Cerén", url: "https://whc.unesco.org/en/list/675/" },
      { name: "Autoridad del Canal de Panamá · Miraflores", url: "https://pancanal.com/en/design-of-the-locks/" },
    ],
  },
  "french-regions-before-2016": {
    method: l(
      "Use each 2015 administrative seat to recall its region. Start with the seats you recognise, then review the gaps and compare with the current regions quiz.",
      "Pars des chefs-lieux de 2015 que tu reconnais. Après la manche, relis les régions oubliées et compare leur découpage à celui présenté dans le quiz des régions actuelles.",
      "Empieza por las capitales regionales de 2015 que reconozcas. Después revisa las regiones olvidadas y compáralas con el quiz de las regiones actuales.",
      "Beginne mit den Verwaltungssitzen von 2015, die du erkennst. Sieh dir danach die fehlenden Regionen an und vergleiche ihre Grenzen mit dem Quiz zu den heutigen Regionen.",
    ),
    pitfall: l(
      "The 2016 reform reduced metropolitan France from 22 regions to 13. A merged region’s modern name cannot stand in for its former components. The 22 include regions whose boundaries stayed the same.",
      "La réforme de 2016 a fait passer la métropole de 22 à 13 régions. Le nom d’une région fusionnée ne remplace pas ses anciennes composantes. Les régions restées inchangées comptent aussi.",
      "La reforma de 2016 redujo de 22 a 13 las regiones metropolitanas. El nombre de una región fusionada no sustituye al de sus componentes anteriores. También cuentan las regiones que conservaron sus límites.",
      "Die Reform von 2016 verringerte die Zahl der Regionen im europäischen Frankreich von 22 auf 13. Der neue Name einer fusionierten Region ersetzt ihre früheren Bestandteile nicht. Unveränderte Regionen zählen ebenfalls.",
    ),
    sources: [
      { name: "Insee · Code officiel géographique 2015", url: "https://www.insee.fr/fr/information/2560698" },
      { name: "Insee · Réforme territoriale de 2016", url: "https://www.insee.fr/fr/statistiques/2569310?sommaire=2587886" },
      { name: "Légifrance · Loi du 16 janvier 2015", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000030109622" },
    ],
  },
  "f1-world-champions": {
    method: l(
      "Recognise a driver by the sequence of their title years. Start with recent seasons, then go back through the decades. The years listed on each row all belong to the same driver.",
      "Reconnais un pilote à la suite de ses années de titre. Commence par les saisons récentes, puis remonte décennie par décennie. Toutes les années d’une ligne correspondent au même pilote.",
      "Reconoce al piloto por la secuencia de temporadas que ganó. Empieza por los años recientes y retrocede década a década. Todas las temporadas de una fila corresponden al mismo piloto.",
      "Erkenne den Fahrer an der Reihe seiner Titeljahre. Beginne mit den jüngsten Saisons und arbeite dich Jahrzehnt für Jahrzehnt zurück. Alle Jahre einer Zeile gehören zum selben Fahrer.",
    ),
    pitfall: l(
      "Several champions share a surname. For Hill and Rosberg, add a first name or use an unambiguous initial. The 2026 driver is included because the FIA confirmed his title during the season.",
      "Plusieurs champions portent le même nom. Pour Hill et Rosberg, ajoute le prénom ou une initiale distincte. Le champion 2026 est inclus car la FIA a confirmé son titre en cours de saison.",
      "Varios campeones comparten apellido. Para Hill y Rosberg, añade el nombre o una inicial inequívoca. El campeón de 2026 está incluido porque la FIA confirmó el título durante la temporada.",
      "Einige Weltmeister tragen denselben Nachnamen. Ergänze bei Hill und Rosberg den Vornamen oder einen eindeutigen Anfangsbuchstaben. Die FIA bestätigte den Titel 2026 bereits während der Saison.",
    ),
    sources: [
      { name: "Formula 1 · World Champions Hall of Fame", url: "https://www.formula1.com/en/drivers/hall-of-fame" },
      { name: "Formula 1 · 1950 Drivers’ Standings", url: "https://www.formula1.com/en/results/1950/drivers" },
      { name: "FIA · Antonelli secures the 2026 title", url: "https://api.fia.com/news/f1-antonelli-crowned-f1s-youngest-world-champion-verstappen-wins-mexico-city" },
    ],
  },
  "french-department-prefectures": {
    method: l(
      "Start with departments you know, then work through neighbouring departments by region. The code beside each name helps you connect this quiz with the department numbers round.",
      "Commence par les départements que tu connais, puis avance région par région. Le numéro affiché à côté de chaque département aide à faire le lien avec le quiz des numéros.",
      "Empieza por los departamentos que conozcas y agrupa después los vecinos por región. El código que aparece junto al nombre te ayuda a relacionar este quiz con el de números.",
      "Beginne mit bekannten Départements und gehe dann Region für Region vor. Der Code neben dem Namen verbindet dieses Quiz mit der Runde zu den Nummern der Départements.",
    ),
    pitfall: l(
      "The largest city and the administrative seat can differ. The 2026 register lists Pontoise as the official seat of Val-d’Oise. The prefecture’s offices are at Cergy. For Guadeloupe, the chief town is Basse-Terre.",
      "La plus grande ville et le chef-lieu peuvent différer. Le COG 2026 donne Pontoise comme chef-lieu officiel du Val-d’Oise. Les services de la préfecture sont à Cergy. En Guadeloupe, le chef-lieu est Basse-Terre.",
      "La ciudad más grande y la capital administrativa pueden ser distintas. El registro de 2026 fija Pontoise como capital oficial de Val-d’Oise. Los servicios de la prefectura están en Cergy. En Guadalupe, la capital es Basse-Terre.",
      "Die größte Stadt und der amtliche Hauptort können sich unterscheiden. Im Verzeichnis 2026 ist Pontoise der Hauptort von Val-d’Oise. Die Präfekturverwaltung sitzt in Cergy. Guadeloupes Hauptort ist Basse-Terre.",
    ),
    sources: [
      { name: "Insee · Code officiel géographique 2026", url: "https://www.insee.fr/fr/information/8740222" },
      { name: "Insee · Département du Val-d’Oise (95)", url: "https://www.insee.fr/fr/metadonnees/geographie/departement/95-val-doise" },
      { name: "Services de l’État · Préfecture de Cergy", url: "https://www.val-doise.gouv.fr/Services-de-l-Etat/Prefecture-et-sous-prefectures/Prefecture-de-Cergy/Organisation" },
    ],
  },
  "countries-bordering-france": {
    method: l(
      "Start with the borders in Europe. Then look for two river clues in French Guiana and a border that divides an island in the Caribbean. After the round, review the neighbours by region.",
      "Commence par les frontières d’Europe. Repère ensuite les deux fleuves de Guyane et la frontière qui traverse une île des Caraïbes. À la fin, révise les pays par zone.",
      "Empieza por las fronteras de Europa. Después busca las dos pistas fluviales de la Guayana Francesa y la frontera que divide una isla caribeña. Al terminar, repasa los vecinos por región.",
      "Beginne in Europa. Suche dann die zwei Flussgrenzen in Französisch-Guayana und die Grenze, die eine Karibikinsel teilt. In der Auflösung kannst du die Nachbarn nach Regionen wiederholen.",
    ),
    pitfall: l(
      "In French Guiana, the Oyapock borders Brazil and the Maroni borders Suriname. Saint Martin’s southern side, Sint Maarten, is a constituent country of the Kingdom of the Netherlands. Either Dutch-side name is accepted for that border.",
      "En Guyane, l’Oyapock marque la frontière avec le Brésil et le Maroni celle avec le Suriname. Au sud de l’île de Saint-Martin, Sint Maarten fait partie du Royaume des Pays-Bas. Les deux appellations sont acceptées pour cette frontière.",
      "En la Guayana Francesa, el Oyapock marca la frontera con Brasil y el Maroni con Surinam. En el sur de la isla de San Martín, Sint Maarten forma parte del Reino de los Países Bajos. Ambas denominaciones valen para esta frontera.",
      "In Französisch-Guayana liegt Brasilien am Oyapock und Suriname am Maroni. Der Süden der Insel Saint Martin ist Sint Maarten, ein Land im Königreich der Niederlande. Beide Bezeichnungen werden für diese Grenze anerkannt.",
    ),
    sources: [
      { name: "France · Ministère de l’Intérieur, frontières terrestres", url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/atlas-de-la-france/les-frontieres-de-la-france/" },
      { name: "France Diplomatie · Frontière avec le Suriname", url: "https://www.diplomatie.gouv.fr/fr/information-par-pays/suriname/politique-et-economie" },
      { name: "Légifrance · Accord Saint-Martin / Sint Maarten", url: "https://www.legifrance.gouv.fr/eli/loi/2026/7/22/2026-645/jo/texte" },
    ],
  },
  "world-cup-hosts-by-edition": {
    method: l(
      "Start with the editions you remember, then try the host-city clues. Each host in 2002 and 2026 has its own row. A country that hosted more than once can score on every matching year.",
      "Commence par les éditions dont tu te souviens. Les villes servent à départager les coorganisateurs de 2002 et de 2026. Un même pays peut rapporter un point à chacune des éditions qu’il a accueillies.",
      "Empieza por las ediciones que recuerdes. Las ciudades distinguen a los coanfitriones de 2002 y 2026. Un país puede sumar un punto en cada edición que acogió.",
      "Beginne mit den Jahren, die du kennst. Die Städte unterscheiden die Mitgastgeber von 2002 und 2026. Derselbe Gastgeber kann in mehreren passenden Jahren jeweils einen Punkt bringen.",
    ),
    pitfall: l(
      "England hosted in 1966 and West Germany in 1974. The 2030 main hosts have three rows, and the countries staging centenary matches have three separate rows. The announced 2034 host is in the future section too.",
      "L’Angleterre a accueilli l’édition 1966 et l’Allemagne de l’Ouest celle de 1974. En 2030, les trois hôtes principaux et les trois pays qui accueillent un match du centenaire ont des lignes distinctes. L’hôte de 2034 est lui aussi signalé comme à venir.",
      "Inglaterra acogió la edición de 1966 y Alemania Occidental la de 1974. Para 2030 hay filas separadas para los tres anfitriones principales y los tres países que albergarán un partido del centenario. La sede de 2034 también aparece como futura.",
      "1966 war England Gastgeber, 1974 Westdeutschland. Die drei Hauptgastgeber 2030 und die drei Länder der Jubiläumsspiele haben getrennte Zeilen. Auch der Gastgeber 2034 ist als geplant markiert.",
    ),
    sources: [
      { name: "FIFA Archives · World Cup tournaments", url: "https://www.archives.fifa.com/fifa_world_cup" },
      { name: "FIFA · 1974 hosts and tournament review", url: "https://www.fifa.com/en/tournaments/mens/worldcup/germany-1974" },
      { name: "FIFA · 2002 World Cup final in Yokohama", url: "https://www.fifa.com/en/watch/2t5caS1C0fMww1ndh81gj" },
      { name: "FIFA · Host cities of 2026", url: "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/watch-host-cities-2026-world-cup-video" },
      { name: "FIFA · Confirmed hosts and centenary matches", url: "https://www.fifa.com/en/articles/world-cup-2030-hosts-qualified-bidding-spain-argentina-morocco-uruguay-portugal-paraguay" },
    ],
  },
  "flags-europe": {
    method: l(
      "First check the direction of the stripes or cross. Where several flags share the same colours, look for a shield, a star or a different shade of blue. The review describes six groups of flags that are easy to mix up.",
      "Repère d’abord le sens des bandes ou la position de la croix. Quand les couleurs se ressemblent, cherche un écusson, une étoile ou une nuance de bleu. Le corrigé explique six groupes de drapeaux faciles à confondre.",
      "Fíjate primero en la dirección de las franjas o la posición de la cruz. Si coinciden los colores, busca un escudo, una estrella o un tono de azul distinto. El repaso explica seis grupos que suelen confundirse.",
      "Achte zuerst auf Streifenrichtung und Kreuzposition. Bei ähnlichen Farben helfen Wappen, Sterne oder der Blauton. Die Auflösung erklärt sechs Gruppen leicht verwechselbarer Flaggen.",
    ),
    pitfall: l(
      "The quiz follows the same geographical scope as the Europe map. UN M49 places Cyprus and Türkiye in Western Asia. Recognise the selected flag, then type the country before moving on.",
      "Le quiz suit le même périmètre que la carte d’Europe. L’ONU classe Chypre et la Turquie en Asie occidentale selon M49. Observe le drapeau sélectionné, puis saisis son pays avant de passer au suivant.",
      "El quiz sigue el mismo criterio geográfico que el mapa de Europa. En M49, Chipre y Turquía se clasifican en Asia occidental. Mira la bandera seleccionada y escribe su país antes de pasar a otra.",
      "Es gilt derselbe geografische Umfang wie bei der Europakarte. Zypern und die Türkei liegen laut UN M49 in Westasien. Sieh dir die ausgewählte Flagge an und tippe das Land ein.",
    ),
    sources: [
      un,
      { name: "Flag Icons · SVG artwork and MIT licence", url: "https://github.com/lipis/flag-icons/tree/v7.5.0" },
      { name: "Slovenian government · National symbols", url: "https://www.gov.si/en/topics/national-symbols/" },
      { name: "President of Slovakia · Symbols", url: "https://www.prezident.sk/en/symbols-and-currency/" },
      { name: "Luxembourg government · The national flag", url: "https://sip.gouvernement.lu/dam-assets/publications/brochure-livre/minist-etat/sip/brochure/a-propos/A_propos_Symboles/A_propos_Symboles_de_l_Etat_et_de_la_nation.pdf#page=4" },
    ],
  },
  "french-departments-by-number": {
    method: l(
      "Start with the codes you know from addresses or road signs. Skip any code you are unsure of and revisit it later. The complete review pairs each code with the official French name.",
      "Commence par les numéros que tu connais grâce aux adresses ou aux panneaux. Passe ceux qui te bloquent pour y revenir plus tard. Le corrigé associe chaque numéro au nom officiel du département.",
      "Empieza por los códigos que recuerdes de direcciones o señales. Salta los difíciles y vuelve a ellos después. La corrección muestra el nombre oficial francés de cada código.",
      "Beginne mit Codes, die du von Adressen oder Schildern kennst. Schwierige Codes kannst du überspringen. In der Auflösung steht der amtliche französische Name zu jedem Code.",
    ),
    pitfall: l(
      "Corsica has two department codes: 2A for Corse-du-Sud and 2B for Haute-Corse. The five overseas codes are 971, 972, 973, 974 and 976. The department code for Mayotte is 976; 976R refers to the territorial authority.",
      "La Corse compte deux codes : 2A pour la Corse-du-Sud et 2B pour la Haute-Corse. Les cinq codes d’outre-mer sont 971, 972, 973, 974 et 976. À Mayotte, 976 est le code du département et 976R celui de la collectivité.",
      "Córcega tiene dos códigos: 2A para Corse-du-Sud y 2B para Haute-Corse. Los cinco códigos de ultramar son 971, 972, 973, 974 y 976. 976 identifica al departamento de Mayotte; 976R corresponde a la colectividad territorial.",
      "Korsika hat zwei Codes: 2A für Corse-du-Sud und 2B für Haute-Corse. Die Übersee-Codes sind 971, 972, 973, 974 und 976. Mayotte hat als Département den Code 976, die Gebietskörperschaft den Code 976R.",
    ),
    sources: [
      { name: "Insee · Code officiel géographique 2026", url: "https://www.insee.fr/fr/information/8740222" },
      { name: "Insee · 101 départements", url: "https://www.insee.fr/fr/metadonnees/definition/c1696" },
      { name: "Insee · Département de Mayotte (976)", url: "https://www.insee.fr/fr/metadonnees/geographie/departement/976-mayotte" },
    ],
  },
  "capitals-asia": {
    method: l(
      "Start with a region you know well. If you draw a blank on the five Central Asian capitals, practise those pairs together in the correction and try again.",
      "Commence par la région que tu connais le mieux. Si tu bloques sur les cinq capitales d’Asie centrale, révise ces cinq couples pays-capitale dans le corrigé avant de rejouer.",
      "Empieza por la región que mejor conozcas. Si te cuestan las cinco capitales de Asia Central, repasa esos cinco pares de país y capital en la corrección antes de volver a jugar.",
      "Beginne mit der Region, die du am besten kennst. Wenn dir die fünf Hauptstädte Zentralasiens fehlen, lerne diese Länder und Städte in der Auflösung als Gruppe und versuche es erneut.",
    ),
    pitfall: l(
      "Malaysia asks for the national capital, and Sri Lanka for the seat of parliament. For Indonesia, the clue asks for the December 2026 seat of government. Israel and Palestine each follow their own designation; Jerusalem’s status is disputed.",
      "Pour la Malaisie, cherche la capitale nationale et pour le Sri Lanka, le siège du Parlement. L’Indonésie demande le siège du gouvernement en décembre 2026. Pour Israël et la Palestine, le quiz suit la désignation de chacun. Le statut de Jérusalem est contesté.",
      "Para Malasia se pide la capital nacional y para Sri Lanka, la sede del Parlamento. Para Indonesia se pide la sede del Gobierno en diciembre de 2026. Israel y Palestina siguen sus respectivas designaciones. El estatus de Jerusalén está en disputa.",
      "Für Malaysia ist die nationale Hauptstadt gefragt, für Sri Lanka der Parlamentssitz. Für Indonesien zählt der Regierungssitz im Dezember 2026. Bei Israel und Palästina gilt die jeweilige eigene Benennung. Jerusalems Status ist umstritten.",
    ),
    sources: [
      { name: "United Nations · M49 geographical regions", url: "https://unstats.un.org/unsd/methodology/m49/overview/" },
      { name: "United Nations · World Statistics Pocketbook 2025", url: "https://unstats.un.org/UNSDWebsite/publications/pocketbook/world-stats-pocketbook-2025.pdf" },
      { name: "Parliament of Sri Lanka · Sri Jayewardenepura Kotte", url: "https://www.parliament.lk/en/visit-parliament/visiting-parliament/how-to-get-here" },
      { name: "Nusantara Capital Authority · Transition to the political capital", url: "https://ikn.go.id/en/posts/pembangunan-tahap-ii-ikn-terus-berjalan-otorita-ikn-lakukan-evaluasi-berkala" },
      { name: "UNdata · Israel", url: "https://data.un.org/legacy/en/iso/il.html" },
      { name: "UNdata · State of Palestine", url: "https://data.un.org/legacy/en/iso/ps.html" },
    ],
  },
  "world-capitals": {
    method: l(
      "Enter the cities you know first, whatever their place in the list. When you get stuck, go continent by continent. After the round, use the country next to each missed city to practise the pair.",
      "Saisis d’abord les villes que tu connais, dans l’ordre qui te vient. Pour les autres, avance continent par continent. À la fin, révise chaque ville manquée avec le pays affiché à côté.",
      "Empieza por las ciudades que recuerdes, en cualquier orden. Si te atascas, recorre los continentes. Al terminar, repasa cada ciudad que te falte junto al país que figura al lado.",
      "Tippe zuerst die Städte ein, die dir spontan einfallen. Gehe danach Kontinent für Kontinent durch. In der Auflösung steht das Land neben jeder fehlenden Stadt, damit du das Paar üben kannst.",
    ),
    pitfall: l(
      "The largest city and the seat of government can differ. The clue specifies the executive capital for South Africa and the parliamentary seat for Sri Lanka. For Israel and Palestine, it asks for each side’s own capital designation. The status of Jerusalem is disputed.",
      "La plus grande ville et le siège du gouvernement peuvent différer. L’indice précise la capitale exécutive pour l’Afrique du Sud et le siège du Parlement pour le Sri Lanka. Pour Israël et la Palestine, le quiz suit la désignation de chacun. Le statut de Jérusalem est contesté.",
      "La ciudad más grande y la sede del Gobierno pueden ser distintas. Para Sudáfrica se pide la capital ejecutiva y para Sri Lanka, la sede del Parlamento. Para Israel y Palestina se pide la capital que designa cada uno. El estatus de Jerusalén está en disputa.",
      "Die größte Stadt und der Regierungssitz können sich unterscheiden. Für Südafrika ist der Sitz der Regierung und für Sri Lanka der Sitz des Parlaments gefragt. Bei Israel und Palästina gilt die jeweilige eigene Benennung. Der Status Jerusalems ist umstritten.",
    ),
    sources: [
      { name: "United Nations · World Statistics Pocketbook 2025", url: "https://unstats.un.org/UNSDWebsite/publications/pocketbook/world-stats-pocketbook-2025.pdf" },
      { name: "Guinea Ecuatorial · Decreto Ley 1/2026", url: "https://www.guineaecuatorialpress.com/noticias/decreto_ley_por_el_que_se_declara_la_ciudad_de_la_paz_djibloho_capital_de_la_republica_de_guinea_ecuatorial" },
      { name: "Swiss Confederation · Bern", url: "https://www.aboutswitzerland.eda.admin.ch/en/political-system" },
      { name: "Parliament of Sri Lanka · Sri Jayewardenepura Kotte", url: "https://www.parliament.lk/files/pdf/parliament-booklet-v2019.pdf#page=9" },
      { name: "UNdata · Israel", url: "https://data.un.org/legacy/en/iso/il.html" },
      { name: "UNdata · State of Palestine", url: "https://data.un.org/legacy/en/iso/ps.html" },
      { name: "Vatican City State · Lateran Treaty", url: "https://www.vaticanstate.va/phocadownload/laws-decrees/LateranTreaty.pdf#page=2" },
      { name: "UK PCGN · Pacific Islands Factfile", url: "https://assets.publishing.service.gov.uk/media/6aeb19bfe87b2eb305b3ef8f/Pacific_Islands_Toponymic_Factfile.pdf#page=6" },
    ],
  },
  "periodic-table-elements": {
    method: l(
      "Try the first 20 elements as a warm-up, then work through the symbols you recognise. In the correction, revisit elements in small groups such as the noble gases before trying the full list again.",
      "Essaie d’abord les 20 premiers éléments, puis les symboles que tu reconnais. Dans le corrigé, révise par petits groupes comme les gaz nobles avant de retenter la liste complète.",
      "Empieza con los 20 primeros elementos y sigue con los símbolos que reconozcas. En la corrección, repasa familias como los gases nobles antes de intentar otra vez la lista completa.",
      "Beginne mit den ersten 20 Elementen und ergänze die Symbole, die du erkennst. Übe anhand der Auflösung kleine Gruppen wie die Edelgase, bevor du die ganze Liste erneut spielst.",
    ),
    pitfall: l(
      "Some symbols come from older names: Fe from ferrum and Ag from argentum. Use the element’s current name in the quiz. Standard spelling variants such as aluminium and aluminum earn the same point.",
      "Certains symboles viennent d’un nom ancien : Fe de ferrum et Ag d’argentum. Dans le quiz, saisis le nom actuel de l’élément. Les variantes usuelles d’un nom comptent pour le même point.",
      "Algunos símbolos vienen de nombres antiguos: Fe de ferrum y Ag de argentum. En el quiz, escribe el nombre actual del elemento. Las variantes habituales, como circonio y zirconio, cuentan igual.",
      "Manche Symbole gehen auf alte Namen zurück: Fe auf ferrum und Ag auf argentum. Gib im Quiz den heutigen Elementnamen ein. Übliche Varianten wie Iod und Jod zählen gleich.",
    ),
    sources: [
      { name: "IUPAC · Periodic Table of Elements", url: "https://iupac.org/what-we-do/periodic-table-of-elements/" },
      { name: "NIH PubChem · Periodic Table", url: "https://pubchem.ncbi.nlm.nih.gov/periodic-table/" },
      { name: "Académie des sciences · Les noms des éléments", url: "https://comptes-rendus.academie-sciences.fr/chimie/articles/10.5802/crchim.21/" },
      { name: "GDCh · Periodensystem der Elemente", url: "https://shop.gdch.de/products/gdch-poster-mit-periodensystem-der-elemente" },
      { name: "RSEQ · Nombres y símbolos en español", url: "https://rseq.org/mat-didacticos/nombres-y-simbolos-en-espanol-de-los-elementos-aceptados-por-la-iupac-el-28-de-noviembre-de-2016-acordados-por-la-rac-la-rae-la-rseq-y-la-fundeu/" },
    ],
  },
  "bundesliga-clubs-2026-27": {
    method: l(
      "Start with familiar grounds, then use the location to place the smaller clubs. German abbreviations such as BVB, HSV or S04 work in every language of the quiz.",
      "Commence par les stades que tu connais, puis aide-toi de leur emplacement pour les clubs moins familiers. Les sigles BVB, HSV ou S04 sont acceptés dans les quatre langues.",
      "Empieza por los estadios que reconozcas y usa la localidad para situar los clubes menos conocidos. Las siglas BVB, HSV o S04 valen en todos los idiomas.",
      "Beginne mit den bekanntesten Stadien. Bei kleineren Vereinen hilft der Standort. Kürzel wie BVB, HSV oder S04 werden in allen Quizsprachen anerkannt.",
    ),
    pitfall: l(
      "Schalke play in Gelsenkirchen and Hoffenheim’s SNP Arena is in Sinsheim. The clue uses the 2026/27 stadium name. Two clubs go by Borussia, so add the city or use an unambiguous short name.",
      "Schalke joue à Gelsenkirchen et la SNP Arena de Hoffenheim se trouve à Sinsheim. Les stades portent leur nom de 2026–2027. Deux clubs s’appellent Borussia, précise donc la ville ou saisis un sigle distinctif.",
      "El Schalke juega en Gelsenkirchen y el SNP Arena del Hoffenheim queda en Sinsheim. Se usan los nombres de estadios de la temporada 2026-2027. Hay dos Borussia, así que especifica la ciudad o usa un nombre corto inequívoco.",
      "Schalke spielt in Gelsenkirchen, die SNP Arena der TSG Hoffenheim liegt in Sinsheim. Angezeigt werden die Stadionnamen der Saison 2026/27. Bei Borussia hilft der Ortszusatz, da zwei Vereine so heißen.",
    ),
    sources: [
      { name:"Bundesliga · Clubübersicht 2026/27", url:"https://www.bundesliga.com/de/bundesliga/clubs?firsttab=zentren" },
      { name:"Bundesliga · Stadiums 2026/27", url:"https://www.bundesliga.com/en/bundesliga/news/stadiums-germany-2026-27-munich-dortmund-37962" },
    ],
  },
  "capitals-southeast-asia": {
    method: l(
      "Work through mainland Southeast Asia first, then move to the islands. You can answer in any order. Spelling without accents and common transliterations such as Naypyidaw are accepted.",
      "Parcours d’abord l’Asie du Sud-Est continentale, puis passe aux îles. Tu peux répondre dans n’importe quel ordre. Les accents et les variantes comme Naypyidaw sont acceptés.",
      "Empieza por la parte continental del Sudeste Asiático y pasa luego a las islas. Responde en el orden que quieras. Se aceptan grafías sin tildes y variantes como Naypyidaw.",
      "Beginne mit dem südostasiatischen Festland und gehe danach die Inseln durch. Die Reihenfolge ist frei. Schreibweisen ohne Akzente und Varianten wie Naypyidaw zählen.",
    ),
    pitfall: l(
      "Kuala Lumpur is Malaysia’s national capital, while Putrajaya is its administrative centre. For Indonesia, the quiz uses Jakarta at the December 2026 cutoff. The planned transfer to Nusantara is a separate step.",
      "Kuala Lumpur est la capitale nationale de la Malaisie et Putrajaya son centre administratif. Pour l’Indonésie, le quiz retient Jakarta à la date de référence de décembre 2026. Le transfert vers Nusantara fait l’objet d’une décision distincte.",
      "Kuala Lumpur es la capital nacional de Malasia y Putrajaya su centro administrativo. Para Indonesia se toma Yakarta con fecha de referencia de diciembre de 2026. El traslado a Nusantara es un paso distinto.",
      "Kuala Lumpur ist Malaysias Hauptstadt, Putrajaya der Verwaltungssitz. Für Indonesien zählt Jakarta nach dem Stand von Dezember 2026. Der geplante Umzug nach Nusantara ist ein eigener Schritt.",
    ),
    sources: [
      un,
      { name:"UNdata · Indonesia", url:"https://data.un.org/legacy/en/iso/id.html" },
      { name:"Malaysia · Federal territories", url:"https://www.kln.gov.my/web/fin_helsinki/post/federal-territory-day-hari-wilayah-persekutuan" },
      { name:"Indonesia · Jakarta and the capital transfer", url:"https://setkab.go.id/en/president-jokowi-signs-law-on-special-regional-province-of-jakarta/" },
    ],
  },
  "copa-america-winners": {
    method: l(
      "Pick an edition from the list or work through them in order. The selected year and host stay above the answer field. Start with the finals you remember, then try the early tournaments.",
      "Choisis une édition ou suis la chronologie. L’année et le pays hôte restent au-dessus de la réponse. Commence par les finales dont tu te souviens, puis essaie les plus anciennes.",
      "Elige una edición o sigue el orden cronológico. El año y la sede quedan sobre la casilla de respuesta. Empieza por las finales que recuerdes y vuelve a las ediciones antiguas.",
      "Wähle eine Ausgabe oder gehe chronologisch vor. Über dem Eingabefeld stehen Jahr und Gastgeber. Fang mit den Endspielen an, an die du dich erinnerst, und gehe dann weiter zurück.",
    ),
    pitfall: l(
      "Two separate tournaments took place in 1959, in Argentina in March and Ecuador in December. In 1975, 1979 and 1983, matches were played in several countries.",
      "Deux tournois ont eu lieu en 1959, en Argentine en mars puis en Équateur en décembre. En 1975, 1979 et 1983, les matches se sont joués dans plusieurs pays.",
      "En 1959 se jugaron dos torneos: en Argentina en marzo y en Ecuador en diciembre. En 1975, 1979 y 1983, los partidos se disputaron en varios países.",
      "1959 gab es zwei Ausgaben: im März in Argentinien und im Dezember in Ecuador. 1975, 1979 und 1983 wurden die Spiele in mehreren Ländern ausgetragen.",
    ),
    sources: [
      { name: "CONMEBOL · All Copa América editions", url: "https://copaamerica.com/en/news/all-conmebol-copa-america-editions-champions-host-nations-best-players" },
      { name: "CONMEBOL · The 1959 edition in Ecuador", url: "https://copaamerica.com/es/novedades/decimo-titulo-para-uruguay-en-1959" },
    ],
  },
  "flags-south-america": {
    method: l(
      "Look at the arrangement first: stripes, a diamond or arrowheads. Next check where the stars, sun or coat of arms sit. Type the country names in any order, with or without accents.",
      "Observe d’abord la disposition : bandes, losange ou pointes de flèche. Repère ensuite la position des étoiles, du soleil ou des armoiries. Saisis les pays dans l’ordre que tu veux, avec ou sans accents.",
      "Fíjate primero en la disposición: franjas, rombo o puntas de flecha. Después busca las estrellas, el sol o el escudo. Escribe los países en cualquier orden, con o sin tildes.",
      "Achte zuerst auf Streifen, Rauten oder Pfeilspitzen. Schau dann, wo Sterne, Sonne oder Wappen stehen. Die Ländernamen kannst du mit oder ohne Akzente in beliebiger Reihenfolge eingeben.",
    ),
    pitfall: l(
      "Some countries have civil and state variants. The quiz shows one design per country, including Peru’s civil flag. French Guiana belongs to France and is outside the twelve independent states.",
      "Certains pays ont des variantes civiles et d’État. Le quiz montre un modèle par pays, dont le drapeau civil du Pérou. La Guyane française fait partie de la France.",
      "Algunos países tienen variantes civiles y estatales. Se muestra un modelo por país, incluida la bandera civil del Perú. La Guayana Francesa forma parte de Francia.",
      "Einige Länder haben zivile und amtliche Varianten. Das Quiz zeigt eine Version pro Land, darunter Perus Zivilflagge. Französisch-Guayana gehört zu Frankreich.",
    ),
    sources: [
      un,
      { name: "flag-icons · MIT", url: "https://github.com/lipis/flag-icons/tree/7aa5b2bdddd570ece62c812c0cb588ccdc099e2e" },
    ],
  },
  "world-cup-top-scorers": {
    method: l(
      "Start with the names from recent tournaments, then use the first scoring edition to separate players from the same national team. If you remember a surname shared by two scorers, enter their full names.",
      "Commence par les éditions récentes, puis utilise l’année du premier but pour départager les joueurs d’une même sélection. Pour les deux buteurs qui portent le même nom de famille, saisis leur nom complet.",
      "Empieza por las ediciones recientes y usa el año del primer gol para separar a los jugadores de una misma selección. Si dos goleadores comparten apellido, escribe su nombre completo.",
      "Beginne mit den jüngsten Turnieren. Das Jahr des ersten Tores hilft dir bei Spielern aus derselben Nationalmannschaft. Haben zwei Torschützen denselben Nachnamen, gib ihre vollständigen Namen ein.",
    ),
    pitfall: l(
      "The year marks a player’s first World Cup goal. A player may have attended an earlier edition. The total includes penalties scored during matches but excludes qualifying and penalty shoot-outs.",
      "L’année correspond au premier but en phase finale. Un joueur a pu participer à une édition précédente. Le total inclut les penalties en match, hors qualifications et séances de tirs au but.",
      "El año corresponde al primer gol en la fase final. Un jugador pudo disputar una edición anterior. Se incluyen los penaltis durante el partido y se excluyen la clasificación y las tandas.",
      "Das Jahr bezeichnet das erste Tor in der Endrunde. Ein Spieler kann schon an einer früheren Ausgabe teilgenommen haben. Elfmeter im Spiel zählen, Tore in der Qualifikation und im Elfmeterschießen entfallen.",
    ),
    sources: [
      { name: "FIFA · All-time World Cup leading scorers", url: "https://www.fifa.com/en/tournaments/mens/worldcup/articles/fifa-world-cup-all-time-leading-scorers" },
      { name: "FIFA · Lionel Messi, career and records", url: "https://www.fifa.com/en/articles/lionel-messi-argentina-international-career" },
    ],
  },
  "europa-league-winners": {
    method: l(
      "Try the most recent finals first. Then work back decade by decade and use the number of trophies to identify repeat winners. Short names such as Spurs, Ajax and PSV are accepted.",
      "Commence par les finales récentes, puis remonte décennie par décennie. Le nombre de trophées aide à reconnaître les clubs titrés plusieurs fois. Les noms courts comme Spurs, Ajax et PSV sont acceptés.",
      "Empieza por las finales recientes y retrocede década a década. El total de trofeos ayuda a identificar a los campeones que repitieron. Se aceptan nombres como Spurs, Ajax y PSV.",
      "Beginne mit den jüngsten Endspielen und gehe Jahrzehnt für Jahrzehnt zurück. Die Titelzahl hilft bei Mehrfachsiegern. Kurznamen wie Spurs, Ajax und PSV werden akzeptiert.",
    ),
    pitfall: l(
      "The UEFA Cup became the Europa League in 2009, so both names count toward the same record. The Inter-Cities Fairs Cup and the Conference League have separate records.",
      "La Coupe UEFA a pris le nom de Ligue Europa en 2009. Le palmarès cumule donc les titres sous les deux noms. La Coupe des villes de foires et la Ligue Conférence ont leur propre palmarès.",
      "La Copa de la UEFA pasó a llamarse Europa League en 2009. Ambos nombres cuentan en el mismo palmarés. La Copa de Ferias y la Conference League tienen sus propias listas.",
      "Der UEFA-Pokal wurde 2009 zur Europa League. Die Titel beider Wettbewerbsnamen zählen gemeinsam. Der Messestädte-Pokal und die Conference League haben eigene Siegerlisten.",
    ),
    sources: [
      { name: "UEFA · UEFA Cup and Europa League roll of honour", url: "https://www.uefa.com/uefaeuropaleague/news/0275-152d42886a65-efc6ff0e2d60-1000--europa-league-roll-of-honour/" },
      { name: "UEFA · Finals by season", url: "https://fr.uefa.com/uefaeuropaleague/news/0257-0e98cc8b9873-2d3746e3a39a-1000--c3-le-palmares-complet/" },
    ],
  },
  "premier-league-clubs-2026-27": {
    method: l(
      "Work through the easier grounds first, then compare the clues for cities with several clubs. Short names such as Spurs, Man City and Man Utd are accepted.",
      "Commence par les stades que tu reconnais, puis compare les indices pour les villes qui ont plusieurs clubs. Spurs, Man City et Man Utd sont acceptés.",
      "Empieza por los estadios que reconozcas y usa las pistas para separar los clubes de una misma ciudad. Se aceptan nombres como Spurs, Man City y Man Utd.",
      "Beginne mit bekannten Stadien. Nutze anschließend die Hinweise zu Städten mit mehreren Vereinen. Kürzel wie Spurs, Man City und Man Utd werden akzeptiert.",
    ),
    pitfall: l(
      "This is the 2026/27 roster, including promoted Coventry City, Hull City and Ipswich Town. The stadium clue uses the club’s home for this season, so Everton’s former ground Goodison Park is outside the list.",
      "L’effectif de 2026–2027 comprend les promus Coventry City, Hull City et Ipswich Town. L’indice retient le stade principal de la saison. Pour Everton, il s’agit de son stade actuel à Bramley-Moore Dock.",
      "La temporada 2026-2027 incluye a los ascendidos Coventry City, Hull City e Ipswich Town. La pista usa el estadio de esa temporada. En el caso del Everton se trata de su nueva sede en Bramley-Moore Dock.",
      "In der Saison 2026/27 sind die Aufsteiger Coventry City, Hull City und Ipswich Town dabei. Gesucht sind die Heimstadien dieser Saison. Everton trägt seine Spiele inzwischen am Bramley-Moore Dock aus.",
    ),
    sources: [
      { name: "Premier League · 2026/27 stadiums", url: "https://www.premierleague.com/en/news/4725666" },
      { name: "Premier League · 2026/27 fixtures", url: "https://www.premierleague.com/en/news/4675097/all-380-fixtures-for-2026-27-premier-league-season" },
    ],
  },
  "capitals-south-america": {
    method: l(
      "Start along the Andes, then move through the Atlantic coast and the north. You can enter cities in any order. Spelling without accents and common variants such as Santiago de Chile are accepted.",
      "Commence par les pays des Andes, puis passe à la côte atlantique et au nord du continent. Réponds dans l’ordre que tu veux. Les graphies sans accent et des variantes comme Santiago du Chili sont acceptées.",
      "Empieza por los Andes y recorre después la costa atlántica y el norte del continente. Responde en cualquier orden. Se aceptan grafías sin tildes y variantes habituales como Santiago de Chile.",
      "Beginne bei den Anden und gehe dann die Atlantikküste und den Norden durch. Die Reihenfolge ist frei. Namen ohne Akzente und Varianten wie Santiago de Chile werden akzeptiert.",
    ),
    pitfall: l(
      "The Bolivian constitution designates Sucre as the capital. La Paz is the seat of government. French Guiana is a French territory, outside the 12 sovereign states in this quiz.",
      "La Constitution bolivienne désigne Sucre comme capitale. La Paz est le siège du gouvernement. La Guyane française fait partie de la France, en dehors des 12 États souverains de ce quiz.",
      "La Constitución boliviana designa a Sucre como capital. La Paz es la sede del Gobierno. La Guayana Francesa forma parte de Francia y queda fuera de los 12 Estados soberanos del quiz.",
      "Laut bolivianischer Verfassung ist Sucre die Hauptstadt. La Paz ist der Regierungssitz. Französisch-Guayana gehört zu Frankreich und liegt außerhalb der 12 souveränen Staaten im Quiz.",
    ),
    sources: [
      un,
      { name: "UNdata · Country profiles", url: "https://data.un.org/" },
      { name: "Bolivia · Constitución, artículo 6", url: "https://www.senapi.gob.bo/normativas/constitucion-politica-del-estado/constitucion-politica-del-estado-plurinacional-de-bolivia" },
    ],
  },
  "capitals-africa": {
    method: l(
      "Enter cities in any order. If you get stuck, use the initial of the localised city name, leaving out a leading article. Common spellings and accents are accepted.",
      "Saisis les villes dans l’ordre que tu veux. Si tu bloques, utilise l’initiale du nom dans la langue du quiz, sans article. Les variantes courantes et les réponses sans accents sont acceptées.",
      "Escribe las ciudades en cualquier orden. Si te atascas, usa la inicial del nombre en el idioma del quiz, sin contar el artículo. Se aceptan variantes habituales y respuestas sin tildes.",
      "Gib Städte in beliebiger Reihenfolge ein. Falls du nicht weiterkommst, hilft der Anfangsbuchstabe des Namens in deiner Quizsprache, ohne Artikel. Gängige Schreibweisen und Eingaben ohne Akzente zählen.",
    ),
    pitfall: l(
      "For South Africa and Eswatini, the clue asks for the administrative capital. Benin and Tanzania use the official capital, and Burundi and Côte d’Ivoire use the political capital. Equatorial Guinea changed its official capital by decree in January 2026.",
      "Pour l’Afrique du Sud et l’Eswatini, cherche la capitale administrative. Le Bénin et la Tanzanie utilisent leur capitale officielle, le Burundi et la Côte d’Ivoire leur capitale politique. La Guinée équatoriale a changé de capitale officielle par décret en janvier 2026.",
      "Para Sudáfrica y Esuatini, se pide la capital administrativa. Benín y Tanzania usan la capital oficial, y Burundi y Costa de Marfil la capital política. Guinea Ecuatorial cambió de capital oficial por decreto en enero de 2026.",
      "Bei Südafrika und Eswatini ist die Verwaltungshauptstadt gesucht. Für Benin und Tansania gilt die offizielle Hauptstadt, für Burundi und Côte d’Ivoire die politische Hauptstadt. Äquatorialguinea hat seine offizielle Hauptstadt per Dekret im Januar 2026 geändert.",
    ),
    sources: [
      un,
      { name: "UN Statistics Division · World Statistics Pocketbook 2025", url: "https://unstats.un.org/UNSDWebsite/publications/pocketbook/world-stats-pocketbook-2025.pdf" },
      { name: "South African Government · Capitals", url: "https://www.gov.za/about-sa/south-africa-glance" },
      { name: "Guinea Ecuatorial · Decreto Ley 1/2026", url: "https://www.guineaecuatorialpress.com/index.php/noticias/decreto_ley_por_el_que_se_declara_la_ciudad_de_la_paz_djibloho_capital_de_la_republica_de_guinea_ecuatorial" },
    ],
  },
  "ligue-1-champions": {
    method: l(
      "Use the first title season to place a club in the right era, then use its total to narrow your choices. Common abbreviations such as PSG and OM work. Enter clubs in any order and review the teams you missed at the end.",
      "Repère l’époque grâce à la saison du premier titre, puis utilise le nombre de sacres pour départager les clubs. Les sigles courants comme PSG et OM fonctionnent. Réponds dans l’ordre que tu veux et retrouve tes oublis dans la correction.",
      "Sitúa al club en su época con la temporada de su primer título y distingue los posibles candidatos por su número de campeonatos. Se aceptan siglas como PSG y OM. Responde en cualquier orden y repasa los equipos que te falten al final.",
      "Ordne den Verein anhand seiner ersten Meistersaison zeitlich ein und grenze ihn über die Titelzahl ein. Gängige Kürzel wie PSG und OM zählen. Antworte in beliebiger Reihenfolge und prüfe fehlende Vereine in der Auflösung.",
    ),
    pitfall: l(
      "Olympique Lillois and Lille OSC are separate entries in the official record. The wartime championships and the unawarded 1992/93 season do not count. The official 2019/20 title counts.",
      "L’Olympique Lillois et le LOSC ont deux entrées distinctes au palmarès. Les championnats de guerre et la saison 1992/93 sans titre attribué sont exclus. Le titre officiel de 2019/20 compte.",
      "Olympique Lillois y Lille OSC figuran por separado en el palmarés. Quedan fuera los torneos de guerra y la temporada 1992/93, sin campeón. El título oficial de 2019/20 sí cuenta.",
      "Olympique Lillois und Lille OSC stehen getrennt in der Siegerliste. Kriegsmeisterschaften und die Saison 1992/93 ohne Titelvergabe zählen nicht. Der offizielle Titel von 2019/20 zählt.",
    ),
    sources: [
      { name: "LFP · Le palmarès des champions", url: "https://ligue1.com/fr/articles/l1_article_289-le-palmares-des-champions-de-ligue-1" },
      { name: "FFF · Palmarès Ligue 1", url: "https://www.fff.fr/475-palmares-ligue-1.html" },
    ],
  },
  "ballon-dor-winners": {
    method: l(
      "Start with clues that show several years. One player fills that entire row. Then work through the single awards by decade and check the names you missed in the correction.",
      "Commence par les indices qui regroupent plusieurs années. Un seul joueur remplit toute la ligne. Repasse ensuite les sacres isolés par décennie et retrouve les noms oubliés dans la correction.",
      "Empieza por las pistas que agrupan varios años. Un solo jugador completa toda esa fila. Luego repasa los premios individuales por décadas y consulta los nombres que te faltan al terminar.",
      "Beginne mit Hinweisen, die mehrere Jahre zeigen. Ein Spieler füllt die ganze Zeile. Gehe danach die Einzeltitel nach Jahrzehnten durch und prüfe fehlende Namen in der Auflösung.",
    ),
    pitfall: l(
      "The years are award editions. For the Portuguese winner, enter Cristiano or CR7. The name Ronaldo on its own refers to the Brazilian winner in this quiz.",
      "Les années indiquent les éditions du trophée. Pour le lauréat portugais, saisis Cristiano ou CR7. Dans ce quiz, Ronaldo seul désigne le lauréat brésilien.",
      "Los años indican las ediciones del premio. Para el ganador portugués, escribe Cristiano o CR7. En este quiz, Ronaldo a secas se refiere al ganador brasileño.",
      "Die Jahreszahlen bezeichnen die Preisvergaben. Für den portugiesischen Sieger gib Cristiano oder CR7 ein. Ronaldo allein steht in diesem Quiz für den brasilianischen Gewinner.",
    ),
    sources: [{ name: "Ballon d’Or · Palmarès", url: "https://ballondor.com/winners" }],
  },
  "euro-winners": {
    method: l(
      "Read each clue as the year and venue of a team’s first title. A final could take place abroad, so use the city to recall the match and enter the winning team.",
      "Chaque indice donne l’année et le lieu d’un premier sacre. La finale pouvait se jouer à l’étranger : sers-toi de la ville pour te rappeler le match, puis saisis la sélection gagnante.",
      "Cada pista da el año y la ciudad del primer título. La final podía jugarse en otro país: usa la ciudad para recordar el partido y escribe la selección ganadora.",
      "Jeder Hinweis nennt Jahr und Ort des ersten Titelgewinns. Ein Finale konnte im Ausland stattfinden. Erinnere dich anhand der Stadt an das Spiel und gib den Sieger ein.",
    ),
    pitfall: l(
      "The two former teams keep their names from the finals. The 1968 clue refers to the winning replay in Rome after the first final ended in a draw.",
      "Les deux anciennes sélections gardent le nom qu’elles portaient en finale. L’indice de 1968 renvoie au match rejoué à Rome après le nul de la première finale.",
      "Las dos antiguas selecciones conservan el nombre con el que jugaron la final. La pista de 1968 se refiere al desempate disputado en Roma tras el empate de la primera final.",
      "Die beiden ehemaligen Nationalteams behalten ihre damaligen Namen. Der Hinweis für 1968 bezieht sich auf das Wiederholungsspiel in Rom nach einem Unentschieden im ersten Finale.",
    ),
    sources: [{ name: "UEFA · EURO finals", url: "https://www.uefa.com/uefaeuro/history/news/0259-0e5e039dd8b6-ac24fc62a240-1000--all-the-euro-finals-scores-scorers-lineups-and-venues/" }],
  },
  "europe-map": {
    method: l("Locate coastlines, peninsulas and neighbouring countries before selecting. Use zoom and scroll to inspect small areas; selection alone does not spend your attempt. Confirm when you are ready, then use the corrected location to learn from a mistake.", "Repère les côtes, péninsules et pays voisins avant de sélectionner. Utilise le zoom et le déplacement pour les petites zones ; sélectionner seul ne consomme pas ta tentative. Confirme quand tu es prêt, puis mémorise la correction si tu te trompes.", "Localiza costas, penínsulas y países vecinos antes de seleccionar. Amplía y desplaza el mapa para las zonas pequeñas; seleccionar no consume el intento. Confirma cuando estés listo y aprovecha la corrección si te equivocas.", "Orientiere dich an Küsten, Halbinseln und Nachbarländern. Nutze Zoom und Verschieben für kleine Flächen; die Auswahl allein verbraucht keinen Versuch. Bestätige erst, wenn du bereit bist, und lerne bei Fehlern aus der gezeigten Auflösung."),
    pitfall: l("This is the same 44-country UN M49 scope as our Europe naming quiz. Grey context and disputed areas are not answer targets. Markers for small states are deliberately enlarged; Russia is shown only within the map's cropped extent. Natural Earth supplies simplified boundaries, not live political-control data.", "Le périmètre reprend les 44 pays M49 du quiz de mémoire. Les zones grises de contexte ou disputées ne sont pas des réponses. Les repères des petits États sont volontairement agrandis ; seule la partie de la Russie dans le cadrage est visible. Natural Earth fournit des frontières simplifiées, pas un suivi politique en temps réel.", "Se usan los mismos 44 países M49 que en el quiz de memoria. Las zonas grises de contexto o disputadas no son respuestas. Los marcadores de los Estados pequeños están ampliados y Rusia solo aparece dentro del encuadre. Natural Earth aporta límites simplificados, no información política en tiempo real.", "Es gilt dieselbe M49-Auswahl mit 44 Ländern wie im Länderquiz. Graue Kontext- und Streitgebiete sind keine Antwortziele. Kleinstaaten haben vergrößerte Marker; Russland erscheint nur im Kartenausschnitt. Natural Earth liefert vereinfachte Grenzen, keine aktuellen politischen Kontrolldaten."), sources: [un, { name: "Natural Earth · Map data", url: "https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/" }],
  },
  "countries-world": {
    method: l("Use six mental passes: Europe, Africa, Asia, North America including Central America and the Caribbean, South America, then Oceania. Finish each area before moving on. A blank counter is a memory task, not a request to identify a country on a map.", "Fais six passages mentaux : Europe, Afrique, Asie, Amérique du Nord avec Amérique centrale et Caraïbes, Amérique du Sud, puis Océanie. Termine une zone avant de passer à la suivante. Il s’agit de retrouver une liste de mémoire, pas de placer un pays sur une carte.", "Haz seis recorridos mentales: Europa, África, Asia, Norteamérica con Centroamérica y el Caribe, Sudamérica y Oceanía. Termina una zona antes de pasar a la siguiente. El objetivo es recordar una lista, no situar países en un mapa.", "Gehe sechs Gebiete nacheinander durch: Europa, Afrika, Asien, Nordamerika mit Mittelamerika und Karibik, Südamerika und Ozeanien. Bleibe zunächst in einer Region. Gesucht ist eine Liste aus dem Gedächtnis, keine Zuordnung auf einer Karte."),
    pitfall: l("Why 195? This quiz uses 193 UN members plus the two non-member observer states. M49 supplies regional groupings, not a universal political definition of a country. Other quizzes can use different totals; read their rules before comparing scores.", "Pourquoi 195 ? Le quiz retient les 193 membres de l’ONU et les deux États observateurs non membres. M49 sert au regroupement régional, pas à une définition politique universelle du pays. D’autres quiz peuvent retenir un total différent : compare d’abord les périmètres.", "¿Por qué 195? Este quiz incluye 193 miembros de la ONU y los dos Estados observadores no miembros. M49 aporta la clasificación regional, no una definición política universal de país. Otros quizzes pueden tener totales distintos: compara primero sus criterios.", "Warum 195? Dieser Quiz zählt 193 UN-Mitglieder und die zwei Nichtmitgliedstaaten mit Beobachterstatus. M49 liefert regionale Gruppen, keine allgemeingültige politische Länderdefinition. Andere Quiz können anders zählen; vergleiche zuerst die Regeln."), sources: [un],
  },
  "countries-europe": {
    method: l("Work through northern, western, southern and eastern Europe, then check the small states you may have skipped. After this recall exercise, try European capitals to practise the relationship between a country and its capital.", "Parcours l’Europe du Nord, de l’Ouest, du Sud et de l’Est, puis cherche les petits États oubliés. Après cette liste de mémoire, essaie les capitales européennes pour travailler l’association entre pays et capitale.", "Recorre Europa septentrional, occidental, meridional y oriental y revisa los pequeños Estados olvidados. Después prueba las capitales europeas para practicar la relación entre país y capital.", "Gehe Nord-, West-, Süd- und Osteuropa durch und prüfe danach die Kleinstaaten. Übe anschließend europäische Hauptstädte, um Länder und Hauptstädte miteinander zu verbinden."),
    pitfall: l("Europe is not the European Union. This list follows the stated UN M49 convention; a transcontinental country is not counted in two regions. The EU quiz is a separate exercise with a different membership rule and total.", "L’Europe n’est pas l’Union européenne. Cette liste suit la convention M49 indiquée ; un pays transcontinental n’est pas compté dans deux régions. Le quiz de l’UE est un autre exercice, avec un critère d’appartenance et un total différents.", "Europa no es la Unión Europea. Esta lista sigue la convención M49 indicada; un país transcontinental no cuenta en dos regiones. El quiz de la UE tiene otro criterio de pertenencia y otro total.", "Europa ist nicht die Europäische Union. Diese Liste folgt der genannten M49-Einteilung; transkontinentale Länder werden nicht doppelt gezählt. Der EU-Quiz folgt einer anderen Mitgliedschaftsregel und hat eine andere Gesamtzahl."), sources: [un, eu],
  },
  "eu-members": {
    method: l("Think geographically in neighbouring groups, then review the accession periods you remember. You are naming member countries, not capitals. Compare your missed answers after the round instead of restarting each time one name escapes you.", "Pense par groupes de pays voisins, puis repasse les vagues d’adhésion que tu connais. On cherche les États membres, pas leurs capitales. Consulte les oublis après la partie plutôt que de recommencer dès qu’un nom t’échappe.", "Piensa en grupos de países vecinos y repasa las etapas de ampliación que recuerdes. Se buscan Estados miembros, no capitales. Revisa los olvidos al terminar en vez de reiniciar cuando te falte un nombre.", "Denke in Gruppen benachbarter Länder und gehe bekannte Beitrittsphasen durch. Gesucht sind Mitgliedstaaten, keine Hauptstädte. Prüfe fehlende Antworten am Ende, statt bei jeder Lücke neu zu starten."),
    pitfall: l("EU membership, the euro area and Schengen are three different lists. A country does not qualify just because it is in Europe, uses the euro or has open borders. This exercise uses the 27-member list fixed in the quiz dataset.", "Union européenne, zone euro et espace Schengen sont trois listes différentes. Être en Europe, utiliser l’euro ou avoir des frontières ouvertes ne suffit pas. Cet exercice utilise la liste de 27 membres figée dans les données du quiz.", "Unión Europea, zona euro y espacio Schengen son tres listas distintas. Estar en Europa, usar el euro o tener fronteras abiertas no basta. El ejercicio usa la lista de 27 miembros fijada en sus datos.", "EU, Eurozone und Schengenraum sind drei unterschiedliche Listen. Europa, Euro oder offene Grenzen allein reichen nicht aus. Gesucht ist die im Datensatz festgehaltene Liste der 27 EU-Mitgliedstaaten."), sources: [eu],
  },
  "us-state-capitals": {
    method: l("Use the state names as prompts rather than trying to remember fifty cities without context. Answer the pairs you know first, then return to the gaps. Practising the US states quiz first can make the full set easier to organise in your head.", "Appuie-toi sur les noms des États au lieu de chercher cinquante villes sans contexte. Réponds aux associations que tu connais, puis reviens sur les trous. Faire d’abord le quiz des États aide à organiser la liste mentalement.", "Usa los nombres de los estados como pistas en vez de recordar cincuenta ciudades sin contexto. Responde primero las parejas conocidas y vuelve a los huecos. Practicar antes los estados ayuda a organizar la lista.", "Nutze die Bundesstaaten als Hinweise, statt fünfzig Städte ohne Zusammenhang aufzuzählen. Löse zuerst bekannte Paare und kehre dann zu den Lücken zurück. Der Bundesstaaten-Quiz hilft, die Liste gedanklich zu ordnen."),
    pitfall: l("A state capital is the seat of that state's government, not necessarily its largest or best-known city. The federal capital and territories are outside this fifty-state exercise. You may answer the prompts in any order.", "La capitale d’un État est le siège de son gouvernement, pas forcément sa ville la plus peuplée ou la plus connue. Capitale fédérale et territoires ne sont pas des États supplémentaires. Tu peux répondre aux indices dans l’ordre que tu veux.", "La capital estatal es la sede de su gobierno, no necesariamente la ciudad más grande o famosa. La capital federal y los territorios no añaden estados a esta lista de cincuenta. Puedes responder en cualquier orden.", "Die Hauptstadt ist der Regierungssitz eines Bundesstaates, nicht unbedingt seine größte oder bekannteste Stadt. Bundeshauptstadt und Territorien gehören nicht zu den fünfzig Bundesstaaten. Du darfst in beliebiger Reihenfolge antworten."), sources: [{ name: "U.S. GPO · States, capitals, and counties", url: "https://www.govinfo.gov/content/pkg/GPO-STYLEMANUAL-2016/pdf/GPO-STYLEMANUAL-2016-20.pdf" }],
  },
  "german-states": {
    method: l("Move from north to south and keep a separate mental check for the city-states. German names and the accepted translations work; when a keyboard has no umlaut, use the ae, oe or ue spelling.", "Avance du nord vers le sud et garde un passage pour les villes-États. Les noms allemands et les traductions acceptées fonctionnent ; si le clavier n’a pas de tréma, les graphies ae, oe ou ue sont utilisables.", "Avanza de norte a sur y reserva un repaso para las ciudades-estado. Funcionan los nombres alemanes y las traducciones aceptadas; si no tienes diéresis en el teclado, usa ae, oe o ue.", "Gehe von Norden nach Süden und denke zusätzlich an die Stadtstaaten. Deutsche Namen und unterstützte Übersetzungen gelten; ohne Umlauttasten kannst du ae, oe oder ue schreiben."),
    pitfall: l("This is the modern sixteen-state structure. Historical kingdoms, districts and cities that are not themselves states do not add answers. Recalling the states is different from naming their capitals.", "On cherche le découpage actuel en seize Länder. Anciens royaumes, districts et villes qui ne sont pas elles-mêmes des Länder n’ajoutent pas de réponses. Nommer les Länder n’est pas nommer leurs capitales.", "Se usa la estructura actual de dieciséis estados. Los reinos históricos, distritos y ciudades que no sean estados no añaden respuestas. Nombrar estados no es nombrar sus capitales.", "Gesucht sind die heutigen sechzehn Bundesländer. Frühere Königreiche, Regierungsbezirke und Städte ohne eigenen Landesstatus zählen nicht zusätzlich. Bundesländer aufzuzählen ist eine andere Aufgabe als ihre Hauptstädte zu nennen."), sources: [{ name: "Bundesrat · Länder", url: "https://www.bundesrat.de/DE/bundesrat/laender/laender-node.html" }],
  },
  "french-regions": {
    method: l("Recall the metropolitan regions in neighbouring groups, then make a separate pass for overseas regions. This two-step approach helps avoid finishing with only the thirteen metropolitan answers.", "Retrouve les régions métropolitaines par groupes voisins, puis fais un passage distinct pour l’outre-mer. Cette méthode évite de s’arrêter aux treize réponses métropolitaines en oubliant les cinq autres.", "Recuerda las regiones metropolitanas por grupos vecinos y dedica otro recorrido a las de ultramar. Así evitas quedarte solo con las trece respuestas metropolitanas.", "Gehe benachbarte Regionen im europäischen Teil Frankreichs durch und denke danach gesondert an die Überseeregionen. So bleibt es nicht bei den dreizehn metropolitanen Antworten."),
    pitfall: l("The quiz follows INSEE's eighteen-region statistical scope, not the older regional map or a list of departments. Some overseas territories have special legal arrangements; the statistical scope is what determines the answers here.", "Le quiz suit le champ statistique de l’Insee à dix-huit régions, pas l’ancienne carte régionale ni la liste des départements. Certains territoires ultramarins ont un statut juridique particulier ; ici, c’est le périmètre statistique annoncé qui détermine la liste.", "El quiz sigue el ámbito estadístico de dieciocho regiones del INSEE, no el mapa regional antiguo ni los departamentos. Algunos territorios de ultramar tienen regímenes jurídicos especiales; aquí manda el criterio estadístico indicado.", "Der Quiz folgt dem statistischen Umfang von INSEE mit achtzehn Regionen, nicht der früheren Regionalkarte oder den Départements. Besondere Rechtsformen einiger Überseegebiete ändern diesen hier genannten statistischen Umfang nicht."), sources: [{ name: "Insee · France", url: "https://www.insee.fr/fr/metadonnees/definition/c1696" }],
  },
  "flags": {
    method: l("Look at layout before colours: horizontal or vertical stripes, a cross, a symbol or a coat of arms. Then use small differences in arrangement to narrow the country. The expected answer is the country's name, not the flag's colours.", "Observe la disposition avant les couleurs : bandes horizontales ou verticales, croix, symbole ou armoiries. Les petits détails d’organisation aident à distinguer des drapeaux proches. On attend le pays, pas la description des couleurs.", "Observa primero la disposición: franjas horizontales o verticales, cruz, símbolo o escudo. Los detalles de organización ayudan a distinguir banderas parecidas. Responde el país, no sus colores.", "Achte zuerst auf die Anordnung: waagerechte oder senkrechte Streifen, Kreuz, Symbol oder Wappen. Kleine Unterschiede helfen bei ähnlichen Flaggen. Gesucht ist das Land, keine Beschreibung der Farben."),
    pitfall: l("This is a fixed selection of fifteen flags, not an exhaustive world-flags test. Flag emoji rendering can vary between devices; a system that displays letter codes instead of flag pictures may make the visual clue less useful.", "C’est une sélection fixe de quinze drapeaux, pas la liste exhaustive du monde. L’affichage des émojis de drapeaux dépend de l’appareil : un système qui montre des codes de lettres à leur place peut rendre l’indice moins lisible.", "Es una selección fija de quince banderas, no una prueba exhaustiva mundial. Los emojis pueden verse distintos según el dispositivo; si aparecen códigos de letras en vez de imágenes, la pista visual resulta menos útil.", "Dies ist eine feste Auswahl von fünfzehn Flaggen, kein vollständiger Weltflaggentest. Flaggen-Emoji unterscheiden sich je nach Gerät; zeigt das System Buchstabencodes statt Bildern, ist der visuelle Hinweis weniger hilfreich."), sources: [{ name: "Unicode · Emoji flags", url: "https://unicode.org/reports/tr51/#Flags" }],
  },
  "champions-league-winners": {
    method: l("The year beside each slot is the club's first title, not every year it won. Move through eras, then think through the major European leagues. A club with many trophies still fills just one slot.", "L’année donnée correspond au premier titre du club, pas à chaque saison gagnée. Parcours les époques, puis repasse les grands championnats européens. Un club très titré ne remplit qu’une seule case.", "El año de cada pista es el primer título del club, no todas sus temporadas ganadoras. Recorre las épocas y después las grandes ligas europeas. Un club con muchos títulos ocupa una sola casilla.", "Die Jahreszahl nennt den ersten Titel eines Vereins, nicht alle Siegessaisons. Gehe die Epochen und anschließend die großen europäischen Ligen durch. Auch ein Rekordsieger füllt nur ein Feld."),
    pitfall: l("The European Cup and UEFA Champions League form one competition history for this quiz. Finalists without a title and winners of other European competitions do not qualify. The fixed coverage ends in 2026; later winners will require a separately versioned dataset.", "Coupe des clubs champions et Ligue des champions forment ici un même palmarès. Un finaliste sans titre ou un vainqueur d’une autre coupe européenne ne compte pas. La couverture est figée à 2026 ; un vainqueur ultérieur nécessitera une nouvelle version des données.", "Copa de Europa y Champions League forman una misma historia en este quiz. Los finalistas sin título y campeones de otras competiciones no cuentan. La cobertura termina en 2026; futuros campeones necesitarán otra versión de los datos.", "Europapokal der Landesmeister und Champions League bilden hier eine gemeinsame Titelgeschichte. Finalisten ohne Sieg und Gewinner anderer Europapokale zählen nicht. Der Datensatz endet 2026; spätere neue Sieger benötigen eine eigene Version."), sources: [uefa],
  },
  "football-stadiums": {
    method: l("Read the ground name and recall its historically associated home club. Work through leagues when you are stuck, rather than guessing whichever team currently uses an arena with a similar sponsor name.", "Lis le nom de l’enceinte et cherche le club qui lui est historiquement associé. Si tu bloques, repasse les championnats plutôt que de choisir le locataire actuel d’un stade au nom commercial ressemblant.", "Lee el nombre del estadio y recuerda el club históricamente asociado. Si te atascas, repasa ligas en vez de elegir al ocupante actual de un estadio con un patrocinador parecido.", "Lies den Stadionnamen und denke an den historisch damit verbundenen Heimverein. Gehe bei Lücken die Ligen durch, statt den heutigen Nutzer einer ähnlich benannten Arena zu raten."),
    pitfall: l("Clubs move, grounds are shared and sponsor names change. This exercise deliberately uses historical associations, including grounds that a club has left. It is not a live stadium-tenancy directory, and the answer is always a club rather than a city.", "Les clubs déménagent, partagent des enceintes et changent de sponsor. L’exercice utilise volontairement des associations historiques, y compris des stades quittés depuis. Ce n’est pas un annuaire des locataires actuels ; la réponse attendue reste un club, pas une ville.", "Los clubes se mudan, comparten estadios y cambian de patrocinador. Se usan asociaciones históricas, incluso estadios ya abandonados por el club. No es un directorio de ocupantes actuales; la respuesta es un club, no una ciudad.", "Vereine ziehen um, teilen Stadien und wechseln Sponsoren. Dieser Quiz nutzt bewusst historische Zuordnungen, auch bei inzwischen verlassenen Spielstätten. Gesucht ist ein Verein, keine Stadt und kein aktuelles Mietverzeichnis."), sources: [{ name: "UEFA · Clubs", url: "https://www.uefa.com/uefachampionsleague/clubs/" }],
  },
  "football-national-teams": {
    method: l("Use the named player's senior international career as the clue. Club football can point you towards the wrong country, so separate the shirt worn in internationals from the league in which the player became famous.", "Pars de la carrière internationale senior du joueur cité. Son club peut te faire penser au mauvais pays : distingue le maillot porté en sélection du championnat dans lequel il s’est fait connaître.", "Piensa en la carrera internacional absoluta del jugador. Su club puede llevarte al país equivocado: separa la camiseta de la selección de la liga en la que se hizo famoso.", "Denke an die A-Länderspiele des genannten Spielers. Der Verein kann ins falsche Land führen: Trenne das Nationaltrikot von der Liga, in der der Spieler bekannt wurde."),
    pitfall: l("A national football association is not always the same unit as a sovereign state. Birthplace, ancestry and youth-team appearances are not the rule here: the clue refers to the senior national team represented by that legend.", "Une fédération de football ne correspond pas toujours à un État souverain. Le lieu de naissance, les origines ou une sélection de jeunes ne sont pas le critère : l’indice renvoie à l’équipe nationale senior représentée par la légende.", "Una federación de fútbol no siempre equivale a un Estado soberano. No cuentan el lugar de nacimiento, la ascendencia ni las selecciones juveniles: se busca la selección absoluta representada por la leyenda.", "Ein Fußballverband entspricht nicht immer einem souveränen Staat. Geburtsort, Herkunft und Jugendnationalteams sind hier nicht entscheidend: Der Hinweis meint die A-Nationalmannschaft der genannten Legende."), sources: [{ name: "FIFA · Member associations", url: "https://inside.fifa.com/associations" }],
  },
  "world-cup": {
    method: l("Think through tournament eras and remember each winning nation only once. The total is eight distinct champions, not the number of tournaments. You can type your answers in any order.", "Repasse les grandes périodes du tournoi et ne compte chaque pays champion qu’une fois. Le total de huit correspond aux sélections distinctes, pas au nombre d’éditions. L’ordre des réponses est libre.", "Recorre las épocas del torneo y cuenta cada país campeón una sola vez. El total de ocho se refiere a selecciones distintas, no a ediciones. Puedes responder en cualquier orden.", "Gehe die Turniergeschichte nach Epochen durch und zähle jede Siegernation nur einmal. Acht meint verschiedene Weltmeister, nicht die Zahl der Turniere. Die Reihenfolge deiner Antworten ist frei."),
    pitfall: l("The scope is the men's tournament from 1930 through 2022 inclusive, not a live list through the present day. West Germany and Germany form one answer. Women's tournaments and runners-up are outside this quiz.", "Le périmètre est le tournoi masculin de 1930 à 2022 inclus, pas une liste mise à jour jusqu’à aujourd’hui. Allemagne de l’Ouest et Allemagne forment une seule réponse. Tournoi féminin et finalistes ne sont pas inclus.", "Se incluye el torneo masculino de 1930 a 2022, no una lista actualizada hasta hoy. Alemania Occidental y Alemania cuentan como una respuesta. No se incluyen el torneo femenino ni los subcampeones.", "Der Umfang ist das Männerturnier von 1930 bis einschließlich 2022, keine laufend aktuelle Siegerliste. Westdeutschland und Deutschland zählen gemeinsam. Frauenturniere und Finalverlierer gehören nicht dazu."), sources: [{ name: "FIFA · World Cup archive", url: "https://www.fifa.com/tournaments/mens/worldcup" }],
  },
};

export const quizEditorialLabels = {
  method: l("A method for this quiz", "Une méthode pour ce quiz", "Un método para este quiz", "Eine Methode für dieses Quiz"),
  pitfall: l("What counts — and what does not", "Ce qui compte, et ce qui ne compte pas", "Qué cuenta y qué no", "Was zählt und was nicht"),
  sources: l("Scope and references", "Périmètre et références", "Criterios y referencias", "Umfang und Quellen"),
};

import { languages as l, type Localized } from "../../knowledge-catalog";

function club(city: string | Localized, ground: string, name: string, aliases: string[]) {
  const place = typeof city === "string" ? l(city,city,city,city) : city;
  return {
    prompt: l(`${place.en} · ${ground}`, `${place.fr} · ${ground}`, `${place.es} · ${ground}`, `${place.de} · ${ground}`),
    answer: l(name,name,name,name),
    aliases,
  };
}

// Frozen set of the 18 Bundesliga home grounds for the 2026/27 season.
export const bundesligaClubs = [
  club("Augsburg", "WWK Arena", "FC Augsburg", ["Augsburg", "FCA"]),
  club(l("Berlin","Berlin","Berlín","Berlin"), "An der Alten Försterei", "1. FC Union Berlin", ["Union Berlin", "FC Union Berlin", "Union"]),
  club(l("Bremen","Brême","Bremen","Bremen"), "Weserstadion", "SV Werder Bremen", ["Werder", "Werder Bremen"]),
  club("Dortmund", "Signal Iduna Park", "Borussia Dortmund", ["Dortmund", "BVB", "BVB 09", "Borussia Dortmund 09"]),
  club("Spiesen-Elversberg", "URSAPHARM-Arena", "SV Elversberg", ["Elversberg", "SVE", "SV 07 Elversberg"]),
  club(l("Frankfurt am Main","Francfort-sur-le-Main","Fráncfort del Meno","Frankfurt am Main"), "Deutsche Bank Park", "Eintracht Frankfurt", ["Frankfurt", "Eintracht Francfort", "Eintracht", "SGE"]),
  club(l("Freiburg im Breisgau","Fribourg-en-Brisgau","Friburgo de Brisgovia","Freiburg im Breisgau"), "Europa-Park Stadion", "SC Freiburg", ["Freiburg", "Sport-Club Freiburg", "SC Fribourg", "Friburgo"]),
  club(l("Hamburg","Hambourg","Hamburgo","Hamburg"), "Volksparkstadion", "Hamburger SV", ["HSV", "Hamburg", "SV Hambourg", "Hamburgo"]),
  club("Sinsheim", "SNP Arena", "TSG Hoffenheim", ["Hoffenheim", "TSG 1899 Hoffenheim", "1899 Hoffenheim"]),
  club(l("Cologne","Cologne","Colonia","Köln"), "RheinEnergieSTADION", "1. FC Köln", ["FC Köln", "FC Koeln", "Köln", "Koeln", "Cologne", "FC Cologne", "FC Colonia", "Colonia"]),
  club("Leipzig", "Red Bull Arena", "RB Leipzig", ["Leipzig", "RasenBallsport Leipzig", "Red Bull Leipzig"]),
  club("Leverkusen", "BayArena", "Bayer 04 Leverkusen", ["Bayer Leverkusen", "Bayer 04", "Leverkusen"]),
  club(l("Mainz","Mayence","Maguncia","Mainz"), "MEWA Arena", "1. FSV Mainz 05", ["Mainz", "Mainz 05", "FSV Mainz", "FSV Mainz 05", "Mayence", "Maguncia"]),
  club("Mönchengladbach", "ista-Borussia-Park", "Borussia Mönchengladbach", ["Mönchengladbach", "Moenchengladbach", "Gladbach", "Borussia Gladbach", "Borussia Moenchengladbach"]),
  club(l("Munich","Munich","Múnich","München"), "Allianz Arena", "FC Bayern München", ["Bayern", "Bayern Munich", "Bayern München", "Bayern Muenchen", "FC Bayern", "FC Bayern Munich"]),
  club("Paderborn", "Home Deluxe Arena", "SC Paderborn 07", ["SC Paderborn", "Paderborn", "Paderborn 07", "SCP"]),
  club("Gelsenkirchen", "VELTINS-Arena", "FC Schalke 04", ["Schalke", "Schalke 04", "S04"]),
  club("Stuttgart", "MHPArena", "VfB Stuttgart", ["Stuttgart", "VfB"]),
];

const capital = (prompt: Localized, answer: string | Localized, aliases: string[] = []) => ({
  prompt,
  answer: typeof answer === "string" ? l(answer,answer,answer,answer) : answer,
  aliases,
});

// UN M49 South-eastern Asia. National capitals at the December 2026 editorial cutoff.
export const southeastAsianCapitals = [
  capital(l("Brunei","Brunei","Brunéi","Brunei"), "Bandar Seri Begawan", ["Bandar Sri Begawan", "BSB"]),
  capital(l("Cambodia","Cambodge","Camboya","Kambodscha"), "Phnom Penh", ["Phnompenh", "Pnom Penh"]),
  capital(l("Indonesia (2026)","Indonésie (2026)","Indonesia (2026)","Indonesien (2026)"), l("Jakarta","Jakarta","Yakarta","Jakarta"), ["Djakarta"]),
  capital(l("Laos","Laos","Laos","Laos"), "Vientiane", ["Viang Chan", "Vieng Chan"]),
  capital(l("Malaysia (national capital)","Malaisie (capitale nationale)","Malasia (capital nacional)","Malaysia (Hauptstadt des Landes)"), "Kuala Lumpur"),
  capital(l("Myanmar","Myanmar (Birmanie)","Myanmar (Birmania)","Myanmar"), "Nay Pyi Taw", ["Naypyidaw", "Naypyitaw", "Nay Pyi Daw", "Ne Pyi Daw"]),
  capital(l("Philippines","Philippines","Filipinas","Philippinen"), l("Manila","Manille","Manila","Manila"), ["City of Manila", "Maynila"]),
  capital(l("Singapore","Singapour","Singapur","Singapur"), l("Singapore","Singapour","Singapur","Singapur"), ["Singapore City"]),
  capital(l("Thailand","Thaïlande","Tailandia","Thailand"), "Bangkok", ["Krung Thep", "Krung Thep Maha Nakhon", "กรุงเทพมหานคร"]),
  capital(l("Timor-Leste","Timor oriental","Timor Oriental","Osttimor"), l("Dili","Dili","Dili","Dili"), ["Díli", "City of Dili"]),
  capital(l("Vietnam","Viêt Nam","Vietnam","Vietnam"), l("Hanoi","Hanoï","Hanói","Hanoi"), ["Hà Nội"]),
];

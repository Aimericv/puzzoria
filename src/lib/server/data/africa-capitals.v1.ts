import { languages as l } from "../../knowledge-catalog";
import type { Localized } from "../../knowledge-catalog";
import type { Locale } from "../../types";
import expandedContents from "./quiz-expansion.v1.json" with { type: "json" };

const africanCountryNames = new Map(expandedContents["countries-africa"].map(({ answer }) => [answer.en, answer]));
const administrative = l("administrative capital", "capitale administrative", "capital administrativa", "Verwaltungshauptstadt");
const political = l("political capital", "capitale politique", "capital política", "politische Hauptstadt");
const official = l("official capital", "capitale officielle", "capital oficial", "offizielle Hauptstadt");

function capital(country: string, city: string | Localized, aliases: string[] = [], role?: Localized) {
  const name = africanCountryNames.get(country);
  if (!name) throw new Error(`Unknown country in the Africa capitals deck: ${country}`);
  const answer = typeof city === "string" ? l(city, city, city, city) : city;
  const clue = (locale: Locale) => {
    const initial = answer[locale].replace(/^(Le |El )/, "")[0];
    return role ? `${name[locale]} (${role[locale]}) · ${initial}` : `${name[locale]} · ${initial}`;
  };
  return { prompt: l(clue("en"), clue("fr"), clue("es"), clue("de")), answer, aliases: [...Object.values(answer), ...aliases] };
}

// Frozen v1: 54 UN member states in Africa and the 2026 capital conventions in quiz-editorial.ts.
export const africaCapitals = [
  capital("Algeria", l("Algiers", "Alger", "Argel", "Algier")),
  capital("Angola", "Luanda"),
  capital("Benin", "Porto-Novo", [], official),
  capital("Botswana", "Gaborone"),
  capital("Burkina Faso", l("Ouagadougou", "Ouagadougou", "Uagadugú", "Ouagadougou")),
  capital("Burundi", "Gitega", [], political),
  capital("Cape Verde", "Praia"),
  capital("Cameroon", l("Yaoundé", "Yaoundé", "Yaundé", "Jaunde")),
  capital("Central African Republic", "Bangui"),
  capital("Chad", l("N’Djamena", "N’Djaména", "Yamena", "N’Djamena")),
  capital("Comoros", "Moroni"),
  capital("Republic of the Congo", "Brazzaville"),
  capital("Democratic Republic of the Congo", "Kinshasa", ["Kinsasa"]),
  capital("Côte d’Ivoire", l("Yamoussoukro", "Yamoussoukro", "Yamusukro", "Yamoussoukro"), [], political),
  capital("Djibouti", l("Djibouti", "Djibouti", "Yibuti", "Dschibuti"), ["Djibouti City", "Ville de Djibouti", "Ciudad de Yibuti", "Dschibuti-Stadt"]),
  capital("Egypt", l("Cairo", "Le Caire", "El Cairo", "Kairo"), ["Caire"]),
  capital("Equatorial Guinea", "Ciudad de la Paz", [], official),
  capital("Eritrea", "Asmara"),
  capital("Eswatini", "Mbabane", [], administrative),
  capital("Ethiopia", l("Addis Ababa", "Addis-Abeba", "Adís Abeba", "Addis Abeba"), ["Addis Ababa City"]),
  capital("Gabon", "Libreville"),
  capital("Gambia", "Banjul"),
  capital("Ghana", l("Accra", "Accra", "Acra", "Accra")),
  capital("Guinea", l("Conakry", "Conakry", "Conakri", "Conakry")),
  capital("Guinea-Bissau", l("Bissau", "Bissau", "Bisáu", "Bissau")),
  capital("Kenya", "Nairobi"),
  capital("Lesotho", "Maseru"),
  capital("Liberia", "Monrovia"),
  capital("Libya", l("Tripoli", "Tripoli", "Trípoli", "Tripolis")),
  capital("Madagascar", "Antananarivo", ["Tananarive"]),
  capital("Malawi", "Lilongwe"),
  capital("Mali", "Bamako"),
  capital("Mauritania", l("Nouakchott", "Nouakchott", "Nuakchot", "Nouakchott")),
  capital("Mauritius", "Port Louis"),
  capital("Morocco", "Rabat"),
  capital("Mozambique", "Maputo"),
  capital("Namibia", "Windhoek"),
  capital("Niger", "Niamey"),
  capital("Nigeria", l("Abuja", "Abuja", "Abuya", "Abuja")),
  capital("Rwanda", "Kigali"),
  capital("São Tomé & Príncipe", l("São Tomé", "São Tomé", "Santo Tomé", "São Tomé")),
  capital("Senegal", "Dakar"),
  capital("Seychelles", "Victoria"),
  capital("Sierra Leone", "Freetown"),
  capital("Somalia", l("Mogadishu", "Mogadiscio", "Mogadiscio", "Mogadischu"), ["Muqdisho"]),
  capital("South Africa", "Pretoria", [], administrative),
  capital("South Sudan", l("Juba", "Djouba", "Yuba", "Juba")),
  capital("Sudan", l("Khartoum", "Khartoum", "Jartum", "Khartum"), [], official),
  capital("Tanzania", "Dodoma", [], official),
  capital("Togo", "Lomé"),
  capital("Tunisia", l("Tunis", "Tunis", "Túnez", "Tunis")),
  capital("Uganda", "Kampala"),
  capital("Zambia", "Lusaka"),
  capital("Zimbabwe", "Harare"),
];

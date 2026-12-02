import Image from "next/image";
import { languages as l, type Localized } from "@/lib/knowledge-catalog";
import type { Locale } from "@/lib/types";

const description: Record<string, Localized> = {
  "01": l("White and blue stripes, with a sun in the upper left", "Bandes blanches et bleues, avec un soleil en haut à gauche", "Franjas blancas y azules, con un sol arriba a la izquierda", "Weiße und blaue Streifen mit einer Sonne oben links"),
  "02": l("Yellow covers the upper half, above plain blue and red bands", "Le jaune occupe la moitié supérieure, au-dessus du bleu et du rouge unis", "El amarillo ocupa la mitad superior, sobre el azul y el rojo lisos", "Gelbe obere Hälfte über blauen und roten Streifen ohne Zeichen"),
  "03": l("Horizontal red, white and blue stripes with a round seal in the middle", "Bandes horizontales rouge, blanche et bleue avec un sceau rond au milieu", "Franjas horizontales roja, blanca y azul con un sello circular en el centro", "Waagerechte rote, weiße und blaue Streifen mit rundem Wappen in der Mitte"),
  "04": l("Yellow diamond with a blue starry globe on green", "Losange jaune et globe bleu étoilé sur fond vert", "Rombo amarillo y globo azul con estrellas sobre verde", "Gelbe Raute und blaue Sternenkugel auf grünem Grund"),
  "05": l("Broad yellow band over blue and red, with a coat of arms in the centre", "Large bande jaune sur bleu et rouge, avec des armoiries au centre", "Franja amarilla ancha sobre azul y rojo, con escudo en el centro", "Breiter gelber Streifen über Blau und Rot mit Wappen in der Mitte"),
  "06": l("Green and white bands around a red centre with a yellow star", "Bandes vertes et blanches autour d’une bande rouge à étoile jaune", "Franjas verdes y blancas alrededor de una franja roja con estrella amarilla", "Grüne und weiße Streifen um eine rote Mitte mit gelbem Stern"),
  "07": l("White over red, with a single white star in a blue square", "Du blanc sur du rouge et une étoile blanche dans un carré bleu", "Blanco sobre rojo, con una estrella blanca en un cuadrado azul", "Weiß über Rot, mit einem weißen Stern im blauen Quadrat"),
  "08": l("Horizontal red, yellow and green stripes", "Bandes horizontales rouge, jaune et verte", "Franjas horizontales roja, amarilla y verde", "Waagerechte rote, gelbe und grüne Streifen"),
  "09": l("Yellow, blue and red stripes with eight white stars in an arc", "Bandes jaune, bleue et rouge avec huit étoiles blanches en arc", "Franjas amarilla, azul y roja con ocho estrellas blancas en arco", "Gelbe, blaue und rote Streifen mit acht weißen Sternen im Bogen"),
  "10": l("Red and yellow arrowheads pointing right on green", "Pointes de flèche rouge et jaune tournées vers la droite sur fond vert", "Puntas de flecha roja y amarilla hacia la derecha sobre verde", "Rote und gelbe Pfeilspitzen nach rechts auf grünem Grund"),
  "11": l("Three vertical bands: red, white, red", "Trois bandes verticales : rouge, blanc, rouge", "Tres franjas verticales: rojo, blanco y rojo", "Drei senkrechte Streifen: Rot, Weiß, Rot"),
  "12": l("A sun in the centre, with a white band between two light blue bands", "Soleil au centre d’une bande blanche entre deux bandes bleu ciel", "Un sol en el centro, con una franja blanca entre dos celestes", "Eine Sonne in der Mitte eines weißen Streifens zwischen zwei hellblauen Streifen"),
};

const reviewTitle = l("How to tell similar flags apart", "Comment différencier les drapeaux proches", "Cómo distinguir banderas parecidas", "So unterscheidest du ähnliche Flaggen");
const comparisons = [
  l(
    "Colombia, Ecuador, Venezuela. Colombia’s flag has broad yellow and no emblem. Ecuador adds a coat of arms to a similar layout. Venezuela has eight stars across the blue stripe.",
    "Colombie, Équateur, Venezuela. La Colombie a une large bande jaune sans emblème. L’Équateur ajoute des armoiries sur des bandes semblables. Au Venezuela, huit étoiles forment un arc sur le bleu.",
    "Colombia, Ecuador, Venezuela. Colombia tiene una franja amarilla ancha sin emblema. Ecuador añade un escudo sobre franjas similares. Venezuela lleva ocho estrellas en arco sobre el azul.",
    "Kolumbien, Ecuador, Venezuela. Kolumbien hat einen breiten gelben Streifen ohne Emblem. Ecuador ergänzt ein Wappen auf ähnlichen Streifen. Venezuela hat acht Sterne im Bogen auf Blau.",
  ),
  l(
    "Argentina and Uruguay. Both feature a sun. Argentina’s sun is centred on three broad stripes. Uruguay’s sun sits in the upper left, beside several thin stripes.",
    "Argentine et Uruguay. Les deux portent un soleil. Celui de l’Argentine est au centre de trois grandes bandes. Celui de l’Uruguay est en haut à gauche, avec plusieurs bandes fines.",
    "Argentina y Uruguay. Las dos llevan un sol. En Argentina está centrado sobre tres franjas anchas. En Uruguay queda arriba a la izquierda, junto a varias franjas finas.",
    "Argentinien und Uruguay. Beide zeigen eine Sonne. In Argentinien steht sie mittig auf drei breiten Streifen. In Uruguay steht sie links oben neben mehreren schmalen Streifen.",
  ),
  l(
    "Guyana and Suriname. Focus on the shapes. Guyana has two arrowheads that point right. Suriname has a yellow star in the middle of a red band.",
    "Guyana et Suriname. Regarde les formes. Le Guyana a deux pointes de flèche tournées vers la droite. Le Suriname porte une étoile jaune au milieu d’une bande rouge.",
    "Guyana y Surinam. Fíjate en las formas. Guyana tiene dos puntas de flecha hacia la derecha. Surinam tiene una estrella amarilla en el centro de una franja roja.",
    "Guyana und Suriname. Achte auf die Formen. Guyana zeigt zwei Pfeilspitzen nach rechts. Suriname hat einen gelben Stern in der Mitte eines roten Streifens.",
  ),
];

export function SouthAmericaFlag({ image, locale }: { image: string; locale: Locale }) {
  const alt = description[image]?.[locale];
  if (!alt) return null;
  return <Image src={`/flags/south-america/${image}.svg`} alt={alt} width={144} height={108} unoptimized />;
}

export function SouthAmericaFlagReview({ locale }: { locale: Locale }) {
  return <details className="quiz-flag-review" data-flag-review open>
    <summary>{reviewTitle[locale]}</summary>
    <ul>{comparisons.map((copy, index) => <li key={index}>{copy[locale]}</li>)}</ul>
  </details>;
}

import Image from "next/image";
import { languages as l, type Localized } from "@/lib/knowledge-catalog";
import type { Locale } from "@/lib/types";

const descriptions: Record<string, Localized> = {
  "01": l("Vertical blue, yellow and red stripes without an emblem", "Bandes verticales bleue, jaune et rouge sans emblème", "Franjas verticales azul, amarilla y roja sin emblema", "Senkrecht Blau, Gelb und Rot ohne Wappen"),
  "02": l("Yellow sun with eight rays reaching the edges of a red field", "Soleil jaune dont les huit rayons atteignent les bords du fond rouge", "Sol amarillo de ocho rayos que alcanzan los bordes del fondo rojo", "Gelbe Sonne mit acht bis zum Rand reichenden Strahlen auf Rot"),
  "03": l("Red cross edged in white on blue", "Croix rouge bordée de blanc sur fond bleu", "Cruz roja con borde blanco sobre azul", "Rot-weiß umrandetes Kreuz auf blauem Grund"),
  "04": l("Blue cross shifted left on white", "Croix bleue décalée vers la gauche sur fond blanc", "Cruz azul desplazada a la izquierda sobre blanco", "Blaues nach links versetztes Kreuz auf Weiß"),
  "05": l("White, blue and red stripes with a red shield bearing a white double cross", "Bandes blanche, bleue et rouge avec une croix blanche double dans un écu rouge", "Franjas blanca, azul y roja con doble cruz blanca en escudo rojo", "Weiß, Blau und Rot mit weißem Doppelkreuz auf rotem Wappen"),
  "06": l("Horizontal blue, black and white", "Bandes horizontales bleue, noire et blanche", "Franjas horizontales azul, negra y blanca", "Waagerecht Blau, Schwarz und Weiß"),
  "07": l("Blue and white stripes with a white cross in the upper left", "Bandes bleues et blanches, avec croix blanche en haut à gauche", "Franjas azules y blancas con cruz blanca arriba a la izquierda", "Blaue und weiße Streifen mit weißem Kreuz links oben"),
  "08": l("Horizontal red, blue and white with a crowned white eagle left of centre", "Bandes rouge, bleue et blanche et aigle blanc couronné décalé à gauche", "Franjas roja, azul y blanca con águila blanca coronada a la izquierda", "Waagerecht Rot, Blau und Weiß mit gekröntem weißem Adler links der Mitte"),
  "09": l("A thin white band between two dark red bands", "Une fine bande blanche entre deux bandes rouge foncé", "Una franja blanca fina entre dos franjas de rojo oscuro", "Schmaler weißer Streifen zwischen zwei dunkelroten Streifen"),
  "10": l("Broad yellow band between two red bands with a shield left of centre", "Large bande jaune entre deux bandes rouges, avec un écusson décalé à gauche", "Franja amarilla ancha entre dos rojas con escudo a la izquierda del centro", "Breiter gelber Streifen zwischen roten Streifen mit einem Wappen links der Mitte"),
  "11": l("White, blue and red stripes with a blue mountain shield near the upper left", "Bandes blanche, bleue et rouge avec un écu bleu à montagne près du coin supérieur gauche", "Franjas blanca, azul y roja con escudo azul de montaña cerca del extremo superior izquierdo", "Weiß, Blau und Rot mit blauem Bergwappen links oben"),
  "12": l("Vertical green, white and orange", "Bandes verticales verte, blanche et orange", "Franjas verticales verde, blanca y naranja", "Senkrecht Grün, Weiß und Orange"),
  "13": l("Vertical blue, white and red", "Bandes verticales bleue, blanche et rouge", "Franjas verticales azul, blanca y roja", "Senkrecht Blau, Weiß und Rot"),
  "14": l("White over light blue with a crowned shield and three towers in the middle", "Blanc sur bleu clair avec un écu couronné à trois tours au centre", "Blanco sobre celeste con escudo coronado de tres torres en el centro", "Weiß über Hellblau mit gekröntem Wappen und drei Türmen in der Mitte"),
  "15": l("Overlapping straight and diagonal red and white crosses on blue", "Croix droites et diagonales rouges et blanches superposées sur fond bleu", "Cruces rectas y diagonales rojas y blancas superpuestas sobre azul", "Übereinanderliegende gerade und diagonale rot-weiße Kreuze auf Blau"),
  "16": l("Horizontal black, red and gold", "Bandes horizontales noire, rouge et or", "Franjas horizontales negra, roja y dorada", "Waagerecht Schwarz, Rot und Gold"),
  "17": l("Gold-edged red flag with a gold double-headed eagle in the middle", "Fond rouge bordé d’or avec un aigle doré à deux têtes au milieu", "Rojo con borde dorado y águila bicéfala dorada en el centro", "Rote Flagge mit Goldrand und goldenem Doppeladler in der Mitte"),
  "18": l("Green and red with a gold sphere and shield at their boundary", "Vert et rouge séparés par un écusson sur une sphère dorée", "Verde y rojo con escudo y esfera dorada en la unión", "Grün und Rot mit goldener Kugel und Wappen am Übergang"),
  "19": l("White over red with a blue triangle on the left", "Blanc sur rouge avec un triangle bleu à gauche", "Blanco sobre rojo con triángulo azul a la izquierda", "Weiß über Rot mit blauem Dreieck links"),
  "20": l("White and red halves with a small outlined cross at upper left", "Moitiés blanche et rouge avec une petite croix en haut à gauche", "Mitades blanca y roja con una cruz pequeña arriba a la izquierda", "Weiße und rote Hälften mit kleinem Kreuz links oben"),
  "21": l("Vertical yellow and white with crossed keys and a tiara on white", "Jaune et blanc verticaux, clés croisées et tiare sur le blanc", "Amarillo y blanco verticales con llaves cruzadas y tiara en el blanco", "Senkrecht Gelb und Weiß, darauf gekreuzte Schlüssel und Tiara"),
  "22": l("Horizontal red, white and deep blue", "Bandes horizontales rouge, blanche et bleu foncé", "Franjas horizontales roja, blanca y azul oscuro", "Waagerecht Rot, Weiß und Dunkelblau"),
  "23": l("Horizontal yellow, green and red", "Bandes horizontales jaune, verte et rouge", "Franjas horizontales amarilla, verde y roja", "Waagerecht Gelb, Grün und Rot"),
  "24": l("Equal bands of white above red", "Deux bandes égales, blanc sur rouge", "Dos franjas iguales, blanco sobre rojo", "Zwei gleich breite Streifen, Weiß über Rot"),
  "25": l("Horizontal red, white and sky blue", "Bandes horizontales rouge, blanche et bleu ciel", "Franjas horizontales roja, blanca y celeste", "Waagerecht Rot, Weiß und Hellblau"),
  "26": l("Horizontal white, blue and red with no shield", "Bandes horizontales blanche, bleue et rouge sans écusson", "Franjas horizontales blanca, azul y roja sin escudo", "Waagerecht Weiß, Blau und Rot ohne Wappen"),
  "27": l("Horizontal white, green and red", "Bandes horizontales blanche, verte et rouge", "Franjas horizontales blanca, verde y roja", "Waagerecht Weiß, Grün und Rot"),
  "28": l("Equal bands of red above white", "Deux bandes égales, rouge sur blanc", "Dos franjas iguales, rojo sobre blanco", "Zwei gleich breite Streifen, Rot über Weiß"),
  "29": l("Horizontal red, white and green", "Bandes horizontales rouge, blanche et verte", "Franjas horizontales roja, blanca y verde", "Waagerecht Rot, Weiß und Grün"),
  "30": l("Vertical black, yellow and red", "Bandes verticales noire, jaune et rouge", "Franjas verticales negra, amarilla y roja", "Senkrecht Schwarz, Gelb und Rot"),
  "31": l("White cross shifted left on red", "Croix blanche décalée vers la gauche sur fond rouge", "Cruz blanca desplazada a la izquierda sobre rojo", "Weißes nach links versetztes Kreuz auf Rot"),
  "32": l("Blue over red with a gold crown in the upper left", "Bleu sur rouge avec une couronne dorée en haut à gauche", "Azul sobre rojo con corona dorada arriba a la izquierda", "Blau über Rot, links oben eine goldene Krone"),
  "33": l("Vertical blue, yellow and red with an eagle in the centre", "Bleu, jaune et rouge verticaux, avec un aigle au centre", "Azul, amarillo y rojo verticales, con un águila en el centro", "Senkrecht Blau, Gelb und Rot mit Adler in der Mitte"),
  "34": l("Yellow cross shifted left on blue", "Croix jaune décalée vers la gauche sur fond bleu", "Cruz amarilla desplazada a la izquierda sobre azul", "Gelbes nach links versetztes Kreuz auf Blau"),
  "35": l("Horizontal red, white and red", "Trois bandes horizontales rouge, blanche et rouge", "Franjas horizontales roja, blanca y roja", "Waagerecht Rot, Weiß und Rot"),
  "36": l("Blue with a yellow triangle and a diagonal line of white stars", "Fond bleu avec triangle jaune et ligne diagonale d’étoiles blanches", "Fondo azul con triángulo amarillo y estrellas blancas en diagonal", "Blau mit gelbem Dreieck und einer diagonalen Reihe weißer Sterne"),
  "37": l("Blue over yellow in two horizontal bands", "Deux bandes horizontales, bleu sur jaune", "Dos franjas horizontales, azul sobre amarillo", "Zwei waagerechte Streifen, Blau über Gelb"),
  "38": l("Blue cross edged in white on red", "Croix bleue bordée de blanc sur fond rouge", "Cruz azul con borde blanco sobre rojo", "Blaues weiß umrandetes Kreuz auf Rot"),
  "39": l("Vertical green, white and red", "Bandes verticales verte, blanche et rouge", "Franjas verticales verde, blanca y roja", "Senkrecht Grün, Weiß und Rot"),
  "40": l("A white straight cross centred on red", "Croix blanche droite au centre d’un fond rouge", "Cruz blanca recta en el centro de un fondo rojo", "Ein weißes gerades Kreuz in der Mitte auf Rot"),
  "41": l("Black double-headed eagle on red", "Aigle noir à deux têtes sur fond rouge", "Águila negra bicéfala sobre rojo", "Schwarzer Doppeladler auf Rot"),
  "42": l("Vertical blue, yellow and red with a shield in the yellow band", "Bandes verticales bleue, jaune et rouge avec un écusson au milieu", "Franjas verticales azul, amarilla y roja con escudo en la amarilla", "Senkrecht Blau, Gelb und Rot mit Wappen auf Gelb"),
  "43": l("Red, white and blue stripes with a chequered shield in the middle", "Bandes rouge, blanche et bleue avec écusson à damier au centre", "Franjas roja, blanca y azul con escudo ajedrezado en el centro", "Rot, Weiß und Blau mit Schachbrettwappen in der Mitte"),
  "44": l("Red over green with a narrow patterned stripe at the left", "Rouge sur vert et étroite bande à motifs à gauche", "Rojo sobre verde con una franja estrecha estampada a la izquierda", "Rot über Grün mit einem schmalen Musterstreifen links"),
};

export function EuropeFlag({ image, locale }: { image: string; locale: Locale }) {
  const alt = descriptions[image]?.[locale];
  if (!alt) return null;
  return <Image src={`/flags/europe/${image}.svg`} alt={alt} width={144} height={108} unoptimized />;
}

const title = l("How to tell similar flags apart", "Comment différencier les drapeaux proches", "Cómo distinguir banderas parecidas", "So unterscheidest du ähnliche Flaggen");
const comparisons = [
  l(
    "Slovenia, Slovakia and Russia. All three are white, blue and red. Look for mountains and stars on Slovenia’s shield, or a white double cross on Slovakia’s red shield. Russia’s flag has no shield.",
    "Slovénie, Slovaquie et Russie. Les trois drapeaux sont blanc, bleu et rouge. Repère la montagne et les étoiles sur l’écu slovène, ou la croix blanche double sur l’écu rouge slovaque. Le drapeau russe n’a pas d’écu.",
    "Eslovenia, Eslovaquia y Rusia. Las tres llevan blanco, azul y rojo. Busca la montaña y las estrellas del escudo esloveno o la cruz doble blanca sobre el escudo rojo eslovaco. Rusia no lleva escudo.",
    "Slowenien, Slowakei und Russland. Alle drei zeigen Weiß, Blau und Rot. Slowenien erkennst du an Berg und Sternen, die Slowakei am weißen Doppelkreuz auf rotem Schild. Russland hat kein Wappen.",
  ),
  l(
    "Romania, Moldova and Andorra. All have vertical blue, yellow and red bands. Romania has plain bands. Moldova adds an eagle holding a shield. Andorra’s shield is divided into four fields.",
    "Roumanie, Moldavie et Andorre. Toutes ont des bandes verticales bleue, jaune et rouge. La Roumanie garde les bandes unies, la Moldavie ajoute un aigle qui porte un écusson, et le blason d’Andorre est divisé en quatre quartiers.",
    "Rumanía, Moldavia y Andorra. Las tres tienen franjas verticales azul, amarilla y roja. Rumanía no lleva escudo. Moldavia añade un águila con escudo y Andorra, un escudo dividido en cuatro partes.",
    "Rumänien, Moldau und Andorra. Alle drei haben senkrechte Streifen in Blau, Gelb und Rot. Rumäniens Flagge bleibt ohne Wappen. Moldau zeigt einen Adler mit Schild, Andorra einen in vier Felder geteilten Schild.",
  ),
  l(
    "The Netherlands and Luxembourg. Both are red, white and blue from top to bottom. Look at the bottom stripe: deep blue for the Netherlands, sky blue for Luxembourg.",
    "Pays-Bas et Luxembourg. Les deux sont rouge, blanc et bleu de haut en bas. Regarde la bande du bas : bleu foncé aux Pays-Bas, bleu ciel au Luxembourg.",
    "Países Bajos y Luxemburgo. Los dos van de rojo a blanco y azul. Mira la franja inferior: azul oscuro en Países Bajos, celeste en Luxemburgo.",
    "Niederlande und Luxemburg. Beide zeigen von oben nach unten Rot, Weiß und Blau. Der unterste Streifen ist bei den Niederlanden dunkelblau, bei Luxemburg hellblau.",
  ),
  l(
    "Poland and Monaco. Their bands are reversed. Poland is white on top, Monaco is red on top.",
    "Pologne et Monaco. Leurs bandes sont inversées. Blanc en haut pour la Pologne, rouge en haut pour Monaco.",
    "Polonia y Mónaco. Sus franjas están invertidas. Polonia tiene blanco arriba y Mónaco, rojo arriba.",
    "Polen und Monaco. Die Streifen sind umgekehrt. Bei Polen steht Weiß oben, bei Monaco Rot.",
  ),
  l(
    "Ireland and Italy. Both start with green and white. Ireland’s last stripe is orange. Italy’s is red.",
    "Irlande et Italie. Toutes deux commencent par le vert et le blanc. La dernière bande est orange pour l’Irlande, rouge pour l’Italie.",
    "Irlanda e Italia. Ambas empiezan con verde y blanco. La última franja es naranja en Irlanda y roja en Italia.",
    "Irland und Italien. Beide beginnen mit Grün und Weiß. Der letzte Streifen ist bei Irland orange, bei Italien rot.",
  ),
  l(
    "Norway and Iceland. Both crosses have white borders. Norway has a blue cross on red. Iceland swaps those colours, with a red cross on blue.",
    "Norvège et Islande. Les deux croix sont bordées de blanc. Celle de la Norvège est bleue sur fond rouge. Celle de l’Islande est rouge sur fond bleu.",
    "Noruega e Islandia. Las dos cruces tienen bordes blancos. Noruega lleva una cruz azul sobre rojo. Islandia invierte los colores: cruz roja sobre azul.",
    "Norwegen und Island. Beide Kreuze sind weiß umrandet. Norwegen zeigt ein blaues Kreuz auf Rot. Island kehrt die Farben um und zeigt ein rotes Kreuz auf Blau.",
  ),
];

export function EuropeFlagReview({ locale }: { locale: Locale }) {
  return <details className="quiz-flag-review" data-flag-review open>
    <summary>{title[locale]}</summary>
    <ul>{comparisons.map(copy => <li key={copy.en}>{copy[locale]}</li>)}</ul>
  </details>;
}

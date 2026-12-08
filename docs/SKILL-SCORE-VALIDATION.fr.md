# Validation des scores des tests d’adresse

## Brouillons jouables

Les deux tests utilisent l’horloge monotone du navigateur et calculent leurs résultats en mémoire pour l’entraînement. Les scores ne rejoignent ni les statistiques officielles, ni les comparaisons communautaires, ni les classements. Les pages peuvent être découvertes et jouées sans compte. Aucune saisie, séquence de touches ou coordonnée ne part vers l’API ou les analytics.

## Proposition à valider avant de modifier les preuves serveur

- **Émission.** Le serveur délivrerait un jeton de manche unique, à durée courte, rattaché à un propriétaire et à une version des règles. La frappe utiliserait un passage défini par une graine côté serveur et la langue choisie. Le clic garderait des cohortes séparées par type d’entrée déclaré par le navigateur.
- **Début et fin.** La première frappe validée ou la première activation armerait le départ local et une demande de démarrage idempotente. Le serveur fixerait la fenêtre avec son horloge. Une éventuelle tolérance réseau serait bornée, documentée et réglée sur des mesures, avec rejet d’une fin soumise trop tôt, trop tard, ou en double. Les règles envisageraient explicitement les pertes de réseau et de focus.
- **Résultat.** Pour la frappe, le navigateur enverrait uniquement des compteurs bornés, la longueur et la position d’édition, et les indices des caractères du passage cible reconnus comme corrects. Les erreurs seraient représentées par des marqueurs sans texte. Les vérifications contrôleraient que les corrections et les totaux sont possibles pour le passage et recalculeraient vitesse et précision. Pour le clic, une séquence bornée d’activations relatives permettrait de recalculer la cadence et de refuser des événements dupliqués, hors ordre ou hors fenêtre. Les adresses de pointage et caractères libres resteraient absents.
- **Interprétation.** Ces vérifications contrôlent la cohérence du résultat. Un navigateur peut toujours fabriquer les compteurs ou la chronologie. Ses événements et le type de pointeur ne constituent pas une preuve d’une entrée humaine. Les résultats restent destinés à l’entraînement, sans classement public, récompense ou comparaison officielle.

Aucune modification de preuve, de base, de garde d’API ou de collecte n’est proposée dans la PR du prototype.

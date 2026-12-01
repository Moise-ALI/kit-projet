# Données ou IA (analyse, tableau de bord, traitement, modèle, assistant)

## Utilisateurs et parcours
- ★ Quelle question les données doivent-elles permettre de trancher, ou quelle tâche l'IA doit-elle accomplir ? Sur un exemple réel.
- Qui consulte le résultat, à quelle fréquence, et que décide-t-il avec ?

## Périmètre
- Résultat ponctuel (une étude) ou produit qui tourne en continu (tableau de bord, traitement régulier, service) ?
- Pour une IA : elle propose et une personne valide, ou elle agit seule ?

## Données
- ★ Les sources : où sont-elles, sous quelle forme, qui en donne l'accès, à quelle fréquence se mettent-elles à jour ?
- Qualité des données : doublons, trous, formats incohérents connus ?
- ★ Données personnelles ou confidentielles : peuvent-elles être envoyées à un service extérieur (API d'IA, cloud) ? Sinon : traitement sur place.

## Qualité
- ★ Comment saura-t-on que le résultat est juste ? Prévoir un jeu d'exemples avec la réponse attendue, pour mesurer avant et après chaque changement.
- Erreur acceptable, et coût d'une erreur (un mauvais chiffre affiché, une mauvaise décision automatique).
- Coût par traitement ou par mois (appels d'API, calcul) acceptable.
- Faut-il pouvoir expliquer d'où vient un résultat ?

## Technique
- Outils : tableur avancé, outil de tableau de bord, notebooks, programme Python ? Recommander le plus simple qui tient le volume et la fréquence.
- Pour une IA : quel modèle ou service, et peut-on en changer facilement ? Garder les consignes (prompts) versionnées avec le code.
- Où sont stockés les résultats intermédiaires, et comment rejouer un traitement ?

# Script, automatisation ou outil en ligne de commande

## Utilisateurs et parcours
- ★ Qui le lance : une personne à la main, une tâche planifiée, un autre programme ? À quelle fréquence ?
- ★ L'entrée (fichiers, dossier, base, API) et la sortie attendue (fichier, rapport, e-mail, mise à jour d'un système), sur un exemple réel.
- Qui lit le résultat, et que fait-il si quelque chose a échoué ?

## Périmètre
- Le traitement doit-il pouvoir reprendre où il s'était arrêté après une erreur ?
- Mode « essai à blanc » (montrer ce qui serait fait sans le faire) utile ?

## Données
- Volume d'un passage (lignes, fichiers, taille) ; durée acceptable.
- Le script modifie-t-il ou supprime-t-il des données ? Faut-il une sauvegarde avant ?

## Qualité
- ★ Que doit-il se passer en cas d'erreur sur un élément : tout arrêter, ignorer et signaler, réessayer ?
- Journal d'exécution : où, combien de temps le garder ?
- Doit-il tourner sous plusieurs systèmes (Windows, macOS, Linux) ?

## Technique
- ★ Où tourne-t-il (poste, serveur, tâche planifiée, intégration continue) et avec quels droits ?
- Langage : celui que l'équipe maintient déjà ; à défaut Python pour du traitement de données, un script shell seulement s'il reste très court.
- Secrets nécessaires (mots de passe, clés) : où les lire sans les écrire dans le code ?

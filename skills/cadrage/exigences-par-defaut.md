# Exigences de qualité par défaut

Elles s'appliquent **d'office** : à la phase 7 du cadrage, les inscrire dans `cadrage.md` → Exigences de qualité (numéros `EQ-`), puis préciser avec l'utilisateur ce qui doit l'être (niveau, navigateurs, tailles d'écran). Une exigence par défaut ne se retire que par une décision explicite de l'utilisateur, notée avec sa raison (barrée dans `cadrage.md`, et en décision `D-` dans `architecture.md` si elle engage la suite). Ne jamais la retirer pour gagner du temps.

Elles servent ensuite partout : les fiches en tirent des critères d'acceptation, `/kit:validate` et `kit:critique` les contrôlent à chaque validation.

## Tous les projets

| Exigence | Vérification |
|---|---|
| Les règles métier et les cas limites sont couverts par des tests automatisés | Les tests passent avant chaque commit (capteur `avant_commit`) |
| Aucun secret dans le code, la configuration versionnée, les journaux ni la documentation | Relecture sécurité ; variables d'environnement documentées par leur nom dans `dev.md` |
| Les dépendances sont connues, maintenues, sans vulnérabilité connue | Audit des dépendances (capteur `avant_commit` quand l'outil existe) |
| Les données personnelles sont limitées au nécessaire, protégées, avec une durée de conservation | Section Données de `cadrage.md` ; relecture sécurité |
| Les erreurs sont journalisées sans données sensibles, et n'exposent aucun détail technique à l'utilisateur | Relecture sécurité |

## Application web et site

| Exigence | Référentiel | Vérification |
|---|---|---|
| Sécurité : aucune vulnérabilité du Top 10 OWASP ; niveau 1 de l'OWASP ASVS au minimum, niveau 2 si données sensibles ou personnelles | OWASP Top 10, ASVS | Relecture sécurité à chaque changement de code |
| Accessibilité : niveau AA des WCAG 2.2 (en France, le RGAA pour les services publics et les grandes entreprises) | WCAG 2.2 AA, RGAA | Navigation au clavier, contrastes, textes alternatifs, étiquettes de formulaire ; outil d'audit automatique quand le projet en a un |
| Adaptation aux écrans (responsive) : utilisable du téléphone à l'écran large | — | Recette sur au moins trois largeurs (téléphone, tablette, ordinateur) |
| Navigateurs : versions récentes de Chrome, Firefox, Safari, Edge | — | Recette |
| HTTPS partout, en-têtes de sécurité, cookies protégés | OWASP | Relecture sécurité, configuration du serveur |
| Consentement aux traceurs et mentions légales si le site est public | RGPD | Recette |

## API ou service

| Exigence | Référentiel | Vérification |
|---|---|---|
| Aucune vulnérabilité du Top 10 OWASP API Security (droits par objet, authentification, limitation du débit, exposition de données) | OWASP API Security Top 10 | Relecture sécurité |
| Entrées validées, erreurs au format documenté | — | Tests automatisés |
| Contrat de l'API documenté et testé | OpenAPI ou équivalent | Tests de contrat |

## Application mobile

| Exigence | Référentiel | Vérification |
|---|---|---|
| Sécurité de l'application et du stockage sur l'appareil | OWASP MASVS | Relecture sécurité |
| Accessibilité des plateformes (lecteurs d'écran, tailles de texte) | WCAG 2.2 AA, recommandations iOS et Android | Recette avec le lecteur d'écran |
| Adaptation aux tailles d'écran et à l'orientation | — | Recette sur petit et grand écran |

## Script ou automatisation

| Exigence | Vérification |
|---|---|
| Entrées vérifiées avant traitement ; un échec n'abîme pas les données (sauvegarde ou mode d'essai à blanc pour ce qui modifie) | Tests sur des entrées invalides |
| Rejouable sans effet en double | Test d'une seconde exécution |
| Journal d'exécution lisible | Recette |

## Données ou IA

| Exigence | Référentiel | Vérification |
|---|---|---|
| Résultats mesurés sur un jeu d'exemples avec réponses attendues, avant et après chaque changement | — | Évaluation rejouable |
| Si un modèle de langage est utilisé : aucune vulnérabilité du Top 10 OWASP pour les applications à base de LLM (injection de consignes, fuite de données, actions non contrôlées) | OWASP Top 10 for LLM Applications | Relecture sécurité |
| Données envoyées à un service extérieur autorisées par leur propriétaire | RGPD | Section Données de `cadrage.md` |

## Serveur ou infrastructure

| Exigence | Vérification |
|---|---|
| Seuls les services nécessaires exposés ; pare-feu fermé par défaut | Relecture de la configuration, scan des ports |
| Accès d'administration par clé, nominatif, sans connexion directe en administrateur | Relecture de la configuration |
| Mises à jour de sécurité appliquées selon un calendrier connu | Procédure dans `architecture.md` |
| Sauvegardes automatiques, et une restauration testée | Test de restauration daté |

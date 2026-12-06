# Les phases de l'entretien de cadrage

Questions marquées ★ : posées aussi en mode rapide. Les autres : mode complet. Ce ne sont pas des formulaires à dérouler mot pour mot : reformuler selon le profil, sauter ce qui est déjà connu, regrouper ce qui va ensemble, creuser ce qui est flou. Chaque phase indique les fichiers qu'elle alimente et où les questions du type de projet (`types/<type>.md`) s'ajoutent.

## 1. Vision

- ★ Quel problème le projet résout-il, et pour qui ?
- ★ Comment les choses se passent-elles aujourd'hui sans lui (outil existant, tableur, papier, rien) ? Qu'est-ce qui coince ?
- Pourquoi maintenant ? Qu'est-ce qui a déclenché le projet ?
- ★ Qui décide pour le projet (le responsable qui valide le cadrage) ? Qui d'autre est concerné (utilisateurs, équipe technique, direction, prestataires) ?
- Existe-t-il des solutions toutes faites ? Pourquoi ne conviennent-elles pas ?

**Alimente** : `cadrage.md` → Pourquoi ce projet, Parties prenantes.

## 2. Utilisateurs et parcours

- ★ Quels types d'utilisateurs ? Pour chacun : ce qu'il veut accomplir, à quelle fréquence, dans quel contexte (bureau, mobile, terrain, pressé ou non), à l'aise ou non avec le numérique.
- ★ Le parcours principal, pas à pas : « la personne arrive, elle fait…, puis…, et elle obtient… ». Le faire raconter sur un exemple réel.
- Les parcours secondaires (administration, paramétrage, cas d'erreur, première utilisation).
- Qu'est-ce qui ferait abandonner un utilisateur ?

**Alimente** : `cadrage.md` → Utilisateurs, Parcours ; les étapes des parcours deviennent des exigences fonctionnelles (phase 4). Questions du type : section « Utilisateurs et parcours ».

## 3. Réussite

- ★ À quoi verra-t-on que le projet a réussi ? 2 à 4 résultats observables, chiffrés si possible (« le traitement d'une demande passe de 2 jours à 2 heures »).
- Comment et quand le mesurera-t-on ?

**Alimente** : `cadrage.md` → Réussite.

## 4. Périmètre de la première version

- ★ Ce que la première version doit absolument permettre (sans quoi elle ne sert à rien).
- ★ Ce qu'elle ne contiendra pas, volontairement. Insister : c'est ce qui protège le délai.
- Ce qui peut attendre une version suivante.
- Faut-il reprendre des données ou remplacer un outil existant ? Cohabiter avec lui un temps ?

**Alimente** : `cadrage.md` → Exigences fonctionnelles (une ligne `EF-nn` par capacité attendue, formulée « <qui> peut <faire quoi> »), Première version (contient / ne contient pas). Questions du type : section « Périmètre ».

## 5. Données

- ★ Les objets principaux manipulés (clients, commandes, documents, mesures…) et leurs liens.
- D'où viennent-elles (saisie, import, autre système) et où vont-elles (export, autre système) ?
- Volumes : combien aujourd'hui, combien dans 3 ans ?
- ★ Données personnelles ou sensibles (santé, finances, enfants, données d'un employeur ou d'un client) ? Si oui : qui y accède, combien de temps les garder, que se passe-t-il à la demande de suppression.
- Ce qui ne doit jamais être perdu (sauvegarde, historique des modifications).

**Alimente** : `cadrage.md` → Données ; `context.md` → Données (une fois la technique choisie). Questions du type : section « Données ».

## 6. Règles métier

- ★ Qui peut voir, créer, modifier, supprimer quoi ? (rôles et droits)
- Les calculs (prix, délais, scores, quotas) : la formule exacte, sur un exemple chiffré.
- Les états et leurs transitions (« une commande passe de brouillon à validée, puis expédiée ; après expédition, elle ne s'annule plus »).
- Les contrôles de saisie et les cas particuliers : « et si… ? » (vide, doublon, date passée, montant négatif, deux personnes en même temps).
- Les obligations extérieures (légales, contractuelles, de l'organisation).

**Alimente** : `cadrage.md` → Règles métier (`RM-nn`, chacune avec un exemple), Glossaire (tout terme métier qui revient). Une règle floue part dans `questions.md`.

## 7. Exigences de qualité

★ **Commencer par les exigences par défaut** du type de projet (`exigences-par-defaut.md`) : les inscrire d'office, les présenter, et ne faire préciser que leurs paramètres (niveau de sécurité selon la sensibilité, navigateurs, tailles d'écran). Une exigence par défaut ne se retire que sur décision explicite et motivée de l'utilisateur.

Puis compléter :

- ★ Authentification : qui se connecte, comment (compte propre, compte de l'organisation, sans compte) ?
- ★ Sensibilité : que se passerait-il si les données fuitaient, ou si l'outil était indisponible une journée ?
- Performance : temps de réponse acceptable, nombre d'utilisateurs simultanés, volume traité.
- Disponibilité : heures d'usage, tolérance à une panne, besoin de fonctionner hors ligne.
- Compatibilité : navigateurs, appareils, systèmes, tailles d'écran.
- Accessibilité (obligation légale pour certains services), langues.
- Traçabilité : faut-il savoir qui a fait quoi et quand ?

**Alimente** : `cadrage.md` → Exigences de qualité (`EQ-nn`, chacune mesurable : « une page s'affiche en moins de 2 s avec 50 utilisateurs simultanés »). Questions du type : section « Qualité ».

## 8. Contraintes et environnement

- ★ Délai : une date imposée ? Pourquoi celle-là ? (La date s'écrit dans `pilotage/planning.md`, phase 10 ; `cadrage.md` y renvoie.)
- Budget, et coûts récurrents acceptables (hébergement, services payants).
- ★ Technologies imposées ou interdites (par l'organisation, l'équipe, l'existant).
- ★ Où le projet tournera-t-il (poste de l'utilisateur, serveur de l'organisation, cloud, boutique d'applications) ?
- Qui le maintiendra après sa livraison, avec quelles compétences ?
- Systèmes extérieurs à brancher (paiement, messagerie, annuaire de l'organisation, API d'un partenaire).
- Règles de l'organisation sur les outils, la sécurité, l'usage de l'IA, les dépôts de code.

**Alimente** : `cadrage.md` → Contraintes ; `rules.md` → interdictions et obligations qui en découlent.

## 9. Choix techniques et architecture

Suivre `choix-techniques.md`. Pour un projet existant, relever les choix déjà faits plutôt que de les rediscuter, sauf si une contrainte nouvelle les remet en cause.

À couvrir, selon le type de projet : langage et cadre, stockage des données, hébergement et déploiement, authentification, découpage de l'application, tests, outils de qualité (capteurs). Questions du type : section « Technique ».

**Projet grand** : découper en **modules** (sous-systèmes à responsabilité claire, qu'une personne ou une équipe peut faire évoluer sans connaître tout le reste). Pour chacun : sa responsabilité, ce qu'il ne fait pas, ses dépendances, les données dont il est seul propriétaire, son responsable. Les frontières entre modules se précisent ensuite avec `/kit:concevoir`.

**Alimente** : `architecture.md` → Décisions (`D-nnn`), Structure, Rôle de chaque partie (avec la carte des modules) ; `modules/<nom>.md` pour un projet grand (modèle `modules/_template.md`) ; `context.md` → Technologies ; `rules.md` → conventions qui en découlent ; `dev.md` → commandes, une fois connues.

## 10. Risques et jalons

- ★ Qu'est-ce qui inquiète ? Qu'est-ce qu'on ne sait pas encore (technique, métier, disponibilité des personnes, accès à des données) ?
- Pour chaque risque : comment le lever tôt (prototype, essai, question à poser), et quand.
- ★ Découper en jalons (voir `SKILL.md`, étape 3) et rattacher chaque exigence `EF` à un jalon ou à « hors première version ».
- Projet moyen ou grand : pour chaque jalon, comment il sera **testé** dans son ensemble (recette, environnement de test, données) et **livré** (où, par qui, avec quel retour arrière). Ce sont les conditions de `/kit:livrer`.
- Projet grand : quels modules chaque jalon fait avancer, et ce qui peut avancer **en parallèle** (par qui) sans se gêner.
- ★ **Calendrier** : pour chaque jalon, une date de fin visée, ou « pas de date ». Partir de la date imposée s'il y en a une (phase 8), et de la disponibilité réelle des personnes (« Léa, 3 jours par semaine ») : proposer une estimation argumentée, la personne corrige ; elle s'écrit « (estimation sans mesure) » jusqu'au premier sprint ou jalon terminé. Une date imposée qui ne tient pas avec le périmètre se dit maintenant, pas au jalon 3.
- ★ **Rythme** : travailler en **sprints** (périodes fixes de deux semaines par défaut, chacune avec un objectif qu'on peut montrer, une revue et une rétrospective) ? Recommandation selon la taille : **petit** → non, les jalons et leurs dates suffisent ; **moyen** → au choix, le proposer en expliquant ce que ça apporte et ce que ça coûte (deux courts moments toutes les deux semaines) ; **grand** → oui. Si oui : durée, premier jour, jours sans travail connus. Petit projet en mode rapide : ces deux questions n'en font qu'une (« des dates sur les jalons ? »), sans sprints.

**Alimente** : `cadrage.md` → Risques et inconnues, Jalons ; `pilotage/tasks.md` → backlog par jalon ; `pilotage/planning.md` → Rythme, Calendrier des jalons et son diagramme (modèle du kit ; pas de fichier si aucun jalon n'a de date et qu'il n'y a pas de sprints).

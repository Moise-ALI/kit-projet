---
name: concevoir
description: Concevoir une fonctionnalité ou un changement d'envergure avant de le planifier — options étudiées, solution retenue, interfaces et contrats entre modules, données et migration, sécurité, tests, déploiement et retour arrière — dans documentation/conception/<sujet>.md, soumis à l'architecte, au contradicteur et au testeur avant validation. Aucun code. À utiliser quand une fonctionnalité touche plusieurs modules, crée ou change une interface, migre des données, est difficile à défaire, quand /kit:feature le recommande, ou pour la conception d'ensemble d'un grand projet à la sortie du cadrage (contrats initiaux entre modules).
argument-hint: <sujet>
---

Sujet : $ARGUMENTS

Une conception se fait **avant** le plan d'implémentation, quand se tromper coûterait cher. Pour une fonctionnalité simple, la fiche de `/kit:feature` suffit : le dire et ne pas alourdir.

**Travail en parallèle** : la conception se fait sur sa propre branche (`conception/<sujet>`), déclarée et intégrée comme une tâche (`finish/integrer.md`) ; ses décisions y prennent un numéro provisoire étiqueté par le nom de la branche, `D-?conception-<sujet>-<n>`.

**Reprendre** : si `documentation/conception/<sujet>.md` existe déjà, ne pas recommencer ; repartir de son statut (en cours → compléter ; en critique → traiter les objections sans réponse ; validé → proposer une révision seulement si quelque chose a changé).

**Conception d'ensemble** (grand projet, à la sortie du cadrage) : le sujet est l'architecture initiale. Le document fixe les contrats entre tous les modules (ce que chacun expose et attend), assez précisément pour ouvrir le travail en parallèle sans que deux personnes inventent chacune leur version d'une même frontière.

## 1. Rassembler

Lire la fiche de la fonctionnalité si elle existe, les exigences qu'elle couvre (`cadrage.md`), `architecture.md` (structure, décisions), les fiches des modules concernés (`documentation/modules/`), et le code concerné ; pour un gros code, confier l'exploration à `kit:explorateur`. Poser les **questions de délimitation** (`skills/outiller/matrice-decision.md`) qui n'ont pas de réponse écrite, avant d'écrire.

## 2. Écrire le document

`documentation/conception/<sujet-en-kebab-case>.md` depuis le modèle du kit (`skills/init-projet/modeles/documentation/conception/_template.md`). Règles :
- **Au moins deux options sérieuses** étudiées, avec ce qui les départage au regard des exigences et contraintes du projet ; l'option retenue est recommandée, pas imposée.
- **Les interfaces et contrats** (API, événements, formats, signatures publiques entre modules) sont écrits précisément : c'est ce qui permet de travailler en parallèle.
- **Le plus petit premier pas** qui valide la solution (prototype, essai sur données réelles) quand une hypothèse est incertaine.
- Sécurité, tests, déploiement et retour arrière ne sont jamais « sans objet » par défaut : le dire et dire pourquoi.

## 3. Faire critiquer

Lancer **en même temps**, avec le chemin du document et rien d'autre de ton raisonnement :
- **`kit:architecte`** (projet moyen ou grand) : cohérence avec la structure, décisions `D-` et contrats touchés, décision rédigée ;
- **`kit:contradicteur`** : hypothèses, oublis, complexité, irréversibilité, alternatives ;
- **`kit:testeur`** : stratégie de test, cas limites, critères manquants ;
- **`kit:securite`** si la conception touche aux accès, aux données personnelles ou à une surface exposée ;
- **`kit:exploitation`** si elle change le déploiement, l'infrastructure ou migre des données.

Reporter chaque objection dans la section « Critique » du document avec la réponse : corrigé, question pour la personne, ou, pour une objection non bloquante seulement, accepté tel quel et pourquoi. Un bloquant (🔴, ❌) ne s'accepte tel quel que par la personne qui décide, par écrit et signé. Ne pas écarter une objection en silence. Les agents ne lisent pas les rapports les uns des autres ; s'il reste un bloquant corrigé, seul l'agent qui l'a soulevé contre-vérifie, avec le texte de ses bloquants et le document corrigé (deuxième et dernier tour) ; ce qui reste va à la personne. Règles complètes : `skills/outiller/matrice-decision.md`.

## 4. Faire valider

Présenter la solution, les objections et leurs réponses. La validation revient au responsable du projet ou du module concerné (`cadrage.md`, fiches de `modules/`), pas forcément à la personne qui a lancé la commande. Après validation :
- statut « Validé le <date> par <prénom> » ;
- décisions qui engagent la suite → `architecture.md` (Décisions `D-`), avec renvoi au document ;
- contrats entre modules → **reportés dans les fiches des modules concernés, qui deviennent leur seule source en vigueur** ; le document de conception garde le raisonnement et l'historique, et renvoie aux fiches (une révision ultérieure d'un contrat se fait dans la fiche du module, avec une ligne dans « Révisions » du document) ;
- découpage en fiches de fonctionnalité si le sujet est trop gros pour une seule (une par livrable testable), rangées au backlog avec un renvoi au document de conception ;
- puis `/kit:feature` (ou le plan de la fiche existante) en s'appuyant sur le document.

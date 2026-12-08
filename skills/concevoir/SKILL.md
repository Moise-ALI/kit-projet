---
name: concevoir
description: Concevoir une fonctionnalité ou un changement d'envergure avant de le planifier — options étudiées, solution retenue, interfaces et contrats entre modules, données et migration, sécurité, tests, déploiement et retour arrière — dans documentation/conception/<sujet>.md, soumis au relecteur critique avant validation. Aucun code. À utiliser quand une fonctionnalité touche plusieurs modules, crée ou change une interface, migre des données, est difficile à défaire, quand /kit:feature le recommande, ou pour la conception d'ensemble d'un grand projet à la sortie du cadrage (contrats initiaux entre modules).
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

Avant de lancer quoi que ce soit, relis toi-même le document contre `architecture.md` et les fiches de `modules/` : chaque décision `D-` et chaque contrat touchés sont nommés, avec « respecte », « étend » ou « révise » ; une décision à écrire est rédigée au format de la table « Décisions » (statut « À confirmer »).

Puis lance **`kit:critique`** sur la proposition, avec le chemin du document et rien d'autre de ton raisonnement. Il couvre les hypothèses, contradictions avec les décisions et contrats, oublis (sécurité, migration, retour arrière), complexité, irréversibilité, preuves manquantes et alternatives.

Reporter chaque objection dans la section « Critique » du document avec la réponse : corrigé, question pour la personne, ou, pour une objection non bloquante seulement, acceptée telle quelle et pourquoi. Un ❌ ne s'accepte tel quel que par la personne qui décide, par écrit et signé. Ne pas écarter une objection en silence. S'il reste un bloquant corrigé, deuxième et dernier tour : l'agent reçoit le texte de ses bloquants et le document corrigé ; ce qui reste va à la personne. Règles complètes : `skills/outiller/matrice-decision.md`.

## 4. Faire valider

Présenter la solution, les objections et leurs réponses. La validation revient au responsable du projet ou du module concerné (`cadrage.md`, fiches de `modules/`), pas forcément à la personne qui a lancé la commande. Après validation :
- statut « Validé le <date> par <prénom> » ;
- décisions qui engagent la suite → `architecture.md` (Décisions `D-`), avec renvoi au document ;
- contrats entre modules → **reportés dans les fiches des modules concernés, qui deviennent leur seule source en vigueur** ; le document de conception garde le raisonnement et l'historique, et renvoie aux fiches (une révision ultérieure d'un contrat se fait dans la fiche du module, avec une ligne dans « Révisions » du document) ;
- découpage en fiches de fonctionnalité si le sujet est trop gros pour une seule (une par livrable testable), rangées au backlog avec un renvoi au document de conception ;
- puis `/kit:feature` (ou le plan de la fiche existante) en s'appuyant sur le document.

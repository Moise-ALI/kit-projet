---
name: feature
description: Créer une fiche de fonctionnalité (à partir d'une description ou d'un brouillon de documentation/pilotage/inbox/), l'ajouter au backlog, poser les questions ouvertes, puis proposer un plan. Aucun code avant validation. À utiliser quand l'utilisateur décrit une nouvelle fonctionnalité dans un projet qui a un dossier documentation/.
argument-hint: <nom-de-la-fonctionnalité> [description]
---

Arguments : $ARGUMENTS

1. **Brouillon** : si un fichier de `documentation/pilotage/inbox/` correspond au nom (ou est cité), le lire et s'en servir comme base.
2. **Fiche** : créer `documentation/features/<nom-en-kebab-case>.md` depuis `documentation/features/_template.md`.
   - Remplir ce qu'on sait (brouillon + lecture du code existant).
   - Identifier les fichiers impactés et les **dépendances** (une autre fiche à faire avant ?).
   - Vérifier qu'aucune logique existante ne fait déjà le travail.
   - Écrire les points flous dans « Questions ouvertes » plutôt que de supposer. Une question qui relève du métier va aussi dans `documentation/questions.md`.
   - Rattacher la fiche à un **jalon** et aux **exigences** (`EF-`, `EQ-`, `RM-`) de `documentation/cadrage.md` s'il existe ; les règles métier et exigences de qualité concernées deviennent des critères d'acceptation. Si la fonctionnalité n'entre dans aucun jalon ou figure dans les exclusions, le dire et proposer `/kit:cadrage` pour trancher avant d'aller plus loin.
   - Écrire les **critères d'acceptation** : un par comportement attendu et par cas limite, chacun observable et chacun avec sa preuve (test automatique à écrire, ou recette manuelle aux étapes précises). Préférer le test automatique dès que le projet a des tests.
   - Ajouter les critères tirés des **exigences de qualité** (`EQ-`) qui concernent la fonctionnalité : pour un écran, accessibilité et adaptation aux tailles d'écran ; pour une action ou une donnée sensible, le contrôle d'accès et la validation des entrées ; toujours, les tests des règles métier. Une exigence jugée sans objet pour cette fiche se dit en une ligne.
3. **Relire la fiche avant le backlog** (toi-même, sans agent) :
   - **Besoin et périmètre** : quel utilisateur, quel parcours de `cadrage.md` ; le plus petit ensemble qui rend le service, avec ce qui reste dehors ou pour plus tard (et à quel jalon).
   - **Architecture** : si la fiche modifie une décision `D-` ou un contrat de `modules/`, le dire ; une contradiction se règle par une révision explicite (`skills/outiller/matrice-decision.md`, « Lever un blocage »), et c'est souvent le signe qu'il faut `/kit:concevoir` (étape 6).
   - La personne peut demander une relecture par `kit:critique` pour une fiche importante ; sinon, aucun agent à ce stade : la relecture indépendante vient à `/kit:validate`.
4. **Questions** : les **questions de délimitation** de `skills/outiller/matrice-decision.md` qui n'ont pas de réponse écrite, puis les questions ouvertes de la fiche, en une liste numérotée. Attendre les réponses.
   Avec un gestionnaire de tickets (`rules.md` → Suivi des tickets) : si la fonctionnalité vient d'un ticket, le citer dans la fiche et sur la ligne du backlog ; sinon, si le réglage en fait un ticket : sur la branche principale, il sera créé à la prochaine synchronisation (`/kit:tickets`) ; sur une branche de tâche, proposer de créer celui de cette tâche seulement, plan montré (`skills/tickets/SKILL.md`, « Sur une branche de tâche »).
5. **Backlog** : ajouter dans `documentation/pilotage/tasks.md` :
   `- [ ] <Nom lisible> — jalon: <n°> — priorité: normale — dépend de: <…> — voir documentation/features/<nom>.md`
   Avec des sprints (`pilotage/planning.md`), la nouvelle tâche reste au backlog : elle n'entre dans le sprint en cours que si la personne le décide, en sortant autant de travail qu'elle en ajoute (`/kit:sprint`).
6. **Conception d'abord ?** Si la fonctionnalité touche plusieurs modules, crée ou change une interface entre parties, migre des données ou serait difficile à défaire : recommander `/kit:concevoir` avant le plan, et reprendre ensuite à l'étape 7 en s'appuyant sur le document de conception.
7. **Plan** : une fois les réponses reçues, proposer le plan d'implémentation (étapes cochables, dans la fiche) ; chaque critère d'acceptation doit être couvert par une étape, y compris l'écriture de sa preuve. Attendre la validation avant de coder. Une fois validé, passer la tâche en 🟡 dans `tasks.md` (travail en parallèle : créer d'abord la branche de la tâche, y déclarer la tâche avec `par:` et `branche:`, puis committer et pousser cette déclaration aussitôt pour que les autres la voient ; une décision ou exigence nouvelle y prend un numéro provisoire étiqueté, voir `finish/integrer.md`) ; si `git status` montre du travail non commité étranger à la tâche, proposer de le commiter à part avant d'écrire la première ligne.
8. Si un brouillon a été utilisé, rappeler de le supprimer de `documentation/pilotage/inbox/` une fois la fiche validée.

---
name: continue
description: Réalise l'étape suivante non cochée de la tâche en cours, la vérifie, la coche, et enchaîne tant qu'aucune décision humaine n'est nécessaire. À utiliser sur « continue », « on reprend », « étape suivante ».
---

1. Relis `documentation/pilotage/tasks.md` : tâche 🟡 en cours et sa prochaine étape non cochée. Si plusieurs tâches sont en cours, prendre celle de la branche courante (`git branch --show-current`, marque `branche: <nom>`) ; si aucune ne correspond, demander laquelle reprendre plutôt que de deviner.
2. Relis la fiche `documentation/features/<nom>.md` si la tâche y renvoie, et `documentation/rules.md` en cas de doute.
3. Réalise **exactement** l'étape suivante. Ne demande confirmation que pour une action destructive ou irréversible.
4. Ne modifie que les fichiers du périmètre. Hors périmètre nécessaire → le signaler et créer une tâche, sans dévier.
5. Vérifie ce que tu viens de faire (lancer, tester, relire la sortie) avant de cocher.
6. Coche l'étape dans `documentation/pilotage/tasks.md` (et dans la fiche) **avant** de passer à la suivante.
7. Enchaîne les étapes tant qu'aucune décision humaine n'est nécessaire. Après la dernière, propose `/kit:validate` puis `/kit:finish`.

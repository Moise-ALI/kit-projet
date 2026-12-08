# Déployer : recette, production, retour arrière

Déployer, c'est mettre une version de votre projet là où elle sert : un serveur de **recette** pour l'essayer, la **production** pour les utilisateurs. Le kit ne choisit pas votre hébergeur ni votre outil : il demande comment vous déployez, vous aide à l'écrire, et vérifie qu'on peut revenir en arrière.

## La question du lancement

Avec les questions sur git, `/kit:init-projet` demande si le projet se déploie, où, et comment :

| Niveau | Ce que c'est | Pour qui |
|---|---|---|
| Aucun | Rien ne tourne ailleurs que sur votre poste | Bibliothèque, outil local, documents |
| Manuel, par un script | Un script versionné que vous lancez, procédure dans `dev.md` | Le point de départ de tout projet qui se déploie |
| Continu | Le serveur de code lance ce script : en recette à chaque fusion, en production sur une étiquette de version, après votre accord | Déploiements fréquents, travail à plusieurs |

Le choix est noté dans `documentation/rules.md` (section « Environnements et déploiement »). Un projet existant se règle avec `/kit:init-projet` en mode « mise à niveau ». Si rien n'est encore à déployer, le choix attend le jalon de la mise en ligne.

## Ce que le kit met en place

- **Un script d'abord.** On n'automatise qu'un déploiement qui marche à la main. Le pipeline lance ce même script : le jour où le serveur de code est en panne, vous déployez encore.
- **Un pipeline** (GitHub Actions ou GitLab CI) qui ne déploie que ce qui a passé les contrôles : la recette à chaque fusion sur la branche principale, la production quand vous posez une étiquette de version (`v1.4.0`).
- **Une production qui ne part que de la branche principale**, et **votre accord avant**, donné sur le serveur de code (règle de l'environnement `production`) ou, si votre offre GitHub ou GitLab ne le permet pas, par des étiquettes de version que vous seul pouvez poser. Le kit vous fait **prouver** que cet accord est bien exigé, au lieu de le supposer.
- **L'IA ne déploie pas par défaut** : l'autonomie réglée par `/kit:init-projet` dit ce qu'elle peut faire (rien, la recette seulement, la production sur votre accord à chaque fois), et des garde-fous l'empêchent de poser une étiquette ou d'approuver à votre place. Elle ne donne jamais l'accord.
- **Les secrets hors du dépôt**, rangés par environnement sur le serveur de code. Une demande de fusion ne les voit jamais.
- **Une vérification après chaque déploiement** : le site doit annoncer la version attendue ; sinon le pipeline échoue, et quelqu'un est prévenu.
- **La surveillance écrite** dans `dev.md` : où lire les journaux, qui reçoit l'alerte, qui regarde après une mise en production.

Les réglages du serveur de code (personnes qui donnent l'accord, étiquettes protégées) se font par vous ; le kit les explique pas à pas.

## Le retour arrière

`dev.md` dit, en étapes qu'une autre personne peut suivre seule : comment voir la version qui tourne, comment redéployer la précédente, ce qui ne revient pas en arrière tout seul (données migrées, e-mails partis, paiements) et que faire pour chacun.

Surtout, **on l'essaie** en recette avant la première mise en production, puis après chaque changement du script ou du pipeline. L'essai est noté dans `dev.md`, avec la version du script essayé. Sans essai, `/kit:livrer` répond « pas prêt » pour une mise en production : une procédure jamais essayée ne marche pas le jour où on en a besoin.

Pas de serveur de recette ? L'essai se fait sur une copie locale ou un conteneur. À défaut, vous pouvez noter « risque accepté » : c'est votre décision, `/kit:livrer` la rappelle sans bloquer.

## Qui relit

Avant le premier déploiement, puis à chaque `/kit:livrer`, l'IA déroule une liste de vérifications d'exploitation sur le pipeline, le script et la procédure, et le relecteur `kit:critique` les relit. Ils cherchent ce qui vous réveillerait la nuit : secret exposé, production sans accord, migration qui empêche de revenir en arrière, panne qui passe inaperçue.

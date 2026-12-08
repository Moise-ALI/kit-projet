# Qui est consulté, qui bloque, qui décide

Le kit n'a qu'un relecteur indépendant, `kit:critique` : il donne un **avis** ; une seule personne décide. Le reste du travail (besoin, périmètre, priorités, cohérence de l'architecture, tests, accessibilité, exploitation) est fait par la session elle-même, avec les fichiers du projet et les grilles du kit. Un regard extérieur ne vaut son coût (un contexte complet à chaque lancement) que là où le biais de celui qui a fait le travail est le vrai risque : la sécurité d'un code, et une proposition qu'on va adopter.

## Les règles du jeu

1. **Un seul orchestrateur** : la session qui exécute la commande. Elle lance `kit:critique` avec ce qu'il doit relire et les fichiers utiles, jamais son propre raisonnement.
2. **Des avis, pas des décisions.** L'agent ne modifie rien. Ce qu'il propose devient vrai quand la personne qui décide l'accepte.
3. **Un seul décideur humain** par décision : le responsable du projet nommé dans `cadrage.md` ; pour un module qui a son responsable (`modules/`), celui-ci.
4. **Bloquer** : un ❌ de `kit:critique` empêche de présenter la proposition comme prête. L'orchestrateur n'a que deux réponses possibles : « corrigé », ou « question pour la personne ». Accepter un bloquant tel quel revient à la personne, par écrit et signé (« objection X acceptée telle quelle, parce que…, par <prénom>, le <date> »), à l'endroit que dit « Lever un blocage ».
5. **Deux tours au plus.** S'il reste un bloquant corrigé, l'agent reçoit le texte exact de ses bloquants et la proposition corrigée, sans les réponses de l'orchestrateur, et dit « levé » ou « non levé » pour chacun. Un point nouveau à ce tour est un ⚠️, jamais un bloquant. Ensuite, ce qui reste va à la personne.

## Lever un blocage

| Blocage | Ce qui le lève |
|---|---|
| Demande hors cadrage, ou contraire à une exclusion | Une révision du cadrage (`/kit:cadrage`) ; jamais une ligne dans la fiche |
| Décision `D-` contredite | Une nouvelle décision qui remplace l'ancienne (« Remplacée par D-0nn »), ou la proposition qui s'adapte |
| Contrat de module contredit | Le contrat révisé dans la fiche du module, par son responsable, ou la proposition qui s'adapte |
| Tout autre bloquant | Une correction, ou l'acceptation écrite et signée par la personne dans la fiche, le document de conception ou le rapport de livraison |

## Questions de délimitation

Avant une décision (fiche, conception, révision du cadrage), l'orchestrateur vérifie que ces questions ont une réponse écrite. Il ne pose que celles qui manquent **et dont la réponse change le livrable**, en une fois, sans supposer la réponse.

- **Pour qui, pour quoi** : quel utilisateur, quel problème, quelle exigence du cadrage ?
- **Le livrable** : qu'est-ce qui sera montré, et à quoi verra-t-on que c'est réussi ?
- **Dedans, dehors** : qu'est-ce qui n'en fait pas partie, même si c'est tentant ?
- **Contraintes** : échéance, technique imposée, données existantes à reprendre ?
- **Difficile à défaire** : un choix qu'on regrettera cher (données, format public, dépendance) ?

## Quand lancer `kit:critique`

| Moment | Commande | Ce qu'il relit | Taille de projet |
|---|---|---|---|
| Clore une tâche | `/kit:validate` | le diff, dès qu'il touche autre chose que de la prose | tous |
| Concevoir, choix difficile à défaire | `/kit:concevoir` | le document de conception | tous |
| Fin du cadrage, demande hors périmètre | `/kit:cadrage` | `cadrage.md` et `architecture.md` | moyens et grands |
| Livrer | `/kit:livrer` | le diff depuis la dernière livraison, centré sur l'assemblage | tous |

Ailleurs (fiche, sprint), aucun agent d'office : la personne peut en demander un. Un agent propre au projet (conformité d'un secteur, par exemple) s'ajoute dans `documentation/outillage.md`, avec le moment où il est lancé et s'il peut bloquer.

Coût par fiche : un lancement (`/kit:validate`), deux avec une conception.

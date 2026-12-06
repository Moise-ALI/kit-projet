# Qui est consulté, qui bloque, qui décide

Les sous-agents du kit donnent des **avis** ; une seule personne décide. Ce fichier dit, pour chaque type de décision, quels agents sont consultés, lesquels peuvent bloquer, qui tranche, et comment la session les convoque sans qu'ils se parlent ni tournent en rond. Les commandes `/kit:cadrage`, `/kit:feature`, `/kit:concevoir`, `/kit:sprint`, `/kit:validate` et `/kit:livrer` suivent ces règles ; `/kit:outiller` les ajuste au projet.

## Les règles du jeu

1. **Un seul orchestrateur** : la session qui exécute la commande. Elle convoque les agents, leur donne la proposition et les fichiers, jamais son propre raisonnement, et rassemble leurs avis.
2. **Les agents ne se parlent jamais.** Aucun ne lit le rapport d'un autre ; aucun ne convoque un autre agent. S'ils se contredisent, l'orchestrateur le montre à la personne.
3. **Des avis, pas des décisions.** Un agent ne modifie rien. Ce qu'il propose devient vrai quand la personne qui décide l'accepte.
4. **Un seul décideur humain** par décision : le responsable du projet nommé dans `cadrage.md`, une fois pour toutes ; pour un module qui a son responsable (`modules/`), celui-ci ; un changement qui touche plusieurs modules de responsables différents, le responsable du projet. On ne redemande pas « qui décide » à chaque fiche.
5. **Bloquer** : un avis bloquant est un 🔴 (produit, architecte, contradicteur) ou un ❌ (relecteur, sécurité, exploitation, testeur). La proposition ne peut pas être présentée comme prête tant qu'il n'est pas levé. **Seules deux réponses de l'orchestrateur sont possibles** : « corrigé », ou « question pour la personne ». Accepter un bloquant tel quel est réservé à la personne qui décide, par écrit et signé (« objection X acceptée telle quelle, parce que…, par <prénom>, le <date> »), à l'endroit que dit « Lever un blocage ». Rien ne bloque en silence, rien ne passe en silence.
6. **Tours bornés** : au plus deux.
   - Tour 1 : les agents utiles, en même temps, sur la même proposition.
   - L'orchestrateur corrige ce qu'il accepte et répond à chaque objection : corrigé, question pour la personne, ou, pour un avis non bloquant seulement, accepté tel quel avec la raison.
   - Tour 2, seulement s'il reste un bloquant corrigeable : le même agent reçoit **le texte exact de ses bloquants du tour 1 et la proposition corrigée**, sans les réponses de l'orchestrateur. Son mandat : dire « levé » ou « non levé » pour chacun. Un point nouveau qu'il remarque est un 🟠, jamais un bloquant.
   - Après deux tours, plus d'agent : ce qui reste va à la personne, sous forme de choix avec la recommandation de l'orchestrateur.
7. **Proportionné** : la colonne « Taille » de la matrice dit à partir de quelle taille de projet (`cadrage.md`) un agent est convoqué d'office ; en dessous, seulement si la personne le demande. Chaque lancement coûte un contexte complet.

## Lever un blocage

| Blocage | Ce qui le lève |
|---|---|
| Demande hors cadrage, ou contraire à une exclusion | Une révision du cadrage (`/kit:cadrage`, « Réviser le cadrage ») : `cadrage.md` dit ensuite vrai. Jamais une ligne dans la fiche |
| Décision `D-` contredite | Une nouvelle décision qui remplace l'ancienne (« Remplacée par D-0nn » dans `architecture.md`), ou la proposition qui s'adapte |
| Contrat de module contredit | Le contrat révisé dans la fiche du module (`modules/`), par son responsable, ou la proposition qui s'adapte |
| Tout autre bloquant | Une correction, ou l'acceptation écrite et signée par la personne dans la fiche, le document de conception ou le rapport de livraison |

Le deuxième tour ne sert qu'aux bloquants qu'une correction de la proposition peut lever ; les trois premiers vont directement à la personne.

## Questions de délimitation

Avant une décision (fiche, conception, révision du cadrage), l'orchestrateur vérifie que ces questions ont une réponse écrite (dans la demande, `cadrage.md`, la fiche, `questions.md`). Il ne pose que celles qui manquent **et dont la réponse change le livrable**, en une fois, sans supposer la réponse. Pour un petit projet, il ne les pose que si la fiche ne peut pas s'écrire sans elles.

- **Pour qui, pour quoi** : quel utilisateur, quel problème, quelle exigence du cadrage ?
- **Le livrable** : qu'est-ce qui sera montré à la fin, et à quoi verra-t-on que c'est réussi ?
- **Dedans, dehors** : qu'est-ce qui n'en fait pas partie, même si c'est tentant ?
- **Contraintes** : échéance, technique imposée, données existantes à reprendre ?
- **Difficile à défaire** : y a-t-il un choix qu'on regrettera cher (données, format public, dépendance) ?

## La matrice

C = consulté · **B** = consulté, peut bloquer. Taille : p = tous les projets, m = moyens et grands, g = grands seulement.

| Décision | Commande | Agents | Taille | Décide |
|---|---|---|---|---|
| Cadrage initial | `/kit:cadrage`, conclusion | contradicteur **B** | m | Responsable du projet |
| Révision du cadrage, demande hors périmètre | `/kit:cadrage`, révision | produit C ; contradicteur **B** pour une demande hors périmètre | m | Responsable du projet |
| Fiche de fonctionnalité | `/kit:feature` | produit C (m) ; architecte **B** (m, si la fiche nomme une décision `D-` qu'elle modifie ou un contrat de `modules/`, et qu'aucune conception n'est recommandée) ; ux C (écrans, sur demande) ; testeur C (sur demande) | voir agents | Responsable du projet |
| Conception, contrat entre modules, choix technique difficile à défaire | `/kit:concevoir` | architecte **B** (m) ; contradicteur **B** ; testeur C ; sécurité **B** (accès, données personnelles, surface exposée) ; exploitation **B** (déploiement, infrastructure, migration) | p | Responsable du projet ou du module |
| Planifier un sprint | `/kit:sprint planifier` | produit C | m | Responsable du projet |
| Clore une tâche | `/kit:validate` | relecteur **B** ; sécurité **B** dès que du code change | p | La personne qui clôt |
| Livrer, mettre en production | `/kit:livrer` | sécurité **B** ; exploitation **B** (projet déployé) ; testeur C ; ux C (interface) | p | Responsable du projet |

Un choix technique difficile à défaire (dépendance structurante, stockage, découpage) passe par `/kit:concevoir`, même court : c'est là qu'il est critiqué. Un agent propre au projet (`.claude/agents/`, par exemple conformité d'un secteur) s'ajoute à cette table dans `documentation/outillage.md`, avec sa ligne et son éventuel pouvoir de blocage.

## Combien de lancements

Pour se faire une idée du coût, par fiche :
- **Petit projet** : `/kit:validate` seulement, 1 ou 2 lancements (relecteur, sécurité).
- **Moyen projet, sans conception** : produit, parfois architecte, puis validate : 3 ou 4 lancements.
- **Grand projet, avec conception** : produit à la fiche ; à la conception, architecte, contradicteur et testeur, plus sécurité ou exploitation selon le sujet ; puis validate. Une fiche qui reprend une conception validée ne relance ni produit ni architecte. Compter 6 à 8 lancements, et un ou deux de plus si un deuxième tour est nécessaire.

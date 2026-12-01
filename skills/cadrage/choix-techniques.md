# Conduire un choix technique

Un choix technique se décide avec la personne et s'écrit pour ceux qui viendront après. Il ne se prend jamais en silence.

## Méthode

1. **Partir des contraintes**, pas des goûts : ce qui est imposé (organisation, existant, hébergement), ce que l'équipe sait maintenir, les exigences de qualité (phase 7), le délai.
2. **Demander d'abord la préférence** à un profil technique ; à un profil non technique, ne demander que ce qu'il peut savoir (« qui s'en occupera ensuite ? », « l'organisation impose-t-elle un hébergeur ? »).
3. **Recommander une option**, avec deux ou trois raisons liées aux contraintes du projet, et citer les alternatives sérieuses avec ce qui les écarte. Une seule recommandation, pas un catalogue.
4. **Préférer l'éprouvé** : une technologie répandue, documentée, que l'équipe ou le marché sait maintenir, plutôt que la plus récente. Le moins de briques possible pour la première version ; chaque dépendance ajoutée est un coût de maintenance.
5. **Dire les conséquences** en termes concrets : ce que le choix rend facile, ce qu'il rend difficile ou coûteux plus tard, ce qu'il coûte chaque mois, s'il est facile d'en changer.
6. **Faire valider**, puis écrire la décision. « Choisis pour moi » est une réponse acceptable : la décision est alors notée « recommandée par l'IA, acceptée par <prénom> ».

## Pour un profil non technique

Traduire chaque choix en question d'usage ou de coût :

| Choix technique | Question à poser à la place |
|---|---|
| Application web, mobile ou de bureau | Où et sur quoi les gens l'utiliseront-ils ? Faut-il l'installer ? |
| Base de données | Combien d'informations, et faut-il les retrouver, les trier, les croiser ? |
| Hébergement | Qui paie le serveur, qui s'en occupe, les données peuvent-elles sortir de l'organisation ou du pays ? |
| Authentification | Les utilisateurs ont-ils déjà un compte dans l'organisation ? Faut-il qu'ils en créent un ? |
| Cadre ou outil « sans code » | Qui fera évoluer l'outil après vous ? |

## Écrire la décision

Dans `documentation/architecture.md`, section Décisions, une ligne par décision, numérotée et jamais renumérotée :

| N° | Date | Décision | Raison | Écarté | Statut |
|---|---|---|---|---|---|
| D-001 | AAAA-MM-JJ | Base PostgreSQL | Données liées entre elles, l'hébergeur de l'organisation la fournit | SQLite (plusieurs utilisateurs simultanés), MongoDB (données très relationnelles) | Validée / À confirmer / Remplacée par D-0nn |

Une décision qui change ne s'efface pas : elle passe en « Remplacée par D-0nn » et la nouvelle explique pourquoi.

Une décision qui impose une manière de coder (« toutes les dates en UTC », « pas de requête dans les contrôleurs ») s'ajoute aussi à `rules.md`. Une commande qui en découle (lancer, tester) va dans `dev.md` et peut devenir un capteur.

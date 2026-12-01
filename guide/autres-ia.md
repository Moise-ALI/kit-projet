# Avec une autre IA, ou sans IA

Le kit a deux couches :

- **la méthode** : `AGENTS.md` et le dossier `documentation/`, du markdown simple. Elle sert avec n'importe quel assistant, et avec personne : un humain peut la suivre à la main ;
- **l'outillage** : les commandes `/kit:…`, les contrôles automatiques et les relecteurs. Ils n'existent que dans Claude Code.

Un projet équipé par le kit reste donc utilisable par un collègue qui travaille avec un autre outil.

## Avec Codex, Cursor, GitHub Copilot, Gemini CLI…

`AGENTS.md` est le fichier de consignes standard que la plupart de ces assistants lisent d'eux-mêmes à la racine du projet. S'il ne le fait pas, commencer la session par : « Lis AGENTS.md et suis sa méthode. »

`AGENTS.md` décrit la méthode en clair : ce qu'il faut lire, dans quel ordre, et comment traiter chaque situation. Les demandes en langage courant suffisent :

| Vous dites | L'assistant fait (équivalent de) |
|---|---|
| « Où en est-on ? » | Relit règles, tâches, contexte, historique, et résume (`/kit:start`) |
| « Nouvelle fonctionnalité : … » | Crée la fiche depuis `features/_template.md`, pose ses questions, propose un plan (`/kit:feature`) |
| « On continue » | Réalise l'étape suivante, la vérifie, la coche (`/kit:continue`) |
| « J'ai un bug : … » | Le reproduit, explique la cause, propose un plan (`/kit:bug`) |
| « Relis ce qu'on a fait » | Relit le diff au regard de `rules.md` et des critères d'acceptation (`/kit:validate`, sans relecteurs indépendants) |
| « On clôt » | Met à jour tâches, historique, décisions, propose le commit (`/kit:finish`) |

Ce qui manque hors de Claude Code :

- **les garde-fous ne bloquent rien** : l'assistant est prié de les respecter (c'est écrit dans `AGENTS.md`), mais rien ne l'y oblige ;
- **les capteurs ne se lancent pas tout seuls** : l'assistant doit lancer les commandes de `capteurs.json` lui-même, ce qu'`AGENTS.md` lui demande ;
- **pas de relecture indépendante** : on peut l'approcher en ouvrant une nouvelle conversation et en lui demandant de relire le diff.

## Sans IA

Le dossier `documentation/` est une documentation de projet ordinaire : `documentation/README.md` en donne la carte. Pour participer à la méthode, il suffit de tenir `pilotage/tasks.md` et `pilotage/history.md` à jour, et de noter les décisions dans `architecture.md`.

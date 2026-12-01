# API ou service (utilisé par d'autres programmes)

## Utilisateurs et parcours
- ★ Qui appelle l'API : une application de l'équipe, des partenaires, le public ? Combien de clients différents ?
- ★ Les opérations principales, avec un exemple d'appel et de réponse attendue.

## Périmètre
- Faut-il une documentation publique de l'API, un environnement de test pour les clients ?
- Webhooks ou notifications vers les clients ?

## Données
- Format d'échange (JSON le plus souvent) ; pagination des listes ; dates et fuseaux horaires.

## Qualité
- ★ Authentification des clients (clé d'API, OAuth, jeton de l'organisation) et droits par client.
- Débit attendu (appels par seconde ou par jour), limites par client.
- Gestion des versions : comment faire évoluer l'API sans casser les clients existants ?
- Que doit recevoir un client en cas d'erreur (format, codes) ?

## Technique
- Style : REST, GraphQL, RPC ? Recommander REST par défaut.
- Contrat décrit par un schéma (OpenAPI) écrit avant ou généré depuis le code ?
- Journalisation et suivi des appels (qui a appelé quoi, temps de réponse).

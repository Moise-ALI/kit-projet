# Environnement de développement

## Prérequis

-

## Variables d'environnement

> Noms et rôle uniquement — jamais les valeurs. Les valeurs vivent dans `.env.local` (hors git).

| Variable | Rôle |
|---|---|
| | |

## Commandes courantes

```bash
# Installer

# Démarrer

# Tester

# Base de données / migrations

# Cache
```

## Contrôles

<Les commandes de vérification du projet (syntaxe, analyse statique, audit des dépendances). Celles de `documentation/capteurs.json` sont lancées automatiquement par le plugin kit ; les lister ici pour pouvoir les lancer à la main.>

## Tests

<Comment lancer les tests ; ce qui est couvert ; ce qui ne l'est pas encore.>

## Déploiement et retour arrière

<Seulement si le projet se déploie à la main ou en continu (`rules.md` → « Environnements et déploiement ») ; sinon, supprimer cette section. Écrit pour qu'une autre personne le fasse seule ; voir `skills/outiller/deploiement-continu.md` du kit.>

- Voir la version qui tourne : <adresse de santé ou commande>
- Déployer : <`bin/deployer <environnement> <version>`, ou pipeline et ce qui le déclenche ; accord exigé pour la production>
- Revenir à la version précédente : <étapes>
- Ce qui ne revient pas tout seul : <migrations (sauvegarde et restauration), fichiers, e-mails, paiements, et que faire pour chacun>
- Durée, et qui prévenir : <…>
- Secrets : <noms, environnement, date du prochain renouvellement de la clé de déploiement>
- Journaux : <où, combien de temps gardés>
- Alerte : <qui est prévenu, comment, quand un déploiement échoue ou que l'application tombe>
- Après une mise en production : <qui regarde quoi, pendant combien de temps>
- Dernier essai du retour arrière : <date, versions, durée, où (recette ou copie), commit du script et du pipeline essayés / « non essayé, risque accepté le <date> par <qui> »>

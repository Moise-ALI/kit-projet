# Correspondance entre les réponses et les réglages de Claude Code

Tous les réglages vont dans un même objet JSON (fichier de settings du niveau choisi). Syntaxe des règles : `Outil(motif)`, `*` en fin de motif couvre la suite de la commande ; `Edit(chemin)` couvre toute écriture de fichier, `Read(chemin)` toute lecture ; `~/` désigne le dossier personnel. Ordre de priorité : une règle `deny` l'emporte toujours, puis `ask`, puis `allow`.

Sous Windows, chaque règle `Bash(...)` se double d'une règle `PowerShell(...)` au même motif : Claude Code y dispose des deux shells.

## Où l'IA peut écrire et lire

**Écriture limitée au projet** (tous les profils) :
```json
{ "permissions": { "blockWritesOutsideWorkingDirectories": true } }
```
Effet : les outils d'écriture de Claude Code refusent tout fichier hors du dossier du projet (et des dossiers ajoutés), et refusent aussi de modifier les réglages de Claude Code eux-mêmes. Les commandes shell ne sont pas couvertes : voir « Sandbox ».

**Dossiers sensibles jamais lus** (tous les profils) :
```json
{ "permissions": { "deny": ["Read(~/.ssh/**)", "Read(~/.aws/**)", "Read(~/.azure/**)", "Read(~/.config/gcloud/**)", "Read(~/.gnupg/**)", "Read(~/.kube/**)", "Read(~/.docker/config.json)", "Read(**/.env)", "Read(**/.env.*)"] } }
```
Retirer `Read(**/.env)` si le projet garde un `.env` d'exemple sans secret que l'IA doit lire (le nommer alors `.env.example` et ajouter `"Read(**/.env.example)"` dans `allow`).

**Lecture limitée au projet** (profil encadré) :
```json
{ "permissions": {
    "blockReadsOutsideWorkingDirectories": true,
    "additionalDirectories": ["~/.claude/plugins"],
    "deny": ["Edit(~/.claude/plugins/**)"]
} }
```
Le dossier des plugins est ajouté pour que l'IA lise encore les fichiers d'appui du kit (modèles, guide) ; l'interdiction d'écriture l'empêche de les modifier. Vérifier le chemin réel des plugins sur la machine.

**Dossier supplémentaire** (un dépôt voisin, des données partagées) : l'ajouter à `additionalDirectories`, en le nommant précisément.

## Modifications de fichiers

| Réponse | Réglage |
|---|---|
| Sur accord, à chaque fois | `"defaultMode": "default"` |
| Librement dans le projet | `"defaultMode": "acceptEdits"` |

(`defaultMode` se place dans `permissions`.)

## Commandes

| Réponse | Réglage |
|---|---|
| Sur accord, à chaque fois | rien dans `allow` |
| Celles du projet librement | `allow` : une règle par commande réelle de `dev.md` et `capteurs.json`, par exemple `"Bash(npm test *)"`, `"Bash(npm run lint *)"`, `"Bash(php -l *)"`, `"Bash(pytest *)"` ; jamais une règle générale comme `"Bash"` ou `"Bash(npm *)"` |
| Mode automatique | `"defaultMode": "auto"`, seulement si Claude Code le propose sur ce compte ; sinon rester sur « celles du projet » |

## Git

Lecture, autorisée dans tous les profils :
```json
{ "permissions": { "allow": ["Bash(git status *)", "Bash(git diff *)", "Bash(git log *)", "Bash(git show *)", "Bash(git branch)", "Bash(git blame *)"] } }
```

Toujours interdit :
```json
{ "permissions": { "deny": ["Bash(git push --force*)", "Bash(git push -f*)", "Bash(git push --mirror*)", "Bash(git reset --hard*)", "Bash(git clean -f*)", "Bash(git filter-branch *)"] } }
```
Une option de force placée après la branche (`git push origin main --force`) échappe aux règles par préfixe : au niveau projet, ajouter aussi le garde-fou `{ "regex": "git push .*(--force|-f\\b)", "raison": "ne jamais réécrire l'historique partagé" }` dans `documentation/garde-fous.json` (à créer ou compléter à la main), et protéger la branche principale côté serveur.

Selon la réponse :

| Réponse | `ask` | `deny` |
|---|---|---|
| Lecture seule | — | `Bash(git add *)`, `Bash(git commit *)`, `Bash(git push *)`, `Bash(git merge *)`, `Bash(git rebase *)`, `Bash(git reset *)`, `Bash(git restore *)`, `Bash(git checkout *)`, `Bash(git switch *)`, `Bash(git stash *)`, `Bash(git cherry-pick *)`, `Bash(git revert *)`, `Bash(git tag *)` |
| Commit sur accord, pas de push | `Bash(git add *)`, `Bash(git commit *)` | `Bash(git push *)` |
| Commit et push sur accord | `Bash(git add *)`, `Bash(git commit *)`, `Bash(git push *)` | — |

## Déploiement

Seulement si le projet se déploie (`rules.md` → « Environnements et déploiement »). Les gestes qui déclenchent un déploiement passent par les identifiants de la personne : le serveur de code ne distingue pas l'IA.

| Réponse | Réglage |
|---|---|
| Interdit | `deny` : `Bash(gh workflow run *)`, `Bash(gh run rerun *)`, `Bash(glab ci run *)`, `Bash(glab job play *)`, `Bash(git push --tags*)`, `Bash(git push --follow-tags*)`, et la commande du script de déploiement (`Bash(bin/deployer *)`) ; plus, au niveau projet, les garde-fous de `skills/outiller/deploiement-continu.md` § 8 (une étiquette poussée par `git push origin v1.2.0` échappe aux règles par préfixe) |
| Recette seulement | Les mêmes `deny`, sauf `ask` : `Bash(bin/deployer recette *)` |
| Production sur accord | `ask` : ces commandes ; garder le garde-fou `pending_deployments` : l'accord d'un environnement reste humain |

## Dépendances et réseau

| Réponse | Réglage |
|---|---|
| Interdit | `deny` : les commandes d'installation du projet, par exemple `Bash(npm install *)`, `Bash(npm i *)`, `Bash(pip install *)`, `Bash(composer require *)`, `Bash(cargo add *)`, `Bash(winget install *)`, `Bash(brew install *)`, `Bash(apt install *)` ; et `WebFetch` |
| Sur accord | `ask` : les mêmes commandes |

## Sandbox (facultatif, protection la plus forte)

Le sandbox de Claude Code fait tourner les commandes shell dans un espace confiné : écriture limitée au projet, réseau limité aux domaines autorisés. Sa disponibilité dépend du système (la commande `/sandbox` dans Claude Code dit s'il est disponible et comment l'installer).
```json
{ "sandbox": { "enabled": true, "network": { "allowedDomains": ["registry.npmjs.org", "pypi.org", "files.pythonhosted.org", "github.com"] } } }
```
Adapter `allowedDomains` aux dépôts de paquets réellement utilisés. À proposer au profil encadré, ou à toute personne qui veut une garantie sur les commandes shell.

## Exemple complet : profil équilibré, niveau projet, projet Node sous Windows

```json
{
  "permissions": {
    "defaultMode": "acceptEdits",
    "blockWritesOutsideWorkingDirectories": true,
    "allow": [
      "Bash(npm test *)", "PowerShell(npm test *)",
      "Bash(npm run lint *)", "PowerShell(npm run lint *)",
      "Bash(git status *)", "Bash(git diff *)", "Bash(git log *)", "Bash(git show *)"
    ],
    "ask": [
      "Bash(git add *)", "Bash(git commit *)", "PowerShell(git add *)", "PowerShell(git commit *)",
      "Bash(npm install *)", "PowerShell(npm install *)"
    ],
    "deny": [
      "Bash(git push *)", "PowerShell(git push *)",
      "Bash(git reset --hard*)", "PowerShell(git reset --hard*)",
      "Read(~/.ssh/**)", "Read(~/.aws/**)", "Read(**/.env)"
    ]
  }
}
```

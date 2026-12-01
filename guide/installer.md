# Installer le kit

Une fois par machine, environ cinq minutes.

## Prérequis

| Outil | Pourquoi | Vérifier |
|---|---|---|
| Claude Code | L'assistant qui utilise le kit (terminal, VS Code, JetBrains ou application de bureau) | `claude --version` |
| git | Récupérer le kit et ses mises à jour, versionner les projets | `git --version` |
| Accès au dépôt | Le dépôt est privé : demander une invitation au mainteneur | Vous voyez le dépôt sur GitHub |
| `gh` (conseillé) | La CLI GitHub : le moyen le plus simple de s'authentifier, sur tous les systèmes | `gh --version` |

Installer ce qui manque :

| Système | git | gh |
|---|---|---|
| Windows | `winget install Git.Git` | `winget install GitHub.cli` |
| macOS | `xcode-select --install` (ou `brew install git`) | `brew install gh` |
| Linux (Debian, Ubuntu) | `sudo apt install git` | `sudo apt install gh` (ou voir cli.github.com) |

Puis, une fois : `gh auth login` (choisir GitHub.com, HTTPS, et se connecter par le navigateur).

## Installer

Choisir un dossier où garder le kit (par exemple `~/outils/kit-projet`, ou `D:\outils\kit-projet` sous Windows), puis :

```
gh repo clone Moise-ALI/kit-projet <dossier>
claude plugin marketplace add <dossier>
claude plugin install kit@kit-projet --scope user
```

`--scope user` rend le kit disponible dans tous vos projets.

Ouvrir ensuite une session Claude Code (n'importe où) et taper :

```
/kit:installer
```

Il pose quelques questions (prénom, profil technique, langue, ton, langue des messages de commit), puis crée vos préférences personnelles dans `~/.claude/CLAUDE.md` et y note les particularités de votre machine. Ce fichier reste chez vous : il n'est jamais envoyé dans le dépôt du kit, et vous pouvez y ajouter vos propres consignes.

Le profil compte : un profil « pas développeur » obtient des explications et des recommandations sur les choix techniques ; un profil expérimenté va droit aux arbitrages.

## Mettre à jour

```
git -C <dossier> pull
claude plugin marketplace update kit-projet
claude plugin update kit@kit-projet
```

Puis `/reload-plugins` dans la session, ou relancer Claude Code. Les nouveautés de chaque version sont dans `CHANGELOG.md`. Quand le modèle de préférences a changé, la note de version le dit : relancer alors `/kit:installer`, qui garde vos réglages.

Ne modifiez pas les fichiers du dossier cloné : la mise à jour suivante entrerait en conflit. Pour personnaliser, voir [Questions fréquentes](faq.md).

## Désinstaller

```
claude plugin uninstall kit@kit-projet
claude plugin marketplace remove kit-projet
```

Les projets gardent leur dossier `documentation/` : il reste lisible et utilisable sans le kit.

## Dépannage

| Symptôme | Cause et solution |
|---|---|
| `gh repo clone` : « Could not resolve to a Repository » | Pas encore d'accès au dépôt : vérifier l'invitation (e-mail GitHub) ou le compte connecté (`gh auth status`) |
| Les commandes `/kit:…` n'apparaissent pas | Relancer Claude Code ou taper `/reload-plugins` ; vérifier avec `claude plugin list` que `kit@kit-projet` est activé |
| La mise à jour n'apporte rien | `git pull` seul ne suffit pas : lancer aussi les deux commandes `claude plugin` ci-dessus |
| Windows : une commande échoue avec des guillemets ou des `$` | Claude Code dispose de PowerShell et de Git Bash ; `/kit:installer` note dans vos préférences lesquels utiliser |

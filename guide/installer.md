# Installer le kit

Une fois par machine, environ cinq minutes.

## Prérequis

| Outil | Pourquoi | Vérifier |
|---|---|---|
| Claude Code | L'assistant qui utilise le kit (terminal, VS Code, JetBrains ou application de bureau) | `claude --version` |
| git | Récupérer le kit et ses mises à jour, versionner les projets | `git --version` |

Installer git s'il manque :

| Système | Commande |
|---|---|
| Windows | `winget install Git.Git` |
| macOS | `xcode-select --install` (ou `brew install git`) |
| Linux (Debian, Ubuntu) | `sudo apt install git` |

Le dépôt du kit est public : aucun compte ni invitation n'est nécessaire pour l'installer.

## Installer

Choisir un dossier où garder le kit (par exemple `~/outils/kit-projet`, ou `D:\outils\kit-projet` sous Windows), puis :

```
git clone https://github.com/Moise-ALI/kit-projet <dossier>
claude plugin marketplace add <dossier>
claude plugin install kit@kit-projet --scope user
```

`--scope user` rend le kit disponible dans tous vos projets.

Ouvrir ensuite une session Claude Code (n'importe où) et demander : « installe mes préférences depuis `global/CLAUDE.md` du kit ». Claude pose quelques questions (prénom, profil technique, langue, ton, langue des messages de commit), puis crée vos préférences personnelles dans `~/.claude/CLAUDE.md` et y note les particularités de votre machine. On peut aussi copier le fichier et remplir les `<…>` à la main. Ce fichier reste chez vous : il n'est jamais envoyé dans le dépôt du kit, et vous pouvez y ajouter vos propres consignes.

Le profil compte : un profil « pas développeur » obtient des explications et des recommandations sur les choix techniques ; un profil expérimenté va droit aux arbitrages.

## Mettre à jour

```
git -C <dossier> pull
claude plugin marketplace update kit-projet
claude plugin update kit@kit-projet
```

Puis `/reload-plugins` dans la session, ou relancer Claude Code. Les nouveautés de chaque version sont dans `CHANGELOG.md`. Quand le modèle de préférences a changé, la note de version le dit : demander alors à Claude de fusionner le nouveau modèle dans votre `~/.claude/CLAUDE.md`, en gardant vos réglages.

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
| Les commandes `/kit:…` n'apparaissent pas | Relancer Claude Code ou taper `/reload-plugins` ; vérifier avec `claude plugin list` que `kit@kit-projet` est activé |
| La mise à jour n'apporte rien | `git pull` seul ne suffit pas : lancer aussi les deux commandes `claude plugin` ci-dessus |
| Windows : une commande échoue avec des guillemets ou des `$` | Claude Code dispose de PowerShell et de Git Bash ; notez dans vos préférences (`~/.claude/CLAUDE.md`, section « Cette machine ») lesquels utiliser |

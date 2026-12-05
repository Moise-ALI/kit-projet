// Conventions git d'un projet, déclarées dans documentation/git.json : format des
// messages de commit (Conventional Commits), noms de branche typés, commits
// directs interdits sur la branche principale. Chaque règle est facultative ;
// sans fichier, rien n'est vérifié. Le projet choisit, le kit applique.
import type { Register } from 'claude-code'
import { OUTILS_SHELL } from './garde-fous'

export const FICHIER_GIT = 'documentation/git.json'

export type ConventionsGit = {
  branche_principale: string
  commits_conventionnels: boolean
  branches_typees: boolean
  commits_sur_principale: boolean
}

export const TYPES_DE_COMMIT = ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert']
// Une branche porte le type de son travail ; « conception » sert à /kit:concevoir.
export const TYPES_DE_BRANCHE = ['feat', 'fix', 'docs', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'conception']
const LONGUEUR_MAX_DU_TITRE = 72

const EST_UN_COMMIT = /\bgit\b[^;&|\n]*\bcommit\b/
const TITRE_CONVENTIONNEL = new RegExp(`^(${TYPES_DE_COMMIT.join('|')})(\\([^()\\s][^()]*\\))?!?: \\S`)
const NOM_DE_BRANCHE = new RegExp(`^(${TYPES_DE_BRANCHE.join('|')})/[a-z0-9][a-z0-9._-]*$`)
// Messages écrits par git lui-même (fusion, annulation, retouches) : jamais refusés.
const TITRE_DE_GIT = /^(Merge |Revert "|fixup! |squash! |amend! )/

export function lireConventions(texte: string): ConventionsGit {
  const declare = JSON.parse(texte)
  return {
    branche_principale: declare.branche_principale ?? 'main',
    commits_conventionnels: declare.commits_conventionnels === true,
    branches_typees: declare.branches_typees === true,
    commits_sur_principale: declare.commits_sur_principale !== false,
  }
}

// ---------- message de commit ----------

// Lit la valeur qui suit « -m » : entre guillemets, en here-doc Bash
// (« "$(cat <<'EOF' … EOF)" »), en here-string PowerShell (« @' … '@ ») ou en un mot.
function valeurApres(reste: string): string | undefined {
  const heredoc = /^"\$\(cat <<-?\s*['"]?(\w+)['"]?[^\n]*\n([\s\S]*?)\n\s*\1\b/.exec(reste)
  if (heredoc) return heredoc[2]
  const hereString = /^@(['"])\r?\n([\s\S]*?)\r?\n\1@/.exec(reste)
  if (hereString) return hereString[2]
  if (reste.startsWith('"')) return /^"((?:[^"\\]|\\.)*)"/.exec(reste)?.[1]
  if (reste.startsWith("'")) return /^'([^']*)'/.exec(reste)?.[1]
  return /^[^\s;&|]+/.exec(reste)?.[0]
}

// Titre du commit (première ligne du message), ou undefined quand la commande ne
// le donne pas (éditeur, « -F fichier », « --no-edit ») : on ne vérifie alors rien.
export function titreDuCommit(commande: string): string | undefined {
  const option = /(?:^|\s)(?:-[a-zA-Z]*m|--message)(?:=|\s+|(?=["'@]))/.exec(commande)
  if (!option) return undefined
  const valeur = valeurApres(commande.slice(option.index + option[0].length))
  return valeur?.split(/\r?\n/).find(ligne => ligne.trim() !== '')?.trim()
}

// Rend la raison du refus, ou undefined si le titre respecte la convention.
export function defautDuTitre(titre: string): string | undefined {
  if (TITRE_DE_GIT.test(titre)) return undefined
  if (!TITRE_CONVENTIONNEL.test(titre))
    return `le titre « ${titre} » ne suit pas la convention « <type>(<portée facultative>): <description> », types : ${TYPES_DE_COMMIT.join(', ')}`
  if ([...titre].length > LONGUEUR_MAX_DU_TITRE)
    return `le titre fait ${[...titre].length} caractères, ${LONGUEUR_MAX_DU_TITRE} au plus`
  return undefined
}

// ---------- noms de branche ----------

// Nom de la branche que crée la commande, ou undefined si elle n'en crée pas.
export function brancheCreee(commande: string): string | undefined {
  const creation =
    /\bgit\s+(?:checkout\s+-[bB]|switch\s+(?:-[cC]|--create)|worktree\s+add\s+(?:\S+\s+)*?-[bB])\s+([^\s;&|]+)/.exec(commande) ??
    /\bgit\s+branch\s+([^-\s;&|][^\s;&|]*)/.exec(commande)
  return creation?.[1].replace(/^["']|["']$/g, '')
}

export function defautDuNomDeBranche(nom: string, conventions: ConventionsGit): string | undefined {
  if (nom === conventions.branche_principale || NOM_DE_BRANCHE.test(nom)) return undefined
  return `le nom de branche « ${nom} » ne suit pas la convention « <type>/<nom-court> » (minuscules, chiffres, tirets), types : ${TYPES_DE_BRANCHE.join(', ')}`
}

// ---------- branchement ----------

async function conventionsDuProjet($: any): Promise<ConventionsGit | undefined> {
  const racine = (await $.session.cwd()).replace(/\\/g, '/').replace(/\/+$/, '')
  const fichier = `${racine}/${FICHIER_GIT}`
  if (!(await $.fs.exists(fichier))) return undefined
  return lireConventions(await $.fs.read(fichier))
}

async function git($: any, argv: string[]): Promise<{ ok: boolean; sortie: string }> {
  try {
    const fin = await $.process.run(['git', ...argv], { timeoutMs: 3000 })
    return { ok: fin.exitCode === 0, sortie: String(fin.stdout ?? '').trim() }
  } catch {
    return { ok: false, sortie: '' }
  }
}

// Le premier commit d'un dépôt se fait forcément sur la branche principale.
async function commitSurLaPrincipale($: any, conventions: ConventionsGit): Promise<boolean> {
  if (!(await git($, ['rev-parse', '--verify', '--quiet', 'HEAD'])).ok) return false
  const branche = await git($, ['branch', '--show-current'])
  return branche.ok && branche.sortie === conventions.branche_principale
}

async function defautsDeLaCommande($: any, commande: string, conventions: ConventionsGit): Promise<string[]> {
  const defauts: string[] = []
  const branche = brancheCreee(commande)
  if (branche && conventions.branches_typees) {
    const defaut = defautDuNomDeBranche(branche, conventions)
    if (defaut) defauts.push(defaut)
  }
  if (EST_UN_COMMIT.test(commande)) {
    const titre = titreDuCommit(commande)
    if (titre && conventions.commits_conventionnels) {
      const defaut = defautDuTitre(titre)
      if (defaut) defauts.push(defaut)
    }
    if (!conventions.commits_sur_principale && (await commitSurLaPrincipale($, conventions)))
      defauts.push(`les commits directs sur « ${conventions.branche_principale} » sont interdits : travailler sur une branche de tâche, puis demande de fusion`)
  }
  return defauts
}

async function verifierLaCommande($: any, e: any, next: any) {
  const commande = String(e.command ?? '')
  if (!EST_UN_COMMIT.test(commande) && !brancheCreee(commande)) return next(e)
  let conventions: ConventionsGit | undefined
  try {
    conventions = await conventionsDuProjet($)
  } catch {
    return { deny: `${FICHIER_GIT} est illisible (JSON invalide ?) : les conventions git n'ont pas pu être vérifiées. Le signaler à l'utilisateur.` }
  }
  if (!conventions) return next(e)
  const defauts = await defautsDeLaCommande($, commande, conventions)
  if (defauts.length === 0) return next(e)
  return { deny: `Refusé par les conventions git du projet (${FICHIER_GIT}) :\n- ${defauts.join('\n- ')}\nCorriger la commande. Si la convention ne convient vraiment pas, le dire à l'utilisateur plutôt que la contourner.` }
}

export const register: Register = on => {
  for (const tool of OUTILS_SHELL) on('tool.call', { tool }, verifierLaCommande)
}

// Garde-fous : règles inviolables d'un projet, déclarées dans
// documentation/garde-fous.json et imposées ici avant chaque écriture ou commande.
// Le projet déclare, le kit applique : ce fichier ne connaît aucune technologie.
import type { Register } from 'claude-code'

export const FICHIER_REGLES = 'documentation/garde-fous.json'
export const FICHIER_CAPTEURS = 'documentation/capteurs.json'
// Les hooks git du projet (conventions de commit) : un script lancé par git lui-même.
export const HOOK_GIT = '.githooks/commit-msg'
const DOSSIER_HOOKS_GIT = '.githooks/'

type FichierProtege = { chemin: string; raison: string }
type CommandeInterdite = { motif?: string; regex?: string; raison: string }
export type Regles = {
  fichiers_proteges: FichierProtege[]
  commandes_interdites: CommandeInterdite[]
}

// Commandes qui lisent sans modifier : elles ont le droit de nommer un fichier protégé.
// Insensible à la casse, comme les commandes PowerShell (Get-Content, get-content…).
const COMMANDES_DE_LECTURE =
  /^(true|echo|cat|head|tail|less|more|wc|ls|stat|file|diff|grep|rg|git (diff|log|show|status|blame)|Get-Content|Get-Item|Get-ChildItem|Select-String|Test-Path|Write-Output)(\s|$)/i
// Commandes qui nomment un fichier sans en changer le contenu : le versionner, le
// rendre exécutable (un hook git qui ne l'est pas serait ignoré sans bruit).
const COMMANDES_SANS_EFFET_SUR_LE_CONTENU = /^(git add|git update-index --chmod=\+x|chmod (u?\+x|755))(\s|$)/

// Les deux shells de Claude Code : une règle qui ne surveillerait que Bash se
// contournerait par PowerShell, le shell principal sous Windows.
export const OUTILS_SHELL = ['Bash', 'PowerShell']

const CONSIGNE =
  "Règle inviolable du projet (documentation/garde-fous.json) : ne pas la contourner par un autre moyen. Si la tâche l'exige vraiment, s'arrêter et l'expliquer à l'utilisateur."

// ---------- chemins ----------

// Windows écrit les chemins avec « \ » : tout est comparé avec « / ».
const enSlashs = (chemin: string) => chemin.replace(/\\/g, '/')

// Un chemin Windows commence par une lettre de lecteur (« d:/… »).
const estCheminWindows = (chemin: string) => /^[a-z]:\//i.test(chemin)

export function cheminDansLeProjet(racine: string, chemin: string): string {
  const base = enSlashs(racine).replace(/\/+$/, '')
  const propre = enSlashs(chemin)
  // Windows ignore la casse : « D:\PROJET » et « d:\projet » sont le même dossier.
  const dansLeProjet = estCheminWindows(base)
    ? propre.toLowerCase().startsWith(`${base.toLowerCase()}/`)
    : propre.startsWith(`${base}/`)
  const relatif = dansLeProjet ? propre.slice(base.length + 1) : propre
  return relatif.replace(/^(\.\/)+/, '')
}

// « * » reste dans un dossier, « ** » traverse les dossiers (« **/*.php » vaut aussi
// à la racine), « dossier/ » protège tout son contenu.
// Insensible à la casse : sous Windows, « Documentation/Garde-Fous.json » est le même
// fichier que « documentation/garde-fous.json ». Ailleurs, protéger un homonyme de
// casse différente est un excès de prudence acceptable pour un garde-fou.
export function motifVersRegex(motif: string): RegExp {
  const complet = motif.endsWith('/') ? `${motif}**` : motif
  const source = enSlashs(complet)
    .replace(/[.+^${}()|[\]]/g, '\\$&')
    .replace(/\*\*\//g, '\u0001')
    .replace(/\*\*/g, '\u0000')
    .replace(/\*/g, '[^/]*')
    .replace(/\?/g, '[^/]')
    .replace(/\u0001/g, '(?:.*/)?')
    .replace(/\u0000/g, '.*')
  return new RegExp(`^${source}$`, 'i')
}

// ---------- règles ----------

// Les fichiers du kit se protègent eux-mêmes dès qu'ils existent : l'un pose les
// interdits, l'autre des commandes lancées automatiquement. Seule une personne les modifie.
export function lireRegles(texte: string, fichiersDuKit: string[]): Regles {
  const declare = JSON.parse(texte)
  const raison = 'ce fichier ne se modifie qu\'à la main, par une personne'
  return {
    fichiers_proteges: [...fichiersDuKit.map(chemin => ({ chemin, raison })), ...(declare.fichiers_proteges ?? [])],
    commandes_interdites: declare.commandes_interdites ?? [],
  }
}

export function fichierProtege(regles: Regles, chemin: string): FichierProtege | undefined {
  return regles.fichiers_proteges.find(regle => motifVersRegex(regle.chemin).test(chemin))
}

export function commandeInterdite(regles: Regles, commande: string): CommandeInterdite | undefined {
  const normalisee = commande.replace(/\s+/g, ' ')
  return regles.commandes_interdites.find(regle =>
    regle.regex ? new RegExp(regle.regex).test(normalisee) : regle.motif !== undefined && normalisee.includes(regle.motif),
  )
}

export function estLectureSeule(commande: string): boolean {
  // Jeter les erreurs (2>/dev/null, 2>$null en PowerShell) ou les joindre à la sortie (2>&1)
  // n'écrit dans aucun fichier.
  const sansRedirectionInoffensive = commande.replace(/\d?>\s*(\/dev\/null|\$null)|\d>&\d/gi, ' ')
  if (sansRedirectionInoffensive.includes('>')) return false
  const etapes = sansRedirectionInoffensive.split(/[;&|\n]+/).map(etape => etape.trim()).filter(Boolean)
  return etapes.every(etape => COMMANDES_DE_LECTURE.test(etape) || COMMANDES_SANS_EFFET_SUR_LE_CONTENU.test(etape))
}

// Lancer un script (« bash bin/controle », « sh outil.sh ») le lit sans le modifier :
// seul son nom, juste après bash ou sh en tête d'étape, cesse de compter. Une option
// (« bash -c … ») n'est pas un script : la commande reste vérifiée en entier.
const LANCEMENT_DE_SCRIPT = /^(bash|sh)\s+(?!-)\S+/

function sansScriptsLances(commande: string): string {
  return commande
    .split(/[;&|\n]+/)
    .map(etape => etape.trim().replace(LANCEMENT_DE_SCRIPT, '$1'))
    .join(' ; ')
}

// Une commande shell peut modifier un fichier protégé (sed -i, rm, mv…) : on la
// refuse dès qu'elle en nomme un, sauf si elle ne fait que lire ou lancer ce fichier.
export function fichierProtegeNomme(regles: Regles, racine: string, commande: string): FichierProtege | undefined {
  if (estLectureSeule(commande)) return undefined
  const mots = sansScriptsLances(commande).split(/[\s;&|<>()"'=]+/).filter(Boolean)
  for (const mot of mots) {
    const regle = fichierProtege(regles, cheminDansLeProjet(racine, mot))
    if (regle) return regle
  }
  return undefined
}

// Avec des hooks git, les contourner ou les débrancher reviendrait à lever les
// conventions du projet : seule une personne le fait.
const RAISON_HOOKS = 'les hooks git du projet (.githooks/) ne se contournent pas et ne se débranchent pas'
export const COMMANDES_INTERDITES_AVEC_HOOKS: CommandeInterdite[] = [
  { regex: '\\bgit\\b[^;&|\\n]*\\s--no-verify\\b', raison: RAISON_HOOKS },
  { regex: '\\bgit\\b[^;&|\\n]*\\bcommit\\b[^;&|\\n]*\\s-[a-zA-Z]*n[a-zA-Z]*(\\s|$)', raison: `${RAISON_HOOKS} (-n vaut --no-verify)` },
  { regex: '^(?!.*--get).*core\\.hooks[pP]ath(?!\\s*[= ]\\s*["\']?\\.githooks/?["\']?(\\s|$))', raison: `${RAISON_HOOKS} (core.hooksPath ne vaut que .githooks)` },
]

// ---------- branchement ----------

const refus = (quoi: string, raison: string) => ({ deny: `Garde-fou : ${quoi} — ${raison}. ${CONSIGNE}` })

// Sans aucun fichier du kit, le projet n'a pas de garde-fou : on laisse passer.
async function reglesDuProjet($: any): Promise<{ racine: string; regles: Regles } | undefined> {
  const racine = await $.session.cwd()
  const base = enSlashs(racine).replace(/\/+$/, '')
  const aDesRegles = await $.fs.exists(`${base}/${FICHIER_REGLES}`)
  const aDesCapteurs = await $.fs.exists(`${base}/${FICHIER_CAPTEURS}`)
  const aDesHooks = await $.fs.exists(`${base}/${HOOK_GIT}`)
  if (!aDesRegles && !aDesCapteurs && !aDesHooks) return undefined
  const presents = [aDesRegles ? FICHIER_REGLES : '', aDesCapteurs ? FICHIER_CAPTEURS : '', aDesHooks ? DOSSIER_HOOKS_GIT : ''].filter(Boolean)
  const texte = aDesRegles ? await $.fs.read(`${base}/${FICHIER_REGLES}`) : '{}'
  const regles = lireRegles(texte, presents)
  if (aDesHooks) regles.commandes_interdites.push(...COMMANDES_INTERDITES_AVEC_HOOKS)
  return { racine, regles }
}

// Un garde-fou en panne (fichier de règles illisible) refuse au lieu de laisser passer.
function enPanne($: any, e: any, next: any) {
  if (next.called) return next(e)
  return { deny: `Garde-fou en panne : ${FICHIER_REGLES} est illisible (JSON invalide ?). Le signaler à l'utilisateur, qui le corrigera à la main.` }
}

async function garderEcriture($: any, e: any, next: any) {
  const projet = await reglesDuProjet($)
  if (!projet) return next(e)
  const chemin = cheminDansLeProjet(projet.racine, String(e.file_path ?? e.notebook_path ?? ''))
  const regle = fichierProtege(projet.regles, chemin)
  return regle ? refus(`${chemin} est protégé`, regle.raison) : next(e)
}

async function garderCommande($: any, e: any, next: any) {
  const projet = await reglesDuProjet($)
  if (!projet) return next(e)
  const interdite = commandeInterdite(projet.regles, e.command)
  if (interdite) return refus('commande interdite', interdite.raison)
  const protege = fichierProtegeNomme(projet.regles, projet.racine, e.command)
  return protege ? refus(`la commande touche ${protege.chemin}, protégé`, protege.raison) : next(e)
}

export const register: Register = on => {
  on('tool.call', { tool: 'Edit' }, garderEcriture).catch(enPanne)
  on('tool.call', { tool: 'Write' }, garderEcriture).catch(enPanne)
  on('tool.call', { tool: 'NotebookEdit' }, garderEcriture).catch(enPanne)
  for (const tool of OUTILS_SHELL) on('tool.call', { tool }, garderCommande).catch(enPanne)
}

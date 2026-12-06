// Reprise : à l'ouverture d'une session, l'état du projet (tâche en cours,
// prochaine étape, bugs, dernière action) est glissé dans le contexte, pour ne
// jamais repartir à froid après une interruption. /kit:start reste le point complet.
import type { Register } from 'claude-code'

const TACHES = 'documentation/pilotage/tasks.md'
const HISTORIQUE = 'documentation/pilotage/history.md'
const ANCIEN_DOSSIER = 'claude/tasks.md'
const HOOK_GIT = '.githooks/commit-msg'
const PLANNING = 'documentation/pilotage/planning.md'
const UN_JOUR_MS = 86_400_000
// Les noms usuels d'une branche principale ; le planning n'y est pas une copie en retard.
const BRANCHES_PRINCIPALES = /^(main|master|trunk|develop)$/
const LONGUEUR_MAX_DES_TACHES = 150
const LIGNES_MAX_DE_LA_TACHE = 12

const sansCommentaires = (texte: string) => texte.replace(/<!--[\s\S]*?-->/g, '')

// Les lignes utiles d'une section « ## … <titre> … », jusqu'au titre suivant.
export function section(texte: string, titre: string): string[] {
  const lignes = sansCommentaires(texte).split(/\r?\n/)
  const debut = lignes.findIndex(ligne => ligne.startsWith('## ') && ligne.includes(titre))
  if (debut < 0) return []
  const suite = lignes.slice(debut + 1)
  const fin = suite.findIndex(ligne => ligne.startsWith('## '))
  return (fin < 0 ? suite : suite.slice(0, fin)).filter(ligne => ligne.trim() !== '')
}

export function derniereAction(historique: string): string {
  const lignes = historique.split(/\r?\n/).filter(ligne => ligne.startsWith('|') && !/^\|\s*(Date|-+)/.test(ligne))
  return lignes.at(-1)?.replace(/^\|\s*|\s*\|$/g, '').replace(/\s*\|\s*/g, ' — ') ?? 'aucune'
}

// Les tâches en cours, une par élément de liste de premier niveau (ses étapes sont indentées dessous).
export function tachesEnCours(enCours: string[]): string[][] {
  const taches: string[][] = []
  for (const ligne of enCours) {
    if (/^- /.test(ligne)) taches.push([ligne])
    else if (taches.length > 0) taches.at(-1)!.push(ligne)
  }
  return taches
}

// La branche déclarée par une tâche (« branche: <nom> »), ou undefined si elle n'en déclare pas.
export function brancheDeLaTache(ligne: string): string | undefined {
  return /branche:\s*`?([^\s`—]+)/i.exec(ligne)?.[1]
}

// Sur un projet mené en parallèle, chaque tâche en cours indique sa branche (« branche: <nom> ») :
// la reprise ne montre que celle de la branche courante, pour ne pas enchaîner sur le travail d'un autre.
// Le nom est comparé en entier : sur « export », la tâche de « export-pdf » n'est pas la bonne.
export function tacheDeLaBranche(enCours: string[], branche?: string): string[] {
  const taches = tachesEnCours(enCours)
  if (taches.length === 0 || !branche) return enCours
  const declarees = taches.filter(t => brancheDeLaTache(t[0]) !== undefined)
  if (declarees.length === 0) return enCours
  const tache = declarees.find(t => brancheDeLaTache(t[0]) === branche)
  if (tache) return tache
  return [`Aucune tâche en cours pour la branche ${branche} ; tâches déclarées sur d'autres branches :`, ...taches.map(t => t[0])]
}

export function resumerPilotage(taches: string, historique: string, branche?: string, alertes: string[] = [], complements: string[] = []): string {
  const enCours = tacheDeLaBranche(section(taches, 'En cours'), branche)
  const etapeSuivante = enCours.find(ligne => /^\s*- \[ \]/.test(ligne))
  const bugsOuverts = section(taches, 'Bugs ouverts').filter(ligne => /^- \[ \]/.test(ligne)).length
  const estTropLong = taches.split(/\r?\n/).length > LONGUEUR_MAX_DES_TACHES
  return [
    "# État du projet à l'ouverture de la session (plugin kit)",
    enCours.length > 0 ? `Tâche en cours :\n${enCours.slice(0, LIGNES_MAX_DE_LA_TACHE).join('\n')}` : 'Tâche en cours : aucune (voir le backlog).',
    `Prochaine étape : ${etapeSuivante?.trim() ?? 'aucune étape non cochée'}`,
    `Bugs ouverts : ${bugsOuverts}`,
    `Dernière action : ${derniereAction(historique)}`,
    ...complements,
    estTropLong ? `Alerte : ${TACHES} dépasse ${LONGUEUR_MAX_DES_TACHES} lignes, proposer d'archiver les tâches terminées.` : '',
    ...alertes.map(alerte => `Alerte : ${alerte}`),
    `Cet état date de l'ouverture de la session : relire ${TACHES} avant d'agir. Au premier échange, le rappeler à l'utilisateur en une ou deux lignes s'il reprend le travail. /kit:start fait le point complet (dérive avec git, travail non commité).`,
  ].filter(Boolean).join('\n')
}

async function lireSiPresent($: any, chemin: string): Promise<string | undefined> {
  return (await $.fs.exists(chemin)) ? $.fs.read(chemin) : undefined
}

// Sans git ou hors d'un dépôt, pas de branche : la reprise montre alors toutes les tâches en cours.
async function brancheCourante($: any): Promise<string | undefined> {
  try {
    const fin = await $.process.run(['git', 'branch', '--show-current'], { timeoutMs: 3000 })
    return fin.exitCode === 0 ? fin.stdout.trim() || undefined : undefined
  } catch {
    return undefined
  }
}

// Une date AAAA-MM-JJ qui existe vraiment (le 2026-02-30 n'existe pas), en millisecondes.
function dateValide(texte: string | undefined): number | undefined {
  const morceaux = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texte ?? '')
  if (!morceaux) return undefined
  const [annee, mois, jour] = morceaux.slice(1).map(Number)
  const ms = Date.UTC(annee, mois - 1, jour)
  const relue = new Date(ms)
  return relue.getUTCFullYear() === annee && relue.getUTCMonth() === mois - 1 && relue.getUTCDate() === jour ? ms : undefined
}

const estUnModele = (valeur: string | undefined) => !valeur || valeur.startsWith('<') || valeur.startsWith('AAAA')

// Le sprint en cours de planning.md (« - Sprint : », « - Du : », « - Au : », « - Objectif : »),
// et une alerte si sa date de fin est passée, ou si elle est illisible (sinon la fin du sprint
// ne serait jamais signalée). Sur une branche de tâche, le planning lu est la copie de la
// branche : la revue a pu être faite depuis sur la branche principale.
export function etatDuSprint(planning: string, aujourdhui: string, surUneBrancheDeTache = false): { ligne?: string; alerte?: string } {
  const lignes = section(planning, 'Sprint en cours').map(ligne => ligne.trim())
  const champ = (nom: string) =>
    lignes.map(ligne => new RegExp(`^[-*]\\s*\\**${nom}\\**\\s*:\\s*\\**\\s*(.+)$`).exec(ligne)?.[1]?.trim()).find(Boolean)
  const date = (nom: string) => champ(nom)?.match(/^\S+/)?.[0]
  const numero = champ('Sprint')
  if (estUnModele(numero)) return {}
  const fin = date('Au')
  if (estUnModele(fin) && estUnModele(date('Du'))) return {}
  const msFin = dateValide(fin)
  if (msFin === undefined)
    return {
      alerte: `${PLANNING} : la date de fin du sprint ${numero} est illisible (« ${champ('Au') ?? 'absente'} », attendu « - Au : AAAA-MM-JJ ») ; la corriger, sinon la fin du sprint ne sera pas signalée.`,
    }
  const objectifEcrit = champ('Objectif')
  const objectif = estUnModele(objectifEcrit) ? 'non écrit' : objectifEcrit
  const aujourdhuiMs = Date.parse(aujourdhui)
  const msDebut = dateValide(date('Du'))
  if (msDebut !== undefined && msDebut > aujourdhuiMs) {
    const dans = Math.round((msDebut - aujourdhuiMs) / UN_JOUR_MS)
    return { ligne: `Sprint ${numero} prévu : commence le ${date('Du')}, dans ${dans} jour${dans > 1 ? 's' : ''} — objectif : ${objectif}` }
  }
  const jours = Math.round((msFin - aujourdhuiMs) / UN_JOUR_MS)
  if (jours < 0)
    return {
      ligne: `Sprint en cours : ${numero} — objectif : ${objectif} — terminé le ${fin}`,
      alerte:
        `le sprint ${numero} s'est terminé le ${fin} et n'a pas eu sa revue : proposer \`/kit:sprint revue\`.` +
        (surUneBrancheDeTache ? ' (Planning lu sur cette branche de tâche : vérifier d\'abord sur la branche principale, la revue y a peut-être été faite ; il suffit alors de mettre la branche à jour.)' : ''),
    }
  const echeance = jours === 0 ? "dernier jour aujourd'hui" : `fin le ${fin}, dans ${jours} jour${jours > 1 ? 's' : ''}`
  return { ligne: `Sprint en cours : ${numero} — objectif : ${objectif} — ${echeance}` }
}

// La date du jour sur la machine, au format des fichiers du kit (AAAA-MM-JJ).
function aujourdhui(): string {
  const date = new Date()
  const deuxChiffres = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`
}

// Un hook git n'agit que si le clone l'a activé : un clone neuf ne l'a jamais fait.
async function alerteHooksInactifs($: any, racine: string): Promise<string | undefined> {
  if (!(await $.fs.exists(`${racine}/${HOOK_GIT}`))) return undefined
  try {
    const fin = await $.process.run(['git', 'config', '--get', 'core.hooksPath'], { timeoutMs: 3000 })
    if (/^\.githooks\/?$/.test(String(fin.stdout ?? '').trim())) return undefined
  } catch {
    // git introuvable : on ne peut pas vérifier, on prévient.
  }
  return "les hooks git du projet (.githooks/) ne sont pas activés dans ce clone : les conventions de commit ne sont pas vérifiées. Proposer à l'utilisateur `git config core.hooksPath .githooks`."
}

async function etatDuProjet($: any): Promise<string | undefined> {
  const racine = (await $.session.cwd()).replace(/\\/g, '/').replace(/\/+$/, '')
  const taches = await lireSiPresent($, `${racine}/${TACHES}`)
  if (taches !== undefined) {
    const branche = await brancheCourante($)
    const surUneBrancheDeTache = branche !== undefined && !BRANCHES_PRINCIPALES.test(branche)
    const sprint = etatDuSprint((await lireSiPresent($, `${racine}/${PLANNING}`)) ?? '', aujourdhui(), surUneBrancheDeTache)
    const alertes = [sprint.alerte, await alerteHooksInactifs($, racine)].filter((alerte): alerte is string => alerte !== undefined)
    const complements = sprint.ligne ? [sprint.ligne] : []
    return resumerPilotage(taches, (await lireSiPresent($, `${racine}/${HISTORIQUE}`)) ?? '', branche, alertes, complements)
  }
  const aUnAncienDossier = await $.fs.exists(`${racine}/${ANCIEN_DOSSIER}`)
  return aUnAncienDossier
    ? "# Projet à migrer (plugin kit)\nCe projet a encore l'ancien dossier `claude/`. Proposer `/kit:init-projet` (migration vers `documentation/`) avant de travailler."
    : undefined
}

// Une reprise en panne ne doit jamais empêcher la session de démarrer.
async function ajouterLaReprise($: any, e: any, next: any) {
  const compose = await next(e)
  const etat = await etatDuProjet($).catch(() => undefined)
  if (!etat) return compose
  return { sections: [...compose.sections, { id: 'kit:reprise', text: etat, scope: 'session' }] }
}

export const register: Register = on => {
  on('prompt.compose', ajouterLaReprise)
}

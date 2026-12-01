// Capteurs : contrôles automatiques d'un projet, déclarés dans
// documentation/capteurs.json. Après chaque modification d'un fichier, les
// commandes qui le concernent sont lancées et leurs erreurs remontent à
// l'assistant ; avant un commit, un contrôle en échec bloque le commit.
// Le projet déclare ses commandes, le kit les lance : aucune technologie ici.
import type { Register } from 'claude-code'
import { FICHIER_CAPTEURS, OUTILS_SHELL, cheminDansLeProjet, motifVersRegex } from './garde-fous'

type Capteur = { nom?: string; commande: string[]; delai_s?: number }
type CapteurDeFichier = Capteur & { fichiers: string }
export type Capteurs = { apres_modification: CapteurDeFichier[]; avant_commit: Capteur[] }

const DELAI_PAR_DEFAUT_S = 60
const LONGUEUR_MAX_DU_RAPPORT = 3000
const EST_UN_COMMIT = /\bgit\b[^;&|\n]*\bcommit\b/

export function lireCapteurs(texte: string): Capteurs {
  const declare = JSON.parse(texte)
  return {
    apres_modification: declare.apres_modification ?? [],
    avant_commit: declare.avant_commit ?? [],
  }
}

export function capteursDuFichier(capteurs: Capteurs, chemin: string): CapteurDeFichier[] {
  return capteurs.apres_modification.filter(capteur => motifVersRegex(capteur.fichiers).test(chemin))
}

// La commande est une liste d'arguments, lancée sans shell : même écriture sous
// Linux et Windows, et aucun risque d'interprétation d'un nom de fichier.
export function commandePour(capteur: Capteur, fichier: string): string[] {
  return capteur.commande.map(argument => argument.replaceAll('{fichier}', fichier))
}

// Garde la fin de la sortie : c'est là que les outils écrivent l'erreur.
const finDe = (texte: string) => texte.trim().slice(-LONGUEUR_MAX_DU_RAPPORT)

// Rend le rapport d'échec, ou undefined si le contrôle passe.
async function lancer($: any, capteur: Capteur, fichier: string): Promise<string | undefined> {
  const commande = commandePour(capteur, fichier)
  const titre = capteur.nom ?? commande.join(' ')
  try {
    const fin = await $.process.run(commande, { timeoutMs: (capteur.delai_s ?? DELAI_PAR_DEFAUT_S) * 1000 })
    if (fin.exitCode === 0) return undefined
    return `Capteur « ${titre} » en échec (code ${fin.exitCode}) :\n${finDe(`${fin.stdout}\n${fin.stderr}`)}`
  } catch (erreur) {
    return `Capteur « ${titre} » impossible à lancer (${String(erreur)}) : le contrôle n'a pas eu lieu, le dire à l'utilisateur.`
  }
}

async function capteursDuProjet($: any): Promise<{ racine: string; capteurs: Capteurs } | undefined> {
  const racine = await $.session.cwd()
  const fichier = `${racine.replace(/\\/g, '/').replace(/\/+$/, '')}/${FICHIER_CAPTEURS}`
  if (!(await $.fs.exists(fichier))) return undefined
  return { racine, capteurs: lireCapteurs(await $.fs.read(fichier)) }
}

async function rapportsApresModification($: any, chemin: string): Promise<string[]> {
  const projet = await capteursDuProjet($)
  if (!projet) return []
  const relatif = cheminDansLeProjet(projet.racine, chemin)
  const rapports: string[] = []
  for (const capteur of capteursDuFichier(projet.capteurs, relatif)) {
    const rapport = await lancer($, capteur, relatif)
    if (rapport) rapports.push(rapport)
  }
  return rapports
}

// La modification est déjà faite quand les capteurs tournent : une erreur ne
// l'annule pas, elle est remise à l'assistant pour qu'il corrige aussitôt.
async function capterApresModification($: any, e: any, next: any) {
  const fait = await next(e)
  if (fait.deny !== undefined || fait.isError) return fait
  let rapports: string[]
  try {
    rapports = await rapportsApresModification($, String(e.file_path ?? e.notebook_path ?? ''))
  } catch {
    rapports = [`${FICHIER_CAPTEURS} est illisible (JSON invalide ?) : aucun contrôle n'a tourné. Le signaler à l'utilisateur, qui le corrigera à la main.`]
  }
  if (rapports.length === 0) return fait
  const consigne = 'Corriger ces erreurs avant de continuer.'
  return { ...fait, context: [...(fait.context ?? []), ...rapports, consigne] }
}

async function capterAvantCommit($: any, e: any, next: any) {
  if (!EST_UN_COMMIT.test(e.command)) return next(e)
  const projet = await capteursDuProjet($)
  if (!projet) return next(e)
  const rapports: string[] = []
  for (const capteur of projet.capteurs.avant_commit) {
    const rapport = await lancer($, capteur, '')
    if (rapport) rapports.push(rapport)
  }
  if (rapports.length === 0) return next(e)
  return { deny: `Commit refusé par les capteurs du projet (${FICHIER_CAPTEURS}) :\n${rapports.join('\n\n')}\nCorriger, ou expliquer à l'utilisateur pourquoi ce n'est pas possible : ne pas contourner.` }
}

// Un fichier de capteurs illisible bloque le commit au lieu de le laisser passer sans contrôle.
function commitSansControle($: any, e: any, next: any) {
  if (next.called) return next(e)
  return { deny: `Commit refusé : ${FICHIER_CAPTEURS} est illisible (JSON invalide ?), les contrôles n'ont pas pu tourner. Le signaler à l'utilisateur.` }
}

export const register: Register = on => {
  on('tool.call', { tool: 'Edit' }, capterApresModification)
  on('tool.call', { tool: 'Write' }, capterApresModification)
  on('tool.call', { tool: 'NotebookEdit' }, capterApresModification)
  for (const tool of OUTILS_SHELL) on('tool.call', { tool }, capterAvantCommit).catch(commitSansControle)
}

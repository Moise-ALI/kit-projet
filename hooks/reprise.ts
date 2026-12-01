// Reprise : à l'ouverture d'une session, l'état du projet (tâche en cours,
// prochaine étape, bugs, dernière action) est glissé dans le contexte, pour ne
// jamais repartir à froid après une interruption. /kit:start reste le point complet.
import type { Register } from 'claude-code'

const TACHES = 'documentation/pilotage/tasks.md'
const HISTORIQUE = 'documentation/pilotage/history.md'
const ANCIEN_DOSSIER = 'claude/tasks.md'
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

export function resumerPilotage(taches: string, historique: string): string {
  const enCours = section(taches, 'En cours')
  const etapeSuivante = enCours.find(ligne => /^\s*- \[ \]/.test(ligne))
  const bugsOuverts = section(taches, 'Bugs ouverts').filter(ligne => /^- \[ \]/.test(ligne)).length
  const estTropLong = taches.split(/\r?\n/).length > LONGUEUR_MAX_DES_TACHES
  return [
    "# État du projet à l'ouverture de la session (plugin kit)",
    enCours.length > 0 ? `Tâche en cours :\n${enCours.slice(0, LIGNES_MAX_DE_LA_TACHE).join('\n')}` : 'Tâche en cours : aucune (voir le backlog).',
    `Prochaine étape : ${etapeSuivante?.trim() ?? 'aucune étape non cochée'}`,
    `Bugs ouverts : ${bugsOuverts}`,
    `Dernière action : ${derniereAction(historique)}`,
    estTropLong ? `Alerte : ${TACHES} dépasse ${LONGUEUR_MAX_DES_TACHES} lignes, proposer d'archiver les tâches terminées.` : '',
    `Cet état date de l'ouverture de la session : relire ${TACHES} avant d'agir. Au premier échange, le rappeler à l'utilisateur en une ou deux lignes s'il reprend le travail. /kit:start fait le point complet (dérive avec git, travail non commité).`,
  ].filter(Boolean).join('\n')
}

async function lireSiPresent($: any, chemin: string): Promise<string | undefined> {
  return (await $.fs.exists(chemin)) ? $.fs.read(chemin) : undefined
}

async function etatDuProjet($: any): Promise<string | undefined> {
  const racine = (await $.session.cwd()).replace(/\\/g, '/').replace(/\/+$/, '')
  const taches = await lireSiPresent($, `${racine}/${TACHES}`)
  if (taches !== undefined) return resumerPilotage(taches, (await lireSiPresent($, `${racine}/${HISTORIQUE}`)) ?? '')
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

import { expect, test } from 'claude-code/testing'

const TACHES = `# Tâches

## 🟡 En cours

<!-- Une seule tâche à la fois -->
- Export PDF des relevés — voir \`documentation/features/export-pdf.md\`
  - [x] Étape 1 — gabarit
  - [ ] Étape 2 — pagination
  - [ ] Étape 3 — recette

## 🐛 Bugs ouverts

- [ ] 🐛 Relevé vide — identifié le 2026-11-10 — priorité: haute
  - Symptôme : division par zéro

## 🔵 Backlog (priorisé)

- [ ] Import Excel — priorité: normale
`
const HISTORIQUE = `# Historique

| Date | Action | Résumé |
|---|---|---|
| 2026-11-09 | Conversion | Première version du script. |
| 2026-11-11 | Correctif : séparateur | Le point-virgule est accepté. |
`

// Le test tient la place du moteur : un prompt d'une section, et les fichiers du projet.
// Sous Windows, le moteur résout « /projet/x » en « C:\projet\x » : on ramène au chemin relatif.
const relatif = (chemin: string) => chemin.replace(/\\/g, '/').replace(/^[a-z]:/i, '').replace('/projet/', '')

function projet(on: any, fichiers: Record<string, string>) {
  on('session.cwd', () => ({ value: '/projet' }))
  on('fs.exists', (_: any, e: any) => ({ value: relatif(e.path) in fichiers }))
  on('fs.read', (_: any, e: any) => ({ value: fichiers[relatif(e.path)] }))
  on('prompt.compose', () => ({ sections: [{ id: 'intro', text: 'socle', scope: 'shared' }] }))
}

// En session, le moteur fournit ces faits ; ici le test les donne.
const DEMANDE = { model: 'm', promptModel: 'm', surfaces: [], tools: [], outputStyle: null, traits: [] }

const reprise = async ($: any) => (await $.prompt.compose(DEMANDE)).sections.find((s: any) => s.id === 'kit:reprise')?.text

test('la reprise donne la tâche, la prochaine étape, les bugs et la dernière action', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': TACHES, 'documentation/pilotage/history.md': HISTORIQUE })

  const texte = await reprise($)

  expect(texte).toContain('Export PDF des relevés')
  expect(texte).toContain('Prochaine étape : - [ ] Étape 2 — pagination')
  expect(texte).toContain('Bugs ouverts : 1')
  expect(texte).toContain('Dernière action : 2026-11-11 — Correctif : séparateur — Le point-virgule est accepté.')
  expect(texte).not.toContain('Une seule tâche à la fois')
  expect(texte).not.toContain('Import Excel')
})

test('sans tâche en cours ni historique, la reprise le dit', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': '# Tâches\n\n## 🟡 En cours\n\n## 🔵 Backlog (priorisé)\n' })

  const texte = await reprise($)

  expect(texte).toContain('Tâche en cours : aucune')
  expect(texte).toContain('Dernière action : aucune')
})

test('un fichier de tâches trop long déclenche une alerte', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': TACHES + '\n'.repeat(160) })

  expect(await reprise($)).toContain('dépasse 150 lignes')
})

test('un ancien dossier claude/ fait proposer la migration', async ($, on) => {
  projet(on, { 'claude/tasks.md': TACHES })

  expect(await reprise($)).toContain('/kit:init-projet')
})

test('un dossier qui n\'est pas un projet du kit ne reçoit rien', async ($, on) => {
  projet(on, {})

  const prompt = await $.prompt.compose(DEMANDE)

  expect(prompt.sections.map((s: any) => s.id)).toEqual(['intro'])
})

const EN_PARALLELE = `# Tâches

## 🟡 En cours

- Export PDF — par: Lea — branche: export-pdf — voir \`documentation/features/export-pdf.md\`
  - [x] Étape 1 — gabarit
  - [ ] Étape 2 — pagination
- Import Excel — par: Sam — branche: import-excel — voir \`documentation/features/import-excel.md\`
  - [ ] Étape 1 — lecture du fichier

## 🔵 Backlog (priorisé)
`

const surLaBranche = (on: any, branche: string) =>
  on('process.run', () => ({ value: { exitCode: 0, stdout: `${branche}\n`, stderr: '' } }))

test('avec plusieurs tâches en cours, la reprise donne celle de la branche courante', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': EN_PARALLELE })
  surLaBranche(on, 'import-excel')

  const texte = await reprise($)

  expect(texte).toContain('Import Excel')
  expect(texte).toContain('Prochaine étape : - [ ] Étape 1 — lecture du fichier')
  expect(texte).not.toContain('pagination')
})

test('avec plusieurs tâches en cours et aucune pour la branche, la reprise les liste sans choisir', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': EN_PARALLELE })
  surLaBranche(on, 'main')

  const texte = await reprise($)

  expect(texte).toContain('Aucune tâche en cours pour la branche main')
  expect(texte).toContain('Export PDF')
  expect(texte).toContain('Import Excel')
  expect(texte).toContain('Prochaine étape : aucune étape non cochée')
})

test('un nom de branche qui en prolonge un autre ne donne pas la tâche de l\'autre', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': EN_PARALLELE })
  surLaBranche(on, 'export')

  const texte = await reprise($)

  expect(texte).toContain('Aucune tâche en cours pour la branche export')
  expect(texte).toContain('Prochaine étape : aucune étape non cochée')
})

test('une seule tâche en cours, déclarée sur une autre branche, n\'est pas présentée comme la sienne', async ($, on) => {
  const uneSeule = EN_PARALLELE.replace(/- Import Excel[\s\S]*?lecture du fichier\n/, '')
  projet(on, { 'documentation/pilotage/tasks.md': uneSeule })
  surLaBranche(on, 'import-excel')

  const texte = await reprise($)

  expect(texte).toContain('Aucune tâche en cours pour la branche import-excel')
  expect(texte).not.toContain('Prochaine étape : - [ ] Étape 2')
})

// git répond selon la question : la branche, ou le réglage core.hooksPath.
const git = (on: any, hooksPath: string) =>
  on('process.run', (_: any, e: any) => ({
    value: { exitCode: e.argv.includes('core.hooksPath') && !hooksPath ? 1 : 0, stdout: e.argv.includes('core.hooksPath') ? `${hooksPath}\n` : 'main\n', stderr: '' },
  }))

test('des hooks git présents mais pas activés dans le clone déclenchent une alerte', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': TACHES, '.githooks/commit-msg': '#!/bin/sh' })
  git(on, '')

  const texte = await reprise($)

  expect(texte).toContain('Alerte : les hooks git du projet (.githooks/) ne sont pas activés')
  expect(texte).toContain('git config core.hooksPath .githooks')
})

test('des hooks git activés, ou absents, ne déclenchent pas d\'alerte', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': TACHES, '.githooks/commit-msg': '#!/bin/sh' })
  git(on, '.githooks')

  expect(await reprise($)).not.toContain('hooks git')
})

test('sans hooks git dans le projet, rien n\'est vérifié', async ($, on) => {
  projet(on, { 'documentation/pilotage/tasks.md': TACHES })
  git(on, '')

  expect(await reprise($)).not.toContain('hooks git')
})

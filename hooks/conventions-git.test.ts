import { expect, test } from 'claude-code/testing'
import { titreDuCommit } from './conventions-git'

const TOUT_ACTIVE = JSON.stringify({
  branche_principale: 'main',
  commits_conventionnels: true,
  branches_typees: true,
  commits_sur_principale: false,
})

// Le test tient la place du moteur : il fournit documentation/git.json, la
// branche courante, et note les commandes qui sont réellement passées.
function projet(on: any, conventions: string | undefined, branche = 'feat/export-pdf', depotVide = false) {
  const passees: string[] = []
  on('session.cwd', () => ({ value: '/projet' }))
  on('fs.exists', (_: any, e: any) => ({ value: conventions !== undefined && e.path.endsWith('git.json') }))
  on('fs.read', () => ({ value: conventions ?? '' }))
  on('process.run', (_: any, e: any) => {
    if (e.argv.includes('rev-parse')) return { value: { exitCode: depotVide ? 128 : 0, stdout: '', stderr: '' } }
    return { value: { exitCode: 0, stdout: `${branche}\n`, stderr: '' } }
  })
  on('tool.call', (_: any, e: any) => {
    passees.push(e.command)
    return { result: {} }
  })
  return { passees }
}

test('le titre se lit entre guillemets, en here-doc Bash et en here-string PowerShell', () => {
  expect(titreDuCommit('git commit -m "feat: ajouter l\'export"')).toBe("feat: ajouter l'export")
  expect(titreDuCommit("git commit -am 'fix(api): corriger le tri'")).toBe('fix(api): corriger le tri')
  expect(titreDuCommit(`git commit -m "$(cat <<'EOF'\ndocs: décrire l'installation\n\nPourquoi : …\nEOF\n)"`)).toBe("docs: décrire l'installation")
  expect(titreDuCommit("git commit -m @'\r\nci: lancer les tests\r\n'@")).toBe('ci: lancer les tests')
  expect(titreDuCommit('git commit --message=chore:x')).toBe('chore:x')
})

test('sans message dans la commande (éditeur, fichier, --no-edit), rien n\'est lu', () => {
  expect(titreDuCommit('git commit')).toBeUndefined()
  expect(titreDuCommit('git commit -F message.txt')).toBeUndefined()
  expect(titreDuCommit('git commit --amend --no-edit')).toBeUndefined()
})

test('un commit conventionnel passe sur une branche de tâche', async ($, on) => {
  const { passees } = projet(on, TOUT_ACTIVE)

  const fait = await $.tool.call({ tool: 'Bash', command: 'git commit -m "feat(export)!: ajouter l\'export PDF"' })

  expect(fait.deny).toBeUndefined()
  expect(passees).toHaveLength(1)
})

test('un titre hors convention ou trop long est refusé', async ($, on) => {
  const { passees } = projet(on, TOUT_ACTIVE)

  const libre = await $.tool.call({ tool: 'Bash', command: 'git commit -m "Ajout de l\'export"' })
  const typeInconnu = await $.tool.call({ tool: 'Bash', command: 'git commit -m "feature: export"' })
  const long = await $.tool.call({ tool: 'Bash', command: `git commit -m "feat: ${'é'.repeat(70)}"` })

  expect(libre.deny).toContain('convention')
  expect(typeInconnu.deny).toContain('convention')
  expect(long.deny).toContain('72 au plus')
  expect(passees).toEqual([])
})

test('les messages écrits par git (fusion, annulation, fixup) passent', async ($, on) => {
  const { passees } = projet(on, TOUT_ACTIVE)

  await $.tool.call({ tool: 'Bash', command: 'git commit -m "Merge branch \'main\' into feat/export-pdf"' })
  await $.tool.call({ tool: 'Bash', command: 'git commit -m "fixup! feat: ajouter l\'export PDF"' })

  expect(passees).toHaveLength(2)
})

test('un commit direct sur la branche principale est refusé, sauf le tout premier du dépôt', async ($, on) => {
  projet(on, TOUT_ACTIVE, 'main')
  const fait = await $.tool.call({ tool: 'Bash', command: 'git commit -m "fix: corriger le tri"' })
  expect(fait.deny).toContain('commits directs sur « main »')
})

test('le premier commit d\'un dépôt vide passe sur la branche principale', async ($, on) => {
  const { passees } = projet(on, TOUT_ACTIVE, 'main', true)
  const fait = await $.tool.call({ tool: 'Bash', command: 'git commit -m "docs: mettre en place le pilotage du projet"' })
  expect(fait.deny).toBeUndefined()
  expect(passees).toHaveLength(1)
})

test('une branche se crée avec un nom typé, sinon elle est refusée', async ($, on) => {
  const { passees } = projet(on, TOUT_ACTIVE)

  const bonne = await $.tool.call({ tool: 'Bash', command: 'git checkout -b feat/export-pdf' })
  const conception = await $.tool.call({ tool: 'Bash', command: 'git switch -c conception/architecture-initiale' })
  const mauvaise = await $.tool.call({ tool: 'Bash', command: 'git switch -c Export_PDF' })
  const sansType = await $.tool.call({ tool: 'PowerShell', command: 'git branch export-pdf' } as any)

  expect(bonne.deny).toBeUndefined()
  expect(conception.deny).toBeUndefined()
  expect(mauvaise.deny).toContain('<type>/<nom-court>')
  expect(sansType.deny).toContain('<type>/<nom-court>')
  expect(passees).toEqual(['git checkout -b feat/export-pdf', 'git switch -c conception/architecture-initiale'])
})

test('les commandes git qui ne créent rien ne sont pas vérifiées', async ($, on) => {
  const { passees } = projet(on, TOUT_ACTIVE, 'main')

  await $.tool.call({ tool: 'Bash', command: 'git branch -d feat/vieille' })
  await $.tool.call({ tool: 'Bash', command: 'git checkout main' })
  await $.tool.call({ tool: 'Bash', command: 'git log --oneline' })

  expect(passees).toHaveLength(3)
})

test('chaque règle est facultative', async ($, on) => {
  const { passees } = projet(on, JSON.stringify({ commits_conventionnels: true }), 'main')

  const surMain = await $.tool.call({ tool: 'Bash', command: 'git commit -m "fix: corriger le tri"' })
  const brancheLibre = await $.tool.call({ tool: 'Bash', command: 'git checkout -b mon-essai' })

  expect(surMain.deny).toBeUndefined()
  expect(brancheLibre.deny).toBeUndefined()
  expect(passees).toHaveLength(2)
})

test('sans fichier de conventions, rien n\'est vérifié', async ($, on) => {
  const { passees } = projet(on, undefined, 'main')

  await $.tool.call({ tool: 'Bash', command: 'git commit -m "n\'importe quoi"' })
  await $.tool.call({ tool: 'Bash', command: 'git checkout -b Essai' })

  expect(passees).toHaveLength(2)
})

test('un fichier de conventions illisible bloque au lieu de laisser passer', async ($, on) => {
  const { passees } = projet(on, '{ pas du json')

  const fait = await $.tool.call({ tool: 'Bash', command: 'git commit -m "feat: x"' })

  expect(fait.deny).toContain('illisible')
  expect(passees).toEqual([])
})

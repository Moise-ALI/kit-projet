import { expect, test } from 'claude-code/testing'

const RACINE = '/projet'
const CAPTEURS = JSON.stringify({
  apres_modification: [
    { nom: 'syntaxe PHP', fichiers: '**/*.php', commande: ['php', '-l', '{fichier}'] },
    { fichiers: 'templates/**/*.twig', commande: ['php', 'bin/console', 'lint:twig', '{fichier}'] },
  ],
  avant_commit: [{ nom: 'audit des dépendances', commande: ['composer', 'audit'] }],
})

// Le test tient la place du moteur : il fournit le projet, note les commandes
// lancées par les capteurs et leur donne le code de sortie voulu.
function projet(on: any, capteurs: string | undefined, codeDeSortie = 0) {
  const lances: string[] = []
  const outils: string[] = []
  on('session.cwd', () => ({ value: RACINE }))
  on('fs.exists', (_: any, e: any) => ({ value: capteurs !== undefined && e.path.endsWith('capteurs.json') }))
  on('fs.read', () => ({ value: capteurs ?? '' }))
  on('process.run', (_: any, e: any) => {
    lances.push(e.argv.join(' '))
    return { value: { exitCode: codeDeSortie, stdout: 'Parse error: ligne 3', stderr: '' } }
  })
  on('tool.call', (_: any, e: any) => {
    outils.push(e.command ?? e.file_path)
    return { result: {} }
  })
  return { lances, outils }
}

test('après une modification, seuls les capteurs du fichier tournent', async ($, on) => {
  const { lances } = projet(on, CAPTEURS)

  const fait = await $.tool.call({ tool: 'Edit', file_path: `${RACINE}/src/Service/Tri.php`, old_string: 'a', new_string: 'b' })

  expect(lances).toEqual(['php -l src/Service/Tri.php'])
  expect(fait.deny).toBeUndefined()
  expect(fait.context).toBeUndefined()
})

test('un capteur en échec remonte son erreur sans annuler la modification', async ($, on) => {
  const { outils } = projet(on, CAPTEURS, 255)

  const fait = await $.tool.call({ tool: 'Write', file_path: 'src/Service/Tri.php', content: '<?php' })

  expect(outils).toEqual(['src/Service/Tri.php'])
  expect(fait.deny).toBeUndefined()
  expect(fait.context?.join('\n')).toContain('syntaxe PHP')
  expect(fait.context?.join('\n')).toContain('Parse error: ligne 3')
})

test('« **/ » vaut aussi pour un fichier à la racine du projet', async ($, on) => {
  const { lances } = projet(on, CAPTEURS)

  await $.tool.call({ tool: 'Write', file_path: 'index.php', content: '<?php' })
  await $.tool.call({ tool: 'Write', file_path: 'templates/accueil.twig', content: 'x' })

  expect(lances).toEqual(['php -l index.php', 'php bin/console lint:twig templates/accueil.twig'])
})

test('un fichier que personne ne surveille ne lance rien', async ($, on) => {
  const { lances } = projet(on, CAPTEURS)

  await $.tool.call({ tool: 'Write', file_path: 'README.md', content: 'x' })

  expect(lances).toEqual([])
})

test('un commit passe quand les contrôles passent', async ($, on) => {
  const { lances, outils } = projet(on, CAPTEURS)

  const fait = await $.tool.call({ tool: 'Bash', command: 'git add -A && git commit -m "x"' })

  expect(lances).toEqual(['composer audit'])
  expect(fait.deny).toBeUndefined()
  expect(outils).toEqual(['git add -A && git commit -m "x"'])
})

test('un commit est refusé quand un contrôle échoue', async ($, on) => {
  const { outils } = projet(on, CAPTEURS, 1)

  const fait = await $.tool.call({ tool: 'Bash', command: 'git commit -m "x"' })

  expect(fait.deny).toContain('audit des dépendances')
  expect(outils).toEqual([])
})

test('un commit lancé par PowerShell passe aussi par les contrôles', async ($, on) => {
  const { outils } = projet(on, CAPTEURS, 1)

  const fait = await $.tool.call({ tool: 'PowerShell', command: 'git commit -m "x"' } as any)

  expect(fait.deny).toContain('audit des dépendances')
  expect(outils).toEqual([])
})

test('une commande qui n\'est pas un commit ne lance aucun contrôle', async ($, on) => {
  const { lances } = projet(on, CAPTEURS, 1)

  const fait = await $.tool.call({ tool: 'Bash', command: 'git status' })

  expect(lances).toEqual([])
  expect(fait.deny).toBeUndefined()
})

test('sans fichier de capteurs, rien ne tourne et rien n\'est bloqué', async ($, on) => {
  const { lances, outils } = projet(on, undefined, 1)

  await $.tool.call({ tool: 'Write', file_path: 'src/x.php', content: 'x' })
  await $.tool.call({ tool: 'Bash', command: 'git commit -m "x"' })

  expect(lances).toEqual([])
  expect(outils).toEqual(['src/x.php', 'git commit -m "x"'])
})

test('un fichier de capteurs illisible le dit après une modification et bloque le commit', async ($, on) => {
  projet(on, '{ pas du json')

  const ecriture = await $.tool.call({ tool: 'Write', file_path: 'src/x.php', content: 'x' })
  const commit = await $.tool.call({ tool: 'Bash', command: 'git commit -m "x"' })

  expect(ecriture.context?.join('\n')).toContain('illisible')
  expect(commit.deny).toContain('illisible')
})

test('le fichier des capteurs ne se modifie pas une fois créé', async ($, on) => {
  const { outils } = projet(on, CAPTEURS)

  const modification = await $.tool.call({ tool: 'Write', file_path: 'documentation/capteurs.json', content: '{}' })

  expect(modification.deny).toContain('à la main')
  expect(outils).toEqual([])
})

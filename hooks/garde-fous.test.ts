import { expect, test } from 'claude-code/testing'

const RACINE = '/projet'
const REGLES = JSON.stringify({
  fichiers_proteges: [
    { chemin: 'src/Entity/*GeneratedTrait.php', raison: 'fichier généré' },
    { chemin: 'public/pdf/', raison: 'documents déposés par les utilisateurs' },
  ],
  commandes_interdites: [
    { motif: 'doctrine:schema:update --force', raison: 'passer par une migration' },
    { regex: 'git add .*\\bsecrets\\b', raison: 'ne jamais versionner les secrets' },
  ],
})

// Le test tient la place du moteur : il fournit le projet et note ce qui est exécuté.
function projet(on: any, regles: string | undefined, racine = RACINE) {
  const executes: string[] = []
  on('session.cwd', () => ({ value: racine }))
  on('fs.exists', (_: any, e: any) => ({ value: regles !== undefined && e.path.endsWith('garde-fous.json') }))
  on('fs.read', () => ({ value: regles ?? '' }))
  on('tool.call', (_: any, e: any) => {
    executes.push(e.command ?? e.file_path)
    return { result: {} }
  })
  return executes
}

test('une écriture dans un fichier protégé est refusée', async ($, on) => {
  const executes = projet(on, REGLES)

  const direct = await $.tool.call({ tool: 'Edit', file_path: `${RACINE}/src/Entity/AnnuaireGeneratedTrait.php`, old_string: 'a', new_string: 'b' })
  const dossier = await $.tool.call({ tool: 'Write', file_path: 'public/pdf/2026/note.pdf', content: 'x' })
  const windows = await $.tool.call({ tool: 'Write', file_path: 'public\\pdf\\note.pdf', content: 'x' })

  expect(direct.deny).toContain('fichier généré')
  expect(dossier.deny).toContain('documents déposés')
  expect(windows.deny).toContain('documents déposés')
  expect(executes).toEqual([])
})

test('une écriture ailleurs passe', async ($, on) => {
  const executes = projet(on, REGLES)

  const ailleurs = await $.tool.call({ tool: 'Edit', file_path: `${RACINE}/src/Entity/Annuaire.php`, old_string: 'a', new_string: 'b' })

  expect(ailleurs.deny).toBeUndefined()
  expect(executes).toEqual([`${RACINE}/src/Entity/Annuaire.php`])
})

test('une commande interdite est refusée, par motif ou par expression', async ($, on) => {
  const executes = projet(on, REGLES)

  const motif = await $.tool.call({ tool: 'Bash', command: 'php bin/console  doctrine:schema:update   --force' })
  const expression = await $.tool.call({ tool: 'Bash', command: 'git add config/secrets' })

  expect(motif.deny).toContain('passer par une migration')
  expect(expression.deny).toContain('secrets')
  expect(executes).toEqual([])
})

test('une commande qui modifie un fichier protégé est refusée, une lecture passe', async ($, on) => {
  const executes = projet(on, REGLES)

  const sed = await $.tool.call({ tool: 'Bash', command: "sed -i 's/a/b/' src/Entity/AnnuaireGeneratedTrait.php" })
  const redirection = await $.tool.call({ tool: 'Bash', command: 'cat brouillon > public/pdf/note.pdf' })
  const lecture = await $.tool.call({ tool: 'Bash', command: 'cat src/Entity/AnnuaireGeneratedTrait.php | head -5' })

  expect(sed.deny).toContain('fichier généré')
  expect(redirection.deny).toContain('documents déposés')
  const lectureDiscrete = await $.tool.call({ tool: 'Bash', command: 'git status --short; cat documentation/garde-fous.json 2>/dev/null || true 2>&1' })

  expect(lecture.deny).toBeUndefined()
  expect(lectureDiscrete.deny).toBeUndefined()
  expect(executes.length).toBe(2)
})

test('PowerShell est surveillé comme Bash, et ses commandes de lecture passent', async ($, on) => {
  const executes = projet(on, REGLES)

  const interdite = await $.tool.call({ tool: 'PowerShell', command: 'php bin/console doctrine:schema:update --force' } as any)
  const suppression = await $.tool.call({ tool: 'PowerShell', command: 'Remove-Item documentation\\garde-fous.json' } as any)
  const lecture = await $.tool.call({ tool: 'PowerShell', command: 'Get-Content documentation\\garde-fous.json 2>$null' } as any)

  expect(interdite.deny).toContain('passer par une migration')
  expect(suppression.deny).toContain('à la main')
  expect(lecture.deny).toBeUndefined()
  expect(executes).toEqual(['Get-Content documentation\\garde-fous.json 2>$null'])
})

test('sous Windows, la casse du chemin ne permet pas de contourner une protection', async ($, on) => {
  const executes = projet(on, REGLES, 'd:\\PROJET\\appli')

  const lecteur = await $.tool.call({ tool: 'Write', file_path: 'D:\\PROJET\\appli\\documentation\\garde-fous.json', content: '{}' })
  const dossier = await $.tool.call({ tool: 'Edit', file_path: 'd:\\projet\\appli\\Public\\PDF\\note.pdf', old_string: 'a', new_string: 'b' })

  expect(lecteur.deny).toContain('à la main')
  expect(dossier.deny).toContain('documents déposés')
  expect(executes).toEqual([])
})

test('le fichier des règles ne se modifie pas, mais se crée', async ($, on) => {
  const executes = projet(on, REGLES)
  const modification = await $.tool.call({ tool: 'Write', file_path: 'documentation/garde-fous.json', content: '{}' })
  expect(modification.deny).toContain('à la main')
  expect(executes).toEqual([])
})

test('sans fichier de règles, tout passe', async ($, on) => {
  const executes = projet(on, undefined)

  await $.tool.call({ tool: 'Write', file_path: 'documentation/garde-fous.json', content: '{}' })
  await $.tool.call({ tool: 'Bash', command: 'rm -rf public/pdf' })

  expect(executes).toEqual(['documentation/garde-fous.json', 'rm -rf public/pdf'])
})

test('un fichier de règles illisible bloque au lieu de laisser passer', async ($, on) => {
  const executes = projet(on, '{ pas du json')

  const ecriture = await $.tool.call({ tool: 'Write', file_path: 'src/x.php', content: 'x' })
  const commande = await $.tool.call({ tool: 'Bash', command: 'ls' })

  expect(ecriture.deny).toContain('en panne')
  expect(commande.deny).toContain('en panne')
  expect(executes).toEqual([])
})

// Un projet qui n'a que des hooks git (.githooks/commit-msg), sans garde-fous.json.
function projetAvecHooks(on: any) {
  const executes: string[] = []
  on('session.cwd', () => ({ value: RACINE }))
  on('fs.exists', (_: any, e: any) => ({ value: e.path.replace(/\\/g, '/').endsWith('.githooks/commit-msg') }))
  on('fs.read', () => ({ value: '' }))
  on('tool.call', (_: any, e: any) => {
    executes.push(e.command ?? e.file_path)
    return { result: {} }
  })
  return executes
}

test('les hooks git du projet ne se modifient pas, mais se versionnent et se rendent exécutables', async ($, on) => {
  const executes = projetAvecHooks(on)

  const ecriture = await $.tool.call({ tool: 'Edit', file_path: `${RACINE}/.githooks/commit-msg`, old_string: 'oui', new_string: 'non' })
  const sed = await $.tool.call({ tool: 'Bash', command: "sed -i 's/=oui/=non/' .githooks/commit-msg" })
  const ajout = await $.tool.call({ tool: 'Bash', command: 'git add .githooks/commit-msg' })
  const executable = await $.tool.call({ tool: 'Bash', command: 'chmod +x .githooks/commit-msg' })

  expect(ecriture.deny).toContain('à la main')
  expect(sed.deny).toContain('à la main')
  expect(ajout.deny).toBeUndefined()
  expect(executable.deny).toBeUndefined()
  expect(executes).toEqual(['git add .githooks/commit-msg', 'chmod +x .githooks/commit-msg'])
})

test('avec des hooks git, les contourner ou les débrancher est refusé', async ($, on) => {
  const executes = projetAvecHooks(on)
  const refusees = [
    'git commit --no-verify -m "x"',
    'git commit -n -m "x"',
    'git commit -nm "x"',
    'git push --no-verify',
    'git config --unset core.hooksPath',
    'git config core.hooksPath /dev/null',
    'git -c core.hooksPath=autre commit -m "x"',
    'git config core.hooksPath ""',
  ]
  for (const command of refusees) {
    const fait = await $.tool.call({ tool: 'Bash', command })
    expect(fait.deny).toContain('ne se contournent pas')
  }
  const permises = [
    'git config core.hooksPath .githooks',
    'git -c core.hooksPath=.githooks commit -m "feat: x"',
    'git config --get core.hooksPath',
    'git commit -m "feat: ajouter une option"',
    'git commit --amend --no-edit',
  ]
  for (const command of permises) await $.tool.call({ tool: 'Bash', command })
  expect(executes).toEqual(permises)
})

test('sans hooks git, ces commandes ne sont pas concernées', async ($, on) => {
  const executes = projet(on, REGLES)

  await $.tool.call({ tool: 'Bash', command: 'git commit --no-verify -m "x"' })
  await $.tool.call({ tool: 'Bash', command: 'git config --unset core.hooksPath' })

  expect(executes).toHaveLength(2)
})

test('lancer un script protégé passe, le modifier ou toucher un autre fichier protégé non', async ($, on) => {
  const regles = JSON.stringify({ fichiers_proteges: [{ chemin: 'bin/controle', raison: 'script de contrôle' }] })
  const executes = projet(on, regles)

  const bash = await $.tool.call({ tool: 'Bash', command: 'bash bin/controle tests 2>&1 | tail -40' })
  const sh = await $.tool.call({ tool: 'Bash', command: "cd /projet && sh bin/controle composer update 'symfony/*'" })
  const powershell = await $.tool.call({ tool: 'PowerShell', command: 'bash bin/controle tout' })
  const redirection = await $.tool.call({ tool: 'Bash', command: 'bash bin/controle > bin/controle' })
  const ensuite = await $.tool.call({ tool: 'Bash', command: 'bash bin/controle tests; rm bin/controle' })
  const enArgument = await $.tool.call({ tool: 'Bash', command: 'bash outil.sh bin/controle' })
  const commandeEnLigne = await $.tool.call({ tool: 'Bash', command: 'bash -c "rm bin/controle"' })

  expect(bash.deny).toBeUndefined()
  expect(sh.deny).toBeUndefined()
  expect(powershell.deny).toBeUndefined()
  expect(redirection.deny).toContain('script de contrôle')
  expect(ensuite.deny).toContain('script de contrôle')
  expect(enArgument.deny).toContain('script de contrôle')
  expect(commandeEnLigne.deny).toContain('script de contrôle')
  expect(executes).toHaveLength(3)
})

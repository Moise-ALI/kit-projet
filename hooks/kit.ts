// Point d'entrée du plugin : le moteur n'accepte qu'un module par plugin,
// celui-ci branche donc chaque partie du kit.
import type { Register } from 'claude-code'
import { register as capteurs } from './capteurs'
import { register as conventionsGit } from './conventions-git'
import { register as gardeFous } from './garde-fous'
import { register as reprise } from './reprise'

export const register: Register = (on, options) => {
  gardeFous(on, options)
  conventionsGit(on, options)
  capteurs(on, options)
  reprise(on, options)
}

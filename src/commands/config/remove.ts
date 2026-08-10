import {Args, Flags} from '@oclif/core'

import {BaseCommand} from '../../lib/base-command.js'
import {loadConfig, saveConfig} from '../../lib/config.js'
import {askConfirm} from '../../lib/prompts.js'

export default class ConfigRemove extends BaseCommand {
  static args = {name: Args.string({description: 'Nome do perfil', required: true})}
  static description = 'Remove um perfil e seu PAT armazenado'
  static flags = {yes: Flags.boolean({char: 'y', description: 'Confirma sem perguntar'})}

  async run(): Promise<unknown> {
    const {args, flags} = await this.parse(ConfigRemove)
    return this.execute(async () => {
      const config = await loadConfig()
      if (!config.profiles[args.name]) throw new Error(`Perfil "${args.name}" não existe.`)
      if (!flags.yes && !(await askConfirm(`Remover o perfil "${args.name}"?`))) return this.output({cancelled: true})
      delete config.profiles[args.name]
      if (config.activeProfile === args.name) config.activeProfile = Object.keys(config.profiles)[0] ?? 'production'
      await saveConfig(config)
      return this.output({activeProfile: config.activeProfile, removed: args.name})
    })
  }
}

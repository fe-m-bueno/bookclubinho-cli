import {Args} from '@oclif/core'

import {BaseCommand} from '../../lib/base-command.js'
import {loadConfig, saveConfig} from '../../lib/config.js'
import {askSelect} from '../../lib/prompts.js'

export default class ConfigUse extends BaseCommand {
  static args = {name: Args.string({description: 'Nome do perfil', required: false})}
  static description = 'Select the default profile'

  async run(): Promise<unknown> {
    const {args} = await this.parse(ConfigUse)
    return this.execute(async () => {
      const config = await loadConfig()
      const name = args.name ?? await askSelect('Escolha o perfil', Object.entries(config.profiles).map(([profileName, profile]) => ({description: profile.apiUrl, name: profileName, value: profileName})))
      if (!config.profiles[name]) throw new Error(`Perfil "${name}" não existe.`)
      config.activeProfile = name
      await saveConfig(config)
      return this.output({activeProfile: name, apiUrl: config.profiles[name].apiUrl})
    })
  }
}

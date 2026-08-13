import {Args, Flags} from '@oclif/core'

import {BaseCommand} from '../../lib/base-command.js'
import {loadConfig, normalizeApiUrl, saveConfig} from '../../lib/config.js'

export default class ConfigSet extends BaseCommand {
  static args = {name: Args.string({description: 'Nome do perfil', required: true})}
  static description = 'Create or update a profile'
  static flags = {
    'api-url': Flags.string({description: 'URL base da API', helpValue: '<url>', required: true}),
  }

  async run(): Promise<unknown> {
    const {args, flags} = await this.parse(ConfigSet)
    return this.execute(async () => {
      if (!/^[a-z0-9][a-z0-9_-]*$/i.test(args.name)) throw new Error('Use um nome de perfil com letras, números, _ ou -.')
      const config = await loadConfig()
      const profile = {...config.profiles[args.name], apiUrl: normalizeApiUrl(flags['api-url'])}
      config.profiles[args.name] = profile
      await saveConfig(config)
      return this.output({apiUrl: profile.apiUrl, profile: args.name, saved: true})
    })
  }
}

import {Flags} from '@oclif/core'

import {BaseCommand} from '../../lib/base-command.js'
import {ApiClient} from '../../lib/client.js'
import {loadConfig, normalizeApiUrl, saveConfig} from '../../lib/config.js'
import {askSecret} from '../../lib/prompts.js'

export default class AuthLogin extends BaseCommand {
  static description = 'Authenticate a profile using a Personal Access Token'
  static examples = [
    '<%= config.bin %> <%= command.id %>',
    '<%= config.bin %> <%= command.id %> --profile local --api-url http://localhost:8000',
    'BOOKCLUBINHO_TOKEN=bcp_... <%= config.bin %> auth status',
  ]
  static flags = {
    'no-verify': Flags.boolean({description: 'Salva sem validar o token na API'}),
    token: Flags.string({description: 'PAT (prefira o prompt para não deixar o segredo no histórico)', helpValue: '<bcp_...>'}),
  }

  async run(): Promise<unknown> {
    const {flags} = await this.parse(AuthLogin)
    return this.execute(async () => {
      const config = await loadConfig()
      const profileName = flags.profile ?? process.env.BOOKCLUBINHO_PROFILE ?? config.activeProfile
      const existing = config.profiles[profileName]
      const apiUrl = normalizeApiUrl(flags['api-url'] ?? process.env.BOOKCLUBINHO_API_URL ?? existing?.apiUrl ?? 'https://bookclub-api.onrender.com')
      const token = (flags.token ?? process.env.BOOKCLUBINHO_TOKEN ?? await askSecret('Personal Access Token')).trim()
      if (!token.startsWith('bcp_') || token.length < 20) this.error('PAT inválido: o token deve começar com bcp_.', {code: 'INVALID_TOKEN'})

      let user: unknown
      if (!flags['no-verify']) user = await new ApiClient(apiUrl, token).request('/api/v1/users/me')
      config.profiles[profileName] = {...existing, apiUrl, token}
      config.activeProfile = profileName
      await saveConfig(config)
      return this.output({apiUrl, authenticated: true, profile: profileName, token: `${token.slice(0, 10)}…`, user})
    })
  }
}

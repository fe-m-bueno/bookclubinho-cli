import {Flags} from '@oclif/core'

import {BaseCommand} from '../../lib/base-command.js'
import {ApiClient} from '../../lib/client.js'
import {resolveProfile} from '../../lib/config.js'

export default class AuthStatus extends BaseCommand {
  static description = "Show and validate the active profile's authentication"
  static flags = {
    offline: Flags.boolean({description: 'Não acessa a API'}),
  }

  async run(): Promise<unknown> {
    const {flags} = await this.parse(AuthStatus)
    return this.execute(async () => {
      const profile = await resolveProfile({apiUrl: flags['api-url'], profile: flags.profile})
      const result: Record<string, unknown> = {
        apiUrl: profile.apiUrl,
        authenticated: Boolean(profile.token),
        profile: profile.name,
        tokenSource: profile.tokenSource,
      }
      if (profile.token && !flags.offline) {
        result.user = await new ApiClient(profile.apiUrl, profile.token, flags.timeout * 1000).request('/api/v1/users/me')
        result.valid = true
      }

      return this.output(result)
    })
  }
}

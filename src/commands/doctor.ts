import {BaseCommand} from '../lib/base-command.js'
import {ApiClient} from '../lib/client.js'
import {configPath, resolveProfile} from '../lib/config.js'

export default class Doctor extends BaseCommand {
  static description = 'Check configuration, connectivity, and authentication'

  async run(): Promise<unknown> {
    const {flags} = await this.parse(Doctor)
    return this.execute(async () => {
      const profile = await resolveProfile({apiUrl: flags['api-url'], profile: flags.profile})
      const client = new ApiClient(profile.apiUrl, profile.token, flags.timeout * 1000)
      const checks: Array<{check: string; detail: string; ok: boolean}> = [
        {check: 'config', detail: configPath(), ok: true},
      ]
      try {
        await client.request('/api/v1/health')
        checks.push({check: 'api', detail: profile.apiUrl, ok: true})
      } catch (error) {
        checks.push({check: 'api', detail: (error as Error).message, ok: false})
      }

      if (profile.token) {
        try {
          const user = await client.request('/api/v1/users/me') as Record<string, unknown>
          checks.push({check: 'auth', detail: String(user.email ?? user.username ?? 'PAT válido'), ok: true})
        } catch (error) {
          checks.push({check: 'auth', detail: (error as Error).message, ok: false})
        }
      }
      else {checks.push({check: 'auth', detail: 'PAT não configurado', ok: false})}

      return this.output({checks, ok: checks.every((check) => check.ok), profile: profile.name})
    })
  }
}

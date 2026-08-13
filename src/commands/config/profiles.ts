import {BaseCommand} from '../../lib/base-command.js'
import {configPath, loadConfig} from '../../lib/config.js'

export default class ConfigProfiles extends BaseCommand {
  static description = 'List the configured profiles'

  async run(): Promise<unknown> {
    await this.parse(ConfigProfiles)
    return this.execute(async () => {
      const config = await loadConfig()
      return this.output({
        activeProfile: config.activeProfile,
        configPath: configPath(),
        profiles: Object.entries(config.profiles).map(([name, profile]) => ({
          active: name === config.activeProfile,
          apiUrl: profile.apiUrl,
          authenticated: Boolean(profile.token || (name === config.activeProfile && process.env.BOOKCLUBINHO_TOKEN)),
          name,
        })),
      })
    })
  }
}

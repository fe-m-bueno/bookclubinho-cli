import {BaseCommand} from '../../lib/base-command.js'
import {loadConfig, saveConfig} from '../../lib/config.js'

export default class AuthLogout extends BaseCommand {
  static description = "Remove the PAT stored in the profile"

  async run(): Promise<unknown> {
    const {flags} = await this.parse(AuthLogout)
    return this.execute(async () => {
      const config = await loadConfig()
      const name = flags.profile ?? process.env.BOOKCLUBINHO_PROFILE ?? config.activeProfile
      const profile = config.profiles[name]
      if (!profile) throw new Error(`Perfil "${name}" não existe.`)
      delete profile.token
      await saveConfig(config)
      return this.output({loggedOut: true, note: process.env.BOOKCLUBINHO_TOKEN ? 'BOOKCLUBINHO_TOKEN continua definido no ambiente.' : undefined, profile: name})
    })
  }
}

import {Command, Flags} from '@oclif/core'

import {ApiClient, ApiError} from './client.js'
import {resolveProfile} from './config.js'
import {formatHuman} from './output.js'

export const baseFlags = {
  'api-url': Flags.string({description: 'Sobrescreve a URL da API para esta execução', helpValue: '<url>'}),
  profile: Flags.string({char: 'p', description: 'Perfil de configuração', helpValue: '<nome>'}),
  timeout: Flags.integer({default: 30, description: 'Timeout da API em segundos', min: 1}),
}

export abstract class BaseCommand extends Command {
  static baseFlags = baseFlags
  static enableJsonFlag = true

  protected async client(flags: Record<string, unknown>, requireToken = true): Promise<ApiClient> {
    const profile = await resolveProfile({apiUrl: flags['api-url'] as string | undefined, profile: flags.profile as string | undefined})
    if (requireToken && !profile.token) {
      this.error(`O perfil "${profile.name}" não está autenticado. Execute: bookclubinho auth login --profile ${profile.name}`, {
        code: 'AUTH_REQUIRED',
      })
    }

    return new ApiClient(profile.apiUrl, profile.token, Number(flags.timeout ?? 30) * 1000)
  }

  protected async execute<T>(work: () => Promise<T>): Promise<T> {
    try {
      return await work()
    } catch (error) {
      if (error instanceof ApiError) {
        this.error(error.message, {code: `HTTP_${error.status}`, suggestions: error.status === 401 ? ['Confira o PAT com "bookclubinho auth status".'] : undefined})
      }

      this.error((error as Error).message, {code: 'BOOKCLUBINHO_ERROR'})
    }
  }

  protected output<T>(data: T): T {
    if (!this.jsonEnabled()) this.log(formatHuman(data))
    return data
  }
}

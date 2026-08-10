import {Flags} from '@oclif/core'

import {operations} from '../../generated/operations.js'
import {BaseCommand} from '../../lib/base-command.js'

export default class ApiOperations extends BaseCommand {
  static description = 'Lista as operações com comandos nativos gerados do OpenAPI'
  static flags = {
    search: Flags.string({char: 's', description: 'Filtra por comando, método, rota ou descrição'}),
  }

  async run(): Promise<unknown> {
    const {flags} = await this.parse(ApiOperations)
    const needle = flags.search?.toLocaleLowerCase('pt-BR')
    const rows = Object.values(operations).map((operation) => ({
      command: operation.command.replace(':', ' '),
      method: operation.method,
      path: operation.path,
      summary: operation.summary,
    })).filter((operation) => !needle || Object.values(operation).some((value) => value.toLocaleLowerCase('pt-BR').includes(needle)))
    return this.output({count: rows.length, operations: rows})
  }
}

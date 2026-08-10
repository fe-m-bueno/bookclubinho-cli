import {Args, Flags} from '@oclif/core'
import {readFile} from 'node:fs/promises'

import {BaseCommand} from '../../lib/base-command.js'

function assignments(values: string[] = []): Record<string, string | string[]> {
  const result: Record<string, string | string[]> = {}
  for (const value of values) {
    const equals = value.indexOf('=')
    if (equals < 1) throw new Error(`Use chave=valor; recebido: ${value}`)
    const key = value.slice(0, equals)
    const item = value.slice(equals + 1)
    const current = result[key]
    result[key] = current === undefined ? item : Array.isArray(current) ? [...current, item] : [current, item]
  }

  return result
}

export default class ApiRequest extends BaseCommand {
  static args = {
    method: Args.string({description: 'Método HTTP', options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], required: true}),
    path: Args.string({description: 'Rota absoluta, por exemplo /api/v1/users/me', required: true}),
  }
  static description = 'Faz uma requisição de baixo nível, inclusive para endpoints novos'
  static examples = [
    '<%= config.bin %> <%= command.id %> GET /api/v1/users/me',
    '<%= config.bin %> <%= command.id %> POST /api/v1/groups/join --body \'{"code":"ABC123"}\'',
  ]
  static flags = {
    anonymous: Flags.boolean({description: 'Não exige nem envia PAT'}),
    body: Flags.string({description: 'Corpo JSON', exclusive: ['body-file'], helpValue: '<json>'}),
    'body-file': Flags.file({description: 'Arquivo com o corpo', exclusive: ['body'], exists: true, helpValue: '<arquivo>'}),
    'content-type': Flags.string({default: 'application/json', description: 'Content-Type do corpo'}),
    field: Flags.string({description: 'Campo de formulário chave=valor', multiple: true}),
    file: Flags.string({description: 'Arquivo multipart campo=caminho', multiple: true}),
    header: Flags.string({description: 'Header nome=valor', multiple: true}),
    output: Flags.file({description: 'Grava resposta bruta em arquivo'}),
    query: Flags.string({char: 'q', description: 'Query string chave=valor', multiple: true}),
  }

  async run(): Promise<unknown> {
    const {args, flags} = await this.parse(ApiRequest)
    return this.execute(async () => {
      const client = await this.client(flags, !flags.anonymous)
      let body: unknown
      if (flags.body) body = flags['content-type'] === 'application/json' ? JSON.parse(flags.body) : flags.body
      if (flags['body-file']) {
        const text = await readFile(flags['body-file'], 'utf8')
        body = flags['content-type'] === 'application/json' ? JSON.parse(text) : text
      }

      if (flags.field) body = assignments(flags.field)
      const result = await client.request(args.path, {
        body,
        contentType: flags.file ? 'multipart/form-data' : flags['content-type'],
        files: flags.file ? Object.fromEntries(Object.entries(assignments(flags.file)).map(([key, value]) => [key, Array.isArray(value) ? value.at(-1) as string : value])) : undefined,
        headers: flags.header ? Object.fromEntries(Object.entries(assignments(flags.header)).map(([key, value]) => [key, Array.isArray(value) ? value.join(', ') : value])) : undefined,
        method: args.method,
        output: flags.output,
        query: assignments(flags.query),
      })
      return this.output(result)
    })
  }
}

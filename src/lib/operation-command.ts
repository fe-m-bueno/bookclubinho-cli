import {Args, Flags, type Interfaces} from '@oclif/core'
import {readFile} from 'node:fs/promises'

import type {OperationField, OperationSpec} from './types.js'

import {BaseCommand} from './base-command.js'
import {ApiClient} from './client.js'
import {askConfirm, askInput, askSelect} from './prompts.js'

function flagFor(field: OperationField): Interfaces.FlagInput[string] {
  const common = {
    description: field.description ?? `${field.location === 'query' ? 'Parâmetro' : 'Campo'} ${field.name}`,
    helpValue: field.array ? '<valor>...' : '<valor>',
    required: field.location === 'query' && field.required,
  }

  if (field.type === 'boolean' && !field.array) {
    return Flags.boolean({allowNo: true, description: common.description})
  }

  if (field.type === 'integer') return field.array ? Flags.integer({...common, multiple: true}) : Flags.integer(common)
  const stringOptions = {...common, options: field.enum}
  return field.array ? Flags.string({...stringOptions, multiple: true}) : Flags.string(stringOptions)
}

function buildFlags(spec: OperationSpec): Interfaces.FlagInput {
  const flags: Interfaces.FlagInput = {
    body: Flags.string({description: 'Corpo JSON completo', exclusive: ['body-file'], helpValue: '<json>'}),
    'body-file': Flags.file({description: 'Arquivo contendo o corpo JSON', exclusive: ['body'], exists: true, helpValue: '<arquivo>'}),
    output: Flags.file({description: 'Grava a resposta bruta em um arquivo', helpValue: '<arquivo>'}),
    set: Flags.string({description: 'Define campo extra do corpo (chave=valor, aceita notação com ponto)', helpValue: '<chave=valor>', multiple: true}),
  }
  if (spec.destructive) flags.yes = Flags.boolean({char: 'y', description: 'Confirma a ação destrutiva sem perguntar'})
  for (const field of spec.fields.filter((candidate) => candidate.location !== 'path')) flags[field.flag] = flagFor(field)
  return flags
}

function buildArgs(spec: OperationSpec): Interfaces.ArgInput {
  return Object.fromEntries(spec.fields.filter((field) => field.location === 'path').map((field) => [field.name, Args.string({
    description: field.description ?? `Identificador ${field.name}`,
    required: false,
  })]))
}

function parseLoose(value: string): unknown {
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}

function setNested(target: Record<string, unknown>, path: string, value: unknown): void {
  const parts = path.split('.').filter(Boolean)
  if (parts.length === 0) throw new Error(`Campo inválido: ${path}`)
  let cursor = target
  for (const part of parts.slice(0, -1)) {
    if (typeof cursor[part] !== 'object' || cursor[part] === null || Array.isArray(cursor[part])) cursor[part] = {}
    cursor = cursor[part] as Record<string, unknown>
  }

  cursor[parts.at(-1) as string] = value
}

function listFrom(data: unknown): Record<string, unknown>[] {
  if (Array.isArray(data)) return data.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
  if (typeof data !== 'object' || data === null) return []
  const array = Object.values(data).find((value) => Array.isArray(value))
  return Array.isArray(array) ? array.filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null) : []
}

function choice(resource: Record<string, unknown>, idKeys: string[]): undefined | {description?: string; name: string; value: string} {
  const id = idKeys.map((key) => resource[key]).find((value) => typeof value === 'string')
  if (typeof id !== 'string') return undefined
  const name = [resource.name, resource.title, resource.username, resource.book_title].find((value) => typeof value === 'string')
  return {description: String(resource.status ?? resource.role ?? ''), name: typeof name === 'string' ? name : id, value: id}
}

function choicesFrom(data: unknown, idKeys: string[]): Array<{description?: string; name: string; value: string}> {
  const choices = []
  for (const item of listFrom(data)) {
    const option = choice(item, idKeys)
    if (option) choices.push(option)
  }

  return choices
}

async function resolvePathValue(client: ApiClient, name: string, resolved: Record<string, string>): Promise<string> {
  if (name === 'year') return String(new Date().getFullYear())
  if (name === 'group_id') {
    const choices = choicesFrom(await client.request('/api/v1/groups/'), ['id', 'group_id'])
    if (choices.length > 0) return askSelect('Escolha um grupo', choices)
  }

  if (name === 'round_id') {
    let groupId = resolved.group_id
    if (!groupId) groupId = await resolvePathValue(client, 'group_id', resolved)
    const choices = choicesFrom(await client.request(`/api/v1/groups/${encodeURIComponent(groupId)}/rounds`), ['id', 'round_id'])
    if (choices.length > 0) return askSelect('Escolha uma rodada', choices)
  }

  if (name === 'meeting_id') {
    const choices = choicesFrom(await client.request('/api/v1/meetings/upcoming'), ['id', 'meeting_id'])
    if (choices.length > 0) return askSelect('Escolha um encontro', choices)
  }

  return askInput(`Informe ${name}`)
}

function fieldValue(field: OperationField, raw: unknown): unknown {
  if (raw === undefined) return undefined
  if (field.type === 'json') {
    if (Array.isArray(raw)) return raw.map((item) => parseLoose(String(item)))
    return parseLoose(String(raw))
  }

  return raw
}

export function createOperationCommand(spec: OperationSpec): typeof BaseCommand {
  return class OperationCommand extends BaseCommand {
    static args = buildArgs(spec)
    static description = spec.summary
    static examples = [`<%= config.bin %> <%= command.id %> --help`]
    static flags = buildFlags(spec)

    async run(): Promise<unknown> {
      const {args, flags} = await this.parse()
      return this.execute(async () => {
        const client = await this.client(flags, spec.auth)
        if (spec.destructive && !flags.yes && !(await askConfirm(`${spec.summary}. Deseja continuar?`))) {
          return this.output({cancelled: true})
        }

        const resolved: Record<string, string> = {}
        let {path} = spec
        for (const field of spec.fields.filter((candidate) => candidate.location === 'path')) {
          const value = (args as Record<string, unknown>)[field.name]
          // Path values depend on earlier selections (round selection can require a group).
          // eslint-disable-next-line no-await-in-loop
          const resolvedValue = typeof value === 'string' ? value : await resolvePathValue(client, field.name, resolved)
          resolved[field.name] = resolvedValue
          path = path.replace(`{${field.name}}`, encodeURIComponent(resolvedValue))
        }

        const query: Record<string, unknown> = {}
        for (const field of spec.fields.filter((candidate) => candidate.location === 'query')) {
          query[field.name] = fieldValue(field, flags[field.flag])
        }

        let body: Record<string, unknown> = {}
        if (flags.body) body = JSON.parse(String(flags.body)) as Record<string, unknown>
        if (flags['body-file']) body = JSON.parse(await readFile(String(flags['body-file']), 'utf8')) as Record<string, unknown>
        const files: Record<string, string> = {}
        for (const field of spec.fields.filter((candidate) => candidate.location === 'body')) {
          const value = fieldValue(field, flags[field.flag])
          if (value === undefined) continue
          if (field.type === 'file') files[field.name] = String(value)
          else body[field.name] = value
        }

        for (const assignment of (flags.set as string[] | undefined) ?? []) {
          const equals = assignment.indexOf('=')
          if (equals < 1) throw new Error(`Use --set chave=valor; recebido: ${assignment}`)
          setNested(body, assignment.slice(0, equals), parseLoose(assignment.slice(equals + 1)))
        }

        const missing = spec.fields.filter((field) => field.location === 'body' && field.required && body[field.name] === undefined && files[field.name] === undefined)
        if (missing.length > 0) throw new Error(`Campos obrigatórios ausentes: ${missing.map((field) => `--${field.flag}`).join(', ')}`)

        const hasBody = Object.keys(body).length > 0 || Object.keys(files).length > 0
        const result = await client.request(path, {
          body: hasBody ? body : undefined,
          contentType: spec.contentType,
          files,
          method: spec.method,
          output: flags.output as string | undefined,
          query,
        })
        return this.output(result)
      })
    }
  }
}

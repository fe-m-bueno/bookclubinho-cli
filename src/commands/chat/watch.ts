import {Args, Flags} from '@oclif/core'

import {BaseCommand} from '../../lib/base-command.js'
import {ApiClient} from '../../lib/client.js'
import {resolveProfile} from '../../lib/config.js'
import {formatHuman} from '../../lib/output.js'
import {askSelect} from '../../lib/prompts.js'

function rows(data: unknown): Record<string, unknown>[] {
  if (Array.isArray(data)) return data as Record<string, unknown>[]
  if (typeof data === 'object' && data !== null) return (Object.values(data).find((value) => Array.isArray(value)) ?? []) as Record<string, unknown>[]
  return []
}

function parseEvent(block: string): Record<string, unknown> {
  const event: Record<string, unknown> = Object.fromEntries(block.split('\n').map((line) => line.split(/:(.*)/s).slice(0, 2).map((part) => part.trim())).filter(([key]) => key))
  if (typeof event.data === 'string') {
    try { event.data = JSON.parse(event.data) as unknown } catch {}
  }

  return event
}

export default class ChatWatch extends BaseCommand {
  static args = {'group-id': Args.string({description: 'ID do grupo', required: false})}
  static description = 'Acompanha eventos do chat em tempo real via SSE'
  static flags = {
    once: Flags.boolean({description: 'Encerra após o primeiro evento'}),
  }

  async run(): Promise<unknown> {
    const {args, flags} = await this.parse(ChatWatch)
    return this.execute(async () => {
      const profile = await resolveProfile({apiUrl: flags['api-url'], profile: flags.profile})
      if (!profile.token) throw new Error(`O perfil "${profile.name}" não está autenticado.`)
      let groupId = args['group-id']
      if (!groupId) {
        const groups = rows(await new ApiClient(profile.apiUrl, profile.token).request('/api/v1/groups/'))
        groupId = await askSelect('Escolha um grupo', groups.map((group) => ({name: String(group.name ?? group.id), value: String(group.id)})))
      }

      const controller = new AbortController()
      const stop = () => controller.abort()
      process.once('SIGINT', stop)
      try {
        const response = await fetch(new URL(`/api/v1/groups/${encodeURIComponent(groupId)}/chat/stream`, `${profile.apiUrl}/`), {
          headers: {Accept: 'text/event-stream', Authorization: `Bearer ${profile.token}`},
          signal: controller.signal,
        })
        if (!response.ok || !response.body) throw new Error(`Stream recusado com HTTP ${response.status}.`)
        const decoder = new TextDecoder()
        let buffer = ''
        for await (const chunk of response.body) {
          buffer += decoder.decode(chunk, {stream: true})
          const blocks = buffer.split('\n\n')
          buffer = blocks.pop() ?? ''
          for (const block of blocks) {
            const event = parseEvent(block)
            process.stdout.write(`${this.jsonEnabled() ? JSON.stringify(event) : formatHuman(event)}\n`)
            if (flags.once) return {event}
          }
        }
      } catch (error) {
        if ((error as Error).name !== 'AbortError') throw error
      } finally {
        process.removeListener('SIGINT', stop)
      }

      return {stopped: true}
    })
  }
}

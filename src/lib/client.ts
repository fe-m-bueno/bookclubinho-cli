import {readFile, writeFile} from 'node:fs/promises'
import {basename} from 'node:path'

import type {JsonValue} from './types.js'

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

type RequestOptions = {
  body?: unknown
  contentType?: string
  files?: Record<string, string>
  headers?: Record<string, string>
  method?: string
  output?: string
  query?: Record<string, unknown>
}

export class ApiClient {
  constructor(
    readonly baseUrl: string,
    private readonly token?: string,
    private readonly timeoutMs = 30_000,
  ) {}

  // HTTP adaptation intentionally centralizes JSON, forms, files, binary output and API errors.
  // eslint-disable-next-line complexity
  async request(path: string, options: RequestOptions = {}): Promise<unknown> {
    const url = new URL(path, `${this.baseUrl}/`)
    for (const [name, raw] of Object.entries(options.query ?? {})) {
      if (raw === undefined || raw === null || raw === '') continue
      for (const value of Array.isArray(raw) ? raw : [raw]) url.searchParams.append(name, String(value))
    }

    const headers = new Headers({Accept: 'application/json'})
    if (this.token) headers.set('Authorization', `Bearer ${this.token}`)
    for (const [name, value] of Object.entries(options.headers ?? {})) headers.set(name, value)

    let body: FormData | string | undefined
    if (options.contentType === 'multipart/form-data') {
      const form = new FormData()
      for (const [name, value] of Object.entries((options.body ?? {}) as Record<string, unknown>)) {
        if (value === undefined || value === null) continue
        if (Array.isArray(value)) for (const item of value) form.append(name, String(item))
        else form.append(name, typeof value === 'object' ? JSON.stringify(value) : String(value))
      }

      const loadedFiles = await Promise.all(Object.entries(options.files ?? {}).map(async ([name, filePath]) => ({
        bytes: await readFile(filePath),
        filePath,
        name,
      })))
      for (const {bytes, filePath, name} of loadedFiles) form.append(name, new Blob([Uint8Array.from(bytes)]), basename(filePath))

      body = form
    } else if (options.body !== undefined) {
      headers.set('Content-Type', options.contentType ?? 'application/json')
      body = options.contentType === 'application/x-www-form-urlencoded'
        ? new URLSearchParams(options.body as Record<string, string>).toString()
        : JSON.stringify(options.body)
    }

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), this.timeoutMs)
    let response: Response
    try {
      response = await fetch(url, {body, headers, method: options.method ?? 'GET', signal: controller.signal})
    } catch (error) {
      if ((error as Error).name === 'AbortError') throw new Error(`A API não respondeu em ${this.timeoutMs / 1000}s.`)
      throw new Error(`Não foi possível acessar ${url.origin}: ${(error as Error).message}`)
    } finally {
      clearTimeout(timer)
    }

    const contentType = response.headers.get('content-type') ?? ''
    const bytes = new Uint8Array(await response.arrayBuffer())
    let parsed: unknown = null
    if (bytes.length > 0 && contentType.includes('json')) {
      try {
        parsed = JSON.parse(new TextDecoder().decode(bytes)) as JsonValue
      } catch {
        parsed = new TextDecoder().decode(bytes)
      }
    } else if (bytes.length > 0 && (contentType.startsWith('text/') || contentType.includes('xml'))) {
      parsed = new TextDecoder().decode(bytes)
    }

    if (!response.ok) {
      const detail = typeof parsed === 'object' && parsed && 'detail' in parsed ? (parsed as {detail: unknown}).detail : parsed
      const message = typeof detail === 'string' && !/^\s*</.test(detail) ? detail : `A API respondeu com HTTP ${response.status}.`
      throw new ApiError(message, response.status, detail)
    }

    if (options.output) {
      await writeFile(options.output, bytes)
      return {bytes: bytes.length, contentType, output: options.output, status: response.status}
    }

    if (parsed !== null) return parsed
    if (bytes.length > 0) return {bytes: bytes.length, contentType, data: Buffer.from(bytes).toString('base64')}
    return {status: response.status}
  }
}

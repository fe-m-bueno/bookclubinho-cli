import {mkdir, readFile, rename, rm, writeFile} from 'node:fs/promises'
import {homedir} from 'node:os'
import {dirname, join} from 'node:path'

import type {Profile, ResolvedProfile, StoredConfig} from './types.js'

const PRODUCTION_API_URL = 'https://bookclub-api.onrender.com'
const LOCAL_API_URL = 'http://localhost:8000'

export function defaultConfig(): StoredConfig {
  return {
    activeProfile: 'production',
    profiles: {
      local: {apiUrl: LOCAL_API_URL},
      production: {apiUrl: PRODUCTION_API_URL},
    },
    version: 1,
  }
}

export function configPath(): string {
  const base = process.env.BOOKCLUBINHO_CONFIG_DIR ??
    (process.env.XDG_CONFIG_HOME ? join(process.env.XDG_CONFIG_HOME, 'bookclubinho') : join(homedir(), '.config', 'bookclubinho'))
  return join(base, 'config.json')
}

export function normalizeApiUrl(value: string): string {
  const url = new URL(value)
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('A URL da API deve usar http ou https.')
  return url.toString().replace(/\/$/, '')
}

export async function loadConfig(): Promise<StoredConfig> {
  try {
    const parsed = JSON.parse(await readFile(configPath(), 'utf8')) as Partial<StoredConfig>
    if (parsed.version !== 1 || typeof parsed.activeProfile !== 'string' || !parsed.profiles) {
      throw new Error('formato desconhecido')
    }

    return parsed as StoredConfig
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return defaultConfig()
    throw new Error(`Não foi possível ler ${configPath()}: ${(error as Error).message}`)
  }
}

export async function saveConfig(config: StoredConfig): Promise<void> {
  const target = configPath()
  const directory = dirname(target)
  const temporary = `${target}.${process.pid}.tmp`
  await mkdir(directory, {mode: 0o700, recursive: true})
  await writeFile(temporary, `${JSON.stringify(config, null, 2)}\n`, {mode: 0o600})
  try {
    await rename(temporary, target)
  } catch (error) {
    await rm(temporary, {force: true})
    throw error
  }
}

export async function setProfile(name: string, profile: Profile): Promise<StoredConfig> {
  const config = await loadConfig()
  config.profiles[name] = {...config.profiles[name], ...profile, apiUrl: normalizeApiUrl(profile.apiUrl)}
  await saveConfig(config)
  return config
}

export async function resolveProfile(options: {apiUrl?: string; profile?: string} = {}): Promise<ResolvedProfile> {
  const config = await loadConfig()
  const name = options.profile ?? process.env.BOOKCLUBINHO_PROFILE ?? config.activeProfile
  const stored = config.profiles[name]
  if (!stored && !options.apiUrl && !process.env.BOOKCLUBINHO_API_URL) {
    throw new Error(`Perfil "${name}" não existe. Use "bookclubinho config profiles" para listar os perfis.`)
  }

  const environmentToken = process.env.BOOKCLUBINHO_TOKEN
  return {
    apiUrl: normalizeApiUrl(options.apiUrl ?? process.env.BOOKCLUBINHO_API_URL ?? stored?.apiUrl ?? PRODUCTION_API_URL),
    name,
    token: environmentToken ?? stored?.token,
    tokenSource: environmentToken ? 'environment' : stored?.token ? 'config' : 'none',
  }
}

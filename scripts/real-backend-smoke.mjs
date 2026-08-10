import {execFile as execFileCallback, spawn} from 'node:child_process'
import {mkdtemp, open, readFile, rm} from 'node:fs/promises'
import {createServer} from 'node:http'
import {tmpdir} from 'node:os'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {promisify} from 'node:util'

const execFile = promisify(execFileCallback)
const root = dirname(dirname(fileURLToPath(import.meta.url)))
const backend = resolve(process.env.BOOKCLUBINHO_BACKEND_DIR ?? join(root, '../bookclubinho/backend'))
const temporaryRoot = await mkdtemp(join(tmpdir(), 'bookclubinho-cli-real-e2e-'))
const credentialsPath = join(temporaryRoot, 'credentials.json')
const serverLogPath = join(temporaryRoot, 'backend.log')
const python = join(backend, process.platform === 'win32' ? 'venv/Scripts/python.exe' : 'venv/bin/python')
let backendProcess
let credentials

function parseEnv(text) {
  const values = {}
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const equals = trimmed.indexOf('=')
    if (equals < 1) continue
    const key = trimmed.slice(0, equals).trim()
    let value = trimmed.slice(equals + 1).trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1)
    values[key] = value
  }

  return values
}

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

async function freePort() {
  const probe = createServer()
  await new Promise((resolveListen) => probe.listen(0, '127.0.0.1', resolveListen))
  const address = probe.address()
  if (!address || typeof address === 'string') throw new Error('Não foi possível reservar porta para o E2E.')
  await new Promise((resolveClose) => probe.close(resolveClose))
  return address.port
}

try {
  const e2eEnv = parseEnv(await readFile(join(backend, '.env.e2e'), 'utf8'))
  const environment = {...process.env, ...e2eEnv, PYTHONPATH: backend}
  await execFile(python, ['-m', 'alembic', 'upgrade', 'head'], {cwd: backend, env: environment, timeout: 120_000})
  await execFile(python, [join(root, 'test/e2e/seed_user.py'), 'seed', '--output', credentialsPath], {cwd: backend, env: environment, timeout: 60_000})
  credentials = JSON.parse(await readFile(credentialsPath, 'utf8'))

  const port = await freePort()
  const apiUrl = `http://127.0.0.1:${port}`
  const log = await open(serverLogPath, 'w')
  backendProcess = spawn(python, ['-m', 'uvicorn', 'main:app', '--host', '127.0.0.1', '--port', String(port)], {
    cwd: backend,
    env: environment,
    stdio: ['ignore', log.fd, log.fd],
  })
  await log.close()

  let healthy = false
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (backendProcess.exitCode !== null) throw new Error(`Backend E2E encerrou com código ${backendProcess.exitCode}.`)
    try {
      const response = await fetch(`${apiUrl}/api/v1/health`)
      if (response.ok) {
        healthy = true
        break
      }
    } catch {}
    await new Promise((resolveWait) => setTimeout(resolveWait, 250))
  }
  if (!healthy) throw new Error('Backend E2E não ficou saudável em 15 segundos.')

  const cliEnvironment = {...process.env, BOOKCLUBINHO_CONFIG_DIR: join(temporaryRoot, 'cli-config')}
  delete cliEnvironment.BOOKCLUBINHO_TOKEN
  const run = async (args) => {
    const result = await execFile(join(root, 'bin/run.js'), args, {cwd: root, env: cliEnvironment, timeout: 30_000})
    return JSON.parse(result.stdout)
  }

  const login = await run(['auth', 'login', '--api-url', apiUrl, '--token', credentials.token, '--json'])
  assert(login.user.id === credentials.user_id, 'auth login não resolveu o usuário E2E pelo PAT.')
  const me = await run(['users', 'me', '--json'])
  assert(me.email === credentials.email, 'users me não devolveu o usuário E2E.')
  const group = await run(['groups', 'create', '--name', 'CLI E2E descartável', '--json'])
  assert(group.id && group.name === 'CLI E2E descartável', 'groups create falhou contra o backend real.')
  const groups = await run(['groups', 'list', '--json'])
  const groupRows = Array.isArray(groups) ? groups : Object.values(groups).find(Array.isArray)
  assert(groupRows?.some((item) => item.id === group.id), 'groups list não encontrou o grupo criado pelo CLI.')
  await run(['groups', 'delete', group.id, '--yes', '--json'])

  console.log('E2E real passou: PAT, users me, groups create/list/delete em .env.e2e descartável.')
} catch (error) {
  const logs = await readFile(serverLogPath, 'utf8').catch(() => '')
  if (logs) console.error(logs.split(/\r?\n/).slice(-30).join('\n'))
  throw error
} finally {
  let cleanupError
  if (credentials?.user_id) {
    try {
      const e2eEnv = parseEnv(await readFile(join(backend, '.env.e2e'), 'utf8'))
      await execFile(python, [join(root, 'test/e2e/seed_user.py'), 'cleanup', '--user-id', credentials.user_id], {
        cwd: backend,
        env: {...process.env, ...e2eEnv, PYTHONPATH: backend},
        timeout: 60_000,
      })
    } catch (error) {
      cleanupError = error
    }
  }
  if (backendProcess && backendProcess.exitCode === null) {
    backendProcess.kill('SIGTERM')
    await new Promise((resolveExit) => backendProcess.once('exit', resolveExit))
  }
  await rm(temporaryRoot, {force: true, recursive: true})
  if (cleanupError) {
    console.error('Falha ao remover os dados descartáveis do E2E:', cleanupError)
    process.exitCode = 1
  }
}

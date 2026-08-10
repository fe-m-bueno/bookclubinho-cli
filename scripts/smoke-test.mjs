import {execFile as execFileCallback} from 'node:child_process'
import {mkdtemp, readFile, rm, stat} from 'node:fs/promises'
import {createServer} from 'node:http'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {promisify} from 'node:util'

const execFile = promisify(execFileCallback)
const token = 'bcp_smoke_123456789012345678901234567890'
const temporaryRoot = await mkdtemp(join(tmpdir(), 'bookclubinho-cli-smoke-'))
const configDirectory = join(temporaryRoot, 'config')
const installDirectory = join(temporaryRoot, 'install')
const requests = []

const server = createServer((request, response) => {
  let body = ''
  request.setEncoding('utf8')
  request.on('data', (chunk) => { body += chunk })
  request.on('end', () => {
    requests.push({authorization: request.headers.authorization, body, method: request.method, url: request.url})
    response.setHeader('content-type', 'application/json')
    if (request.url === '/api/v1/users/me') response.end(JSON.stringify({email: 'mock-user@bookclubinho.test', id: 'mock-user', username: 'mock-user'}))
    else if (request.url === '/api/v1/groups/join' && request.method === 'POST') response.end(JSON.stringify({id: 'mock-group', name: 'Grupo Mock'}))
    else if (request.url === '/api/v1/health') response.end(JSON.stringify({status: 'ok'}))
    else {
      response.statusCode = 404
      response.end(JSON.stringify({detail: `Mock não implementa ${request.method} ${request.url}`}))
    }
  })
})

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

try {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('Mock API não abriu uma porta TCP.')
  const apiUrl = `http://127.0.0.1:${address.port}`
  const npmCli = process.env.npm_execpath
  if (!npmCli) throw new Error('npm_execpath não está disponível; execute o smoke test por npm run test:smoke.')
  const packed = await execFile(process.execPath, [npmCli, 'pack', '--pack-destination', temporaryRoot, '--silent'], {cwd: process.cwd(), timeout: 60_000})
  const filename = packed.stdout.trim().split(/\r?\n/).at(-1)
  if (!filename?.endsWith('.tgz')) throw new Error(`npm pack não devolveu um tarball: ${packed.stdout}`)
  await execFile(process.execPath, [npmCli, 'install', '--prefix', installDirectory, '--ignore-scripts', '--no-audit', '--no-fund', join(temporaryRoot, filename)], {timeout: 120_000})

  const executable = join(installDirectory, 'node_modules', '.bin', process.platform === 'win32' ? 'bookclubinho.cmd' : 'bookclubinho')
  const environment = {...process.env, BOOKCLUBINHO_CONFIG_DIR: configDirectory}
  delete environment.BOOKCLUBINHO_TOKEN
  const run = async (args) => {
    const result = await execFile(executable, args, {env: environment, shell: process.platform === 'win32', timeout: 30_000})
    return JSON.parse(result.stdout)
  }

  const login = await run(['auth', 'login', '--api-url', apiUrl, '--token', token, '--json'])
  assert(login.authenticated === true && login.user.email === 'mock-user@bookclubinho.test', 'Login não validou o usuário mockado.')
  const me = await run(['users', 'me', '--json'])
  assert(me.id === 'mock-user', 'users me não devolveu o usuário mockado.')
  const joined = await run(['groups', 'join', '--invite-code', 'MOCK123', '--json'])
  assert(joined.id === 'mock-group', 'groups join não devolveu o grupo mockado.')

  const storedConfig = JSON.parse(await readFile(join(configDirectory, 'config.json'), 'utf8'))
  assert(storedConfig.profiles.production.token === token, 'PAT não foi salvo no ambiente descartável.')
  if (process.platform !== 'win32') {
    assert((await stat(join(configDirectory, 'config.json'))).mode % 0o1000 === 0o600, 'Arquivo do PAT não usa permissão 0600.')
  }
  assert(requests.every((request) => request.authorization === `Bearer ${token}`), 'Alguma chamada autenticada não enviou o PAT.')
  console.log(`Smoke test isolado passou: ${requests.length} chamadas contra usuário e grupo mockados.`)
} finally {
  await new Promise((resolve) => server.close(resolve))
  await rm(temporaryRoot, {force: true, recursive: true})
}

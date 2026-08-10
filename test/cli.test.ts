import {runCommand} from '@oclif/test'
import {expect} from 'chai'
import {mkdtemp, readFile, rm, stat} from 'node:fs/promises'
import {createServer, type Server} from 'node:http'
import {tmpdir} from 'node:os'
import {join} from 'node:path'

const token = 'bcp_12345678901234567890123456789012'

describe('CLI flows', () => {
  let apiUrl: string
  let configDirectory: string
  let server: Server
  const requests: Array<{authorization?: string; body?: unknown; method?: string; url?: string}> = []

  before(async () => {
    configDirectory = await mkdtemp(join(tmpdir(), 'bookclubinho-cli-test-'))
    process.env.BOOKCLUBINHO_CONFIG_DIR = configDirectory
    delete process.env.BOOKCLUBINHO_TOKEN
    server = createServer((request, response) => {
      let body = ''
      request.setEncoding('utf8')
      request.on('data', (chunk) => { body += chunk })
      request.on('end', () => {
        let parsedBody: unknown
        if (body) {
          try { parsedBody = JSON.parse(body) } catch { parsedBody = body }
        }

        requests.push({
          authorization: request.headers.authorization,
          body: parsedBody,
          method: request.method,
          url: request.url,
        })
        response.setHeader('content-type', 'application/json')
        if (request.url === '/api/v1/users/me') response.end(JSON.stringify({email: 'felipe@example.com', id: 'user-1'}))
        else if (request.url === '/api/v1/groups/join' && request.method === 'POST') response.end(JSON.stringify({id: 'group-1', name: 'Clube de Teste'}))
        else if (request.url === '/api/v1/health') response.end(JSON.stringify({status: 'ok'}))
        else {
          response.statusCode = 404
          response.end(JSON.stringify({detail: 'not found'}))
        }
      })
    })
    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', resolve)
    })
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('Test server did not bind to TCP.')
    apiUrl = `http://127.0.0.1:${address.port}`
  })

  after(async () => {
    delete process.env.BOOKCLUBINHO_CONFIG_DIR
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve())
    })
    await rm(configDirectory, {force: true, recursive: true})
  })

  it('validates and stores a PAT with restrictive permissions', async () => {
    const result = await runCommand(['auth:login', '--api-url', apiUrl, '--token', token, '--json'])
    expect(result.error).to.equal(undefined)
    expect(JSON.parse(result.stdout)).to.include({authenticated: true, profile: 'production'})
    expect(requests.at(-1)).to.include({authorization: `Bearer ${token}`, url: '/api/v1/users/me'})

    const path = join(configDirectory, 'config.json')
    const stored = JSON.parse(await readFile(path, 'utf8'))
    expect(stored.profiles.production.token).to.equal(token)
    if (process.platform !== 'win32') expect((await stat(path)).mode % 0o1000).to.equal(0o600)
  })

  it('maps generated body flags and returns JSON', async () => {
    process.env.BOOKCLUBINHO_TOKEN = token
    const result = await runCommand(['groups:join', '--invite-code', 'ABC123', '--api-url', apiUrl, '--json'])
    delete process.env.BOOKCLUBINHO_TOKEN
    expect(result.error).to.equal(undefined)
    expect(JSON.parse(result.stdout)).to.deep.equal({id: 'group-1', name: 'Clube de Teste'})
    expect(requests.at(-1)).to.deep.include({
      authorization: `Bearer ${token}`,
      body: JSON.parse('{"invite_code":"ABC123"}'),
      method: 'POST',
      url: '/api/v1/groups/join',
    })
  })

  it('allows public operations without a token', async () => {
    const result = await runCommand(['system:health', '--api-url', apiUrl, '--json'])
    expect(result.error).to.equal(undefined)
    expect(JSON.parse(result.stdout)).to.deep.equal({status: 'ok'})
  })
})

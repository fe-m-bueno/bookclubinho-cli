import {writeFile} from 'node:fs/promises'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const source = process.argv[2]
if (!source) {
  console.error('Uso: npm run sync:api -- http://localhost:8000/openapi.json')
  process.exitCode = 2
} else {
  const response = await fetch(source)
  if (!response.ok) throw new Error(`OpenAPI respondeu com HTTP ${response.status}.`)
  const contract = await response.json()
  if (!contract.openapi || !contract.paths || typeof contract.paths !== 'object') throw new Error('A resposta não é um documento OpenAPI válido.')

  const root = dirname(dirname(fileURLToPath(import.meta.url)))
  const target = join(root, 'openapi/bookclubinho.json')
  await writeFile(target, `${JSON.stringify(contract, null, 2)}\n`)
  console.log(`OpenAPI atualizado em ${target} (${Object.keys(contract.paths).length} rotas).`)
}

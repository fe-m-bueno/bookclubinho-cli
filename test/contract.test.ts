import {expect} from 'chai'
import {readFile} from 'node:fs/promises'

import {operations} from '../src/generated/operations.js'

describe('OpenAPI command coverage', () => {
  it('keeps every generated command tied to a real operation', async () => {
    const contract = JSON.parse(await readFile('openapi/bookclubinho.json', 'utf8')) as {
      paths: Record<string, Record<string, {operationId?: string}>>
    }

    const apiOperations = Object.entries(contract.paths).flatMap(([path, methods]) => Object.entries(methods)
      .filter(([method]) => ['delete', 'get', 'patch', 'post', 'put'].includes(method))
      .map(([method, operation]) => ({method: method.toUpperCase(), operationId: operation.operationId, path})))

    expect(apiOperations).to.have.length(117)
    expect(Object.keys(operations)).to.have.length(96)
    expect(new Set(Object.values(operations).map((operation) => operation.command)).size).to.equal(96)

    for (const operation of Object.values(operations)) {
      expect(apiOperations).to.deep.include({method: operation.method, operationId: operation.operationId, path: operation.path})
    }
  })

  it('generates typed flags from request schemas', () => {
    const createGroup = operations['groups:create']
    expect(createGroup.fields).to.deep.include({
      flag: 'name',
      location: 'body',
      name: 'name',
      required: true,
      type: 'string',
    })
    expect(operations['media:upload'].fields.find((field) => field.name === 'file')?.type).to.equal('file')
  })
})

export type JsonPrimitive = boolean | null | number | string
export type JsonValue = JsonPrimitive | JsonValue[] | {[key: string]: JsonValue}

export type Profile = {
  apiUrl: string
  token?: string
}

export type StoredConfig = {
  activeProfile: string
  profiles: Record<string, Profile>
  version: 1
}

export type FieldLocation = 'body' | 'path' | 'query'

export type OperationField = {
  array?: boolean
  description?: string
  enum?: string[]
  flag: string
  format?: string
  location: FieldLocation
  name: string
  required: boolean
  type: 'boolean' | 'file' | 'integer' | 'json' | 'number' | 'string'
}

export type OperationSpec = {
  auth: boolean
  command: string
  contentType?: string
  destructive: boolean
  fields: OperationField[]
  method: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT'
  operationId: string
  path: string
  summary: string
}

export type ResolvedProfile = {
  apiUrl: string
  name: string
  token?: string
  tokenSource: 'config' | 'environment' | 'none'
}

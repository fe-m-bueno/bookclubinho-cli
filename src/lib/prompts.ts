import {confirm, input, password, select} from '@inquirer/prompts'

export function isInteractive(): boolean {
  return Boolean(process.stdin.isTTY && process.stdout.isTTY)
}

export async function askSecret(message: string): Promise<string> {
  if (!isInteractive()) throw new Error(`${message} informe o valor por flag ou variável de ambiente.`)
  return password({mask: '•', message, validate: (value) => value.trim().length > 0 || 'O valor é obrigatório.'})
}

export async function askInput(message: string): Promise<string> {
  if (!isInteractive()) throw new Error(`${message} informe o valor como argumento.`)
  return input({message, required: true})
}

export async function askConfirm(message: string): Promise<boolean> {
  if (!isInteractive()) return false
  return confirm({default: false, message})
}

export async function askSelect<T>(message: string, choices: Array<{description?: string; name: string; value: T}>): Promise<T> {
  if (!isInteractive()) throw new Error(`${message} informe o identificador como argumento.`)
  return select({choices, loop: false, message, pageSize: 12})
}

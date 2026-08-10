import {readFile, readdir} from 'node:fs/promises'
import {join} from 'node:path'

const skillsRoot = '.agents/skills'
const directories = (await readdir(skillsRoot, {withFileTypes: true})).filter((entry) => entry.isDirectory())
if (directories.length === 0) throw new Error('Nenhuma skill encontrada em .agents/skills.')

for (const directory of directories) {
  const skillPath = join(skillsRoot, directory.name, 'SKILL.md')
  const content = (await readFile(skillPath, 'utf8')).replaceAll('\r\n', '\n')
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error(`${skillPath}: frontmatter ausente ou inválido.`)
  const frontmatter = match[1]
  const body = match[2]
  const keys = [...frontmatter.matchAll(/^([a-z_]+):/gm)].map((item) => item[1])
  if (keys.join(',') !== 'name,description') throw new Error(`${skillPath}: use somente name e description no frontmatter.`)
  const name = frontmatter.match(/^name:\s*(.+)$/m)?.[1]
  const description = frontmatter.match(/^description:\s*(.+)$/m)?.[1] ?? ''
  if (name !== directory.name) throw new Error(`${skillPath}: name deve coincidir com a pasta.`)
  if (description.length > 1024 || !description.includes('Use when') || !description.includes('even if')) throw new Error(`${skillPath}: description precisa de gatilhos explícitos e cláusula pushy.`)
  if (body.split('\n').length > 500) throw new Error(`${skillPath}: corpo excede 500 linhas.`)
  if (/\bTODO\b|\[TODO/.test(content)) throw new Error(`${skillPath}: contém TODO não resolvido.`)

  const metadata = await readFile(join(skillsRoot, directory.name, 'agents/openai.yaml'), 'utf8')
  if (!metadata.includes(`$${directory.name}`)) throw new Error(`${directory.name}: default_prompt não menciona a skill.`)
  console.log(`Skill válida: ${directory.name} (${body.split('\n').length} linhas de corpo).`)
}

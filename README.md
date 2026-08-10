# Bookclubinho CLI

CLI oficial do [Bookclubinho](https://github.com/fe-m-bueno/bookclubinho). Gerencie grupos, rodadas, votos, leituras, reviews, chat, encontros, badges, citações e integrações diretamente do terminal.

[![CI](https://github.com/fe-m-bueno/bookclubinho-cli/actions/workflows/test.yml/badge.svg)](https://github.com/fe-m-bueno/bookclubinho-cli/actions/workflows/test.yml)
[![oclif](https://img.shields.io/badge/oclif-4-blue.svg)](https://oclif.io)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## Destaques

- 96 comandos nativos gerados e validados contra as 117 operações OpenAPI do app.
- Personal Access Token (`bcp_...`) com perfis independentes para produção, local ou ambientes adicionais.
- Tabelas legíveis por padrão e `--json` em todos os comandos para scripts e agentes.
- Prompts para escolher grupos, rodadas e encontros quando o identificador for omitido.
- Upload multipart, download de arquivos, autocomplete e stream SSE do chat.
- `api request` como escape hatch para endpoints de browser ou operações adicionadas depois do snapshot.

## Início rápido

Requer Node.js 22 ou superior.

```bash
npm install -g bookclubinho-cli
```

Salve e valide o PAT no perfil `production`; o prompt não ecoa o segredo:

```bash
bookclubinho auth login

bookclubinho groups list
bookclubinho books search --q "Torto Arado"
bookclubinho meetings upcoming
bookclubinho doctor
```

Use `bookclubinho <tópico> <comando> --help` para ver os campos derivados do contrato da API.

## Autenticação e perfis

O CLI usa `Authorization: Bearer bcp_...`. O PAT é criado pela sessão autenticada do Bookclubinho e exibido apenas uma vez. Depois, execute `bookclubinho auth login` e cole o token no prompt oculto.

Por padrão, a configuração fica em `~/.config/bookclubinho/config.json`, com diretório `0700` e arquivo `0600`. Para automações, não grave o segredo: use `BOOKCLUBINHO_TOKEN`.

Para configurar um ambiente local:

```bash
bookclubinho config set local --api-url http://localhost:8000
bookclubinho auth login --profile local
bookclubinho config use local
```

Para usar um ambiente temporário sem alterar arquivos:

```bash
BOOKCLUBINHO_API_URL=https://api.example.com \
BOOKCLUBINHO_TOKEN=bcp_... \
bookclubinho users me --json
```

Precedência: flags `--profile`/`--api-url`, variáveis de ambiente e, por fim, configuração salva. Nunca inclua PATs em commits, logs ou exemplos reais.

## Desenvolvimento

```bash
npm ci
npm run sync:api -- http://localhost:8000/openapi.json
npm run generate  # regenera os comandos a partir de openapi/bookclubinho.json
npm test          # build, testes de contrato/integração e lint
npm run test:smoke # empacota e instala em ambiente temporário com API mockada
BOOKCLUBINHO_BACKEND_DIR=../bookclubinho/backend npm run test:e2e # usa backend/.env.e2e
npm audit
npm pack --dry-run
```

As operações de autenticação exclusivas da sessão de navegador não viram comandos PAT. Elas continuam acessíveis de forma explícita por `bookclubinho api request` quando houver um contexto compatível.

<!-- toc -->
* [Bookclubinho CLI](#bookclubinho-cli)
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g bookclubinho-cli
$ bookclubinho COMMAND
running command...
$ bookclubinho (--version)
bookclubinho-cli/0.1.0 linux-x64 node-v22.22.2
$ bookclubinho --help [COMMAND]
USAGE
  $ bookclubinho COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`bookclubinho api operations`](#bookclubinho-api-operations)
* [`bookclubinho api request METHOD PATH`](#bookclubinho-api-request-method-path)
* [`bookclubinho auth login`](#bookclubinho-auth-login)
* [`bookclubinho auth logout`](#bookclubinho-auth-logout)
* [`bookclubinho auth status`](#bookclubinho-auth-status)
* [`bookclubinho autocomplete [SHELL]`](#bookclubinho-autocomplete-shell)
* [`bookclubinho badges group [GROUP_ID]`](#bookclubinho-badges-group-group_id)
* [`bookclubinho badges list`](#bookclubinho-badges-list)
* [`bookclubinho badges mine`](#bookclubinho-badges-mine)
* [`bookclubinho badges progress [SLUG]`](#bookclubinho-badges-progress-slug)
* [`bookclubinho badges recent`](#bookclubinho-badges-recent)
* [`bookclubinho books get [SLUG]`](#bookclubinho-books-get-slug)
* [`bookclubinho books search`](#bookclubinho-books-search)
* [`bookclubinho chat delete [MESSAGE_ID]`](#bookclubinho-chat-delete-message_id)
* [`bookclubinho chat edit [MESSAGE_ID]`](#bookclubinho-chat-edit-message_id)
* [`bookclubinho chat get [MESSAGE_ID]`](#bookclubinho-chat-get-message_id)
* [`bookclubinho chat list [GROUP_ID]`](#bookclubinho-chat-list-group_id)
* [`bookclubinho chat react [MESSAGE_ID]`](#bookclubinho-chat-react-message_id)
* [`bookclubinho chat reactions [MESSAGE_ID]`](#bookclubinho-chat-reactions-message_id)
* [`bookclubinho chat remove-reaction [MESSAGE_ID] [EMOJI]`](#bookclubinho-chat-remove-reaction-message_id-emoji)
* [`bookclubinho chat report [MESSAGE_ID]`](#bookclubinho-chat-report-message_id)
* [`bookclubinho chat send [GROUP_ID]`](#bookclubinho-chat-send-group_id)
* [`bookclubinho chat typing [GROUP_ID]`](#bookclubinho-chat-typing-group_id)
* [`bookclubinho chat watch [GROUP-ID]`](#bookclubinho-chat-watch-group-id)
* [`bookclubinho config profiles`](#bookclubinho-config-profiles)
* [`bookclubinho config remove NAME`](#bookclubinho-config-remove-name)
* [`bookclubinho config set NAME`](#bookclubinho-config-set-name)
* [`bookclubinho config use [NAME]`](#bookclubinho-config-use-name)
* [`bookclubinho doctor`](#bookclubinho-doctor)
* [`bookclubinho genres list`](#bookclubinho-genres-list)
* [`bookclubinho groups create`](#bookclubinho-groups-create)
* [`bookclubinho groups delete [GROUP_ID]`](#bookclubinho-groups-delete-group_id)
* [`bookclubinho groups get [GROUP_ID]`](#bookclubinho-groups-get-group_id)
* [`bookclubinho groups join`](#bookclubinho-groups-join)
* [`bookclubinho groups leave [GROUP_ID]`](#bookclubinho-groups-leave-group_id)
* [`bookclubinho groups list`](#bookclubinho-groups-list)
* [`bookclubinho groups qr [GROUP_ID]`](#bookclubinho-groups-qr-group_id)
* [`bookclubinho groups regenerate-code [GROUP_ID]`](#bookclubinho-groups-regenerate-code-group_id)
* [`bookclubinho groups remove-member [GROUP_ID] [USER_ID]`](#bookclubinho-groups-remove-member-group_id-user_id)
* [`bookclubinho groups update [GROUP_ID]`](#bookclubinho-groups-update-group_id)
* [`bookclubinho groups update-member [GROUP_ID] [USER_ID]`](#bookclubinho-groups-update-member-group_id-user_id)
* [`bookclubinho groups validate-invite [CODE]`](#bookclubinho-groups-validate-invite-code)
* [`bookclubinho hardcover connect`](#bookclubinho-hardcover-connect)
* [`bookclubinho hardcover disconnect`](#bookclubinho-hardcover-disconnect)
* [`bookclubinho hardcover status`](#bookclubinho-hardcover-status)
* [`bookclubinho hardcover sync`](#bookclubinho-hardcover-sync)
* [`bookclubinho help [COMMAND]`](#bookclubinho-help-command)
* [`bookclubinho links preview`](#bookclubinho-links-preview)
* [`bookclubinho media upload [GROUP_ID]`](#bookclubinho-media-upload-group_id)
* [`bookclubinho meetings calendar [MEETING_ID]`](#bookclubinho-meetings-calendar-meeting_id)
* [`bookclubinho meetings create [GROUP_ID]`](#bookclubinho-meetings-create-group_id)
* [`bookclubinho meetings delete [MEETING_ID]`](#bookclubinho-meetings-delete-meeting_id)
* [`bookclubinho meetings get [MEETING_ID]`](#bookclubinho-meetings-get-meeting_id)
* [`bookclubinho meetings google-calendar [MEETING_ID]`](#bookclubinho-meetings-google-calendar-meeting_id)
* [`bookclubinho meetings has-upcoming [GROUP_ID]`](#bookclubinho-meetings-has-upcoming-group_id)
* [`bookclubinho meetings list [GROUP_ID]`](#bookclubinho-meetings-list-group_id)
* [`bookclubinho meetings rsvp [MEETING_ID]`](#bookclubinho-meetings-rsvp-meeting_id)
* [`bookclubinho meetings upcoming`](#bookclubinho-meetings-upcoming)
* [`bookclubinho meetings update [MEETING_ID]`](#bookclubinho-meetings-update-meeting_id)
* [`bookclubinho onboarding complete`](#bookclubinho-onboarding-complete)
* [`bookclubinho onboarding preferences`](#bookclubinho-onboarding-preferences)
* [`bookclubinho onboarding profile`](#bookclubinho-onboarding-profile)
* [`bookclubinho quotes create [GROUP_ID]`](#bookclubinho-quotes-create-group_id)
* [`bookclubinho quotes delete [QUOTE_ID]`](#bookclubinho-quotes-delete-quote_id)
* [`bookclubinho quotes list [GROUP_ID]`](#bookclubinho-quotes-list-group_id)
* [`bookclubinho quotes vote [QUOTE_ID]`](#bookclubinho-quotes-vote-quote_id)
* [`bookclubinho reading list`](#bookclubinho-reading-list)
* [`bookclubinho reading start`](#bookclubinho-reading-start)
* [`bookclubinho reading stop [SESSION_ID]`](#bookclubinho-reading-stop-session_id)
* [`bookclubinho reviews list [ROUND_ID]`](#bookclubinho-reviews-list-round_id)
* [`bookclubinho reviews mine [ROUND_ID]`](#bookclubinho-reviews-mine-round_id)
* [`bookclubinho reviews stats [ROUND_ID]`](#bookclubinho-reviews-stats-round_id)
* [`bookclubinho reviews submit [ROUND_ID]`](#bookclubinho-reviews-submit-round_id)
* [`bookclubinho reviews update [ROUND_ID]`](#bookclubinho-reviews-update-round_id)
* [`bookclubinho rounds create [GROUP_ID]`](#bookclubinho-rounds-create-group_id)
* [`bookclubinho rounds current [GROUP_ID]`](#bookclubinho-rounds-current-group_id)
* [`bookclubinho rounds delete [ROUND_ID]`](#bookclubinho-rounds-delete-round_id)
* [`bookclubinho rounds finalize [ROUND_ID]`](#bookclubinho-rounds-finalize-round_id)
* [`bookclubinho rounds finish [ROUND_ID]`](#bookclubinho-rounds-finish-round_id)
* [`bookclubinho rounds list [GROUP_ID]`](#bookclubinho-rounds-list-group_id)
* [`bookclubinho rounds log-progress [ROUND_ID]`](#bookclubinho-rounds-log-progress-round_id)
* [`bookclubinho rounds my-progress [ROUND_ID]`](#bookclubinho-rounds-my-progress-round_id)
* [`bookclubinho rounds nominate [ROUND_ID]`](#bookclubinho-rounds-nominate-round_id)
* [`bookclubinho rounds progress [ROUND_ID]`](#bookclubinho-rounds-progress-round_id)
* [`bookclubinho rounds remove-nomination [ROUND_ID] [NOMINATION_ID]`](#bookclubinho-rounds-remove-nomination-round_id-nomination_id)
* [`bookclubinho rounds start-review [ROUND_ID]`](#bookclubinho-rounds-start-review-round_id)
* [`bookclubinho rounds start-voting [ROUND_ID]`](#bookclubinho-rounds-start-voting-round_id)
* [`bookclubinho rounds update [ROUND_ID]`](#bookclubinho-rounds-update-round_id)
* [`bookclubinho rounds vote [ROUND_ID]`](#bookclubinho-rounds-vote-round_id)
* [`bookclubinho shelf group [GROUP_ID]`](#bookclubinho-shelf-group-group_id)
* [`bookclubinho shelf public [GROUP_ID]`](#bookclubinho-shelf-public-group_id)
* [`bookclubinho stats group [GROUP_ID]`](#bookclubinho-stats-group-group_id)
* [`bookclubinho stats me`](#bookclubinho-stats-me)
* [`bookclubinho stats round [GROUP_ID] [ROUND_ID]`](#bookclubinho-stats-round-group_id-round_id)
* [`bookclubinho system health`](#bookclubinho-system-health)
* [`bookclubinho users check-username [USERNAME]`](#bookclubinho-users-check-username-username)
* [`bookclubinho users delete-account`](#bookclubinho-users-delete-account)
* [`bookclubinho users delete-avatar`](#bookclubinho-users-delete-avatar)
* [`bookclubinho users export-data`](#bookclubinho-users-export-data)
* [`bookclubinho users me`](#bookclubinho-users-me)
* [`bookclubinho users notifications`](#bookclubinho-users-notifications)
* [`bookclubinho users profile [USER_ID]`](#bookclubinho-users-profile-user_id)
* [`bookclubinho users profile-by-username [USERNAME]`](#bookclubinho-users-profile-by-username-username)
* [`bookclubinho users shared-groups [USERNAME]`](#bookclubinho-users-shared-groups-username)
* [`bookclubinho users update`](#bookclubinho-users-update)
* [`bookclubinho users update-notifications`](#bookclubinho-users-update-notifications)
* [`bookclubinho users upload-avatar`](#bookclubinho-users-upload-avatar)
* [`bookclubinho wrapped generate [GROUP_ID] [YEAR]`](#bookclubinho-wrapped-generate-group_id-year)
* [`bookclubinho wrapped get [GROUP_ID] [YEAR]`](#bookclubinho-wrapped-get-group_id-year)

## `bookclubinho api operations`

Lista as operações com comandos nativos gerados do OpenAPI

```
USAGE
  $ bookclubinho api operations [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [-s <value>]

FLAGS
  -p, --profile=<nome>   Perfil de configuração
  -s, --search=<value>   Filtra por comando, método, rota ou descrição
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Lista as operações com comandos nativos gerados do OpenAPI
```

_See code: [src/commands/api/operations.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/api/operations.ts)_

## `bookclubinho api request METHOD PATH`

Faz uma requisição de baixo nível, inclusive para endpoints novos

```
USAGE
  $ bookclubinho api request METHOD PATH [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--anonymous]
    [--body <json> | --body-file <arquivo>] [--content-type <value>] [--field <value>...] [--file <value>...] [--header
    <value>...] [--output <value>] [-q <value>...]

ARGUMENTS
  METHOD  (GET|POST|PUT|PATCH|DELETE) Método HTTP
  PATH    Rota absoluta, por exemplo /api/v1/users/me

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -q, --query=<value>...      Query string chave=valor
      --anonymous             Não exige nem envia PAT
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON
      --body-file=<arquivo>   Arquivo com o corpo
      --content-type=<value>  [default: application/json] Content-Type do corpo
      --field=<value>...      Campo de formulário chave=valor
      --file=<value>...       Arquivo multipart campo=caminho
      --header=<value>...     Header nome=valor
      --output=<value>        Grava resposta bruta em arquivo
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Faz uma requisição de baixo nível, inclusive para endpoints novos

EXAMPLES
  $ bookclubinho api request GET /api/v1/users/me

  $ bookclubinho api request POST /api/v1/groups/join --body '{"code":"ABC123"}'
```

_See code: [src/commands/api/request.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/api/request.ts)_

## `bookclubinho auth login`

Autentica um perfil usando Personal Access Token

```
USAGE
  $ bookclubinho auth login [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--no-verify] [--token
    <bcp_...>]

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --no-verify        Salva sem validar o token na API
      --timeout=<value>  [default: 30] Timeout da API em segundos
      --token=<bcp_...>  PAT (prefira o prompt para não deixar o segredo no histórico)

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Autentica um perfil usando Personal Access Token

EXAMPLES
  $ bookclubinho auth login

  $ bookclubinho auth login --profile local --api-url http://localhost:8000

  BOOKCLUBINHO_TOKEN=bcp_... bookclubinho auth status
```

_See code: [src/commands/auth/login.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/auth/login.ts)_

## `bookclubinho auth logout`

Remove o PAT armazenado no perfil

```
USAGE
  $ bookclubinho auth logout [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remove o PAT armazenado no perfil
```

_See code: [src/commands/auth/logout.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/auth/logout.ts)_

## `bookclubinho auth status`

Mostra e valida a autenticação do perfil ativo

```
USAGE
  $ bookclubinho auth status [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--offline]

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --offline          Não acessa a API
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Mostra e valida a autenticação do perfil ativo
```

_See code: [src/commands/auth/status.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/auth/status.ts)_

## `bookclubinho autocomplete [SHELL]`

Display autocomplete installation instructions.

```
USAGE
  $ bookclubinho autocomplete [SHELL] [-r]

ARGUMENTS
  [SHELL]  (zsh|bash|powershell) Shell type

FLAGS
  -r, --refresh-cache  Refresh cache (ignores displaying instructions)

DESCRIPTION
  Display autocomplete installation instructions.

EXAMPLES
  $ bookclubinho autocomplete

  $ bookclubinho autocomplete bash

  $ bookclubinho autocomplete zsh

  $ bookclubinho autocomplete powershell

  $ bookclubinho autocomplete --refresh-cache
```

_See code: [@oclif/plugin-autocomplete](https://github.com/oclif/plugin-autocomplete/blob/v3.2.56/src/commands/autocomplete/index.ts)_

## `bookclubinho badges group [GROUP_ID]`

Badges do grupo

```
USAGE
  $ bookclubinho badges group [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Badges do grupo

EXAMPLES
  $ bookclubinho badges group --help
```

_See code: [src/commands/badges/group.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/badges/group.ts)_

## `bookclubinho badges list`

Catálogo de badges

```
USAGE
  $ bookclubinho badges list [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Catálogo de badges

EXAMPLES
  $ bookclubinho badges list --help
```

_See code: [src/commands/badges/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/badges/list.ts)_

## `bookclubinho badges mine`

Meus badges

```
USAGE
  $ bookclubinho badges mine [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Meus badges

EXAMPLES
  $ bookclubinho badges mine --help
```

_See code: [src/commands/badges/mine.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/badges/mine.ts)_

## `bookclubinho badges progress [SLUG]`

Progresso em um badge

```
USAGE
  $ bookclubinho badges progress [SLUG] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [SLUG]  Identificador slug

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Progresso em um badge

EXAMPLES
  $ bookclubinho badges progress --help
```

_See code: [src/commands/badges/progress.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/badges/progress.ts)_

## `bookclubinho badges recent`

Badges recentes

```
USAGE
  $ bookclubinho badges recent [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--limit <valor>] [--within-days <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos
      --within-days=<valor>   Parâmetro within_days

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Badges recentes

EXAMPLES
  $ bookclubinho badges recent --help
```

_See code: [src/commands/badges/recent.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/badges/recent.ts)_

## `bookclubinho books get [SLUG]`

Detalhar livro por slug

```
USAGE
  $ bookclubinho books get [SLUG] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [SLUG]  Identificador slug

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Detalhar livro por slug

EXAMPLES
  $ bookclubinho books get --help
```

_See code: [src/commands/books/get.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/books/get.ts)_

## `bookclubinho books search`

Buscar livros

```
USAGE
  $ bookclubinho books search --q <valor> [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--limit <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --q=<valor>             (required) Parâmetro q
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Buscar livros

EXAMPLES
  $ bookclubinho books search --help
```

_See code: [src/commands/books/search.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/books/search.ts)_

## `bookclubinho chat delete [MESSAGE_ID]`

Apagar mensagem

```
USAGE
  $ bookclubinho chat delete [MESSAGE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Apagar mensagem

EXAMPLES
  $ bookclubinho chat delete --help
```

_See code: [src/commands/chat/delete.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/delete.ts)_

## `bookclubinho chat edit [MESSAGE_ID]`

Editar mensagem

```
USAGE
  $ bookclubinho chat edit [MESSAGE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--content-text <valor>]
    [--content-rich-json <valor>]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id

FLAGS
  -p, --profile=<nome>             Perfil de configuração
      --api-url=<url>              Sobrescreve a URL da API para esta execução
      --body=<json>                Corpo JSON completo
      --body-file=<arquivo>        Arquivo contendo o corpo JSON
      --content-rich-json=<valor>  Campo content_rich_json
      --content-text=<valor>       Campo content_text
      --output=<arquivo>           Grava a resposta bruta em um arquivo
      --set=<chave=valor>...       Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>            [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Editar mensagem

EXAMPLES
  $ bookclubinho chat edit --help
```

_See code: [src/commands/chat/edit.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/edit.ts)_

## `bookclubinho chat get [MESSAGE_ID]`

Buscar mensagem

```
USAGE
  $ bookclubinho chat get [MESSAGE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Buscar mensagem

EXAMPLES
  $ bookclubinho chat get --help
```

_See code: [src/commands/chat/get.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/get.ts)_

## `bookclubinho chat list [GROUP_ID]`

Listar mensagens do grupo

```
USAGE
  $ bookclubinho chat list [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--cursor <valor>] [--limit <valor>]
    [--round-id <valor>] [--reference-type <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>          Perfil de configuração
      --api-url=<url>           Sobrescreve a URL da API para esta execução
      --body=<json>             Corpo JSON completo
      --body-file=<arquivo>     Arquivo contendo o corpo JSON
      --cursor=<valor>          ISO8601 timestamp cursor
      --limit=<valor>           Parâmetro limit
      --output=<arquivo>        Grava a resposta bruta em um arquivo
      --reference-type=<valor>  Parâmetro reference_type
      --round-id=<valor>        Parâmetro round_id
      --set=<chave=valor>...    Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>         [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar mensagens do grupo

EXAMPLES
  $ bookclubinho chat list --help
```

_See code: [src/commands/chat/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/list.ts)_

## `bookclubinho chat react [MESSAGE_ID]`

Toggle reaction

```
USAGE
  $ bookclubinho chat react [MESSAGE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--emoji <valor>]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --emoji=<valor>         Campo emoji
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Toggle reaction

EXAMPLES
  $ bookclubinho chat react --help
```

_See code: [src/commands/chat/react.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/react.ts)_

## `bookclubinho chat reactions [MESSAGE_ID]`

Listar reactions

```
USAGE
  $ bookclubinho chat reactions [MESSAGE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar reactions

EXAMPLES
  $ bookclubinho chat reactions --help
```

_See code: [src/commands/chat/reactions.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/reactions.ts)_

## `bookclubinho chat remove-reaction [MESSAGE_ID] [EMOJI]`

Remover reaction

```
USAGE
  $ bookclubinho chat remove-reaction [MESSAGE_ID] [EMOJI] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]
    [--body <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id
  [EMOJI]       Identificador emoji

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remover reaction

EXAMPLES
  $ bookclubinho chat remove-reaction --help
```

_See code: [src/commands/chat/remove-reaction.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/remove-reaction.ts)_

## `bookclubinho chat report [MESSAGE_ID]`

Denunciar mensagem

```
USAGE
  $ bookclubinho chat report [MESSAGE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y] [--group-id <valor>] [--reason
    <valor>]

ARGUMENTS
  [MESSAGE_ID]  Identificador message_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --group-id=<valor>      Campo group_id
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --reason=<valor>        Campo reason
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Denunciar mensagem

EXAMPLES
  $ bookclubinho chat report --help
```

_See code: [src/commands/chat/report.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/report.ts)_

## `bookclubinho chat send [GROUP_ID]`

Enviar mensagem

```
USAGE
  $ bookclubinho chat send [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--content-type <valor>] [--content-text
    <valor>] [--content-rich-json <valor>] [--media-key <valor>] [--thumbnail-key <valor>] [--media-url <valor>]
    [--reference-type <valor>] [--reference-value <valor>] [--is-spoiler] [--spoiler-chapter <valor>]
    [--parent-message-id <valor>] [--round-id <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>             Perfil de configuração
      --api-url=<url>              Sobrescreve a URL da API para esta execução
      --body=<json>                Corpo JSON completo
      --body-file=<arquivo>        Arquivo contendo o corpo JSON
      --content-rich-json=<valor>  Campo content_rich_json
      --content-text=<valor>       Campo content_text
      --content-type=<valor>       Campo content_type
      --[no-]is-spoiler            Campo is_spoiler
      --media-key=<valor>          Campo media_key
      --media-url=<valor>          Campo media_url
      --output=<arquivo>           Grava a resposta bruta em um arquivo
      --parent-message-id=<valor>  Campo parent_message_id
      --reference-type=<valor>     Campo reference_type
      --reference-value=<valor>    Campo reference_value
      --round-id=<valor>           Campo round_id
      --set=<chave=valor>...       Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --spoiler-chapter=<valor>    Campo spoiler_chapter
      --thumbnail-key=<valor>      Campo thumbnail_key
      --timeout=<value>            [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Enviar mensagem

EXAMPLES
  $ bookclubinho chat send --help
```

_See code: [src/commands/chat/send.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/send.ts)_

## `bookclubinho chat typing [GROUP_ID]`

Indicador de digitação

```
USAGE
  $ bookclubinho chat typing [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Indicador de digitação

EXAMPLES
  $ bookclubinho chat typing --help
```

_See code: [src/commands/chat/typing.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/typing.ts)_

## `bookclubinho chat watch [GROUP-ID]`

Acompanha eventos do chat em tempo real via SSE

```
USAGE
  $ bookclubinho chat watch [GROUP-ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--once]

ARGUMENTS
  [GROUP-ID]  ID do grupo

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --once             Encerra após o primeiro evento
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Acompanha eventos do chat em tempo real via SSE
```

_See code: [src/commands/chat/watch.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/chat/watch.ts)_

## `bookclubinho config profiles`

Lista os perfis configurados

```
USAGE
  $ bookclubinho config profiles [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Lista os perfis configurados
```

_See code: [src/commands/config/profiles.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/config/profiles.ts)_

## `bookclubinho config remove NAME`

Remove um perfil e seu PAT armazenado

```
USAGE
  $ bookclubinho config remove NAME [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [-y]

ARGUMENTS
  NAME  Nome do perfil

FLAGS
  -p, --profile=<nome>   Perfil de configuração
  -y, --yes              Confirma sem perguntar
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remove um perfil e seu PAT armazenado
```

_See code: [src/commands/config/remove.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/config/remove.ts)_

## `bookclubinho config set NAME`

Cria ou atualiza um perfil

```
USAGE
  $ bookclubinho config set NAME --api-url <url> [--json] [-p <nome>] [--timeout <value>]

ARGUMENTS
  NAME  Nome do perfil

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    (required) URL base da API
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Cria ou atualiza um perfil
```

_See code: [src/commands/config/set.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/config/set.ts)_

## `bookclubinho config use [NAME]`

Seleciona o perfil padrão

```
USAGE
  $ bookclubinho config use [NAME] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]

ARGUMENTS
  [NAME]  Nome do perfil

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Seleciona o perfil padrão
```

_See code: [src/commands/config/use.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/config/use.ts)_

## `bookclubinho doctor`

Verifica configuração, conectividade e autenticação

```
USAGE
  $ bookclubinho doctor [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]

FLAGS
  -p, --profile=<nome>   Perfil de configuração
      --api-url=<url>    Sobrescreve a URL da API para esta execução
      --timeout=<value>  [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Verifica configuração, conectividade e autenticação
```

_See code: [src/commands/doctor.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/doctor.ts)_

## `bookclubinho genres list`

Lista de gêneros literários

```
USAGE
  $ bookclubinho genres list [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Lista de gêneros literários

EXAMPLES
  $ bookclubinho genres list --help
```

_See code: [src/commands/genres/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/genres/list.ts)_

## `bookclubinho groups create`

Criar novo grupo

```
USAGE
  $ bookclubinho groups create [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--name <valor>] [--description <valor>]
    [--photo <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --description=<valor>   Campo description
      --name=<valor>          Campo name
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --photo=<valor>         Campo photo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Criar novo grupo

EXAMPLES
  $ bookclubinho groups create --help
```

_See code: [src/commands/groups/create.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/create.ts)_

## `bookclubinho groups delete [GROUP_ID]`

Deletar grupo

```
USAGE
  $ bookclubinho groups delete [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Deletar grupo

EXAMPLES
  $ bookclubinho groups delete --help
```

_See code: [src/commands/groups/delete.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/delete.ts)_

## `bookclubinho groups get [GROUP_ID]`

Detalhar grupo

```
USAGE
  $ bookclubinho groups get [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Detalhar grupo

EXAMPLES
  $ bookclubinho groups get --help
```

_See code: [src/commands/groups/get.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/get.ts)_

## `bookclubinho groups join`

Entrar em um grupo via codigo

```
USAGE
  $ bookclubinho groups join [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--invite-code <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --invite-code=<valor>   Campo invite_code
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Entrar em um grupo via codigo

EXAMPLES
  $ bookclubinho groups join --help
```

_See code: [src/commands/groups/join.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/join.ts)_

## `bookclubinho groups leave [GROUP_ID]`

Sair do grupo

```
USAGE
  $ bookclubinho groups leave [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Sair do grupo

EXAMPLES
  $ bookclubinho groups leave --help
```

_See code: [src/commands/groups/leave.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/leave.ts)_

## `bookclubinho groups list`

Listar grupos do usuario

```
USAGE
  $ bookclubinho groups list [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar grupos do usuario

EXAMPLES
  $ bookclubinho groups list --help
```

_See code: [src/commands/groups/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/list.ts)_

## `bookclubinho groups qr [GROUP_ID]`

Obter URL do QR code

```
USAGE
  $ bookclubinho groups qr [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Obter URL do QR code

EXAMPLES
  $ bookclubinho groups qr --help
```

_See code: [src/commands/groups/qr.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/qr.ts)_

## `bookclubinho groups regenerate-code [GROUP_ID]`

Regenerar codigo de convite

```
USAGE
  $ bookclubinho groups regenerate-code [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Regenerar codigo de convite

EXAMPLES
  $ bookclubinho groups regenerate-code --help
```

_See code: [src/commands/groups/regenerate-code.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/regenerate-code.ts)_

## `bookclubinho groups remove-member [GROUP_ID] [USER_ID]`

Remover membro do grupo

```
USAGE
  $ bookclubinho groups remove-member [GROUP_ID] [USER_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]
    [--body <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [GROUP_ID]  Identificador group_id
  [USER_ID]   Identificador user_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remover membro do grupo

EXAMPLES
  $ bookclubinho groups remove-member --help
```

_See code: [src/commands/groups/remove-member.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/remove-member.ts)_

## `bookclubinho groups update [GROUP_ID]`

Atualizar grupo

```
USAGE
  $ bookclubinho groups update [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--name <valor>] [--description <valor>]
    [--photo <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --description=<valor>   Campo description
      --name=<valor>          Campo name
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --photo=<valor>         Campo photo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualizar grupo

EXAMPLES
  $ bookclubinho groups update --help
```

_See code: [src/commands/groups/update.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/update.ts)_

## `bookclubinho groups update-member [GROUP_ID] [USER_ID]`

Atualizar role de membro

```
USAGE
  $ bookclubinho groups update-member [GROUP_ID] [USER_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]
    [--body <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--role <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id
  [USER_ID]   Identificador user_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --role=<valor>          Campo role
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualizar role de membro

EXAMPLES
  $ bookclubinho groups update-member --help
```

_See code: [src/commands/groups/update-member.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/update-member.ts)_

## `bookclubinho groups validate-invite [CODE]`

Validar codigo de convite

```
USAGE
  $ bookclubinho groups validate-invite [CODE] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [CODE]  Identificador code

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Validar codigo de convite

EXAMPLES
  $ bookclubinho groups validate-invite --help
```

_See code: [src/commands/groups/validate-invite.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/groups/validate-invite.ts)_

## `bookclubinho hardcover connect`

Conectar conta Hardcover

```
USAGE
  $ bookclubinho hardcover connect [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--token <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos
      --token=<valor>         Campo token

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Conectar conta Hardcover

EXAMPLES
  $ bookclubinho hardcover connect --help
```

_See code: [src/commands/hardcover/connect.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/hardcover/connect.ts)_

## `bookclubinho hardcover disconnect`

Desconectar conta Hardcover

```
USAGE
  $ bookclubinho hardcover disconnect [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Desconectar conta Hardcover

EXAMPLES
  $ bookclubinho hardcover disconnect --help
```

_See code: [src/commands/hardcover/disconnect.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/hardcover/disconnect.ts)_

## `bookclubinho hardcover status`

Status da integração Hardcover

```
USAGE
  $ bookclubinho hardcover status [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Status da integração Hardcover

EXAMPLES
  $ bookclubinho hardcover status --help
```

_See code: [src/commands/hardcover/status.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/hardcover/status.ts)_

## `bookclubinho hardcover sync`

Toggle auto-sync Hardcover

```
USAGE
  $ bookclubinho hardcover sync [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--auto-sync-hardcover]

FLAGS
  -p, --profile=<nome>            Perfil de configuração
      --api-url=<url>             Sobrescreve a URL da API para esta execução
      --[no-]auto-sync-hardcover  Campo auto_sync_hardcover
      --body=<json>               Corpo JSON completo
      --body-file=<arquivo>       Arquivo contendo o corpo JSON
      --output=<arquivo>          Grava a resposta bruta em um arquivo
      --set=<chave=valor>...      Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>           [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Toggle auto-sync Hardcover

EXAMPLES
  $ bookclubinho hardcover sync --help
```

_See code: [src/commands/hardcover/sync.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/hardcover/sync.ts)_

## `bookclubinho help [COMMAND]`

Display help for bookclubinho.

```
USAGE
  $ bookclubinho help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for bookclubinho.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/6.2.58/src/commands/help.ts)_

## `bookclubinho links preview`

Buscar metadados Open Graph de uma URL

```
USAGE
  $ bookclubinho links preview --url <valor> [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos
      --url=<valor>           (required) Parâmetro url

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Buscar metadados Open Graph de uma URL

EXAMPLES
  $ bookclubinho links preview --help
```

_See code: [src/commands/links/preview.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/links/preview.ts)_

## `bookclubinho media upload [GROUP_ID]`

Upload de mídia para o chat

```
USAGE
  $ bookclubinho media upload [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--file <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --file=<valor>          Campo file
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Upload de mídia para o chat

EXAMPLES
  $ bookclubinho media upload --help
```

_See code: [src/commands/media/upload.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/media/upload.ts)_

## `bookclubinho meetings calendar [MEETING_ID]`

Download .ics

```
USAGE
  $ bookclubinho meetings calendar [MEETING_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [MEETING_ID]  Identificador meeting_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Download .ics

EXAMPLES
  $ bookclubinho meetings calendar --help
```

_See code: [src/commands/meetings/calendar.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/calendar.ts)_

## `bookclubinho meetings create [GROUP_ID]`

Criar encontro

```
USAGE
  $ bookclubinho meetings create [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--title <valor>] [--description <valor>]
    [--location <valor>] [--meeting-type <valor>] [--virtual-link <valor>] [--scheduled-at <valor>] [--duration-minutes
    <valor>] [--round-id <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>            Perfil de configuração
      --api-url=<url>             Sobrescreve a URL da API para esta execução
      --body=<json>               Corpo JSON completo
      --body-file=<arquivo>       Arquivo contendo o corpo JSON
      --description=<valor>       Campo description
      --duration-minutes=<valor>  Campo duration_minutes
      --location=<valor>          Campo location
      --meeting-type=<valor>      Campo meeting_type
      --output=<arquivo>          Grava a resposta bruta em um arquivo
      --round-id=<valor>          Campo round_id
      --scheduled-at=<valor>      Campo scheduled_at
      --set=<chave=valor>...      Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>           [default: 30] Timeout da API em segundos
      --title=<valor>             Campo title
      --virtual-link=<valor>      Campo virtual_link

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Criar encontro

EXAMPLES
  $ bookclubinho meetings create --help
```

_See code: [src/commands/meetings/create.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/create.ts)_

## `bookclubinho meetings delete [MEETING_ID]`

Cancelar encontro

```
USAGE
  $ bookclubinho meetings delete [MEETING_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [MEETING_ID]  Identificador meeting_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Cancelar encontro

EXAMPLES
  $ bookclubinho meetings delete --help
```

_See code: [src/commands/meetings/delete.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/delete.ts)_

## `bookclubinho meetings get [MEETING_ID]`

Detalhe do encontro

```
USAGE
  $ bookclubinho meetings get [MEETING_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [MEETING_ID]  Identificador meeting_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Detalhe do encontro

EXAMPLES
  $ bookclubinho meetings get --help
```

_See code: [src/commands/meetings/get.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/get.ts)_

## `bookclubinho meetings google-calendar [MEETING_ID]`

URL Google Calendar

```
USAGE
  $ bookclubinho meetings google-calendar [MEETING_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [MEETING_ID]  Identificador meeting_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  URL Google Calendar

EXAMPLES
  $ bookclubinho meetings google-calendar --help
```

_See code: [src/commands/meetings/google-calendar.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/google-calendar.ts)_

## `bookclubinho meetings has-upcoming [GROUP_ID]`

Verificar se há encontro próximo (48h)

```
USAGE
  $ bookclubinho meetings has-upcoming [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Verificar se há encontro próximo (48h)

EXAMPLES
  $ bookclubinho meetings has-upcoming --help
```

_See code: [src/commands/meetings/has-upcoming.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/has-upcoming.ts)_

## `bookclubinho meetings list [GROUP_ID]`

Listar encontros do grupo

```
USAGE
  $ bookclubinho meetings list [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--filter <valor>] [--cursor <valor>]
    [--limit <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --cursor=<valor>        Parâmetro cursor
      --filter=<valor>        Parâmetro filter
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar encontros do grupo

EXAMPLES
  $ bookclubinho meetings list --help
```

_See code: [src/commands/meetings/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/list.ts)_

## `bookclubinho meetings rsvp [MEETING_ID]`

Atualizar RSVP

```
USAGE
  $ bookclubinho meetings rsvp [MEETING_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--status <valor>]

ARGUMENTS
  [MEETING_ID]  Identificador meeting_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --status=<valor>        Campo status
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualizar RSVP

EXAMPLES
  $ bookclubinho meetings rsvp --help
```

_See code: [src/commands/meetings/rsvp.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/rsvp.ts)_

## `bookclubinho meetings upcoming`

Próximos encontros cross-grupo

```
USAGE
  $ bookclubinho meetings upcoming [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--limit <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Próximos encontros cross-grupo

EXAMPLES
  $ bookclubinho meetings upcoming --help
```

_See code: [src/commands/meetings/upcoming.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/upcoming.ts)_

## `bookclubinho meetings update [MEETING_ID]`

Atualizar encontro

```
USAGE
  $ bookclubinho meetings update [MEETING_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--title <valor>] [--description
    <valor>] [--location <valor>] [--meeting-type <valor>] [--virtual-link <valor>] [--scheduled-at <valor>]
    [--duration-minutes <valor>] [--round-id <valor>]

ARGUMENTS
  [MEETING_ID]  Identificador meeting_id

FLAGS
  -p, --profile=<nome>            Perfil de configuração
      --api-url=<url>             Sobrescreve a URL da API para esta execução
      --body=<json>               Corpo JSON completo
      --body-file=<arquivo>       Arquivo contendo o corpo JSON
      --description=<valor>       Campo description
      --duration-minutes=<valor>  Campo duration_minutes
      --location=<valor>          Campo location
      --meeting-type=<valor>      Campo meeting_type
      --output=<arquivo>          Grava a resposta bruta em um arquivo
      --round-id=<valor>          Campo round_id
      --scheduled-at=<valor>      Campo scheduled_at
      --set=<chave=valor>...      Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>           [default: 30] Timeout da API em segundos
      --title=<valor>             Campo title
      --virtual-link=<valor>      Campo virtual_link

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualizar encontro

EXAMPLES
  $ bookclubinho meetings update --help
```

_See code: [src/commands/meetings/update.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/meetings/update.ts)_

## `bookclubinho onboarding complete`

Concluir onboarding

```
USAGE
  $ bookclubinho onboarding complete [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Concluir onboarding

EXAMPLES
  $ bookclubinho onboarding complete --help
```

_See code: [src/commands/onboarding/complete.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/onboarding/complete.ts)_

## `bookclubinho onboarding preferences`

Definir gêneros preferidos

```
USAGE
  $ bookclubinho onboarding preferences [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--preferred-genres <valor>......]

FLAGS
  -p, --profile=<nome>                  Perfil de configuração
      --api-url=<url>                   Sobrescreve a URL da API para esta execução
      --body=<json>                     Corpo JSON completo
      --body-file=<arquivo>             Arquivo contendo o corpo JSON
      --output=<arquivo>                Grava a resposta bruta em um arquivo
      --preferred-genres=<valor>......  Campo preferred_genres
      --set=<chave=valor>...            Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>                 [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Definir gêneros preferidos

EXAMPLES
  $ bookclubinho onboarding preferences --help
```

_See code: [src/commands/onboarding/preferences.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/onboarding/preferences.ts)_

## `bookclubinho onboarding profile`

Atualizar perfil no onboarding

```
USAGE
  $ bookclubinho onboarding profile [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--username <valor>] [--display-name <valor>]
    [--status-text <valor>] [--avatar <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --avatar=<valor>        Campo avatar
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --display-name=<valor>  Campo display_name
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --status-text=<valor>   Campo status_text
      --timeout=<value>       [default: 30] Timeout da API em segundos
      --username=<valor>      Campo username

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualizar perfil no onboarding

EXAMPLES
  $ bookclubinho onboarding profile --help
```

_See code: [src/commands/onboarding/profile.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/onboarding/profile.ts)_

## `bookclubinho quotes create [GROUP_ID]`

Adicionar quote

```
USAGE
  $ bookclubinho quotes create [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--quote-text <valor>] [--page-reference
    <valor>] [--round-id <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>          Perfil de configuração
      --api-url=<url>           Sobrescreve a URL da API para esta execução
      --body=<json>             Corpo JSON completo
      --body-file=<arquivo>     Arquivo contendo o corpo JSON
      --output=<arquivo>        Grava a resposta bruta em um arquivo
      --page-reference=<valor>  Campo page_reference
      --quote-text=<valor>      Campo quote_text
      --round-id=<valor>        Campo round_id
      --set=<chave=valor>...    Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>         [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Adicionar quote

EXAMPLES
  $ bookclubinho quotes create --help
```

_See code: [src/commands/quotes/create.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/quotes/create.ts)_

## `bookclubinho quotes delete [QUOTE_ID]`

Remover quote

```
USAGE
  $ bookclubinho quotes delete [QUOTE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [QUOTE_ID]  Identificador quote_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remover quote

EXAMPLES
  $ bookclubinho quotes delete --help
```

_See code: [src/commands/quotes/delete.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/quotes/delete.ts)_

## `bookclubinho quotes list [GROUP_ID]`

Listar quotes do grupo

```
USAGE
  $ bookclubinho quotes list [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--sort <valor>] [--round-id <valor>]
    [--cursor <valor>] [--limit <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --cursor=<valor>        Parâmetro cursor
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --round-id=<valor>      Parâmetro round_id
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --sort=<valor>          Parâmetro sort
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar quotes do grupo

EXAMPLES
  $ bookclubinho quotes list --help
```

_See code: [src/commands/quotes/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/quotes/list.ts)_

## `bookclubinho quotes vote [QUOTE_ID]`

Votar/desvotar quote

```
USAGE
  $ bookclubinho quotes vote [QUOTE_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [QUOTE_ID]  Identificador quote_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Votar/desvotar quote

EXAMPLES
  $ bookclubinho quotes vote --help
```

_See code: [src/commands/quotes/vote.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/quotes/vote.ts)_

## `bookclubinho reading list`

Listar minhas sessões de leitura

```
USAGE
  $ bookclubinho reading list [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--round-id <valor>] [--cursor <valor>]
    [--limit <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --cursor=<valor>        Cursor ISO8601 para paginação
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --round-id=<valor>      Filtrar por rodada
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar minhas sessões de leitura

EXAMPLES
  $ bookclubinho reading list --help
```

_See code: [src/commands/reading/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reading/list.ts)_

## `bookclubinho reading start`

Iniciar sessão de leitura

```
USAGE
  $ bookclubinho reading start [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--round-id <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --round-id=<valor>      Campo round_id
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Iniciar sessão de leitura

EXAMPLES
  $ bookclubinho reading start --help
```

_See code: [src/commands/reading/start.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reading/start.ts)_

## `bookclubinho reading stop [SESSION_ID]`

Encerrar sessão de leitura

```
USAGE
  $ bookclubinho reading stop [SESSION_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--duration-override-minutes <valor>]

ARGUMENTS
  [SESSION_ID]  Identificador session_id

FLAGS
  -p, --profile=<nome>                     Perfil de configuração
      --api-url=<url>                      Sobrescreve a URL da API para esta execução
      --body=<json>                        Corpo JSON completo
      --body-file=<arquivo>                Arquivo contendo o corpo JSON
      --duration-override-minutes=<valor>  Campo duration_override_minutes
      --output=<arquivo>                   Grava a resposta bruta em um arquivo
      --set=<chave=valor>...               Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>                    [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Encerrar sessão de leitura

EXAMPLES
  $ bookclubinho reading stop --help
```

_See code: [src/commands/reading/stop.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reading/stop.ts)_

## `bookclubinho reviews list [ROUND_ID]`

Listar reviews da rodada

```
USAGE
  $ bookclubinho reviews list [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar reviews da rodada

EXAMPLES
  $ bookclubinho reviews list --help
```

_See code: [src/commands/reviews/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reviews/list.ts)_

## `bookclubinho reviews mine [ROUND_ID]`

Minha review

```
USAGE
  $ bookclubinho reviews mine [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Minha review

EXAMPLES
  $ bookclubinho reviews mine --help
```

_See code: [src/commands/reviews/mine.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reviews/mine.ts)_

## `bookclubinho reviews stats [ROUND_ID]`

Estatísticas das reviews

```
USAGE
  $ bookclubinho reviews stats [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Estatísticas das reviews

EXAMPLES
  $ bookclubinho reviews stats --help
```

_See code: [src/commands/reviews/stats.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reviews/stats.ts)_

## `bookclubinho reviews submit [ROUND_ID]`

Enviar review

```
USAGE
  $ bookclubinho reviews submit [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--star-rating <valor>] [--cried]
    [--loved-it] [--felt-aroused] [--found-heavy] [--wants-more-from-author] [--sincere-review <valor>]
    [--funny-oneliner <valor>] [--extra-thoughts <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>               Perfil de configuração
      --api-url=<url>                Sobrescreve a URL da API para esta execução
      --body=<json>                  Corpo JSON completo
      --body-file=<arquivo>          Arquivo contendo o corpo JSON
      --[no-]cried                   Campo cried
      --extra-thoughts=<valor>       Campo extra_thoughts
      --[no-]felt-aroused            Campo felt_aroused
      --[no-]found-heavy             Campo found_heavy
      --funny-oneliner=<valor>       Campo funny_oneliner
      --[no-]loved-it                Campo loved_it
      --output=<arquivo>             Grava a resposta bruta em um arquivo
      --set=<chave=valor>...         Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --sincere-review=<valor>       Campo sincere_review
      --star-rating=<valor>          Campo star_rating
      --timeout=<value>              [default: 30] Timeout da API em segundos
      --[no-]wants-more-from-author  Campo wants_more_from_author

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Enviar review

EXAMPLES
  $ bookclubinho reviews submit --help
```

_See code: [src/commands/reviews/submit.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reviews/submit.ts)_

## `bookclubinho reviews update [ROUND_ID]`

Editar minha review

```
USAGE
  $ bookclubinho reviews update [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--star-rating <valor>] [--cried]
    [--loved-it] [--felt-aroused] [--found-heavy] [--wants-more-from-author] [--sincere-review <valor>]
    [--funny-oneliner <valor>] [--extra-thoughts <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>               Perfil de configuração
      --api-url=<url>                Sobrescreve a URL da API para esta execução
      --body=<json>                  Corpo JSON completo
      --body-file=<arquivo>          Arquivo contendo o corpo JSON
      --[no-]cried                   Campo cried
      --extra-thoughts=<valor>       Campo extra_thoughts
      --[no-]felt-aroused            Campo felt_aroused
      --[no-]found-heavy             Campo found_heavy
      --funny-oneliner=<valor>       Campo funny_oneliner
      --[no-]loved-it                Campo loved_it
      --output=<arquivo>             Grava a resposta bruta em um arquivo
      --set=<chave=valor>...         Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --sincere-review=<valor>       Campo sincere_review
      --star-rating=<valor>          Campo star_rating
      --timeout=<value>              [default: 30] Timeout da API em segundos
      --[no-]wants-more-from-author  Campo wants_more_from_author

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Editar minha review

EXAMPLES
  $ bookclubinho reviews update --help
```

_See code: [src/commands/reviews/update.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/reviews/update.ts)_

## `bookclubinho rounds create [GROUP_ID]`

Criar nova rodada

```
USAGE
  $ bookclubinho rounds create [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--deadline <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --deadline=<valor>      Campo deadline
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Criar nova rodada

EXAMPLES
  $ bookclubinho rounds create --help
```

_See code: [src/commands/rounds/create.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/create.ts)_

## `bookclubinho rounds current [GROUP_ID]`

Buscar rodada ativa

```
USAGE
  $ bookclubinho rounds current [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Buscar rodada ativa

EXAMPLES
  $ bookclubinho rounds current --help
```

_See code: [src/commands/rounds/current.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/current.ts)_

## `bookclubinho rounds delete [ROUND_ID]`

Deletar rodada

```
USAGE
  $ bookclubinho rounds delete [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Deletar rodada

EXAMPLES
  $ bookclubinho rounds delete --help
```

_See code: [src/commands/rounds/delete.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/delete.ts)_

## `bookclubinho rounds finalize [ROUND_ID]`

Finalizar votação

```
USAGE
  $ bookclubinho rounds finalize [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--deadline <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --deadline=<valor>      Campo deadline
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Finalizar votação

EXAMPLES
  $ bookclubinho rounds finalize --help
```

_See code: [src/commands/rounds/finalize.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/finalize.ts)_

## `bookclubinho rounds finish [ROUND_ID]`

Encerrar rodada

```
USAGE
  $ bookclubinho rounds finish [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Encerrar rodada

EXAMPLES
  $ bookclubinho rounds finish --help
```

_See code: [src/commands/rounds/finish.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/finish.ts)_

## `bookclubinho rounds list [GROUP_ID]`

Listar rodadas do grupo

```
USAGE
  $ bookclubinho rounds list [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--cursor <valor>] [--limit <valor>]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --cursor=<valor>        round_number cursor
      --limit=<valor>         Parâmetro limit
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Listar rodadas do grupo

EXAMPLES
  $ bookclubinho rounds list --help
```

_See code: [src/commands/rounds/list.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/list.ts)_

## `bookclubinho rounds log-progress [ROUND_ID]`

Registrar progresso de leitura

```
USAGE
  $ bookclubinho rounds log-progress [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--current-page <valor>] [--percentage
    <valor>] [--progress-type <valor>] [--total-pages <valor>] [--note <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>         Perfil de configuração
      --api-url=<url>          Sobrescreve a URL da API para esta execução
      --body=<json>            Corpo JSON completo
      --body-file=<arquivo>    Arquivo contendo o corpo JSON
      --current-page=<valor>   Campo current_page
      --note=<valor>           Campo note
      --output=<arquivo>       Grava a resposta bruta em um arquivo
      --percentage=<valor>     Campo percentage
      --progress-type=<valor>  Campo progress_type
      --set=<chave=valor>...   Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>        [default: 30] Timeout da API em segundos
      --total-pages=<valor>    Campo total_pages

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Registrar progresso de leitura

EXAMPLES
  $ bookclubinho rounds log-progress --help
```

_See code: [src/commands/rounds/log-progress.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/log-progress.ts)_

## `bookclubinho rounds my-progress [ROUND_ID]`

Meu progresso de leitura

```
USAGE
  $ bookclubinho rounds my-progress [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Meu progresso de leitura

EXAMPLES
  $ bookclubinho rounds my-progress --help
```

_See code: [src/commands/rounds/my-progress.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/my-progress.ts)_

## `bookclubinho rounds nominate [ROUND_ID]`

Indicar livro

```
USAGE
  $ bookclubinho rounds nominate [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--book-id <valor>] [--book-title <valor>]
    [--book-author <valor>] [--book-cover-url <valor>] [--book-hardcover-slug <valor>] [--book-page-count <valor>]
    [--pitch <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>               Perfil de configuração
      --api-url=<url>                Sobrescreve a URL da API para esta execução
      --body=<json>                  Corpo JSON completo
      --body-file=<arquivo>          Arquivo contendo o corpo JSON
      --book-author=<valor>          Campo book_author
      --book-cover-url=<valor>       Campo book_cover_url
      --book-hardcover-slug=<valor>  Campo book_hardcover_slug
      --book-id=<valor>              Campo book_id
      --book-page-count=<valor>      Campo book_page_count
      --book-title=<valor>           Campo book_title
      --output=<arquivo>             Grava a resposta bruta em um arquivo
      --pitch=<valor>                Campo pitch
      --set=<chave=valor>...         Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>              [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Indicar livro

EXAMPLES
  $ bookclubinho rounds nominate --help
```

_See code: [src/commands/rounds/nominate.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/nominate.ts)_

## `bookclubinho rounds progress [ROUND_ID]`

Progresso de leitura do grupo

```
USAGE
  $ bookclubinho rounds progress [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Progresso de leitura do grupo

EXAMPLES
  $ bookclubinho rounds progress --help
```

_See code: [src/commands/rounds/progress.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/progress.ts)_

## `bookclubinho rounds remove-nomination [ROUND_ID] [NOMINATION_ID]`

Remover indicação

```
USAGE
  $ bookclubinho rounds remove-nomination [ROUND_ID] [NOMINATION_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout
    <value>] [--body <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

ARGUMENTS
  [ROUND_ID]       Identificador round_id
  [NOMINATION_ID]  Identificador nomination_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remover indicação

EXAMPLES
  $ bookclubinho rounds remove-nomination --help
```

_See code: [src/commands/rounds/remove-nomination.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/remove-nomination.ts)_

## `bookclubinho rounds start-review [ROUND_ID]`

Iniciar fase de reviews

```
USAGE
  $ bookclubinho rounds start-review [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Iniciar fase de reviews

EXAMPLES
  $ bookclubinho rounds start-review --help
```

_See code: [src/commands/rounds/start-review.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/start-review.ts)_

## `bookclubinho rounds start-voting [ROUND_ID]`

Iniciar votação

```
USAGE
  $ bookclubinho rounds start-voting [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Iniciar votação

EXAMPLES
  $ bookclubinho rounds start-voting --help
```

_See code: [src/commands/rounds/start-voting.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/start-voting.ts)_

## `bookclubinho rounds update [ROUND_ID]`

Atualizar rodada

```
USAGE
  $ bookclubinho rounds update [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--deadline <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --deadline=<valor>      Campo deadline
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualizar rodada

EXAMPLES
  $ bookclubinho rounds update --help
```

_See code: [src/commands/rounds/update.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/update.ts)_

## `bookclubinho rounds vote [ROUND_ID]`

Votar em indicação

```
USAGE
  $ bookclubinho rounds vote [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--nomination-id <valor>]

ARGUMENTS
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>         Perfil de configuração
      --api-url=<url>          Sobrescreve a URL da API para esta execução
      --body=<json>            Corpo JSON completo
      --body-file=<arquivo>    Arquivo contendo o corpo JSON
      --nomination-id=<valor>  Campo nomination_id
      --output=<arquivo>       Grava a resposta bruta em um arquivo
      --set=<chave=valor>...   Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>        [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Votar em indicação

EXAMPLES
  $ bookclubinho rounds vote --help
```

_See code: [src/commands/rounds/vote.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/rounds/vote.ts)_

## `bookclubinho shelf group [GROUP_ID]`

Estante do grupo

```
USAGE
  $ bookclubinho shelf group [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Estante do grupo

EXAMPLES
  $ bookclubinho shelf group --help
```

_See code: [src/commands/shelf/group.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/shelf/group.ts)_

## `bookclubinho shelf public [GROUP_ID]`

Estante pública do grupo

```
USAGE
  $ bookclubinho shelf public [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Estante pública do grupo

EXAMPLES
  $ bookclubinho shelf public --help
```

_See code: [src/commands/shelf/public.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/shelf/public.ts)_

## `bookclubinho stats group [GROUP_ID]`

Stats do grupo

```
USAGE
  $ bookclubinho stats group [GROUP_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Stats do grupo

EXAMPLES
  $ bookclubinho stats group --help
```

_See code: [src/commands/stats/group.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/stats/group.ts)_

## `bookclubinho stats me`

Minhas stats

```
USAGE
  $ bookclubinho stats me [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Minhas stats

EXAMPLES
  $ bookclubinho stats me --help
```

_See code: [src/commands/stats/me.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/stats/me.ts)_

## `bookclubinho stats round [GROUP_ID] [ROUND_ID]`

Stats de uma rodada

```
USAGE
  $ bookclubinho stats round [GROUP_ID] [ROUND_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>]
    [--body <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id
  [ROUND_ID]  Identificador round_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Stats de uma rodada

EXAMPLES
  $ bookclubinho stats round --help
```

_See code: [src/commands/stats/round.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/stats/round.ts)_

## `bookclubinho system health`

Health check

```
USAGE
  $ bookclubinho system health [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--detailed]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --[no-]detailed         Parâmetro detailed
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Health check

EXAMPLES
  $ bookclubinho system health --help
```

_See code: [src/commands/system/health.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/system/health.ts)_

## `bookclubinho users check-username [USERNAME]`

Verificar disponibilidade de username

```
USAGE
  $ bookclubinho users check-username [USERNAME] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [USERNAME]  Identificador username

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Verificar disponibilidade de username

EXAMPLES
  $ bookclubinho users check-username --help
```

_See code: [src/commands/users/check-username.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/check-username.ts)_

## `bookclubinho users delete-account`

Excluir conta permanentemente

```
USAGE
  $ bookclubinho users delete-account [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y] [--confirmation <valor>]
    [--current-password <valor>]

FLAGS
  -p, --profile=<nome>            Perfil de configuração
  -y, --yes                       Confirma a ação destrutiva sem perguntar
      --api-url=<url>             Sobrescreve a URL da API para esta execução
      --body=<json>               Corpo JSON completo
      --body-file=<arquivo>       Arquivo contendo o corpo JSON
      --confirmation=<valor>      Campo confirmation
      --current-password=<valor>  Campo current_password
      --output=<arquivo>          Grava a resposta bruta em um arquivo
      --set=<chave=valor>...      Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>           [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Excluir conta permanentemente

EXAMPLES
  $ bookclubinho users delete-account --help
```

_See code: [src/commands/users/delete-account.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/delete-account.ts)_

## `bookclubinho users delete-avatar`

Remove avatar

```
USAGE
  $ bookclubinho users delete-avatar [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [-y]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
  -y, --yes                   Confirma a ação destrutiva sem perguntar
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Remove avatar

EXAMPLES
  $ bookclubinho users delete-avatar --help
```

_See code: [src/commands/users/delete-avatar.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/delete-avatar.ts)_

## `bookclubinho users export-data`

Solicitar exportação de dados pessoais

```
USAGE
  $ bookclubinho users export-data [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Solicitar exportação de dados pessoais

EXAMPLES
  $ bookclubinho users export-data --help
```

_See code: [src/commands/users/export-data.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/export-data.ts)_

## `bookclubinho users me`

Dados do usuário autenticado

```
USAGE
  $ bookclubinho users me [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Dados do usuário autenticado

EXAMPLES
  $ bookclubinho users me --help
```

_See code: [src/commands/users/me.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/me.ts)_

## `bookclubinho users notifications`

Preferências de notificação do usuário autenticado

```
USAGE
  $ bookclubinho users notifications [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Preferências de notificação do usuário autenticado

EXAMPLES
  $ bookclubinho users notifications --help
```

_See code: [src/commands/users/notifications.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/notifications.ts)_

## `bookclubinho users profile [USER_ID]`

Perfil público de um usuário

```
USAGE
  $ bookclubinho users profile [USER_ID] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [USER_ID]  Identificador user_id

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Perfil público de um usuário

EXAMPLES
  $ bookclubinho users profile --help
```

_See code: [src/commands/users/profile.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/profile.ts)_

## `bookclubinho users profile-by-username [USERNAME]`

Perfil público por username

```
USAGE
  $ bookclubinho users profile-by-username [USERNAME] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [USERNAME]  Identificador username

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Perfil público por username

EXAMPLES
  $ bookclubinho users profile-by-username --help
```

_See code: [src/commands/users/profile-by-username.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/profile-by-username.ts)_

## `bookclubinho users shared-groups [USERNAME]`

Grupos em comum com um usuário

```
USAGE
  $ bookclubinho users shared-groups [USERNAME] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json>
    | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [USERNAME]  Identificador username

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Grupos em comum com um usuário

EXAMPLES
  $ bookclubinho users shared-groups --help
```

_See code: [src/commands/users/shared-groups.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/shared-groups.ts)_

## `bookclubinho users update`

Atualiza perfil do usuário autenticado

```
USAGE
  $ bookclubinho users update [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--username <valor>] [--display-name <valor>]
    [--status-text <valor>] [--preferred-genres <valor>......] [--timezone <valor>]

FLAGS
  -p, --profile=<nome>                  Perfil de configuração
      --api-url=<url>                   Sobrescreve a URL da API para esta execução
      --body=<json>                     Corpo JSON completo
      --body-file=<arquivo>             Arquivo contendo o corpo JSON
      --display-name=<valor>            Campo display_name
      --output=<arquivo>                Grava a resposta bruta em um arquivo
      --preferred-genres=<valor>......  Campo preferred_genres
      --set=<chave=valor>...            Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --status-text=<valor>             Campo status_text
      --timeout=<value>                 [default: 30] Timeout da API em segundos
      --timezone=<valor>                Campo timezone
      --username=<valor>                Campo username

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualiza perfil do usuário autenticado

EXAMPLES
  $ bookclubinho users update --help
```

_See code: [src/commands/users/update.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/update.ts)_

## `bookclubinho users update-notifications`

Atualiza preferências de notificação

```
USAGE
  $ bookclubinho users update-notifications [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--meetings] [--invites] [--approaching-end]
    [--all-updates]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --[no-]all-updates      Campo all_updates
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --[no-]approaching-end  Campo approaching_end
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --[no-]invites          Campo invites
      --[no-]meetings         Campo meetings
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Atualiza preferências de notificação

EXAMPLES
  $ bookclubinho users update-notifications --help
```

_See code: [src/commands/users/update-notifications.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/update-notifications.ts)_

## `bookclubinho users upload-avatar`

Upload de avatar

```
USAGE
  $ bookclubinho users upload-avatar [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body <json> |
    --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...] [--avatar <valor>]

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --avatar=<valor>        Campo avatar
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Upload de avatar

EXAMPLES
  $ bookclubinho users upload-avatar --help
```

_See code: [src/commands/users/upload-avatar.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/users/upload-avatar.ts)_

## `bookclubinho wrapped generate [GROUP_ID] [YEAR]`

Gerar Wrapped

```
USAGE
  $ bookclubinho wrapped generate [GROUP_ID] [YEAR] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id
  [YEAR]      Identificador year

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Gerar Wrapped

EXAMPLES
  $ bookclubinho wrapped generate --help
```

_See code: [src/commands/wrapped/generate.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/wrapped/generate.ts)_

## `bookclubinho wrapped get [GROUP_ID] [YEAR]`

Buscar Wrapped

```
USAGE
  $ bookclubinho wrapped get [GROUP_ID] [YEAR] [--json] [--api-url <url>] [-p <nome>] [--timeout <value>] [--body
    <json> | --body-file <arquivo>] [--output <arquivo>] [--set <chave=valor>...]

ARGUMENTS
  [GROUP_ID]  Identificador group_id
  [YEAR]      Identificador year

FLAGS
  -p, --profile=<nome>        Perfil de configuração
      --api-url=<url>         Sobrescreve a URL da API para esta execução
      --body=<json>           Corpo JSON completo
      --body-file=<arquivo>   Arquivo contendo o corpo JSON
      --output=<arquivo>      Grava a resposta bruta em um arquivo
      --set=<chave=valor>...  Define campo extra do corpo (chave=valor, aceita notação com ponto)
      --timeout=<value>       [default: 30] Timeout da API em segundos

GLOBAL FLAGS
  --json  Format output as json.

DESCRIPTION
  Buscar Wrapped

EXAMPLES
  $ bookclubinho wrapped get --help
```

_See code: [src/commands/wrapped/get.ts](https://github.com/fe-m-bueno/bookclubinho-cli/blob/v0.1.0/src/commands/wrapped/get.ts)_
<!-- commandsstop -->

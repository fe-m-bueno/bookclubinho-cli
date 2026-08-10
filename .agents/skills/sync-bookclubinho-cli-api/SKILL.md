---
name: sync-bookclubinho-cli-api
description: Synchronizes the Bookclubinho CLI with the backend OpenAPI contract, maps endpoints to native oclif commands, generates typed path/query/body flags, and verifies operation coverage. Use when backend routes or Pydantic schemas change, a command is missing or stale, openapi/bookclubinho.json changes, or generated command help is wrong - even if the user only asks to expose a new API action in the CLI.
---

# Sync the Bookclubinho API

## Rules

- Use the backend OpenAPI document as the request-shape source of truth.
- Edit `scripts/generate-commands.mjs`, not `src/generated/operations.ts` or marker-prefixed command files.
- Give every PAT-compatible operation an explicit, stable `topic:action` entry in `commandNames`.
- Keep browser-session auth and token-management endpoints excluded; `api request` remains their explicit escape hatch.
- Mark public and destructive operations explicitly. Do not infer security from missing OpenAPI metadata.

## Workflow

1. Start the backend with its disposable E2E environment or use an already isolated instance.

2. Refresh and review the contract.

   ```bash
   npm run sync:api -- http://localhost:8010/openapi.json
   git diff -- openapi/bookclubinho.json
   ```

3. Generate commands.

   ```bash
   npm run generate
   ```

   If generation reports an unmapped operation, add one explicit `commandNames` entry. Add it to `excluded` only when PAT cannot call it or a dedicated command implements it.

4. Inspect request mapping for each changed operation.

   ```bash
   bin/run.js api operations --search <term>
   bin/run.js <topic> <action> --help
   ```

   Verify path arguments follow placeholder order, JSON fields use schema names, multipart binary fields become file paths, required fields fail before HTTP, and query arrays repeat correctly.

5. Validate coverage and generated code.

   ```bash
   npm run build
   npm test
   ```

   If the OpenAPI operation count changed, update the intentional count in `test/contract.test.ts` only after every new operation is generated or explicitly excluded.

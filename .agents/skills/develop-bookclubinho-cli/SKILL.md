---
name: develop-bookclubinho-cli
description: Implements and maintains the TypeScript oclif client for Bookclubinho, including commands, PAT authentication, profiles, HTTP transport, human and JSON output, uploads, downloads, and SSE. Use when adding a CLI feature, fixing a command, changing src/commands or src/lib, reviewing oclif code, or modifying terminal behavior - even if the user only says Bookclubinho client, shell, automation, or terminal.
---

# Develop the Bookclubinho CLI

## Preserve these contracts

- Keep Node.js 22+, TypeScript strict mode, ESM, oclif 4, and space-separated topics.
- Send PATs only as `Authorization: Bearer`; never print full tokens or commit config files.
- Keep stdout machine-readable under `--json`. Send diagnostics to stderr through oclif errors.
- Treat `src/generated/operations.ts` and generated command modules as build output. Change the OpenAPI generator instead of editing them.
- Keep destructive commands behind `--yes` or an interactive confirmation.

## Workflow

1. Inspect the relevant command and shared layer.

   ```bash
   rg -n "<command-or-endpoint>" src test openapi/bookclubinho.json
   bin/run.js <topic> <command> --help
   ```

2. Choose the implementation path.
   - For a changed backend endpoint or schema, use `$sync-bookclubinho-cli-api`.
   - For custom behavior such as auth, config, raw HTTP, doctor, or SSE, edit `src/commands/` and `src/lib/`.
   - Fetch current oclif documentation through Context7 before changing oclif-specific APIs.

3. Reuse the shared boundaries.
   - Extend `BaseCommand` for profile resolution, consistent errors, and output.
   - Use `ApiClient` for HTTP, JSON, forms, files, and binary output.
   - Return data from `run()`; call `this.output(data)` for human rendering plus oclif JSON serialization.
   - Add a dedicated command only when generated request mapping cannot express the behavior.

4. Add or update tests without using a developer's real config or production API.

   ```bash
   npm run build
   npm run lint
   npm test
   ```

5. Use `$test-bookclubinho-cli` for packaged or real-backend validation. Fix failures, then rerun the smallest failing check and the full suite.

## Definition of done

```bash
npm test
npm audit --audit-level=high
npm pack --dry-run
```

Confirm help text, human output, `--json`, authentication failure, and one successful request for every changed command.

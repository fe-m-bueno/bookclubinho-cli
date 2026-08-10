# Bookclubinho CLI agent instructions

- Use `.agents/skills/develop-bookclubinho-cli` for command, transport, auth, config, or output changes.
- Use `.agents/skills/sync-bookclubinho-cli-api` when backend routes, schemas, OpenAPI, or generated commands change.
- Use `.agents/skills/test-bookclubinho-cli` for validation, packaging, mocks, CI, PAT E2E, or `.env.e2e` work.
- Use `.agents/skills/use-bookclubinho-cli` to operate Bookclubinho through the installed CLI, especially for agent-driven workflows.
- Fetch current documentation through Context7 before changing library-specific oclif or Inquirer APIs.
- Never edit marker-prefixed generated commands or `src/generated/operations.ts`; change `scripts/generate-commands.mjs` and regenerate.
- Never print, commit, or test with a real PAT. Keep write tests in disposable mock or `.env.e2e` environments.
- Run `npm test`, `npm run skills:validate`, and the relevant smoke/E2E tier before handing off changes.

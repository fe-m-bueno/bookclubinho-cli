---
name: test-bookclubinho-cli
description: Validates the Bookclubinho CLI with unit, contract, packaged smoke, and real-backend E2E tests while isolating config, PATs, users, groups, and database state. Use when testing CLI changes, reproducing CI, checking npm packaging, verifying PAT flows, mocking users, or running against backend/.env.e2e - even if the user only asks whether a command works end to end.
---

# Test the Bookclubinho CLI

## Safety boundaries

- Never point write tests at production or a developer profile.
- Use `mkdtemp` config directories and synthetic PATs for mocks.
- Use only `bookclubinho/backend/.env.e2e` for the real backend flow.
- Seed uniquely named `cli-e2e-*` users and physically remove their groups, badges, PAT, and user row afterward.
- Do not flush shared Redis or truncate broad tables for a CLI test.

## Select the smallest sufficient test

1. Run compile, integration, contract, and lint checks for every change.

   ```bash
   npm test
   ```

2. Test the published artifact shape and mocked users after packaging changes.

   ```bash
   npm run test:smoke
   ```

   This packs the CLI, installs it under a temporary prefix, starts a mock API, validates `auth login`, `users me`, and `groups join`, then removes the environment.

3. Run the real backend flow after HTTP, PAT, generated request, database, or E2E changes.

   ```bash
   BOOKCLUBINHO_BACKEND_DIR=../bookclubinho/backend npm run test:e2e
   ```

   This applies migrations, loads `.env.e2e` without printing it, seeds one user and PAT, starts uvicorn on a free port, validates `users me` and `groups create/list/delete`, stops the server, and removes seeded rows.

4. Verify no residue if the real test is interrupted.

   ```bash
   podman exec bookclub-pg psql -U bookclub -d bookclub -tAc \
     "select count(*) from users where email like 'cli-e2e-%@example.com'"
   ```

   Expect `0`. For a verified residue, clean only its exact ID:

   ```bash
   cd ../bookclubinho/backend
   set -a && source .env.e2e && set +a
   PYTHONPATH=. venv/bin/python ../../bookclubinho-cli/test/e2e/seed_user.py \
     cleanup --user-id 00000000-0000-0000-0000-000000000000
   ```

   Replace the example UUID only after querying the `cli-e2e-*` row; never delete an unverified user ID.

5. Finish with supply-chain and package checks.

   ```bash
   npm audit --audit-level=high
   npm pack --dry-run
   ```

Report which tier ran, whether users were mocked or real E2E rows, and whether cleanup reached zero residue.

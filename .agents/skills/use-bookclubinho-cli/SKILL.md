---
name: use-bookclubinho-cli
description: Operates Bookclubinho through its CLI for groups, books, rounds, votes, reading progress, reviews, chat, meetings, badges, quotes, shelves, stats, and Wrapped. Use when an agent must query or change Bookclubinho, automate an app workflow, inspect account data, or run a terminal action—even if the user asks for the result without explicitly mentioning the CLI.
---

# Use Bookclubinho CLI

Use the native command that most closely matches the requested operation. Prefer structured output and preserve the user's active profile.

## Operating rules

- Use `--json` for agent-driven commands; reserve human tables and prompts for an interactive user.
- Never print, log, or commit a PAT. Authenticate with an existing profile or `BOOKCLUBINHO_TOKEN`.
- Check the selected profile and target API before making changes. Never silently switch environments.
- Resolve resource IDs from a list or lookup response. Never guess IDs.
- Inspect command help before a mutation. Pass `--yes` only when the user authorized the destructive action.
- Prefer native commands over `api request`; use the raw request escape hatch only when no native operation exists.

## Workflow

1. Confirm that the CLI is available and inspect the current context:

   ```sh
   bookclubinho --help
   bookclubinho config profiles --json
   bookclubinho auth status --json
   ```

   Run `bookclubinho doctor --json` when connectivity or configuration is uncertain. If authentication is missing, ask the user to provide or configure a PAT; never fabricate credentials.

2. Discover the operation and its exact flags:

   ```sh
   bookclubinho api operations --search groups --json
   bookclubinho groups create --help
   ```

3. Resolve any prerequisite identifiers through a read command:

   ```sh
   bookclubinho groups list --json
   bookclubinho rounds current GROUP_ID --json
   ```

   In an interactive terminal, omit an optional ID to use the selector. In automation, pass the exact ID explicitly.

4. Execute the smallest operation that satisfies the request. Common examples:

   ```sh
   bookclubinho books search --q "Torto Arado" --json
   bookclubinho groups join --invite-code ABC123 --json
   bookclubinho rounds log-progress ROUND_ID --current-page 120 --json
   bookclubinho meetings upcoming --json
   bookclubinho stats me --json
   ```

5. Check the exit status and parse the JSON response. Report the result, relevant identifiers, and any API error without exposing configuration secrets.

6. If no native command exists, use a documented API path:

   ```sh
   bookclubinho api request GET /api/v1/users/me --json
   ```

   Recheck `bookclubinho api operations --search TERM --json` before falling back to a raw request.

## Failure handling

- Treat nonzero exit codes as failures; do not infer success from partial output.
- On `401` or `403`, inspect `auth status` and the profile without displaying the PAT.
- On validation errors, inspect `COMMAND --help` and correct flags or body fields rather than retrying blindly.
- On transport errors, run `doctor`; preserve the configured API URL unless the user explicitly selects another environment.

# pivot-template-ui

GitHub template repository for PIVOT module-ui Angular frontends.

This template generates the scaffold for a new `pivot-{module}-ui` repo
(e.g. `pivot-collaboratif-ui`, `pivot-pilotage-ui`, `pivot-agilite-ui`).

## Using this template

1. Click **"Use this template"** on GitHub, or via CLI:
   ```bash
   gh repo create PIVOT-PLATFORM/pivot-{module}-ui \
     --template PIVOT-PLATFORM/pivot-template-ui \
     --public
   ```

2. Replace every occurrence of `{module}` (lowercase) and `{Module}` (PascalCase)
   throughout the repository:

   | Placeholder | Example |
   |-------------|---------|
   | `{module}` | `collaboratif` |
   | `{Module}` | `Collaboratif` |
   | `{MODULE}` | `COLLABORATIF` |

   Files and locations to update:
   - `package.json` — `name`
   - `angular.json` — project name and build target names
   - `proxy.conf.json` — proxy path
   - `nginx.conf` — proxy location
   - `Dockerfile` — dist path
   - `CLAUDE.md` — module name throughout
   - `src/environments/environment*.ts` — `apiUrl`
   - `src/app/app.routes.ts` — `moduleGuard('{module}')` and lazy-load path
   - `src/app/features/{module}/` → rename directory to `src/app/features/{module}/`
   - `src/app/features/{module}/*.ts` — all filenames and class names
   - `src/assets/i18n/*.json` — translation keys

3. Configure GitHub Packages authentication (see below).

4. Set up branch protection with CODEOWNERS review required.

## GitHub Packages authentication

This module depends on `@pivot-platform/ui-core` and `@pivot-platform/design-system`
published to GitHub Packages.

**Locally:**
```bash
export NODE_AUTH_TOKEN=<your GitHub PAT with read:packages scope>
npm install
```

**In CI:** `GITHUB_TOKEN` is used automatically via the `setup-node` composite action.

**In Docker builds:**
```bash
docker build --build-arg NODE_AUTH_TOKEN=$NODE_AUTH_TOKEN .
```

## Architecture

This module is lazy-loaded by the `pivot-ui` shell. It never runs standalone in production.

```
pivot-ui (shell) ──lazy-load──▶ pivot-{module}-ui
                                      │
                      API /api/{module}/ ─▶ pivot-{module}-core
```

The `moduleGuard` from `@pivot-platform/ui-core` gates the module routes behind
per-tenant activation status (checked via `ModuleStatusService`).

## Stack

- Angular 22 / TypeScript 6
- `@pivot-platform/ui-core` — auth, module guard, header/footer
- `@pivot-platform/design-system` — Angular CDK components, SCSS BEM tokens
- `@jsverse/transloco` — i18n (fr/en)
- Vitest — unit tests
- Playwright — E2E
- GitHub Actions CI (quality + tests + build)
- Plumber — supply chain security gates

## Module contract

- Routes must be lazy-loaded (`loadComponent` / `loadChildren`)
- Root route must be gated by `moduleGuard('{module}')` from `@pivot-platform/ui-core`
- Never import from other `pivot-*-ui` repos — ADR-006
- Never implement auth logic — comes from `@pivot-platform/ui-core`

## CI/CD

- **CI** (`.github/workflows/ci.yml`): lint, tests, production build — triggers on push and PRs
- **PR Checks** (`.github/workflows/pr-checks.yml`): Plumber security gates on every PR

## Documentation

Full architecture, ADR, backlog → [pivot-docs](https://github.com/PIVOT-PLATFORM/pivot-docs)

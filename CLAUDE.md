# CLAUDE.md — PIVOT-{MODULE}-UI

## Projet

**PIVOT-{MODULE}-UI** — frontend Angular du domaine **{Module}** de la suite PIVOT.

Backend associé : **pivot-{module}-core** (Java/Spring Boot, schéma `{module}`).
Shell frontend (header/footer, OIDC, portail) : **pivot-ui**.
Documentation générale et backlog : **pivot-docs**.

> Ce repo a été généré depuis `PIVOT-PLATFORM/pivot-template-ui`.
> Remplacer `{module}` (minuscules) et `{Module}` (PascalCase) dans l'ensemble du code.

## Communication

Concise et directe. Pas de récapitulatifs.

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Framework | Angular 22 · TypeScript 6 |
| Auth / Layout | `@pivot-platform/ui-core` (`moduleGuard`, `AuthService`, `HeaderComponent`) |
| Composants | `@pivot-platform/design-system` (Angular CDK + SCSS BEM) |
| i18n | `@jsverse/transloco` |
| Tests | Vitest + `@angular/build:unit-test` |
| E2E | Playwright |
| CI/CD | GitHub Actions · Plumber |

## Architecture

Ce module est **lazy-loadé** depuis le shell `pivot-ui`. Il ne se déploie jamais seul
en production — le nginx du shell route le trafic vers le bon module backend.

```
pivot-ui (shell) ──lazy-load──▶ pivot-{module}-ui
                                      │
                      API /api/{module}/ ─▶ pivot-{module}-core
```

## Règles absolues

- Jamais de logique d'authentification dans ce repo — vient de `@pivot-platform/ui-core`
- Jamais de styles globaux propriétaires — utiliser `@pivot-platform/design-system`
- Jamais d'import cross-module (imports depuis un autre `pivot-*-ui`) — contrat ADR-006
- Toutes les routes feature : lazy-loading (`loadComponent` / `loadChildren`)
- `ModuleGuard` (`moduleGuard('{module}')`) sur la route racine — obligatoire

## Feature modules

Chaque feature s'ajoute dans `src/app/features/{module}/` comme route lazy-loadée :

```typescript
// src/app/features/{module}/{module}.routes.ts
export const MODULE_ROUTES: Routes = [
  { path: 'ma-feature', loadComponent: () => import('./ma-feature/ma-feature.component') },
];
```

## Commits

Format Conventional Commits (`type(scope): message`).
Branche : `feat/{us-id}-{slug}` ou `fix/{id}-{slug}`.
Co-author : `Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>`

## GitHub Packages

Ce repo consomme des packages `@pivot-platform` depuis GitHub Packages.
En local : `export NODE_AUTH_TOKEN=<PAT read:packages>`.
En CI : `GITHUB_TOKEN` via `actions/setup-node` (`.github/actions/setup-node`).

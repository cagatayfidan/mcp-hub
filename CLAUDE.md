# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commit rules

- Do not add `Co-Authored-By` or any other Claude/AI attribution lines to commit messages.

## Commands

```bash
pnpm install          # install dependencies

pnpm start:dev        # run in watch mode (development)
pnpm build            # compile to dist/
pnpm start:prod       # run compiled output

pnpm test             # unit tests (jest, rootDir: src, *.spec.ts)
pnpm test:watch       # unit tests in watch mode
pnpm test:e2e         # e2e tests (test/jest-e2e.json)
pnpm test:cov         # coverage report

pnpm lint             # eslint --fix
pnpm format           # prettier --write

# Prisma
pnpm prisma migrate dev   # apply migrations and regenerate client
pnpm prisma generate      # regenerate client after schema changes
pnpm prisma studio        # open DB browser
```

To run a single test file: `pnpm test -- src/auth/auth.service.spec.ts`

## Environment

Copy `.env` and set real values before starting:

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/mcp_hub?schema=public
JWT_SECRET=change-me-in-production
JWT_EXPIRES_IN=7d
```

The app listens on `PORT` (default 3000) and mounts all routes under `/api`.

## Architecture

**mcp-hub** is a NestJS REST API that manages MCP (Model Context Protocol) servers with multi-tenant RBAC. The stack is NestJS 11 + Prisma 5 + PostgreSQL.

### Module layout

Each domain has the standard NestJS triad (`module / controller / service`) under `src/`:

| Module | Responsibility |
|---|---|
| `prisma` | Singleton `PrismaService` (extends `PrismaClient`); imported by every module that needs DB access |
| `auth` | Register (`POST /api/auth/register`) and login (`POST /api/auth/login`); issues JWT via `passport-local` + `passport-jwt` |
| `users` | CRUD for `User`; password hashing with bcryptjs |
| `organizations` | Top-level tenants; manages `OrganizationMember` with `MemberRole` |
| `projects` | Sub-units of an org; `requireMembership()` helper used by other services for authorization checks |
| `mcp-servers` | Registers MCP servers (TRUSTED vs BYO tier) scoped to an org |
| `grants` | Fine-grained access control linking users → servers → tools within a project |

### Auth flow

- `POST /api/auth/login` runs `passport-local` (validates email+password, returns JWT)
- All protected routes use `@UseGuards(AuthGuard('jwt'))` — JWT extracted from `Authorization: Bearer <token>`
- The JWT payload is `{ sub: userId, email }`, which `JwtStrategy.validate()` maps to `{ userId, email }` on `req.user`

### Data model key relationships

```
Organization
  ├── OrganizationMember (users with MemberRole)
  ├── Project
  │     ├── ProjectMember (users with MemberRole)
  │     ├── ProjectServer  (links projects ↔ McpServers)
  │     ├── Grant          (user × server × targetType access)
  │     └── AuditLog
  └── McpServer
        └── Grant
```

`Grant.targetType` is `SERVER | NAMESPACE | TOOL`. `GrantsService.resolveEffectivePermissions()` aggregates grants for a (user, project) pair into per-server allowed-tool lists — this is the entry point for an MCP gateway to consult before proxying tool calls.

### Authorization pattern

Services call `ProjectsService.requireMembership(projectId, actorId, [roles])` before mutating data. This throws `ForbiddenException` if the actor lacks the required role. There is no global guard — authorization is enforced per-service-method.

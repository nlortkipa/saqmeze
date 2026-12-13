# saqmeze

saqmeze is a freelance marketplace for Georgia. Freelancers list services with a price and delivery time. Clients browse those listings and choose a service to order.

The [Next.js](https://nextjs.org) app opens in Georgian and uses a light theme. Clients can browse `/categories`, open a category such as `/categories/design`, or explore all sample listings at `/services`. Searches open `/search?q=…`. Freelancers start at `/work` and go straight to sign-up to offer a service. Both modes share the same registration, login and password recovery forms. English routes use the `/en` prefix.

Authentication, publishing and ordering are UI previews. The app does not send credentials, create accounts, publish listings or place orders.

![The Georgian landing page with the two marketplace modes, service search and categories](docs/images/home.png)

## Stack

| Concern         | Tool                                                                      |
| --------------- | ------------------------------------------------------------------------- |
| Framework       | Next.js 16 (App Router), React 19, TypeScript                             |
| Styling         | Tailwind CSS 4                                                            |
| Back-end        | Next.js Route Handlers in `src/app/api/` (Vercel Functions in production) |
| Tests           | Vitest and React Testing Library                                          |
| Lint and format | ESLint, Prettier                                                          |
| Package manager | pnpm (version pinned in `package.json`)                                   |
| CI              | GitHub Actions                                                            |

## Run it locally

You need **Node.js 24.15 or later** (see `.nvmrc`) and **pnpm**. If you don't have pnpm, `corepack enable` installs the pinned version.

```bash
git clone https://github.com/nlortkipa/saqmeze.git
cd saqmeze
pnpm install
pnpm dev
```

Open <http://localhost:3000>. The API is at <http://localhost:3000/api/health>.

## Test it

```bash
pnpm check   # format check, lint, typecheck and unit tests: the same checks CI runs
pnpm build   # production build; CI runs this too
```

Individual commands:

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `pnpm dev`          | Dev server with hot reload on port 3000      |
| `pnpm build`        | Production build                             |
| `pnpm start`        | Serve the production build                   |
| `pnpm test`         | Run all unit tests once                      |
| `pnpm test:watch`   | Re-run tests when files change               |
| `pnpm lint`         | ESLint                                       |
| `pnpm typecheck`    | Generate Next.js route types, then run `tsc` |
| `pnpm format`       | Format every file with Prettier              |
| `pnpm format:check` | Check formatting without changing files      |

## API

| Method | Path          | Body               | Response                                             |
| ------ | ------------- | ------------------ | ---------------------------------------------------- |
| GET    | `/api/health` |                    | `200 {"status":"ok"}`                                |
| POST   | `/api/greet`  | `{"name": string}` | `200 {"message": string}` or `400 {"error": string}` |

```bash
curl -X POST http://localhost:3000/api/greet \
  -H 'content-type: application/json' -d '{"name":"Ada"}'
```

## Deploying

Production: **<https://saqmeze.vercel.app>**, from the `saqmeze` project in the HC team on Vercel.

- Every push to `main` (including merged PRs) builds and deploys to production automatically.
- Pull requests and other branches **never** deploy: [`vercel.json`](vercel.json) turns Git deployments off for every branch except `main`. Check PRs locally with `pnpm build && pnpm start`.

Social preview images use absolute URLs built from `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets on every deployment. Locally they fall back to `http://localhost:3000`; there's nothing to configure.

Vercel project settings: framework preset Next.js, Node.js 24.x, production branch `main`, and PR and commit comments turned off.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). AI coding agents should start with [AGENTS.md](AGENTS.md).

## License

[MIT](LICENSE)

# Stack Genie

**Choose what you're building and what it needs. Get a suggested tech stack in a few clicks.**

For the first hour of a project, when you want a sensible starting list instead of another comparison article.

<p align="center"><img src="docs/screenshot.png" width="560" alt="Stack Genie: web app, React, login and payments chosen, with the recommended stack below"></p>

## Quick start

You need Node 18 or newer.

```bash
git clone https://github.com/brendan-in-tech/stack_genie.git
cd stack_genie
npm ci
npm run dev
```

Open <http://localhost:5173>.

## How to use it

1. Pick a type: mobile, web, backend or full-stack.
2. Pick one or more platforms, such as iOS, React or Django.
3. Tick what it needs: login, real-time chat, payments, AI or a database.
4. Read the suggestion, or download it as `stack-recommendations.json`.

### Example

A web app on React with login and payments gets:

| Part | Suggestion |
|---|---|
| Frontend | React.js, Next.js |
| Database | PostgreSQL |
| Tools | Supabase Auth, JWT, Stripe, PayPal SDK |

## Known limits

- **It follows rules, not AI.** Every suggestion comes from [`src/data/recommendations.ts`](src/data/recommendations.ts). Change that file to change the advice.
- **Some choices add nothing yet.** Next.js as a web platform and Firebase as a backend have no rule.
- **It runs entirely in the browser.** There is no account, server or tracking in the code.

## Project layout

| Path | What is in it |
|---|---|
| `src/App.tsx` | The choices and the page |
| `src/data/recommendations.ts` | The rules |
| `src/components/RecommendationCard.tsx` | How a suggestion is shown |
| `src/types.ts` | Types |

Built with React 18, TypeScript, Vite and Tailwind CSS.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the build |
| `npm run lint` | Run ESLint (reports 6 unused names today) |

## License

No `LICENSE` file yet. The previous README said MIT.

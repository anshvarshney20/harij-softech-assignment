# Harij Softech — Frontend assignment (Next.js)

Two routes mirror the ConsultOpen / Figma screens: **`/`** dashboard (greeting, quote, **ConsultOpen AI** with chips + gradient send, focus cards, roadmap stepper, **Build Basics** checklist, Mind Gym, right analytics widgets) and **`/sessions`** career roadmap **Sessions** timeline (Build Basics module, decorative locked rows, journey donut, recommendations, resources). Shared **sidebar + top bar** match the provided layouts (teal `#209494`, pink CTAs, Inter).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Submission brief — approach

- **State:** Task completion is the single source of truth. `sessionPhase` and `progressPercent` are derived from the task list (`src/lib/session.ts`). The checklist uses `useSyncExternalStore` with a tiny external store backed by `localStorage` (`src/hooks/usePersistedTasks.ts`) so reads stay in sync with writes without effect-driven `setState` loops.
- **Structure:** Route-level pages stay thin; interactive UI lives under `src/components/{session,chat,layout}`. Mock AI is isolated in `src/lib/mock-ai.ts` so a future `fetch("/api/chat")` can drop in without rewriting the UI.
- **Session rules:** Tasks unlock in order; unchecking a task clears completion for tasks after it. **Start / Continue / Completed** map to zero, partial, and full completion counts.
- **AI coach:** Composer + Send; chips set the prompt text and **submit** the same path as manual send. Responses are async mocks with a short delay.

## Figma fidelity

Primary tokens are in `src/app/globals.css` (`--teal`, `--pink`, `--bg-page`, etc.), tuned to the screenshots you shared. Tweak radii or spacing in the shell under `src/components/shell/` and page sections under `src/components/dashboard/` and `src/components/sessions/` if your Dev Mode values differ slightly.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new), or run `npm run build` then `npm run start` for a production build.

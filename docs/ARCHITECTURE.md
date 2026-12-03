# Initial Architecture

## Clients
- Web: Next.js App Router.
- Android: Expo + React Native.
- Shared domain contracts: `packages/theology-core`.

## First vertical slice: Systematic Theology Research Agent
1. User enters a doctrine or theological question.
2. Research workspace captures the question, scope, language, tradition/perspective (optional), and desired depth.
3. Research plan separates primary biblical texts, historical/theological sources, interpretive observations, and synthesis.
4. Output is structured into definition, biblical foundations, historical development, major positions, objections, contemporary application, and bibliography.
5. Every claim requiring evidence carries a reference or is marked as an inference / needs verification.
6. Human reviewer approves or edits before export to teaching notes or a video script.

## Source integrity
- Never fabricate verse references, quotations, page numbers, authors, or publication details.
- Record translation/version for Bible quotations.
- Distinguish the biblical text from interpretation and doctrinal conclusions.
- Present significant Christian traditions fairly; do not silently present one tradition as universal consensus.
- Mark disputed questions and uncertainty explicitly.

## Initial technical choices
- pnpm monorepo.
- Next.js for web; Expo for Android.
- Shared TypeScript package for doctrine models and workflow contracts.
- AI provider, database, authentication, and source-index integrations remain adapter-based and are not hard-coded into the UI.

## Next milestones
1. Complete the first usable research form and structured results experience.
2. Add a secure server-side AI provider adapter (API keys only in server secrets).
3. Add persistent projects, source records, and review history.
4. Add export to Telugu/English teaching notes and video scripts.
5. Add Android navigation and offline-friendly drafts.

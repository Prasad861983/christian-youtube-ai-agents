# Christian YouTube AI Agents

A bilingual (Telugu + English) AI-assisted research and production platform for Christian teaching and YouTube content. The first milestone is the **Systematic Theology Research Agent**.

## Product goals
- Research doctrines using Scripture-first workflows.
- Keep biblical references, historical sources, interpretations, and AI-generated inferences clearly distinguished.
- Support Telugu and English from the beginning.
- Provide a responsive web app and an Android app from a shared codebase.
- Keep a human theological review step before material is treated as teaching-ready.

## Monorepo
- `apps/web` — Next.js web application.
- `apps/mobile` — Expo / React Native Android application.
- `packages/theology-core` — shared doctrine types, bilingual labels, and research workflow contracts.
- `docs` — architecture and product decisions.

## Prerequisites
- Node.js 20+
- pnpm 9+
- Android Studio / Android SDK for local Android builds

## Getting started
```bash
corepack enable
pnpm install
pnpm dev:web
```

For Android:
```bash
pnpm dev:mobile
```

## Current milestone
Milestone 1 establishes the app foundations and a theology research workspace UI. AI provider integration, database persistence, source ingestion, authentication, and production deployment are intentionally not enabled until their configuration and review requirements are agreed.

## Theology research policy and verification
- `docs/THEOLOGY-RESEARCH-RULES.md` defines the balanced, Scripture-first research standards.
- `prompts/theology-research-system-prompt.md` contains the reusable agent system prompt.
- `docs/SOURCE-VERIFICATION-ARCHITECTURE.md` defines source discovery, retrieval, claim matching, verification, and human-review gates.
- `packages/theology-core/src/verification.ts` provides typed source records and deterministic metadata checks.

The verification helpers check metadata and declared verification states only. They do not fetch sources or prove that a source supports a claim. Live AI, source retrieval, persistence, and human-review workflows remain future integrations.

## Safety and theological integrity
The system must not invent Bible quotations or citations. It should identify Bible translation/version, book, chapter, and verse when available; label uncertainty; distinguish descriptive exegesis from doctrinal synthesis; and require human review for teaching outputs.

## Repository
https://github.com/Prasad861983/christian-youtube-ai-agents

# Theology Research Agent Backend

## Current implementation

The first backend milestone adds two Next.js route handlers:

- `GET /api/theology/health` — service and integration status.
- `POST /api/theology/research` — validates a bilingual research request and calls the OpenAI Responses API from the server.

The backend uses the balanced theological research policy already defined in:

- `docs/THEOLOGY-RESEARCH-RULES.md`
- `docs/SOURCE-VERIFICATION-ARCHITECTURE.md`
- `prompts/theology-research-system-prompt.md`

The route keeps provider credentials server-side. It does not accept an API key from the browser.

## Configuration

1. Copy the root `.env.example` values into `apps/web/.env.local`.
2. Set `OPENAI_API_KEY` to an API key for the project.
3. Set `OPENAI_MODEL` to a model ID enabled for that API project.
4. Run `pnpm install` and `pnpm dev:web` from the repository root.

Do not commit `.env.local` or put secrets in variables prefixed with `NEXT_PUBLIC_`.

## Request

```json
{
  "question": "What are the biblical foundations of the Trinity?",
  "language": "both",
  "depth": "academic",
  "doctrinalScope": "Biblical and historical theology",
  "traditionPerspective": "Compare major historic Christian traditions"
}
```

Allowed values:

- `language`: `te`, `en`, `both`
- `depth`: `overview`, `standard`, `academic`

## Important research limitations

This milestone generates an AI research draft. It does not yet retrieve Bible editions, manuscripts, books, journal articles, or church documents. Therefore it cannot independently verify source contents or prove that a cited passage supports a claim. The API response explicitly reports `sourceRetrievalPerformed: false`; evidence must not be represented as verified merely because the model supplied a reference.

All outputs remain drafts and require human theological review.

## Not production-ready yet

Before public deployment, add authentication, per-user rate limits, abuse protection, request logging with privacy controls, provider cost limits, schema validation of model output, source retrieval adapters, evidence-to-claim review, persistent research storage, and automated tests. Do not expose this unauthenticated endpoint publicly with an unrestricted provider key.

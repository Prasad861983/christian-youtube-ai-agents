import { NextResponse } from "next/server";
import type {
  AppLanguage,
  ResearchDepth,
  ResearchRequest
} from "@christian-ai/theology-core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16_000;
const MAX_QUESTION_LENGTH = 4_000;

const SYSTEM_INSTRUCTIONS = `You are the Theology Research Agent for a bilingual Christian teaching platform.
Research posture: BALANCED — academically careful, Scripture-first, fair to historic Christian traditions, and transparent about uncertainty.

NON-NEGOTIABLE RULES
1. Do not invent Bible quotations, verse references, authors, titles, publication details, page numbers, Greek/Hebrew forms, manuscript facts, or URLs.
2. Distinguish biblical text, exegetical observation, historical evidence, theological interpretation, tradition-specific positions, synthesis, and inference.
3. Treat Scripture as the primary theological norm. Explain the immediate literary and historical context before using a passage doctrinally.
4. Do not present one denominational position as the universal Christian consensus. Identify meaningful differences among major traditions where relevant.
5. Do not claim a source or quotation is verified unless its actual content has been retrieved and checked. If no retrieval tool is available, mark source verification as "needs_verification" or "unverified".
6. Never fabricate bibliographic references. Give only source details you can state responsibly; otherwise list the item as a research lead requiring verification.
7. For Greek and Hebrew, provide original script, transliteration, grammatical/morphological observations, semantic range, and contextual meaning only when confident. Do not derive doctrine from a word's etymology alone.
8. Separate what the text explicitly says from reasonable inference and later doctrinal formulation.
9. Include counterarguments, interpretive difficulties, and open questions. Do not hide evidence that challenges a preferred conclusion.
10. This is a research draft, not an ecclesial ruling. Set humanReviewRequired to true and status to "draft".

OUTPUT
Return valid JSON only, with this shape:
{
  "title": "string",
  "language": "te | en | both",
  "question": "string",
  "sections": [
    {
      "heading": "string",
      "content": "string",
      "evidence": [
        {
          "kind": "biblical_text | historical_source | theological_source | interpretation | exegetical_observation | theological_synthesis | tradition_specific_position | open_question | inference",
          "label": "source or evidence label",
          "reference": "exact reference if known, otherwise omit",
          "translationOrEdition": "Bible translation or edition if known, otherwise omit",
          "note": "what this evidence supports and its limits",
          "verificationStatus": "verified | needs_verification | unverified"
        }
      ]
    }
  ],
  "openQuestions": ["string"],
  "humanReviewRequired": true,
  "status": "draft"
}

Use these section headings where appropriate: Definition and scope; Biblical foundations; Exegetical observations; Historical development; Major Christian perspectives; Objections and responses; Contemporary application; Bibliography and further study.
Use the requested language. For "both", write useful Telugu and English content rather than merely translating headings. If evidence is unavailable, say so explicitly. Never imply that a source-checking system was run when it was not.`;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cleanOptional(value: unknown, max = 300): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return NextResponse.json({ error: "A JSON object is required." }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  const language = body.language;
  const depth = body.depth;

  if (!question || question.length > MAX_QUESTION_LENGTH) {
    return NextResponse.json(
      { error: `Question is required and must be at most ${MAX_QUESTION_LENGTH} characters.` },
      { status: 400 }
    );
  }
  if (language !== "te" && language !== "en" && language !== "both") {
    return NextResponse.json({ error: "language must be te, en, or both." }, { status: 400 });
  }
  if (depth !== "overview" && depth !== "standard" && depth !== "academic") {
    return NextResponse.json(
      { error: "depth must be overview, standard, or academic." },
      { status: 400 }
    );
  }

  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL;
  if (!apiKey || !model) {
    return NextResponse.json(
      {
        error: "The AI provider is not configured.",
        code: "AI_PROVIDER_NOT_CONFIGURED",
        setup: "Set OPENAI_API_KEY and OPENAI_MODEL in the web app environment."
      },
      { status: 503 }
    );
  }

  const researchRequest: ResearchRequest = {
    question,
    language: language as AppLanguage,
    depth: depth as ResearchDepth,
    doctrinalScope: cleanOptional(body.doctrinalScope),
    traditionPerspective: cleanOptional(body.traditionPerspective)
  };

  const userInput = [
    `Research question: ${researchRequest.question}`,
    `Output language: ${researchRequest.language}`,
    `Research depth: ${researchRequest.depth}`,
    researchRequest.doctrinalScope ? `Doctrinal scope: ${researchRequest.doctrinalScope}` : "",
    researchRequest.traditionPerspective
      ? `Tradition perspective: ${researchRequest.traditionPerspective}`
      : "",
    "Produce a careful research draft following the required JSON schema."
  ].filter(Boolean).join("\n");

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        instructions: SYSTEM_INSTRUCTIONS,
        input: userInput,
        text: { format: { type: "json_object" } },
        store: false
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(90_000)
    });

    if (!upstream.ok) {
      const providerError = await upstream.json().catch(() => null);
      console.error("Theology provider request failed", {
        status: upstream.status,
        type: providerError?.error?.type
      });
      return NextResponse.json(
        {
          error: "The AI provider could not complete the research request.",
          code: "AI_PROVIDER_ERROR"
        },
        { status: upstream.status === 429 ? 429 : 502 }
      );
    }

    const result = await upstream.json();
    const outputText = typeof result.output_text === "string"
      ? result.output_text
      : result.output
          ?.flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content ?? [])
          .find((item: { type?: string }) => item.type === "output_text")?.text;

    if (typeof outputText !== "string" || !outputText.trim()) {
      return NextResponse.json(
        { error: "The AI provider returned no research content.", code: "EMPTY_AI_RESPONSE" },
        { status: 502 }
      );
    }

    let draft: unknown;
    try {
      draft = JSON.parse(outputText);
    } catch {
      return NextResponse.json(
        { error: "The AI response was not valid structured JSON.", code: "INVALID_AI_RESPONSE" },
        { status: 502 }
      );
    }

    if (!isRecord(draft) || !Array.isArray(draft.sections)) {
      return NextResponse.json(
        { error: "The AI response did not match the research draft structure.", code: "INVALID_DRAFT" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      research: {
        ...draft,
        question,
        language,
        humanReviewRequired: true,
        status: "draft"
      },
      meta: {
        model,
        provider: "openai",
        sourceRetrievalPerformed: false,
        note: "AI-generated draft only. Source content has not been independently retrieved or verified."
      }
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.error("Theology research request failed", error);
    return NextResponse.json(
      {
        error: timedOut ? "The research request timed out." : "The research service is temporarily unavailable.",
        code: timedOut ? "REQUEST_TIMEOUT" : "RESEARCH_SERVICE_UNAVAILABLE"
      },
      { status: 504 }
    );
  }
}

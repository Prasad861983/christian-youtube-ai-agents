import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    service: "theology-research-agent",
    status: "online",
    version: "0.1.0",
    aiProviderConfigured: Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_MODEL),
    sourceRetrievalEnabled: false,
    persistenceEnabled: false,
    humanReviewRequired: true
  });
}

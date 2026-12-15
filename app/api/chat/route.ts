import { NextResponse } from "next/server";
import { buildPortfolioSystemPrompt } from "@/services/chatbotContext";

interface ChatMessageInput {
  role: "user" | "assistant";
  content: string;
}

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const FALLBACK_MODEL = "llama-3.3-70b-versatile";

async function callGroq(
  apiKey: string,
  model: string,
  messages: { role: string; content: string }[],
) {
  return fetch(GROQ_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.4,
      max_tokens: 1000,
    }),
  });
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is not configured on the server." },
        { status: 500 },
      );
    }

    const body = (await req.json()) as {
      messages?: ChatMessageInput[];
      locale?: string;
    };

    const rawMessages = Array.isArray(body.messages) ? body.messages : [];
    const sanitized = rawMessages
      .filter(
        (m): m is ChatMessageInput =>
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0,
      )
      .slice(-8)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 800),
      }));

    if (sanitized.length === 0) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 },
      );
    }

    const locale = body.locale === "en" ? "en" : "id";
    const systemPrompt = buildPortfolioSystemPrompt(locale);
    const groqMessages = [
      { role: "system", content: systemPrompt },
      ...sanitized,
    ];

    const primaryModel = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
    let res = await callGroq(apiKey, primaryModel, groqMessages);

    if (!res.ok && primaryModel !== FALLBACK_MODEL) {
      res = await callGroq(apiKey, FALLBACK_MODEL, groqMessages);
    }

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return NextResponse.json(
        { error: "Failed to get response from Groq.", detail: errText },
        { status: 502 },
      );
    }

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
      usage?: {
        prompt_tokens?: number;
        completion_tokens?: number;
        total_tokens?: number;
      };
    };
    const reply = data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "Empty response from AI." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      reply,
      usage: {
        promptTokens: data.usage?.prompt_tokens ?? 0,
        completionTokens: data.usage?.completion_tokens ?? 0,
        totalTokens: data.usage?.total_tokens ?? 0,
      },
    });
  } catch (error) {
    console.error("[api/chat]", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 },
    );
  }
}

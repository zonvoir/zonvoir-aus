import { NextResponse } from "next/server";

interface ConsultationPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  companyName?: unknown;
  interestedField?: unknown;
  budget?: unknown;
  message?: unknown;
}

const DEFAULT_API_URL = "https://www.zonvoir.com/api/consultations";

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: ConsultationPayload;
  try {
    body = (await request.json()) as ConsultationPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const fullName = cleanString(body.fullName);
  const email = cleanString(body.email);
  const phone = cleanString(body.phone);
  const companyName = cleanString(body.companyName);
  const interestedField = cleanString(body.interestedField);
  const budget = cleanString(body.budget);
  const rawMessage = cleanString(body.message);
  const message = budget
    ? rawMessage
      ? `${rawMessage}\n\nEstimated Project Budget: ${budget}`
      : `Estimated Project Budget: ${budget}`
    : rawMessage;

  if (!fullName || !email || !phone) {
    return NextResponse.json(
      { error: "Full name, business email and phone are required." },
      { status: 400 }
    );
  }

  const apiUrl = process.env.CONSULTATION_API_URL || DEFAULT_API_URL;
  const source = process.env.CONSULTATION_SOURCE || "";

  if (!source) {
    return NextResponse.json(
      { error: "Consultation source is not configured." },
      { status: 500 }
    );
  }

  try {
    const upstream = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        fullName,
        email,
        phone,
        companyName,
        interestedField,
        message,
        source,
      }),
    });

    const rawText = await upstream.text();
    let upstreamData: Record<string, unknown> | null = null;
    try {
      upstreamData = rawText
        ? (JSON.parse(rawText) as Record<string, unknown>)
        : null;
    } catch {
      upstreamData = null;
    }

    if (!upstream.ok) {
      const errorMsg =
        (typeof upstreamData?.message === "string" && upstreamData.message) ||
        (typeof upstreamData?.error === "string" && upstreamData.error) ||
        "Could not submit your consultation request. Please try again.";

      return NextResponse.json({ error: errorMsg }, { status: upstream.status });
    }

    return NextResponse.json({ ok: true, data: upstreamData }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the server right now. Please try again." },
      { status: 502 }
    );
  }
}

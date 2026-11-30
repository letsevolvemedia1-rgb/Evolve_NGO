import { NextResponse } from "next/server";

import { readCaptchaToken, validateEngagementInquiry, isDatabaseConfigured } from "@/lib/form-submissions";
import { createEngagementInquiry } from "@/lib/google-sheets";
import { isTurnstileConfigured, verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Google Sheets database is not configured yet." },
      { status: 503 },
    );
  }

  if (!isTurnstileConfigured()) {
    return NextResponse.json(
      { error: "Captcha is not configured yet. Set Turnstile keys first." },
      { status: 503 },
    );
  }

  try {
    const payload = await request.json();
    const validation = validateEngagementInquiry(payload);

    if (!validation.ok) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const captchaVerification = await verifyTurnstileToken(
      readCaptchaToken(payload),
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null,
    );

    if (!captchaVerification.ok) {
      return NextResponse.json({ error: captchaVerification.error }, { status: 400 });
    }

    await createEngagementInquiry(validation.data);

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("engagement-inquiries POST failed", error);
    return NextResponse.json({ error: "Unable to submit the form right now." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  email: z.string().email("Invalid email address"),
});

const BUTTONDOWN_API_KEY = process.env.BUTTONDOWN_API_KEY;
const BUTTONDOWN_API = "https://api.buttondown.com/v1/subscribers";

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const { email } = bodySchema.parse(raw);

    if (!BUTTONDOWN_API_KEY) {
      console.warn("BUTTONDOWN_API_KEY is not set. Add it in .env to enable newsletter signups.");
      return NextResponse.json(
        { error: "Newsletter signup is not configured" },
        { status: 503 }
      );
    }

    const res = await fetch(BUTTONDOWN_API, {
      method: "POST",
      headers: {
        Authorization: `Token ${BUTTONDOWN_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: email,
        tags: ["jandnexus-website", "dispatch-updates"],
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const msg = JSON.stringify(data);
      const isDuplicate =
        res.status === 400 || res.status === 409
          ? msg.toLowerCase().includes("already") || msg.toLowerCase().includes("exist")
          : false;
      if (isDuplicate) return NextResponse.json({ success: true });
      console.error("Buttondown API error:", res.status, data);
      return NextResponse.json(
        { error: "Could not subscribe. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.flatten().fieldErrors },
        { status: 400 }
      );
    }
    console.error(err);
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    );
  }
}

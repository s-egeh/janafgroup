import { NextResponse } from "next/server";
import { z } from "zod";
import { sendServiceInquiryEmail } from "@/lib/email";

const baseSchema = z.object({
  formType: z.enum(["logistics", "transportation", "energy", "packaging"]),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  message: z.string().min(1, "Message is required"),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const base = baseSchema.parse(raw);
    const extra: Record<string, string> = {};
    const allowed = [
      "company",
      "payloadWeight",
      "dimensions",
      "volume",
      "materialType",
      "cargoDescription",
      "specs",
      "originLocation",
      "destination",
      "cargoType",
      "dateRequired",
      "originPoint",
      "destinationPoint",
      "requiredDispatchDate",
      "estimatedWeight",
      "fragilityLevel",
      "onSitePackaging",
    ];
    for (const key of allowed) {
      const val = raw[key];
      if (typeof val === "string") extra[key] = val;
      else if (typeof val === "boolean") extra[key] = val ? "Yes" : "No";
    }
    await sendServiceInquiryEmail({
      ...base,
      ...extra,
    });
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
      { error: "Failed to submit" },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { sendDispatchEmail } from "@/lib/email";

const bodySchema = z.object({
  department: z.string().min(1, "Department required"),
  company: z.string().min(1, "Company required"),
  contactPerson: z.string().min(1, "Contact person required"),
  phone: z.string().min(1, "Phone required"),
  email: z.string().email("Invalid email"),
  origin: z.string().min(1, "Origin required"),
  destination: z.string().min(1, "Destination required"),
  hazmatType: z.string().optional(),
  dimensions: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const data = bodySchema.parse(raw);

    await sendDispatchEmail({
      department: data.department,
      company: data.company,
      contactPerson: data.contactPerson,
      phone: data.phone,
      email: data.email,
      origin: data.origin,
      destination: data.destination,
      hazmatType: data.hazmatType,
      dimensions: data.dimensions,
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
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

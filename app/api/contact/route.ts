import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { sendContactEmail } from "@/lib/email";
import { Contact } from "@/models/Contact";

const bodySchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  service: z.string().optional().default(""),
  cargoDetails: z.string().optional().default(""),
  message: z.string().min(1, "Message is required"),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const data = bodySchema.parse(raw);

    const conn = await connectDB();
    if (conn) {
      await Contact.create({
        name: data.name,
        email: data.email,
        service: data.service,
        cargoDetails: data.cargoDetails,
        message: data.message,
      });
    }

    await sendContactEmail({
      name: data.name,
      email: data.email,
      service: data.service,
      cargoDetails: data.cargoDetails,
      message: data.message,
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

import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { sendQuoteEmail } from "@/lib/email";
import { Quote } from "@/models/Quote";

const bodySchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  weight: z.string().min(1, "Weight/cargo is required"),
  pickupLocation: z.string().min(1, "Pickup location is required"),
  dropOffLocation: z.string().min(1, "Drop-off location is required"),
  message: z.string().optional().default(""),
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const data = bodySchema.parse(raw);

    const conn = await connectDB();
    if (conn) {
      await Quote.create({
        name: data.name,
        email: data.email,
        weight: data.weight,
        pickupLocation: data.pickupLocation,
        dropOffLocation: data.dropOffLocation,
        message: data.message,
      });
    }

    await sendQuoteEmail({
      name: data.name,
      email: data.email,
      weight: data.weight,
      pickupLocation: data.pickupLocation,
      dropOffLocation: data.dropOffLocation,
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

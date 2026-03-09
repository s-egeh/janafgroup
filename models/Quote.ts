import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    weight: { type: String, required: true },
    pickupLocation: { type: String, required: true },
    dropOffLocation: { type: String, required: true },
    message: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Quote =
  mongoose.models.Quote || mongoose.model("Quote", quoteSchema);

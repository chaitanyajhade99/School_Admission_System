// server/models/Fee.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IFee extends Document {
  name: string;
  amountINR: number;
  description?: string;
  createdAt: Date;
}

const FeeSchema = new Schema<IFee>({
  name: { type: String, required: true },
  amountINR: { type: Number, required: true },
  description: { type: String },
  createdAt: { type: Date, default: () => new Date() }
});

export default mongoose.models.Fee || mongoose.model<IFee>("Fee", FeeSchema);

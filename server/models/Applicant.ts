// server/models/Applicant.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IApplicant extends Document {
  name: string;
  email: string;
  phone?: string;
  dob?: Date;
  createdAt: Date;
  status?: "new" | "review" | "accepted" | "rejected";
  extra?: Record<string, any>;
}

const ApplicantSchema = new Schema<IApplicant>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  dob: { type: Date },
  status: { type: String, enum: ["new", "review", "accepted", "rejected"], default: "new" },
  extra: { type: Schema.Types.Mixed },
  createdAt: { type: Date, default: () => new Date() }
});

export default mongoose.models.Applicant || mongoose.model<IApplicant>("Applicant", ApplicantSchema);

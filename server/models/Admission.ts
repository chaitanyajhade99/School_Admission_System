// server/models/Admission.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IAdmission extends Document {
  applicantId: mongoose.Types.ObjectId;
  program: string;
  appliedAt: Date;
  status: "pending" | "enrolled" | "cancelled";
  feesPaidINR?: number;
}

const AdmissionSchema = new Schema<IAdmission>({
  applicantId: { type: Schema.Types.ObjectId, ref: "Applicant", required: true },
  program: { type: String, required: true },
  appliedAt: { type: Date, default: () => new Date() },
  status: { type: String, enum: ["pending", "enrolled", "cancelled"], default: "pending" },
  feesPaidINR: { type: Number, default: 0 }
});

export default mongoose.models.Admission || mongoose.model<IAdmission>("Admission", AdmissionSchema);

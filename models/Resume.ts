import { Schema, model, models, Types } from "mongoose";
import { Resume, Section } from "@/types/resume";

const SectionSchema = new Schema<Section>(
  {
    type: {
      type: String,
      required: true,
      enum: ["education", "work", "accomplishments", "skills", "custom"],
    },
    title: { type: String },
    content: { type: Schema.Types.Mixed as any, default: [] },
  },
  { _id: false }
);

const ResumeSchema = new Schema<Resume>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    personalInfo: {
      name: { type: String, required: true },
      address: { type: String },
      email: { type: String },
      phone: { type: String },
      links: { type: [String], default: [] },
      aboutMe: { type: String },
    },
    sections: { type: [SectionSchema], default: [] },
    templateId: { type: String },
  },
  { timestamps: true }
);

const ResumeModel = models.Resume || model<Resume>("Resume", ResumeSchema);

export default ResumeModel;

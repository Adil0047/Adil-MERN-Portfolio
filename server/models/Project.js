import mongoose from "mongoose";

const projectMediaSchema = new mongoose.Schema(
  {
    src: { type: String, required: true, trim: true, maxlength: 500 },
    alt: { type: String, trim: true, default: "", maxlength: 240 },
    label: { type: String, trim: true, default: "", maxlength: 100 },
  },
  { _id: false },
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    description: { type: String, required: true, trim: true, maxlength: 1200 },
    category: { type: String, required: true, trim: true, maxlength: 100 },
    period: { type: String, trim: true, default: "", maxlength: 80 },
    organization: { type: String, trim: true, default: "", maxlength: 140 },
    location: { type: String, trim: true, default: "", maxlength: 140 },
    contribution: { type: String, trim: true, default: "", maxlength: 1600 },
    technologies: [{ type: String, trim: true, maxlength: 60 }],
    github: { type: String, trim: true, default: "", maxlength: 400 },
    liveDemo: { type: String, trim: true, default: "", maxlength: 400 },
    image: { type: String, trim: true, default: "", maxlength: 500 },
    imageAlt: { type: String, trim: true, default: "", maxlength: 240 },
    media: { type: [projectMediaSchema], default: [] },
    sourceLabel: { type: String, trim: true, default: "", maxlength: 100 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

projectSchema.index({ featured: -1, createdAt: -1 });

export default mongoose.models.Project || mongoose.model("Project", projectSchema);

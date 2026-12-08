import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, default: 'Noida, India' },
    period: { type: String, required: true, trim: true },
    projectTitle: { type: String, default: '' },
    summary: { type: String, default: '' },
    highlights: [{ type: String }],
    techStack: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);

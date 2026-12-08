import mongoose from 'mongoose';

const skillGroupSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, trim: true },
    skills: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('SkillGroup', skillGroupSchema);

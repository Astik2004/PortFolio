import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    bio: { type: String, required: true },
    location: { type: String, default: 'Noida, India' },
    email: { type: String, required: true, trim: true },
    statusText: { type: String, default: 'Open to Backend / FinTech Roles' },
    isAvailable: { type: Boolean, default: true },
    experienceYears: { type: String, default: '1.5+' },
    currentFocus: [{ type: String }],
    githubUrl: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    resumeUrl: { type: String, default: '' },
    avatarUrl: { type: String, default: '' },
    education: {
      degree: { type: String, default: '' },
      institution: { type: String, default: '' },
      location: { type: String, default: '' },
      period: { type: String, default: '' },
      cgpa: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export default mongoose.model('Profile', profileSchema);

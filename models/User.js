const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['freelancer', 'client'], required: true },
    skills: [{ type: String }], // Array of strings
    experience: { type: String }, // General experience summary (keep as-is)

    // New fields for profile enhancement
    portfolioWebsite: { type: String }, // e.g., "https://myportfolio.com"
    linkedinProfile: { type: String }, // e.g., "https://linkedin.com/in/username"
    githubProfile: { type: String }, // Optional: For developers
    bio: { type: String }, // Short bio/description

    // Past experiences as an array of objects for structured history
    pastExperiences: [
      {
        title: { type: String }, // e.g., "Senior Developer"
        company: { type: String }, // e.g., "TechCorp"
        duration: { type: String }, // e.g., "2020 - 2023"
        description: { type: String }, // Brief details
      },
    ],

    // Portfolio reference (keep as-is)
    portfolio: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Portfolio' }],

    // Other optional fields (e.g., for future use)
    location: { type: String }, // e.g., "Lagos, Nigeria"
    hourlyRate: { type: Number }, // For freelancers
    profileImage: { type: String }, // URL to profile pic (upload via Cloudinary)
  },
  {
    timestamps: true, // Auto-add createdAt/updatedAt
  },
);

userSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

module.exports = mongoose.model('User', userSchema);

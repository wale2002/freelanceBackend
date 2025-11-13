// const User = require('../models/User');

// const matchFreelancers = async (project) => {
//   const freelancers = await User.find({ skills: { $in: project.skills }, role: 'freelancer' });
//   // Add more intelligent matching logic if needed, e.g., scoring based on experience
//   return freelancers;
// };

// module.exports = { matchFreelancers };

// src/services/matchService.js (Implemented: Transforms raw freelancers into structured matches with score/reason; handles skill overlap, experience bonuses; limits to top 10)
const User = require('../models/User');

const matchFreelancers = async (project) => {
  try {
    if (!project.skills || project.skills.length === 0) {
      console.log('No project skills - returning empty matches');
      return [];
    }

    // Query freelancers with overlapping skills (exclude project client)
    const freelancers = await User.find({
      role: 'freelancer',
      skills: { $in: project.skills }, // At least one matching skill
      _id: { $ne: project.client._id }, // Exclude owner
    })
      .select(
        'name email skills bio experience hourlyRate profileImage location pastExperiences',
      ) // Relevant fields (exclude password!)
      .lean(); // Plain objects for perf

    console.log(`Found ${freelancers.length} potential freelancers`);

    // Transform to matches with score/reason
    const matches = freelancers.map((freelancer) => {
      // Calculate score: % skill overlap + bonuses
      const skillOverlap = project.skills.filter((skill) =>
        freelancer.skills.includes(skill),
      ).length;
      const overlapPercent = Math.min(
        (skillOverlap / project.skills.length) * 100,
        100,
      ); // 0-100%
      let score = overlapPercent;

      // Bonuses (customize based on your logic)
      if (freelancer.experience) {
        const expYears = parseInt(freelancer.experience) || 0;
        if (expYears >= 5)
          score += 10; // Experience bonus
        else if (expYears >= 2) score += 5;
      }
      if (freelancer.hourlyRate && project.budget) {
        if (freelancer.hourlyRate <= project.budget / 10) score += 5; // Budget fit bonus
      }
      score = Math.min(score, 100); // Cap at 100

      // Generate reason
      let reason = `${skillOverlap} matching skills: ${project.skills.filter((skill) => freelancer.skills.includes(skill)).join(', ')}`;
      if (freelancer.experience)
        reason += `. ${freelancer.experience} experience.`;
      if (freelancer.bio)
        reason += ` Bio: "${freelancer.bio.substring(0, 50)}..."`;
      else reason += '. No bio provided.';

      return {
        freelancer, // Full user object (without password)
        score: Math.round(score), // Integer %
        reason: reason || 'Basic skill match',
      };
    });

    // Sort by score descending, limit to top 10 (or adjust)
    const sortedMatches = matches
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    console.log(`Returning ${sortedMatches.length} structured matches`);
    return sortedMatches;
  } catch (error) {
    console.error('matchFreelancers error:', error);
    return []; // Graceful fallback
  }
};

module.exports = { matchFreelancers };

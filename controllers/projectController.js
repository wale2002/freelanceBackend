// const Project = require('../models/Project');
// const Bid = require('../models/Bid');
// const Chat = require('../models/Chat');
// const mongoose = require('mongoose');
// const axios = require('axios');

// /**
//  * Creates a new project for the authenticated client.
//  * @param {Object} req - Express request object
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// const createProject = async (req, res) => {
//   try {
//     // Basic auth check
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     // Input validation (expand with Joi if needed)
//     const { title, description, skills, budget } = req.body;
//     if (
//       !title ||
//       !description ||
//       !budget ||
//       budget <= 0 ||
//       !Array.isArray(skills)
//     ) {
//       return res
//         .status(400)
//         .json({ message: 'Missing or invalid required fields' });
//     }

//     const project = new Project({
//       ...req.body,
//       client: req.user.id,
//     });
//     await project.save();
//     res.status(201).json(project);
//   } catch (error) {
//     console.error('Error creating project:', error);
//     res
//       .status(400)
//       .json({ message: 'Failed to create project', error: error.message });
//   }
// };

// /**
//  * Retrieves projects with pagination and population.
//  * Includes client name and existing chat ID for one-on-one conversation (if authenticated).
//  * Local DB projects only.
//  * @param {Object} req - Express request object
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// const getProjects = async (req, res) => {
//   try {
//     // FIXED: Re-added pagination variables (were missing after copy-paste)
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;
//     const skip = (page - 1) * limit;

//     // Use .lean() to get plain objects + populate (attachments persist)
//     let projects = await Project.find()
//       .populate('client', 'name email')
//       .populate({
//         path: 'bids',
//         populate: { path: 'freelancer', select: 'name' },
//       })
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(limit)
//       .lean();

//     const total = await Project.countDocuments();

//     // Attach clientChat (works on plain objects)
//     if (req.user && req.user.id) {
//       const currentUserId = req.user.id;
//       for (let project of projects) {
//         if (project.client && project.client._id.toString() !== currentUserId) {
//           const existingChat = await Chat.findOne({
//             participants: { $all: [currentUserId, project.client._id] },
//           }).select('_id');

//           project.clientChat = {
//             name: project.client.name,
//             chatId: existingChat ? existingChat._id : null,
//           };
//         }
//       }
//     }

//     res.json({ projects, total, page, limit });
//   } catch (error) {
//     console.error('Error fetching projects:', error);
//     res
//       .status(500)
//       .json({ message: 'Failed to fetch projects', error: error.message });
//   }
// };

// /**
//  * Submits a bid on a project.
//  * @param {Object} req - Express request object
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// const bidOnProject = async (req, res) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();
//   try {
//     // Basic auth check
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Unauthorized' });
//     }

//     const { projectId } = req.params;
//     const { amount, proposal } = req.body;

//     // Input validation
//     if (!amount || amount <= 0) {
//       return res.status(400).json({ message: 'Invalid amount' });
//     }
//     if (!proposal || proposal.trim().length < 10) {
//       return res
//         .status(400)
//         .json({ message: 'Proposal too short (min 10 chars)' });
//     }

//     // Verify project exists and user isn't the client
//     const project = await Project.findById(projectId).session(session);
//     if (!project) {
//       return res.status(404).json({ message: 'Project not found' });
//     }
//     if (project.client.toString() === req.user.id) {
//       return res
//         .status(403)
//         .json({ message: 'Clients cannot bid on their own projects' });
//     }

//     // Check for duplicate bid (one per freelancer per project)
//     const existingBid = await Bid.findOne({
//       freelancer: req.user.id,
//       project: projectId,
//     }).session(session);
//     if (existingBid) {
//       return res
//         .status(400)
//         .json({ message: 'You already bid on this project' });
//     }

//     const bid = new Bid({
//       freelancer: req.user.id,
//       project: projectId,
//       amount,
//       proposal,
//     });
//     await bid.save({ session });

//     await Project.findByIdAndUpdate(
//       projectId,
//       { $push: { bids: bid._id } },
//       { session },
//     );

//     await session.commitTransaction();
//     res.status(201).json(bid);
//   } catch (error) {
//     await session.abortTransaction();
//     console.error('Error submitting bid:', error);
//     res
//       .status(400)
//       .json({ message: 'Failed to submit bid', error: error.message });
//   } finally {
//     session.endSession();
//   }
// };

// const getProjectById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Validate ID format
//     if (!mongoose.Types.ObjectId.isValid(id)) {
//       return res
//         .status(400)
//         .json({ success: false, message: 'Invalid project ID' });
//     }

//     // Fetch project with population
//     let project = await Project.findById(id)
//       .populate('client', 'name email profileImage role') // Enhanced: Add profileImage/role if available
//       .populate({
//         path: 'bids',
//         populate: {
//           path: 'freelancer',
//           select: 'name profileImage hourlyRate',
//         }, // Enhanced: Add freelancer details
//       })
//       .lean();

//     if (!project) {
//       return res
//         .status(404)
//         .json({ success: false, message: 'Project not found' });
//     }

//     // Attach clientChat if authenticated (consistent with getProjects)
//     if (req.user && req.user.id) {
//       const currentUserId = req.user.id;
//       if (project.client && project.client._id.toString() !== currentUserId) {
//         const existingChat = await Chat.findOne({
//           participants: { $all: [currentUserId, project.client._id] },
//         }).select('_id');

//         project.clientChat = {
//           name: project.client.name,
//           chatId: existingChat ? existingChat._id : null,
//         };
//       }
//     }

//     res.json({ success: true, data: project });
//   } catch (error) {
//     console.error('Error fetching project by ID:', error);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// };

// /**
//  * Fetches external jobs for display (standalone GET endpoint; authenticated users only).
//  * Maps API results to Project schema for consistent frontend rendering.
//  * @param {Object} req - Express request object
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */

// /**
//  * Fetches remote jobs from Remote OK API (free, no key) with fallback mock if empty.
//  * Maps results to Project-like objects for consistency.
//  */
// const importExternalJobs = async (req, res) => {
//   try {
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Authentication required' });
//     }

//     const params = req.method === 'POST' ? req.body : req.query;
//     const page = parseInt(params.page) || 1;
//     const limit = parseInt(params.limit) || 10;
//     const { query: searchTag = 'dev', location = 'remote' } = params;

//     if (!searchTag || searchTag.trim().length < 2) {
//       return res
//         .status(400)
//         .json({
//           message: 'Search tag must be at least 2 characters (e.g., "python")',
//         });
//     }

//     const apiUrl = `https://remoteok.com/api?tags=${encodeURIComponent(searchTag)}`;
//     console.log('Remote OK API URL:', apiUrl);

//     let apiJobs = [];
//     let total = 0;
//     let isMock = false;

//     try {
//       const response = await axios.get(apiUrl, { timeout: 10000 });
//       const rawJobs = response.data || [];

//       // NEW: Detailed logging for debug
//       console.log(
//         'rawJobs type:',
//         typeof rawJobs,
//         'isArray:',
//         Array.isArray(rawJobs),
//       );
//       if (rawJobs.length > 0) {
//         console.log(
//           'First job sample:',
//           JSON.stringify(rawJobs[0], null, 2).substring(0, 200),
//         ); // Preview
//       }

//       // FIXED: Guard + force array
//       if (!Array.isArray(rawJobs)) {
//         console.log('Unexpected API response—setting to empty array');
//         apiJobs = [];
//       } else {
//         total = rawJobs.length;
//         const start = (page - 1) * limit;
//         apiJobs = rawJobs.slice(start, start + limit);
//         console.log(
//           `Fetched ${total} total jobs, returning ${apiJobs.length} for page ${page}`,
//         );
//       }
//     } catch (apiError) {
//       console.error(
//         'Remote OK API Error (falling back to mock):',
//         apiError.message,
//         apiError.response?.status,
//       );
//       apiJobs = []; // Ensure array
//     }

//     // Fallback mock if empty/non-array
//     if (apiJobs.length === 0) {
//       console.log('No API results—using mock job fallback');
//       isMock = true;
//       const mockJob = {
//         position: 'Software Engineer (Remote OK Mock)',
//         description:
//           'Full-stack dev role building scalable apps. Remote, flexible hours. Tech: React, Node.js, MongoDB.',
//         tags: ['javascript', 'react', 'node'], // FIXED: Array, no split needed
//         company: 'Tech Startup Inc.',
//         salary_min: 80000, // Full USD
//         salary_max: 120000,
//         apply_url: 'https://example.com/remote-job',
//         date: new Date().toISOString(),
//         location: 'Remote',
//       };
//       apiJobs = [mockJob];
//       total = 1;
//     }

//     // FIXED: Final guard before map
//     if (!Array.isArray(apiJobs)) {
//       throw new Error(
//         `apiJobs is not an array after processing: ${typeof apiJobs} (length: ${apiJobs?.length})`,
//       );
//     }

//     // Map to Project schema
//     const projects = apiJobs.map((job, index) => {
//       console.log(`Mapping job ${index}:`, job.position); // Per-job log for trace

//       // FIXED: Skills—direct from tags array
//       const skills = Array.isArray(job.tags)
//         ? job.tags.map((t) => t.trim().toLowerCase()).slice(0, 10)
//         : extractSkillsFromDescription(job.description || '');

//       // FIXED: Salary—midpoint in full USD
//       let budget = 60000;
//       if (
//         typeof job.salary_min === 'number' &&
//         typeof job.salary_max === 'number'
//       ) {
//         const min = job.salary_min;
//         const max = job.salary_max > 0 ? job.salary_max : min;
//         budget = Math.round((min + max) / 2);
//       } else if (typeof job.salary_min === 'number') {
//         budget = job.salary_min;
//       }

//       return {
//         _id: new mongoose.Types.ObjectId(),
//         title: job.position || 'Remote Job',
//         description: job.description || '',
//         skills,
//         budget,
//         client: {
//           name: job.company || 'Remote Company',
//           email: null,
//           _id: null,
//         },
//         bids: [],
//         createdAt: job.date ? new Date(job.date) : new Date(),
//         source: isMock ? 'mock' : 'remoteok',
//         jobUrl: job.apply_url || job.url || '',
//         remote: true,
//         location: job.location || 'Remote',
//       };
//     });

//     res.json({
//       projects,
//       total,
//       page,
//       limit,
//       sources: { [isMock ? 'mock' : 'remoteok']: projects.length },
//       message: isMock
//         ? 'Using mock for testing—check console for API error. Try VPN if in restricted region.'
//         : `Remote OK jobs fetched (${total} total available)—apply via jobUrl. Powered by remoteok.com`,
//     });
//   } catch (error) {
//     console.error('Error in importExternalJobs:', error.message, error.stack);
//     res
//       .status(500)
//       .json({ message: 'Failed to import jobs', error: error.message });
//   }
// };

// // Helpers (updated extract for more tags)
// function extractSkillsFromDescription(description) {
//   if (!description) return [];
//   const skillPatterns =
//     /\b(React|Node\.?js|Python|JavaScript|TypeScript|SQL|Docker|Kubernetes|AWS|Azure|Git|Agile|Java|MongoDB|PostgreSQL|GraphQL|Vue|Angular|J2EE|Elixir|Solidity|Web3|Crypto|DevOps|Backend|Frontend|Fullstack)\b/gi;
//   const matches = description.match(skillPatterns) || [];
//   return [
//     ...new Set(matches.map((m) => m.toLowerCase().replace(/\./g, ''))),
//   ].slice(0, 10);
// }
// module.exports = {
//   createProject,
//   getProjects,
//   bidOnProject,
//   getProjectById,
//   importExternalJobs,
// };

const Project = require('../models/Project');
const Bid = require('../models/Bid');
const Chat = require('../models/Chat');
const mongoose = require('mongoose');
const axios = require('axios');

/**
 * Creates a new project for the authenticated client.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const createProject = async (req, res) => {
  try {
    // Basic auth check
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Input validation (expand with Joi if needed)
    const { title, description, skills, budget } = req.body;
    if (
      !title ||
      !description ||
      !budget ||
      budget <= 0 ||
      !Array.isArray(skills)
    ) {
      return res
        .status(400)
        .json({ message: 'Missing or invalid required fields' });
    }

    const project = new Project({
      ...req.body,
      client: req.user.id,
    });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    console.error('Error creating project:', error);
    res
      .status(400)
      .json({ message: 'Failed to create project', error: error.message });
  }
};

/**
 * Retrieves projects with pagination and population.
 * Includes client name and existing chat ID for one-on-one conversation (if authenticated).
 * Local DB projects only.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const getProjects = async (req, res) => {
  try {
    // FIXED: Re-added pagination variables (were missing after copy-paste)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Use .lean() to get plain objects + populate (attachments persist)
    let projects = await Project.find()
      .populate('client', 'name email')
      .populate({
        path: 'bids',
        populate: { path: 'freelancer', select: 'name' },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Project.countDocuments();

    // Attach clientChat (works on plain objects)
    if (req.user && req.user.id) {
      const currentUserId = req.user.id;
      for (let project of projects) {
        if (project.client && project.client._id.toString() !== currentUserId) {
          const existingChat = await Chat.findOne({
            participants: { $all: [currentUserId, project.client._id] },
          }).select('_id');

          project.clientChat = {
            name: project.client.name,
            chatId: existingChat ? existingChat._id : null,
          };
        }
      }
    }

    res.json({ projects, total, page, limit });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res
      .status(500)
      .json({ message: 'Failed to fetch projects', error: error.message });
  }
};

/**
 * Submits a bid on a project.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const bidOnProject = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    // Basic auth check
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { projectId } = req.params;
    const { amount, proposal } = req.body;

    // Input validation
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }
    if (!proposal || proposal.trim().length < 10) {
      return res
        .status(400)
        .json({ message: 'Proposal too short (min 10 chars)' });
    }

    // Verify project exists and user isn't the client
    const project = await Project.findById(projectId).session(session);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.client.toString() === req.user.id) {
      return res
        .status(403)
        .json({ message: 'Clients cannot bid on their own projects' });
    }

    // Check for duplicate bid (one per freelancer per project)
    const existingBid = await Bid.findOne({
      freelancer: req.user.id,
      project: projectId,
    }).session(session);
    if (existingBid) {
      return res
        .status(400)
        .json({ message: 'You already bid on this project' });
    }

    const bid = new Bid({
      freelancer: req.user.id,
      project: projectId,
      amount,
      proposal,
    });
    await bid.save({ session });

    await Project.findByIdAndUpdate(
      projectId,
      { $push: { bids: bid._id } },
      { session },
    );

    await session.commitTransaction();
    res.status(201).json(bid);
  } catch (error) {
    await session.abortTransaction();
    console.error('Error submitting bid:', error);
    res
      .status(400)
      .json({ message: 'Failed to submit bid', error: error.message });
  } finally {
    session.endSession();
  }
};

const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: 'Invalid project ID' });
    }

    // Fetch project with population
    let project = await Project.findById(id)
      .populate('client', 'name email profileImage role') // Enhanced: Add profileImage/role if available
      .populate({
        path: 'bids',
        populate: {
          path: 'freelancer',
          select: 'name profileImage hourlyRate',
        }, // Enhanced: Add freelancer details
      })
      .lean();

    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: 'Project not found' });
    }

    // Attach clientChat if authenticated (consistent with getProjects)
    if (req.user && req.user.id) {
      const currentUserId = req.user.id;
      if (project.client && project.client._id.toString() !== currentUserId) {
        const existingChat = await Chat.findOne({
          participants: { $all: [currentUserId, project.client._id] },
        }).select('_id');

        project.clientChat = {
          name: project.client.name,
          chatId: existingChat ? existingChat._id : null,
        };
      }
    }

    res.json({ success: true, data: project });
  } catch (error) {
    console.error('Error fetching project by ID:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

/**
 * Fetches external jobs for display (standalone GET endpoint; authenticated users only).
 * Maps API results to Project schema for consistent frontend rendering.
 * Updated to use Jobicy API.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
// const importExternalJobs = async (req, res) => {
//   try {
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({ message: 'Authentication required' });
//     }

//     const params = req.method === 'POST' ? req.body : req.query;
//     const page = parseInt(params.page) || 1;
//     const limit = Math.min(parseInt(params.limit) || 10, 50); // Cap at API max
//     const { query: searchTag = 'dev', location = 'remote' } = params;

//     if (!searchTag || searchTag.trim().length < 2) {
//       return res.status(400).json({
//         message: 'Search tag must be at least 2 characters (e.g., "python")',
//       });
//     }

//     // Updated: Jobicy API URL (count max 50, no true pagination—fetch all and slice)
//     const apiUrl = `https://jobicy.com/api/v2/remote-jobs?count=50&tag=${encodeURIComponent(searchTag)}`;
//     console.log('Jobicy API URL:', apiUrl);

//     let apiJobs = [];
//     let total = 0;
//     let lastUpdate = new Date();

//     try {
//       const response = await axios.get(apiUrl, { timeout: 10000 });
//       const apiData = response.data;

//       // NEW: Detailed logging for debug
//       console.log(
//         'apiData type:',
//         typeof apiData,
//         'jobs array?',
//         Array.isArray(apiData.jobs),
//       );
//       if (apiData.jobs && apiData.jobs.length > 0) {
//         console.log(
//           'First job sample:',
//           JSON.stringify(apiData.jobs[0], null, 2).substring(0, 200),
//         ); // Preview
//       }

//       // FIXED: Extract jobs array and total from response structure
//       const rawJobs = apiData.jobs || [];
//       total = apiData.jobCount || rawJobs.length;

//       // Set lastUpdate for createdAt
//       lastUpdate = apiData.lastUpdate
//         ? new Date(apiData.lastUpdate)
//         : new Date();

//       if (!Array.isArray(rawJobs)) {
//         console.log('Unexpected API response—setting to empty array');
//         apiJobs = [];
//       } else {
//         const start = (page - 1) * limit;
//         apiJobs = rawJobs.slice(start, start + limit);
//         console.log(
//           `Fetched ${total} total jobs, returning ${apiJobs.length} for page ${page}`,
//         );
//       }
//     } catch (apiError) {
//       console.error(
//         'Jobicy API Error:',
//         apiError.message,
//         apiError.response?.status,
//       );
//       apiJobs = []; // Ensure array
//       total = 0;
//     }

//     // FIXED: Final guard before map
//     if (!Array.isArray(apiJobs)) {
//       throw new Error(
//         `apiJobs is not an array after processing: ${typeof apiJobs} (length: ${apiJobs?.length})`,
//       );
//     }

//     // Map to Project schema (updated for Jobicy fields)
//     const projects = apiJobs.map((job, index) => {
//       console.log(`Mapping job ${index}:`, job.jobTitle); // Per-job log for trace

//       // Skills: Extract from description (no native tags array in Jobicy)
//       const skills = extractSkillsFromDescription(job.jobDescription || '');

//       // Salary: Midpoint in full USD (assume USD if not specified) - fields may be absent
//       let budget = 60000;
//       if (
//         typeof job.annualSalaryMin === 'number' &&
//         typeof job.annualSalaryMax === 'number' &&
//         job.annualSalaryMax > 0
//       ) {
//         budget = Math.round((job.annualSalaryMin + job.annualSalaryMax) / 2);
//       } else if (typeof job.annualSalaryMin === 'number') {
//         budget = job.annualSalaryMin;
//       }

//       // Simple HTML strip for description (basic; use library like striptags in prod)
//       const cleanDescription = (job.jobDescription || '')
//         .replace(/<[^>]*>/g, '')
//         .trim();

//       // Handle array fields
//       const jobIndustry = Array.isArray(job.jobIndustry)
//         ? job.jobIndustry.join(', ')
//         : job.jobIndustry || '';
//       const jobType = Array.isArray(job.jobType)
//         ? job.jobType.join(', ')
//         : job.jobType || 'full-time';

//       return {
//         _id: new mongoose.Types.ObjectId(),
//         title: job.jobTitle || 'Remote Job',
//         description: cleanDescription,
//         skills,
//         budget,
//         client: {
//           name: job.companyName || 'Remote Company',
//           email: null,
//           _id: null,
//         },
//         bids: [],
//         createdAt: lastUpdate,
//         source: 'jobicy',
//         jobUrl: job.url || '',
//         remote: true,
//         location: job.jobGeo || 'Remote',
//         // Extras for frontend if needed
//         companyLogo: job.companyLogo || null,
//         jobType,
//         jobIndustry,
//         jobLevel: job.jobLevel || '',
//       };
//     });

//     const message =
//       total > 0
//         ? `Jobicy remote jobs fetched (${total} total available)—apply via jobUrl. Powered by jobicy.com`
//         : `No remote jobs found for tag '${searchTag}'. Try another tag.`;

//     res.json({
//       projects,
//       total,
//       page,
//       limit,
//       sources: { jobicy: projects.length },
//       message,
//     });
//   } catch (error) {
//     console.error('Error in importExternalJobs:', error.message, error.stack);
//     res
//       .status(500)
//       .json({ message: 'Failed to import jobs', error: error.message });
//   }
// };

// // Helpers (updated extract for more tags)
// function extractSkillsFromDescription(description) {
//   if (!description) return [];
//   const skillPatterns =
//     /\b(React|Node\.?js|Python|JavaScript|TypeScript|SQL|Docker|Kubernetes|AWS|Azure|Git|Agile|Java|MongoDB|PostgreSQL|GraphQL|Vue|Angular|J2EE|Elixir|Solidity|Web3|Crypto|DevOps|Backend|Frontend|Fullstack)\b/gi;
//   const matches = description.match(skillPatterns) || [];
//   return [
//     ...new Set(matches.map((m) => m.toLowerCase().replace(/\./g, ''))),
//   ].slice(0, 10);
// }
const importExternalJobs = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const params = req.method === 'POST' ? req.body : req.query;
    const page = parseInt(params.page) || 1;
    const limit = Math.min(parseInt(params.limit) || 10, 50); // Cap at API max
    const { query: searchTag = 'dev', location = 'remote' } = params;

    if (!searchTag || searchTag.trim().length < 2) {
      return res.status(400).json({
        message: 'Search tag must be at least 2 characters (e.g., "python")',
      });
    }

    // Updated: Jobicy API URL (count max 50, no true pagination—fetch all and slice)
    const apiUrl = `https://jobicy.com/api/v2/remote-jobs?count=50&tag=${encodeURIComponent(searchTag)}`;
    console.log('Jobicy API URL:', apiUrl);

    let apiJobs = [];
    let total = 0;
    let lastUpdate = new Date();

    try {
      const response = await axios.get(apiUrl, { timeout: 10000 });
      const apiData = response.data;

      // NEW: Detailed logging for debug
      console.log(
        'apiData type:',
        typeof apiData,
        'jobs array?',
        Array.isArray(apiData.jobs),
      );
      if (apiData.jobs && apiData.jobs.length > 0) {
        console.log(
          'First job sample:',
          JSON.stringify(apiData.jobs[0], null, 2).substring(0, 200),
        ); // Preview
      }

      // FIXED: Extract jobs array and total from response structure
      const rawJobs = apiData.jobs || [];
      total = apiData.jobCount || rawJobs.length;

      // Set lastUpdate for createdAt
      lastUpdate = apiData.lastUpdate
        ? new Date(apiData.lastUpdate)
        : new Date();

      if (!Array.isArray(rawJobs)) {
        console.log('Unexpected API response—setting to empty array');
        apiJobs = [];
      } else {
        const start = (page - 1) * limit;
        apiJobs = rawJobs.slice(start, start + limit);
        console.log(
          `Fetched ${total} total jobs, returning ${apiJobs.length} for page ${page}`,
        );
      }
    } catch (apiError) {
      console.error(
        'Jobicy API Error:',
        apiError.message,
        apiError.response?.status,
      );
      apiJobs = []; // Ensure array
      total = 0;
    }

    // FIXED: Final guard before map
    if (!Array.isArray(apiJobs)) {
      throw new Error(
        `apiJobs is not an array after processing: ${typeof apiJobs} (length: ${apiJobs?.length})`,
      );
    }

    // Map to Project schema (updated for Jobicy fields)
    const projects = apiJobs.map((job, index) => {
      console.log(`Mapping job ${index}:`, job.jobTitle); // Per-job log for trace

      // Skills: Extract from description (no native tags array in Jobicy)
      const skills = extractSkillsFromDescription(job.jobDescription || '');

      // Salary: Midpoint in full USD (assume USD if not specified) - fields may be absent
      let budget = 60000;
      if (
        typeof job.annualSalaryMin === 'number' &&
        typeof job.annualSalaryMax === 'number' &&
        job.annualSalaryMax > 0
      ) {
        budget = Math.round((job.annualSalaryMin + job.annualSalaryMax) / 2);
      } else if (typeof job.annualSalaryMin === 'number') {
        budget = job.annualSalaryMin;
      }

      // Simple HTML strip for description (basic; use library like striptags in prod)
      const cleanDescription = (job.jobDescription || '')
        .replace(/<[^>]*>/g, '')
        .trim();

      // Handle array fields
      const jobIndustry = Array.isArray(job.jobIndustry)
        ? job.jobIndustry.join(', ')
        : job.jobIndustry || '';
      const jobType = Array.isArray(job.jobType)
        ? job.jobType.join(', ')
        : job.jobType || 'full-time';

      return {
        _id: new mongoose.Types.ObjectId(),
        originalId: job.id, // FIXED: Add originalId for frontend matching
        title: job.jobTitle || 'Remote Job',
        description: cleanDescription,
        skills,
        budget,
        client: {
          name: job.companyName || 'Remote Company',
          email: null,
          _id: null,
        },
        bids: [],
        createdAt: lastUpdate,
        source: 'jobicy',
        jobUrl: job.url || '',
        remote: true,
        location: job.jobGeo || 'Remote',
        // Extras for frontend if needed
        companyLogo: job.companyLogo || null,
        jobType,
        jobIndustry,
        jobLevel: job.jobLevel || '',
      };
    });

    const message =
      total > 0
        ? `Jobicy remote jobs fetched (${total} total available)—apply via jobUrl. Powered by jobicy.com`
        : `No remote jobs found for tag '${searchTag}'. Try another tag.`;

    res.json({
      projects,
      total,
      page,
      limit,
      sources: { jobicy: projects.length },
      message,
    });
  } catch (error) {
    console.error('Error in importExternalJobs:', error.message, error.stack);
    res
      .status(500)
      .json({ message: 'Failed to import jobs', error: error.message });
  }
};

// Helpers (updated extract for more tags)
function extractSkillsFromDescription(description) {
  if (!description) return [];
  const skillPatterns =
    /\b(React|Node\.?js|Python|JavaScript|TypeScript|SQL|Docker|Kubernetes|AWS|Azure|Git|Agile|Java|MongoDB|PostgreSQL|GraphQL|Vue|Angular|J2EE|Elixir|Solidity|Web3|Crypto|DevOps|Backend|Frontend|Fullstack)\b/gi;
  const matches = description.match(skillPatterns) || [];
  return [
    ...new Set(matches.map((m) => m.toLowerCase().replace(/\./g, ''))),
  ].slice(0, 10);
}

module.exports = {
  createProject,
  getProjects,
  bidOnProject,
  getProjectById,
  importExternalJobs,
};

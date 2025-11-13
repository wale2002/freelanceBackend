// const { matchFreelancers } = require('../services/matchService');
// const Project = require('../models/Project');

// /**
//  * Retrieves freelancer matches for a specific project.
//  * Only accessible by the project's client.
//  * @param {Object} req - Express request object (with req.user from auth middleware)
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// // const getMatches = async (req, res) => {
// //   try {
// //     // Auth check
// //     if (!req.user || !req.user.id) {
// //       return res.status(401).json({
// //         success: false,
// //         message: 'Unauthorized',
// //       });
// //     }

// //     const { projectId } = req.params;

// //     // Input validation: Ensure projectId is a valid ObjectId
// //     if (!projectId || !/^[0-9a-fA-F]{24}$/.test(projectId)) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Invalid project ID',
// //       });
// //     }

// //     // Fetch and populate project (include relevant fields for matching service)
// //     const project = await Project.findById(projectId)
// //       .populate('client', 'name email') // Optional: Populate client if needed
// //       .populate('bids', 'freelancer amount proposal'); // Populate bids for potential matching logic

// //     if (!project) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Project not found',
// //       });
// //     }

// //     // Authorization: Only project client can view matches
// //     if (project.client.toString() !== req.user.id) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Access denied: Only the project owner can view matches',
// //       });
// //     }

// //     // Get matches via service
// //     const matches = await matchFreelancers(project);

// //     // Optional: Validate matches (e.g., ensure it's an array)
// //     if (!Array.isArray(matches)) {
// //       return res.status(500).json({
// //         success: false,
// //         message: 'Matching service returned invalid data',
// //       });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       message: 'Freelancer matches retrieved successfully',
// //       data: {
// //         projectId: project._id,
// //         matches,
// //         totalMatches: matches.length,
// //       },
// //     });
// //   } catch (error) {
// //     console.error('Error fetching matches:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error fetching matches',
// //       error: error.message,
// //     });
// //   }
// // };
// const getMatches = async (req, res) => {
//   try {
//     // Auth check
//     if (!req.user || !req.user.id) {
//       return res.status(401).json({
//         success: false,
//         message: 'Unauthorized',
//       });
//     }

//     const { projectId } = req.params;

//     // Input validation: Ensure projectId is a valid ObjectId
//     if (!projectId || !/^[0-9a-fA-F]{24}$/.test(projectId)) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid project ID',
//       });
//     }

//     // Fetch and populate project (include relevant fields for matching service)
//     const project = await Project.findById(projectId)
//       .populate('client', 'name email') // Optional: Populate client if needed
//       .populate('bids', 'freelancer amount proposal'); // Populate bids for potential matching logic

//     if (!project) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found',
//       });
//     }

//     // NEW: Debug logs for auth mismatch
//     const clientIdStr = project.client._id.toString(); // Ensure string
//     const userIdStr = req.user.id; // From token—assume string
//     console.log('Auth check debug:', {
//       projectId,
//       clientId: clientIdStr,
//       userId: userIdStr,
//       isMatch: clientIdStr === userIdStr,
//       userRole: req.user.role, // Confirm role too
//       clientName: project.client.name,
//     });

//     // Authorization: Only project client can view matches (with explicit string compare)
//     if (clientIdStr !== userIdStr) {
//       return res.status(403).json({
//         success: false,
//         message: 'Access denied: Only the project owner can view matches',
//       });
//     }

//     // Get matches via service
//     const matches = await matchFreelancers(project);

//     // Optional: Validate matches (e.g., ensure it's an array)
//     if (!Array.isArray(matches)) {
//       return res.status(500).json({
//         success: false,
//         message: 'Matching service returned invalid data',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Freelancer matches retrieved successfully',
//       data: {
//         projectId: project._id,
//         matches,
//         totalMatches: matches.length,
//       },
//     });
//   } catch (error) {
//     console.error('Error fetching matches:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error fetching matches',
//       error: error.message,
//     });
//   }
// };
// module.exports = { getMatches };

// controllers/matchesController.js (Cleaned: Removed temporary debug logs for production; kept explicit string comparison for auth check)
const { matchFreelancers } = require('../services/matchService');
const Project = require('../models/Project');

/**
 * Retrieves freelancer matches for a specific project.
 * Only accessible by the project's client.
 * @param {Object} req - Express request object (with req.user from auth middleware)
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const getMatches = async (req, res) => {
  try {
    // Auth check
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
    }

    const { projectId } = req.params;

    // Input validation: Ensure projectId is a valid ObjectId
    if (!projectId || !/^[0-9a-fA-F]{24}$/.test(projectId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid project ID',
      });
    }

    // Fetch and populate project (include relevant fields for matching service)
    const project = await Project.findById(projectId)
      .populate('client', 'name email') // Optional: Populate client if needed
      .populate('bids', 'freelancer amount proposal'); // Populate bids for potential matching logic

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Authorization: Only project client can view matches (with explicit string compare)
    const clientIdStr = project.client._id.toString();
    const userIdStr = req.user.id;
    if (clientIdStr !== userIdStr) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: Only the project owner can view matches',
      });
    }

    // Get matches via service
    const matches = await matchFreelancers(project);

    // Optional: Validate matches (e.g., ensure it's an array)
    if (!Array.isArray(matches)) {
      return res.status(500).json({
        success: false,
        message: 'Matching service returned invalid data',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Freelancer matches retrieved successfully',
      data: {
        projectId: project._id,
        matches,
        totalMatches: matches.length,
      },
    });
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching matches',
      error: error.message,
    });
  }
};

module.exports = { getMatches };

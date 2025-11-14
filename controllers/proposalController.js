// // const {
// //   generateProposal,
// //   generateGreeting,
// //   generateChatResponse,
// // } = require('../services/aiService');
// // const Project = require('../models/Project');
// // const User = require('../models/User');

// // /**
// //  * Generates an AI-assisted proposal for a freelancer to submit on a project.
// //  * Restricted to authenticated freelancers; works for any project status.
// //  * @param {Object} req - Express request object (with req.user from auth middleware)
// //  * @param {Object} res - Express response object
// //  * @returns {Promise<void>}
// //  */
// // const generateAIProposal = async (req, res) => {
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

// //     // Fetch project with relevant fields (status, description)
// //     const project = await Project.findById(projectId)
// //       .select('title description status client') // Efficient select
// //       .populate('client', 'name email'); // Optional: Populate client for context

// //     if (!project) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'Project not found',
// //       });
// //     }

// //     // Removed: Project status check (now allows any status)

// //     // Fetch user with experience field (assume User has 'experience' like a bio/skills string)
// //     const user = await User.findById(req.user.id)
// //       .select('name role experience') // Exclude sensitive fields like password
// //       .populate('role'); // If role is ref'd, but assuming it's a string

// //     if (!user) {
// //       return res.status(404).json({
// //         success: false,
// //         message: 'User not found',
// //       });
// //     }

// //     // Authorization: Must be freelancer, not the project client
// //     if (user.role !== 'freelancer') {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Only freelancers can generate proposals',
// //       });
// //     }
// //     if (project.client.toString() === req.user.id) {
// //       return res.status(403).json({
// //         success: false,
// //         message: 'Cannot generate proposal for your own project',
// //       });
// //     }

// //     // Ensure inputs for AI service are valid
// //     if (!project.description || project.description.trim().length === 0) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Project description is required for proposal generation',
// //       });
// //     }
// //     if (!user.experience || user.experience.trim().length === 0) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'User experience is required for personalized proposal',
// //       });
// //     }

// //     // Generate proposal via service
// //     const proposal = await generateProposal(
// //       project.description.trim(),
// //       user.experience.trim(),
// //     );

// //     // Validate service output (assume it returns a string; adjust if object)
// //     if (
// //       !proposal ||
// //       typeof proposal !== 'string' ||
// //       proposal.trim().length < 10
// //     ) {
// //       return res.status(500).json({
// //         success: false,
// //         message: 'Failed to generate valid proposal',
// //       });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       message: 'AI proposal generated successfully',
// //       data: {
// //         projectTitle: project.title,
// //         projectStatus: project.status, // Added: Include status for awareness
// //         proposal,
// //         suggestedNextStep:
// //           project.status === 'open'
// //             ? 'Review and submit this proposal via the bid endpoint'
// //             : 'Note: This project is not open for bids. Use for reference only.', // Conditional UX tip
// //       },
// //     });
// //   } catch (error) {
// //     console.error('Error generating AI proposal:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error generating proposal',
// //       error: error.message,
// //     });
// //   }
// // };

// // /**
// //  * Generates an AI-assisted greeting message for authenticated users on the index page.
// //  * Works for any authenticated user (freelancer or client).
// //  * @param {Object} req - Express request object (with req.user from auth middleware)
// //  * @param {Object} res - Express response object
// //  * @returns {Promise<void>}
// //  */
// // const generateAIGreeting = async (req, res) => {
// //   try {
// //     // Use query param for optional personalization (e.g., /greeting?userName=John)
// //     // Fallback to 'there' if not provided
// //     const userName = req.query.userName || 'there';

// //     // If authenticated (optional token present), fetch real name
// //     let finalUserName = userName;
// //     if (req.user && req.user.id) {
// //       // Check if auth middleware populated req.user (even if not required)
// //       const user = await User.findById(req.user.id).select('name').lean();
// //       if (user && user.name) {
// //         finalUserName = user.name;
// //       }
// //     }

// //     // Generate greeting
// //     const greeting = await generateGreeting(finalUserName);

// //     if (
// //       !greeting ||
// //       typeof greeting !== 'string' ||
// //       greeting.trim().length < 10
// //     ) {
// //       return res.status(500).json({
// //         success: false,
// //         message: 'Failed to generate valid greeting',
// //       });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       message: 'AI greeting generated successfully',
// //       data: {
// //         greeting,
// //         suggestedNextStep:
// //           'Display this on the index page for a welcoming touch!',
// //       },
// //     });
// //   } catch (error) {
// //     console.error('Error generating AI greeting:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error generating greeting',
// //       error: error.message,
// //     });
// //   }
// // };

// // /**
// //  * Generates an AI-assisted chat response for the Feranmi chatbot.
// //  * Public endpoint (no auth required), but uses user info if available.
// //  * @param {Object} req - Express request object
// //  * @param {Object} res - Express response object
// //  * @returns {Promise<void>}
// //  */
// // const generateAIChatResponse = async (req, res) => {
// //   try {
// //     const { message, history } = req.body; // Expect { message: string, history: [{role: 'user'|'assistant', content: string}] }

// //     if (
// //       !message ||
// //       typeof message !== 'string' ||
// //       message.trim().length === 0
// //     ) {
// //       return res.status(400).json({
// //         success: false,
// //         message: 'Message is required',
// //       });
// //     }

// //     // Parse history if provided (validate basic structure)
// //     let parsedHistory = [];
// //     if (history && Array.isArray(history)) {
// //       parsedHistory = history
// //         .filter((msg) => msg.role && msg.content)
// //         .slice(-10); // Limit to recent
// //     }

// //     // Get userName from query, body, or auth (fallback to 'User')
// //     let userName = req.query.userName || req.body.userName || 'User';
// //     if (req.user && req.user.id) {
// //       const user = await User.findById(req.user.id).select('name').lean();
// //       if (user && user.name) {
// //         userName = user.name;
// //       }
// //     }

// //     // Generate response via service
// //     const responseText = await generateChatResponse(
// //       message.trim(),
// //       parsedHistory,
// //       userName,
// //     );

// //     if (
// //       !responseText ||
// //       typeof responseText !== 'string' ||
// //       responseText.trim().length < 5
// //     ) {
// //       return res.status(500).json({
// //         success: false,
// //         message: 'Failed to generate valid chat response',
// //       });
// //     }

// //     res.status(200).json({
// //       success: true,
// //       message: 'Chat response generated successfully',
// //       data: {
// //         response: responseText,
// //         suggestedNextStep: 'Append to chat UI and continue conversation',
// //       },
// //     });
// //   } catch (error) {
// //     console.error('Error generating AI chat response:', error);
// //     res.status(500).json({
// //       success: false,
// //       message: 'Server error generating chat response',
// //       error: error.message,
// //     });
// //   }
// // };

// // module.exports = {
// //   generateAIProposal,
// //   generateAIGreeting,
// //   generateAIChatResponse,
// // };

// const {
//   generateProposal,
//   generateGreeting,
//   generateChatResponse,
// } = require('../services/aiService');
// const Project = require('../models/Project');
// const User = require('../models/User');

// /**
//  * Generates an AI-assisted proposal for a freelancer to submit on a project.
//  * Restricted to authenticated freelancers; works for any project status.
//  * @param {Object} req - Express request object (with req.user from auth middleware)
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// const generateAIProposal = async (req, res) => {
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

//     // Fetch project with relevant fields (status, description)
//     const project = await Project.findById(projectId)
//       .select('title description status client') // Efficient select
//       .populate('client', 'name email'); // Optional: Populate client for context

//     if (!project) {
//       return res.status(404).json({
//         success: false,
//         message: 'Project not found',
//       });
//     }

//     // Removed: Project status check (now allows any status)

//     // Fetch user with experience field (assume User has 'experience' like a bio/skills string)
//     const user = await User.findById(req.user.id)
//       .select('name role experience') // Exclude sensitive fields like password
//       .populate('role'); // If role is ref'd, but assuming it's a string

//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         message: 'User not found',
//       });
//     }

//     // Authorization: Must be freelancer, not the project client
//     if (user.role !== 'freelancer') {
//       return res.status(403).json({
//         success: false,
//         message: 'Only freelancers can generate proposals',
//       });
//     }
//     if (project.client.toString() === req.user.id) {
//       return res.status(403).json({
//         success: false,
//         message: 'Cannot generate proposal for your own project',
//       });
//     }

//     // Ensure inputs for AI service are valid
//     if (!project.description || project.description.trim().length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'Project description is required for proposal generation',
//       });
//     }
//     if (!user.experience || user.experience.trim().length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'User experience is required for personalized proposal',
//       });
//     }

//     // Generate proposal via service
//     const proposal = await generateProposal(
//       project.description.trim(),
//       user.experience.trim(),
//     );

//     // Validate service output (assume it returns a string; adjust if object)
//     if (
//       !proposal ||
//       typeof proposal !== 'string' ||
//       proposal.trim().length < 10
//     ) {
//       return res.status(500).json({
//         success: false,
//         message: 'Failed to generate valid proposal',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'AI proposal generated successfully',
//       data: {
//         projectTitle: project.title,
//         projectStatus: project.status, // Added: Include status for awareness
//         proposal,
//       },
//     });
//   } catch (error) {
//     console.error('Error generating AI proposal:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error generating proposal',
//       error: error.message,
//     });
//   }
// };

// /**
//  * Generates an AI-assisted greeting message for authenticated users on the index page.
//  * Works for any authenticated user (freelancer or client).
//  * @param {Object} req - Express request object (with req.user from auth middleware)
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// const generateAIGreeting = async (req, res) => {
//   try {
//     // Use query param for optional personalization (e.g., /greeting?userName=John)
//     // Fallback to 'there' if not provided
//     const userName = req.query.userName || 'there';

//     // If authenticated (optional token present), fetch real name
//     let finalUserName = userName;
//     if (req.user && req.user.id) {
//       // Check if auth middleware populated req.user (even if not required)
//       const user = await User.findById(req.user.id).select('name').lean();
//       if (user && user.name) {
//         finalUserName = user.name;
//       }
//     }

//     // Generate greeting
//     const greeting = await generateGreeting(finalUserName);

//     if (
//       !greeting ||
//       typeof greeting !== 'string' ||
//       greeting.trim().length < 10
//     ) {
//       return res.status(500).json({
//         success: false,
//         message: 'Failed to generate valid greeting',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'AI greeting generated successfully',
//       data: {
//         greeting,
//       },
//     });
//   } catch (error) {
//     console.error('Error generating AI greeting:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error generating greeting',
//       error: error.message,
//     });
//   }
// };

// /**
//  * Generates an AI-assisted chat response for the Feranmi chatbot.
//  * Public endpoint (no auth required), but uses user info if available.
//  * @param {Object} req - Express request object
//  * @param {Object} res - Express response object
//  * @returns {Promise<void>}
//  */
// const generateAIChatResponse = async (req, res) => {
//   try {
//     const { message, history } = req.body; // Expect { message: string, history: [{role: 'user'|'assistant', content: string}] }

//     if (
//       !message ||
//       typeof message !== 'string' ||
//       message.trim().length === 0
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: 'Message is required',
//       });
//     }

//     // Parse history if provided (validate basic structure)
//     let parsedHistory = [];
//     if (history && Array.isArray(history)) {
//       parsedHistory = history
//         .filter((msg) => msg.role && msg.content)
//         .slice(-10); // Limit to recent
//     }

//     // Get userName from query, body, or auth (fallback to 'User')
//     let userName = req.query.userName || req.body.userName || 'User';
//     if (req.user && req.user.id) {
//       const user = await User.findById(req.user.id).select('name').lean();
//       if (user && user.name) {
//         userName = user.name;
//       }
//     }

//     // Generate response via service
//     const responseText = await generateChatResponse(
//       message.trim(),
//       parsedHistory,
//       userName,
//     );

//     if (
//       !responseText ||
//       typeof responseText !== 'string' ||
//       responseText.trim().length < 5
//     ) {
//       return res.status(500).json({
//         success: false,
//         message: 'Failed to generate valid chat response',
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: 'Chat response generated successfully',
//       data: {
//         response: responseText,
//       },
//     });
//   } catch (error) {
//     console.error('Error generating AI chat response:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error generating chat response',
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   generateAIProposal,
//   generateAIGreeting,
//   generateAIChatResponse,
// };

const {
  generateProposal,
  generateGreeting,
  generateChatResponse,
} = require('../services/aiService');
const Project = require('../models/Project');
const User = require('../models/User');

/**
 * Generates an AI-assisted proposal for a freelancer to submit on a project.
 * Restricted to authenticated freelancers; works for any project status.
 * @param {Object} req - Express request object (with req.user from auth middleware)
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const generateAIProposal = async (req, res) => {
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

    // Fetch project with relevant fields (status, description)
    const project = await Project.findById(projectId)
      .select('title description status client') // Efficient select
      .populate('client', 'name email'); // Optional: Populate client for context

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    // Removed: Project status check (now allows any status)

    // Fetch user with experience field (assume User has 'experience' like a bio/skills string)
    const user = await User.findById(req.user.id).select(
      'name role experience skills pastProjects',
    ); // Include more fields for personalization (e.g., skills array, pastProjects array or string)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Authorization: Must be freelancer, not the project client
    if (user.role !== 'freelancer') {
      return res.status(403).json({
        success: false,
        message: 'Only freelancers can generate proposals',
      });
    }
    if (project.client.toString() === req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Cannot generate proposal for your own project',
      });
    }

    // Ensure inputs for AI service are valid
    if (!project.description || project.description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Project description is required for proposal generation',
      });
    }
    if (!user.experience || user.experience.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'User experience is required for personalized proposal',
      });
    }

    // Prepare additional user data for personalization
    const userSkills = Array.isArray(user.skills)
      ? user.skills.join(', ')
      : user.skills || 'relevant skills';
    const userPastProjects =
      typeof user.pastProjects === 'string'
        ? user.pastProjects
        : Array.isArray(user.pastProjects)
          ? user.pastProjects.join('; ')
          : 'previous successful projects';
    const clientName = project.client?.name || 'Client';

    // Generate proposal via service with enhanced personalization
    const proposal = await generateProposal(
      project.description.trim(),
      user.experience.trim(),
      user.name,
      userSkills,
      userPastProjects,
      clientName,
      project.title,
    );

    // Validate service output (assume it returns a string; adjust if object)
    if (
      !proposal ||
      typeof proposal !== 'string' ||
      proposal.trim().length < 10
    ) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate valid proposal',
      });
    }

    res.status(200).json({
      success: true,
      message: 'AI proposal generated successfully',
      data: {
        projectTitle: project.title,
        projectStatus: project.status, // Added: Include status for awareness
        proposal,
      },
    });
  } catch (error) {
    console.error('Error generating AI proposal:', error);
    res.status(500).json({
      success: false,
      message: 'Server error generating proposal',
      error: error.message,
    });
  }
};

/**
 * Generates an AI-assisted greeting message for authenticated users on the index page.
 * Works for any authenticated user (freelancer or client).
 * @param {Object} req - Express request object (with req.user from auth middleware)
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const generateAIGreeting = async (req, res) => {
  try {
    // Use query param for optional personalization (e.g., /greeting?userName=John)
    // Fallback to 'there' if not provided
    const userName = req.query.userName || 'there';

    // If authenticated (optional token present), fetch real name
    let finalUserName = userName;
    if (req.user && req.user.id) {
      // Check if auth middleware populated req.user (even if not required)
      const user = await User.findById(req.user.id).select('name').lean();
      if (user && user.name) {
        finalUserName = user.name;
      }
    }

    // Generate greeting
    const greeting = await generateGreeting(finalUserName);

    if (
      !greeting ||
      typeof greeting !== 'string' ||
      greeting.trim().length < 10
    ) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate valid greeting',
      });
    }

    res.status(200).json({
      success: true,
      message: 'AI greeting generated successfully',
      data: {
        greeting,
      },
    });
  } catch (error) {
    console.error('Error generating AI greeting:', error);
    res.status(500).json({
      success: false,
      message: 'Server error generating greeting',
      error: error.message,
    });
  }
};

/**
 * Generates an AI-assisted chat response for the Feranmi chatbot.
 * Public endpoint (no auth required), but uses user info if available.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @returns {Promise<void>}
 */
const generateAIChatResponse = async (req, res) => {
  try {
    const { message, history } = req.body; // Expect { message: string, history: [{role: 'user'|'assistant', content: string}] }

    if (
      !message ||
      typeof message !== 'string' ||
      message.trim().length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Message is required',
      });
    }

    // Parse history if provided (validate basic structure)
    let parsedHistory = [];
    if (history && Array.isArray(history)) {
      parsedHistory = history
        .filter((msg) => msg.role && msg.content)
        .slice(-10); // Limit to recent
    }

    // Get userName from query, body, or auth (fallback to 'User')
    let userName = req.query.userName || req.body.userName || 'User';
    if (req.user && req.user.id) {
      const user = await User.findById(req.user.id).select('name').lean();
      if (user && user.name) {
        userName = user.name;
      }
    }

    // Generate response via service
    const responseText = await generateChatResponse(
      message.trim(),
      parsedHistory,
      userName,
    );

    if (
      !responseText ||
      typeof responseText !== 'string' ||
      responseText.trim().length < 5
    ) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate valid chat response',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Chat response generated successfully',
      data: {
        response: responseText,
      },
    });
  } catch (error) {
    console.error('Error generating AI chat response:', error);
    res.status(500).json({
      success: false,
      message: 'Server error generating chat response',
      error: error.message,
    });
  }
};

module.exports = {
  generateAIProposal,
  generateAIGreeting,
  generateAIChatResponse,
};

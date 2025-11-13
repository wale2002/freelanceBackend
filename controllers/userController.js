const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const { uploadToCloudinary } = require('../services/cloudinaryService');
// const { uploadToGoogleDrive } = require('../services/googleDriveService');

// getProfile remains mostly the same, but now populated with originalNames
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('portfolio');
    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Get Profile Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching profile',
    });
  }
};
// NEW: Get specific user's profile (for viewing freelancer profiles)
const getUserProfileById = async (req, res) => {
  try {
    const { userId } = req.params;

    // Fetch the user by ID (exclude sensitive fields like password and email)
    const user = await User.findById(userId)
      .select('-password -email')
      .populate('portfolio');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Optional: Only return if user is a freelancer (to match frontend usage)
    if (user.role !== 'freelancer') {
      return res.status(403).json({
        success: false,
        message: 'Profile not available',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Get User Profile By ID Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching profile',
    });
  }
};
const updateProfile = async (req, res) => {
  // Whitelist allowed updates to prevent overwriting sensitive fields
  const allowedUpdates = [
    'skills',
    'experience',
    'portfolioWebsite',
    'linkedinProfile',
    'githubProfile',
    'bio',
    'location',
    'hourlyRate',
    'profileImage',
    'pastExperiences', // Array updates will merge/overwrite as provided
  ];

  const updates = {};
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  });

  try {
    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).populate('portfolio'); // Re-populate after update

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Update Profile Error:', error);
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
// const uploadPortfolio = async (req, res) => {
//   // Changed to const for consistency
//   try {
//     const userId = req.user.id; // Use .id directly (from protect middleware)
//     const imageUrls = [];
//     const fileUrls = [];

//     // Upload images
//     if (req.files?.images && Array.isArray(req.files.images)) {
//       for (const file of req.files.images) {
//         const url = await uploadToCloudinary(file.path, { isPdf: false });
//         imageUrls.push(url);
//       }
//     }

//     // Upload PDFs (to Cloudinary as raw)
//     if (req.files?.files && Array.isArray(req.files.files)) {
//       for (const file of req.files.files) {
//         const url = await uploadToCloudinary(file.path, { isPdf: true });
//         fileUrls.push(url);
//       }
//     }

//     // TODO: Save to DB - Update User or create Portfolio model
//     // Example: await User.findByIdAndUpdate(userId, {
//     //   portfolioImages: imageUrls,
//     //   portfolioFiles: fileUrls
//     // });
//     // Or: const portfolio = new Portfolio({ user: userId, images: imageUrls, files: fileUrls }); await portfolio.save();

//     res.status(201).json({
//       success: true,
//       message: 'Portfolio uploaded successfully',
//       data: { images: imageUrls, files: fileUrls },
//     });
//   } catch (error) {
//     console.error('Upload Portfolio Error:', error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// const uploadPortfolio = async (req, res) => {
//   try {
//     const userId = req.user.id; // Use .id directly (from protect middleware)
//     const imageUrls = [];
//     const fileUrls = [];

//     // Upload images
//     if (req.files?.images && Array.isArray(req.files.images)) {
//       for (const file of req.files.images) {
//         const url = await uploadToCloudinary(file.path, { isPdf: false });
//         imageUrls.push(url);
//       }
//     }

//     // Upload PDFs (to Cloudinary as raw)
//     if (req.files?.files && Array.isArray(req.files.files)) {
//       for (const file of req.files.files) {
//         const url = await uploadToCloudinary(file.path, { isPdf: true });
//         fileUrls.push(url);
//       }
//     }

//     // Save to DB: Create new Portfolio document
//     const portfolio = new Portfolio({
//       user: userId,
//       images: imageUrls,
//       files: fileUrls,
//     });
//     await portfolio.save();

//     // Link to User: Append to portfolio array (handles multiples)
//     await User.findByIdAndUpdate(userId, {
//       $push: { portfolio: portfolio._id },
//     });

//     // Optional: Clean up local temp files if needed (e.g., fs.unlinkSync(file.path))

//     res.status(201).json({
//       success: true,
//       message: 'Portfolio uploaded and saved successfully',
//       data: {
//         portfolioId: portfolio._id,
//         images: imageUrls,
//         files: fileUrls,
//       },
//     });
//   } catch (error) {
//     console.error('Upload Portfolio Error:', error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// Updated uploadPortfolio in controller (e.g., controllers/profileController.js)
const uploadPortfolio = async (req, res) => {
  try {
    const userId = req.user.id;
    const imageData = [];
    const fileData = [];

    // Upload images
    if (req.files?.images && Array.isArray(req.files.images)) {
      for (const file of req.files.images) {
        const url = await uploadToCloudinary(file.path, { isPdf: false });
        imageData.push({
          url,
          originalName: file.originalname,
        });
      }
    }

    // Upload PDFs
    if (req.files?.files && Array.isArray(req.files.files)) {
      for (const file of req.files.files) {
        const url = await uploadToCloudinary(file.path, { isPdf: true });
        fileData.push({
          url,
          originalName: file.originalname,
        });
      }
    }

    // Save to DB with new structure
    const portfolio = new Portfolio({
      user: userId,
      images: imageData,
      files: fileData,
      // title and description could be added via frontend form if needed
    });
    await portfolio.save();

    // Link to User
    await User.findByIdAndUpdate(userId, {
      $push: { portfolio: portfolio._id },
    });

    res.status(201).json({
      success: true,
      message: 'Portfolio uploaded and saved successfully',
      data: {
        portfolioId: portfolio._id,
        images: imageData,
        files: fileData,
      },
    });
  } catch (error) {
    console.error('Upload Portfolio Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
const deletePortfolio = async (req, res) => {
  try {
    const { id } = req.params; // Portfolio item ID
    const userId = req.user.id;

    // Find the portfolio item and verify ownership
    const portfolioItem = await Portfolio.findOne({ _id: id, user: userId });
    if (!portfolioItem) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio item not found or access denied',
      });
    }

    // Delete the portfolio document
    await Portfolio.findByIdAndDelete(id);

    // Remove the reference from the user's portfolio array
    await User.findByIdAndUpdate(userId, {
      $pull: { portfolio: id },
    });

    res.status(200).json({
      success: true,
      message: 'Portfolio item deleted successfully',
    });
  } catch (error) {
    console.error('Delete Portfolio Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting portfolio item',
    });
  }
};
// Export ALL functions in one object (avoids overwrite)
module.exports = {
  getProfile,
  deletePortfolio,
  updateProfile,
  getUserProfileById,
  uploadPortfolio, // <- Added this!
};

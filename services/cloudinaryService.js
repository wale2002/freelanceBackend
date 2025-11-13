const cloudinary = require('../config/cloudinaryStorage'); // Your config file
const fs = require('fs');

const uploadToCloudinary = async (filePath, options = {}) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Temp file missing: ${filePath}`);
  }
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      ...options,
      upload_preset: process.env.CLOUDINARY_UPLOAD_PRESET,
      resource_type: options.isPdf ? 'raw' : 'auto', // 'raw' for PDFs, 'auto' for images
    });
    fs.unlinkSync(filePath);
    return result.secure_url;
  } catch (err) {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    console.error('Cloudinary Upload Error:', err.message);
    throw err;
  }
};

module.exports = { uploadToCloudinary };

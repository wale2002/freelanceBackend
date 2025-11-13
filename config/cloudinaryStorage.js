require('dotenv').config(); //communicates with env
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Debug logs
console.log('Cloudinary Config Check:', {
  cloudName: !!process.env.CLOUDINARY_CLOUD_NAME,
  apiKey: !!process.env.CLOUDINARY_API_KEY, // true if loaded
  apiSecret: !!process.env.CLOUDINARY_API_SECRET,
});

module.exports = cloudinary;

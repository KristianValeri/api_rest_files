const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure Cloudinary storage for Multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'website_images', // Folder in Cloudinary to store images
    allowed_formats: ['jpg', 'jpeg', 'png', "gif"], 
  },
});

const upload = multer({ storage: storage });

module.exports = upload;
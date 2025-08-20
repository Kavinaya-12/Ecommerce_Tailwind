const  cloudinary = require('cloudinary').v2;
const multer = require('multer');

cloudinary.config ({
    cloud_name : 'dfx9dbf4e',
    api_key:'198779827643798',
    api_secret: "fSenhUdA5GgHRNyoU7ErwehRfss",
});


const storage = new multer.memoryStorage();

async function imageUploadUtil(file) {
  const result = await cloudinary.uploader.upload(file, {
    resource_type: "auto",
  });

  return result;
}

const upload = multer({ storage });

module.exports = { upload, imageUploadUtil };
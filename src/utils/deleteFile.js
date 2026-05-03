const cloudinary = require('cloudinary').v2;

const deleteFile =  (imgUrl) => {
    const imgSplited = imgUrl.split('/')
    const folderName =imgSplited.at(-2);
    const fileName = imgSplited.at(-1).split('.')[0];
    const publicId = `${folderName}/${fileName}`;

    cloudinary.uploader.destroy(publicId, (error, result) => {        if (error) {
            console.error('Error deleting file from Cloudinary:', error);
        } else {
            console.log('File deleted successfully from Cloudinary:', result);
        } });
}
  module.exports = { deleteFile } 
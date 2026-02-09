const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, 'uploads'); 
    },
    filename: (req, file, callback) => {
        callback(null, `blueprint-${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });
module.exports = upload;
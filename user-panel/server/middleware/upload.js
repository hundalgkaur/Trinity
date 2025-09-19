const multer = require('multer');
const path = require('path');

// Set storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Multer will create this directory if it doesn't exist
    cb(null, './public/uploads/resumes');
  },
  filename: function(req, file, cb){
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);
    // This is the actual filename that will be saved in the destination folder
    const savedFilename = `${file.fieldname}-${uniqueSuffix}${fileExtension}`;
    cb(null, savedFilename);
  }
});

// Init upload
const upload = multer({
  storage: storage,
  limits: { fileSize: 10000000 }, // 10MB limit
  fileFilter: function(req, file, cb){
    checkFileType(file, cb);
  }
}).single('resume'); // 'resume' is the name of the form field

// Check file type
function checkFileType(file, cb){
  // Allowed ext
  const filetypes = /pdf|doc|docx/;
  // Check ext
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  // Check mime
  const mimetype = /application\/pdf|application\/msword|application\/vnd.openxmlformats-officedocument.wordprocessingml.document/;

  if(mimetype.test(file.mimetype) && extname){
    return cb(null,true);
  } else {
    cb('Error: Resumes only! (PDF, DOC, DOCX)');
  }
}

module.exports = upload;
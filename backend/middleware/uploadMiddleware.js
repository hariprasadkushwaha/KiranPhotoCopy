const multer = require('multer')
const path = require('path')

const MAX_FILE_SIZE = 10 * 1024 * 1024

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'))
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname
      .replace(/[^a-zA-Z0-9.\-_]/g, '-')
      .replace(/-+/g, '-')

    cb(null, `${Date.now()}-${safeName}`)
  },
})

const fileFilter = (req, file, cb) => {
  const isPdfMime = file.mimetype === 'application/pdf'
  const isPdfExt = path.extname(file.originalname).toLowerCase() === '.pdf'

  if (!isPdfMime || !isPdfExt) {
    return cb(new Error('Only PDF files are allowed.'))
  }

  cb(null, true)
}

const uploadPdf = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
})

module.exports = {
  uploadPdf,
  MAX_FILE_SIZE,
}

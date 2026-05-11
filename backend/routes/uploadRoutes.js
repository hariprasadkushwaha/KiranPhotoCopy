const express = require('express')
const multer = require('multer')

const { uploadPdfController } = require('../controllers/uploadController')
const { MAX_FILE_SIZE, uploadPdf } = require('../middleware/uploadMiddleware')

const router = express.Router()

router.post('/upload-pdf', (req, res, next) => {
  uploadPdf.single('pdf')(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          message: `PDF must be smaller than ${MAX_FILE_SIZE / (1024 * 1024)}MB.`,
        })
      }

      return res.status(400).json({
        message: 'Invalid upload request.',
      })
    }

    if (error) {
      return res.status(400).json({
        message: error.message || 'Only PDF files are allowed.',
      })
    }

    return uploadPdfController(req, res, next)
  })
})

module.exports = router

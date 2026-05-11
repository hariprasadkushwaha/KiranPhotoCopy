const fs = require('fs/promises')
const nodemailer = require('nodemailer')

const EMAIL_TO = 'kushwahahariprasad728@gmail.com'

const formatFileSize = (bytes) => {
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(2)} MB`
}

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Email credentials are not configured.')
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })
}

const verifyPdfSignature = async (filePath) => {
  const handle = await fs.open(filePath, 'r')
  const buffer = Buffer.alloc(4)

  try {
    await handle.read(buffer, 0, 4, 0)
    return buffer.toString() === '%PDF'
  } finally {
    await handle.close()
  }
}

const uploadPdfController = async (req, res, next) => {
  const uploadedFile = req.file

  try {
    if (!uploadedFile) {
      return res.status(400).json({
        message: 'Please upload a PDF file.',
      })
    }

    const hasValidSignature = await verifyPdfSignature(uploadedFile.path)

    if (!hasValidSignature) {
      await fs.unlink(uploadedFile.path).catch(() => {})

      return res.status(400).json({
        message: 'Invalid PDF file.',
      })
    }

    const uploadTime = new Date()
    const transporter = createTransporter()

    await transporter.sendMail({
      from: `"Kiran Photo Copy Upload" <${process.env.EMAIL_USER}>`,
      to: EMAIL_TO,
      subject: 'New PDF Uploaded - Kiran Photo Copy',
      html: `
        <h2>New PDF Uploaded - Kiran Photo Copy</h2>
        <p><strong>Upload Time:</strong> ${uploadTime.toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
        })}</p>
        <p><strong>Original File Name:</strong> ${uploadedFile.originalname}</p>
        <p><strong>File Size:</strong> ${formatFileSize(uploadedFile.size)}</p>
      `,
      attachments: [
        {
          filename: uploadedFile.originalname,
          path: uploadedFile.path,
          contentType: 'application/pdf',
        },
      ],
    })

    await fs.unlink(uploadedFile.path)

    return res.status(200).json({
      message: 'PDF uploaded successfully.',
      file: {
        name: uploadedFile.originalname,
        size: uploadedFile.size,
      },
    })
  } catch (error) {
    if (uploadedFile?.path) {
      await fs.unlink(uploadedFile.path).catch(() => {})
    }

    return next(error)
  }
}

module.exports = {
  uploadPdfController,
}

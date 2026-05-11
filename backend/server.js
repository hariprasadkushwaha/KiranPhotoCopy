require('dotenv').config()

const express = require('express')
const cors = require('cors')

const uploadRoutes = require('./routes/uploadRoutes')

const app = express()

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map((origin) => origin.trim())
  : ['http://localhost:5173', 'http://127.0.0.1:5173']

app.use(cors({
  origin: allowedOrigins,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
  res.send('Backend Running')
})

app.use('/api', uploadRoutes)

app.use((err, req, res, next) => {
  console.error(err.message)

  res.status(500).json({
    message: 'Upload failed. Please try again later.',
  })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

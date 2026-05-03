require('dotenv').config()

const zapatillasRouter = require('./src/api/routes/zapatilla')
const tiendasRouter = require('./src/api/routes/tienda')
const { connectDB } = require('./src/config/db')
const express = require('express')
const cloudinary = require('cloudinary').v2
const app = express()

// Connect to MongoDB
connectDB()

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET
});

// Middleware to parse JSON bodies and form data
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/v1/zapatillas', zapatillasRouter)
app.use('/api/v1/tiendas', tiendasRouter)
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

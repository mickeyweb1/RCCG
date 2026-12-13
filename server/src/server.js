import 'dotenv/config'

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'

import { connectDatabase } from './config/database.js'

import {
  notFoundHandler,
  errorHandler,
} from './middleware/errorHandler.js'

const app = express()

// Security headers
app.use(helmet())

// Allowed frontend origins
const allowedOrigins = (
  process.env.CLIENT_URL || 'http://localhost:5173'
)
  .split(',')
  .map((origin) => origin.trim())

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }

      return callback(new Error('Origin not allowed by CORS'))
    },
    credentials: true,
  })
)

// Request parsing
app.use(express.json({ limit: '20kb' }))
app.use(cookieParser())

// Server health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'RCCG API is running.',
  })
})

// Handle unknown routes
app.use(notFoundHandler)

// Global error handler
app.use(errorHandler)

// Connect database before starting server
const PORT = Number(process.env.PORT) || 5000

async function startServer() {
  try {
    await connectDatabase()

    app.listen(PORT, () => {
      console.log(`RCCG API running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error.message)
    process.exit(1)
  }
}

startServer()
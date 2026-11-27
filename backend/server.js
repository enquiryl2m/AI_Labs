'use strict'

require('dotenv').config({ path: `${__dirname}/.env` })

const cors = require('cors')
const express = require('express')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const formRoutes = require('./routes/formRoutes')
const newsletterRoutes = require('./routes/newsletterRoutes')
const newsRoutes = require('./routes/newsRoutes')
const { startNewsRefresh } = require('./services/newsService')
const errorHandler = require('./middleware/errorHandler')

const app = express()
const port = Number(process.env.PORT) || 3001

const configuredOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
const allowedOrigins = new Set([
  'https://ai-labs.technology',
  'https://www.ai-labs.technology',
  ...configuredOrigins,
])

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true)
    }
    return callback(new Error(`Origin not allowed: ${origin}`))
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
}

app.disable('x-powered-by')
app.set('trust proxy', 1)

app.use(cors(corsOptions))

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}))

app.use(express.json({ limit: '10kb', strict: true }))
app.use(express.urlencoded({ extended: false, limit: '10kb' }))

app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.get('/api/health', (request, response) => {
  response.status(200).json({ status: 'ok' })
})

app.use('/api/news', newsRoutes)

app.use(
  '/api/submit-form',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many enquiries. Please try again later.' },
  }),
  formRoutes,
)

app.use(
  '/api/subscribe',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { ok: false, error: 'Too many subscription attempts. Please try again later.' },
  }),
  newsletterRoutes,
)

app.use((request, response) => {
  response.status(404).json({ error: 'The requested API endpoint was not found.' })
})

app.use(errorHandler)

app.listen(port, '0.0.0.0', () => {
  console.info(`AI Labs API listening on port ${port}`)
  startNewsRefresh()
})

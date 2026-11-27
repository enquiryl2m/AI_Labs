'use strict'

const express = require('express')
const { body, validationResult } = require('express-validator')
const { subscribe } = require('../controllers/newsletterController')

const router = express.Router()
const allowedFields = new Set(['email', 'name', 'consent', 'website', 'ts'])

router.post(
  '/',
  (request, response, next) => {
    if (!request.is(['application/json', 'application/x-www-form-urlencoded'])) {
      return response.status(415).json({ ok: false, error: 'Please submit the subscription as JSON.' })
    }

    if (!request.body || typeof request.body !== 'object' || Array.isArray(request.body)) {
      return response.status(400).json({ ok: false, error: 'Please check the form and try again.' })
    }

    const unexpectedFields = Object.keys(request.body).filter((field) => !allowedFields.has(field))
    if (unexpectedFields.length > 0) {
      console.error('Newsletter subscription rejected: unexpected fields', {
        method: request.method,
        path: request.path,
        fields: unexpectedFields,
      })
      return response.status(400).json({ ok: false, error: 'Please check the form and try again.' })
    }

    if (typeof request.body.website === 'string' && request.body.website.trim()) {
      return response.status(200).json({ ok: true, message: 'Thank you.' })
    }

    const submittedAt = Number(request.body.ts)
    if (Number.isFinite(submittedAt) && submittedAt > 0 && Date.now() - submittedAt < 2000) {
      return response.status(200).json({ ok: true, message: 'Thank you.' })
    }

    return next()
  },
  body('email')
    .isString().withMessage('Please enter a valid email address.')
    .bail()
    .trim()
    .isLength({ min: 3, max: 200 }).withMessage('Please enter a valid email address.')
    .isEmail().withMessage('Please enter a valid email address.'),
  body('name')
    .optional({ checkFalsy: true })
    .isString().withMessage('Please check the name and try again.')
    .bail()
    .trim()
    .isLength({ max: 150 }).withMessage('Please enter a name up to 150 characters.'),
  body('consent')
    .custom((value) => value === true || value === '1' || value === 'true')
    .withMessage('Please agree to receive the newsletter.'),
  body('website')
    .optional()
    .isString().withMessage('Invalid submission.'),
  body('ts')
    .optional({ checkFalsy: true })
    .isNumeric().withMessage('Invalid submission.'),
  (request, response, next) => {
    const errors = validationResult(request)
    if (!errors.isEmpty()) {
      console.error('Newsletter subscription validation failed', {
        method: request.method,
        path: request.path,
        errors: errors.array().map((error) => ({ field: error.path, message: error.msg })),
      })
      return response.status(400).json({
        ok: false,
        error: errors.array()[0].msg,
      })
    }

    return next()
  },
  subscribe,
)

router.all('/', (request, response) => {
  response.set('Allow', 'POST')
  return response.status(405).json({
    ok: false,
    error: 'Use POST to subscribe to the newsletter.',
  })
})

module.exports = router

'use strict'

const express = require('express')
const { body, validationResult } = require('express-validator')
const { submitForm } = require('../controllers/formController')

const router = express.Router()
const allowedOrganisationTypes = [
  'College or university',
  'Training institute',
  'Industry partner', 
  'Learner',
  'Other',
]
const allowedFields = new Set([
  'organisationType',
  'name',
  'email',
  'organisation',
  'message',
  'website',
])

router.post(
  '/',
  (request, response, next) => {
    if (!request.is('application/json')) {
      console.error('Contact form request rejected: expected JSON', {
        method: request.method,
        path: request.path,
        contentType: request.get('content-type') || 'missing',
      })
      return response.status(415).json({ error: 'Please submit the enquiry as JSON.' })
    }

    if (!request.body || typeof request.body !== 'object' || Array.isArray(request.body)) {
      console.error('Contact form request rejected: invalid JSON body shape', {
        method: request.method,
        path: request.path,
        bodyType: Array.isArray(request.body) ? 'array' : typeof request.body,
      })
      return response.status(400).json({ error: 'Please check the form and try again.' })
    }

    const unexpectedFields = Object.keys(request.body).filter((field) => !allowedFields.has(field))
    if (unexpectedFields.length > 0) {
      console.error('Contact form request rejected: unexpected fields', {
        method: request.method,
        path: request.path,
        fields: unexpectedFields,
      })
      return response.status(400).json({ error: 'Please check the form and try again.' })
    }

    return next()
  },
  body('organisationType')
    .isString().withMessage('Choose a valid organisation type.')
    .bail()
    .trim()
    .isIn(allowedOrganisationTypes).withMessage('Choose a valid organisation type.'),
  body('name')
    .isString().withMessage('Enter your name.')
    .bail()
    .trim()
    .isLength({ min: 1, max: 150 }).withMessage('Enter a name up to 150 characters.'),
  body('email')
    .isString().withMessage('Enter a valid email address.')
    .bail()
    .trim()
    .isLength({ max: 254 }).withMessage('Enter a valid email address.')
    .isEmail().withMessage('Enter a valid email address.'),
  body('organisation')
    .isString().withMessage('Enter your organisation.')
    .bail()
    .trim()
    .isLength({ min: 1, max: 200 }).withMessage('Enter an organisation up to 200 characters.'),
  body('message')
    .isString().withMessage('Enter a message.')
    .bail()
    .trim()
    .isLength({ min: 1, max: 5000 }).withMessage('Enter a message up to 5000 characters.'),
  body('website')
    .optional()
    .isString().withMessage('Invalid submission.')
    .bail()
    .trim()
    .isEmpty().withMessage('Invalid submission.'),
  (request, response, next) => {
    const errors = validationResult(request)
    if (!errors.isEmpty()) {
      const validationErrors = errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      }))
      console.error('Contact form validation failed', {
        method: request.method,
        path: request.path,
        errors: validationErrors,
      })
      return response.status(400).json({
        error: 'Please check the form fields and try again.',
      })
    }

    return next()
  },
  submitForm,
)

module.exports = router

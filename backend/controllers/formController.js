'use strict'

const { sendContactEmail } = require('../config/email')

async function submitForm(request, response, next) {
  try {
    const { organisationType, name, email, organisation, message } = request.body
    await sendContactEmail({
      organisationType,
      name,
      email,
      organisation,
      message,
    })
  } catch (error) {
    const submissionError = error instanceof Error ? error : new Error(String(error))
    console.error('Contact form submission failed', {
      method: request.method,
      path: request.path,
      name: submissionError.name,
      message: submissionError.message,
      code: submissionError.code || 'UNKNOWN',
      responseStatus: submissionError.responseStatus || 'UNKNOWN',
    })
    return next(submissionError)
  }

  console.info('Contact form submission delivered', {
    submittedAt: new Date().toISOString(),
  })
  return response.status(201).json({
    message: 'Thank you for your interest. Your enquiry has been sent.',
  })
}

module.exports = { submitForm }

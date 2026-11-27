'use strict'

function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error)
  }

  const errorProperties = error && typeof error === 'object' ? error : {}
  const errorMessage = error instanceof Error ? error.message : String(error)
  const errorDetails = {
    method: request.method,
    path: request.originalUrl,
    origin: request.get('origin') || 'none',
    name: error instanceof Error ? error.name : typeof error,
    message: errorMessage,
    code: errorProperties.code || 'UNKNOWN',
    responseStatus: errorProperties.responseStatus || 'UNKNOWN',
  }

  if (errorProperties.type === 'entity.too.large') {
    console.error('Contact API request rejected: payload too large', errorDetails)
    return response.status(413).json({ error: 'The submitted form is too large.' })
  }

  if (errorProperties.type === 'entity.parse.failed') {
    console.error('Contact API request rejected: invalid JSON', errorDetails)
    return response.status(400).json({ error: 'Please submit valid JSON.' })
  }

  if (errorMessage.startsWith('Origin not allowed')) {
    console.error('Contact API request rejected: CORS origin not allowed', errorDetails)
    return response.status(403).json({ error: 'This website is not allowed to submit the form.' })
  }

  if (errorProperties.code === 'RESEND_API' || errorProperties.code === 'RESEND_NETWORK') {
    return response.status(502).json({
      error: 'We could not send your enquiry right now. Please try again later.',
    })
  }

  if (errorProperties.code === 'EMAIL_CONFIG') {
    return response.status(500).json({
      error: 'The email service is not configured. Please contact the site administrator.',
    })
  }

  if (['NEWSLETTER_STORAGE', 'EACCES', 'EROFS', 'ENOSPC'].includes(errorProperties.code)) {
    console.error('Newsletter subscription could not be saved', errorDetails)
    return response.status(503).json({
      ok: false,
      error: 'Newsletter sign-ups are temporarily unavailable. Please try again later.',
    })
  }

  console.error('Contact API request failed', errorDetails)
  return response.status(500).json({
    error: 'The service encountered an unexpected error. Please try again later.',
  })
}

module.exports = errorHandler

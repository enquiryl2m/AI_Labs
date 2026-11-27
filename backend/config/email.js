'use strict'

const RESEND_API_URL = 'https://api.resend.com/emails'
const DEFAULT_FROM = 'AI Labs Website <onboarding@resend.dev>'

function getEmailSettings() {
  const apiKey = (process.env.RESEND_API_KEY || '').trim()
  const to = (process.env.CONTACT_TO || '').trim()
  const from = (process.env.RESEND_FROM || DEFAULT_FROM).trim()
  const missingSettings = []

  if (!apiKey) missingSettings.push('RESEND_API_KEY')
  if (!to) missingSettings.push('CONTACT_TO')
  if (!from) missingSettings.push('RESEND_FROM')

  if (missingSettings.length > 0) {
    const error = new Error(`Missing or invalid email settings: ${missingSettings.join(', ')}`)
    error.code = 'EMAIL_CONFIG'
    throw error
  }

  return { apiKey, to, from }
}

function getResponseError(responseText) {
  if (!responseText) return 'Empty response body'

  let payload
  try {
    payload = JSON.parse(responseText)
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    return responseText.slice(0, 1000)
  }

  if (payload && typeof payload === 'object') {
    if (typeof payload.message === 'string') return payload.message
    if (typeof payload.error === 'string') return payload.error
  }
  return responseText.slice(0, 1000)
}

async function sendEmail(settings, { replyTo, subject, text }) {
  let response
  try {
    response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        text,
      }),
      signal: AbortSignal.timeout(15000),
    })
  } catch (error) {
    const requestError = error instanceof Error ? error : new Error(String(error))
    const resendError = new Error(`Resend request failed: ${requestError.message}`)
    resendError.code = 'RESEND_NETWORK'
    resendError.cause = requestError
    console.error('Resend API request failed before receiving a response', {
      name: requestError.name,
      message: requestError.message,
      code: requestError.code || 'UNKNOWN',
    })
    throw resendError
  }

  const responseText = await response.text()
  if (!response.ok) {
    const responseError = getResponseError(responseText)
    const error = new Error(`Resend API returned HTTP ${response.status}: ${responseError}`)
    error.code = 'RESEND_API'
    error.responseStatus = response.status
    console.error('Resend API rejected the email request', {
      status: response.status,
      error: responseError,
    })
    throw error
  }
}

async function sendContactEmail({ organisationType, name, email, organisation, message }) {
  const settings = getEmailSettings()
  const text = [
    'New contact form enquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Organisation: ${organisation}`,
    `Organisation type: ${organisationType}`,
    '',
    'Message:',
    message,
  ].join('\n')

  await sendEmail(settings, {
    replyTo: email,
    subject: 'New AI Labs website enquiry',
    text,
  })
}

async function sendNewsletterNotification({ email, name }) {
  const settings = getEmailSettings()
  const text = [
    'New sign-up from the AI Labs website.',
    '',
    `Email: ${email}`,
    `Name: ${name}`,
    `Date (UTC): ${new Date().toISOString()}`,
  ].join('\n')

  await sendEmail(settings, {
    subject: `New newsletter sign-up: ${email}`,
    text,
  })
}

module.exports = { sendContactEmail, sendNewsletterNotification }

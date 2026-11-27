'use strict'

const fs = require('node:fs/promises')
const { constants } = require('node:fs')
const path = require('node:path')
const { sendNewsletterNotification } = require('../config/email')

const csvHeader = 'date,email,name,consent,source'
let writeQueue = Promise.resolve()

function parseCsvRow(line) {
  const fields = []
  let field = ''
  let inQuotes = false

  for (let index = 0; index < line.length; index += 1) {
    const character = line[index]
    if (character === '"') {
      if (inQuotes && line[index + 1] === '"') {
        field += '"'
        index += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (character === ',' && !inQuotes) {
      fields.push(field)
      field = ''
    } else {
      field += character
    }
  }

  fields.push(field)
  return fields
}

function csvCell(value) {
  return `"${String(value).replace(/"/g, '""')}"`
}

async function getStorageFile() {
  const configuredDirectory = process.env.NEWSLETTER_DATA_DIR
  const directories = [
    configuredDirectory ? path.resolve(configuredDirectory) : null,
    path.resolve(__dirname, '../../../ailabs-private'),
    path.resolve(__dirname, '../data/newsletter'),
    path.resolve(__dirname, '../../data'),
  ].filter(Boolean)
  const uniqueDirectories = [...new Set(directories)]

  for (let index = 0; index < uniqueDirectories.length; index += 1) {
    const directory = uniqueDirectories[index]
    try {
      await fs.mkdir(directory, { recursive: true, mode: 0o750 })
      await fs.access(directory, constants.W_OK)
      return path.join(directory, 'subscribers.csv')
    } catch (error) {
      if (index === uniqueDirectories.length - 1) {
        const storageError = new Error('No writable newsletter storage directory is available.')
        storageError.code = 'NEWSLETTER_STORAGE'
        storageError.cause = error
        throw storageError
      }

      console.warn('Newsletter storage directory unavailable; trying the next private location.', {
        code: error.code || 'UNKNOWN',
      })
    }
  }

  throw new Error('No newsletter storage directory is configured.')
}

async function saveSubscriber({ email, name }) {
  const file = await getStorageFile()
  let contents = ''

  try {
    contents = await fs.readFile(file, 'utf8')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const rows = contents.split(/\r?\n/).slice(1).filter(Boolean)
  const alreadySubscribed = rows.some((row) => parseCsvRow(row)[1] === email)
  if (alreadySubscribed) return true

  const submittedAt = new Date().toISOString()
  const sanitizedName = name.replace(/[\r\n,;"]+/g, ' ').trim()
  const row = [submittedAt, email, sanitizedName, 'yes', 'website'].map(csvCell).join(',')
  const prefix = contents.length === 0 ? `${csvHeader}\n` : contents.endsWith('\n') ? '' : '\n'
  await fs.appendFile(file, `${prefix}${row}\n`, { encoding: 'utf8', mode: 0o600 })
  return false
}

function addSubscriber(subscriber) {
  const operation = writeQueue.then(() => saveSubscriber(subscriber))
  writeQueue = operation.catch(() => {})
  return operation
}

async function subscribe(request, response, next) {
  const email = request.body.email.trim().toLowerCase()
  const name = typeof request.body.name === 'string' ? request.body.name.trim() : ''

  let alreadySubscribed
  try {
    alreadySubscribed = await addSubscriber({ email, name })
  } catch (error) {
    console.error('Newsletter subscription could not be saved', {
      method: request.method,
      path: request.path,
      name: error instanceof Error ? error.name : typeof error,
      code: error.code || 'UNKNOWN',
    })
    return next(error)
  }

  if (!alreadySubscribed) {
    try {
      await sendNewsletterNotification({ email, name })
    } catch (error) {
      console.error('Newsletter notification email could not be sent', {
        name: error instanceof Error ? error.name : typeof error,
        code: error.code || 'UNKNOWN',
      })
    }
  }

  console.info('Newsletter subscription saved', { alreadySubscribed })
  return response.status(alreadySubscribed ? 200 : 201).json({
    ok: true,
    message: alreadySubscribed
      ? 'You are already subscribed. Thank you.'
      : 'Thank you. You are subscribed.',
  })
}

module.exports = { subscribe }

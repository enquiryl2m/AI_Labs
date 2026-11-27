'use strict'

const express = require('express')
const { getFeedDebugInfo, getNews } = require('../services/newsService')

const router = express.Router()

router.get('/', async (request, response, next) => {
  try {
    if (request.query.debug === '1') {
      return response.status(200).json(await getFeedDebugInfo())
    }

    response.set('Cache-Control', 'public, max-age=300')
    return response.status(200).json(await getNews())
  } catch (error) {
    return next(error)
  }
})

module.exports = router

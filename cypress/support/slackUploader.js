const fs = require('fs')
const axios = require('axios')
const FormData = require('form-data')

const slackToken = 'xoxb-your-real-token'
const channel = '#your-channel'

async function uploadToSlack(filePath, fileName) {
  const form = new FormData()
  form.append('file', fs.createReadStream(filePath))
  form.append('filename', fileName)
  form.append('channels', channel)

  const response = await axios.post('https://slack.com/api/files.upload', form, {
    headers: {
      Authorization: `Bearer ${slackToken}`,
      ...form.getHeaders(),
    },
  })

  return response.data
}

module.exports = uploadToSlack
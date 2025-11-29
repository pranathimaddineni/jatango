import type { NextApiRequest, NextApiResponse } from 'next'
import axios from 'axios'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  const { url } = req.query

  if (!url || typeof url !== 'string') {
    res.status(400).json({ error: 'Invalid or missing URL parameter' })
    return
  }

  try {
    const response = await axios.get(url, {
      responseType: 'arraybuffer'
    })

    res.setHeader('Content-Type', 'application/pdf')
    res.send(response.data)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch the PDF' })
  }
}

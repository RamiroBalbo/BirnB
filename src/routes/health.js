// routes/health.js
import { Router } from 'express'
const router = Router()

router.get('/', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(), // Segundos desde que inició el proceso
    timestamp: new Date().toISOString() // Fecha y hora del sistema
  })
})


export default router;
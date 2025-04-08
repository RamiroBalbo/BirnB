// routes/health.js
import { Router } from 'express'
const router = Router()

router.get('/', (req, res) => {
  res.json(1)
})


export default router;
// routes/health.js
import { Router } from 'express'

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    "Alojamiento" : "Hola"
  })
})

export default router;
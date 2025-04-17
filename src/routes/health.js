// routes/health.js
import { Router } from 'express'

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    "Número" : 1,
    "Valor booleano" : "True",
    "Materia" : "Desarrollo de Software",
    "Periodo" : "20251C",
    "Universidad" : "UTN"
  })
})

export default router;
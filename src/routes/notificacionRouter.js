import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
    res.status(200).json({
        "Notificacion" : "Ok"
    })
})

router.get('/:id', (req, res) => {

})

router.get('/:usuario', (req, res) => {
    
})

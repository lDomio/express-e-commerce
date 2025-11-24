import { Router } from 'express'

export const userRoutes = Router()

// getAll
userRoutes.get('/', (req, res) => {})

userRoutes.get('/:pid', (req, res) => {
    console.log(req.params.pid);
    res.send(200)
})

// Armar dto
userRoutes.post('/', (req, res) => {})

// Armar partial dto
userRoutes.put('/', (req, res) => {})

userRoutes.delete('/:pid', (req, res) => {})

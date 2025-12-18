import { randomUUID } from 'crypto';
import { Router } from 'express'
import { WebsocketService } from '../services/websocketsService.js';

export const userRoutes = Router()

// Armar dto
userRoutes.post('/login', (req, res) => {
    const { email, pass } = req.body

    // simular validación para proximamente implementar rooms y mensajes particulares a usuarios

    const userUUID = randomUUID();
    res.cookie('userId', userUUID);
    return res.status(202).json({message: "El usuario se inició correctamente"})
})

// getAll
// userRoutes.get('/', (req, res) => {})

// userRoutes.get('/:pid', (req, res) => {
//     console.log(req.params.pid);
//     res.send(200)
// })

// Armar partial dto
// userRoutes.put('/', (req, res) => {})

// userRoutes.delete('/:pid', (req, res) => {})

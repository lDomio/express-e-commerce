import { Router } from 'express'
import * as cartController from '../controllers/cartController'

export const cartRoutes = Router()

// getAll
cartRoutes.get('/', cartController.getAll)

cartRoutes.get('/:pid', cartController.getOneById)

// Armar dto
cartRoutes.post('/', cartController.createCart)

// Armar partial dto
cartRoutes.put('/', cartController.updateCart)

cartRoutes.delete('/:pid', cartController.deleteCart)
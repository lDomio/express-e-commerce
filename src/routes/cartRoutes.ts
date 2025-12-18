import { Router } from 'express'
import * as cartController from '../controllers/cartController.js'

export const cartRoutes = Router()

cartRoutes.get('/:cid', cartController.getOneById)

cartRoutes.post('/', cartController.createCart)

cartRoutes.post('/:cid/product/:pid', cartController.addProductToCart)
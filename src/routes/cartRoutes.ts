import { Router } from 'express'
import { CartController } from '../controllers/cartController.js'

export const cartRoutes = Router()

cartRoutes.get('/:cid', CartController.getOneById)

cartRoutes.delete('/:cid', CartController.clearCart)

cartRoutes.post('/', CartController.createCart)

cartRoutes.post('/:cid/products/:pid', CartController.addProductToCart)

cartRoutes.put('/:cid', CartController.addProductsArrayToCart)

cartRoutes.put('/:cid/products/:pid', CartController.updateProductQuantityInCart)

cartRoutes.delete('/:cid/products/:pid', CartController.clearCart)

import { Router } from 'express'
import * as productController from '../controllers/productController.js'

export const productRoutes = Router()

productRoutes.get('/', productController.getAll)

productRoutes.get('/:pid', productController.getOneById)

productRoutes.post('/', productController.createProduct)

productRoutes.put('/:pid', productController.updateProduct)

productRoutes.delete('/:pid', productController.deleteProduct)
import { Router } from 'express'
import * as productController from '../controllers/productController'

export const productRoutes = Router()

// getAll
productRoutes.get('/', productController.getAll)

productRoutes.get('/:pid', productController.getOneById)

// Armar dto
productRoutes.post('/', productController.createProduct)

// Armar partial dto
productRoutes.put('/', productController.updateProduct)

productRoutes.delete('/:pid', productController.deleteProduct)
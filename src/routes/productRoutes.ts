import { Router } from 'express'
import { ProductController } from '../controllers/productController.js'
export const productRoutes = Router()

productRoutes.get('/', ProductController.getAll)

productRoutes.get('/:pid', ProductController.getOneById)

productRoutes.post('/', ProductController.createProduct)

productRoutes.put('/:pid', ProductController.updateProduct)

productRoutes.delete('/:pid', ProductController.deleteProduct)
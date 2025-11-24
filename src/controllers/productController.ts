import { Request, Response } from "express"
import { CreateProductDto, ProductDto, UpdateProductDto } from "../dtos/product"
import { ProductManager } from "../services/productService"

const pm = new ProductManager()

export async function getAll(req: Request, res: Response) {
  try {
    const products: ProductDto[] = await pm.getAll()
    return res.status(200).json(products)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function getOneById(req: Request, res: Response) {
  try {
    const { pid } = req.params
    const product: ProductDto = await pm.getOne(pid)
    if (!product) return res.status(404).json({ error: 'Product not found'})
    return res.status(200).json(product)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function createProduct(req: Request, res: Response) {
  try {
    const product = req.body as CreateProductDto
    const productoCreado = await pm.addProduct(product)
    return res.status(201).json(productoCreado)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const { pid } = req.params
    const product = req.body as UpdateProductDto
    const productoActualizado = await pm.updateProduct(pid, product)
    if (!productoActualizado) return res.status(404).json({ error: 'Product not found' })
    return res.status(200).json(productoActualizado)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function deleteProduct(req: Request, res: Response) {
  try {
    const { pid } = req.params
    const product: ProductDto = await pm.deleteProduct(pid)
    if (!product) return res.status(404).json({ error: 'Product not found'})
    return res.status(200).json(product)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

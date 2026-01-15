import type { Request, Response } from "express"
import { CreateProductDto, ProductDto, UpdateProductDto } from "../dtos/product.js"
import { ProductService } from "../services/productService.js"
import { plainToInstance } from "class-transformer"
import { validate } from "class-validator"
import { QueryParamsDto, type PaginatedResponse } from "../dtos/queryParams.js"

export class ProductController {
  static async getAll(req: Request, res: Response) {
    try {
      const queryDto = plainToInstance(QueryParamsDto, req.query)
      const errors = await validate(queryDto)
      if (errors.length > 0) return res.status(400).json({ errors })
      
      const resultado: PaginatedResponse<ProductDto> = await ProductService.getAll(queryDto)
      const queryString = queryDto.query ? `?query=${queryDto.query}&page=${queryDto.page}&limit=${queryDto.limit}` : `?page=${queryDto.page}&limit=${queryDto.limit}`
      const prevLink = resultado.hasPrevPage 
        ? `${queryString}&page=${queryDto.page - 1}`
        : null    
      const nextLink = resultado.hasNextPage
        ? `${queryString}&page=${queryDto.page + 1}`
        : null

      return res.status(200).json({...resultado, prevLink, nextLink})
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
  
  static async getOneById(req: Request, res: Response) {
    try {
      const { pid } = req.params
      const product: ProductDto = await ProductService.getOne(pid!)
      if (!product) return res.status(404).json({ error: 'Product not found'})
      return res.status(200).json(product)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
  
  static async createProduct(req: Request, res: Response) {
    try {
      const product = plainToInstance(CreateProductDto, req.body)
      const errors = await validate(product)
      if (errors.length > 0) return res.status(400).json({ errors })
      const productoCreado = await ProductService.addProduct(product)
      return res.status(201).json(productoCreado)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error', err})
    }
  }
  
  static async updateProduct(req: Request, res: Response) {
    try {
      const { pid } = req.params
      const product = plainToInstance(UpdateProductDto, req.body)
      const errors = await validate(product)
      if (errors.length > 0) return res.status(400).json({ errors })
      const productoActualizado = await ProductService.updateProduct(pid!, product)
      if (!productoActualizado) return res.status(404).json({ error: 'Product not found' })
      return res.status(200).json(productoActualizado)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
  
  static async deleteProduct(req: Request, res: Response) {
    try {
      const { pid } = req.params
      const product: ProductDto = await ProductService.deleteProduct(pid!)
      if (!product) return res.status(404).json({ error: 'Product not found'})
      return res.status(200).json(product)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
}


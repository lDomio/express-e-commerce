import type { Request, Response } from "express"
import { CartDto, CreateCartDto } from "../dtos/cart.js"
import { CartService } from "../services/cartService.js"
import { plainToInstance } from "class-transformer"
import { validate } from "class-validator"

export class CartController {

  static async getOneById(req: Request, res: Response) {
    try {
      const { cid } = req.params
      const cart = await CartService.getOne(cid!)
      if (!cart) return res.status(400).json({ error: 'Bussiness logic error'}) 
      return res.status(200).json(cart)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
  
  static async createCart(req: Request, res: Response) {
    try {
      const body = plainToInstance(CreateCartDto, req.body)
      const errors = await validate(body)
      if (errors.length > 0) return res.status(400).json({ errors }) 
      const cart: CartDto = await CartService.createCart(body)
      if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
      return res.status(201).json(cart)
    } catch(err) {
      console.error('createCart error:', err)
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
  
  static async addProductToCart(req: Request, res: Response) {
    try {
      const { cid, pid } = req.params
      const cart = await CartService.addProductToCart(cid!, pid!)
      if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
      return res.status(201).json(cart)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error', err})
    }
  }

  static async addProductsArrayToCart(req: Request, res: Response) {
    try {
      const { cid } = req.params
      const pids: string[] = req.body.pids
      const cart = await CartService.addProductsArrayToCart(cid!, pids)
      if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
      return res.status(201).json(cart)
    } catch (error) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }

  static async updateProductQuantityInCart(req: Request, res: Response) {
    try {
      const { cid, pid } = req.params
      const quantity = req.body.quantity
      const cart = await CartService.updateProductQuantityInCart(cid!, pid!, quantity)
      if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
      return res.status(200).json(cart)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }

  static async clearCart(req: Request, res: Response) {
    try {
      const { cid, pid } = req.params
      const cart = await CartService.deleteProductFromCart(cid!, pid)
      if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
      return res.status(200).json(cart)
    } catch(err) {
      return res.status(500).json({ error: 'Internal server error'})
    }
  }
}


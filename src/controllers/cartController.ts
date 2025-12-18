import type { Request, Response } from "express"
import { CartDto, type CreateCartDto } from "../dtos/cart.js"
import { CartManager } from "../services/cartService.js"

const cm = new CartManager()

export async function getOneById(req: Request, res: Response) {
  try {
    const { cid } = req.params
    const cart = await cm.getOne(cid!)
    if (!cart) return res.status(400).json({ error: 'Bussiness logic error'}) 
    return res.status(200).json(cart)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function createCart(req: Request, res: Response) {
  try {
    const body = req.body as CreateCartDto
    const cart: CartDto = await cm.createCart(body)
    if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
    return res.status(201).json(cart)
  } catch(err) {
    console.error('createCart error:', err)
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function addProductToCart(req: Request, res: Response) {
  try {
    const { cid, pid } = req.params
    const cart = await cm.addProductToCart(cid!, pid!)
    if (!cart) return res.status(400).json({ error: 'Bussiness logic error'})
    return res.status(201).json(cart)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

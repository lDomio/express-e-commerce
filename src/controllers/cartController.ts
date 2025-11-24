import { Request, Response } from "express"
import { CartDto, CreateCartDto } from "../dtos/cart"
import { CartManager } from "../services/cartService"

const cm = new CartManager()

export async function getOneById(req: Request, res: Response) {
  try {
    const { cid } = req.params
    const cart = await cm.getOne(cid)
    if (!cart) res.send(400).json({ error: 'Bussiness logic error'}) 
    return res.send(200).json(cart)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function createCart(req: Request, res: Response) {
  try {
    const body: CreateCartDto = req.body
    const cart: CartDto = await cm.createCart(body)
    if (!cart) res.send(400).json({ error: 'Bussiness logic error'})
    return res.send(201).json(cart)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

export async function addProductToCart(req: Request, res: Response) {
  try {
    const { cid, pid } = req.params
    const cart = await cm.addProductToCart(cid, pid)
    if (!cart) res.send(400).json({ error: 'Bussiness logic error'})
    return res.send(201).json(cart)
  } catch(err) {
    return res.status(500).json({ error: 'Internal server error'})
  }
}

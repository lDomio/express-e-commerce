import { Request, Response } from "express"

export async function getAll(req: Request, res: Response) {
  try {
    const carts: any = []
    res.json(carts)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function getOneById(req: Request, res: Response) {
  try {
    const { pid } = req.params
    const cart: any = {}
    res.json(cart)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function createCart(req: Request, res: Response) {
  try {
    const cart: any = {}
    res.json(cart)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function updateCart(req: Request, res: Response) {
  try {
    const cart: any = {}
    res.json(cart)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function deleteCart(req: Request, res: Response) {
  try {
    const cart: any = {}
    res.json(cart)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}
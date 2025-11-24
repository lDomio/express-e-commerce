import { Request, Response } from "express"

export async function getAll(req: Request, res: Response) {
  try {
    const products: any = []
    res.json(products)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function getOneById(req: Request, res: Response) {
  try {
    const { pid } = req.params
    const product: any = {}
    res.json(product)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function createProduct(req: Request, res: Response) {
  try {
    const product: any = {}
    res.json(product)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const product: any = {}
    res.json(product)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}

export async function deleteProduct(req: Request, res: Response) {
  try {
    const product: any = {}
    res.json(product)
  } catch(err) {
    res.status(500).json({ error: 'Internal server error'})
  }
}
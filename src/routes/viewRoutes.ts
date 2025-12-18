import { Router } from "express";
import { ProductManager } from "../services/productService.js";
export const viewRoutes = Router();

const pm = new ProductManager()

viewRoutes.get('/', async (req, res) => {
    try {
        const products = await pm.getAll()
        return res.render('realtimeProducts', { products })
    } catch (err) {
        console.error('Error fetching products:', err)
        return res.status(500).render('realtimeProducts', { products: [] })
    }
})